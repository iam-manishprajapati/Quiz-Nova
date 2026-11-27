/**
 * QuizNova - Result, Smart Weakness Analyzer & Learn from Mistakes Controller
 * Evaluates attempt results, records deduplicated XP/streaks/badges,
 * identifies strong & weak topics, recommends revision quizzes, and renders
 * interactive mistake-focused answer review.
 */

(function () {
  'use strict';

  const OPTION_LETTERS = ['A', 'B', 'C', 'D'];
  const RING_CIRCUMFERENCE = 2 * Math.PI * 68;

  const emptyResultCard = document.getElementById('empty-result-card');
  const resultCard = document.getElementById('result-card');
  const timeoutNote = document.getElementById('timeout-note');

  const resultCategoryBadge = document.getElementById('result-category-badge');
  const resultDifficultyBadge = document.getElementById('result-difficulty-badge');
  const resultModeBadge = document.getElementById('result-mode-badge');
  const xpAwardStrip = document.getElementById('xp-award-strip');

  const scoreRingProgress = document.getElementById('score-ring-progress');
  const scorePercentEl = document.getElementById('score-percent');
  const scoreFractionEl = document.getElementById('score-fraction');
  const performanceTitleEl = document.getElementById('performance-title');
  const performanceMessageEl = document.getElementById('performance-message');

  const metricTotalEl = document.getElementById('metric-total');
  const metricCorrectEl = document.getElementById('metric-correct');
  const metricIncorrectEl = document.getElementById('metric-incorrect');
  const metricUnansweredEl = document.getElementById('metric-unanswered');
  const metricTimeEl = document.getElementById('metric-time-taken');

  const weaknessAnalyzerCard = document.getElementById('weakness-analyzer-card');
  const strongTopicsList = document.getElementById('strong-topics-list');
  const weakTopicsList = document.getElementById('weak-topics-list');
  const suggestionsList = document.getElementById('suggestions-list');
  const revisionQuizBtn = document.getElementById('revision-quiz-btn');

  const restartBtn = document.getElementById('restart-btn');
  const reviewToggleBtn = document.getElementById('review-toggle-btn');
  const mistakesBtn = document.getElementById('mistakes-btn');
  const reviewSection = document.getElementById('review-section');
  const reviewListEl = document.getElementById('review-list');
  const filterAllBtn = document.getElementById('filter-all-btn');
  const filterMistakesBtn = document.getElementById('filter-mistakes-btn');

  function readSession(key) {
    try {
      const raw = sessionStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch (error) {
      return null;
    }
  }

  function formatDuration(totalSeconds) {
    const safeSeconds = Math.max(0, Math.round(totalSeconds || 0));
    const mins = Math.floor(safeSeconds / 60);
    const secs = safeSeconds % 60;
    if (mins === 0) return `${secs}s`;
    return `${mins}m ${String(secs).padStart(2, '0')}s`;
  }

  function calculateResults(questions, answers) {
    let correct = 0;
    let incorrect = 0;
    let unanswered = 0;

    questions.forEach((question, index) => {
      const selected = answers[index];
      if (selected === null || selected === undefined || selected === '') {
        unanswered += 1;
      } else if (selected === question.correctAnswer) {
        correct += 1;
      } else {
        incorrect += 1;
      }
    });

    const total = questions.length;
    const score = correct * QUIZ_CONFIG.marksPerQuestion;
    const maxScore = total * QUIZ_CONFIG.marksPerQuestion;
    const percentage = maxScore > 0 ? Math.round((score / maxScore) * 100) : 0;

    return { total, correct, incorrect, unanswered, score, maxScore, percentage };
  }

  function getPerformanceFeedback(percentage) {
    if (percentage >= 90) {
      return {
        title: 'Outstanding Mastery!',
        message: 'Exceptional work! You demonstrated strong accuracy across these topics.'
      };
    }
    if (percentage >= 70) {
      return {
        title: 'Great Job!',
        message: 'Solid performance! Check your weak topics below to close any remaining gaps.'
      };
    }
    if (percentage >= 50) {
      return {
        title: 'Good Effort!',
        message: 'You have a solid foundation. Use Learn from Mistakes and a short revision quiz to level up.'
      };
    }
    return {
      title: 'Keep Practicing!',
      message: 'Every attempt builds mastery. Review the explanations below and practice your weak topics!'
    };
  }

  function renderTopicBars(containerEl, topicItems, variant) {
    containerEl.innerHTML = '';
    if (topicItems.length === 0) {
      const empty = document.createElement('p');
      empty.style.fontSize = '0.88rem';
      empty.style.color = 'var(--text-muted)';
      empty.textContent =
        variant === 'strong'
          ? 'No topics reached 70%+ accuracy in this attempt yet.'
          : 'Great news — no weak topics (<70%) were found in this attempt!';
      containerEl.appendChild(empty);
      return;
    }

    topicItems.forEach((item) => {
      const row = document.createElement('div');
      row.className = 'topic-bar-row';

      const labels = document.createElement('div');
      labels.className = 'topic-bar-labels';
      const nameSpan = document.createElement('strong');
      nameSpan.textContent = item.topic;
      const pctSpan = document.createElement('span');
      pctSpan.textContent = `${item.correct}/${item.total} (${item.accuracy}%)`;
      labels.append(nameSpan, pctSpan);

      const track = document.createElement('div');
      track.className = 'topic-bar-track';
      const fill = document.createElement('div');
      fill.className = `topic-bar-fill ${variant === 'strong' ? 'is-strong' : 'is-weak'}`;
      fill.style.width = `${item.accuracy}%`;
      track.appendChild(fill);

      row.append(labels, track);
      containerEl.appendChild(row);
    });
  }

  function renderWeaknessAnalyzer(savedResult, analysis) {
    if (!weaknessAnalyzerCard) return;
    weaknessAnalyzerCard.hidden = false;

    renderTopicBars(strongTopicsList, analysis.strongTopics, 'strong');
    renderTopicBars(weakTopicsList, analysis.weakTopics, 'weak');

    suggestionsList.innerHTML = '';
    analysis.suggestions.forEach((tip) => {
      const item = document.createElement('div');
      item.className = 'suggestion-item';
      item.textContent = tip;
      suggestionsList.appendChild(item);
    });

    if (analysis.weakTopics.length > 0) {
      const weakTopicNames = analysis.weakTopics.map((t) => t.topic);
      revisionQuizBtn.hidden = false;
      revisionQuizBtn.textContent = `Practice Weak Topics (${Math.min(5, weakTopicNames.length)} Topic${weakTopicNames.length > 1 ? 's' : ''} Revision)`;
      revisionQuizBtn.onclick = () => {
        const params = new URLSearchParams({
          topics: weakTopicNames.join(','),
          mode: 'practice',
          new: '1'
        });
        if (!savedResult.isDailyChallenge && savedResult.category && !savedResult.isRevision) {
          params.set('category', savedResult.category);
        }
        window.location.href = `quiz.html?${params.toString()}`;
      };
    } else {
      revisionQuizBtn.hidden = true;
    }
  }

  function renderAnswerReview(questions, answers, mistakesOnly) {
    reviewListEl.innerHTML = '';

    const itemsToShow = [];
    questions.forEach((question, index) => {
      const selected = answers[index];
      const isUnanswered = selected === null || selected === undefined || selected === '';
      const isCorrect = !isUnanswered && selected === question.correctAnswer;
      if (!mistakesOnly || !isCorrect) {
        itemsToShow.push({ question, index, selected, isUnanswered, isCorrect });
      }
    });

    if (itemsToShow.length === 0) {
      const card = document.createElement('div');
      card.className = 'glass-card review-item';
      card.textContent = 'Zero mistakes in this attempt — every question was answered correctly!';
      reviewListEl.appendChild(card);
      return;
    }

    itemsToShow.forEach(({ question, index, selected, isUnanswered, isCorrect }) => {
      const card = document.createElement('article');
      card.className = 'glass-card review-item';

      const topRow = document.createElement('div');
      topRow.className = 'review-item-top';

      const label = document.createElement('span');
      label.className = 'answered-pill';
      label.textContent = `Q${index + 1} · ${question.category} · ${question.topic || question.category}`;

      const statusPill = document.createElement('span');
      if (isUnanswered) {
        statusPill.className = 'status-pill status-unanswered';
        statusPill.textContent = 'Unanswered';
      } else if (isCorrect) {
        statusPill.className = 'status-pill status-correct';
        statusPill.textContent = 'Correct (+1)';
      } else {
        statusPill.className = 'status-pill status-incorrect';
        statusPill.textContent = 'Incorrect (0)';
      }

      topRow.append(label, statusPill);

      const qHeading = document.createElement('h3');
      qHeading.className = 'review-question';
      qHeading.textContent = question.question;

      const optionsWrap = document.createElement('div');
      optionsWrap.className = 'review-answers-grid';

      question.options.forEach((optionText, optionIndex) => {
        const optEl = document.createElement('div');
        optEl.className = 'review-option';

        const isCorrectOption = optionText === question.correctAnswer;
        const isUserWrongOption = !isUnanswered && optionText === selected && !isCorrectOption;

        if (isCorrectOption) {
          optEl.classList.add('is-correct-answer');
        } else if (isUserWrongOption) {
          optEl.classList.add('is-wrong-selected');
        }

        const textSpan = document.createElement('span');
        textSpan.textContent = `${OPTION_LETTERS[optionIndex]}. ${optionText}`;

        const tagSpan = document.createElement('strong');
        if (isCorrectOption && optionText === selected) {
          tagSpan.textContent = 'Your Answer (Correct)';
        } else if (isCorrectOption) {
          tagSpan.textContent = 'Correct Answer';
        } else if (isUserWrongOption) {
          tagSpan.textContent = 'Your Answer';
        }

        optEl.append(textSpan, tagSpan);
        optionsWrap.appendChild(optEl);
      });

      const explanationEl = document.createElement('p');
      explanationEl.className = 'review-explanation';
      explanationEl.textContent = `Explanation: ${question.explanation}`;

      card.append(topRow, qHeading, optionsWrap, explanationEl);

      // Learn from Mistakes: direct button to practice this specific topic again
      if (!isCorrect) {
        const actionsRow = document.createElement('div');
        actionsRow.className = 'mistake-actions';
        const practiceTopicBtn = document.createElement('button');
        practiceTopicBtn.type = 'button';
        practiceTopicBtn.className = 'btn btn-secondary btn-sm';
        practiceTopicBtn.textContent = `Practice "${question.topic || question.category}" Again`;
        practiceTopicBtn.addEventListener('click', () => {
          const params = new URLSearchParams({
            topic: question.topic || question.category,
            category: question.category,
            mode: 'practice',
            new: '1'
          });
          window.location.href = `quiz.html?${params.toString()}`;
        });
        actionsRow.appendChild(practiceTopicBtn);
        card.appendChild(actionsRow);
      }

      reviewListEl.appendChild(card);
    });
  }

  function handleRestart(savedResult) {
    try {
      sessionStorage.removeItem(QUIZ_CONFIG.storageKey);
      sessionStorage.removeItem(QUIZ_CONFIG.resultKey);
    } catch (error) {
      // Ignore storage errors
    }

    if (savedResult.isDailyChallenge) {
      window.location.href = 'quiz.html?daily=1&mode=exam&new=1';
      return;
    }

    if (savedResult.isRevision && Array.isArray(savedResult.revisionTopics) && savedResult.revisionTopics.length > 0) {
      const params = new URLSearchParams({
        topics: savedResult.revisionTopics.join(','),
        mode: savedResult.mode || 'practice',
        new: '1'
      });
      window.location.href = `quiz.html?${params.toString()}`;
      return;
    }

    const usedMixed = String(savedResult.difficultyLabel || '').includes('Mixed');
    const params = new URLSearchParams({
      category: savedResult.category || 'Computer Science',
      difficulty: savedResult.requestedDifficulty || 'Easy',
      count: String(savedResult.questions.length || 5),
      mode: savedResult.mode || 'exam',
      mixed: usedMixed ? '1' : '0',
      new: '1'
    });
    window.location.href = `quiz.html?${params.toString()}`;
  }

  function initResultPage() {
    const savedResult = readSession(QUIZ_CONFIG.resultKey);

    if (
      !savedResult ||
      !Array.isArray(savedResult.questions) ||
      !Array.isArray(savedResult.answers) ||
      savedResult.questions.length === 0 ||
      savedResult.answers.length !== savedResult.questions.length
    ) {
      emptyResultCard.hidden = false;
      resultCard.hidden = true;
      return;
    }

    resultCard.hidden = false;
    emptyResultCard.hidden = true;

    if (savedResult.autoSubmitted) {
      timeoutNote.hidden = false;
    }

    resultCategoryBadge.textContent = `Category: ${savedResult.category || 'General'}`;
    resultDifficultyBadge.textContent = `Difficulty: ${savedResult.difficultyLabel || 'Easy'}`;
    if (resultModeBadge) {
      resultModeBadge.textContent = savedResult.isDailyChallenge
        ? 'Daily Challenge'
        : savedResult.mode === 'practice'
          ? 'Practice Mode'
          : 'Exam Mode';
    }

    const summary = calculateResults(savedResult.questions, savedResult.answers);
    const feedback = getPerformanceFeedback(summary.percentage);

    scorePercentEl.textContent = `${summary.percentage}%`;
    scoreFractionEl.textContent = `${summary.score} / ${summary.maxScore}`;
    performanceTitleEl.textContent = feedback.title;
    performanceMessageEl.textContent = feedback.message;

    metricTotalEl.textContent = String(summary.total);
    metricCorrectEl.textContent = String(summary.correct);
    metricIncorrectEl.textContent = String(summary.incorrect);
    metricUnansweredEl.textContent = String(summary.unanswered);
    metricTimeEl.textContent = formatDuration(savedResult.timeSpentSeconds);

    scoreRingProgress.style.strokeDasharray = String(RING_CIRCUMFERENCE);
    scoreRingProgress.style.strokeDashoffset = String(RING_CIRCUMFERENCE);
    requestAnimationFrame(() => {
      const targetOffset = RING_CIRCUMFERENCE * (1 - summary.percentage / 100);
      scoreRingProgress.style.strokeDashoffset = String(targetOffset);
    });

    // Record XP, streak, badges, and analytics once per attemptId
    if (window.QuizNovaProgress) {
      const recordOutcome = window.QuizNovaProgress.recordQuizAttempt(savedResult);
      const levelInfo = window.QuizNovaProgress.getLevelInfo(recordOutcome.progress.xp);

      if (xpAwardStrip) {
        xpAwardStrip.innerHTML = '';
        const xpPill = document.createElement('span');
        xpPill.className = 'badge';
        xpPill.textContent = `+${recordOutcome.xpEarned} XP Earned · Level ${levelInfo.level}`;
        xpAwardStrip.appendChild(xpPill);

        const streakPill = document.createElement('span');
        streakPill.className = 'answered-pill';
        streakPill.textContent = `Streak: ${recordOutcome.progress.streak.current} Day${recordOutcome.progress.streak.current === 1 ? '' : 's'}`;
        xpAwardStrip.appendChild(streakPill);

        if (recordOutcome.newlyUnlockedBadges && recordOutcome.newlyUnlockedBadges.length > 0) {
          recordOutcome.newlyUnlockedBadges.forEach((b) => {
            const bPill = document.createElement('span');
            bPill.className = 'status-pill status-correct';
            bPill.textContent = `Badge Unlocked: ${b.icon} ${b.title}`;
            xpAwardStrip.appendChild(bPill);
          });
        }
      }

      const analysis = window.QuizNovaProgress.analyzeAttemptPerformance(
        savedResult.questions,
        savedResult.answers
      );
      renderWeaknessAnalyzer(savedResult, analysis);
    }

    const mistakeCount = summary.incorrect + summary.unanswered;
    if (filterAllBtn) filterAllBtn.textContent = `All Questions (${summary.total})`;
    if (filterMistakesBtn) filterMistakesBtn.textContent = `Mistakes Only (${mistakeCount})`;

    if (mistakesBtn) {
      if (mistakeCount > 0) {
        mistakesBtn.hidden = false;
        mistakesBtn.textContent = `Learn from Mistakes (${mistakeCount})`;
      } else {
        mistakesBtn.hidden = true;
      }
    }

    let currentFilterMistakes = false;

    function openReview(mistakesOnly) {
      currentFilterMistakes = mistakesOnly;
      renderAnswerReview(savedResult.questions, savedResult.answers, mistakesOnly);
      reviewSection.hidden = false;
      reviewToggleBtn.setAttribute('aria-expanded', 'true');
      reviewToggleBtn.textContent = 'Hide Answers';

      if (filterAllBtn) filterAllBtn.classList.toggle('is-selected', !mistakesOnly);
      if (filterMistakesBtn) filterMistakesBtn.classList.toggle('is-selected', mistakesOnly);

      reviewSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    reviewToggleBtn.addEventListener('click', () => {
      if (reviewSection.hidden) {
        openReview(false);
      } else {
        reviewSection.hidden = true;
        reviewToggleBtn.setAttribute('aria-expanded', 'false');
        reviewToggleBtn.textContent = 'Review Answers';
      }
    });

    if (mistakesBtn) {
      mistakesBtn.addEventListener('click', () => openReview(true));
    }

    if (filterAllBtn) {
      filterAllBtn.addEventListener('click', () => openReview(false));
    }
    if (filterMistakesBtn) {
      filterMistakesBtn.addEventListener('click', () => openReview(true));
    }

    restartBtn.addEventListener('click', () => handleRestart(savedResult));
  }

  initResultPage();
})();
