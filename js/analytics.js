/**
 * QuizNova - Student Analytics Dashboard Controller
 * Renders real stored progress: total quizzes, average & best score,
 * XP/level/streak, category-wise performance, strongest & weakest topics,
 * recent attempts, and earned achievement badges.
 */

(function () {
  'use strict';

  const emptyStateEl = document.getElementById('analytics-empty');
  const dashboardEl = document.getElementById('analytics-dashboard');

  const kpiQuizzesEl = document.getElementById('kpi-quizzes');
  const kpiAverageEl = document.getElementById('kpi-average');
  const kpiBestEl = document.getElementById('kpi-best');
  const kpiXpEl = document.getElementById('kpi-xp');
  const kpiStreakEl = document.getElementById('kpi-streak');
  const levelSummaryEl = document.getElementById('level-summary-text');
  const levelProgressFillEl = document.getElementById('level-progress-fill');

  const categoryPerfListEl = document.getElementById('category-perf-list');
  const strongestTopicsEl = document.getElementById('analytics-strong-topics');
  const weakestTopicsEl = document.getElementById('analytics-weak-topics');
  const practiceWeakestBtn = document.getElementById('practice-weakest-btn');
  const badgesGridEl = document.getElementById('analytics-badges-grid');
  const recentAttemptsEl = document.getElementById('recent-attempts-list');
  const resetProgressBtn = document.getElementById('reset-progress-btn');

  function formatDuration(totalSeconds) {
    const s = Math.max(0, Math.round(totalSeconds || 0));
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return mins === 0 ? `${secs}s` : `${mins}m ${String(secs).padStart(2, '0')}s`;
  }

  function formatTimestamp(ts) {
    try {
      return new Date(ts).toLocaleString(undefined, {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (error) {
      return '';
    }
  }

  function renderTopicList(container, items, variant) {
    container.innerHTML = '';
    if (items.length === 0) {
      const p = document.createElement('p');
      p.style.fontSize = '0.9rem';
      p.style.color = 'var(--text-muted)';
      p.textContent =
        variant === 'weak'
          ? 'No weak topics (<80%) detected yet — keep up the strong work!'
          : 'Complete more questions to uncover your strongest topics.';
      container.appendChild(p);
      return;
    }

    items.forEach((item) => {
      const row = document.createElement('div');
      row.className = 'topic-bar-row';

      const labels = document.createElement('div');
      labels.className = 'topic-bar-labels';
      const left = document.createElement('strong');
      left.textContent = `${item.topic} (${item.category})`;
      const right = document.createElement('span');
      right.textContent = `${item.correct}/${item.total} (${item.accuracy}%)`;
      labels.append(left, right);

      const track = document.createElement('div');
      track.className = 'topic-bar-track';
      const fill = document.createElement('div');
      fill.className = `topic-bar-fill ${variant === 'strong' ? 'is-strong' : 'is-weak'}`;
      fill.style.width = `${item.accuracy}%`;
      track.appendChild(fill);

      row.append(labels, track);
      container.appendChild(row);
    });
  }

  function renderDashboard() {
    if (!window.QuizNovaProgress) return;
    const progress = window.QuizNovaProgress.readProgress();
    const levelInfo = window.QuizNovaProgress.getLevelInfo(progress.xp);

    if (progress.stats.totalQuizzes === 0) {
      emptyStateEl.hidden = false;
      dashboardEl.hidden = true;
      return;
    }

    emptyStateEl.hidden = true;
    dashboardEl.hidden = false;

    kpiQuizzesEl.textContent = String(progress.stats.totalQuizzes);
    kpiAverageEl.textContent = `${progress.stats.averageScore}%`;
    kpiBestEl.textContent = `${progress.stats.bestScore}%`;
    kpiXpEl.textContent = `${levelInfo.xp} XP`;
    kpiStreakEl.textContent = `${progress.streak.current} Day${progress.streak.current === 1 ? '' : 's'}`;

    if (levelSummaryEl) {
      levelSummaryEl.textContent = `Level ${levelInfo.level} · ${levelInfo.currentLevelXp} / ${levelInfo.nextLevelXp} XP to Level ${levelInfo.level + 1} (Longest Streak: ${progress.streak.longest} day${progress.streak.longest === 1 ? '' : 's'})`;
    }
    if (levelProgressFillEl) {
      levelProgressFillEl.style.width = `${levelInfo.progressPercent}%`;
    }

    // Category-wise Performance
    categoryPerfListEl.innerHTML = '';
    const categories = Object.values(progress.categoryStats).sort((a, b) => b.attempts - a.attempts);
    categories.forEach((cat) => {
      const accuracy = cat.total > 0 ? Math.round((cat.correct / cat.total) * 100) : 0;
      const row = document.createElement('div');
      row.className = 'topic-bar-row';

      const labels = document.createElement('div');
      labels.className = 'topic-bar-labels';
      const left = document.createElement('strong');
      left.textContent = `${cat.category} · ${cat.attempts} quiz${cat.attempts === 1 ? '' : 'zes'}`;
      const right = document.createElement('span');
      right.textContent = `${accuracy}% accuracy (Best: ${cat.bestScore}%)`;
      labels.append(left, right);

      const track = document.createElement('div');
      track.className = 'topic-bar-track';
      const fill = document.createElement('div');
      fill.className = `topic-bar-fill ${accuracy >= 70 ? 'is-strong' : 'is-weak'}`;
      fill.style.width = `${accuracy}%`;
      track.appendChild(fill);

      row.append(labels, track);
      categoryPerfListEl.appendChild(row);
    });

    // Topic Insights
    const insights = window.QuizNovaProgress.getOverallTopicInsights(progress);
    renderTopicList(strongestTopicsEl, insights.strongest, 'strong');
    renderTopicList(weakestTopicsEl, insights.weakest, 'weak');

    if (insights.weakest.length > 0) {
      practiceWeakestBtn.hidden = false;
      const weakNames = insights.weakest.map((t) => t.topic);
      practiceWeakestBtn.textContent = `Practice Weakest Topics (${weakNames[0]})`;
      practiceWeakestBtn.onclick = () => {
        const params = new URLSearchParams({
          topics: weakNames.join(','),
          mode: 'practice',
          new: '1'
        });
        window.location.href = `quiz.html?${params.toString()}`;
      };
    } else {
      practiceWeakestBtn.hidden = true;
    }

    // Achievement Badges
    badgesGridEl.innerHTML = '';
    window.QuizNovaProgress.ACHIEVEMENTS.forEach((badge) => {
      const unlocked = progress.unlockedBadges.includes(badge.id);
      const card = document.createElement('article');
      card.className = `badge-card ${unlocked ? 'is-unlocked' : 'is-locked'}`;

      const icon = document.createElement('span');
      icon.className = 'badge-emoji';
      icon.setAttribute('aria-hidden', 'true');
      icon.textContent = badge.icon;

      const title = document.createElement('h3');
      title.textContent = badge.title;

      const desc = document.createElement('p');
      desc.textContent = badge.description;

      const stateTag = document.createElement('span');
      stateTag.className = `status-pill ${unlocked ? 'status-correct' : ''}`;
      stateTag.style.display = 'inline-block';
      stateTag.style.marginTop = '0.55rem';
      stateTag.textContent = unlocked ? 'Unlocked' : 'Locked';

      card.append(icon, title, desc, stateTag);
      badgesGridEl.appendChild(card);
    });

    // Recent Progress
    recentAttemptsEl.innerHTML = '';
    progress.recentAttempts.slice(0, 10).forEach((attempt) => {
      const row = document.createElement('div');
      row.className = 'attempt-row';

      const left = document.createElement('div');
      const title = document.createElement('strong');
      title.textContent = `${attempt.category} (${attempt.difficulty})`;
      const meta = document.createElement('div');
      meta.className = 'attempt-meta';
      const modeLabel = attempt.isDailyChallenge
        ? 'Daily Challenge'
        : attempt.mode === 'practice'
          ? 'Practice'
          : 'Exam';
      meta.textContent = `${modeLabel} · ${formatTimestamp(attempt.timestamp)} · Time: ${formatDuration(attempt.timeSpentSeconds)} · +${attempt.xpEarned} XP`;
      left.append(title, meta);

      const scoreBadge = document.createElement('span');
      scoreBadge.className = `status-pill ${attempt.percentage >= 70 ? 'status-correct' : attempt.percentage >= 50 ? 'status-unanswered' : 'status-incorrect'}`;
      scoreBadge.textContent = `${attempt.score}/${attempt.total} (${attempt.percentage}%)`;

      row.append(left, scoreBadge);
      recentAttemptsEl.appendChild(row);
    });
  }

  if (resetProgressBtn) {
    resetProgressBtn.addEventListener('click', () => {
      if (window.confirm('Reset all locally saved QuizNova analytics, XP, streaks, and badges?')) {
        window.QuizNovaProgress.resetProgress();
        renderDashboard();
      }
    });
  }

  renderDashboard();
})();
