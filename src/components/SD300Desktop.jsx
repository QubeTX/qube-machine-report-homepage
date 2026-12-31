import { useMobileLayout } from '../hooks/useMediaQuery'
import SD300Screenshots from './SD300Screenshots'
import BodySection from './BodySection'
import GuideLink from './GuideLink'

export default function SD300Desktop() {
  const mobile = useMobileLayout()
  return (
    <BodySection id="screenshots" title={mobile ? 'Inside SD-300' : 'Explore the dashboard'}
      introduction={mobile ? 'Check live readings or find the folders taking up space.' : 'Watch live activity, compare folder sizes or inspect a reading without leaving the dashboard.'}>
      <SD300Screenshots mobile={mobile} />
      <p style={{ color: 'var(--body-muted)', fontSize: 'var(--body-copy)', lineHeight: 1.65, maxWidth: '65ch' }}>
        <strong>Analyze space</strong> opens your home folder. Scan when you’re ready, filter by file type, then reveal a result in Finder or Explorer. On Linux, open its containing folder.
      </p>
      <GuideLink href="/docs/sd300/desktop#find-large-folders">How to find large folders</GuideLink>
    </BodySection>
  )
}
