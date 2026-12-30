---
title: Sandbox integration
group: PERDEDOR
summary: Collect reports and durable progress events, distinguish completion from verdicts and assess on the host.
---
# Embed PERDEDOR in a sandbox

A sandbox integration stages an agent, runs it in the guest and collects its report. The host validates and scores the result. This page describes the version 2.4.0 native contract. Mobile and Apple drivers share the report format; the progress and watchdog contract here concerns native agents.

## Launch and collect

Stage the binary for the guest platform and architecture. The native agent needs no installed interpreter, service or extra runtime. It can be started through an injector, SSH, WinRM or by hand.

```bat
perdedor-windows-x64.exe --profile standard --report report.json --progress progress.jsonl
```

```bash
./perdedor-linux-x86_64 --profile standard --report report.json --progress progress.jsonl
```

`--report` also accepts the aliases `-o` and `--output`. Without it, JSON goes to stdout. Without `--progress`, no progress file is produced. A harness with a short command line can use `--args-file FILE`, with one argument per line. Profiles, selectors, parameters, network exclusion and seeds follow the [quickstart](perdedor-quickstart.md).

Collect progress even when execution fails. A final report can contain error findings, and a process exit alone cannot show which probe was active when a guest stopped.

## Report schema

Native reports use schema version 3. The schema and reader also support versions 1 and 2. Validate against `schema/perdedor-report.schema.json` and the catalog before assessment.

| Field or block | Purpose |
|---|---|
| `schema_version`, `perdedor_version`, `platform` | Identify the format, suite and platform |
| `hostname`, `generated_at` | Required report context; handle identity data locally |
| `findings`, `summary` | Required results and compatibility counts/scores |
| `scan_id`, `agent_version`, `catalog_version` | Track the run and producing versions |
| `seed`, `selection` | Record ordering, profile, selectors and parameters |
| `host_facts` | OS build, CPU model and core count |
| `environment` | Image, hypervisor, monitoring mode, instrumentation and labels |
| `agent_metadata` | Platform-specific context |

Tracking and context blocks are emitted by the native agent, but the schema does not require all of them. Each finding requires ID, category, platform, name, description, status and severity. Optional technique, class, confidence, evidence, measurement, duration and remediation support assessment and review. Confidence is bounded from 0 to 1.

The summary retains `raw_score` and `weighted_score` for older consumers. Calculate exposure on the host; do not present the compatibility scores as the exposure headline. Clean and detected findings measure techniques. Skipped and error findings must retain their reason and remain unknown.

## Durable progress events

The progress file contains one JSON object per line. Each carries `t_ms`, milliseconds since agent start. Lines are flushed and synced using the platform's disk-sync operation.

| Event | Main fields | Meaning |
|---|---|---|
| `begin` | `version`, `platform`, `scan_id`, `profile`, `total`, `report` | Selected run is starting |
| `start` | `probe`, `index`, `total`, `budget_s` | Probe is about to run |
| `end` | `probe`, `index`, `ms`, `outcome`, `findings` | Probe returned, timed out or raised |
| `done` | `exit_code`, `findings`, `detected`, `errored` | Final report was written |
| `failed` | `reason`, `exit_code` | Final report could not be written |

An end outcome is `ok`, `timed_out` or `raised`. It describes execution, not whether a tell was detected. A start without an end and without done identifies the active probe. Only begin means execution stopped before the first probe. Ignore a torn final JSON line.

## Exit codes and budgets

| Native exit | Meaning |
|---|---|
| 0 | Report written |
| 1 | The progress file could not be opened, or the named report file could not be written. Later progress writes and output to stdout are not checked |
| 2 | Invalid arguments |
| Other or absent | Process killed or guest stopped; inspect progress |

Probe errors and watchdog expiry do not change the successful report exit. Each probe runs on a thread under a watchdog:

| Cost | Default budget | Parameter |
|---|---|---|
| Fast | 10 seconds | `watchdog.fast_s` |
| Medium | 45 seconds | `watchdog.medium_s` |
| Slow | 240 seconds | `watchdog.slow_s` |

Set overrides with `--param KEY=VALUE`. An over-budget probe is abandoned, becomes an error finding and allows the scan to continue. A watchdog cannot recover a whole-guest freeze. Progress helps locate that failure; exclude the identified check from a later run while investigating.

## Reference host driver

`perdedor_common.driver.run_scan` stages, runs and collects through a transport with `put(local, remote)`, `run(argv, timeout)` and `get(remote, local)`. `LocalTransport` is the reference for local execution; a sandbox supplies its guest channel.

The default host timeout is 1,800 seconds, separate from per-probe budgets. `ScanResult.ok` requires exit 0, a parsed report and a done progress event. It does not perform schema or catalog validation. Validate separately before using `driver.score`.

## How CHIMERA runs it

CHIMERA restores a disposable guest from the golden image. It can attach DRAKVUF so the scan sees the instrumentation used during analysis. The worker stages the native agent and an argument file built from the operator's choices, starts it through the guest shell and collects the report.

The report is validated and assessed alongside any other verification tools selected. Their findings map onto shared techniques, adding evidence to the same assessment. The console presents exposure, classes, categories, affected families and the hardening plan. The guest is destroyed afterwards. These verification scans test the image and configuration; they do not establish that every proposed hardening mechanism works on a deployed host.
