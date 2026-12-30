---
title: Static analysis
group: Concepts
summary: What is learned from a file without running it, with which tools, and where the parsers run.
---
# Static analysis

Static analysis examines a file without running it. It can show what a file contains even when the file will not start in a guest. It needs `[static] enabled = true`; this is off by default. **Dynamic only** skips this pass. **Static only** skips detonation. **Combined** uses both.

## Passes and tools

The fast pass identifies the format from the bytes, computes hashes, extracts strings and indicators, and runs format parsers and YARA. The result is `static.json`. Its findings score is a rule score, not a probability that the file is malicious.

| Area | What to look for |
|---|---|
| Executables | Headers, imports, sections, signing information, resources and embedded files |
| Documents | Macros, auto-actions, embedded objects, scripts and links |
| Scripts and shortcuts | Commands, decoded layers, targets and arguments |
| Archives | Members and extracted children, subject to extraction limits |
| YARA | Named signatures from ReversingLabs and YARA-Forge core |

YARA-X scans the main compiled ruleset when the image contains it. Rules that YARA-X could not compile are scanned with the older YARA engine. Without the compiled YARA-X ruleset, the scanner uses the older engine. Check the result's engine and errors rather than assuming every rule ran.

The deep pass needs `[static] deep_enabled = true`, off by default. It adds capa capabilities and FLOSS decoded strings for supported executables. Decompilers have separate switches, also off by default:

| Key under `[static]` | Tool and purpose |
|---|---|
| `ghidra_enabled` | Ghidra, for native functions and disassembly |
| `ilspy_enabled` | ILSpy, for .NET C# sources instead of the native loader stub |
| `mobsf_enabled` | MobSF, for APK and IPA static findings and APK sources |
| `tree_enabled` | Recursive extraction and analysis of contained files |

The console puts structure and findings in **File analysis**, and sources in **Decompiled code**. Mobile apps have no trained classifier. Android detonation separately needs `[mobile] enabled = true`, off by default. IPA analysis is static only.

## Memory is another source of files

![Memory dumps of a run and what the scan found in them](report-memory.webp)

Code unpacked in memory may differ from the uploaded file. With `[static] memdump_scan_enabled = true`, off by default, captured regions go through a bounded scan on the deep queue. `memdumps.json` records matches, extracted configurations, errors and whether the scan was partial. These findings can update the report and verdict after detonation ends.

A full Windows memory image is different from a region dump. `[drakrun] memory_capture` defaults to `off`; `auto` or `always` requests capture for Volatility 3 analysis in the static VM. Findings already present in the golden image are kept apart from sample findings. See [Reading reports](reports.md).

## Where parsers run

Set `[static] backend = "vm"` to run containers inside a Xen guest without a network interface. The default backend is `container`, which runs the containers on the host. `vm_fallback_container` defaults to true: disable it when a failed VM must not fall back to host containers.

The VM boots on demand, has a read-only root and uses disposable scratch space. Containers run without network access, as an unprivileged user, with resource limits. `vm_restart_every` and `vm_idle_shutdown_s` control recycling and idle shutdown.

An optional second static VM helps clear a deep-pass backlog. `[static] pool_enabled` is off by default. It starts only with enough free memory and no queued or running dynamic, evasion or mobile jobs. When such a job appears, the pool worker finishes its current job and releases the VM. See [Architecture](architecture.md) and [Workers and services](build-services.md).
