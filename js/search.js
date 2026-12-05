/**
 * Search & Library Filter - Category Tabs & Live Search for 93 Games
 */
(function(window) {
  'use strict';

  function initLibrary() {
    const gridEl = document.getElementById('game-cards-grid');
    const tabsContainer = document.getElementById('category-tabs-nav');
    const searchInput = document.getElementById('library-search-input');
    const resultsCountEl = document.getElementById('library-results-count');

    if (!gridEl || !window.GameData) return;

    let currentCategory = 'all';
    let currentQuery = '';

    function renderCards() {
      const filtered = window.GameData.search(currentQuery, currentCategory);

      if (resultsCountEl) {
        resultsCountEl.textContent = `${filtered.length} games available`;
      }

      if (filtered.length === 0) {
        gridEl.innerHTML = `
          <div style="grid-column: 1 / -1; padding: 4rem 1rem; text-align: center; color: var(--foreground-mute); background: var(--surface); border-radius: var(--radius-2xl); border: 1px dashed var(--line-strong);">
            <div style="font-size: 2.75rem; margin-bottom: 0.75rem;">🔍</div>
            <h3 style="font-size: 1.25rem; font-weight: 700; color: var(--foreground); margin-bottom: 0.35rem;">No games found</h3>
            <p style="font-size: 0.95rem;">Try adjusting your search query or switching categories.</p>
          </div>
        `;
        return;
      }

      gridEl.innerHTML = filtered.map(game => `
        <a href="/games/${game.slug}.html" class="game-card" data-category="${game.category}" data-slug="${game.slug}">
          <div class="game-card-top">
            <span class="game-card-icon">${game.emoji || '💖'}</span>
            <span class="badge-free">Free</span>
          </div>
          <h3 class="game-card-title">${game.title}</h3>
          <p class="game-card-desc">${game.description || (game.questions.length + ' questions designed to spark meaningful conversation.')}</p>
          <div class="game-card-bottom">
            <span>${game.questionCount || game.questions.length} questions</span>
            <span class="play-cta">Play <span class="arrow" aria-hidden="true">→</span></span>
          </div>
        </a>
      `).join('');
    }

    // Category Tabs click
    if (tabsContainer) {
      tabsContainer.addEventListener('click', (e) => {
        const btn = e.target.closest('.category-tab-btn');
        if (!btn) return;

        if (window.LovelyUtils) window.LovelyUtils.Sound.playClick();

        tabsContainer.querySelectorAll('.category-tab-btn').forEach(b => b.classList.remove('is-active'));
        btn.classList.add('is-active');

        currentCategory = btn.getAttribute('data-category') || 'all';
        renderCards();
      });
    }

    // Search Input
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        currentQuery = e.target.value;
        renderCards();
      });
    }

    // Initial render
    renderCards();
  }

  window.LovelyLibrary = {
    init: initLibrary
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLibrary);
  } else {
    initLibrary();
  }
})(typeof window !== 'undefined' ? window : this);
