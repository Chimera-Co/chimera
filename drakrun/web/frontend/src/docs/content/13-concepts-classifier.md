---
title: Classifier and fusion
group: Concepts
summary: The learned models: what they read, how their votes are combined and when they abstain.
---
# Classifier and fusion

The classifier helps decide which evidence to inspect first. It combines models of file contents and recorded behaviour. A verdict is a lead to check, not proof.

## Installed model and candidate package

Model versions are separate from CHIMERA versions: the public CHIMERA 1.0 source ships model 0.1. On the development host the installed main model is **v1.0**. `classifier/deploy/` holds **v1.1**, a candidate ensemble. It is not the installed model. On files first analysed after its training data it called more clean files malicious ([measured on 31 December 2026](results.md#classifier)), so copying that directory over the installed package would not be a routine upgrade.

The model loaded by a worker is selected by `[classifier] model_path`. The repository's candidate directory does not tell you what the host is running. `[classifier] enabled` is false by default. Set an explicit model path when enabling it; a missing model uses a labelled demonstration stub.

## What the model reads

The feature extractor writes `features.json`. It gathers API calls and their sequence, file and registry counters, process activity, network observations, run state and available static results. It focuses dynamic activity on the sample's process tree. Literal paths and account names are not model features.

| Part | Purpose |
|---|---|
| Windows behaviour | Recognise patterns in the hooked APIs, their sequences and other process activity |
| Static models | Score supported PE, ELF and PDF feature vectors |
| Static rules | Provide a limited vote for formats without a trained file model |
| Family model | Suggest a family when the malicious classification is confident enough |

If a part has too little usable data, it can abstain. Fusion must account for the missing vote. The package supports fixed fusion on component thresholds and fitted fusion when the required components are present. A missing component is not a benign vote. A timeout, exception or invalid model response becomes an unknown result rather than failing the whole analysis.

## Linux behaviour is separate

Linux runs use a separate behaviour model based on CHIMERA's normalised Linux events. It reads Linux process, file, network and syscall activity, rather than treating syscalls as Windows API calls. When the Linux model files are present, the deployment wrapper routes Linux dynamic features to `chimera-linux-dynamic`.

Linux dynamic and static votes use their own thresholds with fixed fusion. The fitted Windows fusion is not applied to Linux scores. The training and deployment notes are in `research/programme/LINUX_DYNAMIC_MODEL.md`. The Linux behaviour model's version is separate from the main Windows package's version.

## How the final verdict is formed

`classification.json` is the classifier's answer. It is only one input to the report.

| Source | What it contributes |
|---|---|
| Classifier | Model labels, scores, component votes and explanations |
| Analyst rules | Expert rules over the submission, its contained files and runs; also used for a whole case |
| Evidence engine | Measured evidence weights, grouped to avoid counting closely related findings as independent votes |
| Threat intelligence | Known malicious matches and attribution context |
| Analyst | Reviews the evidence, records findings and decides how to handle the case |

The evidence engine needs `[verdict] enabled = true` and its `table_path`; it is off by default. It assesses run quality and leaves disabled detection rules out of its evidence. Poor telemetry weakens an absence of findings. A broken run cannot clear a file.

The report reconciles the independent answers. A known malicious intelligence match or a decisive malicious analyst rule can make the result malicious. Other conflicting clean and malicious answers reduce it to suspicious. The report shows disagreement rather than hiding the classifier's answer. The case verdict is rule-based and keeps the evidence engine as a separate cross-check; it is not a manual override of the model.

Read [Reports](reports.md) for the displayed word, score and colour band. Use [Cases](cases.md) to keep the analyst's findings and closing decision with the evidence.
