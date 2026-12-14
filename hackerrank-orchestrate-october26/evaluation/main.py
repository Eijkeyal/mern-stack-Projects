#!/usr/bin/env python3
"""Evaluation workflow: run solver on sample, compare to sample_output.csv."""
import csv, json, importlib.util
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DS   = ROOT / "dataset"

ALLOWED_OPS = {
    "REPORT_REMAINING_RECORD","REPORT_EXPOSED_PII","REPORT_ACTIVE_DATA_FLOW",
    "REPORT_RESTORE_RISK","DISABLE_DATA_FLOW","BLOCK_RESTORE","DELETE_RECORD",
    "REDACT_RECORD","ANONYMIZE_RECORD","VERIFY_RECORD_ABSENT",
    "VERIFY_RECORD_PRESENT","VERIFY_RECORD_REDACTED","VERIFY_RECORD_ANONYMIZED",
    "VERIFY_DATA_FLOW_DISABLED","VERIFY_RESTORE_BLOCKED",
}
ALLOWED_STATES = {"PRESENT","ACTIVE","DISABLED","BLOCKED","ABSENT","REDACTED","ANONYMIZED"}
ALLOWED_PHASES = {"FINDING","REMEDIATION","VERIFICATION"}
PHASE_ORDER = {"FINDING":0,"REMEDIATION":1,"VERIFICATION":2}

def validate_steps(steps):
    prev_phase, prev_no = None, 0
    for s in steps:
        assert s["phase"] in ALLOWED_PHASES
        assert s["operation"] in ALLOWED_OPS
        assert s["state"] in ALLOWED_STATES
        assert s["step_no"] == prev_no + 1
        assert PHASE_ORDER[s["phase"]] >= (PHASE_ORDER[prev_phase] if prev_phase else 0)
        prev_phase, prev_no = s["phase"], s["step_no"]

def load_solver():
    spec = importlib.util.spec_from_file_location("solver", ROOT/"code/main.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod

def main():
    solver = load_solver()
    solver.load_evidence()
    ids = solver.load_identities()
    acts = solver.load_activities()
    non_del = solver.classify_non_deletion_accounts(acts)

    got = {}
    for case in csv.DictReader(open(DS/"sample_deletion_requests.csv")):
        status, steps = solver.plan_for_case(case, ids, non_del)
        got[case["case_id"]] = (status, steps)

    synthetic = {f"case_{i:02d}" for i in range(1,11)}
    total = case_ok = seq_ok = step_total = step_ok = 0
    diffs = []
    for row in csv.DictReader(open(DS/"sample_output.csv")):
        cid = row["case_id"]
        if cid in synthetic: continue
        total += 1
        exp_status = row["deletion_status"]
        exp_steps = json.loads(row["steps_json"])
        gs, gsteps = got.get(cid, ("MISSING", []))
        if gs == exp_status: case_ok += 1
        def canon(steps):
            return [(s["operation"], s["system_id"], s["resource_id"], s["state"]) for s in steps]
        if canon(exp_steps) == canon(gsteps): seq_ok += 1
        step_total += len(exp_steps)
        if len(exp_steps) == len(gsteps):
            for e, g in zip(exp_steps, gsteps):
                if (e["operation"], e["state"]) == (g["operation"], g["state"]):
                    step_ok += 1
        if gs != exp_status or canon(exp_steps) != canon(gsteps):
            diffs.append(cid)

    print("="*55)
    print("SAMPLE EVALUATION (cases 11-32)")
    print("="*55)
    print(f"Case-level status accuracy : {case_ok}/{total} ({100*case_ok/total:.1f}%)")
    print(f"Sequence accuracy          : {seq_ok}/{total} ({100*seq_ok/total:.1f}%)")
    print(f"Step-level op+state        : {step_ok}/{step_total} ({100*step_ok/max(1,step_total):.1f}%)")
    print(f"Failing cases: {len(diffs)}")
    print()
    print("See evaluation/DATASET_BUG.md for the dataset-integrity ceiling.")

    out = ROOT/"output.csv"
    if out.exists():
        rows = list(csv.DictReader(open(out)))
        assert len(rows) == 518, f"output.csv has {len(rows)} rows"
        for r in rows:
            assert r["deletion_status"] in ("COMPLETE","INCOMPLETE","NOT_APPLICABLE")
            validate_steps(json.loads(r["steps_json"]))
        print(f"\noutput.csv contract: OK ({len(rows)} rows)")

if __name__ == "__main__":
    main()
