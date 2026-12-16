document.addEventListener('DOMContentLoaded', () => {
    const charImg = document.getElementById('landing-char-img');
    const charFallback = document.getElementById('char-fallback');
    const usernameForm = document.getElementById('username-form');
    const inputPlayerName = document.getElementById('input-player-name');
    const usernameError = document.getElementById('username-error');
    const returningBox = document.getElementById('returning-player-box');
    const displayPlayerName = document.getElementById('display-player-name');

    if (charImg) {
        charImg.addEventListener('error', () => {
            charImg.style.display = 'none';
            if (charFallback) charFallback.style.display = 'flex';
        });

        if (typeof SimpanLokal !== 'undefined' && typeof ambilKarakterById === 'function') {
            const activeId = SimpanLokal.getActiveCharacter();
            const karakter = ambilKarakterById(activeId);
            if (karakter && karakter.pose && karakter.pose.idle) {
                charImg.src = String(karakter.pose.idle).replace(/^\.\.\//, '');
            }
        }
    }

    const existingName = typeof SimpanLokal !== 'undefined'
        ? SimpanLokal.getPlayerName()
        : String(localStorage.getItem('playerName') || '').trim();

    if (existingName.length > 0) {
        if (displayPlayerName) displayPlayerName.textContent = existingName;
        if (returningBox) returningBox.style.display = 'flex';
        if (usernameForm) usernameForm.style.display = 'none';
    } else {
        if (usernameForm) usernameForm.style.display = 'block';
        if (returningBox) returningBox.style.display = 'none';
        if (inputPlayerName) inputPlayerName.focus();
    }

    if (usernameForm) {
        usernameForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const rawName = inputPlayerName ? inputPlayerName.value.trim() : '';

            if (rawName.length < 2) {
                if (usernameError) usernameError.textContent = 'Username minimal 2 karakter.';
                if (inputPlayerName) inputPlayerName.focus();
                return;
            }

            if (typeof SimpanLokal !== 'undefined') {
                SimpanLokal.setPlayerName(rawName);
            } else {
                try {
                    localStorage.setItem('playerName', rawName);
                } catch (err) {}
            }

            window.location.href = 'html/main.html';
        });
    }

    document.querySelectorAll('.btn-start').forEach((btn) => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = (e.clientX - rect.left - rect.width / 2) * 0.14;
            const y = (e.clientY - rect.top - rect.height / 2) * 0.18;
            btn.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        });

        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translate3d(0, 0, 0)';
        });
    });
});
