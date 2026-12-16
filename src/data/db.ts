import { Menu } from '../types';

export const menus: Menu[] = [
  {
    id: 'rendang-black',
    name: 'Rendang',
    description: 'Cubo rendang daging sapi jo resep khas keluarga kami! Dimasak sampai hitam kering, bumbu meresap kedalam daging. Pesan kini dan rasakan kelezatannyo!',
    variants: [
      { weight: '250g', price: 90000 },
      { weight: '500g', price: 175000 }
    ],
    stockLeft: 12,
    imageUrl: '/assets/menu/Rendang.JPG'
  },
  {
    id: 'dendeng-merah',
    name: 'Dendeng Batokok Lado Sirah',
    description: 'Dendeng Batokok khas Minang, daging sapi yang dipukul hingga empuk, disajikan dengan sambal merah (sirah) pedas.',
    variants: [
      { weight: '250g', price: 80000 },
      { weight: '500g', price: 150000 }
    ],
    stockLeft: 8,
    imageUrl: '/assets/menu/Dendeng Merah.JPG'
  },
  {
    id: 'dendeng-ijau',
    name: 'Dendeng Batokok Lado Ijo',
    description: 'Dendeng Batokok khas Minang, daging sapi yang dipukul hingga empuk, disajikan dengan sambal hijau (ijo) segar.',
    variants: [
      { weight: '250g', price: 80000 },
      { weight: '500g', price: 150000 }
    ],
    stockLeft: 0, 
    imageUrl: '/assets/menu/Dendeng Ijau.JPG'
  },
  {
    id: 'paru-lado-ijo',
    name: 'Paru Lado Ijo',
    description: 'Nikmati sensasi pedas gurih Paru Lado ijo khas Minang! Dimasak dengan rempah pilihan dan cabai hijau segar, setiap gigitan memebawa Anda ke ranah Minang.',
    variants: [
      { weight: '250g', price: 60000 },
      { weight: '500g', price: 130000 }
    ],
    stockLeft: 5,
    imageUrl: '/assets/menu/Paru Lado Ijo.JPG'
  }
];

export const riceboxes: Menu[] = [
  {
    id: 'rb-rendang',
    name: 'Ricebox Rendang',
    description: 'Nasi hangat + Rendang + Sayur singkong',
    variants: [
      { weight: '1 Porsi', price: 25000 }
    ],
    stockLeft: 20,
    imageUrl: '/assets/katalog/Rendang Ricebox.PNG'
  },
  {
    id: 'rb-batokok',
    name: 'Ricebox Batokok',
    description: 'Nasi hangat + Dendeng Batokok + Sayur singkong',
    variants: [
      { weight: '1 Porsi', price: 25000 }
    ],
    stockLeft: 15,
    imageUrl: '/assets/katalog/Batokok Ricebox.PNG'
  }
];

export const faqs = [
  {
    question: "Berapa lama makanan tahan di perjalanan?",
    answer: "Produk divakum kedap udara dan dibekukan. Dengan dukungan pengiriman cold chain, aman hingga 2-3 hari perjalanan."
  },
  {
    question: "Apakah menggunakan pengawet buatan?",
    answer: "Tidak. Kami mengandalkan teknik blast freezing dan proses masak lambat (slow cooking) tradisional untuk mengawetkan makanan secara alami."
  },
  {
    question: "Bagaimana cara menyajikannya?",
    answer: "Sangat mudah. Biarkan mencair di suhu ruang (thawing) atau rendam air hangat kemasannya. Setelah itu, cukup oseng di teflon ±1 menit atau microwave selama 2-3 menit."
  },
  {
    question: "Daerah mana saja yang bisa dikirim?",
    answer: "Seluruh kota besar di Indonesia yang terjangkau oleh layanan pengiriman Cold Chain."
  }
];

export const WA_NUMBER = import.meta.env.VITE_WA_NUMBER || '6281234567890';
