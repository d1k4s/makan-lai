import { MenuCard } from './components/MenuCard';
import { ScrollReveal } from './components/ScrollReveal';
import { ElevatedScarcityDock } from './components/ElevatedScarcityDock';
import { FAQ } from './components/FAQ';
import { menus, riceboxes, faqs, WA_NUMBER } from './data/db';
import { MessageCircle, Star, ZoomIn, X, UtensilsCrossed, Truck, BookOpen, HelpCircle } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const HEADER_H = 98;

function App() {
  const totalStock = menus.reduce((acc, curr) => acc + curr.stockLeft, 0) + riceboxes.reduce((acc, curr) => acc + curr.stockLeft, 0);
  const waUrl = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent("Halo MakanLai Rafla! Saya ingin ikut PO Batch berjalan. Mohon info menu & sisa slotnya ya.")}`;

  const [headerHidden, setHeaderHidden] = useState(false);
  const lastScrollY = useRef(0);
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const current = window.scrollY;
      if (current <= 10) {
        setHeaderHidden(false);
      } else if (current > lastScrollY.current + 8) {
        setHeaderHidden(true);
      } else if (current < lastScrollY.current - 8) {
        setHeaderHidden(false);
      }
      lastScrollY.current = current;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-canvas font-sans pb-28 md:pb-0 text-text-main selection:bg-emas selection:text-primary-dark">

      {/* 1. Announcement Bar + Header */}
      <div
        className="fixed top-0 left-0 right-0 z-50 transition-transform duration-300 will-change-transform"
        style={{ transform: headerHidden ? `translateY(-${HEADER_H}px)` : 'translateY(0)' }}
      >
        <div className="w-full bg-primary-dark text-canvas border-b border-emas py-2 text-center">
          <span className="font-badge uppercase text-[10px] tracking-widest2 font-bold animate-pulse">
            ✦ Pengiriman ke Seluruh Indonesia ✦
          </span>
        </div>
        <header className="bg-canvas border-b border-primary/20">
          <div className="w-full max-w-7xl mx-auto px-6 flex justify-between items-center h-16">
            <div className="flex-1 hidden md:flex items-center gap-8 font-badge uppercase text-[10px] tracking-widest2 font-bold text-primary-dark">
              <a href="#katalog" className="hover:text-emas transition-colors">Katalog</a>
              <a href="#logistik" className="hover:text-emas transition-colors">Logistik</a>
            </div>
            <div className="flex-1 flex justify-center">
              <img src="/assets/Logo Makan Lai.jpg" alt="MakanLai Rafla" className="h-10 w-auto mix-blend-multiply" />
            </div>
            <div className="flex-1 hidden md:flex items-center justify-end font-badge uppercase text-[10px] tracking-widest2 font-bold text-primary-dark">
              <a href="#panduan" className="hover:text-emas transition-colors mr-8">Cara Saji</a>
              <a href="#faq" className="hover:text-emas transition-colors">FAQ</a>
            </div>
            {/* Mobile nav — icon only */}
            <div className="flex-1 flex md:hidden items-center justify-end gap-5">
              <a href="#katalog" aria-label="Katalog" className="text-primary-dark hover:text-emas transition-colors"><UtensilsCrossed size={18} /></a>
              <a href="#logistik" aria-label="Logistik" className="text-primary-dark hover:text-emas transition-colors"><Truck size={18} /></a>
              <a href="#panduan" aria-label="Cara Saji" className="text-primary-dark hover:text-emas transition-colors"><BookOpen size={18} /></a>
              <a href="#faq" aria-label="FAQ" className="text-primary-dark hover:text-emas transition-colors"><HelpCircle size={18} /></a>
            </div>
          </div>
        </header>
      </div>

      <div style={{ height: HEADER_H }} />

      {/* 2. Hero */}
      <section className="relative w-full min-h-[70vh] bg-canvas overflow-hidden flex flex-col justify-center border-b border-primary/20">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] opacity-5 mix-blend-multiply pointer-events-none">
          <img src="/assets/Logo Makan Lai.jpg" alt="" className="w-full h-auto object-cover blur-sm" />
        </div>

        <div className="w-full max-w-7xl mx-auto px-6 grid md:grid-cols-12 gap-8 relative z-10 items-center py-6 md:py-0">
          <div className="md:col-span-7 pt-4 md:pt-0">
            <ScrollReveal>
              <div className="font-badge uppercase text-xs tracking-widest2 text-emas font-bold mb-3 md:mb-4 flex items-center gap-4">
                <span className="w-12 h-px bg-emas"></span> Batch Berjalan
              </div>
              <h1 className="font-serif text-5xl md:text-[6.5rem] lg:text-[7.5rem] font-bold leading-[0.9] text-primary-dark tracking-tighter mix-blend-multiply">
                RASO <br /> MINANG.
              </h1>
              <p className="font-serif text-xl md:text-3xl text-primary mt-3 md:mt-4 italic font-light tracking-wide">
                Sampai ka rumah.
              </p>
              <div className="mt-4 md:mt-8 max-w-md">
                <p className="text-base text-text-main/80 leading-relaxed font-light border-l border-primary/20 pl-6 text-justify">
                  Dendeng Batokok, Rendang Mintuo, dan Paru Lado Ijo autentik Padang. Dimasak segar per siklus batch, dikemas vakum kedap udara, lalu dikirim beku via ekspedisi khusus langsung ke depan pintu Anda.
                </p>
              </div>
            </ScrollReveal>
          </div>

          <div className="md:col-span-5 relative mt-4 md:mt-0">
            <ScrollReveal delay={0.2}>
              <div className="relative w-full aspect-[4/5] overflow-hidden bg-canvas border border-primary/10 p-2 shadow-2xl">
                <img src="/assets/katalog/Rendang Black.JPG" alt="Rendang" className="w-full h-full object-cover transition-all duration-700 hover:scale-105" />
                <div className="absolute bottom-2 left-2 right-2 bg-canvas/95 backdrop-blur-md p-3 md:p-4 border-t border-emas/30">
                  <div className="flex justify-between items-end mb-2">
                    <div>
                      <p className="font-badge uppercase text-[10px] tracking-widest text-primary mb-1">Status Dapur</p>
                      <p className="font-serif text-lg md:text-xl text-primary-dark">Kuota Terbatas</p>
                    </div>
                    <p className="font-sans font-bold text-2xl md:text-3xl text-emas">{totalStock}<span className="text-sm font-light text-primary-dark/70">pax</span></p>
                  </div>
                  <div className="w-full bg-primary/10 h-1 mt-2">
                    <div className="bg-emas h-full" style={{ width: `${(totalStock / 100) * 100}%` }}></div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* Value Props Strip */}
        <div className="w-full border-t border-primary/20 mt-4 md:mt-0">
          <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4">
            {[
              { num: '01', title: 'Warisan', desc: 'Resep asli turun temurun.' },
              { num: '02', title: 'Segar', desc: 'Dimasak sesuai kuota.' },
              { num: '03', title: 'Aman', desc: 'Sistem pengiriman beku.' },
              { num: '04', title: 'Murni', desc: 'Tanpa pengawet buatan.' }
            ].map((item, i) => (
              <ScrollReveal key={i} delay={i * 0.08} className={`px-4 py-5 md:px-6 md:py-8 border-primary/20 flex flex-col gap-1 md:gap-2 ${i < 3 ? 'border-r' : ''} ${i < 2 ? 'border-b md:border-b-0' : ''}`}>
                <span className="font-serif text-xl md:text-2xl text-emas/30 font-bold">{item.num}</span>
                <h3 className="font-serif text-lg md:text-xl text-primary-dark">{item.title}</h3>
                <p className="text-xs font-badge tracking-widest text-text-muted uppercase">{item.desc}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Katalog */}
      <section id="katalog" className="w-full bg-primary-dark pt-8 pb-8 md:pt-14 md:pb-14 border-b border-emas/20">
        <div className="max-w-7xl mx-auto px-6 mb-6 md:mb-10 md:flex justify-between items-end border-b border-emas/20 pb-5 md:pb-8">
          <ScrollReveal>
            <h2 className="font-serif text-4xl md:text-7xl font-bold text-canvas tracking-tighter">Menu<br/><span className="text-emas">Batch Ini.</span></h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p className="text-canvas/60 max-w-xs text-sm font-light leading-relaxed mt-3 md:mt-0 text-justify">
              Pilih gramasi sesuai kebutuhan Anda. Stok otomatis terpotong saat pesanan terkonfirmasi.
            </p>
          </ScrollReveal>
        </div>

        {/* Menu utama */}
        <div className="max-w-7xl mx-auto md:px-6 mb-8 md:mb-14">
          <div className="flex md:grid md:grid-cols-2 lg:grid-cols-4 overflow-x-auto md:overflow-x-visible snap-x md:snap-none gap-x-4 md:gap-x-6 gap-y-10 px-6 md:px-0 pb-4 md:pb-0 scrollbar-none">
            {menus.map((menu, idx) => (
              <div key={menu.id} className="snap-center shrink-0 w-[78vw] sm:w-[55vw] md:w-auto md:shrink">
                <ScrollReveal delay={idx * 0.1}>
                  <MenuCard menu={menu} />
                </ScrollReveal>
              </div>
            ))}
          </div>
        </div>

        {/* Ricebox */}
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="font-badge uppercase text-xs tracking-widest2 text-emas font-bold mb-4 md:mb-6 flex items-center gap-4">
              <span className="w-12 h-px bg-emas"></span> Praktis & Mengenyangkan
            </div>
            <h3 className="font-serif text-3xl md:text-5xl font-bold text-canvas mb-6 md:mb-10">Seri Ricebox.</h3>
          </ScrollReveal>
          <div className="md:px-0">
            <div className="flex md:grid md:grid-cols-2 overflow-x-auto md:overflow-x-visible snap-x md:snap-none gap-x-4 md:gap-x-6 gap-y-10 pb-4 md:pb-0 scrollbar-none md:gap-12">
              {riceboxes.map((rb, idx) => (
                <div key={rb.id} className="snap-center shrink-0 w-[85vw] sm:w-[60vw] md:w-auto md:shrink">
                  <ScrollReveal delay={idx * 0.1}>
                    <MenuCard menu={rb} />
                  </ScrollReveal>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Promo: Paket Salero Minang */}
        <div className="max-w-7xl mx-auto px-6 mt-8 md:mt-14">
          <ScrollReveal>
            <div className="relative border border-emas/40 bg-canvas/5 overflow-hidden">
              <span className="absolute -bottom-4 -right-4 font-serif text-[6rem] md:text-[12rem] leading-none text-emas/[0.04] font-bold select-none pointer-events-none uppercase tracking-tighter">Trio</span>
              <div className="grid md:grid-cols-2 gap-0">
                {/* Kemasan visual */}
                <div className="relative p-5 md:p-12 border-b md:border-b-0 md:border-r border-emas/20 flex items-center justify-center min-h-[200px] md:min-h-[240px]">
                  <div className="flex gap-3 md:gap-4 items-end">
                    <div className="flex flex-col gap-1 md:gap-2">
                      <img src="/assets/kemasan/Stiker Dendeng.PNG" alt="Dendeng Batokok" className="w-20 h-20 md:w-24 md:h-24 object-cover border border-emas/20 shadow-lg" />
                      <p className="font-badge uppercase text-[9px] tracking-widest text-emas/60 text-center">Dendeng</p>
                    </div>
                    <div className="flex flex-col gap-1 md:gap-2 -translate-y-3 md:-translate-y-4">
                      <img src="/assets/kemasan/Stiker Rendang.jpeg" alt="Rendang Mintuo" className="w-24 h-24 md:w-28 md:h-28 object-cover border-2 border-emas/40 shadow-2xl" />
                      <p className="font-badge uppercase text-[9px] tracking-widest text-emas/60 text-center">Rendang</p>
                    </div>
                    <div className="flex flex-col gap-1 md:gap-2">
                      <img src="/assets/kemasan/Stiker Paru Ijo.PNG" alt="Paru Lado Ijo" className="w-20 h-20 md:w-24 md:h-24 object-cover border border-emas/20 shadow-lg" />
                      <p className="font-badge uppercase text-[9px] tracking-widest text-emas/60 text-center">Paru</p>
                    </div>
                  </div>
                  <div className="absolute top-4 left-4 md:top-6 md:left-6 bg-emas text-primary-dark px-2 py-1 md:px-3">
                    <p className="font-badge uppercase text-[9px] tracking-widest font-bold">Paket Hemat</p>
                  </div>
                </div>

                {/* Copy + CTA */}
                <div className="p-6 md:p-12 flex flex-col justify-between">
                  <div>
                    <p className="font-badge uppercase text-[10px] tracking-widest2 text-emas font-bold mb-2 md:mb-3">Paket Salero Minang</p>
                    <h3 className="font-serif text-2xl md:text-4xl font-bold text-canvas leading-tight tracking-tight mb-3 md:mb-5">
                      Trio Lengkap.<br />Satu Paket Hemat.
                    </h3>
                    <p className="text-canvas/60 text-sm font-light leading-relaxed mb-4 md:mb-6 border-l border-emas/30 pl-4 text-justify">
                      Dapatkan <span className="text-canvas">1× Dendeng Batokok</span>, <span className="text-canvas">1× Rendang Mintuo</span>, dan <span className="text-canvas">1× Paru Lado Ijo</span> dalam satu paket hemat dilengkapi potongan harga khusus dan subsidi ongkir pengiriman dingin.
                    </p>
                  </div>
                  <a
                    href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent('Halo Makan Lai Rafla! Saya ingin memesan Paket Salero Minang (Trio Lengkap). Mohon info harga paket & ketersediaannya.')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between gap-4 bg-emas text-primary-dark px-6 py-3 md:px-8 md:py-4 font-badge font-bold text-xs md:text-sm uppercase tracking-widest2 hover:bg-canvas transition-colors group"
                  >
                    <span>Pesan Paket Trio via WhatsApp</span>
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </a>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 4. Logistik */}
      <section id="logistik" className="w-full bg-canvas border-b border-primary/20 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="flex flex-col items-center text-center mb-16 md:mb-20">
              <div className="flex items-center gap-4 mb-4 md:mb-6">
                <span className="w-8 md:w-16 h-px bg-emas"></span>
                <span className="font-badge uppercase text-[10px] tracking-widest2 text-emas font-bold">Infrastruktur Dingin</span>
                <span className="w-8 md:w-16 h-px bg-emas"></span>
              </div>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary-dark mb-4 md:mb-6 leading-tight tracking-tight">
                Menolak Basi di Jalan.
              </h2>
              <p className="text-text-main/75 text-base md:text-lg leading-relaxed font-light max-w-2xl mx-auto">
                Setiap kemasan divakum kedap udara, dikirim via ekspedisi cold chain terpercaya yang menjaga suhu tetap dingin hingga tiba di pintu Anda.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.15}>
            <div className="relative">
              {/* Desktop Timeline Line */}
              <div className="hidden md:block absolute top-0 left-0 right-0 h-px bg-primary/20"></div>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-0">
                
                {/* 01 */}
                <div className="relative p-6 md:p-8 md:border-r border-b md:border-b-0 border-primary/10 group">
                  <span className="absolute top-4 right-4 md:top-6 md:right-6 font-serif text-6xl md:text-7xl leading-none text-emas/[0.08] font-bold select-none pointer-events-none group-hover:scale-110 transition-transform duration-500">01</span>
                  <div className="hidden md:block w-3 h-3 rounded-full bg-emas absolute -top-1.5 left-8 shadow-[0_0_10px_rgba(217,155,38,0.5)]"></div>
                  <h3 className="font-serif text-xl md:text-2xl text-primary-dark font-bold mb-3 md:mt-6 relative z-10">Vakum Kedap Udara</h3>
                  <p className="text-text-main/70 text-sm leading-relaxed font-light relative z-10 text-justify">Blok oksidasi total. Cita rasa asli dan tekstur daging terkunci sempurna tanpa pengawet.</p>
                </div>

                {/* 02 */}
                <div className="relative p-6 md:p-8 md:border-r border-b md:border-b-0 border-primary/10 group">
                  <span className="absolute top-4 right-4 md:top-6 md:right-6 font-serif text-6xl md:text-7xl leading-none text-emas/[0.08] font-bold select-none pointer-events-none group-hover:scale-110 transition-transform duration-500">02</span>
                  <div className="hidden md:block w-3 h-3 rounded-full bg-emas absolute -top-1.5 left-8 shadow-[0_0_10px_rgba(217,155,38,0.5)]"></div>
                  <h3 className="font-serif text-xl md:text-2xl text-primary-dark font-bold mb-3 md:mt-6 relative z-10">Ice Gel Pack Beku</h3>
                  <p className="text-text-main/70 text-sm leading-relaxed font-light relative z-10 text-justify">Suhu dingin terjaga optimal selama masa transit tanpa risiko basah merusak kemasan.</p>
                </div>

                {/* 03 */}
                <div className="relative p-6 md:p-8 md:border-r border-b md:border-b-0 border-primary/10 group">
                  <span className="absolute top-4 right-4 md:top-6 md:right-6 font-serif text-6xl md:text-7xl leading-none text-emas/[0.08] font-bold select-none pointer-events-none group-hover:scale-110 transition-transform duration-500">03</span>
                  <div className="hidden md:block w-3 h-3 rounded-full bg-emas absolute -top-1.5 left-8 shadow-[0_0_10px_rgba(217,155,38,0.5)]"></div>
                  <h3 className="font-serif text-xl md:text-2xl text-primary-dark font-bold mb-3 md:mt-6 relative z-10">Armada Cold Chain</h3>
                  <p className="text-text-main/70 text-sm leading-relaxed font-light relative z-10 text-justify">Ekspedisi khusus berpendingin (chiller/freezer). Bukan ekspedisi kargo reguler biasa.</p>
                </div>

                {/* 04 */}
                <div className="relative p-6 md:p-8 group">
                  <span className="absolute top-4 right-4 md:top-6 md:right-6 font-serif text-6xl md:text-7xl leading-none text-emas/[0.08] font-bold select-none pointer-events-none group-hover:scale-110 transition-transform duration-500">04</span>
                  <div className="hidden md:block w-3 h-3 rounded-full bg-emas absolute -top-1.5 left-8 shadow-[0_0_10px_rgba(217,155,38,0.5)]"></div>
                  <h3 className="font-serif text-xl md:text-2xl text-primary-dark font-bold mb-3 md:mt-6 relative z-10">Garansi Kesegaran</h3>
                  <p className="text-text-main/70 text-sm leading-relaxed font-light relative z-10 text-justify">Komitmen kualitas. Kami menjamin keaslian rasa dan kesegaran tiba utuh di meja makan.</p>
                </div>

              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 5. Panduan Hangatkan */}
      <section id="panduan" className="w-full bg-primary-dark border-b border-emas/20 py-8 md:py-14 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="font-badge uppercase text-xs tracking-widest2 text-emas font-bold mb-3 md:mb-4 flex items-center gap-4">
              <span className="w-12 h-px bg-emas"></span> Cara Penyajian
            </div>
            <div className="md:flex justify-between items-end mb-6 md:mb-10 pb-5 md:pb-8 border-b border-emas/20">
              <h2 className="font-serif text-4xl md:text-6xl font-bold text-canvas tracking-tighter leading-[1.0]">
                Cara<br /><span className="text-emas">Hangatkan.</span>
              </h2>
              <p className="text-canvas/50 max-w-xs text-sm font-light leading-relaxed mt-3 md:mt-0 italic font-serif">
                Sangat praktis. Suhu ruang (thawing) sejenak, lalu pilih metode.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-0 border border-emas/20">
            {/* Metode 01 */}
            <ScrollReveal delay={0.1}>
              <div className="p-5 md:p-12 border-b md:border-b-0 md:border-r border-emas/20 flex flex-col h-full relative group">
                <span className="absolute top-4 right-5 md:top-6 md:right-8 font-serif text-[5rem] md:text-[6rem] leading-none text-emas/[0.06] font-bold select-none pointer-events-none">01</span>
                <div className="mb-4 md:mb-6 flex items-start gap-4 md:gap-5">
                  <div className="shrink-0">
                    <button
                      onClick={() => setLightboxSrc('/assets/kemasan/Stiker Rendang Penyajian.jpeg')}
                      className="relative block group/img cursor-zoom-in"
                      aria-label="Lihat gambar lebih besar"
                    >
                      <img
                        src="/assets/kemasan/Stiker Rendang Penyajian.jpeg"
                        alt="Panduan wajan"
                        className="w-14 h-14 md:w-16 md:h-16 object-cover border border-emas/30 group-hover/img:border-emas group-hover/img:scale-105 transition-all duration-300"
                      />
                      <span className="absolute inset-0 flex items-end justify-end p-1 opacity-0 group-hover/img:opacity-100 transition-opacity">
                        <ZoomIn size={12} className="text-emas drop-shadow" />
                      </span>
                    </button>
                  </div>
                  <div>
                    <p className="font-badge uppercase text-[10px] tracking-widest2 text-emas font-bold mb-1">Metode 01</p>
                    <h3 className="font-serif text-xl md:text-2xl text-canvas font-bold leading-tight">Panaskan di Wajan</h3>
                    <p className="font-badge text-emas/60 text-xs tracking-widest mt-1 uppercase">± 1 Menit</p>
                  </div>
                </div>
                <ol className="space-y-2 md:space-y-3 flex-grow">
                  {[
                    'Rendam kemasan vakum di air hangat sejenak untuk memudahkan suhu ruang (thawing).',
                    'Buka kantong vakum dan tuang isinya langsung ke dalam wajan.',
                    'Panaskan dengan api kecil selama ±1 menit hingga merata. Sajikan.'
                  ].map((step, i) => (
                    <li key={i} className="flex gap-3 text-canvas/70 text-sm font-light leading-relaxed">
                      <span className="font-serif text-emas font-bold shrink-0 mt-0.5">{i + 1}.</span>
                      <span className="text-justify">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </ScrollReveal>

            {/* Metode 02 */}
            <ScrollReveal delay={0.2}>
              <div className="p-5 md:p-12 flex flex-col h-full relative group">
                <span className="absolute top-4 right-5 md:top-6 md:right-8 font-serif text-[5rem] md:text-[6rem] leading-none text-emas/[0.06] font-bold select-none pointer-events-none">02</span>
                <div className="mb-4 md:mb-6 flex items-start gap-4 md:gap-5">
                  <div className="shrink-0">
                    <button
                      onClick={() => setLightboxSrc('/assets/kemasan/Stiker Paru Ijo Penyajian.PNG')}
                      className="relative block group/img cursor-zoom-in"
                      aria-label="Lihat gambar lebih besar"
                    >
                      <img
                        src="/assets/kemasan/Stiker Paru Ijo Penyajian.PNG"
                        alt="Panduan microwave"
                        className="w-14 h-14 md:w-16 md:h-16 object-cover border border-emas/30 group-hover/img:border-emas group-hover/img:scale-105 transition-all duration-300"
                      />
                      <span className="absolute inset-0 flex items-end justify-end p-1 opacity-0 group-hover/img:opacity-100 transition-opacity">
                        <ZoomIn size={12} className="text-emas drop-shadow" />
                      </span>
                    </button>
                  </div>
                  <div>
                    <p className="font-badge uppercase text-[10px] tracking-widest2 text-emas font-bold mb-1">Metode 02</p>
                    <h3 className="font-serif text-xl md:text-2xl text-canvas font-bold leading-tight">Microwave</h3>
                    <p className="font-badge text-emas/60 text-xs tracking-widest mt-1 uppercase">2 – 3 Menit</p>
                  </div>
                </div>
                <ol className="space-y-2 md:space-y-3 flex-grow">
                  {[
                    'Buka kemasan vakum dan tuang isi ke dalam wadah atau mangkuk tahan panas.',
                    'Masukkan ke dalam microwave. Panaskan selama ±2–3 menit. Sajikan langsung.'
                  ].map((step, i) => (
                    <li key={i} className="flex gap-3 text-canvas/70 text-sm font-light leading-relaxed">
                      <span className="font-serif text-emas font-bold shrink-0 mt-0.5">{i + 1}.</span>
                      <span className="text-justify">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 6. Reviews */}
      <section className="w-full bg-canvas border-b border-primary/20 py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-primary-dark mb-6 md:mb-10 text-center">Kata Mereka.</h2>
          </ScrollReveal>
          <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 md:gap-6 pb-3 md:pb-4 -mx-6 px-6 md:mx-0 md:px-0 scrollbar-none">
            {[
              { text: "Rendangnya luar biasa empuk. Bumbunya hitam legam persis buatan nenek saya di kampung.", name: "Budi Santoso", loc: "Jakarta" },
              { text: "Dendeng batokoknya juara! Tetap renyah walau sudah dikirim jauh. Pengemasan sangat aman.", name: "Sari Dewi", loc: "Bandung" },
              { text: "Paru lado ijonya nagih banget. Pedasnya pas dan porsinya memuaskan. Langganan tiap buka PO.", name: "Andi Wijaya", loc: "Surabaya" }
            ].map((rev, i) => (
              <div key={i} className="snap-center shrink-0 w-[85vw] md:w-0 md:flex-1 p-5 md:p-8 border border-primary/10 bg-white shadow-sm flex flex-col">
                <div className="flex gap-1 text-emas mb-3 md:mb-5">
                  {[...Array(5)].map((_, j) => <Star key={j} size={13} fill="currentColor" />)}
                </div>
                <p className="text-text-main/80 italic font-serif text-base md:text-lg leading-relaxed mb-4 md:mb-6 flex-grow text-justify">"{rev.text}"</p>
                <div className="border-t border-primary/10 pt-3 md:pt-4">
                  <p className="font-bold text-primary-dark font-sans text-sm">{rev.name}</p>
                  <p className="text-xs font-badge tracking-widest text-text-muted uppercase">{rev.loc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQ */}
      <section id="faq" className="w-full bg-canvas border-b border-primary/20 py-8 md:py-14">
        <div className="max-w-4xl mx-auto px-6">
          <ScrollReveal>
            <div className="font-badge uppercase text-xs tracking-widest2 text-emas font-bold mb-3 md:mb-4 text-center">Pertanyaan Umum</div>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-primary-dark mb-8 md:mb-12 text-center">Informasi Penting.</h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <FAQ data={faqs} />
          </ScrollReveal>
        </div>
      </section>

      {/* 8. Footer CTA — bg-canvas, kontras dengan footer gelap */}
      <section className="w-full bg-canvas text-primary-dark py-10 md:py-16 border-b border-primary/20 text-center">
        <div className="max-w-4xl mx-auto px-6">
          <ScrollReveal>
            <div className="font-badge uppercase text-xs tracking-widest2 text-emas font-bold mb-4 flex items-center justify-center gap-4">
              <span className="w-12 h-px bg-emas"></span> Dari Dapur Kami
            </div>
            <h2 className="font-serif text-4xl md:text-6xl font-bold mb-2 leading-tight tracking-tighter text-primary-dark">
              Dari Dapur Kami,
            </h2>
            <h2 className="font-serif text-3xl md:text-5xl font-bold mb-4 md:mb-6 leading-tight tracking-tighter text-emas">
              Langsung ke Meja Makan Anda.
            </h2>
            <p className="text-base md:text-lg text-text-main/65 font-light mb-6 md:mb-10 max-w-xl mx-auto font-serif italic leading-relaxed">
              Setiap porsi dibuat dengan tangan, bukan mesin. Bumbu diulek, daging dimasak perlahan hingga tanak. Satu langkah tersisa pesan sekarang, dan rasa Minang tiba di pintu Anda.
            </p>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 md:gap-4 bg-primary-dark text-emas px-6 py-4 md:px-10 md:py-5 font-badge font-bold text-sm uppercase tracking-widest2 hover:bg-emas hover:text-primary-dark transition-colors shadow-2xl"
            >
              <span>Pesan Sekarang via WhatsApp</span>
              <MessageCircle size={18} />
            </a>
          </ScrollReveal>
        </div>
      </section>

      {/* 9. Footer detail */}
      <footer className="w-full bg-primary-dark overflow-hidden">
        {/* Separator dekoratif — tegas bedakan CTA section dari footer credit */}
        <div className="flex items-center gap-0">
          <div className="h-[3px] flex-1 bg-emas" />
          <div className="h-[3px] w-8 bg-primary-dark" />
          <div className="flex items-center justify-center w-10 h-[3px] relative">
            <span className="absolute bg-primary-dark px-2 text-emas text-[10px] font-badge tracking-widest">✦</span>
          </div>
          <div className="h-[3px] w-8 bg-primary-dark" />
          <div className="h-[3px] flex-1 bg-emas" />
        </div>
        <div className="max-w-7xl mx-auto px-6 py-10 md:py-14">
          <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr] gap-8 md:gap-12 mb-10 md:mb-12">

            {/* Kolom 1 — Brand */}
            <div>
              <div className="flex items-center gap-4 mb-4">
                <img
                  src="/assets/Logo Makan Lai.jpg"
                  alt="Makan Lai by Rafla"
                  className="h-10 md:h-12 w-auto shrink-0 opacity-90 hover:opacity-100 transition-opacity"
                />
                <div>
                  <p className="font-badge uppercase text-[11px] tracking-widest2 text-canvas font-bold leading-tight">MakanLai</p>
                  <p className="font-badge uppercase text-[9px] tracking-widest text-canvas/40 leading-tight">Rafla · Minang Authentic</p>
                </div>
              </div>
              <p className="text-canvas/55 text-sm font-light leading-relaxed mb-5 text-justify max-w-xs">
                Pelopor masakan Padang fresh-batch pre-order. Melestarikan resep kuno Minangkabau dalam kemasan frozen praktis siap saji untuk semua.
              </p>
              <div className="space-y-2">
                <a
                  href={`https://wa.me/${WA_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-canvas/60 hover:text-emas transition-colors group"
                >
                  <span className="w-4 h-px bg-emas/40 group-hover:bg-emas transition-colors shrink-0"></span>
                  <span className="font-badge text-[10px] tracking-widest uppercase">WhatsApp: 0857-4994-9982</span>
                </a>
                <a
                  href="https://instagram.com/makanlai.rafla"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-canvas/60 hover:text-emas transition-colors group"
                >
                  <span className="w-4 h-px bg-emas/40 group-hover:bg-emas transition-colors shrink-0"></span>
                  <span className="font-badge text-[10px] tracking-widest uppercase">Instagram: @makanlai.rafla</span>
                </a>
              </div>
            </div>

            {/* Kolom 2 — Menu */}
            <div>
              <p className="font-badge uppercase text-[10px] tracking-widest2 text-emas font-bold mb-4">Menu Andalan</p>
              <ul className="space-y-2 mb-6">
                {menus.map((m) => (
                  <li key={m.id}>
                    <a
                      href="#katalog"
                      className="text-canvas/55 hover:text-canvas text-xs font-light leading-relaxed transition-colors flex items-center gap-2 group"
                    >
                      <span className="w-2 h-px bg-emas/30 group-hover:bg-emas/70 transition-colors shrink-0"></span>
                      {m.name}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="font-badge uppercase text-[10px] tracking-widest2 text-emas/60 font-bold mb-3">Ricebox Siap Santap</p>
              <ul className="space-y-2">
                {riceboxes.map((r) => (
                  <li key={r.id}>
                    <a
                      href="#katalog"
                      className="text-canvas/55 hover:text-canvas text-xs font-light leading-relaxed transition-colors flex items-center gap-2 group"
                    >
                      <span className="w-2 h-px bg-emas/30 group-hover:bg-emas/70 transition-colors shrink-0"></span>
                      {r.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Kolom 3 — Navigasi */}
            <div>
              <p className="font-badge uppercase text-[10px] tracking-widest2 text-emas font-bold mb-4">Navigasi</p>
              <ul className="space-y-2">
                {[
                  { label: 'Menu', href: '#katalog' },
                  { label: 'Saran Saji', href: '#panduan' },
                  { label: 'Garansi Pengiriman', href: '#logistik' },
                  { label: 'FAQ', href: '#faq' },
                ].map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-canvas/55 hover:text-canvas text-xs font-light leading-relaxed transition-colors flex items-center gap-2 group"
                    >
                      <span className="w-2 h-px bg-emas/30 group-hover:bg-emas/70 transition-colors shrink-0"></span>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-emas/10 pt-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-2">
            <div className="flex items-center gap-3">
              <img
                src="/assets/Logo Makan Lai.jpg"
                alt="MakanLai Rafla"
                className="h-6 w-auto mix-blend-luminosity opacity-60 hover:opacity-90 transition-opacity"
              />
              <p className="text-canvas/30 text-xs font-badge tracking-widest uppercase">
                &copy; {new Date().getFullYear()} Makan Lai by Rafla. All rights reserved.
              </p>
            </div>
            <p className="text-canvas/20 text-[10px] font-badge tracking-widest uppercase">
              Bring you authentic taste of Padang cuisine
            </p>
          </div>
        </div>
      </footer>

      {/* Lightbox overlay */}
      {lightboxSrc && (
        <div
          className="fixed inset-0 z-[200] bg-black/85 flex items-center justify-center p-4 md:p-8"
          onClick={() => setLightboxSrc(null)}
        >
          <button
            className="absolute top-4 right-4 text-white/70 hover:text-white transition-colors p-2"
            onClick={() => setLightboxSrc(null)}
            aria-label="Tutup"
          >
            <X size={28} />
          </button>
          <img
            src={lightboxSrc}
            alt="Gambar panduan penyajian"
            className="max-h-[88vh] max-w-[92vw] object-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      {/* Mobile Dock */}
      <ElevatedScarcityDock totalStock={totalStock} />

      {/* Desktop Floating WA */}
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="hidden md:flex fixed bottom-8 right-8 bg-emas text-primary-dark p-4 rounded-full shadow-2xl hover:scale-110 transition-transform z-50 items-center justify-center border-2 border-canvas"
        title="Pesan via WhatsApp"
      >
        <MessageCircle size={28} />
      </a>
    </div>
  )
}

export default App
