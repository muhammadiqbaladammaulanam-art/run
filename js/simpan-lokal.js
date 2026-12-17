const KUNCI_PENYIMPANAN = {
  NAMA_PEMAIN: "rts_playerName",
  SALDO_STAR: "rts_starBalance",
  SKOR_TERTINGGI: "rts_highScore",
  KARAKTER_DIMILIKI: "rts_ownedCharacters",
  KARAKTER_AKTIF: "rts_activeCharacter",
  STATUS_MUTE: "rts_audioMuted",
  CHAPTER_SELESAI: "rts_completedChapters"
};

function ambilSumberDaftarKarakter() {
  if (typeof DATA_KARAKTER !== "undefined" && Array.isArray(DATA_KARAKTER)) {
    return DATA_KARAKTER;
  }
  if (typeof DAFTAR_KARAKTER !== "undefined" && Array.isArray(DAFTAR_KARAKTER)) {
    return DAFTAR_KARAKTER;
  }
  return [];
}

function ambilDaftarBawaanAwal() {
  const sumber = ambilSumberDaftarKarakter();
  if (sumber.length === 0) {
    return ["karakter_1"];
  }
  const bawaan = sumber
    .filter(k => k.bawaanAwal === true || Number(k.harga) === 0)
    .map(k => k.id);
  return bawaan.length > 0 ? bawaan : [sumber[0].id];
}

function inisialisasiDataLokal() {
  const daftarBawaan = ambilDaftarBawaanAwal();

  if (localStorage.getItem(KUNCI_PENYIMPANAN.NAMA_PEMAIN) === null) {
    const namaLama = localStorage.getItem("playerName") || "";
    localStorage.setItem(KUNCI_PENYIMPANAN.NAMA_PEMAIN, namaLama);
  }

  if (localStorage.getItem(KUNCI_PENYIMPANAN.SALDO_STAR) === null || isNaN(Number(localStorage.getItem(KUNCI_PENYIMPANAN.SALDO_STAR)))) {
    const starLama = parseInt(localStorage.getItem("starBalance"), 10);
    localStorage.setItem(KUNCI_PENYIMPANAN.SALDO_STAR, String(!isNaN(starLama) && starLama > 0 ? starLama : 0));
  }

  if (localStorage.getItem(KUNCI_PENYIMPANAN.SKOR_TERTINGGI) === null || isNaN(Number(localStorage.getItem(KUNCI_PENYIMPANAN.SKOR_TERTINGGI)))) {
    const skorLama = parseInt(localStorage.getItem("highScore"), 10);
    localStorage.setItem(KUNCI_PENYIMPANAN.SKOR_TERTINGGI, String(!isNaN(skorLama) && skorLama > 0 ? skorLama : 0));
  }

  let dimiliki = [];
  try {
    const mentah = localStorage.getItem(KUNCI_PENYIMPANAN.KARAKTER_DIMILIKI) || localStorage.getItem("ownedCharacters");
    dimiliki = mentah ? JSON.parse(mentah) : [];
    if (!Array.isArray(dimiliki)) dimiliki = [];
  } catch (e) {
    dimiliki = [];
  }

  if (dimiliki.includes("maim") && !dimiliki.includes("karakter_1")) {
    dimiliki = dimiliki.filter(id => id !== "maim");
    dimiliki.unshift("karakter_1");
  }

  let adaPerubahan = false;
  daftarBawaan.forEach(idBawaan => {
    if (!dimiliki.includes(idBawaan)) {
      dimiliki.push(idBawaan);
      adaPerubahan = true;
    }
  });

  if (adaPerubahan || localStorage.getItem(KUNCI_PENYIMPANAN.KARAKTER_DIMILIKI) === null) {
    localStorage.setItem(KUNCI_PENYIMPANAN.KARAKTER_DIMILIKI, JSON.stringify(dimiliki));
  }

  const aktifLama = localStorage.getItem("activeCharacter");
  let aktifSekarang = localStorage.getItem(KUNCI_PENYIMPANAN.KARAKTER_AKTIF);
  if ((!aktifSekarang || aktifSekarang === "maim") && aktifLama && aktifLama !== "maim") {
    aktifSekarang = aktifLama;
  }
  if (!aktifSekarang || aktifSekarang === "maim") {
    aktifSekarang = dimiliki[0];
  }
  localStorage.setItem(KUNCI_PENYIMPANAN.KARAKTER_AKTIF, aktifSekarang);

  if (localStorage.getItem(KUNCI_PENYIMPANAN.STATUS_MUTE) === null) {
    localStorage.setItem(KUNCI_PENYIMPANAN.STATUS_MUTE, "false");
  }

  if (localStorage.getItem(KUNCI_PENYIMPANAN.CHAPTER_SELESAI) === null) {
    localStorage.setItem(KUNCI_PENYIMPANAN.CHAPTER_SELESAI, JSON.stringify([]));
  }
}

// --- PENGELOLA NAMA PEMAIN ---
function ambilNamaPemain() {
  return localStorage.getItem(KUNCI_PENYIMPANAN.NAMA_PEMAIN) || localStorage.getItem("playerName") || "";
}

function simpanNamaPemain(namaBaru) {
  const bersih = typeof namaBaru === "string" ? namaBaru.trim() : "";
  const hasilNama = bersih !== "" ? bersih : "Pemain";
  localStorage.setItem(KUNCI_PENYIMPANAN.NAMA_PEMAIN, hasilNama);
  return hasilNama;
}

// --- PENGELOLA STAR & SKOR TERTINGGI ---
function ambilStar() {
  const nilai = parseInt(localStorage.getItem(KUNCI_PENYIMPANAN.SALDO_STAR), 10);
  return isNaN(nilai) || nilai < 0 ? 0 : nilai;
}

function tambahStar(jumlah) {
  const tambahan = parseInt(jumlah, 10);
  if (isNaN(tambahan) || tambahan <= 0) return ambilStar();
  const totalBaru = ambilStar() + tambahan;
  localStorage.setItem(KUNCI_PENYIMPANAN.SALDO_STAR, String(totalBaru));
  return totalBaru;
}

function kurangiStar(jumlah) {
  const potongan = parseInt(jumlah, 10);
  const saldoSekarang = ambilStar();
  if (isNaN(potongan) || potongan <= 0 || saldoSekarang < potongan) {
    return false;
  }
  localStorage.setItem(KUNCI_PENYIMPANAN.SALDO_STAR, String(saldoSekarang - potongan));
  return true;
}

function ambilHighScore() {
  const nilai = parseInt(localStorage.getItem(KUNCI_PENYIMPANAN.SKOR_TERTINGGI), 10);
  return isNaN(nilai) || nilai < 0 ? 0 : nilai;
}

function perbaruiHighScore(skorBaru) {
  const skor = Math.floor(Number(skorBaru));
  const rekorLama = ambilHighScore();
  if (!isNaN(skor) && skor > rekorLama) {
    localStorage.setItem(KUNCI_PENYIMPANAN.SKOR_TERTINGGI, String(skor));
    return true;
  }
  return false;
}

// --- PENGELOLA KARAKTER DIMILIKI & AKTIF ---
function ambilKarakterDimiliki() {
  try {
    const data = JSON.parse(localStorage.getItem(KUNCI_PENYIMPANAN.KARAKTER_DIMILIKI));
    return Array.isArray(data) ? data : ambilDaftarBawaanAwal();
  } catch (e) {
    return ambilDaftarBawaanAwal();
  }
}

function cekSudahDimiliki(idKarakter) {
  return ambilKarakterDimiliki().includes(idKarakter);
}

function tambahKarakterDimiliki(idKarakter) {
  if (!idKarakter) return false;
  const daftar = ambilKarakterDimiliki();
  if (!daftar.includes(idKarakter)) {
    daftar.push(idKarakter);
    localStorage.setItem(KUNCI_PENYIMPANAN.KARAKTER_DIMILIKI, JSON.stringify(daftar));
  }
  return true;
}

function ambilKarakterAktif() {
  const aktifBaru = localStorage.getItem(KUNCI_PENYIMPANAN.KARAKTER_AKTIF);
  const aktifLama = localStorage.getItem("activeCharacter");
  const sumber = ambilSumberDaftarKarakter();

  if (aktifBaru && aktifBaru !== "maim") {
    if (sumber.length === 0 || sumber.some(k => k.id === aktifBaru)) {
      return aktifBaru;
    }
  }
  if (aktifLama && aktifLama !== "maim") {
    if (sumber.length === 0 || sumber.some(k => k.id === aktifLama)) {
      return aktifLama;
    }
  }
  const dimiliki = ambilKarakterDimiliki();
  return dimiliki[0] || "karakter_1";
}

function simpanKarakterAktif(idKarakter) {
  if (!idKarakter) return false;
  if (!cekSudahDimiliki(idKarakter)) {
    tambahKarakterDimiliki(idKarakter);
  }
  localStorage.setItem(KUNCI_PENYIMPANAN.KARAKTER_AKTIF, idKarakter);
  localStorage.setItem("activeCharacter", idKarakter);
  return true;
}

// --- PENGELOLA STATUS SUARA ---
function ambilStatusMute() {
  return localStorage.getItem(KUNCI_PENYIMPANAN.STATUS_MUTE) === "true";
}

function simpanStatusMute(statusBoolean) {
  const nilai = Boolean(statusBoolean);
  localStorage.setItem(KUNCI_PENYIMPANAN.STATUS_MUTE, String(nilai));
  return nilai;
}

// --- PENGELOLA PROGRES CERITA (CHAPTER SELESAI) ---
function ambilChapterSelesai() {
  try {
    const data = JSON.parse(localStorage.getItem(KUNCI_PENYIMPANAN.CHAPTER_SELESAI));
    return Array.isArray(data) ? data : [];
  } catch (e) {
    return [];
  }
}

function cekChapterSelesai(idChapter) {
  return ambilChapterSelesai().includes(idChapter);
}

function simpanChapterSelesai(idChapter) {
  if (!idChapter) return false;
  const daftar = ambilChapterSelesai();
  if (!daftar.includes(idChapter)) {
    daftar.push(idChapter);
    localStorage.setItem(KUNCI_PENYIMPANAN.CHAPTER_SELESAI, JSON.stringify(daftar));
  }
  return true;
}

inisialisasiDataLokal();
