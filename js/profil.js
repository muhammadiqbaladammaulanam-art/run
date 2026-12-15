document.addEventListener("DOMContentLoaded", () => {
  const KUNCI_BIO = "rts_playerBio";
  const KUNCI_FOTO_PROFIL = "rts_profileAvatarId";

  // Elemen DOM
  const tombolMute = document.getElementById("tombol-mute");
  const ikonSuara = document.getElementById("ikon-suara");
  const teksSuara = document.getElementById("teks-suara");

  const fotoProfilAktif = document.getElementById("foto-profil-aktif");
  const inisialFoto = document.getElementById("inisial-foto");
  const tombolBukaPilihFoto = document.getElementById("tombol-buka-pilih-foto");
  const panelPilihFoto = document.getElementById("panel-pilih-foto");
  const daftarPilihanFoto = document.getElementById("daftar-pilihan-foto");
  const tombolTutupPilihFoto = document.getElementById("tombol-tutup-pilih-foto");

  const tampilanInfoProfil = document.getElementById("tampilan-info-profil");
  const tampilanNama = document.getElementById("tampilan-nama");
  const tampilanBio = document.getElementById("tampilan-bio");
  const tombolModeEdit = document.getElementById("tombol-mode-edit");

  const formEditProfil = document.getElementById("form-edit-profil");
  const inputEditNama = document.getElementById("input-edit-nama");
  const inputEditBio = document.getElementById("input-edit-bio");
  const tombolBatalEdit = document.getElementById("tombol-batal-edit");

  const statHighscore = document.getElementById("stat-highscore");
  const statStar = document.getElementById("stat-star");
  const statAktif = document.getElementById("stat-aktif");
  const hitunganKoleksi = document.getElementById("hitungan-koleksi");
  const wadahPajanganKarakter = document.getElementById("wadah-pajangan-karakter");

  // --- SUARA ---
  function perbaruiTombolSuara() {
    const bisu = cekApakahBisu();
    ikonSuara.textContent = bisu ? "🔇" : "🔊";
    teksSuara.textContent = bisu ? "Suara Bisu" : "Suara Aktif";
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

  // --- HELPER DATA KARAKTER ---
  function cariDataKarakter(id) {
    if (typeof DAFTAR_KARAKTER === "undefined") return null;
    return DAFTAR_KARAKTER.find(k => k.id === id) || null;
  }

  function ambilSumberGambar(karakter) {
    if (!karakter || !karakter.gambar) return "";
    return karakter.gambar.profil || karakter.gambar.idle || "";
  }

  // --- FOTO PROFIL ---
  function muatFotoProfil() {
    const idFotoTersimpan = localStorage.getItem(KUNCI_FOTO_PROFIL);
    const idTarget = idFotoTersimpan && cekSudahDimiliki(idFotoTersimpan)
      ? idFotoTersimpan
      : ambilKarakterAktif();

    const dataKar = cariDataKarakter(idTarget);
    const namaTampil = dataKar ? dataKar.nama : (ambilNamaPemain() || "P");
    const sumber = ambilSumberGambar(dataKar);

    inisialFoto.textContent = namaTampil.charAt(0).toUpperCase();

    if (sumber) {
      fotoProfilAktif.src = sumber;
      fotoProfilAktif.onload = () => {
        fotoProfilAktif.classList.remove("tersembunyi");
        inisialFoto.classList.add("tersembunyi");
      };
      fotoProfilAktif.onerror = () => {
        fotoProfilAktif.classList.add("tersembunyi");
        inisialFoto.classList.remove("tersembunyi");
      };
    } else {
      fotoProfilAktif.classList.add("tersembunyi");
      inisialFoto.classList.remove("tersembunyi");
    }
  }

  function renderPilihanFoto() {
    daftarPilihanFoto.innerHTML = "";
    const dimiliki = ambilKarakterDimiliki();
    const idFotoSekarang = localStorage.getItem(KUNCI_FOTO_PROFIL) || ambilKarakterAktif();

    dimiliki.forEach(id => {
      const kar = cariDataKarakter(id);
      if (!kar) return;

      const tombolOpsi = document.createElement("button");
      tombolOpsi.type = "button";
      tombolOpsi.className = "opsi-foto-item" + (id === idFotoSekarang ? " terpilih" : "");

      const thumb = document.createElement("div");
      thumb.className = "opsi-foto-thumb";
      thumb.textContent = kar.nama.charAt(0).toUpperCase();

      const sumber = ambilSumberGambar(kar);
      if (sumber) {
        const img = document.createElement("img");
        img.src = sumber;
        img.alt = kar.nama;
        img.onload = () => {
          thumb.textContent = "";
          thumb.appendChild(img);
        };
      }

      const labelNama = document.createElement("span");
      labelNama.className = "opsi-foto-nama";
      labelNama.textContent = kar.nama;

      tombolOpsi.appendChild(thumb);
      tombolOpsi.appendChild(labelNama);

      tombolOpsi.addEventListener("click", () => {
        localStorage.setItem(KUNCI_FOTO_PROFIL, id);
        muatFotoProfil();
        renderPilihanFoto();
      });

      daftarPilihanFoto.appendChild(tombolOpsi);
    });
  }

  tombolBukaPilihFoto.addEventListener("click", () => {
    renderPilihanFoto();
    panelPilihFoto.classList.toggle("tersembunyi");
  });

  tombolTutupPilihFoto.addEventListener("click", () => {
    panelPilihFoto.classList.add("tersembunyi");
  });

  // --- NAMA & BIO ---
  function muatNamaDanBio() {
    const nama = ambilNamaPemain() || "Pemain";
    const bio = localStorage.getItem(KUNCI_BIO) || "";

    tampilanNama.textContent = nama;
    tampilanBio.textContent = bio.trim() !== ""
      ? bio
      : "Belum ada deskripsi profil. Klik edit untuk menulis bio!";
  }

  tombolModeEdit.addEventListener("click", () => {
    inputEditNama.value = ambilNamaPemain() || "Pemain";
    inputEditBio.value = localStorage.getItem(KUNCI_BIO) || "";
    tampilanInfoProfil.classList.add("tersembunyi");
    formEditProfil.classList.remove("tersembunyi");
    inputEditNama.focus();
  });

  tombolBatalEdit.addEventListener("click", () => {
    formEditProfil.classList.add("tersembunyi");
    tampilanInfoProfil.classList.remove("tersembunyi");
  });

  formEditProfil.addEventListener("submit", (e) => {
    e.preventDefault();
    simpanNamaPemain(inputEditNama.value);
    localStorage.setItem(KUNCI_BIO, inputEditBio.value.trim());
    muatNamaDanBio();
    muatFotoProfil();
    formEditProfil.classList.add("tersembunyi");
    tampilanInfoProfil.classList.remove("tersembunyi");
  });

  // --- STATISTIK & PAJANGAN KOLEKSI ---
  function muatStatistikDanPajangan() {
    const dimiliki = ambilKarakterDimiliki();
    const idAktif = ambilKarakterAktif();
    const dataAktif = cariDataKarakter(idAktif);
    const totalSemua = typeof DAFTAR_KARAKTER !== "undefined" ? DAFTAR_KARAKTER.length : dimiliki.length;

    statHighscore.textContent = ambilHighScore();
    statStar.textContent = `${ambilStar()} ⭐`;
    statAktif.textContent = dataAktif ? dataAktif.nama : idAktif;
    hitunganKoleksi.textContent = `${dimiliki.length} / ${totalSemua}`;

    wadahPajanganKarakter.innerHTML = "";

    dimiliki.forEach(id => {
      const kar = cariDataKarakter(id);
      if (!kar) return;

      const kartu = document.createElement("div");
      kartu.className = "kartu-pajangan-item" + (id === idAktif ? " sedang-dipakai" : "");

      const avatar = document.createElement("div");
      avatar.className = "avatar-pajangan";
      avatar.textContent = kar.nama.charAt(0).toUpperCase();

      const sumber = ambilSumberGambar(kar);
      if (sumber) {
        const img = document.createElement("img");
        img.src = sumber;
        img.alt = kar.nama;
        img.onload = () => {
          avatar.textContent = "";
          avatar.appendChild(img);
        };
      }

      const nama = document.createElement("div");
      nama.className = "nama-pajangan";
      nama.textContent = kar.nama;

      const tier = document.createElement("span");
      tier.className = "tag-tier";
      tier.textContent = id === idAktif ? `${kar.tier} • Dipakai` : kar.tier;

      kartu.appendChild(avatar);
      kartu.appendChild(nama);
      kartu.appendChild(tier);
      wadahPajanganKarakter.appendChild(kartu);
    });
  }

  // Jalankan semua pemuatan awal
  muatFotoProfil();
  muatNamaDanBio();
  muatStatistikDanPajangan();
});
