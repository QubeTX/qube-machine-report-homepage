export const productHeroes = {
  '/': {
    product: 'TR-300', category: 'Machine report',
    title: 'TR-300 Machine Report',
    introduction: ['Know your machine in seconds.', 'Clean, readable system reports on any OS.'],
  },
  '/nd300': {
    product: 'ND-300', category: 'Network diagnostics',
    title: 'ND-300 Network Diagnostics',
    introduction: ['Find and fix network problems', 'on Windows, macOS, and Linux.'],
  },
  '/sd300': {
    product: 'SD-300', category: 'System diagnostics',
    title: 'SD-300 System Diagnostics',
    introduction: ['A live view of your system’s health.', 'In your terminal or a desktop app.'],
  },
  '/executables': {
    product: 'Offline toolkit', category: 'Offline downloads',
    title: 'Offline Toolkit',
    introduction: ['Three tools. One download.', 'Ready for Windows, macOS, and Linux.'],
  },
}

// Link previews read the initial HTML. The Vite build and client navigation
// must agree on the title, description and canonical address for each path.
export function pageMetadata(path) {
  const { title: pageTitle, introduction } = productHeroes[path]
  const title = `${pageTitle} | QubeTX`
  const description = introduction.join(' ')
  const url = new URL(path, 'https://reports.qubetx.com').href
  return {
    title, url,
    names: { description, 'twitter:card': 'summary', 'twitter:title': title, 'twitter:description': description },
    properties: { 'og:type': 'website', 'og:site_name': 'QubeTX', 'og:title': title, 'og:description': description, 'og:url': url },
  }
}
