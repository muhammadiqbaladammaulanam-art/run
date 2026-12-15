const DATA_SKILL = {
  skill_kosong: {
    id: "skill_kosong",
    nama: "Semangat Pelari",
    tipe: "pasif",
    durasi: 0,
    cooldown: 0,
    ikon: "../asset/gambar/ikon-skill-kosong.png",
    deskripsi: "Kemampuan dasar berlari dan melompat tanpa efek tambahan."
  },
  skill_sona: {
    id: "skill_sona",
    nama: "Insting Bintang",
    tipe: "pasif",
    durasi: 0,
    cooldown: 0,
    ikon: "../asset/gambar/ikon-skill-sona.png",
    deskripsi: "Memberikan bonus +25% Star tambahan di akhir permainan."
  },
  skill_soleh: {
    id: "skill_soleh",
    nama: "Terjangan Baja",
    tipe: "aktif",
    durasi: 4,
    cooldown: 14,
    ikon: "../asset/gambar/ikon-skill-soleh.png",
    deskripsi: "Melesat lebih cepat selama 4 detik dan menghancurkan rintangan yang tertabrak."
  },
  skill_adli: {
    id: "skill_adli",
    nama: "Lompatan Angin",
    tipe: "aktif",
    durasi: 5,
    cooldown: 12,
    ikon: "../asset/gambar/ikon-skill-adli.png",
    deskripsi: "Melompat lebih tinggi dan melayang turun secara perlahan selama 5 detik."
  },
  skill_hilya: {
    id: "skill_hilya",
    nama: "Lemparan Buku Sihir",
    tipe: "aktif",
    durasi: 0.5,
    cooldown: 8,
    ikon: "../asset/gambar/ikon-skill-hilya.png",
    deskripsi: "Melemparkan buku ajaib ke depan untuk menghancurkan satu rintangan di jalur."
  },
  skill_raka: {
    id: "skill_raka",
    nama: "Momentum Ritme",
    tipe: "pasif",
    durasi: 0,
    cooldown: 0,
    ikon: "../asset/gambar/ikon-skill-raka.png",
    deskripsi: "Setiap kelipatan skor 500 memberikan bonus +50 skor tambahan secara otomatis."
  },
  skill_laurielle: {
    id: "skill_laurielle",
    nama: "Wujud Cahaya Ungu",
    tipe: "aktif",
    durasi: 5,
    cooldown: 16,
    ikon: "../asset/gambar/ikon-skill-laurielle.png",
    deskripsi: "Berubah menjadi cahaya ungu selama 5 detik dan kebal menembus semua rintangan."
  },
  skill_astra: {
    id: "skill_astra",
    nama: "Berkah Konstelasi",
    tipe: "pasif",
    durasi: 0,
    cooldown: 0,
    ikon: "../asset/gambar/ikon-skill-astra.png",
    deskripsi: "Menggandakan (2x) seluruh perolehan Star di akhir permainan."
  }
};

function ambilSkillById(skillId) {
  return DATA_SKILL[skillId] || DATA_SKILL.skill_kosong;
}

const PengelolaSkill = {
  skillSaatIni: DATA_SKILL.skill_kosong,
  sedangAktif: false,
  sisaDurasi: 0,
  sisaCooldown: 0,
  kelipatan500Terakhir: 0,
  bonusSkorAkumulasi: 0,

  resetRonde(skillId) {
    this.skillSaatIni = ambilSkillById(skillId);
    this.sedangAktif = false;
    this.sisaDurasi = 0;
    this.sisaCooldown = 0;
    this.kelipatan500Terakhir = 0;
    this.bonusSkorAkumulasi = 0;
  },

  aktifkanSkill(callbackAktif) {
    if (this.skillSaatIni.tipe !== "aktif") return false;
    if (this.sedangAktif || this.sisaCooldown > 0) return false;

    this.sedangAktif = true;
    this.sisaDurasi = this.skillSaatIni.durasi || 3;
    this.sisaCooldown = this.skillSaatIni.cooldown || 10;

    if (typeof callbackAktif === "function") {
      callbackAktif(this.skillSaatIni);
    }
    return true;
  },

  updateTimer(dt) {
    if (this.sedangAktif) {
      this.sisaDurasi -= dt;
      if (this.sisaDurasi <= 0) {
        this.sisaDurasi = 0;
        this.sedangAktif = false;
      }
    } else if (this.sisaCooldown > 0) {
      this.sisaCooldown = Math.max(0, this.sisaCooldown - dt);
    }
  },

  getPengaliKecepatan() {
    if (this.sedangAktif && this.skillSaatIni.id === "skill_soleh") {
      return 1.38;
    }
    return 1;
  },

  getPengaliGravitasi() {
    if (this.sedangAktif && this.skillSaatIni.id === "skill_adli") {
      return 0.42;
    }
    return 1;
  },

  isKebalRintangan() {
    if (!this.sedangAktif) return false;
    return this.skillSaatIni.id === "skill_laurielle" || this.skillSaatIni.id === "skill_soleh";
  },

  hitungPertambahanSkor(poinDasar) {
    return poinDasar;
  },

  cekEfekSkor(skorSekarang, callbackPesan) {
    if (this.skillSaatIni.id === "skill_raka") {
      const kelipatan = Math.floor(skorSekarang / 500);
      if (kelipatan > this.kelipatan500Terakhir && kelipatan > 0) {
        this.kelipatan500Terakhir = kelipatan;
        this.bonusSkorAkumulasi += 50;
        if (typeof callbackPesan === "function") {
          callbackPesan("Momentum Ritme aktif! +50 Bonus Skor!");
        }
      }
    }
  },

  hitungSkorAkhir(skorMentah) {
    return Math.floor(skorMentah + this.bonusSkorAkumulasi);
  },

  hitungTotalStarAkhir(skorAkhir) {
    const starDasar = Math.floor(skorAkhir / 20);
    if (this.skillSaatIni.id === "skill_astra") {
      return starDasar * 2;
    }
    if (this.skillSaatIni.id === "skill_sona") {
      return Math.floor(starDasar * 1.25);
    }
    return starDasar;
  }
};
