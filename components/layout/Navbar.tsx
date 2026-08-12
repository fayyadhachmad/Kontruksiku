'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  const links = [
    { name: 'Home', href: '/' },
    { name: 'Tentang Kami', href: '/tentang-kami' },
    { name: 'Layanan', href: '/layanan' },
    { name: 'Proyek', href: '/proyek' },
    { name: 'Kontak', href: '/kontak' },
  ]

  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-surface/90 h-20 border-b border-outline-variant/30 flex items-center">
      <div className="container-custom flex justify-between items-center w-full">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/images/logo.png" alt="Kontruksiku Logo" width={40} height={40} className="w-10 h-10 object-contain" />
          <span className="text-xl font-bold tracking-tight uppercase text-on-surface font-plus-jakarta-sans">
            Kontruksiku
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <div className="flex items-center gap-6">
            {links.map((link) => (
              <Link 
                key={link.name} 
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  pathname === link.href ? 'text-primary font-semibold' : 'text-on-surface-variant'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>
          <Link href="/kontak" className="px-6 py-2.5 bg-primary text-on-primary rounded-full text-label-bold hover:bg-inverse-surface transition-colors">
            KONSULTASI PROYEK
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2 text-on-surface"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          <span className="material-symbols-outlined text-3xl">
            {isOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-20 left-0 w-full bg-surface border-b border-outline-variant/30 py-4 px-6 md:hidden flex flex-col gap-4 shadow-lg animate-fade-in-up">
          {links.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className={`text-base font-medium py-2 border-b border-outline-variant/20 ${
                pathname === link.href ? 'text-primary font-semibold' : 'text-on-surface-variant'
              }`}
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <Link 
            href="/kontak" 
            className="mt-2 text-center w-full py-3 bg-primary text-on-primary rounded-full text-label-bold"
            onClick={() => setIsOpen(false)}
          >
            KONSULTASI PROYEK
          </Link>
        </div>
      )}
    </nav>
  )
}
