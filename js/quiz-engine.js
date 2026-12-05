/**
 * Quiz Engine - Love Language & Attachment Style Quizzes
 */
(function(window) {
  'use strict';

  // --- LOVE LANGUAGE QUIZ DATA ---
  const LOVE_LANGUAGE_QUESTIONS = [
    {
      q: "Which makes you feel more appreciated after a long week?",
      options: [
        { text: "My partner surprising me with a thoughtful little gift 🎁", type: "gifts" },
        { text: "My partner cooking dinner so I don't have to lift a finger 🍳", type: "acts" }
      ]
    },
    {
      q: "What brings you closest together on an evening at home?",
      options: [
        { text: "Sitting together on the couch, cuddling with no phones 🛋️", type: "touch" },
        { text: "Having an hour of deep, uninterrupted eye-to-eye conversation 👀", type: "time" }
      ]
    },
    {
      q: "Which compliment touches your heart the most?",
      options: [
        { text: "Hearing 'I love who you are and I believe in you' 💬", type: "words" },
        { text: "My partner quietly taking care of my car maintenance or errands 🛠️", type: "acts" }
      ]
    },
    {
      q: "How do you prefer your partner to greet you after time apart?",
      options: [
        { text: "A long, tight embrace and a kiss before saying anything 🫂", type: "touch" },
        { text: "Bringing my favorite treat or snack they remembered I love 🍫", type: "gifts" }
      ]
    },
    {
      q: "What would make for the ultimate Saturday date?",
      options: [
        { text: "Taking a scenic day-trip together where we explore hand-in-hand 🚗", type: "time" },
        { text: "Receiving a handwritten love letter expressing what they adore about me 💌", type: "words" }
      ]
    },
    {
      q: "When you are feeling stressed or overwhelmed, what comforts you most?",
      options: [
        { text: "A back massage or holding hands without needing to explain why 💆", type: "touch" },
        { text: "Them asking 'What can I take off your plate today?' and doing it 🧹", type: "acts" }
      ]
    },
    {
      q: "What makes an anniversary or birthday unforgettable?",
      options: [
        { text: "A special gift they spent weeks researching or making by hand 🎁", type: "gifts" },
        { text: "A dedicated weekend getaway just for the two of us without distractions ✈️", type: "time" }
      ]
    },
    {
      q: "Which verbal praise stays with you longest?",
      options: [
        { text: "A spontaneous text during the workday: 'I am so proud of you' 📱", type: "words" },
        { text: "A tender forehead kiss right before falling asleep 🌙", type: "touch" }
      ]
    },
    {
      q: "Which would you miss more if it were absent in a relationship?",
      options: [
        { text: "Shared rituals like morning coffee walks and evening walks together ☕", type: "time" },
        { text: "Tangible mementos and tokens of affection brought home from trips 🎀", type: "gifts" }
      ]
    },
    {
      q: "What shows genuine devotion in everyday life?",
      options: [
        { text: "Consistently noticing when I am tired and making my life easier 🌟", type: "acts" },
        { text: "Frequently hearing verbal admiration, appreciation, and gratitude 🗣️", type: "words" }
      ]
    }
  ];

  const LOVE_LANGUAGE_RESULTS = {
    words: {
      name: "Words of Affirmation",
      emoji: "💬",
      subtitle: "Unsolicited compliments, verbal appreciation, and loving encouragement are your lifeline.",
      desc: "For you, words hold immense weight. Uplifting compliments, kind words, heartfelt notes, and verbal reassurance make you feel truly seen and cherished. Conversely, harsh or dismissive words cut deeper for you than for most.",
      tips: "Ask your partner for specific verbal feedback: 'I love when you tell me what you appreciated about our day.' Send voice notes and sweet reminders.",
      superpower: "You express deep empathy and articulate emotional beauty with effortless grace."
    },
    time: {
      name: "Quality Time",
      emoji: "⏳",
      subtitle: "Undivided attention, shared experiences, and presence mean everything to you.",
      desc: "Nothing says 'I love you' quite like full, undivided presence. For you, turning the television off, putting phones away, looking into each other's eyes, and truly listening is the highest form of connection.",
      tips: "Protect a 20-minute daily distraction-free ritual with your partner. Plan regular date nights where you experience something brand new together.",
      superpower: "You bring grounding presence and attentiveness that makes your partner feel like the center of the world."
    },
    acts: {
      name: "Acts of Service",
      emoji: "🛠️",
      subtitle: "Actions speak louder than words. Thoughtful assistance proves their love.",
      desc: "Easing the burden of responsibilities speaks directly to your heart. Whether it's making morning coffee, fixing something that was broken, or filling the gas tank, you feel most loved when your partner anticipates your needs and eases your stress.",
      tips: "Be specific when asking for help rather than waiting for mind-reading. Acknowledge and praise the small helpful things your partner does.",
      superpower: "You show loyalty and reliability through steadfast, selfless action."
    },
    gifts: {
      name: "Receiving Gifts",
      emoji: "🎁",
      subtitle: "Thoughtfulness and effort crystallized into tangible tokens of love.",
      desc: "This isn't about materialism—it's about the emotional intention behind the gift. A visual symbol of love and thoughtfulness shows that you were on their mind even when they were apart from you. Even a favorite flower or a stone picked up on a walk holds deep value.",
      tips: "Keep a shared wishlist or casually share things that catch your eye. Cherish the sentiment and effort more than monetary value.",
      superpower: "You cherish sentimentality, preserving the milestones and memories of your love story."
    },
    touch: {
      name: "Physical Touch",
      emoji: "🫂",
      subtitle: "Non-verbal touch, hugs, holding hands, and physical closeness ground your bond.",
      desc: "To you, nothing speaks more deeply than appropriate physical presence. Holding hands, kissing, back rubs, embracing on the couch, and gentle touches throughout the day communicate safety, romance, and warmth in an instant.",
      tips: "Create physical greeting and parting rituals (a 6-second hug before leaving the house). Reach for hands during walks and movies.",
      superpower: "You provide comforting, calming physical safety that instantly dissolves emotional tension."
    }
  };

  // --- ATTACHMENT STYLE QUIZ DATA ---
  const ATTACHMENT_STYLE_QUESTIONS = [
    {
      q: "When a disagreement arises between you and your partner, what is your initial instinct?",
      options: [
        { text: "I want to address and resolve it right away to avoid lingering tension.", type: "anxious" },
        { text: "I need space and quiet time alone before I can talk about it calmly.", type: "avoidant" },
        { text: "I feel confident we can talk through it gently without fear of breaking up.", type: "secure" }
      ]
    },
    {
      q: "If your partner is unusually quiet or takes hours to reply to a text, what thoughts come up?",
      options: [
        { text: "I wonder if I did something wrong or if their feelings have shifted.", type: "anxious" },
        { text: "I barely notice or figure they are busy; I enjoy focusing on my own tasks.", type: "avoidant" },
        { text: "I assume they are busy and feel relaxed knowing they'll get back to me.", type: "secure" }
      ]
    },
    {
      q: "How comfortable are you with emotional vulnerability and intimacy?",
      options: [
        { text: "I crave deep closeness and sometimes worry they don't want to be as close as I do.", type: "anxious" },
        { text: "Too much closeness can feel suffocating; I value my independence fiercely.", type: "avoidant" },
        { text: "I feel natural and comfortable sharing my feelings, needs, and weaknesses.", type: "secure" }
      ]
    },
    {
      q: "When your partner achieves something big or shares their dream, how does it feel?",
      options: [
        { text: "I am thrilled, but sometimes wonder if it might take them further away from me.", type: "anxious" },
        { text: "I support them, but prefer to keep our individual ambitions separate.", type: "avoidant" },
        { text: "I genuinely celebrate them and feel excited to grow alongside them.", type: "secure" }
      ]
    },
    {
      q: "How do you view relying on your partner when you are feeling sick or down?",
      options: [
        { text: "I want them right beside me giving constant reassurance and warmth.", type: "anxious" },
        { text: "I prefer taking care of myself; relying on others feels uncomfortable.", type: "avoidant" },
        { text: "I happily ask for comfort and feel grateful receiving their care.", type: "secure" }
      ]
    },
    {
      q: "What is your honest view on relationship commitments?",
      options: [
        { text: "I seek commitment eagerly and look for constant confirmation that we are secure.", type: "anxious" },
        { text: "I move cautiously; I never want a relationship to cost me my freedom.", type: "avoidant" },
        { text: "Commitment feels like a natural, joyful mutual partnership built on trust.", type: "secure" }
      ]
    }
  ];

  const ATTACHMENT_STYLE_RESULTS = {
    secure: {
      name: "Secure Attachment Style",
      emoji: "🛡️",
      subtitle: "Comfortable with intimacy, clear communication, and healthy autonomy.",
      desc: "You have a natural ability to give and receive love without chronic fear of rejection or feeling smothered. You navigate conflict constructively, communicate emotional needs directly, and trust your partner's love.",
      tips: "Continue being an anchor of stability. When your partner feels anxious or retreats into avoidance, your steady patience helps them feel safe.",
      superpower: "You create an atmosphere of psychological safety and unshakeable emotional trust."
    },
    anxious: {
      name: "Anxious Attachment Style",
      emoji: "🌊",
      subtitle: "Deeply passionate, empathetic, with a strong desire for closeness and reassurance.",
      desc: "You love deeply and possess great emotional sensitivity. However, your nervous system is finely tuned to threats of disconnection, making you hyper-aware of shifts in tone or distance.",
      tips: "Practice self-soothing before reacting to delays in communication. Remember that space is not rejection—it's how some people recharge.",
      superpower: "You have an incredible capacity for devotion, emotional attunement, and heartfelt romance."
    },
    avoidant: {
      name: "Avoidant Attachment Style",
      emoji: "⛰️",
      subtitle: "Self-reliant, independent, and values personal boundaries and emotional composure.",
      desc: "You pride yourself on independence and emotional strength. Under stress, your natural reflex is self-preservation through retreat or self-reliance rather than asking for comfort.",
      tips: "Notice when you instinctively pull away. Reassure your partner when taking space: 'I love you and just need an hour to recharge, then let's talk.'",
      superpower: "You bring calmness, steady grounding, and a clear head during life's chaotic moments."
    }
  };

  // --- QUIZ ENGINE CLASS ---
  class QuizEngine {
    constructor(quizType, containerId) {
      this.quizType = quizType; // 'love-language' or 'attachment-style'
      this.container = document.getElementById(containerId);
      this.currentIndex = 0;
      this.scores = {};
      this.questions = quizType === 'love-language' ? LOVE_LANGUAGE_QUESTIONS : ATTACHMENT_STYLE_QUESTIONS;
      this.resultsData = quizType === 'love-language' ? LOVE_LANGUAGE_RESULTS : ATTACHMENT_STYLE_RESULTS;
      this.init();
    }

    init() {
      if (!this.container) return;
      this.currentIndex = 0;
      this.scores = {};
      this.renderQuestion();
    }

    renderQuestion() {
      const q = this.questions[this.currentIndex];
      const total = this.questions.length;
      const progressPercent = Math.round(((this.currentIndex) / total) * 100);

      this.container.innerHTML = `
        <div class="two-choice-stage" style="max-width: 680px; margin: 0 auto;">
          <div class="game-progress-wrap" style="margin-bottom: 2rem;">
            <div class="game-progress-header">
              <span>Question ${this.currentIndex + 1} of ${total}</span>
              <span>${progressPercent}% Complete</span>
            </div>
            <div class="game-progress-track">
              <div class="game-progress-fill" style="width: ${progressPercent}%;"></div>
            </div>
          </div>

          <h2 style="font-size: 1.45rem; font-weight: 700; text-align: center; margin-bottom: 2rem; color: var(--foreground); line-height: 1.4;">
            ${q.q}
          </h2>

          <div class="quiz-options-list">
            ${q.options.map((opt, idx) => `
              <button type="button" class="quiz-option-btn" data-type="${opt.type}">
                ${opt.text}
              </button>
            `).join('')}
          </div>
        </div>
      `;

      // Attach click handlers
      this.container.querySelectorAll('.quiz-option-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          if (window.LovelyUtils) window.LovelyUtils.Sound.playClick();
          const selectedType = btn.getAttribute('data-type');
          this.handleAnswer(selectedType);
        });
      });
    }

    handleAnswer(type) {
      this.scores[type] = (this.scores[type] || 0) + 1;
      this.currentIndex++;

      if (this.currentIndex < this.questions.length) {
        this.renderQuestion();
      } else {
        this.renderResults();
      }
    }

    renderResults() {
      if (window.LovelyUtils) {
        window.LovelyUtils.Sound.playSuccess();
        window.LovelyUtils.fireConfetti();
      }

      // Calculate dominant score
      let dominantKey = Object.keys(this.scores).reduce((a, b) => this.scores[a] > this.scores[b] ? a : b, Object.keys(this.scores)[0]);
      const result = this.resultsData[dominantKey] || this.resultsData[Object.keys(this.resultsData)[0]];

      const totalAnswers = this.questions.length;

      this.container.innerHTML = `
        <div class="quiz-results-card" style="max-width: 720px; margin: 0 auto;">
          <div style="font-size: 4rem; line-height: 1; margin-bottom: 1rem;">${result.emoji}</div>
          <span class="pill-label">Your Quiz Result</span>
          <h2 class="quiz-dominant-title">${result.name}</h2>
          <p style="font-size: 1.15rem; font-weight: 600; color: var(--foreground-soft); max-width: 580px; margin: 0 auto 1.5rem; line-height: 1.5;">
            ${result.subtitle}
          </p>

          <div style="background: var(--tint); border-radius: var(--radius-2xl); padding: 1.75rem; text-align: left; margin-bottom: 1.75rem; border: 1px solid var(--line);">
            <h3 style="font-size: 1.05rem; font-weight: 700; color: var(--foreground); margin-bottom: 0.5rem;">Deep Dive:</h3>
            <p style="font-size: 0.95rem; color: var(--foreground-mute); line-height: 1.65; margin-bottom: 1.25rem;">
              ${result.desc}
            </p>

            <h3 style="font-size: 1.05rem; font-weight: 700; color: var(--foreground); margin-bottom: 0.5rem;">Advice for Your Partner:</h3>
            <p style="font-size: 0.95rem; color: var(--foreground-mute); line-height: 1.65; margin-bottom: 1.25rem;">
              ${result.tips}
            </p>

            <h3 style="font-size: 1.05rem; font-weight: 700; color: var(--rose-deep); margin-bottom: 0.5rem;">✨ Your Relationship Superpower:</h3>
            <p style="font-size: 0.95rem; color: var(--foreground-soft); line-height: 1.65;">
              ${result.superpower}
            </p>
          </div>

          <!-- Breakdown Bars -->
          <div style="margin-bottom: 2rem; text-align: left;">
            <h4 style="font-size: 0.95rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--foreground-mute); margin-bottom: 1rem;">
              Score Breakdown:
            </h4>
            ${Object.keys(this.resultsData).map(key => {
              const count = this.scores[key] || 0;
              const percent = Math.round((count / totalAnswers) * 100);
              const item = this.resultsData[key];
              return `
                <div style="margin-bottom: 0.75rem;">
                  <div style="display: flex; justify-content: space-between; font-size: 0.9rem; font-weight: 600; margin-bottom: 0.25rem;">
                    <span>${item.emoji} ${item.name}</span>
                    <span>${percent}%</span>
                  </div>
                  <div style="height: 8px; border-radius: 999px; background: var(--tint); overflow: hidden;">
                    <div style="height: 100%; width: ${percent}%; background: ${key === dominantKey ? 'var(--rose)' : 'var(--line-strong)'}; border-radius: 999px; transition: width 0.6s ease-out;"></div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>

          <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
            <button type="button" class="btn btn-primary" id="quiz-retake-btn">
              🔄 Retake Quiz
            </button>
            <button type="button" class="btn btn-outline" id="quiz-share-btn">
              💌 Share Results
            </button>
          </div>
        </div>
      `;

      // Retake
      this.container.querySelector('#quiz-retake-btn').addEventListener('click', () => {
        if (window.LovelyUtils) window.LovelyUtils.Sound.playClick();
        this.init();
      });

      // Share
      this.container.querySelector('#quiz-share-btn').addEventListener('click', () => {
        if (window.LovelyUtils) {
          window.LovelyUtils.shareOrCopy({
            title: `My Quiz Result: ${result.name}`,
            text: `I took the ${this.quizType === 'love-language' ? 'Love Language' : 'Attachment Style'} Quiz and my result is ${result.name}! Check yours out on Lovely:`,
            url: window.location.href
          });
        }
      });
    }
  }

  window.QuizEngine = QuizEngine;

})(typeof window !== 'undefined' ? window : this);
