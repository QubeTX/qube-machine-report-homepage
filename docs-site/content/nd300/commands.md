---
title: "ND-300 commands"
description: "Choose network checks, output options, and explicit recovery actions."
sidebar:
  label: "Commands"
---

Run `nd300` in a terminal to choose **User**, **Technician** or **Configure**. Press Enter for User or select an option with the arrow keys or numbers 1–3. Esc returns from settings. Q closes the menu without testing.

Any flag or subcommand skips the startup menu. Redirected input or output also skips it. Use `nd300 --user` for a direct summary or `nd300 --fast` to skip the speed test. In SpeedQX, `speedqx --fast` means the same as `speedqx --quick` and starts a speed test.

Speed tests use internet data. The default Quick profile has a 5 GB test-data limit, excluding network overhead and transfers already in progress. Lower it with `--max-bytes` when needed.

## Common commands

| What you want to do | Command |
| --- | --- |
| Check connectivity without testing speed | `nd300 --fast` |
| Run the standard checks with a 1 GB test-data limit | `nd300 --max-bytes 1000000000` |
| Add detailed checks and skip the speed test | `nd300 --tech --fast` |
| Name a report | `nd300 --fast --title "Office Wi-Fi"` |
| Print structured results for a script | `nd300 --fast --json` |
| Check the installed version | `nd300 --version` |

For example:

```sh
nd300 --tech --fast
```

The result includes detailed network checks without the speed test. See [Read the diagnostics](/nd300/diagnostics) to interpret them. For speed testing alone, use [SpeedQX](/nd300/speedqx).

## Browse a live technician report

Run `nd300 -t` to open the keyboard-driven report. The overview shows issues first. Use the arrows or j/k to select a section, Enter to open it, Esc to return, / to search, and ? for keyboard help. Results appear while checks run. After completion, press **p** or **P** to close the report and print it to terminal scrollback. Press **q** to close it without printing.

The overview groups connection, performance and reachability readings beneath any issues. Open a section to see related values together. Narrow terminals show one pane at a time. Wider windows keep the section list visible and give more space to measurements. Press **r** or **R** in a section with collected measurements to toggle raw evidence or **i** for the section guide. Esc returns to your reading.

Use `nd300 -t --plain` for the compact text report, `nd300 -t --plain --verbose` for the expanded export, or `nd300 -t --json` for all collected fields. Redirecting output automatically prints a report.

Run `nd300 explain` to list the offline reading guides. The release archive also includes the Unix manual. From the extracted archive, run `man ./man/nd300-explain.1`, or use `man nd300-explain` after installing the manual pages. For example, `nd300 explain ping` covers RTT and packet loss, and `nd300 explain ports` explains what a successful TCP connection measures.

## Account settings

Choose **Configure** in ND-300 or run `nd300 config` (also `nd300 --config`) to change the interactive technician display, character set, color, and speed-test defaults. Use Left/Right to cycle values or Enter to open a choice. Changes are saved for your account and apply when you return to the menu. [SpeedQX sharing](/nd300/speedqx#add-the-optional-m-lab-comparison) is separate. Recovery commands and automated reports use their own options.

## Diagnostic and output options

| Option | What it does |
| --- | --- |
| `--user` | Runs the standard report directly |
| `-t`, `--tech` | Opens the live technician report in a terminal |
| `--plain` | Prints the technician report to scrollback |
| `-t --tui` | Opens the live view even when your settings prefer plain reports |
| `--speed` | Includes the speed test even when your settings usually skip it |
| `--fast` | Skips the speed test; other network checks still run |
| `--deep` | Selects the longer speed profile, with a ten-minute limit |
| `--max-bytes <BYTES>` | Sets the test-data limit; defaults are 5 GB for Quick and 20 GB for Deep |
| `--accept-mlab` | Consents to M-Lab publishing measurement results and IP addresses |
| `-T`, `--title <TITLE>` | Sets the report heading; put a multiword title in quotes |
| `--json` | Prints structured JSON output |
| `--ascii` | Uses simple text characters for table borders |
| `--no-color` | Removes colored output |
| `--verbose` | Shows extra diagnostic information, mainly for troubleshooting the tool |
| `-h`, `--help` | Shows command help |
| `-v`, `--version` | Shows the installed version |

ND-300 uses uppercase `-T` for a title and lowercase `-t` for Technician mode. The older `--speed-duration <SECS>` option is still accepted, but does not override the current speed profile's schedule.

## Commands that make changes

Network recovery can interrupt your connection. Read [DNS changes and recovery](/nd300/recovery) before running these actions, especially over a remote connection.

| Command | What it changes |
| --- | --- |
| `nd300 dns` | Changes DNS servers, verifies the connection, and continues diagnostics if successful |
| `nd300 clear-dns` | Clears saved DNS lookups, then exits |
| `nd300 fix` | Checks failures, attempts relevant repairs, and checks the result |
| `nd300 update` | Updates ND-300 and SpeedQX |
| `nd300 uninstall` | Removes the installed product |

DNS changes and the fix flow need administrator privileges. `-y` or `--yes` can confirm medium-risk fix prompts automatically. It never approves high-risk actions, and does not allow a consumer VPN to be disabled without an interactive confirmation.

The older forms remain available: `-d`/`--dns`, `-c`/`--clear-dns`, `-f`/`--fix`, `--update`, and `--uninstall`. Prefer the named commands in new instructions and scripts.

Checked against [ND-300 v4.4.0](https://github.com/QubeTX/qube-network-diagnostics/releases/tag/v4.4.0).
