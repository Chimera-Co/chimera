---
title: Security model
group: Architecture
summary: What CHIMERA assumes is hostile, what protects the host, and what remains a risk.
---
# Security model

CHIMERA runs live malware on purpose, so its design starts from one assumption: **the guest is compromised**. Everything that comes out of a guest or a sample is hostile input, including file names, log lines, screenshots and archives.

```diagram trust
```

## What is protected

The host, the networks around it, the samples and case data, the integrity of the evidence, the clean snapshots, and the availability of the service.

## Boundaries and their controls

| Boundary | Controls |
|---|---|
| Guest to host | Hardware virtualisation; one disposable guest per run; per-slot locks; memory admission; teardown even after errors |
| Guest to network | A fail-closed firewall that lets guests reach the simulator only; a separate network namespace with no route out; IPv6 dropped; a check before every analysis |
| Sample to parsers | A virtual machine with no network card, a read-only root disk and throwaway scratch space; inside it, unprivileged containers with limits |
| Guest output to host code | Bounded readers, size and time limits, a separate process for the classifier |
| People to data | Sign-in, three roles, per-case visibility, lockout, session limits, a cross-site request header |
| Systems to data | Tokens that can carry scopes, an expiry and an address list. A token with scopes works on the versioned API only; give every system one |
| Data to intelligence services | Off by default; hashes, addresses, domains and URLs, never the file; an offline choice per submission |
| Data to your own systems | Webhooks, SIEM output and a hosted language model are off by default. They can carry report text, so an administrator chooses the target and the data policy |
| Evidence over time | Hash per file, signed manifest, read-only store, receipts, a tamper-evident audit log |

## Network containment

```diagram containment
```

Each firewall table is replaced in one step, and the guard rules stay active while the rest is updated. If any part is missing, the workers refuse to start. The [results](results.md) list every containment test, including spoofed addresses, fragments, IPv6 and killing the setup script halfway.

> [!NOTE]
> Guests have no path to the real internet. A sample that needs its real server will show less behaviour. That is a deliberate trade.

## What remains a risk

- **A hypervisor or device-model escape.** Xen and QEMU parse hostile state. Use a dedicated host that holds nothing else of value and sits on its own network segment.
- **Bugs in parsers and introspection tools.** The static VM limits the damage; it does not remove the bug. The shipped default is weaker: a restricted container on the host.
- **Shared hardware.** Side channels between guest and host are reduced by switching off hyper-threading, not eliminated.
- **The administrator.** Someone with root on the host can change both the evidence and the checks. The audit log makes changes visible, not impossible.
- **Captured files are still malware.** Samples and extracted objects download as encrypted archives; memory dumps and some other files do not. Open them only on a machine made for it.

## Safe operation

1. Dedicate the host. Do not use it for mail, browsing or development with credentials.
2. Keep the console on loopback or behind TLS, with sign-in on.
3. Require the VM for static analysis: set `backend = "vm"` and `vm_fallback_container = false`. The shipped default is a restricted container on the host, which is a weaker boundary.
4. If a containment check fails, stop submissions first and investigate second.
5. If you suspect a host compromise, recover from a trusted system. A service restart is not a recovery.

To report a weakness, contact a maintainer of the [repository](https://github.com/Chimera-Co/chimera) privately first. Please do not put the details in a public issue.
