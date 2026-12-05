/**
 * Game Renderer - Specialized UI Renderers for All 8 Game Mechanics
 * Fully localized & synchronized with LanguageContext (rizz_app_language)
 */
(function(window) {
  'use strict';

  // --- Multi-language UI Strings matching LanguageContext ---
  const GAME_I18N = {
    en: {
      voteHint: "Pick an option to reveal what other couples chose",
      afterVoteHint: "Ask your partner why they chose their answer!",
      next: "Next →",
      truth: "Truth",
      dare: "Dare",
      startClock: "⏱️ Start 5s Clock",
      restartClock: "Restart Clock",
      nextChallenge: "Next Challenge →",
      tryAgain: "Try Again",
      trueOrFalse: "True or False?",
      trueBtn: "True 👍",
      falseBtn: "False 👎",
      correct: "🎉 Correct!",
      notQuite: "❌ Not quite! The answer is",
      partner1: "Partner 1",
      partner2: "Partner 2",
      bothOfUs: "Both of Us 🤝",
      neither: "Neither 🤷",
      spinWheel: "🎡 Spin the Wheel",
      action: "Action",
      location: "Location",
      duration: "Duration",
      rollDice: "🎲 Roll the Dice",
      diceActions: [
        { label: "Kiss", emoji: "💋" },
        { label: "Hug", emoji: "🤗" },
        { label: "Massage", emoji: "💆" },
        { label: "Whisper", emoji: "🤫" },
        { label: "Compliment", emoji: "💬" },
        { label: "Dance", emoji: "💃" }
      ],
      diceLocations: [
        { label: "Neck", emoji: "✨" },
        { label: "Lips", emoji: "💄" },
        { label: "Shoulder", emoji: "💪" },
        { label: "Ear", emoji: "👂" },
        { label: "Hands", emoji: "🤝" },
        { label: "Cheek", emoji: "😊" }
      ],
      diceModifiers: [
        { label: "10 Seconds", emoji: "⏱️" },
        { label: "30 Seconds", emoji: "⏳" },
        { label: "Slowly", emoji: "🐌" },
        { label: "Passionately", emoji: "🔥" },
        { label: "Twice", emoji: "✌️" },
        { label: "Gently", emoji: "🕊️" }
      ]
    },
    es: {
      voteHint: "Elige una opción para ver qué votaron otras parejas",
      afterVoteHint: "¡Pregúntale a tu pareja por qué eligió esa opción!",
      next: "Siguiente →",
      truth: "Verdad",
      dare: "Reto",
      startClock: "⏱️ Iniciar reloj (5s)",
      restartClock: "Reiniciar reloj",
      nextChallenge: "Siguiente reto →",
      tryAgain: "Intentar de nuevo",
      trueOrFalse: "¿Verdadero o Falso?",
      trueBtn: "Verdadero 👍",
      falseBtn: "Falso 👎",
      correct: "🎉 ¡Correcto!",
      notQuite: "❌ ¡Casi! La respuesta es",
      partner1: "Pareja 1",
      partner2: "Pareja 2",
      bothOfUs: "Ambos 🤝",
      neither: "Ninguno 🤷",
      spinWheel: "🎡 Girar la Ruleta",
      action: "Acción",
      location: "Lugar",
      duration: "Duración",
      rollDice: "🎲 Lanzar los Dados",
      diceActions: [
        { label: "Besar", emoji: "💋" },
        { label: "Abrazar", emoji: "🤗" },
        { label: "Masajear", emoji: "💆" },
        { label: "Susurrar", emoji: "🤫" },
        { label: "Halagar", emoji: "💬" },
        { label: "Bailar", emoji: "💃" }
      ],
      diceLocations: [
        { label: "Cuello", emoji: "✨" },
        { label: "Labios", emoji: "💄" },
        { label: "Hombro", emoji: "💪" },
        { label: "Oreja", emoji: "👂" },
        { label: "Manos", emoji: "🤝" },
        { label: "Mejilla", emoji: "😊" }
      ],
      diceModifiers: [
        { label: "10 Segundos", emoji: "⏱️" },
        { label: "30 Segundos", emoji: "⏳" },
        { label: "Lentamente", emoji: "🐌" },
        { label: "Con pasión", emoji: "🔥" },
        { label: "Dos veces", emoji: "✌️" },
        { label: "Suavemente", emoji: "🕊️" }
      ]
    },
    pt: {
      voteHint: "Escolha uma opção para ver o que outros casais votaram",
      afterVoteHint: "Pergunte ao seu amor por que escolheu essa resposta!",
      next: "Próximo →",
      truth: "Verdade",
      dare: "Desafio",
      startClock: "⏱️ Iniciar 5s",
      restartClock: "Reiniciar",
      nextChallenge: "Próximo desafio →",
      tryAgain: "Tentar de novo",
      trueOrFalse: "Verdadeiro ou Falso?",
      trueBtn: "Verdadeiro 👍",
      falseBtn: "Falso 👎",
      correct: "🎉 Correto!",
      notQuite: "❌ Quase! A resposta é",
      partner1: "Parceiro 1",
      partner2: "Parceiro 2",
      bothOfUs: "Nós dois 🤝",
      neither: "Nenhum 🤷",
      spinWheel: "🎡 Girar a Roleta",
      action: "Ação",
      location: "Local",
      duration: "Duração",
      rollDice: "🎲 Rolar os Dados",
      diceActions: [
        { label: "Beijar", emoji: "💋" },
        { label: "Abraçar", emoji: "🤗" },
        { label: "Massagear", emoji: "💆" },
        { label: "Sussurrar", emoji: "🤫" },
        { label: "Elogiar", emoji: "💬" },
        { label: "Dançar", emoji: "💃" }
      ],
      diceLocations: [
        { label: "Pescoço", emoji: "✨" },
        { label: "Lábios", emoji: "💄" },
        { label: "Ombro", emoji: "💪" },
        { label: "Orelha", emoji: "👂" },
        { label: "Mãos", emoji: "🤝" },
        { label: "Bochecha", emoji: "😊" }
      ],
      diceModifiers: [
        { label: "10 Segundos", emoji: "⏱️" },
        { label: "30 Segundos", emoji: "⏳" },
        { label: "Devagar", emoji: "🐌" },
        { label: "Com paixão", emoji: "🔥" },
        { label: "Duas vezes", emoji: "✌️" },
        { label: "Suavemente", emoji: "🕊️" }
      ]
    },
    de: {
      voteHint: "Wähle eine Option, um die Stimmen anderer Paare zu sehen",
      afterVoteHint: "Frag deinen Partner, warum er das gewählt hat!",
      next: "Weiter →",
      truth: "Wahrheit",
      dare: "Pflicht",
      startClock: "⏱️ 5s Countdown",
      restartClock: "Neu starten",
      nextChallenge: "Nächste Runde →",
      tryAgain: "Nochmal versuchen",
      trueOrFalse: "Wahr oder Falsch?",
      trueBtn: "Wahr 👍",
      falseBtn: "Falsch 👎",
      correct: "🎉 Richtig!",
      notQuite: "❌ Leider falsch! Die Antwort ist",
      partner1: "Partner 1",
      partner2: "Partner 2",
      bothOfUs: "Wir beide 🤝",
      neither: "Keiner 🤷",
      spinWheel: "🎡 Glücksrad drehen",
      action: "Aktion",
      location: "Stelle",
      duration: "Dauer",
      rollDice: "🎲 Würfel rollen",
      diceActions: [
        { label: "Küss", emoji: "💋" },
        { label: "Umarme", emoji: "🤗" },
        { label: "Massiere", emoji: "💆" },
        { label: "Flüstere", emoji: "🤫" },
        { label: "Kompliment", emoji: "💬" },
        { label: "Tanze", emoji: "💃" }
      ],
      diceLocations: [
        { label: "Hals", emoji: "✨" },
        { label: "Lippen", emoji: "💄" },
        { label: "Schulter", emoji: "💪" },
        { label: "Ohr", emoji: "👂" },
        { label: "Hände", emoji: "🤝" },
        { label: "Wange", emoji: "😊" }
      ],
      diceModifiers: [
        { label: "10 Sekunden", emoji: "⏱️" },
        { label: "30 Sekunden", emoji: "⏳" },
        { label: "Langsam", emoji: "🐌" },
        { label: "Leidenschaftlich", emoji: "🔥" },
        { label: "Zweimal", emoji: "✌️" },
        { label: "Zärtlich", emoji: "🕊️" }
      ]
    },
    fr: {
      voteHint: "Choisissez une option pour voir ce que d'autres couples ont choisi",
      afterVoteHint: "Demandez à votre partenaire pourquoi il a choisi cela !",
      next: "Suivant →",
      truth: "Action",
      dare: "Vérité",
      startClock: "⏱️ Lancer le chrono (5s)",
      restartClock: "Recommencer",
      nextChallenge: "Défi suivant →",
      tryAgain: "Réessayer",
      trueOrFalse: "Vrai ou Faux ?",
      trueBtn: "Vrai 👍",
      falseBtn: "Faux 👎",
      correct: "🎉 Exact !",
      notQuite: "❌ Pas tout à fait ! La réponse est",
      partner1: "Partenaire 1",
      partner2: "Partenaire 2",
      bothOfUs: "Tous les deux 🤝",
      neither: "Aucun 🤷",
      spinWheel: "🎡 Tourner la Roue",
      action: "Action",
      location: "Endroit",
      duration: "Durée",
      rollDice: "🎲 Lancer les Dés",
      diceActions: [
        { label: "Embrasser", emoji: "💋" },
        { label: "Câliner", emoji: "🤗" },
        { label: "Masser", emoji: "💆" },
        { label: "Chuchoter", emoji: "🤫" },
        { label: "Complimenter", emoji: "💬" },
        { label: "Danser", emoji: "💃" }
      ],
      diceLocations: [
        { label: "Cou", emoji: "✨" },
        { label: "Lèvres", emoji: "💄" },
        { label: "Épaule", emoji: "💪" },
        { label: "Oreille", emoji: "👂" },
        { label: "Mains", emoji: "🤝" },
        { label: "Joue", emoji: "😊" }
      ],
      diceModifiers: [
        { label: "10 Secondes", emoji: "⏱️" },
        { label: "30 Secondes", emoji: "⏳" },
        { label: "Lentement", emoji: "🐌" },
        { label: "Passionnément", emoji: "🔥" },
        { label: "Deux fois", emoji: "✌️" },
        { label: "Doucement", emoji: "🕊️" }
      ]
    }
  };

  function getI18n() {
    try {
      const saved = localStorage.getItem('rizz_app_language');
      if (saved && GAME_I18N[saved]) return GAME_I18N[saved];
    } catch {
      // Ignore storage errors
    }
    return GAME_I18N.en;
  }

  const GameRenderer = {

    // 1. Two-Choice Renderer (WYR, This or That)
    renderTwoChoice(container, game, questionIndex, onVote, onNext) {
      const q = game.questions[questionIndex];
      if (!q) return;

      const i18n = getI18n();
      const optA = q.optionA || q.textA || 'Option A';
      const optB = q.optionB || q.textB || 'Option B';
      const percentA = q.percentA || 54;
      const percentB = 100 - percentA;

      container.innerHTML = `
        <div class="two-choice-stage">
          <div class="choice-grid" role="group" aria-label="Which do you prefer?">
            <button type="button" class="choice-card-btn choice-card--a" data-choice="A">
              <span>${optA}</span>
              <div class="choice-percent-bar" style="width: 0%;"></div>
              <span class="choice-percent-text">${percentA}%</span>
            </button>

            <span class="choice-divider">/</span>

            <button type="button" class="choice-card-btn choice-card--b" data-choice="B">
              <span>${optB}</span>
              <div class="choice-percent-bar" style="width: 0%;"></div>
              <span class="choice-percent-text">${percentB}%</span>
            </button>
          </div>

          <div class="featured-game-footer">
            <span class="vote-hint">${i18n.voteHint}</span>
            <button type="button" class="game-next-btn" id="choice-next-btn" disabled>
              ${i18n.next}
            </button>
          </div>
        </div>
      `;

      const btnA = container.querySelector('.choice-card--a');
      const btnB = container.querySelector('.choice-card--b');
      const nextBtn = container.querySelector('#choice-next-btn');
      const hintEl = container.querySelector('.vote-hint');

      function selectChoice(choice) {
        if (window.LovelyUtils) window.LovelyUtils.Sound.playClick();
        btnA.classList.add('has-voted');
        btnB.classList.add('has-voted');

        btnA.querySelector('.choice-percent-bar').style.width = `${percentA}%`;
        btnB.querySelector('.choice-percent-bar').style.width = `${percentB}%`;

        if (choice === 'A') {
          btnA.classList.add('is-selected');
          btnB.classList.remove('is-selected');
        } else {
          btnB.classList.add('is-selected');
          btnA.classList.remove('is-selected');
        }

        hintEl.textContent = i18n.afterVoteHint;
        nextBtn.removeAttribute('disabled');
        if (onVote) onVote(choice);
      }

      btnA.addEventListener('click', () => selectChoice('A'));
      btnB.addEventListener('click', () => selectChoice('B'));

      nextBtn.addEventListener('click', () => {
        if (window.LovelyUtils) window.LovelyUtils.Sound.playClick();
        if (onNext) onNext();
      });
    },

    // 2. Truth or Dare Renderer
    renderTruthOrDare(container, game, questionIndex, currentMode, onModeChange, onNext) {
      const q = game.questions[questionIndex] || {};
      const i18n = getI18n();
      const promptText = currentMode === 'truth'
        ? (q.truth || "What was your very first impression of me?")
        : (q.dare || "Do your best impression of me for 30 seconds.");

      container.innerHTML = `
        <div class="tod-container">
          <div class="tod-mode-selector">
            <button type="button" class="tod-toggle-btn ${currentMode === 'truth' ? 'is-active' : ''}" data-mode="truth">
              💬 ${i18n.truth}
            </button>
            <button type="button" class="tod-toggle-btn ${currentMode === 'dare' ? 'is-active' : ''}" data-mode="dare">
              🔥 ${i18n.dare}
            </button>
          </div>

          <div class="tod-card ${currentMode}">
            <span class="tod-type-badge">${currentMode.toUpperCase()}</span>
            <p class="game-prompt-text">${promptText}</p>
          </div>

          <div style="margin-top: 1.5rem; text-align: center;">
            <button type="button" class="btn btn-outline" id="tod-next-btn">
              ${i18n.next}
            </button>
          </div>
        </div>
      `;

      const todNextBtn = container.querySelector('#tod-next-btn');
      if (todNextBtn && onNext) {
        todNextBtn.addEventListener('click', () => {
          if (window.LovelyUtils) window.LovelyUtils.Sound.playClick();
          onNext();
        });
      }

      container.querySelectorAll('.tod-toggle-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const mode = btn.getAttribute('data-mode');
          if (window.LovelyUtils) window.LovelyUtils.Sound.playClick();
          if (onModeChange) onModeChange(mode);
        });
      });
    },

    // 3. Timed Challenge Renderer (5-Second Rule)
    renderTimerChallenge(container, game, questionIndex, onNext) {
      const q = game.questions[questionIndex] || {};
      const i18n = getI18n();
      const challengeText = q.text || "Name 3 things that make your partner smile.";

      container.innerHTML = `
        <div class="timer-game-box">
          <div class="timer-circle-wrap">
            <svg class="timer-svg" viewBox="0 0 100 100">
              <circle class="timer-track" cx="50" cy="50" r="42"></circle>
              <circle class="timer-bar" id="timer-progress-circle" cx="50" cy="50" r="42" stroke-dasharray="264" stroke-dashoffset="0"></circle>
            </svg>
            <div class="timer-number" id="timer-display-num">5</div>
          </div>

          <div class="timer-prompt" id="timer-challenge-text">
            "${challengeText}"
          </div>

          <div style="display: flex; gap: 0.75rem; justify-content: center; flex-wrap: wrap;">
            <button type="button" class="btn btn-rose btn-lg" id="timer-start-btn">
              ${i18n.startClock}
            </button>
            <button type="button" class="btn btn-outline" id="timer-next-btn">
              ${i18n.nextChallenge}
            </button>
          </div>
        </div>
      `;

      const startBtn = container.querySelector('#timer-start-btn');
      const nextBtn = container.querySelector('#timer-next-btn');
      const circleEl = container.querySelector('#timer-progress-circle');
      const numEl = container.querySelector('#timer-display-num');

      let timerId = null;
      const circumference = 264;

      function startTimer() {
        if (window.LovelyUtils) window.LovelyUtils.Sound.playClick();
        if (timerId) clearInterval(timerId);

        numEl.textContent = '5';
        circleEl.style.stroke = 'var(--rose)';
        circleEl.style.strokeDashoffset = '0';
        startBtn.textContent = i18n.restartClock;

        const startTime = Date.now();
        const totalDuration = 5000;

        timerId = setInterval(() => {
          const elapsed = Date.now() - startTime;
          const remaining = Math.max(0, totalDuration - elapsed);
          const secondsRemaining = Math.ceil(remaining / 1000);
          numEl.textContent = secondsRemaining;

          const progress = elapsed / totalDuration;
          const offset = circumference * progress;
          circleEl.style.strokeDashoffset = offset;

          if (remaining <= 0) {
            clearInterval(timerId);
            numEl.textContent = '⏰';
            circleEl.style.stroke = 'var(--error)';
            if (window.LovelyUtils) window.LovelyUtils.Sound.synthesizePop();
            startBtn.textContent = i18n.tryAgain;
          }
        }, 50);
      }

      startBtn.addEventListener('click', startTimer);

      nextBtn.addEventListener('click', () => {
        if (timerId) clearInterval(timerId);
        if (window.LovelyUtils) window.LovelyUtils.Sound.playClick();
        if (onNext) onNext();
      });
    },

    // 4. Standard Prompt Card Renderer (Flip / Slide)
    renderPromptCard(container, game, questionIndex) {
      const q = game.questions[questionIndex] || {};
      const promptText = typeof q === 'string' ? q : (q.text || q.question || q.prompt || JSON.stringify(q));

      container.innerHTML = `
        <div class="game-card-surface" data-category="${game.category}">
          <p class="game-prompt-text">"${promptText}"</p>
        </div>
      `;
    },

    // 5. True or False Renderer
    renderTrueFalse(container, game, questionIndex, onAnswer, onNext) {
      const q = game.questions[questionIndex] || {};
      const i18n = getI18n();
      const statement = q.text || "An octopus has three hearts.";
      const correctAnswer = q.answer === true;
      const explanation = q.explanation || "Two hearts pump blood to the gills, while a third pumps it to the rest of the body.";

      container.innerHTML = `
        <div class="game-card-surface" data-category="${game.category}">
          <span style="font-size: 0.85rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; opacity: 0.8; margin-bottom: 1rem;">
            ${i18n.trueOrFalse}
          </span>
          <p class="game-prompt-text">"${statement}"</p>

          <div class="tf-actions" id="tf-buttons">
            <button type="button" class="btn-tf" data-val="true">${i18n.trueBtn}</button>
            <button type="button" class="btn-tf" data-val="false">${i18n.falseBtn}</button>
          </div>

          <div class="tf-explanation" id="tf-explanation-box" style="display: none;">
            <div id="tf-result-badge" style="font-weight: 700; font-size: 1.1rem; margin-bottom: 0.5rem;"></div>
            <p>${explanation}</p>
            <div style="margin-top: 1rem; text-align: center;">
              <button type="button" class="btn btn-outline btn-sm" id="tf-next-btn">
                ${i18n.next}
              </button>
            </div>
          </div>
        </div>
      `;

      const expBox = container.querySelector('#tf-explanation-box');
      const badge = container.querySelector('#tf-result-badge');
      const tfNextBtn = container.querySelector('#tf-next-btn');

      if (tfNextBtn && onNext) {
        tfNextBtn.addEventListener('click', () => {
          if (window.LovelyUtils) window.LovelyUtils.Sound.playClick();
          onNext();
        });
      }

      container.querySelectorAll('.btn-tf').forEach(btn => {
        btn.addEventListener('click', () => {
          if (window.LovelyUtils) window.LovelyUtils.Sound.playClick();
          const chosen = btn.getAttribute('data-val') === 'true';
          const isCorrect = chosen === correctAnswer;

          expBox.style.display = 'block';
          if (isCorrect) {
            badge.textContent = i18n.correct;
            badge.style.color = '#7bf1a8';
            if (window.LovelyUtils) window.LovelyUtils.Sound.playSuccess();
          } else {
            badge.textContent = `${i18n.notQuite} ${correctAnswer ? 'True' : 'False'}.`;
            badge.style.color = '#ffb3ba';
          }

          if (onAnswer) onAnswer(isCorrect);
        });
      });
    },

    // 6. Partner Guess Renderer (Most Likely To)
    renderPartnerPick(container, game, questionIndex, onPick) {
      const q = game.questions[questionIndex] || {};
      const i18n = getI18n();
      const promptText = q.text || "Who is most likely to fall asleep during a movie?";

      container.innerHTML = `
        <div class="game-card-surface" data-category="${game.category}">
          <p class="game-prompt-text">"${promptText}"</p>

          <div class="partner-pick-grid">
            <button type="button" class="partner-btn" data-pick="p1">${i18n.partner1}</button>
            <button type="button" class="partner-btn" data-pick="p2">${i18n.partner2}</button>
            <button type="button" class="partner-btn" data-pick="both">${i18n.bothOfUs}</button>
            <button type="button" class="partner-btn" data-pick="neither">${i18n.neither}</button>
          </div>
        </div>
      `;

      container.querySelectorAll('.partner-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          if (window.LovelyUtils) window.LovelyUtils.Sound.playClick();
          container.querySelectorAll('.partner-btn').forEach(b => b.classList.remove('is-active'));
          btn.classList.add('is-active');
          if (onPick) onPick(btn.getAttribute('data-pick'));
        });
      });
    },

    // 7. Spin the Wheel Renderer
    renderWheel(container, game) {
      const i18n = getI18n();
      const slices = game.questions && game.questions.length > 0 ? game.questions : [
        { text: "Cook a meal from a random country", emoji: "🍳" },
        { text: "Give each other a 5-minute massage", emoji: "💆" },
        { text: "Watch the next movie in your watchlist", emoji: "🎬" },
        { text: "Play a board game or card game", emoji: "🎲" },
        { text: "Go for a night walk and talk dreams", emoji: "🌙" },
        { text: "Build a blanket fort and hang out", emoji: "🏰" },
        { text: "Couple workout challenge", emoji: "💪" },
        { text: "Dance to 3 slow songs", emoji: "💃" }
      ];

      container.innerHTML = `
        <div class="wheel-container">
          <div class="wheel-wrapper">
            <div class="wheel-pointer"></div>
            <canvas id="spin-canvas" class="wheel-canvas" width="400" height="400"></canvas>
            <div class="wheel-center-hub">🎡</div>
          </div>

          <div id="wheel-winner-box" style="display: none; margin-bottom: 1.5rem; width: 100%; max-width: 520px;">
            <div class="wheel-result-card" id="wheel-winner-text"></div>
          </div>

          <button type="button" class="btn btn-rose btn-lg" id="btn-spin-wheel">
            ${i18n.spinWheel}
          </button>
        </div>
      `;

      const canvas = container.querySelector('#spin-canvas');
      const ctx = canvas.getContext('2d');
      const spinBtn = container.querySelector('#btn-spin-wheel');
      const winnerBox = container.querySelector('#wheel-winner-box');
      const winnerText = container.querySelector('#wheel-winner-text');

      const colors = ['#d9476b', '#a66a22', '#2d3d5c', '#7b1f2c', '#5d6e52', '#a02049', '#8c5a1f', '#344e76'];
      const numSlices = slices.length;
      const arc = (2 * Math.PI) / numSlices;
      let startAngle = 0;
      let isSpinning = false;

      function drawWheel() {
        ctx.clearRect(0, 0, 400, 400);
        const cx = 200;
        const cy = 200;
        const radius = 190;

        for (let i = 0; i < numSlices; i++) {
          const angle = startAngle + i * arc;
          ctx.beginPath();
          ctx.fillStyle = colors[i % colors.length];
          ctx.moveTo(cx, cy);
          ctx.arc(cx, cy, radius, angle, angle + arc);
          ctx.lineTo(cx, cy);
          ctx.fill();
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 3;
          ctx.stroke();

          // Text / emoji
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(angle + arc / 2);
          ctx.textAlign = 'right';
          ctx.fillStyle = '#ffffff';
          ctx.font = 'bold 15px Geist, sans-serif';
          const sliceItem = slices[i];
          const label = `${sliceItem.emoji || '✨'} ${sliceItem.text.slice(0, 18)}...`;
          ctx.fillText(label, radius - 15, 6);
          ctx.restore();
        }
      }

      drawWheel();

      spinBtn.addEventListener('click', () => {
        if (isSpinning) return;
        isSpinning = true;
        winnerBox.style.display = 'none';
        if (window.LovelyUtils) window.LovelyUtils.Sound.playClick();

        const spinDuration = 3600;
        const startTimestamp = performance.now();
        const initialSpeed = 0.35 + Math.random() * 0.25;

        function animate(timestamp) {
          const elapsed = timestamp - startTimestamp;
          const progress = Math.min(1, elapsed / spinDuration);
          const easeOutProgress = 1 - Math.pow(1 - progress, 3);

          startAngle += (initialSpeed * (1 - easeOutProgress));
          drawWheel();

          if (progress < 1) {
            requestAnimationFrame(animate);
          } else {
            isSpinning = false;
            const normalizedAngle = (startAngle % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI);
            const pointerAngle = (1.5 * Math.PI - normalizedAngle + 2 * Math.PI) % (2 * Math.PI);
            const winnerIndex = Math.floor(pointerAngle / arc) % numSlices;
            const winner = slices[winnerIndex];

            winnerText.innerHTML = `
              <div style="font-size: 2.2rem; margin-bottom: 0.35rem;">${winner.emoji || '🎉'}</div>
              <div>"${winner.text}"</div>
            `;
            winnerBox.style.display = 'block';

            if (window.LovelyUtils) {
              window.LovelyUtils.Sound.playSuccess();
              window.LovelyUtils.fireConfetti();
            }
          }
        }

        requestAnimationFrame(animate);
      });
    },

    // 8. Love Dice Renderer
    renderDice(container) {
      const i18n = getI18n();
      const actions = i18n.diceActions;
      const locations = i18n.diceLocations;
      const modifiers = i18n.diceModifiers;

      const defaultAct = actions[0];
      const defaultLoc = locations[0];
      const defaultMod = modifiers[1];

      container.innerHTML = `
        <div class="dice-container">
          <div class="dice-row">
            <div class="die-card" id="die-action">
              <span class="die-label-type">${i18n.action}</span>
              <span class="die-emoji">${defaultAct.emoji}</span>
              <span class="die-value">${defaultAct.label}</span>
            </div>
            <div class="die-card" id="die-location">
              <span class="die-label-type">${i18n.location}</span>
              <span class="die-emoji">${defaultLoc.emoji}</span>
              <span class="die-value">${defaultLoc.label}</span>
            </div>
            <div class="die-card" id="die-modifier">
              <span class="die-label-type">${i18n.duration}</span>
              <span class="die-emoji">${defaultMod.emoji}</span>
              <span class="die-value">${defaultMod.label}</span>
            </div>
          </div>

          <div id="dice-combo-result" style="font-size: 1.35rem; font-weight: 700; color: var(--rose-deep); text-align: center; margin-bottom: 2rem;">
            "${defaultAct.label} • ${defaultLoc.label} • ${defaultMod.label}"
          </div>

          <button type="button" class="btn btn-rose btn-lg" id="btn-roll-dice">
            ${i18n.rollDice}
          </button>
        </div>
      `;

      const rollBtn = container.querySelector('#btn-roll-dice');
      const dieA = container.querySelector('#die-action');
      const dieL = container.querySelector('#die-location');
      const dieM = container.querySelector('#die-modifier');
      const resultText = container.querySelector('#dice-combo-result');

      rollBtn.addEventListener('click', () => {
        if (window.LovelyUtils) window.LovelyUtils.Sound.playClick();
        dieA.classList.add('is-rolling');
        dieL.classList.add('is-rolling');
        dieM.classList.add('is-rolling');

        let rolls = 0;
        const interval = setInterval(() => {
          const act = actions[Math.floor(Math.random() * actions.length)];
          const loc = locations[Math.floor(Math.random() * locations.length)];
          const mod = modifiers[Math.floor(Math.random() * modifiers.length)];

          dieA.querySelector('.die-emoji').textContent = act.emoji;
          dieA.querySelector('.die-value').textContent = act.label;

          dieL.querySelector('.die-emoji').textContent = loc.emoji;
          dieL.querySelector('.die-value').textContent = loc.label;

          dieM.querySelector('.die-emoji').textContent = mod.emoji;
          dieM.querySelector('.die-value').textContent = mod.label;

          rolls++;
          if (rolls > 10) {
            clearInterval(interval);
            dieA.classList.remove('is-rolling');
            dieL.classList.remove('is-rolling');
            dieM.classList.remove('is-rolling');

            resultText.textContent = `"${act.label} • ${loc.label} • ${mod.label}"`;
            if (window.LovelyUtils) {
              window.LovelyUtils.Sound.playSuccess();
              window.LovelyUtils.fireConfetti();
            }
          }
        }, 60);
      });
    }
  };

  window.GameRenderer = GameRenderer;

})(typeof window !== 'undefined' ? window : this);
