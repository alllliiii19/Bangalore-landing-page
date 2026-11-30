import type { Metadata } from 'next'
import { DM_Sans, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'

// axes: ['opsz'] turns on DM Sans optical sizing, which Figma applies automatically.
// Without it every large DM Sans heading renders 6-10% wider than the design.
const dmSans = DM_Sans({ subsets: ['latin'], axes: ['opsz'], variable: '--font-dm-sans' })
const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-jakarta' })

export const metadata: Metadata = {
  title: 'Best Visa & Immigration Consultants in Bangalore | World Visa',
  description: 'World Visa provides professional visa consultation and application guidance in Bangalore.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${dmSans.variable} ${jakarta.variable} antialiased`}>{children}</body>
    </html>
  )
}