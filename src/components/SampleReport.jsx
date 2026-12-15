import { startTransition, useState, ViewTransition } from 'react'
import { useMobileLayout } from '../hooks/useMediaQuery'
import BodySection from './BodySection'
import ChoiceButton, { MobileChoices } from './ChoiceButton'

export default function SampleReport({ product, output, highlights, note }) {
  const mobile = useMobileLayout()
  const [full, setFull] = useState(false)

  return <BodySection id="example" title={mobile ? 'Sample report' : 'See the report'} introduction={note} width="760px">
    {mobile && <MobileChoices label="Choose a sample report view">
      {['Highlights', 'Full output'].map((label, i) => (
        <ChoiceButton key={label} compact active={full === Boolean(i)} indicator="report-view"
          controls="sample-output" onClick={() => startTransition(() => setFull(Boolean(i)))}>
          {label}
        </ChoiceButton>
      ))}
    </MobileChoices>}
    <ViewTransition default="content-change">
      <div id="sample-output" style={{ minWidth: 0, marginTop: mobile ? '1rem' : 0 }}>
        {mobile && !full ? <dl>
          {highlights.map(([label, value, detail]) => <div key={label} style={{
            display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'baseline',
            gap: '0.25rem 1rem', padding: '0.75rem 0', borderBottom: '1px solid var(--line)', fontSize: 'var(--body-copy)',
          }}>
            <dt style={{ color: 'var(--body-muted)' }}>{label}</dt>
            <dd style={{ fontWeight: 600 }}>{value}</dd>
            {detail && <dd style={{ flexBasis: '100%', color: 'var(--body-muted)' }}>{detail}</dd>}
          </div>)}
        </dl> : <div style={{ border: '1px solid #444', background: '#080808' }}>
          <p style={{ padding: '0.9rem 1.25rem', fontSize: '0.875rem', color: 'var(--fg-dim)', borderBottom: '1px solid var(--line)' }}>{product} / {mobile ? 'Scroll sideways to read' : 'Sample output'}</p>
          <div tabIndex={0} role="region" aria-label="Sample terminal output; scroll horizontally to read" style={{ padding: 'clamp(1rem, 3vw, 2rem)', overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
            <pre style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9375rem', lineHeight: 1.5, whiteSpace: 'pre', width: 'max-content', margin: '0 auto', tabSize: 4 }}>{output}</pre>
          </div>
        </div>}
      </div>
    </ViewTransition>
  </BodySection>
}
