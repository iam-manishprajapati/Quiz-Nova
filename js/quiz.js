/**
 * QuizNova - Quiz Controller
 * Supports Exam Mode (countdown + auto-submit), Practice Mode (relaxed timer +
 * instant explanation feedback), Daily Challenge, and Topic Revision quizzes.
 */

(function () {
  'use strict';

  const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

  const quizWorkspace = document.getElementById('quiz-workspace');
  const quizErrorCard = document.getElementById('quiz-error-card');
  const quizErrorTitle = document.getElementById('quiz-error-title');
  const quizErrorMessage = document.getElementById('quiz-error-message');
  const quizFallbackBtn = document.getElementById('quiz-fallback-btn');

  const quizCategoryBadge = document.getElementById('quiz-category-badge');
  const quizDifficultyBadge = document.getElementById('quiz-difficulty-badge');
  const quizModeBadge = document.getElementById('quiz-mode-badge');
  const questionCounterEl = document.getElementById('question-counter');
  const answeredCounterEl = document.getElementById('answered-counter');
  const timerBadgeEl = document.getElementById('timer-badge');
  const timerDisplayEl = document.getElementById('timer-display');
  const progressTrackEl = document.querySelector('.progress-track');
  const progressFillEl = document.getElementById('progress-fill');
  const paletteEl = document.getElementById('question-palette');

  const topicEl = document.getElementById('question-topic');
  const questionTextEl = document.getElementById('question-text');
  const optionsListEl = document.getElementById('options-list');
  const practiceFeedbackEl = document.getElementById('practice-feedback');
  const practiceFeedbackTitleEl = document.getElementById('practice-feedback-title');
  const practiceFeedbackBodyEl = document.getElementById('practice-feedback-body');

  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');
  const submitBtn = document.getElementById('submit-btn');

  const confirmModal = document.getElementById('confirm-modal');
  const modalAnsweredEl = document.getElementById('modal-answered');
  const modalUnansweredEl = document.getElementById('modal-unanswered');
  const cancelSubmitBtn = document.getElementById('cancel-submit-btn');
  const confirmSubmitBtn = document.getElementById('confirm-submit-btn');

  let state = null;
  let timerIntervalId = null;
  let isSubmitting = false;

  function readSession(key) {
    try {
      const raw = sessionStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch (error) {
      return null;
    }
  }

  function writeSession(key, value) {
    try {
      sessionStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      // Ignore storage errors
    }
  }

  function resolveRequestedConfig() {
    const params = new URLSearchParams(window.location.search);
    const pending = readSession(QUIZ_CONFIG.pendingConfigKey);

    const isDaily = params.get('daily') === '1';
    const rawTopics = params.get('topics') || params.get('topic') || '';
    const topics = rawTopics
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const category = params.get('category') || (pending && pending.category) || 'Computer Science';
    const rawDifficulty = params.get('difficulty') || (pending && pending.difficulty) || 'Easy';
    const difficulty = ['Easy', 'Medium', 'Hard'].includes(rawDifficulty) ? rawDifficulty : 'Easy';

    const rawCount = Number(params.get('count') || (pending && pending.count) || 5);
    const count = [5, 10, 15].includes(rawCount) ? rawCount : 5;

    const rawMode = params.get('mode') || (pending && pending.mode) || 'exam';
    const mode = rawMode === 'practice' ? 'practice' : 'exam';

    const mixedParam = params.get('mixed');
    const allowMixedFallback =
      mixedParam !== null
        ? mixedParam === '1'
        : Boolean(pending && pending.allowMixedFallback);

    return {
      isDaily,
      topics,
      category,
      difficulty,
      count,
      mode,
      allowMixedFallback,
      forceNew: params.get('new') === '1'
    };
  }

  function isValidActiveState(candidate) {
    return (
      candidate &&
      !candidate.submitted &&
      Array.isArray(candidate.questions) &&
      candidate.questions.length > 0 &&
      typeof candidate.currentIndex === 'number' &&
      candidate.currentIndex >= 0 &&
      candidate.currentIndex < candidate.questions.length &&
      Array.isArray(candidate.answers) &&
      candidate.answers.length === candidate.questions.length &&
      typeof candidate.startTime === 'number'
    );
  }

  function showConfigurationError(config, selectionResult) {
    quizWorkspace.hidden = true;
    quizErrorCard.hidden = false;

    quizErrorTitle.textContent = 'Invalid or Unavailable Quiz Configuration';
    quizErrorMessage.textContent = selectionResult.message;

    if (selectionResult.totalCategoryCount >= config.count) {
      quizFallbackBtn.hidden = false;
      quizFallbackBtn.textContent = `Start ${config.count} Mixed-Difficulty Questions`;
      quizFallbackBtn.onclick = () => {
        const params = new URLSearchParams({
          category: config.category,
          difficulty: config.difficulty,
          count: String(config.count),
          mode: config.mode,
          mixed: '1',
          new: '1'
        });
        window.location.href = `quiz.html?${params.toString()}`;
      };
    } else if (selectionResult.availableCount > 0) {
      quizFallbackBtn.hidden = false;
      quizFallbackBtn.textContent = 'Start 5-Question Quiz Instead';
      quizFallbackBtn.onclick = () => {
        const params = new URLSearchParams({
          category: config.category,
          difficulty: config.difficulty,
          count: '5',
          mode: config.mode,
          mixed: '0',
          new: '1'
        });
        window.location.href = `quiz.html?${params.toString()}`;
      };
    } else {
      quizFallbackBtn.hidden = true;
    }
  }

  function initSession() {
    const config = resolveRequestedConfig();

    if (!config.forceNew) {
      const saved = readSession(QUIZ_CONFIG.storageKey);
      if (isValidActiveState(saved)) {
        state = saved;
        return true;
      }
    }

    try {
      sessionStorage.removeItem(QUIZ_CONFIG.storageKey);
      if (config.forceNew) {
        window.history.replaceState({}, '', window.location.pathname);
      }
    } catch (error) {
      // Safe fallback for file:// URLs
    }

    const todayKey = window.QuizNovaProgress ? window.QuizNovaProgress.getLocalDateKey() : new Date().toISOString().slice(0, 10);
    let selection;
    let resolvedCategory = config.category;
    let isRevision = false;

    if (config.isDaily) {
      selection = selectDailyChallengeQuestions(todayKey);
      resolvedCategory = selection.categoryLabel;
    } else if (config.topics.length > 0) {
      isRevision = true;
      selection = selectTopicRevisionQuestions({
        topics: config.topics,
        category: new URLSearchParams(window.location.search).get('category') || '',
        maxCount: 5
      });
      if (selection.ok) {
        resolvedCategory = selection.categoryLabel;
      }
    } else {
      selection = selectRandomQuestions({
        category: config.category,
        difficulty: config.difficulty,
        count: config.count,
        allowMixedFallback: config.allowMixedFallback
      });
    }

    if (!selection.ok) {
      showConfigurationError(config, selection);
      return false;
    }

    const durationSeconds = config.mode === 'practice' ? 0 : getDurationForCount(selection.questions.length);
    const now = Date.now();

    state = {
      category: resolvedCategory,
      requestedDifficulty: config.difficulty,
      difficultyLabel: selection.difficultyLabel,
      mode: config.mode,
      isDailyChallenge: config.isDaily,
      dailyDateKey: config.isDaily ? todayKey : null,
      isRevision,
      revisionTopics: config.topics,
      questions: selection.questions,
      answers: new Array(selection.questions.length).fill(null),
      currentIndex: 0,
      durationSeconds,
      startTime: now,
      endTime: config.mode === 'practice' ? null : now + durationSeconds * 1000,
      submitted: false
    };

    writeSession(QUIZ_CONFIG.storageKey, state);
    return true;
  }

  function getAnsweredCount() {
    return state.answers.filter((answer) => answer !== null).length;
  }

  function formatTime(totalSeconds) {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  function updateTimer() {
    if (isSubmitting || !state) return;

    if (state.mode === 'practice') {
      const elapsedSeconds = Math.max(0, Math.floor((Date.now() - state.startTime) / 1000));
      timerDisplayEl.textContent = `Elapsed ${formatTime(elapsedSeconds)}`;
      timerBadgeEl.classList.remove('is-warning', 'is-danger');
      return;
    }

    const remainingMs = state.endTime - Date.now();
    const remainingSeconds = Math.max(0, Math.ceil(remainingMs / 1000));

    timerDisplayEl.textContent = formatTime(remainingSeconds);

    timerBadgeEl.classList.remove('is-warning', 'is-danger');
    if (remainingSeconds <= 25) {
      timerBadgeEl.classList.add('is-danger');
    } else if (remainingSeconds <= 60) {
      timerBadgeEl.classList.add('is-warning');
    }

    if (remainingSeconds <= 0) {
      clearInterval(timerIntervalId);
      submitQuiz(true);
    }
  }

  function renderPalette() {
    paletteEl.innerHTML = '';

    state.questions.forEach((_, index) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'palette-btn';
      btn.textContent = String(index + 1);
      btn.setAttribute('aria-label', `Go to question ${index + 1}`);

      if (state.answers[index] !== null) {
        btn.classList.add('is-answered');
      }
      if (index === state.currentIndex) {
        btn.classList.add('is-current');
        btn.setAttribute('aria-current', 'step');
      }

      btn.addEventListener('click', () => goToQuestion(index));
      paletteEl.appendChild(btn);
    });
  }

  function renderQuestion() {
    const total = state.questions.length;
    const currentQuestion = state.questions[state.currentIndex];
    const selectedAnswer = state.answers[state.currentIndex];
    const answeredCount = getAnsweredCount();
    const stepNumber = state.currentIndex + 1;
    const isPractice = state.mode === 'practice';
    const isPracticeRevealed = isPractice && selectedAnswer !== null;

    quizCategoryBadge.textContent = state.category;
    quizDifficultyBadge.textContent = state.difficultyLabel;
    if (quizModeBadge) {
      quizModeBadge.textContent = state.isDailyChallenge
        ? 'Daily Challenge'
        : isPractice
          ? 'Practice Mode'
          : 'Exam Mode';
    }

    submitBtn.textContent = isPractice ? 'Finish Practice' : 'Submit Quiz';

    questionCounterEl.textContent = `Question ${stepNumber} of ${total}`;
    answeredCounterEl.textContent = `${answeredCount} / ${total} Answered`;

    const progressPercent = (stepNumber / total) * 100;
    progressFillEl.style.width = `${progressPercent}%`;
    progressTrackEl.setAttribute('aria-valuemax', String(total));
    progressTrackEl.setAttribute('aria-valuenow', String(stepNumber));

    topicEl.textContent = `${currentQuestion.category} · ${currentQuestion.topic} · ${currentQuestion.difficulty}`;
    questionTextEl.textContent = currentQuestion.question;

    optionsListEl.innerHTML = '';
    currentQuestion.options.forEach((optionText, optionIndex) => {
      const isSelected = selectedAnswer === optionText;
      const isCorrectOpt = optionText === currentQuestion.correctAnswer;

      const optionBtn = document.createElement('button');
      optionBtn.type = 'button';
      let cls = 'option-btn';
      if (isSelected) cls += ' is-selected';
      if (isPracticeRevealed) {
        if (isCorrectOpt) cls += ' is-correct-reveal';
        else if (isSelected) cls += ' is-wrong-reveal';
      }

      optionBtn.className = cls;
      optionBtn.setAttribute('role', 'radio');
      optionBtn.setAttribute('aria-checked', String(isSelected));
      optionBtn.setAttribute('aria-label', `Option ${OPTION_LETTERS[optionIndex]}: ${optionText}`);
      if (isPracticeRevealed) {
        optionBtn.disabled = true;
      }

      const letterSpan = document.createElement('span');
      letterSpan.className = 'option-letter';
      letterSpan.textContent = OPTION_LETTERS[optionIndex];

      const labelSpan = document.createElement('span');
      labelSpan.className = 'option-label';
      labelSpan.textContent = optionText;

      const checkSpan = document.createElement('span');
      checkSpan.className = 'option-check';
      checkSpan.setAttribute('aria-hidden', 'true');
      checkSpan.innerHTML = isSelected
        ? '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>'
        : '';

      optionBtn.append(letterSpan, labelSpan, checkSpan);
      optionBtn.addEventListener('click', () => selectOption(optionText));
      optionsListEl.appendChild(optionBtn);
    });

    // Show immediate explanation in Practice Mode once answered
    if (practiceFeedbackEl) {
      if (isPracticeRevealed) {
        const correct = selectedAnswer === currentQuestion.correctAnswer;
        practiceFeedbackEl.hidden = false;
        practiceFeedbackEl.className = `practice-feedback ${correct ? 'is-correct' : 'is-wrong'}`;
        practiceFeedbackTitleEl.textContent = correct
          ? 'Correct!'
          : `Incorrect — Correct Answer: ${currentQuestion.correctAnswer}`;
        practiceFeedbackBodyEl.textContent = currentQuestion.explanation;
      } else {
        practiceFeedbackEl.hidden = true;
      }
    }

    prevBtn.disabled = state.currentIndex === 0;
    nextBtn.disabled = state.currentIndex === total - 1;

    renderPalette();
  }

  function selectOption(optionText) {
    if (state.mode === 'practice' && state.answers[state.currentIndex] !== null) {
      return;
    }
    state.answers[state.currentIndex] = optionText;
    writeSession(QUIZ_CONFIG.storageKey, state);
    renderQuestion();
  }

  function goToQuestion(index) {
    if (index < 0 || index >= state.questions.length) return;
    state.currentIndex = index;
    writeSession(QUIZ_CONFIG.storageKey, state);
    renderQuestion();
  }

  function openConfirmModal() {
    const total = state.questions.length;
    const answered = getAnsweredCount();
    modalAnsweredEl.textContent = String(answered);
    modalUnansweredEl.textContent = String(total - answered);
    confirmModal.hidden = false;
    confirmSubmitBtn.focus();
  }

  function closeConfirmModal() {
    confirmModal.hidden = true;
    submitBtn.focus();
  }

  function submitQuiz(autoSubmitted) {
    if (isSubmitting || !state) return;
    isSubmitting = true;

    clearInterval(timerIntervalId);
    confirmModal.hidden = true;

    state.submitted = true;
    writeSession(QUIZ_CONFIG.storageKey, state);

    const elapsedSeconds = Math.max(1, Math.round((Date.now() - state.startTime) / 1000));
    const timeSpentSeconds =
      state.mode === 'practice'
        ? elapsedSeconds
        : autoSubmitted
          ? state.durationSeconds
          : Math.min(state.durationSeconds, elapsedSeconds);

    const attemptId = `att_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

    writeSession(QUIZ_CONFIG.resultKey, {
      attemptId,
      category: state.category,
      requestedDifficulty: state.requestedDifficulty,
      difficultyLabel: state.difficultyLabel,
      mode: state.mode,
      isDailyChallenge: Boolean(state.isDailyChallenge),
      dailyDateKey: state.dailyDateKey || null,
      isRevision: Boolean(state.isRevision),
      revisionTopics: state.revisionTopics || [],
      questions: state.questions,
      answers: state.answers,
      autoSubmitted: Boolean(autoSubmitted),
      durationSeconds: state.durationSeconds,
      timeSpentSeconds,
      submittedAt: Date.now()
    });

    window.location.href = 'result.html';
  }

  prevBtn.addEventListener('click', () => goToQuestion(state.currentIndex - 1));
  nextBtn.addEventListener('click', () => goToQuestion(state.currentIndex + 1));
  submitBtn.addEventListener('click', openConfirmModal);
  cancelSubmitBtn.addEventListener('click', closeConfirmModal);
  confirmSubmitBtn.addEventListener('click', () => submitQuiz(false));

  confirmModal.addEventListener('click', (event) => {
    if (event.target === confirmModal) closeConfirmModal();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !confirmModal.hidden) {
      closeConfirmModal();
      return;
    }
    if (!state || !confirmModal.hidden || quizWorkspace.hidden) return;

    const themeModal = document.getElementById('theme-modal');
    if (themeModal && !themeModal.hidden) return;

    if (event.key === 'ArrowLeft' && state.currentIndex > 0) {
      goToQuestion(state.currentIndex - 1);
    } else if (event.key === 'ArrowRight' && state.currentIndex < state.questions.length - 1) {
      goToQuestion(state.currentIndex + 1);
    } else if (['1', '2', '3', '4'].includes(event.key)) {
      const idx = Number(event.key) - 1;
      const opt = state.questions[state.currentIndex].options[idx];
      if (opt !== undefined) selectOption(opt);
    }
  });

  if (initSession()) {
    quizWorkspace.hidden = false;
    quizErrorCard.hidden = true;
    renderQuestion();
    updateTimer();
    timerIntervalId = setInterval(updateTimer, 500);
  }
})();
