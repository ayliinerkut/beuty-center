// app/layout.tsx

import './globals.css'
import { Poppins } from 'next/font/google'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
})

export const metadata = {
  title: 'Beauty Center',
  description: 'Profesyonel güzellik merkezi web sitesi',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body className={poppins.className}>
        {children}
      </body>
    </html>
  )
}

