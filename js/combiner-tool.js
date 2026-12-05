/**
 * Couple Name Combiner & Compatibility Calculator Tool
 */
(function(window) {
  'use strict';

  function initNameCombiner(containerId = 'combiner-tool-container') {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = `
      <div class="combiner-box">
        <h3 style="font-size: 1.5rem; font-weight: 700; text-align: center; color: var(--foreground); margin-bottom: 0.5rem;">
          Mix Two Names into One
        </h3>
        <p style="font-size: 0.95rem; color: var(--foreground-mute); text-align: center; margin-bottom: 1.5rem;">
          Generate Bennifer-style blends, wedding hashtags, and your couple compatibility score in seconds.
        </p>

        <form id="combiner-form" onsubmit="return false;">
          <div class="combiner-inputs-grid">
            <div>
              <label style="display: block; font-size: 0.85rem; font-weight: 600; color: var(--foreground-soft); margin-bottom: 0.35rem;">
                Partner 1:
              </label>
              <input type="text" id="partner1-input" class="combiner-input" placeholder="e.g. Jennifer" maxlength="24" required>
            </div>
            <div class="combiner-ampersand">&amp;</div>
            <div>
              <label style="display: block; font-size: 0.85rem; font-weight: 600; color: var(--foreground-soft); margin-bottom: 0.35rem;">
                Partner 2:
              </label>
              <input type="text" id="partner2-input" class="combiner-input" placeholder="e.g. Ben" maxlength="24" required>
            </div>
          </div>

          <div style="text-align: center; margin-top: 1.5rem;">
            <button type="submit" class="btn btn-rose btn-lg" id="generate-names-btn">
              ✨ Combine Names &amp; Calculate
            </button>
          </div>
        </form>

        <div id="combiner-results" style="display: none; margin-top: 2.25rem;">
          <!-- Compatibility Meter -->
          <div style="background: var(--tint); border-radius: var(--radius-2xl); padding: 1.5rem; border: 1px solid var(--line); text-align: center; margin-bottom: 1.75rem;">
            <span style="font-size: 0.82rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: var(--rose);">
              Couple Compatibility Score
            </span>
            <div id="compat-score-num" style="font-size: 3.5rem; font-weight: 800; font-family: var(--font-serif); color: var(--foreground); line-height: 1.1; margin: 0.35rem 0;">
              94%
            </div>
            <p id="compat-verdict" style="font-size: 1.1rem; font-weight: 600; color: var(--rose-deep); margin-bottom: 0.35rem;">
              Cosmic Chemistry
            </p>
            <p id="compat-details" style="font-size: 0.9rem; color: var(--foreground-mute); max-width: 480px; margin: 0 auto;">
              Your combined rhythm generates unmatched playful warmth and enduring loyalty.
            </p>
          </div>

          <!-- Generated Ship Names -->
          <h4 style="font-size: 1.05rem; font-weight: 700; color: var(--foreground); margin-bottom: 0.75rem;">
            💑 Blended Couple Names:
          </h4>
          <div class="name-results-grid" id="blended-names-list"></div>

          <!-- Wedding Hashtags -->
          <h4 style="font-size: 1.05rem; font-weight: 700; color: var(--foreground); margin-top: 1.75rem; margin-bottom: 0.75rem;">
            💍 Wedding &amp; Couple Hashtags:
          </h4>
          <div class="name-results-grid" id="hashtags-list"></div>
        </div>
      </div>
    `;

    const form = container.querySelector('#combiner-form');
    const p1Input = container.querySelector('#partner1-input');
    const p2Input = container.querySelector('#partner2-input');
    const resultsArea = container.querySelector('#combiner-results');

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const n1 = (p1Input.value || '').trim();
      const n2 = (p2Input.value || '').trim();

      if (!n1 || !n2) return;

      if (window.LovelyUtils) {
        window.LovelyUtils.Sound.playSuccess();
        window.LovelyUtils.fireConfetti();
      }

      generateBlends(n1, n2);
      resultsArea.style.display = 'block';
      resultsArea.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });

    function generateBlends(name1, name2) {
      const clean1 = name1.charAt(0).toUpperCase() + name1.slice(1).toLowerCase();
      const clean2 = name2.charAt(0).toUpperCase() + name2.slice(1).toLowerCase();

      // Combinations algorithm
      const mid1 = Math.ceil(clean1.length / 2);
      const mid2 = Math.floor(clean2.length / 2);

      const blend1 = clean1.slice(0, mid1) + clean2.slice(mid2);
      const blend2 = clean2.slice(0, mid2) + clean1.slice(mid1);
      const blend3 = clean1.slice(0, 3) + clean2.slice(-3);
      const blend4 = clean2.slice(0, 3) + clean1.slice(-3);
      const blend5 = clean1.slice(0, 2) + clean2.slice(2);
      const blend6 = clean2.slice(0, 2) + clean1.slice(2);

      const uniqueBlends = Array.from(new Set([blend1, blend2, blend3, blend4, blend5, blend6]))
        .filter(b => b.length > 2 && b !== clean1 && b !== clean2)
        .map(b => b.charAt(0).toUpperCase() + b.slice(1).toLowerCase());

      const blendsGrid = container.querySelector('#blended-names-list');
      blendsGrid.innerHTML = uniqueBlends.map(b => `
        <div class="combined-name-pill">
          <span>${b}</span>
          <button type="button" class="btn-copy-name" data-copy="${b}">Copy</button>
        </div>
      `).join('');

      // Hashtags
      const hashtags = [
        `#${clean1}And${clean2}`,
        `#MeetThe${uniqueBlends[0] || clean1 + clean2}s`,
        `#Forever${uniqueBlends[1] || clean2 + clean1}`,
        `#Team${uniqueBlends[0] || clean1}`,
        `#${uniqueBlends[0]}2026`,
        `#${clean1}Got${clean2}`
      ];

      const hashGrid = container.querySelector('#hashtags-list');
      hashGrid.innerHTML = hashtags.map(h => `
        <div class="combined-name-pill">
          <span style="font-size: 0.88rem;">${h}</span>
          <button type="button" class="btn-copy-name" data-copy="${h}">Copy</button>
        </div>
      `).join('');

      // Deterministic Compatibility calculation
      let hash = 0;
      const combinedStr = (clean1 + clean2).toLowerCase();
      for (let i = 0; i < combinedStr.length; i++) {
        hash = ((hash << 5) - hash) + combinedStr.charCodeAt(i);
        hash |= 0;
      }
      const score = 82 + (Math.abs(hash) % 18); // score between 82% and 99%

      const scoreNumEl = container.querySelector('#compat-score-num');
      const scoreVerdictEl = container.querySelector('#compat-verdict');
      const scoreDetailsEl = container.querySelector('#compat-details');

      scoreNumEl.textContent = `${score}%`;

      if (score >= 95) {
        scoreVerdictEl.textContent = '🌟 Written in the Stars';
        scoreDetailsEl.textContent = 'Rare intuitive harmony. You balance each other effortlessly and turn ordinary moments into treasured memories.';
      } else if (score >= 90) {
        scoreVerdictEl.textContent = '🔥 Cosmic Chemistry';
        scoreDetailsEl.textContent = 'Playful banter, deep physical resonance, and mutual respect. You bring out the boldest, happiest side of each other.';
      } else {
        scoreVerdictEl.textContent = '💖 Steadfast Sweethearts';
        scoreDetailsEl.textContent = 'Grounding emotional trust and steady loyalty. Your connection deepens with every thoughtful conversation.';
      }

      // Copy buttons listener
      container.querySelectorAll('.btn-copy-name').forEach(btn => {
        btn.addEventListener('click', () => {
          const text = btn.getAttribute('data-copy');
          if (window.LovelyUtils) {
            window.LovelyUtils.shareOrCopy({
              url: text
            });
          }
        });
      });
    }
  }

  window.LovelyCombiner = {
    init: initNameCombiner
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => initNameCombiner());
  } else {
    initNameCombiner();
  }
})(typeof window !== 'undefined' ? window : this);
