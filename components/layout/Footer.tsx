import Link from 'next/link'
import Image from 'next/image'
import { OFFICE_LOCATION } from '@/lib/constants'

export default function Footer() {
  return (
    <footer className="bg-inverse-surface text-inverse-on-surface py-16">
      <div className="container-custom grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <Image src="/images/logo.png" alt="Logo" width={40} height={40} className="w-10 h-10 object-contain brightness-0 invert" />
            <span className="text-xl font-bold tracking-tight uppercase font-plus-jakarta-sans text-white">
              Kontruksiku
            </span>
          </div>
          <p className="text-on-surface-variant text-sm leading-relaxed text-inverse-primary">
            Solusi konstruksi profesional untuk mewujudkan proyek berkualitas, tepat waktu, dan sesuai kebutuhan Anda.
          </p>
          <div className="flex gap-4">
            {/* Social Icons Placeholder */}
            <span className="material-symbols-outlined hover:text-white cursor-pointer transition-colors">share</span>
            <span className="material-symbols-outlined hover:text-white cursor-pointer transition-colors">thumb_up</span>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <h3 className="text-white font-semibold font-plus-jakarta-sans">Navigasi</h3>
          <ul className="flex flex-col gap-3">
            <li><Link href="/layanan" className="text-sm hover:text-white transition-colors text-inverse-primary">Layanan Konstruksi</Link></li>
            <li><Link href="/layanan" className="text-sm hover:text-white transition-colors text-inverse-primary">Manajemen Proyek</Link></li>
            <li><Link href="/layanan" className="text-sm hover:text-white transition-colors text-inverse-primary">Pengembangan Properti</Link></li>
            <li><Link href="/proyek" className="text-sm hover:text-white transition-colors text-inverse-primary">Portofolio</Link></li>
          </ul>
        </div>

        <div className="flex flex-col gap-6">
          <h3 className="text-white font-semibold font-plus-jakarta-sans">Kontak Kami</h3>
          <ul className="flex flex-col gap-4">
            <li className="flex items-start gap-3">
              <span className="material-symbols-outlined text-white text-xl">location_on</span>
              <span className="text-sm text-inverse-primary">{OFFICE_LOCATION.addressShort}</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="material-symbols-outlined text-white text-xl">call</span>
              <span className="text-sm text-inverse-primary">+62 21 555 0192</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="material-symbols-outlined text-white text-xl">mail</span>
              <span className="text-sm text-inverse-primary">hello@kontruksiku.id</span>
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-6">
          <h3 className="text-white font-semibold font-plus-jakarta-sans">Lokasi Kami</h3>
          <div className="w-full aspect-video rounded-lg overflow-hidden border border-outline-variant/20 bg-inverse-surface">
            <iframe
              title="Lokasi Kantor Kontruksiku"
              src={OFFICE_LOCATION.embedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
      
      <div className="container-custom mt-16 pt-8 border-t border-outline-variant/20 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-inverse-primary">
        <p>&copy; {new Date().getFullYear()} Kontruksiku. All rights reserved.</p>
        <div className="flex gap-6">
          <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
          <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
        </div>
      </div>
    </footer>
  )
}
