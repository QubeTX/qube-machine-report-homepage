---
title: "Test internet speed with SpeedQX"
description: "Measure download, upload, and latency while controlling test data use."
sidebar:
  label: "SpeedQX"
---

SpeedQX measures download speed, upload speed, and response delay from the computer running it. It is installed with [ND-300](/nd300/installation).

## Run a speed test

Speed tests transfer data. The default Quick test allows up to 90 seconds and 5 GB of test data. These data limits exclude network overhead and may be exceeded by transfers already in progress.

Run `speedqx` in a terminal to see **Quick**, **Deep** and **Configure**. Press Enter for Quick. Choose Deep for more routes and a second round, up to ten minutes and 20 GB. Configure lets you review [M-Lab sharing](#add-the-optional-m-lab-comparison) without starting a test.

To start directly, use `speedqx --quick` or `speedqx --deep`. Test flags, JSON and redirected runs skip the menu. On a metered connection, you can limit the test to 1 GB with this command.

```sh
speedqx --max-bytes 1000000000
```

Press `Ctrl+C` to stop and keep valid partial results. A fast connection can exhaust a small limit before the test has enough data to report a speed.

## Read the results

| Reading | Meaning |
| --- | --- |
| Download, in Mbps | How quickly the tested connection receives data |
| Upload, in Mbps | How quickly it sends data |
| Idle latency, in ms | How long a request takes to travel out and back while the connection is not being loaded by the test |
| Download-loaded or upload-loaded latency | The delay while the test is receiving or sending data |
| Jitter, in ms | How much slower the slowest few replies are than a typical reply on the same route |
| Provisional | A speed disagreed with another reading and still needs a matching recheck |
| Fastest repeatable | The fastest speed supported by separate tests on one route |
| Unconfirmed | No pair of positive rates on the same route agreed within 10% |
| Unavailable | The test lacked enough usable data for that reading |

Mbps means megabits per second. Milliseconds (`ms`) measure delay. Higher transfer speed means more data can move per second. Lower latency means less delay for the tested requests.

The result describes this device and the paths tested at that time. Wi-Fi, a VPN, other traffic, and the test servers can affect it. It does not directly measure the physical capacity of your provider's line.

## Add the optional M-Lab comparison

Quick normally compares Cloudflare and Clouvider. M-Lab can take the second slot if you consent to **M-Lab publishing measurement results and IP addresses**. M-Lab is off by default.

Choose **Configure** or run `speedqx config`. Select **Allow and save** to opt in or **Off** to revoke permission. Your choice applies only to tests you start from the SpeedQX menu.

ND-300, direct tests, JSON and redirected runs require a separate `--accept-mlab` flag for each run. This example grants permission for one Quick test with a 1 GB limit.

```sh
speedqx --accept-mlab --max-bytes 1000000000
```

If a measurement fails, Quick can still try Clouvider for the missing direction.

## Run a longer test

Deep tests additional download routes and reverses the order for a second round. It allows up to ten minutes and 20 GB of test data by default. Check your data allowance first. This example lowers the data limit to 1 GB, excluding overhead and transfers already in progress:

```sh
speedqx --deep --max-bytes 1000000000
```

A lower limit can end the test before every measurement finishes. Add `--accept-mlab` only after accepting the publication described above. Use `--deep` on its own without `--quick` or `--fast`.

## Options

| Option | What it does |
| --- | --- |
| `--max-bytes <BYTES>` | Sets the test-data limit in bytes |
| `--deep` | Runs the longer test profile |
| `--quick`, `--fast` | Runs Quick immediately. In ND-300, `--fast` skips the speed test. |
| `--accept-mlab` | Consents to publication of M-Lab results and IP addresses |
| `--skip-msak` | Skips the M-Lab test that uses multiple simultaneous transfers |
| `--json` | Prints structured results for scripts |
| `--ascii` | Uses simple text characters for table borders |
| `--no-color` | Removes colored output |
| `-h`, `--help` | Shows command help |
| `-v`, `--version` | Shows the installed version |

`speedqx update` or the older `speedqx --update` updates the shared ND-300 installation. See [Updates and repairs](/nd300/installation#updates-and-repairs).

The older `--duration`, `--fastcom-duration`, `--latency-probes` and `--skip-apple` options still parse. The selected profile controls timing and targets 20 idle replies per reference in Quick or 40 in Deep.

## How the measurement is calculated

SpeedQX 6.2 skips the first two seconds of each transfer. It needs at least four usable seconds afterward. Each qualifying network has equal weight. The live display shows a rolling rate in Mbps for the current pass.

When speeds differ by more than 20%, Quick rechecks each contributing network in that direction, starting with the slower one. Time and data limits can prevent a recheck. If two complete checks on the same route agree within 20% and both differ from the first rate by more than 20%, the middle of the three rates becomes that network’s result.

Fastest repeatable uses a tighter rule. Two positive rates on one route must agree within 10% of the faster rate. With two passes, SpeedQX reports the lower rate. With three, it reports the middle rate if a pair agrees.

Ping averages the median idle request time on each qualifying route. Jitter averages the gap between the median and the 95th percentile on each route. Loaded delay compares the same references during transfers and at rest. Failed HTTP requests are counted separately from packet loss.

Read the [measurement methodology](https://github.com/QubeTX/qube-network-diagnostics/blob/v4.4.0/docs/METHODOLOGY-v6.md) for the full rules. Keep the method version and qualification labels when comparing saved results.

Checked against [ND-300 v4.4.0](https://github.com/QubeTX/qube-network-diagnostics/releases/tag/v4.4.0).
