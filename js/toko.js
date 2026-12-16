document.addEventListener('DOMContentLoaded', () => {
    const viewShop = document.getElementById('view-shop');
    const viewDetail = document.getElementById('view-detail');
    const shopGrid = document.getElementById('shop-grid');
    const starBalanceMain = document.getElementById('star-balance-main');
    const starBalanceDetail = document.getElementById('star-balance-detail');
    const tierButtons = document.querySelectorAll('.tier-btn');

    const btnBackToShop = document.getElementById('btn-back-to-shop');
    const detailImg = document.getElementById('detail-char-img');
    const detailSilverPlaceholder = document.getElementById('detail-silver-placeholder');
    const stageShadow = document.getElementById('stage-shadow');
    const detailTierBadge = document.getElementById('detail-tier-badge');
    const detailName = document.getElementById('detail-char-name');
    const detailStory = document.getElementById('detail-char-story');
    const detailSkillName = document.getElementById('detail-skill-name');
    const detailSkillMeta = document.getElementById('detail-skill-meta');
    const detailSkillDesc = document.getElementById('detail-skill-desc');
    const btnBuy = document.getElementById('btn-buy-char');
    const buyFeedback = document.getElementById('buy-feedback');
    const animButtons = document.querySelectorAll('.anim-btn');

    let userStars = typeof SimpanLokal !== 'undefined'
        ? SimpanLokal.getStarBalance()
        : (parseInt(localStorage.getItem('starBalance'), 10) || 0);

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

    let activeTier = 'semua';
    let selectedChar = null;
    let selectedIsComingSoon = false;
    let runTimer = null;
    let isBuying = false;

    function normalisasiAssetPath(pathStr) {
        const clean = String(pathStr || '').trim();
        if (!clean) return '';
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

    function formatAngka(num) {
        return Number(num || 0).toLocaleString('id-ID');
    }

    function updateStarDisplays() {
        const formatted = formatAngka(userStars);
        starBalanceMain.textContent = formatted;
        starBalanceDetail.textContent = formatted;
    }

    function isPlaceholderImage(pathStr) {
        const clean = String(pathStr || '').trim();
        return !clean || clean.includes('ISI_GAMBAR') || clean.includes('ISI_NAMA_GAMBAR');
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
        detailSilverPlaceholder.classList.remove('jumping');
        stageShadow.classList.remove('jumping');
    }

    function setPreviewAnim(mode) {
        if (!selectedChar) return;
        stopPreviewAnim();

        animButtons.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.anim === mode);
        });

        const pose = selectedChar.pose || {};
        const idleRaw = String(pose.idle || '').trim();
        const idlePath = normalisasiAssetPath(idleRaw);

        if (selectedIsComingSoon || isPlaceholderImage(idleRaw)) {
            detailImg.style.display = 'none';
            detailSilverPlaceholder.style.display = 'flex';
            if (mode === 'loncat') {
                detailSilverPlaceholder.classList.add('jumping');
                stageShadow.classList.add('jumping');
            }
            return;
        }

        detailSilverPlaceholder.style.display = 'none';
        detailImg.style.display = 'block';

        const lari1 = isPlaceholderImage(pose.lari1) ? idlePath : normalisasiAssetPath(pose.lari1);
        const lari2 = isPlaceholderImage(pose.lari2) ? idlePath : normalisasiAssetPath(pose.lari2);
        const loncat = isPlaceholderImage(pose.loncat) ? idlePath : normalisasiAssetPath(pose.loncat);

        if (mode === 'lari') {
            let step = false;
            detailImg.src = lari1;
            runTimer = setInterval(() => {
                step = !step;
                detailImg.src = step ? lari2 : lari1;
            }, 150);
        } else if (mode === 'loncat') {
            detailImg.src = loncat;
            detailImg.classList.add('jumping');
            stageShadow.classList.add('jumping');
        } else {
            detailImg.src = idlePath;
        }
    }

    function updateBuyButtonState() {
        if (!selectedChar) return;
        const isOwned = ownedIds.includes(selectedChar.id);
        const harga = Math.max(0, Number(selectedChar.harga || 0));

        btnBuy.classList.remove('is-owned', 'not-enough', 'is-coming-soon');

        if (selectedIsComingSoon && !isOwned) {
            btnBuy.disabled = true;
            btnBuy.classList.add('is-coming-soon');
            btnBuy.textContent = `COMING SOON (★ ${formatAngka(harga)} Star)`;
        } else if (isOwned) {
            btnBuy.disabled = true;
            btnBuy.classList.add('is-owned');
            btnBuy.textContent = 'Sudah Dimiliki';
        } else if (userStars >= harga) {
            btnBuy.disabled = false;
            btnBuy.textContent = harga === 0
                ? 'Klaim Gratis (★ 0 Star)'
                : `Beli (★ ${formatAngka(harga)} Star)`;
        } else {
            btnBuy.disabled = true;
            btnBuy.classList.add('not-enough');
            btnBuy.textContent = `Star Tidak Cukup (★ ${formatAngka(harga)} Star)`;
        }
    }

    function openDetailView(charObj, isComingSoonFlag = false) {
        selectedChar = charObj;
        selectedIsComingSoon = isComingSoonFlag;
        buyFeedback.textContent = '';
        buyFeedback.classList.remove('error');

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
        updateBuyButtonState();

        viewShop.classList.remove('active');
        viewDetail.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function closeDetailView() {
        stopPreviewAnim();
        viewDetail.classList.remove('active');
        viewShop.classList.add('active');
    }

    function renderShopGrid() {
        const allChars = getAllCharacters();

        if (allChars.length === 0) {
            shopGrid.innerHTML = `<div class="state-box">Data karakter belum terbaca dari <strong>data-karakter.js</strong>.</div>`;
            return;
        }

        const filtered = activeTier === 'semua'
            ? allChars
            : allChars.filter(c => normalizeTier(c.tier) === activeTier);

        if (filtered.length === 0) {
            shopGrid.innerHTML = `<div class="state-box">Tidak ada karakter dalam kategori <strong>${formatTierLabel(activeTier)}</strong>.</div>`;
            return;
        }

        shopGrid.innerHTML = '';
        filtered.forEach(charObj => {
            const tierNorm = normalizeTier(charObj.tier);
            const idleRaw = String(charObj.pose?.idle || '').trim();
            const idlePath = normalisasiAssetPath(idleRaw);
            const isComingSoon = isPlaceholderImage(idleRaw) || charObj.comingSoon === true;
            const isOwned = ownedIds.includes(charObj.id);
            const harga = Math.max(0, Number(charObj.harga || 0));

            const card = document.createElement('article');

            if (isComingSoon) {
                card.className = 'char-card coming-soon';
                card.innerHTML = `
                    <div class="silver-emblem">
                        <span class="silver-emblem-icon">?</span>
                        <span class="silver-emblem-sub">UNIT LOCKED</span>
                    </div>
                    <h3 class="card-name">${charObj.nama || charObj.id}</h3>
                    <span class="tier-pill tier-${tierNorm}">${formatTierLabel(tierNorm)}</span>
                    <div class="price-tag coming-soon-tag">COMING SOON</div>
                `;
                card.addEventListener('click', () => openDetailView(charObj, true));
                shopGrid.appendChild(card);
                return;
            }

            const priceLabel = isOwned
                ? 'Sudah Dimiliki'
                : (harga === 0 ? 'Gratis' : `★ ${formatAngka(harga)} Star`);

            card.className = `char-card ${isOwned ? 'owned' : ''}`;
            card.innerHTML = `
                <div class="card-avatar">
                    <img src="${idlePath}" alt="${charObj.nama || charObj.id}">
                </div>
                <h3 class="card-name">${charObj.nama || charObj.id}</h3>
                <span class="tier-pill tier-${tierNorm}">${formatTierLabel(tierNorm)}</span>
                <div class="price-tag ${isOwned ? 'owned-tag' : ''}">${priceLabel}</div>
            `;

            const imgEl = card.querySelector('img');
            let brokenImg = false;
            imgEl.addEventListener('error', () => {
                brokenImg = true;
                card.className = 'char-card coming-soon';
                card.innerHTML = `
                    <div class="silver-emblem">
                        <span class="silver-emblem-icon">?</span>
                        <span class="silver-emblem-sub">UNIT LOCKED</span>
                    </div>
                    <h3 class="card-name">${charObj.nama || charObj.id}</h3>
                    <span class="tier-pill tier-${tierNorm}">${formatTierLabel(tierNorm)}</span>
                    <div class="price-tag coming-soon-tag">COMING SOON</div>
                `;
            });

            card.addEventListener('click', () => openDetailView(charObj, brokenImg));
            shopGrid.appendChild(card);
        });
    }

    tierButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            activeTier = btn.dataset.tier;
            tierButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderShopGrid();
        });
    });

    animButtons.forEach(btn => {
        btn.addEventListener('click', () => setPreviewAnim(btn.dataset.anim));
    });

    btnBackToShop.addEventListener('click', closeDetailView);

    btnBuy.addEventListener('click', () => {
        if (isBuying || !selectedChar || selectedIsComingSoon || ownedIds.includes(selectedChar.id)) return;

        const harga = Math.max(0, Number(selectedChar.harga || 0));
        if (userStars < harga) return;

        isBuying = true;
        buyFeedback.textContent = '';
        buyFeedback.classList.remove('error');

        if (typeof SimpanLokal !== 'undefined') {
            const sukses = SimpanLokal.spendStarBalance(harga);
            if (!sukses) {
                buyFeedback.classList.add('error');
                buyFeedback.textContent = 'Star tidak mencukupi untuk membeli karakter ini.';
                updateBuyButtonState();
                isBuying = false;
                return;
            }
            ownedIds = SimpanLokal.addOwnedCharacter(selectedChar.id);
            userStars = SimpanLokal.getStarBalance();
        } else {
            userStars -= harga;
            if (!ownedIds.includes(selectedChar.id)) {
                ownedIds.push(selectedChar.id);
            }
            try {
                localStorage.setItem('starBalance', String(userStars));
                localStorage.setItem('ownedCharacters', JSON.stringify(ownedIds));
            } catch (e) {}
        }

        updateStarDisplays();
        updateBuyButtonState();
        renderShopGrid();
        buyFeedback.textContent = 'Pembelian berhasil! Karakter masuk ke koleksimu.';
        isBuying = false;
    });

    updateStarDisplays();
    renderShopGrid();
});
