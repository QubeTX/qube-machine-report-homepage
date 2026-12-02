$ErrorActionPreference = 'Stop'

# Match cargo-dist's cargo-home layout and supported custom-location precedence.
$nd300WrapperPrefix = if ($env:ND300_INSTALL_DIR) { $env:ND300_INSTALL_DIR }
  elseif ($env:CARGO_DIST_FORCE_INSTALL_DIR) { $env:CARGO_DIST_FORCE_INSTALL_DIR }
  elseif ($env:ND300_UNMANAGED_INSTALL) { $env:ND300_UNMANAGED_INSTALL }
  elseif ($env:CARGO_HOME) { $env:CARGO_HOME } else { Join-Path $HOME '.cargo' }
$nd300WrapperBin = if ($env:ND300_UNMANAGED_INSTALL -and -not $env:ND300_INSTALL_DIR -and
  -not $env:CARGO_DIST_FORCE_INSTALL_DIR -and
  $nd300WrapperPrefix.Replace('\\', '\') -ne
    $(if ($env:CARGO_HOME) { $env:CARGO_HOME } else { Join-Path $HOME '.cargo' })) {
  $nd300WrapperPrefix
} else { Join-Path $nd300WrapperPrefix 'bin' }
$nd300WrapperBin = [IO.Path]::GetFullPath($nd300WrapperBin)
$nd300WrapperTemporary = [IO.Path]::GetTempFileName()
try {
  $nd300WrapperSource = [string](Invoke-RestMethod 'https://github.com/QubeTX/qube-network-diagnostics/releases/latest/download/nd-300-installer.ps1')
  $nd300WrapperMatch = [regex]::Match($nd300WrapperSource, "(?m)^\`$app_version = '([0-9]+\.[0-9]+\.[0-9]+(?:[-+][0-9A-Za-z.+-]+)?)'\r?$")
  if (-not $nd300WrapperMatch.Success) { throw 'The downloaded ND-300 installer did not declare its release version.' }
  $nd300WrapperExpected = $nd300WrapperMatch.Groups[1].Value
  [IO.File]::WriteAllText($nd300WrapperTemporary, $nd300WrapperSource, [Text.UTF8Encoding]::new($false))
  # A separate native PowerShell process gives us the installer's real exit code,
  # including an explicit exit, and prevents its variables changing verification.
  $nd300WrapperStart = [Diagnostics.ProcessStartInfo]::new()
  $nd300WrapperStart.FileName = Join-Path ([Environment]::SystemDirectory) 'WindowsPowerShell\v1.0\powershell.exe'
  $nd300WrapperStart.UseShellExecute = $false
  # Read the unique temporary file in the child; do not interpolate downloaded
  # source into command arguments.
  $nd300WrapperStart.Arguments = '-NoProfile -NonInteractive -ExecutionPolicy Bypass -Command "& ([scriptblock]::Create([IO.File]::ReadAllText(''' +
    $nd300WrapperTemporary.Replace("'", "''") + ''')))"'
  $nd300WrapperProcess = [Diagnostics.Process]::Start($nd300WrapperStart)
  $nd300WrapperProcess.WaitForExit()
  if ($nd300WrapperProcess.ExitCode -ne 0) { throw "ND-300 installer exited with code $($nd300WrapperProcess.ExitCode)." }
  $nd300WrapperProcess.Dispose()
  foreach ($nd300WrapperName in @('nd300', 'speedqx')) {
    $nd300WrapperExecutable = Join-Path $nd300WrapperBin "$nd300WrapperName.exe"
    if (-not (Test-Path -LiteralPath $nd300WrapperExecutable -PathType Leaf)) { throw "Installed binary is missing: $nd300WrapperExecutable" }
    $nd300WrapperStart = [Diagnostics.ProcessStartInfo]::new()
    $nd300WrapperStart.FileName = $nd300WrapperExecutable
    $nd300WrapperStart.Arguments = '--version'
    $nd300WrapperStart.UseShellExecute = $false
    $nd300WrapperStart.RedirectStandardOutput = $true
    $nd300WrapperProcess = [Diagnostics.Process]::Start($nd300WrapperStart)
    $nd300WrapperOutput = $nd300WrapperProcess.StandardOutput.ReadToEnd()
    $nd300WrapperProcess.WaitForExit()
    if ($nd300WrapperProcess.ExitCode -ne 0 -or $nd300WrapperOutput.Trim() -cne "$nd300WrapperName $nd300WrapperExpected") {
      throw "Verification failed at $nd300WrapperExecutable (exit $($nd300WrapperProcess.ExitCode), output '$($nd300WrapperOutput.Trim())'); expected $nd300WrapperName $nd300WrapperExpected. Repair with the same installer; a new terminal cannot fix a missing, stale, or failing binary."
    }
    $nd300WrapperProcess.Dispose()
    Write-Host "Verified $nd300WrapperName $nd300WrapperExpected at $nd300WrapperExecutable"
  }
  Write-Host "Open a new terminal to refresh PATH. If a bare command still runs another copy, use the verified full path and correct the older PATH entry."
} finally {
  Remove-Item -LiteralPath $nd300WrapperTemporary -Force -ErrorAction SilentlyContinue
}
