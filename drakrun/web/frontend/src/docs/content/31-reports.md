---
title: Reading reports
group: Using the console
summary: The two views of a report, run quality, sections and exports.
---
# Reading reports

A report helps you decide what needs attention and find the evidence behind it. Open an entry in **Analyses**. Start with the run quality, then the verdict and its reasons. A file can show little behaviour because the run failed or because the environment did not trigger it.

## Executive and Analyst views

![A report in the analyst view](report.webp)

**Executive** gives the decision, impact, response guidance and trust limits. **Analyst** provides sections for examining the evidence. Both describe the same analysis. Switching view does not rerun it.

The header presents the verdict three ways: a word, a score on a 0 to 100 scale and a colour band. These describe the reconciled answer of the engines. The classifier's own label may differ and is shown separately. The displayed score is placed in the verdict's band when the source probability and the final label disagree. It is not the classifier's raw score. See [Classifier and fusion](concepts-classifier.md).

Run quality is separate. **Degraded run** means useful evidence may exist with gaps, such as incomplete monitoring, a crash, a partial static pass or missing screenshots. Inspect the reasons. **Broken run** means the run cannot support a clean conclusion. Static-only work has no dynamic run to assess. No finding is not proof of safety.

## Find the evidence

Sections depend on the mode and available results.

| Section | Use it for |
|---|---|
| **Overview** | Verdict reasoning, engine answers, intelligence and run quality |
| **Behaviour** | Signatures by category and ATT&CK techniques |
| **Processes** | Process tree, command lines and per-process activity |
| **Network** | DNS, HTTP, TLS, connections and network detections |
| **Files & registry** | Written, dropped and deleted files and autostarts |
| **Timeline & logs** | Activity over time and raw monitor logs |
| **Scripts & debug** | Script calls, arguments and debug output |
| **Indicators** | Indicators, provenance and exports |
| **Memory dumps** | Captured regions, scan results and YARA matches |
| **Screenshots** | The guest display and run video when available |
| **Analysis files** | Files produced by the analysis and metadata |
| **File analysis**, **Decompiled code** | Structure, findings, extracted children and sources |

In **Processes**, select a process to inspect its activity. The **Behaviour graph** relates processes to findings and the objects they touched. **Suspicious chains** highlights related suspicious activity; **Links** shows object relationships. Follow a node back to evidence before treating a visual chain as a conclusion. Graph explanations use rules by default. Optional language-model explanations need `[llm] enabled`, off by default, and configured providers and routes. They do not change the verdict.

Network details can show streams, HTTP exchanges and a detection's rule. Traffic reached the configured sandbox network; a domain in a string is not evidence of a successful connection. Script trace distinguishes runtime records from emulated or decoded file content.

Region dumps and a full memory image are different. Dump scanning needs `[static] memdump_scan_enabled`, off by default. Full Windows memory capture needs `[drakrun] memory_capture = "auto"` or `"always"`, default `"off"`, for Volatility 3 in the static VM. Golden-image findings are separated from sample findings.

![The indicators section: what was seen, where, and what is known about it](report-indicators.webp)

## Exports and sharing

PDF reports offer report and section choices. HTML is a saved report snapshot. Indicator exports include CSV, JSON, STIX 2.1 and MISP event JSON. PCAP, dumps and MP4 are offered when the run produced them. Video needs screenshots and the host video tooling.

Sample downloads use the evidence store: encrypted archives or, for one artefact, CaRT. Viewers cannot download samples. Neither format is permission to run a file on a workstation. See [Cases](cases.md).

A submission can carry TLP; a linked case's TLP takes precedence. The deployment banner uses `[console] classification_text`, `classification_level` and `classification_color`; it is absent when no text is configured. Check the marking before sharing, including on printouts.

A finished run can still have pending deep, memory or intelligence jobs. These can revise the verdict. For integrations, wait for `settled`. A saved export records what was available when made. See [Integration API](integration-api.md) and [Watching live runs](live-runs.md).
