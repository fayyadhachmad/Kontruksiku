import Image from 'next/image'
import Link from 'next/link'
import { SERVICES } from '@/lib/constants'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Layanan',
  description: 'Layanan konstruksi terintegrasi dari Kontruksiku: General Contractor, Civil, Architectural, MEP, dan Renovasi.',
}

export default function Layanan() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero */}
      <section className="relative w-full h-[50vh] min-h-[400px] flex items-center bg-primary">
        <div className="absolute inset-0 z-0">
          <Image 
            src="/images/construction-hero.jpg" 
            alt="Layanan Kontruksiku" 
            fill 
            className="object-cover opacity-50 mix-blend-multiply"
          />
        </div>
        <div className="container-custom relative z-10 text-center max-w-3xl mx-auto">
          <span className="inline-block px-4 py-1 bg-white/20 text-white backdrop-blur-sm text-xs font-bold tracking-wider rounded-full uppercase mb-6">
            Keahlian Kami
          </span>
          <h1 className="text-display-lg-mobile md:text-display-lg mb-6 text-white">Solusi Konstruksi Terintegrasi</h1>
          <p className="text-body-lg text-white/90">
            Dari perencanaan awal hingga serah terima, kami menawarkan spektrum layanan penuh untuk setiap kebutuhan proyek bangunan.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-section-gap bg-surface">
        <div className="container-custom grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <div key={service.id} id={service.id} className="bg-surface-container-lowest rounded-3xl overflow-hidden border border-outline-variant/30 flex flex-col group">
              <div className="relative h-48 w-full overflow-hidden">
                {service.image && (
                  <Image src={service.image} alt={service.title} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                )}
                <div className="absolute top-4 right-4 w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center shadow-lg">
                  <span className="material-symbols-outlined">{service.icon}</span>
                </div>
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-2xl font-bold font-plus-jakarta-sans mb-4">{service.title}</h3>
                <p className="text-on-surface-variant text-body-md mb-8 flex-grow">{service.description}</p>
                <Link href="/kontak" className="w-full py-3 text-center border border-primary text-primary font-bold rounded-xl hover:bg-primary hover:text-white transition-colors text-sm">
                  Konsultasi Sekarang
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Metodologi */}
      <section className="py-section-gap bg-surface-container-low">
        <div className="container-custom">
          <div className="flex items-center gap-6 mb-16">
            <span className="text-6xl md:text-8xl font-black text-primary/10 font-plus-jakarta-sans tracking-tighter">04</span>
            <div>
              <h2 className="text-headline-md">Metodologi Kami</h2>
              <p className="text-on-surface-variant">Pendekatan sistematis untuk jaminan hasil.</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Konsultasi & Perencanaan', desc: 'Analisis kebutuhan, studi kelayakan, dan penyusunan konsep awal.' },
              { title: 'Desain & Budgeting', desc: 'Pengembangan desain detail, rekayasa nilai, dan estimasi biaya akurat.' },
              { title: 'Eksekusi Konstruksi', desc: 'Mobilisasi, manajemen lapangan ketat, dan pelaporan progres transparan.' },
              { title: 'QC & Handover', desc: 'Inspeksi kualitas komprehensif, testing & commissioning, dan serah terima.' }
            ].map((step, idx) => (
              <div key={idx} className="group">
                <p className="text-sm font-bold text-primary mb-4 uppercase tracking-widest">Tahap 0{idx+1}</p>
                <h3 className="text-xl font-bold font-plus-jakarta-sans mb-3">{step.title}</h3>
                <p className="text-on-surface-variant text-sm mb-6">{step.desc}</p>
                <div className="h-1 w-full bg-outline-variant/30 rounded-full overflow-hidden">
                  <div className="h-full bg-primary w-0 group-hover:w-full transition-all duration-1000 ease-out"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-inverse-surface text-center">
        <div className="container-custom">
          <h2 className="text-headline-md text-white mb-8">Wujudkan Rencana Anda</h2>
          <Link href="/kontak" className="inline-block px-8 py-4 bg-primary text-white text-label-bold rounded-full hover:bg-white hover:text-primary transition-colors">
            Hubungi Kami Sekarang
          </Link>
        </div>
      </section>
    </div>
  )
}
