---
title: "Source versions"
description: "The exact release sources used to check these guides."
sidebar:
  label: Source versions
---

The TR-300 guides describe the 5.3.0 release and its command help. The ND-300 and SpeedQX guides were checked against the 4.1.0 release and its command help on December 1, 2026. The SD-300 guides were checked on October 12, 2026.

| Tool | Documented release | Source commit |
| --- | --- | --- |
| TR-300 | [v5.3.0](https://github.com/QubeTX/qube-machine-report/releases/tag/v5.3.0) | [`3f2799c0fb71`](https://github.com/QubeTX/qube-machine-report/tree/3f2799c0fb71b0f4fe30594356fc2c368f2e0665) |
| ND-300 | [v4.1.0](https://github.com/QubeTX/qube-network-diagnostics/releases/tag/v4.1.0) | [`da07f4b4d2c6`](https://github.com/QubeTX/qube-network-diagnostics/tree/da07f4b4d2c614b93c27b5c33b9133b06e4d669a) |
| SD-300 | [v4.1.0](https://github.com/QubeTX/qube-system-diagnostics/releases/tag/v4.1.0) | [`1d66a461b3e4`](https://github.com/QubeTX/qube-system-diagnostics/tree/1d66a461b3e499e067b6c15658b04a8cde89671d) |


## Online installers and offline copies

Online installation commands and download links follow the latest published release. They may install a newer version than the one described here. Check `--version` and `--help` if the behavior differs.

Offline toolkit 4.0.2 (November 24, 2026) contains TR-300 4.5.1, ND-300 4.0.2, and SD-300 4.1.0. Its `bundle-manifest.json` records those versions, the source commits, file sizes, and SHA-256 checksums used to verify the files. Its included manuals come from the same releases.

## What was checked

The guides use published release sources and command help to check command names, options, and behavior. File checksums confirm that bundled files match the recorded copies.

These checks do not prove every hardware reading is accurate or that an installer has been tested on your particular computer. Platform support and known limits still apply. See the [desktop accessibility notes](/sd300/desktop#accessibility) and each release's testing notes for those details.

Historical design documents may describe plans or experiments that have not shipped. Use the documented release behavior when following an example.

## Maintaining these guides

When a release changes behavior, update the relevant commands, examples, and installation instructions together. Publish refreshed offline bundles as new releases and update their recorded versions separately from online download links.
