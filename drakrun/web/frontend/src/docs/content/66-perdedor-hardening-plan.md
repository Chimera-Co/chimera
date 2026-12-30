---
title: Hardening plan
group: PERDEDOR
summary: Rank proposed fixes, compare scans and gate regressions without applying changes automatically.
---
# Turn findings into a hardening plan

The planner helps an operator choose the next hardening change. It projects what removing a detected technique would do to exposure, weighs that gain against effort, and produces a reviewable list. This page describes version 2.4.0. PERDEDOR never applies a fix.

```bash
perdedor plan report.json --previous before.json --markdown plan.md --json plan.json
```

The Markdown contains a change list with recipes, CHIMERA notes and firing checks. The JSON carries the same information, including `layer_group`, `target`, `since_previous` and `applies_fixes: false`.

## Gain per effort

The planner starts with the current exposure assessment. For each detected technique it projects setting that technique's hit to zero and divides the resulting score gain by effort. It picks the best ratio, updates the projected state and repeats. Gains are recomputed because techniques interact in the model.

The recipe comes from detected checks' catalog fixes. If several recipes exist, the lowest-effort one is chosen. Effort runs from 1, minutes for a guest setting, to 5, an architectural change. Without a recipe the default is 3. These are planning estimates, not measured labour costs.

Untested rates stay fixed throughout the projection. The default limit is 25 steps, adjustable with `--max-steps`. The output also lists untested techniques with the largest expected cost so the operator can measure them next. A projected gain assumes the change removes the tell. Only a new scan can verify that.

## Where a change belongs

| Planner layer | Typical target |
|---|---|
| Hypervisor | Xen policy, domain options and boot options |
| Firmware | SMBIOS, ACPI and hvmloader |
| Device model | VM definition and QEMU devices |
| Guest OS | Registry, policy, packages and image configuration |
| User profile | Documents, history, recent files and installed applications |
| Monitor | Introspection plugins, agents and hooks |
| Network | DNS, simulated internet, routing and addressing |
| Host hardware | Physical CPU, memory and passed-through devices |

The catalog has a separate `guest-runtime` layer for settings inside the running guest. The planner preserves that label when present. It splits `guest-image` recipes into guest OS or user profile according to the technique. A target identifies where to review the recipe; it does not grant permission to change containment or other host policy.

## Worked fixture

```bash
perdedor plan tests/selftest/reports/report-fail.json
```

The recorded fixture contains the hypervisor-bit and CPU-brand detections. Its projection is:

| State | Technique cleared | Gain | Exposure after |
|---|---|---|---|
| Start | None | None | 63.35 |
| First step | `cpu.hypervisor_bit` | 25.25 | 88.60 |
| Next step | `cpu.brand_string` | 11.40 | 100.00 |

The fixture uses synthetic check IDs with no catalog recipes. Their layer is `unknown` and effort defaults to 3. The numbers demonstrate the ordering calculation, not a tested route to an invisible guest. Real check IDs supply the layer and recipe.

## Compare reports and retain history

```bash
perdedor history add before.json
perdedor history add after.json
perdedor history list --platform linux --format markdown
perdedor compare before.json after.json
```

History stores reports in local SQLite. Comparisons accept files or stored scan IDs and recompute scores with the loaded catalog. Use the same catalog and selection when judging an environment change. `PERDEDOR_HISTORY` or `--store FILE` selects the history database.

`compare` calls a check newly firing whenever the later finding is detected and the earlier one was not, including absent, skipped or error. Stopped firing is the reverse and can include a later untested result. Inspect statuses before calling that a fix. It also reports changed measurements and confidence changes of at least 0.05 for otherwise unchanged statuses. Score deltas are later minus earlier.

The planner's `--previous` is narrower. Improvement requires detected to clean; regression requires clean to detected. New and dropped IDs are separate. It reads a report file and does not establish that the environments match.

## Baselines and regression gates

```bash
perdedor baseline record --profile physical-linux physical-report.json
perdedor score after.json --baseline physical-linux
perdedor plan after.json --baseline physical-linux
perdedor gate after.json --baseline before.json
```

A physical baseline discounts matching firing check IDs for net exposure. Its platform must match. Recording rejects VM-like markers unless explicitly overridden; this safeguard cannot prove that a machine is physical. Keep baseline files local. Use an explicit baseline JSON path when also selecting a history database.

With a baseline, plan steps use cleared findings. The planner's previous score remains raw and its check transitions use original findings. Use `compare --baseline` for a like-for-like net delta.

A gate returns 0 for pass and 1 for failure. By default, any newly firing check or any decrease in raw exposure fails. `--max-increase N` replaces both rules with a count limit; it is not a points threshold. `--fail-on-new-class` additionally rejects a new detection in a previously clear class. A physical profile creates a synthetic reference for tells beyond that profile.

These commands leave report files and stored scan contents unchanged. File comparisons can still create an empty history database. Keep repeat scans and inspect their evidence: a successful gate or projected plan does not establish that a guest-side mechanism works.
