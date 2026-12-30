---
title: Integration API
group: Administration and integration
summary: Submitting files and reading results from other systems.
---
# Integration API

Use `/api/v1` for scripts and other systems that submit files or consume results. The console also uses `/api`, whose routes can change. The full reference is served by the installation itself at `/api/v1/openapi.json`. Read the deployed capabilities before choosing optional analysis features.

## Credentials and visibility

Send a bearer token in the Authorization header. Personal tokens are made under **API tokens** on **Profile and security**. Administrators can create service accounts and issue their scoped tokens. A service account cannot sign in with a password or be an administrator.

Scoped personal tokens and service-account tokens work only on the versioned API. An unscoped personal token can use both APIs with its owner's permissions. Scopes limit access; they never widen the owner's role. A viewer token with a submission scope still cannot submit. Per-case visibility also applies.

The raw token is shown once. Optional expiry and IP allowlists further restrict it. Revocation ends its use. Keep tokens outside code, case notes and command history.

## Common endpoints

Paths below follow `/api/v1`. This is a short selection, not the full route contract.

| Method and path | Scope | Purpose |
|---|---|---|
| `GET /health` | Valid credential | Queue health |
| `GET /capabilities` | `read:analysis` | Modes, guests and limits |
| `POST /submissions` | `submit` | Multipart file submission |
| `GET /analyses` | `read:analysis` | Visible analyses |
| `GET /analyses/{id}` | `read:analysis` | Status, verdict and pending stages |
| `GET /analyses/{id}/report` | `read:analysis` | Report |
| `GET /analyses/{id}/stix` | `read:intel` | STIX export |
| `GET /analyses/{id}/misp` | `read:intel` | MISP event export |
| `GET /analyses/{id}/pcap` | `read:artefacts` | Raw capture |
| `GET /events` | `read:case` | Case event feed |
| `GET /alerts` | `read:alerts` | Workflow alerts |
| `GET /audit` | `read:audit` | Audit feed; owner must be an admin |

For example, with the deployment base address and a token already supplied through environment variables:

```bash
curl --fail-with-body --silent --show-error \
  -H "Authorization: Bearer $CHIMERA_TOKEN" \
  "$CHIMERA_URL/api/v1/capabilities"
```

## Submission and result handling

Submission uses multipart form data. Use `Idempotency-Key` when retrying a POST: the same key and request replay the original answer; the same key with different content is refused. Read quota and queue errors and back off rather than submitting duplicates.

List responses use `items` and `next_cursor`. Return the opaque cursor unchanged. Errors use problem JSON with a status and detail. Do not parse a displayed sentence to identify an analysis.

A main job's `finished` status is not finality. Deep static, memory, extraction or intelligence stages may still update its report. Check `settled` and `pending`. Use a bounded wait and treat an unfinished result as provisional.

## Intelligence and event delivery

Read-only TAXII 2.1 discovery is at `/api/v1/taxii2/`. A token needs `read:intel`. Collections expose all permitted analyses or malicious and suspicious analyses. TLP:RED is excluded from pull feeds, and case visibility still applies.

Administrators can configure webhooks for case events and alerts. Receivers should verify the signature using the webhook secret, shown once at creation. No webhook is sent until one is configured.

SIEM outputs are off until configured under `[integrations]`: `events_jsonl` for JSON lines, `ocsf_jsonl` for OCSF, `syslog_host` for CEF syslog, or `hec_url` and `hec_token_file` for HEC. Keep required credentials in the configured root-only token file. See [Administration](administration.md), [Cases](cases.md) and [Reports](reports.md).
