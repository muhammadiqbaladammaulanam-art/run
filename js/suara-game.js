/**
 * SISTEM AUDIO WEB AUDIO API (TANPA BUTUH FILE MP3 EKSTERNAL)
 * Tersinkronisasi penuh dengan simpan-lokal.js & tombol mute di semua halaman
 */

const AudioCtxGlobal = window.AudioContext || window.webkitAudioContext;
let ctxAudio = null;
let audioSudahAktif = false;
let modeMusikSaatIni = "menu"; // "menu" | "main" | "gameover"
let langkahNada = 0;
let timerMusik = null;
let lompatTerakhirMs = 0;

const NADA_LOBI = [
  261.63, 329.63, 392.00, 493.88,
  220.00, 261.63, 329.63, 392.00,
  174.61, 220.00, 261.63, 329.63,
  196.00, 246.94, 293.66, 392.00
];

const NADA_MAIN = [
  329.63, 392.00, 493.88, 587.33,
  392.00, 493.88, 587.33, 659.25,
  293.66, 349.23, 440.00, 523.25,
  329.63, 392.00, 493.88, 392.00
];

function cekApakahBisu() {
  if (typeof ambilStatusMute === "function") {
    return ambilStatusMute();
  }
  return localStorage.getItem("rts_audioMuted") === "true";
}

function inisialisasiAudio() {
  if (!AudioCtxGlobal || cekApakahBisu()) return;
  if (!ctxAudio) {
    ctxAudio = new AudioCtxGlobal();
  }
  if (ctxAudio.state === "suspended") {
    ctxAudio.resume().catch(() => {});
  }
  if (!audioSudahAktif) {
    audioSudahAktif = true;
    mulaiLoopMusik();
  }
}

function mainkanNadaLembut(frekuensi, durasiDetik, volumePuncak) {
  if (cekApakahBisu() || !ctxAudio || ctxAudio.state !== "running") return;

  const sekarang = ctxAudio.currentTime;
  const osc = ctxAudio.createOscillator();
  const filter = ctxAudio.createBiquadFilter();
  const gain = ctxAudio.createGain();

  osc.type = "sine";
  osc.frequency.setValueAtTime(frekuensi, sekarang);

  filter.type = "lowpass";
  filter.frequency.setValueAtTime(950, sekarang);

  gain.gain.setValueAtTime(0.0001, sekarang);
  gain.gain.linearRampToValueAtTime(volumePuncak, sekarang + 0.08);
  gain.gain.exponentialRampToValueAtTime(0.0001, sekarang + durasiDetik);

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(ctxAudio.destination);

  osc.start(sekarang);
  osc.stop(sekarang + durasiDetik + 0.05);
}

function mulaiLoopMusik() {
  if (timerMusik) clearInterval(timerMusik);

  timerMusik = setInterval(() => {
    if (cekApakahBisu() || !ctxAudio || ctxAudio.state !== "running") return;

    if (modeMusikSaatIni === "menu") {
      if (langkahNada % 2 === 0) {
        const idx = (langkahNada / 2) % NADA_LOBI.length;
        mainkanNadaLembut(NADA_LOBI[idx], 1.4, 0.045);
      }
    } else if (modeMusikSaatIni === "main") {
      const idx = langkahNada % NADA_MAIN.length;
      mainkanNadaLembut(NADA_MAIN[idx], 0.75, 0.05);
    }

    langkahNada++;
  }, 325);
}

// --- FUNGSI PUBLIK YANG DIPANGGIL OLEH HALAMAN LAIN ---
function putarBgm(jenis) {
  modeMusikSaatIni = jenis === "main" ? "main" : "menu";
  inisialisasiAudio();
}

function hentikanBgm() {
  modeMusikSaatIni = "gameover";
}

function putarSuaraLompat() {
  inisialisasiAudio();
  if (cekApakahBisu() || !ctxAudio || ctxAudio.state !== "running") return;

  const sekarang = performance.now();
  if (sekarang - lompatTerakhirMs < 180) return;
  lompatTerakhirMs = sekarang;

  const t = ctxAudio.currentTime;
  const osc = ctxAudio.createOscillator();
  const gain = ctxAudio.createGain();

  osc.type = "triangle";
  osc.frequency.setValueAtTime(240, t);
  osc.frequency.exponentialRampToValueAtTime(520, t + 0.14);

  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.linearRampToValueAtTime(0.09, t + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);

  osc.connect(gain);
  gain.connect(ctxAudio.destination);

  osc.start(t);
  osc.stop(t + 0.2);
}

function putarSfx(namaKunci) {
  if (namaKunci === "sfxLoncat") {
    putarSuaraLompat();
    return;
  }
  inisialisasiAudio();
  if (cekApakahBisu() || !ctxAudio || ctxAudio.state !== "running") return;

  if (namaKunci === "sfxStar") {
    mainkanNadaLembut(783.99, 0.25, 0.08);
  } else if (namaKunci === "sfxGameOver") {
    mainkanNadaLembut(164.81, 0.6, 0.09);
  } else if (namaKunci === "sfxSkill") {
    mainkanNadaLembut(587.33, 0.35, 0.09);
  }
}

function ubahStatusMute(statusBaru) {
  const bisu = typeof simpanStatusMute === "function"
    ? simpanStatusMute(statusBaru)
    : Boolean(statusBaru);

  if (!bisu) {
    inisialisasiAudio();
  }
  return bisu;
}

function toggleMuteAudio() {
  return ubahStatusMute(!cekApakahBisu());
}
