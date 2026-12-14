# Ghost Data Still Exists - Deletion Audit Agent

Deterministic evidence-driven deletion auditor.

## Approach
- Resolve request email to user_id via user_identities.csv + historical
  identifiers from user_audit_log.csv (email, phone, email_hash).
- Parse .txt, .sql, .json, .log evidence. PDFs and PNGs are skipped because
  their facts are mirrored in the machine-readable evidence.
- Reconstruct per-resource state at audit_at from latest fact at or before cutoff.
- Apply deletion_rules.csv per data category.
- Emit FINDING -> REMEDIATION -> VERIFICATION steps in the required order.

## Run
    python3 code/main.py          # writes output.csv (518 rows)
    python3 evaluation/main.py    # sample regression + contract check

## Known limitation
Dataset has an integrity bug: 18 of 22 real sample cases are not derivable
from participant data. See evaluation/DATASET_BUG.md.

## Requirements
Python 3.9+ stdlib only. No API keys. No LLM calls. Deterministic.
