import { Menu } from '../types';

export const menus: Menu[] = [
  {
    id: 'rendang-black',
    name: 'Rendang',
    description: 'Rendang sapi pilihan dengan bumbu hitam pekat khas Minang, dimasak perlahan hingga meresap sempurna.',
    variants: [
      { weight: '250g', price: 95000 },
      { weight: '500g', price: 180000 }
    ],
    stockLeft: 12,
    imageUrl: '/assets/menu/Rendang.JPG'
  },
  {
    id: 'dendeng-merah',
    name: 'Dendeng Merah',
    description: 'Dendeng sapi renyah disiram sambal merah merona yang menggugah selera.',
    variants: [
      { weight: '250g', price: 90000 },
      { weight: '500g', price: 175000 }
    ],
    stockLeft: 8,
    imageUrl: '/assets/menu/Dendeng Merah.JPG'
  },
  {
    id: 'dendeng-ijau',
    name: 'Dendeng Lado Ijau',
    description: 'Dendeng sapi gurih berpadu dengan pedas segarnya sambal lado mudo (cabe hijau).',
    variants: [
      { weight: '250g', price: 90000 },
      { weight: '500g', price: 175000 }
    ],
    stockLeft: 0, 
    imageUrl: '/assets/menu/Dendeng Ijau.JPG'
  },
  {
    id: 'paru-lado-ijo',
    name: 'Paru Lado Ijo',
    description: 'Paru sapi renyah dengan baluran sambal cabe hijau khas Kapau.',
    variants: [
      { weight: '250g', price: 85000 },
      { weight: '500g', price: 165000 }
    ],
    stockLeft: 5,
    imageUrl: '/assets/menu/Paru Lado Ijo.JPG'
  }
];

export const riceboxes: Menu[] = [
  {
    id: 'rb-rendang',
    name: 'Ricebox Rendang',
    description: 'Nasi hangat, potongan rendang hitam, siraman bumbu, dan sayur singkong rebus dalam kemasan praktis.',
    variants: [
      { weight: '1 Porsi', price: 45000 }
    ],
    stockLeft: 20,
    imageUrl: '/assets/katalog/Rendang Ricebox.PNG'
  },
  {
    id: 'rb-batokok',
    name: 'Ricebox Batokok',
    description: 'Nasi hangat dengan dendeng batokok renyah dan sambal lado spesial.',
    variants: [
      { weight: '1 Porsi', price: 40000 }
    ],
    stockLeft: 15,
    imageUrl: '/assets/katalog/Batokok Ricebox.PNG'
  }
];

export const faqs = [
  {
    question: "Berapa lama makanan tahan di perjalanan?",
    answer: "Produk divakum kedap udara dan dibekukan. Dengan dukungan pengiriman cold chain (box styrofoam & ice gel pack), aman hingga 2-3 hari perjalanan."
  },
  {
    question: "Apakah menggunakan pengawet buatan?",
    answer: "Tidak. Kami mengandalkan teknik blast freezing dan proses masak lambat (slow cooking) tradisional untuk mengawetkan makanan secara alami."
  },
  {
    question: "Bagaimana cara menyajikannya?",
    answer: "Sangat mudah. Biarkan mencair di suhu ruang (thawing) atau rendam air hangat kemasannya. Setelah itu, cukup oseng di teflon 3-5 menit atau microwave selama 2 menit."
  },
  {
    question: "Daerah mana saja yang bisa dikirim?",
    answer: "Seluruh kota besar di Indonesia yang terjangkau oleh layanan pengiriman Cold Chain (Next Day Service)."
  }
];

export const WA_NUMBER = '6281234567890';
