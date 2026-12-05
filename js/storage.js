/**
 * Storage Helper - LocalStorage State Management
 */
(function(window) {
  'use strict';

  const PREFIX = 'lovely_';

  const Storage = {
    isAvailable: (function() {
      try {
        const testKey = '__test__';
        localStorage.setItem(testKey, testKey);
        localStorage.removeItem(testKey);
        return true;
      } catch (e) {
        return false;
      }
    })(),

    get(key, defaultValue = null) {
      if (!this.isAvailable) return defaultValue;
      try {
        const item = localStorage.getItem(PREFIX + key);
        return item ? JSON.parse(item) : defaultValue;
      } catch (e) {
        console.warn('Storage read error for key:', key, e);
        return defaultValue;
      }
    },

    set(key, value) {
      if (!this.isAvailable) return;
      try {
        localStorage.setItem(PREFIX + key, JSON.stringify(value));
      } catch (e) {
        console.warn('Storage write error for key:', key, e);
      }
    },

    remove(key) {
      if (!this.isAvailable) return;
      try {
        localStorage.removeItem(PREFIX + key);
      } catch (e) {
        console.warn('Storage delete error for key:', key, e);
      }
    },

    // Game progress helpers
    getProgress(slug) {
      return this.get(`prog_${slug}`, 0);
    },

    setProgress(slug, index) {
      this.set(`prog_${slug}`, index);
    },

    // Sound preference
    isSoundEnabled() {
      return this.get('sound_enabled', true);
    },

    setSoundEnabled(enabled) {
      this.set('sound_enabled', !!enabled);
    },

    // Votes storage
    recordVote(slug, questionIndex, choice) {
      const votes = this.get('votes', {});
      const gameVotes = votes[slug] || {};
      gameVotes[questionIndex] = choice;
      votes[slug] = gameVotes;
      this.set('votes', votes);
    },

    getVote(slug, questionIndex) {
      const votes = this.get('votes', {});
      return (votes[slug] && votes[slug][questionIndex]) || null;
    }
  };

  window.LovelyStorage = Storage;
})(typeof window !== 'undefined' ? window : this);
