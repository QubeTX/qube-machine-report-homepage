import BodySection from './BodySection'
import GuideLink from './GuideLink'
import { useMobileLayout } from '../hooks/useMediaQuery'

export default function DetailRows({ id, title, introduction, rows }) {
  const mobile = useMobileLayout()
  return <BodySection id={id} title={title} introduction={introduction}>
    <div>
      {rows.map(row => <article key={row.title} style={{ display: 'grid', gridTemplateColumns: mobile ? 'minmax(0, 1fr)' : 'minmax(0, 1fr) minmax(0, 2fr)', gap: mobile ? '0.375rem' : '0.75rem 2rem', padding: mobile ? '1.25rem 0 0.625rem' : '1.5rem 0', borderTop: '1px solid var(--line)' }}>
        <h3 style={{ fontSize: mobile ? '1.0625rem' : '1.25rem', fontWeight: 600, lineHeight: 1.4 }}>{row.title}</h3>
        <div>
          <p style={{ color: 'var(--body-muted)', fontSize: 'var(--body-copy)', lineHeight: 1.6, maxWidth: '65ch', textWrap: 'pretty' }}>{mobile ? row.summary ?? row.description : row.description}</p>
          {row.href && <GuideLink href={row.href} style={{ marginTop: '0.5rem', fontSize: 'var(--body-copy)' }}>{row.linkText}</GuideLink>}
        </div>
      </article>)}
    </div>
  </BodySection>
}
