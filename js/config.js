/* =========================================================================
   CONFIG.JS — SEMUA YANG BISA DIEDIT ADA DI SINI
   Kamu (atau customer kamu) CUKUP EDIT FILE INI SAJA.
   Tidak perlu sentuh index.html / style.css / script.js sama sekali.

   Cara ganti FOTO / IKON:
- Taruh file foto baru di folder "images/"
- Ganti nama filenya di bagian bawah, contoh: "images/foto-baru.jpg"
- Nama file HARUS sama persis (huruf besar/kecil ikut berpengaruh)

   Cara ganti MUSIK:
- Taruh file mp3 di folder "music/"
- Ganti nama filenya di bagian blowCandle / cassette
   ========================================================================= */

const CONFIG = {

  // ============ SLIDE 1 — KUNCI PASSCODE ============
  pin: {
    code: "1222",                 // <-- GANTI PIN DI SINI (harus 4 digit angka)
    lockPhoto: "images/avatar-lock.jpg",   // foto bulat kecil di atas
    title: "This only for zazqia !",         // ganti "Mason" jadi nama pasangan kamu
    subtitle: "ENTER A PASSCODE",
    wrongMessage: "Coba lagi ya, passcode-nya salah 🥺"
  },

  // ============ SLIDE 2 — PHOTO STRIP MASUK ============
  photobooth: {
    greeting: "hi zazqia !!",
    subGreeting: "Finally You're Here ! ",
    photos: [
      "images/photobooth-1.jpg",
      "images/photobooth-2.jpg",
      "images/photobooth-3.jpg"
    ]
  },

  // ============ SLIDE 3 — SPECIAL DAY ============
  specialDay: {
    line1: "Today it's your",
    line2: "special day",
    line3: "cause.."
  },

  // ============ SLIDE 4 — IT'S YOUR BIRTHDAY ============
  birthdayIntro: {
    heading: "It's your\nbirthday!!",
    subtext: "Let's Celebrate",
    buttonText: "TAP HERE !!"
  },

  // ============ SLIDE 5 — PAKAI TOPI (tawaran) ============
  hatOffer: {
    bubbleText: "Pakai dulu topi\nUlang Tahunnya biar\nkita samaan sayang",
    senderFace: "images/sender-face.png",  // foto/wajah pengirim kado (bulat kecil)
    buttonText: "DONE !"
  },

  // ============ SLIDE 6 — TOPI SUDAH DIPAKAI ============
  hatOn: {
    bubbleText: "Nahh ! Cakep\nAyo kita rayain\nultahmu !",
    senderFace: "images/sender-face.png",
    yourPhoto: "images/your-photo.jpg",     // foto wajah yang dikasih topi
    buttonText: "DONE !"
  },

  // ============ SLIDE 7 — MAKE A WISH ============
  makeWish: {
    bubbleText: "Make a wish dulu\nsebelum kamu tiup\nlilinnya !",
    senderFace: "images/sender-face.png",
    buttonText: "Done !"
  },

  // ============ SLIDE 8 — PLAY LAGU & TIUP LILIN ============
  blowCandle: {
    bubbleText: "Tekan tombol play\nbuat nyanyi dulu !",
    senderFace: "images/sender-face.png",
    buttonText: "Blow",
    musicFile: "music/music1.mp3"        // <-- lagu khusus di slide kue (Slide 8)
  },

  // ============ SLIDE 9 — CONFETTI SURPRISE ============
  surprise: {
    bubbleText: "Yeayy !!\nHappy Birthday\nmy lovely girl",
    senderFace: "images/sender-face.png",
    buttonText: "Thankyou !"
  },

  // ============ SLIDE 10 — KADO TEASER ============
  giftTeaser: {
    bubbleText: "Aku punya kado\nnih buat kamu sayang",
    senderFace: "images/sender-face.png",
    buttonText: "Ambil"
  },

  // ============ SLIDE 11 — BUKA KADO ============
  giftOpen: {
    buttonText: "Buka"
  },

  // ============ SLIDE 12 — CASSETTE / MUSIK ============
  cassette: {
    title: "TAP TO PLAY\nTHE MUSIC !",
    musicFile: "music/music2.mp3"        // <-- lagu khusus di slide kaset (Slide 12)
  },

  // ============ SLIDE 13 — SURAT ============
  letter: {
    photo: "images/letter-photo.jpg",
    ageLine: "This little girl is shining\nbrighter every day!",     // ganti angka umurnya
    greeting: "Hey Sweetheart,",
    body: "Happy birthday dedee 🎉🥳, dihari ini semoga hal hal baik selalu menyertai dedee yaa, dan semoga doa baik yang selalu dedee panjatkan bisa segera jadi kenyataann, aku harap kedepannya kita bisa lewati badainya sama sama yaaa.\n\ni love youu so much, dedee. Enjoy your special day!!"
  },

  // ============ SLIDE 14 — GALERI FOTO ============
  gallery: {
    heading: "Love you camut!",
    subheading: "Your Partner in Crime",
    photos: [
      "images/gallery-1.jpg",
      "images/gallery-2.jpg",
      "images/gallery-3.jpg",
      "images/gallery-4.jpg",
      "images/gallery-5.jpg",
      "images/gallery-6.jpg"
    ],
    caption: "Happy birthday sweetheart! Thank you for being my today and I hope you'll be my tomorrows as well❤️"
  },

  // ============ SLIDE 15 — PENUTUP ============
  closing: {
    photo: "images/final-photo.jpg",
    text: "ONCE AGAIN\nHAPPY BIRTHDAY !"
  }

};