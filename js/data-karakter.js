/**
 * PUSAT DATA KARAKTER - RUN TO THE STAR
 */

const DATA_KARAKTER = [
    {
        id: 'karakter_1',
        nama: 'Maim',
        tier: 'Gratis',
        harga: 0,
        cerita: 'Maim adalah remaja 19 tahun yang memiliki kebodohan di atas rata-rata, tapi karena ia sadar diri, ia mulai mencoba mengejar tujuannya dan menjadi salah satu bintang di antara bintang di langit.',
        skillId: 'skill_maim',
        pose: {
            idle: 'asset/gambar/maim-idle.png',
            lari1: 'asset/gambar/maim-lari-1.png',
            lari2: 'asset/gambar/maim-lari-2.png',
            loncat: 'asset/gambar/maim-lompat.png'
        }
    },
    {
        id: 'karakter_2',
        nama: 'Anos',
        tier: 'Spesial',
        harga: 800,
        cerita: 'Anos adalah remaja cerdas yang merupakan kebalikan dari sahabatnya, Maim. Anos juga memiliki hati yang baik dan tak pernah sekalipun berpikiran jahat.',
        skillId: 'skill_anos',
        pose: {
            idle: 'asset/gambar/sona.png',
            lari1: 'asset/gambar/jalansona.png',
            lari2: 'asset/gambar/jalansona1.png',
            loncat: 'asset/gambar/loncatsona.png'
        }
    },
    {
        id: 'karakter_3',
        nama: 'Hilya',
        tier: 'Unik',
        harga: 88,
        cerita: 'seorang pemimpin dari organisasi seo dan sering kali memenangkan banyak penghargaan dari kecerdasan dan usahanya',
        skillId: 'skill_hilya',
        pose: {
            idle: 'asset/gambar/hilber.png',
            lari1: 'asset/gambar/jalhil.png',
            lari2: 'asset/gambar/jalhil1.png',
            loncat: 'asset/gambar/lomhil.png'
        }
    },
    {
        id: 'karakter_4',
        nama: 'rafi setya',
        tier: 'Langka',
        harga: 111,
        cerita: 'rafi remaja yang suka bermain game hingga suatu hari ia ingin membuat game itu sendiri',
        skillId: 'skill_setya',
        pose: {
            idle: 'asset/gambar/rafi1.png',
            lari1: 'asset/gambar/i.png',
            lari2: 'asset/gambar/rafi2.png',
            loncat: 'asset/gambar/rafi3.png'
        }
    },
    {
        id: 'karakter_5',
        nama: 'adli',
        tier: 'Unik',
        harga: 100,
        cerita: 'adli ialah remaja yang suka sekali dengan kegiatan hingga waktu untuk bersenag senang ia lupakan',
        skillId: 'skill_adli',
        pose: {
            idle: 'asset/gambar/4.png',
            lari1: 'asset/gambar/3.png',
            lari2: 'asset/gambar/3.png',
            loncat: 'asset/gambar/9.png'
        }
    },
    {
        id: 'karakter_6',
        nama: 'laurielle',
        tier: 'Unik',
        harga: 118,
        cerita: 'seorang vtuber yang suka bermain game meski kalah ia tetap senang karena mendapat uang :v',
        skillId: 'skill_laurielle',
        pose: {
            idle: 'asset/gambar/7.png',
            lari1: 'asset/gambar/2.png',
            lari2: 'asset/gambar/k.png',
            loncat: 'asset/gambar/1.png'
        }
    },
    {
        id: 'karakter_7',
        nama: 'Dimas',
        tier: 'Spesial',
        harga: 222,
        cerita: 'fans berat dari laurielle mau jadi vtuber tapi dia laki!',
        skillId: 'skill_dimas',
        pose: {
            idle: 'asset/gambar/j.png',
            lari1: 'asset/gambar/g.png',
            lari2: 'asset/gambar/d.png',
            loncat: 'asset/gambar/s.png'
        }
    },
    {
        id: 'karakter_8',
        nama: 'Selah',
        tier: 'Spesial',
        harga: 333,
        cerita: 'seorang atlet lari dengan kemampuan fisik yang luar biasa dan banyak omong sih',
        skillId: 'skill_soleh',
        pose: {
            idle: 'asset/gambar/5.png',
            lari1: 'asset/gambar/8.png',
            lari2: 'asset/gambar/10.png',
            loncat: 'asset/gambar/11.png'
        }
    }
];

function ambilKarakterById(id) {
    return DATA_KARAKTER.find(k => k.id === id) || DATA_KARAKTER[0];
}
