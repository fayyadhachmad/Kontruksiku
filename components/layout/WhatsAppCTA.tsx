'use client'

import Link from 'next/link'
import { MessageCircle } from 'lucide-react'

export default function WhatsAppCTA() {
  return (
    <Link 
      href="https://wa.me/6281234567890" 
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-50 group flex items-center justify-center w-16 h-16 bg-[#25D366] text-white rounded-full shadow-lg hover:scale-110 transition-transform duration-300"
      aria-label="Konsultasi Instan via WhatsApp"
    >
      <div className="absolute inset-0 rounded-full border-2 border-[#25D366] animate-ping opacity-75"></div>
      <MessageCircle size={32} className="relative z-10" />
      
      {/* Tooltip */}
      <div className="absolute right-full mr-4 bg-inverse-surface text-inverse-on-surface text-xs whitespace-nowrap py-2 px-3 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        Konsultasi Instan via WhatsApp
        <div className="absolute top-1/2 -right-1 w-2 h-2 bg-inverse-surface rotate-45 -translate-y-1/2"></div>
      </div>
    </Link>
  )
}
