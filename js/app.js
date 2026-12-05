/**
 * Main Application Orchestrator - Homepage & SPA Controller
 */
(function(window) {
  'use strict';

  function initApp() {
    initHeroGame();
    initBest12Section();
    initPopularSection();
    initFAQAccordions();
  }

  // --- 1. HERO FEATURED GAME: Would You Rather ---
  function initHeroGame() {
    const heroGameBox = document.getElementById('hero-featured-game');
    if (!heroGameBox || !window.GameData) return;

    const wyrGame = window.GameData.getBySlug('would-you-rather-for-couples');
    if (!wyrGame || !wyrGame.questions || wyrGame.questions.length === 0) return;

    let heroIndex = 0;

    function renderHeroCard() {
      const q = wyrGame.questions[heroIndex];
      const optA = q.optionA || 'Option A';
      const optB = q.optionB || 'Option B';
      const percentA = q.percentA || 58;
      const percentB = 100 - percentA;

      heroGameBox.innerHTML = `
        <div class="featured-game-header">
          <span class="featured-badge">Featured Game</span>
          <span class="featured-counter">${heroIndex + 1} of ${wyrGame.questions.length}</span>
        </div>

        <div class="choice-grid" role="group" aria-label="Which do you prefer?">
          <button type="button" class="choice-card-btn choice-card--a" id="hero-choice-a">
            <span>${optA}</span>
            <div class="choice-percent-bar" style="width: 0%;"></div>
            <span class="choice-percent-text">${percentA}%</span>
          </button>

          <span class="choice-divider">/</span>

          <button type="button" class="choice-card-btn choice-card--b" id="hero-choice-b">
            <span>${optB}</span>
            <div class="choice-percent-bar" style="width: 0%;"></div>
            <span class="choice-percent-text">${percentB}%</span>
          </button>
        </div>

        <div class="featured-game-footer">
          <span class="vote-hint">Pick an answer. Ask your partner why.</span>
          <button type="button" class="game-next-btn" id="hero-next-btn" disabled>
            Next →
          </button>
        </div>
      `;

      const btnA = heroGameBox.querySelector('#hero-choice-a');
      const btnB = heroGameBox.querySelector('#hero-choice-b');
      const nextBtn = heroGameBox.querySelector('#hero-next-btn');
      const hint = heroGameBox.querySelector('.vote-hint');

      function vote(picked) {
        if (window.LovelyUtils) window.LovelyUtils.Sound.playClick();
        btnA.classList.add('has-voted');
        btnB.classList.add('has-voted');

        btnA.querySelector('.choice-percent-bar').style.width = `${percentA}%`;
        btnB.querySelector('.choice-percent-bar').style.width = `${percentB}%`;

        if (picked === 'A') {
          btnA.classList.add('is-selected');
          btnB.classList.remove('is-selected');
        } else {
          btnB.classList.add('is-selected');
          btnA.classList.remove('is-selected');
        }

        hint.textContent = `Ask your partner why they chose their side!`;
        nextBtn.removeAttribute('disabled');
      }

      btnA.addEventListener('click', () => vote('A'));
      btnB.addEventListener('click', () => vote('B'));

      nextBtn.addEventListener('click', () => {
        if (window.LovelyUtils) window.LovelyUtils.Sound.playClick();
        heroIndex = (heroIndex + 1) % wyrGame.questions.length;
        renderHeroCard();
      });
    }

    renderHeroCard();
  }

  // --- 2. THE 12 BEST GAMES RANKED EDITORIAL ---
  function initBest12Section() {
    const container = document.getElementById('best-12-games-grid');
    if (!container || !window.GameData) return;

    const list = window.GameData.getBest12();
    container.innerHTML = list.map(item => `
      <a href="/games/${item.slug}.html" class="best-game-item" data-category="${item.category}">
        <div class="best-game-header">
          <div class="best-rank-tag">
            <span>#${item.rank}</span>
            <span style="font-size: 1.5rem;">${item.emoji || '✨'}</span>
          </div>
          <span class="best-timing-pill">${item.timing}</span>
        </div>
        <h3 class="best-game-title">${item.title}</h3>
        <p class="best-game-desc">${item.why}</p>
        <div class="game-card-bottom" style="margin-top: 1rem;">
          <span>${item.questionCount || item.questions.length} questions · Free</span>
          <span class="play-cta">Play →</span>
        </div>
      </a>
    `).join('');
  }

  // --- 3. MOST-PLAYED TONIGHT SECTION ---
  function initPopularSection() {
    const container = document.getElementById('popular-games-grid');
    if (!container || !window.GameData) return;

    const popular = window.GameData.getPopular();
    container.innerHTML = popular.map(game => `
      <a href="/games/${game.slug}.html" class="game-card" data-category="${game.category}">
        <div class="game-card-top">
          <span class="game-card-icon">${game.emoji || '🔥'}</span>
          <span class="badge-free">Most Played</span>
        </div>
        <h3 class="game-card-title">${game.title}</h3>
        <p class="game-card-desc">${game.description || (game.questions.length + ' questions')}</p>
        <div class="game-card-bottom">
          <span>${game.questionCount || game.questions.length} questions</span>
          <span class="play-cta">Play <span class="arrow">→</span></span>
        </div>
      </a>
    `).join('');
  }

  // --- 4. FAQ ACCORDIONS ---
  function initFAQAccordions() {
    const faqDetails = document.querySelectorAll('.faq-item');
    faqDetails.forEach(item => {
      item.addEventListener('toggle', () => {
        if (item.open && window.LovelyUtils) {
          window.LovelyUtils.Sound.playClick();
        }
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }

})(typeof window !== 'undefined' ? window : this);
