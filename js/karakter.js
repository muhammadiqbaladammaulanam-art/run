document.addEventListener('DOMContentLoaded', () => {
    const viewCollection = document.getElementById('view-collection');
    const viewDetail = document.getElementById('view-detail');
    const gridEl = document.getElementById('character-grid');
    const counterEl = document.getElementById('owned-counter');
    const tierButtons = document.querySelectorAll('.tier-btn');

    const btnBackToList = document.getElementById('btn-back-to-list');
    const detailImg = document.getElementById('detail-char-img');
    const stageShadow = document.getElementById('stage-shadow');
    const detailTierBadge = document.getElementById('detail-tier-badge');
    const detailName = document.getElementById('detail-char-name');
    const detailStory = document.getElementById('detail-char-story');
    const detailSkillName = document.getElementById('detail-skill-name');
    const detailSkillMeta = document.getElementById('detail-skill-meta');
    const detailSkillDesc = document.getElementById('detail-skill-desc');
    const btnEquip = document.getElementById('btn-equip-char');
    const equipFeedback = document.getElementById('equip-feedback');
    const animButtons = document.querySelectorAll('.anim-btn');

    let ownedIds = typeof SimpanLokal !== 'undefined'
        ? SimpanLokal.getOwnedCharacters()
        : (() => {
            try {
                const parsed = JSON.parse(localStorage.getItem('ownedCharacters'));
                return Array.isArray(parsed) && parsed.length > 0 ? parsed : ['karakter_1'];
            } catch (e) {
                return ['karakter_1'];
            }
        })();

    let equippedId = typeof SimpanLokal !== 'undefined'
        ? SimpanLokal.getActiveCharacter()
        : (localStorage.getItem('activeCharacter') || 'karakter_1');

    if (!ownedIds.includes(equippedId)) {
        equippedId = ownedIds[0] || 'karakter_1';
    }

    let activeTier = 'semua';
    let selectedChar = null;
    let runTimer = null;

    function normalisasiAssetPath(pathStr) {
        const clean = String(pathStr || '').trim();
        if (!clean) return '../asset/gambar/maim-idle.png';
        if (clean.startsWith('asset/')) return '../' + clean;
        return clean;
    }

    function getAllCharacters() {
        if (typeof DATA_KARAKTER !== 'undefined' && Array.isArray(DATA_KARAKTER)) {
            return DATA_KARAKTER;
        }
        return [];
    }

    function normalizeTier(tierStr) {
        return String(tierStr || 'gratis').toLowerCase().trim();
    }

    function formatTierLabel(tierStr) {
        const clean = normalizeTier(tierStr);
        return clean.charAt(0).toUpperCase() + clean.slice(1);
    }

    function getSkillInfo(charObj) {
        const skillId = charObj.skillId || charObj.skill_id || charObj.id;
        if (typeof DATA_SKILL !== 'undefined' && DATA_SKILL[skillId]) {
            return DATA_SKILL[skillId];
        }
        if (typeof DAFTAR_SKILL !== 'undefined' && DAFTAR_SKILL[skillId]) {
            return DAFTAR_SKILL[skillId];
        }
        if (typeof ambilSkillById === 'function') {
            return ambilSkillById(skillId);
        }
        if (typeof ambilSkillKarakter === 'function') {
            return ambilSkillKarakter(charObj.id);
        }
        return {
            nama: charObj.namaSkill || 'Skill Karakter',
            tipe: charObj.tipeSkill || 'Pasif',
            cooldown: charObj.cooldown || 0,
            deskripsi: charObj.deskripsiSkill || 'Kemampuan khusus karakter.'
        };
    }

    function stopPreviewAnim() {
        if (runTimer) {
            clearInterval(runTimer);
            runTimer = null;
        }
        detailImg.classList.remove('jumping');
        stageShadow.classList.remove('jumping');
    }

    function setPreviewAnim(mode) {
        if (!selectedChar) return;
        stopPreviewAnim();

        animButtons.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.anim === mode);
        });

        const pose = selectedChar.pose || {};
        const idlePath = normalisasiAssetPath(pose.idle);
        const lari1Path = pose.lari1 ? normalisasiAssetPath(pose.lari1) : idlePath;
        const lari2Path = pose.lari2 ? normalisasiAssetPath(pose.lari2) : idlePath;
        const loncatPath = pose.loncat ? normalisasiAssetPath(pose.loncat) : idlePath;

        if (mode === 'lari') {
            let step = false;
            detailImg.src = lari1Path;
            runTimer = setInterval(() => {
                step = !step;
                detailImg.src = step ? lari2Path : lari1Path;
            }, 150);
        } else if (mode === 'loncat') {
            detailImg.src = loncatPath;
            detailImg.classList.add('jumping');
            stageShadow.classList.add('jumping');
        } else {
            detailImg.src = idlePath;
        }
    }

    function updateEquipButtonState() {
        if (!selectedChar) return;
        const isEquipped = selectedChar.id === equippedId;
        btnEquip.disabled = isEquipped;
        btnEquip.classList.toggle('is-equipped', isEquipped);
        btnEquip.textContent = isEquipped ? 'Sedang Dipakai' : 'Pakai Karakter';
    }

    function openDetailView(charObj) {
        selectedChar = charObj;
        equipFeedback.textContent = '';

        const tierNorm = normalizeTier(charObj.tier);
        detailTierBadge.textContent = formatTierLabel(tierNorm);
        detailTierBadge.className = `tier-pill tier-${tierNorm}`;
        detailName.textContent = charObj.nama || charObj.id;
        detailStory.textContent = charObj.cerita || 'Belum ada catatan cerita untuk karakter ini.';

        const skill = getSkillInfo(charObj);
        detailSkillName.textContent = skill.nama || 'Skill Karakter';
        const cdText = skill.cooldown > 0 ? ` • Cooldown ${skill.cooldown}d` : '';
        detailSkillMeta.textContent = `${skill.tipe || 'Pasif'}${cdText}`;
        detailSkillDesc.textContent = skill.deskripsi || '-';

        setPreviewAnim('idle');
        updateEquipButtonState();

        viewCollection.classList.remove('active');
        viewDetail.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function closeDetailView() {
        stopPreviewAnim();
        viewDetail.classList.remove('active');
        viewCollection.classList.add('active');
    }

    function renderGrid() {
        const allChars = getAllCharacters();
        const ownedChars = allChars.filter(c => ownedIds.includes(c.id));
        counterEl.textContent = `${ownedChars.length} Karakter`;

        const filtered = activeTier === 'semua'
            ? ownedChars
            : ownedChars.filter(c => normalizeTier(c.tier) === activeTier);

        if (filtered.length === 0) {
            gridEl.innerHTML = `<div class="state-box">Belum ada karakter yang kamu miliki pada kategori <strong>${formatTierLabel(activeTier)}</strong>.</div>`;
            return;
        }

        gridEl.innerHTML = '';
        filtered.forEach(charObj => {
            const isEquipped = charObj.id === equippedId;
            const tierNorm = normalizeTier(charObj.tier);
            const avatarPath = normalisasiAssetPath(charObj.pose?.idle);
            const card = document.createElement('article');
            card.className = `char-card ${isEquipped ? 'equipped' : ''}`;
            card.innerHTML = `
                ${isEquipped ? '<span class="equipped-tag">Sedang Dipakai</span>' : ''}
                <div class="card-avatar">
                    <img src="${avatarPath}" alt="${charObj.nama || charObj.id}">
                </div>
                <h3 class="card-name">${charObj.nama || charObj.id}</h3>
                <span class="tier-pill tier-${tierNorm}">${formatTierLabel(tierNorm)}</span>
            `;
            card.addEventListener('click', () => openDetailView(charObj));
            gridEl.appendChild(card);
        });
    }

    tierButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            activeTier = btn.dataset.tier;
            tierButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderGrid();
        });
    });

    animButtons.forEach(btn => {
        btn.addEventListener('click', () => setPreviewAnim(btn.dataset.anim));
    });

    btnBackToList.addEventListener('click', closeDetailView);

    btnEquip.addEventListener('click', () => {
        if (!selectedChar || selectedChar.id === equippedId) return;

        if (typeof SimpanLokal !== 'undefined') {
            SimpanLokal.setActiveCharacter(selectedChar.id);
        } else {
            try {
                localStorage.setItem('activeCharacter', selectedChar.id);
            } catch (e) {}
        }

        equippedId = selectedChar.id;
        updateEquipButtonState();
        renderGrid();
        equipFeedback.textContent = 'Karakter berhasil dipasang untuk bermain!';
    });

    renderGrid();
});
