import CommandExamples from './CommandExamples'

export default function SD300Commands() {
  return <CommandExamples docs="/docs/sd300/commands"
    note="The app and terminal dashboard share their monitoring core and can run independently. Hardware, permissions, and drivers determine which readings are available."
    rows={[
      { command: 'sd300', description: 'Choose a terminal monitoring mode when you open it.', summary: 'Choose a terminal mode.' },
      { command: 'sd300 gui', description: 'Open the desktop app or bring its window forward.', summary: 'Open the desktop app.' },
      { command: 'sd300 --user', description: 'Open the terminal monitor with plain-language status. Press q to quit.', summary: 'See a status and next step.' },
      { command: 'sd300 --tech', description: 'Open detailed readings in the terminal.', summary: 'Inspect detailed readings.' },
      { command: 'sd300 install', description: 'Install or repair the complete product through the managed command-line channel.', summary: 'Install or repair both views.' },
      { command: 'sd300 uninstall', description: 'Remove SD-300 using its verified installation records.', summary: 'Remove both views.' },
    ]} />
}
