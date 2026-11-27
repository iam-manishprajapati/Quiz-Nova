/**
 * QuizNova - Theme & Accessibility Manager
 * Manages 6 user-selectable themes, font-size scaling, high-contrast mode,
 * reduced-motion preference, and shared mobile menu toggle across all pages.
 */

(function () {
  'use strict';

  const THEME_STORAGE_KEY = 'quiznova_theme_v1';
  const A11Y_STORAGE_KEY = 'quiznova_a11y_v1';
  const DEFAULT_THEME = 'dark';

  const THEMES = [
    { id: 'light', name: 'Light', subtitle: 'Crisp frosted glass', swatch: 'linear-gradient(135deg, #f8fafc 0%, #6366f1 100%)' },
    { id: 'dark', name: 'Dark', subtitle: 'Midnight slate', swatch: 'linear-gradient(135deg, #070b19 0%, #3b82f6 100%)' },
    { id: 'purple', name: 'Purple', subtitle: 'Royal amethyst', swatch: 'linear-gradient(135deg, #1b0f3a 0%, #ec4899 100%)' },
    { id: 'blue', name: 'Blue', subtitle: 'Deep ocean', swatch: 'linear-gradient(135deg, #041226 0%, #38bdf8 100%)' },
    { id: 'green', name: 'Green', subtitle: 'Emerald forest', swatch: 'linear-gradient(135deg, #041712 0%, #10b981 100%)' },
    { id: 'sunset', name: 'Sunset', subtitle: 'Warm twilight', swatch: 'linear-gradient(135deg, #2d1024 0%, #f97316 100%)' }
  ];

  const FONT_SCALES = [
    { id: 'small', label: 'Small', hint: '90%' },
    { id: 'normal', label: 'Normal', hint: '100%' },
    { id: 'large', label: 'Large', hint: '112%' },
    { id: 'xl', label: 'XL', hint: '125%' }
  ];

  const VALID_THEME_IDS = new Set(THEMES.map((t) => t.id));
  const VALID_SCALES = new Set(FONT_SCALES.map((s) => s.id));

  function getSavedTheme() {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      return saved && VALID_THEME_IDS.has(saved) ? saved : DEFAULT_THEME;
    } catch (error) {
      return DEFAULT_THEME;
    }
  }

  function getSavedA11y() {
    const defaults = { fontScale: 'normal', highContrast: false, reducedMotion: false };
    try {
      const raw = localStorage.getItem(A11Y_STORAGE_KEY);
      if (!raw) return defaults;
      const parsed = JSON.parse(raw);
      return {
        fontScale: VALID_SCALES.has(parsed.fontScale) ? parsed.fontScale : 'normal',
        highContrast: Boolean(parsed.highContrast),
        reducedMotion: Boolean(parsed.reducedMotion)
      };
    } catch (error) {
      return defaults;
    }
  }

  function applyTheme(themeId) {
    const validId = VALID_THEME_IDS.has(themeId) ? themeId : DEFAULT_THEME;
    document.documentElement.setAttribute('data-theme', validId);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, validId);
    } catch (error) {
      // Ignore storage errors
    }
    syncThemeControls(validId);
  }

  function applyA11y(prefs) {
    const root = document.documentElement;
    const next = {
      fontScale: VALID_SCALES.has(prefs.fontScale) ? prefs.fontScale : 'normal',
      highContrast: Boolean(prefs.highContrast),
      reducedMotion: Boolean(prefs.reducedMotion)
    };
    root.setAttribute('data-font-scale', next.fontScale);
    root.setAttribute('data-contrast', next.highContrast ? 'high' : 'normal');
    root.setAttribute('data-motion', next.reducedMotion ? 'reduce' : 'normal');

    try {
      localStorage.setItem(A11Y_STORAGE_KEY, JSON.stringify(next));
    } catch (error) {
      // Ignore storage errors
    }
    syncA11yControls(next);
  }

  function syncThemeControls(activeId) {
    const activeTheme = THEMES.find((t) => t.id === activeId) || THEMES[1];
    const labelEl = document.querySelector('#theme-trigger-label');
    if (labelEl) labelEl.textContent = activeTheme.name;

    document.querySelectorAll('.theme-swatch-btn').forEach((btn) => {
      const isSelected = btn.dataset.themeId === activeId;
      btn.classList.toggle('is-active', isSelected);
      btn.setAttribute('aria-pressed', String(isSelected));
      const checkEl = btn.querySelector('.theme-active-check');
      if (checkEl) checkEl.textContent = isSelected ? '✓' : '';
    });
  }

  function syncA11yControls(prefs) {
    document.querySelectorAll('[data-font-scale-btn]').forEach((btn) => {
      const active = btn.dataset.fontScaleBtn === prefs.fontScale;
      btn.classList.toggle('is-selected', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    const hcCheckbox = document.getElementById('a11y-high-contrast');
    if (hcCheckbox) hcCheckbox.checked = prefs.highContrast;

    const rmCheckbox = document.getElementById('a11y-reduced-motion');
    if (rmCheckbox) rmCheckbox.checked = prefs.reducedMotion;
  }

  function createThemeAndA11yModal() {
    if (document.getElementById('theme-modal')) return;

    const backdrop = document.createElement('div');
    backdrop.id = 'theme-modal';
    backdrop.className = 'modal-backdrop';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-labelledby', 'theme-modal-title');
    backdrop.hidden = true;

    const card = document.createElement('div');
    card.className = 'modal-card';

    const header = document.createElement('div');
    header.className = 'modal-header';

    const titleWrap = document.createElement('div');
    const title = document.createElement('h2');
    title.id = 'theme-modal-title';
    title.textContent = 'Theme & Accessibility';

    const subtitle = document.createElement('p');
    subtitle.className = 'modal-subtitle';
    subtitle.style.marginBottom = '0';
    subtitle.textContent = 'Customize colors, text size, contrast, and motion across all pages.';
    titleWrap.append(title, subtitle);

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'modal-close-btn';
    closeBtn.setAttribute('aria-label', 'Close theme and accessibility settings');
    closeBtn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>';

    header.append(titleWrap, closeBtn);

    // Theme Grid
    const themeLabel = document.createElement('span');
    themeLabel.className = 'config-label';
    themeLabel.style.marginTop = '1rem';
    themeLabel.textContent = 'Color Theme';

    const grid = document.createElement('div');
    grid.className = 'theme-grid';

    THEMES.forEach((theme) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'theme-swatch-btn';
      btn.dataset.themeId = theme.id;
      btn.setAttribute('aria-label', `Select ${theme.name} theme`);

      const preview = document.createElement('span');
      preview.className = 'swatch-preview';
      preview.style.background = theme.swatch;
      preview.setAttribute('aria-hidden', 'true');

      const meta = document.createElement('span');
      meta.className = 'theme-meta';
      const nameEl = document.createElement('strong');
      nameEl.textContent = theme.name;
      const subEl = document.createElement('span');
      subEl.textContent = theme.subtitle;
      meta.append(nameEl, subEl);

      const check = document.createElement('span');
      check.className = 'theme-active-check';
      check.setAttribute('aria-hidden', 'true');

      btn.append(preview, meta, check);
      btn.addEventListener('click', () => applyTheme(theme.id));
      grid.appendChild(btn);
    });

    // Font Size Controls
    const a11ySection = document.createElement('div');
    a11ySection.className = 'a11y-section';

    const fontLabel = document.createElement('span');
    fontLabel.className = 'config-label';
    fontLabel.textContent = 'Text Size';

    const fontGroup = document.createElement('div');
    fontGroup.className = 'font-scale-grid';
    fontGroup.setAttribute('role', 'group');
    fontGroup.setAttribute('aria-label', 'Font size controls');

    FONT_SCALES.forEach((scale) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'seg-btn';
      btn.dataset.fontScaleBtn = scale.id;
      btn.innerHTML = `${scale.label}<small>${scale.hint}</small>`;
      btn.addEventListener('click', () => {
        const current = getSavedA11y();
        applyA11y({ ...current, fontScale: scale.id });
      });
      fontGroup.appendChild(btn);
    });

    // High Contrast & Reduced Motion Toggles
    const togglesWrap = document.createElement('div');
    togglesWrap.className = 'a11y-toggles';

    togglesWrap.innerHTML = `
      <label class="a11y-toggle-row">
        <span>
          <strong>High-Contrast Mode</strong>
          <small>Boosts borders, text contrast, and focus rings</small>
        </span>
        <input id="a11y-high-contrast" type="checkbox">
      </label>
      <label class="a11y-toggle-row">
        <span>
          <strong>Reduced Motion</strong>
          <small>Minimizes animations and transitions</small>
        </span>
        <input id="a11y-reduced-motion" type="checkbox">
      </label>
    `;

    a11ySection.append(fontLabel, fontGroup, togglesWrap);

    const footerActions = document.createElement('div');
    footerActions.className = 'modal-actions';
    const doneBtn = document.createElement('button');
    doneBtn.type = 'button';
    doneBtn.className = 'btn btn-primary btn-sm';
    doneBtn.textContent = 'Done';
    footerActions.appendChild(doneBtn);

    card.append(header, themeLabel, grid, a11ySection, footerActions);
    backdrop.appendChild(card);
    document.body.appendChild(backdrop);

    document.getElementById('a11y-high-contrast').addEventListener('change', (e) => {
      const current = getSavedA11y();
      applyA11y({ ...current, highContrast: e.target.checked });
    });

    document.getElementById('a11y-reduced-motion').addEventListener('change', (e) => {
      const current = getSavedA11y();
      applyA11y({ ...current, reducedMotion: e.target.checked });
    });

    function closeModal() {
      backdrop.hidden = true;
      const trigger = document.getElementById('theme-toggle-btn');
      if (trigger) trigger.focus();
    }

    closeBtn.addEventListener('click', closeModal);
    doneBtn.addEventListener('click', closeModal);
    backdrop.addEventListener('click', (event) => {
      if (event.target === backdrop) closeModal();
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !backdrop.hidden) {
        closeModal();
      }
    });
  }

  function initUI() {
    const activeTheme = getSavedTheme();
    const activeA11y = getSavedA11y();

    document.documentElement.setAttribute('data-theme', activeTheme);
    createThemeAndA11yModal();
    syncThemeControls(activeTheme);
    applyA11y(activeA11y);

    const triggerBtn = document.getElementById('theme-toggle-btn');
    const modal = document.getElementById('theme-modal');
    if (triggerBtn && modal) {
      triggerBtn.addEventListener('click', () => {
        modal.hidden = false;
        const activeSwatch = modal.querySelector('.theme-swatch-btn.is-active') || modal.querySelector('.theme-swatch-btn');
        if (activeSwatch) activeSwatch.focus();
      });
    }

    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.getElementById('primary-nav');
    if (navToggle && navLinks) {
      navToggle.addEventListener('click', () => {
        const expanded = navToggle.getAttribute('aria-expanded') === 'true';
        navToggle.setAttribute('aria-expanded', String(!expanded));
        navLinks.classList.toggle('is-open');
      });
    }
  }

  window.QuizNovaTheme = {
    applyTheme,
    getSavedTheme,
    applyA11y,
    getSavedA11y,
    THEMES
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initUI);
  } else {
    initUI();
  }
})();
