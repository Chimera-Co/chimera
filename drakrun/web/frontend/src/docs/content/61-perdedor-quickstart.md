---
title: Quickstart
group: PERDEDOR
summary: Run a local agent, assess its report on the host and read the recorded fixture output.
---
# Run and read a scan

> [!NOTE]
> PERDEDOR is not public, so there is nothing to download here. This page shows how it is used.

Use PERDEDOR to test an analysis image before relying on it. Run the native agent inside the guest, bring its JSON report back, and score it on the analyst host. These instructions describe version 2.4.0. 

## Run the agent

Choose the binary for the guest platform and architecture. For a Linux x86-64 guest, place the binary in the current directory and run:

```bash
chmod +x perdedor-linux-x86_64
./perdedor-linux-x86_64 --profile quick --no-network --report report.json --progress progress.jsonl
```

For a Windows x64 guest:

```bat
perdedor-windows-x64.exe --profile quick --no-network --report report.json --progress progress.jsonl
```

The native agent needs no installed interpreter or extra runtime. The quick profile is a starting point. The standard and deep profiles include more expensive observations and can take longer. Save the progress file as well as the final report when automating collection.

Exit code 0 means the named report file was written. It does not mean the sandbox passed. Exit 1 means an output error; exit 2 means invalid arguments. A failed probe becomes an error finding and can coexist with a successful agent exit. See [integration](perdedor-integration.md) for unfinished scans.

## Score and make a plan

On the analyst host, use Python 3.10 or newer. Install the host wheel from the same release and copy back the report:

```bash
python3 -m pip install ./perdedor-*-py3-none-any.whl
perdedor score report.json
perdedor plan report.json --markdown plan.md
```

The native binary prints counts and directs you to the host scorer. The catalog needed for exposure assessment lives on the host. Review the score together with coverage, interval, evidence and trust grades. The plan contains proposed changes; PERDEDOR never applies them.

The CLI can also launch a local agent or drive another platform:

```bash
perdedor test linux --agent ./perdedor-linux-x86_64 --profile standard
perdedor test android
perdedor test macos
perdedor test ios -- --simulator booted
```

Use an explicit `--agent` for Linux i686 or aarch64. Automatic lookup defaults to the x86-64 binary. Android requires adb access. macOS supports local execution or SSH; iOS supports SSH or the Simulator.

## Choose what runs

| Option | Purpose |
|---|---|
| `--profile quick` | Cheap checks |
| `--profile standard` | Default selection |
| `--profile deep` | Includes slow and interactive probes |
| `--only PATTERN` | Select IDs or catalog groups |
| `--skip PATTERN` | Exclude IDs or catalog groups |
| `--no-network` | Exclude checks that send traffic |
| `--param KEY=VALUE` | Override a probe parameter |
| `--list-checks` | Show the selected platform checks and exit |
| `--seed N` | Reproduce the shuffled order for the same selection |

Patterns include ID globs and selectors beginning with `class:`, `category:`, `technique:`, `cost:` or `tag:`. Quote globs so the shell does not expand them. Interactive checks run under deep or when explicitly selected.

```bash
./perdedor-linux-x86_64 --profile standard --only 'class:cpu' --no-network --report cpu-report.json
```

## Read the recorded example

From a checkout with the host package installed:

```bash
perdedor score tests/selftest/reports/report-fail.json
```

The output includes:

```text
Perdedor exposure score (linux): 63.4/100  [FAIL]
  Raw: 90 % interval 43.3-82.1; measured techniques only: 63.4; coverage 100% (87/87 techniques tested, 2 detected)
  Net: no baseline (pass --baseline <profile|file> to calculate net exposure)
  threat model: catalog/threats.json (11 families)
```

This is a synthetic fixture, not a scan of a machine. Its detections are `cpu.hypervisor_bit` and `cpu.brand_string`. Full technique coverage does not mean strong evidence: the fixture lacks raw observations and corroborating checks, so its overall trust grade is D.

The bands are pass at 90 or above, warn from 70 up to 90, and fail below 70. Higher exposure means more of the modelled evasive population is expected to proceed. Missing observations are estimated, never counted as clean. The [scoring page](perdedor-scoring.md) explains the interval and the limits of that interpretation.

Keep a report before changing the image. Afterwards, use `perdedor compare before.json report.json` and make a new plan with `--previous before.json`. The [hardening guide](perdedor-hardening-plan.md) explains how to distinguish a measured improvement from a check that stopped running.
