import CommandExamples from './CommandExamples'

export default function Commands() {
  return <CommandExamples docs="/docs/tr300/commands"
    mobileNote={<>Use <code>report</code> or <code>tr300</code>. Check saved reports for personal and network details before sharing.</>}
    note={<>The <code>report</code> command accepts the same options as <code>tr300</code>. Reports can include computer, user, and network information. Review saved output before sharing it.</>}
    rows={[
      { command: 'tr300', description: 'Print a system report without saving a file.', summary: 'Print a report without saving.' },
      { command: 'tr300 fast', description: 'Get a quick report sized to your terminal. You can also use -f or --fast.', summary: 'Fit a quick report to the terminal.' },
      { command: 'tr300 gpu', description: 'See activity, memory and available sensors for each graphics adapter.', summary: 'Check graphics activity and sensors.' },
      { command: 'tr300 --config', description: 'Choose your default report and manage what runs when your terminal opens.', summary: 'Set report and startup preferences.' },
      { command: 'tr300 --report', description: 'Save a Markdown report in Downloads. The output shows its location.', summary: 'Save Markdown in Downloads.' },
      { command: 'tr300 --json', description: 'Print structured data for another program.', summary: 'Print JSON for scripts.' },
      { command: 'tr300 --ascii', description: 'Use plain text characters for table borders in older terminals.', summary: 'Use plain text table borders.' },
      { command: 'tr300 help', description: 'Read the command reference and examples. --help opens the same reference.', summary: 'See options and examples.' },
    ]} />
}
