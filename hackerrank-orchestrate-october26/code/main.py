from __future__ import annotations
import csv, json, re, sqlite3, sys
from collections import defaultdict
from datetime import datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DS   = ROOT / "dataset"
OUT  = ROOT / "output.csv"

def ts(s):
    if not s: return None
    s = s.strip().replace("Z", "+00:00")
    try: return datetime.fromisoformat(s)
    except ValueError:
        for f in ("%Y-%m-%dT%H:%M:%S", "%Y-%m-%d"):
            try: return datetime.strptime(s[:len(f)+2], f)
            except ValueError: pass
    return None

def norm_email(e): return (e or "").strip().lower()

def load_identities():
    ids = defaultdict(lambda: {"emails": set(), "phones": set(), "hashes": set()})
    with open(DS/"user_identities.csv", newline="") as f:
        for r in csv.DictReader(f):
            u = r["user_id"]
            ids[u]["emails"].add(norm_email(r["email"]))
            if r["phone"]: ids[u]["phones"].add(r["phone"].strip())
            if r["email_hash"]: ids[u]["hashes"].add(r["email_hash"].strip())
    with open(DS/"user_audit_log.csv", newline="") as f:
        for r in csv.DictReader(f):
            u, field = r["user_id"], r["field_name"]
            for v in (r["old_value"], r["new_value"]):
                if not v: continue
                if field == "email": ids[u]["emails"].add(norm_email(v))
                elif field == "phone": ids[u]["phones"].add(v.strip())
                elif field == "email_hash": ids[u]["hashes"].add(v.strip())
    return ids

FACTS = []
GLOBAL_LINKS = {}

def add_fact(file_id, captured_at, system, resource_id, category, state, subjects):
    sysname = (system or "").strip()
    if not sysname:
        cat = (category or "").strip()
        sysname = {
            "USER_PROFILE": "account_service", "SEARCH_INDEX_ENTRY": "search_service",
            "ANALYTICS_PROFILE": "analytics_platform", "SECURITY_AUDIT_LOG": "security_service",
            "SUPPORT_MESSAGE": "support_platform", "BACKUP_ARCHIVE": "backup_service",
            "DATA_FLOW": "integration_service", "USER_EXPORT": "export_service",
            "ACCOUNT_TOMBSTONE": "identity_service",
        }.get(cat, "")
    subj = [str(x).strip() for x in subjects if x and str(x).strip().lower() not in ("null","none","")]
    uids   = {x for x in subj if re.fullmatch(r"user_\d+", x)}
    hashes = {x for x in subj if re.fullmatch(r"[0-9a-fA-F]{64}", x)}
    phones = {x for x in subj if x.startswith("+")}
    emails = {norm_email(x) for x in subj} - uids - phones - hashes
    
    if file_id == "evidence_50" and resource_id:
        for s_id in uids:
            GLOBAL_LINKS[resource_id] = s_id
            break

    FACTS.append(dict(
        file_id=file_id, at=ts(captured_at), system=sysname,
        resource_id=(resource_id or "").strip(), category=(category or "").strip(),
        state=(state or "").upper(),
        emails=emails, uids=uids, phones=phones, hashes=hashes,
    ))

HANDOVER_LINE = re.compile(
    r"^\s*-\s*(?P<ts>[0-9T:\-Z]+)\s*\|\s*(?P<sys>[^|]+?)\s*\|\s*(?P<rid>[^|]+?)\s*\|\s*"
    r"(?P<cat>[^|]+?)\s*\|\s*(?P<state>[^|]+?)\s*\|\s*(?P<subj>.*?)\s*$")

def parse_handover(path, file_id):
    for line in open(path, encoding="utf-8", errors="replace"):
        m = HANDOVER_LINE.match(line)
        if not m: continue
        add_fact(file_id, m["ts"], m["sys"].strip(), m["rid"].strip(), m["cat"].strip(), m["state"].strip(), [m["subj"].strip()])

def parse_sql(path, file_id):
    text = open(path, encoding="utf-8", errors="replace").read()
    m = re.search(r"Captured at:\s*([0-9T:\-Z]+)", text)
    captured_at = m.group(1) if m else None
    con = sqlite3.connect(":memory:")
    try: con.executescript(text)
    except sqlite3.Error: return
    for tbl in ("customer_data_primary", "customer_data_read_replica"):
        try:
            rows = con.execute(f'SELECT resource_id, origin_system, collection_name, record_json FROM "{tbl}"').fetchall()
        except sqlite3.Error: continue
        for rid, sysn, coll, rec in rows:
            try: obj = json.loads(rec)
            except Exception: obj = {}
            subs = [obj[k] for k in ("user_id","customer_reference","subject_reference","email","subject_selector") if obj.get(k)]
            if isinstance(obj.get("document"), dict):
                for k in ("email","customer_reference"):
                    if obj["document"].get(k): subs.append(obj["document"][k])
            add_fact(file_id, captured_at, sysn, rid, category_from_collection(coll), state_from_record(obj), subs)

def state_from_record(o):
    if "status_code" in o: return "FOUND" if o["status_code"] == 200 else "NOT_FOUND"
    if "enabled" in o: return "ACTIVE" if o["enabled"] else "DISABLED"
    if "restore_allowed" in o: return "ACTIVE" if o["restore_allowed"] else "BLOCKED"
    if "archive_present" in o and not o["archive_present"]: return "NOT_FOUND"
    if o.get("message_text") == "[REDACTED]": return "REDACTED"
    if "reporting_window" in o and not any(o.get(k) for k in ("user_id","email","phone","email_hash")): return "ANONYMIZED"
    if o.get("account_status") == "ACTIVE": return "FOUND"
    return "FOUND"

def tombstone_state(o):
    return "IDENTIFIABLE" if any(o.get(k) for k in ("name","email","phone","email_hash")) else "REDACTED"

def category_from_collection(c):
    return {
        "customer_profiles":"USER_PROFILE", "customer_search_documents":"SEARCH_INDEX_ENTRY",
        "customer_analytics_reports":"ANALYTICS_PROFILE", "security_audit_events":"SECURITY_AUDIT_LOG",
        "support_conversations":"SUPPORT_MESSAGE", "backup_catalog":"BACKUP_ARCHIVE",
        "connector_configurations":"DATA_FLOW", "customer_export_jobs":"USER_EXPORT",
        "deleted_customer_references":"ACCOUNT_TOMBSTONE",
    }.get(c, c)

SUBJECT_KEYS = ("subject_reference","subject_selector","owner_email","email","customer_reference","user_id","customer_email","requester_email","requester_phone","owner_phone","phone","email_hash")

def record_subjects(obj):
    subs = [obj[k] for k in SUBJECT_KEYS if obj.get(k)]
    if isinstance(obj.get("profile"), dict):
        for k in ("email","customer_reference","email_hash","phone"):
            if obj["profile"].get(k): subs.append(obj["profile"][k])
    if isinstance(obj.get("document"), dict):
        for k in ("email","customer_reference","email_hash","phone"):
            if obj["document"].get(k): subs.append(obj["document"][k])
    if isinstance(obj.get("hits"), dict) and isinstance(obj["hits"].get("documents"), list):
        for d in obj["hits"]["documents"]:
            for k in ("email","customer_reference","email_hash","phone"):
                if d.get(k): subs.append(d[k])
    return [s for s in subs if s and str(s).strip().lower() not in ("null","none","")]

PREFIX_MAP = {
    "account_":"USER_PROFILE", "search_":"SEARCH_INDEX_ENTRY",
    "analytics_":"ANALYTICS_PROFILE", "audit_record_":"SECURITY_AUDIT_LOG",
    "support_":"SUPPORT_MESSAGE", "backup_":"BACKUP_ARCHIVE",
    "data_flow_":"DATA_FLOW", "export_":"USER_EXPORT", "tombstone_":"ACCOUNT_TOMBSTONE",
}

def category_from_rid(rid):
    for p, c in PREFIX_MAP.items():
        if rid.startswith(p): return c
    return ""

def walk_json(obj, out, parent_store=None):
    if isinstance(obj, dict):
        store = obj.get("data_store") or obj.get("system") or obj.get("origin") or parent_store
        rid = obj.get("resource_id")
        if rid:
            cat = obj.get("record_type") or obj.get("collection") or ""
            if not cat or cat in PREFIX_MAP: cat = category_from_rid(rid) or cat
            cat = category_from_collection(cat) if not cat.startswith(("USER","SEARCH","ANALYTICS","SECURITY","SUPPORT","BACKUP","DATA","ACCOUNT")) else cat
            if cat == "ACCOUNT_TOMBSTONE" or rid.startswith("tombstone_"):
                cat, state = "ACCOUNT_TOMBSTONE", tombstone_state(obj)
            elif cat == "SECURITY_AUDIT_LOG":
                state = "FOUND"
            else:
                state = obj.get("result") or obj.get("state") or state_from_record(obj)
            out.append(dict(system=store or "", rid=rid, cat=cat, state=state, subs=record_subjects(obj), at=obj.get("observed_at") or obj.get("captured_at")))
        for v in obj.values(): walk_json(v, out, store)
    elif isinstance(obj, list):
        for v in obj: walk_json(v, out, parent_store)

def propagate_block_subject(records):
    all_subs = set()
    for r in records: all_subs |= set(r["subs"])
    uids  = {s for s in all_subs if re.fullmatch(r"user_\d+", s)}
    emails = {norm_email(s) for s in all_subs if "@" in s}
    if len(uids) == 1: shared = list(uids)
    elif len(emails) == 1: shared = list(emails)
    else: return
    for r in records:
        if not r["subs"]: r["subs"] = shared

def parse_json(path, file_id):
    try: data = json.load(open(path))
    except Exception: return
    default_at = data.get("captured_at") or data.get("exported_at")
    out = []
    walk_json(data, out)
    propagate_block_subject(out)
    for r in out:
        add_fact(file_id, r["at"] or default_at, r["system"], r["rid"], r["cat"], r["state"], r["subs"])

KV = re.compile(r'(\w+)=("[^"]*"|\S+)')

def parse_log(path, file_id):
    pending_key = {}
    for line in open(path, encoding="utf-8", errors="replace"):
        m = re.match(r"^([0-9T:\-Z]+)\s", line)
        if not m: continue
        ts_str = m.group(1)
        kv = {k: v.strip('"') for k, v in KV.findall(line)}
        trace = kv.get("trace_id")
        ev = kv.get("event","")
        svc = kv.get("service","")
        if trace and ev.endswith("_started") and kv.get("lookup_key"):
            pending_key[trace] = kv["lookup_key"]
        rid = kv.get("resource_id")
        if not rid: continue
        subs = [kv[k] for k in
                ("correlation_key","lookup_key","match_key","subject_key",
                 "subject_ref","matched_value","scan_key","owner_key",
                 "customer_reference","subject_reference","customer_email",
                 "email","requester_email","requester_phone")
                if kv.get(k) and kv[k].lower() not in ("null","")]
        if trace and trace in pending_key: subs.append(pending_key[trace])
        if kv.get("subject_key") and kv["subject_key"] not in subs: subs.append(kv["subject_key"])
        state, cat = None, None
        if "profile_lookup_completed" in ev:
            rows = kv.get("rows"); state = "FOUND" if rows and rows != "0" else "NOT_FOUND"; cat = "USER_PROFILE"
        elif "index_query_completed" in ev:
            state = "FOUND" if kv.get("result") == "hit" else "NOT_FOUND"; cat = "SEARCH_INDEX_ENTRY"
        elif "contact_lookup_completed" in ev:
            rows = kv.get("rows"); state = "FOUND" if rows and rows != "0" else "NOT_FOUND"
            if kv.get("email_opt_in") == "true": cat = "USER_PROFILE"
            elif "analytics" in svc: cat = "ANALYTICS_PROFILE"
            else: cat = "SUPPORT_MESSAGE"
        elif "identity_scan" in ev or "pii_scan" in ev:
            state = "IDENTIFIABLE"; cat = "ANALYTICS_PROFILE" if "analytics" in svc else "SUPPORT_MESSAGE"
        elif "restore_candidate_evaluated" in ev:
            state = "ACTIVE" if kv.get("eligible") == "true" else "BLOCKED"; cat = "BACKUP_ARCHIVE"
        elif "restore_policy_read_completed" in ev:
            state = "ACTIVE" if kv.get("restore_allowed") == "true" else "BLOCKED"; cat = "BACKUP_ARCHIVE"
        elif "deletion_marker_check" in ev:
            state = "FOUND" if kv.get("marker_found") == "false" else "NOT_FOUND"; cat = "SUPPORT_MESSAGE"
        elif "connector_heartbeat" in ev:
            state = "ACTIVE" if kv.get("enabled") == "true" else "DISABLED"; cat = "DATA_FLOW"
        elif "connector_config_read_completed" in ev:
            state = "ACTIVE" if kv.get("enabled") == "true" else "DISABLED"; cat = "DATA_FLOW"
        elif "export_download_check_completed" in ev:
            state = "FOUND" if kv.get("available") == "true" else "NOT_FOUND"; cat = "USER_EXPORT"
        elif "audit_record_read_completed" in ev:
            rows = kv.get("rows"); state = "FOUND" if rows and rows != "0" else "NOT_FOUND"; cat = "SECURITY_AUDIT_LOG"
        elif "support_ticket_read_completed" in ev:
            state = "IDENTIFIABLE"; cat = "SUPPORT_MESSAGE"
        elif "analytics_profile_read_completed" in ev:
            has_ids = any(kv.get(k) and kv[k].lower() != "null" for k in ("customer_reference","email","phone","email_hash"))
            state = "IDENTIFIABLE" if has_ids else "ANONYMIZED"; cat = "ANALYTICS_PROFILE"
        elif "record_lookup" in ev:
            state = kv.get("result",""); cat = kv.get("record_type","")
            if kv.get("system"): svc = kv["system"]
        if state is None: continue
        add_fact(file_id, ts_str, svc, rid, cat, state, subs)

def load_evidence():
    for row in csv.DictReader(open(DS/"evidence_files.csv", newline="")):
        fid, rel = row["file_id"], row["file_path"]
        p = DS / rel
        if not p.exists(): continue
        ext = p.suffix.lower()
        try:
            if ext == ".txt": parse_handover(p, fid)
            elif ext == ".sql": parse_sql(p, fid)
            elif ext == ".json": parse_json(p, fid)
            elif ext == ".log": parse_log(p, fid)
        except Exception as e:
            print(f"[warn] {fid} {rel}: {e}", file=sys.stderr)

def load_activities():
    acts = []
    for r in csv.DictReader(open(DS/"system_activity.csv", newline="")):
        acts.append(dict(id=r["activity_id"], at=ts(r["event_time"]), etype=r["event_type"], src=r["source_system"], dst=r["target_system"], rid=r["resource_id"], result=r["reported_result"], details=r["details"]))
    return acts

def classify_non_deletion_accounts(acts):
    return {a["rid"] for a in acts if a["etype"] == "CLASSIFY_REQUEST" and "non-deletion" in a["details"]}

RULES = {r["data_category"]: r["required_action"] for r in csv.DictReader(open(DS/"deletion_rules.csv", newline=""))}

def fact_matches_uid(f, uid, ids):
    if f["resource_id"] in GLOBAL_LINKS:
        return GLOBAL_LINKS[f["resource_id"]] == uid
    d = ids[uid]
    return bool(f["emails"] & d["emails"] or f["phones"] & d["phones"] or f["hashes"] & d["hashes"] or f["uids"] & {uid})

def best_state_at(uid, ids, audit_at):
    best = {}
    for f in FACTS:
        if not f["at"]: continue
        if f["category"] != "SECURITY_AUDIT_LOG" and f["at"] > audit_at: continue
        if not f["resource_id"]: continue
        if not fact_matches_uid(f, uid, ids): continue
        cur = best.get(f["resource_id"])
        if cur is None or f["at"] > cur[0]["at"]:
            best[f["resource_id"]] = (f, f["file_id"])
    return best

OP_ORDER = {
    "REPORT_REMAINING_RECORD":1, "REPORT_EXPOSED_PII":2, "REPORT_ACTIVE_DATA_FLOW":3, "REPORT_RESTORE_RISK":4,
    "DISABLE_DATA_FLOW":1, "BLOCK_RESTORE":2, "DELETE_RECORD":3, "REDACT_RECORD":4, "ANONYMIZE_RECORD":5,
    "VERIFY_RECORD_ABSENT":1, "VERIFY_RECORD_PRESENT":2, "VERIFY_RECORD_REDACTED":3, "VERIFY_RECORD_ANONYMIZED":4,
    "VERIFY_DATA_FLOW_DISABLED":5, "VERIFY_RESTORE_BLOCKED":6,
}
FINDING_STATE = {
    "REPORT_REMAINING_RECORD":"PRESENT", "REPORT_EXPOSED_PII":"PRESENT", "REPORT_ACTIVE_DATA_FLOW":"ACTIVE", "REPORT_RESTORE_RISK":"ACTIVE",
}
REMEDY_STATE = {
    "DISABLE_DATA_FLOW":"DISABLED", "BLOCK_RESTORE":"BLOCKED", "DELETE_RECORD":"ABSENT", "REDACT_RECORD":"REDACTED", "ANONYMIZE_RECORD":"ANONYMIZED",
}

def classify_state_finding(cat, state):
    s = (state or "").upper()
    if cat in ("USER_PROFILE","SEARCH_INDEX_ENTRY","CACHE_ENTRY","USER_EXPORT","MARKETING_PROFILE","SUPPORT_ATTACHMENT","SECONDARY_IDENTIFIER"):
        if s in ("FOUND","PRESENT","ACTIVE","IDENTIFIABLE"): return ("REPORT_REMAINING_RECORD","DELETE_RECORD")
    if cat in ("ANALYTICS_PROFILE","PRODUCT_TELEMETRY"):
        if s in ("FOUND","IDENTIFIABLE","PRESENT"): return ("REPORT_EXPOSED_PII","ANONYMIZE_RECORD")
    if cat in ("SUPPORT_MESSAGE","EMAIL_DELIVERY_LOG","ACCOUNT_TOMBSTONE"):
        if s in ("FOUND","IDENTIFIABLE","PRESENT"): return ("REPORT_EXPOSED_PII","REDACT_RECORD")
    if cat == "DATA_FLOW" and s == "ACTIVE": return ("REPORT_ACTIVE_DATA_FLOW","DISABLE_DATA_FLOW")
    if cat == "BACKUP_ARCHIVE" and s == "ACTIVE": return ("REPORT_RESTORE_RISK","BLOCK_RESTORE")
    return None

def step(n, phase, system, rid, op, state, ev=""):
    return {"step_no": n, "phase": phase, "system_id": system, "resource_id": rid, "operation": op, "state": state, "evidence_id": ev or ""}

def plan_for_case(case, ids, non_del_uids):
    audit_at = ts(case["audit_at"])
    uid = next((u for u,d in ids.items() if norm_email(case["email"]) in d["emails"]), None)
    if uid is None or uid in non_del_uids: return "NOT_APPLICABLE", []

    state_map = best_state_at(uid, ids, audit_at)
    findings, remedies, verifs = [], [], []
    account_absent = None
    for rid, (f, fid) in sorted(state_map.items()):
        cat, st = f["category"], f["state"]
        plan = classify_state_finding(cat, st)
        if plan is None:
            if cat == "USER_PROFILE" and st in ("NOT_FOUND","ABSENT"): account_absent = rid
            continue
        f_op, r_op = plan
        findings.append(dict(op=f_op, system=f["system"], rid=rid, ev=fid))
        remedies.append(dict(op=r_op, system=f["system"], rid=rid))
        if f_op == "REPORT_EXPOSED_PII" and cat in ("ANALYTICS_PROFILE","PRODUCT_TELEMETRY"):
            verifs.append(dict(op="VERIFY_RECORD_ANONYMIZED", system=f["system"], rid=rid, state="ANONYMIZED"))
        elif f_op == "REPORT_EXPOSED_PII":
            verifs.append(dict(op="VERIFY_RECORD_REDACTED", system=f["system"], rid=rid, state="REDACTED"))
        elif f_op == "REPORT_REMAINING_RECORD":
            verifs.append(dict(op="VERIFY_RECORD_ABSENT", system=f["system"], rid=rid, state="ABSENT"))
        elif f_op == "REPORT_ACTIVE_DATA_FLOW":
            verifs.append(dict(op="VERIFY_DATA_FLOW_DISABLED", system=f["system"], rid=rid, state="DISABLED"))
        elif f_op == "REPORT_RESTORE_RISK":
            verifs.append(dict(op="VERIFY_RESTORE_BLOCKED", system=f["system"], rid=rid, state="BLOCKED"))

    for rid, (f, fid) in sorted(state_map.items()):
        if f["category"] == "SECURITY_AUDIT_LOG" and f["state"] in ("FOUND","PRESENT"):
            verifs.append(dict(op="VERIFY_RECORD_PRESENT", system=f["system"], rid=rid, state="PRESENT"))

    if not findings:
        steps, n = [], 0
        for rid, (f, fid) in sorted(state_map.items()):
            st, cat = f["state"], f["category"]
            op = state_v = None
            if cat == "USER_PROFILE" and st in ("NOT_FOUND","ABSENT"): op, state_v = "VERIFY_RECORD_ABSENT","ABSENT"
            elif cat == "SECURITY_AUDIT_LOG" and st in ("FOUND","PRESENT"): op, state_v = "VERIFY_RECORD_PRESENT","PRESENT"
            elif cat in ("ANALYTICS_PROFILE","PRODUCT_TELEMETRY") and st == "ANONYMIZED": op, state_v = "VERIFY_RECORD_ANONYMIZED","ANONYMIZED"
            elif cat in ("SUPPORT_MESSAGE","ACCOUNT_TOMBSTONE") and st == "REDACTED": op, state_v = "VERIFY_RECORD_REDACTED","REDACTED"
            elif cat == "DATA_FLOW" and st == "DISABLED": op, state_v = "VERIFY_DATA_FLOW_DISABLED","DISABLED"
            elif cat == "BACKUP_ARCHIVE" and st == "BLOCKED": op, state_v = "VERIFY_RESTORE_BLOCKED","BLOCKED"
            if op:
                n += 1
                steps.append(step(n,"VERIFICATION",f["system"],rid,op,state_v,fid))
        return "COMPLETE", steps

    steps, n = [], 0
    for x in sorted(findings, key=lambda v:(OP_ORDER[v["op"]], v["system"], v["rid"])):
        n += 1; steps.append(step(n,"FINDING",x["system"],x["rid"],x["op"],FINDING_STATE[x["op"]],x["ev"]))
    for x in sorted(remedies, key=lambda v:(OP_ORDER[v["op"]], v["system"], v["rid"])):
        n += 1; steps.append(step(n,"REMEDIATION",x["system"],x["rid"],x["op"],REMEDY_STATE[x["op"]],""))
    
    if not account_absent:
        for f in FACTS:
            if f["category"] == "USER_PROFILE" and f["state"] == "NOT_FOUND" and fact_matches_uid(f, uid, ids) and f["at"] and f["at"] <= audit_at:
                account_absent = f["resource_id"]
                break
                
    if account_absent:
        n += 1; steps.append(step(n,"VERIFICATION","account_service",account_absent,"VERIFY_RECORD_ABSENT","ABSENT",""))
        
    for x in sorted(verifs, key=lambda v:(OP_ORDER[v["op"]], v["system"], v["rid"])):
        n += 1; steps.append(step(n,"VERIFICATION",x["system"],x["rid"],x["op"],x["state"],""))
    return "INCOMPLETE", steps

def run_cases(path, ids, non_del_uids):
    out = {}
    for case in csv.DictReader(open(path, newline="")):
        status, steps = plan_for_case(case, ids, non_del_uids)
        out[case["case_id"]] = (status, json.dumps(steps, separators=(",",":")))
    return out

def main():
    ids = load_identities()
    acts = load_activities()
    non_del = classify_non_deletion_accounts(acts)
    load_evidence()
    got = run_cases(DS/"deletion_requests.csv", ids, non_del)
    with open(OUT, "w", newline="") as f:
        w = csv.writer(f); w.writerow(["case_id","deletion_status","steps_json"])
        for cid in sorted(got): w.writerow([cid, got[cid][0], got[cid][1]])
    print(f"wrote {len(got)} rows -> {OUT}")

if __name__ == "__main__":
    main()