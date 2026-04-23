(() => {
  const TOTAL = 10;
  let current = 0;

  const track    = document.getElementById('track');
  const progress = document.getElementById('progress');
  const counter  = document.getElementById('counter');
  const prevBtn  = document.getElementById('prev');
  const nextBtn  = document.getElementById('next');

  function pad(n) { return String(n).padStart(2, '0'); }

  function goTo(index) {
    if (index < 0 || index >= TOTAL) return;
    current = index;
    track.style.transform = `translateX(-${current * 100}vw)`;
    progress.style.width  = `${((current + 1) / TOTAL) * 100}%`;
    counter.textContent   = `${pad(current + 1)} / ${pad(TOTAL)}`;
    prevBtn.disabled = current === 0;
    nextBtn.disabled = current === TOTAL - 1;
    revealSlide(current);
  }

  let typingTimer = null;

  function revealSlide(index) {
    const slide    = track.querySelectorAll('.slide')[index];
    const elements = slide.querySelectorAll('.reveal');
    elements.forEach(el => {
      el.classList.remove('visible');
      void el.offsetWidth;
      el.classList.add('visible');
    });

    // JS typewriter for .typewriter-idea
    if (typingTimer) { clearTimeout(typingTimer); typingTimer = null; }
    const twEl = slide.querySelector('.typewriter-idea');
    if (twEl) {
      const fullText = twEl.dataset.text || twEl.textContent;
      twEl.dataset.text = fullText;
      twEl.textContent = '';
      let i = 0;
      const speed = 38; // ms per character
      const startDelay = 900; // wait for reveal animation
      function type() {
        if (i < fullText.length) {
          twEl.textContent += fullText[i++];
          typingTimer = setTimeout(type, speed);
        }
      }
      typingTimer = setTimeout(type, startDelay);
    }

    // Re-fire pub-card pop-in animations
    const cardDelays = [0.3, 0.55, 0.8, 1.05];
    slide.querySelectorAll('.pub-card').forEach((el, i) => {
      el.style.animation = 'none';
      void el.offsetWidth;
      el.style.animation = `pop-in 350ms ease forwards ${cardDelays[i]}s`;
    });
  }

  // Keyboard
  document.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'ArrowDown') {
      e.preventDefault(); goTo(current + 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault(); goTo(current - 1);
    } else if (e.key === 'Home') {
      e.preventDefault(); goTo(0);
    } else if (e.key === 'End') {
      e.preventDefault(); goTo(TOTAL - 1);
    }
  });

  // Buttons
  prevBtn.addEventListener('click', () => goTo(current - 1));
  nextBtn.addEventListener('click', () => goTo(current + 1));

  // Touch / trackpad swipe
  let touchStartX = 0;
  document.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  document.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 50) goTo(current + (dx < 0 ? 1 : -1));
  }, { passive: true });

  // Mouse wheel (horizontal or vertical)
  let wheelLock = false;
  document.addEventListener('wheel', e => {
    if (wheelLock) return;
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (Math.abs(delta) < 20) return;
    wheelLock = true;
    goTo(current + (delta > 0 ? 1 : -1));
    setTimeout(() => { wheelLock = false; }, 600);
  }, { passive: true });

  // Init
  goTo(0);
})();
