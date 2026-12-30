---
title: A tour of the console
group: Start here
summary: The console in pictures, from submitting a file to closing a case.
---
# A tour of the console

These pictures come from the development host. The runs, cases and alerts in them are evaluation batches: public malware samples, clean programs and the project's own test files.

## Submit a file

Drop a file, choose the machine it should run on and start. CHIMERA identifies the format from the content and suggests a platform. The page shows what the chosen guest looks like to the sample, how long the run lasts and whether any outside lookup is allowed.

![Submitting a sample: the file, the platform and a summary of what will happen](upload.webp)

## Read the report

The report opens with the verdict and why. Four engines answer separately, and the report shows each answer. In this run of an AgentTesla sample the classifier, the analyst rules and threat intelligence say malicious, and the evidence engine says suspicious.

![The analyst view: verdict, engines, model score and intelligence for one run](report.webp)

Someone who has to decide, rather than investigate, reads the executive view: what the file is, what it did, what to block and who should do it.

![The executive view of the same run, with the actions to take](report-executive.webp)

## Follow the behaviour

Every signature says in plain words what was found. For behaviour it also gives the time and the process, and most name an ATT&CK technique. Open one to see the events behind it.

![Signatures of the run, most severe first](report-behaviour.webp)

The behaviour graph draws the same evidence as a picture: which process started which, what each one touched, and which findings belong to it.

![The behaviour graph with the evidence engine's reasons beside it](graph.webp)

## Look at the traffic

Guests reach a simulated internet only. The report still shows who the sample tried to contact, with the name lookups, requests and network signatures.

![Network view of a RedLine sample: Telegram and IP-lookup services it asked for](report-network.webp)

## Read the code

With decompilation on, .NET programs come back as C#, the most interesting functions of native programs as C, and scripts with the layers removed that CHIMERA can decode.

![Decompiled source of a .NET sample, with its notable code listed](report-code.webp)

## Linux, too

Linux programs run in a Debian desktop and get the same report. This is a coin miner that writes a cron job and unpacks a second program.

![A Linux miner: cron persistence, a known mining pool and a packed file](report-linux.webp)

## Work on a case

A case keeps files, runs, findings and the closing decision together. It has its own verdict over everything in it, and shows how the files relate.

![A demonstration case with 39 runs, its verdict and the links between its files](case.webp)

## See the whole picture

The dashboard answers what came in, how much of it was bad and how fast it was handled. The threat map places the servers that flagged runs contacted.

![Dashboard over 30 days of evaluation batches: volume, verdicts, detection time and file formats](dashboard.webp)

![Threat map: public addresses seen in flagged runs, by country](threat-map.webp)

## Measure the sandbox itself

Verification runs show how well the guests hide from evasive malware. The score is strict and is published as it is.

![Exposure score of the Windows and Linux guests over time](verification.webp)

## Pick a theme

The console has seven colour schemes, each in light and dark, including a high-contrast and a colour-blind safe one.

![The same report in the light theme](report-light.webp)

Next: [Operating the platform](operating.md) explains each step, and [Reading reports](reports.md) explains how much a result can support.
