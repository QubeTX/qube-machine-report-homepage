import ReferenceTable from './ReferenceTable'

const rows = [
  ['Overview', 'See the main readings, findings, and system context together.', 'Main readings and findings.'],
  ['CPU', 'Inspect processor activity, with per-core detail in Technician mode.', 'Processor use and activity per core in Technician mode.'],
  ['Memory', 'Check memory use and the programs using it.', 'Memory use by app.'],
  ['Disk', 'Check drive health and free space. Compare folder sizes and filter files by type on a drive or connected share.', 'Drive health, folder sizes and storage by file type.'],
  ['GPU', 'Inspect graphics activity, graphics memory, and driver information.', 'Graphics activity, memory and drivers.'],
  ['Network', 'Watch connections, interfaces, and current transfer activity.', 'Connections and transfer speeds.'],
  ['Processes', 'Find running programs with sorting, filtering, and detailed inspection.', 'Sort and filter running apps.'],
  ['Thermals', 'Check available temperatures, fans, battery, and power readings.', 'Temperature, fans, battery and power.'],
  ['Drivers', 'Review device health, driver versions, and services.', 'Device health and driver versions.'],
]

export default function SD300Sections() {
  return <ReferenceTable id="monitoring" title="Find the reading you need"
    compact={{ title: 'System readings', note: 'Hardware or permissions can limit readings. A missing value does not mean zero or healthy.', linkText: 'Read and save a snapshot' }}
    introduction="Nine monitoring sections work in both modes. Start with the overview, then open the area you want to inspect."
    headings={['Section', 'What it shows']} rows={rows}
    note="Unavailable or unsupported does not mean zero or healthy. Hardware, drivers, and permissions determine which readings the computer can provide."
    docs="/docs/sd300/snapshots" linkText="Understand readings and save a snapshot" />
}
