/* ==========================================================================
   CONFIG.JS - PUSAT DATA UNDANGAN PERNIKAHAN 2D TAMAN ROMANTIS
   Edit nama, tanggal, lokasi, cerita, foto, dan rekening cukup di file ini.
   ========================================================================== */

const GARDEN_2D_CONFIG = {
    // 1. Identitas Mempelai
    couple: {
        shortTitle: "Alya & Raka",
        monogram: "A & R",
        hashtag: "#AlyaRakaSelamanya",
        weddingDateISO: "2027-03-07T08:30:00+07:00",
        displayDate: "Minggu, 7 Maret 2027",
        displayHijri: "28 Ramadhan 1448 H",
        city: "Bandung",
        groom: {
            nickname: "Raka",
            fullName: "Raka Pratama, S.Ds.",
            childOrder: "Putra Pertama dari",
            parents: "Bapak H. Darmawan & Ibu Hj. Lestari Putri",
            instagram: "@raka.pratama",
            instagramUrl: "https://instagram.com",
            initial: "R"
        },
        bride: {
            nickname: "Alya",
            fullName: "Alya Ramadhani, S.Psi.",
            childOrder: "Putri Kedua dari",
            parents: "Bapak Ir. Surya Wijaya & Ibu Ratna Dewi",
            instagram: "@alya.ramadhani",
            instagramUrl: "https://instagram.com",
            initial: "A"
        }
    },

    // 2. Ayat / Kutipan
    quote: {
        arabic: "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُمْ مِنْ أَنْفُسِكُمْ أَزْوَاجًا لِتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُمْ مَوَدَّةً وَرَحْمَةً",
        text: "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan hidup dari jenismu sendiri, supaya kamu merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang.",
        source: "Q.S. Ar-Rum : 21"
    },

    // 3. Rangkaian Acara
    events: [
        {
            label: "01",
            title: "Akad Nikah",
            dayDate: "Minggu, 7 Maret 2027",
            time: "08.30 – 10.00 WIB",
            venue: "Glasshouse Garden Pavilion",
            address: "Jl. Bukit Pakar Timur No. 28, Cimenyan, Bandung",
            mapsUrl: "https://maps.google.com/?q=Dago+Pakar+Bandung",
            note: "Dihadiri keluarga inti dan kerabat dekat dalam suasana teduh."
        },
        {
            label: "02",
            title: "Garden Reception",
            dayDate: "Minggu, 7 Maret 2027",
            time: "11.00 – 14.00 WIB",
            venue: "Meadow Courtyard Lawn",
            address: "Jl. Bukit Pakar Timur No. 28, Cimenyan, Bandung",
            mapsUrl: "https://maps.google.com/?q=Dago+Pakar+Bandung",
            note: "Ramah tamah santai di taman bunga terbuka bersama sahabat & rekan."
        }
    ],

    // 4. Rekomendasi Dress Code
    dressCode: {
        title: "Soft Garden Pastel",
        subtitle: "Kenakan busana nyaman bernuansa lembut yang menyatu dengan keindahan taman:",
        swatches: [
            { name: "Ivory Cream", hex: "#F7F3EA" },
            { name: "Dusty Blush", hex: "#E4C7C9" },
            { name: "Meadow Sage", hex: "#8FA38B" },
            { name: "Warm Linen", hex: "#D7C9B4" },
            { name: "Forest Slate", hex: "#38463B" }
        ]
    },

    // 5. Kisah Perjalanan
    stories: [
        {
            year: "2022",
            title: "Pertemuan di Sore Berawan",
            text: "Bermula dari sebuah pameran ilustrasi di Bandung, percakapan ringan tentang lukisan alam dan secangkir teh melati menjadi awal perkenalan kami."
        },
        {
            year: "2024",
            title: "Saling Menguatkan",
            text: "Musim demi musim berlalu. Bersama kami belajar mendengar dengan sabar, menjaga niat baik, dan tumbuh menjadi pribadi yang lebih tenang."
        },
        {
            year: "2026",
            title: "Khitbah di Taman",
            text: "Di bawah langit sore yang hangat bersama kedua keluarga besar, kami memantapkan janji untuk melangkah menuju ikatan suci pernikahan."
        },
        {
            year: "2027",
            title: "Awal Babak Baru",
            text: "Dengan memohon rahmat dan ridho-Nya, kami mengundang Anda untuk menjadi saksi kebahagiaan di taman kecil kami."
        }
    ],

    // 6. Tanda Kasih / Hadiah Digital
    gifts: {
        accounts: [
            {
                bank: "Bank Syariah Indonesia (BSI)",
                number: "7123984560",
                holder: "Raka Pratama"
            },
            {
                bank: "Bank Central Asia (BCA)",
                number: "2830194857",
                holder: "Alya Ramadhani"
            }
        ],
        shipping: {
            recipient: "Alya & Raka",
            phone: "0812-3456-7890",
            address: "Jl. Ciumbuleuit No. 114, Hegarmanah, Cidadap, Bandung 40141"
        }
    },

    // 7. RSVP & Doa Restu
    rsvp: {
        whatsappNumber: "6281234567890",
        initialWishes: [
            {
                name: "Nisa & Bima",
                attendance: "Hadir",
                message: "MasyaAllah gemes dan hangat banget undangannya! Semoga Alya & Raka selalu dilimpahi ketenangan dan keberkahan.",
                time: "Baru saja"
            },
            {
                name: "Tari Wulandari",
                attendance: "Hadir",
                message: "Barakallahu laka wa baraka 'alaika! Gak sabar hadir di acara garden wedding-nya bulan depan 🌸",
                time: "2 jam lalu"
            },
            {
                name: "Fajar & Keluarga",
                attendance: "Belum Dapat Hadir",
                message: "Mohon maaf belum bisa hadir ke Bandung. Doa terbaik semoga menjadi keluarga sakinah, mawaddah, warahmah.",
                time: "Kemarin"
            }
        ]
    }
};

window.GARDEN_2D_CONFIG = GARDEN_2D_CONFIG;
