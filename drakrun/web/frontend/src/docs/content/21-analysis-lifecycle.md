---
title: Life of an analysis
group: Architecture
summary: What happens between the upload and the settled report, and how long each part takes.
---
# Life of an analysis

An upload becomes several jobs that run at the same time. This page follows one file through them.

```diagram lifecycle
```

## 1. Intake

The API checks the caller's role and quota, reads the file's real type and stores one copy by its SHA-256. The sample is saved without execute permission. A receipt records who sent it, when and for which case. Jobs then go to Redis queues.

## 2. The fast static pass

The static VM identifies the format, runs parsers and YARA and returns findings as soon as it is done, often while the sample is already running. This early answer is marked as preliminary.

## 3. The guest

1. The worker takes a free guest slot and checks that there is enough memory.
2. It runs the containment check. If the firewall is not exactly as expected, the analysis does not start.
3. It restores the guest from its snapshot. Measured: 3.4 to 3.5 seconds for the Windows snapshot.
4. A small helper copies the sample in.
5. DRAKVUF attaches from dom0, starts recording and has the sample started the way a user would.

From here the live page shows the screen, the processes and the findings as they come.

## 4. The end of the run

The run ends when its time is up, when you press **Finish now**, or when the guest stops making progress. Then the guest is **destroyed**, also after an error. The next run starts from the clean snapshot again.

## 5. Post-processing

Raw logs become normalised events: one format for processes, files, registry, network and API calls, each with a time and a process. Behaviour rules work on those events. The process tree and the classifier features are read from the monitor's own logs.

## 6. Verdict and first report

The engines answer and the report is written. The job is now `finished`.

## 7. Late results

Slower work continues: decompiling, extracting files from files, scanning memory dumps, online lookups. Each result can change the report and the verdict. When no stage is pending any more, the analysis is `settled`.

> [!IMPORTANT]
> `finished` means the run is over. `settled` means nothing is still pending. A late stage may have failed, and a later re-run can still change the report. Automation should wait for `settled`.

## What is kept

| Item | Kept as |
|---|---|
| Sample | One read-only copy by hash, until the retention rule removes it |
| Report and features | JSON, with a signed manifest of every file's hash |
| Raw monitor logs | Can be compressed without losing a byte and still be read at any position (off by default) |
| Network capture | PCAP, plus a decrypted copy when TLS keys were seen |
| Memory dumps, screenshots, video | With the analysis |
| Guest disk | Reset before the next run; files the sample changed can be collected from it first |

Services and queues are listed in [Architecture](architecture.md).
