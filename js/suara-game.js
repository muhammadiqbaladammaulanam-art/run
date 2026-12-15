// =========================================================================
// PUSAT PENGATURAN NAMA FILE AUDIO (ISI DI SINI JIKA FILE SUDAH SIAP)
// Letakkan semua file audio di dalam folder: asset/audio/
// Biarkan kosong "" jika file audionya belum jadi (aman, tidak akan error)
// =========================================================================
const DAFTAR_AUDIO = {
  bgmMenu: "",      // Contoh: "bgm_menu.mp3" (diputar saat belum main / di menu)
  bgmMain: "",      // Contoh: "bgm_main.mp3" (diputar saat sedang berlari main)
  sfxLoncat: "",    // Contoh: "sfx_loncat.mp3" (diputar saat karakter melompat)
  sfxStar: "",      // Contoh: "sfx_star.mp3" (opsional: saat dapat +1 star)
  sfxGameOver: ""   // Contoh: "sfx_gameover.mp3" (opsional: saat menabrak rintangan)
};

const VOLUME_AUDIO = {
  bgm: 0.45, // Volume musik latar (0.0 sampai 1.0)
  sfx: 0.85  // Volume efek suara (0.0 sampai 1.0)
};

// Deteksi otomatis jalur folder agar aman dipanggil dari index.html maupun folder html/
const JALUR_FOLDER_AUDIO = window.location.pathname.includes("/html/")
  ? "../asset/audio/"
  : "asset/audio/";

let pemutarBgm = null;
let jenisBgmAktif = "";

function ambilPathAudio(namaFile) {
  if (!namaFile || typeof namaFile !== "string" || namaFile.trim() === "") {
    return "";
  }
  return JALUR_FOLDER_AUDIO + namaFile.trim();
}

function cekApakahBisu() {
  if (typeof ambilStatusMute === "function") {
    return ambilStatusMute();
  }
  return false;
}

// --- PENGELOLA MUSIK LATAR (BGM) ---
function putarBgm(jenis) {
  const namaFile = jenis === "main" ? DAFTAR_AUDIO.bgmMain : DAFTAR_AUDIO.bgmMenu;
  const pathLengkap = ambilPathAudio(namaFile);

  if (jenisBgmAktif === jenis && pemutarBgm && !pemutarBgm.paused) {
    return;
  }

  hentikanBgm();
  jenisBgmAktif = jenis;

  if (!pathLengkap) return;

  pemutarBgm = new Audio(pathLengkap);
  pemutarBgm.loop = true;
  pemutarBgm.volume = VOLUME_AUDIO.bgm;
  pemutarBgm.muted = cekApakahBisu();

  pemutarBgm.play().catch(() => {
    // Mencegah error jika browser menahan autoplay sebelum layar diklik
  });
}

function hentikanBgm() {
  if (pemutarBgm) {
    pemutarBgm.pause();
    pemutarBgm.currentTime = 0;
  }
}

// --- PENGELOLA EFEK SUARA (SFX) ---
function putarSfx(namaKunci) {
  if (cekApakahBisu()) return;
  const namaFile = DAFTAR_AUDIO[namaKunci];
  const pathLengkap = ambilPathAudio(namaFile);
  if (!pathLengkap) return;

  const efek = new Audio(pathLengkap);
  efek.volume = VOLUME_AUDIO.sfx;
  efek.play().catch(() => {});
}

// Jalur siap pakai untuk suara skill / voice dialog skor di tahap akhir nanti
function putarSuaraKustom(namaFile) {
  if (cekApakahBisu()) return;
  const pathLengkap = ambilPathAudio(namaFile);
  if (!pathLengkap) return;

  const suara = new Audio(pathLengkap);
  suara.volume = VOLUME_AUDIO.sfx;
  suara.play().catch(() => {});
}

// --- PENGELOLA MUTE / UNMUTE ---
function ubahStatusMute(statusBaru) {
  const bisu = typeof simpanStatusMute === "function"
    ? simpanStatusMute(statusBaru)
    : Boolean(statusBaru);

  if (pemutarBgm) {
    pemutarBgm.muted = bisu;
    if (!bisu && pemutarBgm.paused && jenisBgmAktif) {
      pemutarBgm.play().catch(() => {});
    }
  }
  return bisu;
}

function toggleMuteAudio() {
  return ubahStatusMute(!cekApakahBisu());
}
