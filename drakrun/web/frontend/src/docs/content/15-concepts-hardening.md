---
title: Anti-detection hardening
group: Concepts
summary: How the guests are made to look like real computers, and what still gives them away.
---
# Anti-detection hardening

Evasive malware checks whether it is running in a sandbox and, if it is, does nothing interesting. Moving the
monitor out of the guest (VMI) removes the agent, but the virtual machine itself still has tell-tale signs:
firmware strings that say "Xen", emulated devices, two CPUs and little memory, a CPUID bit that announces a
hypervisor, an idle mouse, an empty user profile. Hardening means removing or disguising those signs, and then
**measuring** whether it worked.

## What sandbox detection looks for

PERDEDOR tags each of its checks with one of four categories. They are a useful map of the whole problem:

| Category | Examples | Typical fix |
|---|---|---|
| Environment artifact | SMBIOS vendor "Xen", ACPI OEM ID, Xen platform PCI device, virtual disk model, MAC address prefix of a hypervisor vendor, few CPUs, little RAM | Configuration of the VM and its firmware |
| Timing | RDTSC around an instruction that causes a VM exit, uptime | Hard; partly unavoidable under VMI |
| Behavioural interaction | No mouse movement, no recent files, few installed programs, fresh user profile | A lived-in guest image and simulated input |
| Design-specific | Quirks of one analysis platform or build | Case by case |

## Measures in CHIMERA

| Area | Measure | How |
|---|---|---|
| Firmware strings | Real-looking SMBIOS manufacturer, product and BIOS strings | `smbios=[…]` in the guest's xl configuration template |
| ACPI tables | The host's ACPI OEM IDs instead of "Xen", no WAET table, a thermal zone | An `hvmloader` built from small patches with the host's identity (`scripts/chimera/firmware/build-host-firmware.sh`), selected with `firmware_override`; takes effect on a cold boot of `vm-0` |
| Hardware records | Caches, ports, slots, fans, probes and the memory module, as the host reports them, with made-up serial numbers; voltage and current probes are added where the host has none | The same build: `smbios_firmware` |
| Device identity | The host's PCI subsystem, graphics, sound and monitor IDs instead of QEMU's | The same build: `device_model_override` |
| Devices | No Xen platform PCI device, a real disk model string, a MAC address with a real vendor prefix, a second, unconnected card that Windows lists as Wi-Fi; later Windows arms restore emulated HD Audio with changed device IDs | `xen_platform_pci=0`, `device_model_args_hvm` for device identity, `vif … mac=`; H7 adds `soundhw = "hda"` with the patched device model |
| Size | 4 vCPUs and more than 4 GiB of memory | Install parameters of the golden image |
| CPUID and hypercalls | Hypervisor-present bit cleared, no `0x40000000` leaves, `VMCALL` fails as on a physical machine, the time of a `CPUID` is corrected towards that of one | A patched Xen with `hypervisor=0` in the guest's `cpuid` line. On an unpatched Xen: DRAKVUF `cpuidmon` with `-s`, which hides the bit and the leaves but makes `CPUID` slower |
| Security settings | Defender, UAC and SmartScreen look as on an ordinary PC to the sample, although they are off | DRAKVUF `regmon` with `--regmon-answers` |
| Name lookups | Names that cannot exist are refused, as by a real DNS server | `chimera-dns` |
| Human input | Mouse movement | DRAKVUF `hidsim` (without `--hid-random-clicks`: its cursor jumps trip mouse-speed checks) |
| Lived-in guest | Everyday applications, dated documents, browser and shell history; on Linux an XFCE desktop with an ordinary user | Prepared in a `modify-vm0` session (Windows) or by the Linux image build |
| Launch context | The sample starts from a normal Explorer session, not from a job object or an unusual parent | Checked before every snapshot commit |

The runtime measures are DRAKVUF options in `/etc/drakrun/config.toml`:

```toml
[drakrun]
plugins = ["apimon", "clipboardmon", "exmon", "filetracer", "memdump", "procmon", "regmon",
           "socketmon", "tlsmon", "cpuidmon", "hidsim"]
extra_drakvuf_args = { "--regmon-answers" = "/etc/drakrun/registry-answers.txt" }   # "-s" = true on an unpatched Xen
```

## Measuring it: experiment arms

The early hardening steps were introduced as **arms**: snapshots plus VM profiles that can be switched in and out
with `scripts/chimera/arms/chimera-arm use <ARM>`, so each measure is measured against the previous one rather
than assumed.

| Arm | Contents |
|---|---|
| A0 | Baseline: the guest with Xen defaults |
| H1 | SMBIOS strings, no Xen PCI device, no sound card, 4 vCPUs and more memory, real MAC prefix, disk model, first guest realism; measured without and with `cpuidmon -s`, `hidsim` and both, which then stayed on |
| H2 | H1 plus the host's ACPI OEM IDs, SMBIOS OEM strings and the remaining virtual devices removed |
| H3 | H2 plus a set of everyday applications installed in the guest |

Each arm is scanned several times with PERDEDOR, al-khaser and Pafish run as samples through the normal analysis
path, **with the DRAKVUF plugins attached**, because a guest that looks clean without instrumentation can still
give itself away under it. Results are reported per check (how often it fired), not as one number. On H3 the
old PERDEDOR score reached 100.0 while al-khaser still reported detections, listed below. That is why the score was
replaced. On the current one the Windows guest has 61.3, which is a fail; see [Measured results](results.md).
See [Evasion verification](verification.md) for how to run such scans.

> Some techniques in third-party evasion-detection tools are excluded from CHIMERA's scans because running them
> destabilises the guest. Their results are not part of any reported score.

## What is still detectable

- **Timing.** The patched Xen hides most of the exit's cost from `RDTSC; CPUID; RDTSC`, the usual check. The exit still happens, and the correction has to be measured and tuned for each processor. Other instructions that
  exit, and clocks other than the TSC (a thread that counts, the HPET), still show the cost of virtualisation. On an
  unpatched Xen, `cpuidmon -s` makes the usual check slower, not faster.
- **Hardware sensors and tables.** Remaining sensor checks, the number and shape of ACPI/SMBIOS tables,
  and the QEMU device set (network card, graphics) beyond their name strings.
- **EPT and altp2m side effects** specific to how DRAKVUF traps memory.
- **Teaching to the test.** PERDEDOR's thresholds are the project's own, so any "harder to detect" claim also
  needs the independent suites (al-khaser, Pafish).

Deeper anti-evasion work (sensors, CPUID exit timing, ACPI tables, launch parent) is in
[future scope](limitations.md).
