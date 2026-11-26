// ✏️ SEMUA TEKS WEBSITE DIATUR DI SINI.
// Ubah isinya, simpan, dan halaman akan langsung ikut berubah.

export type Sticker = {
  image: string; // contoh: "/images/1.jpg" (taruh fotonya di folder public/images). Kosongkan = tampil kotak kosong.
  caption?: string; // tulisan kecil di bawah stiker (opsional)
};

export const content = {
  // Judul tab browser & preview link
  meta: {
    title: 'Selamat Ulang Tahun 🤍',
    description: 'Ada sesuatu yang kutulis khusus untukmu.',
  },

  // Layar pembuka (di sinilah lagu mulai diputar saat tombol ditekan)
  gate: {
    title: 'Ada sesuatu untukmu…',
    button: 'Buka kejutan',
    hint: 'Nyalakan suara, ya.',
  },

  // Bagian utama
  hero: {
    greeting: 'Selamat ulang tahun,',
    name: 'Sayang', // ← ganti dengan namanya
    date: '10 Desember 2026',
    candleButton: 'Tiup lilin, lalu berharap',
    wish: 'Semoga semua yang kamu harapkan hari ini terkabul.',
    scrollHint: 'Gulir pelan-pelan',
  },

  // Kata-kata yang muncul satu per satu saat digulir
  messages: [
    'Terima kasih sudah lahir ke dunia ini.',
    'Kamu membuat hari-hari biasa terasa istimewa.',
    'Semoga semua doamu pelan-pelan jadi nyata.',
  ],

  // Foto bergaya stiker lucu.
  // Cara mengisi: simpan foto di public/images/, lalu isi "image" dengan path-nya.
  // Tambah atau hapus baris sesuka hati. Kosongkan array ([]) jika tidak dipakai.
  stickers: [
    { image: '/images/Foto 1.jpg', caption: 'Kamu' },
    { image: '/images/Foto 2.jpg', caption: 'Jarak' },
    { image: '/images/Foto 3.jpg', caption: 'Aku' },
    { image: '/images/Foto 4.jpg', caption: 'Happy Birthday' },
  ] as Sticker[],

  // Surat. Setiap item adalah satu paragraf.
  letter: {
    title:
      'Untuk perempuan hebat (Hasna Amelia Lihawa) yang hari ini bertambah usia.',
    paragraphs: [
      'Selamat ulang tahun, sayang. ❤️',
      'Aku mungkin belum bisa berada di sampingmu hari ini, memelukmu secara langsung, atau melihat senyummu ketika kamu membuka hadiah dariku. Tapi aku ingin kamu tahu bahwa jarak tidak pernah membuat hari spesialmu menjadi kurang berarti bagiku.',
      'Aku tahu kamu punya kehidupanmu sendiri, tanggung jawabmu, dan hal-hal yang mungkin tidak selalu mudah untuk kamu ceritakan. Aku tidak tahu apakah setiap hari kamu merasa kuat atau terkadang kamu hanya berusaha terlihat baik-baik saja. Tapi aku berharap, di antara banyaknya hal yang harus kamu pikirkan, kamu selalu punya ruang untuk menjadi dirimu sendiri.',
      'Kamu tidak harus selalu kuat. Kamu boleh lelah, boleh sedih, boleh mengeluh, dan boleh meminta ditemani. Kamu tidak harus menyelesaikan semuanya sendirian.',
      'Aku memang belum bisa menemanimu setiap saat, tetapi aku ingin menjadi seseorang yang bisa kamu datangi ketika dunia terasa melelahkan.',
      'Di usiamu yang baru ini, aku tidak hanya berharap kamu mendapatkan kebahagiaan, tetapi juga ketenangan. Semoga kamu semakin dekat dengan impianmu, semakin menyayangi dirimu sendiri, dan semakin sering menemukan alasan untuk tersenyum.',
      'Terima kasih sudah hadir dalam hidupku. Terima kasih sudah menjadi seseorang yang begitu berarti bagiku.',
      'Aku tidak bisa menjanjikan bahwa setiap hari kita akan selalu mudah. Namun, aku ingin terus belajar menjadi pasangan yang bisa kamu percaya, yang mendengarkanmu, menghargaimu, dan bertumbuh bersamamu.',
      'Selamat ulang tahun, perempuan kesayanganku. Semoga suatu hari nanti, aku bisa mengucapkan semua ini sambil menggenggam tanganmu, bukan hanya melalui layar.',
    ],
    closing: 'Aku sayang kamu. ❤️',
  },

  footer: 'Dibuat dengan sepenuh hati oleh Alfin 😁.',

  // Musik: ganti file public/music/lagu.mp3 dengan lagu pilihanmu
  music: {
    src: '/music/lagu.mp3',
    volume: 0.6, // 0 sampai 1
  },
};
