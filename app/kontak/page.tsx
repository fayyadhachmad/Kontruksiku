import Link from 'next/link'
import { Metadata } from 'next'
import { OFFICE_LOCATION } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Kontak',
  description: 'Hubungi Kontruksiku untuk konsultasi proyek konstruksi, penawaran harga, atau pertanyaan lainnya.',
}

export default function Kontak() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero */}
      <section className="relative w-full py-32 bg-surface overflow-hidden">
        {/* Animated Gradient Background */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
          <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[70%] rounded-full bg-primary/5 blur-3xl animate-pulse"></div>
          <div className="absolute top-[20%] -right-[10%] w-[40%] h-[60%] rounded-full bg-secondary-fixed/50 blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="container-custom relative z-10 text-center">
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-xs font-bold tracking-wider rounded-full uppercase mb-6">
            Layanan Klien
          </span>
          <h1 className="text-display-lg-mobile md:text-display-lg mb-6">Hubungi Kami</h1>
          <p className="text-body-lg text-on-surface-variant max-w-2xl mx-auto">
            Tim ahli kami siap mendengarkan visi Anda dan memberikan solusi konstruksi terbaik.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="pb-section-gap bg-surface relative z-20">
        <div className="container-custom">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 -mt-10">
            
            {/* Info Box */}
            <div className="lg:col-span-5 bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-outline-variant/10 flex flex-col gap-10">
              <div>
                <h2 className="text-2xl font-bold font-plus-jakarta-sans mb-8">Informasi Kontak</h2>
                <ul className="space-y-8">
                  <li className="flex gap-4">
                    <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined">location_on</span>
                    </div>
                    <div>
                      <p className="font-bold mb-1">Kantor Pusat</p>
                      <p className="text-sm text-on-surface-variant">{OFFICE_LOCATION.address}</p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined">call</span>
                    </div>
                    <div>
                      <p className="font-bold mb-1">Telepon & WhatsApp</p>
                      <p className="text-sm text-on-surface-variant">+62 21 555 0192 (Office)</p>
                      <p className="text-sm text-on-surface-variant mt-1">+62 812 3456 7890 (WA)</p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined">mail</span>
                    </div>
                    <div>
                      <p className="font-bold mb-1">Email</p>
                      <p className="text-sm text-on-surface-variant">hello@kontruksiku.id</p>
                      <p className="text-sm text-on-surface-variant mt-1">projects@kontruksiku.id</p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined">schedule</span>
                    </div>
                    <div>
                      <p className="font-bold mb-1">Jam Operasional</p>
                      <p className="text-sm text-on-surface-variant">Senin - Jumat: 08:00 - 17:00</p>
                      <p className="text-sm text-on-surface-variant mt-1">Sabtu: 08:00 - 13:00</p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="mt-auto pt-8 border-t border-outline-variant/20">
                <p className="font-bold mb-4">Ikuti Kami</p>
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-surface-container-high rounded-full flex items-center justify-center cursor-pointer hover:bg-primary hover:text-white transition-colors">
                    <span className="text-xs font-bold">IG</span>
                  </div>
                  <div className="w-10 h-10 bg-surface-container-high rounded-full flex items-center justify-center cursor-pointer hover:bg-primary hover:text-white transition-colors">
                    <span className="text-xs font-bold">LI</span>
                  </div>
                  <div className="w-10 h-10 bg-surface-container-high rounded-full flex items-center justify-center cursor-pointer hover:bg-primary hover:text-white transition-colors">
                    <span className="text-xs font-bold">FB</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Form Box */}
            <div className="lg:col-span-7 bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-outline-variant/10">
              <h2 className="text-3xl font-bold font-plus-jakarta-sans mb-8">Mulai Konsultasi</h2>
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="relative">
                    <input type="text" id="name" className="peer w-full h-14 bg-surface px-4 border border-outline-variant/50 rounded-xl focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all pt-4 pb-1 text-sm" placeholder=" " required />
                    <label htmlFor="name" className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant text-sm transition-all peer-focus:top-3 peer-focus:text-xs peer-focus:text-primary peer-valid:top-3 peer-valid:text-xs pointer-events-none">Nama Lengkap</label>
                  </div>
                  <div className="relative">
                    <input type="email" id="email" className="peer w-full h-14 bg-surface px-4 border border-outline-variant/50 rounded-xl focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all pt-4 pb-1 text-sm" placeholder=" " required />
                    <label htmlFor="email" className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant text-sm transition-all peer-focus:top-3 peer-focus:text-xs peer-focus:text-primary peer-valid:top-3 peer-valid:text-xs pointer-events-none">Alamat Email</label>
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="relative">
                    <input type="tel" id="phone" className="peer w-full h-14 bg-surface px-4 border border-outline-variant/50 rounded-xl focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all pt-4 pb-1 text-sm" placeholder=" " required />
                    <label htmlFor="phone" className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant text-sm transition-all peer-focus:top-3 peer-focus:text-xs peer-focus:text-primary peer-valid:top-3 peer-valid:text-xs pointer-events-none">Nomor Telepon</label>
                  </div>
                  <div className="relative flex flex-col justify-center">
                    <select id="type" defaultValue="" className="w-full h-14 bg-surface px-4 border border-outline-variant/50 rounded-xl focus:border-primary focus:ring-1 focus:ring-primary outline-none text-sm appearance-none text-on-surface-variant" required>
                      <option value="" disabled>Pilih Tipe Proyek</option>
                      <option value="komersial">Komersial</option>
                      <option value="residensial">Residensial</option>
                      <option value="infrastruktur">Infrastruktur</option>
                      <option value="renovasi">Renovasi</option>
                      <option value="lainnya">Lainnya</option>
                    </select>
                    <span className="material-symbols-outlined absolute right-4 pointer-events-none text-outline">expand_more</span>
                  </div>
                </div>

                <div className="relative">
                  <textarea id="message" rows={5} className="peer w-full bg-surface px-4 py-4 border border-outline-variant/50 rounded-xl focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all pt-6 text-sm resize-none" placeholder=" " required></textarea>
                  <label htmlFor="message" className="absolute left-4 top-4 text-on-surface-variant text-sm transition-all peer-focus:top-2 peer-focus:text-xs peer-focus:text-primary peer-valid:top-2 peer-valid:text-xs pointer-events-none">Detail Proyek / Pesan</label>
                </div>

                <button type="submit" className="w-full h-14 bg-primary text-white font-bold tracking-wide rounded-xl hover:bg-inverse-surface transition-colors mt-4">
                  KIRIM PESAN
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="pb-section-gap">
        <div className="container-custom">
          {/* Header + tombol Buka di Google Maps */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-headline-md">Lokasi Kantor Kami</h2>
              <p className="text-body-md text-on-surface-variant mt-2">
                {OFFICE_LOCATION.address}
              </p>
            </div>
            <Link
              href={OFFICE_LOCATION.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 shrink-0 px-6 py-3 bg-primary text-white text-label-bold rounded-xl hover:bg-inverse-surface transition-colors shadow-sm"
            >
              <span className="material-symbols-outlined text-[18px]">open_in_new</span>
              BUKA DI GOOGLE MAPS
            </Link>
          </div>

          {/* Google Maps Embed — interaktif, zoom, tanpa API key */}
          <div className="w-full rounded-3xl overflow-hidden shadow-md border border-outline-variant/20 h-[350px] md:h-[450px] lg:h-[500px]">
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
      </section>
    </div>
  )
}
