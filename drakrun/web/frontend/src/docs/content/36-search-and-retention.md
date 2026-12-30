---
title: Search and retention
group: Using the console
summary: Finding earlier evidence, hunting with new rules and deciding what is kept.
---
# Search and retention

Use **Search** to find earlier evidence before submitting another run. It queries the PostgreSQL metadata index, not raw files on disk. The host needs `[metadata_db] enabled = true` and a working `dsn`. The index is off by default. Results follow case visibility.

## Search language

Write `field:value`. A space means AND. Use uppercase `OR`, `AND` or `NOT`, parentheses for groups, and a leading minus to exclude a term. Double quotes keep a value with spaces together. `*` is a wildcard in text fields.

These examples use fields accepted by the query parser:

| Query | Finds |
|---|---|
| `verdict:malicious os:windows` | Windows analyses with the reconciled malicious verdict |
| `classifier:benign -verdict:benign` | Classifier-benign results whose reconciled verdict differs |
| `engine:suspicious` | The evidence engine's suspicious results |
| `technique:T1059 os:linux` | Linux results with that ATT&CK technique or its sub-techniques |
| `after:2026-12-01 before:2027-01-01` | Runs started in December, including the first date and excluding the second |
| `name:"invoice*.exe" type:pe` | Submitted names matching the pattern with a PE file type |
| `tag:phishing ext:js` | JavaScript submissions tagged phishing |
| `(os:windows OR os:linux) mode:static-only` | Static-only results for either guest type |
| `score:>=0.8 size:>1024` | Classifier scores at least 0.8 and files larger than 1024 bytes |
| `rule:*persistence* -verdict:benign` | Non-benign results with a matching detection rule name or title |

`verdict:` uses the reconciled answer where indexed, with classifier fallback for older rows. `classifier:` and `engine:` ask for those sources separately. `score:` is the classifier's 0 to 1 score, not the report header's 0 to 100 display. Do not mix them.

![Search for one malware family, with facets to narrow it down](search.webp)

## Similarity and context

Related samples share linking evidence such as contacted hosts, decoded server addresses, TLS fingerprints or dropped files. Common infrastructure is treated as noise. Behavioural similarity instead compares normalised actions, removing varying details such as temporary names. Similarity is a way to find neighbours to review, not a family verdict.

A family page groups the evidence attributed to that family. The label can come from a decoded configuration, intelligence or a classifier; inspect the source. **Dashboard** summarises activity. **Threat map** locates public infrastructure known to flagged runs. It needs the local city database at `/var/lib/drakrun/intel/geo/city.mmdb`; without it locations are unavailable. A map location does not identify an attacker.

## Retrohunt

Administrators use **Retrohunt** to scan stored sample bytes with the deployed YARA ruleset or a custom rule. It needs `[retrohunt] enabled`, true by default, and the scanner image and deep worker. Unstored or expired files cannot be hunted. Whole-memory dumps are not included.

A deployed-ruleset hunt marks rules new since the previous hunt and can add case events and trigger workflows. Custom hunts are experiments and do not trigger that follow-up. The object viewer can test a rule on one captured object before an administrator starts a wider hunt. See [Rules and alerts](rules-and-alerts.md).

## Retention and legal hold

The evidence store deduplicates sample bytes; records and reports are separate. `[retention] enforce` defaults to false, so the daily job reports its plan without deleting files. `max_age_days` and `max_store_gb` bound age since last receipt and total stored bytes. `protect_open_cases` defaults to true.

A hold protects a sample regardless of those limits. Setting it requires a reason. Both setting and lifting it are audited. Open-case protection covers not-yet-received, new, running and pending-closure cases. Expiry removes only the stored file. Hashes, receipts, case links, analyses and reports stay.

The maintenance job verifies file hashes, ownership and permissions, then plans or applies expiry. Review its integrity result as well as the plan. See [Cases](cases.md) and [Administration](administration.md).
