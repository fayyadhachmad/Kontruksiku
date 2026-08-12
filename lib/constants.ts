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
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD7Qu6c3T39-z9eRWMnUaHQ2DkFb0O3U-tmqyDmMbp1ZfmxSlw4z37h-P64s9C3lvDaBhxRdTgLlgC-MGxR9ZoJUNAA9JQiTuBOpommOyTxBDkPQDb9bFxUVBE4ki28VEqE8Z9OosEpa-WTORCKV7cLpuwuZJFBAJmwKhEqMN52iAMsNqTtLFOmkc0UaNDTxLc0r-bav4v2qHy4LtRYdbKrmxm5g45iC6SHflgfmPeJjhikWhNPkW1k=s0',
    link: '/layanan#general-contractor'
  },
  {
    id: 'building-construction',
    title: 'Building Construction',
    description: 'Spesialisasi dalam mendirikan struktur komersial dan residensial bertingkat tinggi dengan presisi dan efisiensi.',
    icon: Building2,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBqkQUUw6I6MP9VcdAGxNsVuaRKQQYR4VAfWG5UdOY9SaK78ePeFiUwmiIgRyXH0jpO4yV529VKttBdHWjTaIMMRET7hypHqreIodLfmoJiqYroHon3zduVjqHwxWYQyxYb5FKWkYcr-IS0G-ncUo0e1bjWocjaH7bpQwCY6ZKiW5oi-HHEqIq9CPE6ra2UjBB-gEJafwXMWuqAwmlJm_qqcBWfWBxAHs2YyXEViMvtQMd62hCGlTZA=s0',
    link: '/layanan#building-construction'
  },
  {
    id: 'civil-construction',
    title: 'Civil Construction',
    description: 'Pembangunan infrastruktur skala besar seperti jalan, jembatan, dan fasilitas publik lainnya.',
    icon: HardHat,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCmK5fA_nFg9GyCmYumvMD5FscBLU__dAfGc4t_6iP5FSimqlvgoprq7JhrVV3B1FRLAuBTWp1mQYnnART88pl5Jrzef8YmzJyyUSFcxuDIVIIppYugLIqVi0Ye4hUYaOJI9Q_d-QBZyUJjEsUUKbziC2nWzZbS6hcSwF2HRBPHbtr2UAOK7DVquC9n5HvZm-l-mp0UJtslg3MFPY_VCqCfl2tWmLDscxzWPagnIqjGYO1Kqw5rSKQ8=s0',
    link: '/layanan#civil-construction'
  },
  {
    id: 'architectural-works',
    title: 'Architectural Works',
    description: 'Perancangan arsitektur kustom yang menyeimbangkan inovasi estetika dengan fungsionalitas ruang.',
    icon: PencilRuler,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDOfhm6TD1PElXmXl1qv7yrkUhBrO7Mxv-G7HdAlNGBF_-yqLo_pmr-GCtQimQ2cNVN2jXE6ZzwCK0nCFKZOrclsa1DixXMMGa4EQ3AJNjAaar3BHjruURVVfYz8EUlPAcQ31AhjPMXuKBgi5xXt7qdlZfcp8H4VRSVb3NjxO2ES0T9xHvnhmokjj3UKrULl8FXzIrVYe8rT1cd9AEqWVlmJk6crbLXUGT4VV0jFm4cQ4dxtU5nWCrE=s0',
    link: '/layanan#architectural-works'
  },
  {
    id: 'mechanical-electrical',
    title: 'Mechanical & Electrical',
    description: 'Implementasi sistem MEP yang canggih dan efisien energi untuk berbagai jenis bangunan.',
    icon: Zap,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCM4npVK3C-L1ejXChGDXqakqGS9B3SsRzjzUXB5mzI49RQ3vODPG_1NpwjVNfLzJNJv9XiKzXsmNImVtfKq1vW0vbjwTVl6RvUeTD9QD3XwRFz6cHhYySJNc1QlaoxaiZ-XRZN5xxm9WGR-EdPX4oLpaqzxG_i-WDlU4BLYMBGna5rZXTTLYhhKhsQXErAe6jedwE9lEq1fiOSTN91-GS8PEfnH06k5PkfYQnLlRnvlPVZclgInqwE=s0',
    link: '/layanan#mechanical-electrical'
  },
  {
    id: 'renovation',
    title: 'Renovation',
    description: 'Transformasi strategis dan revitalisasi ruang eksisting untuk meningkatkan nilai dan fungsionalitas.',
    icon: Wrench,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB2RUXB04TfwwAm3hslbP2mt_TaRJ0w1iAuhC4OhGYQoQMeWXlvtUCFcFGO13EL6koUFBaX_Oacy5tQqm2q-9jnmkyzDWsv-x8GJ2wA5Ui3Qm8egyfJrrtHq3tFVojpOgOcFMbbaJAW-HQ471F5eECzkMY7hWgCcIhKAa1uLc1iuxqA8PMTOv62olijCOKXzYBPlSwjLitsjFwTycEIHisRomiFMFBGWGzI62UfSZl-81_mNA1HMkHM=s0',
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
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAbjXHVR8n-YaHj79gGHobVPg92wtWUmBYMVcnxeq1hNsUl-ZoY0r9rJRXVbddoXHVC-E977qn-6BjitZQa-fwh-FqBsK5EBjajwN2aw7p_GRkrHY7g6nW3AaxOnXny6DPPH4XOs52RgaH4K_LrfDD8pjRt56WFIojNs5gSwoVtHBXYJxfPD3z630WKRlDy7YVjz8DI5EqKkvqMPzknJtgiywo_Y31oTk02mRUZ-39j24YhOqKdt1p5'
  },
  {
    id: 'nirvana-residence',
    title: 'Nirvana Residence',
    category: 'Residensial',
    year: '2022',
    location: 'Bandung',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDspxUFBaJoJPSBD5ip_QoIt_uKwKA9luZYao13BX0Z2JZUJOwzEK6TPpxfOGwaOkl2D1jYC9rQ9kY7A_KaL4y0o7D4mnM39SsmjXFBN9xTNuaSm-s0vrAnUnczhcP_peGHzLTpoTgrBuDwU_PoJBKk5MYODQCH5nbJvOsdG6hkBFo2OJ8Vht7IRNYB_XqtjsZq31STaQN--WVLD6dsKEJWYSer1h3BioUY4pYtHfuwfUu9TLY_ZXUv'
  },
  {
    id: 'jembatan-merdeka',
    title: 'Jembatan Merdeka Raya',
    category: 'Infrastruktur',
    year: '2021',
    location: 'Surabaya',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB75EPguP-bRLDxjMKxyN5iqo2mx0cUOUNAxdZmere3LP2armiBDhE34QlVwsht7nUenzftmAs2SRSDLTJ-5u0IzcSNMw2MYkd0E2ekbaz-0IOZd79KVRhNKgiHoLbCKQko6kMJNdOJzD-DzkwURq7j2GPtuiMT1kmHsX7fmlM7dMM6zXORxtQLPyBZpoulFChkqzar3hNz9w_40QO6JqmxGhcIkAWsXjaqIK5PxuQEzQwT3Li52sbh'
  }
];

export const TEAM: TeamMember[] = [
  {
    id: 'budi-santoso',
    name: 'Budi Santoso',
    role: 'Lead Site Manager',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCJaXOz_CSoRLV8T2XeEhwMcFl5I9F5iaD8MEnKM4pBqtoKtaDYV3Cpb7Ap_oPLOK2M51QyRU_wio0YaKWatf99jYKjR0RZli4kGoIsNYz_tV6ICZu1tQB-NZQ5wLx5iTZxkVevCmwPvHH8IIu6askVOpGtFHaahxymjnjImla5VfajrwpI52SyaOhDN7cDOtuqI_mnw5X9TZq3VIuE9an7zIzAj5WbS7_huuv7QAk2XqjAioSFPB_t'
  },
  {
    id: 'diana-kusuma',
    name: 'Ar. Diana Kusuma',
    role: 'Chief Architect',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBleQ3VSHH3OHSP6gK0B11--tK1Qcku39aWaB_zgkZ4tMrEkuE_aZaSmX_H3KGdeXNb-Is50H-QPgsUADkiNHa2WNnqoYXf4TTX1-ZAOdJY2aqlh40StbVnBxEzfqopAEqwhQRsxlzaPBO74qd2V2SOkS2BDyoRsvU7oFGRdDpy0oN7TUJLMuUN8Erggarf9dIYLiSh6g16MIIDsEqmYp16Wbv82zWhe-1o78yE2vgWfssGAiRCxiQU'
  },
  {
    id: 'hendra-wijaya',
    name: 'Ir. Hendra Wijaya',
    role: 'Direktur Operasional',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD-bxCPkZCjw3ZGxpSZNt-1en4ylkZMr3Dnq8kZWnKTga179Ezktt7P97rhSWKDvP1X4fV1iCppG7YflWnUXLGrzebB7tmP7nBV7-EWmSsyb62reubcS5i1LXABeYwtJvIvPlx8fBFci07PHxdAWvJ1UfOPMo4Ot6wV0wgTb-SOD1RgicKk8yWE2za02H0v14I36jj-VM4E-WdfS6DmP4Bgmx3Sh_bjyG7XMUNDwW47cfS-Gixyt42Z'
  }
];
