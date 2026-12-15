document.addEventListener("DOMContentLoaded", () => {
  const DAFTAR_DIALOG_1000 = [
    {
      skorTarget: 1000,
      teks: "Wah, jago juga kamu ya!"
    },
    {
      skorTarget: 2000,
      teks: "Kecepatannya makin tinggi, tetap fokus!"
    },
    {
      skorTarget: 3000,
      teks: "Luar biasa! Bintang-bintang semakin dekat!"
    }
  ];

  // Jalur gambar rintangan opsional (jika file belum ada, otomatis tampil bentuk futuristik bawaan CSS)
  const GAMBAR_RINTANGAN = {
    darat: "../asset/gambar/ISI_GAMBAR_RINTANGAN_DARAT.png",
    udara: "../asset/gambar/ISI_GAMBAR_RINTANGAN_UDARA.png",
    bukuHilya: "../asset/gambar/ISI_GAMBAR_BUKU_HILYA.png"
  };

  // Elemen DOM
  const arena = document.getElementById("game-arena");
  const bgStarsContainer = document.getElementById("bg-stars");
  const btnProfile = document.getElementById("btn-profile");
  const navBottomLeft = document.getElementById("nav-bottom-left");
  const navBottomRight = document.getElementById("nav-bottom-right");
  const btnSkill = document.getElementById("btn-skill");
  const skillIconImg = document.getElementById("skill-icon-img");
  const skillIconFallback = document.getElementById("skill-icon-fallback");
  const skillCooldownOverlay = document.getElementById("skill-cooldown-overlay");
  const skillStatusText = document.getElementById("skill-status-text");

  const hudPlayerName = document.getElementById("hud-player-name");
  const hudAvatarImg = document.getElementById("hud-avatar-img");
  const hudAvatarFallback = document.getElementById("hud-avatar-fallback");
  const hudScoreEl = document.getElementById("hud-score");
  const hudStarEl = document.getElementById("hud-star");
  const startPrompt = document.getElementById("start-prompt");
  const tombolMute = document.getElementById("tombol-mute");
  const ikonSuara = document.getElementById("ikon-suara");

  const playerWrapper = document.getElementById("player-wrapper");
  const playerSprite = document.getElementById("player-sprite");
  const playerFallback = document.getElementById("player-fallback");
  const playerShadow = document.getElementById("player-shadow");
  const dustContainer = document.getElementById("dust-container");
  const obstaclesContainer = document.getElementById("obstacles-container");
  const groundPlates = document.getElementById("ground-plates");

  const dialogBox = document.getElementById("dialog-box");
  const dialogSpeaker = document.getElementById("dialog-speaker");
  const dialogText = document.getElementById("dialog-text");

  const gameoverBackdrop = document.getElementById("gameover-backdrop");
  const gameoverRecordTag = document.getElementById("gameover-record-tag");
  const goScoreEl = document.getElementById("go-score");
  const goStarEl = document.getElementById("go-star");
  const goBestEl = document.getElementById("go-best");
  const goSaveStatus = document.getElementById("go-save-status");
  const btnRetry = document.getElementById("btn-retry");
  const btnBackIdle = document.getElementById("btn-back-idle");

  // --- PENGELOLA SUARA ---
  function perbaruiTombolSuara() {
    const bisu = cekApakahBisu();
    ikonSuara.textContent = bisu ? "🔇" : "🔊";
  }

  perbaruiTombolSuara();
  if (typeof putarBgm === "function") {
    putarBgm("menu");
  }

  tombolMute.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleMuteAudio();
    perbaruiTombolSuara();
  });

  // --- MUAT DATA PEMAIN OFFLINE DARI SIMPAN-LOKAL.JS ---
  const namaPemain = ambilNamaPemain() || "Pemain";
  let saldoStarSaatIni = ambilStar();
  let skorTertinggiSaatIni = ambilHighScore();
  const idKarakterAktif = ambilKarakterAktif();

  const karakterAktif = ambilKarakterById(idKarakterAktif);
  const skillAktif = ambilSkillById(karakterAktif.skillId);

  hudPlayerName.textContent = namaPemain;
  hudStarEl.textContent = saldoStarSaatIni;
  goBestEl.textContent = skorTertinggiSaatIni;

  const inisialKarakter = (karakterAktif.nama || "M").charAt(0).toUpperCase();
  hudAvatarFallback.textContent = inisialKarakter;
  playerFallback.textContent = inisialKarakter;

  // Preload pose karakter aktif
  const sumberGambar = karakterAktif.gambar || {};
  const cacheGambarPose = {};
  ["idle", "lari1", "lari2", "loncat"].forEach((kunciPose) => {
    const alamat = sumberGambar[kunciPose] || sumberGambar.idle || "";
    if (alamat) {
      const imgPreload = new Image();
      imgPreload.src = alamat;
    }
    cacheGambarPose[kunciPose] = alamat;
  });

  // Pengaman gambar HUD & Player jika file PNG belum ada di folder asset/gambar/
  hudAvatarImg.onerror = () => {
    hudAvatarImg.style.display = "none";
    hudAvatarFallback.style.display = "block";
  };
  hudAvatarImg.src = cacheGambarPose.idle;

  playerSprite.onerror = () => {
    playerSprite.style.display = "none";
    playerFallback.style.display = "flex";
  };
  playerSprite.src = cacheGambarPose.idle;

  skillIconImg.onerror = () => {
    skillIconImg.style.display = "none";
    skillIconFallback.style.display = "block";
  };
  skillIconImg.src = skillAktif.ikon;
  skillStatusText.textContent = skillAktif.tipe === "aktif" ? "AKTIF (P/I)" : "PASIF";

  // --- VARIABEL MESIN PERMAINAN ---
  let statusGame = "idle"; // "idle" | "playing" | "gameover"
  let skor = 0;
  let akumulasiSkor = 0;
  let kelipatan1000Terakhir = 0;

  let posisiY = 0;
  let kecepatanY = 0;
  let sedangDiUdara = false;
  const GRAVITASI = 2350;
  const KEKUATAN_LOMPAT = 840;

  const KECEPATAN_AWAL = 380;
  const KECEPATAN_MAKS = 860;
  let kecepatanLari = KECEPATAN_AWAL;
  let posisiLantaiX = 0;

  let poseSaatIni = "idle";
  let langkahKaki = 1;
  let timerLangkah = 0;

  let daftarRintangan = [];
  let daftarProyektilBuku = [];
  let timerSpawnRintangan = 0;
  let daftarBintangLatar = [];
  let dialogTimer = null;
  let lastFrameTime = performance.now();

  function setPoseKarakter(namaPose, paksa = false) {
    if (!paksa && poseSaatIni === namaPose) return;
    poseSaatIni = namaPose;
    const srcBaru = cacheGambarPose[namaPose] || cacheGambarPose.idle;
    if (srcBaru && playerSprite.getAttribute("src") !== srcBaru) {
      playerSprite.setAttribute("src", srcBaru);
    }
  }

  function tampilkanDialogBawah(pembicara, pesan, durasiMs = 3400) {
    dialogSpeaker.textContent = pembicara;
    dialogText.textContent = pesan;
    dialogBox.classList.add("show");

    if (dialogTimer) clearTimeout(dialogTimer);
    dialogTimer = setTimeout(() => {
      dialogBox.classList.remove("show");
    }, durasiMs);
  }

  function buatEfekDebu() {
    const rect = playerWrapper.getBoundingClientRect();
    const arenaRect = arena.getBoundingClientRect();
    const posX = rect.left - arenaRect.left + 22;

    for (let i = 0; i < 4; i++) {
      const debu = document.createElement("div");
      debu.className = "dust-puff";
      debu.style.left = `${posX + i * 7}px`;
      debu.style.bottom = `${Math.random() * 8}px`;
      dustContainer.appendChild(debu);
      setTimeout(() => debu.remove(), 450);
    }
  }

  function siapkanBintangLatar() {
    bgStarsContainer.innerHTML = "";
    daftarBintangLatar = [];
    const simbol = ["✦", "✧", "·"];
    for (let i = 0; i < 16; i++) {
      const el = document.createElement("span");
      el.className = "bg-star-item";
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

  function bersihkanSemuaObjekArena() {
    obstaclesContainer.innerHTML = "";
    daftarRintangan = [];
    daftarProyektilBuku = [];
    playerWrapper.classList.remove("skill-purple-light", "skill-soleh-dash", "skill-adli-float");
    btnSkill.classList.remove("skill-is-active");
    if (skillCooldownOverlay) {
      skillCooldownOverlay.style.display = "none";
    }
  }

  function aturVisibilitasMenu(tampilkanMenu) {
    if (tampilkanMenu) {
      btnProfile.classList.remove("hide-up");
      navBottomLeft.classList.remove("hide-down");
      navBottomRight.classList.remove("hide-down");
      btnSkill.classList.remove("visible");
    } else {
      btnProfile.classList.add("hide-up");
      navBottomLeft.classList.add("hide-down");
      navBottomRight.classList.add("hide-down");
      btnSkill.classList.add("visible");
    }
  }

  function mulaiPermainan() {
    statusGame = "playing";
    skor = 0;
    akumulasiSkor = 0;
    kelipatan1000Terakhir = 0;
    hudScoreEl.textContent = "0";

    posisiY = 0;
    kecepatanY = 0;
    sedangDiUdara = false;
    kecepatanLari = KECEPATAN_AWAL;
    timerSpawnRintangan = 0.9;

    bersihkanSemuaObjekArena();
    PengelolaSkill.resetRonde(karakterAktif.skillId);

    if (typeof putarBgm === "function") {
      putarBgm("main");
    }

    startPrompt.classList.add("hidden");
    gameoverBackdrop.classList.remove("show");
    aturVisibilitasMenu(false);

    langkahKaki = 1;
    timerLangkah = 0;
    setPoseKarakter("lari1", true);
    picuLompat();
  }

  function picuLompat(dayaCustom = null) {
    if (!sedangDiUdara && posisiY <= 1) {
      sedangDiUdara = true;
      kecepatanY = dayaCustom || KEKUATAN_LOMPAT;
      posisiY = 2;
      setPoseKarakter("loncat", true);
      if (typeof putarSuaraLompat === "function") {
        putarSuaraLompat();
      }
    }
  }

  function kembaliKeIdle() {
    statusGame = "idle";
    skor = 0;
    akumulasiSkor = 0;
    hudScoreEl.textContent = "0";
    posisiY = 0;
    kecepatanY = 0;
    sedangDiUdara = false;

    bersihkanSemuaObjekArena();

    if (typeof putarBgm === "function") {
      putarBgm("menu");
    }

    playerWrapper.style.transform = "translate3d(0, 0, 0)";
    playerShadow.style.transform = "scale(1)";
    playerShadow.style.opacity = "0.85";
    setPoseKarakter("idle", true);

    gameoverBackdrop.classList.remove("show");
    startPrompt.classList.remove("hidden");
    aturVisibilitasMenu(true);
  }

  function tanganiInputUtama(e) {
    if (e.target.closest("a") || e.target.closest("button") || e.target.closest(".gameover-card")) {
      return;
    }
    if (statusGame === "idle") {
      mulaiPermainan();
    } else if (statusGame === "playing") {
      picuLompat();
    }
  }

  arena.addEventListener("pointerdown", tanganiInputUtama);

  window.addEventListener("keydown", (e) => {
    if (e.code === "Space" || e.code === "ArrowUp" || e.key === "w" || e.key === "W") {
      if (statusGame === "idle") {
        e.preventDefault();
        mulaiPermainan();
      } else if (statusGame === "playing") {
        e.preventDefault();
        picuLompat();
      }
    } else if ((e.key === "p" || e.key === "P" || e.key === "i" || e.key === "I") && statusGame === "playing") {
      picuSkillTombol();
    }
  });

  function lemparBukuHilya() {
    const startX = playerWrapper.offsetLeft + playerWrapper.offsetWidth - 10;
    const startBottom = Math.max(26, posisiY + 34);

    const el = document.createElement("div");
    el.className = "hilya-book-proj";
    el.style.bottom = `${startBottom}px`;

    const pathBuku = String(GAMBAR_RINTANGAN.bukuHilya || "").trim();
    if (pathBuku && !pathBuku.includes("ISI_GAMBAR")) {
      const img = document.createElement("img");
      img.src = pathBuku;
      img.onload = () => {
        el.classList.add("has-image");
        el.appendChild(img);
      };
    }

    const buku = {
      el,
      x: startX,
      bottom: startBottom,
      width: 38,
      height: 30,
      speed: 780
    };

    el.style.transform = `translate3d(${buku.x}px, 0, 0)`;
    obstaclesContainer.appendChild(el);
    daftarProyektilBuku.push(buku);
  }

  function picuSkillTombol() {
    if (statusGame !== "playing") return;
    PengelolaSkill.aktifkanSkill((dataSkill) => {
      if (typeof putarSfx === "function") {
        putarSfx("sfxSkill");
      }
      tampilkanDialogBawah(karakterAktif.nama, `Skill aktif: ${dataSkill.nama}!`, 2200);

      if (dataSkill.id === "skill_adli") {
        sedangDiUdara = true;
        kecepatanY = 1060;
        if (posisiY < 2) posisiY = 2;
        setPoseKarakter("loncat", true);
        if (typeof putarSuaraLompat === "function") {
          putarSuaraLompat();
        }
      } else if (dataSkill.id === "skill_hilya") {
        lemparBukuHilya();
      }
    });
  }

  btnSkill.addEventListener("click", (e) => {
    e.stopPropagation();
    picuSkillTombol();
  });

  btnRetry.addEventListener("click", (e) => {
    e.stopPropagation();
    mulaiPermainan();
  });

  btnBackIdle.addEventListener("click", (e) => {
    e.stopPropagation();
    kembaliKeIdle();
  });

  function perbaruiTampilanHudSkill() {
    if (skillAktif.tipe !== "aktif") return;

    if (PengelolaSkill.sedangAktif) {
      btnSkill.classList.add("skill-is-active");
      skillStatusText.textContent = `${Math.ceil(PengelolaSkill.sisaDurasi)}d`;
    } else {
      btnSkill.classList.remove("skill-is-active");
      skillStatusText.textContent = PengelolaSkill.sisaCooldown > 0
        ? `${Math.ceil(PengelolaSkill.sisaCooldown)}d`
        : "SIAP (P/I)";
    }

    if (PengelolaSkill.sisaCooldown > 0 && !PengelolaSkill.sedangAktif) {
      skillCooldownOverlay.style.display = "flex";
      skillCooldownOverlay.textContent = Math.ceil(PengelolaSkill.sisaCooldown);
    } else {
      skillCooldownOverlay.style.display = "none";
    }

    playerWrapper.classList.toggle(
      "skill-purple-light",
      PengelolaSkill.sedangAktif && skillAktif.id === "skill_laurielle"
    );
    playerWrapper.classList.toggle(
      "skill-soleh-dash",
      PengelolaSkill.sedangAktif && skillAktif.id === "skill_soleh"
    );
    playerWrapper.classList.toggle(
      "skill-adli-float",
      PengelolaSkill.sedangAktif && skillAktif.id === "skill_adli"
    );
  }

  function pasangGambarOpsionalRintangan(el, jenis) {
    const pathImg = String(GAMBAR_RINTANGAN[jenis] || "").trim();
    if (!pathImg || pathImg.includes("ISI_GAMBAR")) return;

    const img = document.createElement("img");
    img.className = "obs-custom-img";
    img.src = pathImg;
    img.alt = jenis === "udara" ? "Rintangan Udara" : "Rintangan Darat";
    img.onload = () => {
      el.classList.add("has-image");
      el.appendChild(img);
    };
    img.onerror = () => {
      img.remove();
    };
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
      bottomY = 0;
    }

    const el = document.createElement("div");
    el.className = `obstacle-item ${adalahUdara ? "obs-air" : "obs-ground"}`;
    el.style.width = `${lebar}px`;
    el.style.height = `${tinggi}px`;
    el.style.bottom = `${bottomY}px`;

    pasangGambarOpsionalRintangan(el, adalahUdara ? "udara" : "darat");

    const rintangan = {
      el,
      jenis: adalahUdara ? "udara" : "darat",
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

  function cekDialogKelipatan1000(skorSekarang) {
    const tingkat1000 = Math.floor(skorSekarang / 1000);
    if (tingkat1000 > kelipatan1000Terakhir && tingkat1000 > 0) {
      kelipatan1000Terakhir = tingkat1000;

      if (DAFTAR_DIALOG_1000.length > 0) {
        const indeks = (tingkat1000 - 1) % DAFTAR_DIALOG_1000.length;
        const paketDialog = DAFTAR_DIALOG_1000[indeks];
        tampilkanDialogBawah(karakterAktif.nama, `"${paketDialog.teks}"`, 3800);
      }
    }
  }

  // --- SIMPAN HASIL PERMAINAN SECARA OFFLINE KE LOCALSTORAGE ---
  function akhiriPermainan() {
    statusGame = "gameover";
    if (typeof hentikanBgm === "function") {
      hentikanBgm();
    }
    if (typeof putarSfx === "function") {
      putarSfx("sfxGameOver");
    }

    btnSkill.classList.remove("visible");
    playerWrapper.classList.remove("skill-purple-light", "skill-soleh-dash", "skill-adli-float");

    const skorMentah = Math.floor(skor);
    const skorAkhir = PengelolaSkill.hitungSkorAkhir(skorMentah);
    const totalStarDidapat = PengelolaSkill.hitungTotalStarAkhir(skorAkhir);

    // Simpan ke simpan-lokal.js
    const adaRekorBaru = simpanHighScore(skorAkhir);
    skorTertinggiSaatIni = ambilHighScore();

    if (totalStarDidapat > 0) {
      saldoStarSaatIni = tambahStar(totalStarDidapat);
    } else {
      saldoStarSaatIni = ambilStar();
    }

    hudScoreEl.textContent = skorAkhir;
    hudStarEl.textContent = saldoStarSaatIni;
    goScoreEl.textContent = skorAkhir;
    goStarEl.textContent = `+${totalStarDidapat} ★`;
    goBestEl.textContent = skorTertinggiSaatIni;
    goSaveStatus.textContent = "Progres otomatis tersimpan secara offline!";

    if (adaRekorBaru) {
      gameoverRecordTag.textContent = "★ REKOR BARU! ★";
      gameoverRecordTag.classList.add("new-record");
    } else {
      gameoverRecordTag.textContent = "PERMAINAN SELESAI";
      gameoverRecordTag.classList.remove("new-record");
    }

    gameoverBackdrop.classList.add("show");
  }

  function loopGame(now) {
    const dt = Math.min((now - lastFrameTime) / 1000, 0.05);
    lastFrameTime = now;

    const pengaliKecepatan = statusGame === "playing" ? PengelolaSkill.getPengaliKecepatan() : 1;
    const kecepatanEfektif = statusGame === "playing" ? kecepatanLari * pengaliKecepatan : 80;

    for (let i = 0; i < daftarBintangLatar.length; i++) {
      const b = daftarBintangLatar[i];
      b.x -= kecepatanEfektif * b.speedFactor * dt;
      if (b.x < -20) {
        b.x = window.innerWidth + 20;
        b.y = Math.random() * (window.innerHeight * 0.72);
      }
      b.el.style.transform = `translate3d(${b.x}px, ${b.y}px, 0)`;
    }

    if (statusGame === "playing") {
      PengelolaSkill.updateTimer(dt);
      perbaruiTampilanHudSkill();

      if (kecepatanLari < KECEPATAN_MAKS) {
        kecepatanLari = Math.min(KECEPATAN_MAKS, kecepatanLari + 11 * dt);
      }

      posisiLantaiX = (posisiLantaiX - kecepatanEfektif * dt) % 120;
      groundPlates.style.transform = `translate3d(${posisiLantaiX}px, 0, 0)`;

      if (sedangDiUdara) {
        const pengaliGrav = kecepatanY < 0 ? PengelolaSkill.getPengaliGravitasi() : 1;
        posisiY += kecepatanY * dt;
        kecepatanY -= (GRAVITASI * pengaliGrav) * dt;

        if (posisiY <= 0) {
          posisiY = 0;
          kecepatanY = 0;
          sedangDiUdara = false;
          timerLangkah = 0;
          buatEfekDebu();
          setPoseKarakter(langkahKaki === 1 ? "lari1" : "lari2", true);
        } else {
          setPoseKarakter("loncat");
        }
      } else {
        const intervalLangkah = Math.max(0.06, 0.16 - (kecepatanEfektif - KECEPATAN_AWAL) * 0.00012);
        timerLangkah += dt;
        if (timerLangkah >= intervalLangkah) {
          timerLangkah = 0;
          langkahKaki = langkahKaki === 1 ? 2 : 1;
          setPoseKarakter(langkahKaki === 1 ? "lari1" : "lari2", true);
        }
      }

      playerWrapper.style.transform = `translate3d(0, ${-posisiY}px, 0)`;
      const skalaBayangan = Math.max(0.35, 1 - posisiY / 260);
      playerShadow.style.transform = `scale(${skalaBayangan})`;
      playerShadow.style.opacity = `${Math.max(0.25, skalaBayangan * 0.85)}`;

      const poinDasar = (kecepatanEfektif / 22) * dt;
      akumulasiSkor += PengelolaSkill.hitungPertambahanSkor(poinDasar);
      const skorBulat = Math.floor(akumulasiSkor);

      if (skorBulat > skor) {
        skor = skorBulat;
        hudScoreEl.textContent = skor;

        PengelolaSkill.cekEfekSkor(skor, (pesanSkill) => {
          tampilkanDialogBawah(karakterAktif.nama, pesanSkill, 2400);
        });

        cekDialogKelipatan1000(skor);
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
      const kebal = PengelolaSkill.isKebalRintangan();

      for (let i = daftarRintangan.length - 1; i >= 0; i--) {
        const r = daftarRintangan[i];
        const kecepatanRintangan = r.jenis === "udara" ? kecepatanEfektif * 1.12 : kecepatanEfektif;
        r.x -= kecepatanRintangan * dt;

        let offsetMelayangY = 0;
        if (r.jenis === "udara") {
          r.faseMelayang += dt * 7;
          offsetMelayangY = Math.sin(r.faseMelayang) * 5;
        }

        r.el.style.transform = `translate3d(${r.x}px, ${offsetMelayangY}px, 0)`;

        const obsLeft = r.x + 6;
        const obsRight = r.x + r.width - 6;
        const obsBottom = r.bottom - offsetMelayangY + 4;
        const obsTop = r.bottom - offsetMelayangY + r.height - 6;

        const tabrakanHorizontal = playerRight > obsLeft && playerLeft < obsRight;
        const tabrakanVertikal = playerTop > obsBottom && playerBottom < obsTop;

        if (tabrakanHorizontal && tabrakanVertikal) {
          if (kebal) {
            if (skillAktif.id === "skill_soleh") {
              r.el.remove();
              daftarRintangan.splice(i, 1);
              continue;
            }
          } else {
            akhiriPermainan();
            break;
          }
        }

        if (r.x + r.width < -60) {
          r.el.remove();
          daftarRintangan.splice(i, 1);
        }
      }
    }

    requestAnimationFrame(loopGame);
  }

  siapkanBintangLatar();
  requestAnimationFrame(loopGame);
});
