import { useMobileLayout } from '../hooks/useMediaQuery'
import BodySection from './BodySection'
import CopyCommand from './CopyCommand'
import GuideLink from './GuideLink'

export default function CommandExamples({ rows, note, mobileNote, docs }) {
  const mobile = useMobileLayout()
  return <BodySection id="commands" title="Common commands" introduction={mobile ? mobileNote : note} width="960px">
    <dl>
      {rows.map(({ command, description, summary }) => <div key={command} style={{
        display: 'grid', gridTemplateColumns: mobile ? 'minmax(0, 1fr) auto' : 'minmax(0, 1fr) minmax(0, 1.7fr) auto',
        gap: mobile ? '0.125rem 0.5rem' : '0.5rem 1.5rem', alignItems: 'center', padding: mobile ? '0.875rem 0' : '1rem 0', borderTop: '1px solid var(--line)',
      }}>
        <dt><code style={{ fontSize: mobile ? '1rem' : '0.9375rem', fontWeight: mobile ? 600 : 400, userSelect: 'all' }}>{command}</code></dt>
        <dd style={{ color: 'var(--body-muted)', fontSize: 'var(--body-copy)', lineHeight: 1.5, textWrap: 'pretty' }}>{mobile ? summary ?? description : description}</dd>
        <dd style={mobile ? { gridColumn: 2, gridRow: '1 / 3' } : undefined}><CopyCommand compact iconOnly={mobile} command={command} /></dd>
      </div>)}
    </dl>
    <GuideLink href={docs} row={mobile} style={{ marginTop: mobile ? 0 : '1rem' }}>All commands and options</GuideLink>
  </BodySection>
}
