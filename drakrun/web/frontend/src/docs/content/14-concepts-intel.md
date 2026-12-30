---
title: Threat intelligence
group: Concepts
summary: Offline feeds and optional lookups, what is sent and how to read a match.
---
# Threat intelligence

Threat intelligence puts a file's hashes and indicators in context. A match identifies a source and an observation. It is not proof by itself, and no match does not mean safe. Known malicious matches can affect the reconciled report verdict. Intelligence is not a classifier feature.

## Offline sources

`[intel] enabled` is off by default. Local feed bundles provide hash, URL, domain, IP, certificate and JA3 lookups without making a request during the lookup. The bundle includes abuse.ch sources and warninglists. A feed refresh needs host connectivity; the analysis lookup does not. An air-gapped host can import a prepared bundle.

Maltrail attribution needs `[intel] trails_db_path`, unset by default. Its local index maps indicators to malware families and groups. A suspicious top-level-domain match alone is weak context, not family attribution. An indicator found as a static string does not prove that the sample used it.

## Online providers

`[intel] online_enabled` is false by default. Once enabled, `online_default` controls the upload form's initial choice; its code default is true. The analyst can choose online lookups per submission. An explicitly offline submission disables them. A non-empty `hash_providers` list can request the sample hash lookup even without the general per-upload opt-in. Its default is empty.

Only observables are queried. Sample files are not uploaded. Domains, URLs and public IPs can reveal investigation context, so check the upload choices before submitting.

| Provider | Key setting or file |
|---|---|
| VirusTotal | `virustotal` file under `[intel] keys_dir` |
| OTX | `otx` file under `keys_dir` |
| AbuseIPDB | `abuseipdb` file under `keys_dir` |
| Hybrid Analysis | `hybridanalysis` file under `keys_dir` |
| MalwareBazaar, ThreatFox, URLhaus | `[intel] abusech_key_file` |
| GreyNoise, urlscan | Optional `greynoise` or `urlscan` key file |
| RIPEstat, CIRCL hashlookup | No key required |

Providers are selected under `[intel.providers]`. A provider that needs a missing key is skipped. Keys belong in root-only files, not in an upload or a case note. The defaults for `keys_dir` and `abusech_key_file` are defined in `drakrun/lib/config.py`.

Online results are cached. `max_observables` and `request_timeout_s` bound the requests. With `resolve_domains`, the host can also resolve contacted domains for intelligence context. Guest traffic still follows the configured sandbox containment.

## Reading results

The report distinguishes observed activity from strings and other context. Check the source, lookup time and evidence before acting on a family label or blocking an address. Local decoded configurations are a different source from a provider's family label; the report can show both.

Online enrichment can finish after the run and change the report. Integration clients should wait for `settled`, not just `finished`. Export indicators as JSON, CSV, STIX 2.1 or a MISP event. TLP travels with supported intelligence exports; it does not grant access to a case.

See [Reports](reports.md), [Search and retention](search-and-retention.md) and [Integration API](integration-api.md). The repository's provider setup reference is `docs/chimera/intel-api-keys.md`.
