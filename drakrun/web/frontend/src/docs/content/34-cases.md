---
title: Cases and evidence
group: Using the console
summary: Keeping files, runs, findings and decisions together.
---
# Cases and evidence

A case keeps related files, analyses, findings and decisions together. Use it when a submission belongs to an investigation rather than leaving the evidence as unrelated runs. Open **Cases** to create or find an investigation, and **Artefact bank** to find received files.

## Visibility and marking

An administrator can see every case. Other users see a case when they are its assignee or belong to its team. A case with neither assignment nor team is visible to its creator until assigned. Analyses and artefacts follow their case's visibility. Uncased analyses and artefacts are visible to all signed-in users. The viewer role does not grant access to hidden cases.

TLP records the intended sharing limit. A case can use clear, green, amber, amber+strict or red. A linked case's TLP takes precedence over a submission marking; otherwise the submission marking applies, with amber as the fallback. TLP does not replace access controls. The read-only TAXII feed omits TLP:RED analyses.

## Files, bundles and archives

The evidence store keeps one copy of each distinct file by SHA-256. Each receipt records the received name, case, time and source. Receiving the same file again adds a receipt rather than another stored copy. `[cases] keep_samples` defaults to true; setting it false stops keeping uploaded files. `evidence_dir` selects the store.

An artefact can be **Record only**: its identity is known but there is no stored copy to download. An expired stored file also leaves its records behind. Check availability before planning re-analysis or a hunt.

A bundle groups files submitted together and links their individual analyses. Supported archives can be unpacked into a case, with an archive password supplied when needed. An archive and its members are related evidence, but analysing members separately does not prove how they behave together. A scenario can run related programs and libraries together in one guest. Confirm its selected members and launch plan.

Downloads of stored samples use encrypted archives. A single artefact can also be downloaded as CaRT. Viewers cannot download samples. Downloads are audited and recorded on the case timeline. Treat the file inside either package as hostile.

## Correlation and case verdict

![The verdict of a case and how its files relate](case.webp)

**Correlation** relates evidence across the case's files and runs. It helps identify shared indicators and component relationships. It is a reason to inspect links, not proof that every linked file has the same intent. A clean baseline comparison shows what an incident run did beyond a separate clean run; it does not compare registry or memory.

**Case verdict** applies expert rules across the files and runs, including contained files. It shows the rules and evidence behind the result. The calibrated evidence engine remains a separate cross-check. A written **Analyst report** is available for the case, and correlation can be exported as GraphML.

## A normal investigation

1. Create a case with a clear question, team or assignee, priority and TLP.
2. Use **Submit sample**, choose the case and request the needed analysis mode. Use a bundle for related files.
3. Watch the run if interaction is needed. Record any input in the case timeline.
4. Wait for follow-up passes. Read the run quality and inspect the evidence behind each important finding.
5. Use **Correlation** and, where appropriate, a clean baseline to compare the runs. Review the case verdict.
6. Write the findings and review the **Analyst report**. Add comments that explain your decision.
7. Move the case to **Completed** when the investigation is ready to close. The closed date is recorded; changing the status can reopen it.

Status changes and evidence activity remain on the timeline. A status is workflow state, not a replacement for the verdict. See [Reports](reports.md), [Rules and alerts](rules-and-alerts.md) and [Search and retention](search-and-retention.md) for the next steps.
