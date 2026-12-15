document.addEventListener("DOMContentLoaded", () => {
  const formNamaBaru = document.getElementById("form-nama-baru");
  const inputNama = document.getElementById("input-nama");
  const panelPemainLama = document.getElementById("panel-pemain-lama");
  const tampilanNamaPemain = document.getElementById("tampilan-nama-pemain");
  const tombolLanjutMain = document.getElementById("tombol-lanjut-main");
  const tombolGantiNama = document.getElementById("tombol-ganti-nama");
  const tombolMute = document.getElementById("tombol-mute");
  const ikonSuara = document.getElementById("ikon-suara");
  const teksSuara = document.getElementById("teks-suara");

  // Sinkronisasi tampilan tombol mute dengan localStorage
  function perbaruiTampilanTombolSuara() {
    const bisu = cekApakahBisu();
    ikonSuara.textContent = bisu ? "🔇" : "🔊";
    teksSuara.textContent = bisu ? "Suara Bisu" : "Suara Aktif";
  }

  perbaruiTampilanTombolSuara();

  // Putar BGM Menu saat interaksi pertama di halaman (aturan browser modern)
  function cobaPutarBgmMenu() {
    if (typeof putarBgm === "function") {
      putarBgm("menu");
    }
  }

  cobaPutarBgmMenu();
  document.body.addEventListener("pointerdown", cobaPutarBgmMenu, { once: true });

  tombolMute.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleMuteAudio();
    perbaruiTampilanTombolSuara();
  });

  // Cek apakah pemain sudah punya nama di localStorage
  const namaTersimpan = ambilNamaPemain();

  if (namaTersimpan && namaTersimpan.trim() !== "") {
    tampilanNamaPemain.textContent = namaTersimpan;
    panelPemainLama.classList.remove("tersembunyi");
    formNamaBaru.classList.add("tersembunyi");
  } else {
    formNamaBaru.classList.remove("tersembunyi");
    panelPemainLama.classList.add("tersembunyi");
  }

  // Simpan nama baru lalu masuk ke halaman permainan utama
  formNamaBaru.addEventListener("submit", (e) => {
    e.preventDefault();
    simpanNamaPemain(inputNama.value);
    window.location.href = "html/main.html";
  });

  // Lanjut bermain bagi pemain yang sudah punya nama
  tombolLanjutMain.addEventListener("click", () => {
    window.location.href = "html/main.html";
  });

  // Opsi mengganti nama langsung dari halaman awal
  tombolGantiNama.addEventListener("click", () => {
    inputNama.value = ambilNamaPemain();
    panelPemainLama.classList.add("tersembunyi");
    formNamaBaru.classList.remove("tersembunyi");
    inputNama.focus();
  });
});
