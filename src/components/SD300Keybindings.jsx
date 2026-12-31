import ReferenceTable from './ReferenceTable'

const rows = [
  ['1-9', 'Open a monitoring section.', 'Open a section.'],
  ['4 then D', 'Open Analyze space. Press H for Home or U to go up a folder.', 'Analyze space. H opens Home.'],
  ['S then T', 'In Analyze space, scan the folder and cycle through file types. Press F to reveal a result.', 'Scan, then filter by type. F shows the item.'],
  ['/', 'Filter the current inventory.', 'Filter the list.'],
  ['Enter', 'Inspect the selected row.', 'Inspect a row.'],
  ['Space', 'Pause the displayed view; press again to return to the newest reading. Collection continues.', 'Pause or resume the view. Collection continues.'],
  ['?', 'Open keyboard help.', 'Show keyboard help.'],
  ['q', 'Quit to the terminal.', 'Quit.'],
]

export default function SD300Keybindings() {
  return <ReferenceTable id="keyboard" title="Move through the terminal"
    compact={{ title: 'Terminal keys' }}
    width="960px" headings={['Key', 'Action']} rows={rows} codeLabels
    docs="/docs/sd300/terminal#keyboard-reference" linkText="All terminal controls" />
}
