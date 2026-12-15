export default function BodySection({ id, title, introduction, children, width = '1120px', compact = false, label }) {
  return <section id={id} aria-label={label} style={{ padding: `${compact ? '2rem' : 'var(--body-section-space)'} var(--page-gutter)`, borderBottom: '1px solid var(--line)' }}>
    <div style={{ maxWidth: width, margin: '0 auto', minWidth: 0 }}>
      {title && <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 'var(--body-heading-size)', lineHeight: 1.1, letterSpacing: '-0.02em', textTransform: 'var(--body-case)', marginBottom: introduction ? '0.75rem' : 'var(--body-gap)' }}>{title}</h2>}
      {introduction && <p style={{ maxWidth: '65ch', fontSize: 'var(--body-intro)', lineHeight: 1.65, color: 'var(--body-muted)', marginBottom: 'var(--body-gap)', textWrap: 'pretty' }}>{introduction}</p>}
      {children}
    </div>
  </section>
}
