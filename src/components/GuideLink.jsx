import { useState } from 'react'

export default function GuideLink({ href, children, style, label, newTab = false, row = false }) {
  const [active, setActive] = useState(false)
  return <a href={href} target={newTab ? '_blank' : undefined} rel={newTab ? 'noreferrer' : undefined} aria-label={label} onMouseEnter={() => setActive(true)} onMouseLeave={() => setActive(false)} onFocus={() => setActive(true)} onBlur={() => setActive(false)}
    style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', minHeight: '44px', lineHeight: 1.4, color: active ? 'var(--accent-signal)' : 'var(--fg-bone)', textUnderlineOffset: '4px', transition: 'color 180ms ease', ...(row && { display: 'flex', justifyContent: 'space-between', minHeight: '3.5rem', fontWeight: 600, textDecoration: 'none', borderTop: '1px solid var(--line)' }), ...style }}>
    {children}<span aria-hidden="true" style={{ display: 'inline-block', color: row ? 'var(--accent-signal)' : undefined, transform: active ? 'translate(3px, -3px)' : 'none', transition: 'transform 200ms var(--ease-out)' }}>↗</span>
  </a>
}
