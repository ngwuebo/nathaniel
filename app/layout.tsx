import './globals.css'
import { ReactNode } from 'react'

export const metadata = {
  title: 'Developer — Portfolio & Agency',
  description: 'Modern personal brand and web development agency portfolio.'
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white text-primary antialiased">
        <main className="min-h-screen">
          {children}
        </main>
      </body>
    </html>
  )
}
