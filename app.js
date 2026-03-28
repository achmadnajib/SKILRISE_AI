const STORAGE_KEY = "skillrise-ai-state-v2";

const roles = {
  Editor: {
    icon: "✂️",
    desc: "Belajar clipper, short video editing, hook, subtitle, dan ritme edit sampai siap jadi jasa.",
    tags: ["Clipper", "Short Video", "CapCut", "Hook"],
    mentorBase:
      "Fokusmu ada di ritme, momen, dan cara membuat video tetap ditonton sampai akhir.",
    skills: [
      "Hook Video",
      "Pemilihan Momen",
      "Subtitle",
      "Tempo Edit",
      "Portofolio Jasa",
    ],
    incomeSteps: [
      "Kumpulkan 3 sample edit terbaik.",
      "Tentukan paket jasa basic 3-5 clip.",
      "Tawarkan ke teman, podcaster, atau UMKM.",
      "Upload hasil edit ke status WA dan TikTok sebagai portofolio.",
    ],
    missions: [
      {
        title: "Misi 1 — Pahami Hook Video",
        goal: "Belajar 3 detik pertama yang membuat orang berhenti scroll.",
        intro:
          "Hari ini AI ingin kamu melihat bagaimana hook bekerja, bukan sekadar tahu definisinya.",
        module: [
          "Hook adalah pembuka yang menahan perhatian di awal.",
          "Hook bisa berupa pertanyaan, konflik, hasil mengejutkan, atau visual kuat.",
          "Konten bagus biasanya jelas sejak 3 detik pertama: ini tentang apa dan kenapa harus ditonton.",
        ],
        steps: [
          "Tonton 1 tutorial hook.",
          "Lihat 2 konten pendek yang ramai ditonton.",
          "Catat kalimat pembuka dan visual awalnya.",
          "Tulis 3 hook versimu sendiri.",
        ],
        resources: {
          youtube: [
            {
              title: "Belajar hook konten pendek",
              url: "https://www.youtube.com/results?search_query=belajar+hook+konten+pendek",
            },
            {
              title: "Tutorial edit shorts capcut pemula",
              url: "https://www.youtube.com/results?search_query=tutorial+edit+shorts+capcut+pemula",
            },
          ],
          content: [
            {
              title: "Cari contoh short viral untuk analisa hook",
              url: "https://www.youtube.com/results?search_query=viral+shorts+hook+example",
            },
            {
              title: "Cari contoh clip podcast viral",
              url: "https://www.youtube.com/results?search_query=podcast+clip+viral+shorts",
            },
          ],
        },
        questions: [
          "Hook muncul di detik berapa?",
          "Kalimat pertama apa yang membuat penasaran?",
          "Visual awalnya kuat atau tidak?",
          "Apa yang bisa kamu tiru untuk niche-mu?",
        ],
        task: "Tulis 3 hook untuk niche pilihanmu dan pilih 1 yang paling kuat.",
        checklist: [
          "Sudah nonton tutorial",
          "Sudah buka 2 contoh konten",
          "Sudah menulis hasil analisa",
          "Sudah membuat 3 hook",
        ],
        reward: {
          xp: 55,
          points: 20,
          badge: "Hook Hunter",
          unlock: "Template analisa hook",
        },
        portfolio: "Dokumen 3 hook pertama",
      },
      {
        title: "Misi 2 — Analisa Tempo Potongan",
        goal: "Belajar kapan video harus dipotong agar tidak terasa lambat.",
        intro:
          "Hari ini kamu akan membaca tempo edit dari konten nyata dan menerapkannya pada contohmu sendiri.",
        module: [
          "Tempo edit menentukan rasa cepat atau lambatnya video.",
          "Potongan terlalu lama bikin penonton bosan.",
          "Subtitel, zoom, dan perubahan angle sering dipakai untuk menjaga perhatian.",
        ],
        steps: [
          "Buka 2 contoh short video.",
          "Hitung momen potong di 10 detik pertama.",
          "Catat transisi yang paling sering muncul.",
          "Buat rancangan ritme edit versimu.",
        ],
        resources: {
          youtube: [
            {
              title: "Belajar pacing video pendek",
              url: "https://www.youtube.com/results?search_query=video+pacing+shorts+tutorial",
            },
          ],
          content: [
            {
              title: "Cari short video editing cepat",
              url: "https://www.youtube.com/results?search_query=fast+paced+short+video+example",
            },
          ],
        },
        questions: [
          "Berapa kali potongan terjadi di 10 detik awal?",
          "Apakah subtitle membantu ritme?",
          "Bagian mana yang terasa paling hidup?",
          "Bagaimana kamu akan meniru pacing-nya?",
        ],
        task: "Buat draft pola editing 15 detik untuk satu topik pilihanmu.",
        checklist: [
          "Sudah tonton tutorial pacing",
          "Sudah lihat contoh edit cepat",
          "Sudah hitung pola potongan",
          "Sudah buat draft 15 detik",
        ],
        reward: {
          xp: 60,
          points: 22,
          badge: "Pacing Reader",
          unlock: "Checklist ritme edit",
        },
        portfolio: "Draft pola editing 15 detik",
      },
      {
        title: "Misi 3 — Bangun Sample Jasa Pertama",
        goal: "Mengubah latihan menjadi sample yang bisa dipakai untuk cari client.",
        intro:
          "Sekarang AI mulai mengarahkanmu ke penghasilan. Latihanmu harus berubah jadi portofolio nyata.",
        module: [
          "Sample jasa tidak harus sempurna, tapi harus jelas kemampuannya.",
          "Tampilkan before-after, hook, subtitle, dan hasil akhir.",
          "Client awal lebih percaya jika melihat contoh nyata.",
        ],
        steps: [
          "Pilih 1 ide terbaik dari misi sebelumnya.",
          "Buat 1 sample clip sederhana.",
          "Tulis deskripsi jasa singkat.",
          "Simpan untuk portofolio dan promosi.",
        ],
        resources: {
          youtube: [
            {
              title: "Cara bikin portofolio editor pemula",
              url: "https://www.youtube.com/results?search_query=portofolio+editor+pemula",
            },
          ],
          content: [
            {
              title: "Cari contoh portofolio editor video",
              url: "https://www.google.com/search?q=video+editor+portfolio+examples",
            },
          ],
        },
        questions: [
          "Apa nilai utama sample-mu?",
          "Siapa calon client yang cocok?",
          "Apa hasil yang bisa mereka lihat dari sample ini?",
          "Apa satu hal yang masih perlu diperbaiki?",
        ],
        task: "Buat 1 sample edit dan 1 kalimat penawaran jasa sederhana.",
        checklist: [
          "Sudah pilih sample terbaik",
          "Sudah lihat contoh portofolio",
          "Sudah bikin penawaran singkat",
          "Sudah simpan ke portofolio",
        ],
        reward: {
          xp: 75,
          points: 30,
          badge: "First Editor Asset",
          unlock: "Template penawaran jasa editor",
        },
        portfolio: "Sample edit pertama untuk calon client",
      },
    ],
  },
  Creator: {
    icon: "🎥",
    desc: "Membangun skill ide konten, storytelling, script, dan monetisasi konten.",
    tags: ["Konten", "Script", "Storytelling", "Audience"],
    mentorBase:
      "Kekuatanmu ada di ide, angle, dan cara membungkus pesan agar menarik.",
    skills: [
      "Riset Ide",
      "Hook Konten",
      "Storytelling",
      "Caption",
      "Monetisasi",
    ],
    incomeSteps: [
      "Bangun 10 konten awal di niche terarah.",
      "Kumpulkan 3 konten terbaik jadi portofolio.",
      "Tawarkan jasa ide konten atau script.",
      "Gabungkan dengan affiliate atau jasa posting.",
    ],
    missions: [
      {
        title: "Misi 1 — Riset Ide Konten",
        goal: "Belajar membaca ide yang disukai audiens.",
        intro:
          "AI akan membimbingmu menemukan pola konten, bukan menebak-nebak ide.",
        module: [
          "Ide bagus lahir dari masalah, rasa penasaran, atau tujuan yang jelas.",
          "Konten viral sering sederhana tapi sangat relevan.",
          "Lihat pola, jangan menyalin mentah.",
        ],
        steps: [
          "Cari 3 konten niche serupa.",
          "Catat topik dan angle-nya.",
          "Temukan pola yang berulang.",
          "Buat 5 ide konten versimu.",
        ],
        resources: {
          youtube: [
            {
              title: "Cara riset ide konten",
              url: "https://www.youtube.com/results?search_query=riset+ide+konten+pemula",
            },
          ],
          content: [
            {
              title: "Cari contoh konten viral niche",
              url: "https://www.youtube.com/results?search_query=konten+viral+shorts+indonesia",
            },
          ],
        },
        questions: [
          "Masalah apa yang dibahas?",
          "Angle apa yang dipakai?",
          "Kenapa orang mau menonton?",
          "Ide apa yang bisa kamu adaptasi?",
        ],
        task: "Tulis 5 ide konten niche pilihanmu.",
        checklist: [
          "Sudah tonton tutorial",
          "Sudah buka contoh konten",
          "Sudah analisa polanya",
          "Sudah tulis 5 ide",
        ],
        reward: {
          xp: 50,
          points: 20,
          badge: "Idea Hunter",
          unlock: "Template bank ide konten",
        },
        portfolio: "Bank 5 ide konten pertama",
      },
      {
        title: "Misi 2 — Tulis Script Pendek",
        goal: "Mengubah ide jadi script singkat yang jelas dan padat.",
        intro:
          "Hari ini fokus bukan banyak teori, tapi langsung merangkai script yang siap dipakai.",
        module: [
          "Script pendek harus punya opening, isi inti, dan penutup.",
          "Kalimat awal harus jelas dan kuat.",
          "Satu video pendek lebih baik fokus ke satu pesan.",
        ],
        steps: [
          "Pilih 1 ide terbaik.",
          "Lihat contoh script creator.",
          "Tulis script 30-45 detik.",
          "Rapikan menjadi versi final.",
        ],
        resources: {
          youtube: [
            {
              title: "Cara bikin script video pendek",
              url: "https://www.youtube.com/results?search_query=script+video+pendek+tutorial",
            },
          ],
          content: [
            {
              title: "Cari contoh script shorts",
              url: "https://www.google.com/search?q=shorts+script+example",
            },
          ],
        },
        questions: [
          "Apa opening script-mu?",
          "Bagian inti sudah jelas?",
          "Kalimat mana yang terlalu panjang?",
          "Bagaimana agar lebih menarik?",
        ],
        task: "Buat 1 script pendek siap rekam.",
        checklist: [
          "Sudah pilih ide",
          "Sudah lihat contoh script",
          "Sudah tulis draft",
          "Sudah rapikan script",
        ],
        reward: {
          xp: 58,
          points: 22,
          badge: "Script Starter",
          unlock: "Template script 45 detik",
        },
        portfolio: "Script pendek pertama",
      },
      {
        title: "Misi 3 — Siapkan Konten untuk Income",
        goal: "Mulai menghubungkan konten dengan peluang penghasilan.",
        intro: "AI mulai menggeser fokusmu dari belajar ke menghasilkan.",
        module: [
          "Konten bisa jadi pintu masuk affiliate, jasa, atau personal branding.",
          "CTA sederhana sudah cukup untuk tahap awal.",
          "Pendapatan pertama sering datang dari konsistensi + penawaran yang jelas.",
        ],
        steps: [
          "Pilih konten terbaikmu.",
          "Tentukan apa yang mau dijual/ditawarkan.",
          "Tambahkan CTA sederhana.",
          "Siapkan 1 posting yang siap dipublikasikan.",
        ],
        resources: {
          youtube: [
            {
              title: "Monetisasi konten pemula",
              url: "https://www.youtube.com/results?search_query=monetisasi+konten+pemula",
            },
          ],
          content: [
            {
              title: "Cari contoh CTA konten affiliate",
              url: "https://www.google.com/search?q=content+affiliate+cta+example",
            },
          ],
        },
        questions: [
          "Apa langkah setelah orang melihat kontenmu?",
          "Apa yang kamu tawarkan?",
          "CTA-mu jelas atau tidak?",
          "Siapa target penontonmu?",
        ],
        task: "Buat 1 konten dengan CTA sederhana untuk langkah penghasilan pertama.",
        checklist: [
          "Sudah pilih konten",
          "Sudah riset CTA",
          "Sudah tentukan penawaran",
          "Sudah siapkan 1 posting",
        ],
        reward: {
          xp: 75,
          points: 30,
          badge: "Ready Creator",
          unlock: "Template CTA monetisasi",
        },
        portfolio: "Konten pertama dengan CTA monetisasi",
      },
    ],
  },
  Designer: {
    icon: "🎨",
    desc: "Fokus ke desain thumbnail, poster, social media, dan visual yang siap dijual.",
    tags: ["Thumbnail", "Poster", "Canva", "Branding"],
    mentorBase:
      "Kamu harus belajar membuat visual yang jelas, menarik, dan punya nilai jual.",
    skills: [
      "Komposisi",
      "Typography",
      "Warna",
      "Layout Promosi",
      "Portofolio",
    ],
    incomeSteps: [
      "Buat 3 desain demo.",
      "Pilih niche client awal seperti UMKM atau event.",
      "Tawarkan jasa desain sederhana.",
      "Gunakan before-after untuk promosi.",
    ],
    missions: [
      {
        title: "Misi 1 — Analisa Visual yang Menjual",
        goal: "Memahami kenapa satu desain terlihat lebih menarik daripada yang lain.",
        intro:
          "AI ingin kamu belajar dari desain nyata sebelum mulai membuat sendiri.",
        module: [
          "Desain kuat punya fokus visual.",
          "Teks harus mudah dibaca.",
          "Warna mendukung pesan, bukan mengganggu.",
        ],
        steps: [
          "Lihat 3 thumbnail/poster.",
          "Catat warna utama dan fokus visual.",
          "Bandingkan desain rapi vs ramai.",
          "Tulis pelajaran yang kamu dapat.",
        ],
        resources: {
          youtube: [
            {
              title: "Belajar desain thumbnail pemula",
              url: "https://www.youtube.com/results?search_query=belajar+desain+thumbnail+pemula",
            },
          ],
          content: [
            {
              title: "Cari contoh thumbnail bagus",
              url: "https://www.google.com/search?q=best+youtube+thumbnail+examples",
            },
          ],
        },
        questions: [
          "Fokus visualnya apa?",
          "Teksnya jelas atau tidak?",
          "Warna apa yang dominan?",
          "Kenapa desain ini lebih kuat?",
        ],
        task: "Analisa 2 desain dan tulis 3 poin yang ingin kamu tiru.",
        checklist: [
          "Sudah nonton tutorial",
          "Sudah buka contoh desain",
          "Sudah analisa 2 desain",
          "Sudah menulis 3 poin",
        ],
        reward: {
          xp: 50,
          points: 20,
          badge: "Visual Reader",
          unlock: "Checklist analisa desain",
        },
        portfolio: "Catatan analisa desain pertama",
      },
      {
        title: "Misi 2 — Recreate Desain",
        goal: "Belajar dengan meniru struktur desain yang bagus.",
        intro:
          "Hari ini kamu tidak mulai dari kosong. Kamu belajar meniru struktur agar cepat berkembang.",
        module: [
          "Meniru struktur adalah cara cepat belajar layout.",
          "Perhatikan hierarki: judul, gambar, pendukung.",
          "Gunakan elemen seperlunya.",
        ],
        steps: [
          "Pilih 1 desain referensi.",
          "Buat ulang dengan gaya sendiri.",
          "Sesuaikan teks dan warna.",
          "Simpan hasil final.",
        ],
        resources: {
          youtube: [
            {
              title: "Canva recreate thumbnail",
              url: "https://www.youtube.com/results?search_query=canva+thumbnail+recreate+tutorial",
            },
          ],
          content: [
            {
              title: "Cari contoh poster modern",
              url: "https://www.google.com/search?q=modern+poster+design+examples",
            },
          ],
        },
        questions: [
          "Bagian mana yang paling susah ditiru?",
          "Apakah hasilmu tetap rapi?",
          "Apa yang perlu disederhanakan?",
          "Apa nilai jual desainmu?",
        ],
        task: "Buat 1 thumbnail atau poster versi hasil recreate.",
        checklist: [
          "Sudah pilih referensi",
          "Sudah lihat tutorial",
          "Sudah membuat ulang",
          "Sudah menyimpan hasil",
        ],
        reward: {
          xp: 60,
          points: 22,
          badge: "Recreate Builder",
          unlock: "Template thumbnail siap edit",
        },
        portfolio: "Thumbnail/poster recreate pertama",
      },
      {
        title: "Misi 3 — Desain untuk Client Pertama",
        goal: "Mengubah hasil latihan menjadi sampel jasa.",
        intro:
          "Sekarang fokusnya mulai ke penghasilan. Hasilmu harus layak ditunjukkan ke calon client.",
        module: [
          "Sampel client harus jelas manfaatnya.",
          "Visual promosi harus menonjolkan pesan utama.",
          "Tunjukkan hasil yang bisa langsung dipakai.",
        ],
        steps: [
          "Pilih niche client.",
          "Buat 1 desain promosi untuk niche itu.",
          "Tulis deskripsi singkat jasa.",
          "Simpan ke portofolio.",
        ],
        resources: {
          youtube: [
            {
              title: "Portofolio desain pemula",
              url: "https://www.youtube.com/results?search_query=portofolio+desain+pemula",
            },
          ],
          content: [
            {
              title: "Cari contoh portofolio desain",
              url: "https://www.google.com/search?q=graphic+design+portfolio+examples",
            },
          ],
        },
        questions: [
          "Siapa calon client desain ini?",
          "Masalah apa yang dibantu?",
          "Apa yang membuat desainmu layak dipakai?",
          "Apa yang akan kamu perbaiki?",
        ],
        task: "Buat 1 desain promosi dan 1 kalimat penawaran jasa.",
        checklist: [
          "Sudah pilih niche client",
          "Sudah buat desain promosi",
          "Sudah lihat contoh portofolio",
          "Sudah simpan hasil",
        ],
        reward: {
          xp: 75,
          points: 30,
          badge: "Client Design Ready",
          unlock: "Template penawaran jasa desain",
        },
        portfolio: "Desain promosi untuk calon client pertama",
      },
    ],
  },
  Builder: {
    icon: "💻",
    desc: "Belajar web sederhana, landing page, dan tools kecil yang bisa dijual.",
    tags: ["HTML", "CSS", "Landing Page", "UI"],
    mentorBase:
      "Fokusmu adalah membuat tampilan rapi yang punya fungsi nyata dan siap jadi produk atau jasa.",
    skills: [
      "Struktur HTML",
      "Layout CSS",
      "Hero Section",
      "CTA",
      "Mini Project",
    ],
    incomeSteps: [
      "Buat 1 landing page demo.",
      "Simpan screenshot dan hasil live demo.",
      "Tawarkan ke UMKM atau teman usaha.",
      "Jual template atau jasa edit web sederhana.",
    ],
    missions: [
      {
        title: "Misi 1 — Baca Struktur Landing Page",
        goal: "Memahami susunan halaman yang terasa profesional.",
        intro:
          "AI mengarahkanmu belajar dari struktur web nyata sebelum membangun sendiri.",
        module: [
          "Landing page menjawab: ini apa, untuk siapa, dan apa langkah berikutnya.",
          "Hero section harus jelas dan kuat.",
          "CTA tidak boleh membingungkan.",
        ],
        steps: [
          "Lihat 2 landing page.",
          "Catat urutan section.",
          "Perhatikan headline, CTA, dan card fitur.",
          "Tulis struktur yang ingin kamu tiru.",
        ],
        resources: {
          youtube: [
            {
              title: "Belajar landing page HTML CSS",
              url: "https://www.youtube.com/results?search_query=landing+page+html+css+tutorial+indonesia",
            },
          ],
          content: [
            {
              title: "Cari contoh landing page modern",
              url: "https://www.google.com/search?q=modern+landing+page+examples",
            },
          ],
        },
        questions: [
          "Apa headline utamanya?",
          "CTA-nya apa?",
          "Section apa saja yang tampil?",
          "Apa yang membuat tampilannya rapi?",
        ],
        task: "Tulis kerangka landing page 1 halaman.",
        checklist: [
          "Sudah tonton tutorial",
          "Sudah lihat 2 contoh",
          "Sudah catat struktur",
          "Sudah menulis kerangka",
        ],
        reward: {
          xp: 55,
          points: 20,
          badge: "Page Reader",
          unlock: "Template struktur landing page",
        },
        portfolio: "Kerangka landing page pertama",
      },
      {
        title: "Misi 2 — Bangun Hero Section",
        goal: "Mulai membuat bagian paling penting dari landing page.",
        intro:
          "Hari ini kamu tidak cuma analisa, tapi langsung membangun blok inti.",
        module: [
          "Hero section berisi headline, subheadline, dan CTA.",
          "Visual harus bersih dan fokus.",
          "Card kecil bisa menambah rasa profesional.",
        ],
        steps: [
          "Pilih tema project.",
          "Buat headline dan subheadline.",
          "Tambahkan tombol CTA.",
          "Rapikan spacing dan visual.",
        ],
        resources: {
          youtube: [
            {
              title: "Cara membuat hero section modern",
              url: "https://www.youtube.com/results?search_query=hero+section+html+css+tutorial",
            },
          ],
          content: [
            {
              title: "Cari contoh hero section modern",
              url: "https://www.google.com/search?q=hero+section+examples",
            },
          ],
        },
        questions: [
          "Apa pesan utama hero-mu?",
          "CTA-nya jelas?",
          "Spacing dan visual sudah enak dilihat?",
          "Apa yang perlu disederhanakan?",
        ],
        task: "Buat 1 hero section sederhana.",
        checklist: [
          "Sudah pilih tema",
          "Sudah lihat referensi",
          "Sudah buat headline CTA",
          "Sudah merapikan visual",
        ],
        reward: {
          xp: 62,
          points: 24,
          badge: "Hero Builder",
          unlock: "Template hero section premium",
        },
        portfolio: "Hero section pertama",
      },
      {
        title: "Misi 3 — Siapkan Demo untuk Dijual",
        goal: "Mengarahkan project kecilmu ke peluang penghasilan.",
        intro:
          "AI mulai mengubah latihanmu menjadi demo yang bisa dipakai menawarkan jasa.",
        module: [
          "Calon client lebih cepat paham jika melihat demo.",
          "Tunjukkan hasil dan manfaat, bukan hanya kode.",
          "Penawaran jasa harus sederhana dan jelas.",
        ],
        steps: [
          "Pilih demo terbaik.",
          "Tambahkan section manfaat.",
          "Siapkan screenshot.",
          "Tulis penawaran singkat jasa web.",
        ],
        resources: {
          youtube: [
            {
              title: "Cara bikin portofolio web developer pemula",
              url: "https://www.youtube.com/results?search_query=portofolio+web+developer+pemula",
            },
          ],
          content: [
            {
              title: "Cari contoh portofolio frontend",
              url: "https://www.google.com/search?q=frontend+portfolio+examples",
            },
          ],
        },
        questions: [
          "Apa manfaat demo ini?",
          "Untuk siapa?",
          "Apa bagian yang paling kuat?",
          "Apa yang harus diperbaiki sebelum ditawarkan?",
        ],
        task: "Siapkan 1 demo landing page + 1 teks penawaran jasa.",
        checklist: [
          "Sudah pilih demo",
          "Sudah tambah manfaat",
          "Sudah ambil screenshot",
          "Sudah tulis penawaran",
        ],
        reward: {
          xp: 78,
          points: 32,
          badge: "Web Offer Ready",
          unlock: "Template penawaran landing page",
        },
        portfolio: "Demo landing page untuk calon client",
      },
    ],
  },
  Seller: {
    icon: "🛍️",
    desc: "Fokus pada copywriting, offer, affiliate, dan jualan online yang terarah.",
    tags: ["Offer", "Caption", "Affiliate", "WA"],
    mentorBase: "Fokusmu adalah mengubah perhatian menjadi aksi dan penjualan.",
    skills: ["Offer", "Copywriting", "CTA", "Promosi WA/IG", "Monetisasi"],
    incomeSteps: [
      "Tentukan produk/jasa sederhana.",
      "Buat 3 caption promosi.",
      "Tes promosi ke lingkaran terdekat.",
      "Catat respon dan perbaiki offer.",
    ],
    missions: [
      {
        title: "Misi 1 — Bedah Caption Jualan",
        goal: "Belajar membaca struktur caption yang mendorong aksi.",
        intro:
          "AI akan membimbingmu membedakan caption biasa dan caption yang menjual.",
        module: [
          "Caption jualan yang bagus menyentuh masalah, manfaat, dan ajakan.",
          "Jangan terlalu panjang di awal.",
          "CTA harus jelas.",
        ],
        steps: [
          "Lihat 3 caption promosi.",
          "Catat opening, manfaat, dan CTA.",
          "Bandingkan yang lemah dan yang kuat.",
          "Tulis kesimpulanmu.",
        ],
        resources: {
          youtube: [
            {
              title: "Belajar copywriting jualan pemula",
              url: "https://www.youtube.com/results?search_query=copywriting+jualan+untuk+pemula",
            },
          ],
          content: [
            {
              title: "Cari contoh caption promosi",
              url: "https://www.google.com/search?q=contoh+caption+jualan+menarik",
            },
          ],
        },
        questions: [
          "Masalah apa yang disentuh?",
          "Manfaat utamanya apa?",
          "CTA-nya kuat?",
          "Apa yang ingin kamu tiru?",
        ],
        task: "Analisa 2 caption dan tulis 3 poin penting.",
        checklist: [
          "Sudah tonton tutorial",
          "Sudah buka contoh caption",
          "Sudah analisa 2 caption",
          "Sudah menulis poin penting",
        ],
        reward: {
          xp: 48,
          points: 18,
          badge: "Offer Reader",
          unlock: "Template analisa caption",
        },
        portfolio: "Catatan analisa caption pertama",
      },
      {
        title: "Misi 2 — Tulis 3 Offer",
        goal: "Belajar menyusun penawaran sederhana tapi jelas.",
        intro: "Hari ini kamu mulai membuat penawaran milikmu sendiri.",
        module: [
          "Offer yang bagus sederhana, jelas, dan relevan.",
          "Fokus pada manfaat utama.",
          "Jangan terlalu banyak janji.",
        ],
        steps: [
          "Pilih 1 produk/jasa.",
          "Tulis masalah yang ingin dibantu.",
          "Tulis 3 versi penawaran.",
          "Pilih yang paling kuat.",
        ],
        resources: {
          youtube: [
            {
              title: "Cara membuat offer produk",
              url: "https://www.youtube.com/results?search_query=cara+membuat+offer+produk",
            },
          ],
          content: [
            {
              title: "Cari contoh offer sederhana",
              url: "https://www.google.com/search?q=sales+offer+example",
            },
          ],
        },
        questions: [
          "Masalah apa yang kamu bantu?",
          "Apa manfaat utama offer-mu?",
          "Bahasanya mudah dipahami?",
          "Versi mana yang paling kuat?",
        ],
        task: "Tulis 3 offer untuk produk atau jasa pilihanmu.",
        checklist: [
          "Sudah pilih produk/jasa",
          "Sudah lihat contoh offer",
          "Sudah menulis 3 offer",
          "Sudah pilih offer terbaik",
        ],
        reward: {
          xp: 58,
          points: 22,
          badge: "Offer Writer",
          unlock: "Template 3 rumus offer",
        },
        portfolio: "3 offer pertama",
      },
      {
        title: "Misi 3 — Siapkan Promosi untuk Income Pertama",
        goal: "Mulai menghubungkan skill jualan dengan penghasilan nyata.",
        intro:
          "Sekarang AI mulai mengarahkanmu untuk aksi nyata ke calon pembeli.",
        module: [
          "Promosi awal tidak harus besar.",
          "Yang penting jelas: untuk siapa, manfaat apa, dan cara order.",
          "Penjualan pertama sering datang dari lingkaran terdekat.",
        ],
        steps: [
          "Pilih offer terbaik.",
          "Buat caption promosi singkat.",
          "Siapkan CTA order.",
          "Tentukan ke mana akan diposting.",
        ],
        resources: {
          youtube: [
            {
              title: "Jualan pertama dari WhatsApp",
              url: "https://www.youtube.com/results?search_query=jualan+pertama+dari+whatsapp",
            },
          ],
          content: [
            {
              title: "Cari contoh promosi WA",
              url: "https://www.google.com/search?q=whatsapp+selling+message+example",
            },
          ],
        },
        questions: [
          "Kemana promosi akan diposting?",
          "CTA order sudah jelas?",
          "Apa manfaat utama yang ditonjolkan?",
          "Apa yang akan kamu uji lebih dulu?",
        ],
        task: "Buat 1 caption promosi siap posting + 1 CTA order.",
        checklist: [
          "Sudah pilih offer terbaik",
          "Sudah bikin caption",
          "Sudah bikin CTA",
          "Sudah tentukan channel posting",
        ],
        reward: {
          xp: 74,
          points: 30,
          badge: "First Sales Ready",
          unlock: "Template pesan closing",
        },
        portfolio: "Caption promosi siap posting",
      },
    ],
  },
};

const aiResourcePools = {
  Editor: {
    tutorial: {
      0: [
        {
          title: "YouTube: belajar hook short video & clipper",
          url: "https://www.youtube.com/results?search_query=hook+short+video+clipper+tutorial",
        },
        {
          title: "YouTube: tutorial capcut hook video cepat",
          url: "https://www.youtube.com/results?search_query=capcut+hook+video+tutorial",
        },
        {
          title: "YouTube: cara bikin opening video tidak di-skip",
          url: "https://www.youtube.com/results?search_query=opening+video+agar+tidak+di+skip",
        },
      ],
      1: [
        {
          title: "YouTube: tutorial pacing edit video pendek",
          url: "https://www.youtube.com/results?search_query=pacing+edit+video+pendek+tutorial",
        },
        {
          title: "YouTube: cara potong video biar cepat dan enak",
          url: "https://www.youtube.com/results?search_query=cara+potong+video+biar+cepat+dan+enak",
        },
        {
          title: "YouTube: teknik subtitle dan zoom untuk retention",
          url: "https://www.youtube.com/results?search_query=subtitle+zoom+retention+shorts+tutorial",
        },
      ],
      2: [
        {
          title: "YouTube: bikin portofolio editor video pemula",
          url: "https://www.youtube.com/results?search_query=portofolio+editor+video+pemula",
        },
        {
          title: "YouTube: cara tawarkan jasa clipper",
          url: "https://www.youtube.com/results?search_query=cara+tawarkan+jasa+clipper+video",
        },
        {
          title: "YouTube: susun sample edit untuk client",
          url: "https://www.youtube.com/results?search_query=sample+edit+untuk+client+video+editor",
        },
      ],
    },
    content: {
      0: [
        {
          title: "TikTok: contoh hook clipper FYP",
          url: "https://www.tiktok.com/search?q=clipper%20hook%20viral",
        },
        {
          title: "Instagram: reels clip podcast viral",
          url: "https://www.instagram.com/explore/tags/clippodcast/",
        },
        {
          title: "YouTube Shorts: contoh opening video viral",
          url: "https://www.youtube.com/results?search_query=viral+shorts+opening+hook",
        },
        {
          title: "TikTok: short podcast clip yang ramai",
          url: "https://www.tiktok.com/search?q=podcast%20clip%20viral",
        },
        {
          title: "Instagram: reels short clip storytelling",
          url: "https://www.instagram.com/explore/tags/storytelling/",
        },
      ],
      1: [
        {
          title: "TikTok: clipper dengan pacing cepat",
          url: "https://www.tiktok.com/search?q=fast%20paced%20clipper%20video",
        },
        {
          title: "Instagram: reels edit cepat subtitle kuat",
          url: "https://www.instagram.com/explore/tags/videoeditingreels/",
        },
        {
          title: "YouTube Shorts: short edit cepat retention tinggi",
          url: "https://www.youtube.com/results?search_query=fast+paced+short+edit+viral",
        },
        {
          title: "TikTok: contoh subtitle + zoom clip FYP",
          url: "https://www.tiktok.com/search?q=subtitle%20zoom%20viral%20edit",
        },
        {
          title: "Instagram: reels clip interview viral",
          url: "https://www.instagram.com/explore/tags/reelsediting/",
        },
      ],
      2: [
        {
          title: "TikTok: contoh portofolio jasa editor",
          url: "https://www.tiktok.com/search?q=video%20editor%20portfolio",
        },
        {
          title: "Instagram: reels hasil edit before after",
          url: "https://www.instagram.com/explore/tags/beforeafteredit/",
        },
        {
          title: "YouTube Shorts: sample edit untuk client",
          url: "https://www.youtube.com/results?search_query=video+editor+portfolio+shorts",
        },
        {
          title: "TikTok: konten promosi jasa edit video",
          url: "https://www.tiktok.com/search?q=jasa%20edit%20video%20promosi",
        },
      ],
    },
  },
  Creator: {
    tutorial: {
      0: [
        {
          title: "YouTube: cara riset ide konten yang dicari audiens",
          url: "https://www.youtube.com/results?search_query=riset+ide+konten+yang+dicari+audiens",
        },
        {
          title: "YouTube: menemukan angle konten viral",
          url: "https://www.youtube.com/results?search_query=angle+konten+viral+tutorial",
        },
        {
          title: "YouTube: riset konten niche pemula",
          url: "https://www.youtube.com/results?search_query=riset+konten+niche+pemula",
        },
      ],
      1: [
        {
          title: "YouTube: tutorial script video pendek",
          url: "https://www.youtube.com/results?search_query=script+video+pendek+tutorial",
        },
        {
          title: "YouTube: cara bikin storytelling singkat",
          url: "https://www.youtube.com/results?search_query=storytelling+video+pendek+tutorial",
        },
        {
          title: "YouTube: susun hook dan CTA creator",
          url: "https://www.youtube.com/results?search_query=hook+dan+cta+untuk+creator",
        },
      ],
      2: [
        {
          title: "YouTube: monetisasi konten pemula",
          url: "https://www.youtube.com/results?search_query=monetisasi+konten+pemula",
        },
        {
          title: "YouTube: cara soft selling di konten",
          url: "https://www.youtube.com/results?search_query=soft+selling+di+konten+tutorial",
        },
        {
          title: "YouTube: affiliate lewat konten pendek",
          url: "https://www.youtube.com/results?search_query=affiliate+lewat+konten+pendek",
        },
      ],
    },
    content: {
      0: [
        {
          title: "TikTok: contoh konten niche viral untuk riset ide",
          url: "https://www.tiktok.com/search?q=konten%20viral%20niche",
        },
        {
          title: "Instagram: reels creator dengan angle kuat",
          url: "https://www.instagram.com/explore/tags/contentcreator/",
        },
        {
          title: "YouTube Shorts: contoh hook creator yang ramai",
          url: "https://www.youtube.com/results?search_query=creator+hook+viral+shorts",
        },
        {
          title: "TikTok: ide konten storytelling yang FYP",
          url: "https://www.tiktok.com/search?q=storytelling%20viral",
        },
      ],
      1: [
        {
          title: "TikTok: contoh creator dengan script rapi",
          url: "https://www.tiktok.com/search?q=creator%20script%20viral",
        },
        {
          title: "Instagram: reels storytelling singkat",
          url: "https://www.instagram.com/explore/tags/storytellingreels/",
        },
        {
          title: "YouTube Shorts: short video dengan script padat",
          url: "https://www.youtube.com/results?search_query=shorts+script+padat+viral",
        },
      ],
      2: [
        {
          title: "TikTok: contoh CTA affiliate di konten",
          url: "https://www.tiktok.com/search?q=affiliate%20cta%20content",
        },
        {
          title: "Instagram: reels soft selling yang natural",
          url: "https://www.instagram.com/explore/tags/softselling/",
        },
        {
          title: "YouTube Shorts: konten monetisasi kreator",
          url: "https://www.youtube.com/results?search_query=monetized+creator+shorts+example",
        },
      ],
    },
  },
  Designer: {
    tutorial: {
      0: [
        {
          title: "YouTube: belajar analisa thumbnail dan poster",
          url: "https://www.youtube.com/results?search_query=analisa+thumbnail+poster+tutorial",
        },
        {
          title: "YouTube: dasar komposisi desain pemula",
          url: "https://www.youtube.com/results?search_query=komposisi+desain+grafis+pemula",
        },
        {
          title: "YouTube: memahami visual hierarchy desain",
          url: "https://www.youtube.com/results?search_query=visual+hierarchy+design+tutorial",
        },
      ],
      1: [
        {
          title: "YouTube: tutorial recreate desain di Canva",
          url: "https://www.youtube.com/results?search_query=recreate+design+canva+tutorial",
        },
        {
          title: "YouTube: bikin thumbnail modern",
          url: "https://www.youtube.com/results?search_query=thumbnail+modern+canva+tutorial",
        },
        {
          title: "YouTube: cara meniru layout tanpa menjiplak",
          url: "https://www.youtube.com/results?search_query=belajar+layout+desain+dengan+recreate",
        },
      ],
      2: [
        {
          title: "YouTube: portofolio desain untuk client",
          url: "https://www.youtube.com/results?search_query=portofolio+desain+untuk+client",
        },
        {
          title: "YouTube: bikin sampel desain jualan",
          url: "https://www.youtube.com/results?search_query=sampel+desain+jualan+untuk+client",
        },
        {
          title: "YouTube: cara tawarkan jasa desain pemula",
          url: "https://www.youtube.com/results?search_query=cara+tawarkan+jasa+desain+pemula",
        },
      ],
    },
    content: {
      0: [
        {
          title: "Instagram: referensi desain carousel & poster modern",
          url: "https://www.instagram.com/explore/tags/designinspiration/",
        },
        {
          title: "TikTok: contoh thumbnail dan poster yang ramai",
          url: "https://www.tiktok.com/search?q=poster%20design%20viral",
        },
        {
          title: "Instagram: contoh thumbnail visual kuat",
          url: "https://www.instagram.com/explore/tags/thumbnaildesign/",
        },
        {
          title: "TikTok: desain promosi UMKM yang menarik",
          url: "https://www.tiktok.com/search?q=desain%20promosi%20umkm",
        },
      ],
      1: [
        {
          title: "Instagram: desain recreate before-after",
          url: "https://www.instagram.com/explore/tags/designrecreation/",
        },
        {
          title: "TikTok: recreate desain canva yang bagus",
          url: "https://www.tiktok.com/search?q=recreate%20design%20canva",
        },
        {
          title: "Instagram: layout poster modern",
          url: "https://www.instagram.com/explore/tags/posterlayout/",
        },
      ],
      2: [
        {
          title: "Instagram: portofolio desain yang siap jual",
          url: "https://www.instagram.com/explore/tags/designportfolio/",
        },
        {
          title: "TikTok: contoh jual jasa desain",
          url: "https://www.tiktok.com/search?q=jasa%20desain%20grafis",
        },
        {
          title: "Instagram: desain promosi untuk client lokal",
          url: "https://www.instagram.com/explore/tags/socialmediadesign/",
        },
      ],
    },
  },
  Builder: {
    tutorial: {
      0: [
        {
          title: "YouTube: belajar struktur landing page modern",
          url: "https://www.youtube.com/results?search_query=struktur+landing+page+modern+tutorial",
        },
        {
          title: "YouTube: analisa layout website pemula",
          url: "https://www.youtube.com/results?search_query=analisa+layout+website+pemula",
        },
        {
          title: "YouTube: belajar section web yang menjual",
          url: "https://www.youtube.com/results?search_query=section+website+yang+menjual+tutorial",
        },
      ],
      1: [
        {
          title: "YouTube: tutorial hero section HTML CSS",
          url: "https://www.youtube.com/results?search_query=hero+section+html+css+tutorial",
        },
        {
          title: "YouTube: buat CTA dan headline landing page",
          url: "https://www.youtube.com/results?search_query=cta+headline+landing+page+tutorial",
        },
        {
          title: "YouTube: UI section modern tanpa framework",
          url: "https://www.youtube.com/results?search_query=ui+section+modern+html+css",
        },
      ],
      2: [
        {
          title: "YouTube: cara siapkan demo web untuk client",
          url: "https://www.youtube.com/results?search_query=demo+web+untuk+client+pemula",
        },
        {
          title: "YouTube: bikin portofolio frontend pemula",
          url: "https://www.youtube.com/results?search_query=portofolio+frontend+pemula",
        },
        {
          title: "YouTube: tawarkan jasa landing page",
          url: "https://www.youtube.com/results?search_query=jasa+landing+page+pemula",
        },
      ],
    },
    content: {
      0: [
        {
          title: "Dribbble: contoh landing page modern",
          url: "https://dribbble.com/search/landing%20page",
        },
        {
          title: "Behance: referensi layout landing page",
          url: "https://www.behance.net/search/projects?search=landing%20page",
        },
        {
          title: "Awwwards: inspirasi website rapi",
          url: "https://www.awwwards.com/websites/",
        },
        {
          title: "YouTube Shorts: inspirasi hero section website",
          url: "https://www.youtube.com/results?search_query=hero+section+website+shorts",
        },
      ],
      1: [
        {
          title: "Dribbble: hero section dengan CTA kuat",
          url: "https://dribbble.com/search/hero%20section",
        },
        {
          title: "Behance: inspirasi hero website modern",
          url: "https://www.behance.net/search/projects?search=hero%20section",
        },
        {
          title: "YouTube Shorts: contoh landing page hero",
          url: "https://www.youtube.com/results?search_query=landing+page+hero+shorts",
        },
      ],
      2: [
        {
          title: "Dribbble: portofolio web developer",
          url: "https://dribbble.com/search/web%20portfolio",
        },
        {
          title: "Behance: contoh portfolio frontend",
          url: "https://www.behance.net/search/projects?search=frontend%20portfolio",
        },
        {
          title: "YouTube Shorts: demo landing page untuk client",
          url: "https://www.youtube.com/results?search_query=landing+page+for+client+shorts",
        },
      ],
    },
  },
  Seller: {
    tutorial: {
      0: [
        {
          title: "YouTube: belajar bedah caption jualan",
          url: "https://www.youtube.com/results?search_query=bedah+caption+jualan+tutorial",
        },
        {
          title: "YouTube: copywriting pemula untuk jualan",
          url: "https://www.youtube.com/results?search_query=copywriting+pemula+untuk+jualan",
        },
        {
          title: "YouTube: susun CTA yang bikin orang chat",
          url: "https://www.youtube.com/results?search_query=cta+yang+bikin+orang+chat",
        },
      ],
      1: [
        {
          title: "YouTube: cara bikin offer sederhana",
          url: "https://www.youtube.com/results?search_query=cara+bikin+offer+sederhana",
        },
        {
          title: "YouTube: rumus penawaran produk atau jasa",
          url: "https://www.youtube.com/results?search_query=rumus+offer+produk+jasa",
        },
        {
          title: "YouTube: membuat angle promosi yang masuk",
          url: "https://www.youtube.com/results?search_query=angle+promosi+yang+masuk",
        },
      ],
      2: [
        {
          title: "YouTube: promosi pertama lewat WhatsApp",
          url: "https://www.youtube.com/results?search_query=promosi+pertama+lewat+whatsapp",
        },
        {
          title: "YouTube: closing sederhana untuk pemula",
          url: "https://www.youtube.com/results?search_query=closing+sederhana+untuk+pemula",
        },
        {
          title: "YouTube: jualan affiliate dari konten pendek",
          url: "https://www.youtube.com/results?search_query=jualan+affiliate+dari+konten+pendek",
        },
      ],
    },
    content: {
      0: [
        {
          title: "TikTok: contoh caption jualan yang ramai",
          url: "https://www.tiktok.com/search?q=caption%20jualan%20viral",
        },
        {
          title: "Instagram: reels promosi dengan CTA jelas",
          url: "https://www.instagram.com/explore/tags/salescopy/",
        },
        {
          title: "TikTok: soft selling yang natural",
          url: "https://www.tiktok.com/search?q=soft%20selling%20viral",
        },
      ],
      1: [
        {
          title: "TikTok: contoh offer produk yang menarik",
          url: "https://www.tiktok.com/search?q=offer%20produk%20menarik",
        },
        {
          title: "Instagram: caption promosi yang menjual",
          url: "https://www.instagram.com/explore/tags/copywritingtips/",
        },
        {
          title: "TikTok: angle promosi affiliate",
          url: "https://www.tiktok.com/search?q=affiliate%20promotion%20viral",
        },
      ],
      2: [
        {
          title: "TikTok: promosi WA dan status jualan",
          url: "https://www.tiktok.com/search?q=status%20jualan%20wa",
        },
        {
          title: "Instagram: reels jualan dengan CTA order",
          url: "https://www.instagram.com/explore/tags/sellingtips/",
        },
        {
          title: "TikTok: contoh closing order yang ringan",
          url: "https://www.tiktok.com/search?q=closing%20jualan%20chat",
        },
      ],
    },
  },
};

function pickRotatingItems(items, count, seed = 0) {
  if (!Array.isArray(items) || !items.length) return [];
  const start = ((seed % items.length) + items.length) % items.length;
  const out = [];
  for (let i = 0; i < Math.min(count, items.length); i++)
    out.push(items[(start + i) % items.length]);
  return out;
}

function getMissionIndex(state) {
  const role = getRoleData(state);
  return Math.min(getCompletedCount(state), role.missions.length - 1);
}

function buildAIRichResources(state, mission) {
  const roleName = state.role || getRoleFromInterest(state.interest);
  const pool = aiResourcePools[roleName];
  const missionIndex = getMissionIndex(state);
  const tutorialPool =
    (pool &&
      pool.tutorial &&
      (pool.tutorial[missionIndex] || pool.tutorial[0])) ||
    (mission.resources && mission.resources.youtube) ||
    [];
  const contentPool =
    (pool && pool.content && (pool.content[missionIndex] || pool.content[0])) ||
    (mission.resources && mission.resources.content) ||
    [];
  const dailySeed = new Date().getDate();
  const seed =
    (state.streak || 1) +
    missionIndex +
    (roleName ? roleName.length : 0) +
    dailySeed;
  const tutorials = pickRotatingItems(
    tutorialPool,
    Math.min(2, tutorialPool.length || 2),
    seed,
  );
  const content = pickRotatingItems(
    contentPool,
    Math.min(3, contentPool.length || 3),
    seed + 1,
  );
  return {
    youtube: tutorials.length
      ? tutorials
      : (mission.resources && mission.resources.youtube) || [],
    content: content.length
      ? content
      : (mission.resources && mission.resources.content) || [],
  };
}

function createDefaultState() {
  return {
    started: false,
    name: "",
    goal: "Freelance",
    studyTime: "30 menit",
    style: "Praktik langsung",
    interest: "Video Editing",
    role: "",
    targetIncome: 1000000,
    currentIncome: 0,
    xp: 0,
    points: 0,
    streak: 0,
    phase: "Discover",
    completedMissionIndices: {},
    claimDate: "",
    badges: [],
    unlocks: [],
    portfolio: [],
    history: [],
    chatHistory: [
      {
        who: "ai",
        text: "Halo, aku AI Mentor-mu. Aku bantu kamu belajar terarah sampai siap menghasilkan. Ceritakan kendalamu atau minta saran langsung.",
      },
    ],
  };
}

function getState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return createDefaultState();
  try {
    return { ...createDefaultState(), ...JSON.parse(raw) };
  } catch {
    return createDefaultState();
  }
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}
function resetState() {
  localStorage.removeItem(STORAGE_KEY);
}
function qs(sel) {
  return document.querySelector(sel);
}
function el(tag, cls, html) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (html !== undefined) n.innerHTML = html;
  return n;
}
const todayStr = () => new Date().toISOString().slice(0, 10);

function getRoleFromInterest(interest) {
  if (interest === "Coding") return "Builder";
  if (interest === "Design") return "Designer";
  if (interest === "Jualan Online") return "Seller";
  if (interest === "Content") return "Creator";
  return "Editor";
}

function getRoleData(state) {
  return roles[state.role] || roles.Editor;
}

function getCompletedCount(state) {
  return (state.completedMissionIndices[state.role] || []).length;
}

function getCurrentMission(state) {
  const role = getRoleData(state);
  const idx = getCompletedCount(state);
  return role.missions[Math.min(idx, role.missions.length - 1)];
}

function isAllRoleMissionsDone(state) {
  const role = getRoleData(state);
  return getCompletedCount(state) >= role.missions.length;
}

function updatePhaseAndEarn(state) {
  const completed = getCompletedCount(state);
  if (completed <= 0) state.phase = "Discover";
  else if (completed === 1) state.phase = "Learn";
  else if (completed === 2) state.phase = "Build";
  else state.phase = "Ready to Earn";

  const role = getRoleData(state);
  const skillPortion = Math.min(
    70,
    Math.round((completed / role.missions.length) * 70),
  );
  const portfolioPortion = Math.min(15, state.portfolio.length * 5);
  const incomePlanPortion = Math.min(
    15,
    state.currentIncome > 0 ? 15 : completed > 1 ? 8 : 0,
  );
  state.earn = Math.min(
    100,
    skillPortion + portfolioPortion + incomePlanPortion,
  );
}

function setupInterestChips() {
  const group = qs("#interestGroup");
  if (!group) return;
  group.addEventListener("click", (e) => {
    if (!e.target.classList.contains("chip")) return;
    [...group.querySelectorAll(".chip")].forEach((ch) =>
      ch.classList.remove("active"),
    );
    e.target.classList.add("active");
  });
}

function setupOnboarding() {
  const form = qs("#onboardingForm");
  if (!form) return;
  const state = getState();
  if (state.started) {
    window.location.replace("dashboard.html");
    return;
  }
  setupInterestChips();
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const s = getState();
    s.started = true;
    s.name = qs("#name").value.trim() || "Kak";
    s.goal = qs("#goal").value;
    s.studyTime = qs("#studyTime").value;
    s.style = qs("#style").value;
    s.interest = qs("#interestGroup .chip.active").dataset.value;
    s.targetIncome =
      parseInt(qs("#targetIncome").value.replace(/[^\d]/g, ""), 10) || 1000000;
    s.role = getRoleFromInterest(s.interest);
    s.streak = 1;
    s.history.unshift(
      `Memulai perjalanan sebagai ${s.role} dengan target penghasilan Rp ${formatNumber(s.targetIncome)}.`,
    );
    saveState(s);
    window.location.replace("role.html");
  });
}

function ensureStarted() {
  const state = getState();
  if (!state.started && !location.pathname.endsWith("index.html")) {
    window.location.replace("index.html");
    return false;
  }
  return true;
}

function renderRoles() {
  const grid = qs("#roleGrid");
  if (!grid || !ensureStarted()) return;
  const state = getState();
  qs("#welcomeText").textContent =
    `${state.name}, AI merekomendasikan ${state.role} dari minat ${state.interest}. Kamu tetap bisa ganti sebelum masuk dashboard.`;
  qs("#continueToDashboard")?.addEventListener("click", () =>
    window.location.replace("dashboard.html"),
  );
  Object.entries(roles).forEach(([name, role]) => {
    const card = el(
      "article",
      `role-card glassy ${state.role === name ? "active" : ""}`,
    );
    card.innerHTML = `<div class="role-icon">${role.icon}</div><h3>${name}</h3><p>${role.desc}</p><div class="role-tags">${role.tags.map((t) => `<span>${t}</span>`).join("")}</div>`;
    card.addEventListener("click", () => {
      const s = getState();
      s.role = name;
      s.history.unshift(
        `Role dipilih: ${name}. AI menyesuaikan jalur belajar.`,
      );
      saveState(s);
      [...grid.children].forEach((c) => c.classList.remove("active"));
      card.classList.add("active");
    });
    grid.appendChild(card);
  });
}

function renderCommonNav(active) {
  const nav = qs(".side-nav");
  if (!nav) return;
  nav.innerHTML = `
    <a class="${active === "dashboard" ? "active" : ""}" href="dashboard.html">Dashboard</a>
    <a class="${active === "mission" ? "active" : ""}" href="mission.html">Misi Harian</a>
    <a class="${active === "reward" ? "active" : ""}" href="reward.html">Reward</a>
    <a class="${active === "profile" ? "active" : ""}" href="profile.html">Profil</a>
  `;
}

function formatNumber(num) {
  return new Intl.NumberFormat("id-ID").format(num || 0);
}
function formatCurrency(num) {
  return `Rp ${formatNumber(num)}`;
}

function getLevelName(state) {
  const x = state.xp;
  if (x >= 180) return "Ready to Earn";
  if (x >= 120) return "Skilled Builder";
  if (x >= 70) return "Growth Explorer";
  if (x >= 30) return "Focused Learner";
  return "Starter";
}

function renderDashboard() {
  if (!qs("#dashGreeting") || !ensureStarted()) return;
  renderCommonNav("dashboard");
  const state = getState();
  updatePhaseAndEarn(state);
  saveState(state);
  const role = getRoleData(state);
  const mission = getCurrentMission(state);
  const completed = getCompletedCount(state);
  const total = role.missions.length;
  const targetProgress = Math.min(
    100,
    Math.round((state.currentIncome / Math.max(1, state.targetIncome)) * 100),
  );

  qs("#dashGreeting").textContent =
    `Halo ${state.name}, AI sedang menuntunmu di jalur ${state.role}`;
  qs("#dashSubtitle").textContent =
    `Target: ${state.goal} • Penghasilan target: ${formatCurrency(state.targetIncome)} • Fase saat ini: ${state.phase}`;
  qs("#levelText").textContent = getLevelName(state);
  qs("#xpText").textContent = `${state.xp} XP`;
  qs("#streakText").textContent = `${state.streak} Hari`;
  qs("#pointsText").textContent = state.points;
  qs("#earnText").textContent = `${state.earn}%`;
  qs("#incomeTargetText").textContent = formatCurrency(state.targetIncome);
  qs("#incomeNowText").textContent = formatCurrency(state.currentIncome);
  qs("#incomeMeter").style.width = `${targetProgress}%`;
  qs("#incomeProgressText").textContent = `${targetProgress}% menuju target`;
  qs("#missionProgressText").textContent = `Misi selesai ${completed}/${total}`;
  const missionPercent = Math.round((completed / total) * 100);
  qs("#missionMeter").style.width = `${missionPercent}%`;
  if (qs("#missionProgressText2"))
    qs("#missionProgressText2").textContent = `${missionPercent}%`;

  const missionPreview = qs("#todayMissionPreview");
  missionPreview.innerHTML = `
    <div class="mission-block">
      <div class="mini-flex"><span class="glass-pill">${isAllRoleMissionsDone(state) ? "Semua misi role selesai" : "Misi aktif hari ini"}</span><span class="glass-pill">Materi berikutnya disembunyikan</span></div>
      <h4>${mission.title}</h4>
      <p>${mission.goal}</p>
      <p class="muted">${mission.intro}</p>
      <div class="meter-block">
        <div class="meter-head"><span>Progress role</span><strong>${completed}/${total}</strong></div>
        <div class="meter"><i style="width:${Math.round((completed / total) * 100)}%"></i></div>
      </div>
      <a class="primary-btn mt12" href="mission.html">Buka misi sekarang</a>
    </div>`;

  const skillList = qs("#skillProgressList");
  skillList.innerHTML = "";
  role.skills.forEach((skill, idx) => {
    const percent = Math.min(100, 25 + completed * 20 + idx * 4);
    const item = el(
      "div",
      "progress-item",
      `<strong>${skill}</strong><div class="progress-line"><i style="width:${percent}%"></i></div><span class="muted">${percent}% berkembang</span>`,
    );
    skillList.appendChild(item);
  });

  const roadmap = qs("#roadmapList");
  roadmap.innerHTML = role.missions
    .map((m, idx) => {
      const locked = idx > completed;
      const done = idx < completed;
      return `<div class="roadmap-item ${locked ? "is-locked" : ""}"><strong>${done ? "✅" : locked ? "🔒" : "🟢"} ${locked ? "Materi berikutnya dirahasiakan" : m.title}</strong><span>${locked ? "AI akan membukanya setelah misi sekarang benar-benar selesai." : m.goal}</span></div>`;
    })
    .join("");

  qs("#mentorBox").innerHTML =
    `${role.mentorBase}<br><br><strong>Fokus AI sekarang:</strong> ${mission.intro}`;

  const claimBtn = qs("#claimDailyBtn");
  const claimed = state.claimDate === todayStr();
  claimBtn.textContent = claimed
    ? "Bonus Harian Sudah Diambil"
    : "Claim Bonus Harian";
  claimBtn.disabled = claimed;
  claimBtn.onclick = () => {
    const s = getState();
    if (s.claimDate === todayStr()) return;
    s.claimDate = todayStr();
    s.xp += 10;
    s.points += 4;
    s.streak += 1;
    s.history.unshift("Claim bonus harian +10 XP dan +4 poin.");
    saveState(s);
    renderDashboard();
  };

  setupAIChat();
}

function renderMission() {
  if (!qs("#missionDetail") || !ensureStarted()) return;
  renderCommonNav("mission");
  const state = getState();
  updatePhaseAndEarn(state);
  saveState(state);
  const role = getRoleData(state);
  const mission = getCurrentMission(state);
  const aiResources = buildAIRichResources(state, mission);
  const completedAll = isAllRoleMissionsDone(state);
  qs("#missionTitle").textContent = completedAll
    ? "Semua misi role ini sudah selesai"
    : mission.title;
  qs("#missionGoal").textContent = completedAll
    ? "AI sudah membuka fase monetisasi. Lanjutkan ke Reward dan Profil untuk mulai aksi penghasilan."
    : mission.goal;

  qs("#missionDetail").innerHTML = completedAll
    ? `
    <div class="mission-block"><h4>Fase berikutnya terbuka</h4><p>Kamu sudah menyelesaikan semua misi inti untuk role ${state.role}. Sekarang fokusmu adalah menjalankan income path, mengisi penghasilan pertama, dan menambah portofolio nyata.</p></div>
    <div class="mission-block"><h4>Arahan AI</h4><p>${role.incomeSteps.join("<br>")}</p></div>
    <a class="primary-btn" href="reward.html">Lihat Jalur Penghasilan</a>
  `
    : `
    <div class="mission-block"><h4>Tujuan Hari Ini</h4><p>${mission.goal}</p><p class="muted">${mission.intro}</p></div>
    <div class="mission-block"><h4>Modul Belajar</h4><ul>${mission.module.map((x) => `<li>${x}</li>`).join("")}</ul></div>
    <div class="mission-block"><h4>Langkah Belajar</h4><ul>${mission.steps.map((x) => `<li>${x}</li>`).join("")}</ul></div>
    <div class="mission-block"><h4>Video Pembelajaran</h4><div class="resource-list">${aiResources.youtube.map((x) => `<a class="resource-item" target="_blank" rel="noopener" href="${x.url}"><span>▶ ${x.title}</span><strong>Buka</strong></a>`).join("")}</div></div>
    <div class="mission-block"><h4>Konten untuk Dianalisa</h4><div class="resource-list">${aiResources.content.map((x) => `<a class="resource-item" target="_blank" rel="noopener" href="${x.url}"><span>🔎 ${x.title}</span><strong>Lihat</strong></a>`).join("")}</div></div>
    <div class="mission-block"><h4>Pertanyaan Analisa</h4><ul>${mission.questions.map((x) => `<li>${x}</li>`).join("")}</ul></div>
    <div class="mission-block"><h4>Tugas Praktik</h4><p>${mission.task}</p></div>
    <div class="mission-block locked-card"><h4>Materi Setelah Ini</h4><p>Masih dikunci. AI baru akan membuka misi berikutnya setelah misi ini ditandai selesai.</p></div>
  `;

  qs("#missionChecklist").innerHTML = completedAll
    ? '<div class="empty-state">Tidak ada checklist baru. Fokus lanjut ke monetisasi.</div>'
    : mission.checklist
        .map(
          (item) =>
            `<label class="check-item"><input type="checkbox"><span>${item}</span></label>`,
        )
        .join("");
  qs("#missionReward").innerHTML = completedAll
    ? '<div class="reward-box"><strong>Role selesai</strong><p>Fokus ke income path dan portofolio nyata.</p></div>'
    : `
    <div class="reward-box"><strong>+${mission.reward.xp} XP</strong><p>${mission.reward.points} poin</p></div>
    <div class="reward-box"><strong>Badge</strong><p>${mission.reward.badge}</p></div>
    <div class="reward-box"><strong>Unlock</strong><p>${mission.reward.unlock}</p></div>`;

  const btn = qs("#completeMissionBtn");
  btn.textContent = completedAll ? "Role Sudah Selesai" : "Tandai Misi Selesai";
  btn.disabled = completedAll;
  btn.onclick = () => {
    const s = getState();
    const current = getCurrentMission(s);
    const doneList = s.completedMissionIndices[s.role] || [];
    if (doneList.includes(current.title)) return;
    s.completedMissionIndices[s.role] = [...doneList, current.title];
    s.xp += current.reward.xp;
    s.points += current.reward.points;
    s.badges = [...new Set([...(s.badges || []), current.reward.badge])];
    s.unlocks = [...new Set([...(s.unlocks || []), current.reward.unlock])];
    s.portfolio = [...new Set([current.portfolio, ...(s.portfolio || [])])];
    s.history.unshift(
      `Misi selesai: ${current.title}. AI membuka tahap berikutnya.`,
    );
    updatePhaseAndEarn(s);
    saveState(s);
    renderMission();
  };
}

function renderRewards() {
  if (!qs("#rewardPoints") || !ensureStarted()) return;
  renderCommonNav("reward");
  const state = getState();
  updatePhaseAndEarn(state);
  saveState(state);
  const role = getRoleData(state);
  qs("#rewardPoints").textContent = state.points;
  qs("#badgeCount").textContent = state.badges.length;
  qs("#unlockCount").textContent = state.unlocks.length;
  qs("#badgeList").innerHTML = state.badges.length
    ? state.badges
        .map(
          (b) =>
            `<div class="badge-chip"><strong>${b}</strong><span>Pencapaian aktif</span></div>`,
        )
        .join("")
    : '<div class="empty-state">Belum ada badge.</div>';
  qs("#unlockList").innerHTML = state.unlocks.length
    ? state.unlocks
        .map(
          (u) =>
            `<div class="unlock-item"><strong>${u}</strong><p class="muted">Unlock terbuka dari progres misi dan perkembangan AI.</p></div>`,
        )
        .join("")
    : '<div class="empty-state">Belum ada bonus terbuka.</div>';
  qs("#incomePathList").innerHTML = role.incomeSteps
    .map(
      (step, i) =>
        `<div class="income-step"><strong>Langkah ${i + 1}</strong><p>${step}</p></div>`,
    )
    .join("");
}

function renderProfile() {
  if (!qs("#profileSummary") || !ensureStarted()) return;
  renderCommonNav("profile");
  const state = getState();
  updatePhaseAndEarn(state);
  saveState(state);
  qs("#profileSummary").innerHTML = `
    <h3>${state.name || "Kak"}</h3>
    <p class="muted">Role aktif: ${state.role} • Fase: ${state.phase}</p>
    <div class="profile-kpis">
      <div><strong>${state.goal}</strong><p class="muted">Tujuan utama</p></div>
      <div><strong>${state.studyTime}</strong><p class="muted">Waktu belajar</p></div>
      <div><strong>${formatCurrency(state.targetIncome)}</strong><p class="muted">Target penghasilan</p></div>
      <div><strong>${formatCurrency(state.currentIncome)}</strong><p class="muted">Penghasilan tercatat</p></div>
    </div>
    <form id="incomeForm" class="stack-form mt18">
      <label><span>Ubah target penghasilan</span><input id="targetIncomeEdit" type="text" value="${state.targetIncome}"></label>
      <label><span>Catat penghasilan yang sudah didapat</span><input id="currentIncomeEdit" type="text" value="${state.currentIncome}"></label>
      <button class="primary-btn" type="submit">Simpan Target & Hasil</button>
    </form>
    <button class="ghost-btn danger-btn mt12" id="resetJourneyBtn">Riset Ulang dari Awal</button>
  `;
  qs("#portfolioList").innerHTML = state.portfolio.length
    ? state.portfolio
        .map(
          (p) =>
            `<div class="portfolio-card"><strong>${p}</strong><p class="muted">Hasil belajar yang disimpan AI untuk portofolio.</p></div>`,
        )
        .join("")
    : '<div class="empty-state">Belum ada portfolio.</div>';
  qs("#historyList").innerHTML = state.history.length
    ? state.history
        .map(
          (h) =>
            `<div class="history-item"><strong>${h}</strong><span class="muted">Tersimpan lokal di browser</span></div>`,
        )
        .join("")
    : '<div class="empty-state">Belum ada histori.</div>';

  qs("#incomeForm").onsubmit = (e) => {
    e.preventDefault();
    const s = getState();
    s.targetIncome =
      parseInt(qs("#targetIncomeEdit").value.replace(/[^\d]/g, ""), 10) ||
      s.targetIncome;
    s.currentIncome =
      parseInt(qs("#currentIncomeEdit").value.replace(/[^\d]/g, ""), 10) || 0;
    s.history.unshift(
      `Profil diperbarui. Target ${formatCurrency(s.targetIncome)} dan penghasilan tercatat ${formatCurrency(s.currentIncome)}.`,
    );
    updatePhaseAndEarn(s);
    saveState(s);
    renderProfile();
  };

  qs("#resetJourneyBtn").onclick = () => {
    resetState();
    window.location.replace("index.html");
  };
}

function aiReply(message, state) {
  const lower = message.toLowerCase();
  const mission = getCurrentMission(state);
  if (lower.includes("bingung") || lower.includes("mulai"))
    return `Mulai dari misi aktifmu dulu: ${mission.title}. Kerjakan urutannya: tonton materi, buka contoh, analisa, lalu praktik. Jangan lompat ke materi berikutnya karena AI sengaja menguncinya.`;
  if (
    lower.includes("penghasilan") ||
    lower.includes("income") ||
    lower.includes("uang")
  )
    return `Target penghasilanmu sekarang ${formatCurrency(state.targetIncome)}. Untuk role ${state.role}, fokus tercepatmu adalah: ${getRoleData(state).incomeSteps[0]} Setelah itu lanjut ke: ${getRoleData(state).incomeSteps[1]}.`;
  if (lower.includes("misi") || lower.includes("tugas"))
    return `Misi aktifmu: ${mission.title}. Tugas utamanya: ${mission.task}`;
  if (
    lower.includes("konten") ||
    lower.includes("desain") ||
    lower.includes("landing") ||
    lower.includes("edit") ||
    lower.includes("referensi") ||
    lower.includes("contoh")
  ) {
    const links = buildAIRichResources(state, mission);
    const learn = links.youtube[0] ? links.youtube[0].title : "materi YouTube";
    const sample = links.content[0]
      ? links.content[0].title
      : "contoh konten analisa";
    return `Saran AI: mulai dari ${learn}, lalu analisa ${sample}. Untuk role ${state.role}, tutorial memang diarahkan ke YouTube, sedangkan contoh analisa dipilih dari TikTok, Instagram, Shorts, atau referensi visual lain yang paling masuk dengan misimu.`;
  }
  if (lower.includes("target"))
    return `Supaya target tercapai, pecah menjadi 3 langkah: selesaikan semua misi role, siapkan 1 sample portofolio, lalu jalankan 1 penawaran nyata minggu ini.`;
  return `Aku melihat kamu ada di fase ${state.phase} dengan progress ${state.earn}% Ready to Earn. Saran hari ini: fokus selesaikan ${mission.title}, lalu simpan hasilnya karena itu akan mendekatkanmu ke penghasilan pertama.`;
}

function setupAIChat() {
  const wrap = qs("#chatMessages");
  const form = qs("#aiChatForm");
  if (!wrap || !form) return;
  const state = getState();
  wrap.innerHTML = state.chatHistory
    .map(
      (msg) =>
        `<div class="chat-line ${msg.who === "ai" ? "ai" : "user"}"><div class="chat-badge">${msg.who === "ai" ? "AI" : "Kamu"}</div><p>${msg.text}</p></div>`,
    )
    .join("");
  wrap.scrollTop = wrap.scrollHeight;
  form.onsubmit = (e) => {
    e.preventDefault();
    const input = qs("#aiMessage");
    const text = input.value.trim();
    if (!text) return;
    const s = getState();
    s.chatHistory.push({ who: "user", text });
    s.chatHistory.push({ who: "ai", text: aiReply(text, s) });
    s.history.unshift(
      `Berinteraksi dengan AI Mentor tentang: ${text.slice(0, 50)}`,
    );
    saveState(s);
    input.value = "";
    setupAIChat();
  };
  document.querySelectorAll("[data-quick-chat]").forEach((btn) => {
    btn.onclick = () => {
      qs("#aiMessage").value = btn.dataset.quickChat;
      form.requestSubmit();
    };
  });
}

function init() {
  setupOnboarding();
  renderRoles();
  renderDashboard();
  renderMission();
  renderRewards();
  renderProfile();
}

document.addEventListener("DOMContentLoaded", init);
