---
title: Tools and research
group: PERDEDOR
summary: Compare the scope of related test tools, evasion catalogs, research and patent ideas.
---
# Tools, research and patents

Use this comparison to choose independent evidence and understand PERDEDOR's scope. It follows the landscape recorded with version 2.4.0, reviewed in November 2026. It is a source-based comparison, not a new evaluation of the linked projects or products.

## Environment test tools

| Project | What it is for | Relationship to PERDEDOR |
|---|---|---|
| [al-khaser](https://github.com/ayoubfaouzi/al-khaser) | Windows anti-debugging, VM, timing and other demonstrations | A source of technique mappings; invasive demonstrations fall outside the environment-test contract |
| [Pafish](https://github.com/a0rtega/pafish) | Compact Windows VM and sandbox checks | A reference inventory for commonly copied checks |
| [VMAware](https://github.com/NotRequiem/VMAware) | VM identification across Windows, Linux and macOS | Its certainty score concerns VM presence; PERDEDOR estimates evasive-family survival |
| [InviZzzible](https://github.com/CheckPointSW/InviZzzible) | Windows sandbox and instrumentation checks | Configuration entries map to catalog techniques |
| [systemd-detect-virt](https://github.com/systemd/systemd) | Linux virtualisation and container detection | Provides a reference inventory for Linux isolation signals |
| [anti-emulator](https://github.com/strazzere/anti-emulator) | Android emulator properties, files and interfaces | Supplies emulator observations for the Android catalog |
| [RootBeer](https://github.com/scottyab/rootbeer) | Android root detection | Distinguishes host-visible observations from app-native checks |
| [freeRASP](https://github.com/talsec/Free-RASP-Android) | App self-protection, including root, hooks and emulators | Some callbacks require an enrolled app and cannot be replaced by shell heuristics |
| [IOSSecuritySuite](https://github.com/securing/IOSSecuritySuite) | iOS jailbreak, debugger and simulator checks | Supplies mappings and explicit limits for the shell driver |

PERDEDOR combines findings through a shared catalog, attributes techniques to sourced families and ranks fixes by gain per effort. These tools can still provide corroborating observations. Exact coverage belongs in the [checks table](perdedor-checks.md), which uses pinned revisions rather than older landscape percentages.

## Rules and vocabularies

[Check Point Evasions](https://evasions.checkpoint.com/) describes techniques and countermeasures. [capa rules](https://github.com/mandiant/capa-rules) recognise capabilities in binaries. [CAPE signatures](https://github.com/CAPESandbox/community) recognise behaviour during analysis. These describe what a sample does; a PERDEDOR check measures whether the corresponding environmental tell is present.

[ATT&CK](https://attack.mitre.org/techniques/T1497/), the [Malware Behavior Catalog](https://github.com/MBCProject/mbc-markdown) and [Unprotect](https://unprotect.it/) provide identifiers and references. Mapping them does not turn every evasion behaviour into a safe probe. Packing, anti-forensics and attacks on monitoring remain outside scope.

## Sandbox approaches

The landscape contrasts hypervisor monitoring, in-guest monitoring, interactive analysis and physical targets. [VMRay's whitepaper](https://www.vmray.com/resources/vmray-technology-whitepaper/) describes hypervisor observation. [Joe Sandbox](https://www.joesecurity.org/joe-sandbox-hypervisor) describes hypervisor and bare-metal analysis. CAPE and Cuckoo use in-guest monitoring; DRAKVUF observes from outside the guest.

Monitoring location changes which instrumentation tells exist. Firmware, devices, network configuration and usage traces can still reveal an analysis environment. Physical targets also have identity and history. PERDEDOR has not been evaluated against the commercial products in that comparison, so their stated approaches are context, not measured exposure results.

## Research behind the design

| Work | Question or result used by the project | Consequence for PERDEDOR |
|---|---|---|
| [BareCloud, 2014](https://www.usenix.org/conference/usenixsecurity14/technical-sessions/presentation/kirat) | Compared behaviour on physical, emulated and virtualised targets | Different sample behaviour is the reference question; the score estimates rather than measures it |
| [Spotless Sandboxes, 2017](https://www.ieee-security.org/TC/SP2017/papers/429.pdf) | Usage traces distinguished analysis machines from ordinary machines, including physical targets | Motivates wear-and-tear checks |
| [SandPrint, 2016](https://christian-rossow.de/publications/sandprint-raid2016.pdf) | Probes clustered sandbox reports using environmental fingerprints | Motivates identity and configuration checks |
| [AVLeak, 2016](https://www.usenix.org/conference/woot16/workshop-program/presentation/blackthorne) | Antivirus emulators exposed environment and execution inconsistencies | Motivates emulator and instruction-behaviour checks |
| [Longitudinal Windows study, 2022](https://research.utwente.nl/en/publications/a-systematical-and-longitudinal-study-of-evasive-behaviors-in-win/) | The technique mix changed over time | Motivates prevalence estimates and upstream review |
| [Prevalence study, 2021](https://arxiv.org/abs/2112.11289) | Compared evasive-technique use across collection periods | Informed the scoring lab's base-rate discussion |

The papers study different sample populations and definitions. Their results are not interchangeable prevalence measurements. The project's threat-method notes identify which longitudinal figures were checked in detail; this page does not combine them into a new statistic.

## Patent ideas in the source review

The landscape records patents as related ideas. This table describes that relationship and does not assess legal scope or implementation clearance.

| Patent | Recorded idea | Relationship |
|---|---|---|
| [US10546128B2](https://patents.google.com/patent/US10546128), with related US11144642 | Present analysis indicators on end hosts to keep evasive malware dormant | Reverses the operator's objective: the same indicators can discourage execution |
| [US9917855B1](https://patents.google.com/patent/US9917855B1/en) | Mixed analysis and VM interruption to expose evasive behaviour | Relates to debugger and exception checks |
| [US11416611](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/11416611) | Counter samples that restrict behaviour after recognising analysis | Relates to the behaviour the exposure model estimates |

## Remaining limits and maintenance

PERDEDOR deliberately avoids kernel-driver requirements and unsafe demonstrations. Host-side mobile drivers cannot prove app-scoped integrity. Windows and Linux have recorded guest runs, and macOS has a runner test; Android devices, iOS devices and macOS VMs were fixture-tested in the landscape record. Fixture success is not a live-target result.

The watcher tracks 30 upstream sources, including test suites, catalogs, monitoring components and platform projects. Inventories capture reviewed revisions. A moved release, tag, commit or watched page prompts review, then a mapping, bounded implementation or stated exclusion. The [architecture](perdedor-architecture.md) explains how those decisions enter the catalog and the assessment.
