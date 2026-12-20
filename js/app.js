/**
 * L'Étoile Cake Studio & Pâtisserie — Interactive Storefront & Custom Cake Atelier
 */

(function () {
  "use strict";

  const CFG = window.BAKERY_CONFIG;
  if (!CFG) return;

  // Global App State
  const state = {
    activeCategory: "all",
    activeGalleryCat: "all",
    testimonialIndex: 0,
    lightboxItems: [],
    lightboxIndex: 0,
    currentOrderItem: {
      title: "Custom Bespoke Cake",
      size: "6-inch (12–16 guests)",
      flavor: "Madagascar Vanilla Bean",
      customization: "Standard Studio Selection",
      unitPrice: 145
    },
    builder: {
      occasion: CFG.builder.occasions[0].id,
      size: CFG.builder.sizes[0].id,
      tiers: "1",
      flavor: CFG.builder.flavors[0].id,
      filling: CFG.builder.fillings[0].id,
      frosting: CFG.builder.frostings[0].id,
      color: CFG.builder.colors[0].id,
      decor: CFG.builder.decorations[0].id,
      topper: CFG.builder.toppers[0].id,
      message: "Happy Celebration",
      deliveryDate: "",
      notes: ""
    },
    quiz: {
      step: 0,
      answers: {}
    }
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function formatMoney(val) {
    return `${CFG.currency}${Math.round(val).toLocaleString()}`;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ------------------------------------------------------------
     1. Navigation, Scroll Header & Mobile Drawer
  ------------------------------------------------------------ */
  function initNavigation() {
    const header = $("#site-header");
    const hamburger = $("#hamburgerBtn");
    const drawer = $("#mobileDrawer");

    window.addEventListener("scroll", () => {
      if (window.scrollY > 24) header.classList.add("scrolled");
      else header.classList.remove("scrolled");
    }, { passive: true });

    // Active nav highlight based on scroll position
    const navAnchors = $$(".nav-links a[href^='#']");
    const sectionTargets = navAnchors
      .map((a) => ({ a, sec: document.querySelector(a.getAttribute("href")) }))
      .filter((x) => x.sec);

    const updateActiveNav = () => {
      const y = window.scrollY + 130;
      let activeHref = "#home";
      for (const item of sectionTargets) {
        if (item.sec.offsetTop <= y) activeHref = item.a.getAttribute("href");
      }
      navAnchors.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === activeHref));
    };
    window.addEventListener("scroll", updateActiveNav, { passive: true });
    updateActiveNav();

    function toggleDrawer(forceState) {
      const open = typeof forceState === "boolean" ? forceState : !drawer.classList.contains("open");
      drawer.classList.toggle("open", open);
      drawer.setAttribute("aria-hidden", String(!open));
      hamburger.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    }

    hamburger.addEventListener("click", () => toggleDrawer());
    $$(".mobile-nav-link").forEach((link) => {
      link.addEventListener("click", () => toggleDrawer(false));
    });
    $$(".mobile-drawer [data-open-order]").forEach((btn) => {
      btn.addEventListener("click", () => toggleDrawer(false));
    });

    // Footer category quick-links
    $$("[data-footer-cat]").forEach((link) => {
      link.addEventListener("click", () => {
        const cat = link.getAttribute("data-footer-cat");
        setMenuCategory(cat);
      });
    });
  }

  /* ------------------------------------------------------------
     2. Occasion-Based Shopping
  ------------------------------------------------------------ */
  function renderOccasions() {
    const grid = $("#occasionsGrid");
    grid.innerHTML = CFG.occasions.map((occ) => `
      <button type="button" class="occasion-card reveal" data-occ-filter="${occ.id}" data-cat-target="${occ.filterCategory}">
        <span class="occasion-icon" aria-hidden="true">${occ.icon}</span>
        <strong>${escapeHtml(occ.title)}</strong>
        <span>${escapeHtml(occ.subtitle)}</span>
      </button>
    `).join("");

    $$("[data-occ-filter]", grid).forEach((btn) => {
      btn.addEventListener("click", () => {
        const occId = btn.getAttribute("data-occ-filter");
        $("#filterOccasion").value = occId;
        state.activeCategory = "all";
        updateCategoryTabUI();
        renderProducts();
        document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  /* ------------------------------------------------------------
     3. Cake Catalogue / Menu & Filters
  ------------------------------------------------------------ */
  function renderCategoryTabs() {
    const tabsWrap = $("#categoryTabs");
    tabsWrap.innerHTML = CFG.categories.map((cat) => `
      <button type="button" role="tab" class="filter-chip ${cat.id === state.activeCategory ? "active" : ""}" data-cat="${cat.id}" aria-selected="${cat.id === state.activeCategory}">
        ${escapeHtml(cat.label)}
      </button>
    `).join("");

    $$("[data-cat]", tabsWrap).forEach((btn) => {
      btn.addEventListener("click", () => {
        setMenuCategory(btn.getAttribute("data-cat"));
      });
    });
  }

  function updateCategoryTabUI() {
    $$("[data-cat]").forEach((btn) => {
      const active = btn.getAttribute("data-cat") === state.activeCategory;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });
  }

  function setMenuCategory(catId) {
    state.activeCategory = catId;
    $("#filterOccasion").value = "all";
    updateCategoryTabUI();
    renderProducts();
  }

  function renderProducts() {
    const occVal = $("#filterOccasion").value;
    const flavVal = $("#filterFlavor").value.toLowerCase();
    const priceVal = $("#filterPrice").value;

    const filtered = CFG.products.filter((item) => {
      const catMatch = state.activeCategory === "all" || item.category === state.activeCategory;
      const occMatch = occVal === "all" || item.occasions.includes(occVal);
      const flavMatch = flavVal === "all" || item.flavors.some((f) => f.toLowerCase().includes(flavVal));

      let priceMatch = true;
      if (priceVal === "under-140") priceMatch = item.startingPrice < 140;
      else if (priceVal === "140-250") priceMatch = item.startingPrice >= 140 && item.startingPrice <= 250;
      else if (priceVal === "250-plus") priceMatch = item.startingPrice > 250;

      return catMatch && occMatch && flavMatch && priceMatch;
    });

    const grid = $("#productsGrid");
    const empty = $("#emptyProductsState");

    if (!filtered.length) {
      grid.innerHTML = "";
      empty.classList.remove("hidden");
      return;
    }

    empty.classList.add("hidden");
    grid.innerHTML = filtered.map((item) => `
      <article class="product-card">
        <div class="product-media">
          <img src="${item.image}" alt="${escapeHtml(item.alt)}" loading="lazy" />
          <span class="product-badge">${escapeHtml(item.badge)}</span>
        </div>
        <div class="product-body">
          <div class="product-top-meta">
            <span class="product-type">${escapeHtml(item.type)}</span>
            <span class="product-price">From ${formatMoney(item.startingPrice)}</span>
          </div>
          <h3 class="product-title">${escapeHtml(item.name)}</h3>
          <p class="product-desc">${escapeHtml(item.shortDesc)}</p>
          <div class="product-specs">
            <strong>Sizes:</strong> ${escapeHtml(item.sizes.map((s) => s.label.split(" (")[0]).join(", "))}<br/>
            <strong>Flavours:</strong> ${escapeHtml(item.flavors.slice(0, 2).join(", "))}${item.flavors.length > 2 ? " + more" : ""}
          </div>
          <div class="product-actions">
            <button type="button" class="btn btn-outline btn-sm" data-view-product="${item.id}">View Details</button>
            <button type="button" class="btn btn-primary btn-sm" data-order-product="${item.id}">Order Now</button>
          </div>
        </div>
      </article>
    `).join("");

    $$("[data-view-product]", grid).forEach((btn) => {
      btn.addEventListener("click", () => openProductModal(btn.getAttribute("data-view-product")));
    });
    $$("[data-order-product]", grid).forEach((btn) => {
      btn.addEventListener("click", () => quickOrderProduct(btn.getAttribute("data-order-product")));
    });
  }

  function initMenuFilters() {
    ["#filterOccasion", "#filterFlavor", "#filterPrice"].forEach((sel) => {
      $(sel).addEventListener("change", renderProducts);
    });
    $("#resetFiltersBtn").addEventListener("click", () => {
      state.activeCategory = "all";
      $("#filterOccasion").value = "all";
      $("#filterFlavor").value = "all";
      $("#filterPrice").value = "all";
      updateCategoryTabUI();
      renderProducts();
    });
  }

  /* ------------------------------------------------------------
     4. Product Details Modal
  ------------------------------------------------------------ */
  function openProductModal(productId) {
    const product = CFG.products.find((p) => p.id === productId);
    if (!product) return;

    $("#pmImage").src = product.image;
    $("#pmImage").alt = product.alt;
    $("#pmBadge").textContent = product.badge;
    $("#pmTitle").textContent = product.name;
    $("#pmDesc").textContent = product.fullDesc;
    $("#pmLeadTime").textContent = product.leadTime;
    $("#pmAllergens").textContent = product.allergens;

    const sizeSel = $("#pmSizeSelect");
    sizeSel.innerHTML = product.sizes.map((s, idx) =>
      `<option value="${idx}">${escapeHtml(s.label)} — ${formatMoney(s.price)}</option>`
    ).join("");

    const flavSel = $("#pmFlavorSelect");
    flavSel.innerHTML = product.flavors.map((f) =>
      `<option value="${escapeHtml(f)}">${escapeHtml(f)}</option>`
    ).join("");

    const updateModalPrice = () => {
      const chosen = product.sizes[Number(sizeSel.value)] || product.sizes[0];
      $("#pmPrice").textContent = formatMoney(chosen.price);
    };
    sizeSel.onchange = updateModalPrice;
    updateModalPrice();

    $("#pmOrderBtn").onclick = () => {
      const chosen = product.sizes[Number(sizeSel.value)] || product.sizes[0];
      closeAllModals();
      openOrderModal({
        title: product.name,
        size: chosen.label,
        flavor: flavSel.value,
        customization: "Signature Studio Styling",
        unitPrice: chosen.price
      });
    };

    openModal($("#productModal"));
  }

  function quickOrderProduct(productId) {
    const product = CFG.products.find((p) => p.id === productId);
    if (!product) return;
    const defaultSize = product.sizes[0];
    openOrderModal({
      title: product.name,
      size: defaultSize.label,
      flavor: product.flavors[0],
      customization: "Signature Studio Styling",
      unitPrice: defaultSize.price
    });
  }

  /* ------------------------------------------------------------
     5. Build Your Dream Cake Interactive Builder + Live SVG Preview
  ------------------------------------------------------------ */
  function initCakeBuilder() {
    const B = CFG.builder;

    const fillSelect = (id, list, getLabel) => {
      $(id).innerHTML = list.map((item) =>
        `<option value="${escapeHtml(item.id)}">${escapeHtml(getLabel(item))}</option>`
      ).join("");
    };

    fillSelect("#bOccasion", B.occasions, (o) => o.label);
    fillSelect("#bSize", B.sizes, (s) => `${s.label} — Base ${formatMoney(s.basePrice)}`);
    fillSelect("#bFlavor", B.flavors, (f) => f.price ? `${f.label} (+${formatMoney(f.price)})` : f.label);
    fillSelect("#bFilling", B.fillings, (f) => f.price ? `${f.label} (+${formatMoney(f.price)})` : f.label);
    fillSelect("#bFrosting", B.frostings, (f) => f.price ? `${f.label} (+${formatMoney(f.price)})` : f.label);
    fillSelect("#bDecor", B.decorations, (d) => d.price ? `${d.label} (+${formatMoney(d.price)})` : d.label);
    fillSelect("#bTopper", B.toppers, (t) => t.price ? `${t.label} (+${formatMoney(t.price)})` : t.label);

    // Tiers Radio Buttons
    $("#bTiersGroup").innerHTML = B.tiers.map((t) => `
      <button type="button" class="tier-option ${t.id === state.builder.tiers ? "active" : ""}" data-tier-val="${t.id}" role="radio" aria-checked="${t.id === state.builder.tiers}">
        ${escapeHtml(t.label)}
      </button>
    `).join("");

    $$("[data-tier-val]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.builder.tiers = btn.getAttribute("data-tier-val");
        $$("[data-tier-val]").forEach((b) => {
          const active = b === btn;
          b.classList.toggle("active", active);
          b.setAttribute("aria-checked", String(active));
        });
        updateBuilderPreview();
      });
    });

    // Color Swatches
    $("#bColorGroup").innerHTML = B.colors.map((c) => `
      <button type="button" class="swatch-btn ${c.id === state.builder.color ? "active" : ""}" data-color-val="${escapeHtml(c.id)}" role="radio" aria-checked="${c.id === state.builder.color}">
        <span class="swatch-dot" style="background:${c.hex}"></span>
        <span>${escapeHtml(c.id)}</span>
      </button>
    `).join("");

    $$("[data-color-val]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.builder.color = btn.getAttribute("data-color-val");
        $$("[data-color-val]").forEach((b) => {
          const active = b === btn;
          b.classList.toggle("active", active);
          b.setAttribute("aria-checked", String(active));
        });
        updateBuilderPreview();
      });
    });

    // Bind Inputs
    const bindings = [
      ["#bOccasion", "occasion"],
      ["#bSize", "size"],
      ["#bFlavor", "flavor"],
      ["#bFilling", "filling"],
      ["#bFrosting", "frosting"],
      ["#bDecor", "decor"],
      ["#bTopper", "topper"],
      ["#bMessage", "message"],
      ["#bDate", "deliveryDate"],
      ["#bNotes", "notes"]
    ];

    bindings.forEach(([sel, key]) => {
      $(sel).addEventListener("input", (e) => {
        state.builder[key] = e.target.value;
        updateBuilderPreview();
      });
      $(sel).addEventListener("change", (e) => {
        state.builder[key] = e.target.value;
        updateBuilderPreview();
      });
    });

    // Stepper Navigation
    const setBuilderStep = (stepNum) => {
      $$(".step-pill").forEach((p) => p.classList.toggle("active", Number(p.getAttribute("data-builder-step")) === stepNum));
      $$(".builder-pane").forEach((pane) => pane.classList.toggle("active", Number(pane.getAttribute("data-pane")) === stepNum));
    };

    $$("[data-builder-step]").forEach((btn) => {
      btn.addEventListener("click", () => setBuilderStep(Number(btn.getAttribute("data-builder-step"))));
    });
    $$("[data-next-step]").forEach((btn) => {
      btn.addEventListener("click", () => setBuilderStep(Number(btn.getAttribute("data-next-step"))));
    });

    // Min date today + 2 days
    const minDate = new Date();
    minDate.setDate(minDate.getDate() + 2);
    const minIso = minDate.toISOString().split("T")[0];
    $("#bDate").min = minIso;
    $("#oDate").min = minIso;

    // Final Create CTA
    const triggerCustomOrder = () => {
      const calc = calculateBuilderState();
      openOrderModal({
        title: `Custom ${state.builder.tiers}-Tier ${calc.occasion.label} Cake`,
        size: `${calc.size.label} (${calc.tier.label})`,
        flavor: `${calc.flavor.label} + ${calc.filling.label}`,
        customization: `${calc.frosting.label}, ${calc.color.id}, ${calc.decor.label}, Topper: ${calc.topper.label}${state.builder.message ? `, Plaque: "${state.builder.message}"` : ""}`,
        unitPrice: calc.total,
        presetDate: state.builder.deliveryDate,
        presetNotes: state.builder.notes
      });
    };

    $("#createMyCakeBtn").addEventListener("click", triggerCustomOrder);
    $("#builderFinishInlineBtn").addEventListener("click", triggerCustomOrder);

    updateBuilderPreview();
  }

  function calculateBuilderState() {
    const B = CFG.builder;
    const occasion = B.occasions.find((x) => x.id === state.builder.occasion) || B.occasions[0];
    const size = B.sizes.find((x) => x.id === state.builder.size) || B.sizes[0];
    const tier = B.tiers.find((x) => x.id === state.builder.tiers) || B.tiers[0];
    const flavor = B.flavors.find((x) => x.id === state.builder.flavor) || B.flavors[0];
    const filling = B.fillings.find((x) => x.id === state.builder.filling) || B.fillings[0];
    const frosting = B.frostings.find((x) => x.id === state.builder.frosting) || B.frostings[0];
    const color = B.colors.find((x) => x.id === state.builder.color) || B.colors[0];
    const decor = B.decorations.find((x) => x.id === state.builder.decor) || B.decorations[0];
    const topper = B.toppers.find((x) => x.id === state.builder.topper) || B.toppers[0];

    const tierBase = size.basePrice * tier.multiplier;
    const extras = occasion.price + flavor.price + filling.price + frosting.price + decor.price + topper.price;
    const total = Math.round((tierBase + extras) / 5) * 5;

    const baseServingsMap = { "6-inch": 14, "8-inch": 24, "10-inch": 36 };
    const approxGuests = Math.round((baseServingsMap[size.id] || 14) * tier.multiplier);

    return { occasion, size, tier, flavor, filling, frosting, color, decor, topper, total, approxGuests };
  }

  function renderCakeSvgMockup(calc) {
    const tierCount = Number(calc.tier.id);
    const fill = calc.color.hex;
    const rim = calc.color.rim;
    const isDrip = calc.decor.id.includes("Drip");
    const isGold = calc.decor.id.includes("Gold");
    const isFloral = calc.decor.id.includes("Floral") || calc.decor.id.includes("Sugar");
    const isLambeth = calc.decor.id.includes("Lambeth");

    const widths = [156, 120, 88, 62];
    const heights = [48, 42, 36, 32];
    let currentY = 178;
    let tiersSvg = "";

    for (let i = 0; i < tierCount; i++) {
      const w = widths[i];
      const h = heights[i];
      const x = 130 - w / 2;
      const y = currentY - h;

      tiersSvg += `
        <g>
          <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${fill}" stroke="${rim}" stroke-width="1.6"/>
          <ellipse cx="130" cy="${y + 2}" rx="${w / 2}" ry="5" fill="${fill}" stroke="${rim}" stroke-width="1.1"/>
          ${isDrip ? `<path d="M${x + 6} ${y + 3} Q${x + 14} ${y + 22} ${x + 22} ${y + 6} Q${x + 34} ${y + 28} ${x + 44} ${y + 7} Q${x + 58} ${y + 24} ${x + 70} ${y + 6} Q${x + w - 24} ${y + 25} ${x + w - 6} ${y + 5}" fill="#3A2319" opacity="0.9"/>` : ""}
          ${isLambeth ? `<path d="M${x + 4} ${y + h - 8} Q${x + w * 0.25} ${y + h + 2} ${x + w * 0.5} ${y + h - 8} Q${x + w * 0.75} ${y + h + 2} ${x + w - 4} ${y + h - 8}" fill="none" stroke="${rim}" stroke-width="2" stroke-dasharray="3 2"/>` : ""}
          ${isGold ? `<path d="M${x + 14} ${y + 12} L${x + 24} ${y + 18} L${x + 18} ${y + 26} Z" fill="#C8A262" opacity="0.85"/><circle cx="${x + w - 20}" cy="${y + 16}" r="3" fill="#C8A262"/>` : ""}
          ${isFloral ? `<circle cx="${x + 14}" cy="${y + h - 6}" r="6" fill="#E6A4A0"/><circle cx="${x + 22}" cy="${y + h - 3}" r="4.5" fill="#F4C7C3"/><circle cx="${x + 8}" cy="${y + h - 2}" r="3.5" fill="#89A888"/>` : ""}
        </g>
      `;
      currentY = y;
    }

    // Topper
    let topperSvg = "";
    const topY = currentY;
    if (calc.topper.id !== "None") {
      if (calc.topper.id.includes("Floral")) {
        topperSvg = `<g><circle cx="120" cy="${topY - 6}" r="7" fill="#E6A4A0"/><circle cx="132" cy="${topY - 9}" r="8" fill="#F2D7D5"/><circle cx="143" cy="${topY - 5}" r="6" fill="#9EB39D"/></g>`;
      } else {
        topperSvg = `<g><line x1="130" y1="${topY}" x2="130" y2="${topY - 22}" stroke="#C59B51" stroke-width="2"/><circle cx="130" cy="${topY - 27}" r="11" fill="none" stroke="#C59B51" stroke-width="2"/><text x="130" y="${topY - 23}" text-anchor="middle" font-size="9" fill="#B68A45" font-family="serif">★</text></g>`;
      }
    }

    return `
      <svg viewBox="0 0 260 220" width="260" height="220" role="img" aria-label="Visual mockup of your ${tierCount}-tier ${calc.color.id} custom cake">
        <!-- Cake Pedestal -->
        <ellipse cx="130" cy="182" rx="96" ry="9" fill="#E8DFD1" stroke="#C59B51" stroke-width="1.3"/>
        <rect x="118" y="189" width="24" height="16" fill="#DDD1BF"/>
        <ellipse cx="130" cy="207" rx="44" ry="6" fill="#D5C6B0"/>
        ${tiersSvg}
        ${topperSvg}
      </svg>
    `;
  }

  function updateBuilderPreview() {
    const calc = calculateBuilderState();
    $("#previewOccasionTag").textContent = calc.occasion.label;
    $("#previewPrice").textContent = formatMoney(calc.total);
    $("#previewServings").textContent = `Serves approx. ${calc.approxGuests - 4}–${calc.approxGuests + 4} guests`;
    $("#previewMessageDisplay").textContent = state.builder.message.trim() || "No plaque text";
    $("#cakeVisualPreview").innerHTML = renderCakeSvgMockup(calc);

    $("#previewSummaryList").innerHTML = `
      <li><strong>Structure:</strong> ${escapeHtml(calc.size.label.split(" (")[0])} &bull; ${escapeHtml(calc.tier.label)}</li>
      <li><strong>Inside:</strong> ${escapeHtml(calc.flavor.label)} + ${escapeHtml(calc.filling.label)}</li>
      <li><strong>Finish:</strong> ${escapeHtml(calc.frosting.label)} (${escapeHtml(calc.color.id)})</li>
      <li><strong>Artistry:</strong> ${escapeHtml(calc.decor.label)} &bull; Topper: ${escapeHtml(calc.topper.label)}</li>
    `;
  }

  /* ------------------------------------------------------------
     6. Find Your Perfect Cake — Interactive Quiz
  ------------------------------------------------------------ */
  const QUIZ_QUESTIONS = [
    {
      key: "occasion",
      question: "What are you celebrating?",
      options: [
        { label: "🎂 Birthday Party", val: "birthday" },
        { label: "💍 Wedding / Reception", val: "wedding" },
        { label: "❤️ Anniversary / Romantic", val: "anniversary" },
        { label: "🎁 Gifting / Corporate / Shower", val: "celebration" }
      ]
    },
    {
      key: "guests",
      question: "How many guests are you serving?",
      options: [
        { label: "Intimate (8–16 guests)", val: "small" },
        { label: "Classic Party (18–35 guests)", val: "medium" },
        { label: "Grand Event (45–100+ guests)", val: "large" },
        { label: "Individual Treat Boxes", val: "boxes" }
      ]
    },
    {
      key: "style",
      question: "Which aesthetic makes your heart flutter?",
      options: [
        { label: "Romantic Florals & Gold Leaf", val: "floral" },
        { label: "Vintage Lambeth Ruffle Piping", val: "lambeth" },
        { label: "Rich Moody Chocolate Drip", val: "drip" },
        { label: "Soft Pastel & Whimsical", val: "pastel" }
      ]
    },
    {
      key: "flavor",
      question: "Which flavour profile do you crave?",
      options: [
        { label: "Madagascar Vanilla & Berry", val: "vanilla" },
        { label: "Deep 70% Belgian Chocolate", val: "chocolate" },
        { label: "Red Velvet & Cream Cheese", val: "velvet" },
        { label: "Bright Citrus / Champagne", val: "citrus" }
      ]
    },
    {
      key: "budget",
      question: "What is your approximate cake budget?",
      options: [
        { label: "Under $140", val: "low" },
        { label: "$140 – $280", val: "mid" },
        { label: "$280 – $600+", val: "high" },
        { label: "Flexible for Dream Design", val: "flex" }
      ]
    },
    {
      key: "theme",
      question: "What colour palette matches your table?",
      options: [
        { label: "Warm Ivory & Champagne Gold", val: "ivory" },
        { label: "Blush Pink & Dusty Lavender", val: "blush" },
        { label: "Rich Espresso & Cocoa", val: "cocoa" },
        { label: "Custom Event Color Match", val: "custom" }
      ]
    }
  ];

  function renderQuiz() {
    const area = $("#quizArea");
    const step = state.quiz.step;
    const progress = $("#quizProgressFill");
    const counter = $("#quizStepCounter");

    if (step >= QUIZ_QUESTIONS.length) {
      progress.style.width = "100%";
      counter.textContent = "Your Personalized Recommendations";
      renderQuizResult(area);
      return;
    }

    const q = QUIZ_QUESTIONS[step];
    progress.style.width = `${((step + 1) / QUIZ_QUESTIONS.length) * 100}%`;
    counter.textContent = `Question ${step + 1} of ${QUIZ_QUESTIONS.length}`;

    area.innerHTML = `
      <h3 class="quiz-question-title">${escapeHtml(q.question)}</h3>
      <div class="quiz-options-grid">
        ${q.options.map((opt) => `
          <button type="button" class="quiz-opt-btn" data-quiz-val="${escapeHtml(opt.val)}">${escapeHtml(opt.label)}</button>
        `).join("")}
      </div>
      ${step > 0 ? `<div style="margin-top:16px"><button type="button" class="btn btn-ghost btn-sm" id="quizBackBtn">&larr; Previous Question</button></div>` : ""}
    `;

    $$("[data-quiz-val]", area).forEach((btn) => {
      btn.addEventListener("click", () => {
        state.quiz.answers[q.key] = btn.getAttribute("data-quiz-val");
        state.quiz.step += 1;
        renderQuiz();
      });
    });

    const backBtn = $("#quizBackBtn");
    if (backBtn) {
      backBtn.addEventListener("click", () => {
        state.quiz.step = Math.max(0, state.quiz.step - 1);
        renderQuiz();
      });
    }
  }

  function renderQuizResult(area) {
    const a = state.quiz.answers;
    // Score products based on answers
    const scored = CFG.products.map((p) => {
      let score = 0;
      if (p.occasions.includes(a.occasion)) score += 4;
      if (a.guests === "boxes" && (p.category === "dessert-boxes" || p.category === "pastries-treats" || p.category === "drinks-parfaits")) score += 5;
      if (a.guests === "large" && p.startingPrice >= 280) score += 3;
      if (a.style === "lambeth" && p.id === "pastel-lambeth-birthday") score += 4;
      if (a.style === "drip" && p.id === "midnight-noir-ganache") score += 4;
      if (a.style === "floral" && p.id === "regal-botanical-wedding") score += 4;
      if (a.style === "pastel" && p.id === "pastel-lambeth-birthday") score += 3;
      if (a.flavor === "chocolate" && p.flavors.some((f) => f.toLowerCase().includes("chocolate"))) score += 3;
      if (a.flavor === "velvet" && p.flavors.some((f) => f.toLowerCase().includes("velvet"))) score += 3;
      if (a.flavor === "citrus" && p.flavors.some((f) => f.toLowerCase().includes("lemon") || f.toLowerCase().includes("champagne"))) score += 3;
      if (a.budget === "low" && p.startingPrice <= 145) score += 2;
      if (a.budget === "mid" && p.startingPrice >= 130 && p.startingPrice <= 290) score += 2;
      return { product: p, score };
    }).sort((x, y) => y.score - x.score);

    const best = scored[0].product;
    area.innerHTML = `
      <div class="quiz-result-card">
        <img src="${best.image}" alt="${escapeHtml(best.alt)}" />
        <div>
          <span class="eyebrow">Best Match For You</span>
          <h3>${escapeHtml(best.name)}</h3>
          <p style="font-size:0.92rem; margin-bottom:10px;">
            Curated for your <strong>${escapeHtml(a.occasion || "celebration")}</strong> with flavors matching your palate. ${escapeHtml(best.shortDesc)}
          </p>
          <p style="font-weight:700; margin-bottom:14px;">Starting from ${formatMoney(best.startingPrice)}</p>
          <div style="display:flex; flex-wrap:wrap; gap:10px;">
            <button type="button" class="btn btn-primary btn-sm" id="quizOrderBtn">Order This Cake</button>
            <button type="button" class="btn btn-outline btn-sm" id="quizRetakeBtn">Retake Quiz</button>
          </div>
        </div>
      </div>
    `;

    $("#quizOrderBtn").addEventListener("click", () => quickOrderProduct(best.id));
    $("#quizRetakeBtn").addEventListener("click", () => {
      state.quiz.step = 0;
      state.quiz.answers = {};
      renderQuiz();
    });
  }

  /* ------------------------------------------------------------
     7. Offers, Gallery & Lightbox, Testimonials, Delivery
  ------------------------------------------------------------ */
  function renderOffers() {
    $("#offersGrid").innerHTML = CFG.offers.map((offer) => `
      <article class="offer-card reveal">
        <span class="eyebrow">${escapeHtml(offer.tag)}</span>
        <h3>${escapeHtml(offer.title)}</h3>
        <p>${escapeHtml(offer.desc)}</p>
        <div class="offer-highlight">${escapeHtml(offer.highlight)}</div>
        <button type="button" class="btn btn-outline btn-sm" data-offer-product="${offer.presetProduct}">${escapeHtml(offer.ctaLabel)}</button>
      </article>
    `).join("");

    $$("[data-offer-product]").forEach((btn) => {
      btn.addEventListener("click", () => openProductModal(btn.getAttribute("data-offer-product")));
    });
  }

  function renderGallery() {
    const items = state.activeGalleryCat === "all"
      ? CFG.gallery
      : CFG.gallery.filter((g) => g.category === state.activeGalleryCat);
    state.lightboxItems = items;

    const grid = $("#galleryGrid");
    grid.innerHTML = items.map((g, idx) => `
      <button type="button" class="gallery-item" data-lb-index="${idx}" aria-label="View larger photo: ${escapeHtml(g.caption)}">
        <img src="${g.src}" alt="${escapeHtml(g.alt)}" loading="lazy" />
        <span class="gallery-caption-overlay">${escapeHtml(g.caption)}</span>
      </button>
    `).join("");

    $$("[data-lb-index]", grid).forEach((btn) => {
      btn.addEventListener("click", () => openLightbox(Number(btn.getAttribute("data-lb-index"))));
    });
  }

  function initGalleryFilters() {
    $$("[data-gallery-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeGalleryCat = btn.getAttribute("data-gallery-cat");
        $$("[data-gallery-cat]").forEach((b) => b.classList.toggle("active", b === btn));
        renderGallery();
      });
    });

    $("#lbPrev").addEventListener("click", () => stepLightbox(-1));
    $("#lbNext").addEventListener("click", () => stepLightbox(1));
  }

  function openLightbox(idx) {
    state.lightboxIndex = idx;
    updateLightboxContent();
    openModal($("#lightboxModal"));
  }

  function stepLightbox(delta) {
    const len = state.lightboxItems.length;
    if (!len) return;
    state.lightboxIndex = (state.lightboxIndex + delta + len) % len;
    updateLightboxContent();
  }

  function updateLightboxContent() {
    const item = state.lightboxItems[state.lightboxIndex];
    if (!item) return;
    $("#lbImage").src = item.src;
    $("#lbImage").alt = item.alt;
    $("#lbCaption").textContent = item.caption;
  }

  function renderTestimonials() {
    const grid = $("#testimonialsGrid");
    const total = CFG.testimonials.length;
    const first = CFG.testimonials[state.testimonialIndex % total];
    const second = CFG.testimonials[(state.testimonialIndex + 1) % total];
    const pair = [first, second];

    grid.innerHTML = pair.map((t) => `
      <article class="testimonial-card">
        <div class="t-stars" aria-label="${t.rating} out of 5 stars">${"★".repeat(t.rating)}</div>
        <p class="t-quote">“${escapeHtml(t.quote)}”</p>
        <div class="t-author">
          <div class="t-avatar" aria-hidden="true">${escapeHtml(t.initials)}</div>
          <div>
            <strong>${escapeHtml(t.name)}</strong>
            <span>${escapeHtml(t.occasion)}</span>
          </div>
        </div>
      </article>
    `).join("");
  }

  function initTestimonialsControls() {
    $("#prevTestimonialBtn").addEventListener("click", () => {
      state.testimonialIndex = (state.testimonialIndex - 1 + CFG.testimonials.length) % CFG.testimonials.length;
      renderTestimonials();
    });
    $("#nextTestimonialBtn").addEventListener("click", () => {
      state.testimonialIndex = (state.testimonialIndex + 1) % CFG.testimonials.length;
      renderTestimonials();
    });
  }

  function renderDeliveryAndHours() {
    $("#deliveryGrid").innerHTML = CFG.deliveryInfo.map((d) => `
      <article class="delivery-card reveal">
        <div class="delivery-icon" aria-hidden="true">${d.icon}</div>
        <h3>${escapeHtml(d.title)}</h3>
        <p style="font-size:0.92rem; margin-bottom:0;">${escapeHtml(d.text)}</p>
      </article>
    `).join("");

    $("#openingHoursList").innerHTML = CFG.openingHours.map((h) =>
      `<li><strong>${escapeHtml(h.days)}:</strong> ${escapeHtml(h.hours)}</li>`
    ).join("");
  }

  /* ------------------------------------------------------------
     8. Unified Order Checkout & WhatsApp Integration
  ------------------------------------------------------------ */
  function openOrderModal(orderData) {
    if (orderData) state.currentOrderItem = orderData;
    const item = state.currentOrderItem;

    const drawer = $("#mobileDrawer");
    if (drawer && drawer.classList.contains("open")) {
      drawer.classList.remove("open");
      drawer.setAttribute("aria-hidden", "true");
      $("#hamburgerBtn").setAttribute("aria-expanded", "false");
    }

    const switcherOptions = CFG.products.map((p) =>
      `<option value="${escapeHtml(p.id)}" ${p.name === item.title ? "selected" : ""}>${escapeHtml(p.name)} (From ${formatMoney(p.startingPrice)})</option>`
    ).join("");

    $("#orderSummaryBox").innerHTML = `
      <div class="field-group" style="margin-bottom:12px;">
        <label for="oQuickProductSwitch">Switch Creation (Optional)</label>
        <select id="oQuickProductSwitch">
          <option value="__current">${escapeHtml(item.title)} — ${formatMoney(item.unitPrice)}</option>
          ${switcherOptions}
        </select>
      </div>
      <strong>Selected Creation:</strong> ${escapeHtml(item.title)}<br/>
      <strong>Size / Servings:</strong> ${escapeHtml(item.size)}<br/>
      <strong>Flavour:</strong> ${escapeHtml(item.flavor)}<br/>
      <strong>Styling:</strong> ${escapeHtml(item.customization)}<br/>
      <strong>Estimated Unit Price:</strong> ${formatMoney(item.unitPrice)}
    `;

    const quickSwitch = $("#oQuickProductSwitch");
    if (quickSwitch) {
      quickSwitch.addEventListener("change", (e) => {
        const chosen = CFG.products.find((p) => p.id === e.target.value);
        if (chosen) {
          openOrderModal({
            title: chosen.name,
            size: chosen.sizes[0].label,
            flavor: chosen.flavors[0],
            customization: "Signature Studio Styling",
            unitPrice: chosen.sizes[0].price
          });
        }
      });
    }

    if (item.presetDate) $("#oDate").value = item.presetDate;
    if (item.presetNotes) $("#oNotes").value = item.presetNotes;
    $("#orderFeedback").textContent = "";

    openModal($("#orderModal"));
  }

  function initOrderModal() {
    $$("[data-open-order]").forEach((btn) => {
      btn.addEventListener("click", () => openOrderModal());
    });

    $("#oFulfillment").addEventListener("change", (e) => {
      const isPickup = e.target.value.includes("Pickup");
      $("#oAddressWrap").classList.toggle("hidden", isPickup);
    });

    const buildWhatsappMessage = () => {
      const item = state.currentOrderItem;
      const name = $("#oName").value.trim() || "Guest";
      const phone = $("#oPhone").value.trim() || "Not provided";
      const qty = Math.max(1, Number($("#oQty").value) || 1);
      const fulfillment = $("#oFulfillment").value;
      const date = $("#oDate").value || "To be confirmed";
      const address = $("#oAddress").value.trim();
      const notes = $("#oNotes").value.trim();

      const estTotal = item.unitPrice * qty;
      const lines = [
        `Hello ${CFG.brandName} Studio! I would like to place a cake order:`,
        ``,
        `*Cake:* ${item.title}`,
        `*Size:* ${item.size}`,
        `*Flavour:* ${item.flavor}`,
        `*Customization:* ${item.customization}`,
        `*Quantity:* ${qty}`,
        `*Estimated Subtotal:* ${formatMoney(estTotal)}`,
        `*Fulfillment:* ${fulfillment}`,
        `*Event / Delivery Date:* ${date}`,
        address && !fulfillment.includes("Pickup") ? `*Address / Venue:* ${address}` : null,
        notes ? `*Additional Notes:* ${notes}` : null,
        ``,
        `*Client Name:* ${name}`,
        `*Contact Phone:* ${phone}`
      ].filter(Boolean);

      return `https://wa.me/${CFG.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
    };

    $("#sendWhatsappOrderBtn").addEventListener("click", () => {
      const name = $("#oName").value.trim();
      const date = $("#oDate").value;
      const fb = $("#orderFeedback");
      if (!name || !date) {
        fb.className = "form-feedback error";
        fb.textContent = "Please enter your name and preferred event date before launching WhatsApp.";
        return;
      }
      fb.className = "form-feedback";
      fb.textContent = "Opening WhatsApp with your complete cake specification...";
      window.open(buildWhatsappMessage(), "_blank", "noopener,noreferrer");
    });

    $("#orderCheckoutForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#oName").value.trim();
      const phone = $("#oPhone").value.trim();
      const date = $("#oDate").value;
      const fb = $("#orderFeedback");

      if (!name || !phone || !date) {
        fb.className = "form-feedback error";
        fb.textContent = "Please complete your name, phone number, and event date.";
        return;
      }

      fb.className = "form-feedback";
      fb.textContent = `Thank you, ${name}! Your studio order request for "${state.currentOrderItem.title}" on ${date} is ready. For instant priority confirmation, click "Order via WhatsApp" above (connect a backend order API/webhook here for automated database checkout).`;
    });
  }

  /* ------------------------------------------------------------
     9. Newsletter, Contact & Legal Modals
  ------------------------------------------------------------ */
  function initFormsAndLegal() {
    $("#newsletterForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const email = $("#newsletterEmail").value.trim();
      const fb = $("#newsletterFeedback");
      if (!email || !email.includes("@")) {
        fb.className = "form-feedback error";
        fb.textContent = "Please enter a valid email address.";
        return;
      }
      fb.className = "form-feedback";
      fb.textContent = "Welcome to our studio list! You'll receive seasonal menu previews soon.";
      $("#newsletterEmail").value = "";
    });

    $("#contactForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#cName").value.trim();
      const email = $("#cEmail").value.trim();
      const msg = $("#cMessage").value.trim();
      const fb = $("#contactFeedback");

      if (!name || !email.includes("@") || !msg) {
        fb.className = "form-feedback error";
        fb.textContent = "Please fill in your name, a valid email, and your cake inquiry details.";
        return;
      }
      fb.className = "form-feedback";
      fb.textContent = `Thank you, ${name}! Your message has been prepared for ${CFG.brandName}. Connect your preferred email endpoint (e.g., Formspree/API) or message us directly on WhatsApp for immediate studio response.`;
      e.target.reset();
    });

    $$("[data-legal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const type = btn.getAttribute("data-legal");
        const title = $("#legalTitle");
        const body = $("#legalBody");
        if (type === "privacy") {
          title.textContent = "Privacy Policy";
          body.innerHTML = `
            <p>${escapeHtml(CFG.brandFullName)} collects customer contact details, delivery addresses, and dietary preferences solely to design, bake, and deliver your custom orders.</p>
            <p>We never sell or share your personal information with third-party marketers. Inquiries submitted via WhatsApp or email are handled confidentially by our studio team.</p>
          `;
        } else {
          title.textContent = "Terms & Conditions";
          body.innerHTML = `
            <p><strong>Retainers &amp; Booking:</strong> Custom celebration and wedding cake dates are reserved upon studio confirmation and a 50% retainer.</p>
            <p><strong>Lead Times &amp; Allergens:</strong> Please notify us of any allergies at booking. While we offer gluten-friendly, eggless, and vegan options, our studio handles wheat, dairy, eggs, and tree nuts.</p>
            <p><strong>Delivery &amp; Care:</strong> Cakes should remain refrigerated until 1–2 hours before serving and kept out of direct sunlight.</p>
          `;
        }
        openModal($("#legalModal"));
      });
    });

    $("#copyrightYear").textContent = new Date().getFullYear();
  }

  /* ------------------------------------------------------------
     10. Modal Helpers & Scroll Reveal
  ------------------------------------------------------------ */
  function openModal(backdrop) {
    backdrop.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeAllModals() {
    $$(".modal-backdrop").forEach((m) => { m.hidden = true; });
    document.body.style.overflow = "";
  }

  function initModals() {
    $$("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", closeAllModals);
    });
    $$(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeAllModals();
      });
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeAllModals();
      if (!$("#lightboxModal").hidden) {
        if (e.key === "ArrowLeft") stepLightbox(-1);
        if (e.key === "ArrowRight") stepLightbox(1);
      }
    });
  }

  function initScrollReveal() {
    const items = $$(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("in-view"));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    items.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------
     Bootstrap Application
  ------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    initNavigation();
    renderOccasions();
    renderCategoryTabs();
    renderProducts();
    initMenuFilters();
    initCakeBuilder();
    renderQuiz();
    renderOffers();
    renderGallery();
    initGalleryFilters();
    renderTestimonials();
    initTestimonialsControls();
    renderDeliveryAndHours();
    initOrderModal();
    initFormsAndLegal();
    initModals();
    initScrollReveal();
  });
})();
