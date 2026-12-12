document.addEventListener('DOMContentLoaded', () => {

  /* ---------------- 1. ISI KONTEN DARI CONFIG ---------------- */
  const $ = (id) => document.getElementById(id);

  // Slide 1
  if (CONFIG.pin.lockPhoto) $('lockAvatar').src = CONFIG.pin.lockPhoto;
  $('lockTitle').textContent = CONFIG.pin.title;
  $('lockSubtitle').textContent = CONFIG.pin.subtitle;

  // Slide 2
  $('pbGreeting').textContent = CONFIG.photobooth.greeting;
  $('pbSubGreeting').textContent = CONFIG.photobooth.subGreeting;
  $('pbPhoto1').src = CONFIG.photobooth.photos[0];
  $('pbPhoto2').src = CONFIG.photobooth.photos[1];
  $('pbPhoto3').src = CONFIG.photobooth.photos[2];

  // Slide 3
  $('sdLine1').textContent = CONFIG.specialDay.line1;
  $('sdLine2').textContent = CONFIG.specialDay.line2;
  $('sdLine3').textContent = CONFIG.specialDay.line3;

  // Slide 4
  $('biHeading').textContent = CONFIG.birthdayIntro.heading;
  $('biSubtext').textContent = CONFIG.birthdayIntro.subtext;
  $('tapHereBtn').textContent = CONFIG.birthdayIntro.buttonText;

  // Slide 5
  $('hatOfferBubble').textContent = CONFIG.hatOffer.bubbleText;
  $('hatOfferFace').src = CONFIG.hatOffer.senderFace;
  $('hatOfferDone').textContent = CONFIG.hatOffer.buttonText;

  // Slide 6
  $('hatOnBubble').textContent = CONFIG.hatOn.bubbleText;
  $('hatOnFace').src = CONFIG.hatOn.senderFace;
  $('hatOnPhoto').src = CONFIG.hatOn.yourPhoto;
  $('hatOnDone').textContent = CONFIG.hatOn.buttonText;

  // Slide 7
  $('wishBubble').textContent = CONFIG.makeWish.bubbleText;
  $('wishFace').src = CONFIG.makeWish.senderFace;
  $('wishDone').textContent = CONFIG.makeWish.buttonText;

  // Slide 8
  $('blowBubble').textContent = CONFIG.blowCandle.bubbleText;
  $('blowFace').src = CONFIG.blowCandle.senderFace;
  $('blowDone').textContent = CONFIG.blowCandle.buttonText;

  // Slide 9
  $('surpriseBubble').textContent = CONFIG.surprise.bubbleText;
  $('surpriseFace').src = CONFIG.surprise.senderFace;
  $('surpriseDone').textContent = CONFIG.surprise.buttonText;

  // Slide 10
  $('giftTeaserBubble').textContent = CONFIG.giftTeaser.bubbleText;
  $('giftTeaserDone').textContent = CONFIG.giftTeaser.buttonText;

  // Slide 11
  $('giftOpenBtn').textContent = CONFIG.giftOpen.buttonText;

  // Slide 12
  $('cassetteTitle').textContent = CONFIG.cassette.title;

  // Siapkan dua audio terpisah: music1 (Slide 8) & music2 (Slide 12)
  const cakeMusic = new Audio(CONFIG.blowCandle.musicFile);
  cakeMusic.loop = true;

  const bgMusic = $('bgMusic');
  bgMusic.src = CONFIG.cassette.musicFile;
  bgMusic.loop = true;

  // Slide 13
  $('letterPhoto').src = CONFIG.letter.photo;
  $('letterAge').textContent = CONFIG.letter.ageLine;
  $('letterGreeting').textContent = CONFIG.letter.greeting;
  $('letterBody').textContent = CONFIG.letter.body;

  // Slide 14
  $('galleryHeading').textContent = CONFIG.gallery.heading;
  $('gallerySub').textContent = CONFIG.gallery.subheading;
  $('galleryCaption').textContent = CONFIG.gallery.caption;
  const galleryGrid = $('galleryGrid');
  CONFIG.gallery.photos.forEach((src) => {
    const img = document.createElement('img');
    img.src = src;
    galleryGrid.appendChild(img);
  });

  // Slide 15
  $('closingPhoto').src = CONFIG.closing.photo;
  $('closingText').textContent = CONFIG.closing.text;


  /* ---------------- 2. PROGRESS DOTS ---------------- */
  const totalSlides = 15;
  const dotsWrap = $('progressDots');
  for (let i = 1; i <= totalSlides; i++) {
    const d = document.createElement('span');
    d.dataset.slide = i;
    dotsWrap.appendChild(d);
  }
  function updateDots(n) {
    dotsWrap.querySelectorAll('span').forEach((d) => {
      d.classList.toggle('active', Number(d.dataset.slide) === n);
    });
  }

  /* ---------------- 3. NAVIGATION ENGINE ---------------- */
  const TRANSITIONS = {
    '1-2':  { exit: 't-exit-scale', enter: 't-enter-scale', exitMs: 400, enterMs: 500 },
    '2-3':  { exit: 't-exit-left',  enter: 't-enter-right', exitMs: 500, enterMs: 500 },
    '3-4':  { exit: 't-exit-iris',  enter: 't-enter-iris',  exitMs: 550, enterMs: 600 },
    '4-5':  { exit: 't-exit-flip',  enter: 't-enter-flip',  exitMs: 500, enterMs: 550 },
    '5-6':  { exit: 't-exit-fade',  enter: 't-enter-fade',  exitMs: 450, enterMs: 500 },
    '6-7':  { exit: 't-exit-left',  enter: 't-enter-right', exitMs: 500, enterMs: 500 },
    '7-8':  { exit: 't-exit-fade',  enter: 't-enter-fade',  exitMs: 450, enterMs: 500 },
    '8-9':  { exit: 't-exit-scale', enter: 't-enter-scale', exitMs: 400, enterMs: 500 },
    '9-10': { exit: 't-exit-up',    enter: 't-enter-up',    exitMs: 500, enterMs: 550 },
    '10-11':{ exit: 't-exit-scale', enter: 't-enter-scale', exitMs: 400, enterMs: 500 },
    '11-12':{ exit: 't-exit-flip',  enter: 't-enter-flip',  exitMs: 500, enterMs: 550 },
    '12-13':{ exit: 't-exit-left',  enter: 't-enter-right', exitMs: 500, enterMs: 500 },
    '13-14':{ exit: 't-exit-up',    enter: 't-enter-up',    exitMs: 500, enterMs: 550 },
    '14-15':{ exit: 't-exit-fade',  enter: 't-enter-fade',  exitMs: 450, enterMs: 500 },
  };
  const DEFAULT_T = { exit: 't-exit-fade', enter: 't-enter-fade', exitMs: 450, enterMs: 500 };

  let current = 1;
  let navigating = false;

  function goToSlide(next) {
    if (navigating || next === current || next < 1 || next > totalSlides) return;
    navigating = true;

    const curEl = document.getElementById('slide-' + current);
    const nextEl = document.getElementById('slide-' + next);
    const key = current + '-' + next;
    const t = TRANSITIONS[key] || DEFAULT_T;

    curEl.classList.add(t.exit);

    setTimeout(() => {
      curEl.classList.remove('active', t.exit);

      nextEl.classList.add('active', t.enter);
      updateDots(next);
      current = next;
      onSlideEnter(next);

      setTimeout(() => {
        nextEl.classList.remove(t.enter);
        navigating = false;
      }, t.enterMs);
    }, t.exitMs - 40);
  }

  document.querySelectorAll('[data-next]').forEach((btn) => {
    btn.addEventListener('click', () => goToSlide(current + 1));
  });

  updateDots(1);

  function onSlideEnter(n) {
    if (n === 2) startPhotobooth();
    if (n === 14) revealGallery();
  }

  /* ---------------- 4. SLIDE 1 — PIN LOGIC ---------------- */
  let pinInput = '';
  const pinDotsEls = document.querySelectorAll('.pin-dot');
  const pinDotsWrap = $('pinDots');
  const pinError = $('pinError');

  function renderPin() {
    pinDotsEls.forEach((d, i) => {
      d.classList.toggle('filled', i < pinInput.length);
      d.classList.remove('wrong');
    });
  }

  document.querySelectorAll('.num-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = btn.dataset.num;
      if (val === 'del') {
        pinInput = pinInput.slice(0, -1);
      } else if (pinInput.length < 4) {
        pinInput += val;
      }
      pinError.textContent = '';
      renderPin();
    });
  });

  $('openBtn').addEventListener('click', checkPin);

  function checkPin() {
    if (pinInput.length < 4) {
      triggerWrong('Isi 4 digit passcode dulu ya');
      return;
    }
    if (pinInput === String(CONFIG.pin.code)) {
      const slide1 = $('slide-1');
      slide1.classList.add('exit-unlock');
      setTimeout(() => {
        slide1.classList.remove('active', 'exit-unlock');
        const slide2 = $('slide-2');
        slide2.classList.add('active', 't-enter-scale');
        current = 2;
        updateDots(2);
        onSlideEnter(2);
        setTimeout(() => slide2.classList.remove('t-enter-scale'), 550);
      }, 600);
    } else {
      triggerWrong(CONFIG.pin.wrongMessage);
    }
  }

  function triggerWrong(msg) {
    pinError.textContent = msg;
    pinDotsEls.forEach((d) => d.classList.add('wrong'));
    pinDotsWrap.classList.add('shake');
    setTimeout(() => {
      pinDotsWrap.classList.remove('shake');
      pinInput = '';
      renderPin();
    }, 500);
  }

  /* ---------------- 5. SLIDE 2 — PHOTOBOOTH ANIMATION ---------------- */
  let photoboothStarted = false;
  function startPhotobooth() {
    if (photoboothStarted) return;
    photoboothStarted = true;
    setTimeout(() => $('slide-2').classList.add('photos-in'), 300);
  }

  /* ---------------- 6. SLIDE 4 — TAP HERE ---------------- */
  $('tapHereBtn').addEventListener('click', () => goToSlide(5));

  /* ---------------- 7-9. SLIDE 5, 6, 7 — DONE ---------------- */
  $('hatOfferDone').addEventListener('click', () => goToSlide(6));
  $('hatOnDone').addEventListener('click', () => goToSlide(7));
  $('wishDone').addEventListener('click', () => goToSlide(8));

  /* ---------------- 10 & 14. TWO SEPARATE MUSIC PLAYERS ---------------- */
  const playSongBtn = $('playSongBtn');
  const cassetteImg = $('cassetteImg');
  const candleFlames = [$('candle1'), $('candle2'), $('candle3')];
  let candlesBlown = false;

  let isPlayingCakeMusic = false;
  let isPlayingCassetteMusic = false;

  function syncCakeUI(playing) {
    isPlayingCakeMusic = playing;
    if (playSongBtn) {
      playSongBtn.classList.toggle('playing', playing);
      playSongBtn.textContent = playing ? '❚❚' : '▶';
    }
  }

  function syncCassetteUI(playing) {
    isPlayingCassetteMusic = playing;
    if (cassetteImg) {
      cassetteImg.classList.toggle('spin', playing);
    }
  }

  function stopAllMusic() {
    cakeMusic.pause();
    bgMusic.pause();
    syncCakeUI(false);
    syncCassetteUI(false);
  }

  // Tombol Play di Slide 8 (Kue -> music1.mp3)
  if (playSongBtn) {
    playSongBtn.addEventListener('click', async () => {
      if (isPlayingCakeMusic || !cakeMusic.paused) {
        cakeMusic.pause();
        syncCakeUI(false);
      } else {
        bgMusic.pause();
        syncCassetteUI(false);
        try {
          await cakeMusic.play();
          syncCakeUI(true);
        } catch (err) {
          console.error('Gagal memutar music1.mp3:', err);
          syncCakeUI(false);
          alert("Lagu gagal diputar. Pastikan file 'music1.mp3' ada di dalam folder 'music' ya!");
        }
      }
    });
  }

  // Kaset di Slide 12 (Kaset -> music2.mp3)
  if (cassetteImg) {
    cassetteImg.addEventListener('click', async (e) => {
      e.stopPropagation();
      if (isPlayingCassetteMusic || !bgMusic.paused) {
        bgMusic.pause();
        syncCassetteUI(false);
      } else {
        cakeMusic.pause();
        syncCakeUI(false);
        try {
          await bgMusic.play();
          syncCassetteUI(true);
        } catch (err) {
          console.error('Gagal memutar music2.mp3:', err);
          syncCassetteUI(false);
          alert("Musik gagal diputar. Pastikan file 'music2.mp3' ada di dalam folder 'music' ya!");
        }
      }
    });
  }

  function blowCandles() {
    if (candlesBlown) return;
    candlesBlown = true;
    candleFlames.forEach((c) => { if (c) c.style.opacity = '0'; });
  }

  $('blowDone').addEventListener('click', () => {
    blowCandles();
    setTimeout(() => goToSlide(9), 250);
  });

  /* ---------------- 11. SLIDE 9 — CONFETTI + DONE ---------------- */
  function fireConfetti() {
    const canvas = $('confettiCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const colors = ['#F4708A', '#7CB4E0', '#FFD84D', '#8DD6B0', '#C9C3EA'];
    const particles = Array.from({ length: 80 }, () => ({
      x: rect.width / 2,
      y: rect.height * 0.35,
      vx: (Math.random() - 0.5) * 9,
      vy: (Math.random() - 1.6) * 9,
      size: 4 + Math.random() * 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * 360,
      vr: (Math.random() - 0.5) * 12,
      life: 0
    }));

    let frame = 0;
    function tick() {
      frame++;
      ctx.clearRect(0, 0, rect.width, rect.height);
      particles.forEach((p) => {
        p.vy += 0.28;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;
        p.life++;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rot * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, 1 - p.life / 90);
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        ctx.restore();
      });
      if (frame < 95) requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, rect.width, rect.height);
    }
    tick();
  }

  $('surpriseDone').addEventListener('click', () => goToSlide(10));

  /* ---------------- 12. SLIDE 10 — GIFT TEASER DONE ---------------- */
  $('giftTeaserDone').addEventListener('click', () => goToSlide(11));

  /* ---------------- 13. SLIDE 11 — BUKA KADO ---------------- */
  const giftBoxImg = $('giftBoxImg');
  let giftOpened = false;
  $('giftOpenBtn').addEventListener('click', () => {
    if (giftOpened) return;
    giftOpened = true;
    giftBoxImg.classList.add('shake');
    setTimeout(() => {
      giftBoxImg.classList.remove('shake');
      giftBoxImg.classList.add('opened');
      setTimeout(() => goToSlide(12), 550);
    }, 500);
  });

  /* ---------------- 15. SLIDE 14 — GALLERY REVEAL ---------------- */
  let galleryRevealed = false;
  function revealGallery() {
    if (galleryRevealed) return;
    galleryRevealed = true;
    const imgs = document.querySelectorAll('#galleryGrid img');
    imgs.forEach((img, i) => {
      setTimeout(() => img.classList.add('in'), i * 120);
    });
  }

  /* ---------------- 16. SLIDE 15 — RESTART APP ---------------- */
  const restartBtn = $('restartBtn');
  if (restartBtn) {
    restartBtn.addEventListener('click', () => {
      stopAllMusic();
      cakeMusic.currentTime = 0;
      bgMusic.currentTime = 0;
      goToSlide(1);
    });
  }

  /* Trigger confetti saat masuk slide 9 */
  const observer = new MutationObserver(() => {
    if ($('slide-9').classList.contains('active')) {
      fireConfetti();
    }
  });
  observer.observe($('slide-9'), { attributes: true, attributeFilter: ['class'] });

});