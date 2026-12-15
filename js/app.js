"use strict";

const STORIES = [
  {
    id: "kyoto-dawn",
    title: "Dawn Walks Through Kyoto’s Quiet Cedar Alleys",
    category: "Asia",
    tags: ["Asia", "Food & Culture"],
    location: "Kyoto, Japan",
    date: "Dec 8, 2026",
    readTime: "7 min read",
    author: "Maya Lin",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Wooden machiya street and paper lanterns in Kyoto at dawn",
    excerpt:
      "Stepping away from crowded shrines at sunrise reveals a slower Kyoto of moss gardens, neighborhood kissaten coffee bars, and cedar alleys.",
    body: [
      "At 6:15 a.m., Higashiyama belongs almost entirely to delivery cyclists and shopkeepers sweeping damp stone thresholds. Without the midday tide of tour buses, you can hear the wooden clack of temple gates opening and water running along the Shirakawa canal.",
      "Follow the narrow lanes north of Nanzen-ji where aqueduct arches disappear into cedar hills. Small neighborhood shrines sit tucked between residential gardens, their stone lanterns still cool from the night air.",
      "By 8:00 a.m., duck into a classic kissaten for thick-cut toast and siphon-brewed coffee. Slowing down in Kyoto isn’t about seeing fewer places—it’s about arriving before the city puts on its performance."
    ],
    tip: "Start at Philosopher’s Path before 7:00 a.m. and carry cash for family-run bakeries and temple entry boxes.",
    baseLikes: 42
  },
  {
    id: "dolomites-alta-via",
    title: "Above the Clouds on the Dolomites’ Pale Ridges",
    category: "Mountains",
    tags: ["Europe", "Mountains"],
    location: "Dolomites, Italy",
    date: "Nov 29, 2026",
    readTime: "6 min read",
    author: "Luca Rossi",
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Jagged alpine mountain peaks under twilight sky in the Dolomites",
    excerpt:
      "High-altitude rifugios, limestone towers glowing pink at dusk, and crisp mountain air along Italy’s Alta Via trails.",
    body: [
      "The Dolomites don’t resemble the rest of the Alps. Their pale dolomitic limestone catches low afternoon sun and turns coral-orange in a phenomenon locals call enrosadira.",
      "Spending the night in a mountain rifugio transforms a day hike into an immersion. You trade hotel lobbies for wool blankets, steaming bowls of barley soup, and boots lined up neatly by a woodstove.",
      "Wake early for the ridge traverse above Seceda before afternoon clouds roll up from the valley. Even in late summer, pack a windproof shell for sudden temperature drops at 2,500 meters."
    ],
    tip: "Book mountain rifugios 2–3 months ahead for July–September and always carry a headlamp and reusable water flask.",
    baseLikes: 38
  },
  {
    id: "oaxaca-markets",
    title: "Smoke, Mole, and Morning Markets in Oaxaca",
    category: "Food & Culture",
    tags: ["Americas", "Food & Culture"],
    location: "Oaxaca, Mexico",
    date: "Nov 18, 2026",
    readTime: "5 min read",
    author: "Elena Morales",
    image: "https://images.unsplash.com/photo-1518105779142-d975f22f1b0a?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Colorful colonial street and artisan textiles in Oaxaca, Mexico",
    excerpt:
      "Tracing heirloom corn, stone-ground cacao, and vibrant textiles through Mercado 20 de Noviembre and surrounding valley villages.",
    body: [
      "In Oaxaca, mornings begin with the aroma of roasting cacao beans and woodsmoke drifting from clay comales. At Mercado 20 de Noviembre, vendors ladle foamy hot chocolate into clay mugs alongside fresh pan de yema.",
      "Beyond the central market, a short colectivo ride takes you to Teotitlán del Valle, where families still dye wool yarn with cochineal, indigo, and wild marigold petals.",
      "Give yourself unhurried afternoons to wander Jalatlaco’s cobblestone streets, pause at neighborhood galleries, and taste regional moles that vary from village to village."
    ],
    tip: "Visit Tlacolula’s Sunday market early in the morning for barbacoa and handmade pottery straight from valley artisans.",
    baseLikes: 51
  },
  {
    id: "lisbon-atlantic",
    title: "Salt Air and Tile Facades Along Lisbon’s Coast",
    category: "Coastal",
    tags: ["Europe", "Coastal"],
    location: "Lisbon, Portugal",
    date: "Nov 4, 2026",
    readTime: "5 min read",
    author: "Clara Mendes",
    image: "https://images.unsplash.com/photo-1513735492246-483525079686?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Sunlit terracotta rooftops and tram tracks overlooking the river in Lisbon",
    excerpt:
      "Following the Tagus estuary from Alfama’s tiled staircases to windswept Atlantic cliffs just thirty minutes west by train.",
    body: [
      "Lisbon rewards travelers who walk without a strict map. Every steep staircase in Alfama opens onto a miradouro where laundry flutters above terracotta roofs and ferries cross the Tagus.",
      "When the afternoon heat peaks, hop on the coastal train from Cais do Sodré toward Cascais and Sintra’s western cliffs. Within half an hour, city tram bells give way to Atlantic surf.",
      "Stay for sunset near Cabo da Roca or a quiet seafood tasca back in Santos, where grilled sardines and chilled vinho verde close the day."
    ],
    tip: "Wear shoes with good grip—Lisbon’s polished limestone calçada pavements get surprisingly slick even when dry.",
    baseLikes: 29
  },
  {
    id: "patagonia-granite",
    title: "Chasing Patagonian Wind Beneath Fitz Roy",
    category: "Americas",
    tags: ["Americas", "Mountains"],
    location: "El Chaltén, Argentina",
    date: "Oct 22, 2026",
    readTime: "8 min read",
    author: "Tomás Vega",
    image: "https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Sunbeams filtering through southern beech forest in Patagonia",
    excerpt:
      "Four seasons in a single afternoon on the trails out of El Chaltén, where lenga forests open onto glacial lagoons.",
    body: [
      "Patagonia teaches humility fast. You can leave El Chaltén under calm blue skies and meet 70 km/h gusts by the time you reach Laguna de los Tres.",
      "The trail winds through gnarled lenga beech forests before climbing a steep moraine to reveal Mount Fitz Roy’s granite spires mirrored in turquoise meltwater.",
      "Plan an extra buffer day in town so you can wait out passing storms—and celebrate clear mornings with warm empanadas back on Avenida San Martín."
    ],
    tip: "Download offline trail maps before leaving El Calafate; mobile signal disappears quickly once you enter the national park.",
    baseLikes: 64
  },
  {
    id: "jeju-coastal-path",
    title: "Volcanic Shores and Tangerine Orchards on Jeju",
    category: "Coastal",
    tags: ["Asia", "Coastal"],
    location: "Jeju Island, South Korea",
    date: "Oct 10, 2026",
    readTime: "6 min read",
    author: "Jisoo Park",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Clear turquoise waves meeting a quiet volcanic shoreline at sunrise",
    excerpt:
      "Walking sections of the Jeju Olle Trail past black basalt walls, coastal lighthouses, and family-run seafood kitchens.",
    body: [
      "Ringed by black basalt stone walls and emerald coves, Jeju Island feels built for walkers. The Jeju Olle Trail links 27 coastal and inland routes marked by blue and orange ribbons.",
      "Along Route 7, the path hugs jagged lava cliffs before passing quiet fishing harbors where haenyeo divers sort the morning’s sea urchin and abalone catch.",
      "Inland, autumn brings bright tangerine harvests and misty cedar forests around Hallasan’s lower slopes—ideal for a slow three-day loop."
    ],
    tip: "Pick up an Olle Trail passport at the airport visitor desk and use local buses to hop smoothly between trailheads.",
    baseLikes: 33
  }
];

const STORAGE_KEYS = {
  THEME: "nomad_journal_theme",
  SAVED: "nomad_journal_saved",
  LIKES: "nomad_journal_likes"
};

const state = {
  category: "all",
  search: "",
  savedOnly: false,
  savedIds: new Set(loadJson(STORAGE_KEYS.SAVED, [])),
  likedIds: new Set(loadJson(STORAGE_KEYS.LIKES, [])),
  activeStoryId: null,
  lastFocusedEl: null
};

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in restricted environments
  }
}

// DOM References
const els = {
  html: document.documentElement,
  themeToggle: document.getElementById("theme-toggle"),
  savedFilterBtn: document.getElementById("saved-filter-btn"),
  savedCount: document.getElementById("saved-count"),
  filterPills: document.querySelectorAll(".filter-pill"),
  searchInput: document.getElementById("search-input"),
  articlesGrid: document.getElementById("articles-grid"),
  resultsCount: document.getElementById("results-count"),
  emptyState: document.getElementById("empty-state"),
  resetFiltersBtn: document.getElementById("reset-filters-btn"),
  quickSearchBtns: document.querySelectorAll("[data-quick-search]"),
  newsletterForm: document.getElementById("newsletter-form"),
  newsletterEmail: document.getElementById("newsletter-email"),
  newsletterFeedback: document.getElementById("newsletter-feedback"),
  mobileMenuOpen: document.getElementById("mobile-menu-open"),
  mobileMenuClose: document.getElementById("mobile-menu-close"),
  mobileDrawer: document.getElementById("mobile-drawer"),
  drawerLinks: document.querySelectorAll(".drawer-link"),
  modal: document.getElementById("story-modal"),
  modalCloseBtn: document.getElementById("modal-close-btn"),
  modalScrollBody: document.getElementById("modal-scroll-body"),
  modalCategory: document.getElementById("modal-category"),
  modalReadTime: document.getElementById("modal-read-time"),
  modalImage: document.getElementById("modal-image"),
  modalTitle: document.getElementById("modal-title"),
  modalAuthor: document.getElementById("modal-author"),
  modalLocation: document.getElementById("modal-location"),
  modalDate: document.getElementById("modal-date"),
  modalProse: document.getElementById("modal-prose"),
  modalTip: document.getElementById("modal-tip"),
  modalLikeBtn: document.getElementById("modal-like-btn"),
  modalLikeCount: document.getElementById("modal-like-count"),
  modalBookmarkBtn: document.getElementById("modal-bookmark-btn"),
  modalBookmarkLabel: document.getElementById("modal-bookmark-label")
};

// Theme Initialization
function initTheme() {
  const stored = localStorage.getItem(STORAGE_KEYS.THEME);
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const theme = stored || (prefersDark ? "dark" : "light");
  applyTheme(theme);
}

function applyTheme(theme) {
  els.html.setAttribute("data-theme", theme);
  els.themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
  try {
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
  } catch {
    // Ignore storage errors
  }
}

// Filtering & Rendering
function getFilteredStories() {
  const query = state.search.trim().toLowerCase();

  return STORIES.filter((story) => {
    if (state.savedOnly && !state.savedIds.has(story.id)) {
      return false;
    }
    if (state.category !== "all" && !story.tags.includes(state.category)) {
      return false;
    }
    if (query) {
      const haystack = `${story.title} ${story.location} ${story.category} ${story.excerpt} ${story.author}`.toLowerCase();
      if (!haystack.includes(query)) {
        return false;
      }
    }
    return true;
  });
}

function updateSavedBadge() {
  els.savedCount.textContent = String(state.savedIds.size);
  els.savedFilterBtn.setAttribute("aria-pressed", String(state.savedOnly));
}

function renderStories() {
  const filtered = getFilteredStories();
  els.articlesGrid.innerHTML = "";
  els.resultsCount.textContent = `${filtered.length} ${filtered.length === 1 ? "story" : "stories"}`;

  if (filtered.length === 0) {
    els.emptyState.hidden = false;
    return;
  }

  els.emptyState.hidden = true;
  const fragment = document.createDocumentFragment();

  filtered.forEach((story) => {
    const isSaved = state.savedIds.has(story.id);
    const card = document.createElement("article");
    card.className = "story-card";

    card.innerHTML = `
      <div class="card-media">
        <img src="${story.image}" alt="${story.imageAlt}" loading="lazy" onerror="this.style.display='none'" />
        <button
          type="button"
          class="card-bookmark"
          data-bookmark-id="${story.id}"
          aria-pressed="${isSaved}"
          aria-label="${isSaved ? "Remove from saved stories" : "Save story"}"
        >
          <svg width="17" height="17" viewBox="0 0 24 24" fill="${isSaved ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
          </svg>
        </button>
      </div>
      <div class="card-body">
        <div class="meta-row">
          <span class="tag-pill">${story.category}</span>
          <span aria-hidden="true">•</span>
          <time>${story.date}</time>
          <span aria-hidden="true">•</span>
          <span>${story.readTime}</span>
        </div>
        <h3 class="card-title">${story.title}</h3>
        <p class="card-excerpt">${story.excerpt}</p>
        <div class="card-footer">
          <span class="card-location">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
              <circle cx="12" cy="10" r="3"></circle>
            </svg>
            ${story.location}
          </span>
          <button type="button" class="read-link" data-open-story="${story.id}">
            Read
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </button>
        </div>
      </div>
    `;

    fragment.appendChild(card);
  });

  els.articlesGrid.appendChild(fragment);
}

function toggleBookmark(storyId) {
  if (state.savedIds.has(storyId)) {
    state.savedIds.delete(storyId);
  } else {
    state.savedIds.add(storyId);
  }
  saveJson(STORAGE_KEYS.SAVED, Array.from(state.savedIds));
  updateSavedBadge();
  renderStories();

  if (state.activeStoryId === storyId) {
    syncModalActions(storyId);
  }
}

function toggleLike(storyId) {
  if (state.likedIds.has(storyId)) {
    state.likedIds.delete(storyId);
  } else {
    state.likedIds.add(storyId);
  }
  saveJson(STORAGE_KEYS.LIKES, Array.from(state.likedIds));
  syncModalActions(storyId);
}

// Modal Logic
function syncModalActions(storyId) {
  const story = STORIES.find((item) => item.id === storyId);
  if (!story) return;

  const isLiked = state.likedIds.has(storyId);
  const isSaved = state.savedIds.has(storyId);

  els.modalLikeBtn.setAttribute("aria-pressed", String(isLiked));
  els.modalLikeCount.textContent = String(story.baseLikes + (isLiked ? 1 : 0));

  els.modalBookmarkBtn.setAttribute("aria-pressed", String(isSaved));
  els.modalBookmarkLabel.textContent = isSaved ? "Saved" : "Save Story";
}

function openStoryModal(storyId, triggerEl) {
  const story = STORIES.find((item) => item.id === storyId);
  if (!story) return;

  state.activeStoryId = storyId;
  state.lastFocusedEl = triggerEl || document.activeElement;

  els.modalCategory.textContent = story.category;
  els.modalReadTime.textContent = story.readTime;
  els.modalImage.src = story.image;
  els.modalImage.alt = story.imageAlt;
  els.modalImage.style.display = "block";
  els.modalImage.onerror = () => {
    els.modalImage.style.display = "none";
  };
  els.modalTitle.textContent = story.title;
  els.modalAuthor.textContent = story.author;
  els.modalLocation.textContent = story.location;
  els.modalDate.textContent = story.date;
  els.modalTip.textContent = story.tip;

  els.modalProse.innerHTML = "";
  story.body.forEach((paragraph) => {
    const p = document.createElement("p");
    p.textContent = paragraph;
    els.modalProse.appendChild(p);
  });

  syncModalActions(storyId);
  els.modalScrollBody.scrollTop = 0;
  els.modal.hidden = false;
  document.body.classList.add("modal-open");
  els.modalCloseBtn.focus();
}

function closeStoryModal() {
  if (els.modal.hidden) return;
  els.modal.hidden = true;
  document.body.classList.remove("modal-open");
  state.activeStoryId = null;

  if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === "function") {
    state.lastFocusedEl.focus();
  }
}

// Mobile Drawer
function openDrawer() {
  els.mobileDrawer.hidden = false;
  els.mobileMenuOpen.setAttribute("aria-expanded", "true");
  document.body.classList.add("modal-open");
  els.mobileMenuClose.focus();
}

function closeDrawer() {
  if (els.mobileDrawer.hidden) return;
  els.mobileDrawer.hidden = true;
  els.mobileMenuOpen.setAttribute("aria-expanded", "false");
  document.body.classList.remove("modal-open");
  els.mobileMenuOpen.focus();
}

// Event Listeners
els.themeToggle.addEventListener("click", () => {
  const current = els.html.getAttribute("data-theme");
  applyTheme(current === "dark" ? "light" : "dark");
});

els.savedFilterBtn.addEventListener("click", () => {
  state.savedOnly = !state.savedOnly;
  updateSavedBadge();
  renderStories();
});

els.filterPills.forEach((pill) => {
  pill.addEventListener("click", () => {
    state.category = pill.dataset.category || "all";
    els.filterPills.forEach((btn) => {
      const isActive = btn === pill;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });
    renderStories();
  });
});

els.searchInput.addEventListener("input", (event) => {
  state.search = event.target.value;
  renderStories();
});

els.resetFiltersBtn.addEventListener("click", () => {
  state.category = "all";
  state.search = "";
  state.savedOnly = false;
  els.searchInput.value = "";
  els.filterPills.forEach((btn) => {
    const isAll = btn.dataset.category === "all";
    btn.classList.toggle("active", isAll);
    btn.setAttribute("aria-selected", String(isAll));
  });
  updateSavedBadge();
  renderStories();
});

els.quickSearchBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const term = btn.dataset.quickSearch || "";
    state.category = "all";
    state.savedOnly = false;
    state.search = term;
    els.searchInput.value = term;
    els.filterPills.forEach((pill) => {
      const isAll = pill.dataset.category === "all";
      pill.classList.toggle("active", isAll);
      pill.setAttribute("aria-selected", String(isAll));
    });
    updateSavedBadge();
    renderStories();
    document.getElementById("stories").scrollIntoView({ behavior: "smooth" });
  });
});

document.addEventListener("click", (event) => {
  const openBtn = event.target.closest("[data-open-story]");
  if (openBtn) {
    openStoryModal(openBtn.dataset.openStory, openBtn);
    return;
  }

  const bookmarkBtn = event.target.closest("[data-bookmark-id]");
  if (bookmarkBtn) {
    toggleBookmark(bookmarkBtn.dataset.bookmarkId);
  }
});

els.modalCloseBtn.addEventListener("click", closeStoryModal);
els.modal.addEventListener("click", (event) => {
  if (event.target === els.modal) {
    closeStoryModal();
  }
});

els.modalLikeBtn.addEventListener("click", () => {
  if (state.activeStoryId) {
    toggleLike(state.activeStoryId);
  }
});

els.modalBookmarkBtn.addEventListener("click", () => {
  if (state.activeStoryId) {
    toggleBookmark(state.activeStoryId);
  }
});

els.mobileMenuOpen.addEventListener("click", openDrawer);
els.mobileMenuClose.addEventListener("click", closeDrawer);
els.mobileDrawer.addEventListener("click", (event) => {
  if (event.target === els.mobileDrawer) {
    closeDrawer();
  }
});
els.drawerLinks.forEach((link) => {
  link.addEventListener("click", closeDrawer);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeStoryModal();
    closeDrawer();
  }
});

els.newsletterForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = els.newsletterEmail.value.trim();
  const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!isValid) {
    els.newsletterFeedback.textContent = "Please enter a valid email address.";
    els.newsletterFeedback.classList.add("error");
    els.newsletterEmail.focus();
    return;
  }

  els.newsletterFeedback.classList.remove("error");
  els.newsletterFeedback.textContent = "Subscribed! Your first Sunday dispatch is on the way.";
  els.newsletterForm.reset();
});

// Initialize
initTheme();
updateSavedBadge();
renderStories();
