import DetailRows from './DetailRows'

const rows = [
  { title: 'Share a report', summary: 'Review computer, user and network details before sending a saved report.', description: 'Save a Markdown copy when support needs the details. Normal runs save no file. Review computer, user, and network information before sharing a saved report.', href: '/docs/tr300/examples#save-a-report-for-support', linkText: 'Save a report for support' },
  { title: 'Use it in a script', summary: 'Print JSON for another program without writing a file.', description: 'Read structured JSON from standard output for your own scripts and workflows. The command does not create a report file.', href: '/docs/tr300/advanced', linkText: 'Work with JSON' },
  { title: 'Start with a quick summary', summary: 'New terminals can show hardware locally or connection details over SSH.', description: 'See hardware first in a local terminal, or the machine name, connection address and battery first over SSH. The summary fits the window and leaves room for your prompt.', href: '/docs/tr300/shell-integration', linkText: 'Manage the startup summary' },
]

export default function TR300Capabilities() {
  return <DetailRows id="capabilities" title="Put the report to work" rows={rows} />
}
