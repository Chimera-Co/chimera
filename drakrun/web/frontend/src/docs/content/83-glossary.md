---
title: Glossary
group: Project
summary: The terms these pages use.
---
# Glossary

| Term | Meaning |
|---|---|
| **altp2m** | A Xen feature that keeps several views of guest memory. DRAKVUF shows the guest a clean view and uses another for its traps. |
| **Arm** | A named guest snapshot with its settings, kept so that hardening steps can be compared. |
| **Artefact** | Any file received or produced in an investigation. |
| **ATT&CK** | MITRE's catalogue of attacker techniques, such as T1055 for process injection. |
| **capa** | A tool that finds capabilities in programs, such as “encrypts data”. |
| **Containment** | The firewall and network setup that keeps guests away from every real network. |
| **Defanged** | Written so that it cannot be clicked, such as `hxxp://example[.]com`. |
| **Detonation** | Running a sample in a guest to see what it does. |
| **dom0** | The privileged domain on a Xen host. It runs the toolstack, DRAKVUF and the services. |
| **DRAKVUF** | The introspection engine that records guests from outside. |
| **EPT** | Hardware page tables controlled by the hypervisor. Their permissions make traps possible. |
| **Evidence engine** | The part of the verdict that adds up measured weights of findings. |
| **Exposure score** | PERDEDOR's estimate of the share of evasive malware that would run normally. |
| **FLOSS** | A tool that recovers hidden strings from programs. |
| **Golden image** | The clean guest from which snapshots are taken. |
| **Guest** | A virtual machine. Here, the one that runs the sample. |
| **HVM, PVH** | Two kinds of Xen guest: fully virtualised, and light without emulated devices. |
| **INetSim** | A simulator of common internet services. |
| **IOC** | Indicator of compromise: a hash, address, domain or path to look for. |
| **LibVMI** | The library that turns raw guest memory into operating-system structures. |
| **PCAP** | A file with captured network traffic. |
| **Retrohunt** | Scanning stored samples with new rules. |
| **Run quality** | Whether a recording was complete: good, degraded or broken. |
| **Settled** | No late stage is pending any more. |
| **Sigma** | A rule format for events in logs. |
| **Static VM** | The guest without a network card where files are parsed. |
| **TLP** | Traffic Light Protocol: who may receive a piece of information. |
| **Trap** | A point where the hypervisor stops the guest so that DRAKVUF can look. |
| **VMI** | Virtual-machine introspection: reading a guest from the hypervisor. |
| **YARA** | A rule format for patterns in files and memory. |
