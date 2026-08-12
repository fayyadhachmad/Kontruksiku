import Image from 'next/image'
import Link from 'next/link'
import { TEAM } from '@/lib/constants'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Tentang Kami',
  description: 'Profil perusahaan Kontruksiku, visi, misi, dan tim profesional di balik kesuksesan proyek kami.',
}

export default function TentangKami() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero */}
      <section className="relative w-full h-[50vh] min-h-[400px] flex items-center bg-surface-container-lowest">
        <div className="absolute inset-0 z-0">
          <Image 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAEdLmzNt7g32nQDxHX96Vvofq-_fn-iQzWAeqPx9HStrVKXOcBImIu_xgn0Cu2pq5e-z1d9tMXqHpCqf-03Gqwx-5fHj3G1r52Y8GoaN4TGasIH-tD2JwOEsQ2JJWqlfHJI4VENZmskeJ-R47O6gIXYThzLKEfdKMHhjA4_OuXl_rSQ_2ba8et4nhHnUKUaBPPrYM9aEvwuVCeWNRQ6Z6BSGSx6q5Fc1l086HT75l7BrFFNwaYYU05" 
            alt="Tentang Kontruksiku" 
            fill 
            className="object-cover opacity-30 mix-blend-multiply grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/80 to-transparent"></div>
        </div>
        <div className="container-custom relative z-10 text-center max-w-3xl mx-auto">
          <h1 className="text-display-lg-mobile md:text-display-lg mb-6 text-on-surface">Tentang Kontruksiku</h1>
          <p className="text-body-lg text-on-surface-variant">
            Membangun fondasi masa depan dengan presisi, integritas, dan inovasi tanpa batas.
          </p>
        </div>
      </section>

      {/* Profil Perusahaan */}
      <section className="py-section-gap bg-surface">
        <div className="container-custom grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          <div className="lg:col-span-5 relative aspect-[4/5] rounded-2xl overflow-hidden shadow-lg">
            <Image 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBWX5IDevISrdXH8jSN0Ua7C-kYt_VKOkEz-xVe_9CAEIjV19OBdzHeLokTC_GzeIJBjg4dhEvVIqXf-5n-dVNKsU_KRlPdgGE0HIdCPi02M7jMQomEZRxkx50EBT3CGRDOiJF7QU6u-PgAncyZIrGNL0YRYpPP1F74IIAMDKW4_nORq38-NsSEk98890cKcbC0cgRvhbzPTy5UfY1PBtSLQFcHn_rW_cUQiOfPjsk1kSkb8uLZpMzK" 
              alt="Profil Perusahaan" 
              fill 
              className="object-cover"
            />
          </div>
          <div className="lg:col-span-7">
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-xs font-bold tracking-wider rounded-full uppercase mb-6">
              Profil Perusahaan
            </span>
            <h2 className="text-headline-md mb-6">Dedikasi Terhadap Kesempurnaan Struktural Sejak 2010.</h2>
            <div className="space-y-4 text-on-surface-variant text-body-md mb-10">
              <p>Berawal dari sebuah tim kecil yang bersemangat, Kontruksiku kini telah berkembang menjadi salah satu kontraktor terkemuka yang dipercaya untuk menangani berbagai proyek skala nasional.</p>
              <p>Kami percaya bahwa setiap struktur yang kami bangun bukan sekadar beton dan baja, melainkan ruang dimana kehidupan berlangsung, bisnis berkembang, dan komunitas terhubung.</p>
              <p>Pendekatan kolaboratif kami memastikan bahwa setiap visi klien diterjemahkan dengan sempurna melalui eksekusi teknis yang tanpa cacat dan manajemen proyek yang efisien.</p>
            </div>
            
            <div className="grid grid-cols-2 gap-8 border-t border-outline-variant/30 pt-8">
              <div>
                <p className="text-4xl font-extrabold text-primary font-plus-jakarta-sans mb-2">150+</p>
                <p className="text-sm font-semibold text-on-surface-variant">Proyek Selesai</p>
              </div>
              <div>
                <p className="text-4xl font-extrabold text-primary font-plus-jakarta-sans mb-2">15</p>
                <p className="text-sm font-semibold text-on-surface-variant">Tahun Pengalaman</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visi Misi */}
      <section className="py-section-gap bg-surface-container-low">
        <div className="container-custom grid md:grid-cols-2 gap-8">
          <div className="bg-surface p-10 rounded-3xl border border-outline-variant/20 shadow-sm">
            <div className="w-16 h-16 bg-primary text-white rounded-2xl flex items-center justify-center mb-8">
              <span className="material-symbols-outlined text-3xl">visibility</span>
            </div>
            <h3 className="text-3xl font-bold font-plus-jakarta-sans mb-4">Visi Kami</h3>
            <p className="text-on-surface-variant text-lg leading-relaxed">
              Menjadi pionir konstruksi di Asia Tenggara yang menetapkan standar emas dalam kualitas, inovasi berkelanjutan, dan kepuasan klien pada tahun 2030.
            </p>
          </div>
          <div className="bg-surface p-10 rounded-3xl border border-outline-variant/20 shadow-sm">
            <div className="w-16 h-16 bg-primary text-white rounded-2xl flex items-center justify-center mb-8">
              <span className="material-symbols-outlined text-3xl">flag</span>
            </div>
            <h3 className="text-3xl font-bold font-plus-jakarta-sans mb-6">Misi Kami</h3>
            <ul className="space-y-4">
              {[
                'Memberikan layanan konstruksi berkualitas tinggi tepat waktu dan sesuai anggaran.',
                'Mengadopsi teknologi dan metode konstruksi terbaru untuk efisiensi maksimal.',
                'Memprioritaskan keselamatan kerja dan kesejahteraan seluruh tim di lapangan.'
              ].map((item, i) => (
                <li key={i} className="flex gap-4 items-start">
                  <span className="material-symbols-outlined text-primary mt-1 shrink-0">check_circle</span>
                  <span className="text-on-surface-variant">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Nilai Inti */}
      <section className="py-section-gap bg-inverse-surface text-inverse-on-surface">
        <div className="container-custom">
          <div className="max-w-2xl mb-16">
            <h2 className="text-headline-md text-white mb-6">Nilai Inti</h2>
            <p className="text-inverse-primary">Prinsip-prinsip fundamental yang memandu setiap keputusan, tindakan, dan interaksi kami dalam setiap proyek yang kami tangani.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
            {[
              { num: '01', title: 'Integritas', desc: 'Kejujuran dan transparansi dalam setiap aspek bisnis.' },
              { num: '02', title: 'Kualitas', desc: 'Standar tanpa kompromi pada setiap detail pengerjaan.' },
              { num: '03', title: 'Keselamatan', desc: 'Zero accident adalah prioritas utama kami di lapangan.' },
              { num: '04', title: 'Inovasi', desc: 'Pencarian metode yang lebih baik, cepat, dan efisien.' }
            ].map((val) => (
              <div key={val.num} className="border-l border-white/20 pl-6 flex flex-col">
                <span className="text-primary font-bold text-lg mb-2">{val.num}.</span>
                <h3 className="text-xl font-bold text-white mb-3">{val.title}</h3>
                <p className="text-sm text-inverse-primary">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-section-gap bg-surface">
        <div className="container-custom">
          <h2 className="text-headline-md text-center mb-16">Pakar Dibalik Presisi</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {TEAM.map((member) => (
              <div key={member.id} className="group cursor-pointer">
                <div className="relative aspect-[3/4] mb-6 rounded-2xl overflow-hidden bg-surface-dim">
                  <Image 
                    src={member.image} 
                    alt={member.name} 
                    fill 
                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-100 group-hover:scale-105"
                  />
                </div>
                <h3 className="text-xl font-bold font-plus-jakarta-sans">{member.name}</h3>
                <p className="text-primary font-medium text-sm mt-1">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-surface-container-high relative">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(to right, #000000 1px, transparent 1px), linear-gradient(to bottom, #000000 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
        <div className="container-custom relative z-10 text-center">
          <h2 className="text-headline-md mb-8">Siap Membangun Visi Anda?</h2>
          <Link href="/kontak" className="inline-block px-8 py-4 bg-primary text-white text-label-bold rounded-full hover:bg-inverse-surface transition-colors">
            Mulai Diskusi Proyek
          </Link>
        </div>
      </section>
    </div>
  )
}
