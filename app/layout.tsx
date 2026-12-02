import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Inter, Roboto, Lato, Playfair_Display, Manrope } from 'next/font/google'
import { Quicksand } from 'next/font/google'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' })
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const quicksand = Quicksand({ subsets: ['latin'], variable: '--font-quicksand' })
const roboto = Roboto({ weight: ['400', '600', '700'], subsets: ['latin'], variable: '--font-roboto' })
const lato = Lato({ weight: ['400', '700'], subsets: ['latin'], variable: '--font-lato' })
const playfairDisplay = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair-display' })
const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope' })

const fontClassName = `${geist.variable} ${inter.variable} ${quicksand.variable} ${roboto.variable} ${lato.variable} ${playfairDisplay.variable} ${manrope.variable}`

export const metadata: Metadata = {
  title: 'Omkar Electricals | Electrical Contractors in Maharashtra',
  description: 'Reliable residential, commercial, industrial and government electrical contracting services across Maharashtra since 2001.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#171727',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`bg-background ${fontClassName} light`} style={{ colorScheme: 'light' }}>
      <body className="antialiased">
        <div className="mx-auto w-full max-w-7xl">
          {children}
        </div>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
