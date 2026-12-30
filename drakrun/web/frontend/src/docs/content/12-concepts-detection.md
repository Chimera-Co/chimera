---
title: How a verdict is made
group: Concepts
summary: Four engines answer separately. What each one knows, and how they become one verdict.
---
# How a verdict is made

A single score hides why it was given. CHIMERA keeps four answers apart, shows them all, and combines them by rules you can read.

```diagram verdict
```

## The four engines

| Engine | What it looks at | What it is good at | Where it is weak |
|---|---|---|---|
| **Classifier** | Learned patterns in the file and its behaviour | Files nobody has described yet | Programs unlike its training data |
| **Analyst rules** | Written rules over the submission, its contents and its runs | Clear cases, with a reason a person can check | Only knows what someone wrote down |
| **Evidence engine** | A measured weight for each finding, from how often it appears in malicious and clean runs | Many small signs that add up | Needs enough comparable runs to measure from |
| **Threat intelligence** | Hashes, addresses, decoded settings and family names | Known malware, at once | Says nothing about new files |

The evidence engine groups findings that are close to each other, so five signs of the same thing do not count as five votes.

## From four answers to one

1. **Run quality comes first.** A run is good, degraded or broken. A broken run can never produce a clean verdict: seeing nothing because the recording failed is not the same as seeing nothing.
2. **Decisive evidence decides.** A known-malicious match or a decisive analyst rule makes the result malicious.
3. **Disagreement stays visible.** When engines contradict each other without decisive evidence, the verdict is suspicious, and the report shows who said what.
4. **Too little is unknown.** An engine with nothing to go on gives no vote. A missing vote is not a clean vote.

The header then shows the verdict as a word, a number from 0 to 100 and a colour. The number places the result within its band. It is not the classifier's raw score and not a probability of infection.

## What counts as a finding

Behaviour rules describe actions, such as writing into another process, reading saved browser passwords or adding an antivirus exclusion. Each has a severity and a confidence, and most have an ATT&CK technique. File rules (YARA and format checks), network rules and Sigma rules add theirs. An administrator can switch off a noisy rule with a reason; it then keeps counting hits, and the evidence engine ignores it. The analyst rules still see its findings. See [Rules and alerts](rules-and-alerts.md).

![Detection rules with their hit counts and how the matching analyses were judged](rules.webp)

> [!WARNING]
> A verdict is a lead to check, not proof. The parts that make it can be wrong together, for example when a clean program was built with the same packer as a malware family.

The models are described in [Classifier and fusion](concepts-classifier.md), and their measured error rates in [Results](results.md).
