---
title: Scoring
group: PERDEDOR
summary: Exposure estimates how much of a documented evasive population would proceed, with coverage and uncertainty beside it.
---
# The exposure model

The exposure score estimates the share of known evasive malware expected to see no sign of analysis and run normally. It runs from 0 to 100; higher is better. This page describes version 2.4.0 and model `perdedor-exposure-2`. It is an estimate of visibility at scan time, not the probability that an arbitrary sample will execute.

## Why the old score was replaced

The old severity-weighted pass rate depended on the number of applicable checks. Adding trivial clean checks raised it. A decisive CPU tell and an obscure artifact had too similar an effect. On the recorded CHIMERA experiment it reached 100.0 while al-khaser still reported 20 detections per scan.

The old values remain in `summary.raw_score` and `summary.weighted_score` for compatibility. They are not the exposure headline. Native agents print counts; the host calculates exposure using the catalog.

```diagram exposure-history
```

## From checks to techniques

For technique `i`, the catalog supplies prevalence `p_i` and discrimination `q_i`. Prevalence estimates how often evasive samples use the technique. Discrimination estimates how reliably a PERDEDOR hit transfers to a sample's version of the check.

Only clean and detected findings are applicable. A technique's hit `h_i` is zero when clean; otherwise it is the highest detection confidence, clamped between 0 and 1. Missing confidence defaults to 1. Duplicate clean checks cannot raise the score. Errors and skips supply no measured verdict. With no applicable techniques, the score is `null`.

Untested techniques get an estimated hit rate from their class. The class rate is pulled towards the overall observed rate with a weight of two techniques. A second-order correction adjusts for optimism from sharing that estimate across the class. These estimates keep a quick scan from gaining an advantage simply by measuring less.

## A family's chance of proceeding

When the platform has at least ten sourced families, the model uses their documented technique sets and weights. Let `T_f` be the techniques named for family `f`, and `w_f` its weight. `H_i` is the measured hit or the estimated rate for an untested technique. Products multiply the factors for the indicated techniques.

```text
share_i = weight of families naming i / total family weight
s_i = min(share_i, 0.999)
u_i = max(0, p_i - s_i) / (1 - s_i)

family_chance_f =
  product over i in T_f of (1 - q_i * H_i)
  * product over i outside T_f of (1 - u_i * q_i * H_i)

score = 100 * sum(w_f * family_chance_f) / sum(w_f)

Without enough sourced families:
score = 100 * product over all i of (1 - p_i * q_i * H_i)
```

Public reports name only part of a family's checks. The residual rate `u_i` accounts for unnamed techniques using catalog prevalence. If documented use already meets or exceeds prevalence, the residual is zero. This avoids treating a common but rarely attributed tell as unimportant. The [threat page](perdedor-threats.md) explains the evidence behind the sets and weights.

## Intervals, coverage and class detail

The default interval uses 400 Monte Carlo draws. Each draw varies prevalence and discrimination with Beta distributions of concentration 12, and draws untested outcomes using their estimated rates. The 5th and 95th percentiles give a 90% interval. Low coverage and uncertain catalog parameters widen it.

Coverage is tested technique weight divided by all platform technique weight, with weight `p_i * q_i`. It is not a check pass percentage. `observed` treats untested techniques as clean and gives the measured-only upper bound for this run.

Each class has a survival score. Headline points lost are allocated by the classes' shares of log-loss, so they sum to `100 - score`, apart from rounding. Categories combine their classes. Bands are pass at 90 or above, warn at 70 or above but below 90, and fail below 70.

## Raw and net exposure

A physical reference can trigger heuristics too. Net exposure copies the findings, changes matching detected check IDs to clean, marks them as baseline-cleared and reassesses. Another detected check for the same technique still counts. The baseline platform must match. Matching does not compare CPU models, OS builds or measurements.

```text
net_score >= raw_score
```

Coverage stays the same. Each score has its own interval; interval endpoints need not increase. Without a baseline, the output says `no baseline`.

The recorded fail fixture scores 63.35 with interval 43.27 to 82.08. A synthetic baseline clearing only its brand-string check gives net exposure 71.50 with interval 49.98 to 89.24. Both measure 87 of 87 techniques. This calculation demonstrates calibration; it is not a physical-machine measurement.

## Trust grades

Grades sit beside the score and do not change it.

| Pillar | What it measures |
|---|---|
| Credibility | Tested weight supported by agreeing checks, with contradictions penalised |
| Transferability | Coverage of sourced families' techniques; without families, half the coverage |
| Dependability | Agreement across techniques measured in every supplied repeat run |
| Confirmability | Applicable findings with evidence or a measurement |

The thresholds are A at 0.90, B at 0.75, C at 0.50 and D below. Overall is the lowest available grade. Dependability is unavailable for a single run. The fixture has full coverage but grade D because it lacks corroboration and raw evidence.

## How the model was chosen

The original lab compared seven candidate formulas, with nine variants, against eleven requirements. It used synthetic environments and nine labelled Xen sandbox configurations, each scanned five times. The requirements covered dilution, decisive tells, ordering known improvements, repeatability, agreement between tools, decomposition and missing coverage. Physical calibration later added another requirement.

Pass-rate models diluted detections. Points saturated. The weakest-class model ignored improvements elsewhere. Measured-only survival rewarded reduced coverage. The selected coverage-imputed model with the correction ranked all ten known ordered pairs correctly and achieved 0.84 tool agreement in the original lab.

The sourced-family iteration then exposed reporting bias: an uncalibrated hypervisor-bit-only result scored 94.9. Residual calibration corrected that failure while retaining family attribution. Historical lab scores describe that experiment's catalog, not today's fixture.

Prevalence tiers and weights remain estimates from public reporting. Checks can differ from malware thresholds. The fallback assumes independent technique use. Neither a high score nor a narrow interval proves good instrumentation, containment or analysis quality.
