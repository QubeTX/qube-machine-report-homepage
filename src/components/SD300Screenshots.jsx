import { startTransition, useState, ViewTransition } from 'react'
import GuideLink from './GuideLink'
import ChoiceButton, { MobileChoices } from './ChoiceButton'

const views = [
  {
    label: 'Desktop app',
    command: 'sd300 gui',
    tip: 'Start in Overview. On Mac, select a card to inspect a reading.',
    image: '/images/sd300/desktop-overview.jpg',
    width: 1182, height: 792,
    alt: 'SD-300 desktop app showing CPU and memory readings, live activity history, and findings in its dark interface.',
    caption: 'The desktop overview puts live readings, recent activity, and findings together.'
  },
  {
    label: 'Terminal dashboard',
    shortLabel: 'Terminal',
    command: 'sd300',
    tip: 'Choose a mode. Use 1–9 to switch sections and Enter to inspect a row.',
    image: '/images/sd300/terminal-cpu.png',
    width: 1368, height: 816,
    alt: 'SD-300 terminal dashboard showing CPU usage, captured history, individual processor readings, and hardware detail.',
    caption: 'Explore the same monitoring core from the terminal, with keyboard navigation and inspectable detail.'
  }
]

export default function SD300Screenshots({ mobile }) {
  const [selected, setSelected] = useState(0)
  const view = views[selected]

  const label = mobile ? view.shortLabel ?? view.label : view.label
  const choices = views.map((item, index) => (
    <ChoiceButton key={item.label} compact={mobile} active={selected === index} indicator="sd300-view"
      controls="sd300-screenshot" onClick={() => startTransition(() => setSelected(index))}>
      {mobile ? item.shortLabel ?? item.label : item.label}
    </ChoiceButton>
  ))

  return (
    <div style={{ marginBottom: mobile ? 0 : '1.5rem', minWidth: 0, display: 'grid', gap: 'var(--body-gap)' }}>
      {mobile ? <MobileChoices label="Choose an SD-300 screenshot">{choices}</MobileChoices>
        : <div role="group" aria-label="Choose an SD-300 screenshot" style={{
          display: 'flex', flexWrap: 'wrap', gap: '0.25rem', padding: '0.25rem', border: '1px solid #444', width: 'fit-content'
        }}>{choices}</div>}
      <ViewTransition default="content-change"><figure id="sd300-screenshot" style={{ margin: 0 }}>
        <a href={view.image} target="_blank" rel="noreferrer"
          aria-label={`Open the ${view.label.toLowerCase()} screenshot at full size`} style={{
            display: 'block', border: '1px solid #444', borderRadius: '2px',
            overflow: 'hidden', background: '#101010'
          }}>
          <img key={view.image} src={view.image} alt={view.alt} width={view.width} height={view.height} loading="lazy" decoding="async"
            style={{ width: '100%', height: 'auto', aspectRatio: '1182 / 792', objectFit: 'contain', display: 'block' }} />
        </a>
        {mobile ? <figcaption>
          <GuideLink href={view.image} newTab style={{ fontSize: '0.875rem' }}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M9 2h5v5m0-5L9 7M7 14H2V9m0 5 5-5" />
            </svg>
            View full size
          </GuideLink>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.25rem 1.5rem', flexWrap: 'wrap', margin: '0.5rem 0 0.375rem' }}>
            <strong>{label}</strong><code style={{ fontSize: 'var(--body-copy)', userSelect: 'all' }}>{view.command}</code>
          </div>
          <p style={{ color: 'var(--body-muted)', fontSize: 'var(--body-copy)', textWrap: 'pretty' }}>{view.tip}</p>
        </figcaption> : <figcaption style={{
          fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: '#aaa',
          lineHeight: 1.7, marginTop: '1rem'
        }}>
          {view.caption}{' '}
          <a href={view.image} target="_blank" rel="noreferrer"
            style={{ color: 'var(--fg-bone)', textUnderlineOffset: '3px' }}>
            View full size ↗
          </a>
        </figcaption>}
      </figure></ViewTransition>
    </div>
  )
}
