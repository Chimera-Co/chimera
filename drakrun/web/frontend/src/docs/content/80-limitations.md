---
title: Limitations and future scope
group: Project
summary: What CHIMERA does not do, and what a result cannot tell you.
---
# Limitations and future scope

A report describes the evidence collected under one configuration. It cannot prove what a file will do on every machine. Check its run quality, missing passes and environment before drawing a conclusion.

## Analysis coverage

- **URL checks are offline.** **Check a URL** reads an address and local trails. It does not fetch the page, download a file or detonate a URL in a browser. See [URL check](url-check.md).
- **Time is finite.** A file can wait beyond the run or for interaction. Experimental Windows sleep shortening affects only certain long sleeps. The submission field `sleep_skip` defaults to false; `[analysis_time] sleep_skip_above_ms` and `sleep_skip_to_ms` control the shortening.
- **The network is simulated.** INetSim does not reproduce every real server response. A file that needs a working remote service may show little activity.
- **Mobile coverage differs.** IPA analysis is static only. Android dynamic analysis needs `[mobile] enabled`, off by default. The x86 guest cannot stand in for every device, native architecture or login state. The classifier has no mobile model.
- **Linux differs from Windows.** Kernel profiles must match the guest. Linux has its own behaviour model and supports evasion scans with DRAKVUF attached. Windows-specific telemetry, including the full memory-image workflow, must not be assumed on Linux.

## Detection and verdict limits

Timing, hardware tables and device behaviour can still reveal virtualisation. Third-party evasion tools also contain techniques excluded because they destabilise the guest. A high verification score covers the selected checks, not every evasion method.

Model training data does not cover every legitimate product or malware family. Sandbox differences can influence learned features. The main v1.1 candidate is not installed; the retained main model is v1.0. The separate Linux model has its own data limits. See [Classifier and fusion](concepts-classifier.md). A verdict is a lead to check, not proof.

Intel labels and locations need context. A static string is not an observed connection. IP geolocation describes infrastructure, not the identity or location of an attacker. A missing match does not establish safety.

A degraded run may miss behaviour. A broken run cannot clear a file. File analysis alone has no dynamic coverage. Late jobs can revise the report after the main job finishes. Exporting early preserves an early snapshot.

## Resource and configuration limits

All guests share host resources. A worker may wait for memory before starting. The optional static pool is elastic, not guaranteed parallel capacity. It needs `[static] pool_enabled`, off by default.

The default static backend is host containers. VM isolation requires `[static] backend = "vm"`; `vm_fallback_container` defaults to true. Check the actual backend when evaluating a parser boundary.

Long runs produce larger logs. capa skips dynamic logs above `[capa] max_dynamic_log_mb`, so a long report may lack its dynamic ATT&CK output. Deep tools, extraction and memory scans have budgets and can return partial results.

Accounts, roles and scoped tokens exist, but they depend on `[auth] enabled`, which defaults to true. Turning it off removes application access restrictions and leaves administration endpoints unavailable. TLP marking is a sharing instruction, not a substitute for case visibility.

## Work that still needs care

Broader benign and malware data, calibration, handling large traces and deeper anti-evasion all need measured evaluation. A newer package, successful test or implemented mechanism does not prove an improvement on the host. Verify the installed stack and keep its results with the change.
