import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'ABA Roller Skating Analyzer',
  description: 'Analyze roller skating activities with ABA methodology and Portuguese translation',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
