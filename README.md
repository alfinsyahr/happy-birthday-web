# 🕊️ Website Ulang Tahun Romantis

Landing page ulang tahun yang **minimalis, romantis, dan berkesan**. Dibuka dengan layar kejutan, lagu romantis langsung mengalun, lalu kata-kata spesial muncul pelan-pelan. Semua teks diatur dari **satu file**.

Dibuat dengan Next.js 14 (App Router), TypeScript, Tailwind CSS, dan Framer Motion.

## Alur tampilan

1. **Layar kejutan**: tombol "Buka kejutan". Saat ditekan, lagu langsung diputar.
2. **Hero**: ucapan dan nama, lalu sebuah lilin yang bisa ditiup ("Tiup lilin, lalu berharap").
3. **Pesan**: kalimat-kalimat besar yang muncul satu per satu saat digulir.
4. **Foto stiker**: foto-fotomu tampil seperti stiker lucu (bingkai putih, agak miring, ada hiasan kecil, dan bergoyang saat disentuh).
5. **Surat**: surat panjang yang muncul paragraf demi paragraf, ditutup dengan kalimat penutup.

Ada juga tombol suara melayang (mute/unmute) dan cahaya kecil yang naik pelan di latar.

## Cara menjalankan di VS Code

```bash
npm install
npm run dev
```

Buka http://localhost:3000.

## ✏️ Mengganti kata-kata

Buka **`src/config/content.ts`**, ubah teksnya, simpan. Yang bisa diganti: nama, ucapan, pesan, foto stiker, isi surat, kalimat penutup, dan judul tab. Isi surat ada di `letter.paragraphs` (satu item = satu paragraf).

## 🖼️ Mengisi foto stiker

1. Simpan foto di folder `public/images/` (misalnya `1.jpg`, `2.jpg`). Foto persegi paling pas, foto lain akan dipotong otomatis di bagian tepinya.
2. Di `content.ts`, isi bagian `stickers`:

```ts
stickers: [
  { image: "/images/1.jpg", caption: "kamu waktu tertawa" },
  { image: "/images/2.jpg", caption: "hari favoritku" },
  { image: "/images/3.jpg" }, // caption boleh dikosongkan
] as Sticker[],
```

Tambah atau hapus baris sesuka hati. Slot yang `image`-nya masih kosong tampil sebagai kotak "Taruh fotomu di sini". Kosongkan seluruh array (`[]`) jika tidak ingin memakai bagian foto.

## 🎵 Mengganti lagu

File `public/music/lagu.mp3` saat ini hanya **melodi contoh** buatan sendiri. Ganti dengan lagu pilihanmu dengan nama yang sama (`lagu.mp3`), atau ubah `music.src` di `content.ts` jika namanya berbeda. Volume diatur lewat `music.volume` (0 sampai 1).

> Pakai lagu yang kamu punya haknya atau yang bebas royalti jika website dipublikasikan luas.

**Kenapa ada layar "Buka kejutan"?** Browser (Chrome, Safari, Firefox) memblokir audio yang diputar otomatis sebelum pengguna menyentuh halaman. Dengan satu ketukan di layar pembuka, lagu bisa langsung diputar dengan andal di semua perangkat, dan itu juga menambah kesan kejutan.

## 🎨 Desain

| Peran | Warna | Hex |
|---|---|---|
| Latar | Ungu malam | `#120F1A` |
| Permukaan | Plum | `#1D1727` |
| Teks | Blush | `#F1E4E0` |
| Aksen | Rose | `#E58FA3` |
| Cahaya lilin | Gold | `#F2C98B` |

Font: **Cormorant Garamond** (judul dan surat, italic), **Inter** (teks kecil), dan **Caveat** (tulisan tangan di bawah stiker), dimuat lewat `next/font`. Warna bisa diubah di `tailwind.config.ts`.

Animasi menghormati pengaturan "reduce motion" milik perangkat.

## 📁 Struktur

```
src/
├── app/            layout.tsx, page.tsx, globals.css, icon.svg
├── components/     EnvelopeGate, MusicPlayer, Hero, Candle,
│                   Messages, Stickers, Letter, Motes
└── config/
    └── content.ts  ← semua teks diedit di sini
public/
├── music/lagu.mp3
└── images/
```

## 🌐 Deploy ke Vercel

1. Push project ke GitHub.
2. Di [vercel.com](https://vercel.com): **Add New Project**, pilih repo, lalu **Deploy**.
3. Kirim link-nya, misalnya tepat pukul 00.00 di hari ulang tahunnya.

## ✅ Checklist sebelum dikirim

- [ ] Nama dan semua teks di `content.ts` sudah benar (cek typo)
- [ ] `lagu.mp3` sudah diganti dan ukurannya wajar (di bawah 5 MB)
- [ ] Sudah dicoba di HP (Chrome Android / Safari iPhone)
- [ ] Tombol "Buka kejutan" memutar lagu
- [ ] Judul dan deskripsi di `meta` sudah diganti
