---
title: Administration
group: Administration and integration
summary: Accounts, roles, settings, health and the audit log.
---
# Administration

Administration controls who can use the console and helps the host engineer find service or resource problems. Application sign-in is enabled by default through `[auth] enabled = true`. Administrators use **Users & audit** for accounts, teams and audit records. It requires sign-in; turning authentication off does not make those administration endpoints usable.

## Roles and first account

| Role | Purpose |
|---|---|
| admin | Manage accounts, teams, rules, workflows, integrations and platform administration |
| analyst | Submit files and work on visible cases, analyses and artefacts |
| viewer | Read permitted results and manage their own profile; no sample downloads or submissions |

Case visibility also applies. An administrator sees all cases. Other users see assigned cases, their team's cases, or their own unassigned cases. Uncased results are visible to signed-in users. Read [Cases](cases.md) before using an uncased submission for restricted evidence.

Create the first administrator with the host CLI. In the installed environment, run:

```bash
drakrun users create <account> --role admin
```

The command prompts for the password. Do not put a password on the command line. Further accounts can be made in the console. A temporary password requires a change at first sign-in. Disabling an account or changing its role ends its sessions.

For HTTPS deployments, set `[auth] cookie_secure = true`; it defaults to false for the local HTTP service. Trust forwarded client addresses only through the deliberately configured `trusted_proxies` setting. This affects quotas, audit and token allowlists.

## Personal access and integrations

**Profile and security** provides profile details, password changes, signed-in sessions and **API tokens**. Tokens are displayed once and can be revoked. Administrators manage service-account credentials for integrations. Use scopes for the smallest required API access; a scope never widens a role.

**Client applications** shows applications that requested analyses and their submission context. It is an administrator page. Use the origin fields to relate a connector's request to the resulting analysis. Service-account setup and endpoint scopes are described in [Integration API](integration-api.md).

Administrators configure webhooks through `/api/admin/webhooks`, which also reports SIEM delivery status. A webhook needs a configured receiver and its signing secret. SIEM outputs need the `[integrations]` settings described on the integration page. They are not automatically active.

## Settings and language-model features

**Settings** includes **Appearance**, **Time and numbers**, **Reports**, **Dashboard**, **Notifications**, **Keyboard**, **Saved views**, **Account**, **Summaries**, **Organisation** and **About**. Use it for presentation and account preferences rather than editing worker configuration. Deployment marking uses `[console] classification_text`, `classification_level` and `classification_color`.

Language-model features need `[llm] enabled`, off by default, and configured `providers` and `routes`. Automatic summaries need `auto_summary`, also off by default. Hosted processing is separately controlled by `hosted_enabled`, `secrets_path` and `consent_path`. The production profile gives sample telemetry and case data to local model providers only. Web research, if enabled, still sends its query text outside, under its own approval setting. Web research needs `[llm.web] enabled`, off by default, with its approval `mode`. A generated explanation is not a verdict or a substitute for evidence.

## Health and audit

**System health** reports disk space, services, queued or stalled work and recent failures. **Queues and workers** gives administrators the queue view. A queue backlog can reflect memory admission or slow deep work rather than a dead worker.

**Users & audit** includes **Audit log**. Changes, access refusals and sample downloads leave records. The audit chain can be checked with `drakrun users verify-audit`; it detects changes to the recorded chain, not events that were never recorded.

Check the specific error and the installed configuration before retrying work. A successful unit test does not verify guest tracing or containment on the host. See [Workers and services](build-services.md), [Search and retention](search-and-retention.md) and [Evasion verification](verification.md).
