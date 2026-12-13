document.addEventListener('DOMContentLoaded', () => {
  /* ========================================================================
     1. Opening Screen & Background Music Player (Seamless Infinite Loop)
     ======================================================================== */
  const openingScreen = document.getElementById('opening-screen');
  const enterBtn = document.getElementById('enter-btn');
  const bgMusic = document.getElementById('bg-music');
  const musicToggle = document.getElementById('music-toggle');
  const musicLabel = document.getElementById('music-label');

  let isPlaying = false;

  // Lock scroll while opening screen is active
  document.body.classList.add('no-scroll');

  // Ensure seamless looping even if browser loop attribute hiccups
  bgMusic.loop = true;
  bgMusic.addEventListener('ended', () => {
    bgMusic.currentTime = 0;
    bgMusic.play().catch(() => {});
  });

  function updateMusicUI(playing) {
    isPlaying = playing;
    musicToggle.setAttribute('aria-pressed', String(playing));
    if (playing) {
      musicToggle.classList.add('is-playing');
      musicLabel.textContent = 'Pause Song';
    } else {
      musicToggle.classList.remove('is-playing');
      musicLabel.textContent = 'Play Song';
    }
  }

  function startMusic() {
    bgMusic.volume = 0.65;
    const playPromise = bgMusic.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => updateMusicUI(true))
        .catch(() => updateMusicUI(false));
    }
  }

  function toggleMusic() {
    if (isPlaying) {
      bgMusic.pause();
      updateMusicUI(false);
    } else {
      startMusic();
    }
  }

  enterBtn.addEventListener('click', () => {
    openingScreen.classList.add('hidden');
    document.body.classList.remove('no-scroll');
    startMusic();
  });

  musicToggle.addEventListener('click', toggleMusic);

  /* ========================================================================
     2. Live Time-Together Counter (Since 14 December 2024)
     ======================================================================== */
  const anniversaryStart = new Date('2024-12-14T00:00:00');
  const daysEl = document.getElementById('count-days');
  const hoursEl = document.getElementById('count-hours');
  const minutesEl = document.getElementById('count-minutes');
  const secondsEl = document.getElementById('count-seconds');

  function padZero(num) {
    return String(num).padStart(2, '0');
  }

  function updateCounter() {
    const now = new Date();
    const diffMs = Math.max(0, now - anniversaryStart);

    const totalSeconds = Math.floor(diffMs / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    daysEl.textContent = days.toLocaleString();
    hoursEl.textContent = padZero(hours);
    minutesEl.textContent = padZero(minutes);
    secondsEl.textContent = padZero(seconds);
  }

  updateCounter();
  setInterval(updateCounter, 1000);

  /* ========================================================================
     3. Scroll Reveal Animations
     ======================================================================== */
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  /* ========================================================================
     4. Memories Gallery Filter & Lightbox Viewer
     ======================================================================== */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const memoryCards = document.querySelectorAll('.memory-card');
  const lightbox = document.getElementById('lightbox');
  const lightboxContainer = document.getElementById('lightbox-media-container');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  // Filter logic
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const selectedFilter = btn.dataset.filter;
      memoryCards.forEach((card) => {
        const cardType = card.dataset.type;
        if (selectedFilter === 'all' || selectedFilter === cardType) {
          card.classList.remove('hidden-item');
        } else {
          card.classList.add('hidden-item');
        }
      });
    });
  });

  // Hover preview for valid video cards
  memoryCards.forEach((card) => {
    const video = card.querySelector('video');
    if (video) {
      card.addEventListener('mouseenter', () => {
        video.play().catch(() => {});
      });
      card.addEventListener('mouseleave', () => {
        video.pause();
        video.currentTime = 0;
      });
    }

    // Open Lightbox on click
    card.addEventListener('click', () => {
      const type = card.dataset.type;
      const src = card.dataset.src;
      const caption = card.dataset.caption;

      lightboxContainer.innerHTML = '';

      if (type === 'video') {
        const modalVideo = document.createElement('video');
        modalVideo.src = src;
        modalVideo.controls = true;
        modalVideo.autoplay = true;
        modalVideo.playsInline = true;
        modalVideo.onerror = () => {
          lightboxContainer.innerHTML = `<p style="color:#fff;">Video placeholder: ${src}</p>`;
        };
        lightboxContainer.appendChild(modalVideo);
      } else {
        const modalImg = document.createElement('img');
        modalImg.src = src;
        modalImg.alt = caption;
        modalImg.onerror = () => {
          lightboxContainer.innerHTML = `<p style="color:#fff;">Photo placeholder: ${src}</p>`;
        };
        lightboxContainer.appendChild(modalImg);
      }

      lightboxCaption.textContent = caption;
      lightbox.hidden = false;
      document.body.classList.add('no-scroll');
    });
  });

  function closeLightbox() {
    lightbox.hidden = true;
    lightboxContainer.innerHTML = '';
    document.body.classList.remove('no-scroll');
  }

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !lightbox.hidden) closeLightbox();
  });

  /* ========================================================================
     5. Final Surprise Reveal + Celebratory Heart Burst
     ======================================================================== */
  const revealSurpriseBtn = document.getElementById('reveal-surprise-btn');
  const surpriseRevealCard = document.getElementById('surprise-reveal-card');
  const surpriseIntro = document.getElementById('surprise-intro');

  revealSurpriseBtn.addEventListener('click', () => {
    revealSurpriseBtn.style.display = 'none';
    surpriseIntro.textContent = 'Here is my promise to you for year three and beyond:';
    surpriseRevealCard.hidden = false;
    spawnCelebrationHearts();
  });

  /* ========================================================================
     6. Soft Floating Petals / Heart Particles on Canvas
     ======================================================================== */
  const canvas = document.getElementById('ambient-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  function createParticle(isBurst = false) {
    return {
      x: isBurst ? canvas.width / 2 + (Math.random() - 0.5) * 180 : Math.random() * canvas.width,
      y: isBurst ? canvas.height * 0.65 : Math.random() * canvas.height,
      size: Math.random() * 5 + 3,
      speedY: isBurst ? -(Math.random() * 2.5 + 1.2) : -(Math.random() * 0.45 + 0.15),
      speedX: (Math.random() - 0.5) * (isBurst ? 2.4 : 0.4),
      opacity: Math.random() * 0.35 + 0.12,
      drift: Math.random() * Math.PI * 2,
      isBurst
    };
  }

  for (let i = 0; i < 24; i++) {
    particles.push(createParticle(false));
  }

  function spawnCelebrationHearts() {
    for (let i = 0; i < 32; i++) {
      particles.push(createParticle(true));
    }
  }

  function drawHeart(x, y, size, opacity) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = `rgba(184, 107, 100, ${opacity})`;
    ctx.beginPath();
    ctx.moveTo(0, size * 0.3);
    ctx.bezierCurveTo(-size, -size * 0.5, -size * 1.4, size * 0.6, 0, size * 1.4);
    ctx.bezierCurveTo(size * 1.4, size * 0.6, size, -size * 0.5, 0, size * 0.3);
    ctx.fill();
    ctx.restore();
  }

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p, index) => {
      p.drift += 0.015;
      p.x += p.speedX + Math.sin(p.drift) * 0.25;
      p.y += p.speedY;

      if (p.isBurst) {
        p.opacity -= 0.004;
      } else if (p.y < -20) {
        p.y = canvas.height + 20;
        p.x = Math.random() * canvas.width;
      }

      drawHeart(p.x, p.y, p.size, Math.max(0, p.opacity));

      if (p.isBurst && p.opacity <= 0) {
        particles.splice(index, 1);
      }
    });

    requestAnimationFrame(animateParticles);
  }

  animateParticles();
});
