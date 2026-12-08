/**
 * ============================================================================
 * FILE: js/script.js
 * PURPOSE: 50-Poem + 10-Summary Matrix Automation Engine for The World Tinai Kappiyam.
 * ARCHITECTURE:
 *   5 Uripporuls × 2 Porul Dimensions (A: Muthal Porul, B: Karupporul)
 *   × [5 Tinai Landscapes + 1 Pillar Closing Summary] = 50 Poems + 10 Summaries.
 * FUTURE UPDATES:
 *   Append P-11..P-50 to POEMS_DATA and "2A".."5B" to SUMMARIES_DATA in data/datas.js —
 *   every counter, tab, dropdown, Blueprint card, Scholar audit & Summary unlocks automatically!
 * ============================================================================
 */

(function () {
  "use strict";

  /* --------------------------------------------------------------------------
     1. MASTER MATRIX SCHEMA (5 URIPPORULS × 2 PORULS × 5 TINAIS)
     PURPOSE: Single source of truth for all 50 poem slots & 10 summary keys.
     -------------------------------------------------------------------------- */
  const MATRIX_SCHEMA = {
    uripporuls: [
      {
        index: 0,
        key: "punarthal",
        code: "01",
        tamil: "புணர்தல்",
        eng: "Punarthal",
        theme: "Union",
        desc: "Harmony, Alignment, Symbiosis & Co-creation"
      },
      {
        index: 1,
        key: "iruthal",
        code: "02",
        tamil: "இருத்தல்",
        eng: "Iruthal",
        theme: "Waiting",
        desc: "Steadfastness, Dormancy, Trust in Cycles & Continuity"
      },
      {
        index: 2,
        key: "oodal",
        code: "03",
        tamil: "ஊடல்",
        eng: "Oodal",
        theme: "Quarrel",
        desc: "Creative Friction, Self-Restraint & Ethical Accountability"
      },
{
        index: 3,
        key: "pirithal",
        code: "04",
        tamil: "பிரிதல்",
        eng: "Pirithal",
        theme: "Separation",
        desc: "Loss of Greenery, Soil Degradation, Monsoon Shifts & Biodiversity Drift"
      },
      {
        index: 4,
        key: "irangal",
        code: "05",
        tamil: "இரங்கல்",
        eng: "Irangal",
        theme: "Yearning / Lament",
        desc: "Humility Before Vastness, Empathy & Moral Conscience"
      }
    ],
    poruls: [
      {
        index: 0,
        key: "muthal",
        code: "A",
        tamil: "முதற்பொருள்",
        eng: "Muthal Porul",
        desc: "Land, Season & Time"
      },
      {
        index: 1,
        key: "karupporul",
        code: "B",
        tamil: "கருப்பொருள்",
        eng: "Karupporul",
        desc: "Natural & Living Elements"
      }
    ],
    tinais: [
      { index: 0, key: "kurinji",  tamil: "குறிஞ்சி", eng: "Kurinji",  biome: "Mountains" },
      { index: 1, key: "mullai",   tamil: "முல்லை",  eng: "Mullai",   biome: "Forests" },
      { index: 2, key: "marutham", tamil: "மருதம்",  eng: "Marutham", biome: "Agricultural Plains" },
      { index: 3, key: "neithal",  tamil: "நெய்தல்", eng: "Neithal",  biome: "Seashore & Coast" },
      { index: 4, key: "palai",    tamil: "பாலை",    eng: "Palai",    biome: "Arid Drylands" }
    ]
  };

  /* --------------------------------------------------------------------------
     2. INDEX POEMS (1..50) & PILLAR SUMMARIES (1A..5B) FROM data/datas.js
     PURPOSE: Safely reads POEMS_DATA and SUMMARIES_DATA without breaking if empty.
     -------------------------------------------------------------------------- */
  const summariesMap = typeof SUMMARIES_DATA !== "undefined" ? SUMMARIES_DATA : {};
  const poemBySlot = {};
  const craftedSlots = [];

  function calcSlot(uIdx, pIdx, tIdx) {
    return uIdx * 10 + pIdx * 5 + tIdx + 1;
  }

  function formatSlotId(slotNum) {
    return `P-${String(slotNum).padStart(2, "0")}`;
  }

  function getSummaryKey(uIdx, pIdx) {
    return `${uIdx + 1}${MATRIX_SCHEMA.poruls[pIdx].code}`; // "1A", "1B", ..., "5B"
  }

  function decodeSlot(slotNum) {
    const zeroBased = slotNum - 1;
    return {
      uIdx: Math.floor(zeroBased / 10),
      pIdx: Math.floor((zeroBased % 10) / 5),
      tIdx: zeroBased % 5
    };
  }

  function resolvePoemSlot(poem, fallbackIdx) {
    if (poem.uripporulKey && poem.porulKey && poem.tinaiKey) {
      const u = MATRIX_SCHEMA.uripporuls.findIndex((x) => x.key === poem.uripporulKey);
      const p = MATRIX_SCHEMA.poruls.findIndex((x) => x.key === poem.porulKey);
      const t = MATRIX_SCHEMA.tinais.findIndex((x) => x.key === poem.tinaiKey);
      if (u >= 0 && p >= 0 && t >= 0) return calcSlot(u, p, t);
    }
    const numSource = String(poem.number || poem.id || "");
    const match = numSource.match(/(\d+)/);
    if (match) {
      const parsed = parseInt(match[1], 10);
      if (parsed >= 1 && parsed <= 50) return parsed;
    }
    return fallbackIdx + 1;
  }

  (typeof POEMS_DATA !== "undefined" ? POEMS_DATA : []).forEach((poem, idx) => {
    const slot = resolvePoemSlot(poem, idx);
    poemBySlot[slot] = poem;
    craftedSlots.push(slot);
  });
  craftedSlots.sort((a, b) => a - b);

  // Ordered list of crafted summary keys (1A, 1B, 2A, ..., 5B)
  const orderedSummaryKeys = [];
  for (let u = 0; u < 5; u++) {
    for (let p = 0; p < 2; p++) {
      const key = getSummaryKey(u, p);
      if (summariesMap[key]) orderedSummaryKeys.push(key);
    }
  }

  /* --------------------------------------------------------------------------
     3. APPLICATION STATE & SAFE HELPERS
     PURPOSE: activeT can be 0..4 (Tinai landscape) OR "summary" (6th Summary tab).
     -------------------------------------------------------------------------- */
  const initialSlot = craftedSlots.length ? craftedSlots[0] : 1;
  const initialCoords = decodeSlot(initialSlot);

  let activeU = initialCoords.uIdx; // 0..4 (Uripporul)
  let activeP = initialCoords.pIdx; // 0..1 (Porul Dimension)
  let activeT = initialCoords.tIdx; // 0..4 | "summary"
  let activeView = "reader";        // "reader" | "scholar"

  function setText(el, value) {
    if (el) el.textContent = value ?? "";
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* --------------------------------------------------------------------------
     4. DOM ELEMENT REFERENCES
     -------------------------------------------------------------------------- */
  const els = {
    // Header & Branding
    titleTamil: document.getElementById("siteTitleTamil"),
    titleEng: document.getElementById("siteTitleEng"),
    subtitle: document.getElementById("siteSubtitle"),

    // Live 50-Poem & 10-Summary Counter
    craftedCount: document.getElementById("craftedCount"),
    totalGoal: document.getElementById("totalGoal"),
    progressFill: document.getElementById("progressFill"),
    progressPercent: document.getElementById("progressPercent"),
    summaryCounterMeta: document.getElementById("summaryCounterMeta"),
    progressBarAria: document.getElementById("progressBarAria"),

    // 3-Tier Matrix Tabs & Sequential Controls
    uripporulTabs: document.getElementById("uripporulTabs"),
    porulTabs: document.getElementById("porulTabs"),
    tinaiTabs: document.getElementById("tinaiTabs"),
    poemSelect: document.getElementById("poemSelect"),
    prevBtn: document.getElementById("prevBtn"),
    nextBtn: document.getElementById("nextBtn"),

    // 3 Mutually Exclusive Main Containers (Crafted Poem | Forthcoming | Summary)
    poemShowcaseWrap: document.getElementById("poemShowcaseWrap"),
    upcomingCard: document.getElementById("upcomingCard"),
    upcomingSlotId: document.getElementById("upcomingSlotId"),
    upcomingTitle: document.getElementById("upcomingTitle"),
    upcomingMeta: document.getElementById("upcomingMeta"),
    upcomingDesc: document.getElementById("upcomingDesc"),
    backToCraftedBtn: document.getElementById("backToCraftedBtn"),
    summaryCard: document.getElementById("summaryCard"),

    // Summary Card Targets
    sumBadge: document.getElementById("sumBadge"),
    sumTitleTamil: document.getElementById("sumTitleTamil"),
    sumTitleEng: document.getElementById("sumTitleEng"),
    sumSubtitle: document.getElementById("sumSubtitle"),
    sumEndingSuite: document.getElementById("sumEndingSuite"),
    sumMilestone: document.getElementById("sumMilestone"),
    sumCompareBody: document.getElementById("sumCompareBody"),
    sumSnapContextHead: document.getElementById("sumSnapContextHead"),
    sumSnapshotBody: document.getElementById("sumSnapshotBody"),
    sumTamilBox: document.getElementById("sumTamilBox"),
    sumEngBox: document.getElementById("sumEngBox"),
    sumAxiomLabel: document.getElementById("sumAxiomLabel"),
    sumAxiomTamil: document.getElementById("sumAxiomTamil"),
    sumAxiomEng: document.getElementById("sumAxiomEng"),

    // Classification Stamp, Artwork & Dynamic Blueprint
    poemBadge: document.getElementById("poemBadge"),
    poemImg: document.getElementById("poemImg"),
    poemImgFallback: document.getElementById("poemImgFallback"),
    fallbackTamil: document.getElementById("fallbackTamil"),
    fallbackEng: document.getElementById("fallbackEng"),
    poemImgCaption: document.getElementById("poemImgCaption"),
    blueprintKicker: document.getElementById("blueprintKicker"),
    bpId: document.getElementById("bpId"),
    blueprintGrid: document.getElementById("blueprintGrid"),

    // 6-Line Poem Stage
    poemMeterTag: document.getElementById("poemMeterTag"),
    poemHeading: document.getElementById("poemHeading"),
    poemLines: document.getElementById("poemLines"),
    translitToggle: document.getElementById("translitToggle"),
    poemTranslit: document.getElementById("poemTranslit"),
    glossaryList: document.getElementById("glossaryList"),

    // View Switcher Tabs & Panels
    tabReader: document.getElementById("tabReader"),
    tabScholar: document.getElementById("tabScholar"),
    readerPanel: document.getElementById("readerPanel"),
    scholarPanel: document.getElementById("scholarPanel"),

    // Reader View Fields
    tamilExp: document.getElementById("tamilExp"),
    engExp: document.getElementById("engExp"),
    greenTakeaway: document.getElementById("greenTakeaway"),
    quoteTamil: document.getElementById("quoteTamil"),
    quoteEng: document.getElementById("quoteEng"),

    // Scholar View Fields
    scholarSectionTitle: document.getElementById("scholarSectionTitle"),
    scholarAuditTitle: document.getElementById("scholarAuditTitle"),
    scholarGrid: document.getElementById("scholarGrid"),
    scholarFootScanLines: document.getElementById("scholarFootScanLines"),
    scholarFootScanStatus: document.getElementById("scholarFootScanStatus"),
    scholarVerifyTitle: document.getElementById("scholarVerifyTitle"),
    scholarMuthalGrid: document.getElementById("scholarMuthalGrid"),
    scholarMuthalStatus: document.getElementById("scholarMuthalStatus"),

    // Drawer & Modal
    menuToggle: document.getElementById("menuToggle"),
    navDrawer: document.getElementById("navDrawer"),
    drawerClose: document.getElementById("drawerClose"),
    drawerBackdrop: document.getElementById("drawerBackdrop"),
    infoModal: document.getElementById("infoModal"),
    modalTitle: document.getElementById("modalTitle"),
    modalBody: document.getElementById("modalBody"),
    modalClose: document.getElementById("modalClose")
  };

  /* --------------------------------------------------------------------------
     5. INITIALIZE BRANDING, 50-POEM + 10-SUMMARY COUNTER & QUICK-JUMP DROPDOWN
     -------------------------------------------------------------------------- */
  function initBrandingAndCounter() {
    setText(els.titleTamil, SITE_CONFIG.titleTamil);
    setText(els.titleEng, SITE_CONFIG.titleEng);
    setText(els.subtitle, SITE_CONFIG.subtitle);
    if (SITE_CONFIG.meter) setText(els.poemMeterTag, SITE_CONFIG.meter);

    const crafted = craftedSlots.length;
    const goal = SITE_CONFIG.totalPoemsGoal || 50;
    const pct = Math.min(100, Math.round((crafted / goal) * 100));
    const sumCrafted = orderedSummaryKeys.length;
    const sumGoal = SITE_CONFIG.totalSummariesGoal || 10;

    setText(els.craftedCount, String(crafted).padStart(2, "0"));
    setText(els.totalGoal, goal);
    setText(els.progressPercent, `${pct}% Complete`);
    setText(
      els.summaryCounterMeta,
      `${String(sumCrafted).padStart(2, "0")}/${sumGoal} Pillar Summaries`
    );
    if (els.progressBarAria) els.progressBarAria.setAttribute("aria-valuenow", crafted);

    requestAnimationFrame(() => {
      if (els.progressFill) els.progressFill.style.width = `${pct}%`;
    });

    // Populate quick-jump dropdown grouped into Crafted Poems + Crafted Pillar Summaries
    if (els.poemSelect) {
      els.poemSelect.innerHTML = "";

      if (craftedSlots.length) {
        const poemGroup = document.createElement("optgroup");
        poemGroup.label = `Crafted Poems (${craftedSlots.length}/50)`;
        craftedSlots.forEach((slot) => {
          const poem = poemBySlot[slot];
          const option = document.createElement("option");
          option.value = `slot:${slot}`;
          option.textContent = `${poem.id || formatSlotId(slot)} · ${poem.tinaiEng}`;
          poemGroup.appendChild(option);
        });
        els.poemSelect.appendChild(poemGroup);
      }

      if (orderedSummaryKeys.length) {
        const sumGroup = document.createElement("optgroup");
        sumGroup.label = `Pillar Closing Summaries (${orderedSummaryKeys.length}/10)`;
        orderedSummaryKeys.forEach((key) => {
          const sObj = summariesMap[key];
          const option = document.createElement("option");
          option.value = `sum:${key}`;
          option.textContent = `Summary ${key} · ${sObj.poemRange}`;
          sumGroup.appendChild(option);
        });
        els.poemSelect.appendChild(sumGroup);
      }
    }
  }

  /* --------------------------------------------------------------------------
     6. RENDER 3-TIER MATRIX TABS (INCLUDING 6TH PILLAR SUMMARY TAB IN STEP 3)
     -------------------------------------------------------------------------- */
  function countCraftedInUripporul(uIdx) {
    let n = 0;
    for (let s = uIdx * 10 + 1; s <= uIdx * 10 + 10; s++) {
      if (poemBySlot[s]) n++;
    }
    return n;
  }

  function countCraftedInPorul(uIdx, pIdx) {
    let n = 0;
    const start = uIdx * 10 + pIdx * 5 + 1;
    for (let s = start; s < start + 5; s++) {
      if (poemBySlot[s]) n++;
    }
    return n;
  }

  function renderMatrixTabs() {
    // TIER 1: 5 Uripporuls
    if (els.uripporulTabs) {
      els.uripporulTabs.innerHTML = "";
      MATRIX_SCHEMA.uripporuls.forEach((u) => {
        const count = countCraftedInUripporul(u.index);
        const btn = document.createElement("button");
        btn.className = "uri-tab-btn";
        if (u.index === activeU) btn.classList.add("active");
        if (count > 0) btn.classList.add("has-poems");
        btn.setAttribute("role", "tab");
        btn.setAttribute("aria-selected", String(u.index === activeU));
        btn.dataset.u = u.index;
        btn.innerHTML = `
          <div class="uri-tab-top">
            <span class="uri-code">${u.code}</span>
            <span class="uri-count-pill ${count > 0 ? "is-live" : ""}">${count}/10</span>
          </div>
          <span class="uri-tamil">${u.tamil}</span>
          <span class="uri-eng">${u.eng} · ${u.theme}</span>
        `;
        els.uripporulTabs.appendChild(btn);
      });
    }

    // TIER 2: 2 Porul Dimensions (A. Muthal Porul | B. Karupporul)
    if (els.porulTabs) {
      els.porulTabs.innerHTML = "";
      MATRIX_SCHEMA.poruls.forEach((p) => {
        const count = countCraftedInPorul(activeU, p.index);
        const btn = document.createElement("button");
        btn.className = "porul-tab-btn";
        if (p.index === activeP) btn.classList.add("active");
        btn.setAttribute("role", "tab");
        btn.setAttribute("aria-selected", String(p.index === activeP));
        btn.dataset.p = p.index;
        btn.innerHTML = `
          <span class="porul-code">${p.code}</span>
          <span class="porul-labels">
            <strong>${p.tamil} · ${p.eng}</strong>
            <small>${p.desc}</small>
          </span>
          <span class="porul-count-pill ${count > 0 ? "is-live" : ""}">${count}/5</span>
        `;
        els.porulTabs.appendChild(btn);
      });
    }

    // TIER 3: 5 Tinai Landscape Slots + 6th Pillar Summary Slot (1A..5B)
    if (els.tinaiTabs) {
      els.tinaiTabs.innerHTML = "";

      MATRIX_SCHEMA.tinais.forEach((t) => {
        const slotNum = calcSlot(activeU, activeP, t.index);
        const isCrafted = Boolean(poemBySlot[slotNum]);
        const btn = document.createElement("button");
        btn.className = "tinai-slot-btn";
        if (activeT === t.index) btn.classList.add("active");
        btn.classList.add(isCrafted ? "is-crafted" : "is-upcoming");
        btn.setAttribute("role", "tab");
        btn.setAttribute("aria-selected", String(activeT === t.index));
        btn.dataset.t = String(t.index);
        btn.innerHTML = `
          <span class="slot-top">
            <span class="slot-id">${formatSlotId(slotNum)}</span>
            <span class="slot-dot"></span>
          </span>
          <span class="slot-name">${t.eng} · ${t.tamil}</span>
        `;
        els.tinaiTabs.appendChild(btn);
      });

      // 6th Button: Pillar Closing Summary (1A, 1B, 2A, ..., 5B)
      const sumKey = getSummaryKey(activeU, activeP);
      const isSumCrafted = Boolean(summariesMap[sumKey]);
      const sumBtn = document.createElement("button");
      sumBtn.className = "tinai-slot-btn is-summary-tab";
      if (activeT === "summary") sumBtn.classList.add("active");
      sumBtn.classList.add(isSumCrafted ? "is-crafted" : "is-upcoming");
      sumBtn.setAttribute("role", "tab");
      sumBtn.setAttribute("aria-selected", String(activeT === "summary"));
      sumBtn.dataset.t = "summary";
      sumBtn.innerHTML = `
        <span class="slot-top">
          <span class="slot-id">PILLAR ${sumKey}</span>
          <span class="slot-dot"></span>
        </span>
        <span class="slot-name">Summary · சுருக்கம்</span>
      `;
      els.tinaiTabs.appendChild(sumBtn);
    }
  }

  /* --------------------------------------------------------------------------
     7. RENDER DYNAMIC ARCHIVAL BLUEPRINT (ADAPTS TO MUTHAL PORUL OR KARUPPORUL)
     PURPOSE: Displays Nilam/Perumpozhuthu/Sirupozhuthu for Section A poems and
              all 8 living Karupporul elements (Deity..Food) for Section B poems.
     -------------------------------------------------------------------------- */
  function renderBlueprint(poem) {
    if (!els.blueprintGrid) return;
    const bp = poem.poemBlueprint || {};
    const isKarupporul = Boolean(
      bp.deity || bp.water || bp.trees || bp.flowers || bp.fauna || bp.birds || bp.people || bp.food
    );

    setText(els.bpId, bp.id || poem.id);
    setText(
      els.blueprintKicker,
      isKarupporul
        ? "TINAI ARCHIVAL BLUEPRINT · கருப்பொருள் பதிவேடு (KARUPPORUL)"
        : "TINAI ARCHIVAL BLUEPRINT · முதற்பொருள் பதிவேடு (MUTHAL PORUL)"
    );

    const rows = [
      { label: "POEM NUMBER", val: bp.poemNumber || poem.poemNumberLabel, cls: "" },
      { label: "TINAI · திணை", val: bp.tinai || poem.tinaiFull, cls: "" },
      { label: "PORUL TYPE · பொருள்", val: bp.porulType || poem.porul, cls: "" },
      { label: "URIPPORUL · உரிப்பொருள்", val: bp.uripporul || poem.uripporul, cls: "bp-wide" }
    ];

    if (isKarupporul) {
      rows.push(
        { label: "DEITY · தெய்வம்", val: bp.deity, cls: "bp-half" },
        { label: "WATER · நீர்", val: bp.water, cls: "bp-half" },
        { label: "TREES · மரம்", val: bp.trees, cls: "bp-half" },
        { label: "FLOWERS · பூ", val: bp.flowers, cls: "bp-half" },
        { label: "FAUNA · விலங்கு", val: bp.fauna, cls: "bp-half" },
        { label: "BIRDS · பறவை", val: bp.birds, cls: "bp-half" },
        { label: "PEOPLE · மக்கள்", val: bp.people, cls: "bp-half" },
        { label: "FOOD · உணவு", val: bp.food, cls: "bp-half" }
      );
    } else {
      rows.push(
        { label: "NILAM · நிலம் (LAND)", val: bp.nilam || poem.nilam, cls: "bp-wide" },
        { label: "PERUMPOZHUTHU · பெரும்பொழுது (SEASON)", val: bp.perumpozhuthu || poem.perumpozhuthu, cls: "bp-half" },
        { label: "SIRUPOZHUTHU · சிறுபொழுது (TIME)", val: bp.sirupozhuthu || poem.sirupozhuthu, cls: "bp-half" }
      );
    }

    rows.push({
      label: "CLASSIFICATION STAMP",
      val: bp.stamp || poem.stamp,
      cls: "bp-wide bp-stamp-row"
    });

    els.blueprintGrid.innerHTML = rows
      .filter((r) => r.val)
      .map(
        (r) => `
          <div class="bp-row ${r.cls}">
            <dt>${escapeHtml(r.label)}</dt>
            <dd>${escapeHtml(r.val)}</dd>
          </div>
        `
      )
      .join("");
  }

  /* --------------------------------------------------------------------------
     8. RENDER SCHOLAR VIEW (SUPPORTS BOTH MUTHAL & KARUPPORUL VERIFICATION)
     -------------------------------------------------------------------------- */
  function renderScholarView(poem) {
    if (!els.scholarGrid) return;
    const sv = poem.scholarView;
    if (!sv) {
      els.scholarGrid.innerHTML =
        '<p class="scholar-empty">Prosody &amp; Structural Audit not yet attached for this poem.</p>';
      if (els.scholarFootScanLines) els.scholarFootScanLines.innerHTML = "";
      if (els.scholarMuthalGrid) els.scholarMuthalGrid.innerHTML = "";
      return;
    }

    setText(els.scholarSectionTitle, sv.sectionTitle || "புலவர் பார்வை · யாப்பிலக்கணப் பின்னிணைப்பு");
    setText(els.scholarAuditTitle, sv.auditTitle || "Prosody & Structural Audit Checkpoints");

    const checkpoints = [
      sv.meterAndSeerCount,
      sv.classicalEnding,
      sv.asiriyathalai,
      sv.coupletRhyme,
      sv.alliteration
    ].filter(Boolean);

    els.scholarGrid.innerHTML = "";
    checkpoints.forEach((item) => {
      const card = document.createElement("div");
      card.className = "audit-card";
      card.innerHTML = `
        <div class="audit-card-top">
          <h4 class="audit-card-title">${escapeHtml(item.label)}</h4>
          <span class="status-pill">${escapeHtml(item.status)}</span>
        </div>
        <p class="audit-card-detail">${escapeHtml(item.detail)}</p>
      `;
      els.scholarGrid.appendChild(card);
    });

    if (sv.pureIyarseerFootScan && els.scholarFootScanLines) {
      setText(els.scholarFootScanStatus, sv.pureIyarseerFootScan.status);
      els.scholarFootScanLines.innerHTML = "";
      sv.pureIyarseerFootScan.lines.forEach((scanLine, idx) => {
        const row = document.createElement("div");
        row.className = idx === 4 ? "foot-scan-row is-fracture" : "foot-scan-row";
        row.textContent = scanLine;
        els.scholarFootScanLines.appendChild(row);
      });
    }

    // Helper: Detects behavioral Uripporul craft notes across all 5 pillars (P-01 to P-50)
    const behavioralFields = [
      ["behavioralUnion", "Behavioral Union Craft Note · புணர்தல் செயல்முறை"],
      ["behavioralIruthal", "Behavioral Iruthal Craft Note · இருத்தல் செயல்முறை"],
      ["behavioralOodal", "Behavioral Oodal Craft Note · ஊடல் செயல்முறை"],
      ["behavioralIrangal", "Behavioral Irangal Craft Note · இரங்கல் செயல்முறை"],
      ["behavioralPirithal", "Behavioral Pirithal Craft Note · பிரிதல் செயல்முறை"],
      ["behavioralNote", "Behavioral Uripporul Craft Note · உரிப்பொருள் செயல்முறை"]
    ];
    function getBehavioralItem(obj) {
      for (const [key, label] of behavioralFields) {
        if (obj[key]) {
          return { label, val: obj[key], cls: "verify-wide verify-exclusion" };
        }
      }
      return null;
    }

    // Dynamically render either Muthal Porul Verification (Section A) or Karupporul Verification (Section B)
    if (els.scholarMuthalGrid) {
      if (sv.karupporulVerification) {
        const kv = sv.karupporulVerification;
        setText(els.scholarVerifyTitle, kv.label || "Karupporul Verification & Muthal Porul Exclusion");
        setText(els.scholarMuthalStatus, kv.status);

        const items = [
          { label: "நீர் & தாவரம் · Water & Flora", val: kv.waterAndFlora, cls: "" },
          { label: "விலங்கு & பறவை · Fauna & Birds", val: kv.faunaAndBirds, cls: "" },
          { label: "மக்கள் & உணவு · People & Food", val: kv.peopleAndFood, cls: "" },
          { label: "Muthal Porul Exclusion Guardrail", val: kv.muthalPorulExclusion, cls: "verify-exclusion" }
        ];
        const craftNote = getBehavioralItem(kv);
        if (craftNote) items.push(craftNote);

        els.scholarMuthalGrid.innerHTML = items
          .map(
            (it) => `
              <div class="verify-item ${it.cls}">
                <span class="verify-label">${escapeHtml(it.label)}</span>
                <p class="verify-val">${escapeHtml(it.val || "—")}</p>
              </div>
            `
          )
          .join("");
      } else if (sv.muthalPorulVerification) {
        const mp = sv.muthalPorulVerification;
        setText(els.scholarVerifyTitle, mp.label || "Muthal Porul Verification & Karupporul Exclusion");
        setText(els.scholarMuthalStatus, mp.status);

        const items = [
          { label: "நிலம் · Land", val: mp.land, cls: "" },
          { label: "பெரும்பொழுது · Season", val: mp.season, cls: "" },
          { label: "சிறுபொழுது · Time", val: mp.time, cls: "" },
          { label: "Karupporul Exclusion Guardrail", val: mp.karupporulExclusion || "Verified", cls: "verify-exclusion" }
        ];
        const craftNote = getBehavioralItem(mp);
        if (craftNote) items.push(craftNote);

        els.scholarMuthalGrid.innerHTML = items
          .map(
            (it) => `
              <div class="verify-item ${it.cls}">
                <span class="verify-label">${escapeHtml(it.label)}</span>
                <p class="verify-val">${escapeHtml(it.val || "—")}</p>
              </div>
            `
          )
          .join("");
      }
    }
  }

  /* --------------------------------------------------------------------------
     9. RENDER PILLAR CLOSING SUMMARY SHOWCASE (1A–5A & 1B–5B)
     -------------------------------------------------------------------------- */
  function renderParagraphs(container, data) {
    if (!container) return;
    const list = Array.isArray(data) ? data : data ? [data] : [];
    container.innerHTML = list.map((para) => `<p>${escapeHtml(para)}</p>`).join("");
  }

  function renderPillarSummary(sumKey) {
    const sum = summariesMap[sumKey];
    const uObj = MATRIX_SCHEMA.uripporuls[activeU];
    const pObj = MATRIX_SCHEMA.poruls[activeP];

    // Shift to warm golden theme when viewing a cross-landscape summary
    document.body.setAttribute("data-tinai", "mullai");
    renderMatrixTabs();

    if (els.poemShowcaseWrap) els.poemShowcaseWrap.hidden = true;

    // Enable Prev/Next to step smoothly back into crafted poems
    if (els.prevBtn) els.prevBtn.disabled = craftedSlots.length === 0;
    if (els.nextBtn) els.nextBtn.disabled = craftedSlots.length === 0;

    // Forthcoming Summary Preview (for 2A..5B until crafted)
    if (!sum) {
      if (els.summaryCard) els.summaryCard.hidden = true;
      if (els.upcomingCard) els.upcomingCard.hidden = false;

      const startP = formatSlotId(activeU * 10 + activeP * 5 + 1);
      const endP = formatSlotId(activeU * 10 + activeP * 5 + 5);
      setText(els.upcomingSlotId, `PILLAR ${sumKey} · FORTHCOMING CLOSING SYNOPSIS`);
      setText(
        els.upcomingTitle,
        `${uObj.tamil} (${uObj.eng}) → ${pObj.code}. ${pObj.tamil} — Summary ${sumKey}`
      );
      setText(
        els.upcomingMeta,
        `Synthesizing ${startP} to ${endP} across all 5 Tinai Landscapes`
      );
      if (els.upcomingDesc) {
        els.upcomingDesc.innerHTML = `This Pillar ${escapeHtml(sumKey)} Closing Synopsis will summarize <strong>${startP}–${endP}</strong> once all five landscapes are crafted and added to <code>SUMMARIES_DATA["${escapeHtml(sumKey)}"]</code> inside <code>data/datas.js</code>.`;
      }
      return;
    }

    // Crafted Summary Found -> Render Complete Closing Synopsis
    if (els.upcomingCard) els.upcomingCard.hidden = true;
    if (els.summaryCard) els.summaryCard.hidden = false;
    if (els.poemSelect) els.poemSelect.value = `sum:${sumKey}`;

    setText(els.sumBadge, `${sum.sectionId || `SEC-${sumKey}`} · ${sum.poemRange}`);
    setText(els.sumTitleTamil, sum.titleTamil);
    setText(els.sumTitleEng, sum.titleEng);
    setText(els.sumSubtitle, sum.combination);
    setText(els.sumEndingSuite, sum.endingSuite);

    if (els.sumMilestone) {
      if (sum.milestoneNote) {
        els.sumMilestone.textContent = sum.milestoneNote;
        els.sumMilestone.hidden = false;
      } else {
        els.sumMilestone.hidden = true;
      }
    }

    // Table 1: Original Tolkappiyam vs Reawakened Vision
    if (els.sumCompareBody) {
      els.sumCompareBody.innerHTML = (sum.comparisonRows || [])
        .map(
          (row) => `
            <tr>
              <td><strong>${escapeHtml(row.dimension)}</strong></td>
              <td>${escapeHtml(row.classical || row.original)}</td>
              <td>${escapeHtml(row.reawakened)}</td>
            </tr>
          `
        )
        .join("");
    }

    // Table 2: Five-Landscape Snapshot + Crisis Mirror + Closing ஏ
    setText(els.sumSnapContextHead, sum.snapshotContextHeader || "Season / Key Elements");
    if (els.sumSnapshotBody) {
      els.sumSnapshotBody.innerHTML = (sum.snapshotRows || [])
        .map(
          (row) => `
            <tr>
              <td><strong>${escapeHtml(row.id)}</strong></td>
              <td>${escapeHtml(row.tinai)}</td>
              <td>${escapeHtml(row.context || row.time)}</td>
              <td>${escapeHtml(row.symbiosis || row.law)}</td>
              <td class="fracture-cell">${escapeHtml(row.fractureL5 || row.fracture)}</td>
              <td>${escapeHtml(row.crisisMirror || "—")}</td>
              <td class="verdict-cell">${escapeHtml(row.verdictE || row.verdict)}</td>
            </tr>
          `
        )
        .join("");
    }

    // Multi-paragraph Tamil & English Synopses
    renderParagraphs(els.sumTamilBox, sum.tamilSynopsis);
    renderParagraphs(els.sumEngBox, sum.englishSynopsis);

    // Master Axiom
    setText(els.sumAxiomLabel, sum.axiomLabelTamil || `PILLAR ${sumKey} · MASTER DISTILLED AXIOM`);
    setText(els.sumAxiomTamil, `“${sum.axiomTamil}”`);
    setText(els.sumAxiomEng, `“${sum.axiomEng}”`);
  }

  /* --------------------------------------------------------------------------
     10. RENDER ACTIVE MATRIX SELECTION (POEM SLOT OR PILLAR SUMMARY)
     -------------------------------------------------------------------------- */
  function renderActiveSlot() {
    // Route directly to Pillar Summary renderer if the 6th Summary tab is selected
    if (activeT === "summary") {
      renderPillarSummary(getSummaryKey(activeU, activeP));
      return;
    }

    const slotNum = calcSlot(activeU, activeP, activeT);
    const uObj = MATRIX_SCHEMA.uripporuls[activeU];
    const pObj = MATRIX_SCHEMA.poruls[activeP];
    const tObj = MATRIX_SCHEMA.tinais[activeT];
    const poem = poemBySlot[slotNum];

    // Shift ambient Tinai color theme to match selected landscape
    document.body.setAttribute("data-tinai", tObj.key);
    renderMatrixTabs();

    if (els.summaryCard) els.summaryCard.hidden = true;

    const craftedPos = craftedSlots.indexOf(slotNum);
    if (els.poemSelect && craftedPos >= 0) {
      els.poemSelect.value = `slot:${slotNum}`;
    }
    if (els.prevBtn) {
      els.prevBtn.disabled = craftedSlots.length === 0 || craftedPos === 0;
    }
    if (els.nextBtn) {
      els.nextBtn.disabled =
        craftedSlots.length === 0 || craftedPos === craftedSlots.length - 1;
    }

    // CASE 1: Forthcoming Poem Slot
    if (!poem) {
      if (els.poemShowcaseWrap) els.poemShowcaseWrap.hidden = true;
      if (els.upcomingCard) els.upcomingCard.hidden = false;

      setText(els.upcomingSlotId, `${formatSlotId(slotNum)} · FORTHCOMING SUTRA (${slotNum} OF 50)`);
      setText(
        els.upcomingTitle,
        `${uObj.tamil} (${uObj.eng}) → ${pObj.code}. ${pObj.tamil} × ${tObj.tamil} (${tObj.eng})`
      );
      setText(
        els.upcomingMeta,
        `${uObj.theme}: ${uObj.desc} · ${pObj.eng} (${pObj.desc}) · ${tObj.biome}`
      );
      if (els.upcomingDesc) {
        els.upcomingDesc.innerHTML = `This Nerisai Asiriyappa poem is scheduled in our 50-poem ecological canon. Once crafted and added to <code>data/datas.js</code>, this slot will automatically unlock with its full Tamil verse, bilingual explanation, Green Thinking takeaway, and 7-point Scholar Prosody Audit.`;
      }
      return;
    }

    // CASE 2: Crafted Poem Found -> Render Complete Showcase
    if (els.upcomingCard) els.upcomingCard.hidden = true;
    if (els.poemShowcaseWrap) els.poemShowcaseWrap.hidden = false;

    setText(
      els.poemBadge,
      poem.stamp ||
        `${poem.id} · ${poem.uripporul} · ${poem.porul} · ${poem.tinaiTamil} (${poem.tinaiEng})`
    );

    if (els.poemImg && els.poemImgFallback) {
      els.poemImg.style.display = "block";
      els.poemImgFallback.hidden = true;
      els.poemImg.alt = `${poem.id} - ${poem.tinaiEng}`;
      els.poemImg.onerror = () => {
        els.poemImg.style.display = "none";
        setText(els.fallbackTamil, poem.tinaiTamil);
        setText(els.fallbackEng, `${poem.id} · ${poem.tinaiEng}`);
        els.poemImgFallback.hidden = false;
      };
      els.poemImg.src = poem.image;
    }
    setText(els.poemImgCaption, poem.imageCaption);

    // Dynamic Blueprint Card (Muthal Porul OR Karupporul)
    renderBlueprint(poem);

    // 6-Line Poem Spotlight
    setText(els.poemHeading, poem.poemNumberLabel || `பாடல் ${poem.number} · Poem ${poem.number}`);
    if (els.poemLines) {
      els.poemLines.innerHTML = "";
      poem.lines.forEach((lineText, idx) => {
        const span = document.createElement("span");
        span.className = idx === 4 ? "poem-line fracture-line" : "poem-line";
        span.textContent = lineText;
        els.poemLines.appendChild(span);
      });
    }

    if (els.poemTranslit) {
      els.poemTranslit.innerHTML = poem.transliteration.join("<br>");
    }

    if (els.glossaryList) {
      els.glossaryList.innerHTML = "";
      poem.glossary.forEach((item) => {
        const chip = document.createElement("span");
        chip.className = "glossary-chip";
        chip.innerHTML = `<strong>${escapeHtml(item.word)}</strong> — ${escapeHtml(item.meaning)}`;
        els.glossaryList.appendChild(chip);
      });
    }

    // Reader View Content
    setText(els.tamilExp, poem.tamilExplanation);
    setText(els.engExp, poem.englishExplanation);
    setText(els.greenTakeaway, poem.greenThinking);
    setText(els.quoteTamil, `“${poem.quoteTamil}”`);
    setText(els.quoteEng, `“${poem.quoteEng}”`);

    // Scholar View Content
    renderScholarView(poem);
  }

  /* --------------------------------------------------------------------------
     11. JUMP HELPERS & SEQUENTIAL NAVIGATION
     -------------------------------------------------------------------------- */
  function jumpToSlot(slotNum) {
    const coords = decodeSlot(slotNum);
    activeU = coords.uIdx;
    activeP = coords.pIdx;
    activeT = coords.tIdx;
    renderActiveSlot();
  }

  function jumpToSummary(sumKey) {
    const match = String(sumKey).match(/^([1-5])([AB])$/i);
    if (!match) return;
    activeU = Number(match[1]) - 1;
    activeP = match[2].toUpperCase() === "B" ? 1 : 0;
    activeT = "summary";
    renderActiveSlot();
  }

  function stepCrafted(direction) {
    if (!craftedSlots.length) return;
    if (activeT === "summary") {
      // From a Summary card: Prev steps to last poem of current block; Next steps to first poem of next block
      const blockEnd = activeU * 10 + activeP * 5 + 5;
      if (direction < 0) {
        const prevSlot = [...craftedSlots].reverse().find((s) => s <= blockEnd);
        jumpToSlot(prevSlot || craftedSlots[craftedSlots.length - 1]);
      } else {
        const nextSlot = craftedSlots.find((s) => s > blockEnd);
        jumpToSlot(nextSlot || craftedSlots[0]);
      }
      return;
    }

    const currentSlot = calcSlot(activeU, activeP, activeT);
    const pos = craftedSlots.indexOf(currentSlot);
    if (pos === -1) {
      jumpToSlot(direction > 0 ? craftedSlots[0] : craftedSlots[craftedSlots.length - 1]);
      return;
    }
    const nextPos = Math.max(0, Math.min(pos + direction, craftedSlots.length - 1));
    jumpToSlot(craftedSlots[nextPos]);
  }

  function setActiveView(viewName) {
    activeView = viewName;
    const isReader = viewName === "reader";

    if (els.tabReader) {
      els.tabReader.classList.toggle("active", isReader);
      els.tabReader.setAttribute("aria-selected", String(isReader));
    }
    if (els.tabScholar) {
      els.tabScholar.classList.toggle("active", !isReader);
      els.tabScholar.setAttribute("aria-selected", String(!isReader));
    }
    if (els.readerPanel) els.readerPanel.hidden = !isReader;
    if (els.scholarPanel) els.scholarPanel.hidden = isReader;
  }

  /* --------------------------------------------------------------------------
     12. EVENT LISTENERS (3-TIER TABS, DROPDOWN, PREV/NEXT, DRAWER & MODALS)
     -------------------------------------------------------------------------- */
  function setupInteractions() {
    // Tier 1: Uripporul Chapter Click
    if (els.uripporulTabs) {
      els.uripporulTabs.addEventListener("click", (e) => {
        const btn = e.target.closest(".uri-tab-btn");
        if (!btn) return;
        activeU = Number(btn.dataset.u);
        const firstInChapter = craftedSlots.find((s) => decodeSlot(s).uIdx === activeU);
        if (firstInChapter) {
          jumpToSlot(firstInChapter);
        } else {
          activeP = 0;
          activeT = 0;
          renderActiveSlot();
        }
      });
    }

    // Tier 2: Porul Dimension Click (A. Muthal Porul | B. Karupporul)
    if (els.porulTabs) {
      els.porulTabs.addEventListener("click", (e) => {
        const btn = e.target.closest(".porul-tab-btn");
        if (!btn) return;
        activeP = Number(btn.dataset.p);
        const firstInPorul = craftedSlots.find((s) => {
          const c = decodeSlot(s);
          return c.uIdx === activeU && c.pIdx === activeP;
        });
        if (firstInPorul) {
          jumpToSlot(firstInPorul);
        } else {
          activeT = 0;
          renderActiveSlot();
        }
      });
    }

    // Tier 3: Tinai Landscape Slot OR 6th Summary Tab Click
    if (els.tinaiTabs) {
      els.tinaiTabs.addEventListener("click", (e) => {
        const btn = e.target.closest(".tinai-slot-btn");
        if (!btn) return;
        activeT = btn.dataset.t === "summary" ? "summary" : Number(btn.dataset.t);
        renderActiveSlot();
      });
    }

    // Quick-Jump Dropdown (supports both "slot:X" and "sum:1A")
    if (els.poemSelect) {
      els.poemSelect.addEventListener("change", (e) => {
        const val = String(e.target.value);
        if (val.startsWith("sum:")) {
          jumpToSummary(val.slice(4));
        } else if (val.startsWith("slot:")) {
          jumpToSlot(Number(val.slice(5)));
        }
      });
    }

    if (els.prevBtn) els.prevBtn.addEventListener("click", () => stepCrafted(-1));
    if (els.nextBtn) els.nextBtn.addEventListener("click", () => stepCrafted(1));

    // Forthcoming Card CTA -> Return to latest crafted poem
    if (els.backToCraftedBtn) {
      els.backToCraftedBtn.addEventListener("click", () => {
        if (craftedSlots.length) {
          jumpToSlot(craftedSlots[craftedSlots.length - 1]);
        }
      });
    }

    // Phonetic Transliteration Toggle
    if (els.translitToggle && els.poemTranslit) {
      els.translitToggle.addEventListener("click", () => {
        const isHidden = els.poemTranslit.hidden;
        els.poemTranslit.hidden = !isHidden;
        els.translitToggle.setAttribute("aria-expanded", String(isHidden));
        els.translitToggle.textContent = isHidden
          ? "Hide Phonetic Transliteration"
          : "Show Phonetic Transliteration";
      });
    }

    // Reader View / Scholar View Switcher
    if (els.tabReader) els.tabReader.addEventListener("click", () => setActiveView("reader"));
    if (els.tabScholar) els.tabScholar.addEventListener("click", () => setActiveView("scholar"));
  }

  function toggleDrawer(open) {
    if (!els.navDrawer || !els.menuToggle || !els.drawerBackdrop) return;
    els.navDrawer.classList.toggle("open", open);
    els.navDrawer.setAttribute("aria-hidden", String(!open));
    els.menuToggle.setAttribute("aria-expanded", String(open));
    els.drawerBackdrop.hidden = !open;
  }

  function openModal(pageKey) {
    const content = MENU_PAGES[pageKey];
    if (!content || !els.infoModal) return;
    toggleDrawer(false);
    setText(els.modalTitle, content.title);
    if (els.modalBody) els.modalBody.innerHTML = content.html;
    els.infoModal.hidden = false;
  }

  function closeModal() {
    if (els.infoModal) els.infoModal.hidden = true;
  }

  function setupMenuAndModals() {
    if (els.menuToggle) els.menuToggle.addEventListener("click", () => toggleDrawer(true));
    if (els.drawerClose) els.drawerClose.addEventListener("click", () => toggleDrawer(false));
    if (els.drawerBackdrop) els.drawerBackdrop.addEventListener("click", () => toggleDrawer(false));

    document.querySelectorAll(".nav-modal-trigger").forEach((btn) => {
      btn.addEventListener("click", () => openModal(btn.dataset.page));
    });

    if (els.modalClose) els.modalClose.addEventListener("click", closeModal);
    if (els.infoModal) {
      els.infoModal.addEventListener("click", (e) => {
        if (e.target === els.infoModal) closeModal();
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        toggleDrawer(false);
        closeModal();
      } else if (
        els.infoModal &&
        els.infoModal.hidden &&
        els.navDrawer &&
        !els.navDrawer.classList.contains("open")
      ) {
        if (e.key === "ArrowRight") stepCrafted(1);
        if (e.key === "ArrowLeft") stepCrafted(-1);
      }
    });
  }

  /* --------------------------------------------------------------------------
     13. BOOT APPLICATION
     -------------------------------------------------------------------------- */
  initBrandingAndCounter();
  setActiveView(activeView);
  renderActiveSlot();
  setupInteractions();
  setupMenuAndModals();
})();