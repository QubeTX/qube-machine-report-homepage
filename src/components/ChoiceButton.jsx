import { useState, ViewTransition } from 'react'

export default function ChoiceButton({ active, onClick, children, indicator, controls, compact = false }) {
  const [highlighted, setHighlighted] = useState(false)
  return <button type="button" aria-pressed={active} aria-controls={controls} onClick={onClick}
    onMouseEnter={() => setHighlighted(true)} onMouseLeave={() => setHighlighted(false)}
    onFocus={() => setHighlighted(true)} onBlur={() => setHighlighted(false)}
    style={{ position: 'relative', isolation: 'isolate', minWidth: 0, overflowWrap: 'anywhere', minHeight: compact ? '44px' : '48px', padding: compact ? '0.35rem 0.45rem' : '0.75rem 1.15rem',
      fontSize: '0.9375rem', fontWeight: 600, border: 0, borderRadius: '2px', cursor: 'pointer',
      background: highlighted && !active ? '#1b1b1b' : 'var(--bg-void)', color: active ? 'var(--bg-void)' : 'var(--fg-bone)',
      transition: 'background 180ms ease, color 180ms ease' }}>
    {active && <ViewTransition name={indicator} share="choice-indicator"><span aria-hidden="true" style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', background: 'var(--fg-bone)', borderRadius: '2px', color: 'var(--bg-void)' }}>{children}</span></ViewTransition>}
    <span style={{ opacity: active ? 0 : 1 }}>{children}</span>
  </button>
}

export function MobileChoices({ label, children }) {
  return <div role="group" aria-label={label} style={{
    display: 'grid', gridAutoFlow: 'column', gridAutoColumns: 'minmax(0, 1fr)', minHeight: '52px',
    gap: '1px', background: '#393939', border: '1px solid #555', borderRadius: '4px',
  }}>
    {children}
  </div>
}
