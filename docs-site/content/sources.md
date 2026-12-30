---
title: "Source versions"
description: "The exact release sources used to check these guides."
sidebar:
  label: Source versions
---

The TR-300 guides describe the 5.5.0 release and its command help. The ND-300, SpeedQX and SD-300 guides were checked against their 4.3.1 releases and command help on December 30, 2026.

| Tool | Release | Commit |
| --- | --- | --- |
| TR-300 | [v5.5.0](https://github.com/QubeTX/qube-machine-report/releases/tag/v5.5.0) | [cd3c58b](https://github.com/QubeTX/qube-machine-report/tree/cd3c58bfc26a429b0ca1be8cee67fbce7d00c98a) |
| ND-300 | [v4.3.1](https://github.com/QubeTX/qube-network-diagnostics/releases/tag/v4.3.1) | [0507061](https://github.com/QubeTX/qube-network-diagnostics/tree/0507061c31d9bf4fa1f1bd1259aa30cc140c431e) |
| SD-300 | [v4.3.1](https://github.com/QubeTX/qube-system-diagnostics/releases/tag/v4.3.1) | [276aba7](https://github.com/QubeTX/qube-system-diagnostics/tree/276aba758136a292070d79112671016878c0b7fe) |


## Online installers and offline copies

Online installation commands and download links follow the latest published release. They may install a newer version than the one described here. Check `--version` and `--help` if the behavior differs.

[Offline toolkit 4.3.1](https://github.com/QubeTX/qube-reports-executables/releases/tag/v4.3.1) (December 30, 2026) contains TR-300 5.5.0, ND-300 4.3.1 (including SpeedQX), and SD-300 4.3.1 (terminal and desktop). Its `bundle-manifest.json` records those versions, the source commits, file sizes, and SHA-256 checksums used to verify the files. Its included manuals come from the same releases.

## What was checked

The guides use published release sources and command help to check command names, options, and behavior. File checksums confirm that bundled files match the recorded copies.

These checks do not prove every hardware reading is accurate or that an installer has been tested on your particular computer. Platform support and known limits still apply. See the [desktop accessibility notes](/sd300/desktop#accessibility) and each release's testing notes for those details.

Historical design documents may describe plans or experiments that have not shipped. Use the documented release behavior when following an example.

## Maintaining these guides

When a release changes behavior, update the relevant commands, examples, and installation instructions together. Publish refreshed offline bundles as new releases and update their recorded versions separately from online download links.
