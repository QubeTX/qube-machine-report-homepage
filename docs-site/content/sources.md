---
title: "Source versions"
description: "The exact release sources used to check these guides."
sidebar:
  label: Source versions
---

The TR-300 guides describe the 5.4.2 release and its command help. The ND-300 and SpeedQX guides were checked against the 4.1.5 release and its command help on December 5, 2026. The SD-300 guides were checked against the 4.2.0 release and its command help on December 12, 2026.

| Tool | Documented release | Source commit |
| --- | --- | --- |
| TR-300 | [v5.4.2](https://github.com/QubeTX/qube-machine-report/releases/tag/v5.4.2) | [1ec0d2b](https://github.com/QubeTX/qube-machine-report/tree/1ec0d2b08779576f023d58e4799129e5238457b1) |
| ND-300 | [v4.1.5](https://github.com/QubeTX/qube-network-diagnostics/releases/tag/v4.1.5) | [`cd526ed23888`](https://github.com/QubeTX/qube-network-diagnostics/tree/cd526ed23888e52a9ef7e6646844e07543b7aba9) |
| SD-300 | [v4.2.0](https://github.com/QubeTX/qube-system-diagnostics/releases/tag/v4.2.0) | [`e27114804f7f`](https://github.com/QubeTX/qube-system-diagnostics/tree/e27114804f7f53a9ff7f1e403478aa50438bf8b5) |


## Online installers and offline copies

Online installation commands and download links follow the latest published release. They may install a newer version than the one described here. Check `--version` and `--help` if the behavior differs.

Offline toolkit 4.0.2 (November 24, 2026) contains TR-300 4.5.1, ND-300 4.0.2, and SD-300 4.1.0. Its `bundle-manifest.json` records those versions, the source commits, file sizes, and SHA-256 checksums used to verify the files. Its included manuals come from the same releases.

## What was checked

The guides use published release sources and command help to check command names, options, and behavior. File checksums confirm that bundled files match the recorded copies.

These checks do not prove every hardware reading is accurate or that an installer has been tested on your particular computer. Platform support and known limits still apply. See the [desktop accessibility notes](/sd300/desktop#accessibility) and each release's testing notes for those details.

Historical design documents may describe plans or experiments that have not shipped. Use the documented release behavior when following an example.

## Maintaining these guides

When a release changes behavior, update the relevant commands, examples, and installation instructions together. Publish refreshed offline bundles as new releases and update their recorded versions separately from online download links.
