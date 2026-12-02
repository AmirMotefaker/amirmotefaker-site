#!/usr/bin/env python3
"""DNS hardening: ensure all 4 GitHub Pages A records exist for @ and www.

GitHub officially recommends four A records for a Pages custom domain:
    185.199.108.153 / 185.199.109.153 / 185.199.110.153 / 185.199.111.153
Serving through a single IP is a single point of failure (and if that one
IP is degraded on a specific route — e.g. some Iranian ISPs — the site
looks "down" locally while being fine globally).

Idempotent: lists current records first, adds only the missing ones.
Reads ARVAN_API_KEY from the environment. Tries all known Arvan API hosts
because napi.arvancloud.ir geo-blocks some non-Iranian IPs.
"""
import json
import os
import sys
import urllib.request

DOMAIN = "amirmotefaker.ir"
PAGES_IPS = ["185.199.108.153", "185.199.109.153",
             "185.199.110.153", "185.199.111.153"]
API_HOSTS = [
    "https://napi.arvancloud.ir",
    "https://api.arvancloud.ir",
    "https://napi.arvancloud.com",
]
KEY = os.environ.get("ARVAN_API_KEY", "")
if not KEY:
    print("FATAL: ARVAN_API_KEY not set")
    sys.exit(2)


def req(base, method, path, body=None):
    r = urllib.request.Request(
        base + path, method=method,
        data=json.dumps(body).encode() if body is not None else None,
        headers={"ApiKey": KEY, "Content-Type": "application/json",
                 "Accept": "application/json"})
    try:
        with urllib.request.urlopen(r, timeout=40) as resp:
            raw = resp.read()
            return resp.status, (json.loads(raw) if raw else None)
    except urllib.error.HTTPError as e:
        return e.code, e.read().decode(errors="replace")[:400]
    except Exception as e:  # connection errors
        return 0, f"CONN-ERR: {e}"


# ---- pick the first API host that answers ----
base = None
for h in API_HOSTS:
    st, data = req(h, "GET", f"/domains/{DOMAIN}/records?type=A&per_page=100")
    if st == 200:
        base = h
        break
    print(f"[probe] {h} -> {st} {str(data)[:120]}")
if base is None:
    print("FATAL: no Arvan API host reachable from this runner")
    sys.exit(2)
print(f"Using API host: {base}")

# ---- collect existing A records ----
records = data.get("data", data) if isinstance(data, dict) else data
if not isinstance(records, list):
    print("Unexpected list response:", str(data)[:400])
    sys.exit(2)

existing = {}   # name -> set(ip)
by_name = {}
for rec in records:
    name = rec.get("name", "")
    val = rec.get("value")
    ips = set()
    if isinstance(val, dict):
        for v in (val.get("text"),):
            if v:
                ips.add(str(v))
    elif isinstance(val, list):
        for v in val:
            ips.add(str(v.get("text") if isinstance(v, dict) else v))
    elif isinstance(val, str):
        ips.add(val)
    existing.setdefault(name, set()).update(ips)
    by_name.setdefault(name, []).append(rec)

print("Existing A records:")
for name in sorted(existing):
    print(f"  {name:6} -> {sorted(existing[name])}")

# ---- add missing ones (idempotent) ----
added = skipped = failed = 0
for hostname in ("@", "www"):
    have = existing.get(hostname, set())
    for ip in PAGES_IPS:
        if ip in have:
            print(f"OK      {hostname:5} {ip} already present")
            skipped += 1
            continue
        for payload in (
            {"type": "A", "name": hostname, "value": {"text": ip},
             "ttl": 120, "cloud": False},
            {"type": "A", "name": hostname, "value": {"text": ip}, "ttl": 120},
        ):
            st, resp = req(base, "POST", f"/domains/{DOMAIN}/records", payload)
            if st in (200, 201):
                print(f"ADDED   {hostname:5} {ip}")
                added += 1
                break
            print(f"ATTEMPT {hostname:5} {ip} -> {st} {str(resp)[:200]}")
        else:
            print(f"FAILED  {hostname:5} {ip}")
            failed += 1

print(f"\nSUMMARY: added={added} already-present={skipped} failed={failed}")
if failed:
    print("Raw record dump for debugging:")
    print(json.dumps(records, indent=1, ensure_ascii=False)[:3000])
    sys.exit(1)
