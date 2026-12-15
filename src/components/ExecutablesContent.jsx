import { useMobileLayout } from '../hooks/useMediaQuery'
import StepHeading from './StepHeading'
import DocumentationLinks from './DocumentationLinks'
import BodySection from './BodySection'
import GuideLink from './GuideLink'

export default function ExecutablesContent() {
  const mobile = useMobileLayout()
  return <>
    <BodySection id="tools" title="What’s included" introduction="Toolkit 4.1.0 · December 15, 2026. Installers, portable copies and matching guides.">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 270px), 1fr))', gap: mobile ? '1rem' : '2rem' }}>
        {[
          { name: 'TR-300', version: '5.5.0', purpose: 'Read a system report', text: 'Computer specifications and system context, with explicit Markdown and JSON export.', href: '/docs/tr300/installation#offline-installation' },
          { name: 'ND-300', version: '4.2.2', purpose: 'Investigate a connection', text: 'Network diagnostics and SpeedQX. Local checks work offline. Internet tests need a connection.', href: '/docs/nd300/installation#offline-installation' },
          { name: 'SD-300', version: '4.2.2', purpose: 'Watch system activity', text: 'Terminal monitoring and the desktop app. The ZIP includes the Microsoft runtime used by the Windows desktop app.', href: '/docs/sd300/installation#offline-installation' },
        ].map(tool => mobile ? <article key={tool.name}>
          <h3><GuideLink row href={tool.href} label={`Install ${tool.name} offline`}>
            <span>{tool.name} <small style={{ color: 'var(--fg-dim)', fontWeight: 400 }}>v{tool.version}</small></span>
          </GuideLink></h3>
          <p style={{ color: 'var(--body-muted)', fontSize: 'var(--body-copy)' }}>{tool.purpose}</p>
        </article> : <article key={tool.name} style={{ borderTop: '1px solid #444', paddingTop: '1.5rem' }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: '2rem', letterSpacing: '-0.02em', marginBottom: '0.75rem' }}>{tool.name} <small style={{ fontFamily: 'var(--font-mono)', fontSize: '0.875rem', color: 'var(--fg-dim)', letterSpacing: 'normal' }}>{tool.version}</small></h3>
          <p style={{ fontWeight: 600, fontSize: '1.125rem', marginBottom: '0.75rem' }}>{tool.purpose}</p>
          <p style={{ color: '#b8b8b8', lineHeight: 1.65 }}>{tool.text}</p>
          <GuideLink href={tool.href} style={{ marginTop: '1rem' }}>Install {tool.name} offline</GuideLink>
        </article>)}
      </div>
      <p style={{ marginTop: '2rem', color: 'var(--body-muted)', lineHeight: 1.6, fontSize: 'var(--body-copy)' }}>
        Windows x64, Intel and Apple Silicon Macs, Linux x64 (GNU or musl) and Linux ARM64 (GNU). TR-300 also supports Windows on Arm.
      </p>
    </BodySection>
    <BodySection title="Use the toolkit" introduction={mobile ? 'Follow the computer’s installation policies. Internet tests and updates need a connection.' : 'Follow the destination computer’s security and installation policies. Check the download against its published checksum before installing.'}>
      {mobile ? <ol style={{ listStyle: 'none', display: 'grid', gap: '2.5rem', marginTop: '2.5rem' }}>
        {[
          ['Verify the ZIP', 'Download the ZIP and compare its checksum before transferring it.'],
          ['Extract the whole folder', 'Open index.html on the destination computer to find your tool and platform.'],
          ['Run the local command', 'Open PowerShell or Terminal in the installer folder. Paste the line from its README and press Enter.'],
        ].map(([label, description], i) => (
          <li key={label}>
            <StepHeading number={i + 1}>{label}</StepHeading>
            <p style={{ marginTop: '0.75rem', fontSize: 'var(--body-copy)', color: 'var(--body-muted)' }}>{description}</p>
          </li>
        ))}
      </ol> : <ol style={{ display: 'grid', gap: '1.5rem', paddingLeft: '1.5rem', lineHeight: 1.65 }}>
          <li><strong>Download and transfer the ZIP.</strong> Download it on a connected computer, then copy it to the destination computer and extract it there. The included tools need a connection for self-updates.</li>
          <li><strong>Open <code>index.html</code>.</strong> The local start page explains the included releases and how to verify their checksums.</li>
          <li><strong>Choose your tool and platform.</strong> Open the folder for your tool, operating system, and processor. Windows offers Standard and Corporate MSI or EXE installers. Open PowerShell on Windows or a terminal on macOS or Linux in that folder. Paste the single command from its README and press Enter.</li>
        </ol>}
        <p style={{ marginTop: '2rem', display: mobile ? 'block' : 'flex', flexWrap: 'wrap', gap: '1rem' }}>
          <GuideLink row={mobile} href="https://github.com/QubeTX/qube-reports-executables/releases/latest/download/qubetx-offline-bundle.zip.sha256">ZIP checksum</GuideLink>
          <GuideLink row={mobile} href="https://github.com/QubeTX/qube-reports-executables">Bundle source and manifest</GuideLink>
        </p>
    </BodySection>
    <DocumentationLinks product="the toolkit" links={[
      { href: '/docs#choose-a-tool', title: 'Choose a tool', description: 'Find the guide that matches what you need to check.' },
      { href: '/docs/troubleshooting', title: 'Installation help', description: 'Resolve missing commands, permission errors, or conflicting installs.' },
      { href: '/docs/sources', title: 'Source versions', description: 'See which published releases the online documentation describes.' },
    ]} />
  </>
}
