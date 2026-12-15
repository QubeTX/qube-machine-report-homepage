import CapabilityGrid from './CapabilityGrid'

export default function ND300Modes() {
  return <CapabilityGrid items={[
    { label: 'User mode', title: 'Check a connection', description: 'See your Internet ping, local connection, and reachability in one report. Use --fast to skip the speed test.', summary: 'Check your connection and ping. Use --fast to skip the speed test.' },
    { label: 'Technician mode', title: 'Trace the problem', description: 'Start with findings that need attention. Open a section to compare adapters, destinations, or services, then inspect the evidence behind a reading.', summary: 'Compare adapters, destinations and services to investigate a warning.' },
    { label: 'Recovery tools', title: 'Repair with context', description: 'Inspect failed checks and proposed repairs before changing your network settings. DNS changes include rollback; managed networks may need their existing configuration.', summary: 'Review proposed changes before you apply a repair.' },
  ]} />
}
