import { useMobileLayout } from '../hooks/useMediaQuery'
import BodySection from './BodySection'
import GuideLink from './GuideLink'

export default function ReferenceTable({ id, title, introduction, headings, rows, width, docs, linkText, note, codeLabels = false, compact = {} }) {
  const mobile = useMobileLayout()
  const heading = mobile ? compact.title ?? title : title
  const intro = mobile ? compact.introduction : introduction
  const footnote = mobile ? compact.note ?? note : note

  return <BodySection id={id} title={heading} introduction={intro} width={width}>
    {mobile ? <dl>
      {rows.map(([label, description, summary]) => (
        <div key={label} style={{
          display: 'grid', gridTemplateColumns: compact.stacked ? '1fr' : `${codeLabels ? '4.25rem' : 'min(6rem, 33%)'} minmax(0, 1fr)`,
          gap: '0.25rem 0.625rem', padding: '0.875rem 0', alignItems: 'baseline',
          lineHeight: 1.5, borderTop: '1px solid var(--line)',
        }}>
          <dt style={{ fontWeight: 600 }}>{codeLabels ? <kbd>{label}</kbd> : label}</dt>
          <dd style={{ color: 'var(--body-muted)', fontSize: 'var(--body-copy)', textWrap: 'pretty' }}>{summary || description}</dd>
        </div>
      ))}
    </dl> : <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', lineHeight: 1.6 }}>
      <thead><tr>{headings.map(heading => <th key={heading} scope="col" style={{ padding: '0 0.75rem 0.75rem 0', borderBottom: '1px solid #444', fontSize: '0.875rem', fontWeight: 500, color: 'var(--fg-dim)' }}>{heading}</th>)}</tr></thead>
      <tbody>{rows.map(([label, description]) => <tr key={label}>
        <th scope="row" style={{ width: '28%', minWidth: '6rem', padding: '1rem 1.5rem 1rem 0', borderBottom: '1px solid var(--line)', verticalAlign: 'top', fontWeight: 500 }}>{codeLabels ? <kbd style={{ fontSize: '0.9375rem' }}>{label}</kbd> : label}</th>
        <td style={{ padding: '1rem 0', borderBottom: '1px solid var(--line)', verticalAlign: 'top', color: 'var(--body-muted)' }}>{description}</td>
      </tr>)}</tbody>
    </table>}
    {footnote && <p style={{ color: 'var(--body-muted)', fontSize: 'var(--body-copy)', lineHeight: 1.6, maxWidth: '65ch', marginTop: '1rem' }}>{footnote}</p>}
    {docs && <GuideLink href={docs} row={mobile} style={{ marginTop: '1rem' }}>{mobile ? compact.linkText ?? linkText : linkText}</GuideLink>}
  </BodySection>
}
