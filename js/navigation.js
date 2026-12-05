/**
 * Navigation - Sticky Header, Games Menu Drawer & Sound Toggle
 */
(function(window) {
  'use strict';

  function initNavigation() {
    const modalBackdrop = document.getElementById('games-modal-backdrop');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const modalTriggers = document.querySelectorAll('[data-open-games-modal]');
    const modalSearchInput = document.getElementById('modal-search-input');
    const modalCategoriesContainer = document.getElementById('modal-categories-list');
    const soundToggleBtn = document.getElementById('sound-toggle-btn');

    // --- Sound Toggle ---
    if (soundToggleBtn && window.LovelyStorage) {
      function updateSoundBtn() {
        const enabled = window.LovelyStorage.isSoundEnabled();
        soundToggleBtn.innerHTML = enabled ? '🔊' : '🔇';
        soundToggleBtn.setAttribute('aria-label', enabled ? 'Mute sound' : 'Unmute sound');
      }
      updateSoundBtn();

      soundToggleBtn.addEventListener('click', () => {
        const nextState = !window.LovelyStorage.isSoundEnabled();
        window.LovelyStorage.setSoundEnabled(nextState);
        updateSoundBtn();
        if (nextState && window.LovelyUtils) {
          window.LovelyUtils.Sound.playClick();
        }
      });
    }

    // --- Modal Drawer Logic ---
    function openModal() {
      if (window.LovelyUtils) window.LovelyUtils.Sound.playClick();
      modalBackdrop.classList.add('is-open');
      document.body.style.overflow = 'hidden';
      if (modalSearchInput) {
        setTimeout(() => modalSearchInput.focus(), 150);
      }
    }

    function closeModal() {
      if (window.LovelyUtils) window.LovelyUtils.Sound.playClick();
      modalBackdrop.classList.remove('is-open');
      document.body.style.overflow = '';
    }

    modalTriggers.forEach(btn => btn.addEventListener('click', openModal));
    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);

    if (modalBackdrop) {
      modalBackdrop.addEventListener('click', (e) => {
        if (e.target === modalBackdrop) closeModal();
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modalBackdrop && modalBackdrop.classList.contains('is-open')) {
        closeModal();
      }
    });

    // Populate Categories inside modal
    if (modalCategoriesContainer && window.GameData) {
      renderModalGames(modalCategoriesContainer, '');

      if (modalSearchInput) {
        modalSearchInput.addEventListener('input', (e) => {
          renderModalGames(modalCategoriesContainer, e.target.value);
        });
      }
    }
  }

  function renderModalGames(container, filterQuery = '') {
    const query = filterQuery.toLowerCase().trim();
    const categories = window.GameData.categories;
    let html = '';

    categories.forEach((catName, idx) => {
      const allGamesInCat = window.GameData.getByCategory(catName);
      const matchingGames = query
        ? allGamesInCat.filter(g => g.title.toLowerCase().includes(query) || g.description.toLowerCase().includes(query))
        : allGamesInCat;

      if (matchingGames.length === 0) return;

      const isOpen = idx === 0 || query.length > 0;

      html += `
        <details class="modal-category-group" ${isOpen ? 'open' : ''}>
          <summary class="modal-category-summary">
            <span>${catName}</span>
            <span class="cat-count">· ${matchingGames.length}</span>
          </summary>
          <div class="modal-game-list">
            ${matchingGames.map(g => `
              <a href="/games/${g.slug}.html" class="modal-game-link" data-game-link="${g.slug}">
                <span class="modal-game-icon">${g.emoji || '💖'}</span>
                <span class="modal-game-info">
                  <span class="modal-game-title">${g.title}</span>
                  <span class="modal-game-meta">${g.questionCount || g.questions.length} questions · Free</span>
                </span>
                <span class="modal-game-arrow">↗</span>
              </a>
            `).join('')}
          </div>
        </details>
      `;
    });

    if (!html) {
      html = `
        <div style="padding: 2.5rem 1rem; text-align: center; color: var(--foreground-mute);">
          <div style="font-size: 2rem; margin-bottom: 0.5rem;">🔍</div>
          <p>No games found matching "<strong>${filterQuery}</strong>"</p>
        </div>
      `;
    }

    container.innerHTML = html;
  }

  window.LovelyNav = {
    init: initNavigation
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initNavigation);
  } else {
    initNavigation();
  }
})(typeof window !== 'undefined' ? window : this);
