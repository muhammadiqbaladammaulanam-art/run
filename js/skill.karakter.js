/**
 * PUSAT DATA & LOGIKA SKILL - RUN TO THE STAR
 */

const DATA_SKILL = {
    skill_kosong: {
        id: 'skill_kosong',
        nama: 'Semangat Pelari (Pasif)',
        tipe: 'pasif',
        deskripsi: 'Berlari dengan tekad penuh mengejar bintang di langit.',
        ikon: 'asset/gambar/maim-idle.png',
        cooldown: 0,
        durasi: 0
    },

    skill_maim: {
        id: 'skill_maim',
        nama: 'Keberuntungan Si Polos (Pasif)',
        tipe: 'pasif',
        deskripsi: 'Setiap kelipatan 100 skor, Maim mendapatkan hadiah acak: 1 Star (peluang 80%) atau 8 Star (peluang 20%).',
        ikon: 'asset/gambar/download.png',
        cooldown: 0,
        durasi: 0
    },

    skill_anos: {
        id: 'skill_anos',
        nama: 'Kecerdasan Bintang (Pasif)',
        tipe: 'pasif',
        deskripsi: 'Menggandakan (2x lipat) seluruh perolehan skor saat berlari dan total star yang didapatkan.',
        ikon: 'asset/gambar/s3.png',
        cooldown: 0,
        durasi: 0
    },

    skill_adli: {
        id: 'skill_adli',
        nama: 'Lompatan Gravitasi (Aktif)',
        tipe: 'aktif',
        deskripsi: 'Melompat sangat tinggi dan melayang lebih lama di udara selama 4 detik.',
        ikon: 'asset/gambar/images.jpg',
        cooldown: 19,
        durasi: 4
    },

    skill_hilya: {
        id: 'skill_hilya',
        nama: 'Lemparan Ensiklopedia (Aktif)',
        tipe: 'aktif',
        deskripsi: 'Melempar buku ke depan yang langsung menghilangkan rintangan saat mengenainya.',
        ikon: 'asset/gambar/i.jpg',
        cooldown: 10,
        durasi: 0
    },

    skill_setya: {
        id: 'skill_setya',
        nama: 'Jackpot Pro Gamer (Pasif)',
        tipe: 'pasif',
        deskripsi: 'Mengalikan total perolehan Star menjadi 3x lipat saat Game Over.',
        ikon: 'asset/gambar/download.png',
        cooldown: 0,
        durasi: 0
    },

    skill_dimas: {
        id: 'skill_dimas',
        nama: 'Hype Maksimal (Pasif)',
        tipe: 'pasif',
        deskripsi: 'Mengalikan total Skor ronde menjadi 3x lipat saat Game Over.',
        ikon: 'asset/gambar/i2.jpg',
        cooldown: 0,
        durasi: 0
    },

    skill_laurielle: {
        id: 'skill_laurielle',
        nama: 'Aura Cahaya Ungu (Aktif)',
        tipe: 'aktif',
        deskripsi: 'Berubah menjadi cahaya ungu yang menembus rintangan apa pun selama 8 detik.',
        ikon: 'asset/gambar/download.png',
        cooldown: 30,
        durasi: 8
    },

    skill_soleh: {
        id: 'skill_soleh',
        nama: 'Terjangan Kilat (Aktif)',
        tipe: 'aktif',
        deskripsi: 'Mempercepat lari dan menerobos segala rintangan di depan selama 8 detik.',
        ikon: 'asset/gambar/i3.jpg',
        cooldown: 20,
        durasi: 8
    }
};

const PengelolaSkill = {
    skillAktifData: null,
    kelipatanTerakhir: 0,
    bonusStarSkill: 0,
    sisaCooldown: 0,
    sisaDurasi: 0,
    sedangAktif: false,

    resetRonde(skillId) {
        this.skillAktifData = DATA_SKILL[skillId] || DATA_SKILL.skill_kosong;
        this.kelipatanTerakhir = 0;
        this.bonusStarSkill = 0;
        this.sisaCooldown = 0;
        this.sisaDurasi = 0;
        this.sedangAktif = false;
    },

    updateTimer(dt) {
        if (this.sedangAktif) {
            this.sisaDurasi -= dt;
            if (this.sisaDurasi <= 0) {
                this.sisaDurasi = 0;
                this.sedangAktif = false;
            }
        }
        if (this.sisaCooldown > 0) {
            this.sisaCooldown = Math.max(0, this.sisaCooldown - dt);
        }
    },

    isKebalRintangan() {
        if (!this.sedangAktif || !this.skillAktifData) return false;
        return this.skillAktifData.id === 'skill_laurielle' || this.skillAktifData.id === 'skill_soleh';
    },

    getPengaliKecepatan() {
        if (this.sedangAktif && this.skillAktifData && this.skillAktifData.id === 'skill_soleh') {
            return 1.65;
        }
        return 1;
    },

    getPengaliGravitasi() {
        if (this.sedangAktif && this.skillAktifData && this.skillAktifData.id === 'skill_adli') {
            return 0.42;
        }
        return 1;
    },

    hitungPertambahanSkor(poinDasar) {
        if (!this.skillAktifData) return poinDasar;
        if (this.skillAktifData.id === 'skill_anos') {
            return poinDasar * 2;
        }
        return poinDasar;
    },

    cekEfekSkor(skorSaatIni, callbackNotifikasi) {
        if (!this.skillAktifData) return;

        if (this.skillAktifData.id === 'skill_maim') {
            const tingkat = Math.floor(skorSaatIni / 100);
            if (tingkat > this.kelipatanTerakhir) {
                this.kelipatanTerakhir = tingkat;
                const hadiahStar = Math.random() < 0.80 ? 1 : 8;
                this.bonusStarSkill += hadiahStar;
                if (typeof callbackNotifikasi === 'function') {
                    const infoHoki = hadiahStar === 8 ? 'HOKI BESAR! +8 Star!' : 'Lumayan! +1 Star!';
                    callbackNotifikasi(`Skill Maim: ${infoHoki}`);
                }
            }
        }
    },

    hitungSkorAkhir(skorMentah) {
        if (this.skillAktifData && this.skillAktifData.id === 'skill_dimas') {
            return skorMentah * 3;
        }
        return skorMentah;
    },

    hitungTotalStarAkhir(skorAkhirSetelahSkill) {
        const starDasar = Math.floor(skorAkhirSetelahSkill / 20);
        const id = this.skillAktifData ? this.skillAktifData.id : 'skill_kosong';

        if (id === 'skill_anos') {
            return starDasar * 2;
        }
        if (id === 'skill_setya') {
            return starDasar * 3;
        }

        return starDasar + this.bonusStarSkill;
    },

    aktifkanSkill(callbackAktif) {
        if (!this.skillAktifData || this.skillAktifData.tipe !== 'aktif') {
            return false;
        }
        if (this.sisaCooldown > 0 || this.sedangAktif) {
            return false;
        }

        const durasi = Number(this.skillAktifData.durasi || 0);
        if (durasi > 0) {
            this.sedangAktif = true;
            this.sisaDurasi = durasi;
        }
        this.sisaCooldown = Number(this.skillAktifData.cooldown || 10);

        if (typeof callbackAktif === 'function') {
            callbackAktif(this.skillAktifData);
        }
        return true;
    }
};
