/**
 * QuizNova - Progress, Gamification, Daily Challenge & Weakness Analyzer Engine
 * Stores all user progress locally in localStorage with deduplicated attempt recording.
 */

(function () {
  'use strict';

  const PROGRESS_STORAGE_KEY = 'quiznova_progress_v1';

  const ACHIEVEMENTS = [
    {
      id: 'first_quiz',
      title: 'First Step',
      description: 'Complete your first quiz on QuizNova.',
      icon: '🚀',
      check: (p) => p.stats.totalQuizzes >= 1
    },
    {
      id: 'sharp_shooter',
      title: 'Sharp Shooter',
      description: 'Score 80% or higher on any quiz.',
      icon: '🎯',
      check: (p) => p.stats.bestScore >= 80
    },
    {
      id: 'perfectionist',
      title: 'Perfectionist',
      description: 'Achieve a 100% score on a quiz.',
      icon: '👑',
      check: (p) => p.stats.bestScore === 100
    },
    {
      id: 'streak_3',
      title: 'On a Roll',
      description: 'Maintain a 3-day learning streak.',
      icon: '🔥',
      check: (p) => p.streak.longest >= 3
    },
    {
      id: 'daily_finisher',
      title: 'Daily Challenger',
      description: 'Complete a Daily Challenge.',
      icon: '📅',
      check: (p) => Object.keys(p.dailyChallenges).length >= 1
    },
    {
      id: 'explorer_3',
      title: 'Subject Explorer',
      description: 'Complete quizzes in 3 or more categories.',
      icon: '🧭',
      check: (p) => Object.keys(p.categoryStats).length >= 3
    },
    {
      id: 'questions_50',
      title: 'Knowledge Seeker',
      description: 'Answer at least 50 questions across quizzes.',
      icon: '📚',
      check: (p) => p.stats.totalQuestions >= 50
    },
    {
      id: 'practice_learner',
      title: 'Reflective Learner',
      description: 'Complete a Practice or Revision session.',
      icon: '💡',
      check: (p) => p.stats.practiceQuizzes >= 1
    }
  ];

  function getLocalDateKey(dateObj) {
    const d = dateObj || new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function getPreviousDateKey(dateKey) {
    const parts = dateKey.split('-').map(Number);
    const d = new Date(parts[0], parts[1] - 1, parts[2]);
    d.setDate(d.getDate() - 1);
    return getLocalDateKey(d);
  }

  function createDefaultProgress() {
    return {
      xp: 0,
      streak: {
        current: 0,
        longest: 0,
        lastActiveDate: null
      },
      stats: {
        totalQuizzes: 0,
        practiceQuizzes: 0,
        examQuizzes: 0,
        totalQuestions: 0,
        totalCorrect: 0,
        bestScore: 0,
        averageScore: 0
      },
      categoryStats: {},
      topicStats: {},
      unlockedBadges: [],
      dailyChallenges: {},
      recentAttempts: [],
      recordedAttemptIds: []
    };
  }

  function readProgress() {
    try {
      const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
      if (!raw) return createDefaultProgress();
      const parsed = JSON.parse(raw);
      return {
        ...createDefaultProgress(),
        ...parsed,
        streak: { ...createDefaultProgress().streak, ...(parsed.streak || {}) },
        stats: { ...createDefaultProgress().stats, ...(parsed.stats || {}) },
        categoryStats: parsed.categoryStats || {},
        topicStats: parsed.topicStats || {},
        unlockedBadges: Array.isArray(parsed.unlockedBadges) ? parsed.unlockedBadges : [],
        dailyChallenges: parsed.dailyChallenges || {},
        recentAttempts: Array.isArray(parsed.recentAttempts) ? parsed.recentAttempts : [],
        recordedAttemptIds: Array.isArray(parsed.recordedAttemptIds) ? parsed.recordedAttemptIds : []
      };
    } catch (error) {
      return createDefaultProgress();
    }
  }

  function writeProgress(progress) {
    try {
      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
    } catch (error) {
      // Ignore storage quota errors
    }
  }

  function resetProgress() {
    const fresh = createDefaultProgress();
    writeProgress(fresh);
    return fresh;
  }

  function getLevelInfo(xp) {
    const safeXp = Math.max(0, xp || 0);
    const level = Math.floor(safeXp / 100) + 1;
    const currentLevelXp = safeXp % 100;
    return {
      level,
      xp: safeXp,
      currentLevelXp,
      nextLevelXp: 100,
      progressPercent: currentLevelXp
    };
  }

  /**
   * Analyzes topic & category accuracy for a single quiz attempt.
   */
  function analyzeAttemptPerformance(questions, answers) {
    const topicMap = {};
    const categoryMap = {};

    questions.forEach((q, idx) => {
      const topic = q.topic || q.category;
      const cat = q.category || 'General';
      const selected = answers[idx];
      const isCorrect = selected !== null && selected !== undefined && selected === q.correctAnswer;
      const isUnanswered = selected === null || selected === undefined || selected === '';

      if (!topicMap[topic]) {
        topicMap[topic] = { topic, category: cat, total: 0, correct: 0, incorrect: 0, unanswered: 0 };
      }
      topicMap[topic].total += 1;
      if (isCorrect) topicMap[topic].correct += 1;
      else if (isUnanswered) topicMap[topic].unanswered += 1;
      else topicMap[topic].incorrect += 1;

      if (!categoryMap[cat]) {
        categoryMap[cat] = { category: cat, total: 0, correct: 0, incorrect: 0, unanswered: 0 };
      }
      categoryMap[cat].total += 1;
      if (isCorrect) categoryMap[cat].correct += 1;
      else if (isUnanswered) categoryMap[cat].unanswered += 1;
      else categoryMap[cat].incorrect += 1;
    });

    const topics = Object.values(topicMap).map((t) => ({
      ...t,
      accuracy: Math.round((t.correct / t.total) * 100)
    }));

    const categories = Object.values(categoryMap).map((c) => ({
      ...c,
      accuracy: Math.round((c.correct / c.total) * 100)
    }));

    const strongTopics = topics.filter((t) => t.accuracy >= 70).sort((a, b) => b.accuracy - a.accuracy);
    const weakTopics = topics.filter((t) => t.accuracy < 70).sort((a, b) => a.accuracy - b.accuracy);

    const totalUnanswered = topics.reduce((sum, t) => sum + t.unanswered, 0);
    const suggestions = [];

    if (weakTopics.length > 0) {
      const topWeakNames = weakTopics.slice(0, 3).map((t) => t.topic).join(', ');
      suggestions.push(`Focus your next review on ${topWeakNames} where accuracy was below 70%.`);
    } else {
      suggestions.push('You scored 70%+ across every topic in this session — try stepping up to a higher difficulty tier!');
    }

    if (totalUnanswered > 0) {
      suggestions.push(`You left ${totalUnanswered} question${totalUnanswered > 1 ? 's' : ''} unanswered. Practice pacing or use Practice Mode first to build speed.`);
    }

    if (strongTopics.length > 0 && weakTopics.length > 0) {
      suggestions.push(`Strong foundation in ${strongTopics[0].topic} (${strongTopics[0].accuracy}%). Use a short revision quiz to reinforce weaker topics.`);
    }

    return {
      topics,
      categories,
      strongTopics,
      weakTopics,
      suggestions
    };
  }

  /**
   * Records a completed quiz attempt once (idempotent by attemptId) and updates
   * XP, streak, category/topic analytics, badges, and daily challenge status.
   */
  function recordQuizAttempt(resultPayload) {
    const progress = readProgress();
    const attemptId = resultPayload.attemptId;

    // Return cached award info if this attempt was already recorded (e.g., page refresh)
    if (attemptId && progress.recordedAttemptIds.includes(attemptId)) {
      const existingAttempt = progress.recentAttempts.find((a) => a.attemptId === attemptId);
      return {
        alreadyRecorded: true,
        xpEarned: existingAttempt ? existingAttempt.xpEarned : 0,
        newlyUnlockedBadges: [],
        progress
      };
    }

    const questions = resultPayload.questions || [];
    const answers = resultPayload.answers || [];
    let correct = 0;
    questions.forEach((q, i) => {
      if (answers[i] && answers[i] === q.correctAnswer) correct += 1;
    });

    const total = questions.length;
    const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;
    const isDaily = Boolean(resultPayload.isDailyChallenge);
    const todayKey = resultPayload.dailyDateKey || getLocalDateKey();

    // Calculate XP transparently
    const answerXp = correct * 10;
    const completionXp = total > 0 ? 20 : 0;
    let dailyBonusXp = 0;
    const dailyAlreadyDoneToday = isDaily && Boolean(progress.dailyChallenges[todayKey]);

    if (isDaily && !dailyAlreadyDoneToday) {
      dailyBonusXp = 30;
    }

    const xpEarned = answerXp + completionXp + dailyBonusXp;
    progress.xp += xpEarned;

    // Update streak
    const currentDateKey = getLocalDateKey();
    if (progress.streak.lastActiveDate !== currentDateKey) {
      const yesterdayKey = getPreviousDateKey(currentDateKey);
      if (progress.streak.lastActiveDate === yesterdayKey) {
        progress.streak.current += 1;
      } else {
        progress.streak.current = 1;
      }
      progress.streak.lastActiveDate = currentDateKey;
      if (progress.streak.current > progress.streak.longest) {
        progress.streak.longest = progress.streak.current;
      }
    }

    // Update overall stats
    progress.stats.totalQuizzes += 1;
    if (resultPayload.mode === 'practice') {
      progress.stats.practiceQuizzes += 1;
    } else {
      progress.stats.examQuizzes += 1;
    }
    progress.stats.totalQuestions += total;
    progress.stats.totalCorrect += correct;
    if (percentage > progress.stats.bestScore) {
      progress.stats.bestScore = percentage;
    }

    const prevAvgSum = progress.stats.averageScore * (progress.stats.totalQuizzes - 1);
    progress.stats.averageScore = Math.round((prevAvgSum + percentage) / progress.stats.totalQuizzes);

    // Update per-category & per-topic stats from actual answers
    const perCategoryThisQuiz = {};
    questions.forEach((q, idx) => {
      const cat = q.category || 'General';
      const topic = q.topic || cat;
      const isCorrect = answers[idx] && answers[idx] === q.correctAnswer;

      if (!perCategoryThisQuiz[cat]) {
        perCategoryThisQuiz[cat] = { total: 0, correct: 0 };
      }
      perCategoryThisQuiz[cat].total += 1;
      if (isCorrect) perCategoryThisQuiz[cat].correct += 1;

      if (!progress.topicStats[topic]) {
        progress.topicStats[topic] = { topic, category: cat, total: 0, correct: 0 };
      }
      progress.topicStats[topic].total += 1;
      if (isCorrect) progress.topicStats[topic].correct += 1;
    });

    Object.entries(perCategoryThisQuiz).forEach(([cat, counts]) => {
      if (!progress.categoryStats[cat]) {
        progress.categoryStats[cat] = { category: cat, attempts: 0, total: 0, correct: 0, bestScore: 0 };
      }
      const entry = progress.categoryStats[cat];
      entry.attempts += 1;
      entry.total += counts.total;
      entry.correct += counts.correct;
      const catPct = Math.round((counts.correct / counts.total) * 100);
      if (catPct > entry.bestScore) entry.bestScore = catPct;
    });

    // Record Daily Challenge completion only on first completion of the day
    if (isDaily && !dailyAlreadyDoneToday) {
      progress.dailyChallenges[todayKey] = {
        completed: true,
        score: correct,
        total,
        percentage,
        completedAt: Date.now()
      };
    }

    // Add to recent attempts (keep latest 25)
    progress.recentAttempts.unshift({
      attemptId,
      category: resultPayload.category,
      difficulty: resultPayload.difficultyLabel || resultPayload.requestedDifficulty,
      mode: resultPayload.mode || 'exam',
      isDailyChallenge: isDaily,
      score: correct,
      total,
      percentage,
      timeSpentSeconds: resultPayload.timeSpentSeconds || 0,
      xpEarned,
      timestamp: Date.now()
    });
    progress.recentAttempts = progress.recentAttempts.slice(0, 25);

    if (attemptId) {
      progress.recordedAttemptIds.push(attemptId);
      progress.recordedAttemptIds = progress.recordedAttemptIds.slice(-100);
    }

    // Check newly unlocked achievement badges
    const newlyUnlockedBadges = [];
    ACHIEVEMENTS.forEach((badge) => {
      if (!progress.unlockedBadges.includes(badge.id) && badge.check(progress)) {
        progress.unlockedBadges.push(badge.id);
        newlyUnlockedBadges.push(badge);
      }
    });

    writeProgress(progress);

    return {
      alreadyRecorded: false,
      xpEarned,
      dailyBonusAwarded: dailyBonusXp > 0,
      newlyUnlockedBadges,
      progress
    };
  }

  /**
   * Computes strongest and weakest topics from overall stored topicStats.
   */
  function getOverallTopicInsights(progress) {
    const entries = Object.values(progress.topicStats || {}).map((t) => ({
      ...t,
      accuracy: t.total > 0 ? Math.round((t.correct / t.total) * 100) : 0
    }));

    const strongest = entries
      .slice()
      .sort((a, b) => b.accuracy - a.accuracy || b.total - a.total)
      .slice(0, 4);

    const weakest = entries
      .filter((t) => t.accuracy < 80)
      .sort((a, b) => a.accuracy - b.accuracy || b.total - a.total)
      .slice(0, 4);

    return { strongest, weakest, all: entries };
  }

  function getDailyChallengeStatus() {
    const progress = readProgress();
    const todayKey = getLocalDateKey();
    return {
      dateKey: todayKey,
      record: progress.dailyChallenges[todayKey] || null
    };
  }

  window.QuizNovaProgress = {
    ACHIEVEMENTS,
    getLocalDateKey,
    readProgress,
    resetProgress,
    getLevelInfo,
    analyzeAttemptPerformance,
    recordQuizAttempt,
    getOverallTopicInsights,
    getDailyChallengeStatus
  };
})();
