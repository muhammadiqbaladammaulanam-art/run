document.addEventListener('DOMContentLoaded', () => {
    const podiumContainer = document.getElementById('podium-container');
    const leaderboardList = document.getElementById('leaderboard-list');
    const playerBestScoreEl = document.getElementById('player-best-score');

    function normalisasiAssetPath(pathStr) {
        const clean = String(pathStr || '').trim();
        if (!clean) return '../asset/gambar/maim-idle.png';
        if (clean.startsWith('asset/')) return '../' + clean;
        return clean;
    }

    const namaPemain = (typeof ambilNamaPemain === 'function' && ambilNamaPemain())
        || localStorage.getItem('rts_playerName')
        || localStorage.getItem('playerName')
        || 'Pemain';

    const skorBaru = typeof ambilHighScore === 'function'
        ? ambilHighScore()
        : (parseInt(localStorage.getItem('rts_highScore'), 10) || 0);
    const skorLama = parseInt(localStorage.getItem('highScore'), 10) || 0;
    const skorPemain = Math.max(skorBaru, skorLama);

    const idKarakterAktif = (typeof ambilKarakterAktif === 'function' && ambilKarakterAktif())
        || localStorage.getItem('rts_activeCharacter')
        || localStorage.getItem('activeCharacter')
        || 'maim';

    if (playerBestScoreEl) {
        playerBestScoreEl.textContent = skorPemain.toLocaleString('id-ID');
    }

    let daftarSemuaKarakter = [];
    if (typeof DAFTAR_KARAKTER !== 'undefined') {
        daftarSemuaKarakter = Array.isArray(DAFTAR_KARAKTER)
            ? DAFTAR_KARAKTER
            : Object.values(DAFTAR_KARAKTER);
    } else if (typeof DATA_KARAKTER !== 'undefined') {
        daftarSemuaKarakter = Array.isArray(DATA_KARAKTER)
            ? DATA_KARAKTER
            : Object.values(DATA_KARAKTER);
    }

    const SKOR_KHUSUS_NAMA = {
        maim: 11000,
        hilya: 9000,
        adli: 8000
    };

    const SKOR_BAWAH_BERTAHAP = [6500, 5200, 4000, 2800, 1600, 1000, 600];
    let indeksSkorBawah = 0;

    const peserta = [];
    let karakterDipakaiPemain = null;

    daftarSemuaKarakter.forEach((kar) => {
        if (!kar || !kar.nama) return;
        if (kar.id === idKarakterAktif) {
            karakterDipakaiPemain = kar;
        }

        const kunciNama = String(kar.nama).trim().toLowerCase();
        let skorKarakter = 0;

        if (Object.prototype.hasOwnProperty.call(SKOR_KHUSUS_NAMA, kunciNama)) {
            skorKarakter = SKOR_KHUSUS_NAMA[kunciNama];
        } else {
            skorKarakter = SKOR_BAWAH_BERTAHAP[indeksSkorBawah] || Math.max(400, 1500 - indeksSkorBawah * 250);
            indeksSkorBawah++;
        }

        const poseIdle = (kar.pose && kar.pose.idle) ? kar.pose.idle : 'asset/gambar/maim-idle.png';

        peserta.push({
            nama: kar.nama,
            keterangan: kar.julukan || 'Karakter Bintang',
            avatar: normalisasiAssetPath(poseIdle),
            skor: skorKarakter,
            isPlayer: false
        });
    });

    const avatarPemain = karakterDipakaiPemain && karakterDipakaiPemain.pose && karakterDipakaiPemain.pose.idle
        ? normalisasiAssetPath(karakterDipakaiPemain.pose.idle)
        : '../asset/gambar/maim-idle.png';

    peserta.push({
        nama: namaPemain,
        keterangan: `Menggunakan ${karakterDipakaiPemain ? karakterDipakaiPemain.nama : 'Maim'}`,
        avatar: avatarPemain,
        skor: skorPemain,
        isPlayer: true
    });

    peserta.sort((a, b) => {
        if (b.skor !== a.skor) return b.skor - a.skor;
        return a.isPlayer ? -1 : 1;
    });

    const tigaBesar = peserta.slice(0, 3);
    if (podiumContainer) {
        podiumContainer.innerHTML = tigaBesar.map((item, idx) => {
            const posisi = idx + 1;
            return `
                <article class="podium-card rank-${posisi} ${item.isPlayer ? 'is-player' : ''}">
                    <span class="podium-badge">#${posisi}${item.isPlayer ? ' • KAMU' : ''}</span>
                    <div class="podium-avatar">
                        <img src="${item.avatar}" alt="${item.nama}">
                    </div>
                    <h2 class="podium-name">${item.nama}</h2>
                    <p class="podium-sub">${item.keterangan}</p>
                    <div class="podium-score">${item.skor.toLocaleString('id-ID')}</div>
                </article>
            `;
        }).join('');
    }

    if (leaderboardList) {
        leaderboardList.innerHTML = peserta.map((item, idx) => {
            const posisi = idx + 1;
            const kelasTop = posisi <= 3 ? `top-${posisi}` : '';
            return `
                <div class="rank-row ${kelasTop} ${item.isPlayer ? 'is-player' : ''}">
                    <div class="row-left">
                        <span class="row-number">${posisi}</span>
                        <div class="row-avatar">
                            <img src="${item.avatar}" alt="${item.nama}">
                        </div>
                        <div class="row-info">
                            <div class="row-name-wrap">
                                <span class="row-name">${item.nama}</span>
                                ${item.isPlayer ? '<span class="tag-you">KAMU</span>' : ''}
                            </div>
                            <span class="row-desc">${item.keterangan}</span>
                        </div>
                    </div>
                    <span class="row-score">${item.skor.toLocaleString('id-ID')}</span>
                </div>
            `;
        }).join('');
    }
});
