export default function StepHeading({ number, children }) {
  return <h3 style={{ display: 'flex', alignItems: 'baseline', gap: '0.875rem', font: '400 clamp(1.5rem, 6.8vw, 1.75rem)/1.2 var(--font-display)', letterSpacing: '-0.015em', color: 'var(--fg-bone)' }}>
    <span className="visually-hidden">Step {number} </span>
    <span aria-hidden="true" style={{ color: 'var(--accent-signal)', font: '600 0.9375rem/1 var(--font-mono)', letterSpacing: 'normal' }}>{String(number).padStart(2, '0')}</span>
    {children}
  </h3>
}
