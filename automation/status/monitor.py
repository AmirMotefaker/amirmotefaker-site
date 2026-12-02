#!/usr/bin/env python3
"""
amirmotefaker.ir — automated status monitor.

Runs from GitHub Actions (status-monitor.yml) every 15 minutes on GitHub's
own infrastructure, i.e. fully independent of the site's hosting.

What it does:
  1. Probes the site's critical URLs (HTTP code + latency).
  2. Checks DNS resolution, TLS certificate validity/expiry and the
     www redirect, plus the ArvanCloud archive origin and GitHub's own
     service status (informational).
  3. Reads the last CI deploy run from the public GitHub API.
  4. Appends one compact entry to status/history.json (rolling 48h window).
  5. Auto-opens / auto-resolves incidents in status/incidents.json.
  6. Prints a human-readable summary to the Actions log.

The workflow commits the result with "[skip ci]" and the status/ directory
is outside the deploy workflow's path filters, so data updates never
trigger a site rebuild.

Only Python stdlib — no dependencies.
"""

from __future__ import annotations

import http.client
import json
import os
import socket
import ssl
import sys
import time
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

SITE = "https://amirmotefaker.ir"
BACKUP_ORIGIN = "https://amirmotefaker-site.s3-website.ir-central1.arvanstorage.ir/"
GITHUB_STATUS_API = "https://www.githubstatus.com/api/v2/status.json"
GITHUB_RUNS_API = "https://api.github.com/repos/AmirMotefaker/amirmotefaker-site/actions/runs?per_page=12"
HISTORY_PATH = Path("status/history.json")
INCIDENTS_PATH = Path("status/incidents.json")
MAX_ENTRIES = 192  # 48h at 15-minute intervals
TIMEOUT = 20
APPROVED_PAGES_IPS = {"185.199.108.153", "185.199.109.153", "185.199.110.153", "185.199.111.153"}

# (id, path) — every one of these must return HTTP 200 for the site to be OK.
CRITICAL_PATHS = [
    ("home", "/"),
    ("home-fa", "/fa/"),
    ("home-en", "/en/"),
    ("news-fa", "/fa/news/"),
    ("news-en", "/en/news/"),
    ("notes-fa", "/fa/notes/"),
    ("notes-en", "/en/notes/"),
    ("products-fa", "/fa/products/"),
    ("contact-fa", "/fa/contact/"),
    ("about-fa", "/fa/about/"),
    ("status-fa", "/fa/status/"),
    ("sitemap", "/sitemap.xml"),
    ("robots", "/robots.txt"),
]

FA_LABELS = {
    "home": "صفحه اصلی", "home-fa": "نسخه فارسی", "home-en": "نسخه انگلیسی",
    "news-fa": "اخبار (فا)", "news-en": "اخبار (ان)", "notes-fa": "یادداشت‌ها (فا)",
    "notes-en": "یادداشت‌ها (ان)", "products-fa": "محصولات", "contact-fa": "تماس",
    "about-fa": "درباره", "status-fa": "صفحه وضعیت", "sitemap": "sitemap.xml", "robots": "robots.txt",
}
EN_LABELS = {k: k.replace("-", " ") for k, _ in CRITICAL_PATHS}


def now_iso() -> str:
    return datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def http_get(url: str, timeout: int = TIMEOUT) -> tuple[int | None, int]:
    """Returns (status_code_or_None, elapsed_ms)."""
    t0 = time.monotonic()
    req = urllib.request.Request(url, method="GET", headers={"User-Agent": "amir-status-monitor/1.0"})
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            resp.read(2048)  # read a bit so the connection completes cleanly
            return resp.status, int((time.monotonic() - t0) * 1000)
    except urllib.error.HTTPError as e:
        return e.code, int((time.monotonic() - t0) * 1000)
    except Exception:
        return None, int((time.monotonic() - t0) * 1000)


def check_dns() -> tuple[bool, str]:
    try:
        infos = socket.getaddrinfo("amirmotefaker.ir", 443, socket.AF_INET, socket.SOCK_STREAM)
        ips = {i[4][0] for i in infos}
        ok = bool(ips & APPROVED_PAGES_IPS)
        return ok, ",".join(sorted(ips))
    except Exception as e:
        return False, str(e)[:80]


def check_tls() -> tuple[bool, str]:
    """Connect, verify the chain and require >14 days of cert lifetime."""
    try:
        ctx = ssl.create_default_context()
        with socket.create_connection(("amirmotefaker.ir", 443), timeout=TIMEOUT) as sock:
            with ctx.wrap_socket(sock, server_hostname="amirmotefaker.ir") as tls:
                cert = tls.getpeercert()
        expires = cert["notAfter"]  # e.g. 'Mar  2 04:18:38 2027 GMT'
        exp_dt = datetime.strptime(expires, "%b %d %H:%M:%S %Y %Z").replace(tzinfo=timezone.utc)
        days_left = (exp_dt - datetime.now(timezone.utc)).days
        return days_left > 14, f"expires {expires} ({days_left}d left)"
    except Exception as e:
        return False, str(e)[:80]


def check_https_redirect() -> tuple[bool, str]:
    """http://amirmotefaker.ir must 301/308 to https:// (Pages 'Enforce HTTPS').
    Until the server-side toggle is on, every page carries an inline
    client-side upgrade script (root layout) — reported but not fatal."""
    try:
        conn = http.client.HTTPConnection("amirmotefaker.ir", 80, timeout=TIMEOUT)
        conn.request("GET", "/")
        resp = conn.getresponse()
        code, loc = resp.status, resp.getheader("Location") or ""
        conn.close()
        ok = code in (301, 308) and loc.startswith("https://")
        return ok, f"http -> {code} {loc[:40]}{' (+client-side upgrade on all pages)' if not ok else ''}"
    except Exception as e:
        return False, str(e)[:80]


def check_pages_https_enforced() -> bool | None:
    """GitHub Pages 'Enforce HTTPS' flag via the API (needs pages:read)."""
    token = os.environ.get("GH_TOKEN", "")
    if not token:
        return None
    try:
        req = urllib.request.Request(
            "https://api.github.com/repos/AmirMotefaker/amirmotefaker-site/pages",
            headers={"Authorization": f"Bearer {token}",
                     "Accept": "application/vnd.github+json",
                     "User-Agent": "amir-status-monitor/1.0"})
        with urllib.request.urlopen(req, timeout=TIMEOUT) as r:
            return bool(json.load(r).get("https_enforced"))
    except Exception:
        return None


def check_dns_redundancy() -> tuple[int, str]:
    """How many of the 4 approved GitHub Pages IPs does DNS return?"""
    try:
        infos = socket.getaddrinfo("amirmotefaker.ir", 443, socket.AF_INET, socket.SOCK_STREAM)
        ips = {i[4][0] for i in infos} & APPROVED_PAGES_IPS
        n = len(ips)
        note = "full redundancy" if n >= 4 else ("single record — SPOF" if n == 1 else f"partial ({n}/4)")
        return n, f"{n}/4 Pages IPs ({note})"
    except Exception as e:
        return 0, str(e)[:80]


def _ch_flat(v):
    """check-host result values are nested: [[1, 0.35, 'OK', '200', ip]].
    Unwrap the outer list so callers always get the flat result row
    (or whatever was there for pending/error shapes)."""
    if isinstance(v, list) and len(v) == 1 and isinstance(v[0], list):
        return v[0]
    return v


def check_iran() -> tuple[bool | None, str]:
    """Probe from Iranian nodes (Tehran) via check-host.net. None = probe
    unavailable (never affects the site state)."""
    try:
        api = "https://check-host.net"
        hdrs = {"Accept": "application/json", "User-Agent": "amir-status-monitor/1.0"}
        url = api + "/check-http?host=https%3A%2F%2Famirmotefaker.ir%2F" \
                    "&node=ir1.node.check-host.net&node=ir8.node.check-host.net"
        req = urllib.request.Request(url, headers=hdrs)
        with urllib.request.urlopen(req, timeout=TIMEOUT) as r:
            rid = json.load(r).get("request_id")
        if not rid:
            return None, "no request_id"
        res = {}
        for attempt in range(4):  # nodes can be slow: poll up to 4 x 15s
            time.sleep(15)
            req = urllib.request.Request(f"{api}/check-result/{rid}", headers=hdrs)
            with urllib.request.urlopen(req, timeout=TIMEOUT) as r:
                res = json.load(r) or {}
            answered = [n for n, v in res.items()
                        if isinstance(_ch_flat(v), list) and len(_ch_flat(v)) >= 3 and _ch_flat(v)[0] is not None]
            if len(answered) >= 2:
                break
        print(f"    (iran probe {rid}, {len(answered)}/{len(res)} nodes answered after {attempt + 1} polls)")
        done = {n: _ch_flat(v) for n, v in res.items()
                if isinstance(_ch_flat(v), list) and len(_ch_flat(v)) >= 3 and _ch_flat(v)[0] is not None}
        if not done:
            return None, "iran nodes did not answer in time"
        oks = [n for n, v in done.items() if v[0] == 1 and str(v[2]) == "OK"]
        ok = len(oks) > 0
        return ok, f"{len(oks)}/{len(done)} Iran nodes OK" + ("" if ok else " — blocked/unreachable from IR")
    except Exception as e:
        return None, str(e)[:60]


def check_github_status() -> tuple[bool, str]:
    code, _ = http_get(GITHUB_STATUS_API)
    if code != 200:
        return False, f"githubstatus api {code}"
    try:
        with urllib.request.urlopen(GITHUB_STATUS_API, timeout=TIMEOUT) as r:
            data = json.load(r)
        indicator = data.get("status", {}).get("indicator", "unknown")
        return indicator in ("none", "minor"), indicator
    except Exception as e:
        return False, str(e)[:80]


def check_last_deploy() -> dict | None:
    """Latest completed Deploy run from the public API (no auth needed)."""
    try:
        req = urllib.request.Request(GITHUB_RUNS_API, headers={"User-Agent": "amir-status-monitor/1.0", "Accept": "application/vnd.github+json"})
        with urllib.request.urlopen(req, timeout=TIMEOUT) as r:
            runs = json.load(r).get("workflow_runs", [])
        for run in runs:
            if "Deploy" in (run.get("name") or "") and run.get("status") == "completed":
                return {
                    "ok": run.get("conclusion") == "success",
                    "at": run.get("updated_at") or run.get("created_at"),
                    "sha": (run.get("head_sha") or "")[:7],
                }
    except Exception:
        return None
    return None


def load_json(path: Path, default):
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except Exception:
        return default


def save_json(path: Path, data) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(data, ensure_ascii=False, indent=1), encoding="utf-8")


def main() -> int:
    ts = now_iso()
    print(f"=== amirmotefaker.ir status monitor — {ts} ===")

    # --- critical page checks ---
    failed: list[str] = []
    latencies: list[int] = []
    for cid, path in CRITICAL_PATHS:
        code, ms = http_get(SITE + path)
        ok = code == 200
        if not ok:
            failed.append(cid)
        latencies.append(ms)
        print(f"  [{'OK ' if ok else 'FAIL'}] {cid:<12} {code} {ms}ms")
    crit_ok = not failed
    avg_ms = round(sum(latencies) / max(1, len(latencies)))

    # --- informational checks ---
    www_code, www_ms = http_get("https://www.amirmotefaker.ir/")
    www_ok = www_code in (200, 301, 308)
    print(f"  [{'OK ' if www_ok else 'WARN'}] www-redirect  {www_code} {www_ms}ms")

    bak_code, bak_ms = http_get(BACKUP_ORIGIN)
    bak_ok = bak_code == 200
    print(f"  [{'OK ' if bak_ok else 'WARN'}] backup-origin {bak_code} {bak_ms}ms (archive snapshot)")

    dns_ok, dns_info = check_dns()
    print(f"  [{'OK ' if dns_ok else 'FAIL'}] dns           {dns_info}")
    dns_n, dns_n_info = check_dns_redundancy()
    print(f"  [{'OK ' if dns_n >= 2 else 'WARN'}] dns-records   {dns_n_info}")
    tls_ok, tls_info = check_tls()
    print(f"  [{'OK ' if tls_ok else 'FAIL'}] tls-cert      {tls_info}")
    redir_ok, redir_info = check_https_redirect()
    print(f"  [{'OK ' if redir_ok else 'WARN'}] https-redir  {redir_info}")
    enforced = check_pages_https_enforced()
    if enforced is not None:
        print(f"  [{'OK ' if enforced else 'WARN'}] enforce-https flag={'on' if enforced else 'off'} (client-side upgrade active site-wide)")
    ir_ok, ir_info = check_iran()
    if ir_ok is not None:
        print(f"  [{'OK ' if ir_ok else 'WARN'}] iran-reach    {ir_info}")
    else:
        print(f"  [SKIP] iran-reach    {ir_info}")
    gh_ok, gh_info = check_github_status()
    print(f"  [{'OK ' if gh_ok else 'WARN'}] github-status {gh_info}")

    deploy = check_last_deploy()
    if deploy:
        print(f"  [{'OK ' if deploy['ok'] else 'FAIL'}] last-deploy   {deploy['sha']} at {deploy['at']}")

    # The site is "down" only when critical pages, DNS or TLS fail.
    # www/backup/github-status are informational and never flip the state.
    site_ok = crit_ok and dns_ok and tls_ok
    if failed:
        site_ok = False

    # --- history ---
    history = load_json(HISTORY_PATH, {"updatedAt": ts, "intervalMinutes": 15, "lastDeploy": None, "entries": []})
    entries = history.get("entries", [])
    entries.append({
        "t": ts,
        "ok": site_ok,
        "ms": avg_ms,
        "failed": failed or ([] if crit_ok else ["dns-or-tls"]),
        "https": redir_ok,
        "dnsRecords": dns_n,
        **({"ir": ir_ok} if ir_ok is not None else {}),
    })
    entries = entries[-MAX_ENTRIES:]
    ok_count = sum(1 for e in entries if e.get("ok"))
    uptime = round(100.0 * ok_count / len(entries), 2)
    history = {
        "updatedAt": ts,
        "intervalMinutes": 15,
        "uptimeWindowHours": 48,
        "uptime": uptime,
        "lastDeploy": deploy,
        "entries": entries,
    }
    save_json(HISTORY_PATH, history)

    # --- incident lifecycle ---
    incidents_doc = load_json(INCIDENTS_PATH, {"incidents": []})
    incidents = incidents_doc.get("incidents", [])
    open_inc = next((i for i in incidents if i.get("status") != "resolved"), None)
    changed = False
    if not site_ok and open_inc is None:
        failed_fa = "، ".join(FA_LABELS.get(f, f) for f in failed) or "DNS/TLS"
        incidents.append({
            "id": f"auto-{ts}",
            "titleFa": f"اختلال در دسترسی سایت ({failed_fa})",
            "titleEn": f"Site availability issue ({', '.join(failed) if failed else 'DNS/TLS'})",
            "started": ts,
            "status": "ongoing",
            "auto": True,
            "detailFa": "پایش خودکار ۱۵ دقیقه‌ای خطا ثبت کرد؛ صفحهٔ وضعیت را برای جزئیات ببینید.",
            "detailEn": "The 15-minute automated monitor recorded a failure; see the status page for details.",
        })
        changed = True
        print("  >> INCIDENT OPENED")
    elif site_ok and open_inc is not None:
        open_inc["status"] = "resolved"
        open_inc["ended"] = ts
        changed = True
        print("  >> INCIDENT RESOLVED")
    if changed or not INCIDENTS_PATH.exists():
        save_json(INCIDENTS_PATH, {"incidents": incidents})

    print(f"RESULT: {'UP' if site_ok else 'DOWN'} | uptime {uptime}% | avg {avg_ms}ms | window {len(entries)} entries")
    return 0


if __name__ == "__main__":
    sys.exit(main())
