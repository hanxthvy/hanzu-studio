// Semua teks, harga, dan kontak ada di sini. Ubah di satu tempat, seluruh halaman ikut.
// GANTI whatsapp dan email sebelum dipakai. Format whatsapp: kode negara tanpa tanda + atau spasi.

export type Studio = {
  name: string
  whatsapp: string
  email: string
  city: string
  hours: string
  reply: string
}

export type Service = {
  name: string
  desc: string
  price: string
  suffix?: string
  message: string
}

export type Plan = {
  name: string
  for: string
  price: string
  duration: string
  featured?: boolean
  features: string[]
}

export type Step = {
  name: string
  text: string
}

export type FaqItem = {
  q: string
  a: string
}

export type Project = {
  name: string
  type: string
  year: string
  url: string
}

export const studio: Studio = {
  name: 'Hanzu Studio',
  whatsapp: '6281234567890',
  email: 'halo@hanzustudio.id',
  city: 'Jakarta, kerja remote ke seluruh Indonesia',
  hours: 'Senin sampai Jumat, 09.00 sampai 18.00 WIB',
  reply: 'Balasan di hari kerja, biasanya di bawah 3 jam.',
}

export const waLink = (text: string): string =>
  `https://wa.me/${studio.whatsapp}?text=${encodeURIComponent(text)}`

export const hero = {
  eyebrow: 'Jasa pembuatan website',
  headline: ['Bangun kepercayaan,', 'mulai dari website.'],
  lead: 'Dari menyusun tampilan sampai website siap dipakai, saya bantu bisnismu punya tempat online yang bisa diandalkan.',
  primary: { label: 'Konsultasikan kebutuhanmu', message: 'Halo, saya mau tanya soal pembuatan website.' },
  secondary: { label: 'Lihat pilihan paket', href: '#paket' },
  facts: [
    { label: 'Cocok untuk', value: 'UMKM, toko, jasa' },
    { label: 'Waktu kerja', value: '7 sampai 28 hari' },
    { label: 'Mulai dari', value: 'Rp1.500.000' },
    { label: 'Garansi bug', value: '30 sampai 60 hari' },
  ],
  foot: 'Penawaran tertulis sebelum mulai. Harga tidak berubah di tengah jalan.',
}

export const manifesto = {
  eyebrow: 'Prinsip',
  lead: 'Website bukan brosur yang selesai begitu diunggah.',
  body: [
    'Ia harus bisa kamu perbarui sendiri, tetap terbaca di layar kecil, dan tidak runtuh saat ramai dikunjungi.',
    'Itu standar kerja saya, bukan tambahan berbayar.',
  ],
}

export const services = {
  eyebrow: 'Layanan',
  title: 'Yang bisa saya kerjakan',
  note: 'Harga adalah titik awal. Ruang lingkup yang lebih besar dihitung terpisah dan disepakati sebelum mulai.',
  items: [
    {
      name: 'Website profil usaha',
      desc: 'Untuk perusahaan, klinik, firma hukum, dan jasa profesional yang butuh wajah resmi di internet.',
      price: 'Rp1.900.000',
      message: 'Halo, saya butuh website profil usaha.',
    },
    {
      name: 'Toko online',
      desc: 'Katalog produk, keranjang, pembayaran, dan perhitungan ongkir otomatis.',
      price: 'Rp7.500.000',
      message: 'Halo, saya butuh toko online.',
    },
    {
      name: 'Landing page kampanye',
      desc: 'Satu halaman fokus untuk iklan, peluncuran produk, atau pendaftaran acara.',
      price: 'Rp1.500.000',
      message: 'Halo, saya butuh landing page untuk kampanye.',
    },
    {
      name: 'Sistem internal',
      desc: 'Dashboard, pencatatan, dan alur kerja yang menggantikan tumpukan spreadsheet.',
      price: 'Rp5.000.000',
      message: 'Halo, saya butuh sistem internal.',
    },
    {
      name: 'Perawatan bulanan',
      desc: 'Pembaruan, cadangan data, pemantauan, dan perbaikan kecil tiap bulan.',
      price: 'Rp250.000',
      suffix: '/bulan',
      message: 'Halo, saya mau tanya soal perawatan website bulanan.',
    },
  ] satisfies Service[],
}

export const plans = {
  eyebrow: 'Paket',
  title: 'Paket',
  note: 'Semua paket memakai desain custom. Tidak ada tema jadi yang dipakai ulang.',
  doubt: 'Belum yakin paket mana yang cocok? Kita bahas dulu, tanpa biaya.',
  compare: [
    { label: 'Harga', values: ['Rp1.900.000', 'Rp3.900.000', 'Rp7.500.000'], strong: true },
    { label: 'Waktu pengerjaan', values: ['7 sampai 10 hari', '14 sampai 18 hari', '21 sampai 28 hari'] },
    { label: 'Ukuran', values: ['1 halaman panjang', 'Sampai 6 halaman', 'Katalog dan halaman toko'] },
    { label: 'Ubah isi sendiri lewat panel', values: ['Tidak', 'Ya', 'Ya'] },
    { label: 'Blog atau artikel', values: ['Tidak', 'Ya', 'Ya'] },
    { label: 'Pembayaran dan ongkir otomatis', values: ['Tidak', 'Tidak', 'Ya'] },
    { label: 'Putaran revisi', values: ['2 kali', '3 kali', '3 kali'] },
    { label: 'Garansi bug', values: ['30 hari', '60 hari', '60 hari'] },
    { label: 'Latihan pemakaian', values: ['Panduan tertulis', '1 jam', '1,5 jam'] },
  ],

  common: [
    'Domain .com selama 1 tahun',
    'Hosting dan SSL selama 1 tahun',
    'Kode sumber menjadi milikmu',
    'Pembayaran dua termin, 50 persen di awal',
  ],
  items: [
    {
      name: 'Hadir Online',
      for: 'Satu halaman, untuk usaha yang baru mulai serius.',
      price: 'Rp1.900.000',
      duration: '7 sampai 10 hari',
      features: [
        'Satu halaman panjang, 5 bagian',
        'Desain custom mengikuti warna dan logo',
        'Formulir kontak langsung ke WhatsApp',
        'Optimasi dasar untuk pencarian Google',
        '2 putaran revisi',
        'Garansi bug 30 hari',
      ],
    },
    {
      name: 'Bangun Bisnis',
      for: 'Beberapa halaman, kamu bisa mengubah isi sendiri.',
      price: 'Rp3.900.000',
      duration: '14 sampai 18 hari',
      featured: true,
      features: [
        'Sampai 6 halaman',
        'Panel admin untuk mengubah teks dan gambar',
        'Blog atau halaman artikel',
        'Galeri, halaman layanan, dan profil tim',
        'Integrasi Google Maps dan Analytics',
        '3 putaran revisi, garansi bug 60 hari',
        'Latihan penggunaan panel, 1 jam',
      ],
    },
    {
      name: 'Jual Online',
      for: 'Jualan online dengan pembayaran dan ongkir otomatis.',
      price: 'Rp7.500.000',
      duration: '21 sampai 28 hari',
      features: [
        'Katalog produk, kategori, dan pencarian',
        'Keranjang dan proses checkout',
        'Pembayaran lewat Midtrans atau Xendit',
        'Perhitungan ongkir otomatis',
        'Panel pesanan dan stok',
        '3 putaran revisi, garansi bug 60 hari',
        'Latihan penggunaan panel, 1,5 jam',
      ],
    },
  ] satisfies Plan[],
}

export const process = {
  eyebrow: 'Proses',
  title: 'Cara kerjanya',
  note: 'Kamu tahu posisi pekerjaan setiap hari, tanpa harus bertanya.',
  steps: [
    {
      name: 'Konsultasi',
      text: 'Kita bicara soal usaha, pesaing, dan apa yang sebenarnya perlu ada. Hasilnya satu penawaran tertulis berisi ruang lingkup, harga, dan tanggal selesai.',
    },
    {
      name: 'Desain',
      text: 'Saya kirim rancangan halaman utama untuk kamu nilai. Revisi dilakukan di tahap ini, saat perubahan masih murah.',
    },
    {
      name: 'Pembangunan',
      text: 'Desain dijadikan website sungguhan, diisi konten asli, diuji di ponsel dan desktop, lalu diperiksa kecepatannya.',
    },
    {
      name: 'Serah terima',
      text: 'Website naik ke domainmu, kamu dapat akses penuh dan latihan singkat. Setelah itu masuk masa garansi.',
    },
  ] satisfies Step[],
}

export const faq = {
  eyebrow: 'Tanya jawab',
  title: 'Sebelum mulai, biasanya ini yang ditanya',
  note: 'Masih ada yang ingin kamu pastikan? Berikut beberapa hal yang paling sering ditanyakan.',
  items: [
    {
      q: 'Berapa lama pengerjaan sebenarnya?',
      a: 'Untuk satu halaman biasanya 7 sampai 10 hari kerja. Untuk toko online 3 sampai 4 minggu. Yang paling sering memperlambat bukan pembangunannya, tapi menunggu materi dari klien berupa teks, foto, dan logo.',
    },
    {
      q: 'Apakah saya bisa mengubah isi website sendiri?',
      a: 'Bisa. Untuk paket Bisnis dan Toko saya pasang panel admin sederhana. Kamu bisa mengganti teks, foto, dan menambah produk tanpa menyentuh kode. Kalau mau ubah tata letak, itu masuk pekerjaan terpisah.',
    },
    {
      q: 'Bagaimana pembayarannya?',
      a: 'Dua termin. Setengah di awal sebagai tanda jadi, setengah lagi saat website siap diluncurkan. Transfer bank atau QRIS.',
    },
    {
      q: 'Saya sudah punya domain dan hosting, apakah bisa dipakai?',
      a: 'Bisa, dan biayanya jadi lebih ringan. Kirim detail aksesnya saat konsultasi, saya periksa dulu apakah cukup untuk kebutuhanmu.',
    },
    {
      q: 'Pakai teknologi apa?',
      a: 'Untuk website yang butuh cepat dan rapi, saya pakai React dengan Vite atau Next.js. Kalau kamu ingin mengelola isi sendiri lewat panel yang familier, WordPress jadi pilihan yang masuk akal. Keputusan diambil setelah tahu kebutuhanmu, bukan sebelum.',
    },
    {
      q: 'Kalau butuh perubahan setelah masa garansi?',
      a: 'Perbaikan kecil di luar garansi dihitung per jam. Untuk perubahan rutin, paket perawatan bulanan lebih hemat.',
    },
  ] satisfies FaqItem[],
}

export const contact = {
  eyebrow: 'Kontak',
  title: ['Ceritakan usahamu.', 'Saya balas dengan angka.'],
  lead: 'Dua paragraf sudah cukup: usahamu bergerak di bidang apa, dan website seperti apa yang kamu bayangkan. Dari situ saya kirim perkiraan biaya dan waktu.',
  cta: { label: 'Chat lewat WhatsApp', message: 'Halo, saya mau konsultasi pembuatan website. Usaha saya:' },
  second: { label: 'Kirim email', href: `mailto:${studio.email}` },
}


export const proof = {
  eyebrow: 'Bukti',
  title: 'Bukan cuma klaim di halaman ini',
  lead: 'Salah satu yang sudah jalan: HydraScript, dokumentasi untuk framework yang saya tulis sendiri. Situs statis, dibangun dengan cara yang sama seperti yang saya tawarkan di sini.',
  shots: [
    { src: '/contoh/hydrascript.png', label: 'hydrascript, tampilan desktop', year: '2026' },
    { src: '/contoh/hydrascript-ponsel.png', label: 'hydrascript, tampilan ponsel', year: '2026' },
  ],
  note: 'Screenshot diambil langsung dari situsnya, bukan gambar tempelan.',
}

// Diisi setelah ada proyek nyata. Selama kosong, bagiannya tidak ditampilkan.
export const projects: Project[] = []
// contoh isi:
// { name: 'Klinik Sehat Bersama', type: 'Website profil', year: '2026', url: 'https://...' }
