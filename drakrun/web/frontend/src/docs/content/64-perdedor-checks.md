---
title: Checks and coverage
group: PERDEDOR
summary: Find the check classes, compare pinned upstream inventories and understand the remaining gaps.
---
# Checks and upstream coverage

Use the catalog to find what PERDEDOR measures and where a missing observation comes from. This page uses version 2.4.0. Its committed catalog has 1,151 entries: 1,103 implemented, four planned and 44 not feasible. These are check counts. Upstream coverage counts named techniques, which can map to several checks.

## Categories and classes

The four categories contain 19 classes. Examples below are implemented catalog IDs. They illustrate scope; a particular platform, privilege level or profile may still skip them.

| Category | Class | Example check and observation |
|---|---|---|
| Environment artifacts | CPU | `android.env.cpuid_hypervisor_bit`: hypervisor flag |
| Environment artifacts | Firmware | `linux.env.dmi_bios_vendor`: firmware identity |
| Environment artifacts | Hardware | `android.env.gpu_renderer`: graphics identity |
| Environment artifacts | Resources | `android.env.memory_size`: provisioned memory |
| Environment artifacts | Guest tools | `linux.env.guest_kernel_modules`: integration drivers |
| Environment artifacts | Artifacts | `linux.env.device_tree_hypervisor`: exposed interfaces |
| Environment artifacts | Containers | `linux.env.systemd_detect_virt`: isolation report |
| Environment artifacts | Emulators | `android.env.build_fingerprint`: emulator build identity |
| Environment artifacts | Mobile device | `android.design.telephony_signals`: phone hardware signals |
| Timing | Timing | `android.timing.rdtsc_cpuid_vmexit`: VM-exit timing |
| Behaviour and interaction | Human | `linux.behavioural.desktop_session`: desktop activity |
| Behaviour and interaction | Wear and tear | `android.behavioural.installed_packages`: software history |
| Design-specific | Identity | `android.design.locale_timezone`: locale consistency |
| Design-specific | Analysis tools | `android.design.analysis_packages`: tool artifacts |
| Design-specific | Debugger | `android.design.tracer_pid`: tracing state |
| Design-specific | Instrumentation | `android.design.frida_paths`: framework artifacts |
| Design-specific | Network | `android.design.avd_default_subnet`: emulator network defaults |
| Design-specific | OS configuration | `linux.design.kernel_lockdown`: security configuration |
| Design-specific | Integrity | `android.design.magisk_paths`: root artifacts |

Class membership comes from the technique, rather than the short category segment in an ID. For example, a check with `design` in its name can belong to an environment class. IDs stay stable after release.

## Coverage of pinned upstream projects

The table is regenerated from committed inventories and catalog mappings. It describes those revisions, not current upstream heads. Missing is zero in every row. The final column excludes not-feasible entries from the denominator.

| Project and revision | Total | Covered | Planned | Not feasible | Covered of all | Of feasible |
|---|---|---|---|---|---|---|
| VMAware v2.8.2 | 81 | 73 | 0 | 8 | 90.1% | 100.0% |
| al-khaser v1.1.0 | 177 | 156 | 0 | 21 | 88.1% | 100.0% |
| Pafish v0.6 | 58 | 58 | 0 | 0 | 100.0% | 100.0% |
| InviZzzible d6fa72cb4d51 | 162 | 161 | 0 | 1 | 99.4% | 100.0% |
| Check Point Evasions 4cda4b058641 | 110 | 98 | 2 | 10 | 89.1% | 98.0% |
| ATT&CK v20.1 | 7 | 7 | 0 | 0 | 100.0% | 100.0% |
| MBC v3.2 | 9 | 5 | 0 | 4 | 55.6% | 100.0% |
| anti-emulator f2b669a54980 | 13 | 11 | 2 | 0 | 84.6% | 84.6% |
| freeRASP Android v19.3.0 | 22 | 19 | 0 | 3 | 86.4% | 100.0% |
| freeRASP Flutter v8.2.4 | 22 | 18 | 0 | 4 | 81.8% | 100.0% |
| IOSSecuritySuite 2.3.0 | 12 | 10 | 0 | 2 | 83.3% | 100.0% |
| RootBeer 0.1.2 | 17 | 16 | 1 | 0 | 94.1% | 94.1% |
| systemd v262.2 | 30 | 30 | 0 | 0 | 100.0% | 100.0% |
| capa rules v10.0.0 | 91 | 39 | 0 | 52 | 42.9% | 100.0% |
| CAPE signatures 9d9156384fd4 | 73 | 69 | 0 | 4 | 94.5% | 100.0% |

An implemented equivalent takes precedence. Otherwise an item is planned, not feasible or missing according to its mapping and scope decision. A broad name pattern can overstate coverage, so equivalence mappings need review as carefully as probe code. Coverage does not establish that the check exactly reproduces every upstream threshold.

```bash
perdedor coverage --markdown
perdedor coverage --tool al-khaser
perdedor upstream check --offline
```

## Planned checks

These are the remaining planned entries, including their current reasons:

| Check | Why it remains planned |
|---|---|
| `android.env.qemu_arm_breakpoint` | Needs a guarded ARM native helper; adb cannot execute the observation safely by itself |
| `android.design.rootbeer_native_load` | Requires loading RootBeer's JNI library in an app; host-side linker presence is not equivalent |
| `win.design.exclusive_create_file` | A sharing violation also occurs with ordinary readers, so it cannot identify a debugger |
| `win.design.exclusive_load_library` | Loader mappings and ordinary readers can deny exclusive access on clean systems |

The Windows placeholders return skipped until a reliable observation exists. Planned is not a detection result and must not count as coverage by an implemented check.

## Why entries are not feasible

All not-feasible entries appear below. Names omit the prefix shown in the first column. Shared reasons group related entries.

| Prefix | Entry names | Reason |
|---|---|---|
| `android.design.` | `app_tampering` | Needs a chosen app and trusted signing/hash baseline |
| `android.design.` | `device_binding` | Needs app secrets and a prior binding; unrelated secrets are private |
| `android.design.` | `in_process_hook_integrity` | Needs trusted bytes and inspection inside the app |
| `android.design.` | `play_integrity_verdict` | Needs an enrolled app, service tokens and verifying backend |
| `android.design.` | `policy_freerasp_lifecycle_callbacks`, `policy_obfuscation_issues` | Lifecycle callbacks and package attributes are not environment checks |
| `ios.design.` | `app_device_binding`, `app_integrity`, `runtime_hooks`, `store_origin` | Require app-specific identity, trusted baselines or in-process validation |
| `ios.design.` | `sandbox_write_escape` | Writing outside a container violates the contract |
| `ios.design.` | `screen_lock` | No stable supported shell interface proves passcode state |
| `ios.env.` | `sensor_samples` | Requires an entitled device app |
| `linux.env.` | `amd_sev_msr` | Privileged MSR access can destabilise guest emulation |
| `linux.env.` | `eip_overflow` | Can crash Xen guests |
| `macos.env.` | `fan_rpm` | No portable standard-command interface; fanless devices are legitimate |
| `macos.env.` | `raw_cpuid` | Requires native code the driver does not install |
| `macos.timing.` | `vmexit_cycles` | Requires guarded native timing; SSH latency is not equivalent |
| `win.design.` | `dbg_set_debug_filter_state` | Changes a system-wide kernel debug filter |
| `win.design.` | `low_fragmentation_heap` | Depends on unstable, undocumented heap offsets |
| `win.design.` | `nt_system_debug_control` | Depends on privilege/configuration; direct debugger checks already cover the state |
| `win.design.` | `policy_antidisassm_constant_condition`, `policy_antidisassm_function_pointer`, `policy_antidisassm_impossible_disassm`, `policy_antidisassm_jmp_same_target`, `policy_antidisassm_return_pointer_abuse`, `policy_antidisassm_seh_misuse` | Disassembly tricks describe sample construction, not the environment |
| `win.design.` | `policy_antidump_erase_pe_header`, `policy_antidump_sizeofimage` | Alter the process to impede dumping |
| `win.design.` | `policy_cuckoo_dead_analyzer`, `policy_suspend_thread_evasion` | Kill or suspend other processes or threads |
| `win.design.` | `policy_injection_createremotethread`, `policy_injection_getsetthreadcontext`, `policy_injection_ntcreatethreadex`, `policy_injection_queueuserapc`, `policy_injection_rtlcreateuserthread`, `policy_injection_setwindowshooksex` | Cross-process injection and hijacking are invasive behaviour |
| `win.design.` | `tls_callbacks` | A running agent cannot observe its own startup breakpoint |
| `win.design.` | `wudf_debugger_present` | Requires loading another platform DLL; direct checks cover the state |
| `win.env.` | `dbvm_backdoor`, `ud_exception_storm` | Hypercall faults or instruction storms can wedge guests or monitoring |
| `win.env.` | `eip_overflow` | Can crash Xen guests |
| `win.env.` | `raw_msr_access` | Privileged instruction probing can destabilise guest state |
| `win.env.` | `svm_exceptions` | Architecture-specific instructions fault on incompatible hosts |

Upstream scope exclusions also cover packing, malformed packages, tampering and anti-forensics. They are separate from check entries, so their counts need not match.

The watcher tracks 30 sources. After an update, review each new item, map an existing equivalent, implement a bounded check, or record a reason. Update the pin only after that review. See [landscape](perdedor-landscape.md) for links to the projects.
