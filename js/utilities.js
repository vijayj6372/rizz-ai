/**
 * Utilities - Audio, Toast, Confetti & Sharing
 */
(function(window) {
  'use strict';

  // --- Audio Player ---
  let audioContext = null;
  const audioCache = {};

  const Sound = {
    playClick() {
      if (!window.LovelyStorage || !window.LovelyStorage.isSoundEnabled()) return;

      try {
        if (!audioCache.click) {
          audioCache.click = new Audio('/assets/audio/btnClick.wav');
          audioCache.click.volume = 0.45;
        }
        audioCache.click.currentTime = 0;
        const playPromise = audioCache.click.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {
            // Fallback to Web Audio synthesized soft pop
            Sound.synthesizePop();
          });
        }
      } catch (e) {
        Sound.synthesizePop();
      }
    },

    playSuccess() {
      if (!window.LovelyStorage || !window.LovelyStorage.isSoundEnabled()) return;
      Sound.synthesizeChime();
    },

    synthesizePop() {
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        if (!audioContext) audioContext = new AudioCtx();
        if (audioContext.state === 'suspended') audioContext.resume();

        const osc = audioContext.createOscillator();
        const gain = audioContext.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(420, audioContext.currentTime);
        osc.frequency.exponentialRampToValueAtTime(120, audioContext.currentTime + 0.08);

        gain.gain.setValueAtTime(0.12, audioContext.currentTime);
        gain.gain.linearRampToValueAtTime(0.01, audioContext.currentTime + 0.08);

        osc.connect(gain);
        gain.connect(audioContext.destination);
        osc.start();
        osc.stop(audioContext.currentTime + 0.09);
      } catch (e) {}
    },

    synthesizeChime() {
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        if (!audioContext) audioContext = new AudioCtx();
        if (audioContext.state === 'suspended') audioContext.resume();

        [523.25, 659.25, 783.99].forEach((freq, idx) => {
          const osc = audioContext.createOscillator();
          const gain = audioContext.createGain();
          osc.type = 'triangle';
          osc.frequency.value = freq;
          const startTime = audioContext.currentTime + (idx * 0.07);
          gain.gain.setValueAtTime(0.1, startTime);
          gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.35);
          osc.connect(gain);
          gain.connect(audioContext.destination);
          osc.start(startTime);
          osc.stop(startTime + 0.36);
        });
      } catch (e) {}
    }
  };

  // --- Toast Notification ---
  let toastEl = null;
  let toastTimer = null;

  function showToast(message, duration = 2400) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'toast-container';
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, duration);
  }

  // --- Confetti Cannon (Zero dependency) ---
  function fireConfetti() {
    try {
      const canvas = document.createElement('canvas');
      canvas.style.position = 'fixed';
      canvas.style.top = '0';
      canvas.style.left = '0';
      canvas.style.width = '100vw';
      canvas.style.height = '100vh';
      canvas.style.pointerEvents = 'none';
      canvas.style.zIndex = '9999';
      document.body.appendChild(canvas);

      const ctx = canvas.getContext('2d');
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      const particles = [];
      const colors = ['#d9476b', '#a02049', '#fbe4ec', '#f5efe6', '#a66a22', '#2d3d5c'];

      for (let i = 0; i < 70; i++) {
        particles.push({
          x: canvas.width / 2,
          y: canvas.height / 2,
          w: Math.random() * 8 + 4,
          h: Math.random() * 8 + 4,
          vx: (Math.random() - 0.5) * 16,
          vy: (Math.random() - 0.7) * 16,
          color: colors[Math.floor(Math.random() * colors.length)],
          rotation: Math.random() * 360,
          vRot: (Math.random() - 0.5) * 10,
          opacity: 1
        });
      }

      let animId;
      const startTime = performance.now();

      function step(now) {
        const elapsed = now - startTime;
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(p => {
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.35; // gravity
          p.rotation += p.vRot;
          p.opacity = Math.max(0, 1 - (elapsed / 1600));

          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rotation * Math.PI) / 180);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = p.opacity;
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          ctx.restore();
        });

        if (elapsed < 1600) {
          animId = requestAnimationFrame(step);
        } else {
          cancelAnimationFrame(animId);
          canvas.remove();
        }
      }

      requestAnimationFrame(step);
    } catch (e) {
      console.warn('Confetti error:', e);
    }
  }

  // --- Share or Copy Helper ---
  async function shareOrCopy(data) {
    Sound.playClick();
    const shareData = {
      title: data.title || 'Lovely — Couples Games',
      text: data.text || 'Check out this game on Lovely!',
      url: data.url || window.location.href
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (err) {
        if (err.name === 'AbortError') return;
      }
    }

    // Fallback: Clipboard copy
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(shareData.url);
        showToast('Link copied to clipboard! 📋');
        return;
      } catch (e) {}
    }

    // Final fallback
    const input = document.createElement('input');
    input.value = shareData.url;
    document.body.appendChild(input);
    input.select();
    document.execCommand('copy');
    input.remove();
    showToast('Link copied to clipboard! 📋');
  }

  window.LovelyUtils = {
    Sound,
    showToast,
    fireConfetti,
    shareOrCopy
  };

})(typeof window !== 'undefined' ? window : this);
