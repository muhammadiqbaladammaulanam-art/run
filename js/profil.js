document.addEventListener('DOMContentLoaded', () => {
    const charImgEl = document.getElementById('profil-char-img');
    const charNameEl = document.getElementById('profil-char-name');
    const usernameEl = document.getElementById('profil-username');
    const joinDateEl = document.getElementById('profil-join-date');
    const rankBadgeEl = document.getElementById('profil-rank-badge');
    const rankPosEl = document.getElementById('profil-rank-pos');
    const highScoreEl = document.getElementById('profil-high-score');
    const starBalanceEl = document.getElementById('profil-star-balance');
    const koleksiValEl = document.getElementById('profil-koleksi-val');

    const btnToggleEdit = document.getElementById('btn-toggle-edit-name');
    const editNameForm = document.getElementById('edit-name-form');
    const inputNewUsername = document.getElementById('input-new-username');
    const btnCancelEdit = document.getElementById('btn-cancel-edit-name');
    const btnSound = document.getElementById('btn-sound-toggle');
    const btnResetData = document.getElementById('btn-reset-data');

    function normalisasiAssetPath(pathStr) {
        const clean = String(pathStr || '').trim();
        if (!clean) return '../asset/gambar/maim-idle.png';
        if (clean.startsWith('asset/')) return '../' + clean;
        return clean;
    }

    function formatAngka(num) {
        return Number(num || 0).toLocaleString('id-ID');
    }

    function tentukanGelar(skor) {
        if (skor >= 10000) return { teks: 'Legenda Bintang', kelas: 'badge-gold' };
        if (skor >= 5000) return { teks: 'Penjelajah Angkasa', kelas: 'badge-purple' };
        if (skor >= 2500) return { teks: 'Pengejar Bintang', kelas: 'badge-blue' };
        if (skor >= 1000) return { teks: 'Pelari Pemula', kelas: 'badge-teal' };
        return { teks: 'Calon Pelari', kelas: 'badge-slate' };
    }

    function hitungPeringkatLokal(skorPemain) {
        const botSkor = [9500, 7200, 5400, 3800, 2600, 1750, 950, 420];
        let posisi = 1;
        for (let i = 0; i < botSkor.length; i++) {
            if (botSkor[i] > skorPemain) {
                posisi++;
            }
        }
        return posisi;
    }

    function muatDataProfil() {
        const nama = typeof SimpanLokal !== 'undefined'
            ? (SimpanLokal.getPlayerName() || 'Pemain')
            : (localStorage.getItem('playerName') || 'Pemain');

        const star = typeof SimpanLokal !== 'undefined'
            ? SimpanLokal.getStarBalance()
            : (parseInt(localStorage.getItem('starBalance'), 10) || 0);

        const highScore = typeof SimpanLokal !== 'undefined'
            ? SimpanLokal.getHighScore()
            : (parseInt(localStorage.getItem('highScore'), 10) || 0);

        const idAktif = typeof SimpanLokal !== 'undefined'
            ? SimpanLokal.getActiveCharacter()
            : (localStorage.getItem('activeCharacter') || 'karakter_1');

        const ownedIds = typeof SimpanLokal !== 'undefined'
            ? SimpanLokal.getOwnedCharacters()
            : (() => {
                try {
                    const parsed = JSON.parse(localStorage.getItem('ownedCharacters'));
                    return Array.isArray(parsed) && parsed.length > 0 ? parsed : ['karakter_1'];
                } catch (e) {
                    return ['karakter_1'];
                }
            })();

        let tglGabung = localStorage.getItem('rts_join_date');
        if (!tglGabung) {
            const bulanIndo = [
                'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
                'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
            ];
            const now = new Date();
            tglGabung = `${now.getDate()} ${bulanIndo[now.getMonth()]} ${now.getFullYear()}`;
            try {
                localStorage.setItem('rts_join_date', tglGabung);
            } catch (e) {}
        }

        usernameEl.textContent = nama;
        joinDateEl.textContent = `Bergabung sejak ${tglGabung}`;
        highScoreEl.textContent = formatAngka(highScore);
        starBalanceEl.textContent = `${formatAngka(star)} ★`;
        rankPosEl.textContent = `#${hitungPeringkatLokal(highScore)}`;

        const gelar = tentukanGelar(highScore);
        rankBadgeEl.textContent = gelar.teks;
        rankBadgeEl.className = `rank-badge ${gelar.kelas}`;

        if (typeof ambilKarakterById === 'function') {
            const karakter = ambilKarakterById(idAktif);
            charImgEl.src = normalisasiAssetPath(karakter.pose.idle);
            charNameEl.textContent = karakter.nama;
        }

        const totalKarakter = (typeof DATA_KARAKTER !== 'undefined' && Array.isArray(DATA_KARAKTER))
            ? DATA_KARAKTER.length
            : 8;
        koleksiValEl.textContent = `${ownedIds.length} / ${totalKarakter}`;
    }

    function perbaruiTombolSuara() {
        const isMuted = typeof SimpanLokal !== 'undefined'
            ? SimpanLokal.getAudioMuted()
            : (localStorage.getItem('audioMuted') === 'true' || localStorage.getItem('rts_audio_muted') === '1');

        btnSound.textContent = isMuted ? 'Suara Game: Bisu (Mute)' : 'Suara Game: Aktif';
        btnSound.classList.toggle('muted', isMuted);
    }

    btnToggleEdit.addEventListener('click', () => {
        inputNewUsername.value = usernameEl.textContent.trim();
        editNameForm.style.display = 'flex';
        inputNewUsername.focus();
    });

    btnCancelEdit.addEventListener('click', () => {
        editNameForm.style.display = 'none';
    });

    editNameForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const namaBaru = inputNewUsername.value.trim();
        if (!namaBaru) return;

        if (typeof SimpanLokal !== 'undefined') {
            SimpanLokal.setPlayerName(namaBaru);
        } else {
            try {
                localStorage.setItem('playerName', namaBaru);
            } catch (err) {}
        }

        usernameEl.textContent = namaBaru;
        editNameForm.style.display = 'none';
    });

    btnSound.addEventListener('click', () => {
        const isMuted = typeof SimpanLokal !== 'undefined'
            ? SimpanLokal.getAudioMuted()
            : (localStorage.getItem('audioMuted') === 'true' || localStorage.getItem('rts_audio_muted') === '1');

        const statusBaru = !isMuted;
        if (typeof SimpanLokal !== 'undefined') {
            SimpanLokal.setAudioMuted(statusBaru);
        }
        try {
            localStorage.setItem('audioMuted', String(statusBaru));
            localStorage.setItem('rts_audio_muted', statusBaru ? '1' : '0');
        } catch (e) {}

        perbaruiTombolSuara();
    });

    btnResetData.addEventListener('click', () => {
        const yakin = confirm('Yakin ingin menghapus semua progres Star, Skor, dan Karakter yang tersimpan di browser ini?');
        if (!yakin) return;

        try {
            localStorage.removeItem('playerName');
            localStorage.removeItem('starBalance');
            localStorage.removeItem('highScore');
            localStorage.removeItem('activeCharacter');
            localStorage.removeItem('ownedCharacters');
            localStorage.removeItem('rts_join_date');
        } catch (e) {}

        window.location.href = '../index.html';
    });

    muatDataProfil();
    perbaruiTombolSuara();
});
