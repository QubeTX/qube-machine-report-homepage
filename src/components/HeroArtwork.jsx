const marks = {
  'ND-300': '/nd300-monochrome.svg',
  'SD-300': '/sd300-monochrome.svg',
  'Offline toolkit': '/offline-toolkit.svg',
}

export default function HeroArtwork({ product, mobile, color = 'var(--fg-bone)' }) {
  const artwork = marks[product]
  if (artwork) {
    const dimensions = product === 'ND-300'
      ? { width: mobile ? '175px' : 'min(clamp(175px, 17.5vw, 262.5px), 33.75vh)', aspectRatio: '153 / 57' }
      : { height: mobile ? '128px' : 'min(clamp(128px, 12.5vw, 192px), 18vh)', aspectRatio: product === 'Offline toolkit' ? '168 / 134' : '1' }
    const mask = `url('${artwork}') center / contain no-repeat`
    return <div style={{ ...dimensions, background: color, mask, WebkitMask: mask }} />
  }
  const width = mobile ? '50px' : 'min(clamp(50px, 5vw, 75px), 6.25vh)'
  const height = mobile ? '100px' : 'min(clamp(100px, 10vw, 150px), 12.5vh)'
  const stroke = mobile ? '7.5px' : 'min(7.5px, 0.875vh)'
  const margin = mobile ? '0 -12.5px' : '0 calc(-1 * min(12.5px, 1.0417vh))'
  return <div style={{ display: 'flex', padding: '0 15px' }}>{[0, 1, 2].map(i =>
    <span key={i} style={{ width, height, border: `${stroke} solid ${color}`, borderRadius: '75px', margin, mixBlendMode: 'exclusion' }} />
  )}</div>
}
