import type { Metadata } from 'next'
import { Plus_Jakarta_Sans, Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import WhatsAppCTA from '@/components/layout/WhatsAppCTA'

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['700', '800'],
  variable: '--font-plus-jakarta-sans',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: {
    default: 'Kontruksiku | Kontraktor Profesional Indonesia',
    template: '%s | Kontruksiku',
  },
  description: 'Solusi konstruksi profesional untuk mewujudkan proyek berkualitas, tepat waktu, dan sesuai kebutuhan Anda.',
  keywords: ['kontraktor', 'konstruksi', 'bangunan', 'Indonesia', 'Jakarta'],
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: 'https://kontruksiku.id',
    siteName: 'Kontruksiku',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${plusJakartaSans.variable} ${inter.variable}`}>

      <body className="bg-background text-on-surface font-inter antialiased">
        <Navbar />
        <main className="w-full pt-20">
          {children}
        </main>
        <Footer />
        <WhatsAppCTA />
      </body>
    </html>
  )
}
