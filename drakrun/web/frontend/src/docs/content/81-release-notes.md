---
title: Release notes
group: Project
summary: What changed, by month.
---
# Release notes

## December 2026

**Console**

- New sidebar, search with `Ctrl K`, a security dashboard, a redesigned report and a live page that fits one screen.
- Object viewer for every captured file, with bytes, strings and structure. YARA and Sigma rules can be built from evidence and tested before they are used.
- Threat map by country, state and city.
- Run video with a clock; events inside the video jump to their moment.
- Themes, saved views, and a profile picture for each account.

**Analysis**

- Script calls and debug output per process. Decrypted captures where TLS keys were seen.
- Linux behaviour model v1.2.
- The simulated DNS refuses names that cannot exist, as the real one does.
- Each analysis starts 3 seconds sooner.

**Hardening**

- Firmware and devices carry the identity of a real machine. Windows exposure score 39.7 to 61.3, Linux 38.0 to 52.9.

**Operations**

- System health monitor, PDF reports, faster search indexes.

## November 2026

**Investigation**

- Sign-in, roles and an audit log. Cases with evidence receipts, correlation, a case verdict and an analyst report.
- Workflows, alerts, detection-rule management, safelist and badlist.
- Search over all analyses, retention rules, legal hold and retrohunt.
- Versioned API with scoped tokens, TAXII, webhooks and SIEM output.

**Analysis**

- Recursive extraction, YARA-Forge and YARA-X rules, script and shellcode emulation, malware configuration extraction, memory forensics.
- Evidence engine, analyst rules and run quality beside the classifier.
- Behaviour graph. Windows system calls and WMI monitoring.
- Android runs with MobSF and Frida.

**PERDEDOR 2**

- Native agents for Windows and Linux, support for five platforms, the exposure score and a fix plan.

## Version 1.0, 8 November 2026

The public release. Windows, Linux and Android analysis, the network-less static VM, classifier, threat intelligence, containment, hardening and the console. See the [release](https://github.com/Chimera-Co/chimera/releases).

## October 2026

- Guest freezes traced and fixed in Xen; a memory error fixed in DRAKVUF and accepted upstream.
- Containment rebuilt so that it fails closed, with its test series.
- Linux detonation. Final presentation on 31 October.
