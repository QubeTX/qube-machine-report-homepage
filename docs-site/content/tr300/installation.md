---
title: "Install TR-300"
description: "Install TR-300 on Windows, macOS, or Linux, use an offline copy, and manage updates or removal."
sidebar:
  label: "Installation"
---

[Windows](#windows) [macOS](#macos) [Linux](#linux)

Installation adds `tr300` and the equivalent `report` command. The recommended installer automatically enables a startup report for your account. Windows Global and the macOS PKG include setup for other accounts. PowerShell startup follows the execution policy on that machine. Windows Corporate lets each user opt in with `tr300 install`.

Online installers use the latest release. The [offline ZIP](#offline-installation) has [fixed versions](/sources). Neither needs a compiler.

Once installed, open a new terminal to see the quick startup report. If you want to change what opens, run `tr300 config` and choose **Auto-run report mode**. See [shell startup](/tr300/shell-integration).

## Windows

1. Open a normal PowerShell window.
2. Paste and run the installation command:

   ```powershell
   powershell -ExecutionPolicy ByPass -c "irm https://reports.qubetx.com/install.ps1 | iex"
   ```

3. Open a new terminal afterward and check `tr300 --version`.

### Download an installer

Choose who can use the tool. EXE opens a setup wizard. MSI also supports Windows Installer deployment. For updates, keep your current edition and format unless you intend to switch.

| CPU | Scope | MSI | EXE |
| --- | --- | --- | --- |
| x64 | All users (Global) | [MSI](https://github.com/QubeTX/qube-machine-report/releases/latest/download/tr300-x86_64-pc-windows-msvc.msi) | [EXE](https://github.com/QubeTX/qube-machine-report/releases/latest/download/tr300-x86_64-pc-windows-msvc-setup.exe) |
| x64 | Current user (Corporate) | [MSI](https://github.com/QubeTX/qube-machine-report/releases/latest/download/tr300-x86_64-pc-windows-msvc-corporate.msi) | [EXE](https://github.com/QubeTX/qube-machine-report/releases/latest/download/tr300-x86_64-pc-windows-msvc-corporate-setup.exe) |
| ARM64 | All users (Global) | [MSI](https://github.com/QubeTX/qube-machine-report/releases/latest/download/tr300-aarch64-pc-windows-msvc.msi) | [EXE](https://github.com/QubeTX/qube-machine-report/releases/latest/download/tr300-aarch64-pc-windows-msvc-setup.exe) |
| ARM64 | Current user (Corporate) | [MSI](https://github.com/QubeTX/qube-machine-report/releases/latest/download/tr300-aarch64-pc-windows-msvc-corporate.msi) | [EXE](https://github.com/QubeTX/qube-machine-report/releases/latest/download/tr300-aarch64-pc-windows-msvc-corporate-setup.exe) |

Double-click the chosen file and follow its prompts. Choose x64 for Intel or AMD PCs and ARM64 for Windows on Arm. You can check your processor under Settings → System → About → System type. If Windows or organization policy blocks installation, keep the error message, check the download source and publisher, and follow your administrator's guidance.

### Portable Windows copy

Extract the [Windows ARM64 ZIP](https://github.com/QubeTX/qube-machine-report/releases/latest/download/tr300-aarch64-pc-windows-msvc.zip) or [Windows x64 ZIP](https://github.com/QubeTX/qube-machine-report/releases/latest/download/tr300-x86_64-pc-windows-msvc.zip), open PowerShell in that folder, and run `./tr300.exe`. Keep `report` beside `tr300`; both commands support the same reports, setup, updates, and removal. A portable copy runs from its extracted folder. It does not create a menu shortcut or make the command available in every terminal folder.

## macOS

1. Open a normal terminal.
2. Paste and run the installation command:

   ```sh
   curl -LsSf https://reports.qubetx.com/install.sh | sh
   ```

3. Open a new Terminal afterward and check `tr300 --version`.

### Apple Installer

Download [tr300-universal-apple-darwin.pkg](https://github.com/QubeTX/qube-machine-report/releases/latest/download/tr300-universal-apple-darwin.pkg). This package supports Apple Silicon and Intel Macs. It is signed and Apple-notarized, with the notarization ticket included. Double-click it and follow Apple Installer.

### Portable Mac copy

| Mac | Terminal download |
| --- | --- |
| Apple Silicon | [tr300-aarch64-apple-darwin.tar.xz](https://github.com/QubeTX/qube-machine-report/releases/latest/download/tr300-aarch64-apple-darwin.tar.xz) |
| Intel | [tr300-x86_64-apple-darwin.tar.xz](https://github.com/QubeTX/qube-machine-report/releases/latest/download/tr300-x86_64-apple-darwin.tar.xz) |

Extract with `tar -xf <filename>.tar.xz`, open the extracted folder, and run `./tr300`. Replace `<filename>` with the downloaded name. If needed, `tar -tf <filename>.tar.xz` lists the folders and files inside. Keep the extracted files' permission to run. Keep `report` beside `tr300`; both commands support the same reports, setup, updates, and removal.

## Linux

1. Open a normal terminal.
2. Paste and run the installation command:

   ```sh
   curl -LsSf https://reports.qubetx.com/install.sh | sh
   ```

3. Open a new terminal afterward and check `tr300 --version`.

### Portable Linux copy

Run `uname -m` to check your processor type: `x86_64` means x64, and `aarch64` means ARM64. Choose GNU for a compatible GNU/Linux distribution or musl for Alpine. An ARM64 musl download is not included.

| Linux system | Terminal download |
| --- | --- |
| x64 GNU/Linux | [tr300-x86_64-unknown-linux-gnu.tar.xz](https://github.com/QubeTX/qube-machine-report/releases/latest/download/tr300-x86_64-unknown-linux-gnu.tar.xz) |
| ARM64 GNU/Linux | [tr300-aarch64-unknown-linux-gnu.tar.xz](https://github.com/QubeTX/qube-machine-report/releases/latest/download/tr300-aarch64-unknown-linux-gnu.tar.xz) |
| x64 musl / Alpine | [tr300-x86_64-unknown-linux-musl.tar.xz](https://github.com/QubeTX/qube-machine-report/releases/latest/download/tr300-x86_64-unknown-linux-musl.tar.xz) |

For example, on compatible x64 GNU/Linux:

```sh
tar -xf tr300-x86_64-unknown-linux-gnu.tar.xz
cd tr300-x86_64-unknown-linux-gnu
./tr300 --help
./tr300
```

If the folder name differs, use the name listed by `tar -tf` followed by the archive filename. Keep `report` beside `tr300`; both commands support the same reports, setup, updates, and removal. Keep track of the extracted folder. Manually copied files do not create the installation records used by the automatic updater.

## Offline installation

The offline ZIP contains TR-300 5.5.0. Open its `TR-300/` folder and choose your operating system and processor. Choose `Windows/x64/` for Intel or AMD, or `Windows/ARM64/` for Windows on Arm. Both have Standard (Global) and Corporate MSI and EXE installers plus a portable ZIP. The matching manual and license are in `TR-300/Manuals/`.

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

On Windows on Arm, use the ARM64 installer for the same edition and format as your existing installation. The managed PowerShell installer selects the native architecture for you. For a portable copy, replace the extracted pair with both commands from the new ARM64 ZIP.

`report update` is equivalent to `tr300 update`. Updates need internet. When the existing installation can be verified, the updater keeps its format, edition, account or all-user setting, and location. For example, an MSI installation stays MSI. If installation records conflict or a security policy blocks the update, it keeps the working installation and explains how to continue manually.

```sh
tr300 update
```

If a PowerShell-managed 5.3.0 or 5.4.1 update says it restored the old executable, run the official PowerShell installer linked in the message. If Windows says the executable is in use, let other running TR-300 commands finish first. For a custom installation, set `TR300_INSTALL_DIR` to your original prefix before running the installer. Check both `tr300 --version` and `report --version` afterward.

Running a different official installer yourself requests a new installation choice, including a reinstall or an older version. The change proceeds only when the existing installation is clear and the switch is supported. Conflicting installations or a change between your account and all users may need manual resolution. Keep installation records intact and follow the reported guidance.

The recommended installers enable the startup report automatically. Use `tr300 install` to re-enable it for your account or opt in with Windows Corporate. The installed `report` command works without this setup. See [Shell startup](/tr300/shell-integration).

## Uninstall

To remove the installed tool, run this command and read its prompts:

```sh
tr300 uninstall
```

Read the prompts: TR-300 offers profile cleanup or Complete removal. `report uninstall` is equivalent.

For a macOS system package, follow the version-specific instructions to remove its shell registrations, commands and receipt. [macOS package removal](https://github.com/QubeTX/qube-machine-report#macos-universal-pkg)

For a portable copy, close it and delete its extracted folder. If another copy is also installed, check which one the terminal finds before running an uninstall command; see [Troubleshooting](/troubleshooting#wrong-version-or-duplicate-installation).
