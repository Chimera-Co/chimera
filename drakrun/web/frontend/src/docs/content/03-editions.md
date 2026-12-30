---
title: Editions and source
group: Start here
summary: Which version these pages describe, what is public and what is not.
---
# Editions and source

These pages describe the **current version** of CHIMERA, as of 31 December 2026. The public repository holds an **earlier release**. This page says what that means for you.

| | Public source, v1.0 | Current version |
|---|---|---|
| Date | 8 November 2026 | December 2026 |
| Source | [Chimera-Co/chimera](https://github.com/Chimera-Co/chimera) | Not published |
| Guests | Windows 10, Debian 12, Android | The same, with newer guest images |
| File analysis | Parsers, YARA, capa, FLOSS, Ghidra, MobSF | Adds .NET decompilation, recursive extraction, YARA-Forge, YARA-X, script emulation, memory forensics |
| Verdict | Classifier and intelligence | Adds analyst rules, the evidence engine and run quality |
| Sign-in and roles | None; keep it on loopback | Accounts, roles, per-case access, scoped tokens, audit log |
| Cases, alerts, search, retrohunt | No | Yes |
| Integration API | Console API only | Versioned API, TAXII, webhooks, SIEM output |

## Reading these pages with the public source

- [Build from scratch](build-host-xen.md) is written for the **public source** and matches the files in it.
- All other pages describe the **current version**: concepts, architecture, console, administration and integration. Parts of them do not exist in v1.0.
- Paths such as `docs/chimera/...` or `research/...` name files in the source tree of the current version. Some are not in the public repository.
- Settings are given with the current version's defaults. In v1.0, `drakrun/lib/config.py` is the reference.

## PERDEDOR

PERDEDOR's source and downloads are not public. Its method, checks, scoring and results are documented [here](perdedor.md) in full, because a score means little if nobody can see how it is made.

## Licence and origin

CHIMERA is built on DRAKVUF Sandbox and keeps its licence; read [LICENSE](https://github.com/Chimera-Co/chimera/blob/master/LICENSE) in the repository before you use or redistribute it. DRAKVUF, Xen, LibVMI and the analysis tools have their own licences. [How it was built](how-it-was-built.md) lists what came from where.
