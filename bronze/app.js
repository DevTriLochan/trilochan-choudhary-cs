/* =====================================================================
   THE BRONZE — Interactive Motion Choreography & Booking Logic
   Powered by GSAP 3.12 + ScrollTrigger
   ===================================================================== */

const LOOKBOOK_DATA = [
  {
    tag: "Look 01 · Bridal Signature",
    title: "Airbrush HD Bridal",
    desc: "Weightless waterproof finish with soft burnished bronze eyes, sculpted brows, and timeless matte spice-nude lips tailored for long Bokaro wedding rituals.",
    src: "assets/images/bridal-hd.jpg"
  },
  {
    tag: "Look 02 · Evening Glamour",
    title: "Engagement Glass-Skin",
    desc: "Candlelit complexion radiance, rose-bronze blush, soft lash definition, and sculpted Hollywood waves designed to pair with champagne-ivory embroidery.",
    src: "assets/images/engagement-glam.jpg"
  },
  {
    tag: "Look 03 · Hair Atelier",
    title: "Jasmine Low Chignon",
    desc: "Classic textured low bridal bun finished with fresh ivory jasmine buds, baby's breath accents, and secure pinning for effortless dupatta draping.",
    src: "assets/images/hair-artistry.jpg"
  },
  {
    tag: "Look 04 · Hands & Nails",
    title: "Bridal Hands & Nails",
    desc: "Refined manicure and sheer champagne-nude almond gel extensions crafted to photograph beautifully alongside bridal bangles and henna.",
    src: "assets/images/mehndi-nails.jpg"
  },
  {
    tag: "Look 05 · Studio Standards",
    title: "Curated Pro Vanity",
    desc: "Sanitized brushes, warm-undertone neutral palettes, and dependable high-definition formulations matched to individual skin comfort.",
    src: "assets/images/makeup-kit.jpg"
  },
  {
    tag: "Look 06 · Skin Preparation",
    title: "Pre-Bridal Skin Sanctuary",
    desc: "Thoughtful pre-wedding detanning, brightening facials, and relaxing oil head massages preparing your skin to hold makeup seamlessly.",
    src: "assets/images/skincare-ritual.jpg"
  }
];

const STUDIO_WHATSAPP = "919931710150";

document.addEventListener("DOMContentLoaded", () => {
  initYear();
  initHeaderAndDrawer();
  initServiceFilter();
  initLightbox();
  initBookingForm();
  initCursorRing();
  initMagneticButtons();
  initGSAPChoreography();
});

function initYear() {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

/* ---------- Sticky Header & Mobile Drawer ---------- */
function initHeaderAndDrawer() {
  const header = document.getElementById("siteHeader");
  const toggle = document.getElementById("menuToggle");
  const drawer = document.getElementById("mobileDrawer");

  const onScroll = () => {
    header.classList.toggle("scrolled", window.scrollY > 40);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const setDrawer = (isOpen) => {
    toggle.classList.toggle("open", isOpen);
    drawer.classList.toggle("open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
    drawer.setAttribute("aria-hidden", String(!isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";
  };

  toggle.addEventListener("click", () => {
    setDrawer(!drawer.classList.contains("open"));
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setDrawer(false));
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("open")) {
      setDrawer(false);
    }
  });
}

/* ---------- Interactive Service Menu Filter & Pre-fill ---------- */
function initServiceFilter() {
  const buttons = document.querySelectorAll(".filter-btn");
  const items = document.querySelectorAll(".menu-item");
  const serviceSelect = document.getElementById("serviceSelect");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      buttons.forEach((b) => {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-selected", String(b === btn));
      });

      const visible = [];
      items.forEach((item) => {
        const categories = item.dataset.category.split(" ");
        const match = filter === "all" || categories.includes(filter);
        item.classList.toggle("is-hidden", !match);
        if (match) visible.push(item);
      });

      if (window.gsap && visible.length) {
        gsap.fromTo(
          visible,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.45, stagger: 0.04, ease: "power2.out", clearProps: "transform" }
        );
      }

      if (window.ScrollTrigger) {
        ScrollTrigger.refresh();
      }
    });
  });

  document.querySelectorAll(".menu-book").forEach((btn) => {
    btn.addEventListener("click", () => {
      const chosen = btn.dataset.service;
      if (serviceSelect && chosen) {
        const match = Array.from(serviceSelect.options).find((o) => o.value === chosen);
        if (match) serviceSelect.value = chosen;
      }
      document.getElementById("book")?.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => document.getElementById("clientName")?.focus({ preventScroll: true }), 650);
    });
  });
}

/* ---------- Editorial Lightbox ---------- */
function initLightbox() {
  const lightbox = document.getElementById("lightbox");
  const imgEl = document.getElementById("lightboxImg");
  const tagEl = document.getElementById("lightboxTag");
  const titleEl = document.getElementById("lightboxTitle");
  const descEl = document.getElementById("lightboxDesc");
  const closeBtn = document.getElementById("lightboxClose");
  const prevBtn = document.getElementById("lightboxPrev");
  const nextBtn = document.getElementById("lightboxNext");
  let activeIndex = 0;

  const render = (idx) => {
    activeIndex = (idx + LOOKBOOK_DATA.length) % LOOKBOOK_DATA.length;
    const item = LOOKBOOK_DATA[activeIndex];
    imgEl.src = item.src;
    imgEl.alt = item.title;
    tagEl.textContent = item.tag;
    titleEl.textContent = item.title;
    descEl.textContent = item.desc;
  };

  const open = (idx) => {
    render(idx);
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const close = () => {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  document.querySelectorAll("[data-lightbox]").forEach((card) => {
    card.addEventListener("click", () => open(Number(card.dataset.lightbox)));
  });

  closeBtn.addEventListener("click", close);
  prevBtn.addEventListener("click", () => render(activeIndex - 1));
  nextBtn.addEventListener("click", () => render(activeIndex + 1));

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) close();
  });

  window.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") render(activeIndex - 1);
    if (e.key === "ArrowRight") render(activeIndex + 1);
  });
}

/* ---------- Working WhatsApp Booking Composer ---------- */
function initBookingForm() {
  const form = document.getElementById("bookingForm");
  const errEl = document.getElementById("formError");
  const confirmBox = document.getElementById("bookingConfirm");
  const previewEl = document.getElementById("confirmPreview");
  const waLink = document.getElementById("confirmWaLink");
  const copyBtn = document.getElementById("copyMsgBtn");
  const dateInput = document.getElementById("eventDate");

  if (dateInput) {
    const today = new Date().toISOString().split("T")[0];
    dateInput.min = today;
  }

  let latestMessage = "";

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    errEl.textContent = "";

    const name = document.getElementById("clientName").value.trim();
    const phone = document.getElementById("clientPhone").value.trim();
    const service = document.getElementById("serviceSelect").value;
    const dateVal = dateInput.value;
    const notes = document.getElementById("eventNotes").value.trim();

    if (!name) {
      errEl.textContent = "Please enter your name so we can personalize your booking.";
      return;
    }

    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10) {
      errEl.textContent = "Please enter a valid 10-digit phone or WhatsApp number.";
      return;
    }

    const formattedDate = dateVal
      ? new Date(dateVal + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })
      : "Flexible / To be confirmed";

    latestMessage = [
      "Hello The Bronze Bridal Studio,",
      "",
      `I would like to enquire about: ${service}`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Preferred Date: ${formattedDate}`,
      notes ? `Details: ${notes}` : null
    ]
      .filter((line) => line !== null)
      .join("\n");

    const waUrl = `https://wa.me/${STUDIO_WHATSAPP}?text=${encodeURIComponent(latestMessage)}`;
    previewEl.textContent = latestMessage;
    waLink.href = waUrl;
    confirmBox.hidden = false;

    if (window.gsap) {
      gsap.fromTo(confirmBox, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" });
    }
  });

  copyBtn.addEventListener("click", async () => {
    if (!latestMessage) return;
    try {
      await navigator.clipboard.writeText(latestMessage);
      copyBtn.textContent = "Copied";
      setTimeout(() => (copyBtn.textContent = "Copy Details"), 2000);
    } catch {
      copyBtn.textContent = "Select & Copy Above";
      setTimeout(() => (copyBtn.textContent = "Copy Details"), 2500);
    }
  });
}

/* ---------- Custom Desktop Cursor Ring ---------- */
function initCursorRing() {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  const ring = document.getElementById("cursorRing");
  const label = document.getElementById("cursorLabel");
  if (!ring) return;

  let mx = 0, my = 0, rx = 0, ry = 0;

  window.addEventListener("mousemove", (e) => {
    mx = e.clientX;
    my = e.clientY;
    ring.classList.add("is-visible");
  }, { passive: true });

  window.addEventListener("mouseleave", () => ring.classList.remove("is-visible"));

  const loop = () => {
    rx += (mx - rx) * 0.16;
    ry += (my - ry) * 0.16;
    ring.style.left = `${rx}px`;
    ring.style.top = `${ry}px`;
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);

  document.querySelectorAll("[data-cursor]").forEach((el) => {
    el.addEventListener("mouseenter", () => {
      label.textContent = el.dataset.cursor || "View";
      ring.classList.add("is-active");
    });
    el.addEventListener("mouseleave", () => ring.classList.remove("is-active"));
  });
}

/* ---------- Magnetic Primary Buttons ---------- */
function initMagneticButtons() {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  document.querySelectorAll(".magnetic").forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const rect = btn.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * 0.18;
      const y = (e.clientY - rect.top - rect.height / 2) * 0.18;
      btn.style.transform = `translate(${x}px, ${y}px)`;
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "";
    });
  });
}

/* ---------- GSAP + ScrollTrigger Choreography ---------- */
function initGSAPChoreography() {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced || typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") {
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  // 1. Continuous scroll progress bar
  gsap.to("#scrollProgress", {
    scaleX: 1,
    ease: "none",
    scrollTrigger: {
      trigger: document.documentElement,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.25
    }
  });

  // 2. Opening Hero entrance timeline
  const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
  heroTl
    .fromTo("#heroImg", { scale: 1.12 }, { scale: 1.03, duration: 1.45, ease: "power2.out" }, 0)
    .from(".mask-inner", { yPercent: 112, duration: 1.05, stagger: 0.11 }, 0.12)
    .from(".reveal-hero", { opacity: 0, y: 20, duration: 0.85, stagger: 0.09 }, 0.42);

  // 3. Hero parallax depth on scroll
  gsap.to("#heroImg", {
    yPercent: 16,
    scale: 1.1,
    ease: "none",
    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: "bottom top",
      scrub: true
    }
  });

  // 4. Manifesto word-by-word illumination
  const manifesto = document.getElementById("manifestoText");
  if (manifesto) {
    const words = manifesto.textContent.trim().split(/\s+/);
    manifesto.innerHTML = words
      .map((w) => `<span class="manifesto-word">${w}</span>`)
      .join(" ");

    const wordEls = manifesto.querySelectorAll(".manifesto-word");
    gsap.set(wordEls, { color: "rgba(33, 26, 21, 0.22)" });
    gsap.to(wordEls, {
      color: "#211A15",
      stagger: 0.08,
      ease: "none",
      scrollTrigger: {
        trigger: manifesto,
        start: "top 82%",
        end: "bottom 42%",
        scrub: 0.6
      }
    });
  }

  // 5. Image curtain clip-path reveals
  document.querySelectorAll(".curtain-reveal").forEach((el) => {
    gsap.fromTo(
      el,
      { clipPath: "inset(14% 0% 0% 0%)", opacity: 0.35 },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        opacity: 1,
        duration: 1.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 82%",
          once: true
        }
      }
    );

    const innerImg = el.querySelector("img");
    if (innerImg) {
      gsap.fromTo(
        innerImg,
        { scale: 1.1 },
        {
          scale: 1,
          duration: 1.35,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 82%",
            once: true
          }
        }
      );
    }
  });

  // 6. Smooth fade-up elements
  document.querySelectorAll(".fade-up").forEach((el) => {
    gsap.fromTo(
      el,
      { opacity: 0, y: 28 },
      {
        opacity: 1,
        y: 0,
        duration: 0.85,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 86%",
          once: true
        }
      }
    );
  });

  // 7. KPI counters
  document.querySelectorAll(".kpi-num[data-target]").forEach((el) => {
    const target = parseFloat(el.dataset.target);
    const decimals = Number(el.dataset.decimals || 0);
    const suffix = el.dataset.suffix || "";
    const state = { val: 0 };

    gsap.to(state, {
      val: target,
      duration: 1.5,
      ease: "power2.out",
      scrollTrigger: {
        trigger: el,
        start: "top 88%",
        once: true
      },
      onUpdate: () => {
        el.textContent = `${state.val.toFixed(decimals)}${suffix}`;
      }
    });
  });

  // 8. Pinned Horizontal Lookbook Filmstrip (Desktop >= 960px)
  const mm = gsap.matchMedia();
  mm.add("(min-width: 960px)", () => {
    const section = document.querySelector(".lookbook-section");
    const track = document.getElementById("lookbookTrack");
    const wrap = document.getElementById("lookbookPinWrap");
    const indexEl = document.getElementById("lookIndex");
    const cards = track.querySelectorAll(".look-card");

    const getScrollDistance = () => {
      return Math.max(0, track.scrollWidth - wrap.clientWidth + 60);
    };

    const tween = gsap.to(track, {
      x: () => -getScrollDistance(),
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: () => `+=${getScrollDistance()}`,
        pin: true,
        scrub: 0.85,
        invalidateOnRefresh: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          const idx = Math.min(
            cards.length,
            Math.max(1, Math.round(self.progress * (cards.length - 1)) + 1)
          );
          if (indexEl) indexEl.textContent = String(idx).padStart(2, "0");
        }
      }
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
      gsap.set(track, { clearProps: "x" });
    };
  });

  // 9. Bridal Journey vertical rail fill
  gsap.to("#timelineFill", {
    scaleY: 1,
    ease: "none",
    scrollTrigger: {
      trigger: "#journeyTimeline",
      start: "top 72%",
      end: "bottom 58%",
      scrub: 0.4
    }
  });
}
