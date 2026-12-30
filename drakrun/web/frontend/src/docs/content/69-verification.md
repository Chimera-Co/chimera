---
title: Evasion verification
group: PERDEDOR
summary: Running evasion scans against the guests from the console.
---
# Evasion verification (PERDEDOR)

Verification measures how a guest exposes its sandbox environment. Use **Sandbox evasion** to start a scan and **Verification runs** to compare past scans. These are separate jobs from sample analyses. Their findings do not feed the sample classifier.

## Choose the tools and instrumentation

| Guest | Tools |
|---|---|
| Windows | PERDEDOR, al-khaser, Pafish, VMAware and a CPUID timing probe |
| Linux | PERDEDOR and chimera-vmcheck |

The sandbox registry and configured tool paths determine what is offered. PERDEDOR needs `[evasion.perdedor] repo_path`. External Windows tools need their `host_binary_path` under `[evasion.alkhaser]`, `[evasion.pafish]`, `[evasion.vmaware]` or `[evasion.cpuid_timing]`. A declared tool is not evidence that its binary is installed.

Both Windows and Linux scans support `with_drakvuf`. Instrumented scans matter because tracing can itself be detected. Compare like with like: a result without DRAKVUF is not a measurement of the instrumented guest.

Workers restore a disposable guest, stage tools, run them and collect normalised and raw outputs. Instrumented scans stage tools before execution so the tracing covers the tool's activity. With DRAKVUF attached, each tool's time budget starts while the tools are copied in, so it includes waiting behind earlier tools. Without DRAKVUF, it starts when the tool does. Check errors and skipped work before reading the score.

## PERDEDOR agent choices

The current adapter supports native Windows and Linux agents. They are compiled binaries and need no interpreter in the guest. The older Windows PowerShell and Linux Python agents remain fallback choices.

The `engine` choice can be `auto`, `native` or `legacy`. Auto uses the native agent when the checkout's implementation meets its readiness check; otherwise it uses the older agent and records why. Native selection supports profiles and individual checks. For legacy agents, selection is applied to results on the host after their full suite runs.

PERDEDOR is copied into verification guests. Do not run its platform CLI on dom0 to claim a guest result: that would fingerprint the machine running the command.

## Read the score with its coverage

The exposure score measures the selected checks against the exposure model. Higher is better. It is not a probability that malware cannot detect the guest. Raw scores describe clean checks among applicable checks; errors and skips need separate attention. Older report formats may contain a severity-weighted score, so check the score model before comparing results.

Some techniques in third-party tools are excluded because they destabilise the guest. They are not counted as tested and clean. Read the native tool output as well as the normalised report.

The default thresholds are set by `[evasion] score_pass_threshold` and `score_warn_threshold`. Changing a threshold changes presentation, not the underlying checks. The scan-wide time budget is `default_timeout`; individual tools have their own budgets.

## Compare image changes

Keep the guest image, instrumentation, tool version, selected checks and time budget with each result. Run repeated scans before and after a change and inspect which checks changed. A single score can hide a skipped tool or a variable timing result.

Results are stored under `/var/lib/drakrun/evasion/`, including `evasion.json`, `report.html` and raw tool files. **Verification runs** provides history and trends. See [Hardening](concepts-hardening.md), [Workers and services](build-services.md) and [Limitations](limitations.md).
