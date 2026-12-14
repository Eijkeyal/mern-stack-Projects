# Dataset Integrity Finding

18 of the 22 real sample cases (11-32) have expected answers that cannot be
derived from any participant-visible file under `dataset/`.

## Proof (case_21)

`sample_output.csv` says case_21's `account_6440` is ABSENT, proven by
`evidence_92`. But:

    $ grep -rn "account_6440" dataset/
    dataset/system_activity.csv:3662: ... DELETE_RECORD ... account_6440, SUCCESS
    dataset/evidence/records/service_resource_export_20260915_114455.json:46: "resource_id": "account_6440"
    dataset/sample_output.csv:22: case_21 ... account_6440 ...

The activity has no subject. The evidence has profile: null. The only place
the mapping exists is the sample answer itself.

## Proof 2: LINK_RESOURCE_IDENTITY coverage

Only 12 such activities exist, covering user_03, 07, 09, 11, 13, 14, 16, 17,
18, 20, 22. Of the 22 real sample cases, only case_17 (user_17) is covered.

## Consequence

4/22 is the participant-data ceiling. The remaining 18 are not reproducible.
