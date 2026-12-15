/**
 * PUSAT DATA KARAKTER - RUN TO THE STAR (VERSI OFFLINE-FIRST)
 * Seluruh jalur gambar otomatis menyesuaikan lokasi folder html/ maupun index.html
 */

const PREFIX_GAMBAR = window.location.pathname.includes("/html/") ? "../" : "";

const DAFTAR_KARAKTER = [
  {
    id: "karakter_1",
    nama: "Maim",
    tier: "Gratis",
    harga: 0,
    bawaanAwal: true,
    cerita: "Maim adalah remaja 19 tahun yang memiliki kebodohan di atas rata-rata, tapi karena ia sadar diri, ia mulai mencoba mengejar tujuannya dan menjadi salah satu bintang di antara bintang di langit.",
    skillId: "skill_maim",
    gambar: {
      idle: PREFIX_GAMBAR + "asset/gambar/maim-idle.png",
      lari1: PREFIX_GAMBAR + "asset/gambar/maim-lari-1.png",
      lari2: PREFIX_GAMBAR + "asset/gambar/maim-lari-2.png",
      loncat: PREFIX_GAMBAR + "asset/gambar/maim-lompat.png",
      profil: PREFIX_GAMBAR + "asset/gambar/maim-idle.png"
    }
  },
  {
    id: "karakter_2",
    nama: "Anos",
    tier: "Spesial",
    harga: 800,
    bawaanAwal: false,
    cerita: "Anos adalah remaja cerdas yang merupakan kebalikan dari sahabatnya, Maim. Anos juga memiliki hati yang baik dan tak pernah sekalipun berpikiran jahat.",
    skillId: "skill_anos",
    gambar: {
      idle: PREFIX_GAMBAR + "asset/gambar/sona.png",
      lari1: PREFIX_GAMBAR + "asset/gambar/jalansona.png",
      lari2: PREFIX_GAMBAR + "asset/gambar/jalansona1.png",
      loncat: PREFIX_GAMBAR + "asset/gambar/lomcatsona.png",
      profil: PREFIX_GAMBAR + "asset/gambar/sona.png"
    }
  },
  {
    id: "karakter_3",
    nama: "Hilya",
    tier: "Unik",
    harga: 88,
    bawaanAwal: false,
    cerita: "Seorang pemimpin dari organisasi SEO dan sering kali memenangkan banyak penghargaan dari kecerdasan dan usahanya.",
    skillId: "skill_hilya",
    gambar: {
      idle: PREFIX_GAMBAR + "asset/gambar/hilber.png",
      lari1: PREFIX_GAMBAR + "asset/gambar/jalhil.png",
      lari2: PREFIX_GAMBAR + "asset/gambar/jalhil1.png",
      loncat: PREFIX_GAMBAR + "asset/gambar/lomhil.png",
      profil: PREFIX_GAMBAR + "asset/gambar/hilber.png"
    }
  },
  {
    id: "karakter_4",
    nama: "Rafi Setya",
    tier: "Langka",
    harga: 222,
    bawaanAwal: false,
    cerita: "Rafi remaja yang suka bermain game hingga suatu hari ia ingin membuat game itu sendiri.",
    skillId: "skill_setya",
    gambar: {
      idle: PREFIX_GAMBAR + "asset/gambar/rafi1.png",
      lari1: PREFIX_GAMBAR + "asset/gambar/i.png",
      lari2: PREFIX_GAMBAR + "asset/gambar/rafi2.png",
      loncat: PREFIX_GAMBAR + "asset/gambar/rafi3.png",
      profil: PREFIX_GAMBAR + "asset/gambar/rafi1.png"
    }
  },
  {
    id: "karakter_5",
    nama: "Adli",
    tier: "Unik",
    harga: 100,
    bawaanAwal: false,
    cerita: "Adli ialah remaja yang suka sekali dengan kegiatan hingga waktu untuk bersenang-senang ia lupakan.",
    skillId: "skill_adli",
    gambar: {
      idle: PREFIX_GAMBAR + "asset/gambar/4.png",
      lari1: PREFIX_GAMBAR + "asset/gambar/3.png",
      lari2: PREFIX_GAMBAR + "asset/gambar/3.png",
      loncat: PREFIX_GAMBAR + "asset/gambar/9.png",
      profil: PREFIX_GAMBAR + "asset/gambar/4.png"
    }
  },
  {
    id: "karakter_6",
    nama: "Laurielle",
    tier: "Unik",
    harga: 118,
    bawaanAwal: false,
    cerita: "Seorang vtuber yang suka bermain game meski kalah ia tetap senang karena mendapat uang :v",
    skillId: "skill_laurielle",
    gambar: {
      idle: PREFIX_GAMBAR + "asset/gambar/7.png",
      lari1: PREFIX_GAMBAR + "asset/gambar/2.png",
      lari2: PREFIX_GAMBAR + "asset/gambar/k.png",
      loncat: PREFIX_GAMBAR + "asset/gambar/1.png",
      profil: PREFIX_GAMBAR + "asset/gambar/7.png"
    }
  },
  {
    id: "karakter_7",
    nama: "Dimas",
    tier: "Spesial",
    harga: 333,
    bawaanAwal: false,
    cerita: "Fans berat dari Laurielle, mau jadi vtuber tapi dia laki!",
    skillId: "skill_dimas",
    gambar: {
      idle: PREFIX_GAMBAR + "asset/gambar/j.png",
      lari1: PREFIX_GAMBAR + "asset/gambar/g.png",
      lari2: PREFIX_GAMBAR + "asset/gambar/d.png",
      loncat: PREFIX_GAMBAR + "asset/gambar/s.png",
      profil: PREFIX_GAMBAR + "asset/gambar/j.png"
    }
  },
  {
    id: "karakter_8",
    nama: "Selah",
    tier: "Spesial",
    harga: 333,
    bawaanAwal: false,
    cerita: "Seorang atlet lari dengan kemampuan fisik yang luar biasa dan banyak omong sih.",
    skillId: "skill_soleh",
    gambar: {
      idle: PREFIX_GAMBAR + "asset/gambar/5.png",
      lari1: PREFIX_GAMBAR + "asset/gambar/8.png",
      lari2: PREFIX_GAMBAR + "asset/gambar/10.png",
      loncat: PREFIX_GAMBAR + "asset/gambar/11.png",
      profil: PREFIX_GAMBAR + "asset/gambar/5.png"
    }
  }
];

function ambilKarakterById(id) {
  return DAFTAR_KARAKTER.find(k => k.id === id) || DAFTAR_KARAKTER[0];
}
