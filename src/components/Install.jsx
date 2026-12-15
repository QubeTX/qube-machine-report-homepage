import ProductInstall from './ProductInstall'
import useGitHubVersion from '../hooks/useGitHubVersion'

function windowsPackages(target) {
  const prefix = `tr300-${target}-pc-windows-msvc`
  return [
    { edition: 'Corporate', msi: `${prefix}-corporate.msi`, exe: `${prefix}-corporate-setup.exe` },
    { edition: 'Global', msi: `${prefix}.msi`, exe: `${prefix}-setup.exe` }
  ]
}

export default function Install() {
  const version = useGitHubVersion('QubeTX/qube-machine-report', '5.5.0')
  const unixCommand = "curl -LsSf https://reports.qubetx.com/install.sh | sh"

  const platforms = {
    macos: {
      label: 'macOS',
      command: unixCommand,
    },
    linux: {
      label: 'Linux',
      command: unixCommand,
    },
    windows: {
      label: 'Windows',
      command: 'powershell -ExecutionPolicy ByPass -c "irm https://reports.qubetx.com/install.ps1 | iex"',
    }
  }

  return (
    <ProductInstall
      product="TR-300"
      version={version}
      platforms={platforms}
      releaseBase={'https://github.com/QubeTX/qube-machine-report/releases/latest/download'}
      windowsInstallers={{ x64: windowsPackages('x86_64'), arm64: windowsPackages('aarch64') }}
      macInstaller={{ asset: 'tr300-universal-apple-darwin.pkg', description: 'Signed and notarized for Intel and Apple Silicon. Installs system-wide.' }}
      docs="/docs/tr300/installation"
      installEffect="Installs tr300 and report for your account and enables adaptive reports in new terminals and interactive SSH sessions."
      shortEffect="Enables your startup report."
      firstCommands={[['Run a report', 'tr300'], ['Same report', 'report']]}
      firstRun={<>Open a new terminal for the quick startup report, or run <code>tr300</code> for a full report. In <code>tr300 config</code>, highlight Auto-run report mode and use Left/Right to change it.</>}
      maintenanceNote="If Windows policy blocks an update, follow the matching manual-installer link in the diagnostic."
      firstRunGuide="/docs/tr300/examples"
    />
  )
}
