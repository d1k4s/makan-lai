# Makan Lai by Rafla — Raso Minang Sampai Ka Rumah

> **Modern Pre-Order E-Commerce & Direct-to-Consumer (D2C) Culinary Platform**  
> Menggabungkan tradisi kuliner otentik Minangkabau dengan performa tinggi frontend modern dan konversi transaksi via conversational commerce (WhatsApp API).

---

## 📌 Ikhtisar Proyek

**Makan Lai by Rafla** adalah platform web landing page & sistem pre-order (PO) batch untuk produk kuliner beku (*cold-chain ready*) khas Minang (Rendang Hitam Tradisional, Dendeng Batokok Lado Sirah, Dendeng Lado Ijo, dan Paru Lado Ijo).

Dibangun dengan fokus pada:
- **Kecepatan & Performa**: Arsitektur SPA berbasis Vite + React 19 + TypeScript.
- **Konversi Penjualan Tinggi (CRO)**: Penerapan *scarcity indicator*, *social proofing*, serta kalkulasi varian porsi dinamis.
- **Direct-to-WhatsApp Checkout**: Automasi *dynamic pre-filled message* untuk alur belanja instan tanpa friksi registrasi rumit.

---

## 🚀 Fitur Utama

- **Taktil 3D Card & Portion Selector**: Interaksi kartu menu responsif dengan efek kemiringan 3D (*mouse-tracking transform*) dan pemilihan berat (250g / 500g) dengan kalkulasi harga seketika.
- **Elevated Scarcity Dock**: Komponen sticky dock (mobile & desktop) yang menampilkan kuota stok batch aktif secara transparan untuk memicu urgensi pembelian.
- **Cold Chain Logistics Section**: Edukasi interaktif alur keamanan pangan (*vacuum-sealed*, *ice gel pack*, dan ekspedisi chiller/freezer).
- **Lightbox Visual Gallery**: Pratinjau detail estetika produk resolusi tinggi dengan navigasi modal.
- **Environment Isolation**: Konfigurasi parameter bisnis (nomor transaksi, URL) terisolasi penuh melalui environment variables (`.env`).

---

## 🛠️ Tech Stack

- **Frontend Core**: [React 19](https://react.dev/), [TypeScript](https://www.typescriptlang.org/)
- **Bundler & Tooling**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Motion & Interaction**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Deployment**: [Vercel](https://vercel.com/)

---

## 📁 Struktur Direktori

```text
makan-lai/
├── public/                 # Static assets (gambar menu, packaging, logo)
├── src/
│   ├── components/         # Reusable UI components (MenuCard, FAQ, Dock, Button, etc.)
│   ├── data/               # Data store & logic kalkulasi menu (db.ts)
│   ├── types/              # TypeScript interface & type definitions
│   ├── App.tsx             # Main page layout & section composition
│   ├── main.tsx            # Entry point
│   ├── index.css           # Tailwind CSS directives & global typography
│   └── vite-env.d.ts       # Environment variable typing definitions
├── .env.example            # Template environment variables publik
├── index.html              # HTML shell & SEO meta tags
├── package.json            # Project dependencies & scripts
├── tsconfig.json           # TypeScript configuration
└── vite.config.ts          # Vite configuration
```

---

## ⚙️ Panduan Menjalankan Proyek

### 1. Klon Repositori
```bash
git clone https://github.com/d1k4s/makan-lai.git
cd makan-lai
```

### 2. Konfigurasi Environment Variables
Salin berkas `.env.example` menjadi `.env`:
```bash
cp .env.example .env
```
Sesuaikan nomor WhatsApp operasional pada `.env`:
```env
VITE_WA_NUMBER=6281234567890
```

### 3. Instal Dependensi
```bash
npm install
```

### 4. Jalankan Development Server
```bash
npm run dev
```
Akses di browser melalui `http://localhost:5173`.

### 5. Build untuk Produksi
```bash
npm run build
```
Hasil build teroptimasi akan berada di folder `dist/`.

---

## 🔒 Keamanan & Praktik Terbaik

- **Zero Hardcoded Secrets**: Nomor telepon transaksi maupun data sensitif diisolasi ke environment variable dan tidak terpapar di repositori publik.
- **Strict Typing**: Menjamin keandalan data menu, varian, dan kalkulasi harga menggunakan TypeScript static analysis.
- **Modern Git Hygiene**: Mengabaikan build artifacts dan cache lokal melalui `.gitignore` yang terstandarisasi.

---

## 📄 Lisensi

Distributed under the MIT License.
