/* ==========================================
       1. CONFETTI OVERLAY CANVAS ENGINE
       ========================================== */
    const confettiCanvas = document.getElementById('confetti-canvas');
    const confettiCtx = confettiCanvas.getContext('2d');
    let confettiParticles = [];
    let confettiAnimationId = null;

    function resizeConfettiCanvas() {
      confettiCanvas.width = window.innerWidth;
      confettiCanvas.height = window.innerHeight;
    }

    class ConfettiParticle {
      constructor(x, y, isExplosion = false) {
        this.x = x;
        this.y = y;
        this.sizeWidth = 6 + Math.random() * 10;
        this.sizeHeight = 12 + Math.random() * 12;
        this.color = ['#ff7eb9', '#ffb703', '#9d4edd', '#4cc9f0', '#f72585', '#ff9f1c', '#2ec4b6'][Math.floor(Math.random() * 7)];
        if (isExplosion) {
          const angle = Math.random() * Math.PI * 2;
          const speed = 2 + Math.random() * 12;
          this.vx = Math.cos(angle) * speed;
          this.vy = Math.sin(angle) * speed - (1 + Math.random() * 3);
        } else {
          this.vx = (Math.random() - 0.5) * 4;
          this.vy = 2 + Math.random() * 5;
        }
        this.rotation = Math.random() * 360;
        this.rotationSpeed = (Math.random() - 0.5) * 6;
        this.gravity = 0.12 + Math.random() * 0.12;
        this.opacity = 1;
        this.decay = 0.005 + Math.random() * 0.008;
      }

      update() {
        this.vy += this.gravity;
        this.x += this.vx;
        this.y += this.vy;
        this.rotation += this.rotationSpeed;
        this.vx *= 0.98;
        if (this.y > confettiCanvas.height - 30) {
          this.opacity -= 0.02;
        } else {
          this.opacity -= this.decay;
        }
      }

      draw() {
        confettiCtx.save();
        confettiCtx.translate(this.x, this.y);
        confettiCtx.rotate((this.rotation * Math.PI) / 180);
        confettiCtx.globalAlpha = Math.max(0, this.opacity);
        confettiCtx.fillStyle = this.color;
        if (this.sizeWidth > 11) {
          confettiCtx.fillRect(-this.sizeWidth / 2, -this.sizeHeight / 2, this.sizeWidth, this.sizeHeight);
        } else {
          confettiCtx.beginPath();
          confettiCtx.arc(0, 0, this.sizeWidth / 1.5, 0, Math.PI * 2);
          confettiCtx.fill();
        }
        confettiCtx.restore();
      }
    }

    function startConfettiLoop() {
      if (!confettiAnimationId) {
        updateAndDrawConfetti();
      }
    }

    function triggerConfettiBurst(x, y, count = 100, isExplosion = true) {
      const isMobile = window.innerWidth <= 768;
      const adjustedCount = isMobile ? Math.min(count, 35) : count;
      for (let i = 0; i < adjustedCount; i++) {
        confettiParticles.push(new ConfettiParticle(x, y, isExplosion));
      }
      startConfettiLoop();
    }

    function triggerScreenConfettiShower() {
      const w = confettiCanvas.width;
      const isMobile = window.innerWidth <= 768;
      const adjustedCount = isMobile ? 50 : 120;
      for (let i = 0; i < adjustedCount; i++) {
        confettiParticles.push(new ConfettiParticle(Math.random() * w, -20, false));
      }
      startConfettiLoop();
    }

    function updateAndDrawConfetti() {
      if (confettiParticles.length === 0) {
        confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
        confettiAnimationId = null;
        return;
      }
      confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
      for (let i = confettiParticles.length - 1; i >= 0; i--) {
        let p = confettiParticles[i];
        p.update();
        if (p.opacity <= 0 || p.y > confettiCanvas.height) {
          confettiParticles.splice(i, 1);
        } else {
          p.draw();
        }
      }
      confettiAnimationId = requestAnimationFrame(updateAndDrawConfetti);
    }

    window.addEventListener('resize', resizeConfettiCanvas);
    resizeConfettiCanvas();

    /* ==========================================
       2. ANTIGRAVITY FLOATING EMOJIS ENGINE
       ========================================== */
    const emojiContainer = document.getElementById('emoji-container');
    const floatableEmojis = ['🌸', '💖', '✨', '🦋', '🌺', '🎉', '💫', '🌷'];

    function spawnFloatingEmoji() {
      const emojiEl = document.createElement('div');
      emojiEl.innerText = floatableEmojis[Math.floor(Math.random() * floatableEmojis.length)];
      emojiEl.style.position = 'absolute';
      emojiEl.style.bottom = '-50px';
      const leftPos = Math.random() * 96;
      emojiEl.style.left = `${leftPos}%`;
      const scale = 1.0 + Math.random() * 1.5;
      emojiEl.style.fontSize = `${scale}rem`;
      const duration = 7 + Math.random() * 8;
      emojiEl.style.animation = `floatUp ${duration}s cubic-bezier(0.1, 0.4, 0.2, 1) forwards`;
      const sway = (Math.random() - 0.5) * 150;
      emojiEl.style.setProperty('--sway', `${sway}px`);
      emojiEl.style.textShadow = '0 4px 10px rgba(0,0,0,0.15)';
      emojiContainer.appendChild(emojiEl);
      setTimeout(() => {
        emojiEl.remove();
      }, duration * 1000);
    }

    function triggerFloatingEmojisBurst(count = 10) {
      for (let i = 0; i < count; i++) {
        setTimeout(spawnFloatingEmoji, i * 120);
      }
    }

    function spawnClickHeart(x, y) {
      const heart = document.createElement('div');
      heart.className = 'click-heart';
      heart.innerText = '💖';
      heart.style.left = `${x}px`;
      heart.style.top = `${y}px`;
      const scale = 0.6 + Math.random() * 1.2;
      const xOffset = (Math.random() - 0.5) * 140;
      const rotate = (Math.random() - 0.5) * 60;
      heart.style.setProperty('--x-offset', `${xOffset}px`);
      heart.style.setProperty('--scale', scale);
      heart.style.setProperty('--rotate', `${rotate}deg`);
      document.body.appendChild(heart);
      setTimeout(() => heart.remove(), 1100);
    }

    /* ==========================================
       3. WEBAUDIO MELODY SYNTH & MUSIC PLAYER ENGINE
       ========================================== */
    const playPauseBtn = document.getElementById('play-pause-btn');
    const musicIcon = document.getElementById('music-icon');
    const musicTitleText = document.getElementById('music-title-text');
    const audioSourceSelector = document.getElementById('audio-source');
    const backupAudio = document.getElementById('birthday-audio');
    const audioVisualizer = document.getElementById('audio-visualizer');

    let audioCtx = null;
    let isPlaying = false;
    let synthSequenceId = null;
    let activeMelody = 'tumHoToh';

    const C4 = 261.63, D4 = 293.66, E4 = 329.63, F4 = 349.23;
    const G4 = 392.00, A4 = 440.00, Bb4 = 466.16, B4 = 493.88, C5 = 523.25;

    // B Major scale frequencies for "Tum Ho Toh" from Saiyaara
    const Fs4 = 369.99, Gs4 = 415.30, As4 = 466.16;
    const Cs5 = 554.37, Ds5 = 622.25, E5 = 659.25, Fs5 = 739.99;

    const tumHoTohMelody = [
      B4, B4, B4, Ds5, B4, B4, Ds5, B4, B4, Ds5,
      B4, B4, B4, Ds5, B4, E5, Ds5, Cs5, B4, Gs4,
      B4, B4, B4, Ds5, B4, B4, Ds5, B4, B4, Ds5,
      B4, B4, B4, Ds5, B4, E5, Ds5, Cs5, B4, Gs4,
      Fs4, Fs4, B4, Gs4, Gs4, B4, B4, Gs4, Gs4, Fs4,
      Fs4, Fs4, B4, Gs4, Gs4, B4, B4, Gs4, Gs4, Fs4,
      Fs4, Fs4, B4, Gs4, Gs4, B4, B4, Gs4, Gs4, Fs4,
      Fs4, Fs4, B4, Gs4, Gs4, B4, B4, Gs4, Gs4, Fs4
    ];

    const tumHoTohBeats = [
      0.5, 0.5, 0.5, 1.0, 0.5, 0.5, 1.0, 0.5, 0.5, 1.5,
      0.5, 0.5, 0.5, 1.0, 0.5, 0.5, 0.5, 0.5, 0.5, 1.5,
      0.5, 0.5, 0.5, 1.0, 0.5, 0.5, 1.0, 0.5, 0.5, 1.5,
      0.5, 0.5, 0.5, 1.0, 0.5, 0.5, 0.5, 0.5, 0.5, 2.0,
      0.5, 0.5, 1.0, 0.5, 1.0, 0.5, 1.0, 0.5, 1.0, 2.0,
      0.5, 0.5, 1.0, 0.5, 1.0, 0.5, 1.0, 0.5, 1.0, 2.0,
      0.5, 0.5, 1.0, 0.5, 1.0, 0.5, 1.0, 0.5, 1.0, 2.0,
      0.5, 0.5, 1.0, 0.5, 1.0, 0.5, 1.0, 0.5, 1.0, 3.0
    ];

    function initAudioContext() {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
    }

    function playSynthBell(frequency, duration) {
      if (!audioCtx) return;
      const osc1 = audioCtx.createOscillator();
      const osc2 = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      const filterNode = audioCtx.createBiquadFilter();
      osc1.type = 'triangle';
      osc2.type = 'sine';
      osc1.frequency.setValueAtTime(frequency, audioCtx.currentTime);
      osc2.frequency.setValueAtTime(frequency * 2.01, audioCtx.currentTime);
      filterNode.type = 'lowpass';
      filterNode.frequency.setValueAtTime(1400, audioCtx.currentTime);
      gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
      gainNode.gain.linearRampToValueAtTime(0.25, audioCtx.currentTime + 0.04);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration - 0.05);
      osc1.connect(filterNode);
      osc2.connect(filterNode);
      filterNode.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      osc1.start(audioCtx.currentTime);
      osc2.start(audioCtx.currentTime);
      osc1.stop(audioCtx.currentTime + duration);
      osc2.stop(audioCtx.currentTime + duration);
    }

    function playSynthChimeTone() {
      initAudioContext();
      if (!audioCtx) return;
      const now = audioCtx.currentTime;
      const pitches = [C5, E4 * 2, G4 * 2, C5 * 2];
      pitches.forEach((pitch, index) => {
        setTimeout(() => {
          playSynthBell(pitch, 1.2);
        }, index * 100);
      });
    }

    function startSynthSequencer() {
      initAudioContext();
      let noteIndex = 0;
      function playNextNote() {
        if (!isPlaying || !audioSourceSelector.value.includes('synth')) return;
        const frequency = tumHoTohMelody[noteIndex];
        const beatLength = tumHoTohBeats[noteIndex] * 0.45;
        playSynthBell(frequency, beatLength + 0.1);
        noteIndex = (noteIndex + 1) % tumHoTohMelody.length;
        synthSequenceId = setTimeout(playNextNote, beatLength * 1000);
      }
      playNextNote();
    }

    function stopSynthSequencer() {
      if (synthSequenceId) { clearTimeout(synthSequenceId); synthSequenceId = null; }
    }

    function startAudioEngine() {
      initAudioContext();
      if (isPlaying) return;

      // Pause voice video if it is currently playing
      const voiceVideo = document.getElementById('voice-video');
      if (voiceVideo && !voiceVideo.paused) {
        voiceVideo.pause();
      }

      isPlaying = true;
      musicIcon.classList.add('playing');
      if (audioVisualizer) audioVisualizer.classList.add('active');
      const mode = audioSourceSelector.value;
      if (mode.includes('synth')) {
        musicTitleText.innerText = "✨ Magical Synth (Tum Ho Toh)";
        startSynthSequencer();
      } else {
        musicTitleText.innerText = "🎵 Song: Tum Ho Toh";
        backupAudio.play().catch(() => {
          audioSourceSelector.value = 'synth';
          startSynthSequencer();
        });
      }
    }

    function stopAudioEngine() {
      isPlaying = false;
      musicIcon.classList.remove('playing');
      if (audioVisualizer) audioVisualizer.classList.remove('active');
      stopSynthSequencer();
      backupAudio.pause();
    }

    playPauseBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      initAudioContext();
      if (isPlaying) {
        stopAudioEngine();
      } else {
        // Resume with active melody
        startAudioEngine();
      }
    });

    audioSourceSelector.addEventListener('change', (e) => {
      e.stopPropagation();
      const wasPlaying = isPlaying;
      stopAudioEngine();

      if (wasPlaying) {
        setTimeout(() => {
          startAudioEngine();
        }, 150);
      }
    });

    /* ==========================================
       4. COUNTDOWN TIMER ENGINE (MAY 30)
       ========================================== */
    const daysVal = document.getElementById('card-days');
    const hoursVal = document.getElementById('card-hours');
    const minutesVal = document.getElementById('card-minutes');
    const secondsVal = document.getElementById('card-seconds');

    function updateCountdown() {
      const now = new Date();
      const currentYear = now.getFullYear();
      let targetDate = new Date(`May 30, ${currentYear} 00:00:00`);

      if (now > targetDate) {
        targetDate = new Date(`May 30, ${currentYear + 1} 00:00:00`);
      }

      const diffMs = targetDate - now;

      const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diffMs % (1000 * 60)) / 1000);

      if (daysVal) daysVal.innerText = String(days).padStart(2, '0');
      if (hoursVal) hoursVal.innerText = String(hours).padStart(2, '0');
      if (minutesVal) minutesVal.innerText = String(minutes).padStart(2, '0');
      if (secondsVal) secondsVal.innerText = String(seconds).padStart(2, '0');
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);

    /* ==========================================
       5. UNIFIED POINTER DRAG & 3D FLIP ENGINE
       ========================================== */
    let highestZ = 20;

    class DraggableCard {
      constructor(card) {
        this.card = card;
        this.isDragging = false;
        this.startX = 0;
        this.startY = 0;

        // Extract initial inline data or default
        this.currentX = parseFloat(card.dataset.currentX) || 0;
        this.currentY = parseFloat(card.dataset.currentY) || 0;
        this.rotation = parseFloat(card.dataset.rotation) || 0;
        this.ticking = false;

        this.init();
      }

      init() {
        // Pointer down
        this.card.addEventListener('pointerdown', (e) => this.onPointerDown(e));

        // Pointer move / up bound globally to support fast dragging out of borders
        document.addEventListener('pointermove', (e) => this.onPointerMove(e));
        document.addEventListener('pointerup', (e) => this.onPointerUp(e));
        document.addEventListener('pointercancel', (e) => this.onPointerUp(e));

        // Only bind flip listeners if card has a back face
        const hasBackFace = this.card.querySelector('.draggable-card-back');
        if (!hasBackFace) return;

        // Touch double-tap trigger
        let lastTap = 0;
        this.card.addEventListener('touchstart', (e) => {
          if (
            e.target.closest('.card-flip-btn') ||
            e.target.closest('.card-flip-back-btn') ||
            e.target.closest('#card-cake-trigger') ||
            e.target.closest('#card-flower-trigger') ||
            e.target.closest('#card-cassette-trigger') ||
            e.target.closest('#video-play-overlay') ||
            e.target.closest('#voice-video')
          ) {
            return;
          }
          const now = Date.now();
          if (now - lastTap < 300) {
            e.preventDefault();
            this.toggleFlip();
          }
          lastTap = now;
        }, { passive: false });

        // Desktop double-click trigger
        this.card.addEventListener('dblclick', (e) => {
          if (
            e.target.closest('.card-flip-btn') ||
            e.target.closest('.card-flip-back-btn') ||
            e.target.closest('#card-cake-trigger') ||
            e.target.closest('#card-flower-trigger') ||
            e.target.closest('#card-cassette-trigger') ||
            e.target.closest('#video-play-overlay') ||
            e.target.closest('#voice-video')
          ) {
            return;
          }
          this.toggleFlip();
        });

        // Flip arrow button
        const flipBtn = this.card.querySelector('.card-flip-btn');
        if (flipBtn) {
          flipBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.toggleFlip();
          });
        }

        // Letter back '◀ Back' button
        const backBtn = this.card.querySelector('.card-flip-back-btn');
        if (backBtn) {
          backBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.toggleFlip();
          });
        }
      }

      onPointerDown(e) {
        // Ignore dragging when clicking on control buttons or inside scrollable letter content
        if (
          e.target.closest('.card-flip-btn') ||
          e.target.closest('.card-flip-back-btn') ||
          e.target.closest('#card-cake-trigger') ||
          e.target.closest('#card-flower-trigger') ||
          e.target.closest('#card-cassette-trigger') ||
          e.target.closest('.letter-content') ||
          e.target.closest('#video-play-overlay') ||
          e.target.closest('#voice-video')
        ) {
          return;
        }

        this.isDragging = true;
        this.card.classList.add('dragging');
        this.card.style.transition = 'none'; // Disable dynamic animations on move
        this.card.style.zIndex = highestZ++;

        this.startX = e.clientX - this.currentX;
        this.startY = e.clientY - this.currentY;

        // Initialize velocity variables
        this.lastX = e.clientX;
        this.lastY = e.clientY;
        this.vx = 0;
        this.vy = 0;

        this.card.setPointerCapture(e.pointerId);
      }

      onPointerMove(e) {
        if (!this.isDragging) return;

        this.currentX = e.clientX - this.startX;
        this.currentY = e.clientY - this.startY;

        const dx = e.clientX - this.lastX;
        const dy = e.clientY - this.lastY;
        this.lastX = e.clientX;
        this.lastY = e.clientY;

        this.vx = this.vx * 0.7 + dx * 0.3;
        this.vy = this.vy * 0.7 + dy * 0.3;

        if (!this.ticking) {
          requestAnimationFrame(() => {
            if (!this.isDragging) {
              this.ticking = false;
              return;
            }
            const maxTilt = 12;
            const tiltX = Math.max(-maxTilt, Math.min(maxTilt, -this.vy * 0.6));
            const tiltY = Math.max(-maxTilt, Math.min(maxTilt, this.vx * 0.6));

            this.card.style.transform = `translateX(${this.currentX}px) translateY(${this.currentY}px) scale(1.06) rotateZ(${this.rotation}deg) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
            this.card.dataset.currentX = this.currentX;
            this.card.dataset.currentY = this.currentY;
            this.ticking = false;
          });
          this.ticking = true;
        }
      }

      onPointerUp(e) {
        if (!this.isDragging) return;
        this.isDragging = false;
        this.ticking = false;
        this.card.classList.remove('dragging');
        // Restore smooth glide cubic-bezier when let go
        this.card.style.transition = 'transform 0.5s cubic-bezier(0.25, 0.8, 0.25, 1.1)';
        this.card.style.transform = `translateX(${this.currentX}px) translateY(${this.currentY}px) rotateZ(${this.rotation}deg)`;
      }

      toggleFlip() {
        this.card.classList.toggle('flipped');
        playSynthChimeTone();

        // Auto play background chimes if not active
        if (!isPlaying) {
          startAudioEngine();
        }

        const rect = this.card.getBoundingClientRect();
        triggerConfettiBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 40, true);
        triggerFloatingEmojisBurst(6);
      }
    }

    /* Initialize cards stack positions */
    const cardsElements = document.querySelectorAll('.draggable-card');
    const draggableInstances = [];

    function initializeScatterDeck() {
      cardsElements.forEach((card, index) => {
        card.classList.remove('flipped');
        card.style.transition = 'transform 0.8s cubic-bezier(0.25, 0.8, 0.25, 1)';

        // Slight organic rotation (-10deg to +10deg) and stacked depth translation offset
        const randRotation = (Math.random() - 0.5) * 20;
        const offsetVal = (cardsElements.length - 1 - index) * -5;

        card.style.transform = `translateX(${offsetVal}px) translateY(${offsetVal}px) rotateZ(${randRotation}deg)`;
        card.style.zIndex = index + 10;

        card.dataset.currentX = offsetVal;
        card.dataset.currentY = offsetVal;
        card.dataset.rotation = randRotation;
      });
      highestZ = cardsElements.length + 25;
    }

    // Instanciate Draggable Class
    cardsElements.forEach(card => {
      draggableInstances.push(new DraggableCard(card));
    });

    // Run stack positioning
    initializeScatterDeck();

    /* ==========================================
       6. DECK GLOBAL ACTIONS CONTROLLER
       ========================================== */
    const deckCelebrateBtn = document.getElementById('deck-celebrate-btn');
    const deckResetBtn = document.getElementById('deck-reset-btn');

    function performMegaCelebration(e) {
      if (e) e.stopPropagation();

      startAudioEngine();

      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2 - 50;

      triggerConfettiBurst(centerX - 100, centerY, 80, true);
      triggerConfettiBurst(centerX + 100, centerY, 80, true);
      triggerScreenConfettiShower();

      for (let i = 0; i < 8; i++) {
        setTimeout(() => {
          const randX = Math.random() * window.innerWidth;
          const randY = Math.random() * window.innerHeight;
          spawnClickHeart(randX, randY);
        }, i * 150);
      }
      triggerFloatingEmojisBurst(12);
    }

    deckCelebrateBtn.addEventListener('click', performMegaCelebration);

    // Reset deck button handler
    deckResetBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      initializeScatterDeck();
      playSynthChimeTone();
      triggerScreenConfettiShower();
      triggerFloatingEmojisBurst(8);
    });

    /* ==========================================
       7. CAKE WISH IN-CARD ENGINE
       ========================================== */
    const cakeTrigger = document.getElementById('card-cake-trigger');
    const cakeContainerEl = cakeTrigger ? cakeTrigger.querySelector('.cake-container') : null;
    const wishDisplay = document.getElementById('card-wish-display');
    let candleBlown = false;

    function spawnSmokeParticles(x, y) {
      for (let i = 0; i < 6; i++) {
        setTimeout(() => {
          const smoke = document.createElement('div');
          smoke.className = 'smoke-particle';
          smoke.innerText = ['💨', '✨', '💨', '✨'][Math.floor(Math.random() * 4)];
          smoke.style.left = `${x}px`;
          smoke.style.top = `${y}px`;
          const sway = (Math.random() - 0.5) * 40;
          smoke.style.setProperty('--smoke-sway', `${sway}px`);
          document.body.appendChild(smoke);
          setTimeout(() => smoke.remove(), 1500);
        }, i * 100);
      }
    }

    const cakeKnife = document.getElementById('cake-knife');
    const cakeCardHint = document.getElementById('cake-card-hint');
    let cakeCut = false;

    if (cakeTrigger) {
      cakeTrigger.addEventListener('click', (e) => {
        e.stopPropagation();

        if (cakeContainerEl) {
          cakeContainerEl.classList.add('wobble-active');
          setTimeout(() => cakeContainerEl.classList.remove('wobble-active'), 800);
        }

        // Play celebratory chime overlay on click
        playSynthChimeTone();

        const rect = cakeTrigger.getBoundingClientRect();
        triggerConfettiBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 100, true);

        if (!candleBlown) {
          const flame = document.getElementById('candle-flame');
          if (flame) flame.classList.add('blown-out');
          candleBlown = true;
          spawnSmokeParticles(rect.left + rect.width / 2, rect.top + 30);

          // Show the knife for cake cutting!
          if (cakeKnife) {
            cakeKnife.classList.add('visible');
          }
          if (cakeCardHint) {
            cakeCardHint.innerText = "🔪 Tap the knife to cut the cake! 🍰";
            cakeCardHint.style.color = "#ffb703";
          }

          wishDisplay.classList.add('active');
          setTimeout(() => {
            wishDisplay.classList.remove('active');
          }, 6000);
        }
      });
    }

    if (cakeKnife) {
      cakeKnife.addEventListener('click', (e) => {
        e.stopPropagation();
        if (cakeCut) return;

        cakeKnife.classList.add('cutting');

        // Play quick slicing musical chimes
        initAudioContext();
        const sliceScale = [523.25, 659.25, 783.99, 1046.50];
        sliceScale.forEach((freq, idx) => {
          setTimeout(() => {
            playSynthBell(freq, 0.35);
          }, idx * 90);
        });

        setTimeout(() => {
          if (cakeContainerEl) {
            cakeContainerEl.classList.add('cut');
          }
          cakeCut = true;

          // Celebration strum arpeggio
          setTimeout(() => {
            const chord = [261.63, 329.63, 392.00, 523.25];
            chord.forEach((freq, idx) => {
              setTimeout(() => {
                playSynthBell(freq * 2, 1.8);
              }, idx * 100);
            });
          }, 100);

          const rect = cakeTrigger.getBoundingClientRect();
          triggerConfettiBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 130, true);
          triggerFloatingEmojisBurst(10);

          if (wishDisplay) {
            wishDisplay.innerText = "Yay! Cake cut! Here is a sweet slice of cake for you, Ansu! 🍰🎂💖";
            wishDisplay.classList.add('active');
            setTimeout(() => {
              wishDisplay.classList.remove('active');
            }, 7000);
          }

          if (cakeCardHint) {
            cakeCardHint.innerText = "✨ Mmm, delicious! Happy Birthday Ansu! ✨";
            cakeCardHint.style.color = "#ff7eb9";
            cakeCardHint.style.fontWeight = "bold";
          }
        }, 500);
      });
    }

    /* ==========================================
       8. INTERACTIVE FLOWER BOUQUET ENGINE (NEW!)
       ========================================== */
    const flowerTrigger = document.getElementById('card-flower-trigger');
    const flowerEmoji = document.getElementById('card-flower-emoji');
    const floralEmojis = ['🌸', '🌹', '🌷', '🌺', '🌻', '🌼'];

    if (flowerTrigger) {
      flowerTrigger.addEventListener('click', (e) => {
        e.stopPropagation();

        if (flowerEmoji) {
          flowerEmoji.classList.add('wobble-active');
          setTimeout(() => flowerEmoji.classList.remove('wobble-active'), 800);
        }

        // Play celebratory chime overlay on click
        playSynthChimeTone();

        const rect = flowerTrigger.getBoundingClientRect();
        triggerConfettiBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 80, true);

        // Spawn custom floating flowers streams!
        for (let i = 0; i < 15; i++) {
          setTimeout(() => {
            const emojiEl = document.createElement('div');
            emojiEl.innerText = floralEmojis[Math.floor(Math.random() * floralEmojis.length)];
            emojiEl.style.position = 'absolute';
            emojiEl.style.left = `${rect.left + rect.width / 2 + (Math.random() - 0.5) * 60}px`;
            emojiEl.style.top = `${rect.top}px`;
            const scale = 1.0 + Math.random() * 1.5;
            emojiEl.style.fontSize = `${scale}rem`;
            const duration = 2.5 + Math.random() * 2;
            emojiEl.style.animation = `floatUp ${duration}s cubic-bezier(0.1, 0.4, 0.2, 1) forwards`;
            const sway = (Math.random() - 0.5) * 120;
            emojiEl.style.setProperty('--sway', `${sway}px`);
            emojiEl.style.textShadow = '0 4px 10px rgba(0,0,0,0.1)';
            emojiEl.style.zIndex = '9999';
            document.body.appendChild(emojiEl);
            setTimeout(() => emojiEl.remove(), duration * 1000);
          }, i * 80);
        }
      });
    }

    /* ==========================================
       9. RETRO PLAYLIST CASSETTE SYNTH ENGINE (NEW!)
       ========================================== */
    const cassetteTrigger = document.getElementById('card-cassette-trigger');
    const cassetteTapeEl = cassetteTrigger ? cassetteTrigger.querySelector('.cassette-tape') : null;

    if (cassetteTrigger) {
      cassetteTrigger.addEventListener('click', (e) => {
        e.stopPropagation();

        initAudioContext();
        if (isPlaying) {
          stopAudioEngine();
        } else {
          startAudioEngine();
          const rect = cassetteTrigger.getBoundingClientRect();
          triggerConfettiBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 80, true);
          triggerFloatingEmojisBurst(8);
        }
      });
    }

    /* ==========================================
       10. SURPRISE GIFT COVER CONTROLLER
       ========================================== */
    const surpriseCover = document.getElementById('surprise-cover');
    /* ==========================================
       11. INTERACTIVE STAR CONSTELLATION ENGINE
       ========================================== */
    const skyContainer = document.getElementById('sky-container');
    const skySvg = document.getElementById('sky-svg');
    const constellationPath = document.getElementById('constellation-path');
    const constellationDrawnPath = document.getElementById('constellation-drawn-path');
    const skyMessage = document.getElementById('sky-message');
    const constellationHint = document.getElementById('constellation-hint');

    // Coordinates (percentage of container width/height) for letter "A"
    const starCoords = [
      { x: 23, y: 78, freq: 440.00 },   // Node 0: Left Foot (A4)
      { x: 36.5, y: 49, freq: 493.88 }, // Node 1: Left Knee (B4)
      { x: 50, y: 20, freq: 554.37 },   // Node 2: Apex (C#5)
      { x: 63.5, y: 49, freq: 659.25 }, // Node 3: Right Knee (E5)
      { x: 77, y: 78, freq: 739.99 }    // Node 4: Right Foot (F#5)
    ];

    let nextExpectedStar = 0;
    let skyWidth = 0;
    let skyHeight = 0;

    function createTwinklingStars() {
      if (!skyContainer) return;
      for (let i = 0; i < 28; i++) {
        const bgStar = document.createElement('div');
        bgStar.className = 'twinkling-bg-star';
        bgStar.style.left = `${Math.random() * 100}%`;
        bgStar.style.top = `${Math.random() * 100}%`;
        const size = 1.5 + Math.random() * 2.5;
        bgStar.style.width = `${size}px`;
        bgStar.style.height = `${size}px`;
        bgStar.style.animationDelay = `${Math.random() * 3}s`;
        skyContainer.appendChild(bgStar);
      }
    }

    function calculateSkyDimensions() {
      if (!skyContainer) return;
      skyWidth = skyContainer.clientWidth;
      skyHeight = skyContainer.clientHeight;
    }

    function drawReferenceDashedA() {
      if (!skyContainer) return;
      calculateSkyDimensions();
      let pathD = '';
      starCoords.forEach((coord, idx) => {
        const px = (coord.x / 100) * skyWidth;
        const py = (coord.y / 100) * skyHeight;
        if (idx === 0) {
          pathD += `M ${px} ${py}`;
        } else {
          pathD += ` L ${px} ${py}`;
        }
      });
      // Draw crossbar from Left Knee to Right Knee
      const p1 = starCoords[1];
      const p3 = starCoords[3];
      const p1x = (p1.x / 100) * skyWidth;
      const p1y = (p1.y / 100) * skyHeight;
      const p3x = (p3.x / 100) * skyWidth;
      const p3y = (p3.y / 100) * skyHeight;
      pathD += ` M ${p1x} ${p1y} L ${p3x} ${p3y}`;

      constellationPath.setAttribute('d', pathD);
    }

    let currentDrawnPath = '';

    function setupStarNodes() {
      if (!skyContainer) return;
      starCoords.forEach((coord, idx) => {
        const starEl = document.createElement('div');
        starEl.className = 'star-node';
        starEl.style.left = `${coord.x}%`;
        starEl.style.top = `${coord.y}%`;
        starEl.dataset.index = idx;
        
        starEl.addEventListener('click', (e) => {
          e.stopPropagation();
          initAudioContext();
          
          if (idx === nextExpectedStar) {
            playSynthBell(coord.freq, 1.2);
            starEl.classList.add('star-active');
            
            const px = (coord.x / 100) * skyWidth;
            const py = (coord.y / 100) * skyHeight;
            
            if (nextExpectedStar === 0) {
              currentDrawnPath = `M ${px} ${py}`;
            } else {
              currentDrawnPath += ` L ${px} ${py}`;
            }
            constellationDrawnPath.setAttribute('d', currentDrawnPath);
            
            nextExpectedStar++;
            
            if (nextExpectedStar === 5) {
              setTimeout(() => {
                const p1 = starCoords[1];
                const p3 = starCoords[3];
                const p1x = (p1.x / 100) * skyWidth;
                const p1y = (p1.y / 100) * skyHeight;
                const p3x = (p3.x / 100) * skyWidth;
                const p3y = (p3.y / 100) * skyHeight;
                
                currentDrawnPath += ` M ${p3x} ${p3y} L ${p1x} ${p1y}`;
                constellationDrawnPath.setAttribute('d', currentDrawnPath);
                
                const victoryChord = [440.00, 554.37, 659.25, 880.00];
                victoryChord.forEach((freq, chordIdx) => {
                  setTimeout(() => {
                    playSynthBell(freq, 2.0);
                  }, chordIdx * 120);
                });
                
                const rect = skyContainer.getBoundingClientRect();
                triggerConfettiBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 100, true);
                triggerFloatingEmojisBurst(12);
                
                if (skyMessage) {
                  skyMessage.style.opacity = '1';
                }
                if (constellationHint) {
                  constellationHint.innerText = '✨ You\'ve drawn her constellation! ✨';
                  constellationHint.style.color = '#ffb703';
                  constellationHint.style.fontWeight = 'bold';
                }
              }, 450);
            }
          } else if (idx > nextExpectedStar) {
            playSynthBell(220.00, 0.4);
            starEl.classList.add('wobble-active');
            setTimeout(() => starEl.classList.remove('wobble-active'), 800);
          }
        });
        
        skyContainer.appendChild(starEl);
      });
    }

    createTwinklingStars();
    setTimeout(() => {
      calculateSkyDimensions();
      drawReferenceDashedA();
      setupStarNodes();
    }, 200);

    window.addEventListener('resize', () => {
      if (skyContainer) {
        calculateSkyDimensions();
        drawReferenceDashedA();
        let updatedPath = '';
        for (let i = 0; i < nextExpectedStar; i++) {
          const coord = starCoords[i];
          const px = (coord.x / 100) * skyWidth;
          const py = (coord.y / 100) * skyHeight;
          if (i === 0) {
            updatedPath = `M ${px} ${py}`;
          } else {
            updatedPath += ` L ${px} ${py}`;
          }
        }
        if (nextExpectedStar === 5) {
          const p1 = starCoords[1];
          const p3 = starCoords[3];
          const p1x = (p1.x / 100) * skyWidth;
          const p1y = (p1.y / 100) * skyHeight;
          const p3x = (p3.x / 100) * skyWidth;
          const p3y = (p3.y / 100) * skyHeight;
          updatedPath += ` M ${p3x} ${p3y} L ${p1x} ${p1y}`;
        }
        currentDrawnPath = updatedPath;
        constellationDrawnPath.setAttribute('d', currentDrawnPath);
      }
    });

    /* ==========================================
       12. HER VOICE MEMO VIDEO PLAYER ENGINE
       ========================================== */
    const voiceVideo = document.getElementById('voice-video');
    const videoPlayOverlay = document.getElementById('video-play-overlay');
    const videoPlayIcon = document.getElementById('video-play-icon');

    if (voiceVideo && videoPlayOverlay) {
      videoPlayOverlay.addEventListener('click', (e) => {
        e.stopPropagation();
        initAudioContext();

        if (voiceVideo.paused) {
          if (isPlaying) {
            stopAudioEngine();
          }
          voiceVideo.play();
        } else {
          voiceVideo.pause();
        }
      });

      voiceVideo.addEventListener('play', () => {
        if (isPlaying) {
          stopAudioEngine();
        }
        if (videoPlayIcon) {
          videoPlayIcon.style.opacity = '0';
          videoPlayIcon.style.transform = 'scale(0.5)';
        }
        videoPlayOverlay.style.backgroundColor = 'transparent';
      });

      voiceVideo.addEventListener('pause', () => {
        if (videoPlayIcon) {
          videoPlayIcon.style.opacity = '1';
          videoPlayIcon.style.transform = 'scale(1)';
        }
        videoPlayOverlay.style.backgroundColor = 'rgba(0,0,0,0.3)';
      });

      voiceVideo.addEventListener('ended', () => {
        if (videoPlayIcon) {
          videoPlayIcon.style.opacity = '1';
          videoPlayIcon.style.transform = 'scale(1)';
        }
        videoPlayOverlay.style.backgroundColor = 'rgba(0,0,0,0.3)';
      });
    }

    const coverTrigger = document.getElementById('cover-trigger');

    if (coverTrigger) {
      coverTrigger.addEventListener('click', (e) => {
        e.stopPropagation();

        initAudioContext();
        playSynthChimeTone();

        const rect = coverTrigger.getBoundingClientRect();
        triggerConfettiBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 200, true);

        setTimeout(() => {
          performMegaCelebration();
        }, 300);

        if (surpriseCover) {
          surpriseCover.classList.add('fade-out');
          setTimeout(() => {
            surpriseCover.remove();
          }, 1200);
        }
      });
    }

    /* ==========================================
       13. POLAROID IMAGE SLIDER/SWITCHER
       ========================================== */
    const jhumkaSlider = document.getElementById("jhumka-slider");
    if (jhumkaSlider) {
      jhumkaSlider.addEventListener("click", function(e) {
        e.stopPropagation(); // Prevent card flip on slider tap
        
        const photos = jhumkaSlider.querySelectorAll(".slide-photo");
        let activeIndex = -1;
        photos.forEach((photo, idx) => {
          if (photo.classList.contains("active")) {
            activeIndex = idx;
          }
        });
        
        if (activeIndex !== -1) {
          photos[activeIndex].classList.remove("active");
          const nextIndex = (activeIndex + 1) % photos.length;
          photos[nextIndex].classList.add("active");
          
          // Play quick subtle chime tone on photo swap
          initAudioContext();
          playSynthBell(659.25, 0.15); // soft E5 note
        }
      });
    }