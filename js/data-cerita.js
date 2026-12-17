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

    {
        id: 'chapter_2',
        nomor: 2,
        judul: 'rencana terselubung',
        targetSkor: 800,

        latarAwal: '',
        latarTujuan: '',

        dialogAwal: [
            {
                pembicara: 'anos',
                posisi: 'kiri',
                gambarKiri: '../asset/gambar/sona.png',
                gambarKanan: '../asset/gambar/maim-idle.png',
                teks: 'gimana?, jadi kemana kita?'
            },
            {
                pembicara: 'maim',
                posisi: 'kanan',
                gambarKiri: '../asset/gambar/sona.png',
                gambarKanan: '../asset/gambar/maim-idle.png',
                teks: 'ya kemana lagi kalau ga ke selah.'
            },
            {
                pembicara: 'anos',
                posisi: 'kiri',
                gambarKiri: '../asset/gambar/sona.png',
                gambarKanan: '../asset/gambar/maim-idle.png',
                teks: 'lagian ga mendung juga ayo'
            },
            {
                pembicara: 'maim',
                posisi: 'kanan',
                gambarKiri: '../asset/gambar/sona.png',
                gambarKanan: '../asset/gambar/maim-idle.png',
                teks: 'ya ayo aja sih aku ikut.'
            }
        ],

        judulMisi: 'rencana awal',
        deskripsiMisi: 'Capai skor 800 untuk sampai ke selah.',

        dialogPenutup: [
            {
                pembicara: 'Maim',
                posisi: 'kiri',
                gambarKiri: '../asset/gambar/maim-idle.png',
                gambarKanan: '../asset/gambar/sona.png',
                teks: 'selah!, gimana udah ada rencana tempat untuk hal itu?'
            },
            {
                pembicara: 'selah',
                posisi: 'kanan',
                gambarKiri: '../asset/gambar/sona.png',
                gambarKanan: '../asset/gambar/5.png',
                teks: 'ya sudah ada sih tapi liat dulu jadi atau ndaknya'
            }
        ],

        judulSelesai: 'Chapter 2 Selesai!',
        deskripsiSelesai: 'rencana awal?'
    },

        {
        id: 'chapter_3',
        nomor: 3,
        judul: 'awal dari api',
        targetSkor: 1000,

        latarAwal: '',
        latarTujuan: '',

        dialogAwal: [
            {
                pembicara: 'anos',
                posisi: 'kiri',
                gambarKiri: '../asset/gambar/sona.png',
                gambarKanan: '../asset/gambar/maim-idle.png',
                teks: 'sesuai yang kita sepakati di awal bukan?'
            },
            {
                pembicara: 'selah',
                posisi: 'kanan',
                gambarKiri: '../asset/gambar/sona.png',
                gambarKanan: '../asset/gambar/5.png',
                teks: 'ya di pertigaan jalan tikus'
            },
            {
                pembicara: 'maim',
                posisi: 'kiri',
                gambarKiri: '../asset/gambar/maim-idle.png',
                gambarKanan: '../asset/gambar/5.png',
                teks: 'amankan dan kalahkan dengan cepat para kriminal itu'
            },
            {
                pembicara: 'selah',
                posisi: 'kanan',
                gambarKiri: '../asset/gambar/maim-idle.png',
                gambarKanan: '../asset/gambar/5.png',
                teks: 'ayo, sebelum mereka sadar mereka sedang di jebak.'
            }
        ],

        judulMisi: 'pencegatan oknum kriminal geng lokal',
        deskripsiMisi: 'Capai skor 1000 untuk sampai ke pertigaan.',

        dialogPenutup: [
            {
                pembicara: 'Maim',
                posisi: 'kiri',
                gambarKiri: '../asset/gambar/maim-idle.png',
                gambarKanan: '../asset/gambar/5.png',
                teks: 'mereka di sana masih kebingungan sergap dan amankan langsung?'
            },
            {
                pembicara: 'maim',
                posisi: 'kanan',
                gambarKiri: '../asset/gambar/maim-idle.png',
                gambarKanan: '../asset/gambar/5.png',
                teks: 'lakukan!'
            }
        ],

        judulSelesai: 'Chapter 2 Selesai!',
        deskripsiSelesai: 'rencana maim anos dan selah berhasil menggagalkan upaya penindasan terhadap orang lemah di sekitar'
    },

        {
        id: 'chapter_4',
        nomor: 4,
        judul: 'aliansi',
        targetSkor: 1000,

        latarAwal: '',
        latarTujuan: '',

        dialogAwal: [
            {
                pembicara: 'rafi',
                posisi: 'kiri',
                gambarKiri: '../asset/gambar/rafi1.png',
                gambarKanan: '../asset/gambar/maim-idle.png',
                teks: 'kenapa datang pagi pagi begini ke lab ku?'
            },
            {
                pembicara: 'maim',
                posisi: 'kanan',
                gambarKiri: '../asset/gambar/rafi1.png',
                gambarKanan: '../asset/gambar/maim-idle.png',
                teks: 'aku mau menawarkan mu untuk ikut dalam tujuan kami, membasmi para kriminal yang dia atas'
            },
            {
                pembicara: 'rafi',
                posisi: 'kiri',
                gambarKiri: '../asset/gambar/rafi1.png',
                gambarKanan: '../asset/gambar/maim-idle.png',
                teks: 'maksudmu orang orang yang memegang aturan yang membenarkan sesuatu yang salah dengan kata demi kebaikan dan lainya itu?'
            },
            {
                pembicara: 'maim',
                posisi: 'kanan',
                gambarKiri: '../asset/gambar/rafi1.png',
                gambarKanan: '../asset/gambar/maim-idle.png',
                teks: 'ya dan itu yang akan kita hancurkan sampai akar nya!.'
            }
        ],

        judulMisi: 'penerimaan di tempat anos',
        deskripsiMisi: 'Capai skor 1000 untuk sampai ke anos.',

        dialogPenutup: [
            {
                pembicara: 'Maim',
                posisi: 'kiri',
                gambarKiri: '../asset/gambar/maim-idle.png',
                gambarKanan: '../asset/gambar/rafi1.png',
                teks: 'nos, rafi ingin dan mau bergabung'
            },
            {
                pembicara: 'anos',
                posisi: 'kanan',
                gambarKiri: '../asset/gambar/sona.png',
                gambarKanan: '../asset/gambar/rafi1.png',
                teks: 'ya kalau begitu kita akan menjalankan rencana yang lebih besar setelah ini'
            }
        ],

        judulSelesai: 'aliansi baru terjalin',
        deskripsiSelesai: 'rafi telah bergabung ke organisasi bibd dan menjadi anggota baru yang memiliki kemmampuan development dan rancangan untuk sebuah server pusat'
    },

        {
        id: 'chapter_5',
        nomor: 5,
        judul: 'coming soon',
        targetSkor: 1000000000,

        latarAwal: '',
        latarTujuan: '',

        dialogAwal: [
            {
                pembicara: 'anos',
                posisi: 'kiri',
                gambarKiri: '../asset/gambar/sona.png',
                gambarKanan: '../asset/gambar/maim-idle.png',
                teks: 'gimana?, jadi kemana kita?'
            },
            {
                pembicara: 'maim',
                posisi: 'kanan',
                gambarKiri: '../asset/gambar/sona.png',
                gambarKanan: '../asset/gambar/maim-idle.png',
                teks: 'ya kemana lagi kalau ga ke selah.'
            },
            {
                pembicara: 'anos',
                posisi: 'kiri',
                gambarKiri: '../asset/gambar/sona.png',
                gambarKanan: '../asset/gambar/maim-idle.png',
                teks: 'lagian ga mendung juga ayo'
            },
            {
                pembicara: 'maim',
                posisi: 'kanan',
                gambarKiri: '../asset/gambar/sona.png',
                gambarKanan: '../asset/gambar/maim-idle.png',
                teks: 'ya ayo aja sih aku ikut.'
            }
        ],

        judulMisi: 'rencana awal',
        deskripsiMisi: 'Capai skor 800 untuk sampai ke selah.',

        dialogPenutup: [
            {
                pembicara: 'Maim',
                posisi: 'kiri',
                gambarKiri: '../asset/gambar/maim-idle.png',
                gambarKanan: '../asset/gambar/sona.png',
                teks: 'selah!, gimana udah ada rencana tempat untuk hal itu?'
            },
            {
                pembicara: 'selah',
                posisi: 'kanan',
                gambarKiri: '../asset/gambar/sona.png',
                gambarKanan: '../asset/gambar/5.png',
                teks: 'ya sudah ada sih tapi liat dulu jadi atau ndaknya'
            }
        ],

        judulSelesai: 'Chapter 2 Selesai!',
        deskripsiSelesai: 'rencana awal?'
    },

        {
        id: 'chapter_6',
        nomor: 6,
        judul: 'rencana terselubung',
        targetSkor: 800,

        latarAwal: '',
        latarTujuan: '',

        dialogAwal: [
            {
                pembicara: 'anos',
                posisi: 'kiri',
                gambarKiri: '../asset/gambar/sona.png',
                gambarKanan: '../asset/gambar/maim-idle.png',
                teks: 'gimana?, jadi kemana kita?'
            },
            {
                pembicara: 'maim',
                posisi: 'kanan',
                gambarKiri: '../asset/gambar/sona.png',
                gambarKanan: '../asset/gambar/maim-idle.png',
                teks: 'ya kemana lagi kalau ga ke selah.'
            },
            {
                pembicara: 'anos',
                posisi: 'kiri',
                gambarKiri: '../asset/gambar/sona.png',
                gambarKanan: '../asset/gambar/maim-idle.png',
                teks: 'lagian ga mendung juga ayo'
            },
            {
                pembicara: 'maim',
                posisi: 'kanan',
                gambarKiri: '../asset/gambar/sona.png',
                gambarKanan: '../asset/gambar/maim-idle.png',
                teks: 'ya ayo aja sih aku ikut.'
            }
        ],

        judulMisi: 'rencana awal',
        deskripsiMisi: 'Capai skor 800 untuk sampai ke selah.',

        dialogPenutup: [
            {
                pembicara: 'Maim',
                posisi: 'kiri',
                gambarKiri: '../asset/gambar/maim-idle.png',
                gambarKanan: '../asset/gambar/sona.png',
                teks: 'selah!, gimana udah ada rencana tempat untuk hal itu?'
            },
            {
                pembicara: 'selah',
                posisi: 'kanan',
                gambarKiri: '../asset/gambar/sona.png',
                gambarKanan: '../asset/gambar/5.png',
                teks: 'ya sudah ada sih tapi liat dulu jadi atau ndaknya'
            }
        ],

        judulSelesai: 'Chapter 2 Selesai!',
        deskripsiSelesai: 'rencana awal?'
    },

        {
        id: 'chapter_7',
        nomor: 7,
        judul: 'rencana terselubung',
        targetSkor: 800,

        latarAwal: '',
        latarTujuan: '',

        dialogAwal: [
            {
                pembicara: 'anos',
                posisi: 'kiri',
                gambarKiri: '../asset/gambar/sona.png',
                gambarKanan: '../asset/gambar/maim-idle.png',
                teks: 'gimana?, jadi kemana kita?'
            },
            {
                pembicara: 'maim',
                posisi: 'kanan',
                gambarKiri: '../asset/gambar/sona.png',
                gambarKanan: '../asset/gambar/maim-idle.png',
                teks: 'ya kemana lagi kalau ga ke selah.'
            },
            {
                pembicara: 'anos',
                posisi: 'kiri',
                gambarKiri: '../asset/gambar/sona.png',
                gambarKanan: '../asset/gambar/maim-idle.png',
                teks: 'lagian ga mendung juga ayo'
            },
            {
                pembicara: 'maim',
                posisi: 'kanan',
                gambarKiri: '../asset/gambar/sona.png',
                gambarKanan: '../asset/gambar/maim-idle.png',
                teks: 'ya ayo aja sih aku ikut.'
            }
        ],

        judulMisi: 'rencana awal',
        deskripsiMisi: 'Capai skor 800 untuk sampai ke selah.',

        dialogPenutup: [
            {
                pembicara: 'Maim',
                posisi: 'kiri',
                gambarKiri: '../asset/gambar/maim-idle.png',
                gambarKanan: '../asset/gambar/sona.png',
                teks: 'selah!, gimana udah ada rencana tempat untuk hal itu?'
            },
            {
                pembicara: 'selah',
                posisi: 'kanan',
                gambarKiri: '../asset/gambar/sona.png',
                gambarKanan: '../asset/gambar/5.png',
                teks: 'ya sudah ada sih tapi liat dulu jadi atau ndaknya'
            }
        ],

        judulSelesai: 'Chapter 2 Selesai!',
        deskripsiSelesai: 'rencana awal?'
    },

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
