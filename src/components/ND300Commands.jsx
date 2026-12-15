import CommandExamples from './CommandExamples'

export default function ND300Commands() {
  return <CommandExamples docs="/docs/nd300/commands"
    mobileNote={<>Quick uses up to 5 GB of test data and Deep up to 20 GB, plus overhead and transfers in progress. <a href="/docs/nd300/speedqx">Review limits and M-Lab publication consent</a> before testing.</>}
    note={<>Speed tests use internet data. Quick allows up to 5 GB of test data and Deep up to 20 GB, excluding network overhead and transfers already in progress. Read the <a href="/docs/nd300/speedqx">test limits and optional M-Lab publication consent</a> before testing.</>}
    rows={[
      { command: 'nd300 --fast', description: 'Check connectivity and see measured Internet ping without running a speed test.', summary: 'Check ping without a speed test.' },
      { command: 'nd300 --tech --fast', description: 'Browse live technician readings without starting a speed test.', summary: 'View live diagnostics without a speed test.' },
      { command: 'nd300 -t --plain', description: 'Print the technician report into scrollback.', summary: 'Print the technician report.' },
      { command: 'nd300 explain ping', description: 'Read the offline guide to ping, packet loss, and jitter.', summary: 'Learn about ping and packet loss.' },
      { command: 'nd300 config', description: 'Set display and speed-test preferences for interactive runs.', summary: 'Set display and test preferences.' },
      { command: 'speedqx', description: 'Run a bounded Quick speed test. Partial and single-source results are labeled.', summary: 'Run a Quick speed test.' },
      { command: 'speedqx --deep', description: 'Run the longer speed profile, with a five-minute limit.', summary: 'Run a Deep test for up to five minutes.' },
      { command: 'nd300 --fast --json', description: 'Print structured diagnostics without running the speed test.', summary: 'Print JSON without a speed test.' },
      { command: 'nd300 --help', description: 'See options and recovery commands before requesting a change.', summary: 'List options and recovery commands.' },
    ]} />
}
