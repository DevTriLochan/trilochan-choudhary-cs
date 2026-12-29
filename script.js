document.addEventListener('DOMContentLoaded', () => {
  gsap.registerPlugin(ScrollTrigger);

  // Top scroll progress bar (100% scroll-linked)
  gsap.to('#scroll-progress', {
    width: '100%',
    ease: 'none',
    scrollTrigger: {
      trigger: document.body,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
    },
  });

  // Parallax layers in Hero & Experience sections (100% scroll-linked)
  document.querySelectorAll('.parallax-layer').forEach((layer) => {
    const speed = parseFloat(layer.dataset.speed) || 0.2;
    const parentSection = layer.closest('section') || document.body;

    gsap.to(layer, {
      y: () => window.innerHeight * speed * -1.4,
      ease: 'none',
      scrollTrigger: {
        trigger: parentSection,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    });
  });

  // Hero entrance
  gsap.from('.hero-eyebrow, .hero-title, .hero-lead, .hero-actions', {
    y: 28,
    opacity: 0,
    duration: 0.9,
    stagger: 0.12,
    ease: 'power3.out',
    clearProps: 'transform,opacity',
  });

  // Hero edited portrait: curtain reveal + settle + scroll-scrubbed parallax
  const heroPortraitFrame = document.getElementById('hero-portrait-frame');
  const heroPortraitImg = document.getElementById('hero-portrait-img');
  const heroPortraitWrap = document.getElementById('hero-portrait-wrap');

  if (heroPortraitFrame && heroPortraitImg) {
    gsap.fromTo(
      heroPortraitFrame,
      { clipPath: 'inset(100% 0% 0% 0% round 220px 220px 24px 24px)' },
      {
        clipPath: 'inset(0% 0% 0% 0% round 220px 220px 24px 24px)',
        duration: 1.05,
        delay: 0.18,
        ease: 'power3.out',
        clearProps: 'clipPath',
      }
    );

    gsap.fromTo(
      heroPortraitImg,
      { scale: 1.12 },
      { scale: 1, duration: 1.2, delay: 0.18, ease: 'power3.out' }
    );

    gsap.fromTo(
      heroPortraitImg,
      { yPercent: -5 },
      {
        yPercent: 7,
        ease: 'none',
        scrollTrigger: {
          trigger: '#hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      }
    );
  }

  if (heroPortraitWrap) {
    gsap.to(heroPortraitWrap, {
      y: 44,
      ease: 'none',
      scrollTrigger: {
        trigger: '#hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });
  }

  // Smooth 60fps Vertical Bubble Stage — 100% Scroll-Linked & Reversible
  const stagePin = document.getElementById('stage-pin');
  const bubbles = gsap.utils.toArray('.skill-bubble-item');
  const railItems = gsap.utils.toArray('.rail-item');
  const counterCurrentEl = document.getElementById('counter-current');
  const hintTextEl = document.getElementById('stage-hint-text');
  const spineProgressEl = document.getElementById('stage-spine-progress');
  const watermarkEl = document.getElementById('stage-watermark');
  const stageIntro = document.getElementById('stage-intro');
  const count = bubbles.length;

  function getOrbSize() {
    return window.innerWidth <= 540 ? 74 : 96;
  }

  function getFillSize() {
    if (window.innerWidth <= 540) {
      return Math.round(Math.min(window.innerWidth * 0.92, window.innerHeight * 0.72, 420));
    }
    return Math.round(Math.min(window.innerWidth * 0.80, window.innerHeight * 0.84, 700));
  }

  function syncFillCssVar() {
    if (stagePin) {
      stagePin.style.setProperty('--fill-size', `${getFillSize()}px`);
    }
  }

  function getCenterOffsetY() {
    return window.innerWidth <= 1040 ? 46 : 18;
  }

  function getVerticalOffset(index) {
    const vh = window.innerHeight;
    const isStackedHeader = window.innerWidth <= 1040;
    const reserved = isStackedHeader ? (vh < 720 ? 268 : 296) : 236;
    const spacing = Math.min(106, Math.max(64, (vh - reserved) / (count - 1)));
    const centerIdx = (count - 1) / 2;
    return getCenterOffsetY() + (index - centerIdx) * spacing;
  }

  function getOrbRatioScale() {
    return getOrbSize() / getFillSize();
  }

  syncFillCssVar();

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      syncFillCssVar();
      ScrollTrigger.refresh();
    }, 150);
  });

  // Compact, snappy timeline units per bubble
  const introHold = 0.25;
  const outroHold = 0.25;
  const segmentDuration = 2.8;
  const totalDuration = introHold + count * segmentDuration + outroHold;

  // Initial state: only the 6 lightweight orbs are visible; giant canvases stay visibility:hidden
  bubbles.forEach((item, index) => {
    const orb = item.querySelector('.bubble-orb');
    const fill = item.querySelector('.bubble-expand-bg');
    const content = item.querySelector('.bubble-fullscreen-content');
    const baseY = getVerticalOffset(index);

    gsap.set(item, { zIndex: count - index });
    gsap.set(orb, { y: baseY, scale: 1, autoAlpha: 1 });
    gsap.set(fill, { y: baseY, scale: getOrbRatioScale(), autoAlpha: 0 });
    gsap.set(content, { y: 18, autoAlpha: 0, pointerEvents: 'none' });
  });

  // Cache DOM state so onUpdate only mutates DOM when values actually change
  let lastActiveIdx = -2;
  let lastIsExpanded = null;
  let lastHint = '';

  const masterTl = gsap.timeline({
    scrollTrigger: {
      trigger: '#skills-stage',
      start: 'top top',
      end: () => `+=${count * 110}%`,
      pin: '#stage-pin',
      scrub: 0.1, // Tight 1:1 scroll response with minimal wheel-tick smoothing
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        const t = self.progress * totalDuration;
        let activeIdx = -1;
        let isExpanded = false;

        if (t >= introHold && t <= totalDuration - outroHold) {
          const local = t - introHold;
          const segIdx = Math.min(count - 1, Math.max(0, Math.floor(local / segmentDuration)));
          const segTime = local - segIdx * segmentDuration;
          activeIdx = segIdx;
          isExpanded = segTime >= 0.4 && segTime <= 2.38;
        }

        if (isExpanded !== lastIsExpanded) {
          lastIsExpanded = isExpanded;
          if (stagePin) stagePin.classList.toggle('is-expanded', isExpanded);
        }

        if (activeIdx !== lastActiveIdx) {
          lastActiveIdx = activeIdx;
          railItems.forEach((btn, i) => btn.classList.toggle('is-active', i === activeIdx));
          if (counterCurrentEl) {
            counterCurrentEl.textContent = activeIdx >= 0 ? String(activeIdx + 1).padStart(2, '0') : '00';
          }
        }

        let nextHint = 'Scroll to expand';
        if (t > totalDuration - outroHold) nextHint = 'Continue to Education ↓';
        else if (activeIdx === count - 1 && isExpanded) nextHint = 'Scroll to return';
        else if (activeIdx >= 0) nextHint = isExpanded ? 'Keep scrolling' : 'Next skill';

        if (nextHint !== lastHint && hintTextEl) {
          lastHint = nextHint;
          hintTextEl.textContent = nextHint;
        }
      },
    },
  });

  // Sync spine progress & subtle parallax directly on master timeline (zero onUpdate sets)
  if (spineProgressEl) {
    masterTl.to(spineProgressEl, { scaleY: 1, ease: 'none', duration: totalDuration }, 0);
  }
  masterTl.to(watermarkEl, { xPercent: -8, ease: 'none', duration: totalDuration }, 0);
  masterTl.to('.ring-a', { rotation: 60, ease: 'none', duration: totalDuration }, 0);
  masterTl.to('.ring-b', { rotation: -45, ease: 'none', duration: totalDuration }, 0);

  // Fade intro flank smoothly right as Bubble 01 begins expanding
  masterTl.to(stageIntro, { autoAlpha: 0, duration: 0.3, ease: 'power1.out' }, introHold - 0.05);

  // Single unified lockstep expand -> read -> contract sequence for each bubble
  bubbles.forEach((item, index) => {
    const orb = item.querySelector('.bubble-orb');
    const fill = item.querySelector('.bubble-expand-bg');
    const content = item.querySelector('.bubble-fullscreen-content');
    const startTime = introHold + index * segmentDuration;

    // Bring active skill item above siblings
    masterTl.set(item, { zIndex: 25 }, startTime);

    // Lightly dim sibling orbs (opacity only — zero layout/y jumping)
    bubbles.forEach((other, j) => {
      if (j === index) return;
      masterTl.to(
        other.querySelector('.bubble-orb'),
        { autoAlpha: 0.16, duration: 0.32, ease: 'none' },
        startTime
      );
    });

    // Lockstep expansion: both fill circle and orb share the exact same center path & ease
    masterTl.set(fill, { autoAlpha: 1 }, startTime);
    masterTl.to(
      fill,
      { y: 0, scale: 1, duration: 0.72, ease: 'power2.inOut' },
      startTime
    );
    masterTl.to(
      orb,
      { y: 0, scale: 1.8, duration: 0.72, ease: 'power2.inOut' },
      startTime
    );
    // Orb icon face melts away cleanly right as circle begins expanding
    masterTl.to(
      orb,
      { autoAlpha: 0, duration: 0.24, ease: 'power1.out' },
      startTime + 0.02
    );

    // Single crisp composited content reveal once circle fills the screen
    masterTl.to(
      content,
      { autoAlpha: 1, y: 0, pointerEvents: 'auto', duration: 0.34, ease: 'power2.out' },
      startTime + 0.56
    );

    // Dwell smoothly while scrolling through [0.9 -> 1.82], then hide content cleanly
    masterTl.to(
      content,
      { autoAlpha: 0, y: -14, pointerEvents: 'none', duration: 0.28, ease: 'power2.in' },
      startTime + 1.82
    );

    // Lockstep contraction back to the exact vertical spine slot
    masterTl.to(
      fill,
      {
        y: () => getVerticalOffset(index),
        scale: () => getOrbRatioScale(),
        duration: 0.68,
        ease: 'power2.inOut',
      },
      startTime + 2.04
    );
    masterTl.to(
      orb,
      {
        y: () => getVerticalOffset(index),
        scale: 1,
        duration: 0.68,
        ease: 'power2.inOut',
      },
      startTime + 2.04
    );
    // Orb icon face returns sharply right as circle arrives back at orb diameter
    masterTl.to(
      orb,
      { autoAlpha: 1, duration: 0.22, ease: 'power1.in' },
      startTime + 2.5
    );
    masterTl.set(fill, { autoAlpha: 0 }, startTime + 2.72);
    masterTl.set(content, { y: 18 }, startTime + 2.72);

    // Restore sibling orbs gently
    bubbles.forEach((other, j) => {
      if (j === index) return;
      masterTl.to(
        other.querySelector('.bubble-orb'),
        { autoAlpha: 1, duration: 0.32, ease: 'none' },
        startTime + 2.4
      );
    });

    masterTl.set(item, { zIndex: count - index }, startTime + 2.74);
  });

  // Return intro flank cleanly at the end of the showcase
  masterTl.to(stageIntro, { autoAlpha: 1, duration: 0.3, ease: 'power1.out' }, totalDuration - outroHold - 0.1);

  // Smooth jump when clicking any orb OR right-rail label
  const st = masterTl.scrollTrigger;
  function jumpToBubble(idx) {
    const start = st.start;
    const end = st.end;
    const targetProgress = (introHold + idx * segmentDuration + 1.38) / totalDuration;
    window.scrollTo({
      top: start + (end - start) * targetProgress,
      behavior: 'smooth',
    });
  }

  railItems.forEach((btn, idx) => {
    btn.addEventListener('click', () => jumpToBubble(idx));
  });

  document.querySelectorAll('.bubble-orb').forEach((orb) => {
    orb.addEventListener('click', () => {
      const idx = parseInt(orb.dataset.jump, 10);
      if (!Number.isNaN(idx)) jumpToBubble(idx);
    });
  });

  // Education Roadmap — Scroll-Scrubbed Spine, Beacon & Per-Milestone Triggers
  const roadmapEl = document.getElementById('education-roadmap');
  const spineFill = document.getElementById('roadmap-spine-fill');
  const beaconEl = document.getElementById('roadmap-beacon');
  const roadmapItems = gsap.utils.toArray('.roadmap-item');
  const yearBtns = gsap.utils.toArray('.edu-year-btn');
  const destinationEl = document.getElementById('roadmap-destination');

  function setActiveYearBtn(activeIndex) {
    yearBtns.forEach((btn, idx) => {
      btn.classList.toggle('is-active', idx === activeIndex);
    });
  }

  if (roadmapEl && spineFill && beaconEl) {
    gsap.fromTo(
      spineFill,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: roadmapEl,
          start: 'top 66%',
          end: 'bottom 66%',
          scrub: true,
          invalidateOnRefresh: true,
        },
      }
    );

    gsap.fromTo(
      beaconEl,
      { top: '0%' },
      {
        top: '100%',
        ease: 'none',
        scrollTrigger: {
          trigger: roadmapEl,
          start: 'top 66%',
          end: 'bottom 66%',
          scrub: true,
          invalidateOnRefresh: true,
        },
      }
    );
  }

  roadmapItems.forEach((item, index) => {
    const card = item.querySelector('.roadmap-card');
    const branch = item.querySelector('.roadmap-branch');
    const yearEl = item.querySelector('.roadmap-year');
    const ghostYear = item.querySelector('.roadmap-ghost-year');
    const isLeftDesktop = item.classList.contains('is-left');

    const getFromX = () => {
      if (window.innerWidth <= 860) return 44;
      return isLeftDesktop ? -64 : 64;
    };

    const getFromRotateY = () => {
      if (window.innerWidth <= 860) return -8;
      return isLeftDesktop ? 14 : -14;
    };

    // Per-milestone scroll-scrubbed unfold (100% forward & reverse with scroll)
    const itemTl = gsap.timeline({
      scrollTrigger: {
        trigger: item,
        start: 'top 86%',
        end: 'top 56%',
        scrub: true,
        invalidateOnRefresh: true,
      },
    });

    if (branch) {
      itemTl.fromTo(
        branch,
        { scaleX: 0 },
        { scaleX: 1, duration: 0.45, ease: 'none' },
        0
      );
    }

    if (card) {
      itemTl.fromTo(
        card,
        {
          x: getFromX,
          y: 24,
          rotateY: getFromRotateY,
          rotateX: 6,
          scale: 0.92,
          opacity: 0,
        },
        {
          x: 0,
          y: 0,
          rotateY: 0,
          rotateX: 0,
          scale: 1,
          opacity: 1,
          duration: 0.95,
          ease: 'none',
        },
        0.1
      );
    }

    if (yearEl) {
      itemTl.fromTo(
        yearEl,
        { yPercent: 115, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.55, ease: 'none' },
        0.4
      );
    }

    // Parallax drift on background ghost year
    if (ghostYear) {
      gsap.fromTo(
        ghostYear,
        { yPercent: 22 },
        {
          yPercent: -26,
          ease: 'none',
          scrollTrigger: {
            trigger: item,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }

    // Ignite node pulse & active year indicator as scroll reaches milestone
    ScrollTrigger.create({
      trigger: item,
      start: 'top 66%',
      end: 'bottom 40%',
      onEnter: () => {
        item.classList.add('is-triggered');
        setActiveYearBtn(index);
      },
      onEnterBack: () => {
        item.classList.add('is-triggered');
        setActiveYearBtn(index);
      },
      onLeaveBack: () => {
        item.classList.remove('is-triggered');
        setActiveYearBtn(Math.max(0, index - 1));
      },
    });
  });

  if (destinationEl) {
    gsap.fromTo(
      destinationEl,
      { opacity: 0, y: 24, scale: 0.95 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: destinationEl,
          start: 'top 90%',
          end: 'top 68%',
          scrub: true,
        },
      }
    );
  }

  // Clickable year jump buttons in the Education header
  yearBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.eduTarget;
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        const rect = targetEl.getBoundingClientRect();
        const targetY = window.scrollY + rect.top - window.innerHeight * 0.28;
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      }
    });
  });

  // Experience Editorial Portrait Spread — Scroll-Linked Curtain Reveal & Parallax
  const galleryCards = gsap.utils.toArray('.gallery-card');
  galleryCards.forEach((card, idx) => {
    const frame = card.querySelector('.gallery-frame');
    const img = card.querySelector('.gallery-img');

    if (frame) {
      gsap.fromTo(
        frame,
        { clipPath: 'inset(14% 0% 0% 0% round 20px)', opacity: 0.45 },
        {
          clipPath: 'inset(0% 0% 0% 0% round 20px)',
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: card,
            start: 'top 90%',
            end: 'top 52%',
            scrub: true,
          },
        }
      );
    }

    if (img) {
      gsap.fromTo(
        img,
        { scale: 1.1, yPercent: -4 },
        {
          scale: 1,
          yPercent: 6,
          ease: 'none',
          scrollTrigger: {
            trigger: card,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }

    // Subtle counter-parallax drift between the two frames on desktop
    gsap.fromTo(
      card,
      { y: idx === 0 ? 28 : 56 },
      {
        y: idx === 0 ? -18 : 6,
        ease: 'none',
        scrollTrigger: {
          trigger: '#phil-gallery',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      }
    );
  });

  // Experience stats reveal
  gsap.from('.stat-item', {
    y: 26,
    opacity: 0,
    duration: 0.7,
    stagger: 0.1,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '.stats-row',
      start: 'top 82%',
      once: true,
    },
  });

  // Ensure ScrollTrigger recalculates cleanly once webfonts finish loading
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      ScrollTrigger.refresh();
    });
  }

  // Working contact form — delivers messages directly to trilochanchoudhary1@gmail.com via Web3Forms
  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');
  const submitBtn = document.getElementById('contact-submit-btn');

  if (form && feedback) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('sender-name').value.trim();
      const email = document.getElementById('sender-email').value.trim();
      const message = document.getElementById('sender-message').value.trim();
      const botcheck = form.querySelector('input[name="botcheck"]')?.checked;

      if (botcheck) return; // Silent spam drop

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
      }
      feedback.style.color = '';
      feedback.textContent = 'Sending your message...';

      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: '26dae6cf-ed9f-4c0f-9968-4d181e6ed74c',
            name,
            email,
            message,
            subject: `Portfolio Inquiry from ${name || 'Visitor'}`,
            from_name: 'Trilochan Choudhary CS Portfolio',
            botcheck: false,
          }),
        });

        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.success) {
          throw new Error(data.message || 'Unable to send right now.');
        }

        feedback.style.color = 'var(--accent-primary)';
        feedback.textContent = `Thank you, ${name || 'there'}! Your message has been sent directly to Trilochan Choudhary.`;
        form.reset();
      } catch (err) {
        feedback.style.color = 'var(--accent-warm)';
        feedback.innerHTML = 'Could not send automatically. Please email directly at <a href="mailto:trilochanchoudhary1@gmail.com" style="color:inherit;text-decoration:underline;">trilochanchoudhary1@gmail.com</a>.';
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Send Message';
        }
      }
    });
  }
});
