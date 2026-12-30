---
title: "Install ND-300"
description: "Install ND-300 on Windows, macOS, or Linux, use an offline copy, and manage updates or removal."
sidebar:
  label: "Installation"
---

[Windows](#windows) [macOS](#macos) [Linux](#linux)

The package installs `nd300` and the standalone `speedqx` speed test together.

Online installers use the latest release. The [offline ZIP](#offline-installation) has [fixed versions](/sources). Neither needs a compiler.

## Windows

1. Open a normal PowerShell window.
2. Paste and run the installation command:

   ```powershell
   powershell -ExecutionPolicy ByPass -c "irm https://reports.qubetx.com/install-nd300.ps1 | iex"
   ```

3. Open a new terminal afterward and check `nd300 --version`.

### Download an installer

Choose who can use the tool. EXE opens a setup wizard. MSI also supports Windows Installer deployment. For updates, keep your current edition and format unless you intend to switch.

| Install for | MSI | EXE |
| --- | --- | --- |
| All users — Global (admin) | [MSI](https://github.com/QubeTX/qube-network-diagnostics/releases/latest/download/nd300-x86_64-pc-windows-msvc.msi) | [EXE](https://github.com/QubeTX/qube-network-diagnostics/releases/latest/download/nd300-x86_64-pc-windows-msvc-setup.exe) |
| Your account — Corporate | [MSI](https://github.com/QubeTX/qube-network-diagnostics/releases/latest/download/nd300-x86_64-pc-windows-msvc-corporate.msi) | [EXE](https://github.com/QubeTX/qube-network-diagnostics/releases/latest/download/nd300-x86_64-pc-windows-msvc-corporate-setup.exe) |

Double-click the chosen file and follow its prompts. These Windows packages are x64; Windows ARM64 is not included. If Windows or organization policy blocks installation, keep the error message, check the download source and publisher, and follow your administrator's guidance.

### Updating a Windows MSI

Run `nd300 update` to update through the registered MSI edition. ND-300 shows elapsed time while Windows Installer runs and records a private log of installer actions. Keep the log path if a step takes unusually long. After setup, ND-300 checks the installed versions of both `nd300` and `speedqx`.

### Portable Windows copy

Extract [nd300-x86_64-pc-windows-msvc.zip](https://github.com/QubeTX/qube-network-diagnostics/releases/latest/download/nd300-x86_64-pc-windows-msvc.zip), open PowerShell in that folder, and run `./nd300.exe --fast` for a first check without a speed test. Keep `speedqx` beside `nd300`; both commands are included in the same package. A portable copy runs from its extracted folder. It does not create a menu shortcut or make the command available in every terminal folder.

## macOS

1. Open a normal terminal.
2. Paste and run the installation command:

   ```sh
   curl -LsSf https://reports.qubetx.com/install-nd300.sh | sh
   ```

3. Open a new Terminal afterward and check `nd300 --version`.

If a previous shell install reported `Library not loaded` for `liblzma.5.dylib`, rerun the command above. The installer replaces both commands and prints a verified version and path for each.

### Apple Installer

Download [nd300-universal-apple-darwin.pkg](https://github.com/QubeTX/qube-network-diagnostics/releases/latest/download/nd300-universal-apple-darwin.pkg). This package supports Apple Silicon and Intel Macs. It is signed and Apple-notarized, with the notarization ticket included. Double-click it and follow Apple Installer.

### Portable Mac copy

| Mac | Terminal download |
| --- | --- |
| Apple Silicon | [nd300-aarch64-apple-darwin.tar.xz](https://github.com/QubeTX/qube-network-diagnostics/releases/latest/download/nd300-aarch64-apple-darwin.tar.xz) |
| Intel | [nd300-x86_64-apple-darwin.tar.xz](https://github.com/QubeTX/qube-network-diagnostics/releases/latest/download/nd300-x86_64-apple-darwin.tar.xz) |

Extract with `tar -xf <filename>.tar.xz`, open the extracted folder, and run `./nd300 --fast` for a first check without a speed test. Replace `<filename>` with the downloaded name. If needed, `tar -tf <filename>.tar.xz` lists the folders and files inside. Keep the extracted files' permission to run. Keep `speedqx` beside `nd300`; both commands are included in the same package.

## Linux

1. Open a normal terminal.
2. Paste and run the installation command:

   ```sh
   curl -LsSf https://reports.qubetx.com/install-nd300.sh | sh
   ```

3. Open a new terminal afterward and check `nd300 --version`.

### Portable Linux copy

Run `uname -m` to check your processor type: `x86_64` means x64, and `aarch64` means ARM64. Choose GNU for a compatible GNU/Linux distribution or musl for Alpine. An ARM64 musl download is not included.

| Linux system | Terminal download |
| --- | --- |
| x64 GNU/Linux | [nd300-x86_64-unknown-linux-gnu.tar.xz](https://github.com/QubeTX/qube-network-diagnostics/releases/latest/download/nd300-x86_64-unknown-linux-gnu.tar.xz) |
| ARM64 GNU/Linux | [nd300-aarch64-unknown-linux-gnu.tar.xz](https://github.com/QubeTX/qube-network-diagnostics/releases/latest/download/nd300-aarch64-unknown-linux-gnu.tar.xz) |
| x64 musl / Alpine | [nd300-x86_64-unknown-linux-musl.tar.xz](https://github.com/QubeTX/qube-network-diagnostics/releases/latest/download/nd300-x86_64-unknown-linux-musl.tar.xz) |

For example, on compatible x64 GNU/Linux:

```sh
tar -xf nd300-x86_64-unknown-linux-gnu.tar.xz
cd nd300-x86_64-unknown-linux-gnu
./nd300 --help
./nd300 --fast
```

If the folder name differs, use the name listed by `tar -tf` followed by the archive filename. Keep `speedqx` beside `nd300`; both commands are included in the same package. Keep track of the extracted folder. Manually copied files do not create the installation records used by the automatic updater.

## Offline installation

The offline ZIP contains ND-300 and SpeedQX 4.4.0. Open its `ND-300/` folder and choose your operating system and processor. Windows x64 has both Standard (Global) and Corporate editions in MSI and EXE format. The matching manual and license are in `ND-300/Manuals/`.

1. On a connected computer, download the [offline ZIP](https://github.com/QubeTX/qube-reports-executables/releases/latest/download/qubetx-offline-bundle.zip) and its [SHA-256 checksum](https://github.com/QubeTX/qube-reports-executables/releases/latest/download/qubetx-offline-bundle.zip.sha256). A checksum is a value calculated from a file; matching it helps detect a changed or incomplete download. Compare it using the commands below before transferring the ZIP.
2. Extract the entire ZIP on the destination computer. Open `index.html` to choose the installer or portable download. This page works without internet.
3. Verify the extracted files using the commands below. Open PowerShell on Windows or a terminal on macOS or Linux in the folder containing your chosen installer or archive. Paste the single command from its README and press Enter.

### Check the downloaded ZIP

Run the command for your operating system from the folder containing the download. Compare its SHA-256 value with the one in `qubetx-offline-bundle.zip.sha256`.

```powershell
# Windows PowerShell
Get-FileHash .\qubetx-offline-bundle.zip -Algorithm SHA256
```

```sh
# Linux
sha256sum qubetx-offline-bundle.zip

# macOS
shasum -a 256 qubetx-offline-bundle.zip
```

### Check the extracted files

Run from the extracted `qubetx-offline-bundle` folder. These checks work without internet:

```powershell
# Windows PowerShell
.\scripts\Verify-Bundle.ps1
```

```sh
# Linux
sha256sum -c SHA256SUMS.txt

# macOS
shasum -a 256 -c SHA256SUMS.txt
```

If a checksum fails, download another copy from the official release. A match confirms the files match the supplied list, so obtain both from a source you trust. You can read the included Markdown manuals in a text editor; external links and images may need internet.

You do not need to download a compiler to install these files. Internet tests and updates still need a connection. Local readings depend on the computer's hardware and permissions.

To update a disconnected computer, use the included installer that matches its existing format and edition. For a portable copy, extract the new release into a separate folder and keep the old copy until the new one works. Keep each release's files together. Read [Updates and repairs](#updates-and-repairs) before changing installation methods.

## Updates and repairs

Run `nd300 update` or `speedqx update` to update both tools together. The first and last lines name the command you ran. If you’re upgrading from an older version, you’ll see these labels on your next check.

**Corporate setup succeeded, but the command still reports 3.4.0.** In PowerShell, run `Get-Command nd300.exe -All | Select-Object -ExpandProperty Source`. The old updater checks the executable that launched it. If a separate copy comes first on PATH, it can report 3.4.0 after setup updates the installed copy. Check both programs in the default Corporate folder:

```powershell
& "$env:LOCALAPPDATA\Programs\nd300\bin\nd300.exe" --version
& "$env:LOCALAPPDATA\Programs\nd300\bin\speedqx.exe" --version
```

If your IT team chose a different install folder, use its `bin` directory for both commands. When both versions are current, use that directory for your shortcut or PATH entry. The Corporate MSI now keeps a verified custom location on upgrades from older versions. [Corporate upgrade fix](https://github.com/QubeTX/qube-network-diagnostics/releases/tag/v4.1.4)

**Setup says this version is not installed.** A repair request needs an existing installation of that exact MSI product. For a first install or major upgrade, run the Global or Corporate MSI normally. For a managed deployment, use `msiexec /i "package.msi"` with the matching package and omit `REINSTALL` and `REINSTALLMODE`. Older packages could report error 2753 for this case. [Windows installer fix](https://github.com/QubeTX/qube-network-diagnostics/releases/tag/v4.1.3)

**A same-version repair logs error 1316.** Windows remembers the MSI filename used during installation. Updates launched by ND-300 4.1.4 and later use the published filename. If a same-version repair after an older update logs error 1316, give a copy of the checksum-verified MSI for that exact edition and version the source filename shown in the log, then run the repair from that copy.

**Windows Installer opens a list of command options.** Versions 4.1.0 and 4.1.1 can open that dialog when the registered folder contains a space, including the standard Global installation in Program Files. Close the dialog, then open the [MSI for your installed edition](#windows) directly. For a custom installation, select the existing folder. Approve the Windows administrator prompt for a Global install. After setup, run `nd300 --version` and `speedqx --version` to verify both tools. The updater shipped in 4.1.2 corrects this for subsequent updates. [Release notes](https://github.com/QubeTX/qube-network-diagnostics/releases/tag/v4.1.2)

`speedqx update` uses ND-300's updater. Updates need internet. When the existing installation can be verified, the updater keeps its format, edition, account or all-user setting, and location. For example, an MSI installation stays MSI. If installation records conflict or a security policy blocks the update, it keeps the working installation and explains how to continue manually.

```sh
nd300 update
```

Running a different official installer yourself requests a new installation choice, including a reinstall or an older version. The change proceeds only when the existing installation is clear and the switch is supported. Conflicting installations or a change between your account and all users may need manual resolution. Keep installation records intact and follow the reported guidance.

Keep `nd300` and `speedqx` from the same release together when replacing a portable copy.

## Uninstall

To remove the installed tool, run this command and read its prompts:

```sh
nd300 uninstall
```

Read the prompts before removing the installed product.

For a portable copy, close it and delete its extracted folder. If another copy is also installed, check which one the terminal finds before running an uninstall command; see [Troubleshooting](/troubleshooting#wrong-version-or-duplicate-installation).
