/**
 * =========================================================================
 * DATA CERITA UTAMA (RUN TO THE STAR) — GAYA VISUAL NOVEL KIRI & KANAN
 * =========================================================================
 * Panduan Pengisian:
 * - posisi     : 'kiri' (karakter kiri berbicara) atau 'kanan' (karakter kanan berbicara)
 * - gambarKiri : alamat gambar karakter di sisi kiri (otomatis terpotong setengah badan)
 * - gambarKanan: alamat gambar karakter di sisi kanan (isi '' jika sendirian)
 * - latarAwal  : alamat gambar latar tempat awal (isi '' untuk memakai latar bawaan)
 * - latarTujuan: alamat gambar latar setelah misi selesai (isi '' untuk latar bawaan)
 * - targetSkor : batas skor minimal yang harus dicapai pada misi lari
 * =========================================================================
 */

const DAFTAR_CHAPTER = [
    // =====================================================================
    // CHAPTER 1
    // =====================================================================
    {
        id: 'chapter_1',
        nomor: 1,
        judul: 'Langkah Pertama Menuju Bintang',
        targetSkor: 500,

        latarAwal: '',
        latarTujuan: '',

        // Percakapan Sebelum Misi Lari
        dialogAwal: [
            {
                pembicara: 'Maim',
                posisi: 'kiri',
                gambarKiri: '../asset/gambar/maim-idle.png',
                gambarKanan: '../asset/gambar/4.png',
                teks: 'adli kapan kamu punya waktu buat belajar bersamaku lagi?!'
            },
            {
                pembicara: 'adli',
                posisi: 'kanan',
                gambarKiri: '../asset/gambar/maim-idle.png',
                gambarKanan: '../asset/gambar/4.png',
                teks: 'ya ntahlah, masih banyak kegiatan di jadwalku jadi nanti'
            },
            {
                pembicara: 'Maim',
                posisi: 'kiri',
                gambarKiri: '../asset/gambar/maim-idle.png',
                gambarKanan: '../asset/gambar/4.png',
                teks: 'kalau begitu tepati janjimu nanti!, sekarang pergilah kau sudah di tunggu kan sama hilya?'
            },
            {
                pembicara: 'adli',
                posisi: 'kanan',
                gambarKiri: '../asset/gambar/maim-idle.png',
                gambarKanan: '../asset/gambar/4.png',
                teks: 'baiklah'
            }
        ],

        // Teks Panel Pilihan Sebelum Lari
        judulMisi: 'pergi menemui hilya di ruangan kerja',
        deskripsiMisi: 'capai skor 500 dan temui hilya sekarang!',

        // Percakapan Setelah Misi Selesai (Pindah Tempat)
        dialogPenutup: [
            {
                pembicara: 'adli',
                posisi: 'kiri',
                gambarKiri: '../asset/gambar/4.png',
                gambarKanan: '../asset/gambar/hilber.png',
                teks: 'hilya?, jadi kita mulai dari mana?'
            },
            {
                pembicara: 'Hilya',
                posisi: 'kanan',
                gambarKiri: '../asset/gambar/4.png',
                gambarKanan: '../asset/gambar/hilber.png',
                teks: 'dari pembagian tugas untuk acara a b c d dan kamu kemana aja sebelumnya!'
            }
        ],

        // Teks Panel Penutup Chapter
        judulSelesai: 'Chapter 1 Selesai!',
        deskripsiSelesai: 'Kamu berhasil datang meski terlambat'
    },

    /*{
        id: 'chapter_2',
        nomor: 2,
        judul: 'Jejak di Lembah Angin',
        targetSkor: 800,

        latarAwal: '',
        latarTujuan: '',

        dialogAwal: [
            {
                pembicara: 'Maim',
                posisi: 'kiri',
                gambarKiri: '../asset/gambar/maim-idle.png',
                gambarKanan: '../asset/gambar/adli-idle.png',
                teks: 'Tulis dialog pertama di sini...'
            },
            {
                pembicara: 'Adli',
                posisi: 'kanan',
                gambarKiri: '../asset/gambar/maim-idle.png',
                gambarKanan: '../asset/gambar/adli-idle.png',
                teks: 'Tulis dialog kedua di sini...'
            },
            {
                pembicara: 'Maim',
                posisi: 'kiri',
                gambarKiri: '../asset/gambar/maim-loncat.png',
                gambarKanan: '../asset/gambar/adli-idle.png',
                teks: 'Tulis dialog ketiga di sini...'
            },
            {
                pembicara: 'Adli',
                posisi: 'kanan',
                gambarKiri: '../asset/gambar/maim-idle.png',
                gambarKanan: '../asset/gambar/adli-loncat.png',
                teks: 'Tulis dialog keempat di sini...'
            }
        ],

        judulMisi: 'Melintasi Lembah Angin',
        deskripsiMisi: 'Capai skor 800 untuk sampai ke Menara Bintang.',

        dialogPenutup: [
            {
                pembicara: 'Maim',
                posisi: 'kiri',
                gambarKiri: '../asset/gambar/maim-idle.png',
                gambarKanan: '../asset/gambar/adli-idle.png',
                teks: 'Tulis dialog penutup pertama saat pindah tempat...'
            },
            {
                pembicara: 'Adli',
                posisi: 'kanan',
                gambarKiri: '../asset/gambar/maim-idle.png',
                gambarKanan: '../asset/gambar/adli-idle.png',
                teks: 'Tulis dialog penutup kedua saat pindah tempat...'
            }
        ],

        judulSelesai: 'Chapter 2 Selesai!',
        deskripsiSelesai: 'Lembah Angin telah berhasil kamu taklukkan.'
    },*/

    // =====================================================================
    // TEMPLATE LENGKAP UNTUK MENAMBAH CHAPTER 2 DAN SETERUSNYA
    // Cara pakai: hapus tanda /* dan */ di bawah, lalu ubah isinya sesuai cerita
    // =====================================================================
    /*
    {
        id: 'chapter_2',
        nomor: 2,
        judul: 'Jejak di Lembah Angin',
        targetSkor: 800,

        latarAwal: '',
        latarTujuan: '',

        dialogAwal: [
            {
                pembicara: 'Maim',
                posisi: 'kiri',
                gambarKiri: '../asset/gambar/maim-idle.png',
                gambarKanan: '../asset/gambar/adli-idle.png',
                teks: 'Tulis dialog pertama di sini...'
            },
            {
                pembicara: 'Adli',
                posisi: 'kanan',
                gambarKiri: '../asset/gambar/maim-idle.png',
                gambarKanan: '../asset/gambar/adli-idle.png',
                teks: 'Tulis dialog kedua di sini...'
            },
            {
                pembicara: 'Maim',
                posisi: 'kiri',
                gambarKiri: '../asset/gambar/maim-loncat.png',
                gambarKanan: '../asset/gambar/adli-idle.png',
                teks: 'Tulis dialog ketiga di sini...'
            },
            {
                pembicara: 'Adli',
                posisi: 'kanan',
                gambarKiri: '../asset/gambar/maim-idle.png',
                gambarKanan: '../asset/gambar/adli-loncat.png',
                teks: 'Tulis dialog keempat di sini...'
            }
        ],

        judulMisi: 'Melintasi Lembah Angin',
        deskripsiMisi: 'Capai skor 800 untuk sampai ke Menara Bintang.',

        dialogPenutup: [
            {
                pembicara: 'Maim',
                posisi: 'kiri',
                gambarKiri: '../asset/gambar/maim-idle.png',
                gambarKanan: '../asset/gambar/adli-idle.png',
                teks: 'Tulis dialog penutup pertama saat pindah tempat...'
            },
            {
                pembicara: 'Adli',
                posisi: 'kanan',
                gambarKiri: '../asset/gambar/maim-idle.png',
                gambarKanan: '../asset/gambar/adli-idle.png',
                teks: 'Tulis dialog penutup kedua saat pindah tempat...'
            }
        ],

        judulSelesai: 'Chapter 2 Selesai!',
        deskripsiSelesai: 'Lembah Angin telah berhasil kamu taklukkan.'
    },
    */
];
