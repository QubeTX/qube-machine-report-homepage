import { useMobileLayout } from '../hooks/useMediaQuery'
import SD300Screenshots from './SD300Screenshots'
import BodySection from './BodySection'

export default function SD300Desktop() {
  const mobile = useMobileLayout()
  return (
    <BodySection id="screenshots" title={mobile ? 'Live monitoring' : 'Live monitoring, two ways'}
      introduction={mobile ? 'Both views come with SD-300.' : 'Choose a desktop window or a terminal dashboard. Both use the same monitoring core, with live readings, searchable detail, and explanations of what can and cannot be observed.'}>
      <SD300Screenshots mobile={mobile} />
      {!mobile && <p style={{ color: 'var(--body-muted)', fontSize: '1rem', lineHeight: 1.65, maxWidth: '65ch' }}>
        On Mac, start with Overview to check free storage, network speeds and cooling. Select a card to see more. Thermals groups sensors and shows fan speed as a percentage when available. Both views update and uninstall together. Open the app with <code>sd300 gui</code>. Linux runs the app without a tray.
      </p>}
    </BodySection>
  )
}
