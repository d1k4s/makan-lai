import { MenuCard } from './components/MenuCard';
import { ScrollReveal } from './components/ScrollReveal';
import { ElevatedScarcityDock } from './components/ElevatedScarcityDock';
import { FAQ } from './components/FAQ';
import { menus, riceboxes, faqs, WA_NUMBER } from './data/db';
import { MessageCircle, Star } from 'lucide-react';

function App() {
  const totalStock = menus.reduce((acc, curr) => acc + curr.stockLeft, 0) + riceboxes.reduce((acc, curr) => acc + curr.stockLeft, 0);
  const waUrl = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent("Halo MakanLai Rafla! Saya ingin ikut PO Batch berjalan. Mohon info menu & sisa slotnya ya.")}`;

  return (
    <div className="min-h-screen bg-canvas font-sans pb-28 md:pb-0 text-text-main selection:bg-emas selection:text-primary-dark">
      
      {/* 1. Header: Announcement Bar & Site Header */}
      <div className="w-full bg-primary-dark text-canvas border-b border-emas py-2 text-center">
        <span className="font-badge uppercase text-[10px] tracking-widest2 font-bold animate-pulse">
          ✦ Pengiriman Cold Chain ke Seluruh Indonesia ✦
        </span>
      </div>

      <header className="bg-canvas border-b border-primary/20 sticky top-0 z-50">
        <div className="w-full max-w-7xl mx-auto px-6 flex justify-between items-center h-20">
          <div className="flex-1 hidden md:flex items-center gap-8 font-badge uppercase text-[10px] tracking-widest2 font-bold text-primary-dark">
            <a href="#cerita" className="hover:text-emas transition-colors">Filosofi</a>
            <a href="#katalog" className="hover:text-emas transition-colors">Katalog</a>
          </div>
          
          <div className="flex-1 flex justify-center">
            <img src="/assets/Logo Makan Lai.jpg" alt="MakanLai Rafla" className="h-12 w-auto mix-blend-multiply" />
          </div>

          <div className="flex-1 hidden md:flex items-center justify-end font-badge uppercase text-[10px] tracking-widest2 font-bold text-primary-dark">
            <a href="#logistik" className="hover:text-emas transition-colors mr-8">Logistik</a>
            <a href="#faq" className="hover:text-emas transition-colors">FAQ</a>
          </div>
        </div>
      </header>

      {/* 2. Hero Section: Pengantar Utama (No red overlay) */}
      <section className="relative w-full min-h-[85vh] bg-canvas overflow-hidden flex flex-col justify-center border-b border-primary/20">
        {/* Giant Watermark Logo */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] opacity-5 mix-blend-multiply pointer-events-none">
          <img src="/assets/Logo Makan Lai.jpg" alt="" className="w-full h-auto object-cover blur-sm" />
        </div>

        <div className="w-full max-w-7xl mx-auto px-6 grid md:grid-cols-12 gap-8 relative z-10 items-center">
          
          <div className="md:col-span-7 pt-12 md:pt-0">
            <ScrollReveal>
              <div className="font-badge uppercase text-xs tracking-widest2 text-emas font-bold mb-6 flex items-center gap-4">
                <span className="w-12 h-px bg-emas"></span> Batch Berjalan
              </div>
              <h1 className="font-serif text-6xl md:text-[6.5rem] lg:text-[7.5rem] font-bold leading-[0.9] text-primary-dark tracking-tighter mix-blend-multiply">
                RASO <br /> MINANG.
              </h1>
              <p className="font-serif text-2xl md:text-3xl text-primary mt-6 italic font-light tracking-wide">
                Sampai ka rumah.
              </p>
              
              <div className="mt-12 max-w-md">
                <p className="text-base text-text-main/80 leading-relaxed font-light border-l border-primary/20 pl-6">
                  Dendeng Batokok & Rendang Mintuo. Dimasak segar per siklus PO, dikirim beku ke seluruh Indonesia.
                </p>
              </div>
            </ScrollReveal>
          </div>

          <div className="md:col-span-5 relative mt-12 md:mt-0">
            <ScrollReveal delay={0.2}>
              <div className="relative w-full aspect-[4/5] overflow-hidden bg-canvas border border-primary/10 p-2 shadow-2xl">
                {/* Natural Color Image */}
                <img src="/assets/katalog/Rendang Black.JPG" alt="Rendang" className="w-full h-full object-cover transition-all duration-700 hover:scale-105" />
                
                <div className="absolute bottom-2 left-2 right-2 bg-canvas/95 backdrop-blur-md p-6 border-t border-emas/30">
                  <div className="flex justify-between items-end mb-4">
                    <div>
                      <p className="font-badge uppercase text-[10px] tracking-widest text-primary mb-1">Status Dapur</p>
                      <p className="font-serif text-2xl text-primary-dark">Kuota Terbatas</p>
                    </div>
                    <p className="font-sans font-bold text-3xl text-emas">{totalStock}<span className="text-sm font-light text-primary-dark/70">pax</span></p>
                  </div>
                  <div className="w-full bg-primary/10 h-1 mt-2">
                    <div className="bg-emas h-full" style={{ width: `${(totalStock / 100) * 100}%` }}></div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 3. Value Props (Apo Itu MakanLai) */}
      <section id="cerita" className="w-full bg-canvas border-b border-primary/20">
        <div className="grid md:grid-cols-2 max-w-7xl mx-auto">
          <div className="p-12 md:p-24 border-b md:border-b-0 md:border-r border-primary/20 flex flex-col justify-center">
            <ScrollReveal>
              <h2 className="font-serif text-5xl md:text-6xl font-bold text-primary-dark mb-8 leading-[1.1] tracking-tight">Bukan<br/>Makanan<br/>Beku Biasa.</h2>
              <p className="text-lg text-text-main/80 leading-relaxed font-light">
                Kami tidak memproduksi masal atau menimbun stok. Setiap porsi menuntut waktu, dedikasi, dan bumbu pusaka yang dimasak hingga tanak. Begitu matang, langsung masuk proses *blast freeze* untuk mengunci kesegaran alami.
              </p>
            </ScrollReveal>
          </div>
          <div className="grid grid-cols-2 grid-rows-2">
            {[
              { num: '01', title: 'Warisan', desc: 'Resep asli turun-temurun.' },
              { num: '02', title: 'Segar', desc: 'Dimasak sesuai kuota.' },
              { num: '03', title: 'Aman', desc: 'Sistem pengiriman beku.' },
              { num: '04', title: 'Murni', desc: 'Tanpa pengawet buatan.' }
            ].map((item, i) => (
              <ScrollReveal key={i} delay={i * 0.1} className={`p-8 md:p-12 border-primary/20 flex flex-col justify-between ${i === 0 || i === 2 ? 'border-r' : ''} ${i === 0 || i === 1 ? 'border-b' : ''}`}>
                <span className="font-serif text-3xl text-emas/40 font-bold">{item.num}</span>
                <div>
                  <h3 className="font-serif text-2xl text-primary-dark mb-2">{item.title}</h3>
                  <p className="text-sm font-badge tracking-widest text-text-muted uppercase">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Katalog: Menu Catalog & Ricebox Section */}
      <section id="katalog" className="w-full bg-primary-dark pt-24 pb-24 border-b border-emas/20">
        <div className="max-w-7xl mx-auto px-6 mb-16 md:flex justify-between items-end border-b border-emas/20 pb-8">
          <ScrollReveal>
            <h2 className="font-serif text-5xl md:text-7xl font-bold text-canvas tracking-tighter">Menu<br/><span className="text-emas">Batch Ini.</span></h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p className="text-canvas/60 max-w-xs text-sm font-light leading-relaxed mt-6 md:mt-0">
              Pilih gramasi sesuai kebutuhan Anda. Stok otomatis terpotong saat pesanan terkonfirmasi.
            </p>
          </ScrollReveal>
        </div>

        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12 mb-24">
          {menus.map((menu, idx) => (
            <ScrollReveal key={menu.id} delay={idx * 0.1}>
              <MenuCard menu={menu} />
            </ScrollReveal>
          ))}
        </div>

        {/* Ricebox Section */}
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="font-badge uppercase text-xs tracking-widest2 text-emas font-bold mb-8 flex items-center gap-4">
              <span className="w-12 h-px bg-emas"></span> Praktis & Mengenyangkan
            </div>
            <h3 className="font-serif text-4xl md:text-5xl font-bold text-canvas mb-12">Seri Ricebox.</h3>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-12">
            {riceboxes.map((rb, idx) => (
              <ScrollReveal key={rb.id} delay={idx * 0.1}>
                <MenuCard menu={rb} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Logistik: Packaging & Cold Chain Trust (Natural colors) */}
      <section id="logistik" className="w-full bg-canvas border-b border-primary/20">
        <div className="grid md:grid-cols-2 max-w-7xl mx-auto">
          <div className="relative aspect-square md:aspect-auto md:h-full border-b md:border-b-0 md:border-r border-primary/20 overflow-hidden p-8">
            <div className="w-full h-full bg-canvas border border-primary/10 shadow-xl overflow-hidden p-2">
               <img src="/assets/kemasan/Stiker Rendang.jpeg" alt="Kemasan Vacuum" className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" />
            </div>
          </div>
          <div className="p-12 md:p-24 flex flex-col justify-center">
            <ScrollReveal>
              <span className="font-badge uppercase text-[10px] tracking-widest2 text-emas font-bold mb-6 block">Infrastruktur Dingin</span>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary-dark mb-8 leading-tight tracking-tight">Menolak Basi di Jalan.</h2>
              <p className="text-text-main/80 text-lg leading-relaxed mb-8 font-light">
                Daging divakum kedap udara, dibungkus ekstra styrofoam tertutup rapat, dan dibekali ice gel pack beku. Didukung oleh sistem pengiriman *cold chain* terpercaya yang menjaga suhu tetap dingin hingga sampai ke pintu rumah Anda.
              </p>
              <div className="flex gap-4">
                 <img src="/assets/kemasan/Thinwall.JPG" className="w-24 h-24 object-cover border border-primary/20" alt="Kemasan" />
                 <img src="/assets/kemasan/Stiker Dendeng.PNG" className="w-24 h-24 object-cover border border-primary/20" alt="Kemasan" />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 6. Sosial: Reviews Section */}
      <section className="w-full bg-canvas border-b border-primary/20 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary-dark mb-16 text-center">Kata Mereka.</h2>
          </ScrollReveal>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { text: "Rendangnya luar biasa empuk. Bumbunya hitam legam persis buatan nenek saya di kampung.", name: "Budi Santoso", loc: "Jakarta" },
              { text: "Dendeng batokoknya juara! Tetap renyah walau sudah dikirim jauh. Pengemasan sangat aman.", name: "Sari Dewi", loc: "Bandung" },
              { text: "Paru lado ijonya nagih banget. Pedasnya pas dan porsinya memuaskan. Langganan tiap buka PO.", name: "Andi Wijaya", loc: "Surabaya" }
            ].map((rev, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="p-8 border border-primary/10 bg-white shadow-sm flex flex-col h-full">
                  <div className="flex gap-1 text-emas mb-6">
                    {[...Array(5)].map((_, j) => <Star key={j} size={16} fill="currentColor" />)}
                  </div>
                  <p className="text-text-main/80 italic font-serif text-lg leading-relaxed mb-8 flex-grow">"{rev.text}"</p>
                  <div className="border-t border-primary/10 pt-4">
                    <p className="font-bold text-primary-dark font-sans">{rev.name}</p>
                    <p className="text-xs font-badge tracking-widest text-text-muted uppercase">{rev.loc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Informasi: FAQ Accordion */}
      <section id="faq" className="w-full bg-canvas border-b border-primary/20 py-24">
        <div className="max-w-4xl mx-auto px-6">
          <ScrollReveal>
            <div className="font-badge uppercase text-xs tracking-widest2 text-emas font-bold mb-6 text-center">
              Pertanyaan Umum
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary-dark mb-16 text-center">Informasi Penting.</h2>
          </ScrollReveal>
          
          <ScrollReveal delay={0.2}>
            <FAQ data={faqs} />
          </ScrollReveal>
        </div>
      </section>

      {/* 8. Footer: Final CTA & Site Footer */}
      <section className="w-full bg-primary-dark text-canvas py-32 border-b border-emas/30 text-center">
        <div className="max-w-4xl mx-auto px-6">
          <ScrollReveal>
            <h2 className="font-serif text-5xl md:text-7xl font-bold mb-8 leading-tight tracking-tighter">Jangan Sampai<br/>Kehabisan.</h2>
            <p className="text-lg md:text-xl text-canvas/70 font-light mb-12 max-w-2xl mx-auto">
              Slot PO batch ini semakin menipis. Amankan porsi Anda sekarang sebelum dapur kami tutup buku.
            </p>
            <a 
              href={waUrl}
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-4 bg-emas text-primary-dark px-10 py-5 font-badge font-bold text-sm uppercase tracking-widest2 hover:bg-canvas transition-colors shadow-2xl"
            >
              <span>Pesan Sekarang via WhatsApp</span>
              <MessageCircle size={20} />
            </a>
          </ScrollReveal>
        </div>
      </section>

      <footer className="w-full bg-canvas py-20 text-center overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 flex flex-col items-center">
          <img src="/assets/Logo Makan Lai.jpg" alt="MakanLai Rafla" className="h-20 md:h-28 mb-10 mix-blend-multiply hover:scale-105 transition-transform duration-700" />
          <p className="text-text-muted text-xs font-badge tracking-widest2 uppercase mb-4">Raso Minang, Sampai ka Rumah</p>
          <p className="text-xs text-text-muted/40 uppercase tracking-widest font-sans">
            &copy; {new Date().getFullYear()} MakanLai Rafla. Tradisi Minangkabau.
          </p>
        </div>
      </footer>

      {/* 9. Overlay: Floating Whatsapp (Desktop) & Elevated Scarcity Dock (Mobile) */}
      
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