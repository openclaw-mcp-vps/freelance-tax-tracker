import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'FreelanceTax — Automatic Expense Tracking for Freelancers',
  description: 'Connect your bank accounts and let AI categorize your business expenses automatically. Generate tax reports in minutes.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="45dad1f9-e952-4919-82a9-7f773d63fd5b"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
