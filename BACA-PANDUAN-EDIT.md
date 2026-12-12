# 🎂 Panduan Edit Website Ucapan Ulang Tahun

Halo! Website ini terdiri dari 15 slide interaktif, mulai dari kunci PIN sampai ucapan penutup.
Kamu (atau customer kamu) **cuma perlu edit 1 file utama**: `js/config.js`
Nggak perlu ngerti coding sama sekali 😊

---

## 📁 Isi Folder

```
├── index.html          → jangan diapa-apain, ini kerangka websitenya
├── css/style.css        → tempat ganti WARNA tema (opsional)
├── js/config.js         → 🌟 TEMPAT EDIT SEMUA TEKS & FOTO (paling penting!)
├── js/script.js         → jangan diapa-apain, ini logic websitenya
├── images/               → taruh semua FOTO & IKON di sini
└── music/                → taruh file MP3 lagu ulang tahun di sini
```

---

## ✏️ Cara Ganti Teks & PIN

1. Buka file `js/config.js` pakai Notepad / text editor apapun (bisa juga VS Code)
2. Tiap bagian sudah dikasih komentar `// ============ SLIDE X ============`
3. Ganti tulisan yang ada di antara tanda kutip `" "`, contoh:

```js
pin: {
  code: "1234",   // <- ganti angka PIN di sini, HARUS 4 digit
  title: "This only for Mason !",   // <- ganti nama pasangannya
}
```

⚠️ **Penting:** jangan hapus tanda kutip `" "` atau koma `,` di akhir baris, nanti errornya.
Kalau ragu, cukup ganti kata-kata di DALAM tanda kutip aja, jangan ubah struktur lainnya.

---

## 🖼️ Cara Ganti Foto

1. Siapkan foto kamu, **rename persis** sesuai nama file yang diminta (lihat tabel di bawah)
2. Drag & drop ke folder `images/`, replace file placeholder yang lama
3. Selesai! Otomatis muncul di website

| Nama File | Dipakai di Slide | Ukuran disaranin |
|---|---|---|
| `avatar-lock.jpg` | 1 – foto bulat kecil di atas PIN | persegi (1:1) |
| `photobooth-1.jpg`, `photobooth-2.jpg`, `photobooth-3.jpg` | 2 – strip foto | landscape 4:3 |
| `your-photo.jpg` | 6 – foto dikasih topi ultah | persegi (1:1) |
| `sender-face.png` | 5–10 – foto wajah kamu di bubble chat | persegi, PNG transparan lebih bagus |
| `letter-photo.jpg` | 13 – foto di surat | persegi (1:1) |
| `gallery-1.jpg` s/d `gallery-6.jpg` | 14 – galeri foto berdua | persegi (1:1) |
| `final-photo.jpg` | 15 – foto penutup | landscape 4:3 |

Kalau mau nambah/kurang foto di galeri (slide 14), edit array `photos` di bagian `gallery` pada `config.js`.

### Ganti ikon dekorasi (opsional)
File `bear.svg`, `star.svg`, `cherry.svg`, `cake.svg`, `party-hat.svg`, `gift-box.svg`, `cassette.svg`, `tiger.svg`, `candle.svg`, `bunting.svg`, `ribbon-bow.svg` di folder `images/` itu ikon-ikon dekorasi. Bisa diganti pakai file SVG/PNG lain asal nama filenya disamain — atau buka filenya pakai text editor buat ganti warnanya sendiri (cari kode warna `fill="#..."`).

---

## 🎵 Cara Ganti Musik

1. Taruh file MP3 lagu ulang tahun di folder `music/`
2. Buka `js/config.js`, cari bagian `cassette`, ganti:
```js
musicFile: "music/lagu-ultah.mp3"
```
sesuaikan dengan nama file MP3 kamu.

Musik yang sama otomatis juga dipakai untuk lagu "Happy Birthday" pas tombol play di slide 8 ditekan.

---

## 🎨 Cara Ganti Warna Tema (opsional, agak advance)

Buka `css/style.css`, paling atas ada bagian `:root { ... }` — semua warna utama dikumpulin di situ:

```css
--cream: #FBF4E4;        /* warna background utama */
--gingham-yellow: #F3D98B; /* warna kotak-kotak slide 2 */
--blue-soft: #AFC9E8;     /* warna tombol & aksen biru */
--pink-soft: #F4B9C7;     /* warna aksen pink */
--gold: #FFD84D;          /* warna aksen kuning */
```

Ganti kode warnanya (format `#RRGGBB`), otomatis kepakai di semua slide yang relevan.

---

## 🚀 Cara Lihat Hasilnya

Buka file `index.html` langsung pakai browser (Chrome/Safari) — double klik aja, atau upload semua folder ini ke hosting gratis kaya Netlify / Vercel / GitHub Pages biar bisa dibuka lewat link.

**Alur website:**
1. Slide 1 — masukin PIN yang benar
2. Slide 2 — foto strip keluar otomatis, next
3. Slide 3 — dekorasi "special day", next
4. Slide 4 — tap "TAP HERE"
5. Slide 5 — pakai topi, tap "DONE"
6. Slide 6 — topi kepasang, tap "DONE"
7. Slide 7 — make a wish, tap "Done"
8. Slide 8 — play lagu, tap "Blow" buat matiin lilin
9. Slide 9 — confetti surprise, tap "Thankyou"
10. Slide 10 — kado teaser, tap "Ambil"
11. Slide 11 — tap "Buka" buat buka kado
12. Slide 12 — tap buat play musik cassette, otomatis lanjut
13. Slide 13 — surat, tap panah buat lanjut
14. Slide 14 — galeri foto, tap panah buat lanjut
15. Slide 15 — penutup 🎉

---

## ❓ Ada masalah?

- **Foto nggak muncul / kotak silang** → cek nama file di folder `images/` HARUS SAMA PERSIS (termasuk huruf besar/kecil) dengan yang ditulis di `config.js`
- **Musik nggak bunyi** → beberapa browser blokir autoplay, biasanya baru bunyi setelah user tap sesuatu duluan (ini udah dihandle di website)
- **Tombol next kepencet dua kali / kelewat slide** → normal kalau di-tap super cepat pas transisi jalan, tunggu animasinya selesai dulu (kurang dari 1 detik)

Selamat jualan lagi, semoga customer-nya suka! 🎁
