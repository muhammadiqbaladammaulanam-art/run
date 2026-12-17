document.addEventListener('DOMContentLoaded', () => {
    // Layar-layar utama
    const screenMap = document.getElementById('screen-map');
    const screenCutscene = document.getElementById('screen-cutscene');
    const screenMission = document.getElementById('screen-mission');

    // Elemen Peta Pemilihan Chapter (Horizontal Berkelok)
    const nodesWrapper = document.getElementById('chapter-nodes-wrapper');
    const nodesContainer = document.getElementById('chapter-nodes-container');
    const mapProgressText = document.getElementById('map-progress-text');

    // Elemen Cutscene / Dialog Gaya Visual Novel (Kiri & Kanan Setengah Badan)
    const cutsceneBg = document.getElementById('cutscene-bg');
    const cutsceneChapterTag = document.getElementById('cutscene-chapter-tag');
    const cutsceneStepTag = document.getElementById('cutscene-step-tag');
    const vnSlotLeft = document.getElementById('vn-slot-left');
    const vnImgLeft = document.getElementById('vn-img-left');
    const vnSlotRight = document.getElementById('vn-slot-right');
    const vnImgRight = document.getElementById('vn-img-right');
    const cutsceneSpeaker = document.getElementById('cutscene-speaker');
    const cutsceneText = document.getElementById('cutscene-text');
    const cutsceneHint = document.getElementById('cutscene-hint');

    // Modal Pilihan Setelah Dialog Awal
    const choiceBackdrop = document.getElementById('choice-backdrop');
    const choiceChapterLabel = document.getElementById('choice-chapter-label');
    const choiceMissionTitle = document.getElementById('choice-mission-title');
    const choiceMissionDesc = document.getElementById('choice-mission-desc');
    const btnStartMission = document.getElementById('btn-start-mission');
    const btnReturnMap = document.getElementById('btn-return-map');

    // Modal Selesai Chapter
    const completeBackdrop = document.getElementById('complete-backdrop');
    const completeTitle = document.getElementById('complete-title');
    const completeDesc = document.getElementById('complete-desc');
    const btnNextChapter = document.getElementById('btn-next-chapter');
    const btnCompleteToMap = document.getElementById('btn-complete-to-map');

    // Elemen Arena Misi Lari
    const btnAbortMission = document.getElementById('btn-abort-mission');
    const missionChapterName = document.getElementById('mission-chapter-name');
    const hudScoreEl = document.getElementById('hud-score');
    const hudTargetScoreEl = document.getElementById('hud-target-score');
    const targetBarFill = document.getElementById('target-bar-fill');
    const countdownOverlay = document.getElementById('countdown-overlay');
    const countdownNumber = document.getElementById('countdown-number');

    const bgStarsContainer = document.getElementById('bg-stars');
    const playerWrapper = document.getElementById('player-wrapper');
    const playerSprite = document.getElementById('player-sprite');
    const playerShadow = document.getElementById('player-shadow');
    const dustContainer = document.getElementById('dust-container');
    const obstaclesContainer = document.getElementById('obstacles-container');
    const groundPlates = document.getElementById('ground-plates');

    const btnSkill = document.getElementById('btn-skill');
    const skillIconImg = document.getElementById('skill-icon-img');
    const skillCooldownOverlay = document.getElementById('skill-cooldown-overlay');
    const skillStatusText = document.getElementById('skill-status-text');

    const dialogBox = document.getElementById('dialog-box');
    const dialogSpeaker = document.getElementById('dialog-speaker');
    const dialogText = document.getElementById('dialog-text');

    const missionFailBackdrop = document.getElementById('mission-fail-backdrop');
    const failScoreEl = document.getElementById('fail-score');
    const failTargetEl = document.getElementById('fail-target');
    const btnMissionRetry = document.getElementById('btn-mission-retry');
    const btnMissionBackMap = document.getElementById('btn-mission-back-map');

    function normalisasiAssetPath(pathStr) {
        const clean = String(pathStr || '').trim();
        if (!clean) return '../asset/gambar/maim-idle.png';
        if (clean.startsWith('asset/')) return '../' + clean;
        return clean;
    }

    function ambilDaftarChapterSelesai() {
        if (typeof ambilChapterSelesai === 'function') {
            return ambilChapterSelesai();
        }
        try {
            const raw = localStorage.getItem('rts_completedChapters');
            const parsed = JSON.parse(raw);
            return Array.isArray(parsed) ? parsed : [];
        } catch (e) {
            return [];
        }
    }

    function tandaiChapterSelesai(chapterId) {
        if (typeof simpanChapterSelesai === 'function') {
            simpanChapterSelesai(chapterId);
            return;
        }
        const daftar = ambilDaftarChapterSelesai();
        if (!daftar.includes(chapterId)) {
            daftar.push(chapterId);
            try {
                localStorage.setItem('rts_completedChapters', JSON.stringify(daftar));
            } catch (e) {}
        }
    }

    function tampilkanLayar(namaLayar) {
        screenMap.classList.add('hidden');
        screenCutscene.classList.add('hidden');
        screenMission.classList.add('hidden');

        if (namaLayar === 'map') screenMap.classList.remove('hidden');
        if (namaLayar === 'cutscene') screenCutscene.classList.remove('hidden');
        if (namaLayar === 'mission') screenMission.classList.remove('hidden');
    }

    // =========================================================
    // BAGIAN A: PETA PEMILIHAN CHAPTER (MEMANJANG KE KANAN & BERKELOK)
    // =========================================================
    let chapterAktif = null;
    let indexChapterAktif = 0;

    let sedangDragPeta = false;
    let awalDragX = 0;
    let scrollAwalPeta = 0;
    let jarakGeserPeta = 0;

    if (nodesWrapper) {
        nodesWrapper.addEventListener('mousedown', (e) => {
            sedangDragPeta = true;
            jarakGeserPeta = 0;
            awalDragX = e.pageX - nodesWrapper.offsetLeft;
            scrollAwalPeta = nodesWrapper.scrollLeft;
        });

        window.addEventListener('mouseup', () => {
            sedangDragPeta = false;
        });

        nodesWrapper.addEventListener('mousemove', (e) => {
            if (!sedangDragPeta) return;
            e.preventDefault();
            const x = e.pageX - nodesWrapper.offsetLeft;
            const walk = (x - awalDragX) * 1.3;
            jarakGeserPeta = Math.abs(x - awalDragX);
            nodesWrapper.scrollLeft = scrollAwalPeta - walk;
        });

        nodesWrapper.addEventListener('wheel', (e) => {
            if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
                nodesWrapper.scrollLeft += e.deltaY;
            }
        }, { passive: true });
    }

    function renderPetaChapter() {
        const selesaiList = ambilDaftarChapterSelesai();
        const total = DAFTAR_CHAPTER.length;
        const jumlahSelesai = DAFTAR_CHAPTER.filter(ch => selesaiList.includes(ch.id)).length;

        mapProgressText.textContent = `${jumlahSelesai} / ${total}`;
        nodesContainer.innerHTML = '';

        const polaTinggiY = [235, 115, 255, 135, 210, 105];
        const jarakX = 225;
        const paddingAwalX = 135;
        const lebarTotalKanvas = Math.max(window.innerWidth, paddingAwalX * 2 + Math.max(0, total - 1) * jarakX);

        nodesContainer.style.width = `${lebarTotalKanvas}px`;

        const svgNS = 'http://w3.org';
        const svg = document.createElementNS(svgNS, 'svg');
        svg.setAttribute('class', 'chapter-path-svg');
        svg.setAttribute('viewBox', `0 0 ${lebarTotalKanvas} 360`);
        svg.setAttribute('preserveAspectRatio', 'none');

        const koordinatTitik = DAFTAR_CHAPTER.map((_, idx) => ({
            x: paddingAwalX + idx * jarakX,
            y: polaTinggiY[idx % polaTinggiY.length]
        }));

        for (let i = 0; i < koordinatTitik.length - 1; i++) {
            const p1 = koordinatTitik[i];
            const p2 = koordinatTitik[i + 1];
            const midX = (p1.x + p2.x) / 2;

            const path = document.createElementNS(svgNS, 'path');
            const d = `M ${p1.x} ${p1.y} C ${midX} ${p1.y}, ${midX} ${p2.y}, ${p2.x} ${p2.y}`;
            const jalurTerbuka = selesaiList.includes(DAFTAR_CHAPTER[i].id);

            path.setAttribute('d', d);
            path.setAttribute('fill', 'none');
            path.setAttribute('stroke', jalurTerbuka ? '#38BDF8' : '#94A3B8');
            path.setAttribute('stroke-width', '5');
            path.setAttribute('stroke-dasharray', '12 10');
            path.setAttribute('stroke-linecap', 'round');
            svg.appendChild(path);
        }

        nodesContainer.appendChild(svg);

        DAFTAR_CHAPTER.forEach((chapter, idx) => {
            const sudahSelesai = selesaiList.includes(chapter.id);
            const chapterSebelumnyaSelesai = idx === 0 || selesaiList.includes(DAFTAR_CHAPTER[idx - 1].id);
            const terbuka = sudahSelesai || chapterSebelumnyaSelesai;

            let kelasWarna = 'state-locked';
            let teksStatus = 'TERKUNCI';

            if (sudahSelesai) {
                kelasWarna = 'state-completed';
                teksStatus = 'SELESAI';
            } else if (terbuka) {
                kelasWarna = 'state-open';
                teksStatus = 'TERBUKA';
            }

            const titik = koordinatTitik[idx];
            const card = document.createElement('div');
            card.className = 'chapter-node-card';
            card.style.left = `${titik.x}px`;
            card.style.top = `${titik.y}px`;

            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `chapter-circle-btn ${kelasWarna}`;
            btn.innerHTML = `
                <span class="chapter-num">${chapter.nomor}</span>
                <span class="chapter-status-mini">${teksStatus}</span>
            `;

            btn.addEventListener('click', () => {
                if (jarakGeserPeta > 8) return;
                if (!terbuka) return;
                mulaiCutsceneAwal(idx);
            });

            const label = document.createElement('span');
            label.className = 'chapter-node-label';
            label.textContent = chapter.judul;

            card.appendChild(btn);
            card.appendChild(label);
            nodesContainer.appendChild(card);
        });
    }

    // =========================================================
    // BAGIAN B: DIALOG GAYA VISUAL NOVEL (KIRI & KANAN SETENGAH BADAN)
    // =========================================================
    let modeCutscene = 'awal';
    let daftarBarisDialog = [];
    let indeksDialogSaatIni = 0;

    function tampilkanBarisDialog() {
        const baris = daftarBarisDialog[indeksDialogSaatIni];
        if (!baris) return;

        cutsceneStepTag.textContent = modeCutscene === 'awal'
            ? `Dialog ${indeksDialogSaatIni + 1} / ${daftarBarisDialog.length}`
            : 'Tujuan Akhir';

        cutsceneSpeaker.textContent = baris.pembicara || 'Karakter';
        cutsceneText.textContent = baris.teks || '';

        const posisiBicara = (baris.posisi || 'kiri').toLowerCase();
        const srcKiri = baris.gambarKiri !== undefined
            ? String(baris.gambarKiri).trim()
            : (posisiBicara === 'kiri' ? String(baris.gambar || '../asset/gambar/maim-idle.png').trim() : '');
        const srcKanan = baris.gambarKanan !== undefined
            ? String(baris.gambarKanan).trim()
            : (posisiBicara === 'kanan' ? String(baris.gambar || '../asset/gambar/hilber.png').trim() : '');

        if (srcKiri) {
            vnImgLeft.src = normalisasiAssetPath(srcKiri);
            vnSlotLeft.classList.remove('hidden');
            vnSlotLeft.classList.toggle('is-speaking', posisiBicara === 'kiri');
            vnSlotLeft.classList.toggle('is-dimmed', posisiBicara !== 'kiri');
        } else {
            vnSlotLeft.classList.add('hidden');
            vnSlotLeft.classList.remove('is-speaking', 'is-dimmed');
        }

        if (srcKanan) {
            vnImgRight.src = normalisasiAssetPath(srcKanan);
            vnSlotRight.classList.remove('hidden');
            vnSlotRight.classList.toggle('is-speaking', posisiBicara === 'kanan');
            vnSlotRight.classList.toggle('is-dimmed', posisiBicara !== 'kanan');
        } else {
            vnSlotRight.classList.add('hidden');
            vnSlotRight.classList.remove('is-speaking', 'is-dimmed');
        }

        const adalahTerakhir = indeksDialogSaatIni >= daftarBarisDialog.length - 1;
        cutsceneHint.textContent = adalahTerakhir ? 'Ketuk untuk melanjutkan ▸' : 'Ketuk untuk lanjut ▸';
    }

    function mulaiCutsceneAwal(indexChapter) {
        indexChapterAktif = indexChapter;
        chapterAktif = DAFTAR_CHAPTER[indexChapter];
        modeCutscene = 'awal';
        daftarBarisDialog = Array.isArray(chapterAktif.dialogAwal) ? chapterAktif.dialogAwal : [];
        indeksDialogSaatIni = 0;

        choiceBackdrop.classList.add('hidden');
        completeBackdrop.classList.add('hidden');

        cutsceneBg.classList.remove('scene-moved');
        if (chapterAktif.latarAwal) {
            cutsceneBg.style.backgroundImage = `url('${normalisasiAssetPath(chapterAktif.latarAwal)}')`;
        } else {
            cutsceneBg.style.backgroundImage = '';
        }

        cutsceneChapterTag.textContent = `CHAPTER ${chapterAktif.nomor}`;
        tampilkanLayar('cutscene');
        tampilkanBarisDialog();
    }

    function mulaiCutscenePindahTempat() {
        modeCutscene = 'penutup';
        daftarBarisDialog = (Array.isArray(chapterAktif.dialogPenutup) && chapterAktif.dialogPenutup.length > 0)
            ? chapterAktif.dialogPenutup
            : [{
                pembicara: 'Maim',
                posisi: 'kiri',
                gambarKiri: '../asset/gambar/maim-idle.png',
                gambarKanan: '',
                teks: 'Berhasil sampai di tempat tujuan!'
            }];
        indeksDialogSaatIni = 0;

        choiceBackdrop.classList.add('hidden');
        completeBackdrop.classList.add('hidden');

        cutsceneBg.classList.add('scene-moved');
        if (chapterAktif.latarTujuan) {
            cutsceneBg.style.backgroundImage = `url('${normalisasiAssetPath(chapterAktif.latarTujuan)}')`;
        } else {
            cutsceneBg.style.backgroundImage = '';
        }

        cutsceneChapterTag.textContent = `CHAPTER ${chapterAktif.nomor} — TUJUAN`;
        tampilkanLayar('cutscene');
        tampilkanBarisDialog();
    }

    screenCutscene.addEventListener('click', (e) => {
        if (e.target.closest('.choice-card')) return;

        if (indeksDialogSaatIni < daftarBarisDialog.length - 1) {
            indeksDialogSaatIni++;
            tampilkanBarisDialog();
        } else {
            if (modeCutscene === 'awal') {
                choiceChapterLabel.textContent = `MISI CHAPTER ${chapterAktif.nomor}`;
                choiceMissionTitle.textContent = chapterAktif.judulMisi || chapterAktif.judul;
                choiceMissionDesc.textContent = `${chapterAktif.deskripsiMisi || ''} (Target Skor: ${Number(chapterAktif.targetSkor).toLocaleString('id-ID')})`;
                choiceBackdrop.classList.remove('hidden');
            } else {
                tandaiChapterSelesai(chapterAktif.id);
                completeTitle.textContent = chapterAktif.judulSelesai || `Chapter ${chapterAktif.nomor} Selesai!`;
                completeDesc.textContent = chapterAktif.deskripsiSelesai || 'Perjalanan chapter berhasil diselesaikan.';

                const adaChapterBerikutnya = indexChapterAktif + 1 < DAFTAR_CHAPTER.length;
                btnNextChapter.classList.toggle('hidden', !adaChapterBerikutnya);
                completeBackdrop.classList.remove('hidden');
            }
        }
    });

    btnReturnMap.addEventListener('click', () => {
        choiceBackdrop.classList.add('hidden');
        renderPetaChapter();
        tampilkanLayar('map');
    });

    btnCompleteToMap.addEventListener('click', () => {
        completeBackdrop.classList.add('hidden');
        renderPetaChapter();
        tampilkanLayar('map');
    });

    btnNextChapter.addEventListener('click', () => {
        completeBackdrop.classList.add('hidden');
        if (indexChapterAktif + 1 < DAFTAR_CHAPTER.length) {
            mulaiCutsceneAwal(indexChapterAktif + 1);
        } else {
            renderPetaChapter();
            tampilkanLayar('map');
        }
    });

    btnStartMission.addEventListener('click', () => {
        choiceBackdrop.classList.add('hidden');
        siapkanDanMulaiMisiLari();
    });

    // =========================================================
    // BAGIAN C: ARENA LARI MISI (MENGIKUTI KARAKTER AKTIF PEMAIN)
    // =========================================================
    let karakterDipakai = null;
    let skillAktif = null;
    let cachePose = {};

    function muatKarakterDipakaiMisi() {
        const idAktifBaru = typeof ambilKarakterAktif === 'function' ? ambilKarakterAktif() : '';
        const idAktifLama = localStorage.getItem('activeCharacter') || '';
        const idTersimpan = (idAktifBaru && idAktifBaru !== 'maim')
            ? idAktifBaru
            : (idAktifLama || idAktifBaru || 'karakter_1');

        const daftarKarakter = (typeof DATA_KARAKTER !== 'undefined' && Array.isArray(DATA_KARAKTER))
            ? DATA_KARAKTER
            : [];

        if (typeof ambilKarakterById === 'function') {
            karakterDipakai = ambilKarakterById(idTersimpan);
        } else if (daftarKarakter.length > 0) {
            karakterDipakai = daftarKarakter.find(k => k.id === idTersimpan) || daftarKarakter[0];
        } else {
            karakterDipakai = {
                id: 'karakter_1',
                nama: 'Maim',
                skillId: 'skill_maim',
                pose: {
                    idle: 'asset/gambar/maim-idle.png',
                    lari1: 'asset/gambar/maim-lari-1.png',
                    lari2: 'asset/gambar/maim-lari-2.png',
                    loncat: 'asset/gambar/maim-lompat.png'
                }
            };
        }

        skillAktif = (typeof DATA_SKILL !== 'undefined' && DATA_SKILL[karakterDipakai.skillId])
            ? DATA_SKILL[karakterDipakai.skillId]
            : { id: 'skill_kosong', nama: 'Pasif', tipe: 'pasif', ikon: karakterDipakai.pose.idle };

        cachePose = {};
        ['idle', 'lari1', 'lari2', 'loncat'].forEach((kunci) => {
            const src = normalisasiAssetPath((karakterDipakai.pose && karakterDipakai.pose[kunci]) || karakterDipakai.pose.idle);
            const img = new Image();
            img.src = src;
            cachePose[kunci] = src;
        });

        playerSprite.src = cachePose.idle;
        skillIconImg.src = normalisasiAssetPath(skillAktif.ikon);
        skillStatusText.textContent = skillAktif.tipe === 'aktif' ? 'SIAP (P/I)' : 'PASIF';
    }

    muatKarakterDipakaiMisi();

    let statusLari = 'idle';
    let skor = 0;
    let akumulasiSkor = 0;
    let targetSkorMisi = 500;

    let posisiY = 0;
    let kecepatanY = 0;
    let sedangDiUdara = false;
    const GRAVITASI = 2350;
    const KEKUATAN_LOMPAT = 840;

    const KECEPATAN_AWAL = 380;
    const KECEPATAN_MAKS = 860;
    let kecepatanLari = KECEPATAN_AWAL;
    let posisiLantaiX = 0;

    let poseSaatIni = 'idle';
    let langkahKaki = 1;
    let timerLangkah = 0;

    let daftarRintangan = [];
    let daftarProyektilBuku = [];
    let timerSpawnRintangan = 0;
    let daftarBintangLatar = [];
    let dialogTimer = null;
    let countdownInterval = null;
    let lastFrameTime = performance.now();

    function setPoseKarakter(namaPose, paksa = false) {
        if (!paksa && poseSaatIni === namaPose) return;
        poseSaatIni = namaPose;
        const srcBaru = cachePose[namaPose] || cachePose.idle;
        if (playerSprite.getAttribute('src') !== srcBaru) {
            playerSprite.setAttribute('src', srcBaru);
        }
    }

    function tampilkanNotifikasiSkill(pembicara, pesan, durasiMs = 2200) {
        dialogSpeaker.textContent = pembicara;
        dialogText.textContent = pesan;
        dialogBox.classList.add('show');
        if (dialogTimer) clearTimeout(dialogTimer);
        dialogTimer = setTimeout(() => dialogBox.classList.remove('show'), durasiMs);
    }

    function buatEfekDebu() {
        const rect = playerWrapper.getBoundingClientRect();
        const arenaRect = screenMission.getBoundingClientRect();
        const posX = rect.left - arenaRect.left + 22;

        for (let i = 0; i < 4; i++) {
            const debu = document.createElement('div');
            debu.className = 'dust-puff';
            debu.style.left = `${posX + i * 7}px`;
            debu.style.bottom = `${Math.random() * 8}px`;
            dustContainer.appendChild(debu);
            setTimeout(() => debu.remove(), 450);
        }
    }

    function siapkanBintangLatar() {
        bgStarsContainer.innerHTML = '';
        daftarBintangLatar = [];
        const simbol = ['✦', '✧', '·'];
        for (let i = 0; i < 16; i++) {
            const el = document.createElement('span');
            el.className = 'bg-star-item';
            el.textContent = simbol[i % simbol.length];
            const obj = {
                el,
                x: Math.random() * window.innerWidth,
                y: Math.random() * (window.innerHeight * 0.72),
                speedFactor: 0.12 + Math.random() * 0.18
            };
            el.style.transform = `translate3d(${obj.x}px, ${obj.y}px, 0)`;
            bgStarsContainer.appendChild(el);
            daftarBintangLatar.push(obj);
        }
    }

    function bersihkanArenaMisi() {
        obstaclesContainer.innerHTML = '';
        daftarRintangan = [];
        daftarProyektilBuku = [];
        playerWrapper.classList.remove('skill-purple-light', 'skill-soleh-dash', 'skill-adli-float');
        if (skillCooldownOverlay) skillCooldownOverlay.style.display = 'none';
    }

    function siapkanDanMulaiMisiLari() {
        if (countdownInterval) clearInterval(countdownInterval);

        muatKarakterDipakaiMisi();

        targetSkorMisi = Math.max(10, Number(chapterAktif.targetSkor) || 500);
        missionChapterName.textContent = `CHAPTER ${chapterAktif.nomor}`;
        hudTargetScoreEl.textContent = targetSkorMisi.toLocaleString('id-ID');
        hudScoreEl.textContent = '0';
        targetBarFill.style.width = '0%';

        skor = 0;
        akumulasiSkor = 0;
        posisiY = 0;
        kecepatanY = 0;
        sedangDiUdara = false;
        kecepatanLari = KECEPATAN_AWAL;
        timerSpawnRintangan = 0.9;

        bersihkanArenaMisi();
        if (typeof PengelolaSkill !== 'undefined') {
            PengelolaSkill.resetRonde(karakterDipakai.skillId);
        }

        playerWrapper.style.transform = 'translate3d(0, 0, 0)';
        playerShadow.style.transform = 'scale(1)';
        playerShadow.style.opacity = '0.85';
        setPoseKarakter('idle', true);

        missionFailBackdrop.classList.remove('show');
        tampilkanLayar('mission');

        statusLari = 'countdown';
        let hitungan = 3;
        countdownNumber.textContent = String(hitungan);
        countdownOverlay.classList.remove('hidden');

        countdownInterval = setInterval(() => {
            hitungan--;
            if (hitungan > 0) {
                countdownNumber.textContent = String(hitungan);
                countdownNumber.style.animation = 'none';
                void countdownNumber.offsetWidth;
                countdownNumber.style.animation = 'countZoom 0.7s ease';
            } else if (hitungan === 0) {
                countdownNumber.textContent = 'MULAI!';
                countdownNumber.style.animation = 'none';
                void countdownNumber.offsetWidth;
                countdownNumber.style.animation = 'countZoom 0.7s ease';
            } else {
                clearInterval(countdownInterval);
                countdownInterval = null;
                countdownOverlay.classList.add('hidden');
                mulaiLariAktif();
            }
        }, 750);
    }

    function mulaiLariAktif() {
        statusLari = 'playing';
        if (typeof putarBgm === 'function') {
            putarBgm();
        }
        langkahKaki = 1;
        timerLangkah = 0;
        setPoseKarakter('lari1', true);
    }

    function picuLompat() {
        if (statusLari !== 'playing') return;
        if (!sedangDiUdara && posisiY <= 1) {
            sedangDiUdara = true;
            kecepatanY = KEKUATAN_LOMPAT;
            posisiY = 2;
            setPoseKarakter('loncat', true);
            if (typeof putarSfx === 'function') {
                putarSfx('sfxLoncat');
            }
        }
    }

    screenMission.addEventListener('pointerdown', (e) => {
        if (e.target.closest('button') || e.target.closest('.gameover-card')) return;
        picuLompat();
    });

    window.addEventListener('keydown', (e) => {
        if (screenMission.classList.contains('hidden')) return;
        if (e.code === 'Space' || e.code === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
            if (statusLari === 'playing') {
                e.preventDefault();
                picuLompat();
            }
        } else if ((e.key === 'p' || e.key === 'P' || e.key === 'i' || e.key === 'I') && statusLari === 'playing') {
            picuSkillMisi();
        }
    });

    function lemparBukuHilya() {
        const startX = playerWrapper.offsetLeft + playerWrapper.offsetWidth - 10;
        const startBottom = Math.max(26, posisiY + 34);
        const el = document.createElement('div');
        el.className = 'hilya-book-proj';
        el.style.bottom = `${startBottom}px`;

        const buku = { el, x: startX, bottom: startBottom, width: 38, height: 30, speed: 780 };
        el.style.transform = `translate3d(${buku.x}px, 0, 0)`;
        obstaclesContainer.appendChild(el);
        daftarProyektilBuku.push(buku);
    }

    function picuSkillMisi() {
        if (statusLari !== 'playing' || typeof PengelolaSkill === 'undefined') return;
        PengelolaSkill.aktifkanSkill((dataSkill) => {
            tampilkanNotifikasiSkill(karakterDipakai.nama, `Skill aktif: ${dataSkill.nama}!`, 2000);
            if (dataSkill.id === 'skill_adli') {
                sedangDiUdara = true;
                kecepatanY = 1060;
                if (posisiY < 2) posisiY = 2;
                setPoseKarakter('loncat', true);
                if (typeof putarSfx === 'function') putarSfx('sfxLoncat');
            } else if (dataSkill.id === 'skill_hilya') {
                lemparBukuHilya();
            }
        });
    }

    btnSkill.addEventListener('click', (e) => {
        e.stopPropagation();
        picuSkillMisi();
    });

    btnAbortMission.addEventListener('click', (e) => {
        e.stopPropagation();
        statusLari = 'stopped';
        if (countdownInterval) clearInterval(countdownInterval);
        if (typeof hentikanBgm === 'function') hentikanBgm();
        renderPetaChapter();
        tampilkanLayar('map');
    });

    btnMissionRetry.addEventListener('click', (e) => {
        e.stopPropagation();
        siapkanDanMulaiMisiLari();
    });

    btnMissionBackMap.addEventListener('click', (e) => {
        e.stopPropagation();
        missionFailBackdrop.classList.remove('show');
        renderPetaChapter();
        tampilkanLayar('map');
    });

    function perbaruiHudSkill() {
        if (skillAktif.tipe !== 'aktif' || typeof PengelolaSkill === 'undefined') return;

        if (PengelolaSkill.sedangAktif) {
            skillStatusText.textContent = `${Math.ceil(PengelolaSkill.sisaDurasi)}d`;
        } else {
            skillStatusText.textContent = PengelolaSkill.sisaCooldown > 0
                ? `${Math.ceil(PengelolaSkill.sisaCooldown)}d`
                : 'SIAP (P/I)';
        }

        if (PengelolaSkill.sisaCooldown > 0 && !PengelolaSkill.sedangAktif) {
            skillCooldownOverlay.style.display = 'flex';
            skillCooldownOverlay.textContent = Math.ceil(PengelolaSkill.sisaCooldown);
        } else {
            skillCooldownOverlay.style.display = 'none';
        }

        playerWrapper.classList.toggle('skill-purple-light', PengelolaSkill.sedangAktif && skillAktif.id === 'skill_laurielle');
        playerWrapper.classList.toggle('skill-soleh-dash', PengelolaSkill.sedangAktif && skillAktif.id === 'skill_soleh');
        playerWrapper.classList.toggle('skill-adli-float', PengelolaSkill.sedangAktif && skillAktif.id === 'skill_adli');
    }

    function munculkanRintangan() {
        const lebarLayar = window.innerWidth;
        const isMobile = lebarLayar <= 640;
        const adalahUdara = skor >= 150 && Math.random() < 0.36;

        let lebar = 34;
        let tinggi = 48;
        let bottomY = 0;

        if (adalahUdara) {
            lebar = isMobile ? 54 : 64;
            tinggi = isMobile ? 28 : 34;
            bottomY = isMobile ? 74 : 88;
        } else {
            const variasi = Math.random();
            if (variasi < 0.35) {
                lebar = 44;
                tinggi = 38;
            } else if (variasi < 0.75) {
                lebar = 34;
                tinggi = 52;
            } else {
                lebar = 30;
                tinggi = kecepatanLari > 470 ? 64 : 48;
            }
        }

        const el = document.createElement('div');
        el.className = `obstacle-item ${adalahUdara ? 'obs-air' : 'obs-ground'}`;
        el.style.width = `${lebar}px`;
        el.style.height = `${tinggi}px`;
        el.style.bottom = `${bottomY}px`;

        const rintangan = {
            el,
            jenis: adalahUdara ? 'udara' : 'darat',
            x: lebarLayar + 40,
            bottom: bottomY,
            width: lebar,
            height: tinggi,
            faseMelayang: Math.random() * Math.PI * 2
        };

        el.style.transform = `translate3d(${rintangan.x}px, 0, 0)`;
        obstaclesContainer.appendChild(el);
        daftarRintangan.push(rintangan);
    }

    function misiBerhasilTercapai() {
        statusLari = 'stopped';
        if (typeof hentikanBgm === 'function') hentikanBgm();
        if (typeof putarSfx === 'function') putarSfx('sfxStar');
        mulaiCutscenePindahTempat();
    }

    function misiGagalNabrak() {
        statusLari = 'stopped';
        if (typeof hentikanBgm === 'function') hentikanBgm();
        if (typeof putarSfx === 'function') putarSfx('sfxGameOver');

        failScoreEl.textContent = skor.toLocaleString('id-ID');
        failTargetEl.textContent = targetSkorMisi.toLocaleString('id-ID');
        missionFailBackdrop.classList.add('show');
    }

    function loopMisi(now) {
        const dt = Math.min((now - lastFrameTime) / 1000, 0.05);
        lastFrameTime = now;

        const pengaliKecepatan = (statusLari === 'playing' && typeof PengelolaSkill !== 'undefined')
            ? PengelolaSkill.getPengaliKecepatan()
            : 1;
        const kecepatanEfektif = statusLari === 'playing' ? kecepatanLari * pengaliKecepatan : 60;

        for (let i = 0; i < daftarBintangLatar.length; i++) {
            const b = daftarBintangLatar[i];
            b.x -= kecepatanEfektif * b.speedFactor * dt;
            if (b.x < -20) {
                b.x = window.innerWidth + 20;
                b.y = Math.random() * (window.innerHeight * 0.72);
            }
            b.el.style.transform = `translate3d(${b.x}px, ${b.y}px, 0)`;
        }

        if (statusLari === 'playing') {
            if (typeof PengelolaSkill !== 'undefined') PengelolaSkill.updateTimer(dt);
            perbaruiHudSkill();

            if (kecepatanLari < KECEPATAN_MAKS) {
                kecepatanLari = Math.min(KECEPATAN_MAKS, kecepatanLari + 11 * dt);
            }

            posisiLantaiX = (posisiLantaiX - kecepatanEfektif * dt) % 120;
            groundPlates.style.transform = `translate3d(${posisiLantaiX}px, 0, 0)`;

            if (sedangDiUdara) {
                const pengaliGrav = (kecepatanY < 0 && typeof PengelolaSkill !== 'undefined')
                    ? PengelolaSkill.getPengaliGravitasi()
                    : 1;
                posisiY += kecepatanY * dt;
                kecepatanY -= (GRAVITASI * pengaliGrav) * dt;

                if (posisiY <= 0) {
                    posisiY = 0;
                    kecepatanY = 0;
                    sedangDiUdara = false;
                    timerLangkah = 0;
                    buatEfekDebu();
                    setPoseKarakter(langkahKaki === 1 ? 'lari1' : 'lari2', true);
                } else {
                    setPoseKarakter('loncat');
                }
            } else {
                const intervalLangkah = Math.max(0.06, 0.16 - (kecepatanEfektif - KECEPATAN_AWAL) * 0.00012);
                timerLangkah += dt;
                if (timerLangkah >= intervalLangkah) {
                    timerLangkah = 0;
                    langkahKaki = langkahKaki === 1 ? 2 : 1;
                    setPoseKarakter(langkahKaki === 1 ? 'lari1' : 'lari2', true);
                }
            }

            playerWrapper.style.transform = `translate3d(0, ${-posisiY}px, 0)`;
            const skalaBayangan = Math.max(0.35, 1 - posisiY / 260);
            playerShadow.style.transform = `scale(${skalaBayangan})`;
            playerShadow.style.opacity = `${Math.max(0.25, skalaBayangan * 0.85)}`;

            const poinDasar = (kecepatanEfektif / 22) * dt;
            akumulasiSkor += typeof PengelolaSkill !== 'undefined'
                ? PengelolaSkill.hitungPertambahanSkor(poinDasar)
                : poinDasar;
            const skorBulat = Math.floor(akumulasiSkor);

            if (skorBulat > skor) {
                skor = skorBulat;
                hudScoreEl.textContent = skor.toLocaleString('id-ID');
                const persen = Math.min(100, (skor / targetSkorMisi) * 100);
                targetBarFill.style.width = `${persen}%`;

                if (skor >= targetSkorMisi) {
                    misiBerhasilTercapai();
                    requestAnimationFrame(loopMisi);
                    return;
                }
            }

            timerSpawnRintangan -= dt * pengaliKecepatan;
            if (timerSpawnRintangan <= 0) {
                munculkanRintangan();
                const jedaMinimal = Math.max(0.85, 1.55 - (kecepatanLari - KECEPATAN_AWAL) * 0.0012);
                timerSpawnRintangan = jedaMinimal + Math.random() * 0.75;
            }

            for (let bIdx = daftarProyektilBuku.length - 1; bIdx >= 0; bIdx--) {
                const buku = daftarProyektilBuku[bIdx];
                buku.x += buku.speed * dt;
                buku.el.style.transform = `translate3d(${buku.x}px, 0, 0) rotate(${buku.x * 0.6}deg)`;

                let bukuHancur = false;
                for (let rIdx = daftarRintangan.length - 1; rIdx >= 0; rIdx--) {
                    const r = daftarRintangan[rIdx];
                    const kenaX = (buku.x + buku.width) > r.x && buku.x < (r.x + r.width);
                    const kenaY = (buku.bottom + buku.height) > r.bottom && buku.bottom < (r.bottom + r.height);
                    if (kenaX && kenaY) {
                        r.el.remove();
                        daftarRintangan.splice(rIdx, 1);
                        bukuHancur = true;
                        break;
                    }
                }
                if (bukuHancur || buku.x > window.innerWidth + 60) {
                    buku.el.remove();
                    daftarProyektilBuku.splice(bIdx, 1);
                }
            }

            const playerLeft = playerWrapper.offsetLeft + 20;
            const playerRight = playerWrapper.offsetLeft + playerWrapper.offsetWidth - 20;
            const playerBottom = posisiY;
            const playerTop = posisiY + playerWrapper.offsetHeight - 28;
            const kebal = typeof PengelolaSkill !== 'undefined' ? PengelolaSkill.isKebalRintangan() : false;

            for (let i = daftarRintangan.length - 1; i >= 0; i--) {
                const r = daftarRintangan[i];
                const kecepatanRintangan = r.jenis === 'udara' ? kecepatanEfektif * 1.12 : kecepatanEfektif;
                r.x -= kecepatanRintangan * dt;

                let offsetMelayangY = 0;
                if (r.jenis === 'udara') {
                    r.faseMelayang += dt * 7;
                    offsetMelayangY = Math.sin(r.faseMelayang) * 5;
                }
                r.el.style.transform = `translate3d(${r.x}px, ${offsetMelayangY}px, 0)`;

                const obsLeft = r.x + 6;
                const obsRight = r.x + r.width - 6;
                const obsBottom = r.bottom - offsetMelayangY + 4;
                const obsTop = r.bottom - offsetMelayangY + r.height - 6;

                if (playerRight > obsLeft && playerLeft < obsRight && playerTop > obsBottom && playerBottom < obsTop) {
                    if (kebal) {
                        if (skillAktif.id === 'skill_soleh') {
                            r.el.remove();
                            daftarRintangan.splice(i, 1);
                            continue;
                        }
                    } else {
                        misiGagalNabrak();
                        break;
                    }
                }

                if (r.x + r.width < -60) {
                    r.el.remove();
                    daftarRintangan.splice(i, 1);
                }
            }
        }

        requestAnimationFrame(loopMisi);
    }

    siapkanBintangLatar();
    renderPetaChapter();
    tampilkanLayar('map');
    requestAnimationFrame(loopMisi);
});
