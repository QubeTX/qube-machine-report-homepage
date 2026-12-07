---
title: "TR-300 commands"
description: "Choose report options, save output, and manage TR-300."
sidebar:
  label: "Commands"
---

Run `tr300` to read a report in the terminal. `report` is an equivalent command and accepts all the same options and actions.

Open `tr300 config` or `report --config` to see your current settings. Use Up/Down to move between settings. On **Default report** or **Auto-run report mode**, press Left or Right to cycle through values and save immediately. Enter opens the list of choices. Within a list, Left/Right moves the highlight, Enter selects, and Esc goes back.

## Common commands

| What you want to do | Command | Result |
| --- | --- | --- |
| Read a report | `tr300` | Prints the selected default report. The initial setting is Full. |
| Run a quicker check | `tr300 fast` | Skips slower checks and fits the output to your terminal |
| Inspect graphics adapters | `tr300 gpu` or `report gpu` | Shows available activity, memory, clocks, and sensors for each GPU |
| Preview terminal startup | `tr300 --startup` | Shows the configured startup report for the current session |
| Open settings | `tr300 --config` or `tr300 config` | Choose report modes, manage auto-run, or open uninstall options |
| Save a report | `tr300 --report` | Saves a full Markdown report in Downloads |
| Name a report | `tr300 --title "Office workstation"` | Changes the report heading |
| View structured data | `tr300 --json` | Prints JSON for scripts |
| Read the full command reference | `tr300 help` or `tr300 --help` | Shows commands, options, and examples |
| Check the installed version | `tr300 --version` | Prints the version number |

Reports may contain computer, user, and network information. Review saved output before sharing it. To save a named report:

```sh
tr300 --title "Office workstation" --report
```

The output gives the saved file's location.

## Report options

Add options after `tr300` or `report`. Where both a short and long form appear, either form works.

| Option | What it does |
| --- | --- |
| `-f`, `--fast`, `fast` | Skips slower checks and fits the report in an interactive terminal |
| `-r`, `-s`, `--report`, `--save` | Saves the full report as Markdown in Downloads |
| `-t`, `--title <TITLE>` | Sets the report heading; put a multiword title in quotes |
| `--json` | Prints structured JSON output |
| `--ascii` | Uses simple text characters for table borders |
| `--no-color` | Removes colored output |
| `--no-elevation-hint` | Hides the Linux reminder about details that may need administrator privileges |
| `-h`, `--help`, `help` | Shows brief help with `-h` or the full reference with `help` and `--help` |
| `-V`, `--version` | Shows the installed version |

Older versions used `-f` for Full. In 5.0, `-f` selects Fast and `--full` was removed. For a one-time full table when your default is Fast, open the settings menu and choose **Show a full report**. To save Markdown, run `tr300 --report` on its own or add a title.

## Setup, updates, and removal

These actions change the installation or terminal startup settings. Run one action at a time.

| Command | What it changes |
| --- | --- |
| `tr300 config` | Change your default report, startup mode, and auto-run preference |
| `tr300 install` | Enable or repair the startup report for your account |
| `tr300 update` | Downloads an update using the existing installation method when it can be verified |
| `tr300 uninstall` | Offers startup cleanup or complete removal |

See [Installation](/tr300/installation#updates-and-repairs) before changing an installation, or [Shell startup](/tr300/shell-integration) for the optional startup report.

`report` accepts these same commands. You can also use `--config`, `--install`, `--update`, and `--uninstall`. Complete uninstall asks for confirmation.

For the same full reference, run `report help` or `report --help`. On Unix, TR-300 provides `tr300(1)` and `report(1)` manual pages.

Checked against [TR-300 v5.4.0](https://github.com/QubeTX/qube-machine-report/releases/tag/v5.4.0).
