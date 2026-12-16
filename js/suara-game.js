document.addEventListener('DOMContentLoaded', () => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    let ctx = null;
    let sudahAktif = false;
    let modeSaatIni = 'idle';
    let langkahNada = 0;
    let timerMusik = null;
    let lompatTerakhirMs = 0;

    function isSuaraDibisukan() {
        if (typeof SimpanLokal !== 'undefined') {
            return SimpanLokal.getAudioMuted();
        }
        return localStorage.getItem('audioMuted') === 'true' || localStorage.getItem('rts_audio_muted') === '1';
    }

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

    function inisialisasiAudio() {
        if (isSuaraDibisukan()) return;
        if (!ctx) {
            ctx = new AudioCtx();
        }
        if (ctx.state === 'suspended') {
            ctx.resume().catch(() => {});
        }
        if (!sudahAktif) {
            sudahAktif = true;
            mulaiLoopMusik();
        }
    }

    function mainkanNadaLembut(frekuensi, durasiDetik, volumePuncak) {
        if (isSuaraDibisukan() || !ctx || ctx.state !== 'running') return;

        const sekarang = ctx.currentTime;
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(frekuensi, sekarang);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(950, sekarang);

        gain.gain.setValueAtTime(0.0001, sekarang);
        gain.gain.linearRampToValueAtTime(volumePuncak, sekarang + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.0001, sekarang + durasiDetik);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        osc.start(sekarang);
        osc.stop(sekarang + durasiDetik + 0.05);
    }

    function putarSuaraLompat() {
        if (isSuaraDibisukan() || !ctx || ctx.state !== 'running') return;

        const sekarang = performance.now();
        if (sekarang - lompatTerakhirMs < 180) return;
        lompatTerakhirMs = sekarang;

        const t = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(240, t);
        osc.frequency.exponentialRampToValueAtTime(520, t + 0.14);

        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.linearRampToValueAtTime(0.09, t + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(t);
        osc.stop(t + 0.2);
    }

    function mulaiLoopMusik() {
        if (timerMusik) clearInterval(timerMusik);

        timerMusik = setInterval(() => {
            if (isSuaraDibisukan() || !ctx || ctx.state !== 'running') return;

            if (modeSaatIni === 'idle') {
                if (langkahNada % 2 === 0) {
                    const idx = (langkahNada / 2) % NADA_LOBI.length;
                    mainkanNadaLembut(NADA_LOBI[idx], 1.4, 0.045);
                }
            } else if (modeSaatIni === 'playing') {
                const idx = langkahNada % NADA_MAIN.length;
                mainkanNadaLembut(NADA_MAIN[idx], 0.75, 0.05);
            }

            langkahNada++;
        }, 325);
    }

    const startPrompt = document.getElementById('start-prompt');
    const gameoverBackdrop = document.getElementById('gameover-backdrop');
    const playerSprite = document.getElementById('player-sprite');

    function perbaruiStatusMode() {
        const isGameover = gameoverBackdrop && gameoverBackdrop.classList.contains('show');
        const isIdle = startPrompt && !startPrompt.classList.contains('hidden');

        if (isGameover) {
            modeSaatIni = 'gameover';
        } else if (isIdle) {
            modeSaatIni = 'idle';
        } else {
            modeSaatIni = 'playing';
        }
    }

    if (startPrompt) {
        new MutationObserver(perbaruiStatusMode).observe(startPrompt, {
            attributes: true,
            attributeFilter: ['class']
        });
    }

    if (gameoverBackdrop) {
        new MutationObserver(perbaruiStatusMode).observe(gameoverBackdrop, {
            attributes: true,
            attributeFilter: ['class']
        });
    }

    if (playerSprite) {
        let srcSebelumnya = playerSprite.getAttribute('src') || '';
        new MutationObserver(() => {
            const srcBaru = playerSprite.getAttribute('src') || '';
            if (srcBaru !== srcSebelumnya) {
                srcSebelumnya = srcBaru;
                const lower = srcBaru.toLowerCase();
                if (lower.includes('loncat') || lower.includes('lompat') || lower.includes('lomhil') || lower.includes('rafi3') || lower.includes('9.png') || lower.includes('1.png') || lower.includes('s.png') || lower.includes('11.png')) {
                    inisialisasiAudio();
                    putarSuaraLompat();
                }
            }
        }).observe(playerSprite, {
            attributes: true,
            attributeFilter: ['src']
        });
    }

    ['pointerdown', 'keydown'].forEach((evt) => {
        window.addEventListener(evt, () => {
            inisialisasiAudio();
            perbaruiStatusMode();
        }, { passive: true });
    });
});
