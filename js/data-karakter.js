const DAFTAR_KARAKTER = [
  {
    id: "karakter_1",
    nama: "Maim",
    tier: "gratis",
    harga: 0,
    skillId: "skill_kosong",
    cerita: "Pelari pertama yang memulai perjalanan menembus lintasan bintang dengan tekad pantang menyerah.",
    gambar: {
      idle: "../asset/gambar/maim-idle.png",
      lari1: "../asset/gambar/maim-lari1.png",
      lari2: "../asset/gambar/maim-lari2.png",
      loncat: "../asset/gambar/maim-loncat.png"
    }
  },
  {
    id: "karakter_2",
    nama: "Sona",
    tier: "biasa",
    harga: 100,
    skillId: "skill_sona",
    cerita: "Pengumpul bintang yang cermat dan selalu melihat kilau peluang di setiap langkah.",
    gambar: {
      idle: "../asset/gambar/sona.png",
      lari1: "../asset/gambar/sona-lari1.png",
      lari2: "../asset/gambar/sona-lari2.png",
      loncat: "../asset/gambar/sona-loncat.png"
    }
  },
  {
    id: "karakter_3",
    nama: "Soleh",
    tier: "unik",
    harga: 250,
    skillId: "skill_soleh",
    cerita: "Pelari tangguh yang mampu menerjang berbagai rintangan di depannya dengan kecepatan penuh.",
    gambar: {
      idle: "../asset/gambar/soleh-idle.png",
      lari1: "../asset/gambar/soleh-lari1.png",
      lari2: "../asset/gambar/soleh-lari2.png",
      loncat: "../asset/gambar/soleh-loncat.png"
    }
  },
  {
    id: "karakter_4",
    nama: "Adli",
    tier: "unik",
    harga: 250,
    skillId: "skill_adli",
    cerita: "Penjelajah udara yang lincah dan mampu melayang ringan di atas lintasan.",
    gambar: {
      idle: "../asset/gambar/adli-idle.png",
      lari1: "../asset/gambar/adli-lari1.png",
      lari2: "../asset/gambar/adli-lari2.png",
      loncat: "../asset/gambar/adli-loncat.png"
    }
  },
  {
    id: "karakter_5",
    nama: "Hilya",
    tier: "langka",
    harga: 500,
    skillId: "skill_hilya",
    cerita: "Penjaga perpustakaan bintang yang menggunakan buku sihir untuk menghancurkan penghalang.",
    gambar: {
      idle: "../asset/gambar/hilya-idle.png",
      lari1: "../asset/gambar/hilya-lari1.png",
      lari2: "../asset/gambar/hilya-lari2.png",
      loncat: "../asset/gambar/hilya-loncat.png"
    }
  },
  {
    id: "karakter_6",
    nama: "Raka",
    tier: "langka",
    harga: 550,
    skillId: "skill_raka",
    cerita: "Pelari ritmis yang kekuatannya terus meningkat seiring bertambahnya jarak tempuh.",
    gambar: {
      idle: "../asset/gambar/raka-idle.png",
      lari1: "../asset/gambar/raka-lari1.png",
      lari2: "../asset/gambar/raka-lari2.png",
      loncat: "../asset/gambar/raka-loncat.png"
    }
  },
  {
    id: "karakter_7",
    nama: "Laurielle",
    tier: "spesial",
    harga: 1000,
    skillId: "skill_laurielle",
    cerita: "Entitas cahaya ungu dari galaksi jauh yang dapat menembus rintangan bagaikan bayangan.",
    gambar: {
      idle: "../asset/gambar/laurielle-idle.png",
      lari1: "../asset/gambar/laurielle-lari1.png",
      lari2: "../asset/gambar/laurielle-lari2.png",
      loncat: "../asset/gambar/laurielle-loncat.png"
    }
  },
  {
    id: "karakter_8",
    nama: "Astra",
    tier: "spesial",
    harga: 1200,
    skillId: "skill_astra",
    cerita: "Sang penguasa konstelasi yang menggandakan perolehan bintang di akhir setiap perjalanan.",
    gambar: {
      idle: "../asset/gambar/astra-idle.png",
      lari1: "../asset/gambar/astra-lari1.png",
      lari2: "../asset/gambar/astra-lari2.png",
      loncat: "../asset/gambar/astra-loncat.png"
    }
  }
];

function ambilKarakterById(idKarakter) {
  return DAFTAR_KARAKTER.find((k) => k.id === idKarakter) || DAFTAR_KARAKTER[0];
}
