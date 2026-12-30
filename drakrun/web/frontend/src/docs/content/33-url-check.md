---
title: Offline URL check
group: Using the console
summary: Reading a suspicious address without opening it.
---
# Offline URL check

Use **Check a URL** to inspect a suspicious address without visiting it. This is useful for a phishing report or a link found in a document. The checker reads the address text and can match the local Maltrail index. It does not open the page, resolve the name or send the address to an outside service.

## What to submit

Paste the address into **Check a URL**. Defanged forms are accepted. The result provides a defanged form suitable for a case note. Review the parsed host carefully: text before an `@` is not the destination host.

The API is `POST /api/url/check` with a JSON `url` field. This is the console API. Integrators should consult [Integration API](integration-api.md) for the stable versioned interface rather than assuming every console route is part of it.

The text checks need no provider token. Local trail matches require `[intel] trails_db_path`, which is unset by default. A missing trail match can mean that the local index is absent, old or has no entry. It is not a clean verdict.

## What the signals mean

![A crafted address: a false name before the @, look-alike letters and a program at the end](url-check.webp)

| Signal group | What it examines |
|---|---|
| Disguised hosts | Text before `@`, look-alike characters, punycode, brand names on unrelated domains and raw IP hosts |
| Risky delivery | Shorteners, free hosting, file sharing, open redirects and paths ending in runnable file types |
| Odd structure | Schemes, plain HTTP, unusual ports, deep subdomains and encoded paths |
| Local trails | Host, IP and URL matches in the Maltrail index |

The result's level is the highest severity found. A high-level signal points to a feature of the address worth investigating. It does not establish what content would arrive from the server. Low-level signals give context; for example, plain HTTP alone does not identify malware.

Look-alike checks are heuristic. The checker estimates the registered domain without a live public-suffix lookup. Read the parsed address and the individual evidence rather than treating the headline as a complete phishing decision.

## What it does not do

The checker does not fetch HTML, follow redirects, retrieve a certificate, download an attachment or run a browser. It cannot see a login form, server response or payload hidden behind the address. Opening the address in a sandbox is not available.

The live guest screen's ability to send input is a separate analysis feature. It does not turn this page into a URL sandbox or change its offline behaviour.

**Nothing found in the address** means exactly that. A short, ordinary-looking address may still serve harmful content. Keep the original receipt and context in a case, and use the address result as one piece of evidence.

## Links found inside files

After static analysis, the worker also checks collected links with the same address rules. The static report's **Links** tab shows links with medium or high signals. This runs offline and does not change the file's static score. Maltrail attribution is handled separately in threat intelligence.

If you already have a file obtained through an approved controlled process, submit that file for analysis and attach it to the case. The URL check itself cannot supply its bytes. See [Operating the platform](operating.md), [Reports](reports.md) and [Cases](cases.md). Online intelligence is a separate, configurable feature described in [Threat intelligence](concepts-intel.md).
