import Image from 'next/image'
import Link from 'next/link'
import { SERVICES } from '@/lib/constants'

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative w-full min-h-[90vh] flex items-center bg-primary text-white">
        <div className="absolute inset-0 z-0">
          <Image 
            src="/images/construction-hero.jpg" 
            alt="Construction Hero" 
            fill 
            className="object-cover mix-blend-luminosity opacity-60"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-transparent"></div>
        </div>
        
        <div className="container-custom relative z-10 py-section-gap flex flex-col items-start max-w-3xl">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-[2px] bg-white"></div>
            <span className="text-label-bold uppercase tracking-widest text-white">KONTRUKSIKU UTAMA</span>
          </div>
          <h1 className="text-display-lg-mobile md:text-display-lg mb-6 animate-fade-in-up">
            Building Excellence, Delivering Quality.
          </h1>
          <p className="text-body-lg text-white/90 mb-10 max-w-2xl">
            Solusi konstruksi profesional untuk mewujudkan proyek berkualitas, tepat waktu, dan sesuai kebutuhan Anda.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Link href="/kontak" className="px-8 py-4 bg-white text-primary text-label-bold rounded-full hover:bg-surface-dim transition-colors text-center">
              Diskusikan Proyek Anda
            </Link>
            <Link href="/proyek" className="px-8 py-4 bg-transparent border border-white text-white text-label-bold rounded-full hover:bg-white/10 transition-colors text-center">
              Lihat Proyek Kami
            </Link>
          </div>
        </div>
      </section>

      {/* Company Intro */}
      <section className="py-section-gap bg-surface w-full">
        <div className="container-custom grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-label-bold text-primary mb-4 block">TENTANG KAMI</span>
            <h2 className="text-headline-md mb-6">Partner Konstruksi untuk Proyek Anda</h2>
            <p className="text-body-md text-on-surface-variant mb-10">
              Dengan pengalaman lebih dari satu dekade, Kontruksiku telah membangun reputasi sebagai mitra konstruksi yang dapat diandalkan. Kami memadukan keahlian teknis dengan manajemen proyek yang efisien.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="border-l-2 border-primary pl-4">
                <p className="text-headline-sm text-primary mb-1">10+</p>
                <p className="text-xs text-on-surface-variant uppercase tracking-wider">Tahun Pengalaman</p>
              </div>
              <div className="border-l-2 border-primary pl-4">
                <p className="text-headline-sm text-primary mb-1">50+</p>
                <p className="text-xs text-on-surface-variant uppercase tracking-wider">Proyek Selesai</p>
              </div>
              <div className="border-l-2 border-primary pl-4">
                <p className="text-headline-sm text-primary mb-1">20+</p>
                <p className="text-xs text-on-surface-variant uppercase tracking-wider">Tenaga Ahli</p>
              </div>
            </div>
          </div>
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
            <Image 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB4ZQDqY3hPvJQ9zOBy--ExOPBIR40833HVkSP7fZNtGnVirUOUAre-6mw6jVwmb9lJ3xNmDcfvgeDutFd_mP_qdb68yqI-0j_VGOYGYLiqSWjjwOZLhZRYsHXQCHwfVP2vn6oFT7FXiY4DblUHIN6_dr-G0FaYleEnYgp1pI1SLfHjInntWRyX28I26KVXtcy3THnyVOXbyBi3CXGXpywRtiNbB6xOlFM_ZZbp0MKqyC8-dPp7Hix6" 
              alt="Konstruksi Intro" 
              fill 
              className="object-cover"
            />
            {/* Blueprint SVG placeholder decoration */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 backdrop-blur-md rounded-bl-3xl border-b border-l border-white/20 flex items-center justify-center">
              <span className="material-symbols-outlined text-white text-4xl">architecture</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-section-gap bg-surface-container-low w-full">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <span className="text-label-bold text-primary mb-4 block">KEAHLIAN KAMI</span>
              <h2 className="text-headline-md">Layanan Konstruksi Terintegrasi</h2>
            </div>
            <Link href="/layanan" className="px-6 py-3 bg-surface border border-outline-variant rounded-full text-label-bold hover:bg-surface-dim transition-colors shrink-0">
              Lihat Semua Layanan
            </Link>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map(service => (
              <div key={service.id} className="bg-surface p-8 rounded-2xl shadow-sm border border-outline-variant/30 hover:shadow-md hover:border-primary/30 transition-all group flex flex-col h-full">
                <div className="w-14 h-14 bg-surface-container-high rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                  <span className="material-symbols-outlined text-2xl">{service.icon}</span>
                </div>
                <h3 className="text-xl font-bold font-plus-jakarta-sans mb-3">{service.title}</h3>
                <p className="text-body-md text-on-surface-variant mb-8 flex-grow">{service.description}</p>
                <Link href={service.link} className="flex items-center gap-2 text-primary font-semibold text-sm group/link mt-auto">
                  Selengkapnya
                  <span className="material-symbols-outlined text-base group-hover/link:translate-x-1 transition-transform">arrow_forward</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-inverse-surface text-inverse-on-surface relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
        <div className="container-custom relative z-10 text-center max-w-3xl mx-auto flex flex-col items-center">
          <h2 className="text-headline-md text-white mb-6">Punya Proyek Konstruksi?</h2>
          <p className="text-body-lg text-inverse-primary mb-10">
            Konsultasikan kebutuhan proyek Anda bersama tim profesional kami. Kami siap memberikan solusi terbaik sesuai anggaran dan timeline Anda.
          </p>
          <Link href="/kontak" className="px-8 py-4 bg-primary text-white text-label-bold rounded-full hover:bg-white hover:text-primary transition-colors">
            Hubungi Kami Sekarang
          </Link>
        </div>
      </section>
    </div>
  )
}
