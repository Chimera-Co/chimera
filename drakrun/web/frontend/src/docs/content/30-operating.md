---
title: Operating the platform
group: Using the console
summary: Submitting files, choosing a mode and following the result.
---
# Operating the platform

Use the console to submit a suspicious file, watch the run and keep the findings with an investigation. Sign in with the role assigned to you. Analysts and administrators can submit; viewers can read permitted results. See [Administration](administration.md).

## Start with the question

![The submission form](upload.webp)

Use **Submit sample** in the top bar. Choose the guest and the work needed. Format detection helps select a platform, but the filename and launch method still matter. A DLL is not made into a working program by renaming it.

| Mode | Work requested |
|---|---|
| **Combined** | File analysis and a dynamic run |
| **Dynamic only** | A run without the file-analysis pass |
| **Static only** | File analysis without detonation |

Windows and Linux use their own dynamic pipelines. Android Combined mode needs `[mobile] enabled = true`, off by default. IPA analysis is static only. Static work needs `[static] enabled = true`, also off by default.

Choose the run time and available advanced options for the task. The host caps it with `[analysis_time] max_timeout_s`. Experimental Windows sleep shortening is off by default per submission (`sleep_skip`). `[analysis_time] sleep_skip_above_ms` and `sleep_skip_to_ms` set which sleeps are shortened and to what duration. It affects long sleeps, not every way a file can wait.

Online lookups need `[intel] online_enabled = true`, off by default, plus the provider's required key. The form's initial choice comes from `online_default`. An offline submission disables online work. A configured `hash_providers` list can request hash-only lookups even without the general opt-in. Read [Threat intelligence](concepts-intel.md).

## Keep evidence together

Choose a case when the file belongs to an investigation. A clean baseline is a separate run of a known clean setup for comparison, not a way to declare the incident file safe.

For an archive, decide whether it is a single guest-side launch or a set of files to investigate. The upload form can unpack supported archives into a case. A bundle keeps its members and analysis links together. Related components may also need a scenario run together to show their behaviour. See [Cases](cases.md).

## Follow the result

The submission appears in **Analyses**. A dynamic run opens a live workspace with the guest screen, activity and early signals when available. These are provisional. **Finish now** requests normal collection and postprocessing of what has been observed. Adding time is available only when `[live] extend` is enabled. See [Watching live runs](live-runs.md).

When it ends, read the run quality before the verdict. A degraded run may have useful evidence with coverage gaps. A broken run cannot establish that a file is clean. Later static, memory and online jobs can still change the report. Use [Reading reports](reports.md) to inspect the evidence and exports.

## Continue the investigation

| Need | Page |
|---|---|
| Find older activity or related samples | [Search and retention](search-and-retention.md) |
| Review an address without opening it | [Offline URL check](url-check.md) |
| Record findings and close a case | [Cases](cases.md) |
| Review alerts or noisy detections | [Rules and alerts](rules-and-alerts.md) |
| Connect another system | [Integration API](integration-api.md) |
| Check services and access | [Administration](administration.md) |
| Measure a sandbox image | [Evasion verification](verification.md) |

If a result is missing, check the pipeline state and error before resubmitting. **System health** shows service and resource problems; administrators can inspect **Queues and workers**. An empty section can mean disabled work, pending work, an unsupported format or a failed pass. It does not establish that nothing happened.
