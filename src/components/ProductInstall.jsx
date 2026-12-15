import { Fragment, startTransition, useState, ViewTransition } from 'react'
import useInstallPlatform from '../hooks/useInstallPlatform'
import useMediaQuery, { useMobileLayout } from '../hooks/useMediaQuery'
import ActionLink from './ActionLink'
import StepHeading from './StepHeading'
import ChoiceButton, { MobileChoices } from './ChoiceButton'
import CopyCommand from './CopyCommand'
import GuideLink from './GuideLink'

const headingStyle = { color: 'var(--fg-bone)', fontSize: '1.125rem', lineHeight: 1.35, fontWeight: 600 }
const panelStyle = { minWidth: 0, borderTop: '1px solid var(--line)', paddingTop: 'var(--install-gap)' }
const mobileHint = { marginTop: '0.75rem', textWrap: 'pretty' }
const mobileSection = { borderTop: '1px solid var(--line)', paddingBlock: '2.5rem' }
const mobileTitle = { font: '400 clamp(1.625rem, 7.4vw, 2rem)/1.2 var(--font-display)', letterSpacing: '-0.015em', color: 'var(--fg-bone)' }

function MobileCommandRows({ rows }) {
  return <dl style={{ marginTop: '1rem' }}>
    {rows.map(([purpose, command], i) => (
      <div key={command} style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'baseline', gap: '0.25rem 1rem', paddingBlock: '0.875rem', borderTop: i ? '1px solid var(--line)' : undefined }}>
        <dt>{purpose}</dt>
        <dd><code style={{ color: 'var(--fg-bone)', fontSize: '1rem', fontWeight: 600, userSelect: 'all' }}>{command}</code></dd>
      </div>
    ))}
  </dl>
}

function WindowsDownloads({ installers, releaseBase, shortLandscape, mobile }) {
  const [architecture, setArchitecture] = useState('x64')
  const choices = Array.isArray(installers) ? installers : installers[architecture]
  // Leave room for the floating control on short desktop windows.
  return <div style={{ display: 'grid', gap: mobile ? '1.75rem' : '0.25rem', paddingRight: shortLandscape ? '3.5rem' : undefined }}>
    {!Array.isArray(installers) && <label style={{ display: mobile ? 'grid' : 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem' }}>
      Processor
      <select value={architecture} onChange={event => setArchitecture(event.target.value)} style={{ minHeight: '44px', maxWidth: '100%', minWidth: 0, fontSize: '1rem', background: '#141414', color: 'var(--fg-bone)', border: '1px solid #555', borderRadius: '2px', paddingInline: '0.5rem' }}>
        <option value="x64">x64 (Intel or AMD)</option>
        <option value="arm64">ARM64 (Arm PC)</option>
      </select>
    </label>}
    {choices.map(({ edition, exe, msi }) => <div key={edition} style={mobile ? { display: 'grid', gap: '0.875rem' } : { display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
      <p><strong style={{ color: 'var(--fg-bone)' }}>{edition}</strong><br />
        <span style={{ color: 'var(--fg-dim)', fontSize: '0.875rem' }}>{edition === 'Global' ? 'All users, admin' : 'User, no admin'}</span>
      </p>
      <div style={mobile ? { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' } : { display: 'flex', gap: '0.375rem' }}>
        <ActionLink compact={!mobile} href={`${releaseBase}/${exe}`} label={`Download ${edition} EXE`}>EXE{mobile && ' ↓'}</ActionLink>
        <ActionLink compact={!mobile} href={`${releaseBase}/${msi}`} label={`Download ${edition} MSI`}>MSI{mobile && ' ↓'}</ActionLink>
      </div>
    </div>)}
  </div>
}

export default function ProductInstall({ product, version, platforms, releaseBase, windowsInstallers, macInstaller, firstRun, firstCommands, firstRunGuide, installEffect, shortEffect, maintenanceNote, docs }) {
  const [selectedPlatform, setSelectedPlatform] = useInstallPlatform()
  const mobile = useMobileLayout()
  const shortLandscape = useMediaQuery('(min-width: 500px) and (orientation: landscape) and (max-height: 360px)')
  const detailed = useMediaQuery('(min-width: 1150px) and (min-height: 660px), (min-width: 1000px) and (min-height: 720px), (min-width: 760px) and (min-height: 940px)')
  const current = platforms[selectedPlatform]
  const shell = selectedPlatform === 'windows' ? 'PowerShell' : 'Terminal'
  const commandName = product.toLowerCase().replace('-', '')
  const [prefix, url, suffix] = current.command.split(/(https:\/\/[^\s"]+)/)
  const areas = shortLandscape ? '"command command" "first native" "manage native"'
    : '"command first" "native manage"'
  const trackWidths = shortLandscape ? 'minmax(0, 0.86fr) minmax(0, 1.14fr)'
    : 'minmax(0, 1.15fr) minmax(0, 1fr)'

  const choices = Object.entries(platforms).map(([key, platform]) => (
    <ChoiceButton key={key} compact={mobile || !detailed} active={selectedPlatform === key}
      indicator="install-platform" controls="install-content"
      onClick={() => startTransition(() => setSelectedPlatform(key))}>
      {platform.label}
    </ChoiceButton>
  ))
  const downloads = selectedPlatform === 'windows'
    ? <WindowsDownloads installers={windowsInstallers} releaseBase={releaseBase} shortLandscape={!mobile && shortLandscape} mobile={mobile} />
    : selectedPlatform === 'linux'
      ? <GuideLink href={`${docs}#offline-installation`}>{mobile ? 'Linux installation guide' : 'Offline installation'}</GuideLink>
      : mobile
        ? <div style={{ display: 'grid', gap: '1.25rem' }}>
          <p>For Intel and Apple silicon.</p>
          <ActionLink href={`${releaseBase}/${macInstaller.asset}`} label="Download universal PKG">Download PKG ↓</ActionLink>
        </div>
        : <div style={{ display: 'grid', gridTemplateColumns: 'auto minmax(0, 1fr)', alignItems: 'center', gap: '0.75rem' }}>
          <ActionLink compact href={`${releaseBase}/${macInstaller.asset}`} label="Download universal PKG">{detailed ? 'Universal PKG' : 'PKG'} ↓</ActionLink>
          <p>{detailed ? macInstaller.description : 'Signed and notarized for Intel and Apple Silicon.'}</p>
        </div>

  if (mobile) return <section id="install" aria-labelledby="install-heading" style={{
    padding: 'var(--body-section-space) var(--page-gutter) 0', scrollMarginTop: 0, borderBottom: '1px solid var(--line)',
    color: 'var(--body-muted)', fontSize: 'var(--body-copy)', lineHeight: 1.6,
  }}>
    <div style={{ maxWidth: '34rem', marginInline: 'auto' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', marginBottom: '2.5rem' }}>
        <h2 id="install-heading" style={{ color: 'var(--fg-bone)', font: '400 clamp(2.125rem, 10vw, 2.75rem)/1.1 var(--font-display)', letterSpacing: '-0.02em' }}>Install {product}</h2>
        <span style={{ fontSize: '0.875rem', color: 'var(--fg-dim)' }}>v{version}</span>
      </div>
      <div style={{ display: 'grid', gap: '1.125rem' }}>
        <StepHeading number={1}>Choose your system</StepHeading>
        <MobileChoices label="Choose your operating system">{choices}</MobileChoices>
      </div>
      <ViewTransition default="content-change">
        <div id="install-content">
          <div style={{ display: 'grid', gap: '1rem', marginBlock: '2.75rem' }}>
            <div>
              <StepHeading number={2}>Run in {shell}</StepHeading>
              <p style={mobileHint}>{shortEffect}</p>
            </div>
            <code style={{ padding: '1rem', border: '1px solid #383838', borderRadius: '4px', background: '#121212', fontSize: '0.875rem', lineHeight: 1.75, textWrap: 'balance', color: 'var(--fg-bone)', userSelect: 'all' }}>
              {prefix.split(/(\s+)/).map((word, i) => word.startsWith('-') ? <span key={i} style={{ display: 'inline-block', maxWidth: '100%' }}>{word}</span> : word)}
              {url.split(/(?<=\/)(?=[^/])/).map((part, i) => <Fragment key={i}><wbr />{part}</Fragment>)}{suffix}
            </code>
            <CopyCommand key={selectedPlatform} command={current.command} />
          </div>
          <div style={{ paddingBottom: '2.5rem' }}>
            <StepHeading number={3}>Start {product}</StepHeading>
            <p style={mobileHint}>Run {firstCommands.length > 1 ? 'either' : 'this'} in a new terminal.</p>
            <MobileCommandRows rows={firstCommands} />
          </div>

          <div style={mobileSection}>
            <h3 style={{ ...mobileTitle, marginBottom: selectedPlatform === 'windows' ? '1.5rem' : '0.75rem' }}>
              {selectedPlatform === 'windows' ? 'Or download for Windows' : selectedPlatform === 'linux' ? 'Or install offline' : 'Or use the Mac installer'}
            </h3>
            {downloads}
          </div>
          <div style={mobileSection}>
            <h3 style={mobileTitle}>
              <GuideLink href={`${docs}#updates-and-repairs`} row style={{ minHeight: '44px', border: 0, font: 'inherit' }}>Update or remove</GuideLink>
            </h3>
            <p style={mobileHint}>Updates keep the installer format.</p>
            <MobileCommandRows rows={[['Update', `${commandName} update`], ['Remove', `${commandName} uninstall`]]} />
          </div>
        </div>
      </ViewTransition>
      <div style={{ paddingBottom: '2rem' }}>
        <GuideLink row href={docs}>Installation guide</GuideLink>
        <GuideLink row href={firstRunGuide}>First run</GuideLink>
      </div>
    </div>
  </section>

  return <section id="install" aria-labelledby="install-heading" style={{
    '--install-gap': detailed ? 'clamp(0.875rem, 2.5vh, 1.75rem)' : 'clamp(0.125rem, calc(4vh - 1.35rem), 1rem)',
    padding: shortLandscape ? '0.125rem 0.5rem' : detailed ? 'clamp(1.5rem, 5vh, 4rem) var(--page-gutter)' : '0.5rem clamp(0.75rem, 4vw, 1.25rem)',
    scrollMarginTop: 0, borderBottom: '1px solid var(--line)',
  }}>
    <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: shortLandscape ? '0.25rem' : '0.5rem 1.5rem', marginBottom: 'var(--install-gap)' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '0.125rem 0.375rem' }}>
          <h2 id="install-heading" style={{ font: '400 var(--body-heading-size)/1.1 var(--font-display)', letterSpacing: '-0.02em', textTransform: detailed ? 'uppercase' : undefined }}>Install {product}</h2>
          <span style={{ fontSize: '0.875rem', color: 'var(--fg-dim)' }}>v{version}</span>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.25rem 0.625rem' }}>
          <div role="group" aria-label="Choose your operating system" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.125rem', padding: '0.125rem', border: '1px solid #444' }}>
            {choices}
          </div>
          <GuideLink href={docs} label="Installation guide">{detailed ? 'Installation guide' : 'Guide'}</GuideLink>
        </div>
      </div>
      <ViewTransition default="content-change"><div id="install-content" style={{ display: 'grid', gridTemplateAreas: areas, gridTemplateColumns: trackWidths, rowGap: 'var(--install-gap)', columnGap: shortLandscape ? '0.75rem' : 'clamp(1.75rem, 4vw, 4rem)', color: 'var(--body-muted)', lineHeight: 1.45 }}>
        <div style={{ ...panelStyle, gridArea: 'command', display: shortLandscape ? 'grid' : 'block', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.75fr)', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: shortLandscape ? '1fr' : 'minmax(0, 1fr) auto', justifyItems: shortLandscape ? 'start' : undefined, alignItems: 'center', gap: shortLandscape ? '0.125rem' : '0.5rem' }}>
            <div>
              <h3 style={headingStyle}>{shell}{detailed && <span style={{ fontSize: '0.875rem', fontWeight: 400, color: 'var(--fg-dim)' }}> · Recommended</span>}</h3>
              {!detailed && <p style={{ color: 'var(--fg-dim)', fontSize: '0.875rem' }}>{shortEffect}</p>}
            </div>
            <CopyCommand key={selectedPlatform} compact primary command={current.command} />
          </div>
          {detailed && <p style={{ marginTop: '0.25rem' }}>{installEffect}</p>}
          <code style={{ display: 'block', marginTop: shortLandscape ? 0 : '0.375rem', padding: '0.5rem 0.75rem', border: '1px solid #444', borderRadius: '2px', background: '#0c0c0c', fontSize: '0.9375rem', color: 'var(--fg-bone)', overflowWrap: 'anywhere', userSelect: 'all' }}>{prefix}<span style={{ wordBreak: detailed ? 'normal' : 'break-all' }}>{url}</span>{suffix}</code>
        </div>
        <div style={{ ...panelStyle, gridArea: 'first', display: 'grid', gridTemplateColumns: detailed ? '1fr' : 'auto minmax(0, 1fr)', alignContent: 'start', alignItems: 'center', columnGap: '0.75rem' }}>
          <h3 style={headingStyle}><GuideLink href={firstRunGuide}>First run</GuideLink></h3>
          <p>{detailed ? firstRun : firstCommands.map(([, command], i) => <span key={command}>{i > 0 && ' or '}<code>{command}</code></span>)}</p>
        </div>
        <div style={{ ...panelStyle, gridArea: 'native' }}>
          <h3 style={{ ...headingStyle, marginBottom: '0.375rem' }}>{selectedPlatform === 'windows' ? 'Windows installers' : 'Other ways to install'}</h3>
          {downloads}
        </div>
        <div style={{ ...panelStyle, gridArea: 'manage' }}>
          <div style={{ display: 'grid', gridTemplateColumns: detailed ? '1fr' : 'auto minmax(0, 1fr)', alignItems: 'center', columnGap: shortLandscape ? '0.125rem' : '0.75rem' }}>
            <h3 style={headingStyle}><GuideLink href={`${docs}#updates-and-repairs`}>{detailed ? 'Updates and removal' : 'Manage'}</GuideLink></h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0 1.25rem', color: 'var(--fg-bone)' }}>
              <code>{commandName} update</code><code>{commandName} uninstall</code>
            </div>
          </div>
          <p style={{ marginTop: '0.25rem' }}>{detailed ? 'Updates keep the verified format, edition, scope and path. Run a different official installer to switch. If ownership is unclear or policy blocks the change, your working install stays in place.' : 'Updates keep the format.'}</p>
          {detailed && maintenanceNote && <p style={{ marginTop: '0.5rem' }}>{maintenanceNote}</p>}
        </div>
      </div></ViewTransition>
    </div>
  </section>
}
