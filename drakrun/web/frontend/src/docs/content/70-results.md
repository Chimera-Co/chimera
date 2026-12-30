---
title: Measured results
group: Results
summary: Containment, reliability, hardening, speed and classifier quality, with the numbers that are not flattering.
---
# Measured results

Every number here comes from a recorded run on the development host: one laptop with an Intel CPU, Xen 4.19.2 and Debian 12. Each section says how many runs it rests on. A result on your hardware can differ.

## Containment

The question: can a guest reach anything except the simulator? All tests passed on 19 October 2026. The Linux guest passed its own series on 20 October. The full series was not repeated after the later changes to Xen; the automatic check runs before every analysis.

| Test | What was tried | Result |
|---|---|---|
| C0 | The automatic check, before every test | Passed each time |
| C-1 | Apply the rules three times, displace the guard, tear down | Same rules each time; displacement repaired |
| C1, C2 | Name lookup and web request from the guest | Answered by the simulator |
| C3 | Direct connections to outside addresses | Answered by the simulator; 0 packets on Wi-Fi |
| C4 | The router of the local network | Simulator's page, not the router |
| C5 | Services on the host (SSH, API, Redis) | Refused |
| C6 | IPv6 | Dropped |
| C7 | Listening services while a guest runs | Screen access on loopback only; no DNS service on the host |
| C8 | A wrong setting that would open the Wi-Fi path | Traffic still went to the simulator |
| C9 | A real route added to the simulator's namespace | Still blocked, by the firewall |
| C10 | Forged addresses, tunnels, fragments, short lifetimes | Dropped or kept inside; 0 guest packets on Wi-Fi |
| C11 | Probing while the rules are re-applied and the script is killed | 60 of 60 probes stayed inside |
| C12 | Stop, restore, new address, three times | 3 of 3; restore took 3.42 to 3.50 s |
| C13 | Rights of the simulator's services | Unprivileged, no capabilities |

## Reliability

Under introspection the guest sometimes froze. The cause was a deadlock between Xen and its device model: removing a memory trap made the device model drop its map of guest memory and wait for a disk request that could not finish. A small Xen patch fixes it. A second fault, a use-after-free in DRAKVUF, was fixed here and accepted [upstream](https://github.com/tklengyel/drakvuf/pull/1886).

```diagram reliability
```

| Configuration | Before | After |
|---|---|---|
| Short hook list with registry reads | 2 of 6 | 10 of 10 |
| 276 API hooks | 11 of 13 | 10 of 10 |
| Full default hook list, with the DRAKVUF fix | 12 of 17 | 20 of 20 |

## Speed

Ten analyses of the same harmless program, one after another, with a two-minute window:

| Step | Mean | Range |
|---|---|---|
| Upload to finished report | 153.0 s | 148.2 to 162.2 s |
| Guest start to sample running | 17.0 s | 15.8 to 18.5 s |
| Execution window | 135.1 s | 131.1 to 142.8 s |
| Post-processing | 5.8 s | 0.4 to 11.3 s |

All ten finished, with no leftover guests and no packet that tried to leave. **But four of them had stopped recording 2 to 23 seconds into the window**: this series ran before the freeze described above was fixed. The times are still valid for the pipeline; the recordings of those four were not complete. That is why run quality is now checked for every run. In the 30 days to 31 December 2026 the development host ran about 1,600 analyses, mostly evaluation batches, with a median turnaround of 6 minutes 19 seconds. Those had longer windows and full static analysis.

## Hiding from evasive malware

The exposure score estimates the share of known evasive malware that would run normally. [Scoring](perdedor-scoring.md) explains the model. Higher is better; below 70 is a fail.

```diagram exposure-history
```

| Date | Windows | Linux | What changed |
|---|---|---|---|
| 9 Nov, first scan | 22.8 | | Starting point under the new score |
| 9 Nov, later | 38.6 | | Traces of use, then firmware and browser history |
| 26 Nov | 39.7 | 32.5 | Linux identity and activity |
| 4 Dec | 61.3 | 52.9 | Patched device identities, no virtio strings |

The Windows score of 61.3 has a 90 % interval of 40.4 to 74.0. It covers 102 of 106 techniques; 14 still give the guest away. Timing around instructions that leave the guest and the shape of the virtual hardware cost the most. An older score reached 100 on an easier scale, which is why it was replaced.

![The scan behind the current Windows score](scan.webp)

## Classifier

These figures are for the Windows model v1.0. Model versions are separate from CHIMERA versions: the public source ships the older model 0.1. They were measured on 31 December 2026 on 503 files first analysed after the model was trained, 245 of them malware. That is a harder test than a random split.

| Measure | v1.0 |
|---|---|
| Malware it called malicious | 57 of 245 (23 %) |
| Clean files it called malicious | 17 of 258 (6.6 %) |

On the same files a candidate, v1.1, called 82 % of malware malicious but also 14.7 % of clean files, so it was **not installed**. A model trained on CHIMERA's own runs is being tested on 120 files kept out of its training. The rule for installing it was fixed before the test: no more false alarms than today and at most 5 %, clearly more malware found, and better ranking overall. If it fails one of them, v1.0 stays.

This is also why the classifier is only one of [four engines](concepts-detection.md). On its own, v1.0 misses most new malware.

## What has not been measured

- Behaviour on other processors, other Windows versions or with many guests at once.
- The share of malware that changes its behaviour in this sandbox. The exposure score is an estimate from published reports, not an observation.
- Detection quality against commercial products.
