import "./style.css";
import { createIcons, icons } from "lucide";

interface ProgramItem {
  id: number;
  title: string;
  desc: string;
  detail: string;
  cardBg: string;
}
interface NewsItem {
  id: number;
  category: string;
  date: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
}
interface SpmbApplicant {
  id: string;
  childName: string;
  birthDate: string;
  parentName: string;
  whatsapp: string;
  programChoice: string;
  status: string;
}

const PROGRAMS: ProgramItem[] = [
  {
    id: 1,
    title: "Al-Qur'an & Metode Ummi",
    desc: "Pembelajaran Al-Qur'an yang bertahap, menyenangkan, dan membangun kedekatan dengan nilai-nilai Islam.",
    detail:
      "Program unggulan hafalan dan tahsin Al-Qur'an bersertifikasi Metode Ummi dengan target hafalan Juz 30 dan surah pilihan di SDIT An Najah Islamic School.",
    cardBg: "bg-white",
  },
  {
    id: 2,
    title: "Pembiasaan Akhlak",
    desc: "Pembiasaan harian yang menumbuhkan disiplin, tanggung jawab, kemandirian, dan adab mulia.",
    detail:
      "Integrasi adab Islami dalam keseharian sekolah mulai dari penyambutan pagi, shalat dhuha & dzuhur berjamaah, hingga budaya antre.",
    cardBg: "bg-[#F7F3EB]",
  },
  {
    id: 3,
    title: "Literasi & Numerasi",
    desc: "Fondasi berpikir, membaca, menulis, dan berhitung melalui pembelajaran aktif dan kontekstual.",
    detail:
      "Pendekatan Kurikulum Merdeka terpadu yang mengasah nalar kritis, pemahaman bacaan, dan pemecahan masalah matematika sehari-hari.",
    cardBg: "bg-[#ECF6F0]",
  },
  {
    id: 4,
    title: "Proyek Kreatif Siswa",
    desc: "Proyek bermakna yang melatih kreativitas, kolaborasi, komunikasi, dan keberanian berkarya.",
    detail:
      "Setiap semester siswa merancang karya nyata dan mempresentasikannya di hadapan orang tua dalam acara Pekan Karya dan Pameran Sains.",
    cardBg: "bg-white",
  },
  {
    id: 5,
    title: "Pembelajaran Luar Ruang",
    desc: "Pengalaman belajar langsung dari lingkungan, kegiatan tematik, kepanduan, dan kunjungan edukatif.",
    detail:
      "Kegiatan Pramuka SIT, Kemah Kepemimpinan, kunjungan edukatif, dan tadabbur alam untuk membentuk fisik tangguh.",
    cardBg: "bg-[#F7F3EB]",
  },
  {
    id: 6,
    title: "Kemitraan Orang Tua",
    desc: "Kemitraan hangat antara sekolah dan orang tua untuk mendampingi pertumbuhan setiap anak.",
    detail:
      "Komunikasi rutin wali kelas, seminar pengasuhan anak berkala, dan laporan perkembangan karakter siswa yang transparan.",
    cardBg: "bg-[#ECF6F0]",
  },
];

const DEFAULT_NEWS: NewsItem[] = [
  {
    id: 1,
    category: "Kesiswaan",
    date: "07 Nov 2026",
    title:
      'KEMAH KEPEMIMPINAN KELAS 5 PRAMUKA PENGGALANG "SIAP MEMIMPIN DIRI SENDIRI"',
    excerpt:
      "Bogor, 5–6 November 2026 — SDIT An Najah Islamic School menyelenggarakan kegiatan Kemah Kepemimpinan Kelas 5 Pramuka Penggalang...",
    content:
      "Bogor, 5–6 November 2026 — SDIT An Najah Islamic School sukses menyelenggarakan kegiatan Kemah Kepemimpinan Kelas 5 Pramuka Penggalang dengan mengusung tema 'Siap Memimpin Diri Sendiri'. Kegiatan ini melatih kemandirian, kerja sama regu, serta ketangguhan ibadah di alam terbuka.",
    image:
      "https://images.unsplash.com/photo-1526976668912-1a811878dd37?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    category: "Kesiswaan",
    date: "23 Sep 2025",
    title:
      "Perkemahan Jum'at–Sabtu (Perjumsa) Kelas 5 Pramuka SDIT An Najah Islamic School",
    excerpt:
      '"Disiplin, Mandiri, dan Bertanggung Jawab" Tangerang, 19–20 September 2025 – SDIT An Najah Islamic School kelas 5 sukses menyelenggarakan...',
    content:
      "Tangerang, 19–20 September 2025 – SDIT An Najah Islamic School kelas 5 sukses menyelenggarakan kegiatan Perkemahan Jum'at–Sabtu (Perjumsa) bertema 'Disiplin, Mandiri, dan Bertanggung Jawab' di lingkungan sekolah dengan penuh antusiasme.",
    image:
      "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    category: "Info Sekolah",
    date: "22 Sep 2025",
    title:
      "Pelaksanaan ANBK di SDIT An Najah Islamic School Dapat Apresiasi dari Pengawas Silang",
    excerpt:
      "Hari Senin, 22 September 2025, menjadi hari yang penting bagi SDIT An Najah Islamic School dengan dimulainya pelaksanaan Asesmen...",
    content:
      "Senin, 22 September 2025, pelaksanaan Asesmen Nasional Berbasis Komputer (ANBK) di laboratorium komputer SDIT An Najah Islamic School berjalan lancar dan tertib sehingga mendapat apresiasi langsung dari pengawas silang dinas pendidikan.",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 4,
    category: "Kesiswaan",
    date: "16 Sep 2025",
    title:
      'PERJUMSA (Perkemahan Jumat Sabtu) SDIT An Najah Islamic School Tema: "Disiplin, Mandiri, dan Bertanggung Jawab"',
    excerpt:
      "SDIT An Najah Islamic School sukses menyelenggarakan kegiatan Perjumsa (Perkemahan Jumat Sabtu) Kelas 4 yang berlangsung selama dua hari...",
    content:
      "SDIT An Najah Islamic School sukses menyelenggarakan kegiatan Perjumsa Kelas 4 selama dua hari penuh dengan rangkaian latihan baris-berbaris, pentas seni Islami, dan shalat malam berjamaah.",
    image:
      "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=800&q=80",
  },
];

const HERO_SLIDES = [
  {
    image:
      "https://images.unsplash.com/photo-1526976668912-1a811878dd37?auto=format&fit=crop&w=900&q=80",
    caption:
      "Kemah Kepemimpinan Kelas 5 — Pangkalan SDIT An Najah Islamic School",
  },
  {
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80",
    caption:
      "Pembelajaran Digital & Literasi Aktif di Kelas SDIT An Najah Islamic School",
  },
  {
    image:
      "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=900&q=80",
    caption: "Halaqah Al-Qur'an Metode Ummi & Pembinaan Karakter Islami",
  },
];

const IG_POSTS = [
  "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=500&q=80",
];

const getNews = (): NewsItem[] =>
  JSON.parse(localStorage.getItem("annajah_news") || "null") || DEFAULT_NEWS;
const saveNews = (d: NewsItem[]) =>
  localStorage.setItem("annajah_news", JSON.stringify(d));
const getSpmb = (): SpmbApplicant[] =>
  JSON.parse(localStorage.getItem("annajah_spmb") || "null") || [
    {
      id: "SPMB-2027-001",
      childName: "Muhammad Al-Fatih",
      birthDate: "2020-04-12",
      parentName: "Bapak Ahmad Fauzi",
      whatsapp: "081234567890",
      programChoice: "Reguler Sehari Penuh",
      status: "Terjadwal Observasi",
    },
  ];
const saveSpmb = (d: SpmbApplicant[]) =>
  localStorage.setItem("annajah_spmb", JSON.stringify(d));

let slideIdx = 0;
let isAdmin = sessionStorage.getItem("annajah_auth") === "1";
let viewMode: "public" | "admin" = "public";
let editId: number | null = null;

function render() {
  const root = document.getElementById("root")!;
  if (viewMode === "admin") {
    root.innerHTML = adminHtml();
    bindAdmin();
  } else {
    root.innerHTML = publicHtml();
    bindPublic();
  }
  createIcons({ icons });
}

function publicHtml(): string {
  const news = getNews();
  const s = HERO_SLIDES[slideIdx];
  return `
    <header class="sticky top-0 z-40 bg-cream/95 backdrop-blur border-b border-navyThi/5">
      <div class="max-w-6xl mx-auto px-5 h-20 flex items-center justify-between">
        <a href="#beranda" class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-emeraldThi/10 border border-emeraldThi/20 flex items-center justify-center text-emeraldThi font-extrabold text-xs">AN</div>
          <span class="font-bold text-navyThi text-base sm:text-lg">SDIT An Najah Islamic School</span>
        </a>
        <nav class="hidden md:flex items-center gap-7 text-sm font-semibold text-navyThi/80">
          <a href="#beranda" class="hover:text-emeraldThi">Beranda</a>
          <a href="#program" class="hover:text-emeraldThi">Profil</a>
          <a href="#berita" class="hover:text-emeraldThi">Berita</a>
          <a href="#galeri" class="hover:text-emeraldThi">Galeri</a>
          <button id="goAdmin" class="text-xs px-3 py-1.5 rounded-full border border-navyThi/20 hover:bg-navyThi hover:text-white">Admin</button>
          <button data-spmb class="bg-emeraldThi hover:bg-emerald-800 text-white font-bold px-5 py-2.5 rounded-full">SPMB</button>
        </nav>
        <div class="flex md:hidden gap-2">
          <button id="goAdminMob" class="text-xs px-3 py-2 rounded-full border border-navyThi/20 font-semibold">Admin</button>
          <button data-spmb class="bg-emeraldThi text-white text-xs font-bold px-4 py-2 rounded-full">SPMB</button>
        </div>
      </div>
    </header>

    <section id="beranda" class="relative overflow-hidden pt-10 pb-16 lg:py-20">
      <div class="hidden lg:block absolute top-0 right-0 w-1/2 h-full bg-pastelBlue/70 -skew-x-12 translate-x-24 pointer-events-none"></div>
      <div class="max-w-6xl mx-auto px-5 relative grid lg:grid-cols-12 gap-10 items-center">
        <div class="lg:col-span-6 space-y-6">
          <span class="inline-block bg-white border border-navyThi/10 text-[11px] font-extrabold tracking-widest uppercase px-4 py-1.5 rounded-full">FONDASI &amp; KARAKTER ISLAMI</span>
          <h1 class="text-4xl sm:text-6xl font-extrabold text-navyThi leading-[1.08]">Tumbuh dengan Iman.<br/>Belajar dengan Gembira.</h1>
          <p class="text-navyThi/75 text-base sm:text-lg max-w-lg">Fondasi pendidikan Islam terpadu di SDIT An Najah Islamic School yang menguatkan Al-Qur'an, akhlak, kemandirian, literasi, dan kecintaan belajar.</p>
          <div class="flex flex-wrap gap-3">
            <a href="#program" class="bg-emeraldThi hover:bg-emerald-800 text-white font-bold text-sm px-6 py-3.5 rounded-full">Jelajahi Program &rarr;</a>
            <button data-spmb class="bg-white hover:bg-navyThi hover:text-white text-navyThi border border-navyThi/15 font-bold text-sm px-6 py-3.5 rounded-full">SPMB / Konsultasi &rarr;</button>
          </div>
          <div class="flex flex-wrap gap-5 pt-2 text-xs font-bold text-navyThi/80">
            <span>&bull; Al-Qur'an</span><span>&bull; Akhlak Mulia</span><span>&bull; Prestasi Akademik</span><span>&bull; Kemandirian</span>
          </div>
        </div>
        <div class="lg:col-span-6">
          <div class="relative rounded-2xl overflow-hidden shadow-xl border-4 border-white bg-navyThi aspect-[4/3]">
            <img src="${s.image}" class="w-full h-full object-cover" />
            <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-5 flex items-end justify-between gap-4">
              <p class="text-white text-xs sm:text-sm font-medium">${s.caption}</p>
              <div class="flex gap-1.5">${HERO_SLIDES.map((_, i) => `<button data-sl="${i}" class="h-2 rounded-full ${i === slideIdx ? "w-6 bg-white" : "w-2 bg-white/50"}"></button>`).join("")}</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="program" class="py-16 lg:py-24">
      <div class="max-w-6xl mx-auto px-5">
        <span class="inline-block bg-white border border-emeraldThi/20 text-emeraldThi text-[11px] font-extrabold tracking-widest uppercase px-4 py-1.5 rounded-full">PROGRAM &amp; PENGALAMAN BELAJAR</span>
        <h2 class="mt-4 text-3xl sm:text-5xl font-extrabold text-navyThi max-w-xl">Pengalaman belajar SDIT An Najah Islamic School</h2>
        <p class="mt-3 text-navyThi/70 text-sm sm:text-base max-w-xl">Kurikulum terpadu yang dirancang untuk menumbuhkan kecintaan pada Al-Qur'an, karakter Islami, dan kemampuan akademik abad ke-21.</p>
        <div class="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          ${PROGRAMS.map(
            (p) => `
            <div data-pid="${p.id}" class="cursor-pointer group relative overflow-hidden ${p.cardBg} rounded-3xl p-7 border border-navyThi/10 hover:shadow-md transition">
              <div class="w-10 h-10 rounded-full bg-pastelBlue text-navyThi font-extrabold text-sm flex items-center justify-center">${p.id}</div>
              <h3 class="mt-5 text-lg font-extrabold group-hover:text-emeraldThi">${p.title}</h3>
              <p class="mt-2 text-sm text-navyThi/75">${p.desc}</p>
              <div class="absolute -bottom-5 -right-5 w-16 h-16 rounded-full bg-[#DCE9B8]/70"></div>
            </div>
          `,
          ).join("")}
        </div>
      </div>
    </section>

    <section class="bg-pastelBlue py-12 border-y border-navyThi/5">
      <div class="max-w-6xl mx-auto px-5 grid grid-cols-2 sm:grid-cols-5 gap-6 text-center">
        <div><div class="text-2xl font-extrabold">Al-Qur'an</div><div class="text-xs text-navyThi/65 mt-1">Fondasi Karakter</div></div>
        <div><div class="text-2xl font-extrabold">Akademik</div><div class="text-xs text-navyThi/65 mt-1">Pertumbuhan Kompetensi</div></div>
        <div><div class="text-2xl font-extrabold">Masa Depan</div><div class="text-xs text-navyThi/65 mt-1">Keterampilan &amp; Literasi</div></div>
        <div><div class="text-2xl font-extrabold">Kepemimpinan</div><div class="text-xs text-navyThi/65 mt-1">Kemandirian Siswa</div></div>
        <div class="col-span-2 sm:col-span-1"><div class="text-2xl font-extrabold">Komunitas</div><div class="text-xs text-navyThi/65 mt-1">Kemitraan Orang Tua</div></div>
      </div>
    </section>

    <section id="berita" class="bg-white py-16 lg:py-24">
      <div class="max-w-6xl mx-auto px-5">
        <div class="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span class="inline-block bg-cream border border-navyThi/10 text-[11px] font-extrabold tracking-widest uppercase px-4 py-1.5 rounded-full">KABAR DARI SDIT AN NAJAH ISLAMIC SCHOOL</span>
            <h2 class="mt-4 text-3xl sm:text-5xl font-extrabold">Berita dan cerita terbaru</h2>
          </div>
          <button id="openSearch" class="border border-navyThi/20 hover:bg-navyThi hover:text-white text-xs font-extrabold uppercase px-5 py-3 rounded-full">SEMUA BERITA &rarr;</button>
        </div>
        <div class="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          ${news
            .map(
              (n) => `
            <article data-nid="${n.id}" class="cursor-pointer group bg-white rounded-2xl border border-navyThi/10 overflow-hidden hover:shadow-lg transition flex flex-col">
              <div class="aspect-[4/3] overflow-hidden"><img src="${n.image}" class="w-full h-full object-cover group-hover:scale-105 transition"/></div>
              <div class="p-5 flex-1">
                <div class="text-xs font-bold text-emeraldThi">${n.category} &bull; ${n.date}</div>
                <h3 class="mt-2 font-extrabold text-sm line-clamp-3 group-hover:text-emeraldThi">${n.title}</h3>
                <p class="mt-2 text-xs text-navyThi/70 line-clamp-3">${n.excerpt}</p>
              </div>
            </article>
          `,
            )
            .join("")}
        </div>
      </div>
    </section>

    <section id="galeri" class="bg-pastelPink py-16 lg:py-20">
      <div class="max-w-6xl mx-auto px-5">
        <div class="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span class="bg-white text-[11px] font-extrabold tracking-widest uppercase px-4 py-1.5 rounded-full">IKUTI KESEHARIAN KAMI</span>
            <h2 class="mt-3 text-3xl sm:text-5xl font-extrabold">Instagram @sditannajah</h2>
            <p class="mt-2 text-sm text-navyThi/70">Kegiatan, cerita, prestasi, dan momen kecil penuh makna dari keluarga besar SDIT An Najah Islamic School.</p>
          </div>
          <a href="https://instagram.com" target="_blank" class="bg-emeraldThi text-white text-xs font-bold px-6 py-3.5 rounded-full">Kunjungi Instagram &rarr;</a>
        </div>
        <div class="mt-8 grid grid-cols-2 sm:grid-cols-5 gap-3">
          ${IG_POSTS.map(
            (img) => `
            <a href="https://instagram.com" target="_blank" class="group relative aspect-[3/4] rounded-xl overflow-hidden bg-navyThi">
              <img src="${img}" class="w-full h-full object-cover group-hover:scale-105 transition"/>
              <div class="absolute inset-0 bg-black/20 flex items-center justify-center"><div class="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center"><i data-lucide="play" class="w-4 h-4 fill-current"></i></div></div>
            </a>
          `,
          ).join("")}
        </div>
        <div class="mt-6 text-center"><a href="https://instagram.com" target="_blank" class="inline-flex items-center gap-2 bg-[#3B82F6] text-white text-xs font-bold px-5 py-2.5 rounded-md"><i data-lucide="instagram" class="w-4 h-4"></i> Ikuti di Instagram</a></div>
      </div>
    </section>

    <section class="bg-white pt-14 pb-16">
      <div class="max-w-6xl mx-auto px-5">
        <div class="bg-slateThi rounded-[28px] p-8 sm:p-12 grid lg:grid-cols-12 gap-8 items-center text-white">
          <div class="lg:col-span-7 space-y-4">
            <span class="inline-block bg-white text-emeraldThi text-[11px] font-extrabold uppercase px-4 py-1.5 rounded-full">PENERIMAAN SISWA BARU</span>
            <h2 class="text-3xl sm:text-5xl font-extrabold">Tumbuh bahagia bersama SDIT An Najah Islamic School</h2>
            <p class="text-white/80 text-sm sm:text-base max-w-lg">Informasi SPMB 2027, program unggulan, berita kegiatan, fasilitas, dan profil lengkap SDIT An Najah Islamic School.</p>
          </div>
          <div class="lg:col-span-5 grid grid-cols-2 gap-3">
            <a href="#program" class="bg-white text-navyThi font-bold text-sm py-4 px-5 rounded-full text-center">Program</a>
            <a href="#beranda" class="bg-white text-navyThi font-bold text-sm py-4 px-5 rounded-full text-center">Beranda</a>
            <button id="openSearch2" class="bg-white text-navyThi font-bold text-sm py-5 px-5 rounded-3xl">Cari Konten</button>
            <button data-spmb class="bg-white text-navyThi font-bold text-sm py-5 px-5 rounded-3xl">Halaman SPMB 2027</button>
          </div>
        </div>
      </div>
    </section>

    <footer class="bg-slateThi border-t-4 border-emeraldThi text-white py-12">
      <div class="max-w-6xl mx-auto px-5">
        <div class="font-bold">SDIT An Najah Islamic School</div>
        <p class="text-white/75 text-sm mt-2">Tumbuh dengan Iman. Belajar dengan Gembira.</p>
        <div class="mt-8 pt-6 border-t border-white/10 flex justify-between text-xs text-white/60">
          <span>&copy; 2026 SDIT An Najah Islamic School. Hak Cipta Dilindungi.</span>
          <button id="goAdminFoot" class="underline hover:text-white">Masuk Pengelola Sekolah</button>
        </div>
      </div>
    </footer>

    <div id="spmbModal" class="hidden fixed inset-0 z-50 bg-black/60 p-4 flex items-center justify-center">
      <div class="bg-white rounded-3xl max-w-lg w-full p-7 relative">
        <button data-close="spmbModal" class="absolute top-5 right-5 font-bold text-lg">&times;</button>
        <span class="bg-emeraldThi/10 text-emeraldThi text-[11px] font-extrabold uppercase px-3 py-1 rounded-full">SPMB 2027</span>
        <h3 class="mt-3 text-2xl font-extrabold">Formulir Pendaftaran &amp; Konsultasi</h3>
        <form id="spmbForm" class="mt-4 space-y-3">
          <input name="childName" required placeholder="Nama Lengkap Calon Siswa" class="w-full rounded-xl border px-4 py-2.5 text-sm"/>
          <div class="grid grid-cols-2 gap-3">
            <input type="date" name="birthDate" required class="w-full rounded-xl border px-3 py-2.5 text-sm"/>
            <select name="programChoice" class="w-full rounded-xl border px-3 py-2.5 text-sm"><option>Reguler Sehari Penuh</option><option>Tahfidz Intensif</option><option>Konsultasi Kunjungan</option></select>
          </div>
          <input name="parentName" required placeholder="Nama Orang Tua / Wali" class="w-full rounded-xl border px-4 py-2.5 text-sm"/>
          <input name="whatsapp" required placeholder="Nomor WhatsApp Aktif (08xx)" class="w-full rounded-xl border px-4 py-2.5 text-sm"/>
          <button type="submit" class="w-full bg-emeraldThi text-white font-bold py-3 rounded-full text-sm">Kirim Pendaftaran SPMB 2027</button>
        </form>
      </div>
    </div>

    <div id="detailModal" class="hidden fixed inset-0 z-50 bg-black/60 p-4 flex items-center justify-center">
      <div class="bg-white rounded-3xl max-w-xl w-full p-7 relative">
        <button data-close="detailModal" class="absolute top-5 right-5 font-bold text-lg">&times;</button>
        <div id="detailBox"></div>
      </div>
    </div>
  `;
}

function adminHtml(): string {
  if (!isAdmin) {
    return `
      <div class="min-h-screen bg-cream flex items-center justify-center p-5">
        <div class="bg-white rounded-3xl max-w-md w-full p-8 border shadow-xl">
          <button id="backPub" class="text-xs font-bold text-emeraldThi underline">&larr; Kembali ke Website</button>
          <h1 class="mt-4 text-2xl font-extrabold">Masuk Admin SDIT An Najah Islamic School</h1>
          <p class="text-xs text-navyThi/70 mt-1">Email: <b>admin@sditannajah.sch.id</b> | Sandi: <b>admin123</b></p>
          <form id="loginForm" class="mt-5 space-y-4">
            <input type="email" name="email" value="admin@sditannajah.sch.id" required class="w-full rounded-xl border px-4 py-2.5 text-sm"/>
            <input type="password" name="password" value="admin123" required class="w-full rounded-xl border px-4 py-2.5 text-sm"/>
            <button type="submit" class="w-full bg-emeraldThi text-white font-bold py-3 rounded-full text-sm">Masuk Dasbor</button>
          </form>
        </div>
      </div>
    `;
  }
  const news = getNews();
  const spmb = getSpmb();
  const ed = editId ? news.find((n) => n.id === editId) : null;
  return `
    <div class="min-h-screen bg-cream">
      <header class="bg-slateThi text-white py-4 px-5 flex justify-between items-center">
        <span class="font-extrabold">Dasbor Pengelola — SDIT An Najah Islamic School</span>
        <div class="flex gap-2">
          <button id="backPub" class="text-xs bg-white/15 px-4 py-2 rounded-full">Lihat Website</button>
          <button id="logoutBtn" class="text-xs bg-red-500 px-4 py-2 rounded-full font-bold">Keluar</button>
        </div>
      </header>
      <main class="max-w-6xl mx-auto px-5 py-8 space-y-8">
        <section class="bg-white rounded-3xl p-6 border">
          <h2 class="text-lg font-extrabold">${ed ? "Ubah Berita" : "Tambah Berita Baru (CRUD)"}</h2>
          <form id="newsForm" class="mt-4 grid sm:grid-cols-2 gap-3">
            <input name="title" required placeholder="Judul Berita" value="${ed ? ed.title : ""}" class="rounded-xl border px-3 py-2 text-sm"/>
            <div class="grid grid-cols-2 gap-2">
              <select name="category" class="rounded-xl border px-3 py-2 text-sm"><option>Kesiswaan</option><option>Akademik</option><option>Info Sekolah</option></select>
              <input name="date" required value="${ed ? ed.date : "29 Nov 2026"}" class="rounded-xl border px-3 py-2 text-sm"/>
            </div>
            <textarea name="content" rows="2" required placeholder="Isi Berita" class="sm:col-span-2 rounded-xl border px-3 py-2 text-sm">${ed ? ed.content : ""}</textarea>
            <button type="submit" class="bg-emeraldThi text-white font-bold text-xs px-5 py-2.5 rounded-full w-fit">${ed ? "Simpan Perubahan" : "Terbitkan Berita"}</button>
          </form>
          <table class="w-full text-left text-xs mt-6">
            <tr class="border-b"><th>Tanggal</th><th>Judul</th><th class="text-right">Aksi</th></tr>
            ${news.map((n) => `<tr class="border-b"><td class="py-2">${n.date}</td><td class="py-2 font-semibold">${n.title}</td><td class="py-2 text-right space-x-2"><button data-ed="${n.id}" class="text-blue-600 font-bold">Ubah</button><button data-del="${n.id}" class="text-red-600 font-bold">Hapus</button></td></tr>`).join("")}
          </table>
        </section>
        <section class="bg-white rounded-3xl p-6 border">
          <h2 class="text-lg font-extrabold">Data Pendaftar SPMB 2027 (${spmb.length})</h2>
          <table class="w-full text-left text-xs mt-4">
            <tr class="border-b"><th>No. Reg</th><th>Calon Siswa</th><th>Orang Tua / WA</th><th>Program</th><th>Status</th></tr>
            ${spmb.map((a) => `<tr class="border-b"><td class="py-2 font-bold">${a.id}</td><td>${a.childName}</td><td>${a.parentName} (${a.whatsapp})</td><td>${a.programChoice}</td><td><select data-st="${a.id}" class="border rounded px-2 py-1"><option ${a.status === "Menunggu Verifikasi" ? "selected" : ""}>Menunggu Verifikasi</option><option ${a.status === "Terjadwal Observasi" ? "selected" : ""}>Terjadwal Observasi</option><option ${a.status === "Diterima" ? "selected" : ""}>Diterima</option></select></td></tr>`).join("")}
          </table>
        </section>
      </main>
    </div>
  `;
}

function bindPublic() {
  document.querySelectorAll("[data-sl]").forEach((b) =>
    b.addEventListener("click", () => {
      slideIdx = Number((b as HTMLElement).dataset.sl);
      render();
    }),
  );
  document
    .querySelectorAll("[data-spmb]")
    .forEach((b) =>
      b.addEventListener("click", () =>
        document.getElementById("spmbModal")?.classList.remove("hidden"),
      ),
    );
  document
    .querySelectorAll("[data-close]")
    .forEach((b) =>
      b.addEventListener("click", () =>
        document
          .getElementById((b as HTMLElement).dataset.close!)
          ?.classList.add("hidden"),
      ),
    );
  document.querySelectorAll("[data-pid]").forEach((c) =>
    c.addEventListener("click", () => {
      const p = PROGRAMS.find(
        (x) => x.id === Number((c as HTMLElement).dataset.pid),
      )!;
      document.getElementById("detailBox")!.innerHTML =
        `<h3 class="text-xl font-extrabold">${p.title}</h3><p class="mt-3 text-sm text-navyThi/80">${p.detail}</p>`;
      document.getElementById("detailModal")?.classList.remove("hidden");
    }),
  );
  document.querySelectorAll("[data-nid]").forEach((c) =>
    c.addEventListener("click", () => {
      const n = getNews().find(
        (x) => x.id === Number((c as HTMLElement).dataset.nid),
      )!;
      document.getElementById("detailBox")!.innerHTML =
        `<img src="${n.image}" class="w-full h-44 object-cover rounded-xl mb-3"/><h3 class="text-lg font-extrabold">${n.title}</h3><p class="mt-2 text-sm text-navyThi/80">${n.content}</p>`;
      document.getElementById("detailModal")?.classList.remove("hidden");
    }),
  );
  const searchFn = () => {
    const list = getNews();
    document.getElementById("detailBox")!.innerHTML =
      `<h3 class="text-lg font-extrabold mb-2">Cari Konten Sekolah</h3><div class="space-y-2">${list.map((n) => `<div class="p-3 bg-cream rounded-xl text-xs font-bold">${n.title}</div>`).join("")}</div>`;
    document.getElementById("detailModal")?.classList.remove("hidden");
  };
  document.getElementById("openSearch")?.addEventListener("click", searchFn);
  document.getElementById("openSearch2")?.addEventListener("click", searchFn);
  document.getElementById("spmbForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(e.target as HTMLFormElement);
    const list = getSpmb();
    const id = `SPMB-2027-00${list.length + 1}`;
    list.unshift({
      id,
      childName: String(fd.get("childName")),
      birthDate: String(fd.get("birthDate")),
      parentName: String(fd.get("parentName")),
      whatsapp: String(fd.get("whatsapp")),
      programChoice: String(fd.get("programChoice")),
      status: "Menunggu Verifikasi",
    });
    saveSpmb(list);
    alert(`Pendaftaran berhasil! Nomor Registrasi: ${id}`);
    document.getElementById("spmbModal")?.classList.add("hidden");
  });
  ["goAdmin", "goAdminMob", "goAdminFoot"].forEach((id) =>
    document.getElementById(id)?.addEventListener("click", () => {
      viewMode = "admin";
      render();
    }),
  );
}

function bindAdmin() {
  document.getElementById("backPub")?.addEventListener("click", () => {
    viewMode = "public";
    render();
  });
  document.getElementById("loginForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(e.target as HTMLFormElement);
    if (
      fd.get("email") === "admin@sditannajah.sch.id" &&
      fd.get("password") === "admin123"
    ) {
      isAdmin = true;
      sessionStorage.setItem("annajah_auth", "1");
      render();
    } else alert("Email atau kata sandi salah!");
  });
  document.getElementById("logoutBtn")?.addEventListener("click", () => {
    isAdmin = false;
    sessionStorage.removeItem("annajah_auth");
    render();
  });
  document.getElementById("newsForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(e.target as HTMLFormElement);
    const list = getNews();
    const title = String(fd.get("title")),
      category = String(fd.get("category")),
      date = String(fd.get("date")),
      content = String(fd.get("content"));
    if (editId) {
      const i = list.findIndex((x) => x.id === editId);
      if (i > -1)
        list[i] = {
          ...list[i],
          title,
          category,
          date,
          content,
          excerpt: content.slice(0, 100) + "...",
        };
      editId = null;
    } else {
      list.unshift({
        id: Date.now(),
        title,
        category,
        date,
        content,
        excerpt: content.slice(0, 100) + "...",
        image:
          "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80",
      });
    }
    saveNews(list);
    render();
  });
  document.querySelectorAll("[data-ed]").forEach((b) =>
    b.addEventListener("click", () => {
      editId = Number((b as HTMLElement).dataset.ed);
      render();
    }),
  );
  document.querySelectorAll("[data-del]").forEach((b) =>
    b.addEventListener("click", () => {
      saveNews(
        getNews().filter(
          (x) => x.id !== Number((b as HTMLElement).dataset.del),
        ),
      );
      render();
    }),
  );
  document.querySelectorAll("[data-st]").forEach((s) =>
    s.addEventListener("change", (e) => {
      const id = (s as HTMLElement).dataset.st!;
      saveSpmb(
        getSpmb().map((a) =>
          a.id === id
            ? { ...a, status: (e.target as HTMLSelectElement).value }
            : a,
        ),
      );
    }),
  );
}

render();
