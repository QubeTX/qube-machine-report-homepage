import DocumentationLinks from './DocumentationLinks'
import BodySection from './BodySection'
import GuideLink from './GuideLink'

export default function ExecutablesContent() {
  return <>
    <BodySection id="tools" title="What’s included" introduction="Toolkit 4.0.2 (November 24, 2026) includes installers, portable archives, and matching offline guides.">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 270px), 1fr))', gap: '2rem' }}>
        {[
          { name: 'TR-300', version: '4.5.1', purpose: 'Read a system report', text: 'Computer specifications and system context, with explicit Markdown and JSON export.', href: '/docs/tr300/installation#offline-installation' },
          { name: 'ND-300', version: '4.0.2', purpose: 'Investigate a connection', text: 'Network diagnostics and SpeedQX. Local checks work offline. Internet tests need a connection.', href: '/docs/nd300/installation#offline-installation' },
          { name: 'SD-300', version: '4.1.0', purpose: 'Watch system activity', text: 'Terminal monitoring and the desktop app. The ZIP includes the Microsoft runtime used by the Windows desktop app.', href: '/docs/sd300/installation#offline-installation' },
        ].map(tool => <article key={tool.name} style={{ borderTop: '1px solid #444', paddingTop: '1.5rem' }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: '2rem', letterSpacing: '-0.02em', marginBottom: '0.75rem' }}>{tool.name} <small style={{ fontFamily: 'var(--font-mono)', fontSize: '0.875rem', color: 'var(--fg-dim)', letterSpacing: 'normal' }}>{tool.version}</small></h3>
          <p style={{ fontWeight: 600, fontSize: '1.125rem', marginBottom: '0.75rem' }}>{tool.purpose}</p>
          <p style={{ color: '#b8b8b8', lineHeight: 1.65 }}>{tool.text}</p>
          <GuideLink href={tool.href} style={{ marginTop: '1rem' }}>Install {tool.name} offline</GuideLink>
        </article>)}
      </div>
      <p style={{ marginTop: '2rem', color: 'var(--body-muted)', lineHeight: 1.65 }}>Supported systems include Windows x64, macOS on Intel or Apple Silicon, and Linux on x64 (GNU or musl) or ARM64 (GNU).</p>
    </BodySection>
    <BodySection title="Use the toolkit" introduction="Follow the destination computer’s security and installation policies. Check the download against its published checksum before installing.">
        <ol style={{ display: 'grid', gap: '1.5rem', paddingLeft: '1.5rem', lineHeight: 1.65 }}>
          <li><strong>Download and transfer the ZIP.</strong> Download it on a connected computer, then copy it to the destination computer and extract it there. The included tools need a connection for self-updates.</li>
          <li><strong>Open <code>index.html</code>.</strong> The local start page explains the included releases and how to verify their checksums.</li>
          <li><strong>Choose your tool and platform.</strong> Open the folder for your tool, operating system, and processor. Windows offers Standard and Corporate MSI or EXE installers. Open PowerShell on Windows or a terminal on macOS or Linux in that folder. Paste the single command from its README and press Enter.</li>
        </ol>
        <p style={{ marginTop: '2rem', display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
          <GuideLink href="https://github.com/QubeTX/qube-reports-executables/releases/latest/download/qubetx-offline-bundle.zip.sha256">ZIP checksum</GuideLink>
          <GuideLink href="https://github.com/QubeTX/qube-reports-executables">Bundle source and manifest</GuideLink>
        </p>
    </BodySection>
    <DocumentationLinks product="the toolkit" links={[
      { href: '/docs#choose-a-tool', title: 'Choose a tool', description: 'Find the guide that matches what you need to check.' },
      { href: '/docs/troubleshooting', title: 'Installation help', description: 'Resolve missing commands, permission errors, or conflicting installs.' },
      { href: '/docs/sources', title: 'Source versions', description: 'See which published releases the online documentation describes.' },
    ]} />
  </>
}
