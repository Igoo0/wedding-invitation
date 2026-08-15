// =========================================================
// SEMUA KONTEN UNDANGAN DIATUR DI SINI.
// Ganti nilai-nilai di bawah sesuai data mempelai kalian.
// =========================================================

export const weddingData = {
  couple: {
    groomName: "Ahmad",
    groomFullName: "Ahmad Wirawan, S.T.",
    groomParents: "Putra dari Bapak Wirawan & Ibu Sulastri",
    brideName: "Amanda",
    brideFullName: "Amanda Amelia, S.Pd.",
    brideParents: "Putri dari Bapak Hartono & Ibu Suryani",
    initials: "A & R",
  },
  // Tanggal & waktu acara (format ISO, dipakai untuk countdown)
  event: {
    isoDate: "2027-06-22T08:00:00+07:00",
    dateLabel: "22 Juni 2027",
    dayName: "Selasa",
    akad: {
      title: "Akad Nikah",
      time: "08.00 – 10.00 WIB",
      venueName: "Kediaman Mempelai Wanita",
      address: "Jl. Melati Indah No. 12, Cikarang, Jawa Barat",
    },
    resepsi: {
      title: "Resepsi Pernikahan",
      time: "11.00 – 14.00 WIB",
      venueName: "Grand Ballroom, Hotel Aston Cikarang",
      address: "Jl. Cikarang Baru No. 88, Cikarang, Jawa Barat 17530",
    },
    // Koordinat untuk peta & tombol "Buka di Google Maps"
    mapQuery: "Aston Hotel Cikarang",
    mapEmbedSrc:
      "https://www.google.com/maps?q=Aston+Hotel+Cikarang&output=embed",
    mapDirectionUrl: "https://maps.app.goo.gl/9y6r3nQe2b8ZQ2eE9",
  },
  // Foto sementara (stock photo gratis dari Pexels, bebas pakai komersial
  // tanpa atribusi). Ganti dengan foto asli kalian kapan pun — cukup
  // timpa nilai `image`/`photo` di bawah ini dengan URL atau path foto
  // sendiri (mis. taruh di /public/images lalu isi "/images/nama-foto.jpg").
  heroPhoto:
    "https://images.pexels.com/photos/19950472/pexels-photo-19950472.jpeg?auto=compress&cs=tinysrgb&w=1200",
  coverPhoto:
    "https://images.pexels.com/photos/31629944/pexels-photo-31629944.jpeg?auto=compress&cs=tinysrgb&w=1600",
  gallery: [
    "https://images.pexels.com/photos/32705154/pexels-photo-32705154.jpeg?auto=compress&cs=tinysrgb&w=1000",
    "https://images.pexels.com/photos/27060159/pexels-photo-27060159.jpeg?auto=compress&cs=tinysrgb&w=1000",
    "https://images.pexels.com/photos/14474291/pexels-photo-14474291.jpeg?auto=compress&cs=tinysrgb&w=1000",
    "https://images.pexels.com/photos/6291011/pexels-photo-6291011.jpeg?auto=compress&cs=tinysrgb&w=1000",
    "https://images.pexels.com/photos/37380420/pexels-photo-37380420.jpeg?auto=compress&cs=tinysrgb&w=1000",
    "https://images.pexels.com/photos/26857462/pexels-photo-26857462.jpeg?auto=compress&cs=tinysrgb&w=1000",
  ],
  // Perjalanan cinta: dari pertama bertemu sampai menikah
  ourStory: [
    {
      year: "2019",
      title: "Pertama Bertemu",
      description:
        "Dipertemukan lewat teman kuliah di sebuah acara kampus, obrolan singkat sore itu ternyata jadi awal dari cerita panjang kami berdua.",
      image:
        "https://images.pexels.com/photos/9564833/pexels-photo-9564833.jpeg?auto=compress&cs=tinysrgb&w=900",
    },
    {
      year: "2020",
      title: "Semakin Dekat",
      description:
        "Dari sekadar saling sapa, kami mulai sering menghabiskan waktu bersama — jalan sore, mengobrol berjam-jam, dan saling mengenal lebih dalam.",
      image:
        "https://images.pexels.com/photos/8823426/pexels-photo-8823426.jpeg?auto=compress&cs=tinysrgb&w=900",
    },
    {
      year: "2021",
      title: "Menjalin Hubungan",
      description:
        "Kami resmi memutuskan untuk menjalani hubungan bersama, melewati suka dan duka, serta saling menguatkan di setiap musim kehidupan.",
      image:
        "https://images.pexels.com/photos/26607885/pexels-photo-26607885.jpeg?auto=compress&cs=tinysrgb&w=900",
    },
    {
      year: "2024",
      title: "Lamaran",
      description:
        "Di momen yang penuh haru, sebuah pertanyaan sederhana mengubah segalanya — dan jawaban 'ya' menjadi awal babak baru bagi kami.",
      image:
        "https://images.pexels.com/photos/9517406/pexels-photo-9517406.jpeg?auto=compress&cs=tinysrgb&w=900",
    },
    {
      year: "2026",
      title: "Prewedding",
      description:
        "Mengabadikan momen kebersamaan sebelum hari besar tiba, sebagai kenangan indah menuju babak kehidupan yang baru.",
      image:
        "https://images.pexels.com/photos/30153930/pexels-photo-30153930.jpeg?auto=compress&cs=tinysrgb&w=900",
    },
    {
      year: "2027",
      title: "Hari Bahagia",
      description:
        "Dan kini, dengan restu keluarga serta doa dari orang-orang terkasih, kami melangkah bersama menuju ikatan pernikahan yang suci.",
      image:
        "https://images.pexels.com/photos/19681533/pexels-photo-19681533.jpeg?auto=compress&cs=tinysrgb&w=900",
    },
  ],
  quote: {
    arabic: "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا",
    translation:
      "\u201CDan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan hidup dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya.\u201D",
    source: "QS. Ar-Rum: 21",
  },
  bankAccounts: [
    { bank: "BCA", number: "1234567890", name: "Abednego Wirawan" },
    { bank: "Mandiri", number: "0987654321", name: "Resta Amelia" },
  ],
};

export type WeddingData = typeof weddingData;
