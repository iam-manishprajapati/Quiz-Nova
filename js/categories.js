/**
 * QuizNova - Categories, Daily Challenge & Quiz Configuration Controller
 * Renders the 10 quiz categories, Daily Challenge card, live progress pulse,
 * and handles Exam Mode / Practice Mode quiz configuration.
 */

(function () {
  'use strict';

  const QUIZ_CATEGORIES = [
    {
      name: 'Mathematics',
      slug: 'math',
      description: 'Arithmetic, algebra, geometry, probability, and calculus challenges.',
      icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>'
    },
    {
      name: 'Biology',
      slug: 'biology',
      description: 'Cell biology, genetics, human anatomy, ecology, and physiology.',
      icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>'
    },
    {
      name: 'English',
      slug: 'english',
      description: 'Grammar, vocabulary, literary devices, idioms, and usage.',
      icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>'
    },
    {
      name: 'General Science',
      slug: 'general-science',
      description: 'Earth science, astronomy, natural phenomena, and everyday science.',
      icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line></svg>'
    },
    {
      name: 'General Knowledge',
      slug: 'general-knowledge',
      description: 'World geography, history, landmarks, culture, and global milestones.',
      icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>'
    },
    {
      name: 'Computer Science',
      slug: 'computer-science',
      description: 'Data structures, algorithms, operating systems, networks, and databases.',
      icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect><rect x="9" y="9" width="6" height="6"></rect><line x1="9" y1="1" x2="9" y2="4"></line><line x1="15" y1="1" x2="15" y2="4"></line><line x1="9" y1="20" x2="9" y2="23"></line><line x1="15" y1="20" x2="15" y2="23"></line></svg>'
    },
    {
      name: 'Coding and Programming',
      slug: 'coding-programming',
      description: 'HTML, CSS, JavaScript, Python, Git, REST APIs, and software concepts.',
      icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>'
    },
    {
      name: 'Logical Reasoning',
      slug: 'logical-reasoning',
      description: 'Number series, deduction puzzles, analogies, and analytical logic.',
      icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 4.44-1.04Z"></path><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-4.44-1.04Z"></path></svg>'
    },
    {
      name: 'Physics',
      slug: 'physics',
      description: 'Mechanics, electricity, optics, thermodynamics, and modern physics.',
      icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="2"></circle><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(45 12 12)"></ellipse><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-45 12 12)"></ellipse></svg>'
    },
    {
      name: 'Chemistry',
      slug: 'chemistry',
      description: 'Periodic elements, bonding, stoichiometry, acids & bases, and thermodynamics.',
      icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6"></path><path d="M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3"></path></svg>'
    }
  ];

  window.QUIZ_CATEGORIES = QUIZ_CATEGORIES;

  const gridEl = document.getElementById('categories-grid');
  const configModal = document.getElementById('quiz-config-modal');
  if (!gridEl || !configModal) return;

  const configCategoryTitle = document.getElementById('config-category-title');
  const configCategoryStats = document.getElementById('config-category-stats');
  const configDurationEl = document.getElementById('config-duration-text');
  const configAvailableEl = document.getElementById('config-available-text');
  const configWarningEl = document.getElementById('config-warning');
  const configWarningTextEl = document.getElementById('config-warning-text');
  const configMixedCheckbox = document.getElementById('config-mixed-fallback');
  const configStartBtn = document.getElementById('config-start-btn');
  const configCancelBtn = document.getElementById('config-cancel-btn');
  const configCloseBtn = document.getElementById('config-close-btn');

  const countButtons = configModal.querySelectorAll('[data-config-count]');
  const difficultyButtons = configModal.querySelectorAll('[data-config-difficulty]');
  const modeButtons = configModal.querySelectorAll('[data-config-mode]');

  const configState = {
    category: 'Computer Science',
    count: 5,
    difficulty: 'Easy',
    mode: 'exam',
    allowMixedFallback: false
  };

  function renderDailyAndPulseHub() {
    if (!window.QuizNovaProgress) return;
    const progress = window.QuizNovaProgress.readProgress();
    const levelInfo = window.QuizNovaProgress.getLevelInfo(progress.xp);
    const daily = window.QuizNovaProgress.getDailyChallengeStatus();

    const dailyDateBadge = document.getElementById('daily-date-badge');
    const dailyStatusPill = document.getElementById('daily-status-pill');
    const dailyDescription = document.getElementById('daily-description');
    const dailyStartBtn = document.getElementById('daily-start-btn');

    if (dailyDateBadge) dailyDateBadge.textContent = `Daily Challenge · ${daily.dateKey}`;
    if (daily.record && daily.record.completed) {
      if (dailyStatusPill) {
        dailyStatusPill.className = 'status-pill status-correct';
        dailyStatusPill.textContent = `Completed Today: ${daily.record.score}/${daily.record.total} (${daily.record.percentage}%)`;
      }
      if (dailyDescription) {
        dailyDescription.textContent = 'You already earned today\'s +30 XP Daily Bonus! You can still replay today\'s 5-question challenge for practice.';
      }
      if (dailyStartBtn) dailyStartBtn.textContent = 'Replay Daily Challenge';
    } else {
      if (dailyStatusPill) {
        dailyStatusPill.className = 'answered-pill';
        dailyStatusPill.textContent = '5 Questions · 3 Mins · +30 Bonus XP';
      }
      if (dailyStartBtn) dailyStartBtn.textContent = 'Start Daily Challenge';
    }

    if (dailyStartBtn) {
      dailyStartBtn.onclick = () => {
        const params = new URLSearchParams({
          daily: '1',
          mode: 'exam',
          new: '1'
        });
        window.location.href = `quiz.html?${params.toString()}`;
      };
    }

    const pulseXp = document.getElementById('pulse-xp');
    const pulseStreak = document.getElementById('pulse-streak');
    const pulseQuizzes = document.getElementById('pulse-quizzes');
    const pulseBadges = document.getElementById('pulse-badges');
    const pulseLevel = document.getElementById('pulse-level-badge');

    if (pulseXp) pulseXp.textContent = `${levelInfo.xp} XP`;
    if (pulseStreak) pulseStreak.textContent = `${progress.streak.current} Day${progress.streak.current === 1 ? '' : 's'}`;
    if (pulseQuizzes) pulseQuizzes.textContent = String(progress.stats.totalQuizzes);
    if (pulseBadges) pulseBadges.textContent = `${progress.unlockedBadges.length}/${window.QuizNovaProgress.ACHIEVEMENTS.length}`;
    if (pulseLevel) pulseLevel.textContent = `Level ${levelInfo.level}`;
  }

  function renderCategoryCards() {
    gridEl.innerHTML = '';

    QUIZ_CATEGORIES.forEach((cat) => {
      const counts = getCategoryAvailability(cat.name);

      const card = document.createElement('article');
      card.className = 'glass-card glass-card-interactive category-card';

      const topRow = document.createElement('div');
      topRow.className = 'category-card-top';

      const iconBox = document.createElement('div');
      iconBox.className = 'category-icon';
      iconBox.setAttribute('aria-hidden', 'true');
      iconBox.innerHTML = cat.icon;

      const countPill = document.createElement('span');
      countPill.className = 'category-count-pill';
      countPill.textContent = `${counts.total} Questions`;

      topRow.append(iconBox, countPill);

      const title = document.createElement('h3');
      title.className = 'category-title';
      title.textContent = cat.name;

      const desc = document.createElement('p');
      desc.className = 'category-desc';
      desc.textContent = cat.description;

      const footer = document.createElement('div');
      footer.className = 'category-footer';

      const startBtn = document.createElement('button');
      startBtn.type = 'button';
      startBtn.className = 'btn btn-primary btn-sm';
      startBtn.textContent = 'Configure & Start';
      startBtn.setAttribute('aria-label', `Configure and start ${cat.name} quiz`);
      startBtn.addEventListener('click', () => openConfigModal(cat.name));

      footer.appendChild(startBtn);
      card.append(topRow, title, desc, footer);
      gridEl.appendChild(card);
    });
  }

  function syncConfigModalUI() {
    const counts = getCategoryAvailability(configState.category);
    const matchingCount = counts[configState.difficulty] || 0;
    const durationSeconds = getDurationForCount(configState.count);
    const durationMinutes = Math.round(durationSeconds / 60);

    configCategoryTitle.textContent = configState.category;
    configCategoryStats.textContent = `Easy: ${counts.Easy} · Medium: ${counts.Medium} · Hard: ${counts.Hard} (${counts.total} total)`;
    configDurationEl.textContent =
      configState.mode === 'practice'
        ? 'Untimed (Relaxed Learning)'
        : `${durationMinutes} Minute${durationMinutes === 1 ? '' : 's'} (Auto-Submit)`;
    configAvailableEl.textContent = `${matchingCount} ${configState.difficulty} available`;

    countButtons.forEach((btn) => {
      const val = Number(btn.dataset.configCount);
      const active = val === configState.count;
      btn.classList.toggle('is-selected', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    difficultyButtons.forEach((btn) => {
      const val = btn.dataset.configDifficulty;
      const active = val === configState.difficulty;
      btn.classList.toggle('is-selected', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    modeButtons.forEach((btn) => {
      const val = btn.dataset.configMode;
      const active = val === configState.mode;
      btn.classList.toggle('is-selected', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    const needsMixed = matchingCount < configState.count;
    const canFulfillWithMixed = counts.total >= configState.count;

    if (!canFulfillWithMixed) {
      configWarningEl.hidden = false;
      configMixedCheckbox.closest('label').hidden = true;
      configWarningTextEl.textContent = `${configState.category} only has ${counts.total} total questions, which is fewer than ${configState.count}.`;
      configStartBtn.disabled = true;
      configStartBtn.textContent = 'Not Enough Questions';
    } else if (needsMixed) {
      configWarningEl.hidden = false;
      configMixedCheckbox.closest('label').hidden = false;
      configWarningTextEl.textContent = `${configState.category} has ${matchingCount} ${configState.difficulty} questions (${counts.total} total). Choose 5 questions for strict ${configState.difficulty} mode, or include other difficulties below.`;
      configStartBtn.disabled = !configState.allowMixedFallback;
      configStartBtn.textContent = configState.allowMixedFallback
        ? `Start ${configState.mode === 'practice' ? 'Practice' : 'Exam'} (${configState.count} Mixed)`
        : 'Select 5 or Allow Mixed';
    } else {
      configWarningEl.hidden = true;
      configStartBtn.disabled = false;
      configStartBtn.textContent = `Start ${configState.mode === 'practice' ? 'Practice' : 'Exam'} (${configState.count} Questions)`;
    }
  }

  function openConfigModal(categoryName) {
    configState.category = categoryName;
    configState.count = 5;
    configState.difficulty = 'Easy';
    configState.mode = 'exam';
    configState.allowMixedFallback = false;
    configMixedCheckbox.checked = false;

    syncConfigModalUI();
    configModal.hidden = false;
    configStartBtn.focus();
  }

  function closeConfigModal() {
    configModal.hidden = true;
  }

  countButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      configState.count = Number(btn.dataset.configCount);
      syncConfigModalUI();
    });
  });

  difficultyButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      configState.difficulty = btn.dataset.configDifficulty;
      syncConfigModalUI();
    });
  });

  modeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      configState.mode = btn.dataset.configMode;
      syncConfigModalUI();
    });
  });

  configMixedCheckbox.addEventListener('change', () => {
    configState.allowMixedFallback = configMixedCheckbox.checked;
    syncConfigModalUI();
  });

  configStartBtn.addEventListener('click', () => {
    if (configStartBtn.disabled) return;

    const payload = {
      category: configState.category,
      difficulty: configState.difficulty,
      count: configState.count,
      mode: configState.mode,
      allowMixedFallback: configState.allowMixedFallback
    };

    try {
      sessionStorage.setItem(QUIZ_CONFIG.pendingConfigKey, JSON.stringify(payload));
    } catch (error) {
      // Fallback relies on URL parameters
    }

    const params = new URLSearchParams({
      category: payload.category,
      difficulty: payload.difficulty,
      count: String(payload.count),
      mode: payload.mode,
      mixed: payload.allowMixedFallback ? '1' : '0',
      new: '1'
    });
    window.location.href = `quiz.html?${params.toString()}`;
  });

  configCancelBtn.addEventListener('click', closeConfigModal);
  configCloseBtn.addEventListener('click', closeConfigModal);
  configModal.addEventListener('click', (event) => {
    if (event.target === configModal) closeConfigModal();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !configModal.hidden) {
      closeConfigModal();
    }
  });

  const heroQuickStartBtn = document.getElementById('hero-configure-btn');
  if (heroQuickStartBtn) {
    heroQuickStartBtn.addEventListener('click', () => openConfigModal('Computer Science'));
  }

  renderDailyAndPulseHub();
  renderCategoryCards();
})();
