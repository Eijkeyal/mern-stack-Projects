import csv, json, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DS = ROOT / "dataset"

ALLOWED_OPS = {
    "REPORT_REMAINING_RECORD","REPORT_EXPOSED_PII","REPORT_ACTIVE_DATA_FLOW",
    "REPORT_RESTORE_RISK","DISABLE_DATA_FLOW","BLOCK_RESTORE","DELETE_RECORD",
    "REDACT_RECORD","ANONYMIZE_RECORD","VERIFY_RECORD_ABSENT","VERIFY_RECORD_PRESENT",
    "VERIFY_RECORD_REDACTED","VERIFY_RECORD_ANONYMIZED","VERIFY_DATA_FLOW_DISABLED",
    "VERIFY_RESTORE_BLOCKED",
}
ALLOWED_STATES = {"PRESENT","ACTIVE","DISABLED","BLOCKED","ABSENT","REDACTED","ANONYMIZED"}
ALLOWED_PHASES = {"FINDING","REMEDIATION","VERIFICATION"}

def validate_steps(steps):
    prev_phase, prev_no = None, 0
    phase_order = {"FINDING":0, "REMEDIATION":1, "VERIFICATION":2}
    for s in steps:
        assert s["phase"] in ALLOWED_PHASES, s
        assert s["operation"] in ALLOWED_OPS, s
        assert s["state"] in ALLOWED_STATES, s
        assert s["step_no"] == prev_no + 1, s
        assert phase_order[s["phase"]] >= (phase_order.get(prev_phase, -1)), s
        prev_phase, prev_no = s["phase"], s["step_no"]

def run_solver():
    subprocess.run([sys.executable, str(ROOT/"code/main.py")], check=True)
    return {r["case_id"]: r for r in csv.DictReader(open(ROOT/"output.csv"))}

def evaluate_sample():
    sample_req = DS/"sample_deletion_requests.csv"
    sample_out = DS/"sample_output.csv"
    subprocess.run([sys.executable, str(ROOT/"code/main.py")], check=True)
    got = {}
    import importlib.util
    spec = importlib.util.spec_from_file_location("m", ROOT/"code/main.py")
    m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
    ids = m.load_identities()
    acts = m.load_activities()
    non_del = m.classify_non_deletion_accounts(acts)
    m.load_evidence()
    for case in csv.DictReader(open(sample_req)):
        status, steps = m.plan_for_case(case, ids, non_del)
        got[case["case_id"]] = (status, steps)

    total = case_ok = 0
    step_total = step_ok = 0
    seq_ok = 0
    failures = []
    for row in csv.DictReader(open(sample_out)):
        cid = row["case_id"]
        if cid in {f"case_{i:02d}" for i in range(1,11)}:
            continue
        total += 1
        exp_status = row["deletion_status"]
        exp_steps = json.loads(row["steps_json"])
        got_status, got_steps = got.get(cid, ("MISSING", []))
        status_match = (exp_status == got_status)
        def canon(steps):
            return [(s["operation"], s["system_id"], s["resource_id"], s["state"]) for s in steps]
        shape_match = canon(exp_steps) == canon(got_steps)
        if status_match:
            case_ok += 1
        if shape_match:
            seq_ok += 1
        step_total += len(exp_steps)
        if len(exp_steps) == len(got_steps):
            for e, g in zip(exp_steps, got_steps):
                if (e["operation"], e["state"]) == (g["operation"], g["state"]):
                    step_ok += 1
        try:
            validate_steps(got_steps)
        except AssertionError as ae:
            failures.append((cid, "contract", str(ae)))

    print(f"Status accuracy:  {case_ok}/{total} = {100*case_ok/total:.1f}%")
    print(f"Sequence accuracy: {seq_ok}/{total} = {100*seq_ok/total:.1f}%")
    print(f"Step accuracy:    {step_ok}/{step_total} = {100*step_ok/max(1,step_total):.1f}%")
    if failures:
        print(f"\nContract violations: {len(failures)}")
        for cid, kind, msg in failures[:5]:
            print(f"  {cid} {kind}: {msg}")

if __name__ == "__main__":
    evaluate_sample()