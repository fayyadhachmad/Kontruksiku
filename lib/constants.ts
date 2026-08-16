import { Service, Project, TeamMember } from './types';
import { DraftingCompass, Building2, HardHat, PencilRuler, Zap, Wrench } from 'lucide-react';

/**
 * Konfigurasi lokasi kantor — ubah hanya di sini jika alamat berubah.
 */
export const OFFICE_LOCATION = {
  name: 'Kontruksiku',
  address: 'Jl. Gg. Batu Alam 3, Rw. Panjang, Kec. Bojonggede, Kota Depok, Jawa Barat 16443',
  addressShort: 'Jl. Gg. Batu Alam 3, Bojonggede, Depok 16443',
  lat: -6.446485612613405,
  lng: 106.81319037873884,
  /** URL iframe Google Maps Embed — tidak memerlukan API key */
  embedUrl:
    'https://maps.google.com/maps?q=-6.446485612613405,106.81319037873884&z=17&output=embed',
  /** Link langsung ke Google Maps — digunakan pada tombol "Buka di Google Maps" */
  mapsUrl:
    'https://www.google.com/maps?q=-6.446485612613405,106.81319037873884',
} as const;
export const SERVICES: Service[] = [
  {
    id: 'general-contractor',
    title: 'General Contractor',
    description: 'Manajemen komprehensif seluruh fase konstruksi, dari perencanaan hingga handover dengan standar kualitas tertinggi.',
    icon: DraftingCompass,
    image: '/images/services/service-general-contractor.jpg',
    link: '/layanan#general-contractor'
  },
  {
    id: 'building-construction',
    title: 'Building Construction',
    description: 'Spesialisasi dalam mendirikan struktur komersial dan residensial bertingkat tinggi dengan presisi dan efisiensi.',
    icon: Building2,
    image: '/images/services/service-building-construction.jpg',
    link: '/layanan#building-construction'
  },
  {
    id: 'civil-construction',
    title: 'Civil Construction',
    description: 'Pembangunan infrastruktur skala besar seperti jalan, jembatan, dan fasilitas publik lainnya.',
    icon: HardHat,
    image: '/images/services/service-civil-construction.jpg',
    link: '/layanan#civil-construction'
  },
  {
    id: 'architectural-works',
    title: 'Architectural Works',
    description: 'Perancangan arsitektur kustom yang menyeimbangkan inovasi estetika dengan fungsionalitas ruang.',
    icon: PencilRuler,
    image: '/images/services/service-architectural-works.jpg',
    link: '/layanan#architectural-works'
  },
  {
    id: 'mechanical-electrical',
    title: 'Mechanical & Electrical',
    description: 'Implementasi sistem MEP yang canggih dan efisien energi untuk berbagai jenis bangunan.',
    icon: Zap,
    image: '/images/services/service-mechanical-electrical.jpg',
    link: '/layanan#mechanical-electrical'
  },
  {
    id: 'renovation',
    title: 'Renovation',
    description: 'Transformasi strategis dan revitalisasi ruang eksisting untuk meningkatkan nilai dan fungsionalitas.',
    icon: Wrench,
    image: '/images/services/service-renovation.jpg',
    link: '/layanan#renovation'
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'lumina-tower',
    title: 'Lumina Tower',
    category: 'Komersial',
    year: '2023',
    location: 'Jakarta Selatan',
    image: '/images/projects/project-lumina-tower.jpg'
  },
  {
    id: 'nirvana-residence',
    title: 'Nirvana Residence',
    category: 'Residensial',
    year: '2022',
    location: 'Bandung',
    image: '/images/projects/project-nirvana-residence.jpg'
  },
  {
    id: 'jembatan-merdeka',
    title: 'Jembatan Merdeka Raya',
    category: 'Infrastruktur',
    year: '2021',
    location: 'Surabaya',
    image: '/images/projects/project-jembatan-merdeka.jpg'
  }
];

export const TEAM: TeamMember[] = [
  {
    id: 'budi-santoso',
    name: 'Budi Santoso',
    role: 'Lead Site Manager',
    image: '/images/team/team-budi-santoso.jpg'
  },
  {
    id: 'diana-kusuma',
    name: 'Ar. Diana Kusuma',
    role: 'Chief Architect',
    image: '/images/team/team-diana-kusuma.jpg'
  },
  {
    id: 'hendra-wijaya',
    name: 'Ir. Hendra Wijaya',
    role: 'Direktur Operasional',
    image: '/images/team/team-hendra-wijaya.jpg'
  }
];
