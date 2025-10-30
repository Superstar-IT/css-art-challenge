// Minimal JS sprinkles: toggle storm mode and pause animations
// Focus remains on CSS artwork.

(function () {
  const stage = document.getElementById('stage');
  const stormBtn = document.getElementById('stormToggle');
  const themeBtn = document.getElementById('themeToggle');
  const spiderBtn = document.getElementById('spiderToggle');
  const pauseBtn = document.getElementById('pauseToggle');
  const colorInput = document.getElementById('accentPicker');
  const palette = document.getElementById('themePalette');

  if (!stage || !stormBtn || !pauseBtn) return;

  function toggleStorm() {
    const isStorm = stage.classList.toggle('storm');
    stormBtn.setAttribute('aria-pressed', String(isStorm));
  }

  function togglePause() {
    const isPaused = stage.classList.toggle('paused');
    pauseBtn.setAttribute('aria-pressed', String(isPaused));
  }

  stormBtn.addEventListener('click', toggleStorm);
  pauseBtn.addEventListener('click', togglePause);

  // Theme toggle
  if (themeBtn) {
    themeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const expanded = palette && palette.hasAttribute('hidden') ? false : true;
      if (palette) {
        if (expanded) {
          palette.setAttribute('hidden', '');
          themeBtn.setAttribute('aria-expanded', 'false');
        } else {
          palette.removeAttribute('hidden');
          themeBtn.setAttribute('aria-expanded', 'true');
        }
      }
    });
  }

  // Spider summon
  if (spiderBtn) {
    spiderBtn.addEventListener('click', () => {
      // retrigger drop animation
      stage.classList.remove('spider-active');
      // force reflow to restart animation
      void stage.offsetWidth;
      stage.classList.add('spider-active');
      spiderBtn.setAttribute('aria-pressed', 'true');
      setTimeout(() => spiderBtn.setAttribute('aria-pressed', 'false'), 3500);
    });
  }

  // Pumpkin click also summons spider and shooting star
  const pumpkin = document.querySelector('.pumpkin');
  const shootingStar = document.querySelector('.shooting-star');
  if (pumpkin && shootingStar) {
    pumpkin.addEventListener('click', () => {
      stage.classList.remove('spider-active');
      void stage.offsetWidth;
      stage.classList.add('spider-active');

      shootingStar.classList.remove('active');
      void shootingStar.offsetWidth;
      shootingStar.classList.add('active');
    });
  }

  // Color picker: updates accent variables
  function setAccent(colorHex) {
    if (!/^#([0-9a-fA-F]{6})$/.test(colorHex)) return;
    const lighter = lightenHex(colorHex, 0.35);
    stage.style.setProperty('--accent', colorHex);
    stage.style.setProperty('--accent-2', lighter);
  }

  function lightenHex(hex, amount) {
    const n = parseInt(hex.slice(1), 16);
    let r = (n >> 16) & 0xff, g = (n >> 8) & 0xff, b = n & 0xff;
    r = Math.min(255, Math.round(r + (255 - r) * amount));
    g = Math.min(255, Math.round(g + (255 - g) * amount));
    b = Math.min(255, Math.round(b + (255 - b) * amount));
    return '#' + [r, g, b].map(v => v.toString(16).padStart(2, '0')).join('');
  }

  if (colorInput) {
    // keep but hidden; still initialize accent vars
    setAccent(colorInput.value);
  }

  // Palette interactions
  function setPumpkinBase(hex) {
    if (!/^#([0-9a-fA-F]{6})$/.test(hex)) return;
    const dark1 = darkenHex(hex, 0.3);
    const dark2 = darkenHex(hex, 0.55);
    stage.style.setProperty('--pumpkin', hex);
    stage.style.setProperty('--pumpkin-dark', dark1);
    stage.style.setProperty('--pumpkin-shadow', dark2);
  }

  function darkenHex(hex, amount) {
    const n = parseInt(hex.slice(1), 16);
    let r = (n >> 16) & 0xff, g = (n >> 8) & 0xff, b = n & 0xff;
    r = Math.max(0, Math.round(r * (1 - amount)));
    g = Math.max(0, Math.round(g * (1 - amount)));
    b = Math.max(0, Math.round(b * (1 - amount)));
    return '#' + [r, g, b].map(v => v.toString(16).padStart(2, '0')).join('');
  }

  if (palette) {
    palette.addEventListener('click', (e) => {
      const target = e.target;
      if (!(target && target.classList && target.classList.contains('swatch'))) return;
      const chosen = target.getAttribute('data-color');
      setPumpkinBase(chosen);
      // update checked state
      [...palette.querySelectorAll('.swatch')].forEach(b => b.setAttribute('aria-checked', String(b === target)));
      // close palette after selection
      palette.setAttribute('hidden', '');
      themeBtn && themeBtn.setAttribute('aria-expanded', 'false');
    });
  }

  // Close palette on outside click or Escape
  document.addEventListener('click', (e) => {
    if (!palette || palette.hasAttribute('hidden')) return;
    if (palette.contains(e.target) || e.target === themeBtn) return;
    palette.setAttribute('hidden', '');
    themeBtn && themeBtn.setAttribute('aria-expanded', 'false');
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && palette && !palette.hasAttribute('hidden')) {
      palette.setAttribute('hidden', '');
      themeBtn && themeBtn.setAttribute('aria-expanded', 'false');
    }
  });
})();


