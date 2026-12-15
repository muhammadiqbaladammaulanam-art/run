document.addEventListener("DOMContentLoaded", () => {
  const viewCollection = document.getElementById("view-collection");
  const viewDetail = document.getElementById("view-detail");
  const gridEl = document.getElementById("character-grid");
  const counterEl = document.getElementById("owned-counter");
  const tierButtons = document.querySelectorAll(".tier-btn");

  const tombolMute = document.getElementById("tombol-mute");
  const ikonSuara = document.getElementById("ikon-suara");

  const btnBackToList = document.getElementById("btn-back-to-list");
  const detailImg = document.getElementById("detail-char-img");
  const detailFallback = document.getElementById("detail-char-fallback");
  const stageShadow = document.getElementById("stage-shadow");
  const detailTierBadge = document.getElementById("detail-tier-badge");
  const detailName = document.getElementById("detail-char-name");
  const detailStory = document.getElementById("detail-char-story");
  const detailSkillName = document.getElementById("detail-skill-name");
  const detailSkillMeta = document.getElementById("detail-skill-meta");
  const detailSkillDesc = document.getElementById("detail-skill-desc");
  const btnEquip = document.getElementById("btn-equip-char");
  const equipFeedback = document.getElementById("equip-feedback");
  const animButtons = document.querySelectorAll(".anim-btn");

  // --- PENGELOLA SUARA ---
  function perbaruiTombolSuara() {
    const bisu = cekApakahBisu();
    ikonSuara.textContent = bisu ? "🔇" : "🔊";
  }

  perbaruiTombolSuara();
  if (typeof putarBgm === "function") {
    putarBgm("menu");
    document.body.addEventListener("pointerdown", () => putarBgm("menu"), { once: true });
  }

  tombolMute.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleMuteAudio();
    perbaruiTombolSuara();
  });

  // --- DATA & STATE ---
  let ownedIds = ambilKarakterDimiliki();
  let equippedId = ambilKarakterAktif();
  let activeTier = "semua";
  let selectedChar = null;
  let runTimer = null;

  function getAllCharacters() {
    if (typeof DAFTAR_KARAKTER !== "undefined" && Array.isArray(DAFTAR_KARAKTER)) {
      return DAFTAR_KARAKTER;
    }
    return [];
  }

  function normalizeTier(tierStr) {
    return String(tierStr || "gratis").toLowerCase().trim();
  }

  function formatTierLabel(tierStr) {
    const clean = normalizeTier(tierStr);
    return clean.charAt(0).toUpperCase() + clean.slice(1);
  }

  function getSkillInfo(charObj) {
    const skillId = charObj.skillId || "skill_kosong";
    if (typeof ambilSkillById === "function") {
      return ambilSkillById(skillId);
    }
    if (typeof DATA_SKILL !== "undefined" && DATA_SKILL[skillId]) {
      return DATA_SKILL[skillId];
    }
    return {
      nama: "Skill Karakter",
      tipe: "pasif",
      cooldown: 0,
      deskripsi: "Kemampuan khusus karakter."
    };
  }

  function tampilkanGambarPanggung(srcGambar, namaKarakter) {
    detailImg.onerror = () => {
      detailImg.classList.add("tersembunyi");
      detailFallback.textContent = (namaKarakter || "?").charAt(0).toUpperCase();
      detailFallback.classList.remove("tersembunyi");
    };
    detailImg.onload = () => {
      detailFallback.classList.add("tersembunyi");
      detailImg.classList.remove("tersembunyi");
    };
    detailImg.src = srcGambar || "";
  }

  function stopPreviewAnim() {
    if (runTimer) {
      clearInterval(runTimer);
      runTimer = null;
    }
    detailImg.classList.remove("jumping");
    stageShadow.classList.remove("jumping");
  }

  function setPreviewAnim(mode) {
    if (!selectedChar) return;
    stopPreviewAnim();

    animButtons.forEach(btn => {
      btn.classList.toggle("active", btn.dataset.anim === mode);
    });

    const pose = selectedChar.gambar || {};
    if (mode === "lari") {
      let step = false;
      tampilkanGambarPanggung(pose.lari1 || pose.idle, selectedChar.nama);
      runTimer = setInterval(() => {
        step = !step;
        tampilkanGambarPanggung(step ? (pose.lari2 || pose.idle) : (pose.lari1 || pose.idle), selectedChar.nama);
      }, 150);
    } else if (mode === "loncat") {
      tampilkanGambarPanggung(pose.loncat || pose.idle, selectedChar.nama);
      detailImg.classList.add("jumping");
      stageShadow.classList.add("jumping");
      if (typeof putarSuaraLompat === "function") {
        putarSuaraLompat();
      }
    } else {
      tampilkanGambarPanggung(pose.idle, selectedChar.nama);
    }
  }

  function updateEquipButtonState() {
    if (!selectedChar) return;
    const isEquipped = selectedChar.id === equippedId;
    btnEquip.disabled = isEquipped;
    btnEquip.classList.toggle("is-equipped", isEquipped);
    btnEquip.textContent = isEquipped ? "Sedang Dipakai" : "Pakai Karakter";
  }

  function openDetailView(charObj) {
    selectedChar = charObj;
    equipFeedback.textContent = "";

    const tierNorm = normalizeTier(charObj.tier);
    detailTierBadge.textContent = formatTierLabel(tierNorm);
    detailTierBadge.className = `tier-pill tier-${tierNorm}`;
    detailName.textContent = charObj.nama || charObj.id;
    detailStory.textContent = charObj.cerita || "Belum ada catatan cerita untuk karakter ini.";

    const skill = getSkillInfo(charObj);
    detailSkillName.textContent = skill.nama || "Skill Karakter";
    const cdText = skill.cooldown > 0 ? ` • Cooldown ${skill.cooldown}d` : "";
    detailSkillMeta.textContent = `${skill.tipe || "pasif"}${cdText}`;
    detailSkillDesc.textContent = skill.deskripsi || "-";

    setPreviewAnim("idle");
    updateEquipButtonState();

    viewCollection.classList.remove("active");
    viewDetail.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function closeDetailView() {
    stopPreviewAnim();
    viewDetail.classList.remove("active");
    viewCollection.classList.add("active");
  }

  function renderGrid() {
    ownedIds = ambilKarakterDimiliki();
    equippedId = ambilKarakterAktif();

    const allChars = getAllCharacters();
    const ownedChars = allChars.filter(c => ownedIds.includes(c.id));
    counterEl.textContent = `${ownedChars.length} / ${allChars.length} Karakter`;

    const filtered = activeTier === "semua"
      ? ownedChars
      : ownedChars.filter(c => normalizeTier(c.tier) === activeTier);

    if (filtered.length === 0) {
      gridEl.innerHTML = `<div class="state-box">Belum ada karakter yang kamu miliki pada kategori <strong>${formatTierLabel(activeTier)}</strong>.</div>`;
      return;
    }

    gridEl.innerHTML = "";
    filtered.forEach(charObj => {
      const isEquipped = charObj.id === equippedId;
      const tierNorm = normalizeTier(charObj.tier);
      const card = document.createElement("article");
      card.className = `char-card ${isEquipped ? "equipped" : ""}`;

      const sumberIdle = charObj.gambar?.idle || "";
      const inisial = (charObj.nama || "?").charAt(0).toUpperCase();

      card.innerHTML = `
        ${isEquipped ? '<span class="equipped-tag">Sedang Dipakai</span>' : ""}
        <div class="card-avatar">
          <img src="${sumberIdle}" alt="${charObj.nama || charObj.id}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
          <div class="avatar-fallback" style="display:none;">${inisial}</div>
        </div>
        <h3 class="card-name">${charObj.nama || charObj.id}</h3>
        <span class="tier-pill tier-${tierNorm}">${formatTierLabel(tierNorm)}</span>
      `;
      card.addEventListener("click", () => openDetailView(charObj));
      gridEl.appendChild(card);
    });
  }

  tierButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      activeTier = btn.dataset.tier;
      tierButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderGrid();
    });
  });

  animButtons.forEach(btn => {
    btn.addEventListener("click", () => setPreviewAnim(btn.dataset.anim));
  });

  btnBackToList.addEventListener("click", closeDetailView);

  btnEquip.addEventListener("click", () => {
    if (!selectedChar || selectedChar.id === equippedId) return;

    const berhasil = simpanKarakterAktif(selectedChar.id);
    if (berhasil) {
      equippedId = selectedChar.id;
      updateEquipButtonState();
      renderGrid();
      equipFeedback.textContent = `${selectedChar.nama} berhasil dipasang untuk bermain!`;
    } else {
      equipFeedback.textContent = "Gagal mengganti karakter.";
    }
  });

  renderGrid();
});
