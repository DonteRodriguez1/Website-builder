import type { Metadata } from 'next'
import './globals.css'
import { TopBar } from '@/components/layout/TopBar'
import { Nav } from '@/components/layout/Nav'
import { Footer } from '@/components/layout/Footer'
import { CustomCursor } from '@/components/ui/CustomCursor'

export const metadata: Metadata = {
  title: {
    default: 'Mitri Brothers General Contractors & Roofing | Allentown, PA',
    template: '%s | Mitri Brothers General Contractors & Roofing',
  },
  description:
    'Lehigh Valley\'s trusted general contractors and roofing specialists. GAF Certified, BBB A+, OSHA Certified, Women Owned. Serving Allentown, Bethlehem, Easton, and the Greater Lehigh Valley since 2019.',
  keywords: [
    'general contractor Allentown PA',
    'roofing contractor Lehigh Valley',
    'GAF certified roofing',
    'home renovation Bethlehem PA',
    'kitchen remodel Allentown',
    'Mitri Brothers',
    'women owned contractor PA',
  ],
  authors: [{ name: 'Mitri Brothers General Contractors & Roofing' }],
  creator: 'Mitri Brothers',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Mitri Brothers General Contractors & Roofing',
    title: 'Mitri Brothers General Contractors & Roofing | Allentown, PA',
    description:
      'Full-service general contracting, roofing, and renovation across the Greater Lehigh Valley. GAF Certified · BBB A+ · OSHA Certified · Women Owned.',
    images: [
      {
        url: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?w=1200&h=630&fit=crop',
        width: 1200,
        height: 630,
        alt: 'Mitri Brothers General Contractors & Roofing',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mitri Brothers General Contractors & Roofing',
    description: 'Lehigh Valley\'s trusted builders since 2019.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-dark">
        <CustomCursor />
        <TopBar />
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
