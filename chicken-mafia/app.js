/* Chicken Mafia — Bokaro Steel City
   Interactive Menu Board, WhatsApp Cart Drawer, Table Reservation & GSAP Motion */

const WHATSAPP_NUMBER = "918092337337";

const MENU_ITEMS = [
  // Tikka & Kebabs
  { id: "angara-tikka", name: "Chicken Angara Tikka (8 Pcs)", cat: "kebabs", diet: "nonveg", price: 370, hot: true, desc: "Fiery Old Delhi charcoal marinade brushed with desi ghee and lemon." },
  { id: "leg-kebab", name: "Chicken Leg Kebab", cat: "kebabs", diet: "nonveg", price: 120, hot: true, desc: "Whole bone-in spiced leg roasted crisp over glowing coals." },
  { id: "hariyali-tikka", name: "Chicken Hariyali Tikka (8 Pcs)", cat: "kebabs", diet: "nonveg", price: 275, hot: false, desc: "Fresh mint, coriander, green chili and hung-curd grill roast." },
  { id: "chicken-lolipop", name: "Chicken Lolipop (6 Pcs)", cat: "kebabs", diet: "nonveg", price: 275, hot: false, desc: "Crisp spiced winglets served sizzling with house dip." },
  { id: "drums-heaven", name: "Drums of Heaven (6 Pcs)", cat: "kebabs", diet: "nonveg", price: 290, hot: true, desc: "Glazed sweet-spicy tossed chicken lollipops with scallions." },
  { id: "mushroom-tikka", name: "Mushroom Tikka (1 Portion)", cat: "kebabs", diet: "veg", price: 380, hot: false, desc: "Button mushrooms blistered with ajwain and tandoori masala." },

  // Biryani & Rice
  { id: "chicken-dum-biryani", name: "Chicken Dum Biryani", cat: "biryani", diet: "nonveg", price: 245, hot: true, desc: "Fragrant basmati rice slow-sealed on dum with spiced chicken." },
  { id: "tikka-biryani", name: "Chicken Tikka Biryani", cat: "biryani", diet: "nonveg", price: 280, hot: true, desc: "Char-grilled chicken tikka layered under saffron rice and mint." },
  { id: "paneer-biryani", name: "Paneer Tikka Biryani (4 Pcs)", cat: "biryani", diet: "veg", price: 340, hot: false, desc: "Tandoor-charred paneer tikka folded into handi dum rice." },
  { id: "triple-rice-nv", name: "Mafia Special Triple Rice (Non-Veg)", cat: "biryani", diet: "nonveg", price: 300, hot: true, desc: "Hearty wok rice combo served with 4 pcs Chicken Manchurian." },
  { id: "triple-rice-veg", name: "Mafia Special Triple Rice (Veg)", cat: "biryani", diet: "veg", price: 260, hot: false, desc: "Signature spicy fried rice & gravy with 4 pcs Veg Manchurian." },
  { id: "chicken-fried-rice", name: "Chicken Fried Rice", cat: "biryani", diet: "nonveg", price: 230, hot: false, desc: "Classic smoky wok-tossed rice with diced chicken and greens." },

  // Main Course & Dal
  { id: "butter-chicken", name: "Chicken Butter Masala (4 Pcs)", cat: "mains", diet: "nonveg", price: 425, hot: true, desc: "Velvety tomato-cashew gravy finished with butter and cream." },
  { id: "chicken-kadhai", name: "Chicken Kadhai (4 Pcs)", cat: "mains", diet: "nonveg", price: 390, hot: false, desc: "Freshly pounded coriander, bell peppers and bold masala." },
  { id: "chicken-afghani", name: "Chicken Afghani Masala (8 Pcs)", cat: "mains", diet: "nonveg", price: 470, hot: false, desc: "Rich malai-style roast simmered in mild aromatic white gravy." },
  { id: "chicken-mughlai", name: "Chicken Mughlai (8 Pcs)", cat: "mains", diet: "nonveg", price: 465, hot: false, desc: "Royal spiced gravy enriched with egg and whole garam masala." },
  { id: "daal-makhani", name: "Daal Makhani", cat: "mains", diet: "veg", price: 390, hot: true, desc: "Slow-cooked black urad dal swirled with rich butter & cream." },
  { id: "dal-bukhara", name: "Dal Bukhara", cat: "mains", diet: "veg", price: 390, hot: false, desc: "Overnight-simmered smoky lentils in classic Old Delhi style." },
  { id: "paneer-butter-masala", name: "Paneer Butter Masala", cat: "mains", diet: "veg", price: 230, hot: false, desc: "Soft cottage cheese cubes steeped in buttery tomato gravy." },
  { id: "veg-kadhai", name: "Veg Kadhai Ke Karishme", cat: "mains", diet: "veg", price: 285, hot: false, desc: "Seasonal vegetables tossed in fiery kadhai spices." },

  // Breads & Rolls
  { id: "chur-chur-paratha", name: "Chur Chur Lachha Paratha", cat: "rolls", diet: "veg", price: 90, hot: true, desc: "Crisp multi-layered tandoori paratha crushed with warm butter." },
  { id: "kashmiri-naan", name: "Kashmiri Naan", cat: "rolls", diet: "veg", price: 150, hot: false, desc: "Soft tandoori naan studded with toasted nuts and dry fruits." },
  { id: "tikka-roll", name: "Chicken Tikka Roll", cat: "rolls", diet: "nonveg", price: 155, hot: true, desc: "Flaky paratha stuffed with smoky tikka, onions and mint chutney." },
  { id: "double-egg-chicken-roll", name: "Double Egg Chicken Roll", cat: "rolls", diet: "nonveg", price: 125, hot: false, desc: "Golden double-egg coated wrap loaded with spiced chicken." },
  { id: "egg-chicken-roll", name: "Egg Chicken Roll", cat: "rolls", diet: "nonveg", price: 110, hot: false, desc: "Street-style flaky roll with egg wash and tangy green sauce." },
  { id: "paneer-roll", name: "Paneer Roll", cat: "rolls", diet: "veg", price: 145, hot: false, desc: "Masala-tossed paneer wrapped hot with pickled red onions." },

  // Starters
  { id: "chicken-65", name: "Chicken 65 (1 Portion)", cat: "starters", diet: "nonveg", price: 260, hot: true, desc: "Crispy fiery South-style bites tossed with curry leaves & chili." },
  { id: "chilli-chicken", name: "Chicken Chilli Boneless (8 Pcs)", cat: "starters", diet: "nonveg", price: 245, hot: false, desc: "Indo-Chinese wok favourite with garlic, soy and green peppers." },
  { id: "chicken-crispy", name: "Chicken Crispy (8 Pcs)", cat: "starters", diet: "nonveg", price: 275, hot: false, desc: "Crunch-fried strips glazed in tangy red chili garlic sauce." },
  { id: "prawns-cumpao", name: "Prawns Cumpao (8 Pcs)", cat: "starters", diet: "nonveg", price: 450, hot: false, desc: "Juicy wok-seared prawns with roasted chilies and peanuts." },
  { id: "cheese-fries", name: "Cheese Fries", cat: "starters", diet: "veg", price: 210, hot: false, desc: "Crispy golden fries drenched in warm savoury cheese sauce." },
  { id: "soya-chilli", name: "Soya Chilli (1 Portion)", cat: "starters", diet: "veg", price: 170, hot: false, desc: "Protein-rich soya chunks tossed crisp with onions & capsicum." },

  // Drinks & Desserts
  { id: "gulab-jamun", name: "Hot Gulab Jamun", cat: "drinks", diet: "veg", price: 100, hot: true, desc: "Warm khoya dumplings soaked in cardamom saffron syrup." },
  { id: "virgin-mojito", name: "Virgin Mojito", cat: "drinks", diet: "veg", price: 230, hot: false, desc: "Muddled mint, zesty lime and sparkling soda over crushed ice." },
  { id: "strawberry-shake", name: "Strawberry Shake", cat: "drinks", diet: "veg", price: 225, hot: false, desc: "Thick chilled creamy berry shake — perfect spicy meal cooler." },
  { id: "cold-coffee", name: "Cold Coffee (250 Ml)", cat: "drinks", diet: "veg", price: 170, hot: false, desc: "Frothy iced coffee blended rich and smooth." }
];

const CAT_LABELS = {
  kebabs: "Tikka & Kebabs",
  biryani: "Biryani & Rice",
  mains: "Main Course",
  rolls: "Breads & Rolls",
  starters: "Starters",
  drinks: "Drinks & Sweet"
};

const state = {
  cat: "all",
  diet: "all",
  search: "",
  cart: new Map() // id -> qty
};

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

const menuGrid = $("#menuGrid");
const menuEmpty = $("#menuEmpty");
const bagDrawer = $("#bagDrawer");
const bagBackdrop = $("#bagBackdrop");
const bagItemsEl = $("#bagItems");
const bagCountEl = $("#bagCount");
const bagSubtotalEl = $("#bagSubtotal");
const sendBtn = $("#sendWhatsappOrder");
const floatingBar = $("#floatingBagBar");
const fbCount = $("#fbCount");
const fbTotal = $("#fbTotal");
const toastEl = $("#toast");

let toastTimer = null;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 2200);
}

function getItem(id) {
  return MENU_ITEMS.find((item) => item.id === id);
}

function updateQty(id, delta) {
  const item = getItem(id);
  if (!item) return;
  const current = state.cart.get(id) || 0;
  const next = current + delta;
  if (next <= 0) {
    state.cart.delete(id);
  } else {
    state.cart.set(id, next);
    if (delta > 0 && current === 0) {
      showToast(`Added ${item.name}`);
    }
  }
  renderMenu();
  renderBag();
}

function getTotals() {
  let count = 0;
  let total = 0;
  state.cart.forEach((qty, id) => {
    const item = getItem(id);
    if (item) {
      count += qty;
      total += qty * item.price;
    }
  });
  return { count, total };
}

function renderMenu() {
  const query = state.search.trim().toLowerCase();
  const filtered = MENU_ITEMS.filter((item) => {
    if (state.cat !== "all" && item.cat !== state.cat) return false;
    if (state.diet !== "all" && item.diet !== state.diet) return false;
    if (query) {
      const hay = `${item.name} ${item.desc} ${CAT_LABELS[item.cat]}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });

  menuEmpty.hidden = filtered.length > 0;
  menuGrid.innerHTML = filtered
    .map((item) => {
      const qty = state.cart.get(item.id) || 0;
      const fssaiClass = item.diet === "veg" ? "fssai--veg" : "fssai--nonveg";
      const dietTitle = item.diet === "veg" ? "Vegetarian" : "Non-Vegetarian";
      const actionHtml =
        qty === 0
          ? `<button class="card-add-btn" type="button" data-inc="${item.id}">+ ADD</button>`
          : `<div class="qty-inline" aria-label="Quantity for ${item.name}">
               <button type="button" data-dec="${item.id}" aria-label="Remove one">&minus;</button>
               <span>${qty}</span>
               <button type="button" data-inc="${item.id}" aria-label="Add one">+</button>
             </div>`;
      return `
        <article class="menu-card">
          <div>
            <div class="menu-card__top">
              <div class="menu-card__badges">
                <span class="fssai ${fssaiClass}" title="${dietTitle}"></span>
                ${item.hot ? `<span class="badge-hot">BESTSELLER</span>` : ""}
              </div>
              <span class="cat-label">${CAT_LABELS[item.cat]}</span>
            </div>
            <h3>${item.name}</h3>
            <p>${item.desc}</p>
          </div>
          <div class="menu-card__foot">
            <span class="menu-card__price">₹${item.price}</span>
            ${actionHtml}
          </div>
        </article>
      `;
    })
    .join("");
}

function renderBag() {
  const { count, total } = getTotals();
  bagCountEl.textContent = count;
  bagSubtotalEl.textContent = `₹${total}`;
  fbCount.textContent = count;
  fbTotal.textContent = `₹${total}`;
  floatingBar.hidden = count === 0;
  sendBtn.disabled = count === 0;

  if (count === 0) {
    bagItemsEl.innerHTML = `
      <div class="bag-empty">
        <p>Your bag is empty.</p>
        <span>Add kebabs, biryani, curries or rolls from the menu to send a quick WhatsApp order.</span>
      </div>`;
    return;
  }

  const rows = [];
  state.cart.forEach((qty, id) => {
    const item = getItem(id);
    if (!item) return;
    const fssaiClass = item.diet === "veg" ? "fssai--veg" : "fssai--nonveg";
    rows.push(`
      <div class="bag-row">
        <div class="bag-row__info">
          <span class="fssai ${fssaiClass}"></span>
          <div>
            <strong>${item.name}</strong>
            <small>₹${item.price} each</small>
          </div>
        </div>
        <div class="bag-row__actions">
          <div class="qty-inline">
            <button type="button" data-dec="${item.id}" aria-label="Decrease">&minus;</button>
            <span>${qty}</span>
            <button type="button" data-inc="${item.id}" aria-label="Increase">+</button>
          </div>
          <span class="bag-row__line">₹${item.price * qty}</span>
        </div>
      </div>
    `);
  });
  bagItemsEl.innerHTML = rows.join("");
}

function openBag() {
  bagBackdrop.hidden = false;
  bagDrawer.classList.add("is-open");
  bagDrawer.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeBag() {
  bagBackdrop.hidden = true;
  bagDrawer.classList.remove("is-open");
  bagDrawer.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function buildWhatsappOrderUrl() {
  const { total } = getTotals();
  const orderType = document.querySelector('input[name="orderType"]:checked')?.value || "Takeaway Pickup";
  const name = $("#custName").value.trim();
  const note = $("#custNote").value.trim();

  const lines = [
    "Hi Chicken Mafia (Sector 4, Bokaro),",
    `I would like to place a *${orderType}* order:`,
    ""
  ];
  state.cart.forEach((qty, id) => {
    const item = getItem(id);
    if (item) {
      lines.push(`• ${qty}x ${item.name} — ₹${item.price * qty}`);
    }
  });
  lines.push("");
  lines.push(`*Estimated Total: ₹${total}*`);
  if (name) lines.push(`Name: ${name}`);
  if (note) lines.push(`Note / Location: ${note}`);
  lines.push("Please confirm availability & final bill. Thanks!");

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}

// Event delegation for menu + bag + quick-add buttons
document.addEventListener("click", (e) => {
  const addBtn = e.target.closest("[data-add]");
  if (addBtn) {
    updateQty(addBtn.dataset.add, 1);
    return;
  }
  const incBtn = e.target.closest("[data-inc]");
  if (incBtn) {
    updateQty(incBtn.dataset.inc, 1);
    return;
  }
  const decBtn = e.target.closest("[data-dec]");
  if (decBtn) {
    updateQty(decBtn.dataset.dec, -1);
    return;
  }
  const jumpBtn = e.target.closest("[data-jump-cat]");
  if (jumpBtn) {
    const cat = jumpBtn.dataset.jumpCat;
    setActiveCategory(cat);
    $("#menu").scrollIntoView({ behavior: "smooth" });
  }
});

function setActiveCategory(cat) {
  state.cat = cat;
  $$(".cat-tab").forEach((btn) => {
    const active = btn.dataset.cat === cat;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-selected", active ? "true" : "false");
  });
  renderMenu();
  if (window.ScrollTrigger) ScrollTrigger.refresh();
}

$("#catTabs").addEventListener("click", (e) => {
  const btn = e.target.closest(".cat-tab");
  if (!btn) return;
  setActiveCategory(btn.dataset.cat);
});

$$(".diet-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.diet = btn.dataset.diet;
    $$(".diet-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
    renderMenu();
  });
});

$("#menuSearch").addEventListener("input", (e) => {
  state.search = e.target.value;
  renderMenu();
});

$("#openBagBtn").addEventListener("click", openBag);
floatingBar.addEventListener("click", openBag);
$("#closeBagBtn").addEventListener("click", closeBag);
bagBackdrop.addEventListener("click", closeBag);

$("#clearBagBtn").addEventListener("click", () => {
  state.cart.clear();
  renderMenu();
  renderBag();
  showToast("Bag cleared");
});

sendBtn.addEventListener("click", () => {
  if (state.cart.size === 0) return;
  window.open(buildWhatsappOrderUrl(), "_blank", "noopener");
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && bagDrawer.classList.contains("is-open")) {
    closeBag();
  }
});

// Mobile menu toggle
const menuToggle = $("#menuToggle");
const mobileDrawer = $("#mobileDrawer");
menuToggle.addEventListener("click", () => {
  const isOpen = mobileDrawer.hidden;
  mobileDrawer.hidden = !isOpen;
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
mobileDrawer.addEventListener("click", (e) => {
  if (e.target.closest("a")) {
    mobileDrawer.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
  }
});

// Set today's date as minimum/default in booking form
const dateInput = $("#bkDate");
if (dateInput) {
  const today = new Date();
  const iso = today.toISOString().split("T")[0];
  dateInput.min = iso;
  dateInput.value = iso;
}

// Table / Party Reservation Form -> WhatsApp
$("#bookingForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = $("#bkName").value.trim();
  const phone = $("#bkPhone").value.trim();
  const guests = $("#bkGuests").value;
  const date = $("#bkDate").value;
  const time = $("#bkTime").value;
  const note = $("#bkNote").value.trim();

  const lines = [
    "Hi Chicken Mafia (Sector 4, Bokaro),",
    "I'd like to *reserve a table / party platter*:",
    `• Name: ${name}`,
    `• Phone: ${phone}`,
    `• Guests: ${guests}`,
    `• Date & Time: ${date} at ${time}`
  ];
  if (note) lines.push(`• Occasion / Note: ${note}`);
  lines.push("Please confirm availability. Thanks!");

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener");
  showToast("Opening WhatsApp reservation...");
});

// Sticky header shadow
const siteHeader = $("#siteHeader");
window.addEventListener(
  "scroll",
  () => {
    siteHeader.classList.toggle("is-scrolled", window.scrollY > 24);
  },
  { passive: true }
);

// Initial render
renderMenu();
renderBag();

// GSAP + ScrollTrigger Motion
function initAnimations() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!window.gsap || !window.ScrollTrigger) return;

  gsap.registerPlugin(ScrollTrigger);

  // Hero punchy entrance
  gsap.from(".hero-anim", {
    y: 28,
    opacity: 0,
    duration: 0.72,
    stagger: 0.09,
    ease: "power3.out",
    clearProps: "transform"
  });

  gsap.fromTo(
    ".hero-media img",
    { scale: 1.09 },
    { scale: 1.01, duration: 1.4, ease: "power2.out" }
  );

  // Scrubbed rotating crest stamp
  if ($("#crestStamp")) {
    gsap.to("#crestStamp", {
      rotation: 190,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });
  }

  // Animated counters in stats strip
  $$(".stat-num").forEach((el) => {
    const target = parseFloat(el.dataset.target || "0");
    const decimals = parseInt(el.dataset.decimals || "0", 10);
    const prefix = el.dataset.prefix || "";
    const suffix = el.dataset.suffix || "";
    const obj = { val: 0 };

    gsap.to(obj, {
      val: target,
      duration: 1.25,
      ease: "power2.out",
      scrollTrigger: {
        trigger: el,
        start: "top 88%",
        once: true
      },
      onUpdate() {
        el.textContent = `${prefix}${obj.val.toFixed(decimals)}${suffix}`;
      }
    });
  });

  // Diagonal-feel clip reveals on feature photos
  $$(".reveal-clip").forEach((el) => {
    gsap.from(el, {
      clipPath: "inset(14% 0% 0% 0% round 10px)",
      y: 24,
      opacity: 0.4,
      duration: 0.85,
      ease: "power3.out",
      scrollTrigger: {
        trigger: el,
        start: "top 84%",
        once: true
      },
      clearProps: "clipPath,transform"
    });
  });

  // Subtle vertical parallax on showcase imagery
  $$(".parallax-img").forEach((img) => {
    gsap.fromTo(
      img,
      { yPercent: -5 },
      {
        yPercent: 5,
        ease: "none",
        scrollTrigger: {
          trigger: img.parentElement,
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      }
    );
  });

  // Staggered cards reveal
  $$(".reveal-up").forEach((card, i) => {
    gsap.from(card, {
      y: 26,
      opacity: 0,
      duration: 0.65,
      delay: (i % 3) * 0.08,
      ease: "power2.out",
      scrollTrigger: {
        trigger: card,
        start: "top 86%",
        once: true
      },
      clearProps: "transform"
    });
  });
}

window.addEventListener("load", initAnimations);
