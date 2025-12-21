import type { Metadata } from 'next'
import './globals.css'
import './theme-override.css'

export const metadata: Metadata = {
  title: 'TicketToken Admin Portal',
  description: 'Admin control panel for TicketToken platform',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-white">
        {children}
      </body>
    </html>
  )
}
