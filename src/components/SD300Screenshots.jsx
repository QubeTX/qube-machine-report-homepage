import { startTransition, useState, ViewTransition } from 'react'
import GuideLink from './GuideLink'
import ChoiceButton from './ChoiceButton'

const views = [
  {
    label: 'Desktop app',
    shortLabel: 'Overview',
    command: 'sd300 gui',
    tip: 'Choose a card on the Mac dashboard to open its section.',
    image: '/images/sd300/overview-mac.png',
    width: 2160, height: 1140,
    alt: 'SD-300 on Mac with live CPU and memory history, startup drive space, and an Export menu.',
    caption: 'On Mac, choose an Overview card to inspect a reading or use Export to save a report.'
  },
  {
    label: 'Analyze space',
    shortLabel: 'Storage',
    path: 'Disk → Analyze space',
    tip: 'In this Mac example, Videos takes up 40.9% of the scanned folder. Select a slice to find its row.',
    image: '/images/sd300/storage-breakdown.png',
    width: 1860, height: 1252,
    alt: 'Analyze space on Mac. A ring chart and ranked list show Videos taking 40.9% of the sample Studio folder.',
    caption: 'Videos takes up 40.9% of this sample folder. Choose Volume to compare it with the whole drive.'
  },
  {
    label: 'Reading details',
    shortLabel: 'Details',
    path: 'Disk → Reading details',
    tip: 'Double-click a reading on Mac. Its details stay in the dashboard as you move between rows.',
    image: '/images/sd300/reading-details.png',
    width: 2160, height: 1386,
    alt: 'Disk on Mac with the selected volume’s free space, drive type and file system beside the readings table.',
    caption: 'On Mac, double-click a row to inspect it. The details follow your selection and move below the table in a narrow window.'
  },
  {
    label: 'Terminal dashboard',
    shortLabel: 'Terminal',
    command: 'sd300',
    tip: 'Choose a mode. Use 1–9 to switch sections and Enter to inspect a row.',
    image: '/images/sd300/terminal-cpu.png',
    width: 1368, height: 816,
    alt: 'SD-300 terminal dashboard showing CPU usage, captured history, individual processor readings, and hardware detail.',
    caption: 'Use the number keys to switch sections and press Enter to inspect a reading in the terminal.'
  }
]

export default function SD300Screenshots({ mobile }) {
  const [selected, setSelected] = useState(0)
  const view = views[selected]

  const choices = views.map((item, index) => (
    <ChoiceButton key={item.label} compact={mobile} active={selected === index} indicator="sd300-view"
      controls="sd300-screenshot" onClick={() => startTransition(() => setSelected(index))}>
      {mobile ? item.shortLabel : item.label}
    </ChoiceButton>
  ))

  return (
    <div style={{ marginBottom: mobile ? '1rem' : '1.5rem', minWidth: 0, display: 'grid', gap: 'var(--body-gap)' }}>
      <div role="group" aria-label="Choose an SD-300 screenshot" style={mobile ? {
        display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '1px',
        background: '#393939', border: '1px solid #555', borderRadius: '4px'
      } : {
        display: 'flex', flexWrap: 'wrap', gap: '0.25rem', padding: '0.25rem', border: '1px solid #444', width: 'fit-content'
      }}>{choices}</div>
      <ViewTransition default="content-change"><figure id="sd300-screenshot" style={{ margin: 0 }}>
        <a href={view.image} target="_blank" rel="noreferrer"
          aria-label={`Open the ${view.label.toLowerCase()} screenshot at full size`} style={{
            display: 'block', border: '1px solid #444', borderRadius: '2px',
            overflow: 'hidden', background: '#101010'
          }}>
          <img key={view.image} src={view.image} alt={view.alt} width={view.width} height={view.height} loading="lazy" decoding="async"
            style={{ width: '100%', height: 'auto', display: 'block' }} />
        </a>
        {mobile ? <figcaption>
          <GuideLink href={view.image} newTab style={{ fontSize: '0.875rem' }}>
            View full size
          </GuideLink>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.25rem 1.5rem', flexWrap: 'wrap', margin: '0.5rem 0 0.375rem' }}>
            <strong>{view.shortLabel}</strong>
            {view.command ? <code style={{ fontSize: 'var(--body-copy)', userSelect: 'all' }}>{view.command}</code> : <span>{view.path}</span>}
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
