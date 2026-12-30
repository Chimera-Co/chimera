---
title: Watching live runs
group: Using the console
summary: Watching the screen and the findings while a sample runs.
---
# Watching live runs

![All sandboxes at a glance: which are running and what waits](live.webp)

The live workspace lets you see what a dynamic analysis is doing before the final report is ready. Open the running entry in **Analyses**. Use **Live sandboxes** to see the available guest screens and their current state across the host.

## Screen and activity

The workspace shows startup progress until the VM is ready. The live screen starts in view-only mode. Analysts and administrators can take control to send input to the guest. Release the keyboard when returning to the console. Viewer accounts receive the latest screenshot when one exists, rather than interactive screen access.

A screen connection needs the deployment's screen proxy when the browser cannot reach the host's local screen service. If that connection fails, the workspace can show the latest screenshot and the reason. A static VM is headless and has no desktop screen to watch. A blank screen is not a verdict.

The live feed is separate from the screen. With `[live] enabled = true`, its code default, the worker reads monitor output and publishes compact events. The workspace shows processes, signals and activity accumulated so far. It may have early static results too. The feed has limits and is not a replacement for the final monitor logs.

Use the process tree to follow child activity. Review the signal's evidence rather than relying on a count alone. A signature seen early can be useful, but an early lack of signatures cannot clear a sample. Deep file analysis, memory scanning and network or online enrichment may still be pending.

## Run controls

Run controls are available to analysts and administrators, not viewers. They need `[live] controls = true`, the default, and a worker that supports them.

| Control | Effect |
|---|---|
| **Finish now** | Requests that the worker end tracing and continue collection and postprocessing |
| **1 min** | Requests an extension when the host permits adding time |
| Screen input controls | Interact with the running guest after taking control |

**Finish now** opens a confirmation dialog. It does not delete the analysis or its evidence. Wait for the worker's response: a request can be pending while the worker is busy. The live workspace then shows collection and report progress. Do not treat a requested finish as a completed report.

Adding time is off by default. The host engineer must enable `[live] extend`. `extend_step_s` sets each addition and `max_extension_s` caps all additions to a run. The default step is one minute. The control is unavailable when no additions remain or the run is ending. Use the displayed limit rather than assuming every run can be extended.

## When live data is missing

A run from an older worker may have no feed or controls. The workspace can still show early results and the screen. Repeated feed errors stop the live collector without failing the analysis; the final report is still built from its normal outputs.

**Live sandboxes** refreshes guest state and is view-only until control is taken. It is useful for distinguishing a running guest, a guest waiting to start and a VM that is off. Static guests show their headless state rather than a simulated desktop.

Once the run ends, read [Reports](reports.md). Review quality warnings and pending stages before closing an investigation. Use [Cases](cases.md) to record what you did during an interactive run. For service, memory or queue problems, see [Administration](administration.md).
