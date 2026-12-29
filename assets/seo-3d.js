/* Content-related Three.js 3D Scenes + GSAP ScrollTrigger engine for SEO landing pages */
(function () {
  const sceneType = document.body.dataset.scene || 'design';
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Progress bar
  const bar = document.createElement('div');
  bar.id = 'scroll-progress';
  bar.style.cssText = 'position:fixed;top:0;left:0;height:3px;width:0%;background:linear-gradient(90deg,#0f766e,#14b8a6,#1a1917);z-index:100;pointer-events:none;transition:width 0.05s linear;';
  document.body.appendChild(bar);

  // Subtle WebGL canvas container
  const canvasWrap = document.createElement('div');
  canvasWrap.id = 'three-bg';
  canvasWrap.style.cssText = 'position:fixed;inset:0;z-index:-1;pointer-events:none;overflow:hidden;opacity:0.92;';
  document.body.prepend(canvasWrap);

  // Helper to create a wireframe outline overlay for crisp editorial look
  function addEdges(parent, geo, color, opacity) {
    const edges = new THREE.EdgesGeometry(geo);
    const line = new THREE.LineSegments(
      edges,
      new THREE.LineBasicMaterial({ color, transparent: true, opacity })
    );
    parent.add(line);
    return line;
  }

  // Three.js scene
  if (typeof THREE !== 'undefined' && !prefersReduced) {
    try {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
      camera.position.set(0, 0.2, 9.2);

      const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(window.innerWidth, window.innerHeight);
      canvasWrap.appendChild(renderer.domElement);

      const heroGroup = new THREE.Group();
      scene.add(heroGroup);

      function placeGroup() {
        if (window.innerWidth > 900) {
          heroGroup.position.set(2.95, 0.15, 0);
          heroGroup.scale.setScalar(0.95);
        } else {
          heroGroup.position.set(0, 1.4, -2.2);
          heroGroup.scale.setScalar(0.62);
        }
      }
      placeGroup();

      // Shared warm-editorial materials
      const inkMat = new THREE.MeshStandardMaterial({ color: 0x1a1917, roughness: 0.45, metalness: 0.2, transparent: true, opacity: 0.88 });
      const cardMat = new THREE.MeshStandardMaterial({ color: 0xfffdf9, roughness: 0.55, metalness: 0.05, transparent: true, opacity: 0.86 });
      const tealMat = new THREE.MeshStandardMaterial({ color: 0x0f766e, roughness: 0.35, metalness: 0.25, transparent: true, opacity: 0.85 });
      const brightTeal = new THREE.MeshStandardMaterial({ color: 0x14b8a6, emissive: 0x0f766e, emissiveIntensity: 0.35, roughness: 0.25, metalness: 0.3 });
      const softGray = new THREE.MeshStandardMaterial({ color: 0xd6d1c4, roughness: 0.6, transparent: true, opacity: 0.8 });

      const amb = new THREE.AmbientLight(0xffffff, 0.88);
      const key = new THREE.DirectionalLight(0xffffff, 0.75);
      key.position.set(4, 6, 6);
      const rim = new THREE.DirectionalLight(0x14b8a6, 0.85);
      rim.position.set(-5, -2, 4);
      scene.add(amb, key, rim);

      const floaters = [];

      if (sceneType === 'design') {
        // 3D Browser Window + Mobile Phone Mockup (Website Design)
        const browser = new THREE.Group();
        const frameGeo = new THREE.BoxGeometry(3.4, 2.25, 0.14);
        const frame = new THREE.Mesh(frameGeo, cardMat);
        browser.add(frame);
        addEdges(browser, frameGeo, 0x1a1917, 0.35);

        // Top browser bar
        const topBar = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.28, 0.16), inkMat);
        topBar.position.set(0, 0.99, 0.01);
        browser.add(topBar);
        for (let i = 0; i < 3; i++) {
          const dot = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 12), i === 0 ? brightTeal : softGray);
          dot.position.set(-1.42 + i * 0.18, 0.99, 0.1);
          browser.add(dot);
        }

        // Hero layout blocks inside browser
        const heroBlock = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.95, 0.06), tealMat);
        heroBlock.position.set(-0.72, 0.22, 0.09);
        browser.add(heroBlock);

        const text1 = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.14, 0.05), inkMat);
        text1.position.set(0.82, 0.55, 0.09);
        const text2 = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.1, 0.05), softGray);
        text2.position.set(0.7, 0.32, 0.09);
        const cta = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.22, 0.07), brightTeal);
        cta.position.set(0.58, -0.02, 0.1);
        browser.add(text1, text2, cta);

        // 3 mini card blocks at bottom of browser
        for (let i = 0; i < 3; i++) {
          const c = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.48, 0.05), softGray);
          c.position.set(-1.02 + i * 1.02, -0.7, 0.08);
          browser.add(c);
          addEdges(browser, c.geometry, 0x0f766e, 0.25);
        }
        browser.position.set(-0.25, 0.15, 0);
        heroGroup.add(browser);

        // Floating Mobile Phone Mockup (Responsive design)
        const phone = new THREE.Group();
        const pGeo = new THREE.BoxGeometry(0.95, 1.85, 0.12);
        phone.add(new THREE.Mesh(pGeo, inkMat));
        const pScreen = new THREE.Mesh(new THREE.BoxGeometry(0.82, 1.56, 0.04), cardMat);
        pScreen.position.z = 0.06;
        phone.add(pScreen);
        const pHero = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.45, 0.05), brightTeal);
        pHero.position.set(0, 0.35, 0.08);
        const pBtn = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.16, 0.05), tealMat);
        pBtn.position.set(0, -0.45, 0.08);
        phone.add(pHero, pBtn);
        phone.position.set(1.55, -0.48, 0.72);
        phone.rotation.y = -0.35;
        heroGroup.add(phone);
        floaters.push({ obj: phone, baseY: -0.48, speed: 1.1, amp: 0.16 });

        // Floating color swatch cube
        const swatch = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.45, 0.45), brightTeal);
        swatch.position.set(-1.85, 1.25, 0.65);
        addEdges(swatch, swatch.geometry, 0x1a1917, 0.35);
        heroGroup.add(swatch);
        floaters.push({ obj: swatch, baseY: 1.25, speed: 0.9, amp: 0.18, spin: true });

      } else if (sceneType === 'code') {
        // 3D Open Laptop with Code Lines + Server/API Nodes
        const laptop = new THREE.Group();

        // Base keyboard deck
        const baseGeo = new THREE.BoxGeometry(3.2, 0.12, 2.05);
        const base = new THREE.Mesh(baseGeo, inkMat);
        base.position.set(0, -0.82, 0.62);
        laptop.add(base);
        addEdges(laptop, baseGeo, 0x14b8a6, 0.25);

        // Keyboard grid
        const kb = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.04, 1.05), softGray);
        kb.position.set(0, -0.75, 0.42);
        laptop.add(kb);

        // Open Screen
        const screenGroup = new THREE.Group();
        const lidGeo = new THREE.BoxGeometry(3.2, 2.05, 0.12);
        const lid = new THREE.Mesh(lidGeo, inkMat);
        screenGroup.add(lid);
        addEdges(screenGroup, lidGeo, 0x14b8a6, 0.35);

        const display = new THREE.Mesh(new THREE.BoxGeometry(2.92, 1.78, 0.04), cardMat);
        display.position.z = 0.06;
        screenGroup.add(display);

        // Stylized code lines inside screen
        const lineWidths = [1.4, 2.0, 1.7, 0.95, 2.2, 1.55, 1.85, 1.1];
        lineWidths.forEach((w, idx) => {
          const isTeal = idx % 3 === 0;
          const barGeo = new THREE.BoxGeometry(w, 0.09, 0.04);
          const codeBar = new THREE.Mesh(barGeo, isTeal ? brightTeal : inkMat);
          const indent = (idx % 3 === 1 || idx % 4 === 2) ? 0.32 : 0;
          codeBar.position.set(-1.18 + w / 2 + indent, 0.62 - idx * 0.18, 0.09);
          screenGroup.add(codeBar);
        });

        screenGroup.position.set(0, 0.16, -0.35);
        screenGroup.rotation.x = -0.18;
        laptop.add(screenGroup);
        heroGroup.add(laptop);

        // Orbiting API / Database nodes
        const nodePositions = [
          [-1.95, 1.1, 0.5],
          [2.05, 0.85, 0.45],
          [1.85, -0.85, 0.9],
          [-1.85, -0.65, 0.8]
        ];
        nodePositions.forEach((pos, idx) => {
          const nGeo = idx % 2 === 0 ? new THREE.CylinderGeometry(0.24, 0.24, 0.34, 16) : new THREE.OctahedronGeometry(0.26, 0);
          const node = new THREE.Mesh(nGeo, idx % 2 === 0 ? tealMat : brightTeal);
          node.position.set(pos[0], pos[1], pos[2]);
          addEdges(node, nGeo, 0x1a1917, 0.25);
          heroGroup.add(node);
          floaters.push({ obj: node, baseY: pos[1], speed: 0.95 + idx * 0.15, amp: 0.16, spin: true });
        });

      } else {
        // 3D Educational Quarky-style Robot (Computer Science, AI & Robotics)
        const robot = new THREE.Group();

        // Robot head
        const headGeo = new THREE.BoxGeometry(1.9, 1.45, 1.35);
        const head = new THREE.Mesh(headGeo, cardMat);
        head.position.set(0, 0.85, 0);
        robot.add(head);
        addEdges(robot, headGeo, 0x1a1917, 0.38);

        // Dark visor face
        const visor = new THREE.Mesh(new THREE.BoxGeometry(1.58, 0.85, 0.08), inkMat);
        visor.position.set(0, 0.88, 0.68);
        robot.add(visor);

        // Glowing eyes
        const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 16), brightTeal);
        eyeL.position.set(-0.38, 0.92, 0.74);
        const eyeR = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 16), brightTeal);
        eyeR.position.set(0.38, 0.92, 0.74);
        robot.add(eyeL, eyeR);

        // Antenna
        const antStem = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.55, 12), inkMat);
        antStem.position.set(0, 1.82, 0);
        const antTip = new THREE.Mesh(new THREE.SphereGeometry(0.14, 16, 16), brightTeal);
        antTip.position.set(0, 2.12, 0);
        robot.add(antStem, antTip);

        // Body
        const bodyGeo = new THREE.BoxGeometry(1.55, 1.3, 1.1);
        const body = new THREE.Mesh(bodyGeo, tealMat);
        body.position.set(0, -0.62, 0);
        robot.add(body);
        addEdges(robot, bodyGeo, 0x1a1917, 0.32);

        // LED chest matrix (3x3 mini dots)
        for (let r = 0; r < 3; r++) {
          for (let c = 0; c < 3; c++) {
            const led = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 0.06), (r + c) % 2 === 0 ? brightTeal : cardMat);
            led.position.set(-0.26 + c * 0.26, -0.38 - r * 0.24, 0.56);
            robot.add(led);
          }
        }

        // Wheels / Side pods
        const wheelGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.26, 20);
        wheelGeo.rotateZ(Math.PI / 2);
        const wL = new THREE.Mesh(wheelGeo, inkMat);
        wL.position.set(-0.92, -0.95, 0);
        const wR = new THREE.Mesh(wheelGeo, inkMat);
        wR.position.set(0.92, -0.95, 0);
        robot.add(wL, wR);

        // Subtle AI orbit ring around robot
        const aiRing = new THREE.Mesh(
          new THREE.TorusGeometry(2.15, 0.03, 12, 80),
          new THREE.MeshBasicMaterial({ color: 0x0f766e, transparent: true, opacity: 0.28 })
        );
        aiRing.rotation.x = Math.PI / 2.2;
        robot.add(aiRing);

        heroGroup.add(robot);
        floaters.push({ obj: aiRing, baseY: 0, speed: 0.6, amp: 0, spinZ: true });
      }

      // Light ambient dust particles
      const pCount = window.innerWidth > 760 ? 75 : 40;
      const pGeo = new THREE.BufferGeometry();
      const positions = new Float32Array(pCount * 3);
      for (let i = 0; i < pCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 18;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1.5;
      }
      pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const pMat = new THREE.PointsMaterial({ color: 0x0f766e, size: 0.05, transparent: true, opacity: 0.35 });
      const particles = new THREE.Points(pGeo, pMat);
      scene.add(particles);

      let mouseX = 0, mouseY = 0;
      let scrollRatio = 0;
      window.addEventListener('pointermove', (e) => {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
      }, { passive: true });

      window.addEventListener('scroll', () => {
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        scrollRatio = window.scrollY / max;
        bar.style.width = (scrollRatio * 100).toFixed(2) + '%';
      }, { passive: true });

      window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
        placeGroup();
      });

      const clock = new THREE.Clock();
      function animate() {
        requestAnimationFrame(animate);
        const t = clock.getElapsedTime();

        const targetY = mouseX * 0.42 + scrollRatio * 0.65 + Math.sin(t * 0.55) * 0.16;
        const targetX = mouseY * 0.24 - scrollRatio * 0.18 + Math.cos(t * 0.45) * 0.06;
        heroGroup.rotation.y += (targetY - heroGroup.rotation.y) * 0.055;
        heroGroup.rotation.x += (targetX - heroGroup.rotation.x) * 0.055;
        heroGroup.position.y = (window.innerWidth > 900 ? 0.15 : 1.4) + Math.sin(t * 0.9) * 0.13;

        floaters.forEach((f) => {
          if (f.amp) f.obj.position.y = f.baseY + Math.sin(t * f.speed) * f.amp;
          if (f.spin) { f.obj.rotation.x += 0.01; f.obj.rotation.y += 0.012; }
          if (f.spinZ) { f.obj.rotation.z += 0.008; }
        });

        particles.rotation.y = t * 0.018 + mouseX * 0.05;
        renderer.render(scene, camera);
      }
      animate();
    } catch (err) {
      console.warn('Three.js init skipped:', err);
    }
  } else {
    window.addEventListener('scroll', () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      bar.style.width = ((window.scrollY / max) * 100).toFixed(2) + '%';
    }, { passive: true });
  }

  // GSAP + ScrollTrigger animations
  if (typeof gsap !== 'undefined' && !prefersReduced) {
    if (typeof ScrollTrigger !== 'undefined') gsap.registerPlugin(ScrollTrigger);

    gsap.from('.hero .status-pill, .hero h1, .hero .lead, .hero .btns .btn, .hero .stats .stat', {
      y: 26,
      opacity: 0,
      duration: 0.72,
      stagger: 0.08,
      ease: 'power3.out',
      clearProps: 'transform,opacity'
    });

    gsap.utils.toArray('main section, .cta-band').forEach((sec) => {
      const heading = sec.querySelector('h2');
      if (heading) {
        gsap.from(heading, {
          y: 22,
          opacity: 0,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: { trigger: sec, start: 'top 86%', once: true }
        });
      }
      const cards = sec.querySelectorAll('.card, details, ul.clean li');
      if (cards.length) {
        gsap.from(cards, {
          y: 24,
          opacity: 0,
          duration: 0.58,
          stagger: 0.065,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: sec, start: 'top 82%', once: true }
        });
      }
    });
  }

  // Interactive 3D tilt hover on cards
  if (!prefersReduced && window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.card').forEach((card) => {
      card.style.transition = 'transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease';
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(700px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-4px)`;
        card.style.boxShadow = '0 16px 36px rgba(26,25,23,0.08)';
        card.style.borderColor = 'rgba(15,118,110,0.45)';
      });
      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
        card.style.boxShadow = '';
        card.style.borderColor = '';
      });
    });

    document.querySelectorAll('.btn').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const r = btn.getBoundingClientRect();
        const dx = (e.clientX - r.left - r.width / 2) * 0.14;
        const dy = (e.clientY - r.top - r.height / 2) * 0.14;
        btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
      });
      btn.addEventListener('pointerleave', () => {
        btn.style.transform = '';
      });
    });
  }
})();
