import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: 'https://kontruksiku.id', lastModified: new Date(), changeFrequency: 'monthly', priority: 1 },
    { url: 'https://kontruksiku.id/tentang-kami', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: 'https://kontruksiku.id/layanan', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: 'https://kontruksiku.id/proyek', lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: 'https://kontruksiku.id/kontak', lastModified: new Date(), changeFrequency: 'yearly', priority: 0.7 },
  ]
}
