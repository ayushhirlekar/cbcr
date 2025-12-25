import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'CarbonSeva - Blue Carbon MRV',
  description: 'National Blue Carbon Registry - Blockchain powered MRV system',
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
