---
title: Overview
group: Start here
summary: What CHIMERA does, who it is for and where to start reading.
---
# CHIMERA documentation

CHIMERA is a malware analysis sandbox and investigation console. You give it a suspicious file. It examines the file without running it, runs it in a throwaway Windows, Linux or Android machine, records what it does, and puts the evidence, a verdict and the reasons in one report.

What sets it apart is where it watches from. Most sandboxes put a monitoring agent inside the machine that runs the malware, and malware can look for that agent. CHIMERA records Windows and Linux runs from the hypervisor underneath, with DRAKVUF on Xen. The [tour](tour.md) shows the console; [VMI, Xen and DRAKVUF](concepts-vmi.md) explains the idea.

```diagram pipeline
```

## Who it is for

- **Malware analysts and incident responders** who need the behaviour of a file, with the evidence behind each statement.
- **Security operations teams** who want submissions, cases, alerts and exports in one place, on their own hardware.
- **Researchers** who study sandbox evasion, introspection or malware classification, and need to know how a result was measured.

CHIMERA runs on one dedicated host. With the default local storage, samples, reports and captures stay on it. Lookups with outside intelligence services are off until an administrator turns them on, and they send hashes, addresses, domains and URLs, never the file.

**PERDEDOR** is the companion self-test for sandboxes. It measures how much of an analysis machine evasive malware could notice, and says what to fix first. It has [its own section](perdedor.md).

## See it in action

The ten-minute walkthrough was recorded on 31 October 2026. The console has changed since; the [tour](tour.md) has current pictures.

```diagram demo
```

## All pages

```diagram guide-map
```

## Who made it

CHIMERA started as a final-year project by Mantek Singh Burn, Anusha Tiwari and Shreyas Tekawade. It extends [DRAKVUF Sandbox](https://github.com/CERT-Polska/drakvuf-sandbox) by CERT Polska and uses [DRAKVUF](https://drakvuf.com/) by Tamas K Lengyel. [Editions and source](editions.md) says which parts are public.
