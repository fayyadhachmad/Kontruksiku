import Image from 'next/image'
import Link from 'next/link'
import { PROJECTS } from '@/lib/constants'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Portofolio Proyek',
  description: 'Jelajahi berbagai proyek konstruksi sukses yang telah diselesaikan oleh Kontruksiku.',
}

export default function Proyek() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero */}
      <section className="relative w-full h-[50vh] min-h-[400px] flex items-center bg-primary">
        <div className="absolute inset-0 z-0">
          <Image 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBcNesIghfX4oJA9qTOlChf9yIxDcB03EaCv46Z6RUFni5XFaFZHPUdKT7fLkvT-Hvlb-jNakuA61H7sln9XPr5AuJJQmTXt7nLbkqWfZvgoOLQhqFpQ9ZYVLImUcps8GZAMmGsEZMEBuip8mbb4hsBUhA8oH5q5icOxK4Q7H0H2w4ZTNZyohZvf7m1j6cXTxD6oHND1IrWlFeEdTLrRjbu3IXLCCAlu_zV0xcPC9w0vGoQaCWYo1o1" 
            alt="Proyek Kontruksiku" 
            fill 
            className="object-cover opacity-40 mix-blend-multiply"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent"></div>
        </div>
        <div className="container-custom relative z-10">
          <h1 className="text-display-lg-mobile md:text-display-lg mb-4 text-white">
            Portofolio <span className="text-primary-fixed">Proyek Kami</span>
          </h1>
          <p className="text-body-lg text-white/90 max-w-2xl">
            Bukti nyata dedikasi kami terhadap kualitas. Jelajahi karya-karya terbaik kami di berbagai sektor.
          </p>
        </div>
      </section>

      {/* Filter placeholder and Grid */}
      <section className="py-section-gap bg-surface">
        <div className="container-custom">
          {/* Filters */}
          <div className="flex flex-wrap gap-3 mb-12">
            {['Semua', 'Komersial', 'Residensial', 'Infrastruktur', 'Renovasi'].map((filter, i) => (
              <button 
                key={filter} 
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors ${i === 0 ? 'bg-primary text-white' : 'bg-surface-container-high text-on-surface-variant hover:bg-outline-variant/30'}`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Masonry Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROJECTS.map((project, idx) => (
              <div key={project.id} className={`group ${idx === 1 ? 'md:mt-12' : ''}`}>
                <div className="relative aspect-square md:aspect-[4/5] rounded-3xl overflow-hidden mb-6 bg-surface-dim">
                  <Image 
                    src={project.image} 
                    alt={project.title} 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
                  <div className="absolute bottom-6 left-6 right-6">
                    <span className="inline-block px-3 py-1 bg-white text-primary text-xs font-bold rounded-md mb-3">
                      {project.category}
                    </span>
                  </div>
                </div>
                <h3 className="text-2xl font-bold font-plus-jakarta-sans mb-2">{project.title}</h3>
                <p className="text-on-surface-variant font-medium flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm">location_on</span>
                  {project.location} • {project.year}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Project */}
      <section className="py-section-gap bg-surface-container-low">
        <div className="container-custom">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="lg:w-8/12 relative">
              <span className="absolute -top-4 -left-4 z-20 px-4 py-2 bg-primary text-white text-sm font-bold uppercase tracking-wider rounded-br-2xl shadow-lg">
                Proyek Unggulan
              </span>
              <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl">
                <Image 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBpukRuU13FU8YChYGj_oW-lbdzOFsuC8tEiKSXIW5dyrOo5lRRV5revOEKoBU66At5NFjsA8zVeSHqRdDlsh-75KqoBUDjzzkxwtmNBvhglqI2nxu7J3010c9jTszLNdotZQOS_15GxpLza7s_hFi0Y4AGa3iSF51If8lR758jWxIuw5SCohkxM_ZCSQ3iSs3AFtNqLGMI0dWYeQJkHAEGYOPawTJbwAA3heh1KY_3hEE_7N3bAVpX" 
                  alt="Featured Project" 
                  fill 
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 bg-white p-6 rounded-2xl shadow-xl hidden md:block">
                <div className="grid grid-cols-2 gap-8 text-center">
                  <div>
                    <p className="text-3xl font-black text-primary font-plus-jakarta-sans">45.000</p>
                    <p className="text-sm font-bold text-on-surface-variant">m² Area</p>
                  </div>
                  <div>
                    <p className="text-3xl font-black text-primary font-plus-jakarta-sans">2024</p>
                    <p className="text-sm font-bold text-on-surface-variant">Tahun</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="lg:w-4/12 pt-8 lg:pt-0">
              <h2 className="text-headline-md mb-6">Grand Exhibition Center</h2>
              <div className="space-y-4 mb-8">
                <div className="flex flex-col">
                  <span className="text-xs font-bold uppercase text-outline">Klien</span>
                  <span className="text-lg font-medium text-on-surface">Pemerintah Provinsi</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold uppercase text-outline">Lingkup</span>
                  <span className="text-lg font-medium text-on-surface">Turnkey Design & Build, MEP, Landscaping</span>
                </div>
              </div>
              <p className="text-body-md text-on-surface-variant mb-8">
                Pusat pameran kelas dunia yang dirancang dengan standar bangunan hijau, struktur baja bentang lebar, dan sistem manajemen energi cerdas terintegrasi.
              </p>
              <Link href="/kontak" className="inline-flex items-center gap-2 text-primary font-bold hover:gap-4 transition-all">
                Pelajari Lebih Lanjut
                <span className="material-symbols-outlined">arrow_forward</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-inverse-surface text-center">
        <div className="container-custom">
          <h2 className="text-headline-md text-white mb-10">Bangun Proyek Impian Anda Bersama Kami</h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/kontak" className="px-8 py-4 bg-primary text-white text-label-bold rounded-full hover:bg-white hover:text-primary transition-colors">
              Mulai Konsultasi
            </Link>
            <Link href="tel:+62215550192" className="px-8 py-4 bg-transparent border border-white text-white text-label-bold rounded-full hover:bg-white/10 transition-colors">
              Hubungi Kami
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
