import { startTransition, useEffect, useRef, useState, ViewTransition } from 'react'

export default function CopyCommand({ command, compact = false, iconOnly = false, primary = !compact }) {
  const [status, setStatus] = useState('idle')
  const [highlighted, setHighlighted] = useState(false)
  const timer = useRef()
  const mounted = useRef(true)
  useEffect(() => { mounted.current = true; return () => { mounted.current = false; clearTimeout(timer.current) } }, [])
  const copy = async () => {
    let next = 'copied'
    try { await navigator.clipboard.writeText(command) } catch { next = 'error' }
    if (!mounted.current) return
    startTransition(() => setStatus(next))
    clearTimeout(timer.current)
    timer.current = setTimeout(() => startTransition(() => setStatus('idle')), 3500)
  }
  const label = status === 'copied' ? 'Copied' : status === 'error' ? 'Select text to copy' : compact ? 'Copy' : 'Copy command'
  return <button type="button" onClick={copy} aria-label={status === 'idle' ? `Copy ${command}` : label} title={iconOnly ? `Copy ${command}` : undefined}
    onMouseEnter={() => setHighlighted(true)} onMouseLeave={() => setHighlighted(false)}
    onFocus={() => setHighlighted(true)} onBlur={() => setHighlighted(false)}
    style={{ display: 'inline-flex', gap: '0.6rem', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
      minHeight: compact ? '44px' : '54px', minWidth: iconOnly ? '44px' : compact ? '90px' : '158px', padding: iconOnly ? '0.5rem' : '0.6rem 0.9rem', position: 'relative', borderRadius: '2px',
      border: `1px solid ${primary ? 'var(--accent-signal)' : highlighted ? 'var(--fg-bone)' : '#3b3b3b'}`,
      background: primary ? 'var(--accent-signal)' : highlighted ? '#202020' : 'transparent',
      color: iconOnly && status === 'copied' ? 'var(--accent-signal)' : primary ? 'var(--bg-void)' : 'var(--fg-bone)', cursor: 'pointer', fontSize: compact ? '0.875rem' : '1rem', fontWeight: 600,
      transition: 'background 180ms ease, border-color 180ms ease, transform 180ms ease', transform: highlighted ? 'translateY(-2px)' : 'none' }}>
    <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      {status === 'copied' ? <path d="m4 10 4 4 8-9" /> : <><rect x="7" y="6" width="10" height="11" rx="1" /><path d="M12 3H3v10" /></>}
    </svg>
    <span aria-live="polite" className={iconOnly && status !== 'error' ? 'visually-hidden' : undefined}
      style={iconOnly && status === 'error' ? { position: 'absolute', right: 0, bottom: '100%', width: 'min(12rem, 74vw)', padding: '0.5rem', background: 'var(--fg-bone)', color: 'var(--bg-void)' } : undefined}><ViewTransition default="copy-feedback"><span key={status} style={{ display: 'inline-block' }}>{label}</span></ViewTransition></span>
  </button>
}
