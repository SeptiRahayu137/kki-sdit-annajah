import "./style.css";
import { createClient } from "@supabase/supabase-js";
import { createIcons, icons } from "lucide";

const SUPABASE_URL = "https://kpkhfsuqlaswctebsqgs.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_AV86ru3ohaqtn7Djev34Pg_KH9ji0sG";

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

interface ProgramItem {
  id: number;
  title: string;
  desc: string;
  detail: string;
  cardBg: string;
  badgeBg: string;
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
    desc: "Pembelajaran Al-Qur'an yang bertahap, ceria, dan menumbuhkan kedekatan anak dengan nilai Islam.",
    detail:
      "Program unggulan hafalan dan tahsin Al-Qur'an bersertifikasi Metode Ummi dengan target hafalan Juz 30 dan surah pilihan di SDIT An Najah Islamic School.",
    cardBg: "bg-white",
    badgeBg: "bg-sky-100 text-sky-900",
  },
  {
    id: 2,
    title: "Pembiasaan Akhlak",
    desc: "Pembiasaan harian penuh kasih sayang yang melatih adab, kemandirian, dan tanggung jawab.",
    detail:
      "Integrasi adab Islami dalam keseharian sekolah mulai dari penyambutan pagi, shalat dhuha & dzuhur berjamaah, hingga budaya antre.",
    cardBg: "bg-amber-50/80",
    badgeBg: "bg-amber-200/80 text-amber-950",
  },
  {
    id: 3,
    title: "Literasi & Numerasi",
    desc: "Belajar membaca, bercerita, dan berhitung lewat permainan edukatif serta proyek seru.",
    detail:
      "Pendekatan Kurikulum Merdeka terpadu yang mengasah nalar kritis, pemahaman bacaan, dan pemecahan masalah matematika sehari-hari.",
    cardBg: "bg-emerald-50/80",
    badgeBg: "bg-emerald-200/80 text-emerald-950",
  },
  {
    id: 4,
    title: "Proyek Kreatif Siswa",
    desc: "Ruang berkarya seru untuk melatih kreativitas, kerja sama, dan percaya diri tampil.",
    detail:
      "Setiap semester siswa merancang karya nyata dan mempresentasikannya di hadapan orang tua dalam acara Pekan Karya dan Pameran Sains.",
    cardBg: "bg-white",
    badgeBg: "bg-pink-100 text-pink-900",
  },
  {
    id: 5,
    title: "Pembelajaran Luar Ruang",
    desc: "Pengalaman belajar langsung dari alam sekitar, kegiatan tematik, dan kunjungan edukatif.",
    detail:
      "Kegiatan Pramuka SIT, Kemah Kepemimpinan, kunjungan edukatif, dan tadabbur alam untuk membentuk fisik tangguh.",
    cardBg: "bg-amber-50/80",
    badgeBg: "bg-lime-200/80 text-lime-950",
  },
  {
    id: 6,
    title: "Kemitraan Orang Tua",
    desc: "Sinergi hangat antara guru dan ayah-bunda untuk mendampingi tumbuh kembang ananda.",
    detail:
      "Komunikasi rutin wali kelas, seminar pengasuhan anak berkala, dan laporan perkembangan karakter siswa yang transparan.",
    cardBg: "bg-emerald-50/80",
    badgeBg: "bg-sky-100 text-sky-900",
  },
];

const DEFAULT_NEWS: NewsItem[] = [
  {
    id: 1,
    category: "Kesiswaan",
    date: "07 Nov 2026",
    title: "WISUDA & PENTAS SENI AKHIR TAHUN SDIT AN NAJAH ISLAMIC SCHOOL",
    excerpt:
      "Suasana penuh haru dan kebanggaan menyelimuti acara Wisuda & Pentas Seni SDIT An Najah Islamic School bersama orang tua...",
    content:
      "SDIT An Najah Islamic School sukses menyelenggarakan acara Wisuda & Pentas Seni yang menampilkan hafalan Al-Qur'an, kreativitas seni siswa, serta prosesi kelulusan yang khidmat bersama dewan guru dan orang tua.",
    image: "/fotowisuda.jpeg",
  },
  {
    id: 2,
    category: "Kesiswaan",
    date: "23 Okt 2026",
    title: "PENAMPILAN KREATIVITAS & PENTAS SENI ISLAMI SISWA SDIT AN NAJAH",
    excerpt:
      "Para siswa tampil percaya diri membawakan pertunjukan seni bernuansa Islami di panggung utama SDIT An Najah Islamic School...",
    content:
      "Dalam rangka melatih keberanian tampil dan bakat seni siswa, SDIT An Najah Islamic School mengadakan panggung Pentas Seni Wisuda yang disambut antusias oleh seluruh wali murid.",
    image: "/pensiacarawisuda.jpeg",
  },
  {
    id: 3,
    category: "Pembiasaan Ibadah",
    date: "15 Okt 2026",
    title: "PEMBIASAAN SHALAT DHUHA BERJAMAAH MEMBENTUK KARAKTER RELIGIUS SISWA",
    excerpt:
      "Setiap pagi sebelum memulai kegiatan belajar di kelas, seluruh siswa SDIT An Najah melaksanakan shalat Dhuha berjamaah...",
    content:
      "Pembiasaan ibadah harian seperti shalat Dhuha berjamaah dan dzikir pagi menjadi fondasi utama pendidikan karakter di SDIT An Najah Islamic School agar siswa terbiasa disiplin beribadah sejak dini.",
    image: "/shalatdhuha.jpeg",
  },
  {
    id: 4,
    category: "Hari Besar Islam",
    date: "28 Sep 2026",
    title: "PERINGATAN MAULID NABI MUHAMMAD SAW DI SDIT AN NAJAH ISLAMIC SCHOOL",
    excerpt:
      "Meneladani akhlak mulia Rasulullah SAW melalui kegiatan shalawat bersama, kisah teladan nabi, dan berbagi kebaikan...",
    content:
      "Keluarga besar SDIT An Najah Islamic School memperingati Maulid Nabi Muhammad SAW dengan penuh khidmat dan keceriaan sebagai sarana menanamkan kecintaan siswa kepada Rasulullah SAW.",
    image: "/maulid.jpeg",
  },
];

const HERO_SLIDES = [
  {
    image: "/fotowisuda.jpeg",
    caption: "Wisuda & Pentas Seni — Keluarga Besar SDIT An Najah Islamic School",
  },
  {
    image: "/shalatdhuha.jpeg",
    caption: "Pembiasaan Shalat Dhuha Berjamaah & Penguatan Karakter Islami",
  },
  {
    image: "/pensiacarawisuda.jpeg",
    caption: "Pentas Seni & Kreativitas Siswa SDIT An Najah Islamic School",
  },
];

const IG_POSTS = [
  "/fotowisuda.jpeg",
  "/pensiacarawisuda.jpeg",
  "/shalatdhuha.jpeg",
  "/maulid.jpeg",
  "/logosdit.jpeg",
];

let newsCache: NewsItem[] = [...DEFAULT_NEWS];
let spmbCache: SpmbApplicant[] = [];
let slideIdx = 0;
let isAdmin = sessionStorage.getItem("annajah_auth") === "1";
let viewMode: "public" | "admin" = "public";
let editId: number | null = null;

// State form SPMB bertahap (card per langkah)
let spmbStep: 1 | 2 = 1;
let spmbDraft = {
  childName: "",
  birthDate: "",
  programChoice: "Reguler Sehari Penuh",
  parentName: "",
  whatsapp: "",
};

// State upload & checkbox berita di admin
let uploadedNewsImage = "";
let photoConfirmed = true;
let publishConfirmed = true;

function calculateAgeOnDate(birthDateStr: string, targetDateStr: string): number {
  const birth = new Date(birthDateStr + "T00:00:00");
  const target = new Date(targetDateStr + "T00:00:00");
  let age = target.getFullYear() - birth.getFullYear();
  const monthDiff = target.getMonth() - birth.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && target.getDate() < birth.getDate())) {
    age--;
  }
  return age;
}

function validateBirthDateRule(birthDate: string): string | null {
  if (!birthDate) return "Silakan pilih tanggal lahir calon siswa.";
  const birth = new Date(birthDate + "T00:00:00");
  const today = new Date();
  today.setHours(23, 59, 59, 999);
  if (Number.isNaN(birth.getTime())) return "Format tanggal lahir tidak valid.";
  if (birth > today) return "Tanggal lahir tidak boleh melebihi hari ini.";

  // Aturan masuk SD: minimal usia 6 tahun per 1 Juli 2027 (maksimal 12 tahun)
  const ageOnCutoff = calculateAgeOnDate(birthDate, "2027-07-01");
  if (ageOnCutoff < 6) {
    return "Usia calon siswa per 1 Juli 2027 masih di bawah batas minimal 6 tahun untuk masuk SD.";
  }
  if (ageOnCutoff > 12) {
    return "Usia calon siswa melebihi batas usia jenjang SD (maksimal 12 tahun).";
  }
  return null;
}

function validateWhatsappRule(
  rawPhone: string,
): { valid: boolean; normalized: string; error?: string } {
  const digits = rawPhone.replace(/\D/g, "");
  if (!digits) {
    return { valid: false, normalized: "", error: "Nomor WhatsApp wajib diisi." };
  }
  if (!digits.startsWith("08") && !digits.startsWith("62")) {
    return {
      valid: false,
      normalized: digits,
      error: "Nomor WhatsApp harus diawali angka 08 atau 62 (contoh: 081234567890).",
    };
  }
  if (digits.length < 10 || digits.length > 14) {
    return {
      valid: false,
      normalized: digits,
      error: "Panjang nomor WhatsApp harus antara 10 sampai 14 digit angka.",
    };
  }
  return { valid: true, normalized: digits };
}

async function syncFromSupabase() {
  const { data: newsRows, error: newsErr } = await supabase
    .from("news")
    .select("*")
    .order("id", { ascending: false });

  if (!newsErr && newsRows) {
    newsCache = newsRows.length > 0 ? (newsRows as NewsItem[]) : [...DEFAULT_NEWS];
  }

  const { data: spmbRows, error: spmbErr } = await supabase
    .from("spmb_applicants")
    .select("*")
    .order("created_at", { ascending: false });

  if (!spmbErr && spmbRows) {
    spmbCache = spmbRows.map((r) => ({
      id: r.id,
      childName: r.child_name,
      birthDate: r.birth_date,
      parentName: r.parent_name,
      whatsapp: r.whatsapp,
      programChoice: r.program_choice,
      status: r.status,
    }));
  }
}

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
  const s = HERO_SLIDES[slideIdx];
  return `
    <header class="sticky top-0 z-40 bg-[#FFFDF7]/95 backdrop-blur border-b-2 border-amber-200/70">
      <div class="max-w-6xl mx-auto px-5 h-20 flex items-center justify-between">
        <a href="#beranda" class="flex items-center gap-3">
          <img src="/logosdit.jpeg" alt="Logo SDIT An Najah" class="w-12 h-12 rounded-2xl object-cover border-2 border-emerald-500 shadow-sm" />
          <span class="font-kids font-bold text-slate-900 text-base sm:text-xl">SDIT An Najah Islamic School</span>
        </a>
        <nav class="hidden md:flex items-center gap-6 text-sm font-extrabold text-slate-700">
          <a href="#beranda" class="hover:text-emerald-600 transition">Beranda</a>
          <a href="#program" class="hover:text-emerald-600 transition">Profil</a>
          <a href="#berita" class="hover:text-emerald-600 transition">Berita</a>
          <a href="#galeri" class="hover:text-emerald-600 transition">Galeri</a>
          <button id="goAdmin" class="text-xs px-4 py-2 rounded-full border-2 border-slate-300 hover:border-slate-900 hover:bg-slate-900 hover:text-white transition">Admin</button>
          <button data-spmb class="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-5 py-2.5 rounded-full shadow-sm transition">Daftar SPMB</button>
        </nav>
        <div class="flex md:hidden gap-2">
          <button id="goAdminMob" class="text-xs px-3 py-2 rounded-full border-2 border-slate-300 font-bold">Admin</button>
          <button data-spmb class="bg-emerald-600 text-white text-xs font-bold px-4 py-2 rounded-full">SPMB</button>
        </div>
      </div>
    </header>

    <section id="beranda" class="relative overflow-hidden pt-10 pb-16 lg:py-20 bg-gradient-to-b from-sky-50/90 via-[#FFFDF7] to-amber-50/50">
      <div class="max-w-6xl mx-auto px-5 relative grid lg:grid-cols-12 gap-10 items-center">
        <div class="lg:col-span-6 space-y-6">
          <span class="inline-block bg-amber-200/80 text-amber-950 border border-amber-300 text-xs font-extrabold tracking-wider uppercase px-4 py-1.5 rounded-full">Sekolah Islam Terpadu Ramah Anak</span>
          <h1 class="text-4xl sm:text-6xl font-bold text-slate-900 leading-[1.12]">Tumbuh dengan Iman.<br/><span class="text-emerald-600">Belajar dengan Gembira.</span></h1>
          <p class="text-slate-700 text-base sm:text-lg max-w-lg font-semibold">Lingkungan belajar ceria dan aman di SDIT An Najah Islamic School yang menumbuhkan cinta Al-Qur'an, akhlak mulia, rasa ingin tahu, dan kemandirian ananda.</p>
          <div class="flex flex-wrap gap-3">
            <a href="#program" class="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-6 py-3.5 rounded-full shadow-sm transition">Jelajahi Program &rarr;</a>
            <button data-spmb class="bg-amber-400 hover:bg-amber-500 text-slate-950 font-extrabold text-sm px-6 py-3.5 rounded-full shadow-sm transition">Mulai Daftar SPMB &rarr;</button>
          </div>
          <div class="flex flex-wrap gap-2.5 pt-1 text-xs font-extrabold">
            <span class="bg-white text-emerald-800 px-3.5 py-1.5 rounded-full border-2 border-emerald-200">Cinta Al-Qur'an</span>
            <span class="bg-white text-sky-800 px-3.5 py-1.5 rounded-full border-2 border-sky-200">Akhlak Ceria</span>
            <span class="bg-white text-amber-900 px-3.5 py-1.5 rounded-full border-2 border-amber-200">Aktif &amp; Kreatif</span>
            <span class="bg-white text-pink-800 px-3.5 py-1.5 rounded-full border-2 border-pink-200">Mandiri</span>
          </div>
        </div>
        <div class="lg:col-span-6">
          <div class="relative rounded-[2rem] overflow-hidden shadow-xl border-4 border-white bg-slate-900 aspect-[4/3]">
            <img src="${s.image}" alt="${s.caption}" class="w-full h-full object-cover" />
            <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-5 flex items-end justify-between gap-4">
              <p class="text-white text-xs sm:text-sm font-bold">${s.caption}</p>
              <div class="flex gap-1.5">${HERO_SLIDES.map((_, i) => `<button data-sl="${i}" aria-label="Slide ${i + 1}" class="h-2.5 rounded-full transition ${i === slideIdx ? "w-7 bg-amber-300" : "w-2.5 bg-white/60"}"></button>`).join("")}</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="program" class="py-16 lg:py-24">
      <div class="max-w-6xl mx-auto px-5">
        <span class="inline-block bg-emerald-100 text-emerald-900 border border-emerald-200 text-xs font-extrabold tracking-wider uppercase px-4 py-1.5 rounded-full">Program &amp; Pengalaman Belajar</span>
        <h2 class="mt-4 text-3xl sm:text-5xl font-bold text-slate-900 max-w-2xl">Dunia belajar seru di SDIT An Najah Islamic School</h2>
        <p class="mt-3 text-slate-600 text-sm sm:text-base max-w-xl font-semibold">Dirancang khusus agar anak senang berangkat ke sekolah, berakhlak baik, dan menguasai keterampilan dasar dengan gembira.</p>
        <div class="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          ${PROGRAMS.map(
            (p) => `
            <div data-pid="${p.id}" class="cursor-pointer group relative overflow-hidden ${p.cardBg} rounded-[2rem] p-7 border-2 border-slate-200/80 hover:border-emerald-400 hover:-translate-y-1 hover:shadow-md transition">
              <div class="w-11 h-11 rounded-2xl ${p.badgeBg} font-kids font-bold text-base flex items-center justify-center">${p.id}</div>
              <h3 class="mt-5 text-xl font-bold text-slate-900 group-hover:text-emerald-700">${p.title}</h3>
              <p class="mt-2 text-sm text-slate-600 font-medium">${p.desc}</p>
              <span class="inline-block mt-4 text-xs font-extrabold text-emerald-700">Lihat detail &rarr;</span>
            </div>
          `,
          ).join("")}
        </div>
      </div>
    </section>

    <section class="bg-sky-100/80 py-12 border-y-2 border-sky-200/60">
      <div class="max-w-6xl mx-auto px-5 grid grid-cols-2 sm:grid-cols-5 gap-6 text-center">
        <div class="bg-white/80 rounded-2xl p-4"><div class="font-kids text-2xl font-bold text-emerald-700">Al-Qur'an</div><div class="text-xs font-bold text-slate-600 mt-1">Fondasi Karakter</div></div>
        <div class="bg-white/80 rounded-2xl p-4"><div class="font-kids text-2xl font-bold text-sky-700">Akademik</div><div class="text-xs font-bold text-slate-600 mt-1">Pertumbuhan Kompetensi</div></div>
        <div class="bg-white/80 rounded-2xl p-4"><div class="font-kids text-2xl font-bold text-amber-700">Masa Depan</div><div class="text-xs font-bold text-slate-600 mt-1">Keterampilan &amp; Literasi</div></div>
        <div class="bg-white/80 rounded-2xl p-4"><div class="font-kids text-2xl font-bold text-pink-700">Kepemimpinan</div><div class="text-xs font-bold text-slate-600 mt-1">Kemandirian Siswa</div></div>
        <div class="col-span-2 sm:col-span-1 bg-white/80 rounded-2xl p-4"><div class="font-kids text-2xl font-bold text-slate-800">Komunitas</div><div class="text-xs font-bold text-slate-600 mt-1">Kemitraan Orang Tua</div></div>
      </div>
    </section>

    <section id="berita" class="bg-white py-16 lg:py-24">
      <div class="max-w-6xl mx-auto px-5">
        <div class="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span class="inline-block bg-amber-100 border border-amber-200 text-amber-900 text-xs font-extrabold tracking-wider uppercase px-4 py-1.5 rounded-full">Kabar SDIT An Najah</span>
            <h2 class="mt-4 text-3xl sm:text-5xl font-bold text-slate-900">Berita dan cerita terbaru</h2>
          </div>
          <button id="openSearch" class="border-2 border-slate-900 hover:bg-slate-900 hover:text-white text-xs font-extrabold uppercase px-5 py-3 rounded-full transition">Semua Berita &rarr;</button>
        </div>
        <div class="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          ${newsCache
            .map(
              (n) => `
            <article data-nid="${n.id}" class="cursor-pointer group bg-[#FFFDF7] rounded-[1.75rem] border-2 border-slate-200/80 hover:border-emerald-400 overflow-hidden hover:shadow-lg transition flex flex-col">
              <div class="aspect-[4/3] overflow-hidden"><img src="${n.image}" alt="${n.title}" class="w-full h-full object-cover group-hover:scale-105 transition"/></div>
              <div class="p-5 flex-1">
                <div class="text-xs font-extrabold text-emerald-700">${n.category} &bull; ${n.date}</div>
                <h3 class="mt-2 font-bold text-sm text-slate-900 line-clamp-3 group-hover:text-emerald-700">${n.title}</h3>
                <p class="mt-2 text-xs text-slate-600 line-clamp-3">${n.excerpt}</p>
              </div>
            </article>
          `,
            )
            .join("")}
        </div>
      </div>
    </section>

    <section id="galeri" class="bg-pink-50/80 py-16 lg:py-20 border-y border-pink-100">
      <div class="max-w-6xl mx-auto px-5">
        <div class="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span class="bg-white text-pink-800 border border-pink-200 text-xs font-extrabold tracking-wider uppercase px-4 py-1.5 rounded-full">Ikuti Keseharian Kami</span>
            <h2 class="mt-3 text-3xl sm:text-5xl font-bold text-slate-900">Galeri Kegiatan @sditannajah</h2>
            <p class="mt-2 text-sm text-slate-600 font-semibold">Momen ceria, kegiatan ibadah, dan karya siswa SDIT An Najah Islamic School.</p>
          </div>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" class="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-6 py-3.5 rounded-full transition">Kunjungi Instagram &rarr;</a>
        </div>
        <div class="mt-8 grid grid-cols-2 sm:grid-cols-5 gap-3">
          ${IG_POSTS.map(
            (img) => `
            <a href="https://instagram.com" target="_blank" rel="noreferrer" class="group relative aspect-[3/4] rounded-2xl overflow-hidden bg-slate-900 border-2 border-white shadow-sm">
              <img src="${img}" alt="Galeri SDIT An Najah" class="w-full h-full object-cover group-hover:scale-105 transition"/>
              <div class="absolute inset-0 bg-black/20 flex items-center justify-center"><div class="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center"><i data-lucide="play" class="w-4 h-4 fill-current text-slate-900"></i></div></div>
            </a>
          `,
          ).join("")}
        </div>
      </div>
    </section>

    <section class="bg-white pt-14 pb-16">
      <div class="max-w-6xl mx-auto px-5">
        <div class="bg-slate-900 rounded-[2rem] p-8 sm:p-12 grid lg:grid-cols-12 gap-8 items-center text-white">
          <div class="lg:col-span-7 space-y-4">
            <span class="inline-block bg-amber-300 text-slate-950 text-xs font-extrabold uppercase px-4 py-1.5 rounded-full">Penerimaan Siswa Baru</span>
            <h2 class="text-3xl sm:text-5xl font-bold">Bergabunglah bersama keluarga ceria SDIT An Najah</h2>
            <p class="text-slate-300 text-sm sm:text-base max-w-lg">Pendaftaran SPMB 2027 dibuka bertahap dengan pendampingan ramah untuk ayah, bunda, dan ananda.</p>
          </div>
          <div class="lg:col-span-5 grid grid-cols-2 gap-3">
            <a href="#program" class="bg-white text-slate-900 font-bold text-sm py-4 px-5 rounded-2xl text-center hover:bg-amber-100 transition">Program</a>
            <a href="#beranda" class="bg-white text-slate-900 font-bold text-sm py-4 px-5 rounded-2xl text-center hover:bg-sky-100 transition">Beranda</a>
            <button id="openSearch2" class="bg-white text-slate-900 font-bold text-sm py-5 px-5 rounded-2xl hover:bg-emerald-100 transition">Cari Berita</button>
            <button data-spmb class="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm py-5 px-5 rounded-2xl transition">Daftar SPMB 2027</button>
          </div>
        </div>
      </div>
    </section>

    <footer class="bg-slate-900 border-t-4 border-emerald-500 text-white py-12">
      <div class="max-w-6xl mx-auto px-5">
        <div class="flex items-center gap-3">
          <img src="/logosdit.jpeg" alt="Logo SDIT An Najah" class="w-10 h-10 rounded-xl object-cover" />
          <div class="font-kids font-bold text-lg">SDIT An Najah Islamic School</div>
        </div>
        <p class="text-slate-300 text-sm mt-2">Tumbuh dengan Iman. Belajar dengan Gembira.</p>
        <div class="mt-8 pt-6 border-t border-white/10 flex flex-wrap justify-between gap-2 text-xs text-slate-400">
          <span>&copy; 2026 SDIT An Najah Islamic School. Hak Cipta Dilindungi.</span>
          <button id="goAdminFoot" class="underline hover:text-white">Masuk Pengelola Sekolah</button>
        </div>
      </div>
    </footer>

    <!-- Modal SPMB Bertahap (Card Layout) -->
    <div id="spmbModal" class="hidden fixed inset-0 z-50 bg-black/60 p-4 flex items-center justify-center">
      <div class="bg-[#FFFDF7] rounded-[2rem] max-w-lg w-full p-7 relative border-2 border-amber-200 shadow-2xl">
        <button data-close="spmbModal" aria-label="Tutup" class="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-200/80 hover:bg-slate-300 font-bold text-base flex items-center justify-center">&times;</button>

        <div class="flex items-center gap-2">
          <span class="bg-emerald-100 text-emerald-900 text-xs font-extrabold uppercase px-3 py-1 rounded-full">SPMB 2027</span>
          <span class="bg-amber-200 text-amber-950 text-xs font-extrabold px-3 py-1 rounded-full">Langkah ${spmbStep} dari 2</span>
        </div>

        <h3 class="mt-3 text-2xl font-bold text-slate-900">
          ${spmbStep === 1 ? "Kartu 1: Data Calon Siswa" : "Kartu 2: Data Orang Tua & Kontak"}
        </h3>

        <p id="spmbError" class="hidden mt-3 text-xs font-bold text-red-700 bg-red-50 border-2 border-red-200 rounded-2xl px-4 py-2.5"></p>

        ${
          spmbStep === 1
            ? `
          <form id="spmbStep1Form" class="mt-4 space-y-4">
            <div class="bg-white rounded-2xl p-4 border border-slate-200 space-y-3">
              <div>
                <label class="block text-xs font-extrabold text-slate-800 mb-1">Nama Lengkap Calon Siswa *</label>
                <input name="childName" value="${spmbDraft.childName}" placeholder="Contoh: Aisyah Humaira" class="w-full rounded-xl border-2 border-slate-200 focus:border-emerald-500 outline-none px-4 py-2.5 text-sm bg-white"/>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label class="block text-xs font-extrabold text-slate-800 mb-1">Tanggal Lahir *</label>
                  <input type="date" name="birthDate" value="${spmbDraft.birthDate}" class="w-full rounded-xl border-2 border-slate-200 focus:border-emerald-500 outline-none px-3 py-2.5 text-sm bg-white"/>
                </div>
                <div>
                  <label class="block text-xs font-extrabold text-slate-800 mb-1">Pilihan Program</label>
                  <select name="programChoice" class="w-full rounded-xl border-2 border-slate-200 focus:border-emerald-500 outline-none px-3 py-2.5 text-sm bg-white">
                    <option ${spmbDraft.programChoice === "Reguler Sehari Penuh" ? "selected" : ""}>Reguler Sehari Penuh</option>
                    <option ${spmbDraft.programChoice === "Tahfidz Intensif" ? "selected" : ""}>Tahfidz Intensif</option>
                    <option ${spmbDraft.programChoice === "Konsultasi Kunjungan" ? "selected" : ""}>Konsultasi Kunjungan</option>
                  </select>
                </div>
              </div>
            </div>

            <div class="bg-amber-100/80 border border-amber-300 rounded-2xl p-3.5 text-xs text-amber-950 font-semibold">
              <strong>Catatan Batas Usia:</strong> Calon siswa SD minimal berusia <strong>6 tahun</strong> pada <strong>1 Juli 2027</strong> (maksimal 12 tahun). Sistem akan otomatis menyesuaikan dengan tanggal lahir yang dipilih.
            </div>

            <button type="submit" class="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 rounded-full text-sm shadow-sm transition">Lanjut ke Langkah 2 &rarr;</button>
          </form>
        `
            : `
          <form id="spmbStep2Form" class="mt-4 space-y-4">
            <div class="bg-emerald-50 border border-emerald-200 rounded-2xl px-4 py-2.5 text-xs text-emerald-950 font-bold flex items-center justify-between">
              <span>Calon Siswa: ${spmbDraft.childName}</span>
              <span class="text-emerald-700">${spmbDraft.programChoice}</span>
            </div>

            <div class="bg-white rounded-2xl p-4 border border-slate-200 space-y-3">
              <div>
                <label class="block text-xs font-extrabold text-slate-800 mb-1">Nama Orang Tua / Wali *</label>
                <input name="parentName" value="${spmbDraft.parentName}" placeholder="Contoh: Ibu Rahmawati" class="w-full rounded-xl border-2 border-slate-200 focus:border-emerald-500 outline-none px-4 py-2.5 text-sm bg-white"/>
              </div>
              <div>
                <label class="block text-xs font-extrabold text-slate-800 mb-1">Nomor WhatsApp Aktif *</label>
                <input name="whatsapp" value="${spmbDraft.whatsapp}" placeholder="Contoh: 081234567890" class="w-full rounded-xl border-2 border-slate-200 focus:border-emerald-500 outline-none px-4 py-2.5 text-sm bg-white"/>
              </div>
            </div>

            <div class="bg-sky-100/80 border border-sky-200 rounded-2xl p-3.5 text-xs text-sky-950 font-semibold">
              <strong>Catatan Nomor HP:</strong> Masukkan nomor WhatsApp aktif yang dapat dihubungi panitia (diawali <strong>08</strong> atau <strong>62</strong>, panjang <strong>10–14 digit</strong> angka).
            </div>

            <div class="flex gap-2 pt-1">
              <button type="button" id="spmbBackStep" class="w-1/3 border-2 border-slate-300 hover:bg-slate-100 text-slate-800 font-bold py-3 rounded-full text-xs transition">&larr; Kembali</button>
              <button type="submit" class="w-2/3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-full text-sm shadow-sm transition">Kirim Pendaftaran SPMB</button>
            </div>
          </form>
        `
        }
      </div>
    </div>

    <div id="detailModal" class="hidden fixed inset-0 z-50 bg-black/60 p-4 flex items-center justify-center">
      <div class="bg-white rounded-[2rem] max-w-xl w-full p-7 relative border-2 border-slate-100 shadow-2xl">
        <button data-close="detailModal" aria-label="Tutup" class="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 font-bold text-base flex items-center justify-center">&times;</button>
        <div id="detailBox"></div>
      </div>
    </div>
  `;
}

function adminHtml(): string {
  if (!isAdmin) {
    return `
      <div class="min-h-screen bg-[#FFFDF7] flex items-center justify-center p-5">
        <div class="bg-white rounded-[2rem] max-w-md w-full p-8 border-2 border-slate-200 shadow-xl">
          <button id="backPub" class="text-xs font-extrabold text-emerald-700 underline">&larr; Kembali ke Website</button>
          <h1 class="mt-4 text-2xl font-bold text-slate-900">Masuk Admin SDIT An Najah</h1>
          <p class="text-xs text-slate-600 mt-1">Email: <b>admin@sditannajah.sch.id</b> | Sandi: <b>admin123</b></p>
          <form id="loginForm" class="mt-5 space-y-4">
            <input type="email" name="email" value="admin@sditannajah.sch.id" required class="w-full rounded-xl border-2 border-slate-200 px-4 py-2.5 text-sm"/>
            <input type="password" name="password" value="admin123" required class="w-full rounded-xl border-2 border-slate-200 px-4 py-2.5 text-sm"/>
            <button type="submit" class="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-full text-sm transition">Masuk Dasbor</button>
          </form>
        </div>
      </div>
    `;
  }

  const ed = editId ? newsCache.find((n) => n.id === editId) : null;
  const activePreview = uploadedNewsImage || ed?.image || "/fotowisuda.jpeg";

  return `
    <div class="min-h-screen bg-[#FFFDF7]">
      <header class="bg-slate-900 text-white py-4 px-5 flex justify-between items-center border-b-4 border-emerald-500">
        <span class="font-kids font-bold text-lg">Dasbor Pengelola — SDIT An Najah</span>
        <div class="flex gap-2">
          <button id="backPub" class="text-xs bg-white/15 hover:bg-white/25 px-4 py-2 rounded-full font-bold transition">Lihat Website</button>
          <button id="logoutBtn" class="text-xs bg-red-500 hover:bg-red-600 px-4 py-2 rounded-full font-bold transition">Keluar</button>
        </div>
      </header>

      <main class="max-w-6xl mx-auto px-5 py-8 space-y-8">
        <section class="bg-white rounded-[2rem] p-6 border-2 border-slate-200/80 shadow-sm">
          <h2 class="text-xl font-bold text-slate-900">${ed ? "Ubah Berita" : "Tambah Berita Baru (Upload Foto, Preview & Checkbox)"}</h2>
          <p id="newsError" class="hidden mt-3 text-xs font-bold text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-2.5"></p>

          <form id="newsForm" class="mt-4 grid sm:grid-cols-2 gap-4">
            <input name="title" required placeholder="Judul Berita" value="${ed ? ed.title : ""}" class="rounded-xl border-2 border-slate-200 px-3.5 py-2.5 text-sm"/>
            <div class="grid grid-cols-2 gap-2">
              <select name="category" class="rounded-xl border-2 border-slate-200 px-3 py-2.5 text-sm bg-white">
                <option ${ed?.category === "Kesiswaan" ? "selected" : ""}>Kesiswaan</option>
                <option ${ed?.category === "Pembiasaan Ibadah" ? "selected" : ""}>Pembiasaan Ibadah</option>
                <option ${ed?.category === "Hari Besar Islam" ? "selected" : ""}>Hari Besar Islam</option>
                <option ${ed?.category === "Info Sekolah" ? "selected" : ""}>Info Sekolah</option>
              </select>
              <input name="date" required value="${ed ? ed.date : "08 Des 2026"}" class="rounded-xl border-2 border-slate-200 px-3 py-2.5 text-sm"/>
            </div>

            <div class="sm:col-span-2 grid sm:grid-cols-2 gap-4 items-start bg-[#FFFDF7] p-4 rounded-2xl border border-slate-200">
              <div class="space-y-2.5">
                <label class="block text-xs font-extrabold text-slate-800">1. Upload Foto Berita dari Perangkat</label>
                <input id="newsFile" type="file" accept="image/*" class="w-full rounded-xl border-2 border-slate-200 bg-white px-3 py-2 text-xs"/>
                <label class="block text-xs font-extrabold text-slate-800 pt-1">Atau Pilih Foto Bawaan</label>
                <select name="image" class="w-full rounded-xl border-2 border-slate-200 bg-white px-3 py-2 text-sm">
                  <option value="/fotowisuda.jpeg" ${activePreview === "/fotowisuda.jpeg" ? "selected" : ""}>Wisuda &amp; Pentas Seni (/fotowisuda.jpeg)</option>
                  <option value="/pensiacarawisuda.jpeg" ${activePreview === "/pensiacarawisuda.jpeg" ? "selected" : ""}>Pentas Seni Wisuda (/pensiacarawisuda.jpeg)</option>
                  <option value="/shalatdhuha.jpeg" ${activePreview === "/shalatdhuha.jpeg" ? "selected" : ""}>Shalat Dhuha Berjamaah (/shalatdhuha.jpeg)</option>
                  <option value="/maulid.jpeg" ${activePreview === "/maulid.jpeg" ? "selected" : ""}>Peringatan Maulid Nabi (/maulid.jpeg)</option>
                  <option value="/logosdit.jpeg" ${activePreview === "/logosdit.jpeg" ? "selected" : ""}>Logo SDIT An Najah (/logosdit.jpeg)</option>
                </select>
              </div>

              <div class="space-y-2">
                <span class="block text-xs font-extrabold text-slate-800">2. Preview Foto Berita</span>
                <img id="newsPreview" src="${activePreview}" alt="Preview Berita" class="w-full h-36 object-cover rounded-2xl border-2 border-white shadow-sm"/>
                <div class="pt-1 space-y-1.5 text-xs font-bold text-slate-800">
                  <label class="flex items-center gap-2 cursor-pointer">
                    <input id="chkPhotoReady" type="checkbox" ${photoConfirmed ? "checked" : ""} class="w-4 h-4 accent-emerald-600 rounded"/>
                    <span>Foto &amp; preview sudah sesuai untuk berita ini</span>
                  </label>
                  <label class="flex items-center gap-2 cursor-pointer">
                    <input id="chkPublishNow" type="checkbox" ${publishConfirmed ? "checked" : ""} class="w-4 h-4 accent-emerald-600 rounded"/>
                    <span>Simpan &amp; tampilkan langsung ke database PostgreSQL</span>
                  </label>
                </div>
              </div>
            </div>

            <textarea name="content" rows="3" required placeholder="Tulis isi berita di sini..." class="sm:col-span-2 rounded-xl border-2 border-slate-200 px-3.5 py-2.5 text-sm">${ed ? ed.content : ""}</textarea>

            <div class="sm:col-span-2 flex gap-2">
              <button type="submit" class="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-6 py-3 rounded-full transition">${ed ? "Simpan Perubahan" : "Terbitkan Berita"}</button>
              ${ed ? `<button type="button" id="cancelEdit" class="border-2 border-slate-300 text-slate-800 text-xs font-bold px-4 py-3 rounded-full">Batal</button>` : ""}
            </div>
          </form>

          <div class="overflow-x-auto mt-6">
            <table class="w-full text-left text-xs">
              <thead>
                <tr class="border-b-2 border-slate-200 text-slate-600"><th class="py-2">Tanggal</th><th class="py-2">Judul</th><th class="py-2 text-right">Aksi</th></tr>
              </thead>
              <tbody>
                ${newsCache.map((n) => `<tr class="border-b border-slate-100"><td class="py-2.5 whitespace-nowrap pr-3">${n.date}</td><td class="py-2.5 font-bold text-slate-900">${n.title}</td><td class="py-2.5 text-right whitespace-nowrap space-x-2"><button data-ed="${n.id}" class="text-blue-600 hover:underline font-bold">Ubah</button><button data-del="${n.id}" class="text-red-600 hover:underline font-bold">Hapus</button></td></tr>`).join("")}
              </tbody>
            </table>
          </div>
        </section>

        <section class="bg-white rounded-[2rem] p-6 border-2 border-slate-200/80 shadow-sm">
          <h2 class="text-xl font-bold text-slate-900">Data Pendaftar SPMB 2027 (${spmbCache.length})</h2>
          <div class="overflow-x-auto mt-4">
            <table class="w-full text-left text-xs">
              <thead>
                <tr class="border-b-2 border-slate-200 text-slate-600"><th class="py-2">No. Reg</th><th class="py-2">Calon Siswa</th><th class="py-2">Tgl Lahir</th><th class="py-2">Orang Tua / WA</th><th class="py-2">Program</th><th class="py-2">Status</th></tr>
              </thead>
              <tbody>
                ${
                  spmbCache.length === 0
                    ? `<tr><td colspan="6" class="py-5 text-center text-slate-500 font-semibold">Belum ada data pendaftar di tabel spmb_applicants Supabase.</td></tr>`
                    : spmbCache
                        .map(
                          (a) => `<tr class="border-b border-slate-100"><td class="py-2.5 font-extrabold text-emerald-700 whitespace-nowrap pr-2">${a.id}</td><td class="py-2.5 font-bold">${a.childName}</td><td class="py-2.5 whitespace-nowrap pr-2">${a.birthDate}</td><td class="py-2.5">${a.parentName} (${a.whatsapp})</td><td class="py-2.5">${a.programChoice}</td><td class="py-2.5"><select data-st="${a.id}" class="border-2 border-slate-200 rounded-lg px-2 py-1 bg-white font-semibold"><option ${a.status === "Menunggu Verifikasi" ? "selected" : ""}>Menunggu Verifikasi</option><option ${a.status === "Terjadwal Observasi" ? "selected" : ""}>Terjadwal Observasi</option><option ${a.status === "Diterima" ? "selected" : ""}>Diterima</option></select></td></tr>`,
                        )
                        .join("")
                }
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  `;
}

function showSpmbError(msg: string) {
  const el = document.getElementById("spmbError");
  if (!el) return;
  el.textContent = msg;
  el.classList.remove("hidden");
}

function showNewsError(msg: string) {
  const el = document.getElementById("newsError");
  if (!el) return;
  el.textContent = msg;
  el.classList.remove("hidden");
}

function bindPublic() {
  document.querySelectorAll("[data-sl]").forEach((b) =>
    b.addEventListener("click", () => {
      slideIdx = Number((b as HTMLElement).dataset.sl);
      render();
    }),
  );

  document.querySelectorAll("[data-spmb]").forEach((b) =>
    b.addEventListener("click", () => {
      spmbStep = 1;
      render();
      document.getElementById("spmbModal")?.classList.remove("hidden");
    }),
  );

  document.querySelectorAll("[data-close]").forEach((b) =>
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
        `<span class="inline-block ${p.badgeBg} text-xs font-extrabold px-3 py-1 rounded-full">Program Unggulan</span><h3 class="mt-3 text-2xl font-bold text-slate-900">${p.title}</h3><p class="mt-3 text-sm text-slate-700 leading-relaxed">${p.detail}</p>`;
      document.getElementById("detailModal")?.classList.remove("hidden");
    }),
  );

  document.querySelectorAll("[data-nid]").forEach((c) =>
    c.addEventListener("click", () => {
      const n = newsCache.find(
        (x) => x.id === Number((c as HTMLElement).dataset.nid),
      )!;
      document.getElementById("detailBox")!.innerHTML =
        `<img src="${n.image}" alt="${n.title}" class="w-full h-56 object-cover rounded-2xl mb-3"/><div class="text-xs font-extrabold text-emerald-700">${n.category} &bull; ${n.date}</div><h3 class="mt-1 text-xl font-bold text-slate-900">${n.title}</h3><p class="mt-3 text-sm text-slate-700 leading-relaxed">${n.content}</p>`;
      document.getElementById("detailModal")?.classList.remove("hidden");
    }),
  );

  const searchFn = () => {
    document.getElementById("detailBox")!.innerHTML =
      `<h3 class="text-xl font-bold text-slate-900 mb-3">Semua Berita Sekolah</h3><div class="space-y-2.5 max-h-80 overflow-y-auto pr-1">${newsCache.map((n) => `<div class="p-3.5 bg-[#FFFDF7] border border-slate-200 rounded-2xl"><div class="text-[11px] font-extrabold text-emerald-700">${n.category} &bull; ${n.date}</div><div class="text-xs font-bold text-slate-900 mt-0.5">${n.title}</div></div>`).join("")}</div>`;
    document.getElementById("detailModal")?.classList.remove("hidden");
  };
  document.getElementById("openSearch")?.addEventListener("click", searchFn);
  document.getElementById("openSearch2")?.addEventListener("click", searchFn);

  document.getElementById("spmbStep1Form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(e.target as HTMLFormElement);
    const childName = String(fd.get("childName") || "").trim();
    const birthDate = String(fd.get("birthDate") || "").trim();
    const programChoice = String(fd.get("programChoice") || "Reguler Sehari Penuh");

    if (childName.length < 3) {
      showSpmbError("Nama lengkap calon siswa minimal 3 huruf.");
      return;
    }

    const ageError = validateBirthDateRule(birthDate);
    if (ageError) {
      showSpmbError(ageError);
      return;
    }

    spmbDraft = { ...spmbDraft, childName, birthDate, programChoice };
    spmbStep = 2;
    render();
    document.getElementById("spmbModal")?.classList.remove("hidden");
  });

  document.getElementById("spmbBackStep")?.addEventListener("click", () => {
    spmbStep = 1;
    render();
    document.getElementById("spmbModal")?.classList.remove("hidden");
  });

  document.getElementById("spmbStep2Form")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target as HTMLFormElement);
    const parentName = String(fd.get("parentName") || "").trim();
    const rawWa = String(fd.get("whatsapp") || "").trim();

    if (parentName.length < 3) {
      showSpmbError("Nama orang tua / wali minimal 3 huruf.");
      return;
    }

    const waCheck = validateWhatsappRule(rawWa);
    if (!waCheck.valid) {
      showSpmbError(waCheck.error || "Nomor WhatsApp tidak sesuai.");
      return;
    }

    const id = `SPMB-2027-${String(spmbCache.length + 1).padStart(3, "0")}`;
    const { error } = await supabase.from("spmb_applicants").insert({
      id,
      child_name: spmbDraft.childName,
      birth_date: spmbDraft.birthDate,
      parent_name: parentName,
      whatsapp: waCheck.normalized,
      program_choice: spmbDraft.programChoice,
      status: "Menunggu Verifikasi",
    });

    if (error) {
      showSpmbError("Gagal menyimpan ke PostgreSQL Supabase: " + error.message);
      return;
    }

    await syncFromSupabase();
    spmbDraft = {
      childName: "",
      birthDate: "",
      programChoice: "Reguler Sehari Penuh",
      parentName: "",
      whatsapp: "",
    };
    spmbStep = 1;
    alert(`Pendaftaran berhasil tersimpan ke database! Nomor Registrasi: ${id}`);
    document.getElementById("spmbModal")?.classList.add("hidden");
    render();
  });

  ["goAdmin", "goAdminMob", "goAdminFoot"].forEach((id) =>
    document.getElementById(id)?.addEventListener("click", async () => {
      viewMode = "admin";
      await syncFromSupabase();
      render();
    }),
  );
}

function bindAdmin() {
  document.getElementById("backPub")?.addEventListener("click", async () => {
    viewMode = "public";
    editId = null;
    uploadedNewsImage = "";
    await syncFromSupabase();
    render();
  });

  document.getElementById("loginForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target as HTMLFormElement);
    if (
      fd.get("email") === "admin@sditannajah.sch.id" &&
      fd.get("password") === "admin123"
    ) {
      isAdmin = true;
      sessionStorage.setItem("annajah_auth", "1");
      await syncFromSupabase();
      render();
    } else alert("Email atau kata sandi salah!");
  });

  document.getElementById("logoutBtn")?.addEventListener("click", () => {
    isAdmin = false;
    sessionStorage.removeItem("annajah_auth");
    render();
  });

  document.getElementById("newsFile")?.addEventListener("change", (e) => {
    const file = (e.target as HTMLInputElement).files?.[0];
    if (!file) return;
    if (file.size > 1_500_000) {
      showNewsError("Ukuran foto maksimal 1.5 MB agar penyimpanan ke database cepat dan lancar.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      uploadedNewsImage = String(reader.result || "");
      const prev = document.getElementById("newsPreview") as HTMLImageElement | null;
      if (prev && uploadedNewsImage) prev.src = uploadedNewsImage;
    };
    reader.readAsDataURL(file);
  });

  document.getElementById("chkPhotoReady")?.addEventListener("change", (e) => {
    photoConfirmed = (e.target as HTMLInputElement).checked;
  });

  document.getElementById("chkPublishNow")?.addEventListener("change", (e) => {
    publishConfirmed = (e.target as HTMLInputElement).checked;
  });

  document.getElementById("cancelEdit")?.addEventListener("click", () => {
    editId = null;
    uploadedNewsImage = "";
    render();
  });

  document.getElementById("newsForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!photoConfirmed) {
      showNewsError("Silakan centang konfirmasi bahwa foto & preview sudah sesuai.");
      return;
    }
    if (!publishConfirmed) {
      showNewsError("Silakan centang opsi simpan & tampilkan langsung ke database PostgreSQL.");
      return;
    }

    const fd = new FormData(e.target as HTMLFormElement);
    const title = String(fd.get("title") || "").trim();
    const category = String(fd.get("category") || "Kesiswaan");
    const date = String(fd.get("date") || "").trim();
    const content = String(fd.get("content") || "").trim();
    const image = uploadedNewsImage || String(fd.get("image") || "/fotowisuda.jpeg");
    const excerpt = content.slice(0, 100) + (content.length > 100 ? "..." : "");

    if (editId) {
      const { error } = await supabase
        .from("news")
        .update({ title, category, date, image, content, excerpt })
        .eq("id", editId);
      if (error) {
        showNewsError("Gagal mengubah berita: " + error.message);
        return;
      }
      editId = null;
    } else {
      const { error } = await supabase
        .from("news")
        .insert({ title, category, date, image, content, excerpt });
      if (error) {
        showNewsError("Gagal menambah berita: " + error.message);
        return;
      }
    }

    uploadedNewsImage = "";
    await syncFromSupabase();
    render();
  });

  document.querySelectorAll("[data-ed]").forEach((b) =>
    b.addEventListener("click", () => {
      editId = Number((b as HTMLElement).dataset.ed);
      uploadedNewsImage = "";
      render();
    }),
  );

  document.querySelectorAll("[data-del]").forEach((b) =>
    b.addEventListener("click", async () => {
      const id = Number((b as HTMLElement).dataset.del);
      const { error } = await supabase.from("news").delete().eq("id", id);
      if (error) {
        alert("Gagal menghapus berita: " + error.message);
        return;
      }
      await syncFromSupabase();
      render();
    }),
  );

  document.querySelectorAll("[data-st]").forEach((s) =>
    s.addEventListener("change", async (e) => {
      const id = (s as HTMLElement).dataset.st!;
      const status = (e.target as HTMLSelectElement).value;
      const { error } = await supabase
        .from("spmb_applicants")
        .update({ status })
        .eq("id", id);
      if (error) alert("Gagal memperbarui status: " + error.message);
      else await syncFromSupabase();
    }),
  );
}

async function init() {
  render();
  await syncFromSupabase();
  render();
}

init();