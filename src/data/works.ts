// Proje modallarında gösterilen referans çalışmalar.
// Subdomain'ler gerçek domain'e taşındığında yalnızca `url` alanını güncellemek yeterli.
export interface Work {
  name: string
  url: string
  image: string
  sector: { tr: string; en: string }
}

export const WEB_WORKS: Work[] = [
  {
    name: 'Çapa LPS',
    url: 'https://capalps.com/',
    image: '/assets/works/capalps.webp',
    sector: { tr: 'Yıldırımdan Korunma Sistemleri', en: 'Lightning Protection Systems' },
  },
  {
    name: 'ERGU Enerji',
    url: 'https://ergu.greenpiworks.com/',
    image: '/assets/works/ergu.webp',
    sector: { tr: 'Enerji Çözümleri', en: 'Energy Solutions' },
  },
  {
    name: 'Alpkar Enerji',
    url: 'https://alpkar.greenpiworks.com/',
    image: '/assets/works/alpkar.webp',
    sector: { tr: 'Enerji & Elektrik', en: 'Energy & Electrical' },
  },
  {
    name: 'Adanex',
    url: 'https://adanex.greenpiworks.com/',
    image: '/assets/works/adanex.webp',
    sector: { tr: 'ATEX / Exproof Ürünler', en: 'ATEX / Explosion-Proof Products' },
  },
  {
    name: 'LOON Dijital Ajans',
    url: 'https://www.loon.com.tr/',
    image: '/assets/works/loon.webp',
    sector: { tr: 'Dijital Ajans', en: 'Digital Agency' },
  },
  {
    name: 'Green Pi Enerji',
    url: 'https://www.greenpi.com.tr/',
    image: '/assets/works/greenpi.webp',
    sector: { tr: 'Enerji Çözümleri', en: 'Energy Solutions' },
  },
]

export const CRM_WORKS: Work[] = [
  {
    name: 'PiLens',
    url: 'https://pilens.com.tr/',
    image: '/assets/works/pilens.webp',
    sector: { tr: 'CRM & İş Süreçleri Yönetimi', en: 'CRM & Business Process Management' },
  },
]

// Anahtar: PROJECT_MODAL_DATA / projects.ts içindeki proje sırası (0 = Kurumsal Web Sitesi, 1 = CRM Yönetim Paneli)
export const PROJECT_WORKS: Record<number, Work[]> = {
  0: WEB_WORKS,
  1: CRM_WORKS,
}

export const displayDomain = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
