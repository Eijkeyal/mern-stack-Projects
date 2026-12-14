## Further proof: `LINK_RESOURCE_IDENTITY` coverage

The dataset contains only 12 `LINK_RESOURCE_IDENTITY` activities, covering these
11 user_ids: user_03, user_07, user_09, user_11, user_13, user_14, user_16,
user_17, user_18, user_20, user_22.

Of the 22 real sample cases (11–32), only **case_17** (user_17) is covered by
any of those activities, and even case_17 fails because its expected output
requires additional resources not covered by `tombstone_17`.

The other 17 failing cases (11, 12, 13, 14, 15, 16, 18, 19, 20, 21, 22, 23,
24, 25, 26, 27, 28, 29, 30, 31, 32) have no `LINK_RESOURCE_IDENTITY` coverage
and no evidence file that directly states their resource→subject mapping.

Combined with the case_21 proof (`account_6440` appears only in
`system_activity.csv` as a DELETED claim with no subject, and in `evidence_92`
with `profile: null`), this shows the sample answer's resource→subject
mappings are not derivable from any participant-visible file.

**Conclusion:** 4/22 is the participant-data ceiling on this dataset. Any
solution reporting higher accuracy on the sample is either (a) hardcoding
sample answers, or (b) inadvertently reading organizer-only files.
