---
title: How it was built
group: Architecture
summary: What was added to DRAKVUF Sandbox and how changes are checked.
---
# How it was built

CHIMERA extends DRAKVUF Sandbox. It keeps the Python package, Redis/RQ workers and postprocessing chain, and adds file analysis, more guest types and an investigation console. DRAKVUF observes dynamic guests through Xen and LibVMI.

## What the project added

| Area | Added |
|---|---|
| Guests | Linux image preparation, kernel profiles, injection and Linux event processing; optional Android runs |
| Reliability | Per-VM locks, memory admission, stall monitoring and guaranteed teardown |
| Containment | INetSim in a separate network namespace and a fail-closed firewall |
| Verification | PERDEDOR and independent tools, with optional DRAKVUF instrumentation on Windows and Linux |
| File analysis | Format parsers, recursive extraction, YARA-Forge, YARA-X, capa, FLOSS, Ghidra, ILSpy and MobSF |
| Parser isolation | Network-less static VM, bounded containers, optional second VM for the deep backlog |
| Decisions | File and behaviour models, Linux behaviour model, analyst rules, evidence engine and run-quality checks |
| Investigation | Cases, bundles, evidence receipts, correlation, lists, workflows, alerts and analyst tags |
| Search | PostgreSQL index, field queries, related samples, family pages and dashboard |
| Integration | Scoped tokens, service accounts, versioned API, TAXII, webhooks and SIEM event output |
| Console | Live screen and event feed, Executive and Analyst reports, behaviour graph and exports |

Optional features still need their configuration. Start with [Workers and services](build-services.md). A feature in the code is not evidence that it is enabled or working on a particular host.

## Evidence and repeatable changes

The design notes in `docs/chimera/` record containment results, hardening experiments, benign reliability runs and evaluation methods. Hardening arms pair snapshots with VM profiles so changes can be compared. See [Hardening](concepts-hardening.md) and [Verification](verification.md).

The guest-freeze investigation traced a deadlock to QEMU map-cache invalidation after an altp2m change. The patch and root-cause account are in `docs/chimera/vm-freeze-root-cause.md` and `scripts/chimera/patches/`. These historical results do not replace checks after changing Xen, DRAKVUF or a guest image.

Model training and installation are separate. The package under `classifier/deploy/` is a candidate, not a record of the installed version. See [Classifier and fusion](concepts-classifier.md).

## Tests and host verification

| Layer | Evidence |
|---|---|
| Python package | Tests under `test/unit/` |
| File analyzer | Tests under `static_analyzer/tests/` |
| Classifier | Tests under `classifier/tests/` |
| Console | Tests alongside frontend components |
| Host and guests | Containment checks, benign runs and evasion scans |

Unit tests exercise code paths. Only a host run checks whether a guest-side mechanism worked with the installed hypervisor, profiles and image. Keep those results distinct when writing a report.
