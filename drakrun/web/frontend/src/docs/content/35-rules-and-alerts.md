---
title: Rules and alerts
group: Using the console
summary: Which rules fire, how alerts are raised and how to handle noise.
---
# Rules and alerts

Rules help you find evidence worth reviewing. Alerts turn selected results into a work queue. Lists and analyst tags keep local knowledge with the investigation. They serve different purposes, so check which one you are changing.

## Review noisy detections

![Every rule with its hits and how the matching analyses were judged](rules.webp)

**Detection rules** is an administrator page and requires sign-in. It lists rules that have fired, the analyses and distinct samples involved, verdict counts and the last hit. It needs the PostgreSQL index through `[metadata_db] enabled = true` and `dsn`; the index is off by default.

| Engine | Evidence |
|---|---|
| behaviour | CHIMERA behaviour-rule findings |
| suricata | Network signatures |
| yara | Static YARA matches |
| yara-memory | YARA matches in dumped memory |
| sigma | Event-log rule matches |
| static | Other file-analysis findings |

Use **Most hits on clean** to find rules that need review. **Noisy** is a statistical hint: the rule has fired in at least five analyses and at least half were judged clean. Open its matching analyses before changing its state. **Rule sources** shows source versions, counts and locations.

To disable a rule, give a reason and use **Disable**. The reason and user are audited. Disabling does not stop the scanner or remove historical hits. It excludes that rule from the evidence engine's future decisions. Earlier verdicts are not recomputed. The engine records which disabled rules it ignored.

The state lives in the case database. Changes rewrite the worker-readable file selected by `[verdict] suppressed_path`. The evidence engine itself needs `[verdict] enabled = true` and `table_path`, and is off by default. Re-enable a rule after reviewing why it was suppressed.

## Local lists and tags

**Safelist & badlist** records indicators and files already judged locally. A safelisted indicator is moved out of the report's main indicator list but remains available. Correlation treats safelisted values as noise. Badlist matches flag known local concerns. They are context to check alongside the evidence, not a reason to erase it.

Use a reason and the appropriate indicator type. Domain entries can cover subdomains when selected. Entries may expire. Fuzzy hash entries are supported on the badlist and show similarity information rather than pretending to be exact hash matches.

Analyst tags are short labels on an analysis for organising work and searching. Up to eight tags are accepted, each one to sixteen characters. They appear in the analysis API and indicator exports. A tag does not rewrite the model's classification. Use the [Search](search-and-retention.md) field `tag:` to find them.

## Workflows and alerts

```diagram alerts
```

![Open alerts from evaluation batches, highest priority first](alerts.webp)

Administrators configure **Workflows**. A workflow tests all or any of its conditions against an analysis's facts. Actions can raise and label an alert or attach the analysis to a case. The test facility shows which conditions match an analysis without changing anything.

**Alerts** is the triage queue. Its states are new, triage, escalated and closed. **Take** assigns an alert to you and moves a new alert to triage. Review the analysis and its run quality before closing an alert. An alert does not change the verdict.

Workflows run on completed analyses. A deployed-ruleset retrohunt can also trigger follow-up workflows for newly matching stored samples. Existing alerts are updated rather than duplicated. Custom-rule hunts do not perform that follow-up.

Use [Cases](cases.md) for the investigation and decision record, [Reports](reports.md) for the supporting evidence, and [Administration](administration.md) for account and audit controls.
