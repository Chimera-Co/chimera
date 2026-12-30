---
title: Architecture
group: PERDEDOR
summary: Agents collect observations, the catalog gives them meaning and the host assesses them.
---
# Architecture and scan flow

PERDEDOR separates observing an environment from judging it. Agents report findings. The catalog describes their meaning. The assessment layer turns findings into exposure, trust grades and a hardening plan. One JSON report format connects these parts across platforms.

This page describes version 2.4.0. Its catalog contains 131 techniques, grouped into 19 classes and four categories. Those groups let results from different checks and tools be assessed together.

```diagram perdedor-model
```

## Components and repository layout

| Path | Purpose |
|---|---|
| `native/src/core/` | Native registry, selection, command line, watchdog and JSON output |
| `native/src/common/` | Shared CPU, instruction and timing probes |
| `native/src/windows/` | Windows firmware, devices, registry, WMI, debugger and instrumentation checks |
| `native/src/linux/` | Linux DMI, filesystem, container and low-level checks |
| `agents/android/` | Host-side adb driver; temporary native helper on x86 Android |
| `agents/macos/` and `agents/ios/` | Local, SSH or Simulator observations |
| `agents/windows/` and `agents/linux/` | Frozen legacy fallbacks |
| `catalog/` | Checks, techniques, classes, threats, fixes and upstream mappings |
| `catalog/benchmarks/` | Named check selections pinned to catalog versions |
| `common/python/perdedor_common/` | Catalog loading, validation, scoring, planning, history and comparison |
| `cli/perdedor_cli/` | Operator commands and upstream inventory handling |
| `schema/perdedor-report.schema.json` | Report contract |
| `tests/selftest/` | Offline fake roots, recorded reports and expectations |
| `research/` | Scoring experiments, prevalence data and technique proposals |

Native Windows and Linux agents avoid installing an interpreter in the guest. Mobile and Apple drivers observe through existing device channels. The host can score a report without the agent still running.

## Catalog data model

A **check** is a concrete probe for a platform. Its stable ID identifies it across reports. It implements exactly one technique, such as `cpu.hypervisor_bit`. The catalog records its status, severity, cost, network use, requirements and references.

A **technique** is the idea behind a check. Several checks can measure it. Each technique names its class, supported platforms, prevalence tier and discrimination value. ATT&CK and MBC identifiers connect it to other vocabularies where available. The score operates on techniques, so duplicate clean checks cannot inflate it.

A **class** groups related techniques. Each class belongs to one category. A **threat entry** lists a malware family, tool or actor and the techniques its sources document. It also carries evidence URLs, dates and a weight with its basis.

An **equivalent** maps a check to upstream names. These mappings support coverage calculations. A **fix** names the layer, effort, recipe and CHIMERA note. The catalog effort scale runs from 1, a change taking minutes, to 5, an architectural change.

Catalog status and finding status answer different questions:

| Catalog entry | Meaning |
|---|---|
| `implemented` | A check exists |
| `planned` | Work remains; its reason is recorded |
| `not_feasible` | Excluded or unavailable under the probe contract |

A finding instead says `clean`, `detected`, `skipped` or `error`, with evidence or a reason. A missing observation never becomes clean.

## How a scan runs

1. The operator chooses platform, profile, selectors and parameters.
2. The harness stages a native binary or connects through the platform driver.
3. The agent selects checks and shuffles their order. A supplied seed makes the order reproducible for the same selection.
4. Each native probe starts under its watchdog. Progress records its ID and budget before execution.
5. The probe returns findings with status, confidence, evidence and measurements where available. Progress records its outcome and duration.
6. The agent writes the final report and a completion event.
7. The host collects the files and validates the report against the schema and catalog.
8. Assessment joins findings to techniques and threats, then produces exposure, class detail, trust grades and a plan.

Collection and validation are separate. The reference driver collects report and progress files even after a failed run. A collected file alone is not proof of a complete or valid assessment. See [integration](perdedor-integration.md) for the contract.

## Probe safety rules

Probes must leave no persistent change. Temporary files, private memory and scoped handlers must be cleaned up. They must not install services or drivers, change system-wide state, or destabilise the guest. Faulting instruction probes need guarded execution; a watchdog handles hangs, not uncaught faults.

Execution must be bounded. Interactive waits belong in deep or an explicit selection. Network probes must be marked, use short timeouts and contact only random nonexistent domains, the cloud metadata address or operator-supplied hosts. They must not call unrelated third-party services.

Evidence must avoid secrets and unnecessary personal data. History and contact checks record counts rather than contents. Unsafe instruction tricks remain catalogued with reasons instead of being attempted. After a scan, reports can enter local history, comparison and regression gates; these are operator commands, not an automatic hardening pipeline.
