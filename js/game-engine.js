/**
 * Game Engine - State Management & Interaction Orchestration
 */
(function(window) {
  'use strict';

  class GameEngine {
    constructor(slug, options = {}) {
      this.slug = slug;
      this.game = window.GameData ? window.GameData.getBySlug(slug) : null;
      this.currentIndex = 0;
      this.todMode = 'truth'; // for truth or dare
      this.options = options;

      this.stageContainer = options.stageContainer || document.getElementById('game-stage-container');
      this.counterEl = options.counterEl || document.getElementById('game-counter-display');
      this.progressFillEl = options.progressFillEl || document.getElementById('game-progress-bar');
      this.prevBtn = options.prevBtn || document.getElementById('btn-game-prev');
      this.nextBtn = options.nextBtn || document.getElementById('btn-game-next');
      this.shuffleBtn = options.shuffleBtn || document.getElementById('btn-game-shuffle');
      this.restartBtn = options.restartBtn || document.getElementById('btn-game-restart');
      this.shareBtn = options.shareBtn || document.getElementById('btn-game-share');

      this.init();
    }

    init() {
      if (!this.game) {
        console.error('Game not found for slug:', this.slug);
        return;
      }

      // Restore saved progress if available
      if (window.LovelyStorage && this.game.questions && this.game.questions.length > 0) {
        const saved = window.LovelyStorage.getProgress(this.slug);
        if (saved && saved < this.game.questions.length) {
          this.currentIndex = saved;
        }
      }

      this.bindToolbar();
      this.bindKeyboard();
      this.render();
      this.renderRelated();
    }

    bindToolbar() {
      if (this.prevBtn) {
        this.prevBtn.addEventListener('click', () => this.prev());
      }
      if (this.nextBtn) {
        this.nextBtn.addEventListener('click', () => this.next());
      }
      if (this.shuffleBtn) {
        this.shuffleBtn.addEventListener('click', () => this.shuffle());
      }
      if (this.restartBtn) {
        this.restartBtn.addEventListener('click', () => this.restart());
      }
      if (this.shareBtn) {
        this.shareBtn.addEventListener('click', () => this.share());
      }
    }

    bindKeyboard() {
      document.addEventListener('keydown', (e) => {
        // Prevent key events when typing in inputs
        if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;

        if (e.key === 'ArrowRight' || e.key === ' ') {
          if (e.key === ' ') e.preventDefault();
          this.next();
        } else if (e.key === 'ArrowLeft') {
          this.prev();
        }
      });
    }

    render() {
      if (!this.stageContainer || !this.game) return;

      const total = this.game.questions ? this.game.questions.length : 1;
      const current = Math.min(this.currentIndex + 1, total);

      // Update counters & progress
      if (this.counterEl) {
        this.counterEl.textContent = `Question ${current} of ${total}`;
      }
      if (this.progressFillEl) {
        const percent = Math.round((current / total) * 100);
        this.progressFillEl.style.width = `${percent}%`;
      }

      // Update Prev button state
      if (this.prevBtn) {
        if (this.currentIndex === 0) {
          this.prevBtn.setAttribute('disabled', 'true');
        } else {
          this.prevBtn.removeAttribute('disabled');
        }
      }

      // Save progress
      if (window.LovelyStorage) {
        window.LovelyStorage.setProgress(this.slug, this.currentIndex);
      }

      // Dispatch to specific renderer
      const type = this.game.type || 'cards';

      switch (type) {
        case 'two-choice':
          window.GameRenderer.renderTwoChoice(
            this.stageContainer,
            this.game,
            this.currentIndex,
            (choice) => {
              if (window.LovelyStorage) {
                window.LovelyStorage.recordVote(this.slug, this.currentIndex, choice);
              }
            },
            () => this.next()
          );
          break;

        case 'truth-or-dare':
          window.GameRenderer.renderTruthOrDare(
            this.stageContainer,
            this.game,
            this.currentIndex,
            this.todMode,
            (newMode) => {
              this.todMode = newMode;
              this.render();
            },
            () => this.next()
          );
          break;

        case 'timer':
          window.GameRenderer.renderTimerChallenge(
            this.stageContainer,
            this.game,
            this.currentIndex,
            () => this.next()
          );
          break;

        case 'true-false':
          window.GameRenderer.renderTrueFalse(
            this.stageContainer,
            this.game,
            this.currentIndex,
            (isCorrect) => {},
            () => this.next()
          );
          break;

        case 'partner-pick':
          window.GameRenderer.renderPartnerPick(
            this.stageContainer,
            this.game,
            this.currentIndex,
            (pick) => {}
          );
          break;

        case 'wheel':
          window.GameRenderer.renderWheel(this.stageContainer, this.game);
          break;

        case 'dice':
          window.GameRenderer.renderDice(this.stageContainer);
          break;

        case 'cards':
        default:
          window.GameRenderer.renderPromptCard(this.stageContainer, this.game, this.currentIndex);
          break;
      }
    }

    next() {
      if (!this.game.questions || this.game.questions.length <= 1) return;
      if (window.LovelyUtils) window.LovelyUtils.Sound.playClick();

      this.currentIndex = (this.currentIndex + 1) % this.game.questions.length;
      this.render();
    }

    prev() {
      if (this.currentIndex <= 0) return;
      if (window.LovelyUtils) window.LovelyUtils.Sound.playClick();

      this.currentIndex--;
      this.render();
    }

    shuffle() {
      if (!this.game.questions || this.game.questions.length <= 1) return;
      if (window.LovelyUtils) window.LovelyUtils.Sound.playClick();

      let nextIdx = Math.floor(Math.random() * this.game.questions.length);
      if (nextIdx === this.currentIndex) {
        nextIdx = (nextIdx + 1) % this.game.questions.length;
      }
      this.currentIndex = nextIdx;
      this.render();
    }

    restart() {
      if (window.LovelyUtils) window.LovelyUtils.Sound.playClick();
      this.currentIndex = 0;
      this.render();
    }

    share() {
      if (window.LovelyUtils) {
        window.LovelyUtils.shareOrCopy({
          title: `${this.game.title} — Couples Game`,
          text: `Playing ${this.game.title} together on Lovely! Try it free:`,
          url: window.location.href
        });
      }
    }

    renderRelated() {
      const relatedGrid = document.getElementById('related-games-grid');
      if (!relatedGrid || !window.GameData) return;

      const categoryGames = window.GameData.getByCategory(this.game.category)
        .filter(g => g.slug !== this.slug)
        .slice(0, 3);

      relatedGrid.innerHTML = categoryGames.map(game => `
        <a href="/games/${game.slug}.html" class="game-card" data-category="${game.category}">
          <div class="game-card-top">
            <span class="game-card-icon">${game.emoji || '💖'}</span>
            <span class="badge-free">Free</span>
          </div>
          <h4 class="game-card-title">${game.title}</h4>
          <p class="game-card-desc">${game.description || (game.questions.length + ' questions')}</p>
          <div class="game-card-bottom">
            <span>${game.questionCount || game.questions.length} questions</span>
            <span class="play-cta">Play →</span>
          </div>
        </a>
      `).join('');
    }
  }

  window.GameEngine = GameEngine;

})(typeof window !== 'undefined' ? window : this);
