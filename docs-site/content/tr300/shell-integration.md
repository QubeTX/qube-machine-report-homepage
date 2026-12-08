---
title: "Show a report when your terminal opens"
description: "Set up or remove the optional TR-300 startup summary."
sidebar:
  label: "Shell startup"
---

With auto-run enabled, TR-300 shows a report when you open an interactive terminal or log in over SSH. Startup uses Fast by default. Ordinary commands, scripts and file transfers stay quiet.

## Choose what opens

Open `tr300 config` or `report config`, highlight **Auto-run report mode**, and press Left or Right to change it. You can also press Enter to open the list.

| Mode | What happens when a terminal opens |
| --- | --- |
| **Fast** (default) | A quick report fits the screen and leaves room for the prompt. |
| **Full** | The complete table prints and can scroll past the screen. |
| **Auto** | Recognized local graphical terminals get Full. SSH, text consoles, and unknown terminals get Fast. |

An SSH login gets the screen-sized report in Auto even when the remote machine has a desktop. Run `tr300 --startup` to preview your choice. The default for reports you run yourself is a separate setting and starts at Full.

Fast leads with hardware and utilization in a local session. Over SSH it leads with the hostname, server address, and available battery state. When space allows, thin lines divide related information. If the terminal cannot report its size, Fast prints a short hostname line.

## Automatic setup

The one-line installers configure startup for your account. Windows Global and the macOS PKG include startup integration for existing and future accounts. Windows Corporate, Cargo installations and portable copies use explicit opt-in. Windows supports Command Prompt, Windows PowerShell and PowerShell 7. macOS and Linux support Bash, Zsh, Fish and installed PowerShell.

Windows Global enables Command Prompt for every account. PowerShell startup follows the policy for each PowerShell host. On Windows clients with no policy configured, setup can select `RemoteSigned` for the signed-in account so its local profile loads. Explicit policies take precedence. For an SSH-only Windows account using PowerShell before its profile is configured, run `tr300 install` once if local profiles are permitted.

Choose **Manage auto-run** in settings or run `tr300 install` as your normal user to enable or repair startup. Open a fresh terminal afterward. A PowerShell host with a restrictive execution policy, or a shell launched with profiles disabled, can skip the report.

## Keep using the report command

The packaged `report` command supports the same actions and options as `tr300`. It does not depend on startup setup.

Setup removes the old TR-300-owned `report` alias when present, but leaves aliases created by other tools or by you. An existing alias can still take precedence over the installed command. See [Troubleshooting](/troubleshooting#wrong-version-or-duplicate-installation) if the two commands behave differently.

For a portable copy, keep the `report` and `tr300` files together.

## Remove only the startup report

```sh
tr300 uninstall
```

Choose **Remove auto-run only** to disable the startup report for your account while keeping the tool. You can also disable it under **Manage auto-run** in settings. Updates and repairs preserve this choice. Complete uninstall asks for separate confirmation.

If organization policy blocks a startup profile, you can still run `tr300` or `report` manually where the executable itself is allowed.

Checked against [TR-300 v5.4.2](https://github.com/QubeTX/qube-machine-report/releases/tag/v5.4.2).
