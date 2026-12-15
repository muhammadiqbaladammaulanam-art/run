const DAFTAR_KARAKTER = [
  {
    id: "maim",
    nama: "Maim",
    tier: "biasa", // Pilihan tier: "biasa", "unik", "langka", "spesial"
    harga: 0, // 0 berarti gratis / karakter bawaan awal
    bawaanAwal: true, // true = otomatis dimiliki & dipakai saat pertama main
    cerita: "Tulis cerita atau latar belakang karakter Maim di sini.",
    gambar: {
      idle: "../asset/gambar/maim_idle.png",
      lari1: "../asset/gambar/maim_lari1.png",
      lari2: "../asset/gambar/maim_lari2.png",
      loncat: "../asset/gambar/maim_loncat.png",
      profil: "../asset/gambar/maim_profil.png" // Opsional: jika kosong bisa ikut pose idle
    },
    skill: {
      idSkill: "skill_maim", // ID penghubung ke file js/skill-karakter.js nanti
      tipe: "pasif", // Pilihan tipe: "aktif", "pasif", atau "keduanya"
      namaSkill: "Nama Skill Maim",
      deskripsiSkill: "Tulis penjelasan singkat cara kerja skill Maim di sini.",
      durasiDetik: 0, // Isi angka detik jika skill aktif (0 jika murni pasif)
      cooldownDetik: 0 // Isi angka detik waktu tunggu jika skill aktif
    }
  },
  {
    id: "anos",
    nama: "Anos",
    tier: "spesial", // Pilihan tier: "biasa", "unik", "langka", "spesial"
    harga: 800, // Jumlah star yang dibutuhkan untuk membeli di toko
    bawaanAwal: false, // false = harus dibeli dulu di halaman toko
    cerita: "Tulis cerita atau latar belakang karakter Anos di sini.",
    gambar: {
      idle: "../asset/gambar/anos_idle.png",
      lari1: "../asset/gambar/anos_lari1.png",
      lari2: "../asset/gambar/anos_lari2.png",
      loncat: "../asset/gambar/anos_loncat.png",
      profil: "../asset/gambar/anos_profil.png"
    },
    skill: {
      idSkill: "skill_anos", // ID penghubung ke file js/skill-karakter.js nanti
      tipe: "aktif", // Pilihan tipe: "aktif", "pasif", atau "keduanya"
      namaSkill: "Nama Skill Anos",
      deskripsiSkill: "Tulis penjelasan singkat cara kerja skill Anos di sini.",
      durasiDetik: 5, // Contoh: efek skill aktif selama 5 detik
      cooldownDetik: 15 // Contoh: butuh waktu tunggu 15 detik sebelum dipakai lagi
    }
  },

    {
    id: "isi_id_huruf_kecil",
    nama: "Isi Nama Karakter",
    tier: "biasa", // Pilih salah satu: "biasa", "unik", "langka", "spesial"
    harga: 50, // Isi angka harga star (contoh: 50, 150, 300)
    bawaanAwal: false, // Biarkan false jika harus dibeli di toko
    cerita: "Isi cerita singkat karakter di sini.",
    gambar: {
      idle: "../asset/gambar/namafile_idle.png",
      lari1: "../asset/gambar/namafile_lari1.png",
      lari2: "../asset/gambar/namafile_lari2.png",
      loncat: "../asset/gambar/namafile_loncat.png",
      profil: "../asset/gambar/namafile_profil.png"
    },
    skill: {
      idSkill: "skill_isi_id",
      tipe: "aktif", // Pilih salah satu: "aktif", "pasif", "keduanya"
      namaSkill: "Isi Nama Skill",
      deskripsiSkill: "Isi penjelasan cara kerja skill di sini.",
      durasiDetik: 5, // Isi 0 jika skill pasif murni
      cooldownDetik: 15 // Isi 0 jika skill pasif murni
    }
  },

];