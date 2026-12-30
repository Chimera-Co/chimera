---
title: PERDEDOR
group: PERDEDOR
summary: Measure what evasive malware could notice in an analysis environment and decide what to fix first.
---
# PERDEDOR

PERDEDOR is a sandbox evasion self-test. It runs checks against an analysis environment and records the signs that malware could use to recognise it. The question is: **what would evasive malware notice here, how much would that matter, and what should the operator fix first?**

It is for sandbox operators who maintain guest images, instrumentation and analysis networks. It also serves researchers comparing configurations. It contains no malware. A scan tests the environment before it is used for analysis. It does not classify a suspicious file or replace a malware run.

The program itself is not public; these pages document how it works. They describe version 2.4.0. Counts come from its committed catalog, including legacy fallback checks. They describe available checks, not how many will run on every machine.

```diagram perdedor-flow
```

## From a finding to a decision

An agent reports what it observed. The catalog connects each check to a technique, the malware documented to use that technique, and a hardening recipe. The host then calculates an exposure score and a plan.

The exposure score estimates the share of known evasive malware expected to see no sign of analysis and run normally. Higher is better. The interval and coverage beside it show how much was measured and how uncertain the estimate is. A successful scan can still produce a failing exposure score.

The plan orders detected techniques by expected score gain per unit of effort. It names the layer where a change belongs and gives the catalog recipe. PERDEDOR writes the plan; the operator reviews and applies changes, then scans again.

## Platforms

| Platform | Implemented checks | Agent and execution |
|---|---|---|
| Windows | 513 | Static native binary in the guest; x64, x86 and ARM64 builds |
| Linux | 195 | Static native binary in the guest; x86-64, i686 and aarch64 builds |
| Android | 206 | Python driver on the analyst host, using adb |
| macOS | 116 | Python driver, locally or over SSH |
| iOS | 73 | Python driver over SSH or against the Simulator |

Windows ARM64 execution remains unverified in the release record. On ARM, x86 instruction probes skip. Android uses a temporary native Linux helper for CPU and timing probes on x86 devices. The other mobile observations come through the host driver.

```diagram platforms
```

The catalog has 1,151 entries in total: 1,103 implemented, four planned and 44 not feasible. Privileges, architecture, profile and selectors can reduce the measured set. Windows and Linux retain frozen legacy agents for fallback checks. Catalog counts therefore differ from native registry counts.

## How it relates to other tools

| Tool | Main purpose | How PERDEDOR uses the work |
|---|---|---|
| al-khaser | Windows anti-debugging, VM, timing and other demonstrations | Maps upstream checks onto catalog techniques; excludes unsafe or out-of-scope actions |
| Pafish | Compact Windows VM and sandbox checks | Maps the inventoried functions to equivalent environment checks |
| VMAware | VM identification with a certainty score | Uses its technique vocabulary and compares coverage; exposure answers a different question |
| InviZzzible | Windows sandbox and instrumentation checks | Maps its configuration entries to checks |
| Mobile security suites | Emulator, root, jailbreak and app integrity checks | Separates observations available to a host driver from checks requiring an enrolled app |

These projects remain useful as independent observations. PERDEDOR adds a shared report format, a catalog across platforms, sourced family attribution and a fix order. Its score concerns expected malware behaviour, rather than certainty that a machine is virtual. The [checks page](perdedor-checks.md) gives coverage against pinned inventories, so scope can be compared without relying on impressions.

## Map of this section

| Page | Use it to |
|---|---|
| [Quickstart](perdedor-quickstart.md) | Run an agent, score a report and read a recorded example |
| [Architecture](perdedor-architecture.md) | Follow the scan and understand the catalog |
| [Scoring](perdedor-scoring.md) | Interpret exposure, uncertainty, coverage and trust |
| [Checks](perdedor-checks.md) | Find classes, upstream coverage and stated gaps |
| [Threats](perdedor-threats.md) | See which documented families use the techniques |
| [Hardening plan](perdedor-hardening-plan.md) | Prioritise changes and check regressions |
| [Integration](perdedor-integration.md) | Embed collection and progress tracking in a sandbox |
| [Landscape](perdedor-landscape.md) | Compare tools, research and patent ideas |

A score describes the environment at scan time. It does not establish analysis quality or prove that a particular sample will execute. Keep the report, evidence and selection with any comparison.
