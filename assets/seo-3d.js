/* Interactive Three.js 3D Scene + GSAP ScrollTrigger engine for SEO landing pages */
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
  canvasWrap.style.cssText = 'position:fixed;inset:0;z-index:-1;pointer-events:none;overflow:hidden;opacity:0.9;';
  document.body.prepend(canvasWrap);

  // Three.js scene
  if (typeof THREE !== 'undefined' && !prefersReduced) {
    try {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
      camera.position.set(0, 0, 8.5);

      const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(window.innerWidth, window.innerHeight);
      canvasWrap.appendChild(renderer.domElement);

      const heroGroup = new THREE.Group();
      scene.add(heroGroup);

      // Position to right on desktop, centered & subtle on mobile
      function placeGroup() {
        if (window.innerWidth > 860) {
          heroGroup.position.set(2.9, 0.2, 0);
          heroGroup.scale.setScalar(1.0);
        } else {
          heroGroup.position.set(0, 1.35, -1.8);
          heroGroup.scale.setScalar(0.68);
        }
      }
      placeGroup();

      const tealMat = new THREE.MeshStandardMaterial({
        color: 0x0f766e,
        roughness: 0.35,
        metalness: 0.25,
        wireframe: true,
        transparent: true,
        opacity: 0.32
      });
      const darkWire = new THREE.MeshBasicMaterial({
        color: 0x1a1917,
        wireframe: true,
        transparent: true,
        opacity: 0.14
      });
      const solidAccent = new THREE.MeshStandardMaterial({
        color: 0x14b8a6,
        roughness: 0.25,
        metalness: 0.4,
        transparent: true,
        opacity: 0.22
      });

      const amb = new THREE.AmbientLight(0xffffff, 0.85);
      const dir = new THREE.DirectionalLight(0x14b8a6, 1.2);
      dir.position.set(5, 6, 5);
      scene.add(amb, dir);

      const orbiters = [];

      if (sceneType === 'design') {
        const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(1.35, 0.38, 96, 14), tealMat);
        heroGroup.add(knot);
        const outer = new THREE.Mesh(new THREE.IcosahedronGeometry(2.35, 1), darkWire);
        heroGroup.add(outer);
        const core = new THREE.Mesh(new THREE.SphereGeometry(0.65, 24, 24), solidAccent);
        heroGroup.add(core);
        for (let i = 0; i < 6; i++) {
          const cube = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.28, 0.28), darkWire);
          const angle = (i / 6) * Math.PI * 2;
          cube.position.set(Math.cos(angle) * 2.8, Math.sin(angle) * 1.4, Math.sin(angle * 2) * 1.2);
          heroGroup.add(cube);
          orbiters.push({ mesh: cube, angle, radius: 2.8, speed: 0.4 + i * 0.05 });
        }
      } else if (sceneType === 'code') {
        const oct = new THREE.Mesh(new THREE.OctahedronGeometry(1.65, 1), tealMat);
        heroGroup.add(oct);
        const shell = new THREE.Mesh(new THREE.DodecahedronGeometry(2.45, 0), darkWire);
        heroGroup.add(shell);
        const ring1 = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.03, 12, 80), solidAccent);
        ring1.rotation.x = Math.PI / 3;
        heroGroup.add(ring1);
        const ring2 = new THREE.Mesh(new THREE.TorusGeometry(3.0, 0.02, 12, 80), darkWire);
        ring2.rotation.y = Math.PI / 4;
        heroGroup.add(ring2);
        for (let i = 0; i < 8; i++) {
          const node = new THREE.Mesh(new THREE.OctahedronGeometry(0.16, 0), solidAccent);
          const angle = (i / 8) * Math.PI * 2;
          node.position.set(Math.cos(angle) * 2.6, Math.sin(angle) * 2.0, (i % 2 ? 1 : -1) * 0.9);
          heroGroup.add(node);
          orbiters.push({ mesh: node, angle, radius: 2.6, speed: 0.35 + i * 0.04 });
        }
      } else {
        // robotics / CS atom
        const core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.15, 1), tealMat);
        heroGroup.add(core);
        for (let i = 0; i < 3; i++) {
          const r = new THREE.Mesh(new THREE.TorusGeometry(2.35, 0.035, 12, 90), i === 0 ? solidAccent : darkWire);
          r.rotation.set(i * 0.95, i * 1.15, 0.25);
          heroGroup.add(r);
          const sat = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 16), solidAccent);
          heroGroup.add(sat);
          orbiters.push({ mesh: sat, angle: i * 2.1, radius: 2.35, speed: 0.9 + i * 0.2, tilt: i });
        }
      }

      // Ambient particle field
      const pCount = window.innerWidth > 760 ? 110 : 55;
      const pGeo = new THREE.BufferGeometry();
      const positions = new Float32Array(pCount * 3);
      for (let i = 0; i < pCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 18;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1;
      }
      pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const pMat = new THREE.PointsMaterial({ color: 0x0f766e, size: 0.055, transparent: true, opacity: 0.45 });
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

        heroGroup.rotation.y += ((mouseX * 0.55 + scrollRatio * Math.PI * 1.4 + t * 0.14) - heroGroup.rotation.y) * 0.05;
        heroGroup.rotation.x += ((mouseY * 0.35 + scrollRatio * 0.8 + Math.sin(t * 0.4) * 0.12) - heroGroup.rotation.x) * 0.05;
        heroGroup.position.y = (window.innerWidth > 860 ? 0.2 : 1.35) + Math.sin(t * 0.9) * 0.14;

        particles.rotation.y = t * 0.02 + mouseX * 0.06;
        particles.rotation.x = scrollRatio * 0.35;

        orbiters.forEach((o) => {
          const a = o.angle + t * o.speed;
          if (o.tilt !== undefined) {
            o.mesh.position.set(
              Math.cos(a) * o.radius,
              Math.sin(a) * Math.cos(o.tilt + 0.5) * o.radius,
              Math.sin(a) * Math.sin(o.tilt + 0.5) * o.radius
            );
          } else {
            o.mesh.position.x = Math.cos(a) * o.radius;
            o.mesh.position.z = Math.sin(a) * (o.radius * 0.45);
            o.mesh.rotation.x += 0.012;
            o.mesh.rotation.y += 0.015;
          }
        });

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

    gsap.from('.hero .eyebrow, .hero h1, .hero .lead, .hero .btns .btn', {
      y: 28,
      opacity: 0,
      duration: 0.78,
      stagger: 0.09,
      ease: 'power3.out',
      clearProps: 'transform,opacity'
    });

    gsap.utils.toArray('main section').forEach((sec) => {
      const heading = sec.querySelector('h2');
      if (heading) {
        gsap.from(heading, {
          y: 24,
          opacity: 0,
          duration: 0.65,
          ease: 'power2.out',
          scrollTrigger: { trigger: sec, start: 'top 86%', once: true }
        });
      }
      const cards = sec.querySelectorAll('.card, details, ul.clean li');
      if (cards.length) {
        gsap.from(cards, {
          y: 26,
          opacity: 0,
          duration: 0.6,
          stagger: 0.07,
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

    // Subtle magnetic pull on buttons
    document.querySelectorAll('.btn').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const r = btn.getBoundingClientRect();
        const dx = (e.clientX - r.left - r.width / 2) * 0.16;
        const dy = (e.clientY - r.top - r.height / 2) * 0.16;
        btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
      });
      btn.addEventListener('pointerleave', () => {
        btn.style.transform = '';
      });
    });
  }
})();
