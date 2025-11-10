import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'GTM AI Agent - Go-To-Market Strategy Assistant',
  description: 'AI-powered Go-To-Market strategy and planning assistant',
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
