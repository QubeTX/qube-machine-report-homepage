import CapabilityGrid from './CapabilityGrid'

export default function Features() {
  return <CapabilityGrid items={[
    { label: 'For everyday checks', title: 'Know your machine', description: 'See your processor, memory, storage, and connection in one terminal report. Unavailable facts are left out instead of guessed.', summary: 'Check CPU, memory, storage and network details in your terminal.' },
    { label: 'For support and automation', title: 'Use the result', description: 'Save a Markdown report when you need to share it, or use JSON in a script. Normal runs and the optional startup summary save no file.', summary: 'Save Markdown for support or print JSON for a script. Normal runs save no file.' },
  ]} />
}
