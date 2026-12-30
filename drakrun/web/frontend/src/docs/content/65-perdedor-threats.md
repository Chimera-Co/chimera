---
title: Threats
group: PERDEDOR
summary: Public evidence connects malware families to the environment checks used by the exposure model.
---
# Which malware checks what

The threat catalog connects a detected technique to malware documented to use it. It helps an operator understand why a tell matters. It also supplies the family sets and weights used by the [exposure model](perdedor-scoring.md).

Version 2.4.0 records 120 families, tools and campaigns, with 302 evidence items from 75 distinct sources. Their entries use 75 of the catalog's 131 technique keys. These are counts of documented observations, not a census of malware.

## Sourced examples

The table selects cases with specific observations and cited analyses. Techniques are examples from each entry, not a complete list of everything that family might do. The sources describe particular versions, loaders or campaigns.

| Family | Documented observations and technique keys | Sources |
|---|---|---|
| GuLoader | Times CPUID with RDTSC, checks the hypervisor bit, counts windows and scans VM drivers: `timing.cpuid_vmexit`, `cpu.hypervisor_bit`, `human.foreground_activity`, `guest_tools.drivers_modules` | [Timing analysis](https://outpost24.com/blog/playing-with-guloader-anti-vm-techniques-malware/), [CPU flag](https://labs.k7computing.com/index.php/guloader-snowballs-via-malspam-campaigns/), [Windows and drivers](https://www.crowdstrike.com/en-us/blog/guloader-dissection-reveals-new-anti-analysis-techniques-and-code-injection-redundancy/) |
| Raspberry Robin | Checks debugger flags, CPU identity, raw firmware, monitor identity and MAC vendor: `debugger.api_flags`, `cpu.brand_string`, `firmware.smbios_raw_table`, `hardware.monitor_edid`, `network.mac_oui` | [Layer analysis](https://www.zscaler.com/blogs/security-research/unraveling-raspberry-robin-s-layers-analyzing-obfuscation-techniques-and), [CPUID analysis](https://research.checkpoint.com/2023/raspberry-robin-anti-evasion-how-to-exploit-analysis/) |
| Lumma Stealer | Tests whether mouse movement looks human; its loader also checks modules and guest tools: `human.mouse_activity`, `analysis_tools.loaded_modules`, `guest_tools.processes` | [Mouse movement](https://outpost24.com/blog/lummac2-anti-sandbox-technique-trigonometry-human-detection/), [Loader checks](https://www.fortinet.com/blog/threat-research/lumma-variant-on-youtube) |
| SUNBURST | Requires suitable domain membership and checks process, driver and service blocklists: `identity.domain_membership`, `analysis_tools.processes`, `analysis_tools.drivers_services` | [Domain and process analysis](https://cloud.google.com/blog/topics/threat-intelligence/sunburst-additional-technical-details), [Driver and service analysis](https://www.sophos.com/en-us/blog/how-sunburst-malware-does-defense-evasion) |
| Locky | Compares RDTSC deltas and waits for foreground-window changes: `timing.rdtsc_api_ratio`, `human.foreground_activity` | [Timing and interaction analysis](https://www.cyberbit.com/endpoint-security/locky-ransomware-new-evasion-techniques-discovered/) |
| WannaCry | Exits when its hard-coded domain answers, exposing environments that answer every lookup: `network.dns_sinkhole` | [Kill-switch account](https://malwaretech.com/2017/05/how-to-accidentally-stop-a-global-cyber-attacks.html) |
| QuimaRAT | Reads DMI strings, CPU flags, guest-tool files and disk identity: `firmware.smbios_strings`, `cpu.hypervisor_bit`, `artifacts.files`, `hardware.disk_identity` | [Linux analysis](https://www.levelblue.com/hubfs/Web/Library/Documents_pdf/Threat_Spotlight_An_In_Depth_Analysis_of_QuimaRAT.pdf) |
| Atomic macOS Stealer | Reads hardware and memory descriptions for virtual-machine strings: `emulator.macos_virtual_model`, `hardware.memory_modules` | [Stealer paper](https://www.virusbulletin.com/uploads/pdf/conference/vb2024/papers/Byteing-back-detection-dissection-and-protection-against-macOS-stealers.pdf), [Memory check analysis](https://www.knowyouradversary.ru/2025/03/078-detecting-amos-stealers-virtual.html) |
| Anubis | Its droppers wait for motion before fetching the payload: `mobile_device.sensor_activity` | [Motion-based gate](https://www.trendmicro.com/en/research/19/a/google-play-apps-drop-anubis-banking-malware-use-motion-based-evasion-tactics.html) |
| Mandrake | Looks for hooking frameworks, root and developer settings, and a configured account: `instrumentation.hooking_frameworks`, `integrity.root`, `integrity.developer_settings`, `wear_and_tear.personal_data` | [Campaign analysis](https://securelist.com/mandrake-apps-return-to-google-play/113147/) |

The Atomic memory observation is sourced, but `hardware.memory_modules` does not list macOS among its catalog platforms. A sourced family observation therefore does not by itself prove there is an applicable platform check.

## How evidence enters the catalog

An entry needs a source showing a concrete check by the family or its loader or crypter. A report saying only “anti-VM” or “anti-emulator” does not establish a technique mapping. Each evidence item records the technique, detail, URL and publication date when known.

Mapping rules preserve the distinction between behaviour and a test. Language, keyboard, SIM country and time-zone gates map to `identity.locale`. A measured sleep maps to `timing.sleep_acceleration`; plain dormancy does not. Sensor activity and sensor inventories use different keys. A hosting-provider lookup and a DNS answer test also use different network techniques.

This makes the list auditable. Follow the evidence link before treating a row as an exact description of a new sample. Families change between builds, and a loader's checks may be inherited by several payloads.

## How scoring uses the list

| Platform | Sourced entries | Family model active |
|---|---|---|
| Windows | 91 | Yes |
| Linux | 11 | Yes |
| macOS | 9 | No |
| Android | 13 | Yes |
| iOS | 0 | No |

The family form starts at ten entries for a platform. Below that threshold, the headline uses prevalence-based survival. Entries can span platforms, so platform totals do not sum to the overall count.

For each family, the model estimates the chance that none of its techniques gives the environment away, then takes the weighted mean. Public sources provide a lower bound on technique use. A residual rate for unnamed techniques keeps sparse attribution from erasing common checks. The family view names the most exposed entries and the measured techniques triggering them.

## What the weights mean

Weights range from 0.2 to 3.0 and are relative within a platform. Each entry states its basis. Windows weights draw on published family counts and reports of widespread use. Linux and Android weights are judgement weights anchored to the evidence quoted in the entry. Submission statistics reflect the submitter population.

The list favours well-reported families. Locale checks are often named; inherited crypter checks are often not. Absence from a row is not evidence of absence in malware. The iOS gap means no concrete family check was found in the public reporting reviewed for this catalog. It does not mean iOS malware cannot recognise an analysis environment.
