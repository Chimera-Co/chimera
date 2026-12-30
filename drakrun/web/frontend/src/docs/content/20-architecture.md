---
title: Architecture
group: Architecture
summary: Services, queues and stores, and how they connect.
---
# Architecture

CHIMERA runs the console, queues and analysis services on a Xen host. Dynamic guests are restored for each run. Static parsers can run in separate Xen guests without network interfaces. The configured backend determines where they actually run.

```diagram architecture
```

## Components and boundaries

| Component | Purpose |
|---|---|
| Flask API and React console | Submissions, live views, reports, cases and administration |
| Redis and RQ | Queue jobs and track their state |
| Analysis workers | Restore an OS-specific guest, inject the file, attach DRAKVUF and collect evidence |
| Static workers | Fast file analysis, extraction trees, deep analysis, memory scanning and re-analysis |
| Intel worker | Background online enrichment |
| Evasion workers | Separate verification scans, including Windows and Linux scans with DRAKVUF |
| Containment services | Fail-closed firewall and simulated services through INetSim |
| Optional static pool | A second VM for deep jobs while dynamic jobs do not need the memory |

Static analysis needs `[static] enabled = true`. For the VM boundary, set `backend = "vm"`. Both the static feature and the pool (`pool_enabled`) are off by default. The default static backend is `container`, on the host. `vm_fallback_container` defaults to true and permits host-container fallback. See [Static analysis](concepts-static.md).

Guests reach the simulated network through the containment firewall. Analysis and evasion worker units require the containment check before starting. Containers inside a static VM add a second parser boundary. Guest output remains untrusted when host postprocessors read it.

## Work and queues

| Queue | Work |
|---|---|
| `drakrun-analysis`, `drakrun-analysis-linux` | Windows and Linux detonations |
| `chimera-static`, `chimera-static-only` | Fast static passes and static-only submissions |
| `chimera-static-deep` | Deep passes, memory-dump scans and other slower static work |
| `chimera-reanalyse` | New static results for stored samples |
| `chimera-retrohunt` | YARA hunts and object rule tests |
| `chimera-intel` | Online lookups |
| `drakrun-evasion`, `drakrun-evasion-linux` | Verification scans |
| `chimera-mobile` | Android dynamic jobs |

`[worker] vm_guest_os` binds slots to guest types. Memory admission can delay a restore even when a queue has a worker. The optional static pool gives memory back after its current job when a dynamic job arrives. It is not a fixed promise of parallel capacity.

## From upload to settled report

A submission stages the file, records its receipt in the evidence store when `[cases] keep_samples` is true, and queues the requested passes. Combined mode starts static work alongside detonation. The dynamic worker restores the guest, starts the sample, traces it and captures traffic. Teardown destroys the guest even after an error.

Postprocessors produce logs, process activity, screenshots, captures, features, model output and reports. Later jobs can add deep static results, extracted children, memory findings and intelligence. These can rebuild the verdict and report. `finished` means the main job ended; `settled` means no tracked follow-up stage is pending. See [Integration API](integration-api.md).

## Storage and access

| Store | Contents |
|---|---|
| Analysis and static result directories under `/var/lib/drakrun` | Logs, JSON reports, PCAP, screenshots, dumps and static outputs |
| Evidence directory, selected by `[cases] evidence_dir` | One stored copy per distinct sample and its receipt records |
| SQLite case database, selected by `[auth] db_path` | Accounts, cases, artefacts, lists, workflows and audit |
| PostgreSQL metadata index | Searchable samples, analyses, verdicts, indicators, families and detections |
| Local intelligence databases | Feed snapshots, trails and cached online responses |

The PostgreSQL index needs `[metadata_db] enabled = true` and `dsn`; it is off by default. It is distinct from the case database and the evidence files.

Application sign-in is enabled by default with `[auth] enabled`. Roles, token scopes and per-case visibility restrict access. They complement network access controls. See [Administration](administration.md), [Cases](cases.md) and [Workers and services](build-services.md).
