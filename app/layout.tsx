import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

export const metadata: Metadata = {
  // [TODO: replace with real domain for metadataBase]
  metadataBase: new URL('https://grandtetonecommerce.com'),
  title: {
    default: 'Grand Teton E-Commerce | Focus. Reliability. Scale.',
    template: '%s | Grand Teton E-Commerce',
  },
  description:
    'A focused ecommerce micro-agency helping Shopify brands scale with disciplined strategy and reliable execution. No bloat. No hand-offs. No shortcuts.',
  openGraph: {
    type: 'website',
    siteName: 'Grand Teton E-Commerce',
    title: 'Grand Teton E-Commerce | Focus. Reliability. Scale.',
    description:
      'A focused ecommerce micro-agency helping Shopify brands scale with disciplined strategy and reliable execution.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80',
        width: 1200,
        height: 630,
        alt: 'Grand Teton mountain range',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Grand Teton E-Commerce | Focus. Reliability. Scale.',
    description:
      'A focused ecommerce micro-agency helping Shopify brands scale with disciplined strategy and reliable execution.',
  },
  // [TODO: add Google Analytics — import Script from next/script and insert GA script tag here]
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        {/* Google Fonts — loaded at runtime in browser (no build-time network required) */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700&family=DM+Serif+Display&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
