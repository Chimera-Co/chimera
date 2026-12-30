---
title: Contributing
group: Project
summary: How to work on the public source, and the safety rules that come with it.
---
# Contributing

Bug reports, fixes and measurements are welcome on the [public repository](https://github.com/Chimera-Co/chimera). It holds version 1.0; see [Editions and source](editions.md).

## Safety first

- Never commit a sample, a capture, a memory dump or a report that contains private data.
- Never run a sample outside a contained guest.
- Do not weaken a containment check to make something work.

## Set up

You need Linux with Python 3.11 and Node 22 for code, tests and documentation. Xen is only needed to run analyses.

```bash
git clone https://github.com/Chimera-Co/chimera.git
cd chimera
git submodule update --init drakrun/data/capa-rules static_analyzer/capa-rules \
    static_analyzer/malduck-modules static_analyzer/rules/reversinglabs/upstream
```

Do not clone with `--recursive`: one submodule is private and stops the command.

## Tests

```bash
python3 -m venv .venv
.venv/bin/pip install -r <(grep -v perdedor requirements.txt) pytest
.venv/bin/python -m pytest --confcutdir=test/unit test/unit
cd drakrun/web/frontend && npm ci && npx vitest run && npx eslint src
```

Tests that need PERDEDOR's own package, which is not public, are left out by themselves.

The current version has more than 3,000 Python tests and more than 1,200 console tests. A passing test shows that code does what was intended. It does not show that a guest was recorded or contained; changes there need a run on a real host. Say in the pull request what you ran.

## Documentation

These pages are Markdown files in `drakrun/web/frontend/src/docs/content/`. The number in the file name sets the order, the rest is the address. A push to `master` publishes them.

```bash
cd drakrun/web/frontend
npm run dev          # the console with its documentation
npm run build:site   # the public site, in dist-site/
```

Write what was measured, how often and on what. Give failures the same space as successes.
