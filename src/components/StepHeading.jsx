export default function StepHeading({ number, children }) {
  return <h3 style={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem', fontSize: '1rem', fontWeight: 600, lineHeight: 1.35, color: 'var(--fg-bone)' }}>
    <span className="visually-hidden">Step {number} </span>
    <span aria-hidden="true" style={{ whiteSpace: 'nowrap', color: 'var(--accent-signal)', fontSize: '1rem' }}>{String(number).padStart(2, '0')}</span>
    {children}
  </h3>
}
