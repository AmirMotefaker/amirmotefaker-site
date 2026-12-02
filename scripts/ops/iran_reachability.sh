#!/usr/bin/env bash
# Reachability of https://amirmotefaker.ir from inside Iran (and worldwide)
# via the check-host.net public API. Runs from a GitHub Actions runner
# (check-host.net is unreachable from some sandboxes).
#
# Output: node list (highlighting Iran nodes) + per-node HTTP results.
set -u

HOST_ESC="https%3A%2F%2Famirmotefaker.ir%2F"

echo "== Starting check-http on check-host.net =="
RESP=$(curl -sS --max-time 40 -H 'Accept: application/json' \
  "https://check-host.net/check-http?host=${HOST_ESC}&max_nodes=25") || { echo "check-host unreachable"; exit 0; }

RID=$(echo "$RESP" | python3 -c 'import json,sys;print(json.load(sys.stdin).get("request_id",""))' 2>/dev/null)
if [ -z "$RID" ]; then echo "No request_id, raw response:"; echo "$RESP"; exit 0; fi
echo "request_id: $RID"

echo "== Nodes (location info) =="
echo "$RESP" | python3 -c '
import json,sys
d=json.load(sys.stdin)
for k,v in (d.get("nodes") or {}).items():
    print(f"{k}\t{v}")
' | tee /tmp/nodes.txt
echo "--- Iran nodes only:"
grep -iE "iran|ir[0-9]*\.node" /tmp/nodes.txt || echo "(no Iran nodes in this run)"

echo "== Waiting 40s for probe results =="
sleep 40
echo "== Results (per node) =="
curl -sS --max-time 40 -H 'Accept: application/json' \
  "https://check-host.net/check-result/${RID}" > /tmp/result.json
cat /tmp/result.json | python3 -c '
import json,sys
d=json.load(sys.stdin)
rows=[]
ok=fail=pend=0
for node,res in sorted(d.items()):
    # check-http result formats:
    #   [1, 0.35, "OK", "200", "185.199.108.153"]  (flat list: success, time, msg, code, ip)
    #   [0, 3.19, "Connection timed out", None, None]
    #   [None] (pending)
    if res is None or res==[None]:
        state="PENDING/NO-DATA"; status="PEND"; pend+=1
    elif isinstance(res,list) and len(res)==1 and isinstance(res[0],list):
        res=res[0]   # check-host nests results: [[1, 0.35, "OK", "200", ip]]
        good = res[0]==1 and str(res[2])=="OK"
        code = res[3]
        t = res[1] if isinstance(res[1],(int,float)) else "?"
        via = res[4] if len(res)>4 else "?"
        state="HTTP %s (%ss) via %s" % (code, t, via)
        status="OK" if good else "FAIL"
        ok+=1 if good else 0; fail+=0 if good else 1
    else:
        state=str(res)[:80]; status="FAIL"; fail+=1
    rows.append("[%s] %-40s %s" % (status, node, state))
print("\n".join(rows))
print("\nSUMMARY: %d OK / %d FAIL / %d PENDING of %d nodes" % (ok, fail, pend, len(d)))
'
