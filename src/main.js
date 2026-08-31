/**
 * Happy Anniversary - Main Application Logic
 * Fullscreen SPA Switcher & Story Scroll Navigation
 * Section 3 Part 4: Interactive Memory Reel Disc Component (Strict 3-Layer Architecture)
 */

document.addEventListener('DOMContentLoaded', () => {
  const giftBtn = document.getElementById('btn-your-gift');
  const backToBeginningBtn = document.getElementById('btn-back-to-beginning');
  const landingSection = document.getElementById('section-1');
  const storyPage = document.getElementById('main-story');

  // =========================================================================
  // FLOATING MUSIC PLAYER CONTROLLER (LOOP & INTERACTION)
  // =========================================================================
  const audioEl = document.getElementById('bg-music');
  const playerContainer = document.getElementById('floating-audio-player');
  const playPauseBtn = document.getElementById('btn-audio-play-pause');
  const muteBtn = document.getElementById('btn-audio-mute');
  const volumeSlider = document.getElementById('audio-volume-slider');

  let hasStartedAudio = false;
  let previousVolume = 0.20;

  if (audioEl && playerContainer) {
    audioEl.volume = 0.20;

    function playAudio() {
      audioEl.play().then(() => {
        playerContainer.classList.add('is-playing');
      }).catch((err) => {
        console.log('Audio autoplay prevented, waiting for user gesture:', err);
      });
    }

    function pauseAudio() {
      audioEl.pause();
      playerContainer.classList.remove('is-playing');
    }

    function togglePlayPause() {
      if (audioEl.paused) {
        playAudio();
      } else {
        pauseAudio();
      }
    }

    function toggleMute() {
      if (audioEl.muted || audioEl.volume === 0) {
        audioEl.muted = false;
        audioEl.volume = previousVolume > 0 ? previousVolume : 0.20;
        if (volumeSlider) volumeSlider.value = audioEl.volume;
        playerContainer.classList.remove('is-muted');
      } else {
        previousVolume = audioEl.volume;
        audioEl.muted = true;
        playerContainer.classList.add('is-muted');
      }
    }

    if (playPauseBtn) {
      playPauseBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        togglePlayPause();
      });
    }

    if (muteBtn) {
      muteBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleMute();
      });
    }

    if (volumeSlider) {
      volumeSlider.addEventListener('input', (e) => {
        e.stopPropagation();
        const val = parseFloat(e.target.value);
        audioEl.volume = val;
        if (val === 0) {
          audioEl.muted = true;
          playerContainer.classList.add('is-muted');
        } else {
          audioEl.muted = false;
          previousVolume = val;
          playerContainer.classList.remove('is-muted');
        }
      });
    }

    // Auto-start music on first user gesture anywhere on page
    function onFirstUserGesture() {
      if (!hasStartedAudio) {
        hasStartedAudio = true;
        playAudio();
      }
    }

    window.addEventListener('click', onFirstUserGesture, { once: true });
    window.addEventListener('touchstart', onFirstUserGesture, { once: true });
    window.addEventListener('keydown', onFirstUserGesture, { once: true });

    // Sync player UI state on audio events
    audioEl.addEventListener('play', () => {
      playerContainer.classList.add('is-playing');
    });
    audioEl.addEventListener('pause', () => {
      playerContainer.classList.remove('is-playing');
    });
  }

  // =========================================================================
  // HIGH-PERFORMANCE 60FPS DUAL-CANVAS FLOWER CURTAIN ENGINE
  // =========================================================================
  const roseImagePaths = [
    '/assets/flowers/rose-red-opt.png',
    '/assets/flowers/rose-pink-opt.png',
    '/assets/flowers/rose-white-opt.png'
  ];
  const loadedRoseImgs = [];
  roseImagePaths.forEach((src) => {
    const img = new Image();
    img.src = src;
    loadedRoseImgs.push(img);
  });

  let isTransitioning = false;

  function triggerFlowerCurtainTransition(onMidpointCallback, onCompleteCallback) {
    if (isTransitioning) return;
    isTransitioning = true;

    const overlay = document.getElementById('flower-transition-overlay');
    const canvasLeft = document.getElementById('flower-canvas-left');
    const canvasRight = document.getElementById('flower-canvas-right');

    if (!overlay || !canvasLeft || !canvasRight) {
      if (onMidpointCallback) onMidpointCallback();
      if (onCompleteCallback) onCompleteCallback();
      isTransitioning = false;
      return;
    }

    const screenW = window.innerWidth;
    const screenH = window.innerHeight;
    const halfW = screenW / 2;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    // Setup Canvas resolutions with DPR
    canvasLeft.width = Math.floor(halfW * dpr);
    canvasLeft.height = Math.floor(screenH * dpr);
    canvasRight.width = Math.floor(halfW * dpr);
    canvasRight.height = Math.floor(screenH * dpr);

    const ctxLeft = canvasLeft.getContext('2d');
    const ctxRight = canvasRight.getContext('2d');

    ctxLeft.scale(dpr, dpr);
    ctxRight.scale(dpr, dpr);

    // Reset styles
    canvasLeft.classList.remove('curtain-open');
    canvasRight.classList.remove('curtain-open');
    overlay.classList.add('is-active');

    // Optimized lightweight organic distribution (~50-60 roses total, zero lag)
    const roseSize = Math.max(95, Math.min(140, screenW / 10));
    const stepX = roseSize * 0.75;
    const stepY = roseSize * 0.70;

    const cols = Math.ceil(screenW / stepX) + 2;
    const rows = Math.ceil(screenH / stepY) + 2;

    const particles = [];
    let maxFallTotalTime = 0;

    for (let r = -1; r < rows; r++) {
      for (let c = -1; c < cols; c++) {
        const honeycombX = (r % 2 === 0 ? 0 : stepX * 0.5);
        const jitterX = (Math.random() - 0.5) * (roseSize * 0.2);
        const jitterY = (Math.random() - 0.5) * (roseSize * 0.2);

        const targetX = c * stepX + honeycombX + jitterX;
        const targetY = r * stepY + jitterY;

        const imgIdx = (r + c + Math.floor(Math.random() * 2)) % loadedRoseImgs.length;
        const scale = 0.95 + Math.random() * 0.2;
        const size = roseSize * scale;
        const startRot = Math.random() * Math.PI * 2;

        const startY = targetY - screenH - 150 - Math.random() * 100;
        const duration = 0.55 + Math.random() * 0.2; // Quick 0.55s - 0.75s drop
        const delay = Math.max(0, (r + 1) * 0.05 + Math.random() * 0.03);

        if (delay + duration > maxFallTotalTime) {
          maxFallTotalTime = delay + duration;
        }

        particles.push({
          targetX,
          targetY,
          startY,
          currentY: startY,
          currentRot: startRot,
          size,
          imgIdx,
          delay,
          duration
        });
      }
    }

    const startTime = performance.now();
    let animFrameId = null;

    function renderLoop(now) {
      const elapsed = (now - startTime) / 1000;

      ctxLeft.clearRect(0, 0, halfW, screenH);
      ctxRight.clearRect(0, 0, halfW, screenH);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (elapsed < p.delay) continue;

        const t = Math.min(1, (elapsed - p.delay) / p.duration);

        // Smooth cubic ease out (fast & lightweight)
        const ease = 1 - Math.pow(1 - t, 3);
        p.currentY = p.startY + (p.targetY - p.startY) * ease;
        p.currentRot += 0.01;

        const img = loadedRoseImgs[p.imgIdx];
        if (!img || !img.complete) continue;

        // Draw on Left or Right canvas (Zero shadowBlur overhead)
        if (p.targetX < halfW + (p.size / 2)) {
          ctxLeft.save();
          ctxLeft.translate(p.targetX, p.currentY);
          ctxLeft.rotate(p.currentRot);
          ctxLeft.drawImage(img, -p.size / 2, -p.size / 2, p.size, p.size);
          ctxLeft.restore();
        }

        if (p.targetX >= halfW - (p.size / 2)) {
          ctxRight.save();
          ctxRight.translate(p.targetX - halfW, p.currentY);
          ctxRight.rotate(p.currentRot);
          ctxRight.drawImage(img, -p.size / 2, -p.size / 2, p.size, p.size);
          ctxRight.restore();
        }
      }

      if (elapsed < maxFallTotalTime + 0.1) {
        animFrameId = requestAnimationFrame(renderLoop);
      }
    }

    animFrameId = requestAnimationFrame(renderLoop);

    // Phase 2: Split Curtains when blanket of roses covers screen
    const blanketHoldTime = (maxFallTotalTime * 1000) + 120;

    setTimeout(() => {
      // Reveal Section 2 underneath
      if (onMidpointCallback) onMidpointCallback();

      // Hardware glide canvases to left & right
      canvasLeft.classList.add('curtain-open');
      canvasRight.classList.add('curtain-open');

      // Phase 3: Cleanup
      setTimeout(() => {
        if (animFrameId) cancelAnimationFrame(animFrameId);
        overlay.classList.remove('is-active');
        canvasLeft.classList.remove('curtain-open');
        canvasRight.classList.remove('curtain-open');
        ctxLeft.clearRect(0, 0, halfW, screenH);
        ctxRight.clearRect(0, 0, halfW, screenH);
        isTransitioning = false;
        if (onCompleteCallback) onCompleteCallback();
      }, 1300);

    }, blanketHoldTime);
  }

  // =========================================================================
  // SMOOTH SCROLL REVEAL (ENTRANCE) INTERSECTION OBSERVER
  // =========================================================================
  const revealElements = document.querySelectorAll('.reveal-on-scroll');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    root: null,
    rootMargin: '0px 0px -30px 0px',
    threshold: 0.08
  });

  revealElements.forEach((el) => revealObserver.observe(el));

  function openStoryPage(targetSubSectionId = 'section-2') {
    if (landingSection && storyPage) {
      landingSection.classList.add('exit-left');
      landingSection.classList.remove('active');
      
      setTimeout(() => {
        landingSection.classList.remove('exit-left');
      }, 700);

      storyPage.classList.add('active');
      window.location.hash = targetSubSectionId;

      // Trigger reveal for visible elements in Section 2 immediately
      setTimeout(() => {
        const sec2Elements = document.querySelectorAll('#section-2 .reveal-on-scroll');
        sec2Elements.forEach((el) => el.classList.add('is-revealed'));
      }, 200);

      if (targetSubSectionId && targetSubSectionId !== 'section-2') {
        const subSec = document.getElementById(targetSubSectionId);
        if (subSec) {
          setTimeout(() => {
            subSec.scrollIntoView({ behavior: 'smooth' });
          }, 350);
        }
      }
    }
  }

  function showLandingPage() {
    if (landingSection && storyPage) {
      storyPage.classList.remove('active');
      landingSection.classList.add('active');
      window.location.hash = 'section-1';

      // Scroll story page back to top smoothly for next entry
      setTimeout(() => {
        storyPage.scrollTop = 0;
      }, 400);
    }
  }

  // Handle "your gift...." button click with Flower Curtain Transition
  if (giftBtn) {
    giftBtn.addEventListener('click', (e) => {
      e.preventDefault();
      triggerFlowerCurtainTransition(() => {
        openStoryPage('section-2');
      });
    });
  }

  // Handle "Back to Beginning" button click
  if (backToBeginningBtn) {
    backToBeginningBtn.addEventListener('click', (e) => {
      e.preventDefault();
      showLandingPage();
    });
  }

  // Handle browser hash navigation
  window.addEventListener('hashchange', () => {
    const hash = window.location.hash.replace('#', '');
    if (hash === 'section-1' || !hash) {
      showLandingPage();
    } else {
      openStoryPage(hash);
    }
  });

  // Initial load check
  if (window.location.hash) {
    const hash = window.location.hash.replace('#', '');
    if (hash === 'section-1') {
      showLandingPage();
    } else if (hash) {
      openStoryPage(hash);
    }
  }

  // Section 2 photo pill micro-interactions
  const pills = document.querySelectorAll('.layer-sec2-pill');
  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      pill.style.transform = 'scale(1.05) translateY(-3px)';
      setTimeout(() => {
        pill.style.transform = '';
      }, 300);
    });
  });

  // Section 3 micro-interactions (Parts 1-3)
  const sec3Cards = document.querySelectorAll('.layer-sec3, .layer-sec3-p2, .layer-sec3-p3');
  sec3Cards.forEach((card) => {
    card.addEventListener('click', () => {
      card.style.transform = 'scale(1.04) translateY(-4px)';
      setTimeout(() => {
        card.style.transform = '';
      }, 350);
    });
  });

  // =========================================================================
  // SECTION 3 PART 4: INTERACTIVE MEMORY REEL DISC ENGINE (CONTINUOUS DEFAULT)
  // =========================================================================
  const wheelEl = document.getElementById('memories-wheel-disc');
  const viewportEl = document.getElementById('wheel-viewport');
  const btnPrev = document.getElementById('btn-wheel-prev');
  const btnNext = document.getElementById('btn-wheel-next');

  if (wheelEl && viewportEl) {
    const TOTAL_FRAMES = 14;
    const STEP_ANGLE = 360 / TOTAL_FRAMES; // ~25.7142857° per photo
    
    let currentRotation = 0;
    let isPaused = false;
    let isDragging = false;
    let isAnimatingStep = false;
    
    let prevAngle = 0;
    let angularVelocity = 0;
    let lastTime = 0;
    let animLoopId = null;

    function applyRotation(deg) {
      wheelEl.style.transform = `translate(-50%, -50%) rotate(${deg}deg)`;
    }

    function getPointerAngle(clientX, clientY) {
      const rect = wheelEl.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const rad = Math.atan2(clientY - centerY, clientX - centerX);
      return rad * (180 / Math.PI);
    }

    // Default Continuous auto-rotation loop
    function continuousLoop() {
      if (!isPaused && !isDragging && !isAnimatingStep) {
        const speed = 360 / (25 * 60); // ~25 seconds per full 360° rotation (0.24 deg/frame)
        currentRotation += speed;
        applyRotation(currentRotation);
      }
      animLoopId = requestAnimationFrame(continuousLoop);
    }
    animLoopId = requestAnimationFrame(continuousLoop);

    // Stepped rotation transition helper (smooth cubic-bezier)
    function rotateToAngle(targetDeg, duration = 600) {
      isAnimatingStep = true;
      const startDeg = currentRotation;
      const startTime = performance.now();

      function easeOutCubic(t) {
        return 1 - Math.pow(1 - t, 3);
      }

      function stepAnimation(now) {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / duration);
        const eased = easeOutCubic(progress);

        currentRotation = startDeg + (targetDeg - startDeg) * eased;
        applyRotation(currentRotation);

        if (progress < 1) {
          requestAnimationFrame(stepAnimation);
        } else {
          currentRotation = targetDeg;
          applyRotation(currentRotation);
          isAnimatingStep = false;
        }
      }

      requestAnimationFrame(stepAnimation);
    }

    // Step to Next/Prev Photo Frame
    function stepNext() {
      const currentStep = Math.round(currentRotation / STEP_ANGLE);
      const nextAngle = (currentStep + 1) * STEP_ANGLE;
      rotateToAngle(nextAngle);
    }

    function stepPrev() {
      const currentStep = Math.round(currentRotation / STEP_ANGLE);
      const prevTargetAngle = (currentStep - 1) * STEP_ANGLE;
      rotateToAngle(prevTargetAngle);
    }

    if (btnNext) {
      btnNext.addEventListener('click', () => {
        isPaused = true;
        stepNext();
        setTimeout(() => { if (!isDragging) isPaused = false; }, 1500);
      });
    }

    if (btnPrev) {
      btnPrev.addEventListener('click', () => {
        isPaused = true;
        stepPrev();
        setTimeout(() => { if (!isDragging) isPaused = false; }, 1500);
      });
    }

    // Hover / Touch-Hold Pause on Viewport
    viewportEl.addEventListener('mouseenter', () => { isPaused = true; });
    viewportEl.addEventListener('mouseleave', () => { if (!isDragging) isPaused = false; });

    // Drag / Swipe Interaction with Momentum
    function onPointerDown(e) {
      isDragging = true;
      isPaused = true;
      wheelEl.classList.add('is-dragging');

      const clientX = e.clientX ?? (e.touches && e.touches[0].clientX);
      const clientY = e.clientY ?? (e.touches && e.touches[0].clientY);

      prevAngle = getPointerAngle(clientX, clientY);
      lastTime = performance.now();
      angularVelocity = 0;

      if (e.pointerId && viewportEl.setPointerCapture) {
        try { viewportEl.setPointerCapture(e.pointerId); } catch (err) {}
      }
    }

    function onPointerMove(e) {
      if (!isDragging) return;

      const clientX = e.clientX ?? (e.touches && e.touches[0].clientX);
      const clientY = e.clientY ?? (e.touches && e.touches[0].clientY);
      if (clientX === undefined || clientY === undefined) return;

      const now = performance.now();
      const currentAngle = getPointerAngle(clientX, clientY);

      let delta = currentAngle - prevAngle;
      if (delta > 180) delta -= 360;
      if (delta < -180) delta += 360;

      currentRotation += delta;
      applyRotation(currentRotation);

      const dt = (now - lastTime) / 1000;
      if (dt > 0.005) {
        angularVelocity = delta / dt; // deg per sec
        lastTime = now;
        prevAngle = currentAngle;
      }
    }

    function applyInertia() {
      const friction = 0.94;
      if (Math.abs(angularVelocity) > 0.5) {
        currentRotation += angularVelocity * 0.016;
        angularVelocity *= friction;
        applyRotation(currentRotation);
        requestAnimationFrame(applyInertia);
      } else {
        angularVelocity = 0;
        setTimeout(() => {
          if (!isDragging) isPaused = false;
        }, 800);
      }
    }

    function onPointerUp(e) {
      if (!isDragging) return;
      isDragging = false;
      wheelEl.classList.remove('is-dragging');

      if (e.pointerId && viewportEl.releasePointerCapture) {
        try { viewportEl.releasePointerCapture(e.pointerId); } catch (err) {}
      }

      if (Math.abs(angularVelocity) > 8) {
        applyInertia();
      } else {
        setTimeout(() => {
          if (!isDragging) isPaused = false;
        }, 800);
      }
    }

    viewportEl.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);

    viewportEl.addEventListener('touchstart', onPointerDown, { passive: false });
    window.addEventListener('touchmove', onPointerMove, { passive: false });
    window.addEventListener('touchend', onPointerUp, { passive: false });
  }

  console.log('✨ Memory Reel Disc Component Initialized (Continuous Default).');
});
