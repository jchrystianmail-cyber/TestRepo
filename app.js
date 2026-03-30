/* =============================================
   HOUSE OF FLAVOR — app.js
   ============================================= */

/* ---------- Flavor Data ---------- */
const FLAVORS = [
  {
    name: "Louisiana Rub",
    emoji: "🌶️",
    heat: "medium",
    heatLabel: "Medium",
    heatPct: 55,
    color: "#e8231a",
    teaser: "Classic Southern heat with bold Cajun spices.",
    desc: "A Southern classic — bold Cajun-style dry rub with layers of pepper, garlic, and smoky heat that builds with every bite.",
  },
  {
    name: "Hickory Smoked BBQ",
    emoji: "🔥",
    heat: "mild",
    heatLabel: "Mild",
    heatPct: 20,
    color: "#8b4513",
    teaser: "Slow-smoked sweetness with deep hickory flavor.",
    desc: "Sweet, smoky, and impossibly satisfying. This BBQ sauce layers rich hickory smoke with a tangy finish that keeps you coming back.",
  },
  {
    name: "Spicy Korean Q",
    emoji: "🇰🇷",
    heat: "hot",
    heatLabel: "Hot",
    heatPct: 72,
    color: "#cc0033",
    teaser: "Gochujang-inspired bold heat meets savory sweet.",
    desc: "Inspired by the streets of Seoul — a complex blend of gochujang, soy, and sesame that's sweet, spicy, and completely addictive.",
  },
  {
    name: "Brazilian Citrus Pepper",
    emoji: "🍋",
    heat: "medium",
    heatLabel: "Medium",
    heatPct: 45,
    color: "#f59e0b",
    teaser: "Zesty citrus brightness with a pepper kick.",
    desc: "A vibrant, tropical twist — bright citrus notes from Brazil balanced with peppery heat and a hint of garlic.",
  },
  {
    name: "Original Hot",
    emoji: "🌡️",
    heat: "hot",
    heatLabel: "Hot",
    heatPct: 70,
    color: "#f97316",
    teaser: "The OG. Classic buffalo heat, no compromises.",
    desc: "The one that started it all. A perfectly balanced classic hot sauce with vinegar tang, buttery richness, and serious heat.",
  },
  {
    name: "Lemon Pepper",
    emoji: "🍋",
    heat: "mild",
    heatLabel: "Mild",
    heatPct: 15,
    color: "#eab308",
    teaser: "Bright lemon zest, bold black pepper. Fan favorite.",
    desc: "One of Wingstop's most beloved flavors. Fragrant lemon zest and coarse black pepper in a dry rub that's downright irresistible.",
  },
  {
    name: "Mango Habanero",
    emoji: "🥭",
    heat: "extra-hot",
    heatLabel: "Extra Hot",
    heatPct: 88,
    color: "#ea580c",
    teaser: "Tropical sweetness hiding volcanic heat.",
    desc: "Don't let the sweetness fool you. Juicy mango flavor collides head-on with the scorching heat of habanero for a wild ride.",
  },
  {
    name: "Garlic Parmesan",
    emoji: "🧄",
    heat: "mild",
    heatLabel: "Mild",
    heatPct: 10,
    color: "#a3a3a3",
    teaser: "Rich garlic butter, savory parmesan. Pure comfort.",
    desc: "The ultimate comfort flavor. Roasted garlic and aged parmesan come together in a creamy, savory sauce that's hard to stop eating.",
  },
  {
    name: "Atomic",
    emoji: "☢️",
    heat: "extra-hot",
    heatLabel: "Extra Hot",
    heatPct: 99,
    color: "#7c3aed",
    teaser: "Not for the faint-hearted. Extreme heat. Extreme flavor.",
    desc: "This is where legends are made — and where weak ones tap out. Atomic is the hottest flavor on the wall. Enter at your own risk.",
  },
  {
    name: "Hawaiian",
    emoji: "🍍",
    heat: "mild",
    heatLabel: "Mild",
    heatPct: 18,
    color: "#06b6d4",
    teaser: "Sweet pineapple and teriyaki island vibes.",
    desc: "Aloha, flavor! A sweet and tangy pineapple-teriyaki glaze that transports you straight to the islands with every wing.",
  },
  {
    name: "Cajun",
    emoji: "🌿",
    heat: "medium",
    heatLabel: "Medium",
    heatPct: 50,
    color: "#15803d",
    teaser: "Herbaceous Southern spice blend, dry and bold.",
    desc: "A classic Cajun dry rub packed with thyme, oregano, paprika, and cayenne — the taste of New Orleans in every bite.",
  },
  {
    name: "Mild",
    emoji: "😌",
    heat: "mild",
    heatLabel: "Mild",
    heatPct: 25,
    color: "#0ea5e9",
    teaser: "All the flavor, easy on the heat.",
    desc: "Perfect for those who want bold wing flavor without the burn. A crowd-pleasing classic that never disappoints.",
  },
  {
    name: "Teriyaki",
    emoji: "🍱",
    heat: "mild",
    heatLabel: "Mild",
    heatPct: 12,
    color: "#a16207",
    teaser: "Sweet, savory, and glazed to perfection.",
    desc: "A glossy, umami-rich teriyaki glaze with hints of ginger and sesame — sweet, savory, and absolutely stunning on wings.",
  },
  {
    name: "Smoky Jalapeño",
    emoji: "🫑",
    heat: "hot",
    heatLabel: "Hot",
    heatPct: 68,
    color: "#4d7c0f",
    teaser: "Fire-roasted jalapeño with slow smoky heat.",
    desc: "Fire-roasted jalapeños meet chipotle smoke in a bold sauce that brings heat, depth, and a satisfying burn.",
  },
  {
    name: "Honey Hot",
    emoji: "🍯",
    heat: "medium",
    heatLabel: "Medium",
    heatPct: 42,
    color: "#d97706",
    teaser: "Golden honey meets spicy hot in perfect balance.",
    desc: "The sweet-heat duo you didn't know you needed. Raw honey tames the fire of cayenne, creating a perfectly balanced glaze.",
  },
];

/* ---------- Render Flavor Cards ---------- */
const grid = document.getElementById("flavorGrid");

function renderCards(flavors) {
  grid.innerHTML = "";
  flavors.forEach((f, i) => {
    const card = document.createElement("div");
    card.className = "flavor-card reveal";
    card.style.setProperty("--card-color", f.color);
    card.style.animationDelay = `${i * 0.05}s`;
    card.dataset.heat = f.heat;
    card.innerHTML = `
      <span class="flavor-card__heat-tag">${f.heatLabel}</span>
      <span class="flavor-card__emoji">${f.emoji}</span>
      <h3 class="flavor-card__name">${f.name}</h3>
      <p class="flavor-card__teaser">${f.teaser}</p>
      <span class="flavor-card__cta">&#8594;</span>
    `;
    card.addEventListener("click", () => openModal(f));
    grid.appendChild(card);
  });
  // Re-observe new cards
  observeReveal();
}

renderCards(FLAVORS);

/* ---------- Filter ---------- */
const filterBtns = document.querySelectorAll(".filter-btn");

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;
    const filtered = filter === "all" ? FLAVORS : FLAVORS.filter(f => f.heat === filter);
    renderCards(filtered);
  });
});

/* ---------- Modal ---------- */
const overlay    = document.getElementById("modalOverlay");
const modalClose = document.getElementById("modalClose");
const modalAccent = document.getElementById("modalAccent");
const modalHeat  = document.getElementById("modalHeat");
const modalName  = document.getElementById("modalName");
const modalDesc  = document.getElementById("modalDesc");
const modalHeatFill = document.getElementById("modalHeatFill");

function openModal(flavor) {
  modalAccent.style.background = flavor.color;
  modalHeat.style.color = flavor.color;
  modalHeat.textContent = `${flavor.emoji}  ${flavor.heatLabel}`;
  modalName.textContent = flavor.name;
  modalDesc.textContent = flavor.desc;
  modalHeatFill.style.background = flavor.color;
  modalHeatFill.style.width = "0";
  overlay.classList.add("active");
  document.body.style.overflow = "hidden";
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      modalHeatFill.style.width = `${flavor.heatPct}%`;
    });
  });
}

function closeModal() {
  overlay.classList.remove("active");
  document.body.style.overflow = "";
}

modalClose.addEventListener("click", closeModal);
overlay.addEventListener("click", e => { if (e.target === overlay) closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

/* ---------- Nav scroll effect ---------- */
const nav = document.getElementById("nav");
window.addEventListener("scroll", () => {
  nav.classList.toggle("scrolled", window.scrollY > 60);
}, { passive: true });

/* ---------- Hamburger menu ---------- */
const hamburger = document.getElementById("hamburger");
const navLinks  = document.querySelector(".nav__links");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});
navLinks.querySelectorAll("a").forEach(a => {
  a.addEventListener("click", () => navLinks.classList.remove("open"));
});

/* ---------- Scroll Reveal ---------- */
function observeReveal() {
  const els = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach(el => observer.observe(el));
}

observeReveal();

/* ---------- Counter Animation ---------- */
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 2000;
  const start = performance.now();
  const suffix = target >= 1000 ? "+" : "+";

  function tick(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(ease * target) + (progress === 1 ? suffix : "");
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll(".culture__stat-num").forEach(el => counterObserver.observe(el));

/* ---------- Particle System ---------- */
const particleContainer = document.getElementById("particles");
const PARTICLE_COUNT = 20;

function createParticle() {
  const p = document.createElement("div");
  p.className = "particle";
  const size = Math.random() * 4 + 2;
  const x = Math.random() * 100;
  const delay = Math.random() * 10;
  const duration = Math.random() * 15 + 10;
  p.style.cssText = `
    width: ${size}px;
    height: ${size}px;
    left: ${x}%;
    bottom: -10px;
    animation-delay: ${delay}s;
    animation-duration: ${duration}s;
  `;
  particleContainer.appendChild(p);
}

for (let i = 0; i < PARTICLE_COUNT; i++) createParticle();

/* ---------- Experience cards reveal ---------- */
document.querySelectorAll(".exp-card, .section-header, .culture__text, .culture__visual").forEach(el => {
  el.classList.add("reveal");
});
observeReveal();
