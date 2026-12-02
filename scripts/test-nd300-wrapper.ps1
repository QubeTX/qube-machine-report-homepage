# Offline native-process fixtures. Installs only temporary fixture executables.
[CmdletBinding()]
param()
Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'
$testRoot = Join-Path ([IO.Path]::GetTempPath()) ("nd300-wrapper-fixture-" + [guid]::NewGuid().ToString('N'))
New-Item -ItemType Directory -Path $testRoot | Out-Null
try {
    $fixtureSource = Join-Path $testRoot 'fixture.rs'
    @'
use std::env;
fn main() {
    let executable = env::current_exe().unwrap();
    let name = executable.file_stem().unwrap().to_str().unwrap();
    let mode = env::var("ND300_FIXTURE_MODE").unwrap_or_default();
    if name == "speedqx" {
        if mode == "stale" { println!("speedqx 9.8.6"); return; }
        if mode == "nonzero" { println!("speedqx 9.8.7"); std::process::exit(23); }
        if mode == "wrong-name" { println!("other 9.8.7"); return; }
    }
    println!("{name} 9.8.7");
}
'@ | Set-Content -LiteralPath $fixtureSource
    $fixtureExecutable = Join-Path $testRoot 'fixture.exe'
    & rustc $fixtureSource -o $fixtureExecutable
    if ($LASTEXITCODE -ne 0) { throw 'Could not compile the native process fixture' }
    $installer = Join-Path $testRoot 'installer.ps1'
    @'
$app_version = '9.8.7'
if ($env:ND300_FIXTURE_MODE -eq 'installer-failure') { exit 37 }
New-Item -ItemType Directory -Force -Path $env:ND300_FIXTURE_BIN | Out-Null
foreach ($name in @('nd300', 'speedqx')) {
    if ($name -eq 'speedqx' -and $env:ND300_FIXTURE_MODE -eq 'missing') { continue }
    Copy-Item -LiteralPath $env:ND300_FIXTURE_COMMAND -Destination (Join-Path $env:ND300_FIXTURE_BIN "$name.exe")
}
'@ | Set-Content -LiteralPath $installer
    $driver = Join-Path $testRoot 'driver.ps1'
    @'
$ErrorActionPreference = 'Stop'
function Invoke-RestMethod {
    param([string]$Uri)
    if ($env:ND300_FIXTURE_MODE -eq 'download-failure') { throw 'fixture download failure' }
    return [IO.File]::ReadAllText($env:ND300_FIXTURE_INSTALLER)
}
& $env:ND300_FIXTURE_WRAPPER
'@ | Set-Content -LiteralPath $driver
    # A PATH shadow is deliberately present in every fixture.
    $shadows = Join-Path $testRoot 'shadows'
    New-Item -ItemType Directory -Path $shadows | Out-Null
    Copy-Item -LiteralPath $fixtureExecutable -Destination (Join-Path $shadows 'nd300.exe')
    Copy-Item -LiteralPath $fixtureExecutable -Destination (Join-Path $shadows 'speedqx.exe')
    $cases = @(
        @{ Mode = 'good'; Setting = 'CARGO_HOME'; Layout = 'cargo-home' },
        @{ Mode = 'good'; Setting = 'ND300_INSTALL_DIR'; Layout = 'cargo-home' },
        @{ Mode = 'good'; Setting = 'CARGO_DIST_FORCE_INSTALL_DIR'; Layout = 'cargo-home' },
        @{ Mode = 'good'; Setting = 'ND300_UNMANAGED_INSTALL'; Layout = 'flat' },
        @{ Mode = 'good'; Setting = 'ND300_INSTALL_DIR'; Layout = 'cargo-home'; Precedence = $true },
        @{ Mode = 'good'; Setting = 'ND300_UNMANAGED_INSTALL'; Layout = 'cargo-home'; SameCargo = $true },
        @{ Mode = 'missing'; Setting = 'ND300_INSTALL_DIR'; Layout = 'cargo-home' },
        @{ Mode = 'stale'; Setting = 'ND300_INSTALL_DIR'; Layout = 'cargo-home' },
        @{ Mode = 'nonzero'; Setting = 'ND300_INSTALL_DIR'; Layout = 'cargo-home' },
        @{ Mode = 'wrong-name'; Setting = 'ND300_INSTALL_DIR'; Layout = 'cargo-home' },
        @{ Mode = 'installer-failure'; Setting = 'ND300_INSTALL_DIR'; Layout = 'cargo-home' },
        @{ Mode = 'download-failure'; Setting = 'ND300_INSTALL_DIR'; Layout = 'cargo-home' }
    )
    $index = 0
    foreach ($case in $cases) {
        $index++
        $prefix = Join-Path $testRoot "custom prefix-$index"
        $bin = if ($case.Layout -eq 'cargo-home') { Join-Path $prefix 'bin' } else { $prefix }
        $start = [Diagnostics.ProcessStartInfo]::new()
        $start.FileName = Join-Path ([Environment]::SystemDirectory) 'WindowsPowerShell/v1.0/powershell.exe'
        $start.Arguments = '-NoProfile -NonInteractive -ExecutionPolicy Bypass -File "' + $driver + '"'
        $start.UseShellExecute = $false
        $start.RedirectStandardOutput = $true
        $start.RedirectStandardError = $true
        foreach ($name in @('ND300_INSTALL_DIR', 'CARGO_DIST_FORCE_INSTALL_DIR', 'ND300_UNMANAGED_INSTALL')) {
            $start.EnvironmentVariables.Remove($name)
        }
        $start.EnvironmentVariables['CARGO_HOME'] = Join-Path $testRoot 'unused-cargo'
        $start.EnvironmentVariables[$case.Setting] = $prefix
        if ($case.ContainsKey('Precedence')) {
            $start.EnvironmentVariables['CARGO_DIST_FORCE_INSTALL_DIR'] = Join-Path $testRoot 'ignored-generic'
            $start.EnvironmentVariables['ND300_UNMANAGED_INSTALL'] = Join-Path $testRoot 'ignored-unmanaged'
        }
        if ($case.ContainsKey('SameCargo')) { $start.EnvironmentVariables['CARGO_HOME'] = $prefix }
        $start.EnvironmentVariables['Path'] = "$shadows;$env:Path"
        $start.EnvironmentVariables['ND300_FIXTURE_MODE'] = $case.Mode
        $start.EnvironmentVariables['ND300_FIXTURE_BIN'] = $bin
        $start.EnvironmentVariables['ND300_FIXTURE_COMMAND'] = $fixtureExecutable
        $start.EnvironmentVariables['ND300_FIXTURE_INSTALLER'] = $installer
        $start.EnvironmentVariables['ND300_FIXTURE_WRAPPER'] = Join-Path $PSScriptRoot '../public/install-nd300.ps1'
        $process = [Diagnostics.Process]::Start($start)
        $stdout = $process.StandardOutput.ReadToEndAsync()
        $stderr = $process.StandardError.ReadToEndAsync()
        $process.WaitForExit()
        $output = $stdout.GetAwaiter().GetResult() + $stderr.GetAwaiter().GetResult()
        if ($case.Mode -eq 'good') {
            if ($process.ExitCode -ne 0 -or -not $output.Contains("Verified speedqx 9.8.7 at $bin\speedqx.exe")) {
                throw "Good fixture $index failed (exit $($process.ExitCode)): $output"
            }
        } elseif ($process.ExitCode -eq 0) {
            throw "Bad fixture $($case.Mode) unexpectedly succeeded: $output"
        }
        if ($case.Mode -eq 'installer-failure' -and -not $output.Contains('installer exited with code 37')) {
            throw "The real installer failure code was lost: $output"
        }
        if ($case.Mode -eq 'nonzero' -and -not $output.Contains('(exit 23,')) {
            throw "The real binary failure code was lost: $output"
        }
        $process.Dispose()
    }
    Write-Host "ND-300 PowerShell wrapper executable fixtures: PASS ($index cases)"
} finally {
    $resolvedTestRoot = [IO.Path]::GetFullPath($testRoot)
    if (-not $resolvedTestRoot.StartsWith([IO.Path]::GetFullPath([IO.Path]::GetTempPath())) -or
        [IO.Path]::GetFileName($resolvedTestRoot) -notlike 'nd300-wrapper-fixture-*') {
        throw "Unsafe fixture cleanup path: $resolvedTestRoot"
    }
    Remove-Item -LiteralPath $resolvedTestRoot -Recurse -Force
}
