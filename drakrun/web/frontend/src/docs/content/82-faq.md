---
title: Questions and answers
group: Project
summary: Short answers to what people ask first.
---
# Questions and answers

## Can I run it in a cloud VM or on a Mac?

No. DRAKVUF needs direct access to Intel VT-x with extended page tables. Nested virtualisation, cloud machines and Apple hardware do not provide that. You need a physical Intel machine that you can dedicate to it.

## What hardware do I need?

The development host is a laptop with 16 GB of memory, which is the practical minimum. A Windows guest takes 5 GB, a Linux guest 4 GB and the static VM about as much, so while the static VM is working only one guest fits beside it. Take 32 GB or more to run several. Raw recordings are large, about half a gigabyte per run before compression, so use a fast disk of 500 GB or more.

## Does malware notice it?

Some does. The current exposure score says that about 61 % of known evasive malware would run normally in the Windows guest. There is no monitoring agent to find, but timing and virtual hardware still give signs. [Results](results.md) has the details.

## Are my files sent anywhere?

With the default local storage, files stay on the host; an S3 store can be configured instead. Lookups are off by default, and when they are on they send hashes, IP addresses, domains and URLs, never the file. Each submission can also be marked offline. Webhooks, SIEM output and language-model features can carry report text; all are off until an administrator sets them up.

## Do samples reach the real internet?

No. Guests talk to a simulator. The firewall also blocks the setting that would otherwise open a real connection; that case is part of the [containment tests](results.md).

## The report shows nothing. Is the file clean?

Not necessarily. Look at the run quality first. The file may have waited, needed an argument, missed its server or noticed the sandbox. Read the static findings and try a longer run.

## Why do the engines disagree?

They know different things. A new file may look harmless to threat intelligence and malicious to the behaviour rules. See [How a verdict is made](concepts-detection.md).

## How is it different from CAPE or Cuckoo?

Those record from inside the guest with an injected monitor. That gives rich detail and is easier to run, and malware can look for the monitor. CHIMERA records from the hypervisor, which is harder to notice and harder to set up. Many teams would do well with both.

## Can I add my own rules?

Yes. YARA rules go through a test on captured evidence before a wider hunt, and any built-in rule can be switched off with a reason.

## Is it finished?

It works, and it is still being developed. [Limitations](limitations.md) lists what is missing.
