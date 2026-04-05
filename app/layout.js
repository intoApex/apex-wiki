export const metadata = {
  title: 'APEX — Autonomous AI Operations System',
  description: '17 agents, 15 self-maintaining wiki files, semantic memory. Watch an AI system think in real-time. Built on OpenClaw.',
  openGraph: {
    title: 'APEX — Watch an AI System Think',
    description: '17 autonomous agents maintaining 15 wiki files on a $24/month VPS. Self-improving weekly. Live system viewer.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'APEX — Autonomous AI Operations System',
    description: '17 agents. 15 wiki files. Self-improving weekly. Watch the system think.',
    creator: '@IntoApex',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  )
}
