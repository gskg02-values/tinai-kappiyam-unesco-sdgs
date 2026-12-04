/**
 * ============================================================================
 * FILE: data/datas.js
 * PURPOSE: Centralized, lossless data hub for The World Tinai Kappiyam.
 * CURRENT STATE: Pillar 1 Complete (P-01 to P-10: Section 1A Muthal Porul +
 *                Section 1B Karupporul) -> Counter displays 10 / 50 (20%).
 * ARCHITECTURE PER POEM:
 *   - poemBlueprint -> Complete [POEM_START] metadata specification
 *                      (Muthal Porul: Nilam/Perumpozhuthu/Sirupozhuthu;
 *                       Karupporul: Deity/Water/Trees/Flowers/Fauna/Birds/People/Food)
 *   - Reader View   -> 6-line Poem, Transliteration, Glossary, Bilingual
 *                      Explanations, Green Thinking, Distilled Quotes
 *   - Scholar View  -> Full 7-Point Prosody & Structural Audit
 * ============================================================================
 */

/* ============================================================================
   1. SITE METADATA & GOAL CONFIGURATION
   PURPOSE: Controls header text, classical meter badge, and the X / 50 counter.
   ============================================================================ */
const SITE_CONFIG = {
  titleTamil: "உலகத் திணைக் காப்பியம்",
  titleEng: "THE LIVING WORLD TINAI KAPPIYAM",
  projectTitleFull: "உலகத் திணைக் காப்பியம் — The Living World Tinai Kappiyam",
  subtitle: "Tolkappiyam Reawakened for Timeless Human & Planetary Wisdom",
  meter: "Nerisai Asiriyappa (4, 4, 4, 4, 3, 4 Seers | Classical 'ஏ' Close)",
  totalPoemsGoal: 50,     // script.js divides POEMS_DATA.length by this number
  totalSummariesGoal: 10  // script.js counts crafted Pillar Summaries out of 10 (1A–5B)
};


/* ============================================================================
   2. HAMBURGER MENU MODAL CONTENT
   PURPOSE: Supplies HTML content when clicking items in the right-side drawer.
   ============================================================================ */
const MENU_PAGES = {
  about: {
    title: "About The World Tinai Kappiyam",
    html: `
      <p><strong>உலகத் திணைக் காப்பியம் (The World Tinai Kappiyam)</strong> is a 50-poem open public-good initiative inspired by the two-millennia-old Tamil grammatical treatise <em>Tolkappiyam</em>.</p>
      <p>Classical Sangam literature mapped human inner life (<em>Uripporul</em>) onto five living ecological worlds (<em>Tinais</em>: Kurinji, Mullai, Marutham, Neithal, and Palai). This project expands that architecture from romantic poetry into a universal planetary covenant—5 Uripporuls × 2 Porul Dimensions (<em>Muthal Porul</em> &amp; <em>Karupporul</em>) × 5 Landscapes = 50 original 6-line <em>Nerisai Asiriyappa</em> poems.</p>
    `
  },
  mission: {
    title: "Mission",
    html: `
      <p>To translate ancient Tamil ecological intelligence into accessible, bilingual timeless wisdom that fosters <strong>Ecological Literacy</strong> across generations.</p>
      <p>Each poem illustrates how Land, Season, and Living Systems thrive in mutual harmony—and uses the classical 3-seer rhythm break on Line 5 to make readers feel the exact moment human imbalance triggers climate disruption, biodiversity loss, and planetary fragility.</p>
    `
  },
  vision: {
    title: "Vision",
    html: `
      <p>A world where sustainability and continuity are not treated as passing policy slogans, but lived as an enduring cultural ethic aligned with <strong>UNESCO’s ESD for 2030</strong>, the <strong>UN Sustainable Development Goals (SDGs)</strong>, and global dialogues leading into <strong>UNESCO 2027</strong>.</p>
    `
  },
  author: {
    title: "About the Author",
    html: `
      <p><em>[Replace this placeholder in data/datas.js with your biography, affiliation, and contact links.]</em></p>
      <p>Conceived as a free, open-access public good hosted on GitHub Pages for educators, students, environmental thinkers, and classical Tamil literature enthusiasts worldwide.</p>
    `
  },
  topics: {
    title: "Other Topics · ESD for 2030, UN SDGs & UNESCO 2027",
    html: `
      <p><strong>Alignment with Global Frameworks:</strong></p>
      <p>• <strong>ESD for 2030:</strong> Bridges indigenous cultural heritage with transformative sustainability education.</p>
      <p>• <strong>UN SDGs:</strong> Directly speaks to SDG 4.7 (Education for Sustainable Development), SDG 13 (Climate Action), SDG 14 (Life Below Water), and SDG 15 (Life on Land).</p>
      <p>• <strong>Section 1A Master Axiom (P-01 to P-05):</strong> <em>“The aligned union of land and season is the living breath of Earth; any generation that breaks that pact turns abundance into drought, erosion, and ash.”</em></p>
    `
  }
};

/* ============================================================================
   3. POEMS DATABASE (PILLAR 1 COMPLETE: P-01 TO P-10)
   PURPOSE: Lossless capture of [POEM_START] Blueprint, [READER_VIEW], and [SCHOLAR_VIEW].
   ============================================================================ */
const POEMS_DATA = [
  /* ==========================================================================
     SECTION 1A — PUNARTHAL × MUTHAL PORUL (P-01 TO P-05)
     ========================================================================== */

  /* --------------------------------------------------------------------------
     POEM 01 — KURINJI (MOUNTAINS · MUTHAL PORUL)
     -------------------------------------------------------------------------- */
  {
    /* --- A. [POEM_START] COMPLETE 9-FIELD CLASSIFICATION BLUEPRINT --- */
    poemBlueprint: {
      id: "P-01",
      poemNumber: "பாடல் 01 (Poem 01)",
      uripporul: "புணர்தல் (Union: Harmony, Alignment, Symbiosis & Co-creation)",
      porulType: "முதற்பொருள் (Space & Time)",
      tinai: "குறிஞ்சி (Mountains)",
      nilam: "மலையும் மலை சார்ந்த இடமும் (Mountains & Hilly Tracts)",
      perumpozhuthu: "கூதிர், முன்பனி (Cool Autumn & Early Dew — ஐப்பசி முதல் தை வரை)",
      sirupozhuthu: "யாமம் (Midnight — 10:00 PM to 2:00 AM)",
      stamp:
        "P-01 · புணர்தல் (Union: Harmony, Alignment, Symbiosis & Co-creation) · முதற்பொருள் (Space & Time) · குறிஞ்சி (Mountains)"
    },

    /* --- B. QUICK-ACCESS ENGINE KEYS (THEME, FILTER & DROPDOWN) --- */
    id: "P-01",
    number: "01",
    poemNumberLabel: "பாடல் 01 (Poem 01)",
    tinaiKey: "kurinji",
    tinaiTamil: "குறிஞ்சி",
    tinaiEng: "Kurinji — Mountains",
    tinaiFull: "குறிஞ்சி (Mountains)",
    uripporul: "புணர்தல் (Union: Harmony, Alignment, Symbiosis & Co-creation)",
    porul: "முதற்பொருள் (Space & Time)",
    stamp:
      "P-01 · புணர்தல் (Union: Harmony, Alignment, Symbiosis & Co-creation) · முதற்பொருள் (Space & Time) · குறிஞ்சி (Mountains)",
    nilam: "மலையும் மலை சார்ந்த இடமும் (Mountains & Hilly Tracts)",
    perumpozhuthu: "கூதிர், முன்பனி (Cool Autumn & Early Dew — ஐப்பசி முதல் தை வரை)",
    sirupozhuthu: "யாமம் (Midnight — 10:00 PM to 2:00 AM)",

    /* --- C. VISUAL ASSET PATH & CAPTION --- */
    image: "assets/images/intro-p01.jpg",
    imageCaption:
      "நிலம்: மலையும் மலை சார்ந்த இடமும் · பெரும்பொழுது: கூதிர், முன்பனி (ஐப்பசி முதல் தை வரை) · சிறுபொழுது: யாமம் (10:00 PM – 2:00 AM)",

    /* --- D. [READER_VIEW — வாசகர் பார்வை] --- */
    readerViewLabel: "வாசகர் பார்வை · Reader View",
    lines: [
      "மலைமேல் யாமம் மைமுகில் தழுவ",
      "நிலைகொள் கூதிர் முன்பனி நிறைய",
      "இணைவும் சீரும் இன்னீர் ஈனும்",
      "துணைதரு புணர்ச்சி தொல்புவி புரக்கும்",
      "குன்றும் கூதிரும் குலையின்",
      "நன்றும் ஆக்கமும் நலிந்து மாயுமே."
    ],
    transliteration: [
      "Malaimēl yāmam maimugil thazhuva",
      "Nilaikoḷ kūdhir muṉpaṉi niṟaiya",
      "Iṇaivum sīrum iṉṉīr īṉum",
      "Thuṇaidharu puṇarcchi tholpuvi purakkum",
      "Kuṉṟum kūdhirum kulaiyiṉ",
      "Naṉṟum ākkamum nalindhu māyumē."
    ],
    glossary: [
      { word: "யாமம்", meaning: "நள்ளிரவு (Midnight)" },
      { word: "கூதிர்", meaning: "குளிர்காலம் (Cool Autumn)" },
      { word: "சீர்", meaning: "ஒத்திசைவு (Alignment / Order)" },
      { word: "புரக்கும்", meaning: "காக்கும் (Protects / Sustains)" }
    ],
    tamilExplanation:
      "குறிஞ்சி நிலத்தின் உயர்ந்த மலைமுகட்டில், அமைதியான நள்ளிரவுப் பொழுதில் (யாமம்) கார்முகில்கள் மலையைத் தழுவி நிற்கின்றன. நிலையான கூதிர் காலமும் (குளிர் பருவம்) முன்பனிப் பொழுதும் (பனிப் பருவம்) தவறாமல் வந்து நிறைகின்றன. இவ்வாறு நிலமும் காலமும் ஒன்றோடொன்று இணக்கத்துடனும் (இணைவு), துல்லியமான ஒத்திசைவுடனும் (சீர்) செயல்படும்போது, உயிர்களைக் காக்கும் இனிய ஊற்றுநீர் (இன்னீர்) பிறக்கிறது. ஒன்றையொன்று தாங்கும் இந்தக் கூட்டுப்படைப்பும் உயிரிணைவும் (துணைதரு புணர்ச்சி) பழமையான இப்பூமி முழுவதையும் காத்துப் போற்றுகிறது. ஆனால், பேராசையால் மலையும் (குன்று) அதன் குளிர்கால ஒழுங்கும் (கூதிர்) சிதைந்துபோனால், இயற்கையின் நலமும் அதன் படைப்பாற்றலும் (ஆக்கம்) வலிமை குன்றி அழிந்துவிடும்.",
    englishExplanation:
      "High upon the mountain crest at midnight (Yamam), dark rain-bearing clouds embrace the peaks while steadfast autumn (Koothir) and early winter dew (Munpani) arrive in full seasonal rhythm. When land and time align with such quiet harmony (Inaivu) and order (Seer), they co-create sweet, life-giving headwaters (Inneer). This mutually sustaining symbiosis (Thunaidharu Punarcchi) nourishes and protects the ancient Earth far beyond the summit. Yet if the mountains are ravaged and the cool seasonal balance fractures, both ecological well-being and nature's creative power wither away and perish.",
    greenThinking:
      "Mountains are not passive mounds of rock—they are Earth's high-altitude water engines built on alignment and co-creation. Cloud forests, cool seasonal cycles, and elevation work together in silent symbiosis to condense atmospheric moisture into the perennial springs that feed plains, farms, and cities downstream. When human activity disturbs this mountain Muthal Porul—through hill-slope deforestation, quarrying, unrestrained construction, and climate-driven warming—the union between summit and sky breaks. The result is never confined to the hills: it triggers landslides, flash floods, dried headwater rivers, and collapsing biodiversity across entire river basins.",
    quoteTamil:
      "உயர்ந்த மலையும் உரிய பருவமும் இணைந்து படைக்கும் நீரே, உலக உயிர்களின் கூட்டு வாழ்வைக் காக்கும்.",
    quoteEng:
      "When elevation and season align in silent symbiosis, what is born at the summit sustains the entire living world.",

    /* --- E. [SCHOLAR_VIEW — புலவர் பார்வை · யாப்பிலக்கணப் பின்னிணைப்பு] --- */
    scholarView: {
      sectionTitle: "புலவர் பார்வை · யாப்பிலக்கணப் பின்னிணைப்பு (Scholar View)",
      auditTitle: "Prosody & Structural Audit Checkpoints",
      meterAndSeerCount: {
        label: "Meter & Seer Count",
        detail:
          "Nerisai Asiriyappa — 4, 4, 4, 4, 3, 4 (23 seers total; Line 5 strictly Eetrayaladi Muchcheer)",
        status: "PASS"
      },
      classicalEnding: {
        label: "Classical Ending (ஏ)",
        detail: "Closes on 'மாயுமே' (Egara Eeru — signature Asiriyappa close)",
        status: "PASS"
      },
      pureIyarseerFootScan: {
        label: "Pure Iyarseer Foot Scan",
        lines: [
          "L1: மலைமேல் (புளிமா) | யாமம் (தேமா) | மைமுகில் (கூவிளம்) | தழுவ (புளிமா)",
          "L2: நிலைகொள் (புளிமா) | கூதிர் (தேமா) | முன்பனி (கூவிளம்) | நிறைய (புளிமா)",
          "L3: இணைவும் (புளிமா) | சீரும் (தேமா) | இன்னீர் (தேமா) | ஈனும் (தேமா)",
          "L4: துணைதரு (கருவிளம்) | புணர்ச்சி (புளிமா) | தொல்புவி (கூவிளம்) | புரக்கும் (புளிமா)",
          "L5: குன்றும் (தேமா) | கூதிரும் (கூவிளம்) | குலையின் (புளிமா)",
          "L6: நன்றும் (தேமா) | ஆக்கமும் (கூவிளம்) | நலிந்து (புளிமா) | மாயுமே (கூவிளம்)"
        ],
        status: "PASS (23/23 pure 2-asai Iyarseers)"
      },
      asiriyathalai: {
        label: "Asiriyathalai (தளை)",
        detail:
          "Every internal linkage across all 6 lines is pure Nerondra Asiriyathalai (மா + நேர்) or Niraiondra Asiriyathalai (விளம் + நிரை)",
        status: "PASS (17/17 internal bonds)"
      },
      coupletRhyme: {
        label: "Couplet Rhyme (Edugai)",
        detail:
          "L1-L2: மலைமேல் / நிலைகொள் | L3-L4: இணைவும் / துணைதரு | L5-L6: குன்றும் / நன்றும்",
        status: "PASS (Exact vowel-length match)"
      },
      alliteration: {
        label: "Alliteration (Monai)",
        detail:
          "L1: மலைமேல்/மைமுகில் | L2: நிலைகொள்/நிறைய | L3: இணைவும்/இன்னீர்/ஈனும் | L4: துணைதரு/தொல்புவி & புணர்ச்சி/புரக்கும் | L5: குன்றும்/கூதிரும்/குலையின் | L6: நன்றும்/நலிந்து",
        status: "PASS (All 6 lines)"
      },
      muthalPorulVerification: {
        label: "Muthal Porul Verification",
        land: "மலை, குன்று (Mountains & High Peaks)",
        season: "கூதிர், முன்பனி (Cool Autumn & Early Dew)",
        time: "யாமம் (Midnight)",
        karupporulExclusion:
          "Flora (Kurinji bloom), bees, honey, and mountain wildlife cleanly reserved for P-06",
        status: "PASS"
      }
    }
  },

  /* --------------------------------------------------------------------------
     POEM 02 — MULLAI (FORESTS & PASTORAL LANDS · MUTHAL PORUL)
     -------------------------------------------------------------------------- */
  {
    /* --- A. [POEM_START] COMPLETE 9-FIELD CLASSIFICATION BLUEPRINT --- */
    poemBlueprint: {
      id: "P-02",
      poemNumber: "பாடல் 02 (Poem 02)",
      uripporul: "புணர்தல் (Union: Harmony, Alignment, Symbiosis & Co-creation)",
      porulType: "முதற்பொருள் (Space & Time)",
      tinai: "முல்லை (Forests & Pastoral Lands)",
      nilam: "காடும் காடு சார்ந்த இடமும் — செம்புலம் (Forests, Woodlands & Fertile Red Earth)",
      perumpozhuthu: "கார் காலம் (Monsoon / Rainy Season — ஆவணி, புரட்டாசி)",
      sirupozhuthu: "மாலை (Evening / Dusk — 6:00 PM to 10:00 PM)",
      stamp:
        "P-02 · புணர்தல் (Union: Harmony, Alignment, Symbiosis & Co-creation) · முதற்பொருள் (Space & Time) · முல்லை (Forests & Pastoral Lands)"
    },

    /* --- B. QUICK-ACCESS ENGINE KEYS --- */
    id: "P-02",
    number: "02",
    poemNumberLabel: "பாடல் 02 (Poem 02)",
    tinaiKey: "mullai",
    tinaiTamil: "முல்லை",
    tinaiEng: "Mullai — Forests & Pastoral Lands",
    tinaiFull: "முல்லை (Forests & Pastoral Lands)",
    uripporul: "புணர்தல் (Union: Harmony, Alignment, Symbiosis & Co-creation)",
    porul: "முதற்பொருள் (Space & Time)",
    stamp:
      "P-02 · புணர்தல் (Union: Harmony, Alignment, Symbiosis & Co-creation) · முதற்பொருள் (Space & Time) · முல்லை (Forests & Pastoral Lands)",
    nilam: "காடும் காடு சார்ந்த இடமும் — செம்புலம் (Forests, Woodlands & Fertile Red Earth)",
    perumpozhuthu: "கார் காலம் (Monsoon / Rainy Season — ஆவணி, புரட்டாசி)",
    sirupozhuthu: "மாலை (Evening / Dusk — 6:00 PM to 10:00 PM)",

    /* --- C. VISUAL ASSET PATH & CAPTION --- */
    image: "assets/images/intro-p02.jpg",
    imageCaption:
      "நிலம்: காடும் காடு சார்ந்த இடமும் (செம்புலம்) · பெரும்பொழுது: கார் காலம் (ஆவணி, புரட்டாசி) · சிறுபொழுது: மாலை (6:00 PM – 10:00 PM)",

    /* --- D. [READER_VIEW — வாசகர் பார்வை] --- */
    readerViewLabel: "வாசகர் பார்வை · Reader View",
    lines: [
      "கானம் மாலை கார்முகில் தழுவ",
      "வானம் செம்புலம் வளமுறப் புணரும்",
      "சீர்கொள் காலமும் செறிந்திடும் இயைபும்",
      "பார்மேல் ஆக்கமாம் பெருந்துணை படைக்கும்",
      "காடும் மாரியும் குலையின்",
      "வாடும் செம்புலம் வளமும் வற்றுமே."
    ],
    transliteration: [
      "Kāṉam mālai kārmugil thazhuva",
      "Vāṉam sempulam vaḷamuṟap puṇarum",
      "Sīrkoḷ kālamum seṟindhiḍum iyaibum",
      "Pārmēl ākkamām perundhuṇai paḍaikkum",
      "Kāḍum māriyum kulaiyiṉ",
      "Vāḍum sempulam vaḷamum vaṟṟumē."
    ],
    glossary: [
      { word: "கானம்", meaning: "காடு (Forest / Woodland)" },
      { word: "செம்புலம்", meaning: "செம்மண் நிலம் (Fertile Red Earth)" },
      { word: "இயைபு", meaning: "இணக்கம் (Harmony)" },
      { word: "ஆக்கம்", meaning: "கூட்டுப்படைப்பு / வளர்ச்சி (Co-creation / Flourishing)" },
      { word: "மாரி", meaning: "கார்கால மழை (Monsoon Rain)" }
    ],
    tamilExplanation:
      "முல்லை நிலத்துக் காட்டை (கானம்) மாலைப் பொழுதில் கார்கால மேகங்கள் (கார்முகில்) தழுவி நிற்கும்போது, வானமும் செம்மண் பூமியும் (செம்புலம்) வளம் பெருகும் வகையில் ஒன்றோடொன்று இணைகின்றன (புணரும்). இவ்வாறு ஒத்திசைவு கொண்ட கால ஒழுங்கும் (சீர்கொள் காலமும்), ஆழமாகச் செறிந்த இணக்கமும் (செறிந்திடும் இயைபும்) ஒன்றுசேரும்போது, இப்புவியின் மேல் (பார்மேல்) கூட்டுப்படைப்பாகிய (ஆக்கமாம்) மாபெரும் உயிர்த்துணை வாழ்வை (பெருந்துணை) அவை உருவாக்குகின்றன (படைக்கும்). ஆனால், மனிதத் தலையீட்டால் காடும் (காடும்) அதன் பருவமழை ஒழுங்கும் (மாரியும்) சிதைந்துபோனால் (குலையின்), வளமான செம்மண் நிலம் வறண்டு வாடிவிடும்; அதன் உயிர்வளமும் முற்றிலும் வற்றிப்போகும்.",
    englishExplanation:
      "As dark monsoon clouds (Karmugil) embrace the forest (Kanam) at evening dusk (Maalai), sky and fertile red earth (Sempulam) unite in richness. When aligned seasonal timing (Seerkol Kaalam) and deep-rooted harmony (Iyaibu) converge, they co-create (Padaikkum) a vast, generative symbiosis (Perundhunai) across the Earth. Yet if both the forests and the rhythm of the monsoon fracture (Kulaiyin), the living red soil withers into barrenness, and its fertility dries up completely.",
    greenThinking:
      "Forests and monsoons operate as a two-way atmospheric contract: trees transpire moisture that pulls rain inland, while timely monsoon showers awaken dormant soil life and replenish deep woodland water tables. Alignment with seasonal timing achieves effortlessly in one dusk what human engineering cannot replicate by force. When deforestation, land fragmentation, and climate-driven global warming shatter this Mullai Muthal Porul bond, erratic monsoons strike exposed earth—stripping topsoil, baking fertile red soil into lifeless crust, and accelerating ecological collapse and biodiversity loss.",
    quoteTamil:
      "கால ஒழுங்கும் கானக இணக்கமும் கூடிப் படைக்கும் வளத்தை, காடும் மழையும் சிதையும்போது எச்சக்தியாலும் மீட்க இயலாது.",
    quoteEng:
      "What aligned seasons and living forests co-create in a single monsoon dusk vanishes into dry dust the moment their bond is broken.",

    /* --- E. [SCHOLAR_VIEW — புலவர் பார்வை · யாப்பிலக்கணப் பின்னிணைப்பு] --- */
    scholarView: {
      sectionTitle: "புலவர் பார்வை · யாப்பிலக்கணப் பின்னிணைப்பு (Scholar View)",
      auditTitle: "Prosody & Structural Audit Checkpoints",
      meterAndSeerCount: {
        label: "Meter & Seer Count",
        detail:
          "Nerisai Asiriyappa — 4, 4, 4, 4, 3, 4 (23 seers total; Line 5 strictly Eetrayaladi Muchcheer)",
        status: "PASS"
      },
      classicalEnding: {
        label: "Classical Ending (ஏ)",
        detail: "Closes on 'வற்றுமே' (Egara Eeru — signature Asiriyappa close)",
        status: "PASS"
      },
      pureIyarseerFootScan: {
        label: "Pure Iyarseer Foot Scan",
        lines: [
          "L1: கானம் (தேமா) | மாலை (தேமா) | கார்முகில் (கூவிளம்) | தழுவ (புளிமா)",
          "L2: வானம் (தேமா) | செம்புலம் (கூவிளம்) | வளமுறப் (கருவிளம்) | புணரும் (புளிமா)",
          "L3: சீர்கொள் (தேமா) | காலமும் (கூவிளம்) | செறிந்திடும் (கருவிளம்) | இயைபும் (புளிமா)",
          "L4: பார்மேல் (தேமா) | ஆக்கமாம் (கூவிளம்) | பெருந்துணை (கருவிளம்) | படைக்கும் (புளிமா)",
          "L5: காடும் (தேமா) | மாரியும் (கூவிளம்) | குலையின் (புளிமா)",
          "L6: வாடும் (தேமா) | செம்புலம் (கூவிளம்) | வளமும் (புளிமா) | வற்றுமே (கூவிளம்)"
        ],
        status: "PASS (23/23 pure 2-asai Iyarseers)"
      },
      asiriyathalai: {
        label: "Asiriyathalai (தளை)",
        detail:
          "17/17 internal bonds and 5/5 cross-line bonds (22/22 total) are pure Nerondra Asiriyathalai (மா + நேர்) or Niraiondra Asiriyathalai (விளம் + நிரை)",
        status: "PASS"
      },
      coupletRhyme: {
        label: "Couplet Rhyme (Edugai)",
        detail:
          "L1-L2: கானம் / வானம் | L3-L4: சீர்கொள் / பார்மேல் | L5-L6: காடும் / வாடும்",
        status: "PASS (Exact vowel-length & consonant match)"
      },
      alliteration: {
        label: "Alliteration (Monai)",
        detail:
          "L1: கானம்/கார்முகில் | L2: வானம்/வளமுறப் | L3: சீர்கொள்/செறிந்திடும் | L4: பார்மேல்/பெருந்துணை/படைக்கும் | L5: காடும்/குலையின் | L6: வாடும்/வளமும்/வற்றுமே",
        status: "PASS (All 6 lines)"
      },
      muthalPorulVerification: {
        label: "Muthal Porul Verification",
        land: "கானம், செம்புலம், காடு (Forests & Red Earth)",
        season: "கார்முகில், மாரி (Kaar / Monsoon)",
        time: "மாலை (Evening / Dusk)",
        karupporulExclusion:
          "Flora (Mullai jasmine), deer, herds, and forest streams cleanly reserved for P-07",
        status: "PASS"
      }
    }
  },

  /* --------------------------------------------------------------------------
     POEM 03 — MARUTHAM (FERTILE AGRICULTURAL PLAINS · MUTHAL PORUL)
     -------------------------------------------------------------------------- */
  {
    /* --- A. [POEM_START] COMPLETE 9-FIELD CLASSIFICATION BLUEPRINT --- */
    poemBlueprint: {
      id: "P-03",
      poemNumber: "பாடல் 03 (Poem 03)",
      uripporul: "புணர்தல் (Union: Harmony, Alignment, Symbiosis & Co-creation)",
      porulType: "முதற்பொருள் (Space & Time)",
      tinai: "மருதம் (Fertile Agricultural Plains)",
      nilam:
        "வயலும் வயல் சார்ந்த இடமும் — வண்டல், வயல்வெளி, தீம்புனல் சமவெளி (Fertile Alluvial Plains & River Valleys)",
      perumpozhuthu: "ஆறு பெரும்பொழுதுகளும் — அறுவகைப் பருவமும் (All Six Seasons Year-Round)",
      sirupozhuthu: "வைகறை (Dawn — 2:00 AM to 6:00 AM)",
      stamp:
        "P-03 · புணர்தல் (Union: Harmony, Alignment, Symbiosis & Co-creation) · முதற்பொருள் (Space & Time) · மருதம் (Fertile Agricultural Plains)"
    },

    /* --- B. QUICK-ACCESS ENGINE KEYS --- */
    id: "P-03",
    number: "03",
    poemNumberLabel: "பாடல் 03 (Poem 03)",
    tinaiKey: "marutham",
    tinaiTamil: "மருதம்",
    tinaiEng: "Marutham — Fertile Agricultural Plains",
    tinaiFull: "மருதம் (Fertile Agricultural Plains)",
    uripporul: "புணர்தல் (Union: Harmony, Alignment, Symbiosis & Co-creation)",
    porul: "முதற்பொருள் (Space & Time)",
    stamp:
      "P-03 · புணர்தல் (Union: Harmony, Alignment, Symbiosis & Co-creation) · முதற்பொருள் (Space & Time) · மருதம் (Fertile Agricultural Plains)",
    nilam:
      "வயலும் வயல் சார்ந்த இடமும் — வண்டல், வயல்வெளி, தீம்புனல் சமவெளி (Fertile Alluvial Plains & River Valleys)",
    perumpozhuthu: "ஆறு பெரும்பொழுதுகளும் — அறுவகைப் பருவமும் (All Six Seasons Year-Round)",
    sirupozhuthu: "வைகறை (Dawn — 2:00 AM to 6:00 AM)",

    /* --- C. VISUAL ASSET PATH & CAPTION --- */
    image: "assets/images/intro-p03.jpg",
    imageCaption:
      "நிலம்: வயலும் வயல் சார்ந்த இடமும் (வண்டல், வயல்வெளி, தீம்புனல் சமவெளி) · பெரும்பொழுது: ஆறு பெரும்பொழுதுகளும் · சிறுபொழுது: வைகறை (2:00 AM – 6:00 AM)",

    /* --- D. [READER_VIEW — வாசகர் பார்வை] --- */
    readerViewLabel: "வாசகர் பார்வை · Reader View",
    lines: [
      "வண்டல் வைகறை வயல்வெளி தழுவ",
      "மண்டிய அறுவகைப் பருவமும் மருவும்",
      "தீம்புனல் நெறியொடு திகழ்ந்திடும் இயைபு",
      "பூம்புவி புணர்நலம் பெருந்துணை படைத்திடும்",
      "வயலொடு பருவமும் வலிகெடின்",
      "பயன்தரு பெருவளம் சிதைந்து சாயுமே."
    ],
    transliteration: [
      "Vaṇḍal vaigaṟai vayalveḷi thazhuva",
      "Maṇḍiya aṟuvagaip paruvamum maruvum",
      "Thīmpunal neṟiyoḍu thigazhndhiḍum iyaibu",
      "Pūmpuvi puṇarnalam perundhuṇai paḍaitthiḍum",
      "Vayaloḍu paruvamum valigeḍiṉ",
      "Payaṉdharu peruvaḷam sidhaindhu sāyumē."
    ],
    glossary: [
      { word: "வண்டல்", meaning: "வளமான ஆற்றுமண் (Alluvial Silt)" },
      { word: "வைகறை", meaning: "விடியற்காலை (Dawn)" },
      { word: "மருவும்", meaning: "இணங்கிச் சேரும் (Unites Harmoniously)" },
      {
        word: "தீம்புனல்",
        meaning: "இனிய நன்னீர் (Sweet Flowing Water — Tolkappiyam's signature Marutham term)"
      },
      { word: "வலிகெடின்", meaning: "ஆற்றல் குன்றினால் (If Vitality Weakens)" }
    ],
    tamilExplanation:
      "மருத நிலத்தின் வளமான ஆற்று வண்டல் மண்ணும் விடியற்காலைப் பொழுதும் (வைகறை) பரந்த வயல்வெளியைத் தழுவி நிற்கும்போது, செழிப்பு மிகுந்த (மண்டிய) ஆறு பருவகாலங்களும் (அறுவகைப் பருவமும்) ஒன்றோடொன்று இணங்கிச் சேர்கின்றன (மருவும்). இனிய நன்னீரின் (தீம்புனல்) ஒழுங்கு நெறியோடு (நெறியொடு) ஒளிரும் இந்த இயற்கை இணக்கம் (இயைபு), பூக்கும் இப்புவியெங்கும் (பூம்புவி) ஒன்றுகூடும் நலத்தையும் (புணர்நலம்) மாபெரும் உயிர்த்துணை வாழ்வையும் (பெருந்துணை) தொடர்ந்து கூட்டுப்படைப்பாக உருவாக்குகிறது (படைத்திடும்). ஆனால், வயல்வெளி நிலமும் அதன் ஆறு பருவங்களின் இயற்கை ஒழுங்கும் தம் ஆற்றலை இழந்து கெட்டுப்போனால் (வலிகெடின்), உலகுக்குப் பயன் தரும் அப்பெரும் செழிப்பு முழுவதும் சிதைந்து வீழ்ந்துவிடும் (சாயுமே).",
    englishExplanation:
      "As rich alluvial silt (Vandal) and early dawn (Vaikarai) embrace the open plains (Vayalveli), all six abundant seasons (Aruvagai Paruvam) mingle in continuous harmony (Maruvum). This living harmony (Iyaibu), shining through the natural alignment (Neri) of sweet flowing waters (Theempunal), co-creates (Padaitthidum) unifying well-being (Punarnalam) and enduring symbiosis (Perundhunai) across the blooming Earth (Poompuvi). Yet if the fertile plains and the strength of their seasonal cycles lose vitality (Valigedin), that life-giving abundance fractures and collapses (Saayume).",
    greenThinking:
      "Fertile river plains are humanity's year-round nourishment engines precisely because they align all six seasons with living alluvial soil, dawn moisture, and flowing freshwater. Notice the classical echo woven into Line 3: Tolkappiyar himself called Marutham the \"sweet-water world\" (தீம்புனல் உலகம்). Prosperity endures only while human settlements remain partners to this soil-water-season triad. When industrial chemical overload, concrete encroachment over floodplains and wetlands, river pollution, and climate-driven heat extremes strip the soil and derail seasonal cycles, the result is dead rivers, vanishing fertility, and global food-system fragility.",
    quoteTamil:
      "ஆறு பருவமும் ஆற்றுமண்ணும் நெறிபட இணையும் வயல்வெளியே, தலைமுறை தாண்டும் உணவையும் உயிர்த்துணையையும் படைக்கும்.",
    quoteEng:
      "When alluvial plains, sweet waters, and all six seasons align in order, they co-create abundance across generations—break their vitality, and prosperity itself collapses.",

    /* --- E. [SCHOLAR_VIEW — புலவர் பார்வை · யாப்பிலக்கணப் பின்னிணைப்பு] --- */
    scholarView: {
      sectionTitle: "புலவர் பார்வை · யாப்பிலக்கணப் பின்னிணைப்பு (Scholar View)",
      auditTitle: "Prosody & Structural Audit Checkpoints",
      meterAndSeerCount: {
        label: "Meter & Seer Count",
        detail:
          "Nerisai Asiriyappa — 4, 4, 4, 4, 3, 4 (23 seers total; Line 5 strictly Eetrayaladi Muchcheer)",
        status: "PASS"
      },
      classicalEnding: {
        label: "Classical Ending (ஏ)",
        detail: "Closes on 'சாயுமே' (Egara Eeru — signature Asiriyappa close)",
        status: "PASS"
      },
      pureIyarseerFootScan: {
        label: "Pure Iyarseer Foot Scan",
        lines: [
          "L1: வண்டல் (தேமா) | வைகறை (கூவிளம்) | வயல்வெளி (கருவிளம்) | தழுவ (புளிமா)",
          "L2: மண்டிய (கூவிளம்) | அறுவகைப் (கருவிளம்) | பருவமும் (கருவிளம்) | மருவும் (புளிமா)",
          "L3: தீம்புனல் (கூவிளம்) | நெறியொடு (கருவிளம்) | திகழ்ந்திடும் (கருவிளம்) | இயைபு (புளிமா)",
          "L4: பூம்புவி (கூவிளம்) | புணர்நலம் (கருவிளம்) | பெருந்துணை (கருவிளம்) | படைத்திடும் (கருவிளம்)",
          "L5: வயலொடு (கருவிளம்) | பருவமும் (கருவிளம்) | வலிகெடின் (கருவிளம்)",
          "L6: பயன்தரு (கருவிளம்) | பெருவளம் (கருவிளம்) | சிதைந்து (புளிமா) | சாயுமே (கூவிளம்)"
        ],
        status: "PASS (23/23 pure 2-asai Iyarseers)"
      },
      asiriyathalai: {
        label: "Asiriyathalai (தளை)",
        detail:
          "17/17 internal bonds and 5/5 cross-line bonds (22/22 total) are pure Nerondra Asiriyathalai (மா + நேர்) or Niraiondra Asiriyathalai (விளம் + நிரை)",
        status: "PASS"
      },
      coupletRhyme: {
        label: "Couplet Rhyme (Edugai)",
        detail:
          "L1-L2: வண்டல் / மண்டிய | L3-L4: தீம்புனல் / பூம்புவி | L5-L6: வயலொடு / பயன்தரு",
        status: "PASS (Exact vowel-length & consonant match)"
      },
      alliteration: {
        label: "Alliteration (Monai)",
        detail:
          "L1: வண்டல்/வைகறை/வயல்வெளி | L2: மண்டிய/மருவும் | L3: தீம்புனல்/திகழ்ந்திடும் | L4: பூம்புவி/புணர்நலம்/பெருந்துணை/படைத்திடும் (quadruple) | L5: வயலொடு/வலிகெடின் | L6: பயன்தரு/பெருவளம் & சிதைந்து/சாயுமே",
        status: "PASS (All 6 lines)"
      },
      muthalPorulVerification: {
        label: "Muthal Porul Verification",
        land: "வண்டல், வயல்வெளி, வயல், தீம்புனல் (Alluvial Plains & River Valleys)",
        season: "அறுவகைப் பருவமும் (All Six Seasons)",
        time: "வைகறை (Dawn)",
        karupporulExclusion:
          "Paddy, lotus, water buffaloes, ponds, and farmers cleanly reserved for P-08",
        status: "PASS"
      }
    }
  },

  /* --------------------------------------------------------------------------
     POEM 04 — NEITHAL (SEASHORE & COASTAL REGION · MUTHAL PORUL)
     -------------------------------------------------------------------------- */
  {
    /* --- A. [POEM_START] COMPLETE 9-FIELD CLASSIFICATION BLUEPRINT --- */
    poemBlueprint: {
      id: "P-04",
      poemNumber: "பாடல் 04 (Poem 04)",
      uripporul: "புணர்தல் (Union: Harmony, Alignment, Symbiosis & Co-creation)",
      porulType: "முதற்பொருள் (Space & Time)",
      tinai: "நெய்தல் (Seashore & Coastal Region)",
      nilam:
        "கடலும் கடல் சார்ந்த இடமும் — அலைகடல், பெருமணல், உவர்க்கழி (Sandy Beaches, Salt Marshes, Lagoons & Coastal Waters)",
      perumpozhuthu: "ஆறு பெரும்பொழுதுகளும் — அறுவகைப் பருவமும் (All Six Seasons Year-Round)",
      sirupozhuthu: "எற்பாடு — எற்படு பொழுது (Late Afternoon / Sunset — 2:00 PM to 6:00 PM)",
      stamp:
        "P-04 · புணர்தல் (Union: Harmony, Alignment, Symbiosis & Co-creation) · முதற்பொருள் (Space & Time) · நெய்தல் (Seashore & Coastal Region)"
    },

    /* --- B. QUICK-ACCESS ENGINE KEYS --- */
    id: "P-04",
    number: "04",
    poemNumberLabel: "பாடல் 04 (Poem 04)",
    tinaiKey: "neithal",
    tinaiTamil: "நெய்தல்",
    tinaiEng: "Neithal — Seashore & Coastal Region",
    tinaiFull: "நெய்தல் (Seashore & Coastal Region)",
    uripporul: "புணர்தல் (Union: Harmony, Alignment, Symbiosis & Co-creation)",
    porul: "முதற்பொருள் (Space & Time)",
    stamp:
      "P-04 · புணர்தல் (Union: Harmony, Alignment, Symbiosis & Co-creation) · முதற்பொருள் (Space & Time) · நெய்தல் (Seashore & Coastal Region)",
    nilam:
      "கடலும் கடல் சார்ந்த இடமும் — அலைகடல், பெருமணல், உவர்க்கழி (Sandy Beaches, Salt Marshes, Lagoons & Coastal Waters)",
    perumpozhuthu: "ஆறு பெரும்பொழுதுகளும் — அறுவகைப் பருவமும் (All Six Seasons Year-Round)",
    sirupozhuthu: "எற்பாடு — எற்படு பொழுது (Late Afternoon / Sunset — 2:00 PM to 6:00 PM)",

    /* --- C. VISUAL ASSET PATH & CAPTION --- */
    image: "assets/images/intro-p04.jpg",
    imageCaption:
      "நிலம்: கடலும் கடல் சார்ந்த இடமும் (அலைகடல், பெருமணல், உவர்க்கழி) · பெரும்பொழுது: ஆறு பெரும்பொழுதுகளும் · சிறுபொழுது: எற்பாடு (2:00 PM – 6:00 PM)",

    /* --- D. [READER_VIEW — வாசகர் பார்வை] --- */
    readerViewLabel: "வாசகர் பார்வை · Reader View",
    lines: [
      "அலைகடல் பெருமணல் உவர்க்கழி அணைந்திட",
      "நிலைபெறும் அறுவகைப் பருவமும் நிகழும்",
      "எற்படு பொழுதினில் இருநிலை இயைய",
      "நற்புணர் நெறியொடு நலந்துணை பெருக்கிடும்",
      "கடலொடு பருவமும் கலங்கிடின்",
      "படர்புவி பயன்வளம் பழுதுறக் கரையுமே."
    ],
    transliteration: [
      "Alaikaḍal perumaṇal uvarkkazhi aṇaindhiḍa",
      "Nilaipeṟum aṟuvagaip paruvamum nigazhum",
      "Eṟpaḍu pozhudhiṉil irunilai iyaiya",
      "Naṟpuṇar neṟiyoḍu nalandhuṇai perukkiḍum",
      "Kaḍaloḍu paruvamum kalaṅgiḍiṉ",
      "Paḍarpuvi payaṉvaḷam pazhudhuṟak karaiyumē."
    ],
    glossary: [
      {
        word: "பெருமணல்",
        meaning: "பரந்த கடற்கரை மணல்வெளி (Vast Sandy Shore — Tolkappiyam's exact Neithal term)"
      },
      { word: "உவர்க்கழி", meaning: "கடற்கழி / உப்புநீர் ஏரி (Saltwater Lagoon / Tidal Marsh)" },
      {
        word: "எற்படு பொழுது",
        meaning: "எற்பாடு / கதிர் மறையும் பிற்பகல் (Afternoon / Sunset Hour)"
      },
      {
        word: "இருநிலை",
        meaning:
          "கடலும் நிலமும் / உவர்நீரும் நன்னீரும் ஆகிய இரு இயல்புகள் (Two Opposing Realms: Sea & Land / Brine & Freshwater)"
      },
      { word: "படர்புவி", meaning: "விரிந்த பூமி (Sprawling Earth)" },
      { word: "கரையுமே", meaning: "அரித்து அழியும் / கரைந்து மறையும் (Erodes / Dissolves Away)" }
    ],
    tamilExplanation:
      "நெய்தல் நிலத்தில் அலைவீசும் கடலும் (அலைகடல்), பரந்த மணற்கரையும் (பெருமணல்), உப்புநீர்க் கழிமுகங்களும் (உவர்க்கழி) ஒன்றையொன்று தழுவி அணைக்கும்போது, நிலையான ஆறு பருவகாலங்களும் (அறுவகைப் பருவமும்) தடையின்றித் தொடர்ந்து நிகழ்கின்றன. கதிரவன் சாயும் எற்பாடு பொழுதில் (எற்படு பொழுதினில்), நிலமும் கடலும் ஆகிய இருவேறு இயல்புகள் (இருநிலை) முரண்படாமல் இணக்கமாகச் சேரும்போது (இயைய), அந்த நல்லிணைவும் ஒழுங்கு நெறியும் (நற்புணர் நெறியொடு) வாழ்வளிக்கும் கூட்டுத் துணையைப் (நலந்துணை) பல்கிப் பெருக்கிப் படைக்கின்றன (பெருக்கிடும்). ஆனால், பேராசையாலும் மாசுபாட்டாலும் கடலொடு அதன் பருவ ஒழுங்கும் நிலைதடுமாறிக் கலங்கிப்போனால் (கலங்கிடின்), விரிந்த இப்பூமியின் பயன்தரும் வளமெல்லாம் சிதைவுற்று (பழுதுறக்) கடல் அரிப்பதுபோலக் கரைந்து அழிந்துவிடும் (கரையுமே).",
    englishExplanation:
      "As the wave-swept sea (Alaikadal), vast sandy shoreline (Perumanal), and saltwater lagoons (Uvarkazhi) embrace one another, all six steadfast seasons (Aruvagai Paruvam) unfold in unbroken rhythm. At the afternoon sunset hour (Erpadu Pozhudhu — Erpaadu), when two opposing realms—land and ocean, freshwater and brine (Irunilai)—harmonize (Iyaiya), their noble union (Narpunar) and ordered alignment (Neri) co-create and multiply (Perukkidum) life-sustaining symbiosis (Nalandhunai). Yet if the sea and the seasons are thrown into turmoil (Kalangidin), the fruitful richness of the sprawling Earth fractures (Pazhudhura) and erodes away (Karaiyume).",
    greenThinking:
      "Coastlines are Earth's grandest proof that the meeting of opposites creates the richest nursery of life—provided neither force tries to erase the other. Echoing Tolkappiyar's classical phrase பெருமணல் உலகம் (\"the vast-sand world\"), Neithal shows how tides, beaches, and salt lagoons work across all six seasons as planetary shock absorbers and carbon-storing estuaries. When human settlements disturb this coastal Muthal Porul—through wetland reclamation, concrete coastal encroachment, plastic and sewage dumping, sand mining, and ocean warming—the harmony between land and sea breaks, unleashing coastal erosion, rising storm surges, coral bleaching, and collapsing marine ecosystems.",
    quoteTamil:
      "கடலும் கரையும் ஆறு பருவமும் இணக்கமாய் அணையும் எல்லையிலேயே உலகின் உயிர்வளம் பெருகும்; கடலொழுங்கு கலங்கினால் புவிவளமும் கரைந்தழியும்.",
    quoteEng:
      "At the shoreline where opposites unite across all six seasons, life multiplies—throw the sea and seasons into turmoil, and Earth's abundance erodes away.",

    /* --- E. [SCHOLAR_VIEW — புலவர் பார்வை · யாப்பிலக்கணப் பின்னிணைப்பு] --- */
    scholarView: {
      sectionTitle: "புலவர் பார்வை · யாப்பிலக்கணப் பின்னிணைப்பு (Scholar View)",
      auditTitle: "Prosody & Structural Audit Checkpoints",
      meterAndSeerCount: {
        label: "Meter & Seer Count",
        detail:
          "Nerisai Asiriyappa — 4, 4, 4, 4, 3, 4 (23 seers total; Line 5 strictly Eetrayaladi Muchcheer)",
        status: "PASS"
      },
      classicalEnding: {
        label: "Classical Ending (ஏ)",
        detail: "Closes on 'கரையுமே' (Egara Eeru — evoking literal coastal erosion/dissolution)",
        status: "PASS"
      },
      pureIyarseerFootScan: {
        label: "Pure Iyarseer Foot Scan",
        lines: [
          "L1: அலைகடல் (கருவிளம்) | பெருமணல் (கருவிளம்) | உவர்க்கழி (கருவிளம்) | அணைந்திட (கருவிளம்)",
          "L2: நிலைபெறும் (கருவிளம்) | அறுவகைப் (கருவிளம்) | பருவமும் (கருவிளம்) | நிகழும் (புளிமா)",
          "L3: எற்படு (கூவிளம்) | பொழுதினில் (கருவிளம்) | இருநிலை (கருவிளம்) | இயைய (புளிமா)",
          "L4: நற்புணர் (கூவிளம்) | நெறியொடு (கருவிளம்) | நலந்துணை (கருவிளம்) | பெருக்கிடும் (கருவிளம்)",
          "L5: கடலொடு (கருவிளம்) | பருவமும் (கருவிளம்) | கலங்கிடின் (கருவிளம்)",
          "L6: படர்புவி (கருவிளம்) | பயன்வளம் (கருவிளம்) | பழுதுறக் (கருவிளம்) | கரையுமே (கருவிளம்)"
        ],
        status: "PASS (23/23 pure 2-asai Iyarseers)"
      },
      asiriyathalai: {
        label: "Asiriyathalai (தளை)",
        detail:
          "17/17 internal bonds and 5/5 cross-line bonds (22/22 total) are pure Nerondra Asiriyathalai (மா + நேர்) or Niraiondra Asiriyathalai (விளம் + நிரை)",
        status: "PASS"
      },
      coupletRhyme: {
        label: "Couplet Rhyme (Edugai)",
        detail:
          "L1-L2: அலைகடல் / நிலைபெறும் | L3-L4: எற்படு / நற்புணர் | L5-L6: கடலொடு / படர்புவி",
        status: "PASS (Exact vowel-length & consonant match)"
      },
      alliteration: {
        label: "Alliteration (Monai)",
        detail:
          "L1: அலைகடல்/அணைந்திட | L2: நிலைபெறும்/நிகழும் | L3: எற்படு/இருநிலை/இயைய | L4: நற்புணர்/நெறியொடு/நலந்துணை | L5: கடலொடு/கலங்கிடின் | L6: படர்புவி/பயன்வளம்/பழுதுறக்",
        status: "PASS (All 6 lines)"
      },
      muthalPorulVerification: {
        label: "Muthal Porul Verification",
        land: "அலைகடல், பெருமணல், உவர்க்கழி (Sea, Vast Shore & Saltwater Lagoon)",
        season: "அறுவகைப் பருவமும் (All Six Seasons)",
        time: "எற்படு பொழுதினில் (Late Afternoon / Sunset — Erpaadu)",
        karupporulExclusion:
          "Mangroves, Punnai trees, crabs, sand-wells, and fisherfolk cleanly reserved for P-09",
        status: "PASS"
      }
    }
  },

  /* --------------------------------------------------------------------------
     POEM 05 — PALAI (ARID DRYLANDS & WASTELAND · MUTHAL PORUL)
     -------------------------------------------------------------------------- */
  {
    /* --- A. [POEM_START] COMPLETE 9-FIELD CLASSIFICATION BLUEPRINT --- */
    poemBlueprint: {
      id: "P-05",
      poemNumber: "பாடல் 05 (Poem 05)",
      uripporul: "புணர்தல் (Union: Harmony, Alignment, Symbiosis & Co-creation)",
      porulType: "முதற்பொருள் (Space & Time)",
      tinai: "பாலை (Arid Drylands & Wasteland)",
      nilam:
        "சுரமும் சுரம் சார்ந்த இடமும் — வறள்சுரம், கானல் (Parched Arid Drylands & Sun-baked Expanse)",
      perumpozhuthu:
        "இளவேனில், முதுவேனில், பின்பனி — வேனில், பின்பனி (Early Summer, Peak Summer & Late Dew)",
      sirupozhuthu: "நண்பகல் (Midday / High Noon — 10:00 AM to 2:00 PM)",
      stamp:
        "P-05 · புணர்தல் (Union: Harmony, Alignment, Symbiosis & Co-creation) · முதற்பொருள் (Space & Time) · பாலை (Arid Drylands & Wasteland)"
    },

    /* --- B. QUICK-ACCESS ENGINE KEYS --- */
    id: "P-05",
    number: "05",
    poemNumberLabel: "பாடல் 05 (Poem 05)",
    tinaiKey: "palai",
    tinaiTamil: "பாலை",
    tinaiEng: "Palai — Arid Drylands & Wasteland",
    tinaiFull: "பாலை (Arid Drylands & Wasteland)",
    uripporul: "புணர்தல் (Union: Harmony, Alignment, Symbiosis & Co-creation)",
    porul: "முதற்பொருள் (Space & Time)",
    stamp:
      "P-05 · புணர்தல் (Union: Harmony, Alignment, Symbiosis & Co-creation) · முதற்பொருள் (Space & Time) · பாலை (Arid Drylands & Wasteland)",
    nilam:
      "சுரமும் சுரம் சார்ந்த இடமும் — வறள்சுரம், கானல் (Parched Arid Drylands & Sun-baked Expanse)",
    perumpozhuthu:
      "இளவேனில், முதுவேனில், பின்பனி — வேனில், பின்பனி (Early Summer, Peak Summer & Late Dew)",
    sirupozhuthu: "நண்பகல் (Midday / High Noon — 10:00 AM to 2:00 PM)",

    /* --- C. VISUAL ASSET PATH & CAPTION --- */
    image: "assets/images/intro-p05.jpg",
    imageCaption:
      "நிலம்: சுரமும் சுரம் சார்ந்த இடமும் (வறள்சுரம், கானல்) · பெரும்பொழுது: இளவேனில், முதுவேனில், பின்பனி · சிறுபொழுது: நண்பகல் (10:00 AM – 2:00 PM)",

    /* --- D. [READER_VIEW — வாசகர் பார்வை] --- */
    readerViewLabel: "வாசகர் பார்வை · Reader View",
    lines: [
      "வேனில் நண்பகல் வறள்சுரம் தகிப்ப",
      "கானல் பின்பனி கனிவொடு தழுவும்",
      "வெப்பமும் அளவொடு விளங்கிடப் புணர",
      "செப்பமாம் இயைபினில் செழுந்துணை படைத்திடும்",
      "சுரமொடு பருவமும் சுடர்மிகின்",
      "உரம்கெட உயிர்நிலை உலர்வுறக் கருகுமே."
    ],
    transliteration: [
      "Vēṉil naṇpagal vaṟaḷsuram thagippa",
      "Kāṉal piṉpaṉi kaṉivoḍu thazhuvum",
      "Veppamum aḷavoḍu viḷaṅgiḍap puṇara",
      "Seppamām iyaibiṉil sezhundhuṇai paḍaitthiḍum",
      "Suramoḍu paruvamum suḍarmigiṉ",
      "Uramkeḍa uyirnilai ularvuṟak karugumē."
    ],
    glossary: [
      { word: "வேனில்", meaning: "இளவேனில் மற்றும் முதுவேனில் கோடைப் பருவம் (Early & Peak Summer)" },
      { word: "வறள்சுரம்", meaning: "வறண்ட பாலை நிலம் (Parched Arid Dryland)" },
      { word: "கானல்", meaning: "வெப்பம் சுடும் பாலைவெளி (Sun-baked Shimmering Expanse)" },
      { word: "செப்பம்", meaning: "சமநிலை / ஒழுங்கமைவு (Equilibrium / Upright Balance)" },
      { word: "சுடர்மிகின்", meaning: "வெப்பம் எல்லை மீறி மிகுந்தால் (If Heat Intensifies Beyond Measure)" },
      { word: "உலர்வுறக்", meaning: "முற்றிலும் வறண்டுபோக (Undergoing Complete Desiccation)" }
    ],
    tamilExplanation:
      "பாலை நிலத்தில் கோடைப் பருவமாகிய வேனிலும் உச்சி நண்பகல் பொழுதும் வறண்ட சுரவெளியை (வறள்சுரம்) வெப்பத்தால் தகிக்கும்போது, அதன் எதிரிணையாக வரும் பின்பனிப் பருவம் (பின்பனி) சுடும் கானல் வெளியைக் கனிவோடு தழுவிக் குளிரூட்டுகிறது. இவ்வாறு கடுமையான வெப்பமும் கூடத் தன் அளவோடு (அளவொடு) தெளிவாக ஒத்திசைந்து இணையும்போது (விளங்கிடப் புணர), அச்சமநிலையான (செப்பமாம்) இணக்கத்தில் (இயைபினில்) சிக்கனமும் வலிமையும் மிக்க செழுமையான உயிர்த்துணை (செழுந்துணை) கூட்டுப்படைப்பாக உருவாகிறது (படைத்திடும்). ஆனால், பாலை நிலத்தோடு அதன் பருவ ஒழுங்கிலும் வெப்பம் எல்லை மீறி மிகுந்துவிட்டால் (சுடர்மிகின்), மண்ணின் ஆற்றலும் தாங்குதிறனும் (உரம்கெட) குலைந்து, உயிர்வாழும் சூழல் முழுவதும் வறண்டு (உலர்வுறக்) கருகி அழிந்துவிடும் (கருகுமே).",
    englishExplanation:
      "Even as summer (Venil) and high noon (Nanpagal) scorch the arid dryland (Varalsuram), the late-dew season (Pinpani) tenderly embraces the sun-baked expanse (Kaanal) to restore moisture and thermal relief. When even fierce heat aligns within disciplined measure (Alavodu), that equilibrium-rooted harmony (Seppamaam Iyaibu) co-creates (Padaitthidum) resilient, zero-waste symbiosis (Sezhundhunai). Yet if both the dryland and its seasonal balance overheat beyond natural limits (Sudarmigin), inner resilience (Uram) breaks, and the entire web of life desiccates (Ularvura) and scorches to ruin (Karugume).",
    greenThinking:
      "Drylands prove that union and symbiosis do not require luxury—they require measure. Even under blazing midday sun, natural Palai ecosystems survive through a razor-fine contract between summer heat (Venil), cooling late dew (Pinpani), and zero-waste thrift. Classical Tamil ecology reminds us that Palai has no permanent soil of its own—it is born when Kurinji and Mullai lose moisture and canopy. When fossil-fuel excess, groundwater exhaustion, and runaway global heating push heat past nature's thermal threshold (சுடர்மிகின்), adaptive drylands cross the tipping point into lifeless desertification and wet-bulb extremes where living systems literally scorch away.",
    quoteTamil:
      "வெப்பமும் அளவோடு பின்பனியோடு இணையும் சமநிலையே வாழ்வைக் காக்கும்; வெப்பம் எல்லை மீறினால் உயிர்த்துணை அனைத்தும் கருகிவிடும்.",
    quoteEng:
      "Even fierce heat co-creates life when bound to seasonal measure; push warmth past nature's balance, and the living web scorches to ash.",

    /* --- E. [SCHOLAR_VIEW — புலவர் பார்வை · யாப்பிலக்கணப் பின்னிணைப்பு] --- */
    scholarView: {
      sectionTitle: "புலவர் பார்வை · யாப்பிலக்கணப் பின்னிணைப்பு (Scholar View)",
      auditTitle: "Prosody & Structural Audit Checkpoints",
      meterAndSeerCount: {
        label: "Meter & Seer Count",
        detail:
          "Nerisai Asiriyappa — 4, 4, 4, 4, 3, 4 (23 seers total; Line 5 strictly Eetrayaladi Muchcheer)",
        status: "PASS"
      },
      classicalEnding: {
        label: "Classical Ending (ஏ)",
        detail:
          "Closes on 'கருகுமே' (Egara Eeru — evoking thermal scorching; completes the 5-ending suite: மாயுமே, வற்றுமே, சாயுமே, கரையுமே, கருகுமே)",
        status: "PASS"
      },
      pureIyarseerFootScan: {
        label: "Pure Iyarseer Foot Scan",
        lines: [
          "L1: வேனில் (தேமா) | நண்பகல் (கூவிளம்) | வறள்சுரம் (கருவிளம்) | தகிப்ப (புளிமா)",
          "L2: கானல் (தேமா) | பின்பனி (கூவிளம்) | கனிவொடு (கருவிளம்) | தழுவும் (புளிமா)",
          "L3: வெப்பமும் (கூவிளம்) | அளவொடு (கருவிளம்) | விளங்கிடப் (கருவிளம்) | புணர (புளிமா)",
          "L4: செப்பமாம் (கூவிளம்) | இயைபினில் (கருவிளம்) | செழுந்துணை (கருவிளம்) | படைத்திடும் (கருவிளம்)",
          "L5: சுரமொடு (கருவிளம்) | பருவமும் (கருவிளம்) | சுடர்மிகின் (கருவிளம்)",
          "L6: உரம்கெட (கருவிளம்) | உயிர்நிலை (கருவிளம்) | உலர்வுறக் (கருவிளம்) | கருகுமே (கருவிளம்)"
        ],
        status: "PASS (23/23 pure 2-asai Iyarseers)"
      },
      asiriyathalai: {
        label: "Asiriyathalai (தளை)",
        detail:
          "17/17 internal bonds and 5/5 cross-line bonds (22/22 total) are pure Nerondra Asiriyathalai (மா + நேர்) or Niraiondra Asiriyathalai (விளம் + நிரை)",
        status: "PASS"
      },
      coupletRhyme: {
        label: "Couplet Rhyme (Edugai)",
        detail:
          "L1-L2: வேனில் / கானல் (வருக்க எதுகை) | L3-L4: வெப்பமும் / செப்பமாம் | L5-L6: சுரமொடு / உரம்கெட",
        status: "PASS (Exact vowel-length & consonant match)"
      },
      alliteration: {
        label: "Alliteration (Monai)",
        detail:
          "L1: வேனில்/வறள்சுரம் | L2: கானல்/கனிவொடு | L3: வெப்பமும்/விளங்கிடப் | L4: செப்பமாம்/செழுந்துணை | L5: சுரமொடு/சுடர்மிகின் | L6: உரம்கெட/உயிர்நிலை/உலர்வுறக்",
        status: "PASS (All 6 lines)"
      },
      muthalPorulVerification: {
        label: "Muthal Porul Verification",
        land: "வறள்சுரம், கானல், சுரம் (Parched Drylands & Sun-baked Expanse)",
        season: "வேனில் [இளவேனில் & முதுவேனில்], பின்பனி (Summer & Late Dew)",
        time: "நண்பகல் (Midday / High Noon)",
        karupporulExclusion:
          "Thirsty elephants, vultures, Iluppai/Paalai trees, Pathiri flowers, dried springs, and wayfarers cleanly reserved for P-10",
        status: "PASS"
      }
    }
  },

  /* ==========================================================================
     SECTION 1B — PUNARTHAL × KARUPPORUL (P-06 TO P-10)
     ========================================================================== */

  /* --------------------------------------------------------------------------
     POEM 06 — KURINJI (MOUNTAINS · KARUPPORUL)
     -------------------------------------------------------------------------- */
  {
    /* --- A. [POEM_START] COMPLETE KARUPPORUL CLASSIFICATION BLUEPRINT --- */
    poemBlueprint: {
      id: "P-06",
      poemNumber: "பாடல் 06 (Poem 06)",
      uripporul: "புணர்தல் (Union: Harmony, Alignment, Symbiosis & Co-creation)",
      porulType: "கருப்பொருள் (Natural & Cultural Elements)",
      tinai: "குறிஞ்சி (Mountains)",
      deity: "சேயோன் / முருகன் (Seyon / Murugan — Guardian of hill beauty & balance)",
      water: "அருவி நீர், சுனை நீர் (Aruvi neer, Sunai neer — Waterfalls & mountain springs)",
      trees:
        "அகில், வேங்கை, சந்தனம், தேக்கு (Agil, Vengai, Sandhanam, Thekku — Eaglewood, kino, sandalwood, teak)",
      flowers:
        "குறிஞ்சி, காந்தள் (Kurinji, Kaanthal — 12-year Strobilanthes bloom, glory lily)",
      fauna:
        "புலி, கரடி, யானை, சிங்கம் (Puli, Karadi, Yaanai, Singam — Tiger, bear, elephant, lion)",
      birds: "கிளி, மயில் (Kili, Mayil — Parrot, peacock)",
      people:
        "குறவர், குறத்தியர், வெற்பன் (Kuravar, Kuratthiyar, Verpan — Hill dwellers & stewards)",
      food: "மலைநெல், தினை, தேன் (Malainel, Thinai, Then — Hill paddy, foxtail millet, wild honey)",
      stamp:
        "P-06 · புணர்தல் (Union: Harmony, Alignment, Symbiosis & Co-creation) · கருப்பொருள் (Natural & Cultural Elements) · குறிஞ்சி (Mountains)"
    },

    /* --- B. QUICK-ACCESS ENGINE KEYS --- */
    id: "P-06",
    number: "06",
    poemNumberLabel: "பாடல் 06 (Poem 06)",
    tinaiKey: "kurinji",
    tinaiTamil: "குறிஞ்சி",
    tinaiEng: "Kurinji — Mountains",
    tinaiFull: "குறிஞ்சி (Mountains)",
    uripporul: "புணர்தல் (Union: Harmony, Alignment, Symbiosis & Co-creation)",
    porul: "கருப்பொருள் (Natural & Cultural Elements)",
    stamp:
      "P-06 · புணர்தல் (Union: Harmony, Alignment, Symbiosis & Co-creation) · கருப்பொருள் (Natural & Cultural Elements) · குறிஞ்சி (Mountains)",

    /* --- C. VISUAL ASSET PATH & CAPTION --- */
    image: "assets/images/intro-p06.jpg",
    imageCaption:
      "கருப்பொருள் · நீர்: அருவி, சுனை · மரம் & பூ: அகில், குறிஞ்சி, காந்தள் · விலங்கு & பறவை: புலி, மயில், கிளி · மக்கள் & உணவு: குறவர், தினை, தேன்",

    /* --- D. [READER_VIEW — வாசகர் பார்வை] --- */
    readerViewLabel: "வாசகர் பார்வை · Reader View",
    lines: [
      "அருவிநீர் சுனைவளம் அகிலொடு தழுவிட",
      "மருவிடும் குறிஞ்சியும் மலர்த்தேன் நல்கிடும்",
      "மயிலொடு கிளியினம் மலைப்புலி குறவரும்",
      "உயிர்த்துணை புணர்நலம் ஒழுங்குறப் படைத்திடும்",
      "சுனையொடு மரமலர் சிதைந்திடின்",
      "தினைவளம் உயிர்க்குலம் திறம்கெட மடியுமே."
    ],
    transliteration: [
      "Aruvinīr suṉaivaḷam agiloḍu thazhuviḍa",
      "Maruviḍum kuṟinjiyum malartthēṉ nalkiḍum",
      "Mayiloḍu kiḷiyiṉam malaippuli kuṟavarum",
      "Uyirtthuṇai puṇarnalam ozhuṅguṟap paḍaitthiḍum",
      "Suṉaiyoḍu maramalar sidhaindhiḍiṉ",
      "Thiṉaivaḷam uyirkkulam thiṟamkeḍa maḍiyumē."
    ],
    glossary: [
      { word: "அகில்", meaning: "நறுமணம் மிக்க மலைமரம் (Fragrant Eaglewood Tree)" },
      { word: "மருவிடும்", meaning: "இணங்கி மலரும் (Blooms in Harmony)" },
      { word: "மலைப்புலி", meaning: "குறிஞ்சி மலைக்காட்டின் புலி (Mountain Tiger — Apex Indicator of Intact Forest)" },
      { word: "உயிர்க்குலம்", meaning: "பல்லுயிர் சமூகம் (Living Web of Biodiversity)" },
      { word: "மடியுமே", meaning: "அழிந்து ஒழியும் (Perishes / Dies Out)" }
    ],
    tamilExplanation:
      "குறிஞ்சி மலையில் ஓடும் அருவிநீரும் (அருவிநீர்) வற்றாத சுனைவளமும் (சுனைவளம்) அகில், சந்தனம், வேங்கை, தேக்கு போன்ற நறுமண மலைமரங்களைத் (அகிலொடு) தழுவி நிற்கும்போது, பன்னிரண்டு ஆண்டுகளுக்கு ஒருமுறை மலரும் குறிஞ்சியும் காந்தள் முதலிய பூக்களும் இயற்கையோடு இணங்கிப் பூத்து (மருவிடும் குறிஞ்சியும்) வண்டுகளுக்கும் உலகுக்கும் தூய மலர்த்தேனை வழங்குகின்றன (மலர்த்தேன் நல்கிடும்). அம்மைவரைக் காட்டில் ஆடும் மயில்களும், கூட்டமாய்ப் பறக்கும் கிளிகளும், காட்டின் சமநிலையைக் காக்கும் மலைப்புலி, யானை, கரடி முதலிய விலங்குகளும், சேயோனைப் போற்றி வாழும் குறவர் மக்களும் ஒன்றையொன்று அழிக்காமல் உயிர்த்துணைப் புணர்நலமாக (உயிர்த்துணை புணர்நலம்) ஒழுங்குற இணைந்து கூட்டு வாழ்வைப் படைக்கின்றனர் (ஒழுங்குறப் படைத்திடும்). ஆனால், பேராசையால் மலைச்சுனைகளும் (சுனையொடு) காட்டு மரங்களும் பூக்களும் (மரமலர்) சிதைக்கப்பட்டுவிட்டால் (சிதைந்திடின்), குறவரின் தினை, மலைநெல், தேன் ஆகிய வாழ்வாதார வளமும் (தினைவளம்) அம்முழு பல்லுயிர் சமூகமும் (உயிர்க்குலம்) தம் உயிர்த்திறன் இழந்து அழிந்து மடிந்துவிடும் (மடியுமே).",
    englishExplanation:
      "As cascading waterfalls (Aruvineer) and mountain springs (Sunaivalam) embrace fragrant eaglewood and upland forests (Agilodu), the harmoniously blooming Kurinji (Maruvidum Kurinji) yields pure floral nectar and wild honey (Malartthen). Within this sacred mountain realm watched over in tradition by Seyon, peacocks (Mayil), flocks of parrots (Kiliyinam), apex mountain tigers (Malaippuli) alongside elephants and bears, and the hill-dwelling Kuravar people (Kuravarum) co-create (Padaitthidum) an ordered, aligned symbiosis (Uyirtthunai Punarnalam Ozhungura). Yet if mountain springs, forest trees, and native blossoms are destroyed (Sidhaindhidin), both traditional millet-and-honey livelihoods (Thinaivalam) and the entire living web of biodiversity (Uyirkkulam) lose their vitality and perish (Madiyume).",
    greenThinking:
      "A mountain ecosystem is a tightly braided trophic web where water, trees, pollinators, apex predators, and indigenous human stewards form a single living circuit. Waterfalls and springs nourish ancient shola trees (Agil, Sandhanam, Vengai, Thekku), whose roots lock hillside soil in place; 12-year Neelakurinji and Kaanthal blooms sustain wild bees and birds (Mayil, Kili); apex predators (Malaippuli) keep herbivore populations balanced; and traditional Kuravar communities harvest Thinai, Malainel, and wild honey with reverence (Seyon ethos) rather than extraction. When logging, monoculture plantations, invasive weeds, mining, and habitat fragmentation sever these Karupporul links, pollinators vanish, apex predators collapse, springs dry out, and indigenous livelihoods and mountain biodiversity perish together.",
    quoteTamil:
      "அருவியும் மரமும் மலரும் விலங்கும் மக்களும் ஒன்றோடொன்று துணையாய்ப் படைக்கும் உயிர்க்கூட்டே மலைவளம்; சுனையும் மரமும் சிதைந்தால் உணவும் பல்லுயிரும் உடன் மடியும்.",
    quoteEng:
      "Springs, trees, blossoms, predators, and hill stewards co-create one living web—destroy the roots and waters, and both human livelihood and biodiversity perish together.",

    /* --- E. [SCHOLAR_VIEW — புலவர் பார்வை · யாப்பிலக்கணப் பின்னிணைப்பு] --- */
    scholarView: {
      sectionTitle: "புலவர் பார்வை · யாப்பிலக்கணப் பின்னிணைப்பு (Scholar View)",
      auditTitle: "Prosody & Structural Audit Checkpoints",
      meterAndSeerCount: {
        label: "Meter & Seer Count",
        detail:
          "Nerisai Asiriyappa — 4, 4, 4, 4, 3, 4 (23 seers total; Line 5 strictly Eetrayaladi Muchcheer)",
        status: "PASS"
      },
      classicalEnding: {
        label: "Classical Ending (ஏ)",
        detail: "Closes on 'மடியுமே' (Egara Eeru — evoking biological extinction/collapse)",
        status: "PASS"
      },
      pureIyarseerFootScan: {
        label: "Pure Iyarseer Foot Scan",
        lines: [
          "L1: அருவிநீர் (கருவிளம்) | சுனைவளம் (கருவிளம்) | அகிலொடு (கருவிளம்) | தழுவிட (கருவிளம்)",
          "L2: மருவிடும் (கருவிளம்) | குறிஞ்சியும் (கருவிளம்) | மலர்த்தேன் (புளிமா) | நல்கிடும் (கூவிளம்)",
          "L3: மயிலொடு (கருவிளம்) | கிளியினம் (கருவிளம்) | மலைப்புலி (கருவிளம்) | குறவரும் (கருவிளம்)",
          "L4: உயிர்த்துணை (கருவிளம்) | புணர்நலம் (கருவிளம்) | ஒழுங்குறப் (கருவிளம்) | படைத்திடும் (கருவிளம்)",
          "L5: சுனையொடு (கருவிளம்) | மரமலர் (கருவிளம்) | சிதைந்திடின் (கருவிளம்)",
          "L6: தினைவளம் (கருவிளம்) | உயிர்க்குலம் (கருவிளம்) | திறம்கெட (கருவிளம்) | மடியுமே (கருவிளம்)"
        ],
        status: "PASS (23/23 pure 2-asai Iyarseers)"
      },
      asiriyathalai: {
        label: "Asiriyathalai (தளை)",
        detail:
          "17/17 internal bonds and 5/5 cross-line bonds (22/22 total) are pure Nerondra Asiriyathalai (மா + நேர்) or Niraiondra Asiriyathalai (விளம் + நிரை)",
        status: "PASS"
      },
      coupletRhyme: {
        label: "Couplet Rhyme (Edugai)",
        detail:
          "L1-L2: அருவிநீர் / மருவிடும் | L3-L4: மயிலொடு / உயிர்த்துணை | L5-L6: சுனையொடு / தினைவளம்",
        status: "PASS (Exact vowel-length & consonant match)"
      },
      alliteration: {
        label: "Alliteration (Monai)",
        detail:
          "L1: அருவிநீர்/அகிலொடு | L2: மருவிடும்/மலர்த்தேன் | L3: மயிலொடு/மலைப்புலி & கிளியினம்/குறவரும் | L4: உயிர்த்துணை/ஒழுங்குறப் & புணர்நலம்/படைத்திடும் | L5: சுனையொடு/சிதைந்திடின் | L6: தினைவளம்/திறம்கெட",
        status: "PASS (All 6 lines)"
      },
      karupporulVerification: {
        label: "Karupporul Verification",
        waterAndFlora: "அருவிநீர், சுனைவளம், அகில், குறிஞ்சி, மலர்த்தேன், மரமலர்",
        faunaAndBirds: "மயில், கிளியினம், மலைப்புலி",
        peopleAndFood: "குறவர், தினைவளம், மலர்த்தேன்",
        muthalPorulExclusion:
          "Kurinji's space/time markers (யாமம், கூதிர், முன்பனி) cleanly reserved for P-01",
        status: "PASS"
      }
    }
  },

  /* --------------------------------------------------------------------------
     POEM 07 — MULLAI (FORESTS & PASTORAL LANDS · KARUPPORUL)
     -------------------------------------------------------------------------- */
  {
    /* --- A. [POEM_START] COMPLETE KARUPPORUL CLASSIFICATION BLUEPRINT --- */
    poemBlueprint: {
      id: "P-07",
      poemNumber: "பாடல் 07 (Poem 07)",
      uripporul: "புணர்தல் (Union: Harmony, Alignment, Symbiosis & Co-creation)",
      porulType: "கருப்பொருள் (Natural & Cultural Elements)",
      tinai: "முல்லை (Forests & Pastoral Lands)",
      deity: "மாயோன் / திருமால் (Maayon / Thirumal — Protector of living woodland equilibrium)",
      water: "காட்டாறு — கான்புனல் (Kaattaaru — Jungle streams)",
      trees:
        "கொன்றை, காயா, குருந்தம் (Kondrai, Kaayaa, Kurundham — Golden shower tree, ironwood, wild lime)",
      flowers: "முல்லை, பிடவம், தோன்றி (Mullai, Pidavam, Thondri — Wild jasmine, pidavam, crimson lily)",
      fauna: "மான், முயல், புலி (Maan, Muyal, Puli — Deer, hare, tiger)",
      birds: "காட்டுக்கோழி, மயில் (Kaattukkozhi, Mayil — Jungle fowl, peacock)",
      people: "ஆயர், ஆய்ச்சியர், இடையர் (Aayar, Aaychiyar, Idaiyar — Cattle herders & shepherds)",
      food: "வரகு, சாமை (Varagu, Saamai — Kodo millet, little millet)",
      stamp:
        "P-07 · புணர்தல் (Union: Harmony, Alignment, Symbiosis & Co-creation) · கருப்பொருள் (Natural & Cultural Elements) · முல்லை (Forests & Pastoral Lands)"
    },

    /* --- B. QUICK-ACCESS ENGINE KEYS --- */
    id: "P-07",
    number: "07",
    poemNumberLabel: "பாடல் 07 (Poem 07)",
    tinaiKey: "mullai",
    tinaiTamil: "முல்லை",
    tinaiEng: "Mullai — Forests & Pastoral Lands",
    tinaiFull: "முல்லை (Forests & Pastoral Lands)",
    uripporul: "புணர்தல் (Union: Harmony, Alignment, Symbiosis & Co-creation)",
    porul: "கருப்பொருள் (Natural & Cultural Elements)",
    stamp:
      "P-07 · புணர்தல் (Union: Harmony, Alignment, Symbiosis & Co-creation) · கருப்பொருள் (Natural & Cultural Elements) · முல்லை (Forests & Pastoral Lands)",

    /* --- C. VISUAL ASSET PATH & CAPTION --- */
    image: "assets/images/intro-p07.jpg",
    imageCaption:
      "கருப்பொருள் · நீர்: காட்டாறு · மரம் & பூ: கொன்றை, காயா, முல்லை, தோன்றி · விலங்கு & பறவை: மான், முயல், மயில் · மக்கள் & உணவு: இடையர், வரகு, சாமை",

    /* --- D. [READER_VIEW — வாசகர் பார்வை] --- */
    readerViewLabel: "வாசகர் பார்வை · Reader View",
    lines: [
      "கொன்றை காயா கான்புனல் தழுவ",
      "மன்றல் முல்லை தோன்றியும் மலரும்",
      "மான்முயல் மயிலொடு இடையரும் மருவ",
      "கான்புணர் நெறியினில் கவின்நலம் பெருகிடும்",
      "மரமொடு புனல்வளம் மடிந்திடின்",
      "வரகொடு உயிர்க்குலம் வலிகெட மறையுமே."
    ],
    transliteration: [
      "Koṉṟai kāyā kāṉpuṉal thazhuva",
      "Maṉṟal mullai thōṉṟiyum malarum",
      "Māṉmuyal mayiloḍu iḍaiyarum maruva",
      "Kāṉpuṇar neṟiyiṉil kaviṉṉalam perugiḍum",
      "Maramoḍu puṉalvaḷam maḍindhiḍiṉ",
      "Varagoḍu uyirkkulam valigeḍa maṟaiyumē."
    ],
    glossary: [
      { word: "கான்புனல்", meaning: "காட்டாறு / கானக ஓடைநீர் (Jungle Stream)" },
      { word: "மன்றல்", meaning: "நறுமணம் (Fragrance / Sweet Scent)" },
      { word: "மருவ", meaning: "இணங்கி ஒன்றுகூடி வாழ (To Dwell Together in Harmony)" },
      { word: "கான்புணர் நெறி", meaning: "காட்டுயிர்கள் இணைந்து வாழும் ஒழுங்கு (Symbiotic Forest Order / Alignment)" },
      { word: "மறையுமே", meaning: "அழிந்து காணாமல் போகும் (Vanishes / Fades into Extinction)" }
    ],
    tamilExplanation:
      "முல்லை நிலத்துக் காட்டில் ஓடும் காட்டாற்று நீர் (கான்புனல்), கொன்றை, காயா, குருந்தம் போன்ற மரங்களின் வேர்களைத் தழுவிப் பாயும்போது, நறுமணம் கமழும் (மன்றல்) முல்லை, தோன்றி, பிடவம் ஆகிய மலர்கள் இயல்பாக மலர்ந்து காட்டை அணிசெய்கின்றன. அக்கான்வெளியில் துள்ளும் மான்கள், முயல்கள், ஆடும் மயில்கள், காட்டுக்கோழிகள் மற்றும் காட்டின் சமநிலையைக் காக்கும் புலிகள் ஆகியவற்றுடன், மாயோனைப் போற்றும் ஆயரும் இடையரும் (இடையரும்) ஒன்றோடொன்று இணங்கி வாழும்போது (மருவ), அக்காட்டை இணைக்கும் ஒத்திசைவு நெறியில் (கான்புணர் நெறியினில்) அழகும் செழிப்பும் மிக்க கூட்டு நலம் (கவின்நலம்) பல்கிப் பெருகிப் படைக்கப்படுகிறது (பெருகிடும்). ஆனால், காட்டு மரங்களொடு (மரமொடு) காட்டாற்று நீர்வளமும் (புனல்வளம்) சிதைந்து அழிந்துவிட்டால் (மடிந்திடின்), இடையரின் வாழ்வாதாரமான வரகு, சாமை முதலிய உணவு வளத்தொடு (வரகொடு) அம்முழு பல்லுயிர் சமூகமும் (உயிர்க்குலம்) தம் ஆற்றல் இழந்து காணாமல் மறைந்துவிடும் (மறையுமே).",
    englishExplanation:
      "As woodland streams (Kaanpunal — Kaattaaru) embrace the roots of golden-shower (Kondrai), ironwood (Kaayaa), and wild-lime groves, fragrant (Manral) wild jasmine (Mullai) and crimson lilies (Thondri) burst into bloom. Within this pastoral forest cherished in tradition under Maayon, when deer and hare (Maanmuyal), peacocks (Mayil), jungle fowl, and forest tigers coexist in harmony (Maruva) alongside herding Idaiyar and Aayar communities, that forest-uniting alignment (Kaanpunar Neri) co-creates and multiplies (Perugidum) radiant, shared well-being (Kavinnalam). Yet if the woodland trees and flowing jungle streams perish (Madindhidin), both dryland kodo-and-little-millet livelihoods (Varagodu) and the entire living web of biodiversity (Uyirkkulam) lose vitality and vanish (Maraiyume).",
    greenThinking:
      "A woodland-pastoral ecosystem thrives on closed-loop reciprocity: seasonal jungle streams (Kaattaaru) nourish native forest canopies (Kondrai, Kaayaa, Kurundham) and blooming understories (Mullai, Pidavam, Thondri), while grazing herbivores (Maan, Muyal), forest birds (Mayil, Kaattukkozhi), apex predators (Puli), and rotational pastoralists (Aayar / Idaiyar) maintain fertile soil for drought-resilient millets (Varagu, Saamai) without exhausting the land. When logging, overgrazing, woodland encroachment, invasive species, and stream diversion destroy the trees and water arteries (மரமொடு புனல்வளம் மடிந்திடின்), both sustainable food systems and forest biodiversity lose resilience and disappear together.",
    quoteTamil:
      "காட்டாறும் கொன்றை முல்லையும் மானும் இடையரும் இணைந்து காக்கும் கானக நெறியே உணவையும் பல்லுயிரையும் பெருக்கும்; மரமும் நீரும் மடிந்தால் அனைத்தும் மறையும்.",
    quoteEng:
      "Streams, native blossoms, wildlife, and pastoral stewards multiply life through forest symbiosis—destroy the trees and streams, and both harvest and biodiversity vanish.",

    /* --- E. [SCHOLAR_VIEW — புலவர் பார்வை · யாப்பிலக்கணப் பின்னிணைப்பு] --- */
    scholarView: {
      sectionTitle: "புலவர் பார்வை · யாப்பிலக்கணப் பின்னிணைப்பு (Scholar View)",
      auditTitle: "Prosody & Structural Audit Checkpoints",
      meterAndSeerCount: {
        label: "Meter & Seer Count",
        detail:
          "Nerisai Asiriyappa — 4, 4, 4, 4, 3, 4 (23 seers total; Line 5 strictly Eetrayaladi Muchcheer)",
        status: "PASS"
      },
      classicalEnding: {
        label: "Classical Ending (ஏ)",
        detail: "Closes on 'மறையுமே' (Egara Eeru — evoking silent ecological disappearance)",
        status: "PASS"
      },
      pureIyarseerFootScan: {
        label: "Pure Iyarseer Foot Scan",
        lines: [
          "L1: கொன்றை (தேமா) | காயா (தேமா) | கான்புனல் (கூவிளம்) | தழுவ (புளிமா)",
          "L2: மன்றல் (தேமா) | முல்லை (தேமா) | தோன்றியும் (கூவிளம்) | மலரும் (புளிமா)",
          "L3: மான்முயல் (கூவிளம்) | மயிலொடு (கருவிளம்) | இடையரும் (கருவிளம்) | மருவ (புளிமா)",
          "L4: கான்புணர் (கூவிளம்) | நெறியினில் (கருவிளம்) | கவின்நலம் (கருவிளம்) | பெருகிடும் (கருவிளம்)",
          "L5: மரமொடு (கருவிளம்) | புனல்வளம் (கருவிளம்) | மடிந்திடின் (கருவிளம்)",
          "L6: வரகொடு (கருவிளம்) | உயிர்க்குலம் (கருவிளம்) | வலிகெட (கருவிளம்) | மறையுமே (கருவிளம்)"
        ],
        status: "PASS (23/23 pure 2-asai Iyarseers)"
      },
      asiriyathalai: {
        label: "Asiriyathalai (தளை)",
        detail:
          "17/17 internal bonds and 5/5 cross-line bonds (22/22 total) are pure Nerondra Asiriyathalai (மா + நேர்) or Niraiondra Asiriyathalai (விளம் + நிரை)",
        status: "PASS"
      },
      coupletRhyme: {
        label: "Couplet Rhyme (Edugai)",
        detail:
          "L1-L2: கொன்றை / மன்றல் | L3-L4: மான்முயல் / கான்புணர் | L5-L6: மரமொடு / வரகொடு",
        status: "PASS (Exact vowel-length & consonant match)"
      },
      alliteration: {
        label: "Alliteration (Monai)",
        detail:
          "L1: கொன்றை/காயா/கான்புனல் | L2: மன்றல்/முல்லை/மலரும் | L3: மான்முயல்/மயிலொடு/மருவ | L4: கான்புணர்/கவின்நலம் | L5: மரமொடு/மடிந்திடின் | L6: வரகொடு/வலிகெட",
        status: "PASS (All 6 lines)"
      },
      karupporulVerification: {
        label: "Karupporul Verification",
        waterAndFlora: "கான்புனல், புனல்வளம், கொன்றை, காயா, முல்லை, தோன்றி, மரம்",
        faunaAndBirds: "மான்முயல், மயில்",
        peopleAndFood: "இடையர், வரகு",
        muthalPorulExclusion:
          "Mullai's space/time markers (கார் காலம், மாலை, கார்முகில், மாரி) cleanly reserved for P-02",
        status: "PASS"
      }
    }
  },

  /* --------------------------------------------------------------------------
     POEM 08 — MARUTHAM (FERTILE AGRICULTURAL PLAINS · KARUPPORUL)
     -------------------------------------------------------------------------- */
  {
    /* --- A. [POEM_START] COMPLETE KARUPPORUL CLASSIFICATION BLUEPRINT --- */
    poemBlueprint: {
      id: "P-08",
      poemNumber: "பாடல் 08 (Poem 08)",
      uripporul: "புணர்தல் (Union: Harmony, Alignment, Symbiosis & Co-creation)",
      porulType: "கருப்பொருள் (Natural & Cultural Elements)",
      tinai: "மருதம் (Fertile Agricultural Plains)",
      deity:
        "வேந்தன் / இந்திரன் (Vendhan / Indran — Sovereign guardian of rain, irrigation & civic order)",
      water:
        "ஆற்று நீர், கிணற்று நீர், குளம் — ஆற்றுநீர், ஊற்றின் ஓடை, குளம் (Aatru neer, Kinatru neer, Kulam — Rivers, groundwater springs/wells & ponds)",
      trees: "மருதம், காஞ்சி, வஞ்சி (Marutham, Kaanji, Vanji — Arjuna tree, portia tree, willow)",
      flowers:
        "தாமரை, குவளை, செங்கழுநீர் (Thaamarai, Kuvalai, Sengazhuneer — Lotus, water lily, red water lily)",
      fauna: "எருமை, நீர்நாய் (Erumai, Neernaai — Water buffalo, otter)",
      birds: "நாரை, நீர்க்கோழி, அன்னம் (Naarai, Neerkkozhi, Annam — Stork, waterhen, swan)",
      people: "உழவர், உழத்தியர் (Uzhavar, Uzhathiyar — Farmers)",
      food: "செந்நெல், வெண்ணெல் (Sennel, Vennel — Red rice, white rice)",
      stamp:
        "P-08 · புணர்தல் (Union: Harmony, Alignment, Symbiosis & Co-creation) · கருப்பொருள் (Natural & Cultural Elements) · மருதம் (Fertile Agricultural Plains)"
    },

    /* --- B. QUICK-ACCESS ENGINE KEYS --- */
    id: "P-08",
    number: "08",
    poemNumberLabel: "பாடல் 08 (Poem 08)",
    tinaiKey: "marutham",
    tinaiTamil: "மருதம்",
    tinaiEng: "Marutham — Fertile Agricultural Plains",
    tinaiFull: "மருதம் (Fertile Agricultural Plains)",
    uripporul: "புணர்தல் (Union: Harmony, Alignment, Symbiosis & Co-creation)",
    porul: "கருப்பொருள் (Natural & Cultural Elements)",
    stamp:
      "P-08 · புணர்தல் (Union: Harmony, Alignment, Symbiosis & Co-creation) · கருப்பொருள் (Natural & Cultural Elements) · மருதம் (Fertile Agricultural Plains)",

    /* --- C. VISUAL ASSET PATH & CAPTION --- */
    image: "assets/images/intro-p08.jpg",
    imageCaption:
      "கருப்பொருள் · நீர்: ஆற்றுநீர், ஊற்று, குளம் · மரம் & பூ: மருதம், தாமரை, குவளை · விலங்கு & பறவை: நீர்நாய், நாரை, அன்னம் · மக்கள் & உணவு: உழவர், செந்நெல்",

    /* --- D. [READER_VIEW — வாசகர் பார்வை] --- */
    readerViewLabel: "வாசகர் பார்வை · Reader View",
    lines: [
      "ஆற்றுநீர் மருதொடு அணிமரம் தழுவ",
      "ஊற்றின் ஓடை தாமரை மலரும்",
      "நாரை நீர்நாய் நல்வயல் மருவ",
      "சீரும் செந்நெலும் உழவொடு புணர்ந்திடும்",
      "குளமொடு கழனியும் குலைந்திடின்",
      "வளம்தரு உயிர்க்குலம் வலுகெட ஒழியுமே."
    ],
    transliteration: [
      "Āṟṟunīr marudhoḍu aṇimaram thazhuva",
      "Ūṟṟiṉ ōḍai thāmarai malarum",
      "Nārai nīrnāy nalvayal maruva",
      "Sīrum sennelum uzhavoḍu puṇarndhiḍum",
      "Kuḷamoḍu kazhaniyum kulaindhiḍiṉ",
      "Vaḷamdharu uyirkkulam valugeḍa ozhiyumē."
    ],
    glossary: [
      { word: "மருதொடு", meaning: "மருத மரத்தோடு (Alongside the Arjuna Tree)" },
      { word: "ஊற்றின் ஓடை", meaning: "கிணற்று ஊற்றுகளும் நீரோடைகளும் (Spring-fed Channels & Groundwater Reservoirs)" },
      { word: "நீர்நாய்", meaning: "நன்னீர் ஆறுகளில் வாழும் நீர்நாய் (River Otter — Indicator of Clean Freshwater)" },
      {
        word: "உழவொடு புணர்ந்திடும்",
        meaning: "உழவர் தொழிலோடு ஒத்திசைந்து இணையும் (Unites Seamlessly with Farming Stewardship)"
      },
      { word: "கழனி", meaning: "வளமான வயல்வெளி (Irrigated Paddy Field)" },
      { word: "ஒழியுமே", meaning: "முற்றிலும் அழிந்து நீங்கும் (Ceases to Exist / Perishes Completely)" }
    ],
    tamilExplanation:
      "மருத நிலத்தில் பாயும் ஆற்றுநீர் (ஆற்றுநீர்) கரையோரத்து மருத மரத்தொடு (மருதொடு) காஞ்சி, வஞ்சி முதலிய அழகிய மரங்களின் (அணிமரம்) வேர்களைத் தழுவிச் செல்லும்போது, நிலத்தடி ஊற்றுநீரும் கிணற்று வளமும் நிறைந்த நீரோடைகளில் (ஊற்றின் ஓடை) தாமரை, குவளை, செங்கழுநீர் ஆகிய நீர்மலர்கள் இயல்பாக மலர்கின்றன (தாமரை மலரும்). அந்நன்னீர் சூழலில் நாரை, நீர்க்கோழி, அன்னம் ஆகிய பறவைகளும் நீர்நாய், எருமை முதலிய விலங்குகளும் செழிப்பான வயல்வெளிகளில் (நல்வயல்) அச்சமின்றி இணங்கி வாழும்போது (மருவ), வேந்தன் மரபின் ஒழுங்குச் சீரும் (சீரும்) செந்நெல், வெண்ணெல் ஆகிய உணவுப் பயிர்களும் (செந்நெலும்) உழவர், உழத்தியரின் வேளாண் தொழிலோடு (உழவொடு) ஒத்திசைந்து புணர்ந்து கூட்டுவளத்தைப் படைக்கின்றன (புணர்ந்திடும்). ஆனால், பேராசையாலும் மாசுபாட்டாலும் குளங்களொடு (குளமொடு) வளமான வயல் கழனிகளும் (கழனியும்) சிதைந்து குலைந்துவிட்டால் (குலைந்திடின்), உலகுக்கு உணவு வளம் தரும் அம்முழு பல்லுயிர் சமூகமும் (உயிர்க்குலம்) தம் ஆற்றல் இழந்து முற்றிலும் ஒழிந்துவிடும் (ஒழியுமே).",
    englishExplanation:
      "As flowing river water (Aatruneer) embraces the riverside Marutham (Arjuna), Kaanji, and Vanji trees (Marudhodu Animaram), lotuses (Thaamarai) along with water lilies bloom freely across spring-fed channels and groundwater reservoirs (Ootrin Odai). When storks (Naarai), waterhens, and swans alongside river otters (Neernaai) and water buffaloes dwell in harmony (Maruva) across healthy fields (Nalvayal), ecological order (Seer) and heritage red and white rice (Sennel) unite in active symbiosis (Punarndhidum) with the farmers' cultivation (Uzhavodu). Yet if village ponds (Kulamodu) and irrigated paddy fields (Kazhani) collapse (Kulaindhidin), that life-giving web of wetland biodiversity (Uyirkkulam) loses its vitality and perishes completely (Ozhiyume).",
    greenThinking:
      "Traditional Marutham agriculture was never a sterile monoculture—it was a living wetland polyculture. River water (Aatru Neer), groundwater wells (Kinatru Neer), and village tanks (Kulam) anchored by bank-holding trees (Marutham, Kaanji, Vanji) filtered runoff through blooming lotuses and lilies (Thaamarai, Kuvalai, Sengazhuneer). Storks (Naarai) controlled crop pests naturally, river otters (Neernaai) served as living proof of chemical-free freshwater, and water buffaloes (Erumai) worked alongside Uzhavar and Uzhathiyar to cultivate nutrient-rich Sennel and Vennel. When chemical pesticides, industrial river effluents, aquifer over-pumping, and concrete encroachment destroy ponds and fields (குளமொடு கழனியும் குலைந்திடின்), both wetland wildlife and humanity's long-term food security collapse together.",
    quoteTamil:
      "ஆறும் ஊற்றும் தாமரையும் நாரையும் நீர்நாயும் உழவோடு புணரும் வயல்வெளியே உணவளிக்கும்; குளமும் கழனியும் குலைந்தால் உயிர்க்குலமே ஒழியும்.",
    quoteEng:
      "Rivers, springs, lotuses, otters, storks, and farmers co-create nourishment only in union—destroy the ponds and living fields, and the entire web of life ceases.",

    /* --- E. [SCHOLAR_VIEW — புலவர் பார்வை · யாப்பிலக்கணப் பின்னிணைப்பு] --- */
    scholarView: {
      sectionTitle: "புலவர் பார்வை · யாப்பிலக்கணப் பின்னிணைப்பு (Scholar View)",
      auditTitle: "Prosody & Structural Audit Checkpoints",
      meterAndSeerCount: {
        label: "Meter & Seer Count",
        detail:
          "Nerisai Asiriyappa — 4, 4, 4, 4, 3, 4 (23 seers total; Line 5 strictly Eetrayaladi Muchcheer)",
        status: "PASS"
      },
      classicalEnding: {
        label: "Classical Ending (ஏ)",
        detail: "Closes on 'ஒழியுமே' (Egara Eeru — evoking total ecological erasure)",
        status: "PASS"
      },
      pureIyarseerFootScan: {
        label: "Pure Iyarseer Foot Scan",
        lines: [
          "L1: ஆற்றுநீர் (கூவிளம்) | மருதொடு (கருவிளம்) | அணிமரம் (கருவிளம்) | தழுவ (புளிமா)",
          "L2: ஊற்றின் (தேமா) | ஓடை (தேமா) | தாமரை (கூவிளம்) | மலரும் (புளிமா)",
          "L3: நாரை (தேமா) | நீர்நாய் (தேமா) | நல்வயல் (கூவிளம்) | மருவ (புளிமா)",
          "L4: சீரும் (தேமா) | செந்நெலும் (கூவிளம்) | உழவொடு (கருவிளம்) | புணர்ந்திடும் (கருவிளம்)",
          "L5: குளமொடு (கருவிளம்) | கழனியும் (கருவிளம்) | குலைந்திடின் (கருவிளம்)",
          "L6: வளம்தரு (கருவிளம்) | உயிர்க்குலம் (கருவிளம்) | வலுகெட (கருவிளம்) | ஒழியுமே (கருவிளம்)"
        ],
        status: "PASS (23/23 pure 2-asai Iyarseers)"
      },
      asiriyathalai: {
        label: "Asiriyathalai (தளை)",
        detail:
          "17/17 internal bonds and 5/5 cross-line bonds (22/22 total) are pure Nerondra Asiriyathalai (மா + நேர்) or Niraiondra Asiriyathalai (விளம் + நிரை)",
        status: "PASS"
      },
      coupletRhyme: {
        label: "Couplet Rhyme (Edugai)",
        detail:
          "L1-L2: ஆற்றுநீர் / ஊற்றின் | L3-L4: நாரை / சீரும் (வருக்க எதுகை) | L5-L6: குளமொடு / வளம்தரு",
        status: "PASS (Exact vowel-length & consonant match)"
      },
      alliteration: {
        label: "Alliteration (Monai)",
        detail:
          "L1: ஆற்றுநீர்/அணிமரம் | L2: ஊற்றின்/ஓடை | L3: நாரை/நீர்நாய்/நல்வயல் | L4: சீரும்/செந்நெலும் | L5: குளமொடு/கழனியும்/குலைந்திடின் | L6: வளம்தரு/வலுகெட",
        status: "PASS (All 6 lines)"
      },
      karupporulVerification: {
        label: "Karupporul Verification",
        waterAndFlora: "ஆற்றுநீர், ஊற்றின் ஓடை, குளம், மருதம், அணிமரம், தாமரை",
        faunaAndBirds: "நாரை, நீர்நாய்",
        peopleAndFood: "உழவு, நல்வயல், கழனி, செந்நெல்",
        muthalPorulExclusion:
          "Marutham's space/time markers (வைகறை, அறுவகைப் பருவமும், வண்டல்) cleanly reserved for P-03",
        status: "PASS"
      }
    }
  },

  /* --------------------------------------------------------------------------
     POEM 09 — NEITHAL (SEASHORE & COASTAL REGION · KARUPPORUL)
     -------------------------------------------------------------------------- */
  {
    /* --- A. [POEM_START] COMPLETE KARUPPORUL CLASSIFICATION BLUEPRINT --- */
    poemBlueprint: {
      id: "P-09",
      poemNumber: "பாடல் 09 (Poem 09)",
      uripporul: "புணர்தல் (Union: Harmony, Alignment, Symbiosis & Co-creation)",
      porulType: "கருப்பொருள் (Natural & Cultural Elements)",
      tinai: "நெய்தல் (Seashore & Coastal Region)",
      deity: "வருணன் (Varunan — Guardian of ocean balance, winds & coastal rains)",
      water:
        "மணற்கிணறு, உவர்க்கழி — மணல்நீர், உவர்க்கழி (Manarkinaru, Uvarkazhi — Coastal sand-wells & saltwater backwaters)",
      trees: "புன்னை, ஞாழல், கண்டல் (Punnai, Gnaazhal, Kandal — Laurelwood, cassia, mangrove)",
      flowers:
        "நெய்தல், தாழை, முண்டகம் (Neithal, Thaazhai, Mundagam — Blue water lily, screwpine, mundagam)",
      fauna: "முதலை, சுறா (Muthalai, Suraa — Crocodile, shark)",
      birds: "கடற்காகம், அன்றில் (Kadarkaagam, Andril — Seagull, curlew/ibis)",
      people:
        "பரதவர், பரத்தியர், நுளையர் (Parathavar, Paratthiyar, Nulaiyar — Fisherfolk, pearl divers & salt makers)",
      food:
        "மீன், உப்புக்குப் பெற்ற பொருள் (Meen, Uppukkup petra porul — Fish & goods bartered for salt)",
      stamp:
        "P-09 · புணர்தல் (Union: Harmony, Alignment, Symbiosis & Co-creation) · கருப்பொருள் (Natural & Cultural Elements) · நெய்தல் (Seashore & Coastal Region)"
    },

    /* --- B. QUICK-ACCESS ENGINE KEYS --- */
    id: "P-09",
    number: "09",
    poemNumberLabel: "பாடல் 09 (Poem 09)",
    tinaiKey: "neithal",
    tinaiTamil: "நெய்தல்",
    tinaiEng: "Neithal — Seashore & Coastal Region",
    tinaiFull: "நெய்தல் (Seashore & Coastal Region)",
    uripporul: "புணர்தல் (Union: Harmony, Alignment, Symbiosis & Co-creation)",
    porul: "கருப்பொருள் (Natural & Cultural Elements)",
    stamp:
      "P-09 · புணர்தல் (Union: Harmony, Alignment, Symbiosis & Co-creation) · கருப்பொருள் (Natural & Cultural Elements) · நெய்தல் (Seashore & Coastal Region)",

    /* --- C. VISUAL ASSET PATH & CAPTION --- */
    image: "assets/images/intro-p09.jpg",
    imageCaption:
      "கருப்பொருள் · நீர்: மணற்கிணறு, உவர்க்கழி · மரம் & பூ: கண்டல், புன்னை, நெய்தல், முண்டகம் · விலங்கு & பறவை: சுறா, அன்றில் · மக்கள் & உணவு: பரதவர், மீன், உப்பு",

    /* --- D. [READER_VIEW — வாசகர் பார்வை] --- */
    readerViewLabel: "வாசகர் பார்வை · Reader View",
    lines: [
      "கண்டலும் உவர்க்கழி கரைமணல் தழுவ",
      "முண்டகம் மணல்நீர் நெய்தலும் மலரும்",
      "அன்றிலும் அலைசுறா பரதவர் மருவ",
      "நன்மீன் நல்வளம் அளமொடு புணர்ந்திடும்",
      "கழியொடு மரமலர் குலைந்திடின்",
      "வழிதரு உயிர்க்குலம் வலுகெட உடையுமே."
    ],
    transliteration: [
      "Kaṇḍalum uvarkkazhi karaimaṇal thazhuva",
      "Muṇḍagam maṇalnīr neydhalum malarum",
      "Aṉṟilum alaisuṟā paradhavar maruva",
      "Naṉmīṉ nalvaḷam aḷamoḍu puṇarndhiḍum",
      "Kazhiyoḍu maramalar kulaindhiḍiṉ",
      "Vazhidharu uyirkkulam valugeḍa uḍaiyumē."
    ],
    glossary: [
      { word: "கண்டல்", meaning: "அலையாத்திக் காட்டு மரம் (Mangrove Tree)" },
      { word: "முண்டகம்", meaning: "நெய்தல் நிலக் கழிமுகைப் பூ (Coastal Water-Lily / Marsh Flower)" },
      { word: "மணல்நீர்", meaning: "கடற்கரை மணற்கிணற்று நன்னீர் (Freshwater of Coastal Sand-Wells)" },
      { word: "அன்றில்", meaning: "இணைபிரியாது வாழும் கடற்கரைப் பறவை (Coastal Curlew / Ibis)" },
      { word: "அளம்", meaning: "உப்பளம் / உப்புப் பண்டமாற்று வளம் (Salt Pan / Salt-Barter Wealth)" },
      {
        word: "வழிதரு உயிர்க்குலம்",
        meaning: "தலைமுறை தாண்டித் தொடரும் பல்லுயிர் சமூகம் (Generational Web of Coastal Biodiversity)"
      },
      { word: "உடையுமே", meaning: "சிதறி உடைந்துபோகும் (Shatters / Breaks Apart)" }
    ],
    tamilExplanation:
      "நெய்தல் நிலத்தில் அலையாத்திக் கண்டல் மரங்களும் (கண்டலும்), புன்னை, ஞாழல் மரங்களும் உப்புநீர்க் கழிமுகத்தையும் (உவர்க்கழி) கடற்கரை மணல்வெளியையும் (கரைமணல்) தம் வேர்களால் தழுவிப் பிணைக்கும்போது (தழுவ), கடற்கரை மணற்கிணற்று நன்னீரின் (மணல்நீர்) அருகாமை பெற்று முண்டகம், நெய்தல், தாழை ஆகிய கடற்கரை மலர்கள் இயல்பாக மலர்கின்றன (நெய்தலும் மலரும்). அக்கடல் எல்லையில் இணைபிரியாத அன்றில் பறவைகளும் (அன்றிலும்), கடற்காகங்களும், அலைகடலில் நீந்தும் சுறா (அலைசுறா), முதலை ஆகிய உயிரினங்களும், வருணனைப் போற்றி வாழும் பரதவர், பரத்தியர், நுளையர் மக்களும் (பரதவர்) ஒன்றையொன்று அழிக்காமல் இணங்கி வாழும்போது (மருவ), தூய கடலின் நன்மீன் வளமும் (நன்மீன் நல்வளம்) உப்பளத்தின் பண்டமாற்றுப் பொருளாதாரமும் (அளமொடு) ஒத்திசைந்து புணர்ந்து கூட்டு வாழ்வைப் படைக்கின்றன (புணர்ந்திடும்). ஆனால், பேராசையால் கடற்கழிமுகங்களொடு (கழியொடு) கண்டல், புன்னை முதலிய கடற்கரை மரமலர்களும் (மரமலர்) சிதைந்து குலைந்துவிட்டால் (குலைந்திடின்), தலைமுறைகளைத் தாங்கி வழிநடத்தும் அம்முழு கடலோரப் பல்லுயிர்ச் சமூகமும் (வழிதரு உயிர்க்குலம்) தம் காப்பு வலிமை இழந்து உடைந்து சிதறிவிடும் (உடையுமே).",
    englishExplanation:
      "As coastal mangroves (Kandal) alongside Punnai and Gnaazhal groves clasp the saltwater backwaters (Uvarkazhi) and sandy shore (Karaimanal) in living embrace (Thazhuva), coastal Mundagam, Thaazhai, and blue Neithal water lilies bloom beside freshwater sand-wells (Manalneer). When lifelong-paired Andril birds, seagulls, ocean sharks (Alaisuraa) and crocodiles, and coastal Parathavar and Nulaiyar communities coexist in harmony (Maruva), healthy fish abundance (Nanmeen Nalvalam) unites in reciprocal symbiosis (Punarndhidum) with the salt-pan barter economy (Alamodu). Yet if saltwater lagoons (Kazhiyodu) and coastal trees and flora (Maramalar) collapse (Kulaindhidin), the generational web of marine and coastal life (Vazhidharu Uyirkkulam) loses its protective strength and shatters apart (Udaiyume).",
    greenThinking:
      "Coastal mangroves (Kandal), saltwater estuaries (Uvarkazhi), and dune-filtered freshwater lenses (Manarkinaru) form one of Earth's most intricate biological alliances. Mangrove root networks lock shoreline sand against cyclones, trap blue carbon, and serve as nurseries for juvenile fish (Nanmeen); coastal blooms (Neithal, Mundagam, Thaazhai) stabilize dunes; apex marine predators (Suraa, Muthalai) keep coastal waters healthy; and traditional Parathavar and Nulaiyar communities sustained generational fish-and-salt livelihoods (Alam) without exhausting the sea. When coastal real-estate reclamation, mangrove clearing, chemical aquaculture runoff, plastic waste, and overfishing break those lagoons and trees (கழியொடு மரமலர் குலைந்திடின்), storm defenses fail, fisheries collapse, saltwater invades drinking wells, and coastal ecosystems shatter.",
    quoteTamil:
      "கண்டலும் கழியும் மணல்நீரும் அன்றிலும் பரதவரும் புணர்ந்து காக்கும் கடற்கரையே வாழ்வளிக்கும்; கழியும் மரமலரும் குலைந்தால் உயிர்க்கூட்டே உடையும்.",
    quoteEng:
      "Mangroves, lagoons, sand-wells, marine life, and fisherfolk co-create coastal resilience only in union—break the backwaters and roots, and the generational web shatters.",

    /* --- E. [SCHOLAR_VIEW — புலவர் பார்வை · யாப்பிலக்கணப் பின்னிணைப்பு] --- */
    scholarView: {
      sectionTitle: "புலவர் பார்வை · யாப்பிலக்கணப் பின்னிணைப்பு (Scholar View)",
      auditTitle: "Prosody & Structural Audit Checkpoints",
      meterAndSeerCount: {
        label: "Meter & Seer Count",
        detail:
          "Nerisai Asiriyappa — 4, 4, 4, 4, 3, 4 (23 seers total; Line 5 strictly Eetrayaladi Muchcheer)",
        status: "PASS"
      },
      classicalEnding: {
        label: "Classical Ending (ஏ)",
        detail:
          "Closes on 'உடையுமே' (Egara Eeru — evoking broken mangrove barriers and shattered marine food webs)",
        status: "PASS"
      },
      pureIyarseerFootScan: {
        label: "Pure Iyarseer Foot Scan",
        lines: [
          "L1: கண்டலும் (கூவிளம்) | உவர்க்கழி (கருவிளம்) | கரைமணல் (கருவிளம்) | தழுவ (புளிமா)",
          "L2: முண்டகம் (கூவிளம்) | மணல்நீர் (புளிமா) | நெய்தலும் (கூவிளம்) | மலரும் (புளிமா)",
          "L3: அன்றிலும் (கூவிளம்) | அலைசுறா (கருவிளம்) | பரதவர் (கருவிளம்) | மருவ (புளிமா)",
          "L4: நன்மீன் (தேமா) | நல்வளம் (கூவிளம்) | அளமொடு (கருவிளம்) | புணர்ந்திடும் (கருவிளம்)",
          "L5: கழியொடு (கருவிளம்) | மரமலர் (கருவிளம்) | குலைந்திடின் (கருவிளம்)",
          "L6: வழிதரு (கருவிளம்) | உயிர்க்குலம் (கருவிளம்) | வலுகெட (கருவிளம்) | உடையுமே (கருவிளம்)"
        ],
        status: "PASS (23/23 pure 2-asai Iyarseers)"
      },
      asiriyathalai: {
        label: "Asiriyathalai (தளை)",
        detail:
          "17/17 internal bonds and 5/5 cross-line bonds (22/22 total) are pure Nerondra Asiriyathalai (மா + நேர்) or Niraiondra Asiriyathalai (விளம் + நிரை)",
        status: "PASS"
      },
      coupletRhyme: {
        label: "Couplet Rhyme (Edugai)",
        detail:
          "L1-L2: கண்டலும் / முண்டகம் | L3-L4: அன்றிலும் / நன்மீன் | L5-L6: கழியொடு / வழிதரு",
        status: "PASS (Exact vowel-length & consonant match)"
      },
      alliteration: {
        label: "Alliteration (Monai)",
        detail:
          "L1: கண்டலும்/கரைமணல் | L2: முண்டகம்/மணல்நீர்/மலரும் | L3: அன்றிலும்/அலைசுறா | L4: நன்மீன்/நல்வளம் | L5: கழியொடு/குலைந்திடின் | L6: வழிதரு/வலுகெட & உயிர்க்குலம்/உடையுமே",
        status: "PASS (All 6 lines)"
      },
      karupporulVerification: {
        label: "Karupporul Verification",
        waterAndFlora: "உவர்க்கழி, மணல்நீர், கழி, கண்டல், முண்டகம், நெய்தல், மரமலர்",
        faunaAndBirds: "அன்றில், அலைசுறா",
        peopleAndFood: "பரதவர், நன்மீன், அளம்",
        muthalPorulExclusion:
          "Neithal's space/time markers (எற்பாடு, அறுவகைப் பருவமும்) cleanly reserved for P-04",
        status: "PASS"
      }
    }
  },

  /* --------------------------------------------------------------------------
     POEM 10 — PALAI (ARID & PARCHED WASTELAND · KARUPPORUL)
     -------------------------------------------------------------------------- */
  {
    /* --- A. [POEM_START] COMPLETE KARUPPORUL CLASSIFICATION BLUEPRINT --- */
    poemBlueprint: {
      id: "P-10",
      poemNumber: "பாடல் 10 (Poem 10)",
      uripporul: "புணர்தல் (Union: Harmony, Alignment, Symbiosis & Co-creation)",
      porulType: "கருப்பொருள் (Natural & Cultural Elements)",
      tinai: "பாலை (Arid & Parched Wasteland)",
      deity: "கொற்றவை (Kotravai — Guardian of fierce resilience & survival against odds)",
      water:
        "வற்றிய சுனை, வற்றிய கிணறு — வறுசுனை, கிணறுகள் (Vatriya sunai, Vatriya kinaru — Drying desert springs & deep wells)",
      trees: "இலுப்பை, பாலை, ஓமை (Iluppai, Paalai, Omai — Indian butter tree, ivory tree, omai)",
      flowers: "குரவம், பாதிரி, மராஅம் (Kuravam, Paathiri, Maraam — Bottle-flower, trumpet flower, maraam)",
      fauna:
        "வலி இழந்த யானை, புலி, செந்நாய் (Vali izhantha yaanai, Puli, Sennaai — Fatigued elephant, tiger, wild dog)",
      birds: "கழுகு, பருந்து, புறா (Kazhugu, Parunthu, Puraa — Vulture, eagle/kite, dove)",
      people: "எயினர், எயிற்றியர், மறவர் (Eyinar, Eyitriyar, Maravar — Desert dwellers & warriors)",
      food:
        "சூறையாடலால் / காட்டுவழியில் பெறும் பொருள் — வழிப்பொருள் (Scarce foraged sustenance along the arid path)",
      stamp:
        "P-10 · புணர்தல் (Union: Harmony, Alignment, Symbiosis & Co-creation) · கருப்பொருள் (Natural & Cultural Elements) · பாலை (Arid & Parched Wasteland)"
    },

    /* --- B. QUICK-ACCESS ENGINE KEYS --- */
    id: "P-10",
    number: "10",
    poemNumberLabel: "பாடல் 10 (Poem 10)",
    tinaiKey: "palai",
    tinaiTamil: "பாலை",
    tinaiEng: "Palai — Arid & Parched Wasteland",
    tinaiFull: "பாலை (Arid & Parched Wasteland)",
    uripporul: "புணர்தல் (Union: Harmony, Alignment, Symbiosis & Co-creation)",
    porul: "கருப்பொருள் (Natural & Cultural Elements)",
    stamp:
      "P-10 · புணர்தல் (Union: Harmony, Alignment, Symbiosis & Co-creation) · கருப்பொருள் (Natural & Cultural Elements) · பாலை (Arid & Parched Wasteland)",

    /* --- C. VISUAL ASSET PATH & CAPTION --- */
    image: "assets/images/intro-p10.jpg",
    imageCaption:
      "கருப்பொருள் · நீர்: வறுசுனை, கிணறுகள் · மரம் & பூ: இலுப்பை, பாதிரி, குரவம் · விலங்கு & பறவை: களிறு, கழுகு · மக்கள் & உணவு: எயினர், வழிப்பொருள்",

    /* --- D. [READER_VIEW — வாசகர் பார்வை] --- */
    readerViewLabel: "வாசகர் பார்வை · Reader View",
    lines: [
      "வறுசுனை இலுப்பை பாதிரி வளர்ந்திட",
      "குறுநிழல் குரவமும் குளிர்தர மலர்ந்திடும்",
      "களிறொடு கழுகினம் எயினரும் மருவிட",
      "அளவொடு வழிப்பொருள் அருந்துணை பகிர்ந்திடும்",
      "மரமொடு கிணறுகள் மடிந்திடின்",
      "உரம்தரு உயிர்க்குலம் உலைவுற உலருமே."
    ],
    transliteration: [
      "Vaṟusuṉai iluppai pādhiri vaḷarndhiḍa",
      "Kuṟunizhal kuravamum kuḷirdhara malarndhiḍum",
      "Kaḷiṟoḍu kazhugiṉam eyiṉarum maruviḍa",
      "Aḷavoḍu vazhipporuḷ arundhuṇai pagirndhiḍum",
      "Maramoḍu kiṇaṟugaḷ maḍindhiḍiṉ",
      "Uramdharu uyirkkulam ulaivuṟa ularumē."
    ],
    glossary: [
      { word: "வறுசுனை", meaning: "நீர் வற்றிச் சுருங்கும் பாலைச் சுனை (Drying / Scarce Desert Spring)" },
      { word: "குறுநிழல்", meaning: "வறண்ட வெளியில் கிடைக்கும் அரிய சிறு நிழல் (Precious Sparse Shade)" },
      { word: "களிறு", meaning: "ஆண் யானை (Bull Elephant — weary from dryland scarcity)" },
      {
        word: "வழிப்பொருள்",
        meaning: "பாலை வழியில் தேடிப் பெறும் உணவுப் பொருள் (Scarce Foraged Sustenance Along the Arid Path)"
      },
      {
        word: "அருந்துணை பகிர்ந்திடும்",
        meaning: "அரிய உயிர்த்துணையாய் ஒன்றோடொன்று பகிர்ந்துகொள்ளும் (Mutually Shares in Rare Symbiotic Fellowship)"
      },
      { word: "உலருமே", meaning: "ஈரமும் உயிர்ப்பும் அற்று வறண்டு மடியும் (Withers Completely Dry)" }
    ],
    tamilExplanation:
      "பாலை நிலத்தில் நீர் வற்றிச் சுருங்கும் அரிய சுனைகளின் (வறுசுனை) அருகே ஆழமான வேர்களைக் கொண்ட இலுப்பை, பாலை, ஓமை மரங்களும் பாதிரி மலர்களும் (இலுப்பை பாதிரி) விடாமுயற்சியுடன் வளர்ந்து நிற்கும்போது (வளர்ந்திட), அவை தரும் அரிய சிறு நிழலில் (குறுநிழல்) குரவம், மராஅம் ஆகிய பூக்கள் வெப்பத்தைத் தணிக்கும் குளிர்ச்சி தருமாறு மலர்கின்றன (குளிர்தர மலர்ந்திடும்). அத்தகைய கடுஞ்சூழலில் நீர் தேடித் தளர்ந்த யானை (களிறொடு), புலி, செந்நாய் ஆகிய விலங்குகளும், கழுகு (கழுகினம்), பருந்து, புறா ஆகிய பறவைகளும், கொற்றவையின் மனவுறுதியோடு வாழும் எயினர், எயிற்றியர், மறவர் மக்களும் (எயினரும்) ஒன்றையொன்று அழிக்காமல் இணங்கி வாழும்போது (மருவிட), அந்த அரிய உயிர்த்துணைச் சமூகம் (அருந்துணை) காட்டுவழியில் தேடிப் பெறும் அரிய உணவுப் பொருளையும் (வழிப்பொருள்) கட்டுப்பாடான அளவோடு (அளவொடு) தம்முள் பகிர்ந்துகொண்டு வாழ்வைக் காக்கிறது (பகிர்ந்திடும்). ஆனால், பாலை நிலத்தின் கடைசிக் காப்பரணான வறட்சி தாங்கும் மரங்களொடு (மரமொடு) நிலத்தடி ஊற்றுக் கிணறுகளும் (கிணறுகள்) அழிந்து மடிந்துவிட்டால் (மடிந்திடின்), கடுஞ்சூழலிலும் தாங்கி நிற்கும் ஆற்றல் தரும் அம்முழு பல்லுயிர் சமூகமும் (உரம்தரு உயிர்க்குலம்) நிலைகுலைந்து (உலைவுற) உயிர்ப்பற்று முற்றிலும் உலர்ந்து அழிந்துவிடும் (உலருமே).",
    englishExplanation:
      "Beside scarce, shrinking desert springs (Varusunai), as deep-rooted Iluppai, Paalai, and Omai trees alongside Paathiri grow steadfastly (Valarndhida), Kuravam and Maraam blossoms open within their precious sparse shade (Kurunizhal) to offer cooling relief (Kulirdhara Malarndhidum). When fatigued elephants (Kalirodu), tigers, and wild dogs, cleansing vultures (Kazhuginam), kites, and doves, and the resilient Eyinar and Maravar people coexist in disciplined balance (Maruvida), that rare symbiotic fellowship (Arundhunai) mutually shares (Pagirndhidum) scarce foraged sustenance (Vazhipporul) with measured restraint (Alavodu). Yet if these drought-hardy trees (Maramodu) and life-sustaining desert wells (Kinarugal) perish (Madindhidin), the hardy web of dryland biodiversity (Uramdharu Uyirkkulam) fractures in distress (Ulaivura) and withers completely dry (Ularume).",
    greenThinking:
      "Arid ecosystems are Earth's masterclass in behavioral symbiosis and zero-waste sharing. Deep-rooted native trees (Iluppai, Paalai, Omai) anchor desert dust and create cooling micro-climates (குறுநிழல்) where blossoms (Paathiri, Kuravam, Maraam) feed pollinators and doves (Puraa); vultures and kites (Kazhugu, Parunthu) act as nature's sanitation corps preventing disease in heat-stressed landscapes; weary elephants (Kaliru) dig into drying springs (Vatriya Sunai) opening water access for smaller wildlife; and traditional dryland dwellers (Eyinar / Maravar) survive through fierce discipline (Kotravai ethos) and measured sharing (அளவொடு பகிர்ந்திடும்). Remember Tolkappiyam's ecological warning: Palai is born when Kurinji and Mullai lose their canopy and moisture. When groundwater over-extraction, native dryland tree felling, and runaway global heating kill even these hardy trees and desert wells (மரமொடு கிணறுகள் மடிந்திடின்), adaptive drylands cross the point of no return into sterile desertification.",
    quoteTamil:
      "வறுசுனை இலுப்பையும் குறுநிழல் குரவமும் களிறும் கழுகும் எயினரும் அளவோடு பகிர்ந்து வாழ்வதே பாலை வாழ்வு; மரமும் கிணறும் மடிந்தால் உயிர்க்குலமே உலரும்.",
    quoteEng:
      "Even in parched lands, hardy trees, sparse shade, wildlife, and measured mutual sharing sustain survival—destroy the last trees and wells, and the entire web of life withers dry.",

    /* --- E. [SCHOLAR_VIEW — புலவர் பார்வை · யாப்பிலக்கணப் பின்னிணைப்பு] --- */
    scholarView: {
      sectionTitle: "புலவர் பார்வை · யாப்பிலக்கணப் பின்னிணைப்பு (Scholar View)",
      auditTitle: "Prosody & Structural Audit Checkpoints",
      meterAndSeerCount: {
        label: "Meter & Seer Count",
        detail:
          "Nerisai Asiriyappa — 4, 4, 4, 4, 3, 4 (23 seers total; Line 5 strictly Eetrayaladi Muchcheer)",
        status: "PASS"
      },
      classicalEnding: {
        label: "Classical Ending (ஏ)",
        detail:
          "Closes on 'உலருமே' (Egara Eeru — completing 10 distinct endings across Punartal: P-01 மாயுமே -> P-10 உலருமே)",
        status: "PASS"
      },
      pureIyarseerFootScan: {
        label: "Pure Iyarseer Foot Scan",
        lines: [
          "L1: வறுசுனை (கருவிளம்) | இலுப்பை (புளிமா) | பாதிரி (கூவிளம்) | வளர்ந்திட (கருவிளம்)",
          "L2: குறுநிழல் (கருவிளம்) | குரவமும் (கருவிளம்) | குளிர்தர (கருவிளம்) | மலர்ந்திடும் (கருவிளம்)",
          "L3: களிறொடு (கருவிளம்) | கழுகினம் (கருவிளம்) | எயினரும் (கருவிளம்) | மருவிட (கருவிளம்)",
          "L4: அளவொடு (கருவிளம்) | வழிப்பொருள் (கருவிளம்) | அருந்துணை (கருவிளம்) | பகிர்ந்திடும் (கருவிளம்)",
          "L5: மரமொடு (கருவிளம்) | கிணறுகள் (கருவிளம்) | மடிந்திடின் (கருவிளம்)",
          "L6: உரம்தரு (கருவிளம்) | உயிர்க்குலம் (கருவிளம்) | உலைவுற (கருவிளம்) | உலருமே (கருவிளம்)"
        ],
        status: "PASS (23/23 pure 2-asai Iyarseers)"
      },
      asiriyathalai: {
        label: "Asiriyathalai (தளை)",
        detail:
          "17/17 internal bonds and 5/5 cross-line bonds (22/22 total) are pure Nerondra Asiriyathalai (மா + நேர்) or Niraiondra Asiriyathalai (விளம் + நிரை)",
        status: "PASS"
      },
      coupletRhyme: {
        label: "Couplet Rhyme (Edugai)",
        detail:
          "L1-L2: வறுசுனை / குறுநிழல் | L3-L4: களிறொடு / அளவொடு | L5-L6: மரமொடு / உரம்தரு",
        status: "PASS (Exact vowel-length & consonant match)"
      },
      alliteration: {
        label: "Alliteration (Monai)",
        detail:
          "L1: வறுசுனை/வளர்ந்திட | L2: குறுநிழல்/குரவமும்/குளிர்தர | L3: களிறொடு/கழுகினம் | L4: அளவொடு/அருந்துணை | L5: மரமொடு/மடிந்திடின் | L6: உரம்தரு/உயிர்க்குலம்/உலைவுற/உலருமே (quadruple)",
        status: "PASS (All 6 lines)"
      },
      karupporulVerification: {
        label: "Karupporul Verification",
        waterAndFlora: "வறுசுனை, கிணறுகள், இலுப்பை, பாதிரி, குரவம், மரம்",
        faunaAndBirds: "களிறு, கழுகினம்",
        peopleAndFood: "எயினர், வழிப்பொருள்",
        behavioralUnion:
          "Expresses Punartal purely through lived action (குளிர்தர மலர்ந்திடும், மருவிட, அளவொடு பகிர்ந்திடும்) without repeating the label word",
        muthalPorulExclusion:
          "Palai's space/time markers (வேனில், பின்பனி, நண்பகல்) cleanly reserved for P-05",
        status: "PASS"
      }
    }
  },

/* ==========================================================================
     SECTION 2A — IRUTHAL × MUTHAL PORUL (P-11 TO P-15)
     ========================================================================== */

  /* --------------------------------------------------------------------------
     POEM 11 — KURINJI (MOUNTAINS · MUTHAL PORUL · IRUTHAL)
     -------------------------------------------------------------------------- */
  {
    /* --- A. [POEM_START] COMPLETE 9-FIELD CLASSIFICATION BLUEPRINT --- */
    poemBlueprint: {
      id: "P-11",
      poemNumber: "பாடல் 11 (Poem 11)",
      uripporul: "இருத்தல் (Waiting: Steadfastness, Dormancy, Trust in Cycles & Continuity)",
      porulType: "முதற்பொருள் (Space & Time)",
      tinai: "குறிஞ்சி (Mountains)",
      nilam: "மலையும் மலை சார்ந்த இடமும் — குன்றம், கல்லகம் (Mountain Peaks & Deep Rock Interiors)",
      perumpozhuthu: "கூதிர், முன்பனி (Cool Autumn & Early Winter Dew — ஐப்பசி முதல் தை வரை)",
      sirupozhuthu: "யாமம் (Midnight — 10:00 PM to 2:00 AM)",
      stamp:
        "P-11 · இருத்தல் (Waiting: Steadfastness, Dormancy, Trust in Cycles & Continuity) · முதற்பொருள் (Space & Time) · குறிஞ்சி (Mountains)"
    },

    /* --- B. QUICK-ACCESS ENGINE KEYS --- */
    id: "P-11",
    number: "11",
    poemNumberLabel: "பாடல் 11 (Poem 11)",
    tinaiKey: "kurinji",
    tinaiTamil: "குறிஞ்சி",
    tinaiEng: "Kurinji — Mountains",
    tinaiFull: "குறிஞ்சி (Mountains)",
    uripporul: "இருத்தல் (Waiting: Steadfastness, Dormancy, Trust in Cycles & Continuity)",
    porul: "முதற்பொருள் (Space & Time)",
    stamp:
      "P-11 · இருத்தல் (Waiting: Steadfastness, Dormancy, Trust in Cycles & Continuity) · முதற்பொருள் (Space & Time) · குறிஞ்சி (Mountains)",
    nilam: "மலையும் மலை சார்ந்த இடமும் — குன்றம், கல்லகம் (Mountain Peaks & Deep Rock Interiors)",
    perumpozhuthu: "கூதிர், முன்பனி (Cool Autumn & Early Winter Dew — ஐப்பசி முதல் தை வரை)",
    sirupozhuthu: "யாமம் (Midnight — 10:00 PM to 2:00 AM)",

    /* --- C. VISUAL ASSET PATH & CAPTION --- */
    image: "assets/images/intro-p11.jpg",
    imageCaption:
      "நிலம்: மலையும் மலை சார்ந்த இடமும் (குன்றம், கல்லகம்) · பெரும்பொழுது: கூதிர், முன்பனி (ஐப்பசி முதல் தை வரை) · சிறுபொழுது: யாமம் (10:00 PM – 2:00 AM)",

    /* --- D. [READER_VIEW — வாசகர் பார்வை] --- */
    readerViewLabel: "வாசகர் பார்வை · Reader View",
    lines: [
      "குன்றம் யாமம் முன்பனி குவிய",
      "நின்றே கூதிர் நாள்முறை சுமக்கும்",
      "கல்லகம் அமைதியில் கனிந்துறை துளிகள்",
      "நல்லதோர் பொழுதினில் நலம்தரச் சுரந்திடும்",
      "பதறாப் போக்கினில் பொறுத்திடின்",
      "முதிர்வளம் உலகெலாம் முழுதுறப் பொலியுமே."
    ],
    transliteration: [
      "Kuṉṟam yāmam muṉpaṉi kuviya",
      "Niṉṟē kūdhir nāḷmuṟai sumakkum",
      "Kallagam amaidhiyil kaṉindhuṟai thuḷigaḷ",
      "Nalladhōr pozhudhiṉil nalamdharac curandhiḍum",
      "Padhaṟāp pōkkiṉil poṟutthiḍiṉ",
      "Mudhirvaḷam ulagelām muzhudhuṟap poliyumē."
    ],
    glossary: [
      { word: "கல்லகம்", meaning: "மலையின் உட்புறப் பாறை அடுக்கு (Deep Rock Interior of the Mountain)" },
      { word: "நாள்முறை", meaning: "காலச் சுழற்சி / பருவ ஒழுங்கு (Seasonal Cycle / Appointed Course of Time)" },
      { word: "கனிந்துறை", meaning: "அமைதியாகப் பக்குவப்பட்டுத் தங்கியிருக்கும் (Maturing Quietly in Dormancy)" },
      { word: "பதறாப் போக்கு", meaning: "அவசரமும் பதற்றமும் இல்லாத நிதான நடை (Unhurried, Unagitated Pace)" },
      { word: "முதிர்வளம்", meaning: "காலம் கனியப் பெற்ற முழுமையான வளம் (Matured, Ripened Abundance)" },
      { word: "பொலியுமே", meaning: "செழித்து ஒளிரும் (Flourishes / Shines Forth in Splendor)" }
    ],
    tamilExplanation:
      "குறிஞ்சி மலையில் நள்ளிரவுப் பொழுதில் (யாமம்) முன்பனி மெல்லக் குவியும்போது (குவிய), அக்குன்றம் அசையாது உறுதியாக நின்றபடி (நின்றே) கூதிர் காலத்தின் நீண்ட பருவச் சுழற்சியைப் (நாள்முறை) பொறுமையோடு தாங்கிச் சுமக்கிறது (சுமக்கும்). மலையின் ஆழமான பாறை அடுக்குகளுக்குள் (கல்லகம்) முழு அமைதியில் (அமைதியில்) பக்குவப்பட்டுத் தங்கியிருக்கும் ஈரத் துளிகள் (கனிந்துறை துளிகள்), அவசரப்படாமல் தமக்குரிய நல்ல பருவப் பொழுது வரும்போது (நல்லதோர் பொழுதினில்) உயிர்களுக்கு நலம் தருமாறு இயல்பாக ஊறிச் சுரக்கின்றன (நலம்தரச் சுரந்திடும்). இவ்வாறு அவசரமும் பதற்றமும் இல்லாத நிதானப் போக்கில் (பதறாப் போக்கினில்) காலச் சுழற்சியை நம்பிப் பொறுத்திருந்தால் (பொறுத்திடின்), காலம் கனியப் பெற்ற முதிர்ந்த வளம் (முதிர்வளம்) இவ்வுலகம் முழுவதும் (உலகெலாம்) நிறைவுறச் செழித்துப் பொலியும் (முழுதுறப் பொலியுமே).",
    englishExplanation:
      "As early winter dew (Munpani) gathers quietly across the mountain peak (Kundram) at midnight (Yamam), the mountain stands steadfast (Ninre) and patiently bears the turning seasonal cycle (Naalmuṟai) of cool autumn (Koothir). Within the deep silence of its rock interior (Kallagam Amaidhiyil), dormant droplets mature unseen (Kanindhurai Thuligal), welling forth to bestow nourishment (Nalamdhara Surandhidum) only when the right appointed season arrives (Nalladhor Pozhudhinil). Whenever humanity endures with such an unhurried, unagitated pace (Padharaap Pokkinil Porutthidin), ripened, lasting abundance (Mudhirvalam) shines forth in completeness across the entire living world (Ulagelaam Muzhudhurap Poliyume).",
    greenThinking:
      "Mountains teach an urgent lesson to an impatient century: true ecological wealth is brewed in slow, invisible dormancy. Every midnight during Koothir and Munpani, mist and dew percolate millimeter by millimeter into fractured bedrock aquifers (கல்லகம்), taking months—sometimes decades—to filter and recharge the water reserves that sustain valleys year-round. Modern extractive economies hate waiting: we drill aquifers faster than winter can refill them, blast hillsides for rapid construction, force soil for instant yields, and emit greenhouse gases that shorten cool recharge seasons. When we abandon nature's unhurried clock (பதறாப் போக்கு), we consume tomorrow's reserve before it has ripened. Honoring Iruthal—allowing watersheds, forests, and climates the quiet time they need to rest and recharge—is the only way lasting planetary prosperity matures.",
    quoteTamil:
      "மலையகப் பாறையில் அமைதியாய்க் கனிந்து காலமறிந்து சுரக்கும் துளிகள் போல, பதறாது பொறுக்கும் நெறியே உலகுக்கு முதிர்ந்த வளம் தரும்.",
    quoteEng:
      "Like winter dew maturing silently inside mountain stone until its season arrives, unhurried patience alone ripens into abundance that lasts.",

    /* --- E. [SCHOLAR_VIEW — புலவர் பார்வை · யாப்பிலக்கணப் பின்னிணைப்பு] --- */
    scholarView: {
      sectionTitle: "புலவர் பார்வை · யாப்பிலக்கணப் பின்னிணைப்பு (Scholar View)",
      auditTitle: "Prosody & Structural Audit Checkpoints",
      meterAndSeerCount: {
        label: "Meter & Seer Count",
        detail:
          "Nerisai Asiriyappa — 4, 4, 4, 4, 3, 4 (23 seers total; Line 5 strictly Eetrayaladi Muchcheer)",
        status: "PASS"
      },
      classicalEnding: {
        label: "Classical Ending (ஏ)",
        detail:
          "Closes on 'பொலியுமே' (Egara Eeru — affirmative Pillar 2 opening close, distinct from all 10 Pillar 1 endings)",
        status: "PASS"
      },
      pureIyarseerFootScan: {
        label: "Pure Iyarseer Foot Scan",
        lines: [
          "L1: குன்றம் (தேமா) | யாமம் (தேமா) | முன்பனி (கூவிளம்) | குவிய (புளிமா)",
          "L2: நின்றே (தேமா) | கூதிர் (தேமா) | நாள்முறை (கூவிளம்) | சுமக்கும் (புளிமா)",
          "L3: கல்லகம் (கூவிளம்) | அமைதியில் (கருவிளம்) | கனிந்துறை (கருவிளம்) | துளிகள் (புளிமா)",
          "L4: நல்லதோர் (கூவிளம்) | பொழுதினில் (கருவிளம்) | நலம்தரச் (கருவிளம்) | சுரந்திடும் (கருவிளம்)",
          "L5: பதறாப் (புளிமா) | போக்கினில் (கூவிளம்) | பொறுத்திடின் (கருவிளம்)",
          "L6: முதிர்வளம் (கருவிளம்) | உலகெலாம் (கருவிளம்) | முழுதுறப் (கருவிளம்) | பொலியுமே (கருவிளம்)"
        ],
        status: "PASS (23/23 pure 2-asai Iyarseers)"
      },
      asiriyathalai: {
        label: "Asiriyathalai (தளை)",
        detail:
          "17/17 internal bonds and 5/5 cross-line bonds (22/22 total) are pure Nerondra Asiriyathalai (மா + நேர்) or Niraiondra Asiriyathalai (விளம் + நிரை)",
        status: "PASS"
      },
      coupletRhyme: {
        label: "Couplet Rhyme (Edugai)",
        detail:
          "L1-L2: குன்றம் / நின்றே | L3-L4: கல்லகம் / நல்லதோர் | L5-L6: பதறாப் / முதிர்வளம் (வருக்க எதுகை)",
        status: "PASS (Exact vowel-length & consonant match)"
      },
      alliteration: {
        label: "Alliteration (Monai)",
        detail:
          "L1: குன்றம்/குவிய | L2: நின்றே/நாள்முறை | L3: கல்லகம்/கனிந்துறை | L4: நல்லதோர்/நலம்தரச் | L5: பதறாப்/போக்கினில்/பொறுத்திடின் (triple) | L6: முதிர்வளம்/முழுதுறப்",
        status: "PASS (All 6 lines)"
      },
      muthalPorulVerification: {
        label: "Muthal Porul Verification",
        land: "குன்றம், கல்லகம் (Mountain Peaks & Deep Rock Interiors)",
        season: "கூதிர், முன்பனி (Cool Autumn & Early Dew)",
        time: "யாமம் (Midnight)",
        behavioralIruthal:
          "Expresses Waiting purely through lived action (நின்றே நாள்முறை சுமக்கும், கல்லகம் அமைதியில் கனிந்துறை, நல்லதோர் பொழுதினில் சுரந்திடும், பதறாப் போக்கினில் பொறுத்திடின்)",
        karupporulExclusion:
          "Kurinji's 12-year blossom, bees, springs, waterfalls, wildlife, and Kuravar cleanly reserved for P-16",
        status: "PASS"
      }
    }
  },

  /* --------------------------------------------------------------------------
     POEM 12 — MULLAI (FORESTS & PASTORAL LANDS · MUTHAL PORUL · IRUTHAL)
     -------------------------------------------------------------------------- */
  {
    /* --- A. [POEM_START] COMPLETE 9-FIELD CLASSIFICATION BLUEPRINT --- */
    poemBlueprint: {
      id: "P-12",
      poemNumber: "பாடல் 12 (Poem 12)",
      uripporul: "இருத்தல் (Waiting: Steadfastness, Dormancy, Trust in Cycles & Continuity)",
      porulType: "முதற்பொருள் (Space & Time)",
      tinai: "முல்லை (Forests & Pastoral Lands)",
      nilam:
        "காடும் காடு சார்ந்த இடமும் — கானகம், செம்புலம், பைம்புலம் (Forest Expanse & Red Woodland Earth Turning Evergreen)",
      perumpozhuthu: "கார் காலம் — கார்வான், சீர்மழை (Monsoon / Rainy Season — ஆவணி, புரட்டாசி)",
      sirupozhuthu: "மாலை (Dusk / Evening — 6:00 PM to 10:00 PM)",
      stamp:
        "P-12 · இருத்தல் (Waiting: Steadfastness, Dormancy, Trust in Cycles & Continuity) · முதற்பொருள் (Space & Time) · முல்லை (Forests & Pastoral Lands)"
    },

    /* --- B. QUICK-ACCESS ENGINE KEYS --- */
    id: "P-12",
    number: "12",
    poemNumberLabel: "பாடல் 12 (Poem 12)",
    tinaiKey: "mullai",
    tinaiTamil: "முல்லை",
    tinaiEng: "Mullai — Forests & Pastoral Lands",
    tinaiFull: "முல்லை (Forests & Pastoral Lands)",
    uripporul: "இருத்தல் (Waiting: Steadfastness, Dormancy, Trust in Cycles & Continuity)",
    porul: "முதற்பொருள் (Space & Time)",
    stamp:
      "P-12 · இருத்தல் (Waiting: Steadfastness, Dormancy, Trust in Cycles & Continuity) · முதற்பொருள் (Space & Time) · முல்லை (Forests & Pastoral Lands)",
    nilam:
      "காடும் காடு சார்ந்த இடமும் — கானகம், செம்புலம், பைம்புலம் (Forest Expanse & Red Woodland Earth Turning Evergreen)",
    perumpozhuthu: "கார் காலம் — கார்வான், சீர்மழை (Monsoon / Rainy Season — ஆவணி, புரட்டாசி)",
    sirupozhuthu: "மாலை (Dusk / Evening — 6:00 PM to 10:00 PM)",

    /* --- C. VISUAL ASSET PATH & CAPTION --- */
    image: "assets/images/intro-p12.jpg",
    imageCaption:
      "நிலம்: காடும் காடு சார்ந்த இடமும் (கானகம், செம்புலம், பைம்புலம்) · பெரும்பொழுது: கார் காலம் (ஆவணி, புரட்டாசி) · சிறுபொழுது: மாலை (6:00 PM – 10:00 PM)",

    /* --- D. [READER_VIEW — வாசகர் பார்வை] --- */
    readerViewLabel: "வாசகர் பார்வை · Reader View",
    lines: [
      "கார்வான் மாலை கானகம் பொறுக்க",
      "சீர்மழை பொழியச் செம்புலம் பொதியும்",
      "பேணுநர் இலாமல் மூலிகை பிறக்கும்",
      "காணரும் அருந்தழை கனிவுற வளரும்",
      "இன்றுடன் வருநாள் ஈட்டின்",
      "என்றும் பைம்புலம் எழிலுறத் தழைக்குமே."
    ],
    transliteration: [
      "Kārvāṉ mālai kāṉagam poṟukka",
      "Sīrmazhai pozhiyac cempulam podhiyum",
      "Pēṇunar ilāmal mūligai piṟakkum",
      "Kāṇarum arundhazhai kaṉivuṟa vaḷarum",
      "Iṉṟuḍaṉ varunāḷ īṭṭiṉ",
      "Eṉṟum paimpulam ezhiluṟat thazhaikkumē."
    ],
    glossary: [
      { word: "கார்வான்", meaning: "கார் காலத்து மழைமேகம் சூழ்ந்த வானம் (Monsoon Sky)" },
      { word: "பொதியும்", meaning: "உள்ளே ஆழமாய்ச் சேமித்துப் பாதுகாக்கும் (Enfolds and Stores Deep Within)" },
      {
        word: "பேணுநர் இலாமல்",
        meaning: "வளர்த்துப் பாராட்டும் மனிதக் கைகள் எதுவும் இன்றி (Without Anyone Nursing or Pampering)"
      },
      { word: "மூலிகை", meaning: "இயல்பாய் முளைக்கும் அரிய மருத்துவத் தாவரங்கள் (Wild Medicinal Herbs)" },
      { word: "காணரும் அருந்தழை", meaning: "எளிதில் காணற்கரிய அரிய பசுந்தழைகள் (Rare, Precious Wild Greenery)" },
      { word: "ஈட்டின்", meaning: "இன்றும் நாளைக்குமாய்ச் சேமித்து வைத்தால் (If Stored Up for Present and Future)" },
      { word: "பைம்புலம்", meaning: "என்றும் பசுமை மாறாத வனநிலம் (Perpetually Verdant Woodland)" },
      { word: "தழைக்குமே", meaning: "பசுமையுடன் செழித்துத் தளிர்க்கும் (Flourishes Evergreen)" }
    ],
    tamilExplanation:
      "முல்லை நிலத்துக் கானகம் (கானகம்), மாலைப் பொழுதில் (மாலை) கார் கால வானம் (கார்வான்) மழை தரும் வரை சலியாது அமைதியாகப் பொறுத்துக் காத்திருக்கும்போது (பொறுக்க), உரிய பருவத்தில் சீரான கார்மழை பொழிந்தவுடன் (சீர்மழை பொழிய), அச்செம்மண் நிலம் (செம்புலம்) அந்நீரை வீணாக்காமல் தன் ஆழத்தில் கருவூலம்போல் பொதிந்து சேமித்துக்கொள்கிறது (பொதியும்). எந்த மனிதனின் பராமரிப்போ, உரமோ, செல்ல வளர்ப்போ இல்லாமலேயே (பேணுநர் இலாமல்) காட்டு மண்ணில் உறங்கியிருந்த உயிர்விதைகள் விழித்து அரிய மூலிகைகள் தாமே பிறக்கின்றன (மூலிகை பிறக்கும்); எளிதில் காணற்கரிய அரிய பசுந்தழைகளும் (காணரும் அருந்தழை) இயற்கையின் கனிவோடு தானாக வளர்ந்து செழிக்கின்றன (கனிவுற வளரும்). இவ்வாறு இன்றைய தேவைக்காக மட்டுமின்றி இனிவரும் நாட்களுக்காகவும் (இன்றுடன் வருநாள்) நீரையும் உயிராற்றலையும் சேமித்து வைத்தால் (ஈட்டின்), செம்மண்ணாய்க் காத்திருந்த வனம் என்றும் பசுமை மாறாத பைம்புலமாக (பைம்புலம்) எழிலோடு தலைமுறை தாண்டித் தழைத்துக்கொண்டே இருக்கும் (எழிலுறத் தழைக்குமே).",
    englishExplanation:
      "As the woodland expanse (Kaanagam) endures patiently through dusk (Maalai) awaiting the monsoon sky (Kaarvaan), the moment seasonable rains pour down (Seermazhai Pozhiya), the red forest earth (Sempulam) enfolds and stores that water deep within its soil (Podhiyum). With no human hand nursing, pampering, or tending it (Penunar Ilaamal), wild medicinal herbs (Mooligai) spring forth of their own accord (Pirakkum), and rare, precious greenery (Kaanarum Arundhazhai) matures and grows naturally (Kanivura Valarum). Because the forest wisely banks moisture and vitality not just for today but for coming seasons as well (Indrudan Varunaal Eettin), that patient red soil transforms into perpetually verdant woodland (Paimpulam), flourishing evergreen in splendor forever (Endrum Ezhilurat Thazhaikkume).",
    greenThinking:
      "Untended wild forests are humanity's greatest lesson in self-reliant regeneration and intergenerational savings. Unlike chemical-dependent plantations that collapse without constant human intervention, a natural Mullai woodland asks for no pampering (பேணுநர் இலாமல்): its soil seed-bank sleeps quietly through dry heat in steadfast dormancy, awakens the instant monsoon rains arrive at dusk, and stores rainwater deep underground for both present growth and future dry spells (இன்றுடன் வருநாள் ஈட்டின்). In doing so, it spontaneously regenerates irreplaceable medicinal herbs (Mooligai) and forest biodiversity that no laboratory can manufacture from scratch. When deforestation, concrete sprawl, and short-term extraction destroy wild woodland soil and disrupt monsoon cycles, humanity wipes out nature's self-healing pharmacy and natural water bank. Leaving room for forests to wait, rest, and self-regenerate is how Earth stays evergreen across generations.",
    quoteTamil:
      "பேணுநர் இன்றியும் கார்மழையை இன்றும் நாளைக்குமாய்ப் பொதிந்து காக்கும் செம்புலமே, என்றும் பசுமை மாறாத பைம்புலமாய்த் தழைக்கும்.",
    quoteEng:
      "Untended yet patient, the red forest earth banks monsoon rain for both today and tomorrow—spontaneously birthing rare healing greenery and remaining evergreen forever.",

    /* --- E. [SCHOLAR_VIEW — புலவர் பார்வை · யாப்பிலக்கணப் பின்னிணைப்பு] --- */
    scholarView: {
      sectionTitle: "புலவர் பார்வை · யாப்பிலக்கணப் பின்னிணைப்பு (Scholar View)",
      auditTitle: "Prosody & Structural Audit Checkpoints",
      meterAndSeerCount: {
        label: "Meter & Seer Count",
        detail:
          "Nerisai Asiriyappa — 4, 4, 4, 4, 3, 4 (23 seers total; Line 5 strictly Eetrayaladi Muchcheer)",
        status: "PASS"
      },
      classicalEnding: {
        label: "Classical Ending (ஏ)",
        detail:
          "Closes on 'தழைக்குமே' (Egara Eeru — evoking perpetual evergreen flourishing; distinct from all 11 prior endings P-01 through P-11)",
        status: "PASS"
      },
      pureIyarseerFootScan: {
        label: "Pure Iyarseer Foot Scan",
        lines: [
          "L1: கார்வான் (தேமா) | மாலை (தேமா) | கானகம் (கூவிளம்) | பொறுக்க (புளிமா)",
          "L2: சீர்மழை (கூவிளம்) | பொழியச் (புளிமா) | செம்புலம் (கூவிளம்) | பொதியும் (புளிமா)",
          "L3: பேணுநர் (கூவிளம்) | இலாமல் (புளிமா) | மூலிகை (கூவிளம்) | பிறக்கும் (புளிமா)",
          "L4: காணரும் (கூவிளம்) | அருந்தழை (கருவிளம்) | கனிவுற (கருவிளம்) | வளரும் (புளிமா)",
          "L5: இன்றுடன் (கூவிளம்) | வருநாள் (புளிமா) | ஈட்டின் (தேமா)",
          "L6: என்றும் (தேமா) | பைம்புலம் (கூவிளம்) | எழிலுறத் (கருவிளம்) | தழைக்குமே (கருவிளம்)"
        ],
        status: "PASS (23/23 pure 2-asai Iyarseers)"
      },
      asiriyathalai: {
        label: "Asiriyathalai (தளை)",
        detail:
          "17/17 internal bonds and 5/5 cross-line bonds (22/22 total) are pure Nerondra Asiriyathalai (மா + நேர்) or Niraiondra Asiriyathalai (விளம் + நிரை)",
        status: "PASS"
      },
      coupletRhyme: {
        label: "Couplet Rhyme (Edugai)",
        detail:
          "L1-L2: கார்வான் / சீர்மழை | L3-L4: பேணுநர் / காணரும் | L5-L6: இன்றுடன் / என்றும்",
        status: "PASS (Exact vowel-length & consonant match)"
      },
      alliteration: {
        label: "Alliteration (Monai)",
        detail:
          "L1: கார்வான்/கானகம் | L2: சீர்மழை/செம்புலம் & பொழியச்/பொதியும் (double) | L3: பேணுநர்/பிறக்கும் | L4: காணரும்/கனிவுற | L5: இன்றுடன்/ஈட்டின் | L6: என்றும்/எழிலுறத்",
        status: "PASS (All 6 lines)"
      },
      muthalPorulVerification: {
        label: "Muthal Porul Verification",
        land: "கானகம், செம்புலம், பைம்புலம் (Forest Expanse & Red Woodland Earth Turning Evergreen)",
        season: "கார் காலம் — கார்வான், சீர்மழை (Monsoon / Rainy Season)",
        time: "மாலை (Dusk / Evening)",
        behavioralIruthal:
          "Expresses Waiting purely through lived action (கானகம் பொறுக்க, செம்புலம் பொதியும், பேணுநர் இலாமல் மூலிகை பிறக்கும், இன்றுடன் வருநாள் ஈட்டின்)",
        karupporulExclusion:
          "Mullai's 8 classical Karupporul elements (கொன்றை, காயா, முல்லை, மான், முயல், ஆயர், வரகு) cleanly reserved for P-17",
        status: "PASS"
      }
    }
  },

/* --------------------------------------------------------------------------
     POEM 13 — MARUTHAM (FERTILE AGRICULTURAL PLAINS · MUTHAL PORUL · IRUTHAL)
     -------------------------------------------------------------------------- */
  {
    /* --- A. [POEM_START] COMPLETE 9-FIELD CLASSIFICATION BLUEPRINT --- */
    poemBlueprint: {
      id: "P-13",
      poemNumber: "பாடல் 13 (Poem 13)",
      uripporul: "இருத்தல் (Waiting: Steadfastness, Dormancy, Trust in Cycles & Continuity)",
      porulType: "முதற்பொருள் (Space & Time)",
      tinai: "மருதம் (Fertile Agricultural Plains)",
      nilam:
        "வயலும் வயல் சார்ந்த இடமும் — நன்செய், புன்செய், வறள்புலம் (Irrigated Wetlands & Rain-Fed Dry Agricultural Plains)",
      perumpozhuthu:
        "ஆறு பெரும்பொழுதுகளும் — அறுவகைப் பருவமும், கார்மழை (All Six Seasons, Turning Toward the Monsoon)",
      sirupozhuthu: "வைகறை (Dawn — 2:00 AM to 6:00 AM)",
      stamp:
        "P-13 · இருத்தல் (Waiting: Steadfastness, Dormancy, Trust in Cycles & Continuity) · முதற்பொருள் (Space & Time) · மருதம் (Fertile Agricultural Plains)"
    },

    /* --- B. QUICK-ACCESS ENGINE KEYS --- */
    id: "P-13",
    number: "13",
    poemNumberLabel: "பாடல் 13 (Poem 13)",
    tinaiKey: "marutham",
    tinaiTamil: "மருதம்",
    tinaiEng: "Marutham — Fertile Agricultural Plains",
    tinaiFull: "மருதம் (Fertile Agricultural Plains)",
    uripporul: "இருத்தல் (Waiting: Steadfastness, Dormancy, Trust in Cycles & Continuity)",
    porul: "முதற்பொருள் (Space & Time)",
    stamp:
      "P-13 · இருத்தல் (Waiting: Steadfastness, Dormancy, Trust in Cycles & Continuity) · முதற்பொருள் (Space & Time) · மருதம் (Fertile Agricultural Plains)",
    nilam:
      "வயலும் வயல் சார்ந்த இடமும் — நன்செய், புன்செய், வறள்புலம் (Irrigated Wetlands & Rain-Fed Dry Agricultural Plains)",
    perumpozhuthu:
      "ஆறு பெரும்பொழுதுகளும் — அறுவகைப் பருவமும், கார்மழை (All Six Seasons, Turning Toward the Monsoon)",
    sirupozhuthu: "வைகறை (Dawn — 2:00 AM to 6:00 AM)",

    /* --- C. VISUAL ASSET PATH & CAPTION --- */
    image: "assets/images/intro-p13.jpg",
    imageCaption:
      "நிலம்: வயலும் வயல் சார்ந்த இடமும் (நன்செய், புன்செய், வறள்புலம்) · பெரும்பொழுது: ஆறு பெரும்பொழுதுகளும், கார்மழை · சிறுபொழுது: வைகறை (2:00 AM – 6:00 AM)",

    /* --- D. [READER_VIEW — வாசகர் பார்வை] --- */
    readerViewLabel: "வாசகர் பார்வை · Reader View",
    lines: [
      "நன்செய் வைகறை நிலவுரம் பொறுக்க",
      "புன்செயும் அறுவகைப் பருவமும் விழையும்",
      "கார்மழை பொழிந்திட வறள்புலம் குளிர்ந்தே",
      "பார்நிறை பசுந்தழை உணவினை வழங்கும்",
      "தாளமும் சுழற்சியும் தவறின்",
      "மீளிலா அழிவினில் மிகுவளம் தொலையுமே."
    ],
    transliteration: [
      "Naṉsey vaikaṟai nilavuram poṟukka",
      "Puṉseyum aṟuvagaip paruvamum vizhaiyum",
      "Kārmazhai pozhindhiḍa vaṟaḷpulam kuḷirndhē",
      "Pārniṟai pasundhazhai uṇaviṉai vazhaṅgum",
      "Thāḷamum suzhaṟsiyum thavaṟiṉ",
      "Mīḷilā azhiviṉil miguvaḷam tholaiyumē."
    ],
    glossary: [
      { word: "நன்செய்", meaning: "நீர்ப்பாசன வசதி பெற்ற வயல்நிலம் (Irrigated Wetland / Wet Agricultural Land)" },
      { word: "புன்செய்", meaning: "மழையை மட்டுமே நம்பி நிற்கும் வானாவாரி நிலம் (Rain-Fed Dryland / Non-Irrigated Agricultural Land)" },
      { word: "நிலவுரம்", meaning: "மண்ணின் இயற்கை ஊட்டச்சத்து (Natural Soil Fertility & Nutrition)" },
      { word: "விழையும்", meaning: "ஆர்வமுடன் எதிர்நோக்கி நிற்கும் (Awaits Eagerly in Trust)" },
      { word: "தாளம்", meaning: "இயற்கையின் கால ஒழுங்கு / பருவத் தாளலயம் (Natural Cadence / Seasonal Rhythm)" },
      { word: "மீளிலா", meaning: "மீண்டும் திரும்பப் பெற இயலாத (Irreversible / Beyond Recovery)" },
      { word: "தொலையுமே", meaning: "மீள வழியின்றி அழிந்து ஒழியும் (Is Lost Beyond Recovery)" }
    ],
    tamilExplanation:
      "மருத நிலத்து நீர்ப்பாசன நன்செய் வயல்கள் (நன்செய்), வைகறைப் பொழுதில் (வைகறை) தம் மண்ணுக்குரிய இயற்கை ஊட்டச்சத்தும் (நிலவுரம்) நீரும் வந்து சேரும் வரை அமைதியாகப் பொறுத்து நிற்கும்போது (பொறுக்க), மழையை மட்டுமே நம்பியுள்ள வானாவாரிப் புன்செய் நிலங்களும் (புன்செயும்) ஆறு வகைப் பருவங்களின் (அறுவகைப் பருவமும்) உரிய சுழற்சியை நம்பிக்கையோடு எதிர்நோக்கிக் காத்திருக்கின்றன (விழையும்). அக்கால ஒழுங்கின்படி கார்மழை வந்து பொழிந்தவுடன் (கார்மழை பொழிந்திட), நீண்ட காலம் வறண்டு காத்திருந்த புன்செய் வறள்புலமும் (வறள்புலம்) மண்ணாரக் குளிர்ந்து (குளிர்ந்தே) உலகெங்கும் நிறைந்த பசுந்தழைகளாய் (பார்நிறை பசுந்தழை) மலர்ந்து, மக்கட்குலத்திற்கு மிகுந்த உணவு வளத்தைத் தாராளமாக வழங்குகிறது (உணவினை வழங்கும்). ஆனால், இயற்கையின் இப்பருவத் தாளமும் (தாளமும்) காலச் சுழற்சியும் (சுழற்சியும்) சிதைந்து தவறிவிட்டால் (தவறின்), மீண்டும் மீட்டெடுக்க இயலாத பேரழிவில் (மீளிலா அழிவினில்) அத்தகைய பெருமளவிலான உணவு வளமும் மண்ணின் உயிர்ப்பும் முற்றிலும் தொலைந்துபோகும் (மிகுவளம் தொலையுமே).",
    englishExplanation:
      "As irrigated wetlands (Nanjai) wait quietly through dawn (Vaikarai) for natural soil nutrients (Nilavuram) to settle and replenish, rain-fed drylands (Punjai) too look steadfastly toward the turning of all six seasons (Aruvagaip Paruvamum Vizhaiyum). The moment seasonal monsoon rains pour down (Kaarmazhai Pozhindhida), even the long-parched dryland expanse (Varalpulam) cools to its core (Kulirndhe) and bursts into world-filling lush greenery (Paarnirai Pasundhazhai), bestowing abundant food (Unavinai Vazhangum) to sustain the population. Yet if nature's seasonal rhythm (Thaalam) and hydrological cycle (Suzharchi) falter (Thavarin), that vast life-giving abundance (Miguvalam) vanishes into irreversible ruin (Meelilaa Azhivinil Tholaiyume).",
    greenThinking:
      "Across India and the global South, rain-fed drylands (Punjai) sit alongside irrigated wetlands (Nanjai) as the silent backbone of human food security. For months between monsoons, dryland soil looks bare—yet beneath the surface it practices disciplined Iruthal, resting in dormancy until seasonal cycles restore moisture and microbial nutrition (நிலவுரம்). The instant timely rain arrives, those patient plains awaken into vast green food baskets feeding millions. Today, however, greenhouse-gas warming, erratically shifting monsoons, soil-depleting chemical overuse, and aquifer collapse are breaking that ancient seasonal cadence (தாளமும் சுழற்சியும் தவறின்). Once topsoil erodes, monsoon patterns destabilize, and drylands tip into permanent arid crust, the loss is not a single bad harvest—it becomes an irreversible ecological and food-security collapse (மீளிலா அழிவு).",
    quoteTamil:
      "நன்செயும் புன்செயும் பருவமழை காத்து நின்று பசுமையாய் உலகிற்கு உணவளிக்கும்; அக்காலச் சுழற்சி தவறினால் மிகுவளம் மீளிலா அழிவில் தொலையும்.",
    quoteEng:
      "Wetlands and rain-fed drylands wait through the seasons to turn monsoon rain into green abundance for all—break that seasonal cadence, and the loss becomes irreversible.",

    /* --- E. [SCHOLAR_VIEW — புலவர் பார்வை · யாப்பிலக்கணப் பின்னிணைப்பு] --- */
    scholarView: {
      sectionTitle: "புலவர் பார்வை · யாப்பிலக்கணப் பின்னிணைப்பு (Scholar View)",
      auditTitle: "Prosody & Structural Audit Checkpoints",
      meterAndSeerCount: {
        label: "Meter & Seer Count",
        detail:
          "Nerisai Asiriyappa — 4, 4, 4, 4, 3, 4 (23 seers total; Line 5 strictly Eetrayaladi Muchcheer)",
        status: "PASS"
      },
      classicalEnding: {
        label: "Classical Ending (ஏ)",
        detail:
          "Closes on 'தொலையுமே' (Egara Eeru — evoking unrecoverable loss; distinct from all 12 prior endings P-01 through P-12)",
        status: "PASS"
      },
      pureIyarseerFootScan: {
        label: "Pure Iyarseer Foot Scan",
        lines: [
          "L1: நன்செய் (தேமா) | வைகறை (கூவிளம்) | நிலவுரம் (கருவிளம்) | பொறுக்க (புளிமா)",
          "L2: புன்செயும் (கூவிளம்) | அறுவகைப் (கருவிளம்) | பருவமும் (கருவிளம்) | விழையும் (புளிமா)",
          "L3: கார்மழை (கூவிளம்) | பொழிந்திட (கருவிளம்) | வறள்புலம் (கருவிளம்) | குளிர்ந்தே (புளிமா)",
          "L4: பார்நிறை (கூவிளம்) | பசுந்தழை (கருவிளம்) | உணவினை (கருவிளம்) | வழங்கும் (புளிமா)",
          "L5: தாளமும் (கூவிளம்) | சுழற்சியும் (கருவிளம்) | தவறின் (புளிமா)",
          "L6: மீளிலா (கூவிளம்) | அழிவினில் (கருவிளம்) | மிகுவளம் (கருவிளம்) | தொலையுமே (கருவிளம்)"
        ],
        status: "PASS (23/23 pure 2-asai Iyarseers)"
      },
      asiriyathalai: {
        label: "Asiriyathalai (தளை)",
        detail:
          "17/17 internal bonds and 5/5 cross-line bonds (22/22 total) are pure Nerondra Asiriyathalai (மா + நேர்) or Niraiondra Asiriyathalai (விளம் + நிரை)",
        status: "PASS"
      },
      coupletRhyme: {
        label: "Couplet Rhyme (Edugai)",
        detail:
          "L1-L2: நன்செய் / புன்செயும் | L3-L4: கார்மழை / பார்நிறை | L5-L6: தாளமும் / மீளிலா",
        status: "PASS (Exact vowel-length & consonant match)"
      },
      alliteration: {
        label: "Alliteration (Monai)",
        detail:
          "L1: நன்செய்/நிலவுரம் | L2: புன்செயும்/பருவமும் | L3: கார்மழை/குளிர்ந்தே | L4: பார்நிறை/பசுந்தழை | L5: தாளமும்/தவறின் | L6: மீளிலா/மிகுவளம்",
        status: "PASS (All 6 lines)"
      },
      muthalPorulVerification: {
        label: "Muthal Porul Verification",
        land: "நன்செய், புன்செய், வறள்புலம் (Irrigated Wetlands & Rain-Fed Dry Agricultural Plains)",
        season: "அறுவகைப் பருவமும், கார்மழை (All Six Seasons, Turning Toward the Monsoon)",
        time: "வைகறை (Dawn)",
        behavioralIruthal:
          "Expresses Waiting purely through lived action (நிலவுரம் பொறுக்க, அறுவகைப் பருவமும் விழையும், வறள்புலம் குளிர்ந்தே உணவினை வழங்கும்)",
        karupporulExclusion:
          "Marutham's Karupporul elements (தாமரை, நாரை, நீர்நாய், உழவர், செந்நெல், மருத மரம்) cleanly reserved for P-18",
        status: "PASS"
      }
    }
  },

  /* --------------------------------------------------------------------------
     POEM 14 — NEITHAL (SEASHORE & COASTAL REGION · MUTHAL PORUL · IRUTHAL)
     -------------------------------------------------------------------------- */
  {
    /* --- A. [POEM_START] COMPLETE 9-FIELD CLASSIFICATION BLUEPRINT --- */
    poemBlueprint: {
      id: "P-14",
      poemNumber: "பாடல் 14 (Poem 14)",
      uripporul: "இருத்தல் (Waiting: Steadfastness, Dormancy, Trust in Cycles & Continuity)",
      porulType: "முதற்பொருள் (Space & Time)",
      tinai: "நெய்தல் (Seashore & Coastal Region)",
      nilam:
        "கடலும் கடல் சார்ந்த இடமும் — கழிமுகம், கடல்வெளி, கரை, பெருமணல் (Coastal Waters, Lagoons, Salt Marshes & Vast Sandy Beaches)",
      perumpozhuthu:
        "ஆறு பெரும்பொழுதுகளும் — அறுவகைப் பருவமும், பொழிமழை, எழுபுயல் (All Six Seasons)",
      sirupozhuthu: "எற்பாடு — எற்படு பொழுதினில் (Late Afternoon / Sunset — 2:00 PM to 6:00 PM)",
      stamp:
        "P-14 · இருத்தல் (Waiting: Steadfastness, Dormancy, Trust in Cycles & Continuity) · முதற்பொருள் (Space & Time) · நெய்தல் (Seashore & Coastal Region)"
    },

    /* --- B. QUICK-ACCESS ENGINE KEYS --- */
    id: "P-14",
    number: "14",
    poemNumberLabel: "பாடல் 14 (Poem 14)",
    tinaiKey: "neithal",
    tinaiTamil: "நெய்தல்",
    tinaiEng: "Neithal — Seashore & Coastal Region",
    tinaiFull: "நெய்தல் (Seashore & Coastal Region)",
    uripporul: "இருத்தல் (Waiting: Steadfastness, Dormancy, Trust in Cycles & Continuity)",
    porul: "முதற்பொருள் (Space & Time)",
    stamp:
      "P-14 · இருத்தல் (Waiting: Steadfastness, Dormancy, Trust in Cycles & Continuity) · முதற்பொருள் (Space & Time) · நெய்தல் (Seashore & Coastal Region)",
    nilam:
      "கடலும் கடல் சார்ந்த இடமும் — கழிமுகம், கடல்வெளி, கரை, பெருமணல் (Coastal Waters, Lagoons, Salt Marshes & Vast Sandy Beaches)",
    perumpozhuthu:
      "ஆறு பெரும்பொழுதுகளும் — அறுவகைப் பருவமும், பொழிமழை, எழுபுயல் (All Six Seasons)",
    sirupozhuthu: "எற்பாடு — எற்படு பொழுதினில் (Late Afternoon / Sunset — 2:00 PM to 6:00 PM)",

    /* --- C. VISUAL ASSET PATH & CAPTION --- */
    image: "assets/images/intro-p14.jpg",
    imageCaption:
      "நிலம்: கடலும் கடல் சார்ந்த இடமும் (கழிமுகம், கடல்வெளி, கரை, பெருமணல்) · பெரும்பொழுது: ஆறு பெரும்பொழுதுகளும் · சிறுபொழுது: எற்பாடு (2:00 PM – 6:00 PM)",

    /* --- D. [READER_VIEW — வாசகர் பார்வை] --- */
    readerViewLabel: "வாசகர் பார்வை · Reader View",
    lines: [
      "கழிமுகம் கடல்வெளி அறுவகைப் பருவமும்",
      "பொழிமழை வரவென அமைதியில் பொறுக்கும்",
      "எற்படு பொழுதினில் எழுபுயல் தடுத்தே",
      "பற்பல குடியகம் பயமறப் புரந்திடும்",
      "கரையொடு பெருமணல் குலைந்திடின்",
      "திரையெழ உயர்கடல் தரைபுக அமிழுமே."
    ],
    transliteration: [
      "Kazhimugam kaḍalveḷi aṟuvagaip paruvamum",
      "Pozhimazhai varaveṉa amaidhiyil poṟukkum",
      "Eṟpaḍu pozhudhiṉil ezhupuyal thaḍutthē",
      "Paṟpala kuḍiyagam payamaṟap purandhiḍum",
      "Karaiyoḍu perumaṇal kulaindhiḍiṉ",
      "Thiraiyezha uyarkaḍal tharaipuga amizhumē."
    ],
    glossary: [
      { word: "கழிமுகம்", meaning: "கடலும் நன்னீரும் சந்திக்கும் உவர்க்கழி / சதுப்புநில வாயில் (Coastal Lagoon / Estuarine Salt Marsh)" },
      { word: "எற்படு பொழுது", meaning: "எற்பாடு / கதிர் மறையும் மாலை முன்னேரம் (Late Afternoon / Sunset Hour)" },
      { word: "எழுபுயல்", meaning: "கடலிலிருந்து சீறி எழும் சூறாவளிப் புயல் (Rising Cyclonic Storm)" },
      { word: "குடியகம்", meaning: "உள்நாட்டு மக்கள் வாழும் குடியிருப்புப் பகுதிகள் (Inland Human Settlements / Dwellings)" },
      { word: "பெருமணல்", meaning: "கடற்கரை மணல்மேடுகள் மற்றும் பரந்த மணல்வெளி (Vast Coastal Sand Dunes & Shoreline Barrier)" },
      { word: "திரையெழ", meaning: "கடல் அலைகளும் வெள்ளமும் பொங்கி எழ (As Storm Waves & Floods Surge Upward)" },
      { word: "உயர்கடல்", meaning: "மட்டம் உயரும் கடல்நீர் (Rising Sea Level)" },
      { word: "அமிழுமே", meaning: "நீருக்குள் மூழ்கிப் புதையும் (Submerges / Sinks Beneath the Water)" }
    ],
    tamilExplanation:
      "நெய்தல் நிலத்துக் கடல்வெளியும் (கடல்வெளி) அதன் கரையோர உவர்க்கழி முகத்துவாரங்களும் (கழிமுகம்) ஆறு வகைப் பருவங்களிலும் (அறுவகைப் பருவமும்) கடலின் உப்புநீரையும் வெயிலையும் தாங்கிக்கொண்டு, உரிய காலத்தில் பொழிமழை வந்து சேரும் என்ற நம்பிக்கையோடு (பொழிமழை வரவென) முழு அமைதியில் பொறுத்துக் காத்திருக்கின்றன (அமைதியில் பொறுக்கும்). மழைநீர் வந்து உவர்ப்பைச் சமன்செய்து சதுப்புநிலங்களையும் அலையாத்திக் காடுகளையும் ஊட்டும் அந்த அமைதியான காத்திருப்பே, கதிர் மறையும் எற்பாட்டுப் பொழுதில் (எற்படு பொழுதினில்) கடலிலிருந்து சீறி எழும் கொடிய புயல்களையும் (எழுபுயல்) கடல்வெள்ளத்தையும் முன்னின்று தடுத்து (தடுத்தே), உள்நாட்டில் வாழும் பற்பல மக்கள் குடியிருப்புகளை (பற்பல குடியகம்) அச்சமின்றிக் காத்துப் புரக்கிறது (பயமறப் புரந்திடும்). ஆனால், இயற்கையின் இந்த மௌனக் காவல் அரணாகிய கடற்கரையொடு (கரையொடு) பரந்த மணல்மேடுகளும் கழிமுக நிலங்களும் சிதைந்து குலைந்துவிட்டால் (பெருமணல் குலைந்திடின்), அலைகள் பொங்கி எழுந்து (திரையெழ) மட்டம் உயர்ந்து வரும் கடலும் வெள்ளமும் (உயர்கடல்) தடையின்றி நிலத்தின் உள்ளே ஆழமாய்ப் புகுந்து (தரைபுக) மனித வாழ்விடங்களையெல்லாம் நீருக்குள் மூழ்கடித்து அமிழ்த்திவிடும் (அமிழுமே).",
    englishExplanation:
      "Across all six seasons (Aruvagaip Paruvamum), coastal lagoons (Kazhimugam) and nearshore waters (Kadalveli) wait steadfastly in quiet stillness (Amaidhiyil Porukkum) for seasonal rains to arrive (Pozhimazhai Varavena)—tempering harsh salinity and sustaining the coastal buffer. Through that patient, unassuming vigilance, at the sunset hour (Erpadu Pozhudhinil) and whenever tempests strike, this living coastal belt intercepts rising cyclones (Ezhupuyal Thadutthe) and storm floods, shielding countless inland human settlements (Parpala Kudiyagam) so they endure free from terror (Payamarap Purandhidum). Yet if the shoreline (Karaiyodu) and its vast coastal sand barriers and lagoons (Perumanal) collapse (Kulaindhidin), surging storm waves (Thiraiyezha) and rising seas (Uyarkadal) pour unchecked deep inland (Tharaipuga), submerging land and habitation beneath the water (Amizhume).",
    greenThinking:
      "Coastal salt marshes, backwater lagoons (Kazhimugam), mangrove fringes, and sand dunes (Perumanal) reveal the deepest truth of Iruthal (patient waiting): what looks \"empty\" or \"idle\" for eleven months of the year is actually a dormant shield standing guard for the twelfth. Throughout dry seasons, coastal wetlands endure scorching heat and tidal salinity while waiting patiently for monsoon rains to flush excess salt, replenish freshwater lenses beneath coastal sands, and renew mudflat and mangrove belts. To impatient modern development, these quiet stretches look like \"unused real estate\" ripe for concrete encroachment, sand mining, port expansion, and artificial seawalls. Yet the instant a warming ocean unleashes stronger cyclones (எழுபுயல்), torrential floods, and accelerating sea-level rise (உயர்கடல்), concrete fails while intact lagoons, dunes, and mangroves absorb wave energy and hold back saltwater intrusion. Destroying this patient coastal frontier invites the ocean deep inside our cities, turning survivable storms into catastrophic inundation (தரைபுக அமிழுமே).",
    quoteTamil:
      "மழைக்காய் அமைதியாய்ப் பொறுத்து நிற்கும் கழிமுகமும் மணற்கரையுமே புயலையும் உயர்கடலையும் தடுத்து ஊர்களைக் காக்கும் அரண்; அவை குலைந்தால் கடல் நிலம் புகுந்து வாழ்வை அமிழ்த்தும்.",
    quoteEng:
      "Lagoons and sandy shores wait quietly through the seasons to stand as living shields against cyclones and rising seas—destroy that patient frontier, and the ocean rushes inland to submerge us.",

    /* --- E. [SCHOLAR_VIEW — புலவர் பார்வை · யாப்பிலக்கணப் பின்னிணைப்பு] --- */
    scholarView: {
      sectionTitle: "புலவர் பார்வை · யாப்பிலக்கணப் பின்னிணைப்பு (Scholar View)",
      auditTitle: "Prosody & Structural Audit Checkpoints",
      meterAndSeerCount: {
        label: "Meter & Seer Count",
        detail:
          "Nerisai Asiriyappa — 4, 4, 4, 4, 3, 4 (23 seers total; Line 5 strictly Eetrayaladi Muchcheer)",
        status: "PASS"
      },
      classicalEnding: {
        label: "Classical Ending (ஏ)",
        detail:
          "Closes on 'அமிழுமே' (Egara Eeru — evoking submergence under rising seas & floods; 100% distinct from all 13 prior endings P-01 through P-13)",
        status: "PASS"
      },
      pureIyarseerFootScan: {
        label: "Pure Iyarseer Foot Scan",
        lines: [
          "L1: கழிமுகம் (கருவிளம்) | கடல்வெளி (கருவிளம்) | அறுவகைப் (கருவிளம்) | பருவமும் (கருவிளம்)",
          "L2: பொழிமழை (கருவிளம்) | வரவென (கருவிளம்) | அமைதியில் (கருவிளம்) | பொறுக்கும் (புளிமா)",
          "L3: எற்படு (கூவிளம்) | பொழுதினில் (கருவிளம்) | எழுபுயல் (கருவிளம்) | தடுத்தே (புளிமா)",
          "L4: பற்பல (கூவிளம்) | குடியகம் (கருவிளம்) | பயமறப் (கருவிளம்) | புரந்திடும் (கருவிளம்)",
          "L5: கரையொடு (கருவிளம்) | பெருமணல் (கருவிளம்) | குலைந்திடின் (கருவிளம்)",
          "L6: திரையெழ (கருவிளம்) | உயர்கடல் (கருவிளம்) | தரைபுக (கருவிளம்) | அமிழுமே (கருவிளம்)"
        ],
        status: "PASS (23/23 pure 2-asai Iyarseers)"
      },
      asiriyathalai: {
        label: "Asiriyathalai (தளை)",
        detail:
          "17/17 internal bonds and 5/5 cross-line bonds (22/22 total) are pure Nerondra Asiriyathalai (மா + நேர்) or Niraiondra Asiriyathalai (விளம் + நிரை)",
        status: "PASS"
      },
      coupletRhyme: {
        label: "Couplet Rhyme (Edugai)",
        detail:
          "L1-L2: கழிமுகம் / பொழிமழை | L3-L4: எற்படு / பற்பல | L5-L6: கரையொடு / திரையெழ",
        status: "PASS (Exact vowel-length & consonant match)"
      },
      alliteration: {
        label: "Alliteration (Monai)",
        detail:
          "L1: கழிமுகம்/கடல்வெளி | L2: பொழிமழை/பொறுக்கும் | L3: எற்படு/எழுபுயல் | L4: பற்பல/பயமறப்/புரந்திடும் (triple) | L5: கரையொடு/குலைந்திடின் | L6: திரையெழ/தரைபுக",
        status: "PASS (All 6 lines)"
      },
      muthalPorulVerification: {
        label: "Muthal Porul Verification",
        land: "கழிமுகம், கடல்வெளி, கரை, பெருமணல், உயர்கடல் (Coastal Waters, Lagoons, Salt Marshes & Vast Sandy Beaches)",
        season: "அறுவகைப் பருவமும், பொழிமழை, எழுபுயல் (All Six Seasons)",
        time: "எற்படு பொழுதினில் (Late Afternoon / Sunset)",
        behavioralIruthal:
          "Expresses Waiting purely through lived action (பொழிமழை வரவென அமைதியில் பொறுக்கும், எழுபுயல் தடுத்தே பயமறப் புரந்திடும்)",
        karupporulExclusion:
          "Neithal's Karupporul elements (கண்டல், புன்னை, நெய்தல் பூ, அன்றில், சுறா, பரதவர், மீன், உப்பு) cleanly reserved for P-19",
        status: "PASS"
      }
    }
  },

  /* --------------------------------------------------------------------------
     POEM 15 — PALAI (ARID & PARCHED WASTELAND · MUTHAL PORUL · IRUTHAL)
     -------------------------------------------------------------------------- */
  {
    /* --- A. [POEM_START] COMPLETE 9-FIELD CLASSIFICATION BLUEPRINT --- */
    poemBlueprint: {
      id: "P-15",
      poemNumber: "பாடல் 15 (Poem 15)",
      uripporul: "இருத்தல் (Waiting: Steadfastness, Dormancy, Trust in Cycles & Continuity)",
      porulType: "முதற்பொருள் (Space & Time)",
      tinai: "பாலை (Arid & Parched Wasteland)",
      nilam:
        "சுரமும் சுரம் சார்ந்த இடமும் — வறள்சுரம் (Parched Wasteland Born When Mountains, Forests & Farmlands Lose Seasonal Balance)",
      perumpozhuthu: "வேனில் (இளவேனில், முதுவேனில்), பின்பனி (Summer Heat & Late Winter Dew)",
      sirupozhuthu: "நண்பகல் (Midday — 10:00 AM to 2:00 PM)",
      stamp:
        "P-15 · இருத்தல் (Waiting: Steadfastness, Dormancy, Trust in Cycles & Continuity) · முதற்பொருள் (Space & Time) · பாலை (Arid & Parched Wasteland)"
    },

    /* --- B. QUICK-ACCESS ENGINE KEYS --- */
    id: "P-15",
    number: "15",
    poemNumberLabel: "பாடல் 15 (Poem 15)",
    tinaiKey: "palai",
    tinaiTamil: "பாலை",
    tinaiEng: "Palai — Arid & Parched Wasteland",
    tinaiFull: "பாலை (Arid & Parched Wasteland)",
    uripporul: "இருத்தல் (Waiting: Steadfastness, Dormancy, Trust in Cycles & Continuity)",
    porul: "முதற்பொருள் (Space & Time)",
    stamp:
      "P-15 · இருத்தல் (Waiting: Steadfastness, Dormancy, Trust in Cycles & Continuity) · முதற்பொருள் (Space & Time) · பாலை (Arid & Parched Wasteland)",
    nilam:
      "சுரமும் சுரம் சார்ந்த இடமும் — வறள்சுரம் (Parched Wasteland Born When Mountains, Forests & Farmlands Lose Seasonal Balance)",
    perumpozhuthu: "வேனில் (இளவேனில், முதுவேனில்), பின்பனி (Summer Heat & Late Winter Dew)",
    sirupozhuthu: "நண்பகல் (Midday — 10:00 AM to 2:00 PM)",

    /* --- C. VISUAL ASSET PATH & CAPTION --- */
    image: "assets/images/intro-p15.jpg",
    imageCaption:
      "நிலம்: சுரமும் சுரம் சார்ந்த இடமும் (வறள்சுரம்) · பெரும்பொழுது: வேனில் (இளவேனில், முதுவேனில்), பின்பனி · சிறுபொழுது: நண்பகல் (10:00 AM – 2:00 PM)",

    /* --- D. [READER_VIEW — வாசகர் பார்வை] --- */
    readerViewLabel: "வாசகர் பார்வை · Reader View",
    lines: [
      "சுடரும் வேனில் நண்பகல் சுமந்திட",
      "படரும் பின்பனி பருவமாய்ப் பொழியும்",
      "மண்வளம் மழைவர மலியுரம் பெருக்கி",
      "உண்பவர் நிறைவுற உயிர்வளம் அளித்திடும்",
      "பயனறப் பெரும்பெயல் பிசகிடின்",
      "வயலொடு மலைவனம் வறள்சுரம் திரியுமே."
    ],
    transliteration: [
      "Suḍarum vēṉil naṇpagal sumandhiḍa",
      "Paḍarum piṉpaṉi paruvamāyp pozhiyum",
      "Maṇvaḷam mazhaivara maliyuram perukki",
      "Uṇbavar niṟaivuṟa uyirvaḷam aḷitthiḍum",
      "Payaṉaṟap perumpeyal pisagiḍiṉ",
      "Vayaloḍu malaivaṉam vaṟaḷsuram thiriyumē."
    ],
    glossary: [
      { word: "சுடரும் வேனில்", meaning: "வெப்பம் சுட்டெரிக்கும் கோடைப் பருவம் (Blazing Summer Season)" },
      { word: "சுமந்திட", meaning: "சலியாது பொறுத்துத் தாங்கி நிற்க (To Endure and Bear Steadfastly)" },
      { word: "மலியுரம்", meaning: "மிகுதியான இயற்கை மண் ஊட்டச்சத்து (Abundant Natural Soil Nutrients)" },
      { word: "உண்பவர்", meaning: "உணவுண்டு வாழும் மக்கள்தொகை (Human Population / All Who Are Nourished)" },
      { word: "பயனற", meaning: "காத்திருப்பு பலனற்றுப் போகும்படி (Rendering Waiting Fruitless / Without Fulfillment)" },
      { word: "பெரும்பெயல்", meaning: "உரிய பருவ மழைப்பொழிவு (Timely Monsoon Showers)" },
      { word: "வறள்சுரம் திரியுமே", meaning: "இயல்பு கெட்டு வறண்ட பாலைநிலமாக மாறிவிடும் (Mutates / Collapses Into Parched Desert)" }
    ],
    tamilExplanation:
      "சுட்டெரிக்கும் வேனில் காலத்தின் (சுடரும் வேனில்) கடும் நண்பகல் வெப்பத்தை (நண்பகல்) நிலவுலகம் சலியாது பொறுத்துத் தாங்கி நிற்கும்போது (சுமந்திட), அக்காத்திருப்பை ஆற்றுமாறு பரவி வரும் பின்பனியும் (படரும் பின்பனி) தக்க கால ஒழுங்கில் பருவமாய்ப் பொழிந்து வெப்பத்தைத் தணிக்கிறது (பருவமாய்ப் பொழியும்). இவ்வாறு காத்திருப்போடு உரிய பருவமழையும் வந்து சேரும்போது (மழைவர), மண்ணின் இயற்கை வளம் (மண்வளம்) மிகுதியான ஊட்டச்சத்துகளைப் பெருக்கி (மலியுரம் பெருக்கி), உணவுண்டு வாழும் மக்கட்குலம் மனநிறைவோடு வாழத் தேவையான உயிர்வளத்தைத் தாராளமாக அளிக்கிறது (உண்பவர் நிறைவுற உயிர்வளம் அளித்திடும்). ஆனால், அந்நெடிய காத்திருப்பு முற்றிலும் பலனற்றுப் போகுமாறு (பயனற) உரிய பருவப் பெரும்பெயல் தவறிப் பிசகிவிட்டால் (பெரும்பெயல் பிசகிடின்), பாலை என்பது வெறும் தொலைதூர மணல்வெளி அன்று—செழிப்பான மருத வயல்களொடு (வயலொடு) குறிஞ்சி மலையும் முல்லை வனமும் (மலைவனம்) தத்தம் நல்லியல்பு இழந்து வறண்ட பாலைச் சுரமாகத் திரிந்து சிதைந்துவிடும் (வறள்சுரம் திரியுமே).",
    englishExplanation:
      "As the living earth steadfastly endures (Sumandhida) the blazing midday sun (Nanpagal) of scorching summer (Sudarum Venil), spreading late winter dew (Padarum Pinpani) settles in due seasonal order (Paruvamaayp Pozhiyum) to temper the heat. When timely monsoon rains arrive to honor that patience (Mazhaivara), the soil multiplies abundant natural nutrients (Manvalam Maliyuram Perukki) and bestows life-sustaining nourishment (Uyirvalam Alitthidum) so the human population thrives in fullness (Unbavar Niraivura). Yet if abundant seasonal showers falter (Perumpeyal Pisagidin) and leave nature's waiting empty and fruitless (Payanara), agricultural plains (Vayalodu — Marutham) together with mountains and forests (Malaivanam — Kurinji and Mullai) lose their natural essence and mutate into parched desert wasteland (Varalsuram Thiriyume — Palai).",
    greenThinking:
      "Tolkappiyam's deepest climate warning is hidden inside Palai: a desert is not only a permanent geological feature like the Sahara—it is a broken ecological state that can overtake mountains, forests, and farmlands alike. Nature's patience (Iruthal) through scorching summer heat works only as half of a contract; the other half is reliable seasonal moisture (பின்பனி and பெரும்பெயல்) that transforms dormant soil into nutrient-rich food systems feeding humanity. When greenhouse-gas warming pushes midday temperatures higher, delays or fractures monsoons, and strips upland tree cover, waiting loses its reward (பயனறப் பெரும்பெயல் பிசகிடின்). First mountain springs dry (Kurinji), then forest canopies thin (Mullai), and finally downstream farmlands crack (Marutham)—proving that protecting monsoon rhythms is the only defense keeping all three productive worlds from collapsing into Palai.",
    quoteTamil:
      "வெயில் சுமந்த காத்திருப்புக்குப் பருவமழை துணையானால் மண் உரமளித்து உலகைக் காக்கும்; அம்மழை பிசகினால் வயலும் மலையும் வனமும் வறள்சுரமாய்த் திரியும்.",
    quoteEng:
      "When timely monsoons honor the earth's summer patience, the soil yields abundant nourishment for all—when those rains fail, plains, mountains, and forests alike collapse into desert.",

    /* --- E. [SCHOLAR_VIEW — புலவர் பார்வை · யாப்பிலக்கணப் பின்னிணைப்பு] --- */
    scholarView: {
      sectionTitle: "புலவர் பார்வை · யாப்பிலக்கணப் பின்னிணைப்பு (Scholar View)",
      auditTitle: "Prosody & Structural Audit Checkpoints",
      meterAndSeerCount: {
        label: "Meter & Seer Count",
        detail:
          "Nerisai Asiriyappa — 4, 4, 4, 4, 3, 4 (23 seers total; Line 5 strictly Eetrayaladi Muchcheer)",
        status: "PASS"
      },
      classicalEnding: {
        label: "Classical Ending (ஏ)",
        detail:
          "Closes on 'திரியுமே' (Egara Eeru — evoking Tolkappiyam/Silappathikaram's 'முறைமையில் திரிந்து'; 100% distinct from all 14 prior endings P-01 through P-14)",
        status: "PASS"
      },
      pureIyarseerFootScan: {
        label: "Pure Iyarseer Foot Scan",
        lines: [
          "L1: சுடரும் (புளிமா) | வேனில் (தேமா) | நண்பகல் (கூவிளம்) | சுமந்திட (கருவிளம்)",
          "L2: படரும் (புளிமா) | பின்பனி (கூவிளம்) | பருவமாய்ப் (கருவிளம்) | பொழியும் (புளிமா)",
          "L3: மண்வளம் (கூவிளம்) | மழைவர (கருவிளம்) | மலியுரம் (கருவிளம்) | பெருக்கி (புளிமா)",
          "L4: உண்பவர் (கூவிளம்) | நிறைவுற (கருவிளம்) | உயிர்வளம் (கருவிளம்) | அளித்திடும் (கருவிளம்)",
          "L5: பயனறப் (கருவிளம்) | பெரும்பெயல் (கருவிளம்) | பிசகிடின் (கருவிளம்)",
          "L6: வயலொடு (கருவிளம்) | மலைவனம் (கருவிளம்) | வறள்சுரம் (கருவிளம்) | திரியுமே (கருவிளம்)"
        ],
        status: "PASS (23/23 pure 2-asai Iyarseers)"
      },
      asiriyathalai: {
        label: "Asiriyathalai (தளை)",
        detail:
          "17/17 internal bonds and 5/5 cross-line bonds (22/22 total) are pure Nerondra Asiriyathalai (மா + நேர்) or Niraiondra Asiriyathalai (விளம் + நிரை)",
        status: "PASS"
      },
      coupletRhyme: {
        label: "Couplet Rhyme (Edugai)",
        detail:
          "L1-L2: சுடரும் / படரும் | L3-L4: மண்வளம் / உண்பவர் | L5-L6: பயனறப் / வயலொடு",
        status: "PASS (Exact vowel-length & consonant match)"
      },
      alliteration: {
        label: "Alliteration (Monai)",
        detail:
          "L1: சுடரும்/சுமந்திட | L2: படரும்/பின்பனி/பருவமாய்ப்/பொழியும் (quadruple) | L3: மண்வளம்/மழைவர/மலியுரம் (triple) | L4: உண்பவர்/உயிர்வளம் | L5: பயனறப்/பெரும்பெயல்/பிசகிடின் (triple) | L6: வயலொடு/வறள்சுரம்",
        status: "PASS (All 6 lines)"
      },
      muthalPorulVerification: {
        label: "Muthal Porul Verification",
        land: "வறள்சுரம் + ecological transformation of வயல், மலை, வனம் (Parched Wasteland)",
        season: "வேனில், பின்பனி, பெரும்பெயல் (Summer Heat, Late Dew & Monsoon)",
        time: "நண்பகல் (Midday)",
        behavioralIruthal:
          "Expresses Waiting purely through lived action (நண்பகல் சுமந்திட, பருவமாய்ப் பொழியும், மழைவர மலியுரம் பெருக்கி)",
        karupporulExclusion:
          "Palai's Karupporul elements (இலுப்பை, பாதிரி, குரவம், களிறு, கழுகு, எயினர், வற்றிய சுனை) cleanly reserved for P-20",
        status: "PASS"
      }
    }
  },


/* ==========================================================================
     SECTION 2B — IRUTHAL × KARUPPORUL (P-16 TO P-20)
     ========================================================================== */

  /* --------------------------------------------------------------------------
     POEM 16 — KURINJI (MOUNTAINS · KARUPPORUL · IRUTHAL)
     -------------------------------------------------------------------------- */
  {
    /* --- A. [POEM_START] COMPLETE KARUPPORUL CLASSIFICATION BLUEPRINT --- */
    poemBlueprint: {
      id: "P-16",
      poemNumber: "பாடல் 16 (Poem 16)",
      uripporul: "இருத்தல் (Waiting: Steadfastness, Dormancy, Trust in Cycles & Continuity)",
      porulType: "கருப்பொருள் (Natural & Cultural Elements)",
      tinai: "குறிஞ்சி (Mountains)",
      deity: "சேயோன் / முருகன் (Seyon / Murugan — Guardian of hill harmony & patient rhythm)",
      water:
        "அருவி நீர், சுனை நீர் — தண்சுனை, அருவியும் (Aruvi neer, Sunai neer — Cool mountain springs & waterfalls)",
      trees:
        "அகில், வேங்கை, சந்தனம், தேக்கு (Agil, Vengai, Sandhanam, Thekku — Eaglewood, kino, sandalwood, teak)",
      flowers:
        "குறிஞ்சி, காந்தள் (Kurinji, Kaanthal — 12-year Strobilanthes bloom, glory lily)",
      fauna:
        "புலி, கரடி, யானை, சிங்கம் — களிறு, வண்டினம் (Puli, Karadi, Yaanai, Singam — Tiger, bear, bull elephant, lion & wild bees)",
      birds: "கிளி, மயில் (Kili, Mayil — Parrot, peacock)",
      people:
        "குறவர், குறத்தியர், வெற்பன் (Kuravar, Kuratthiyar, Verpan — Hill dwellers & stewards)",
      food:
        "மலைநெல், தினை, தேன் — தினைப்புனம், நறுந்தேன் (Malainel, Thinai, Then — Hill paddy, foxtail millet, fragrant wild honey)",
      stamp:
        "P-16 · இருத்தல் (Waiting: Steadfastness, Dormancy, Trust in Cycles & Continuity) · கருப்பொருள் (Natural & Cultural Elements) · குறிஞ்சி (Mountains)"
    },

    /* --- B. QUICK-ACCESS ENGINE KEYS --- */
    id: "P-16",
    number: "16",
    poemNumberLabel: "பாடல் 16 (Poem 16)",
    tinaiKey: "kurinji",
    tinaiTamil: "குறிஞ்சி",
    tinaiEng: "Kurinji — Mountains",
    tinaiFull: "குறிஞ்சி (Mountains)",
    uripporul: "இருத்தல் (Waiting: Steadfastness, Dormancy, Trust in Cycles & Continuity)",
    porul: "கருப்பொருள் (Natural & Cultural Elements)",
    stamp:
      "P-16 · இருத்தல் (Waiting: Steadfastness, Dormancy, Trust in Cycles & Continuity) · கருப்பொருள் (Natural & Cultural Elements) · குறிஞ்சி (Mountains)",

    /* --- C. VISUAL ASSET PATH & CAPTION --- */
    image: "assets/images/intro-p16.jpg",
    imageCaption:
      "கருப்பொருள் · நீர்: தண்சுனை, அருவி · மரம் & பூ: சந்தனம், அகில், குறிஞ்சி, காந்தள் · விலங்கு & பறவை: களிறு, வண்டினம், கிளி · மக்கள் & உணவு: குறவர், தினைப்புனம், நறுந்தேன்",

    /* --- D. [READER_VIEW — வாசகர் பார்வை] --- */
    readerViewLabel: "வாசகர் பார்வை · Reader View",
    lines: [
      "பன்னீர் ஆண்டுகள் குறிஞ்சியும் பொறுக்க",
      "மன்னும் சந்தனம் அகிலொடு மணக்கும்",
      "தண்சுனை அருவியும் தினைப்புனம் கனிய",
      "வண்டினம் விரைவற நறுந்தேன் தேக்கிடும்",
      "களிறொடு குறவரும் நிலைத்திடின்",
      "கிளியொடு மலைவளம் குறையற மலருமே."
    ],
    transliteration: [
      "Paṉṉīr āṇḍugaḷ kuṟinjiyum poṟukka",
      "Maṉṉum sandhaṉam agiloḍu maṇakkum",
      "Thaṇsuṉai aruviyum thiṉaippuṉam kaṉiya",
      "Vaṇḍiṉam viraivaṟa naṟundhēṉ thēkkiḍum",
      "Kaḷiṟoḍu kuṟavarum nilaitthiḍiṉ",
      "Kiḷiyoḍu malaivaḷam kuṟaiyaṟa malarumē."
    ],
    glossary: [
      {
        word: "பன்னீர் ஆண்டுகள்",
        meaning: "பன்னிரண்டு ஆண்டுகள் (Twelve Long Years — the natural dormancy cycle of Neelakurinji)"
      },
      { word: "மன்னும்", meaning: "காலம் கடந்து உறுதியாய் நிலைத்திருக்கும் (Steadfastly Enduring Over Decades)" },
      { word: "தினைப்புனம்", meaning: "மலைச்சரிவுகளில் விளையும் தினை வயல் (Hillside Foxtail-Millet Slope)" },
      { word: "விரைவற", meaning: "அவசரமும் பதற்றமும் இன்றி (Without Haste / Unrushed)" },
      { word: "தேக்கிடும்", meaning: "துளித்துளியாய் ஆழமாய்ச் சேமித்து வைக்கும் (Banks / Stores Up Drop by Drop)" },
      { word: "களிறு", meaning: "மலைக்காட்டின் ஆண் யானை (Bull Elephant)" },
      { word: "குறையற மலருமே", meaning: "வளம் குன்றாமல் முழுமையாய்ப் பூத்துச் செழிக்கும் (Blossoms Forth Undiminished)" }
    ],
    tamilExplanation:
      "குறிஞ்சி மலையில் வளரும் குறிஞ்சிச் செடி பன்னிரண்டு ஆண்டுகள் (பன்னீர் ஆண்டுகள்) அவசரப்படாமல் அமைதியாகக் காத்துப் பொறுத்திருக்கையில் (குறிஞ்சியும் பொறுக்க), பல பத்தாண்டுகள் உறுதியாக நிலைத்து வளரும் (மன்னும்) சந்தனமும் அகிலும், வேங்கையும் தேக்கும் மெதுவாகத் தம் உள்ளே வைரம் பாய்ந்து நறுமணம் கமழ்கின்றன (சந்தனம் அகிலொடு மணக்கும்). குளிர்ந்த மலைச்சுனைகளும் (தண்சுனை) அருவிநீரும் (அருவியும்) மலைநெல்லும் தினைப்புனமும் (தினைப்புனம்) இயற்கையின் வேகத்திலேயே பக்குவப்பட்டுக் கனியுமாறு (கனிய) ஊட்டமளிக்க, வண்டுக்கூட்டங்கள் (வண்டினம்) எவ்வித அவசரமும் இன்றித் (விரைவற) துளித்துளியாய்த் தேடி நறுந்தேனைக் கூடுகளில் சேமித்துத் தேக்கி வைக்கின்றன (நறுந்தேன் தேக்கிடும்). இவ்வாறு மலைக்காட்டின் யானை (களிறொடு), புலி, கரடி முதலிய விலங்குகளோடு குறவர், குறத்தியர், வெற்பன் மக்களும் (குறவரும்) இயற்கையின் மெதுவான முதிர்ச்சி நெறியைச் சிதைக்காமல் பொறுமையோடு நிலைத்து வாழ்ந்தால் (நிலைத்திடின்), கிளிகளும் மயில்களும் (கிளியொடு) காந்தள் முதலிய பூக்களும் கொண்ட அம்முழு மலைவளமும் (மலைவளம்) எக்காலத்திலும் குறையின்றி முழுமையாய்ப் பூத்து மலர்ந்துகொண்டே இருக்கும் (குறையற மலருமே).",
    englishExplanation:
      "As the Kurinji shrub waits silently through twelve long years (Panneer Aandugal) before bursting into bloom (Kurinjiyum Porukka), steadfast (Mannum) sandalwood (Sandhanam) alongside eaglewood (Agil), kino, and teak slowly condense fragrant heartwood over decades (Manakkum). While cool mountain springs (Thansunai) and waterfalls (Aruviyum) nourish hillside millet slopes (Thinaippunam) and hill paddy until they ripen in their own time (Kaniya), wild bees (Vandinam) work completely unrushed (Viraivara), banking fragrant wild honey drop by drop (Narundhen Thekkidum). When hill-dwelling Kuravar stewards (Kuravarum) abide steadfastly in that same patient rhythm alongside elephants (Kalirodu), tigers, and bears (Nilaitthidin), flocks of parrots (Kiliyodu), peacocks, glory lilies, and the entire living wealth of the mountains (Malaivalam) blossom forth undiminished across generations (Kuraiyara Malarume).",
    greenThinking:
      "Mountain ecosystems prove that nature's highest-value treasures cannot be rushed. Neelakurinji takes twelve silent years of root storage to paint the Western Ghats blue (பன்னீர் ஆண்டுகள் பொறுக்க); sandalwood (Sandhanam), eaglewood (Agil), kino (Vengai), and teak (Thekku) take decades to build dense heartwood and aromatic oils; wild bees (Vandinam) visit millions of blooms without haste to bank pure hill honey (நறுந்தேன்); and traditional Kuravar communities respected crop maturation (தினைப்புனம், மலைநெல்) and wildlife corridors (களிறு, புலி, கரடி, கிளி, மயில்) rather than stripping the slopes overnight. Modern industrial impatience—premature timber logging, monoculture plantations that replace 12-year shola meadows, aggressive honey-hive destruction, and hillside tourism encroachment—destroys decades of patient biological investment in a single afternoon. Honoring the slow clock of mountain Karupporul is how hill biodiversity stays rich and renewable.",
    quoteTamil:
      "பன்னீராண்டு பொறுக்கும் குறிஞ்சியும் மெல்ல மணக்கும் சந்தனமும் போல, விரைவற நிலைத்து வாழும் நெறியே மலைவளத்தைக் குறையற மலரச் செய்யும்.",
    quoteEng:
      "Like twelve-year Kurinji blossoms and slow-fragrant sandalwood, abiding without haste alongside wildlife lets mountain abundance blossom undiminished.",

    /* --- E. [SCHOLAR_VIEW — புலவர் பார்வை · யாப்பிலக்கணப் பின்னிணைப்பு] --- */
    scholarView: {
      sectionTitle: "புலவர் பார்வை · யாப்பிலக்கணப் பின்னிணைப்பு (Scholar View)",
      auditTitle: "Prosody & Structural Audit Checkpoints",
      meterAndSeerCount: {
        label: "Meter & Seer Count",
        detail:
          "Nerisai Asiriyappa — 4, 4, 4, 4, 3, 4 (23 seers total; Line 5 strictly Eetrayaladi Muchcheer)",
        status: "PASS"
      },
      classicalEnding: {
        label: "Classical Ending (ஏ)",
        detail:
          "Closes on 'மலருமே' (Egara Eeru — evoking Kurinji's 12-year bloom & perpetual renewal; 100% distinct from all 15 prior endings P-01 through P-15)",
        status: "PASS"
      },
      pureIyarseerFootScan: {
        label: "Pure Iyarseer Foot Scan",
        lines: [
          "L1: பன்னீர் (தேமா) | ஆண்டுகள் (கூவிளம்) | குறிஞ்சியும் (கருவிளம்) | பொறுக்க (புளிமா)",
          "L2: மன்னும் (தேமா) | சந்தனம் (கூவிளம்) | அகிலொடு (கருவிளம்) | மணக்கும் (புளிமா)",
          "L3: தண்சுனை (கூவிளம்) | அருவியும் (கருவிளம்) | தினைப்புனம் (கருவிளம்) | கனிய (புளிமா)",
          "L4: வண்டினம் (கூவிளம்) | விரைவற (கருவிளம்) | நறுந்தேன் (புளிமா) | தேக்கிடும் (கூவிளம்)",
          "L5: களிறொடு (கருவிளம்) | குறவரும் (கருவிளம்) | நிலைத்திடின் (கருவிளம்)",
          "L6: கிளியொடு (கருவிளம்) | மலைவளம் (கருவிளம்) | குறையற (கருவிளம்) | மலருமே (கருவிளம்)"
        ],
        status: "PASS (23/23 pure 2-asai Iyarseers)"
      },
      asiriyathalai: {
        label: "Asiriyathalai (தளை)",
        detail:
          "17/17 internal bonds and 5/5 cross-line bonds (22/22 total) are pure Nerondra Asiriyathalai (மா + நேர்) or Niraiondra Asiriyathalai (விளம் + நிரை)",
        status: "PASS"
      },
      coupletRhyme: {
        label: "Couplet Rhyme (Edugai)",
        detail:
          "L1-L2: பன்னீர் / மன்னும் | L3-L4: தண்சுனை / வண்டினம் | L5-L6: களிறொடு / கிளியொடு",
        status: "PASS (Exact vowel-length & consonant match)"
      },
      alliteration: {
        label: "Alliteration (Monai)",
        detail:
          "L1: பன்னீர்/பொறுக்க | L2: மன்னும்/மணக்கும் | L3: தண்சுனை/தினைப்புனம் | L4: வண்டினம்/விரைவற | L5: களிறொடு/குறவரும் | L6: கிளியொடு/குறையற & மலைவளம்/மலருமே (double)",
        status: "PASS (All 6 lines)"
      },
      karupporulVerification: {
        label: "Karupporul Verification",
        waterAndFlora: "தண்சுனை, அருவி, குறிஞ்சி, சந்தனம், அகில்",
        faunaAndBirds: "களிறு, வண்டினம், கிளி",
        peopleAndFood: "குறவர், தினைப்புனம், நறுந்தேன்",
        behavioralIruthal:
          "Expresses Waiting purely through lived action (பன்னீர் ஆண்டுகள் பொறுக்க, மன்னும் சந்தனம் மணக்கும், விரைவற நறுந்தேன் தேக்கிடும், நிலைத்திடின்)",
        muthalPorulExclusion:
          "Kurinji's space/time markers (யாமம், கூதிர், முன்பனி) cleanly reserved for P-01 & P-11",
        status: "PASS"
      }
    }
  },

  /* --------------------------------------------------------------------------
     POEM 17 — MULLAI (FORESTS & PASTORAL LANDS · KARUPPORUL · IRUTHAL)
     -------------------------------------------------------------------------- */
  {
    /* --- A. [POEM_START] COMPLETE KARUPPORUL CLASSIFICATION BLUEPRINT --- */
    poemBlueprint: {
      id: "P-17",
      poemNumber: "பாடல் 17 (Poem 17)",
      uripporul: "இருத்தல் (Waiting: Steadfastness, Dormancy, Trust in Cycles & Continuity)",
      porulType: "கருப்பொருள் (Natural & Cultural Elements)",
      tinai: "முல்லை (Forests & Pastoral Lands)",
      deity: "மாயோன் / திருமால் (Maayon / Thirumal — Protector of living woodland equilibrium)",
      water: "காட்டாறு — கான்புனல் (Kaattaaru — Seasonal jungle streams)",
      trees:
        "கொன்றை, காயா, குருந்தம் (Kondrai, Kaayaa, Kurundham — Golden shower, ironwood, wild lime)",
      flowers: "முல்லை, பிடவம், தோன்றி (Mullai, Pidavam, Thondri — Wild jasmine, pidavam, crimson lily)",
      fauna:
        "மான், முயல், புலி — மானினம், முயல், ஆனிரை (Maan, Muyal, Puli — Deer, hare, tiger & pastoral cattle herds)",
      birds: "காட்டுக்கோழி, மயில் — மடமயில் (Kaattukkozhi, Mayil — Jungle fowl, graceful woodland peacock)",
      people: "ஆயர், ஆய்ச்சியர், இடையர் (Aayar, Aaychiyar, Idaiyar — Pastoral herders & shepherds)",
      food:
        "வரகு, சாமை, பால் — வரகு, தூய பால்வளம் (Varagu, Saamai, Paal — Kodo millet, little millet & pure dairy)",
      stamp:
        "P-17 · இருத்தல் (Waiting: Steadfastness, Dormancy, Trust in Cycles & Continuity) · கருப்பொருள் (Natural & Cultural Elements) · முல்லை (Forests & Pastoral Lands)"
    },

    /* --- B. QUICK-ACCESS ENGINE KEYS --- */
    id: "P-17",
    number: "17",
    poemNumberLabel: "பாடல் 17 (Poem 17)",
    tinaiKey: "mullai",
    tinaiTamil: "முல்லை",
    tinaiEng: "Mullai — Forests & Pastoral Lands",
    tinaiFull: "முல்லை (Forests & Pastoral Lands)",
    uripporul: "இருத்தல் (Waiting: Steadfastness, Dormancy, Trust in Cycles & Continuity)",
    porul: "கருப்பொருள் (Natural & Cultural Elements)",
    stamp:
      "P-17 · இருத்தல் (Waiting: Steadfastness, Dormancy, Trust in Cycles & Continuity) · கருப்பொருள் (Natural & Cultural Elements) · முல்லை (Forests & Pastoral Lands)",

    /* --- C. VISUAL ASSET PATH & CAPTION --- */
    image: "assets/images/intro-p17.jpg",
    imageCaption:
      "கருப்பொருள் · நீர்: காட்டாறு (கான்புனல்) · மரம் & பூ: கொன்றை, காயா, முல்லை, தோன்றி · விலங்கு & பறவை: மானினம், முயல், மடமயில், ஆனிரை · மக்கள் & உணவு: ஆயர், இடையர், வரகு, பால்வளம்",

    /* --- D. [READER_VIEW — வாசகர் பார்வை] --- */
    readerViewLabel: "வாசகர் பார்வை · Reader View",
    lines: [
      "முல்லை கொன்றை மொட்டகம் அடங்க",
      "மெல்லக் கான்புனல் மருவிட அரும்பும்",
      "மானினம் முயலொடு மடமயில் பயில",
      "ஆனிரை இடையரும் அளவொடு நடத்த",
      "ஆயரும் வரகொடு அமையின்",
      "தூய பால்வளம் தொடர்வுறச் சுரக்குமே."
    ],
    transliteration: [
      "Mullai koṉṟai moṭṭagam aḍaṅga",
      "Mellak kāṉpuṉal maruviḍa arumpum",
      "Māṉiṉam muyaloḍu maḍamayil payila",
      "Āṉirai iḍaiyarum aḷavoḍu naḍattha",
      "Āyarum varagoḍu amaiyiṉ",
      "Thūya pālvaḷam thoḍarvuṟac curakkumē."
    ],
    glossary: [
      {
        word: "மொட்டகம் அடங்க",
        meaning: "மலர அவசரப்படாமல் மொட்டுக்குள் அமைதியாக ஒடுங்கி இருக்க (Resting Dormant Inside Closed Buds)"
      },
      { word: "கான்புனல்", meaning: "காட்டாறு / பருவமழைக் கானக ஓடை (Seasonal Forest Stream)" },
      {
        word: "மருவிட அரும்பும்",
        meaning: "நீர் வந்து தழுவியவுடன் மெல்ல அரும்பி மலரும் (Buds Forth Gently Upon Meeting Water)"
      },
      { word: "மடமயில்", meaning: "மென்மையான காட்டு மயில் (Graceful Woodland Peacock)" },
      { word: "ஆனிரை", meaning: "பசுக்கூட்டம் / கால்நடை நிரை (Pastoral Cattle Herds)" },
      {
        word: "அளவொடு நடத்த",
        meaning: "மேய்ச்சல் நிலம் சிதையாமல் கட்டுப்பாடான அளவோடு வழிநடத்த (To Guide Herds With Measured Rotational Restraint)"
      },
      {
        word: "தொடர்வுறச் சுரக்குமே",
        meaning: "தலைமுறை தாண்டி இடையறாமல் ஊறிப் பெருகும் (Wells Forth Continuously Without Interruption)"
      }
    ],
    tamilExplanation:
      "முல்லை நிலத்துக் காட்டில் காட்டு முல்லைக் கொடிகளும் (முல்லை) கொன்றை, காயா, குருந்தம் ஆகிய மரங்களும் (கொன்றை) தம் காலமல்லாத வறண்ட நாட்களில் அவசரப்படாமல் மொட்டுக்களுக்குள் உயிர்ப்பை அடக்கி ஒடுங்கி இருக்கின்றன (மொட்டகம் அடங்க). உரிய பருவத்தில் காட்டாற்று நீர் (கான்புனல்) மெல்ல வந்து வேர்களைத் தழுவியவுடன் (மெல்லக் கான்புனல் மருவிட), அவை பிடவம், தோன்றி மலர்களோடு இயல்பாக அரும்பிப் பூக்கின்றன (அரும்பும்). அக்கான்வெளியில் மான்கூட்டங்களும் (மானினம்) முயல்களும் (முயலொடு) காட்டுக்கோழியும் மென்மையான மயில்களும் (மடமயில்) காட்டின் சமநிலையைக் காக்கும் புலியும் தத்தம் இயல்பில் அமைதியாகப் பயின்று வாழ (பயில), மாயோனைப் போற்றும் இடையர் மக்கள் (இடையரும்) தம் பசுநிரைகளை (ஆனிரை) புல்வெளியை வேரோடு அழிக்காமல் அளவொடு சுழற்சி முறையில் வழிநடத்தி (அளவொடு நடத்த), ஆயரும் (ஆயரும்) வறட்சி தாங்கி மெல்ல விளையும் வரகு, சாமை ஆகிய தானியங்களோடு (வரகொடு) பதற்றமின்றி அமைந்து வாழ்ந்தால் (அமையின்), தூய்மையான பால் வளமும் (தூய பால்வளம்) மேய்ச்சல் காட்டின் உணவு வளமும் தலைமுறைகள் தாண்டி இடையறாமல் தொடர்ந்து சுரந்துகொண்டே இருக்கும் (தொடர்வுறச் சுரக்குமே).",
    englishExplanation:
      "As wild Mullai jasmine vines and golden-shower Kondrai trees—alongside Kaayaa and Kurundham—rest dormant, holding life quietly tucked inside their closed buds (Mottagam Adanga), the moment seasonal jungle streams (Kaanpunal) glide gently back to touch their roots (Mellak Kaanpunal Maruvida), they open into fresh buds and blooms (Arumpum). When herds of deer (Maaninam), hares (Muyalodu), jungle fowl, and graceful woodland peacocks (Madamayil) roam peacefully (Payila), while pastoral Idaiyar guide their cattle herds (Aanirai) with measured restraint (Alavodu Nadattha) so grasslands can rest, and Aayar abide calmly alongside slow-ripening Kodo and little millet (Aayarum Varagodu Amaiyin), pure dairy abundance (Thooya Paalvalam) and woodland nourishment well forth continuously across generations (Thodarvurac Surakkume).",
    greenThinking:
      "Pastoral woodlands teach one of ecology's most overlooked lessons in Iruthal: rested land is productive land. Wild jasmine (Mullai) and golden-shower (Kondrai) survive dry months through intelligent dormancy (மொட்டகம் அடங்க), awakening the instant seasonal forest streams (காட்டாறு) flow again; rain-fed millets like Varagu and Saamai endure dry spells without heavy irrigation and ripen steadily into nutrient-dense grain; and traditional Aayar and Idaiyar pastoralism thrived for millennia through rotational grazing (அளவொடு நடத்த)—moving herds calmly so native grasses, wild herbs, deer, hares, and peacocks had time to recover. Modern industrial livestock farming and chemical monocropping reject that pause: overgrazing strips grasslands bare, factory dairying forces unnatural yields while degrading soil and water, and stream diversion dries seasonal Kaattaaru beds. Honoring woodland dormancy and measured herding ensures pure milk, resilient millets, and thriving pastures continue flowing (தொடர்வுறச் சுரக்குமே).",
    quoteTamil:
      "மொட்டுக்குள் அடங்கிக் கான்புனல் வர அரும்பும் முல்லையும், ஆனிரையை அளவோடு நடத்தும் ஆயரின் அமைதியுமே தூய பால்வளத்தைத் தொடர்வுறச் சுரக்கச் செய்யும்.",
    quoteEng:
      "Like jasmine resting quietly inside its bud until the forest stream returns, measured herding and patient millet stewardship keep pure woodland abundance flowing across generations.",

    /* --- E. [SCHOLAR_VIEW — புலவர் பார்வை · யாப்பிலக்கணப் பின்னிணைப்பு] --- */
    scholarView: {
      sectionTitle: "புலவர் பார்வை · யாப்பிலக்கணப் பின்னிணைப்பு (Scholar View)",
      auditTitle: "Prosody & Structural Audit Checkpoints",
      meterAndSeerCount: {
        label: "Meter & Seer Count",
        detail:
          "Nerisai Asiriyappa — 4, 4, 4, 4, 3, 4 (23 seers total; Line 5 strictly Eetrayaladi Muchcheer)",
        status: "PASS"
      },
      classicalEnding: {
        label: "Classical Ending (ஏ)",
        detail:
          "Closes on 'சுரக்குமே' (Egara Eeru — evoking pure milk and forest streams welling forth continuously; 100% distinct from all 16 prior endings P-01 through P-16)",
        status: "PASS"
      },
      pureIyarseerFootScan: {
        label: "Pure Iyarseer Foot Scan",
        lines: [
          "L1: முல்லை (தேமா) | கொன்றை (தேமா) | மொட்டகம் (கூவிளம்) | அடங்க (புளிமா)",
          "L2: மெல்லக் (தேமா) | கான்புனல் (கூவிளம்) | மருவிட (கருவிளம்) | அரும்பும் (புளிமா)",
          "L3: மானினம் (கூவிளம்) | முயலொடு (கருவிளம்) | மடமயில் (கருவிளம்) | பயில (புளிமா)",
          "L4: ஆனிரை (கூவிளம்) | இடையரும் (கருவிளம்) | அளவொடு (கருவிளம்) | நடத்த (புளிமா)",
          "L5: ஆயரும் (கூவிளம்) | வரகொடு (கருவிளம்) | அமையின் (புளிமா)",
          "L6: தூய (தேமா) | பால்வளம் (கூவிளம்) | தொடர்வுறச் (கருவிளம்) | சுரக்குமே (கருவிளம்)"
        ],
        status: "PASS (23/23 pure 2-asai Iyarseers)"
      },
      asiriyathalai: {
        label: "Asiriyathalai (தளை)",
        detail:
          "17/17 internal bonds and 5/5 cross-line bonds (22/22 total) are pure Nerondra Asiriyathalai (மா + நேர்) or Niraiondra Asiriyathalai (விளம் + நிரை)",
        status: "PASS"
      },
      coupletRhyme: {
        label: "Couplet Rhyme (Edugai)",
        detail:
          "L1-L2: முல்லை / மெல்லக் | L3-L4: மானினம் / ஆனிரை | L5-L6: ஆயரும் / தூய",
        status: "PASS (Exact vowel-length & consonant match)"
      },
      alliteration: {
        label: "Alliteration (Monai)",
        detail:
          "L1: முல்லை/மொட்டகம் | L2: மெல்லக்/மருவிட | L3: மானினம்/முயலொடு/மடமயில் (triple) | L4: ஆனிரை/அளவொடு | L5: ஆயரும்/அமையின் | L6: தூய/தொடர்வுறச்",
        status: "PASS (All 6 lines)"
      },
      karupporulVerification: {
        label: "Karupporul Verification",
        waterAndFlora: "கான்புனல், முல்லை, கொன்றை",
        faunaAndBirds: "மானினம், முயல், மடமயில், ஆனிரை",
        peopleAndFood: "இடையர், ஆயர், வரகு, தூய பால்வளம்",
        behavioralIruthal:
          "Expresses Waiting purely through lived action (மொட்டகம் அடங்க, மெல்லக் கான்புனல் மருவிட அரும்பும், அளவொடு நடத்த, வரகொடு அமையின்)",
        muthalPorulExclusion:
          "Mullai's space/time markers (கார் காலம், மாலை, செம்புலம்) cleanly reserved for P-02 & P-12",
        status: "PASS"
      }
    }
  },

  /* --------------------------------------------------------------------------
     POEM 18 — MARUTHAM (FERTILE AGRICULTURAL PLAINS · KARUPPORUL · IRUTHAL)
     -------------------------------------------------------------------------- */
  {
    /* --- A. [POEM_START] COMPLETE KARUPPORUL CLASSIFICATION BLUEPRINT --- */
    poemBlueprint: {
      id: "P-18",
      poemNumber: "பாடல் 18 (Poem 18)",
      uripporul: "இருத்தல் (Waiting: Steadfastness, Dormancy, Trust in Cycles & Continuity)",
      porulType: "கருப்பொருள் (Natural & Cultural Elements)",
      tinai: "மருதம் (Fertile Agricultural Plains)",
      deity:
        "வேந்தன் / இந்திரன் (Vendhan / Indran — Guardian of timely rains, river order & agrarian continuity)",
      water:
        "ஆற்று நீர், கிணற்று நீர், குளம் — தண்குளம், சுவைப்புனல் (Cool village ponds, freshwater rivers & well-fed channels)",
      trees: "மருதம், காஞ்சி, வஞ்சி (Arjuna, Portia, Willow)",
      flowers: "தாமரை, குவளை, செங்கழுநீர் (Lotus, Water Lily, Red Water Lily)",
      fauna: "எருமை, நீர்நாய் (Water Buffalo, River Otter)",
      birds: "நாரை, நீர்க்கோழி, அன்னம் (Stork, Waterhen, Swan)",
      people: "உழவர், உழத்தியர் (Farmers)",
      food: "செந்நெல், வெண்ணெல் — விதைமணி, அறுவடை (Seed-Paddy, Red & White Rice Harvest)",
      stamp:
        "P-18 · இருத்தல் (Waiting: Steadfastness, Dormancy, Trust in Cycles & Continuity) · கருப்பொருள் (Natural & Cultural Elements) · மருதம் (Fertile Agricultural Plains)"
    },

    /* --- B. QUICK-ACCESS ENGINE KEYS --- */
    id: "P-18",
    number: "18",
    poemNumberLabel: "பாடல் 18 (Poem 18)",
    tinaiKey: "marutham",
    tinaiTamil: "மருதம்",
    tinaiEng: "Marutham — Fertile Agricultural Plains",
    tinaiFull: "மருதம் (Fertile Agricultural Plains)",
    uripporul: "இருத்தல் (Waiting: Steadfastness, Dormancy, Trust in Cycles & Continuity)",
    porul: "கருப்பொருள் (Natural & Cultural Elements)",
    stamp:
      "P-18 · இருத்தல் (Waiting: Steadfastness, Dormancy, Trust in Cycles & Continuity) · கருப்பொருள் (Natural & Cultural Elements) · மருதம் (Fertile Agricultural Plains)",

    /* --- C. VISUAL ASSET PATH & CAPTION --- */
    image: "assets/images/intro-p18.jpg",
    imageCaption:
      "கருப்பொருள் · நீர்: தண்குளம், சுவைப்புனல் · மரம் & பூ: மருதம், தாமரை, குவளை · விலங்கு & பறவை: எருமை, நீர்நாய், நாரை, அன்னம் · மக்கள் & உணவு: உழவர், விதைமணி, அறுவடை",

    /* --- D. [READER_VIEW — வாசகர் பார்வை] --- */
    readerViewLabel: "வாசகர் பார்வை · Reader View",
    lines: [
      "தாமரை குவளை தண்குளம் அடங்க",
      "சேமமாய் மருதமும் சுவைப்புனல் விழைந்திடும்",
      "கழனியில் விதைமணி கவின்பெறக் கனிந்திட",
      "உழவொடு எருமை அன்னமும் உயர்ந்திடும்",
      "பொறுத்தலும் பொருளற வறண்டிடின்",
      "அறுவடை உயிர்நிலை அடிபட அழியுமே."
    ],
    transliteration: [
      "Thāmarai kuvaḷai thaṇkuḷam aḍaṅga",
      "Sēmamāy marudhamum suvaippuṉal vizhaindhiḍum",
      "Kazhaṉiyil vidhaimaṇi kaviṉpeṟak kaṉindhiḍa",
      "Uzhavoḍu erumai aṉṉamum uyarndhiḍum",
      "Poṟutthalum poruḷaṟa vaṟaṇḍiḍiṉ",
      "Aṟuvaḍai uyirnilai aḍipaḍa azhiyumē."
    ],
    glossary: [
      {
        word: "தண்குளம் அடங்க",
        meaning: "குளிர்ந்த குளத்தின் சேற்றுக்குள் உயிர்ப்பை அடக்கி ஒடுங்கி இருக்க (Resting Dormant Beneath Cool Pond Silt)"
      },
      { word: "சேமமாய்", meaning: "சிதையாமல் பாதுகாப்பாக நிலைத்திருந்து (Safely Intact / Preserved in Steadfastness)" },
      { word: "சுவைப்புனல்", meaning: "ஆற்று மற்றும் கிணற்று நன்னீர் (Sweet Freshwater of Rivers & Wells)" },
      { word: "விதைமணி", meaning: "செந்நெல், வெண்ணெல் விதை நெல்மணிகள் (Seed-Grains of Red & White Paddy)" },
      { word: "பொருளற", meaning: "காத்திருப்பின் பயனும் அர்த்தமும் அற்றுப்போக (Losing All Meaning and Fulfillment)" },
      {
        word: "அடிபட அழியுமே",
        meaning: "வேரோடு சிதைந்து அழிவை நோக்கிச் செல்லும் (Is Uprooted and Perishes Into Destruction)"
      }
    ],
    tamilExplanation:
      "மருத நிலத்துத் தாமரை, குவளை, செங்கழுநீர் ஆகிய நீர்ப்பூக்களின் கிழங்குகள் வறண்ட நாட்களில் குளிர்ந்த குளத்துச் சேற்றுக்குள் (தண்குளம்) உயிர்ப்பை அடக்கி அமைதியாக ஒடுங்கி இருக்கின்றன (அடங்க). ஆற்றங்கரையில் நிற்கும் மருதம், வஞ்சி, காஞ்சி மரங்களும் சிதையாமல் உறுதியாகப் பாதுகாப்பாக நிலைத்து நின்று (சேமமாய் மருதமும்) நன்னீர்ப் பெருக்கு வரும் காலத்தை நம்பிக்கையோடு எதிர்நோக்குகின்றன (சுவைப்புனல் விழைந்திடும்). அக்காத்திருப்பு பருவச் சுழற்சியால் நிறைவேறி, வயல்கழனியில் (கழனியில்) விதைக்கப்பட்ட செந்நெல், வெண்ணெல் விதைமணிகள் (விதைமணி) அவசரப்படாமல் அழகுறப் பக்குவப்பட்டுக் கனியும்போது (கவின்பெறக் கனிந்திட), உழவர் உழத்தியரொடு (உழவொடு) எருமை, நீர்நாய், நாரை, நீர்க்கோழி, அன்னம் (எருமை அன்னமும்) ஆகிய அனைத்து மருதக் கருப்பொருட்களும் சிதையாமல் செழித்து உயர்கின்றன (உயர்ந்திடும்). ஆனால், அத்தகைய நெடிய பொறுமையும் காத்திருப்பும் (பொறுத்தலும்) எந்தப் பயனுமின்றிப் பொருளற்றுப் போகுமாறு (பொருளற) ஆறுகளும் குளங்களும் வறண்டு போய்விட்டால் (வறண்டிடின்), அறுவடை வளத்தோடு (அறுவடை) அந்தக் கருப்பொருட்கள் அனைத்தின் உயிர்நிலையும் வேரோடு அடிபட்டு அழிவை நோக்கி முற்றிலும் அழிந்துவிடும் (உயிர்நிலை அடிபட அழியுமே).",
    englishExplanation:
      "As lotus (Thamarai), water lily (Kuvalai), and red lily rhizomes sleep dormant beneath the silt of cool village ponds (Thankulam Adanga), steadfast Marutham (Arjuna), Vanchi, and Kanchi trees remain safely intact (Semamaay), trusting the seasonal return of sweet freshwater rivers and wells (Suvaippunal Vizhaindhidum). When that patient cycle is honored and seed-paddy (Vidhaimani) matures gracefully across the fields (Kazhaniyil Kavinperak Kanindhida), farmers (Uzhavodu), water buffaloes (Erumai), river otters, storks, waterhens, and swans (Annamum) all thrive together intact (Uyarndhidum). Yet if patient waiting itself (Porutthalum) turns barren and meaningless (Porulara) as waters dry up (Varandidin), both the harvest (Aruvadai) and the living foundation of every Marutham element (Uyirnilai) are uprooted and march toward total destruction (Adipada Azhiyume).",
    greenThinking:
      "Agricultural wetlands (Marutham) survive on an ancient ecological contract: dormancy and patience keep every living element intact, provided the water cycle returns to reward them. Lotus and Kuvalai rhizomes wait silently in dry tank beds until pond water refills; riverbank Marutham, Vanchi, and Kanchi trees anchor bunds across dry spells; native Sen-nel and Ven-nel seed grains wait patiently for soil moisture before ripening; and farmers (Uzhavar), water buffaloes (Erumai), river otters (Neernaai), storks (Naarai), and swans (Annam) depend on that unbroken seasonal rhythm. Today, river diversion, dried-up village ponds (ஏரி, குளம்), toxic agricultural runoff, and destabilized monsoons render nature's patience fruitless (பொறுத்தலும் பொருளற வறண்டிடின்). When waiting no longer brings clean water back, the biological purpose of seeds, wetland flora, aquatic birds, and farming heritage evaporates—accelerating the entire agrarian web from quiet dormancy into structural collapse (அடிபட அழியுமே).",
    quoteTamil:
      "குளத்தில் அடங்கும் தாமரையும் கழனியில் கனியும் விதைமணியும் உழவோடு உயரும்; ஆனால் பொறுத்தல் பொருளற வறண்டால் அறுவடையும் உயிர்நிலையும் அடிபட அழியும்.",
    quoteEng:
      "Dormant lotuses, steadfast river trees, ripening paddy, wildlife, and farmers stay intact when patience is rewarded—when waiting turns fruitless and waters dry, the entire living foundation perishes from the root.",

    /* --- E. [SCHOLAR_VIEW — புலவர் பார்வை · யாப்பிலக்கணப் பின்னிணைப்பு] --- */
    scholarView: {
      sectionTitle: "புலவர் பார்வை · யாப்பிலக்கணப் பின்னிணைப்பு (Scholar View)",
      auditTitle: "Prosody & Structural Audit Checkpoints",
      meterAndSeerCount: {
        label: "Meter & Seer Count",
        detail:
          "Nerisai Asiriyappa — 4, 4, 4, 4, 3, 4 (23 seers total; Line 5 strictly Eetrayaladi Muchcheer)",
        status: "PASS"
      },
      classicalEnding: {
        label: "Classical Ending (ஏ)",
        detail:
          "Closes on 'அழியுமே' (Egara Eeru — directly expressing root-level ecological destruction when waiting turns fruitless; 100% distinct from all 17 prior endings P-01 through P-17)",
        status: "PASS"
      },
      pureIyarseerFootScan: {
        label: "Pure Iyarseer Foot Scan",
        lines: [
          "L1: தாமரை (கூவிளம்) | குவளை (புளிமா) | தண்குளம் (கூவிளம்) | அடங்க (புளிமா)",
          "L2: சேமமாய் (கூவிளம்) | மருதமும் (கருவிளம்) | சுவைப்புனல் (கருவிளம்) | விழைந்திடும் (கருவிளம்)",
          "L3: கழனியில் (கருவிளம்) | விதைமணி (கருவிளம்) | கவின்பெறக் (கருவிளம்) | கனிந்திட (கருவிளம்)",
          "L4: உழவொடு (கருவிளம்) | எருமை (புளிமா) | அன்னமும் (கூவிளம்) | உயர்ந்திடும் (கருவிளம்)",
          "L5: பொறுத்தலும் (கருவிளம்) | பொருளற (கருவிளம்) | வறண்டிடின் (கருவிளம்)",
          "L6: அறுவடை (கருவிளம்) | உயிர்நிலை (கருவிளம்) | அடிபட (கருவிளம்) | அழியுமே (கருவிளம்)"
        ],
        status: "PASS (23/23 pure 2-asai Iyarseers)"
      },
      asiriyathalai: {
        label: "Asiriyathalai (தளை)",
        detail:
          "17/17 internal bonds and 5/5 cross-line bonds (22/22 total) are pure Nerondra Asiriyathalai (மா + நேர்) or Niraiondra Asiriyathalai (விளம் + நிரை)",
        status: "PASS"
      },
      coupletRhyme: {
        label: "Couplet Rhyme (Edugai)",
        detail:
          "L1-L2: தாமரை / சேமமாய் | L3-L4: கழனியில் / உழவொடு | L5-L6: பொறுத்தலும் / அறுவடை",
        status: "PASS (Exact vowel-length & consonant match)"
      },
      alliteration: {
        label: "Alliteration (Monai)",
        detail:
          "L1: தாமரை/தண்குளம் | L2: சேமமாய்/சுவைப்புனல் | L3: கழனியில்/கவின்பெறக்/கனிந்திட (triple) | L4: உழவொடு/உயர்ந்திடும் | L5: பொறுத்தலும்/பொருளற | L6: அறுவடை/அடிபட/அழியுமே (triple)",
        status: "PASS (All 6 lines)"
      },
      karupporulVerification: {
        label: "Karupporul Verification",
        waterAndFlora: "தண்குளம், சுவைப்புனல், தாமரை, குவளை, மருதம்",
        faunaAndBirds: "எருமை, அன்னம்",
        peopleAndFood: "உழவர், விதைமணி, அறுவடை",
        behavioralIruthal:
          "Expresses Waiting purely through lived action (தண்குளம் அடங்க, சேமமாய் சுவைப்புனல் விழைந்திடும், விதைமணி கவின்பெறக் கனிந்திட, பொறுத்தலும் பொருளற வறண்டிடின்)",
        muthalPorulExclusion:
          "Marutham's space/time markers (வைகறை, அறுவகைப் பருவமும், வண்டல்) cleanly reserved for P-03 & P-13",
        status: "PASS"
      }
    }
  },


/* --------------------------------------------------------------------------
     POEM 19 — NEITHAL (SEASHORE & COASTAL REGION · KARUPPORUL · IRUTHAL)
     -------------------------------------------------------------------------- */
  {
    /* --- A. [POEM_START] COMPLETE KARUPPORUL CLASSIFICATION BLUEPRINT --- */
    poemBlueprint: {
      id: "P-19",
      poemNumber: "பாடல் 19 (Poem 19)",
      uripporul: "இருத்தல் (Waiting: Steadfastness, Dormancy, Trust in Cycles & Continuity)",
      porulType: "கருப்பொருள் (Natural & Cultural Elements)",
      tinai: "நெய்தல் (Seashore & Coastal Region)",
      deity: "வருணன் (Varunan — Guardian of ocean balance, winds & coastal cycles)",
      water:
        "மணற்கிணறு, உவர்க்கழி — கடுவுவர், நெடுங்கழி, மணற்கரை (Saline tides, vast backwaters/lagoons & freshwater-holding sandy shores)",
      trees: "புன்னை, ஞாழல், கண்டல் (Laurelwood, Coastal Cassia, Mangrove)",
      flowers: "நெய்தல், தாழை, முண்டகம் (Blue Water Lily, Screwpine, Mundagam)",
      fauna: "முதலை, சுறா, நண்டு — இளமீன் (Crocodile, Shark, Crab & Juvenile Nursery Fish)",
      birds: "கடற்காகம், அன்றில் (Seagull, Coastal Curlew/Ibis)",
      people: "பரதவர், பரத்தியர், நுளையர் (Fisherfolk, Salt Makers)",
      food:
        "மீன், உப்புக்குப் பெற்ற பொருள் — இளமீன், அளம் (Juvenile & Mature Fish, Salt-Pan Harvest)",
      stamp:
        "P-19 · இருத்தல் (Waiting: Steadfastness, Dormancy, Trust in Cycles & Continuity) · கருப்பொருள் (Natural & Cultural Elements) · நெய்தல் (Seashore & Coastal Region)"
    },

    /* --- B. QUICK-ACCESS ENGINE KEYS --- */
    id: "P-19",
    number: "19",
    poemNumberLabel: "பாடல் 19 (Poem 19)",
    tinaiKey: "neithal",
    tinaiTamil: "நெய்தல்",
    tinaiEng: "Neithal — Seashore & Coastal Region",
    tinaiFull: "நெய்தல் (Seashore & Coastal Region)",
    uripporul: "இருத்தல் (Waiting: Steadfastness, Dormancy, Trust in Cycles & Continuity)",
    porul: "கருப்பொருள் (Natural & Cultural Elements)",
    stamp:
      "P-19 · இருத்தல் (Waiting: Steadfastness, Dormancy, Trust in Cycles & Continuity) · கருப்பொருள் (Natural & Cultural Elements) · நெய்தல் (Seashore & Coastal Region)",

    /* --- C. VISUAL ASSET PATH & CAPTION --- */
    image: "assets/images/intro-p19.jpg",
    imageCaption:
      "கருப்பொருள் · நீர்: கடுவுவர், நெடுங்கழி, மணற்கரை · மரம் & பூ: கண்டல், புன்னை, நெய்தல் · விலங்கு & பறவை: இளமீன், அன்றில் · மக்கள் & உணவு: பரதவர், அளம்",

    /* --- D. [READER_VIEW — வாசகர் பார்வை] --- */
    readerViewLabel: "வாசகர் பார்வை · Reader View",
    lines: [
      "கடுவுவர் பொறுத்துக் கண்டலும் உறைந்திட",
      "நெடுங்கழி அலைவலி நெறிப்படத் தணித்திடும்",
      "இளமீன் அன்றிலும் இயல்புறக் கனிந்திட",
      "அளமொடு பரதவர் அமைதியில் நிலைப்பர்",
      "வேரொடு மணற்கரை வழுவின்",
      "ஊரகம் உயிர்வளம் உலைவுறக் கவிழுமே."
    ],
    transliteration: [
      "Kaḍuvuvar poṟutthuk kaṇḍalum uṟaindhiḍa",
      "Neḍuṅkazhi alaivali neṟippaḍat thaṇitthiḍum",
      "Iḷamīṉ aṉṟilum iyalpuṟak kaṉindhiḍa",
      "Aḷamoḍu paradhavar amaidhiyil nilaippar",
      "Vēroḍu maṇaṟkarai vazhuviṉ",
      "Ūragam uyirvaḷam ulaivuṟak kavizhumē."
    ],
    glossary: [
      { word: "கடுவுவர்", meaning: "மற்ற மரங்களை வாட்டும் கடலின் கடுமையான உப்புநீர் (Harsh Coastal Salinity / Brine)" },
      { word: "கண்டல்", meaning: "உவர்நீரில் ஆழவேரூன்றி நிலைக்கும் அலையாத்தி மரம் (Mangrove Tree)" },
      { word: "உறைந்திட", meaning: "சலியாது ஆழமாய்த் தங்கி நிலைத்திருக்க (To Abide Steadfastly Deep in Place)" },
      { word: "நெடுங்கழி", meaning: "கடற்கரை நெடுகப் பரந்திருக்கும் உவர்க்கழிப் பின்னீர்வெளி (Vast Coastal Backwater / Lagoon)" },
      {
        word: "அலைவலி நெறிப்படத் தணித்திடும்",
        meaning: "சீறி வரும் கடலலைகளின் வேகத்தை ஒழுங்குற அமைதிப்படுத்தும் (Steadily Absorbs and Calms the Force of Ocean Waves)"
      },
      { word: "இளமீன்", meaning: "அலையாத்தி வேர்களில் வளரும் இளம் மீன் குஞ்சுகள் (Juvenile Fish / Nursery Fry)" },
      {
        word: "இயல்புறக் கனிந்திட",
        meaning: "அவசரமின்றித் தம் இயற்கைச் சுழற்சியில் பக்குவப்பட்டு முதிர (To Mature Naturally at Their Unhurried Pace)"
      },
      { word: "அளமொடு", meaning: "வெயிலில் மெல்ல உப்பு விளையும் உப்பளங்களோடு (Alongside Slow Sun-Evaporated Salt Pans)" },
      { word: "வழுவின்", meaning: "இயற்கை ஒழுங்கிலிருந்து பிறழ்ந்து சிதைந்தால் (If They Slip Out of Alignment / Falter)" },
      { word: "கவிழுமே", meaning: "புயலில் படகுபோல் தலைகீழாய்க் கவிழ்ந்து அழியும் (Capsizes / Overturns in Ruin)" }
    ],
    tamilExplanation:
      "மற்ற மரங்களை வாட்டிவிடும் கடுமையான கடல் உப்புநீரைச் (கடுவுவர்) சலியாது பொறுத்துக்கொண்டு (பொறுத்துக்), அலையாத்திக் கண்டல் மரங்களும் (கண்டலும்), புன்னை, ஞாழல், தாழை, நெய்தல் தாவரங்களும் கடலோரச் சேற்றில் உறுதியாக நிலைத்துத் தங்கி வாழும்போது (உறைந்திட), நீண்டு பரந்திருக்கும் உவர்க்கழிப் பின்னீர்வெளிகளும் (நெடுங்கழி) ஏரிகளும் கடலிலிருந்து சீறி வரும் அலைகளின் பேராற்றலை ஒழுங்காகத் தணித்துச் சமன்செய்கின்றன (அலைவலி நெறிப்படத் தணித்திடும்). அந்த அமைதியான வேர்க்காப்புப் புகலிடத்தில், இளம் மீன் குஞ்சுகளும் (இளமீன்), நண்டு, சுறா, முதலை முதலிய கடலுயிர்களும், அன்றில் மற்றும் கடற்காகப் பறவைகளும் (அன்றிலும்) தம் இனப்பெருக்கக் காலச் சுழற்சியில் எவ்விதக் குறுக்கீடுமின்றி இயல்பாகப் பக்குவப்பட்டு முதிர்ச்சி அடையும்போது (இயல்புறக் கனிந்திட), மீன்பிடித் தடைக்காலத்தையும் வெயிலில் மெல்ல உப்பு விளையும் உப்பளக் காலத்தையும் (அளமொடு) மதித்து வாழும் பரதவர், நுளையர் மக்கள் (பரதவர்) தலைமுறை தாண்டி அமைதியோடு நிலைத்து வாழ்கிறார்கள் (அமைதியில் நிலைப்பர்). ஆனால், கடலோரக் காப்பரணாகிய அலையாத்தி வேர்களொடு (வேரொடு) நன்னீரைத் தேக்கும் மணற்கிணற்றுக் கடற்கரையும் (மணற்கரை) தம் இயற்கை ஒழுங்கிலிருந்து பிறழ்ந்து வழுவிவிட்டால் (வழுவின்), கடற்கரைப் பட்டினங்களும் பாக்கங்களுமான மனித ஊரகமும் (ஊரகம்) கடல்சார் உயிர்வளமும் (உயிர்வளம்) நிலைகுலைந்து (உலைவுற), புயலில் சிக்கிய படகுபோல் முற்றிலும் கவிழ்ந்து அழிந்துவிடும் (கவிழுமே).",
    englishExplanation:
      "As hardy coastal mangroves (Kandal)—alongside Punnai, Gnaazhal, Thaazhai, and Neithal flora—steadfastly endure harsh marine brine (Kaduvuvar Porutthu) and abide rooted in tidal mud (Uraindhida), sprawling backwaters and lagoons (Nedungkazhi) quietly absorb and calm the pounding force of ocean waves in steady order (Alaivali Nerippadat Thanitthidum). Within that patient living refuge, juvenile fish (Ilameen), crabs, marine fauna, and coastal curlews (Andrilum) mature naturally at their own unhurried pace (Iyalpurak Kanindhida); honoring seasonal breeding pauses and the slow solar rhythm of salt pans (Alamodu), fisherfolk communities (Parathavar) abide in calm, generational continuity (Amaidhiyil Nilaippar). Yet if mangrove roots (Verodu) and coastal sand barriers hosting freshwater wells (Manarkarai) slip out of alignment (Vazhuvin), coastal settlements (Ooragam) and marine biodiversity (Uyirvalam) are thrown into turmoil (Ulaivura) and capsize like an unshielded vessel in a storm (Kavizhume).",
    greenThinking:
      "Coastal mangroves (Kandal), backwaters (Nedungkazhi / Uvarkkazhi), lagoons, and sand-dune barriers (Manarkarai) reveal the quiet power of Iruthal: enduring harsh conditions without breaking so an entire coastal civilization can thrive. Mangroves tolerate intense salinity (கடுவுவர் பொறுத்து) that kills inland trees, locking down shifting silt, capturing immense \"blue carbon,\" and breaking cyclone wave energy (அலைவலி நெறிப்படத் தணித்திடும்). Beneath their submerged roots, backwater lagoons act as calm, dormant nurseries where juvenile fish (இளமீன்), shrimp, and crabs grow safely before entering the open ocean—meaning deep-sea fisheries depend directly on leaving coastal nurseries undisturbed. Traditional Parathavar and Nulaiyar livelihoods endured across centuries by mirroring that patience: respecting breeding bans, guarding freshwater sand-wells (மணற்கிணறு) from saltwater intrusion, and waiting calmly on sun and wind in salt pans (அளம்). When coastal encroachment, destructive aquaculture, port dredging, untreated effluents, and sand mining break mangrove roots and choke backwaters (வேரொடு மணற்கரை வழுவின்), the misalignment hits four ways at once—fish stocks collapse, coastal groundwater turns saline, cyclones slam unbuffered into towns, and coastal life capsizes (ஊரகம் உயிர்வளம் உலைவுறக் கவிழுமே).",
    quoteTamil:
      "கடுவுவர் பொறுத்து உறைந்திடும் கண்டலும் அலைவலி தணிக்கும் நெடுங்கழியும் இளமீன் கனியக் காக்கும் அமைதியுமே கடற்கரை வாழ்வு; வேரும் மணற்கரையும் வழுவினால் ஊரும் உயிர்வளமும் கவிழும்.",
    quoteEng:
      "Mangroves enduring harsh brine, backwaters calming wave fury, and patient stewardship letting juvenile marine life mature sustain the coast—break those roots and shores, and both towns and ocean life capsize.",

    /* --- E. [SCHOLAR_VIEW — புலவர் பார்வை · யாப்பிலக்கணப் பின்னிணைப்பு] --- */
    scholarView: {
      sectionTitle: "புலவர் பார்வை · யாப்பிலக்கணப் பின்னிணைப்பு (Scholar View)",
      auditTitle: "Prosody & Structural Audit Checkpoints",
      meterAndSeerCount: {
        label: "Meter & Seer Count",
        detail:
          "Nerisai Asiriyappa — 4, 4, 4, 4, 3, 4 (23 seers total; Line 5 strictly Eetrayaladi Muchcheer)",
        status: "PASS"
      },
      classicalEnding: {
        label: "Classical Ending (ஏ)",
        detail:
          "Closes on 'கவிழுமே' (Egara Eeru — evoking coastal towns and ecosystems capsizing like a ship in unshielded seas; 100% distinct from all 18 prior endings P-01 through P-18)",
        status: "PASS"
      },
      pureIyarseerFootScan: {
        label: "Pure Iyarseer Foot Scan",
        lines: [
          "L1: கடுவுவர் (கருவிளம்) | பொறுத்துக் (புளிமா) | கண்டலும் (கூவிளம்) | உறைந்திட (கருவிளம்)",
          "L2: நெடுங்கழி (கருவிளம்) | அலைவலி (கருவிளம்) | நெறிப்படத் (கருவிளம்) | தணித்திடும் (கருவிளம்)",
          "L3: இளமீன் (புளிமா) | அன்றிலும் (கூவிளம்) | இயல்புறக் (கருவிளம்) | கனிந்திட (கருவிளம்)",
          "L4: அளமொடு (கருவிளம்) | பரதவர் (கருவிளம்) | அமைதியில் (கருவிளம்) | நிலைப்பர் (புளிமா)",
          "L5: வேரொடு (கூவிளம்) | மணற்கரை (கருவிளம்) | வழுவின் (புளிமா)",
          "L6: ஊரகம் (கூவிளம்) | உயிர்வளம் (கருவிளம்) | உலைவுறக் (கருவிளம்) | கவிழுமே (கருவிளம்)"
        ],
        status: "PASS (23/23 pure 2-asai Iyarseers)"
      },
      asiriyathalai: {
        label: "Asiriyathalai (தளை)",
        detail:
          "17/17 internal bonds and 5/5 cross-line bonds (22/22 total) are pure Nerondra Asiriyathalai (மா + நேர்) or Niraiondra Asiriyathalai (விளம் + நிரை)",
        status: "PASS"
      },
      coupletRhyme: {
        label: "Couplet Rhyme (Edugai)",
        detail:
          "L1-L2: கடுவுவர் / நெடுங்கழி | L3-L4: இளமீன் / அளமொடு | L5-L6: வேரொடு / ஊரகம் (வருக்க எதுகை)",
        status: "PASS (Exact vowel-length & consonant match)"
      },
      alliteration: {
        label: "Alliteration (Monai)",
        detail:
          "L1: கடுவுவர்/கண்டலும் | L2: நெடுங்கழி/நெறிப்படத் | L3: இளமீன்/இயல்புறக் | L4: அளமொடு/அமைதியில் | L5: வேரொடு/வழுவின் | L6: ஊரகம்/உயிர்வளம்/உலைவுறக் (triple)",
        status: "PASS (All 6 lines)"
      },
      karupporulVerification: {
        label: "Karupporul Verification",
        waterAndFlora: "கடுவுவர், நெடுங்கழி, மணற்கரை, கண்டல், வேரொடு",
        faunaAndBirds: "இளமீன், அன்றில்",
        peopleAndFood: "பரதவர், அளம், ஊரகம்",
        behavioralIruthal:
          "Expresses Waiting purely through lived action (கடுவுவர் பொறுத்து உறைந்திட, நெறிப்படத் தணித்திடும், இயல்புறக் கனிந்திட, அமைதியில் நிலைப்பர்)",
        muthalPorulExclusion:
          "Neithal's space/time markers (எற்பாடு, அறுவகைப் பருவமும்) cleanly reserved for P-04 & P-14",
        status: "PASS"
      }
    }
  },

  /* --------------------------------------------------------------------------
     POEM 20 — PALAI (ARID & PARCHED WASTELAND · KARUPPORUL · IRUTHAL)
     -------------------------------------------------------------------------- */
  {
    /* --- A. [POEM_START] COMPLETE KARUPPORUL CLASSIFICATION BLUEPRINT --- */
    poemBlueprint: {
      id: "P-20",
      poemNumber: "பாடல் 20 (Poem 20)",
      uripporul: "இருத்தல் (Waiting: Steadfastness, Dormancy, Trust in Cycles & Continuity)",
      porulType: "கருப்பொருள் (Natural & Cultural Elements)",
      tinai: "பாலை (Arid & Parched Wasteland)",
      deity: "கொற்றவை (Kotravai — Guardian of unyielding courage & endurance under scarcity)",
      water:
        "வற்றிய சுனை, வற்றிய கிணறு — சிறுசுனை, ஈரகம் (Trickling desert springs, deep wells & hidden root-moisture)",
      trees: "இலுப்பை, பாலை, ஓமை (Indian Butter Tree, Ivory Tree, Omai)",
      flowers: "குரவம், பாதிரி, மராஅம் (Bottle-Flower, Trumpet Flower, Maraam / Wild White Kadamba)",
      fauna:
        "வலி இழந்த யானை, புலி, செந்நாய் — களிறு (Fatigued Bull Elephant, Tiger, Wild Dog)",
      birds: "கழுகு, பருந்து, புறா — புறவினம் (Vulture, Kite, Flocks of Dryland Doves)",
      people: "எயினர், எயிற்றியர், மறவர் (Desert Dwellers & Resilient Warriors)",
      food: "சூறையாடலால் / காட்டுவழியில் பெறும் பொருள் (Measured Foraged Sustenance)",
      stamp:
        "P-20 · இருத்தல் (Waiting: Steadfastness, Dormancy, Trust in Cycles & Continuity) · கருப்பொருள் (Natural & Cultural Elements) · பாலை (Arid & Parched Wasteland)"
    },

    /* --- B. QUICK-ACCESS ENGINE KEYS --- */
    id: "P-20",
    number: "20",
    poemNumberLabel: "பாடல் 20 (Poem 20)",
    tinaiKey: "palai",
    tinaiTamil: "பாலை",
    tinaiEng: "Palai — Arid & Parched Wasteland",
    tinaiFull: "பாலை (Arid & Parched Wasteland)",
    uripporul: "இருத்தல் (Waiting: Steadfastness, Dormancy, Trust in Cycles & Continuity)",
    porul: "கருப்பொருள் (Natural & Cultural Elements)",
    stamp:
      "P-20 · இருத்தல் (Waiting: Steadfastness, Dormancy, Trust in Cycles & Continuity) · கருப்பொருள் (Natural & Cultural Elements) · பாலை (Arid & Parched Wasteland)",

    /* --- C. VISUAL ASSET PATH & CAPTION --- */
    image: "assets/images/intro-p20.jpg",
    imageCaption:
      "கருப்பொருள் · நீர்: சிறுசுனை, ஈரகம் · மரம் & பூ: இலுப்பை, ஓமை, மராஅம், பாதிரி · விலங்கு & பறவை: களிறு, புறவினம் · மக்கள் & உணவு: மறவர், எயினர்",

    /* --- D. [READER_VIEW — வாசகர் பார்வை] --- */
    readerViewLabel: "வாசகர் பார்வை · Reader View",
    lines: [
      "இலுப்பை ஓமை ஈரகம் அடங்கிட",
      "வலுவுற மராஅம் பாதிரி விளங்கிடும்",
      "புறவினம் களிறொடு சிறுசுனை பொறுத்திட",
      "மறவரும் அளவொடு மனமுறத் தளரார்",
      "பாலை வேரகம் புரக்கின்",
      "சோலை ஆகிடச் சுரமெலாம் தளிர்க்குமே."
    ],
    transliteration: [
      "Iluppai ōmai īragam aḍaṅgiḍa",
      "Valuvuṟa marāam pādhiri viḷaṅgiḍum",
      "Puṟaviṉam kaḷiṟoḍu siṟusuṉai poṟutthiḍa",
      "Maṟavarum aḷavoḍu maṉamuṟat thaḷarār",
      "Pālai vēragam purakkiṉ",
      "Sōlai āgiḍac curamelām thaḷirkkumē."
    ],
    glossary: [
      {
        word: "ஈரகம் அடங்கிட",
        meaning: "வெளியில் வறட்சி தோன்றினும் உள்ளே ஈரத்தை அடக்கி ஒடுங்கி இருக்க (Holding Hidden Moisture Quietly Dormant Inside Bark & Roots)"
      },
      { word: "வலுவுற", meaning: "உள்வலிமையோடு உறுதியாக நின்று (Standing Firm in Inner Strength)" },
      {
        word: "மராஅம்",
        meaning: "வெண்கடம்பு எனப்படும் வறட்சி தாங்கும் பாலைப் பூமரம்; 'மராம்' என்பதன் செய்யுளிசை அளபெடை (Drought-Hardy Wild White Kadamba Tree — Classical Sangam Alapedai)"
      },
      { word: "புறவினம்", meaning: "வறண்ட வெளியில் வாழும் புறாக்கூட்டங்கள் (Flocks of Dryland Doves)" },
      { word: "சிறுசுனை", meaning: "துளித்துளியாய் ஊறும் அரிய பாலைச் சுனை (Scarce, Trickling Desert Spring)" },
      {
        word: "மனமுறத் தளரார்",
        meaning: "கொற்றவை நெஞ்சுறுதியோடு மனம் தளர்ந்து விடமாட்டார்கள் (Never Falter or Lose Heart in Steadfast Fortitude)"
      },
      {
        word: "வேரகம் புரக்கின்",
        meaning: "பாலை மரங்களின் ஆழமான வேர்க்காப்பை அழிக்காமல் பாதுகாத்தால் (If One Safeguards the Deep Root-Sanctuary)"
      },
      {
        word: "சோலை ஆகிடத் தளிர்க்குமே",
        meaning: "மீண்டும் பசுமைச் சோலையாகத் துளிர்விட்டுத் தழைக்கும் (Sprouts Fresh Green Shoots Again Like a Verdant Grove)"
      }
    ],
    tamilExplanation:
      "பாலை நிலத்துக் கடுவறட்சியிலும் இலுப்பை, ஓமை, பாலை மரங்கள் (இலுப்பை ஓமை) வெளியிலிருந்து பார்க்க வறண்டு தோன்றினாலும், தம் ஆழமான வேர்களிலும் அடிமரத்திலும் உயிர்ப்புக்குரிய ஈரத்தை அடக்கி அமைதியாக ஒடுங்கி இருக்கின்றன (ஈரகம் அடங்கிட). அத்தகைய உள்ளார்ந்த உறுதியால் (வலுவுற), மராஅம், பாதிரி, குரவம் ஆகிய பாலைப் பூமரங்கள் வெப்பத்திலும் தளராமல் உயிர்ப்போடு விளங்குகின்றன (மராஅம் பாதிரி விளங்கிடும்). புறாக்கூட்டங்களும் (புறவினம்), கழுகு, பருந்து ஆகிய பறவைகளும், வலி இழந்த யானையும் (களிறொடு), புலி, செந்நாய் முதலிய விலங்குகளும் துளித்துளியாய் ஊறும் சிறுசுனையையும் (சிறுசுனை) கிணற்று நீரையும் சிதைக்காமல் பொறுமையாகக் காத்திருக்கும்போது (பொறுத்திட), கொற்றவையின் மனவுறுதி கொண்ட மறவரும் எயினரும் (மறவரும்) அரிய வழிப்பொருளை அளவோடு நுகர்ந்து நெஞ்சுறுதியுடன் எந்நிலையிலும் மனம் தளராது வாழ்கிறார்கள் (அளவொடு மனமுறத் தளரார்). இவ்வாறு பாலை நிலத்தின் கடைசி உயிர்க்காப்பரணான வறட்சி தாங்கும் மரங்களின் ஆழமான வேரகத்தையும் (பாலை வேரகம்) அச்சிறு நீரூற்றுகளையும் அழிக்காமல் பாதுகாத்துப் பொறுத்திருந்தால் (புரக்கின்), வறண்டு கிடந்த பாலைச் சுரமெலாம் (சுரமெலாம்) மீண்டும் பசுமைச் சோலையாக மாறுமாறு (சோலை ஆகிட) புதிய உயிர்ப்போடு துளிர்விட்டுத் தளிர்க்கும் (தளிர்க்குமே).",
    englishExplanation:
      "Even across parched Palai stretches, Iluppai and Omai trees keep hidden moisture tucked quietly dormant deep inside their bark and roots (Iragam Adangida); sustained by that quiet inner strength (Valuvura), Maraam, Paathiri, and Kuravam stand steadfast and radiant against scarcity (Maraam Paathiri Vilangidum). While flocks of doves (Puravinam), kites, and vultures alongside weary bull elephants (Kalirodu), tigers, and wild dogs wait patiently around scarce, trickling desert springs and wells (Sirusunai Porutthida), resilient Maravar and Eyinar dwellers—embodying Kotravai's unbreakable fortitude—practice measured restraint (Alavodu) and never falter in spirit (Manamurat Thalarar). Whenever humanity safeguards that deep-rooted living sanctuary of Palai instead of stripping it (Paalai Veragam Purakkin), the entire parched expanse (Suramelaam) awakens when the cycle turns and sprouts fresh green shoots anew like a living grove (Solai Aagidac Thalirkkume).",
    greenThinking:
      "Arid drylands hold the culminating green truth of Pillar 2 (Iruthal): dormancy is not death, and desertified land is not beyond healing—so long as its living root-bank survives. Native dryland trees (Iluppai, Omai, Paalai) and hardy blossoms (Maraam, Paathiri, Kuravam) are biological vaults engineered to lock moisture underground (ஈரகம் அடங்கிட) across brutal dry spells; weary elephants (களிறு), doves (புறா), kites (பருந்து), and vultures (கழுகு) sustain seed dispersal and clean waterholes around scarce springs (சிறுசுனை); and traditional dryland peoples (Maravar / Eyinar) endure hardship through discipline and frugal restraint (அளவொடு மனமுறத் தளரார்) rather than liquidating the last trees for short-term gain. Modern land mismanagement mistakes dormant drylands for \"wastelands,\" bulldozing native Iluppai and Omai scrub, mining dry riverbeds, and pumping ancient aquifers dry. Yet ecological restoration across arid regions proves Tolkappiyam's deepest hope: protect the native root-network and recharge scarce wells (பாலை வேரகம் புரக்கின்), and nature's patient dormancy rewards us by turning barren Palai back into a thriving, living grove (சோலை ஆகிடச் சுரமெலாம் தளிர்க்குமே).",
    quoteTamil:
      "உள்ளே ஈரம் அடக்கி நிற்கும் இலுப்பையும் சிறுசுனை பொறுக்கும் உயிர்களும் தளரா மறவர் நெறியும் போல, பாலை வேரகத்தைப் புரந்தால் சுரமெலாம் சோலையாய்த் தளிர்க்கும்.",
    quoteEng:
      "Guard the dormant roots, scarce springs, hardy wildlife, and measured endurance of arid lands—and when the cycle turns, even parched wasteland sprouts green anew like a living grove.",

    /* --- E. [SCHOLAR_VIEW — புலவர் பார்வை · யாப்பிலக்கணப் பின்னிணைப்பு] --- */
    scholarView: {
      sectionTitle: "புலவர் பார்வை · யாப்பிலக்கணப் பின்னிணைப்பு (Scholar View)",
      auditTitle: "Prosody & Structural Audit Checkpoints",
      meterAndSeerCount: {
        label: "Meter & Seer Count",
        detail:
          "Nerisai Asiriyappa — 4, 4, 4, 4, 3, 4 (23 seers total; Line 5 strictly Eetrayaladi Muchcheer)",
        status: "PASS"
      },
      classicalEnding: {
        label: "Classical Ending (ஏ)",
        detail:
          "Closes on 'தளிர்க்குமே' (Egara Eeru — evoking fresh green shoots sprouting from arid earth; 100% distinct from all 19 prior endings P-01 through P-19)",
        status: "PASS"
      },
      pureIyarseerFootScan: {
        label: "Pure Iyarseer Foot Scan",
        lines: [
          "L1: இலுப்பை (புளிமா) | ஓமை (தேமா) | ஈரகம் (கூவிளம்) | அடங்கிட (கருவிளம்)",
          "L2: வலுவுற (கருவிளம்) | மராஅம் (புளிமா) | பாதிரி (கூவிளம்) | விளங்கிடும் (கருவிளம்)",
          "L3: புறவினம் (கருவிளம்) | களிறொடு (கருவிளம்) | சிறுசுனை (கருவிளம்) | பொறுத்திட (கருவிளம்)",
          "L4: மறவரும் (கருவிளம்) | அளவொடு (கருவிளம்) | மனமுறத் (கருவிளம்) | தளரார் (புளிமா)",
          "L5: பாலை (தேமா) | வேரகம் (கூவிளம்) | புரக்கின் (புளிமா)",
          "L6: சோலை (தேமா) | ஆகிடச் (கூவிளம்) | சுரமெலாம் (கருவிளம்) | தளிர்க்குமே (கருவிளம்)"
        ],
        status: "PASS (23/23 pure 2-asai Iyarseers)"
      },
      asiriyathalai: {
        label: "Asiriyathalai (தளை)",
        detail:
          "17/17 internal bonds and 5/5 cross-line bonds (22/22 total) are pure Nerondra Asiriyathalai (மா + நேர்) or Niraiondra Asiriyathalai (விளம் + நிரை)",
        status: "PASS"
      },
      coupletRhyme: {
        label: "Couplet Rhyme (Edugai)",
        detail:
          "L1-L2: இலுப்பை / வலுவுற | L3-L4: புறவினம் / மறவரும் | L5-L6: பாலை / சோலை",
        status: "PASS (Exact vowel-length & consonant match)"
      },
      alliteration: {
        label: "Alliteration (Monai)",
        detail:
          "L1: இலுப்பை/ஈரகம் | L2: வலுவுற/விளங்கிடும் | L3: புறவினம்/பொறுத்திட | L4: மறவரும்/மனமுறத் | L5: பாலை/புரக்கின் | L6: சோலை/சுரமெலாம்",
        status: "PASS (All 6 lines)"
      },
      karupporulVerification: {
        label: "Karupporul Verification",
        waterAndFlora: "ஈரகம், சிறுசுனை, இலுப்பை, ஓமை, பாலை, வேரகம், மராஅம், பாதிரி",
        faunaAndBirds: "களிறு, புறவினம்",
        peopleAndFood: "மறவர், அளவொடு மனமுறத் தளரார்",
        behavioralIruthal:
          "Expresses Waiting purely through lived action (ஈரகம் அடங்கிட, வலுவுற விளங்கிடும், சிறுசுனை பொறுத்திட, மனமுறத் தளரார், வேரகம் புரக்கின்)",
        muthalPorulExclusion:
          "Palai's space/time markers (வேனில், பின்பனி, நண்பகல்) cleanly reserved for P-05 & P-15",
        status: "PASS"
      }
    }
  },


/* ==========================================================================
     SECTION 3A — OODAL × MUTHAL PORUL (P-21 TO P-25)
     ========================================================================== */

  /* --------------------------------------------------------------------------
     POEM 21 — KURINJI (MOUNTAINS · MUTHAL PORUL · OODAL)
     -------------------------------------------------------------------------- */
  {
    /* --- A. [POEM_START] COMPLETE 9-FIELD CLASSIFICATION BLUEPRINT --- */
    poemBlueprint: {
      id: "P-21",
      poemNumber: "பாடல் 21 (Poem 21)",
      uripporul:
        "ஊடல் (Friction & Estrangement: Human Excess, Ecological Rift, Climate Feedback & Reckoning)",
      porulType: "முதற்பொருள் (Space & Time)",
      tinai: "குறிஞ்சி (Mountains)",
      nilam:
        "மலையும் மலை சார்ந்த இடமும் — மலைமுடி, குன்றகம், சிலம்பகம் (Mountain Peaks, Deep Hill Interiors & Protective Ridges)",
      perumpozhuthu: "கூதிர், முன்பனி (Cool Autumn & Early Winter Dew — ஐப்பசி முதல் தை வரை)",
      sirupozhuthu: "யாமம் (Midnight — 10:00 PM to 2:00 AM)",
      stamp:
        "P-21 · ஊடல் (Friction & Estrangement: Human Excess, Ecological Rift, Climate Feedback & Reckoning) · முதற்பொருள் (Space & Time) · குறிஞ்சி (Mountains)"
    },

    /* --- B. QUICK-ACCESS ENGINE KEYS --- */
    id: "P-21",
    number: "21",
    poemNumberLabel: "பாடல் 21 (Poem 21)",
    tinaiKey: "kurinji",
    tinaiTamil: "குறிஞ்சி",
    tinaiEng: "Kurinji — Mountains",
    tinaiFull: "குறிஞ்சி (Mountains)",
    uripporul:
      "ஊடல் (Friction & Estrangement: Human Excess, Ecological Rift, Climate Feedback & Reckoning)",
    porul: "முதற்பொருள் (Space & Time)",
    stamp:
      "P-21 · ஊடல் (Friction & Estrangement: Human Excess, Ecological Rift, Climate Feedback & Reckoning) · முதற்பொருள் (Space & Time) · குறிஞ்சி (Mountains)",
    nilam:
      "மலையும் மலை சார்ந்த இடமும் — மலைமுடி, குன்றகம், சிலம்பகம் (Mountain Peaks, Deep Hill Interiors & Protective Ridges)",
    perumpozhuthu: "கூதிர், முன்பனி (Cool Autumn & Early Winter Dew — ஐப்பசி முதல் தை வரை)",
    sirupozhuthu: "யாமம் (Midnight — 10:00 PM to 2:00 AM)",

    /* --- C. VISUAL ASSET PATH & CAPTION --- */
    image: "assets/images/intro-p21.jpg",
    imageCaption:
      "நிலம்: மலையும் மலை சார்ந்த இடமும் (மலைமுடி, குன்றகம், சிலம்பகம்) · பெரும்பொழுது: கூதிர், முன்பனி (ஐப்பசி முதல் தை வரை) · சிறுபொழுது: யாமம் (10:00 PM – 2:00 AM)",

    /* --- D. [READER_VIEW — வாசகர் பார்வை] --- */
    readerViewLabel: "வாசகர் பார்வை · Reader View",
    lines: [
      "தன்னலம் புகையொடு தணல்மிக எழுப்ப",
      "முன்பனி உருகிட மலைமுடி தகிக்கும்",
      "கூதிர் யாமம் குன்றகம் கனல",
      "மோதலில் முகிலொடு மழைமுறை பிறழ்ந்திடும்",
      "முரணொடு மனிதரும் மிகைசெயின்",
      "அரணெனும் சிலம்பகம் அதிர்வுறச் சரியுமே."
    ],
    transliteration: [
      "Thaṉṉalam pugaiyoḍu thaṇalmiga ezhuppa",
      "Muṉpaṉi urugiḍa malaimuḍi thagikkum",
      "Kūdhir yāmam kuṉṟagam kaṉala",
      "Mōdhalil mugiloḍu mazhaimuṟai piṟazhndhiḍum",
      "Muraṇoḍu maṉidharum migaiseyiṉ",
      "Araṇeṉum silambagam adhirvuṟac cariyumē."
    ],
    glossary: [
      { word: "தன்னலம்", meaning: "இயற்கை எல்லையை மறந்த மனித சுயநலம் (Self-Centered Human Greed / Ego)" },
      { word: "தணல்மிக எழுப்ப", meaning: "கட்டுப்பாடற்ற வெப்பத்தையும் புகையையும் வானில் எழுப்ப (Sending Up Excessive Heat & Smoke)" },
      { word: "குன்றகம் கனல", meaning: "மலையின் உட்புறம் குளிரின்றி வெப்பத்தால் கனன்று எரிய (As the Mountain Interior Glows Feverish)" },
      { word: "மோதலில்", meaning: "மனிதச் செயலுக்கும் இயற்கை ஒழுங்குக்கும் இடையிலான முரண்பட்ட மோதலில் (In the Friction / Clash Against Natural Order)" },
      { word: "மழைமுறை பிறழ்ந்திடும்", meaning: "காலந்தவறாமல் பெய்யும் பருவமழை ஒழுங்கு சிதைந்து மாறுபடும் (Seasonal Rain Cycles Fall Out of Alignment)" },
      { word: "முரணொடு மிகைசெயின்", meaning: "இயற்கையோடு பிணங்கி எல்லை மீறிய செயல்களைச் செய்தால் (If Humans Persist in Defiant Friction & Excess)" },
      { word: "சிலம்பகம்", meaning: "மலைத்தொடர் / மலைச்சரிவு (Mountain Ridge / Highland Slope)" },
      { word: "அதிர்வுறச் சரியுமே", meaning: "அதிர்ந்து நிலைகுலைந்து நிலச்சரிவாகச் சரிந்து விழும் (Trembles and Collapses in Landslides)" }
    ],
    tamilExplanation:
      "இயற்கையோடு இணங்கி வாழும் அறத்தை மறந்த மனிதத் தன்னலம் (தன்னலம்), வானெங்கும் நச்சுப் புகையொடு கட்டுப்பாடற்ற வெப்பத் தணலையும் மிகுதியாக எழுப்பும்போது (புகையொடு தணல்மிக எழுப்ப), குறிஞ்சி மலையில் உரிய காலத்தில் படிய வேண்டிய முன்பனி உருகி மறைய (முன்பனி உருகிட), குளிர்ந்து நிற்க வேண்டிய மலைமுடிகள் வெப்பத்தால் தகிக்கத் தொடங்குகின்றன (மலைமுடி தகிக்கும்). குளிர் நிறைந்த கூதிர் காலத்து நள்ளிரவான யாமப் பொழுதிலும் (கூதிர் யாமம்) மலையின் உட்புறம் குளிராமல் அனல்போல் கனன்று கொண்டிருக்க (குன்றகம் கனல), மனிதச் செயலுக்கும் இயற்கைக்கும் இடையே உருவான இந்தப் பிணக்கும் மோதலும் (மோதலில்) மலைமுகில்களின் போக்கையும் காலந்தவறா மழைமுறையையும் முற்றிலும் பிறழச் செய்கின்றன (முகிலொடு மழைமுறை பிறழ்ந்திடும்). இவ்வாறு இயற்கையின் கால, இட ஒழுங்கோடு முரண்பட்டு (முரணொடு) மனிதர்கள் தொடர்ந்து எல்லை மீறி மிகைசெயல்களைச் செய்தால் (மனிதரும் மிகைசெயின்), உலகுக்கே காப்பரணாக உயர்ந்து நிற்கும் குறிஞ்சி மலைத்தொடர்கள் (அரணெனும் சிலம்பகம்) உள்ளிருந்து அதிர்ந்து நிலைகுலைந்து நிலச்சரிவுகளாய்ச் சரிந்து வீழும் (அதிர்வுறச் சரியுமே).",
    englishExplanation:
      "When human selfishness (Thannalam) sends rising plumes of smoke and intense heat (Pugaiyodu Thanalmiga Ezhuppa) into the sky, Kurinji's early winter dew and highland frost melt away (Munpani Urugida), leaving once-cool mountain peaks scorching (Malaimudi Thagikkum). Even through cool autumn (Koothir) at midnight (Yamam), the mountain interior glows feverish (Kundragam Kanala); caught in that adversarial clash (Modhalil), cloud systems and seasonal rainfall rhythms fall out of alignment (Mugilodu Mazhaimurai Pirazhndhidum). If humanity persists in quarreling against nature through defiant excess (Muranodu Manidharum Migaiseyin), the very mountain ridges that stand as Earth's protective shield (Aranenum Silambagam) tremble and collapse in catastrophic landslides (Adhirvurac Sariyume).",
    greenThinking:
      "Mountains are the planet's earliest thermometers—and the first place where humanity's ecological Oodal (quarrel with natural limits) turns visible. Industrial fossil-fuel emissions and urban air pollution (புகையொடு தணல்மிக) drive global warming faster at high altitudes than on the plains, shrinking winter frost, snowpacks, and highland mist (முன்பனி உருகிட) and warming even cool autumn nights (கூதிர் யாமம் குன்றகம் கனல). That thermal friction disrupts orographic cloud formation, replacing gentle seasonal showers with erratic droughts and violent cloudbursts (முகிலொடு மழைமுறை பிறழ்ந்திடும்). When humanity compounds atmospheric heating with reckless hill-blasting, quarrying, unscientific highway cutting, and slope concrete sprawl (முரணொடு மிகைசெயின்), mountains push back with devastating ecological feedback: weakened ridges shatter into flash floods and deadly landslides (அரணெனும் சிலம்பகம் அதிர்வுறச் சரியுமே). Healing this rift begins by replacing human ego with restraint before protective highlands give way.",
    quoteTamil:
      "தன்னலப் புகையும் தணலும் முன்பனியை உருக்கி மழைமுறையைப் பிறழச் செய்யும்; இயற்கையோடு முரண்பட்டு மனிதர் மிகைசெய்தால் அரணெனும் மலைச்சிலம்பே அதிர்ந்து சரியும்.",
    quoteEng:
      "Selfish smoke and heat melt highland frost and break seasonal rain cycles—persist in defiant excess against nature, and Earth's protective mountain ridges tremble and collapse.",

    /* --- E. [SCHOLAR_VIEW — புலவர் பார்வை · யாப்பிலக்கணப் பின்னிணைப்பு] --- */
    scholarView: {
      sectionTitle: "புலவர் பார்வை · யாப்பிலக்கணப் பின்னிணைப்பு (Scholar View)",
      auditTitle: "Prosody & Structural Audit Checkpoints",
      meterAndSeerCount: {
        label: "Meter & Seer Count",
        detail:
          "Nerisai Asiriyappa — 4, 4, 4, 4, 3, 4 (23 seers total; Line 5 strictly Eetrayaladi Muchcheer)",
        status: "PASS"
      },
      classicalEnding: {
        label: "Classical Ending (ஏ)",
        detail:
          "Closes on 'சரியுமே' (Egara Eeru — evoking mountain slope failure & landslides; 100% distinct from all 20 prior endings P-01 through P-20)",
        status: "PASS"
      },
      pureIyarseerFootScan: {
        label: "Pure Iyarseer Foot Scan",
        lines: [
          "L1: தன்னலம் (கூவிளம்) | புகையொடு (கருவிளம்) | தணல்மிக (கருவிளம்) | எழுப்ப (புளிமா)",
          "L2: முன்பனி (கூவிளம்) | உருகிட (கருவிளம்) | மலைமுடி (கருவிளம்) | தகிக்கும் (புளிமா)",
          "L3: கூதிர் (தேமா) | யாமம் (தேமா) | குன்றகம் (கூவிளம்) | கனல (புளிமா)",
          "L4: மோதலில் (கூவிளம்) | முகிலொடு (கருவிளம்) | மழைமுறை (கருவிளம்) | பிறழ்ந்திடும் (கருவிளம்)",
          "L5: முரணொடு (கருவிளம்) | மனிதரும் (கருவிளம்) | மிகைசெயின் (கருவிளம்)",
          "L6: அரணெனும் (கருவிளம்) | சிலம்பகம் (கருவிளம்) | அதிர்வுறச் (கருவிளம்) | சரியுமே (கருவிளம்)"
        ],
        status: "PASS (23/23 pure 2-asai Iyarseers)"
      },
      asiriyathalai: {
        label: "Asiriyathalai (தளை)",
        detail:
          "17/17 internal bonds and 5/5 cross-line bonds (22/22 total) are pure Nerondra Asiriyathalai (மா + நேர்) or Niraiondra Asiriyathalai (விளம் + நிரை)",
        status: "PASS"
      },
      coupletRhyme: {
        label: "Couplet Rhyme (Edugai)",
        detail:
          "L1-L2: தன்னலம் / முன்பனி | L3-L4: கூதிர் / மோதலில் (வருக்க எதுகை) | L5-L6: முரணொடு / அரணெனும்",
        status: "PASS (Exact vowel-length & consonant match)"
      },
      alliteration: {
        label: "Alliteration (Monai)",
        detail:
          "L1: தன்னலம்/தணல்மிக | L2: முன்பனி/மலைமுடி | L3: கூதிர்/குன்றகம்/கனல (triple) | L4: மோதலில்/முகிலொடு/மழைமுறை (triple) | L5: முரணொடு/மனிதரும்/மிகைசெயின் (triple) | L6: அரணெனும்/அதிர்வுறச் & சிலம்பகம்/சரியுமே (double)",
        status: "PASS (All 6 lines)"
      },
      muthalPorulVerification: {
        label: "Muthal Porul Verification",
        land: "மலைமுடி, குன்றகம், சிலம்பகம் (Mountain Peaks, Deep Hill Interiors & Protective Ridges)",
        season: "கூதிர், முன்பனி (Cool Autumn & Early Winter Dew)",
        time: "யாமம் (Midnight)",
        behavioralOodal:
          "Expresses Friction & Estrangement purely through lived action (தன்னலம் புகையொடு தணல்மிக எழுப்ப, மோதலில் மழைமுறை பிறழ்ந்திடும், முரணொடு மனிதரும் மிகைசெயின்)",
        karupporulExclusion:
          "Kurinji's Karupporul elements (குறிஞ்சி, சந்தனம், அருவி, சுனை, புலி, யானை, கிளி, குறவர்) cleanly reserved for P-26",
        status: "PASS"
      }
    }
  },

  /* --------------------------------------------------------------------------
     POEM 22 — MULLAI (FORESTS & PASTORAL LANDS · MUTHAL PORUL · OODAL)
     -------------------------------------------------------------------------- */
  {
    /* --- A. [POEM_START] COMPLETE 9-FIELD CLASSIFICATION BLUEPRINT --- */
    poemBlueprint: {
      id: "P-22",
      poemNumber: "பாடல் 22 (Poem 22)",
      uripporul:
        "ஊடல் (Friction & Estrangement: Human Excess, Ecological Rift, Climate Feedback & Reckoning)",
      porulType: "முதற்பொருள் (Space & Time)",
      tinai: "முல்லை (Forests & Pastoral Lands)",
      nilam:
        "காடும் காடு சார்ந்த இடமும் — கானகம், வனவெளி, செம்புலம் (Forest Expanse, Woodland Tracts & Red Forest Earth)",
      perumpozhuthu: "கார் காலம் — கார்முகில், வளமழை (Monsoon / Rainy Season — ஆவணி, புரட்டாசி)",
      sirupozhuthu: "மாலை (Dusk / Evening — 6:00 PM to 10:00 PM)",
      stamp:
        "P-22 · ஊடல் (Friction & Estrangement: Human Excess, Ecological Rift, Climate Feedback & Reckoning) · முதற்பொருள் (Space & Time) · முல்லை (Forests & Pastoral Lands)"
    },

    /* --- B. QUICK-ACCESS ENGINE KEYS --- */
    id: "P-22",
    number: "22",
    poemNumberLabel: "பாடல் 22 (Poem 22)",
    tinaiKey: "mullai",
    tinaiTamil: "முல்லை",
    tinaiEng: "Mullai — Forests & Pastoral Lands",
    tinaiFull: "முல்லை (Forests & Pastoral Lands)",
    uripporul:
      "ஊடல் (Friction & Estrangement: Human Excess, Ecological Rift, Climate Feedback & Reckoning)",
    porul: "முதற்பொருள் (Space & Time)",
    stamp:
      "P-22 · ஊடல் (Friction & Estrangement: Human Excess, Ecological Rift, Climate Feedback & Reckoning) · முதற்பொருள் (Space & Time) · முல்லை (Forests & Pastoral Lands)",
    nilam:
      "காடும் காடு சார்ந்த இடமும் — கானகம், வனவெளி, செம்புலம் (Forest Expanse, Woodland Tracts & Red Forest Earth)",
    perumpozhuthu: "கார் காலம் — கார்முகில், வளமழை (Monsoon / Rainy Season — ஆவணி, புரட்டாசி)",
    sirupozhuthu: "மாலை (Dusk / Evening — 6:00 PM to 10:00 PM)",

    /* --- C. VISUAL ASSET PATH & CAPTION --- */
    image: "assets/images/intro-p22.jpg",
    imageCaption:
      "நிலம்: காடும் காடு சார்ந்த இடமும் (கானகம், வனவெளி, செம்புலம்) · பெரும்பொழுது: கார் காலம் (ஆவணி, புரட்டாசி) · சிறுபொழுது: மாலை (6:00 PM – 10:00 PM)",

    /* --- D. [READER_VIEW — வாசகர் பார்வை] --- */
    readerViewLabel: "வாசகர் பார்வை · Reader View",
    lines: [
      "கானகம் கணக்கறக் கனலெழ எரிக்க",
      "வானகம் வளமழை விலகியே மறுக்கும்",
      "வெம்மை மாலை கார்முகில் வறள",
      "செம்புலம் சுடர்மிகச் சிதைவுற வெதும்பிடும்",
      "பிணக்கொடு வனவெளி பிளந்திடின்",
      "இணக்கற இருநிலம் இறுகியே வெடிக்குமே."
    ],
    transliteration: [
      "Kāṉagam kaṇakkaṟak kaṉalezha erikka",
      "Vāṉagam vaḷamazhai vilagiyē maṟukkum",
      "Vemmai mālai kārmugil vaṟaḷa",
      "Sempulam suḍarmigac cidhaivuṟa vedhumbiḍum",
      "Piṇakkoḍu vaṉaveḷi piḷandhiḍiṉ",
      "Iṇakkaṟa irunilam iṟugiyē veḍikkumē."
    ],
    glossary: [
      { word: "கணக்கற", meaning: "அளவும் எல்லையும் இன்றி (Recklessly / Without Measure)" },
      { word: "கனலெழ எரிக்க", meaning: "காட்டுத்தீயும் வெப்பமும் கொழுந்துவிட்டெரியக் காட்டை அழிக்க (Burning and Clearing Woodlands Amid Raging Heat)" },
      { word: "விலகியே மறுக்கும்", meaning: "இயற்கைப் பிணக்கால் மழைமேகங்கள் விலகிச் சென்று மழையை மறுக்கும் (Turns Away in Estrangement and Withholds Rain)" },
      { word: "வெம்மை மாலை", meaning: "குளிர் இழந்து வெப்பம் கக்கும் முல்லை மாலைப் பொழுது (Feverish, Heat-Scorched Dusk)" },
      { word: "வெதும்பிடும்", meaning: "ஈரமிழந்து வெப்ப வேதனையால் வாடித் துடிக்கும் (Withers and Suffers in Feverish Agony)" },
      { word: "பிணக்கொடு", meaning: "இயற்கையோடு கொண்ட முரண்பட்ட பகையுணர்வோடு (With Adversarial Friction / Estrangement)" },
      { word: "இணக்கற", meaning: "வானுக்கும் மண்ணுக்குமான நல்லிணக்கம் முற்றிலும் அற்றுப்போக (Stripped of All Ecological Harmony)" },
      { word: "இருநிலம்", meaning: "பரந்த பெருநிலம் / பூமி (The Vast Living Earth)" },
      { word: "இறுகியே வெடிக்குமே", meaning: "உயிர்ப்பற்றுப் பாறைபோல் இறுகிப் பிளவுற்று வெடிக்கும் (Hardens Into Barren Crust and Cracks Wide Open)" }
    ],
    tamilExplanation:
      "முல்லை நிலத்துக் கானகத்தை (கானகம்) எவ்வித அளவும் எல்லையும் இன்றி (கணக்கற) வெப்பத் தணல் கொழுந்துவிட்டெரியுமாறு (கனலெழ) மனிதர்கள் அழித்து எரிக்கும்போது (எரிக்க), காட்டோடு உயிர்த்தொடர்பு கொண்ட வானமும் (வானகம்) அவ்வெல்லை மீறலால் பிணங்கி, வளம்தரும் மழையை விலக்கிக் கொண்டு பொழிய மறுத்துவிடுகிறது (வளமழை விலகியே மறுக்கும்). குளிரும் அமைதியும் நிறைந்திருக்க வேண்டிய முல்லை மாலைப் பொழுது (மாலை) வெப்பம் கக்கும் வெம்மை மாலையாக மாறி (வெம்மை மாலை), கார் காலத்து மழைமுகில்கள் நீரற்று வறண்டுபோக (கார்முகில் வறள), பசுமை பொதிய வேண்டிய செம்மண் நிலமான செம்புலம் (செம்புலம்) மிகுதியான சுடர்வெப்பத்தால் சிதைவுற்று வாடி வெதும்புகிறது (சுடர்மிகச் சிதைவுற வெதும்பிடும்). இவ்வாறு இயற்கையின் ஒழுங்கோடு பிணங்கிப் பகைகொண்டு (பிணக்கொடு) விரிந்த வனவெளியைப் பிளந்து அழித்துக்கொண்டே சென்றால் (வனவெளி பிளந்திடின்), வானுக்கும் காட்டுக்கும் இடையிலான இணக்கம் முற்றிலும் அற்றுப்போய் (இணக்கற), வளமான இப்பெருநிலமெல்லாம் ஈரமிழந்து பாறைபோல் இறுகி ஆழமாய் வெடித்துச் சிதறும் (இருநிலம் இறுகியே வெடிக்குமே).",
    englishExplanation:
      "When humanity recklessly burns and clears the forest expanse (Kaanagam Kanakkarak Kanalezha Erikka), the sky itself estranges itself in Oodal—pulling away nourishing rains and withholding its grace (Vaanagam Valamazhai Vilagiye Marukkum). As Mullai's once-cool dusk turns feverish (Vemmai Maalai) and monsoon clouds run barren (Kaarmugil Varala), the red woodland earth fractures under searing heat and suffers in dry agony (Sempulam Sudarmigac Sidhaivura Vedhumbidum). If humans persist in cleaving open the forest expanse in hostile friction (Pinakkodu Vanaveli Pilandhidin), stripped of all sky-to-soil harmony (Inakkara), the vast Earth hardens into lifeless crust and splits wide open (Irunilam Irugiye Vedikkume).",
    greenThinking:
      "Forests do not merely receive rain—forests summon rain. Through evapotranspiration (the \"biotic pump\"), intact woodlands breathe moisture upward into the sky (கானகம் <-> வானகம்), anchoring monsoon clouds and keeping evening temperatures cool. When reckless deforestation, slash-and-burn clearing, highway fragmentation, and carbon-heavy sprawl tear into forest cover (கானகம் கணக்கறக் கனலெழ எரிக்க), that ancient dialogue between land and sky breaks into Oodal. The atmosphere pushes back: monsoon corridors weaken or shift erratically (வளமழை விலகியே மறுக்கும்), dusk traps urban and wildfire heat (வெம்மை மாலை), and vital carbon sinks flip into carbon sources. Deprived of both canopy shade and seasonal rain, fertile red soil bakes hard, loses microbial life, and cracks into arid fissures (இருநிலம் இறுகியே வெடிக்குமே)—reminding us that a war against forests is a direct war against our own rain and climate stability.",
    quoteTamil:
      "கானகத்தைக் கணக்கற எரித்தால் வானகமும் வளமழையை மறுக்கும்; பிணக்கொடு வனவெளியைப் பிளந்தால் இணக்கற இருநிலம் இறுகியே வெடிக்கும்.",
    quoteEng:
      "Burn the forest without measure and the sky withholds its rain—cleave the woodlands in reckless friction, and stripped of harmony, the living Earth hardens and cracks wide open.",

    /* --- E. [SCHOLAR_VIEW — புலவர் பார்வை · யாப்பிலக்கணப் பின்னிணைப்பு] --- */
    scholarView: {
      sectionTitle: "புலவர் பார்வை · யாப்பிலக்கணப் பின்னிணைப்பு (Scholar View)",
      auditTitle: "Prosody & Structural Audit Checkpoints",
      meterAndSeerCount: {
        label: "Meter & Seer Count",
        detail:
          "Nerisai Asiriyappa — 4, 4, 4, 4, 3, 4 (23 seers total; Line 5 strictly Eetrayaladi Muchcheer)",
        status: "PASS"
      },
      classicalEnding: {
        label: "Classical Ending (ஏ)",
        detail:
          "Closes on 'வெடிக்குமே' (Egara Eeru — evoking crusted red earth cracking wide open under drought & severed monsoons; 100% distinct from all 21 prior endings P-01 through P-21)",
        status: "PASS"
      },
      pureIyarseerFootScan: {
        label: "Pure Iyarseer Foot Scan",
        lines: [
          "L1: கானகம் (கூவிளம்) | கணக்கறக் (கருவிளம்) | கனலெழ (கருவிளம்) | எரிக்க (புளிமா)",
          "L2: வானகம் (கூவிளம்) | வளமழை (கருவிளம்) | விலகியே (கருவிளம்) | மறுக்கும் (புளிமா)",
          "L3: வெம்மை (தேமா) | மாலை (தேமா) | கார்முகில் (கூவிளம்) | வறள (புளிமா)",
          "L4: செம்புலம் (கூவிளம்) | சுடர்மிகச் (கருவிளம்) | சிதைவுற (கருவிளம்) | வெதும்பிடும் (கருவிளம்)",
          "L5: பிணக்கொடு (கருவிளம்) | வனவெளி (கருவிளம்) | பிளந்திடின் (கருவிளம்)",
          "L6: இணக்கற (கருவிளம்) | இருநிலம் (கருவிளம்) | இறுகியே (கருவிளம்) | வெடிக்குமே (கருவிளம்)"
        ],
        status: "PASS (23/23 pure 2-asai Iyarseers)"
      },
      asiriyathalai: {
        label: "Asiriyathalai (தளை)",
        detail:
          "17/17 internal bonds and 5/5 cross-line bonds (22/22 total) are pure Nerondra Asiriyathalai (மா + நேர்) or Niraiondra Asiriyathalai (விளம் + நிரை)",
        status: "PASS"
      },
      coupletRhyme: {
        label: "Couplet Rhyme (Edugai)",
        detail:
          "L1-L2: கானகம் / வானகம் | L3-L4: வெம்மை / செம்புலம் | L5-L6: பிணக்கொடு / இணக்கற",
        status: "PASS (Exact vowel-length & consonant match)"
      },
      alliteration: {
        label: "Alliteration (Monai)",
        detail:
          "L1: கானகம்/கணக்கறக்/கனலெழ (triple) | L2: வானகம்/வளமழை/விலகியே (triple) | L3: வெம்மை/வறள | L4: செம்புலம்/சுடர்மிகச்/சிதைவுற (triple) | L5: பிணக்கொடு/பிளந்திடின் | L6: இணக்கற/இருநிலம்/இறுகியே (triple)",
        status: "PASS (All 6 lines)"
      },
      muthalPorulVerification: {
        label: "Muthal Porul Verification",
        land: "கானகம், வனவெளி, செம்புலம் (Forest Expanse, Woodland Tracts & Red Forest Earth)",
        season: "கார்முகில், வளமழை (Monsoon / Rainy Season)",
        time: "மாலை (Dusk / Evening)",
        behavioralOodal:
          "Expresses Friction & Estrangement purely through lived action (கணக்கறக் கனலெழ எரிக்க, வளமழை விலகியே மறுக்கும், பிணக்கொடு வனவெளி பிளந்திடின்)",
        karupporulExclusion:
          "Mullai's Karupporul elements (கொன்றை, காயா, முல்லை, மான், முயல், மயில், ஆயர், இடையர், வரகு, சாமை, காட்டாறு) cleanly reserved for P-27",
        status: "PASS"
      }
    }
  },

  /* --------------------------------------------------------------------------
     POEM 23 — MARUTHAM (FERTILE AGRICULTURAL PLAINS · MUTHAL PORUL · OODAL)
     -------------------------------------------------------------------------- */
  {
    /* --- A. [POEM_START] COMPLETE 9-FIELD CLASSIFICATION BLUEPRINT --- */
    poemBlueprint: {
      id: "P-23",
      poemNumber: "பாடல் 23 (Poem 23)",
      uripporul:
        "ஊடல் (Friction & Estrangement: Human Excess, Ecological Rift, Climate Feedback & Reckoning)",
      porulType: "முதற்பொருள் (Space & Time)",
      tinai: "மருதம் (Fertile Agricultural Plains)",
      nilam:
        "வயலும் வயல் சார்ந்த இடமும் — வண்டல், நன்செய், நீர்நிலை, மலிவயல், சமவெளி (Alluvial Silt, Wet-Cultivated Plains, Freshwater Basins & Brimming Valleys)",
      perumpozhuthu: "ஆறு பெரும்பொழுதுகளும் — அறுவகைப் பருவமும் (All Six Seasons of the Year)",
      sirupozhuthu: "வைகறை (Dawn — 2:00 AM to 6:00 AM)",
      stamp:
        "P-23 · ஊடல் (Friction & Estrangement: Human Excess, Ecological Rift, Climate Feedback & Reckoning) · முதற்பொருள் (Space & Time) · மருதம் (Fertile Agricultural Plains)"
    },

    /* --- B. QUICK-ACCESS ENGINE KEYS --- */
    id: "P-23",
    number: "23",
    poemNumberLabel: "பாடல் 23 (Poem 23)",
    tinaiKey: "marutham",
    tinaiTamil: "மருதம்",
    tinaiEng: "Marutham — Fertile Agricultural Plains",
    tinaiFull: "மருதம் (Fertile Agricultural Plains)",
    uripporul:
      "ஊடல் (Friction & Estrangement: Human Excess, Ecological Rift, Climate Feedback & Reckoning)",
    porul: "முதற்பொருள் (Space & Time)",
    stamp:
      "P-23 · ஊடல் (Friction & Estrangement: Human Excess, Ecological Rift, Climate Feedback & Reckoning) · முதற்பொருள் (Space & Time) · மருதம் (Fertile Agricultural Plains)",
    nilam:
      "வயலும் வயல் சார்ந்த இடமும் — வண்டல், நன்செய், நீர்நிலை, மலிவயல், சமவெளி (Alluvial Silt, Wet-Cultivated Plains, Freshwater Basins & Brimming Valleys)",
    perumpozhuthu: "ஆறு பெரும்பொழுதுகளும் — அறுவகைப் பருவமும் (All Six Seasons of the Year)",
    sirupozhuthu: "வைகறை (Dawn — 2:00 AM to 6:00 AM)",

    /* --- C. VISUAL ASSET PATH & CAPTION --- */
    image: "assets/images/intro-p23.jpg",
    imageCaption:
      "நிலம்: வயலும் வயல் சார்ந்த இடமும் (வண்டல், நன்செய், நீர்நிலை, மலிவயல், சமவெளி) · பெரும்பொழுது: ஆறு பெரும்பொழுதுகளும் · சிறுபொழுது: வைகறை (2:00 AM – 6:00 AM)",

    /* --- D. [READER_VIEW — வாசகர் பார்வை] --- */
    readerViewLabel: "வாசகர் பார்வை · Reader View",
    lines: [
      "வஞ்சம் வண்டல் வைகறை சிதைக்க",
      "நஞ்சம் நன்செய் நீர்நிலை கலக்கும்",
      "ஆணவம் அறுவகைப் பருவமும் பிணங்க",
      "மாணுறு மலிவயல் மலடுற நலிந்திடும்",
      "கழிவொடு சமவெளி கெடுத்திடின்",
      "அழிவுற அமுதெனும் அருவளம் கசக்குமே."
    ],
    transliteration: [
      "Vañjam vaṇḍal vaigaṟai sidhaikka",
      "Nañjam naṉsey nīrnilai kalakkum",
      "Āṇavam aṟuvagaip paruvamum piṇaṅga",
      "Māṇuṟu malivayal malaḍuṟa nalindhiḍum",
      "Kazhivoḍu samaveḷi keḍutthiḍiṉ",
      "Azhivuṟa amudheṉum aruvaḷam kasakkumē."
    ],
    glossary: [
      { word: "வஞ்சம்", meaning: "இயற்கை நம்பிக்கையைச் சிதைக்கும் சுயநல வஞ்சனை (Deceitful Greed / Betrayal of Ecological Trust)" },
      { word: "நஞ்சம்", meaning: "வேதி நச்சும் தொழில்துறை நச்சுப்பொருளும் (Toxic Chemical Poisons)" },
      { word: "நன்செய்", meaning: "வளமான நீர்ப்பாசன வயல்வெளி (Fertile Wet-Cultivated Plains)" },
      { word: "ஆணவம்", meaning: "வளம் மிகுந்ததால் பிறக்கும் மனித இறுமாப்பு (Hubris Born of Abundance)" },
      { word: "பிணங்க", meaning: "இணக்கம் அறுந்து ஊடலில் முரண்பட (To Fall Into Quarrel and Discord)" },
      { word: "மாணுறு மலிவயல்", meaning: "மாட்சிமை மிக்க செழிப்பு நிறைந்த வயல்கள் (Glorious, Brimming Farmlands)" },
      { word: "மலடுற நலிந்திடும்", meaning: "விளைச்சல் திறனிழந்து மலடாகி வாடித் தளரும் (Turns Sterile and Wastes Away)" },
      { word: "கழிவொடு", meaning: "நச்சுக்கழிவுகளும் மாசுகளும் சேர்ந்து (With Toxic Waste and Effluents)" },
      { word: "அமுதெனும் அருவளம் கசக்குமே", meaning: "உயிர் காக்கும் அமுதம் போன்ற அரிய உணவும் நீரும் கசப்பாக மாறிவிடும் (Even Nectar-Like Sustenance Turns Bitter)" }
    ],
    tamilExplanation:
      "வளமான மருத நிலத்தின் மீதான நம்பிக்கையைச் சிதைக்கும் மனித வஞ்சமும் பேராசையும் (வஞ்சம்) செழிப்பான வண்டல் மண்ணையும் (வண்டல்) தூய வைகறைப் பொழுதையும் (வைகறை) மாசுபடுத்திச் சிதைக்கும்போது (சிதைக்க), கட்டற்றுக் கொட்டப்படும் வேதி நச்சுப்பொருட்கள் (நஞ்சம்) வளமான நன்செய் நிலங்களையும் நன்னீர் நிலைகளையும் (நன்செய் நீர்நிலை) முற்றிலும் கலங்கச் செய்கின்றன (கலக்கும்). வளம் தரும் இயற்கையை அடக்கி ஆளத் துடிக்கும் மனித ஆணவத்தால் (ஆணவம்), ஆண்டெலாம் சீராக நிகழ வேண்டிய ஆறு பெரும்பொழுதுகளும் (அறுவகைப் பருவமும்) இயல்பு பிறழ்ந்து பிணக்கத்தில் முரண்பட (பிணங்க), மாட்சிமை மிக்க செழிப்பு நிறைந்த வயல்வெளிகள் (மாணுறு மலிவயல்) மண்ணின் உயிர்ப்பு அற்று மலடாகி வாடி நலிந்துபோகின்றன (மலடுற நலிந்திடும்). இவ்வாறு நச்சுக்கழிவுகளைக் கொட்டி (கழிவொடு) உணவளிக்கும் சமவெளியை நாமே கெடுத்துக்கொண்டே இருந்தால் (சமவெளி கெடுத்திடின்), அழிவு சூழ்ந்து (அழிவுற), உயிர்களை வாழவைக்கும் அமுதம் போன்ற மருதத்தின் அரிய உணவும் நீருமே நமக்குக் கசப்பாக மாறிவிடும் (அமுதெனும் அருவளம் கசக்குமே).",
    englishExplanation:
      "When deceitful human greed (Vanjam) corrupts fertile alluvial silt (Vandal) and pure dawn air (Vaikarai Sidhaikka), toxic chemical poisons (Nanjam) foul wet-cultivated farmlands (Nansey) and freshwater reservoirs (Neernilai Kalakkum). Provoked by human hubris (Aanavam) into discord, all six year-round seasons (Aruvagaip Paruvamum) fall into quarrel and estrangement (Pinanga), causing glorious, brimming farmlands (Maanuru Malivayal) to turn sterile (Maladura) and waste away (Nalindhidum). If humanity persists in ruining the fertile plains with toxic waste (Kazhivodu Samaveli Kedutthidin), ruin takes hold (Azhivura), and even the nectar-like precious sustenance of the Earth (Amudhenum Aruvalam) turns bitter (Kasakkume).",
    greenThinking:
      "In classical Tolkappiyam, Marutham is the original home of Oodal—because surplus breeds arrogance and carelessness toward what sustains us. Modern agricultural plains enact that exact tragedy on a planetary scale. Intoxicated by short-term yields and urban expansion (ஆணவம்), we drench living alluvial silt (வண்டல்) in synthetic pesticides and excess fertilizers (நஞ்சம்), dump untreated industrial and municipal effluents (கழிவொடு) into freshwater basins (நீர்நிலை), pave over floodplains, and choke crisp dawn skies (வைகறை) with smog and crop-residue smoke. In response, the plains push back: all six seasonal windows grow erratic (அறுவகைப் பருவமும் பிணங்க), fertile topsoil loses its microbiome and turns sterile (மலடுற நலிந்திடும்), and groundwater absorbs heavy metals and microplastics. When humanity wages an arrogant quarrel against its own food bowl, nature's sweetest gift—clean water and pure nourishment—literally turns bitter and toxic on our own tongues (அமுதெனும் அருவளம் கசக்குமே).",
    quoteTamil:
      "வஞ்சமும் நஞ்சமும் வண்டலையும் நீர்நிலையையும் கலக்கி ஆணவம் அறுபருவத்தையும் பிணங்க வைத்தால், அமுதெனும் சமவெளி வளமே அழிவுறக் கசக்கும்.",
    quoteEng:
      "When greed and toxins foul alluvial silt and freshwater while hubris sets all six seasons at odds, even Earth's nectar-like sustenance turns bitter.",

    /* --- E. [SCHOLAR_VIEW — புலவர் பார்வை · யாப்பிலக்கணப் பின்னிணைப்பு] --- */
    scholarView: {
      sectionTitle: "புலவர் பார்வை · யாப்பிலக்கணப் பின்னிணைப்பு (Scholar View)",
      auditTitle: "Prosody & Structural Audit Checkpoints",
      meterAndSeerCount: {
        label: "Meter & Seer Count",
        detail:
          "Nerisai Asiriyappa — 4, 4, 4, 4, 3, 4 (23 seers total; Line 5 strictly Eetrayaladi Muchcheer)",
        status: "PASS"
      },
      classicalEnding: {
        label: "Classical Ending (ஏ)",
        detail:
          "Closes on 'கசக்குமே' (Egara Eeru — piercing contrast against 'அமுதெனும் அருவளம்', evoking poisoned food & fouled sweet water; 100% distinct from all 22 prior endings P-01 through P-22)",
        status: "PASS"
      },
      pureIyarseerFootScan: {
        label: "Pure Iyarseer Foot Scan",
        lines: [
          "L1: வஞ்சம் (தேமா) | வண்டல் (தேமா) | வைகறை (கூவிளம்) | சிதைக்க (புளிமா)",
          "L2: நஞ்சம் (தேமா) | நன்செய் (தேமா) | நீர்நிலை (கூவிளம்) | கலக்கும் (புளிமா)",
          "L3: ஆணவம் (கூவிளம்) | அறுவகைப் (கருவிளம்) | பருவமும் (கருவிளம்) | பிணங்க (புளிமா)",
          "L4: மாணுறு (கூவிளம்) | மலிவயல் (கருவிளம்) | மலடுற (கருவிளம்) | நலிந்திடும் (கருவிளம்)",
          "L5: கழிவொடு (கருவிளம்) | சமவெளி (கருவிளம்) | கெடுத்திடின் (கருவிளம்)",
          "L6: அழிவுற (கருவிளம்) | அமுதெனும் (கருவிளம்) | அருவளம் (கருவிளம்) | கசக்குமே (கருவிளம்)"
        ],
        status: "PASS (23/23 pure 2-asai Iyarseers)"
      },
      asiriyathalai: {
        label: "Asiriyathalai (தளை)",
        detail:
          "17/17 internal bonds and 5/5 cross-line bonds (22/22 total) are pure Nerondra Asiriyathalai (மா + நேர்) or Niraiondra Asiriyathalai (விளம் + நிரை)",
        status: "PASS"
      },
      coupletRhyme: {
        label: "Couplet Rhyme (Edugai)",
        detail:
          "L1-L2: வஞ்சம் / நஞ்சம் | L3-L4: ஆணவம் / மாணுறு (வருக்க எதுகை) | L5-L6: கழிவொடு / அழிவுற",
        status: "PASS (Exact vowel-length & consonant match)"
      },
      alliteration: {
        label: "Alliteration (Monai)",
        detail:
          "L1: வஞ்சம்/வண்டல்/வைகறை (triple) | L2: நஞ்சம்/நன்செய்/நீர்நிலை (triple) | L3: ஆணவம்/அறுவகைப் & பருவமும்/பிணங்க (double) | L4: மாணுறு/மலிவயல்/மலடுற (triple) | L5: கழிவொடு/கெடுத்திடின் | L6: அழிவுற/அமுதெனும்/அருவளம் (triple)",
        status: "PASS (All 6 lines)"
      },
      muthalPorulVerification: {
        label: "Muthal Porul Verification",
        land: "வண்டல், நன்செய், நீர்நிலை, மலிவயல், சமவெளி (Alluvial Silt, Wet-Cultivated Plains, Freshwater Basins & Brimming Valleys)",
        season: "அறுவகைப் பருவமும் (All Six Seasons)",
        time: "வைகறை (Dawn)",
        behavioralOodal:
          "Expresses Friction & Estrangement purely through lived action (வஞ்சம் சிதைக்க, நஞ்சம் கலக்கும், ஆணவம் பிணங்க, கழிவொடு கெடுத்திடின்)",
        karupporulExclusion:
          "Marutham's Karupporul elements (மருதம், காஞ்சி, வஞ்சி, தாமரை, குவளை, எருமை, நீர்நாய், நாரை, அன்னம், உழவர், செந்நெல்) cleanly reserved for P-28",
        status: "PASS"
      }
    }
  },

/* --------------------------------------------------------------------------
     POEM 24 — NEITHAL (SEASHORE & COASTAL REGION · MUTHAL PORUL · OODAL)
     -------------------------------------------------------------------------- */
  {
    /* --- A. [POEM_START] COMPLETE 9-FIELD CLASSIFICATION BLUEPRINT --- */
    poemBlueprint: {
      id: "P-24",
      poemNumber: "பாடல் 24 (Poem 24)",
      uripporul:
        "ஊடல் (Friction & Estrangement: Human Excess, Ecological Rift, Climate Feedback & Reckoning)",
      porulType: "முதற்பொருள் (Space & Time)",
      tinai: "நெய்தல் (Seashore & Coastal Region)",
      nilam:
        "கடலும் கடல் சார்ந்த இடமும் — கடலடி, விரிதிரை, புணரி, மணற்கரை (Deep Ocean Reservoir, Vast Surging Sea & Sandy Coastline)",
      perumpozhuthu: "ஆறு பெரும்பொழுதுகளும் — பற்பல பருவமும் (All Six Seasons of the Year)",
      sirupozhuthu: "எற்பாடு — எற்படு பொழுதினில் (Late Afternoon / Sunset — 2:00 PM to 6:00 PM)",
      stamp:
        "P-24 · ஊடல் (Friction & Estrangement: Human Excess, Ecological Rift, Climate Feedback & Reckoning) · முதற்பொருள் (Space & Time) · நெய்தல் (Seashore & Coastal Region)"
    },

    /* --- B. QUICK-ACCESS ENGINE KEYS --- */
    id: "P-24",
    number: "24",
    poemNumberLabel: "பாடல் 24 (Poem 24)",
    tinaiKey: "neithal",
    tinaiTamil: "நெய்தல்",
    tinaiEng: "Neithal — Seashore & Coastal Region",
    tinaiFull: "நெய்தல் (Seashore & Coastal Region)",
    uripporul:
      "ஊடல் (Friction & Estrangement: Human Excess, Ecological Rift, Climate Feedback & Reckoning)",
    porul: "முதற்பொருள் (Space & Time)",
    stamp:
      "P-24 · ஊடல் (Friction & Estrangement: Human Excess, Ecological Rift, Climate Feedback & Reckoning) · முதற்பொருள் (Space & Time) · நெய்தல் (Seashore & Coastal Region)",
    nilam:
      "கடலும் கடல் சார்ந்த இடமும் — கடலடி, விரிதிரை, புணரி, மணற்கரை (Deep Ocean Reservoir, Vast Surging Sea & Sandy Coastline)",
    perumpozhuthu: "ஆறு பெரும்பொழுதுகளும் — பற்பல பருவமும் (All Six Seasons of the Year)",
    sirupozhuthu: "எற்பாடு — எற்படு பொழுதினில் (Late Afternoon / Sunset — 2:00 PM to 6:00 PM)",

    /* --- C. VISUAL ASSET PATH & CAPTION --- */
    image: "assets/images/intro-p24.jpg",
    imageCaption:
      "நிலம்: கடலும் கடல் சார்ந்த இடமும் (கடலடி, விரிதிரை, புணரி, மணற்கரை) · பெரும்பொழுது: ஆறு பெரும்பொழுதுகளும் · சிறுபொழுது: எற்பாடு (2:00 PM – 6:00 PM)",

    /* --- D. [READER_VIEW — வாசகர் பார்வை] --- */
    readerViewLabel: "வாசகர் பார்வை · Reader View",
    lines: [
      "கரிப்புகை கனல்மிகக் கடலடி நிறைத்திட",
      "விரிதிரை வெகுண்டெழ விசைமிகக் குமுறும்",
      "எற்படு பொழுதினில் எழுபுயல் சுழல",
      "பற்பல பருவமும் புணரியும் உயரும்",
      "கோளகம் மனிதரும் குலைக்கின்",
      "மீளற மணற்கரை உயிர்க்குலம் விழுங்குமே."
    ],
    transliteration: [
      "Karippugai kaṉalmigak kaḍalaḍi niṟaitthiḍa",
      "Viridhirai veguṇḍezha visaimigak kumuṟum",
      "Eṟpaḍu pozhudhiṉil ezhupuyal suzhala",
      "Paṟpala paruvamum puṇariyum uyarum",
      "Kōḷagam maṉidharum kulaikkiṉ",
      "Mīḷaṟa maṇaṟkarai uyirkkulam vizhuṅgumē."
    ],
    glossary: [
      { word: "கரிப்புகை", meaning: "எரிபொருள் எரிப்பால் எழும் கரிமப் புகை (Carbon Smoke / Greenhouse Emissions)" },
      {
        word: "கடலடி நிறைத்திட",
        meaning: "உலகின் வெப்பமும் கரிமமும் சேமிக்கும் கடலின் ஆழ்கருவூலம் நிரம்பி வழிய (Filling the Deep Ocean Reservoir Beyond Its Carrying Capacity)"
      },
      { word: "விரிதிரை", meaning: "பரந்து விரிந்த கடலலைப் பரப்பு (Vast Expanse of Ocean Waves)" },
      { word: "வெகுண்டெழ", meaning: "இயற்கைப் பிணக்கால் சினங்கொண்டு பொங்கியெழ (Rising in Wrathful Recoil / Ecological Oodal)" },
      { word: "விசைமிகக் குமுறும்", meaning: "பேராற்றலோடு ஆழத்திலிருந்து சீறிக் குமுறும் (Seethes and Roars From the Deep With Surging Force)" },
      { word: "எழுபுயல் சுழல", meaning: "கடும் சூறாவளிப் புயல்கள் உருவாகிச் சுழன்றடிக்க (Severe Cyclonic Storms Rising and Whirling)" },
      { word: "புணரியும் உயரும்", meaning: "கடல்நீர் மட்டம் எல்லை மீறி உயரும் (The Ocean Level Swells and Rises)" },
      { word: "கோளகம்", meaning: "உயிர்கள் வாழும் புவிக்கோள வீடு (The Planetary Biosphere / Living Globe)" },
      {
        word: "மீளற விழுங்குமே",
        meaning: "மீண்டும் மீட்க இயலாதபடி முற்றிலும் விழுங்கி அழிக்கும் (Irreversibly Swallows Whole Beyond Recovery)"
      }
    ],
    tamilExplanation:
      "மனிதச் செயல்களால் எழும் கரிப்புகையும் (கரிப்புகை) கட்டுப்பாடற்ற வெப்பத் தணலும் (கனல்மிக) புவியின் மிகப்பெரிய வெப்ப-கரிமச் சேமிப்புக் கருவூலமான கடலின் ஆழத்தை அளவுக்கு மீறி நிரப்பும்போது (கடலடி நிறைத்திட), இதுவரை அமைதியாகச் சுமை தாங்கிய பரந்த கடற்பரப்பு (விரிதிரை) அவ்வெல்லை மீறலால் பிணங்கிச் சினங்கொண்டெழுந்து (வெகுண்டெழ) பேராற்றலோடு ஆழத்திலிருந்து குமுறத் தொடங்குகிறது (விசைமிகக் குமுறும்). கதிரவன் சாயும் நெய்தலின் எற்படு பொழுதினில் (எற்படு பொழுதினில்) ஆற்றல் மிகுந்த கடும் புயல்கள் எழுந்து சுழன்றடிக்க (எழுபுயல் சுழல), ஆண்டின் அனைத்துப் பருவகாலங்களிலும் (பற்பல பருவமும்) வெப்பத்தால் விரிவடைந்து கடலின் நீர்மட்டம் தொடர்ந்து உயர்ந்துகொண்டே செல்கிறது (புணரியும் உயரும்). இவ்வாறு மனிதர்கள் இப்புவிக்கோளத்தின் சமநிலையைத் தொடர்ந்து குலைத்துக்கொண்டே சென்றால் (கோளகம் மனிதரும் குலைக்கின்), மீண்டும் பழைய நிலைக்குத் திரும்ப இயலாத மீளா அழிவாக (மீளற), பொங்கி வரும் கடலே கடற்கரை மணற்பரப்பையும் கடல்சார் பல்லுயிர்க்குலத்தையும் முற்றிலும் விழுங்கிவிடும் (மணற்கரை உயிர்க்குலம் விழுங்குமே).",
    englishExplanation:
      "As carbon-smoke (Karippugai) and intense heat (Kanalmiga) flood the deep ocean reservoir (Kadaladi Niraitthida) beyond what it can bear, the vast expanse of ocean waves (Viridhirai) rises in wrathful Oodal (Vegundezha) and seethes from the depths with surging force (Visaimigak Kumurum). Across Neithal's afternoon sunset hour (Erpadu Pozhudhinil), severe cyclonic storms rise and whirl (Ezhupuyal Suzhala), while through every season of the year (Parpala Paruvamum) the warming sea swells and rises (Punariyum Uyarum). If humanity persists in shattering the equilibrium of our planetary home (Kolagam Manidharum Kulaikkin), the enraged ocean delivers an irreversible reckoning (Meelara)—swallowing sandy coastlines and marine biodiversity whole (Manarkarai Uyirkkulam Vizhungume).",
    greenThinking:
      "The world's oceans are Earth's silent shield—absorbing over 90% of excess human-generated heat and roughly a quarter of global carbon emissions (கரிப்புகை கனல்மிகக் கடலடி நிறைத்திட). Yet even Earth's largest carbon and thermal reservoir has breaking points. When fossil-fuel combustion pushes ocean heat and acidification past natural limits, the sea turns from patient buffer into fierce Oodal (விரிதிரை வெகுண்டெழ விசைமிகக் குமுறும்). Superheated surface waters fuel rapidly intensifying cyclonic storms (எழுபுயல் சுழல), thermal expansion and melting ice drive relentless sea-level rise across all six seasons (பற்பல பருவமும் புணரியும் உயரும்), and marine heatwaves and acidifying waters trigger cascading biodiversity collapse across reefs and pelagic ecosystems. Worst of all, deep-ocean warming, polar ice-sheet melt, and sea-level rise operate on centuries-long inertia—meaning once humanity shatters this planetary threshold (கோளகம் மனிதரும் குலைக்கின்), coastlines and marine life face irreversible loss (மீளற மணற்கரை உயிர்க்குலம் விழுங்குமே).",
    quoteTamil:
      "கரிப்புகையும் கனலும் கடலடியை நிறைத்தால் விரிதிரை வெகுண்டு புயலாய்ச் சுழன்று உயரும்; மனிதர் கோளகத்தைக் குலைத்தால் கடலே மீளறக் கரையையும் உயிர்க்குலத்தையும் விழுங்கும்.",
    quoteEng:
      "Overload the ocean's deep reservoir with carbon-smoke and heat, and it recoils in cyclones and rising seas—shatter the planetary balance, and the sea irreversibly swallows both coast and living biodiversity.",

    /* --- E. [SCHOLAR_VIEW — புலவர் பார்வை · யாப்பிலக்கணப் பின்னிணைப்பு] --- */
    scholarView: {
      sectionTitle: "புலவர் பார்வை · யாப்பிலக்கணப் பின்னிணைப்பு (Scholar View)",
      auditTitle: "Prosody & Structural Audit Checkpoints",
      meterAndSeerCount: {
        label: "Meter & Seer Count",
        detail:
          "Nerisai Asiriyappa — 4, 4, 4, 4, 3, 4 (23 seers total; Line 5 strictly Eetrayaladi Muchcheer)",
        status: "PASS"
      },
      classicalEnding: {
        label: "Classical Ending (ஏ)",
        detail:
          "Closes on 'விழுங்குமே' (Egara Eeru — visceral oceanic verdict evoking rising seas irreversibly swallowing coasts and marine life; 100% distinct from all 23 prior endings P-01 through P-23)",
        status: "PASS"
      },
      pureIyarseerFootScan: {
        label: "Pure Iyarseer Foot Scan",
        lines: [
          "L1: கரிப்புகை (கருவிளம்) | கனல்மிகக் (கருவிளம்) | கடலடி (கருவிளம்) | நிறைத்திட (கருவிளம்)",
          "L2: விரிதிரை (கருவிளம்) | வெகுண்டெழ (கருவிளம்) | விசைமிகக் (கருவிளம்) | குமுறும் (புளிமா)",
          "L3: எற்படு (கூவிளம்) | பொழுதினில் (கருவிளம்) | எழுபுயல் (கருவிளம்) | சுழல (புளிமா)",
          "L4: பற்பல (கூவிளம்) | பருவமும் (கருவிளம்) | புணரியும் (கருவிளம்) | உயரும் (புளிமா)",
          "L5: கோளகம் (கூவிளம்) | மனிதரும் (கருவிளம்) | குலைக்கின் (புளிமா)",
          "L6: மீளற (கூவிளம்) | மணற்கரை (கருவிளம்) | உயிர்க்குலம் (கருவிளம்) | விழுங்குமே (கருவிளம்)"
        ],
        status: "PASS (23/23 pure 2-asai Iyarseers)"
      },
      asiriyathalai: {
        label: "Asiriyathalai (தளை)",
        detail:
          "17/17 internal bonds and 5/5 cross-line bonds (22/22 total) are pure Nerondra Asiriyathalai (மா + நேர்) or Niraiondra Asiriyathalai (விளம் + நிரை)",
        status: "PASS"
      },
      coupletRhyme: {
        label: "Couplet Rhyme (Edugai)",
        detail:
          "L1-L2: கரிப்புகை / விரிதிரை | L3-L4: எற்படு / பற்பல | L5-L6: கோளகம் / மீளற",
        status: "PASS (Exact vowel-length & consonant match)"
      },
      alliteration: {
        label: "Alliteration (Monai)",
        detail:
          "L1: கரிப்புகை/கனல்மிகக்/கடலடி (triple) | L2: விரிதிரை/வெகுண்டெழ/விசைமிகக் (triple) | L3: எற்படு/எழுபுயல் | L4: பற்பல/பருவமும்/புணரியும் (triple) | L5: கோளகம்/குலைக்கின் | L6: மீளற/மணற்கரை",
        status: "PASS (All 6 lines)"
      },
      muthalPorulVerification: {
        label: "Muthal Porul Verification",
        land: "கடலடி, விரிதிரை, புணரி, மணற்கரை (Deep Ocean Reservoir, Vast Surging Sea & Sandy Coastline)",
        season: "பற்பல பருவமும் (All Six Seasons)",
        time: "எற்படு பொழுதினில் (Late Afternoon / Sunset)",
        behavioralOodal:
          "Expresses Friction & Estrangement purely through lived action (கரிப்புகை கனல்மிகக் கடலடி நிறைத்திட, விரிதிரை வெகுண்டெழ விசைமிகக் குமுறும், கோளகம் மனிதரும் குலைக்கின்)",
        karupporulExclusion:
          "Neithal's Karupporul elements (கண்டல், புன்னை, ஞாழல், தாழை, நெய்தல், சுறா, முதலை, அன்றில், பரதவர், மீன், அளம்) cleanly reserved for P-29",
        status: "PASS"
      }
    }
  },

  /* --------------------------------------------------------------------------
     POEM 25 — PALAI (ARID & PARCHED WASTELAND · MUTHAL PORUL · OODAL)
     -------------------------------------------------------------------------- */
  {
    /* --- A. [POEM_START] COMPLETE 9-FIELD CLASSIFICATION BLUEPRINT --- */
    poemBlueprint: {
      id: "P-25",
      poemNumber: "பாடல் 25 (Poem 25)",
      uripporul:
        "ஊடல் (Friction & Estrangement: Human Excess, Ecological Rift, Climate Feedback & Reckoning)",
      porulType: "முதற்பொருள் (Space & Time)",
      tinai: "பாலை (Arid & Parched Wasteland)",
      nilam:
        "சுரமும் சுரம் சார்ந்த இடமும் — நெடுஞ்சுரம், வெஞ்சுரம் (Pre-Existing Geographical Desert Advancing Outward to Overtake Mountains & Forests)",
      perumpozhuthu:
        "வேனில் (இளவேனில், முதுவேனில்), பின்பனி (Scorching Summer & Retreating Late Winter Dew)",
      sirupozhuthu: "நண்பகல் (Midday — 10:00 AM to 2:00 PM)",
      stamp:
        "P-25 · ஊடல் (Friction & Estrangement: Human Excess, Ecological Rift, Climate Feedback & Reckoning) · முதற்பொருள் (Space & Time) · பாலை (Arid & Parched Wasteland)"
    },

    /* --- B. QUICK-ACCESS ENGINE KEYS --- */
    id: "P-25",
    number: "25",
    poemNumberLabel: "பாடல் 25 (Poem 25)",
    tinaiKey: "palai",
    tinaiTamil: "பாலை",
    tinaiEng: "Palai — Arid & Parched Wasteland",
    tinaiFull: "பாலை (Arid & Parched Wasteland)",
    uripporul:
      "ஊடல் (Friction & Estrangement: Human Excess, Ecological Rift, Climate Feedback & Reckoning)",
    porul: "முதற்பொருள் (Space & Time)",
    stamp:
      "P-25 · ஊடல் (Friction & Estrangement: Human Excess, Ecological Rift, Climate Feedback & Reckoning) · முதற்பொருள் (Space & Time) · பாலை (Arid & Parched Wasteland)",
    nilam:
      "சுரமும் சுரம் சார்ந்த இடமும் — நெடுஞ்சுரம், வெஞ்சுரம் (Pre-Existing Geographical Desert Advancing Outward to Overtake Mountains & Forests)",
    perumpozhuthu:
      "வேனில் (இளவேனில், முதுவேனில்), பின்பனி (Scorching Summer & Retreating Late Winter Dew)",
    sirupozhuthu: "நண்பகல் (Midday — 10:00 AM to 2:00 PM)",

    /* --- C. VISUAL ASSET PATH & CAPTION --- */
    image: "assets/images/intro-p25.jpg",
    imageCaption:
      "நிலம்: சுரமும் சுரம் சார்ந்த இடமும் (நெடுஞ்சுரம், வெஞ்சுரம்) · பெரும்பொழுது: வேனில் (இளவேனில், முதுவேனில்), பின்பனி · சிறுபொழுது: நண்பகல் (10:00 AM – 2:00 PM)",

    /* --- D. [READER_VIEW — வாசகர் பார்வை] --- */
    readerViewLabel: "வாசகர் பார்வை · Reader View",
    lines: [
      "கொடுவளி கொதிப்புற வளமெலாம் கறந்திட",
      "நெடுஞ்சுரம் நகரப் பின்பனி பிரிந்திடும்",
      "மலைவனம் வறள நண்பகல் மிகைத்திட",
      "நிலைகெடப் பருவம் வேனில் நீளும்",
      "வெஞ்சுரம் விளைவற விரியின்",
      "பஞ்சமும் பசியொடு புவியெலாம் படருமே."
    ],
    transliteration: [
      "Koḍuvaḷi kodhippuṟa vaḷamelām kaṟandhiḍa",
      "Neḍuñcuram nagarap piṉpaṉi pirindhiḍum",
      "Malaivaṉam vaṟaḷa naṇpagal migaitthiḍa",
      "Nilaigeḍap paruvam vēṉil nīḷum",
      "Veñcuram viḷaivaṟa viriyiṉ",
      "Pañjamum pasiyoḍu puviyelām paḍarumē."
    ],
    glossary: [
      { word: "கொடுவளி", meaning: "வளிமண்டலத்தைக் கெடுக்கும் தீங்கு விளைவிக்கும் நச்சுவாயுக்கள் (Harmful / Toxic Atmospheric Gases)" },
      { word: "கொதிப்புற", meaning: "காற்றுமண்டலம் வெப்பத்தால் கொதித்துத் தகிக்க (Superheating the Air Into Boiling Heat)" },
      { word: "வளமெலாம் கறந்திட", meaning: "புவியின் இயற்கை வளங்களை எல்லை மீறிச் சுரண்டிக் கறக்க (Over-Extracting Every Drop of Natural Wealth Without Limit)" },
      {
        word: "நெடுஞ்சுரம் நகர",
        meaning: "இயற்கையான தட்பவெப்ப மண்டலத்தால் முன்னரே அமைந்த பரந்த பாலைநிலம் தன் எல்லையைத் தாண்டி முன்னேறி நகர (As the Pre-Existing Geographical Desert Marches Outward Beyond Its Bounds)"
      },
      { word: "மலைவனம்", meaning: "பசுமை நிறைந்த குறிஞ்சி மலையும் முல்லை வனமும் (Green Kurinji Mountains & Mullai Forests)" },
      { word: "நண்பகல் மிகைத்திட", meaning: "நண்பகல் வெப்பம் எல்லை மீறிப் பெருக (As Midday Heat Intensifies Beyond Measure)" },
      { word: "வேனில் நீளும்", meaning: "பருவ ஒழுங்கு சிதைந்து கோடைக் காலம் நீண்டுகொண்டே போகும் (Scorching Summer Stretches On Endlessly)" },
      { word: "விளைவற", meaning: "வேளாண் விளைச்சலும் அறுவடையும் அற்றுப்போக (Wiping Out Harvests and Crop Yields)" },
      { word: "பஞ்சமும் பசியொடு படருமே", meaning: "கொடிய உணவுப் பஞ்சமும் பசியும் உலகெங்கும் பரவும் (Famine Together With Hunger Spreads Across the Earth)" }
    ],
    tamilExplanation:
      "தீங்கு விளைவிக்கும் கடுமையான நச்சுவாயுக்கள் (கொடுவளி) வளிமண்டலத்தில் கொதிப்பேற்ற (கொதிப்புற), புவியின் இயற்கை வளங்களையெல்லாம் மனிதர்கள் அளவின்றிச் சுரண்டிக் கறக்கும்போது (வளமெலாம் கறந்திட), இயற்கையான தட்பவெப்ப அமைப்பால் முன்னரே வரையறுக்கப்பட்டிருந்த பரந்த பாலைநிலமாகிய நெடுஞ்சுரம் (நெடுஞ்சுரம்) தன் எல்லையைத் தாண்டிப் பசுமை நிலங்களை நோக்கி நகரத் தொடங்கி (நகர), வெப்பத்தைத் தணிக்கும் பின்பனிப் பருவம் விலகிப் பிரிந்துவிடுகிறது (பின்பனி பிரிந்திடும்). அதனால் பசுமையாக விளங்க வேண்டிய குறிஞ்சி மலையும் முல்லை வனமும் (மலைவனம்) ஈரமிழந்து வறண்டுபோக (வறள), பாலைக்குரிய நண்பகல் வெப்பம் அளவுக்கு மீறித் தகிக்க (நண்பகல் மிகைத்திட), புவியின் காலநிலை சமநிலை சிதைந்து (நிலைகெட), பருவச் சுழற்சிகள் மாறுபட்டுக் கோடை வேனில் காலம் நீண்டுகொண்டே செல்கிறது (பருவம் வேனில் நீளும்). இவ்வாறு கொடிய வெஞ்சுரம் (வெஞ்சுரம்) பயிர் விளைச்சலையும் அறுவடையையும் முற்றிலும் அழிக்குமாறு (விளைவற) தொடர்ந்து விரிந்துகொண்டே போனால் (விரியின்), உணவுப் பஞ்சமும் கொடும்பசியும் (பஞ்சமும் பசியொடு) இப்புவியெங்கும் தடுக்க இயலாமல் பரவிவிடும் (புவியெலாம் படருமே).",
    englishExplanation:
      "As harmful atmospheric gases (Koduvali) superheat the air (Kodhippura) while humanity relentlessly over-extracts Earth's wealth (Valamelaam Karandhida), the pre-existing sprawling desert (Nedunjuram) begins marching outward past its natural zone (Nagara) and cooling late winter dew retreats (Pinpani Pirindhidum). Forced dry by this clash, once-green Kurinji mountains and Mullai forests parch (Malaivanam Varala) as midday heat intensifies beyond natural bounds (Nanpagal Migaitthida); losing climatic stability (Nilaigeda), weather cycles warp and scorching summer stretches endlessly (Paruvam Venil Neelum). If fierce desert wasteland keeps expanding (Venjuram Viriyin) until harvests fail completely (Vilaivara), famine hand-in-hand with hunger (Panjamum Pasiyodu) will spread across the entire Earth (Puviyelaam Padarume).",
    greenThinking:
      "Geographically, Earth has always held natural desert zones shaped by planetary wind belts and rainfall shadows (நெடுஞ்சுரம்). The crisis of our century is anthropogenic desertification: humanity's reckless Oodal of excess resource extraction and harmful greenhouse gases (கொடுவளி கொதிப்புற வளமெலாம் கறந்திட) forcing arid boundaries to creep outward into living, green ecosystems (நெடுஞ்சுரம் நகர). As global heating erodes cool dew cycles (பின்பனி பிரிந்திடும்), elevates midday thermal extremes (நண்பகல் மிகைத்திட), and stretches heatwaves into longer summers (வேனில் நீளும்), even lush mountains (Kurinji) and woodlands (Mullai) are forced to dry out and flip into desert (மலைவனம் வறள). That catastrophic climate shift strikes directly at global food security—shriveling staple harvests (விளைவற) and turning ecological neglect into the real threat of widespread hunger and famine (பஞ்சமும் பசியொடு புவியெலாம் படருமே). Curbing harmful emissions and excess extraction is how we keep Palai within its natural borders so Earth's green zones continue feeding humanity.",
    quoteTamil:
      "கொடுவளி கொதிப்புற வளமெலாம் கறந்தால் நெடுஞ்சுரம் நகர்ந்து மலைவனத்தையும் வறளச் செய்யும்; வெஞ்சுரம் விளைவற விரிந்தால் பஞ்சமும் பசியும் புவியெலாம் படரும்.",
    quoteEng:
      "Let harmful gases overheat the sky while stripping Earth without limit, and ancient deserts will march across green mountains and forests—let scorching wasteland erase our harvests, and famine will spread across the globe.",

    /* --- E. [SCHOLAR_VIEW — புலவர் பார்வை · யாப்பிலக்கணப் பின்னிணைப்பு] --- */
    scholarView: {
      sectionTitle: "புலவர் பார்வை · யாப்பிலக்கணப் பின்னிணைப்பு (Scholar View)",
      auditTitle: "Prosody & Structural Audit Checkpoints",
      meterAndSeerCount: {
        label: "Meter & Seer Count",
        detail:
          "Nerisai Asiriyappa — 4, 4, 4, 4, 3, 4 (23 seers total; Line 5 strictly Eetrayaladi Muchcheer)",
        status: "PASS"
      },
      classicalEnding: {
        label: "Classical Ending (ஏ)",
        detail:
          "Closes on 'படருமே' (Egara Eeru — evoking desertification & famine spreading unchecked across the globe; 100% distinct from all 24 prior endings P-01 through P-24)",
        status: "PASS"
      },
      pureIyarseerFootScan: {
        label: "Pure Iyarseer Foot Scan",
        lines: [
          "L1: கொடுவளி (கருவிளம்) | கொதிப்புற (கருவிளம்) | வளமெலாம் (கருவிளம்) | கறந்திட (கருவிளம்)",
          "L2: நெடுஞ்சுரம் (கருவிளம்) | நகரப் (புளிமா) | பின்பனி (கூவிளம்) | பிரிந்திடும் (கருவிளம்)",
          "L3: மலைவனம் (கருவிளம்) | வறள (புளிமா) | நண்பகல் (கூவிளம்) | மிகைத்திட (கருவிளம்)",
          "L4: நிலைகெடப் (கருவிளம்) | பருவம் (புளிமா) | வேனில் (தேமா) | நீளும் (தேமா)",
          "L5: வெஞ்சுரம் (கூவிளம்) | விளைவற (கருவிளம்) | விரியின் (புளிமா)",
          "L6: பஞ்சமும் (கூவிளம்) | பசியொடு (கருவிளம்) | புவியெலாம் (கருவிளம்) | படருமே (கருவிளம்)"
        ],
        status: "PASS (23/23 pure 2-asai Iyarseers)"
      },
      asiriyathalai: {
        label: "Asiriyathalai (தளை)",
        detail:
          "17/17 internal bonds and 5/5 cross-line bonds (22/22 total) are pure Nerondra Asiriyathalai (மா + நேர்) or Niraiondra Asiriyathalai (விளம் + நிரை)",
        status: "PASS"
      },
      coupletRhyme: {
        label: "Couplet Rhyme (Edugai)",
        detail:
          "L1-L2: கொடுவளி / நெடுஞ்சுரம் | L3-L4: மலைவனம் / நிலைகெடப் | L5-L6: வெஞ்சுரம் / பஞ்சமும்",
        status: "PASS (Exact vowel-length & consonant match)"
      },
      alliteration: {
        label: "Alliteration (Monai)",
        detail:
          "L1: கொடுவளி/கொதிப்புற/கறந்திட (triple) | L2: நெடுஞ்சுரம்/நகரப் & பின்பனி/பிரிந்திடும் (double) | L3: மலைவனம்/மிகைத்திட | L4: நிலைகெடப்/நீளும் | L5: வெஞ்சுரம்/விளைவற/விரியின் (triple) | L6: பஞ்சமும்/பசியொடு/புவியெலாம்/படருமே (quadruple)",
        status: "PASS (All 6 lines)"
      },
      muthalPorulVerification: {
        label: "Muthal Porul Verification",
        land: "நெடுஞ்சுரம், வெஞ்சுரம் advancing over மலைவனம் (Pre-Existing Geographical Desert Advancing Over Mountains & Forests)",
        season: "பின்பனி, வேனில் (Retreating Late Winter Dew & Prolonging Summer)",
        time: "நண்பகல் (Midday)",
        behavioralOodal:
          "Expresses Friction & Estrangement purely through lived action (கொடுவளி கொதிப்புற வளமெலாம் கறந்திட, நெடுஞ்சுரம் நகரப் பின்பனி பிரிந்திடும், வெஞ்சுரம் விளைவற விரியின்)",
        karupporulExclusion:
          "Palai's Karupporul elements (இலுப்பை, ஓமை, பாலை tree, குரவம், பாதிரி, மராஅம், களிறு, செந்நாய், கழுகு, பருந்து, புறா, எயினர், மறவர், வற்றிய சுனை/கிணறு) cleanly reserved for P-30",
        status: "PASS"
      }
    }
  },


/* ==========================================================================
     SECTION 3B — OODAL × KARUPPORUL (P-26 TO P-30)
     ========================================================================== */

  /* --------------------------------------------------------------------------
     POEM 26 — KURINJI (MOUNTAINS · KARUPPORUL · OODAL)
     -------------------------------------------------------------------------- */
  {
    /* --- A. [POEM_START] COMPLETE KARUPPORUL CLASSIFICATION BLUEPRINT --- */
    poemBlueprint: {
      id: "P-26",
      poemNumber: "பாடல் 26 (Poem 26)",
      uripporul:
        "ஊடல் (Friction & Estrangement: Human Excess, Ecological Rift, Climate Feedback & Reckoning)",
      porulType: "கருப்பொருள் (Natural & Cultural Elements)",
      tinai: "குறிஞ்சி (Mountains)",
      deity: "சேயோன் / முருகன் (Seyon / Murugan — Guardian of mountain harmony & wild hill life)",
      water: "அருவி நீர், சுனை நீர் — அருவியும் (Mountain waterfalls & headwater springs)",
      trees: "அகில், வேங்கை, சந்தனம், தேக்கு (Eaglewood, Kino, Sandalwood, Teak)",
      flowers: "குறிஞ்சி, காந்தள் (12-Year Kurinji, Glory Lily)",
      fauna:
        "புலி, யானை, கரடி, சிங்கம் — புலி, மதகரி (Tiger, Tusked Bull Elephant, Bear, Lion)",
      birds: "கிளி, மயில் — கிளியிசை (Parrot, Peacock)",
      people: "குறவர், குறத்தியர், வெற்பன் — சிறுகுடி (Kuravar Hill Stewards & Mountain Hamlets)",
      food:
        "தினை, மலைநெல், தேன் — தினைப்புனம், மலைத்தேன் (Foxtail Millet Slopes, Hill Paddy, Wild Mountain Honey)",
      stamp:
        "P-26 · ஊடல் (Friction & Estrangement: Human Excess, Ecological Rift, Climate Feedback & Reckoning) · கருப்பொருள் (Natural & Cultural Elements) · குறிஞ்சி (Mountains)"
    },

    /* --- B. QUICK-ACCESS ENGINE KEYS --- */
    id: "P-26",
    number: "26",
    poemNumberLabel: "பாடல் 26 (Poem 26)",
    tinaiKey: "kurinji",
    tinaiTamil: "குறிஞ்சி",
    tinaiEng: "Kurinji — Mountains",
    tinaiFull: "குறிஞ்சி (Mountains)",
    uripporul:
      "ஊடல் (Friction & Estrangement: Human Excess, Ecological Rift, Climate Feedback & Reckoning)",
    porul: "கருப்பொருள் (Natural & Cultural Elements)",
    stamp:
      "P-26 · ஊடல் (Friction & Estrangement: Human Excess, Ecological Rift, Climate Feedback & Reckoning) · கருப்பொருள் (Natural & Cultural Elements) · குறிஞ்சி (Mountains)",

    /* --- C. VISUAL ASSET PATH & CAPTION --- */
    image: "assets/images/intro-p26.jpg",
    imageCaption:
      "கருப்பொருள் · நீர்: அருவி, சுனை · மரம் & பூ: வேங்கை, தேக்கு, அகில், குறிஞ்சி · விலங்கு & பறவை: புலி, மதகரி, கிளியிசை · மக்கள் & உணவு: சிறுகுடி, குறவர், தினைப்புனம், மலைத்தேன்",

    /* --- D. [READER_VIEW — வாசகர் பார்வை] --- */
    readerViewLabel: "வாசகர் பார்வை · Reader View",
    lines: [
      "வேங்கை தேக்கும் வேரற அறுக்க",
      "தீங்குற அருவியும் தினைப்புனம் வறண்டிடும்",
      "புலியொடு மதகரி சிறுகுடி பொருதிட",
      "கலியுறக் குறிஞ்சியும் கிளியிசை கரைந்திடும்",
      "குறவொடு மலைத்தேன் குன்றிடின்",
      "அறமற அகிலொடு உயிர்த்தொடர் முறியுமே."
    ],
    transliteration: [
      "Vēṅgai thēkkum vēraṟa aṟukka",
      "Thīṅguṟa aruviyum thiṉaippuṉam vaṟaṇḍiḍum",
      "Puliyoḍu madhagari siṟuguḍi porudhiḍa",
      "Kaliyuṟak kuṟiñjiyum kiḷiyisai karaindhiḍum",
      "Kuṟavoḍu malaitthēṉ kuṉṟiḍiṉ",
      "Aṟamaṟa agiloḍu uyirtthoḍar muṟiyumē."
    ],
    glossary: [
      { word: "வேரற அறுக்க", meaning: "மலைமரங்களை வேரோடு முற்றிலும் வெட்டிச் சாய்க்க (Felling Mountain Trees Down to Their Very Roots)" },
      { word: "தீங்குற", meaning: "மாசும் அழிவும் சூழ்ந்து கேடு நேரிட (Afflicted With Ecological Harm & Degradation)" },
      { word: "மதகரி", meaning: "வலிமை மிக்க மலைக்காட்டு யானை (Mighty Tusked Bull Elephant)" },
      { word: "சிறுகுடி", meaning: "குறிஞ்சி நிலத்து மலைக்கிராமம் (Classical Kurinji Mountain Hamlet)" },
      {
        word: "பொருதிட",
        meaning: "வாழ்விடம் பறிபோன சீற்றத்தால் மனிதக் குடியிருப்புகளோடு மோத (To Clash / Collide in Hostile Conflict)"
      },
      { word: "கலியுற", meaning: "அமைதி குலைந்து பூசலும் துயரமும் மிக (Thrown Into Strife, Discord & Uproar)" },
      { word: "கிளியிசை", meaning: "மலைக்காட்டில் எதிரொலிக்கும் கிளிகளின் இன்னிசை (The Melodic Call of Mountain Parrots)" },
      {
        word: "உயிர்த்தொடர் முறியுமே",
        meaning: "ஒன்றையொன்று சார்ந்து வாழும் பல்லுயிர் உணவுச்சங்கிலியும் உறவும் அறுந்து முறியும் (The Living Web & Ecological Chain Snaps Apart)"
      }
    ],
    tamilExplanation:
      "குறிஞ்சி மலைக்காட்டின் அரணாக நிற்கும் வேங்கை, தேக்கு, சந்தனம் முதலிய பழமரங்களை (வேங்கை தேக்கும்) மனிதப் பேராசை வேரோடு அறுத்து வெட்டிச் சாய்க்கும்போது (வேரற அறுக்க), நீர்ப்பிடிப்பு சிதைந்து கேடு சூழ (தீங்குற), வற்றாது பாய வேண்டிய அருவிநீரும் சுனைகளும், அவற்றை நம்பிய தினைப்புனமும் மலைநெல்லும் வறண்டு போகின்றன (அருவியும் தினைப்புனம் வறண்டிடும்). காடும் வழித்தடமும் பறிபோனதால் மலைப்புலியும் வலிமை மிக்க யானைகளும் (புலியொடு மதகரி), கரடி முதலிய வனவிலங்குகளும் இயற்கைப் பிணக்கால் மலைச்சிறுகுடிகளோடும் மனிதக் குடியிருப்புகளோடும் மோதத் தொடங்குகின்றன (சிறுகுடி பொருதிட). இந்தப் பூசலும் குழப்பமும் மிகும்போது (கலியுற), பன்னீராண்டுக்கு ஒருமுறை பூக்கும் குறிஞ்சியும் காந்தள் மலர்களும் சிதைந்து, மலைக்காடெங்கும் ஒலித்த கிளிகளின் இன்னிசையும் மயில்களின் ஆரவாரமும் கரைந்து மௌனமாகிவிடுகின்றன (குறிஞ்சியும் கிளியிசை கரைந்திடும்). இவ்வாறு காட்டைப் பேணி வாழ்ந்த குறவர் மக்களொடு (குறவொடு) வண்டினம் சேர்க்கும் மலைத்தேனும் குன்றி அழிந்துபோனால் (மலைத்தேன் குன்றிடின்), இயற்கை அறம் முற்றிலும் அற்றுப்போய் (அறமற), நறுமணம் வீசும் அகில் மரத்தொடு குறிஞ்சி மலையின் முழு உயிர்த்தொடரும் அறுந்து முறிந்துவிடும் (அகிலொடு உயிர்த்தொடர் முறியுமே).",
    englishExplanation:
      "When human excess fells ancient kino (Vengai) and teak (Thekku) trees down to their very roots (Verara Arukka), ecological harm takes hold (Theengura): mountain waterfalls (Aruviyum), springs, and hillside foxtail-millet slopes (Thinaippunam) run dry (Varandidum). Stripped of canopy and ancient corridors, tigers (Puliyodu) and mighty tusked elephants (Madhagari) recoil in Oodal and clash directly with mountain hamlets (Sirugudi Porudhida). As discord and strife spread across the hills (Kaliyura), twelve-year Kurinji blooms (Kurinjiyum), glory lilies, and the vibrant song of parrots (Kiliyisai) and peacocks dissolve into silence (Karaindhidum). If indigenous Kuravar hill stewards (Kuravodu) and wild mountain honey (Malaitthen) dwindle away (Kunridin), stripped of ethical balance (Aramara), eaglewood (Agilodu) and the entire living ecological chain of the mountains snap apart (Uyirtthodar Muriyume).",
    greenThinking:
      "Every headline today about human-elephant conflict, straying tigers, dried mountain waterfalls, and disappearing mountain birds is the living signature of Kurinji's Oodal. When commercial logging, monoculture plantations, resorts, and road projects clear native shola and timber trees (Vengai, Thekku, Sandhanam, Agil) down to the roots (வேங்கை தேக்கும் வேரற அறுக்க), mountains lose the living sponge that feeds waterfalls and springs (அருவியும் தினைப்புனம் வறண்டிடும்). Blocked from ancient migration paths and stripped of forage, elephants (மதகரி) and apex predators (புலி) have nowhere left to go—entering hill hamlets (சிறுகுடி பொருதிட) in tragic collisions that neither wildlife nor villagers wanted. Meanwhile, invasive weeds and habitat fragmentation erase Neelakurinji and Kaanthal meadows, starving wild bees (மலைத்தேன்), silencing parrots (கிளியிசை) and peacocks, and severing the generational stewardship of indigenous Kuravar communities (குறவொடு). Treating mountain life as extractable timber instead of an interconnected web (உயிர்த்தொடர்) snaps the very chain that keeps highlands—and downstream valleys—alive (உயிர்த்தொடர் முறியுமே).",
    quoteTamil:
      "வேங்கையும் தேக்கும் வேரற அறுத்தால் அருவியும் தினையும் வறண்டு புலியும் களிறும் சிறுகுடியோடு பொருதும்; குறவொடு மலைத்தேன் குன்றினால் அகிலொடு மலையின் உயிர்த்தொடரே முறியும்.",
    quoteEng:
      "Fell mountain trees to their roots and waterfalls dry while tigers and elephants clash with hill villages—let indigenous stewards and wild honey dwindle, and the entire living web of the mountains snaps apart.",

    /* --- E. [SCHOLAR_VIEW — புலவர் பார்வை · யாப்பிலக்கணப் பின்னிணைப்பு] --- */
    scholarView: {
      sectionTitle: "புலவர் பார்வை · யாப்பிலக்கணப் பின்னிணைப்பு (Scholar View)",
      auditTitle: "Prosody & Structural Audit Checkpoints",
      meterAndSeerCount: {
        label: "Meter & Seer Count",
        detail:
          "Nerisai Asiriyappa — 4, 4, 4, 4, 3, 4 (23 seers total; Line 5 strictly Eetrayaladi Muchcheer)",
        status: "PASS"
      },
      classicalEnding: {
        label: "Classical Ending (ஏ)",
        detail:
          "Closes on 'முறியுமே' (Egara Eeru — evoking the snapping of the mountain ecological chain; 100% distinct from all 25 prior endings P-01 through P-25)",
        status: "PASS"
      },
      pureIyarseerFootScan: {
        label: "Pure Iyarseer Foot Scan",
        lines: [
          "L1: வேங்கை (தேமா) | தேக்கும் (தேமா) | வேரற (கூவிளம்) | அறுக்க (புளிமா)",
          "L2: தீங்குற (கூவிளம்) | அருவியும் (கருவிளம்) | தினைப்புனம் (கருவிளம்) | வறண்டிடும் (கருவிளம்)",
          "L3: புலியொடு (கருவிளம்) | மதகரி (கருவிளம்) | சிறுகுடி (கருவிளம்) | பொருதிட (கருவிளம்)",
          "L4: கலியுறக் (கருவிளம்) | குறிஞ்சியும் (கருவிளம்) | கிளியிசை (கருவிளம்) | கரைந்திடும் (கருவிளம்)",
          "L5: குறவொடு (கருவிளம்) | மலைத்தேன் (புளிமா) | குன்றிடின் (கூவிளம்)",
          "L6: அறமற (கருவிளம்) | அகிலொடு (கருவிளம்) | உயிர்த்தொடர் (கருவிளம்) | முறியுமே (கருவிளம்)"
        ],
        status: "PASS (23/23 pure 2-asai Iyarseers)"
      },
      asiriyathalai: {
        label: "Asiriyathalai (தளை)",
        detail:
          "17/17 internal bonds and 5/5 cross-line bonds (22/22 total) are pure Nerondra Asiriyathalai (மா + நேர்) or Niraiondra Asiriyathalai (விளம் + நிரை)",
        status: "PASS"
      },
      coupletRhyme: {
        label: "Couplet Rhyme (Edugai)",
        detail:
          "L1-L2: வேங்கை / தீங்குற | L3-L4: புலியொடு / கலியுறக் | L5-L6: குறவொடு / அறமற",
        status: "PASS (Exact vowel-length & consonant match)"
      },
      alliteration: {
        label: "Alliteration (Monai)",
        detail:
          "L1: வேங்கை/வேரற | L2: தீங்குற/தினைப்புனம் | L3: புலியொடு/பொருதிட | L4: கலியுறக்/குறிஞ்சியும்/கிளியிசை/கரைந்திடும் (quadruple) | L5: குறவொடு/குன்றிடின் | L6: அறமற/அகிலொடு",
        status: "PASS (All 6 lines)"
      },
      karupporulVerification: {
        label: "Karupporul Verification",
        waterAndFlora: "அருவி, வேங்கை, தேக்கு, அகில், குறிஞ்சி",
        faunaAndBirds: "புலி, மதகரி, கிளியிசை",
        peopleAndFood: "சிறுகுடி, குறவர், தினைப்புனம், மலைத்தேன்",
        behavioralOodal:
          "Expresses Friction & Estrangement purely through lived action (வேரற அறுக்க, சிறுகுடி பொருதிட, கலியுறக் கரைந்திடும், அறமற உயிர்த்தொடர் முறியுமே)",
        muthalPorulExclusion:
          "Kurinji's space/time markers (யாமம், கூதிர், முன்பனி) cleanly reserved for P-01, P-11 & P-21",
        status: "PASS"
      }
    }
  },

  /* --------------------------------------------------------------------------
     POEM 27 — MULLAI (FORESTS & PASTORAL LANDS · KARUPPORUL · OODAL)
     -------------------------------------------------------------------------- */
  {
    /* --- A. [POEM_START] COMPLETE KARUPPORUL CLASSIFICATION BLUEPRINT --- */
    poemBlueprint: {
      id: "P-27",
      poemNumber: "பாடல் 27 (Poem 27)",
      uripporul:
        "ஊடல் (Friction & Estrangement: Human Excess, Ecological Rift, Climate Feedback & Reckoning)",
      porulType: "கருப்பொருள் (Natural & Cultural Elements)",
      tinai: "முல்லை (Forests & Pastoral Lands)",
      deity: "மாயோன் / திருமால் (Maayon / Thirumal — Guardian of woodland balance & pastoral sustenance)",
      water: "காட்டாறு — வனப்புனல் (Jungle streams & woodland rivulets)",
      trees: "கொன்றை, காயா, குருந்தம் (Golden Shower, Ironwood, Wild Lime)",
      flowers: "முல்லை, பிடவம், தோன்றி (Wild Jasmine, Pidavam, Crimson Lily)",
      fauna: "மான், முயல், புலி, ஆனிரை (Deer, Hare, Tiger, Cattle Herds)",
      birds: "காட்டுக்கோழி, மயில் (Jungle Fowl, Peacock)",
      people: "ஆயர், ஆய்ச்சியர், இடையர் (Pastoral Herders)",
      food: "வரகு, சாமை, பால் (Kodo Millet, Little Millet, Pure Milk)",
      stamp:
        "P-27 · ஊடல் (Friction & Estrangement: Human Excess, Ecological Rift, Climate Feedback & Reckoning) · கருப்பொருள் (Natural & Cultural Elements) · முல்லை (Forests & Pastoral Lands)"
    },

    /* --- B. QUICK-ACCESS ENGINE KEYS --- */
    id: "P-27",
    number: "27",
    poemNumberLabel: "பாடல் 27 (Poem 27)",
    tinaiKey: "mullai",
    tinaiTamil: "முல்லை",
    tinaiEng: "Mullai — Forests & Pastoral Lands",
    tinaiFull: "முல்லை (Forests & Pastoral Lands)",
    uripporul:
      "ஊடல் (Friction & Estrangement: Human Excess, Ecological Rift, Climate Feedback & Reckoning)",
    porul: "கருப்பொருள் (Natural & Cultural Elements)",
    stamp:
      "P-27 · ஊடல் (Friction & Estrangement: Human Excess, Ecological Rift, Climate Feedback & Reckoning) · கருப்பொருள் (Natural & Cultural Elements) · முல்லை (Forests & Pastoral Lands)",

    /* --- C. VISUAL ASSET PATH & CAPTION --- */
    image: "assets/images/intro-p27.jpg",
    imageCaption:
      "கருப்பொருள் · நீர்: வனப்புனல் (காட்டாறு) · மரம் & பூ: குருந்தம், பிடவம் · விலங்கு & பறவை: முயல், மயில், மான், ஆனிரை · மக்கள் & உணவு: இடையர், வரகு, பால்",

    /* --- D. [READER_VIEW — வாசகர் பார்வை] --- */
    readerViewLabel: "வாசகர் பார்வை · Reader View",
    lines: [
      "அழிவுறக் குருந்தொடு பிடவமும் அகற்றிட",
      "கழிவுநீர் கசிந்திட வனப்புனல் கலங்கிடும்",
      "முயலொடு மயிலும் மானும் நீங்கிட",
      "பயனறப் புலத்தில் ஆனிரை மெலிந்திடும்",
      "இடையரின் இடமெலாம் சுரண்டிடின்",
      "தடையுற வரகும் பாலும் தேயுமே."
    ],
    transliteration: [
      "Azhivuṟak kurundhoḍu piḍavamum agaṟṟiḍa",
      "Kazhivunīr kasindhiḍa vaṉappuṉal kalaṅgiḍum",
      "Muyaloḍu mayilum māṉum nīṅgiḍa",
      "Payaṉaṟap pulatthil āṉirai melindhiḍum",
      "Iḍaiyariṉ iḍamelām suraṇḍiḍiṉ",
      "Thaḍaiyuṟa varagum pālum thēyumē."
    ],
    glossary: [
      {
        word: "குருந்தொடு பிடவமும் அகற்றிட",
        meaning: "முல்லை நிலக் காட்டு எலுமிச்சை மரங்களையும் பிடவம் மலர்ச்செடிகளையும் வெட்டி அழித்து அகற்ற (Clearing Away Wild Lime Trees & Native Pidavam Woodland Flora)"
      },
      {
        word: "கழிவுநீர் கசிந்திட",
        meaning: "தொழிற்சாலை மற்றும் நகரக் கழிவுநீர் காட்டுக்குள் ஊடுருவிக் கசிய (As Toxic Wastewater & Effluents Seep In)"
      },
      { word: "வனப்புனல் கலங்கிடும்", meaning: "தூய காட்டாறு மாசுபட்டுக் கலங்கிப் போகும் (The Jungle Stream Turns Foul and Turbid)" },
      { word: "நீங்கிட", meaning: "வாழ்விடம் இழந்து காட்டை விட்டு வெளியேற (To Depart / Be Displaced From Habitat)" },
      { word: "பயனறப் புலத்தில்", meaning: "மேய்ச்சல் வளமும் தீவனமும் அற்றுப்போன புல்வெளியில் (Across Degraded, Unproductive Pastureland)" },
      { word: "ஆனிரை மெலிந்திடும்", meaning: "பசுக்கூட்டங்கள் ஊட்டமின்றி உடல் மெலிந்து தளரும் (Cattle Herds Grow Gaunt and Weak)" },
      {
        word: "இடையரின் இடமெலாம் சுரண்டிடின்",
        meaning: "இடையர் வாழும் மேய்ச்சல் வெளிகளையும் வனவளத்தையும் எல்லை மீறிச் சுரண்டினால் (If the Entire Pastoral Domain Is Plundered and Over-Extracted)"
      },
      {
        word: "தடையுறத் தேயுமே",
        meaning: "இயற்கைச் சுழற்சி தடைபட்டு மெள்ள அரித்துத் தேய்ந்து குறையும் (Choked in Cycle, Steadily Erodes and Dwindles Away)"
      }
    ],
    tamilExplanation:
      "முல்லை நிலத்துக் காடழிப்பால் குருந்தம், கொன்றை, காயா முதலிய மரங்களொடு பிடவம், முல்லை, தோன்றி ஆகிய இயற்கைத் தாவரங்களும் அழிவுறுமாறு வெட்டி அகற்றப்படும்போது (அழிவுறக் குருந்தொடு பிடவமும் அகற்றிட), மனித மாசுபாட்டால் வெளியேறும் கழிவுநீர் காட்டுக்குள் கசிந்து கலந்து (கழிவுநீர் கசிந்திட), உயிர்களுக்கு நன்னீர் தரும் வனப்புனலாகிய காட்டாறு முற்றிலும் கலங்கி மாசுபட்டுப் போகிறது (வனப்புனல் கலங்கிடும்). நிழலும் நீரும் உணவும் இழந்ததால் முயல்களொடு மயில்களும் மான்களும் காட்டுக்கோழிகளும் தம் வாழ்விடத்தை விட்டு நீங்கி வெளியேறிவிட (முயலொடு மயிலும் மானும் நீங்கிட), மேய்ச்சல் வளம் அற்றுப்போன புல்வெளியில் (பயனறப் புலத்தில்) பசுக்கூட்டங்களான ஆனிரைகள் சத்தான தீவனமின்றி மெலிந்து தளர்கின்றன (ஆனிரை மெலிந்திடும்). இவ்வாறு ஆயர், இடையர் மக்கள் சார்ந்து வாழும் மேய்ச்சல் இடங்களையெல்லாம் ஆக்கிரமித்தும் வரம்பின்றியும் சுரண்டிக்கொண்டே சென்றால் (இடையரின் இடமெலாம் சுரண்டிடின்), முல்லை நிலத்தின் உயிர்ச்சுழற்சி தடைபட்டு (தடையுற), இயற்கை உணவான வரகு, சாமை தானியங்களும் தூய பாலும் நாளுக்கு நாள் அரித்துத் தேய்ந்து குன்றிவிடும் (வரகும் பாலும் தேயுமே).",
    englishExplanation:
      "When deforestation clears away Mullai's wild lime trees (Kurundhodu), golden shower, ironwood, and native Pidavam woodland blooms (Pidavamum Agarrida), and toxic wastewater seeps into the forest floor (Kazhivuneer Kasindhida), jungle streams turn foul and turbid (Vanappunal Kalangidum). Stripped of clean water, shade, and cover, hares (Muyalodu), peacocks (Mayilum), and deer (Maanum) abandon their degraded habitat (Neengida), while cattle herds (Aanirai) grow gaunt and weak across barren, nutrient-stripped pastures (Payanarap Pulatthil Melindhidum). If unchecked extraction and encroachment strip away the entire pastoral domain of Idaiyar communities (Idaiyarin Idamelaam Surandidin), natural cycles choke (Thadaiyura), and both hardy Kodo millet and pure nourishing milk steadily erode away (Varagum Paalum Theyume).",
    greenThinking:
      "Pastoral woodlands (Mullai) unravel through a clear chain of human-induced physical disruptions—not abstract conflict. First comes deforestation and land-clearing (குருந்தொடு பிடவமும் அகற்றிட): bulldozing native Kurundham, Kondrai, Kaayaa, and wild understory shrubs for real estate, monocultures, and highways. Next comes water pollution (கழிவுநீர் கசிந்திட வனப்புனல் கலங்கிடும்): untreated sewage, agricultural runoff, and industrial effluents seeping into forest streams. Together, canopy loss and fouled water sever habitats—forcing hares, peacocks, and deer out of their native range (முயலொடு மயிலும் மானும் நீங்கிட) and degrading open grasslands until grazing cattle grow undernourished (பயனறப் புலத்தில் ஆனிரை மெலிந்திடும்). Finally, over-extraction and encroachment on common grazing lands (இடையரின் இடமெலாம் சுரண்டிடின்) choke pastoral livelihoods at the root, eroding both resilient dryland millets (வரகு, சாமை) and the supply of clean, natural milk (வரகும் பாலும் தேயுமே). Protecting woodland corridors, keeping streams effluent-free, and guarding pastoral commons from over-extraction are the concrete steps required to halt Mullai's erosion.",
    quoteTamil:
      "குருந்தொடு பிடவம் அகற்றிக் கழிவுநீரால் வனப்புனலைக் கலக்கி இடையரின் இடமெலாம் சுரண்டினால், முயல்மயில் மானும் நீங்கி வரகும் பாலும் தடையுறத் தேயும்.",
    quoteEng:
      "Clear woodland trees, seep wastewater into forest streams, and strip pastoral commons—wildlife departs, herds weaken, and both native millet and pure milk steadily erode away.",

    /* --- E. [SCHOLAR_VIEW — புலவர் பார்வை · யாப்பிலக்கணப் பின்னிணைப்பு] --- */
    scholarView: {
      sectionTitle: "புலவர் பார்வை · யாப்பிலக்கணப் பின்னிணைப்பு (Scholar View)",
      auditTitle: "Prosody & Structural Audit Checkpoints",
      meterAndSeerCount: {
        label: "Meter & Seer Count",
        detail:
          "Nerisai Asiriyappa — 4, 4, 4, 4, 3, 4 (23 seers total; Line 5 strictly Eetrayaladi Muchcheer)",
        status: "PASS"
      },
      classicalEnding: {
        label: "Classical Ending (ஏ)",
        detail:
          "Closes on 'தேயுமே' (Egara Eeru — evoking steady erosion of pastoral sustenance; 100% distinct from all 26 prior endings P-01 through P-26)",
        status: "PASS"
      },
      pureIyarseerFootScan: {
        label: "Pure Iyarseer Foot Scan",
        lines: [
          "L1: அழிவுறக் (கருவிளம்) | குருந்தொடு (கருவிளம்) | பிடவமும் (கருவிளம்) | அகற்றிட (கருவிளம்)",
          "L2: கழிவுநீர் (கருவிளம்) | கசிந்திட (கருவிளம்) | வனப்புனல் (கருவிளம்) | கலங்கிடும் (கருவிளம்)",
          "L3: முயலொடு (கருவிளம்) | மயிலும் (புளிமா) | மானும் (தேமா) | நீங்கிட (கூவிளம்)",
          "L4: பயனறப் (கருவிளம்) | புலத்தில் (புளிமா) | ஆனிரை (கூவிளம்) | மெலிந்திடும் (கருவிளம்)",
          "L5: இடையரின் (கருவிளம்) | இடமெலாம் (கருவிளம்) | சுரண்டிடின் (கருவிளம்)",
          "L6: தடையுற (கருவிளம்) | வரகும் (புளிமா) | பாலும் (தேமா) | தேயுமே (கூவிளம்)"
        ],
        status: "PASS (23/23 pure 2-asai Iyarseers)"
      },
      asiriyathalai: {
        label: "Asiriyathalai (தளை)",
        detail:
          "17/17 internal bonds and 5/5 cross-line bonds (22/22 total) are pure Nerondra Asiriyathalai (மா + நேர்) or Niraiondra Asiriyathalai (விளம் + நிரை)",
        status: "PASS"
      },
      coupletRhyme: {
        label: "Couplet Rhyme (Edugai)",
        detail:
          "L1-L2: அழிவுறக் / கழிவுநீர் | L3-L4: முயலொடு / பயனறப் | L5-L6: இடையரின் / தடையுற",
        status: "PASS (Exact vowel-length & consonant match)"
      },
      alliteration: {
        label: "Alliteration (Monai)",
        detail:
          "L1: அழிவுறக்/அகற்றிட | L2: கழிவுநீர்/கசிந்திட/கலங்கிடும் (triple) | L3: முயலொடு/மயிலும்/மானும் (triple) | L4: பயனறப்/புலத்தில் | L5: இடையரின்/இடமெலாம் | L6: தடையுற/தேயுமே",
        status: "PASS (All 6 lines)"
      },
      karupporulVerification: {
        label: "Karupporul Verification",
        waterAndFlora: "வனப்புனல், குருந்தம், பிடவம்",
        faunaAndBirds: "முயல், மயில், மான், ஆனிரை",
        peopleAndFood: "இடையர், வரகு, பால்",
        behavioralOodal:
          "Expresses human-induced ecological disruption purely through concrete action (அகற்றிட, கழிவுநீர் கசிந்திட, நீங்கிட, சுரண்டிடின், தடையுறத் தேயுமே)",
        muthalPorulExclusion:
          "Mullai's space/time markers (கார் காலம், மாலை, செம்புலம்) cleanly reserved for P-02, P-12 & P-22",
        status: "PASS"
      }
    }
  },

  /* --------------------------------------------------------------------------
     POEM 28 — MARUTHAM (FERTILE AGRICULTURAL PLAINS · KARUPPORUL · OODAL)
     -------------------------------------------------------------------------- */
  {
    /* --- A. [POEM_START] COMPLETE KARUPPORUL CLASSIFICATION BLUEPRINT --- */
    poemBlueprint: {
      id: "P-28",
      poemNumber: "பாடல் 28 (Poem 28)",
      uripporul:
        "ஊடல் (Friction & Estrangement: Human Excess, Ecological Rift, Climate Feedback & Reckoning)",
      porulType: "கருப்பொருள் (Natural & Cultural Elements)",
      tinai: "மருதம் (Fertile Agricultural Plains)",
      deity: "வேந்தன் / இந்திரன் (Venthan / Indiran — Guardian of rains, rivers & agrarian balance)",
      water:
        "ஆறு, மனைக்கிணறு, பொய்கை — நதிமடி, கிணறெலாம், குளமொடு, பொய்கை (Riverbeds, farm & household wells, village tanks & lotus ponds)",
      trees: "காஞ்சி, வஞ்சி, மருதம் (Kanchi, Vanchi, Arjuna/Marutham)",
      flowers: "தாமரை, குவளை (Lotus, Water Lily)",
      fauna: "எருமை, நீர்நாய் (Water Buffalo, River Otter)",
      birds: "நாரை, நீர்க்கோழி, அன்னம் (Stork/Heron, Waterfowl, Swan)",
      people: "உழவர், உழத்தியர், ஊரன் (Farmers)",
      food:
        "செந்நெல், வெண்ணெல், கரும்பு — கழனி, கரும்பு, கதிர்மணி (Paddy Fields, Sugarcane, Ripening Grain Ears)",
      stamp:
        "P-28 · ஊடல் (Friction & Estrangement: Human Excess, Ecological Rift, Climate Feedback & Reckoning) · கருப்பொருள் (Natural & Cultural Elements) · மருதம் (Fertile Agricultural Plains)"
    },

    /* --- B. QUICK-ACCESS ENGINE KEYS --- */
    id: "P-28",
    number: "28",
    poemNumberLabel: "பாடல் 28 (Poem 28)",
    tinaiKey: "marutham",
    tinaiTamil: "மருதம்",
    tinaiEng: "Marutham — Fertile Agricultural Plains",
    tinaiFull: "மருதம் (Fertile Agricultural Plains)",
    uripporul:
      "ஊடல் (Friction & Estrangement: Human Excess, Ecological Rift, Climate Feedback & Reckoning)",
    porul: "கருப்பொருள் (Natural & Cultural Elements)",
    stamp:
      "P-28 · ஊடல் (Friction & Estrangement: Human Excess, Ecological Rift, Climate Feedback & Reckoning) · கருப்பொருள் (Natural & Cultural Elements) · மருதம் (Fertile Agricultural Plains)",

    /* --- C. VISUAL ASSET PATH & CAPTION --- */
    image: "assets/images/intro-p28.jpg",
    imageCaption:
      "கருப்பொருள் · நீர்: நதிமடி, கிணறெலாம், குளம், பொய்கை · மரம் & பூ: மருதம், தாமரை · விலங்கு & பறவை: நாரை, நீர்நாய், அன்னம் · மக்கள் & உணவு: உழவர், கழனி, கரும்பு, கதிர்மணி",

    /* --- D. [READER_VIEW — வாசகர் பார்வை] --- */
    readerViewLabel: "வாசகர் பார்வை · Reader View",
    lines: [
      "மணலெலாம் மருதொடு நதிமடி பறித்திட",
      "கிணறெலாம் குளமொடு கரையற வறளும்",
      "காரை பொய்கைத் தாமரை குலைக்க",
      "நாரை நீர்நாய் அன்னமும் நலிந்திடும்",
      "உழவரின் உயிர்மண் நஞ்சுறின்",
      "கழனியும் கரும்பொடு கதிர்மணி அழுகுமே."
    ],
    transliteration: [
      "Maṇalelām marudhoḍu nadhimaḍi paṟitthiḍa",
      "Kiṇaṟelām kuḷamoḍu karaiyaṟa vaṟaḷum",
      "Kārai poykait thāmarai kulaikka",
      "Nārai nīrnāy aṉṉamum nalindhiḍum",
      "Uzhavariṉ uyirmaṇ nañjuṟiṉ",
      "Kazhaṉiyum karumpoḍu kadhirmaṇi azhugumē."
    ],
    glossary: [
      {
        word: "மணலெலாம் நதிமடி பறித்திட",
        meaning: "ஆற்றின் மடியிலுள்ள ஆற்றுமணலை முழுமையாக அள்ளிச் சுரண்ட (Mining Out All Riverbed Sand From the River's Lap)"
      },
      { word: "மருதொடு", meaning: "ஆற்றங்கரையைப் பிடித்து நிற்கும் மருதம், காஞ்சி, வஞ்சி மரங்களோடு (Alongside Riverbank Marutham Trees)" },
      {
        word: "கரையற வறளும்",
        meaning: "நீரின்றி வரப்புகளும் கரைகளும் வெடித்துப் போகும் அளவுக்கு வறண்டுவிடும் (Runs Dry Down to Bare, Cracking Embankments)"
      },
      { word: "காரை", meaning: "நீர்நிலைகளை மூடி ஆக்கிரமிக்கும் சிமெண்ட் காரையும் கட்டிடமும் (Concrete / Cement Paving Encroaching on Wetlands)" },
      {
        word: "பொய்கைத் தாமரை குலைக்க",
        meaning: "தாமரையும் குவளையும் மலரும் இயற்கைப் பொய்கைகளைத் தூர்த்துச் சிதைக்க (Destroying Natural Ponds Where Lotuses Bloom)"
      },
      { word: "நலிந்திடும்", meaning: "வாழ்விடமும் தூய நீரும் இழந்து மெலிந்து அழியும் (Declines and Wastes Away)" },
      {
        word: "உயிர்மண் நஞ்சுறின்",
        meaning: "நுண்ணுயிரிகள் வாழும் வேளாண் உயிர்மண் வேதிநச்சுகளால் விஷமானால் (If Living Agricultural Soil Turns Toxic With Chemicals)"
      },
      {
        word: "கதிர்மணி அழுகுமே",
        meaning: "அறுவடைக்குத் தயாராகும் நெற்கதிர் மணிகளும் கரும்பும் அழுகிப் பாழாகும் (Ripening Grain Ears & Crops Rot and Decay)"
      }
    ],
    tamilExplanation:
      "ஆற்றின் மடியில் நீரைத் தேக்கி நிலத்தடி நீருக்கு ஊற்று தரும் ஆற்றுமணலையெல்லாம், கரை காக்கும் மருதம், காஞ்சி, வஞ்சி மரங்களோடு மனிதப் பேராசை அள்ளிப் பறித்துச் சுரண்டும்போது (மணலெலாம் மருதொடு நதிமடி பறித்திட), நிலத்தடி நீர்மட்டம் சரிந்து, ஊர்களில் உள்ள மனைக்கிணறுகளெல்லாம் குளங்களோடு சேர்ந்து கரைகள் வறண்டு வெடிக்குமளவுக்கு நீரற்றுப் போகின்றன (கிணறெலாம் குளமொடு கரையற வறளும்). நகர விரிவாக்கத்தின் காரைக் கட்டிடங்களும் கான்கிரீட் ஆக்கிரமிப்புகளும் (காரை) தாமரையும் குவளையும் பூக்கும் இயற்கைப் பொய்கைகளைத் தூர்த்துக் குலைக்கும்போது (பொய்கைத் தாமரை குலைக்க), அந்நீர்நிலைகளை நம்பி வாழும் நாரையும், நீர்நாயும், அன்னமும் (நாரை நீர்நாய் அன்னமும்), நீர்க்கோழி மற்றும் எருமை உள்ளிட்ட மருத உயிரினங்களும் வாழ்விடமிழந்து நலிந்து அழிகின்றன (நலிந்திடும்). இவ்வாறு உணவு படைக்கும் உழவர்களின் நுண்ணுயிர் நிறைந்த உயிர்மண் (உழவரின் உயிர்மண்) மிகை வேதிஉரங்களாலும் பூச்சிக்கொல்லி நச்சுகளாலும் விஷமாகிப் போனால் (நஞ்சுறின்), செழித்திருக்க வேண்டிய நெற்கழனிகளும், கரும்பொடு விளைந்த நெற்கதிர் மணிகளும் உயிர்ப்பிழந்து அழுகிப் பாழாகிவிடும் (கழனியும் கரும்பொடு கதிர்மணி அழுகுமே).",
    englishExplanation:
      "When uncontrolled sand mining strips away riverbed sand (Manalelaam Nadhimadi Paritthida) alongside riverbank Marutham, Kanchi, and Vanchi trees (Marudhodu), groundwater recharge fails—and household and farm wells (Kinarelaam) alongside village tanks (Kulamodu) run dry right down to bare embankments (Karaiyara Varalum). As concrete paving and urban encroachment (Kaarai) bury natural ponds and destroy blooming lotuses and water lilies (Poykait Thamarai Kulaikka), wetland storks (Naarai), river otters (Neernaai), swans (Annamum), waterfowl, and buffaloes waste away in decline (Nalindhidum). If the living, microbe-rich soil tended by farmers (Uzhavarin Uyirman) turns poisoned with toxic chemicals (Nanjurin), paddy fields (Kazhaniyum) alongside sugarcane (Karumpodu) and ripening grain ears (Kadhirmani) rot and decay (Azhugume).",
    greenThinking:
      "Fertile river plains (Marutham) are facing a four-front physical assault that directly hits human food and water security. First, illegal riverbed sand mining and riparian tree clearing (மணலெலாம் மருதொடு நதிமடி பறித்திட) rip away the natural sponge that slows river currents and filters water underground—instantly dropping water tables and drying out village tanks and wells (கிணறெலாம் குளமொடு கரையற வறளும்). Second, concrete sprawl over traditional ponds and lakes (காரை பொய்கைத் தாமரை குலைக்க) erases flood-absorbing wetlands and lotus ecosystems, starving indicator species like river otters (நீர்நாய்), storks (நாரை), and swans (அன்னம்) until freshwater biodiversity collapses (நலிந்திடும்). Third, overuse of synthetic pesticides, chemical fertilizers, and untreated effluents poisons the living soil microbiome (உழவரின் உயிர்மண் நஞ்சுறின்), destroying earthworms, beneficial bacteria, and natural drainage until roots choke and harvests of paddy and sugarcane rot (கழனியும் கரும்பொடு கதிர்மணி அழுகுமே). Restoring Marutham starts with banning riverbed sand stripping, reclaiming encroached lakes and ponds, and rebuilding chemical-free living soil.",
    quoteTamil:
      "நதிமணலும் மருதமும் பறித்துப் பொய்கையைக் காரையால் மூடி உழவரின் உயிர்மண்ணை நஞ்சாக்கினால், கிணறும் நீருயிரும் வறண்டு கழனியும் கதிர்மணியும் அழுகும்.",
    quoteEng:
      "Strip riverbed sand, pave over lotus ponds with concrete, and poison farmers' living soil—wells dry, wetland wildlife fades, and paddy fields and ripening grain rot away.",

    /* --- E. [SCHOLAR_VIEW — புலவர் பார்வை · யாப்பிலக்கணப் பின்னிணைப்பு] --- */
    scholarView: {
      sectionTitle: "புலவர் பார்வை · யாப்பிலக்கணப் பின்னிணைப்பு (Scholar View)",
      auditTitle: "Prosody & Structural Audit Checkpoints",
      meterAndSeerCount: {
        label: "Meter & Seer Count",
        detail:
          "Nerisai Asiriyappa — 4, 4, 4, 4, 3, 4 (23 seers total; Line 5 strictly Eetrayaladi Muchcheer)",
        status: "PASS"
      },
      classicalEnding: {
        label: "Classical Ending (ஏ)",
        detail:
          "Closes on 'அழுகுமே' (Egara Eeru — evoking stagnant, poisoned fields & rotting harvests; 100% distinct from all 27 prior endings P-01 through P-27)",
        status: "PASS"
      },
      pureIyarseerFootScan: {
        label: "Pure Iyarseer Foot Scan",
        lines: [
          "L1: மணலெலாம் (கருவிளம்) | மருதொடு (கருவிளம்) | நதிமடி (கருவிளம்) | பறித்திட (கருவிளம்)",
          "L2: கிணறெலாம் (கருவிளம்) | குளமொடு (கருவிளம்) | கரையற (கருவிளம்) | வறளும் (புளிமா)",
          "L3: காரை (தேமா) | பொய்கைத் (தேமா) | தாமரை (கூவிளம்) | குலைக்க (புளிமா)",
          "L4: நாரை (தேமா) | நீர்நாய் (தேமா) | அன்னமும் (கூவிளம்) | நலிந்திடும் (கருவிளம்)",
          "L5: உழவரின் (கருவிளம்) | உயிர்மண் (புளிமா) | நஞ்சுறின் (கூவிளம்)",
          "L6: கழனியும் (கருவிளம்) | கரும்பொடு (கருவிளம்) | கதிர்மணி (கருவிளம்) | அழுகுமே (கருவிளம்)"
        ],
        status: "PASS (23/23 pure 2-asai Iyarseers)"
      },
      asiriyathalai: {
        label: "Asiriyathalai (தளை)",
        detail:
          "17/17 internal bonds and 5/5 cross-line bonds (22/22 total) are pure Nerondra Asiriyathalai (மா + நேர்) or Niraiondra Asiriyathalai (விளம் + நிரை)",
        status: "PASS"
      },
      coupletRhyme: {
        label: "Couplet Rhyme (Edugai)",
        detail:
          "L1-L2: மணலெலாம் / கிணறெலாம் | L3-L4: காரை / நாரை | L5-L6: உழவரின் / கழனியும்",
        status: "PASS (Exact vowel-length & consonant match)"
      },
      alliteration: {
        label: "Alliteration (Monai)",
        detail:
          "L1: மணலெலாம்/மருதொடு | L2: கிணறெலாம்/குளமொடு/கரையற (triple) | L3: காரை/குலைக்க | L4: நாரை/நீர்நாய்/நலிந்திடும் (triple) | L5: உழவரின்/உயிர்மண் | L6: கழனியும்/கரும்பொடு/கதிர்மணி (triple)",
        status: "PASS (All 6 lines)"
      },
      karupporulVerification: {
        label: "Karupporul Verification",
        waterAndFlora: "நதிமடி, கிணறெலாம், குளம், பொய்கை, மருதம், தாமரை",
        faunaAndBirds: "நாரை, நீர்நாய், அன்னம்",
        peopleAndFood: "உழவர், கழனி, கரும்பு, கதிர்மணி",
        behavioralOodal:
          "Expresses human-induced ecological disruption purely through concrete action (நதிமடி பறித்திட, காரை பொய்கைத் தாமரை குலைக்க, உயிர்மண் நஞ்சுறின், கதிர்மணி அழுகுமே)",
        muthalPorulExclusion:
          "Marutham's space/time markers (வைகறை, வண்டல், அறுவகைப் பருவமும்) cleanly reserved for P-03, P-13 & P-23",
        status: "PASS"
      }
    }
  },


/* --------------------------------------------------------------------------
     POEM 29 — NEITHAL (SEASHORE & COASTAL REGION · KARUPPORUL · OODAL)
     -------------------------------------------------------------------------- */
  {
    /* --- A. [POEM_START] COMPLETE KARUPPORUL CLASSIFICATION BLUEPRINT --- */
    poemBlueprint: {
      id: "P-29",
      poemNumber: "பாடல் 29 (Poem 29)",
      uripporul:
        "ஊடல் (Friction & Estrangement: Human Excess, Ecological Rift, Climate Feedback & Reckoning)",
      porulType: "கருப்பொருள் (Natural & Cultural Elements)",
      tinai: "நெய்தல் (Seashore & Coastal Region)",
      deity: "வருணன் (Varunan — Guardian of marine balance, tides & ethical coastal limits)",
      water:
        "மணற்கிணறு, உவர்க்கழி — கேணிகள், கழியினில் (Coastal freshwater sand-wells & tidal backwater lagoons)",
      trees: "புன்னை, ஞாழல், கண்டல் (Laurelwood, Coastal Cassia, Mangrove)",
      flowers: "நெய்தல், தாழை, முண்டகம் (Blue Water Lily, Screwpine, Mundagam)",
      fauna: "முதலை, சுறா, நண்டு (Crocodile, Shark, Crab)",
      birds: "கடற்காகம், அன்றில், குருகு — குருகினம் (Seagull, Curlew, Coastal Heron)",
      people:
        "பரதவர், பரத்தியர், நுளையர் — பரதர், பாக்கம், படகு, மடிவலை (Fisherfolk, Coastal Hamlets, Boats & Trawl Nets)",
      food: "மீன், உப்பு — மீன்வளம் (Marine Fish Wealth & Salt)",
      stamp:
        "P-29 · ஊடல் (Friction & Estrangement: Human Excess, Ecological Rift, Climate Feedback & Reckoning) · கருப்பொருள் (Natural & Cultural Elements) · நெய்தல் (Seashore & Coastal Region)"
    },

    /* --- B. QUICK-ACCESS ENGINE KEYS --- */
    id: "P-29",
    number: "29",
    poemNumberLabel: "பாடல் 29 (Poem 29)",
    tinaiKey: "neithal",
    tinaiTamil: "நெய்தல்",
    tinaiEng: "Neithal — Seashore & Coastal Region",
    tinaiFull: "நெய்தல் (Seashore & Coastal Region)",
    uripporul:
      "ஊடல் (Friction & Estrangement: Human Excess, Ecological Rift, Climate Feedback & Reckoning)",
    porul: "கருப்பொருள் (Natural & Cultural Elements)",
    stamp:
      "P-29 · ஊடல் (Friction & Estrangement: Human Excess, Ecological Rift, Climate Feedback & Reckoning) · கருப்பொருள் (Natural & Cultural Elements) · நெய்தல் (Seashore & Coastal Region)",

    /* --- C. VISUAL ASSET PATH & CAPTION --- */
    image: "assets/images/intro-p29.jpg",
    imageCaption:
      "கருப்பொருள் · நீர்: கேணிகள், கழியினில் · மரம் & பூ: கண்டல், புன்னை · விலங்கு & பறவை: நண்டு, குருகினம், சுறா · மக்கள் & உணவு: பரதர், படகு, பாக்கம், மடிவலை, மீன்வளம்",

    /* --- D. [READER_VIEW — வாசகர் பார்வை] --- */
    readerViewLabel: "வாசகர் பார்வை · Reader View",
    lines: [
      "கண்டல் புன்னை கேணிகள் கெடுக்க",
      "நண்டொடு குருகினம் கழியினில் நசுங்கிடும்",
      "வரம்பற மடிவலை சுறவொடு வழித்திட",
      "பரதரின் படகும் பாக்கமும் பழுதுறும்",
      "பொறுப்பறக் கழிவுகள் புகுத்திடின்",
      "மறுவழி அறவே மீன்வளம் சிதறுமே."
    ],
    transliteration: [
      "Kaṇḍal puṉṉai kēṇigaḷ keḍukka",
      "Naṇḍoḍu kurugiṉam kazhiyiṉil nasuṅgiḍum",
      "Varambaṟa maḍivalai suṟavoḍu vazhitthiḍa",
      "Paradhariṉ paḍagum pākkamum pazhudhuṟum",
      "Poṟuppaṟak kazhivugaḷ pugutthiḍiṉ",
      "Maṟuvazhi aṟavē mīṉvaḷam sidhaṟumē."
    ],
    glossary: [
      {
        word: "கண்டல் புன்னை கேணிகள் கெடுக்க",
        meaning:
          "கடலோர அலையாத்தி மரங்கள், புன்னைச் சோலைகள் மற்றும் நன்னீர் மணற்கிணறுகளை அழித்துக் கெடுக்க (Destroying Coastal Mangroves, Laurelwood Groves & Freshwater Sand-Wells)"
      },
      {
        word: "குருகினம்",
        meaning: "கடற்கரை நாரை, அன்றில், கடற்காகம் முதலிய பறவை இனங்கள் (Flocks of Coastal Waterbirds / Herons)"
      },
      {
        word: "கழியினில் நசுங்கிடும்",
        meaning: "உவர்க்கழிப் பின்னீர்வெளியில் மூச்சுத்திணறி நசுங்கி மடியும் (Crushed and Suffocated Inside Backwater Lagoons)"
      },
      { word: "வரம்பற", meaning: "தன்னடக்கமும் சுயக்கட்டுப்பாடும் இன்றி (Without Self-Restraint / Stripped of Boundaries)" },
      {
        word: "மடிவலை வழித்திட",
        meaning: "கடலடியை முற்றிலும் சுரண்டி அழிக்கும் இழுவை மடிவலைகள் வழித்து எடுக்க (Bottom-Trawling Drag-Nets Scraping the Seabed Clean)"
      },
      {
        word: "பாக்கமும் பழுதுறும்",
        meaning: "கடற்கரை மீனவர் ஊர்கள் வாழ்வாதாரம் சிதைந்து சீர்குலையும் (Coastal Hamlets Fall Into Ruin and Decay)"
      },
      {
        word: "பொறுப்பறக் கழிவுகள் புகுத்திடின்",
        meaning:
          "அறப்பொறுப்பும் கணக்குக்கூறும் உணர்வும் இன்றி நச்சுக்கழிவுகளைக் கடலில் கொட்டிப் புகுத்தினால் (If Toxic Wastes Are Poured Into the Sea Without Ethical Accountability)"
      },
      {
        word: "மறுவழி அறவே சிதறுமே",
        meaning:
          "மீண்டும் மீட்க எவ்வித மறுவழியும் இன்றி மீளா அழிவாய் முற்றிலும் சிதறிப்போகும் (Irreversibly Shatters With Every Path of Recovery Erased)"
      }
    ],
    tamilExplanation:
      "கடற்கரை அரணான கண்டல் அலையாத்திகளையும், புன்னை, ஞாழல், தாழை, நெய்தல் தாவரங்களையும், நன்னீர் ஊறும் மணற்கேணிகளையும் மனித ஆக்கிரமிப்புகள் சிதைத்துக் கெடுக்கும்போது (கண்டல் புன்னை கேணிகள் கெடுக்க), உவர்க்கழிப் பின்னீர்வெளிகளை நம்பி வாழும் நண்டுகளும் குருகினப் பறவைகளும் அன்றில் முதலிய கடற்கரை உயிர்களும் வாழ்விடமிழந்து கழியினுள்ளேயே நசுங்கி மடிகின்றன (நண்டொடு குருகினம் கழியினில் நசுங்கிடும்). தன்னடக்கமும் சுயக்கட்டுப்பாடும் அற்று (வரம்பற) கடலடியைச் சுரண்டும் மடிவலைகள் சுறா, முதலை முதலிய கடலுயிர்களோடு இளமீன் குஞ்சுகளையும் முற்றிலும் வழித்தெடுத்து அழிக்கும்போது (மடிவலை சுறவொடு வழித்திட), தலைமுறை தலைமுறையாய்க் கடலை நம்பி வாழும் பரதவர் மற்றும் நுளையர்களின் படகுகளும் கடற்கரைப் பாக்கங்களும் வாழ்வாதாரமிழந்து சீர்குலைந்து போகின்றன (பரதரின் படகும் பாக்கமும் பழுதுறும்). இவ்வாறு எவ்வித அறப்பொறுப்பும் பொறுப்புணர்வும் இன்றி (பொறுப்பற), நெகிழி, எண்ணெய், வேதி மற்றும் நகரக் கழிவுகளைக் கடலுக்குள் தொடர்ந்து கொட்டிப் புகுத்தினால் (கழிவுகள் புகுத்திடின்), மீண்டும் பழைய நிலைக்குத் திரும்ப எவ்வித மறுவழியும் இல்லாதபடி (மறுவழி அறவே) கடலின் உயிர் ஆதாரமான மீன்வளமும் கடல்சார் உயிர்சூழலும் மீளா அழிவாய் முற்றிலும் சிதறிவிடும் (மீன்வளம் சிதறுமே).",
    englishExplanation:
      "When coastal encroachment ruins mangroves (Kandal), laurelwood (Punnai), screwpine, and freshwater sand-wells (Kenigal Kedukka), crabs (Nandodu) alongside flocks of coastal birds (Kuruginam) are crushed and suffocated inside degraded backwater lagoons (Kazhiyinil Nasungidum). When bottom-trawling drag-nets operated without self-restraint (Varambara Madivalai) scrape the seabed clean of sharks (Suravodu), marine fauna, and breeding grounds (Vazhitthida), both the fishing boats (Padagum) and coastal hamlets (Paakkamum) of Parathavar communities fall into ruin (Pazhudhurum). If humanity keeps pouring industrial, plastic, and chemical wastes into coastal waters with zero ethical accountability (Porupparak Kazhivugal Pugutthidin), every path of recovery is erased (Maruvazhi Arave)—and the ocean's living abundance shatters irreversibly (Meenvalam Sidharume).",
    greenThinking:
      "In Neithal, creative friction (Oodal) only heals when it calls humanity back to self-restraint (வரம்பு) and ethical accountability (பொறுப்பு). When those two guardrails fail, human-induced coastal disruption crosses tipping points that cannot simply be reversed. Clearing coastal mangroves (கண்டல்), Punnai shelterbelts, and freshwater sand-wells (கேணிகள்) for ports, concrete seawalls, and unchecked sprawl strips away coastal buffers and suffocates estuary nurseries (கழியினில் நசுங்கிடும்). Industrial bottom-trawling (வரம்பற மடிவலை) destroys seafloor habitats and apex marine predators (சுறா) faster than oceans can replenish them—turning short-term catch booms into long-term collapse for traditional Parathavar boats and coastal towns (படகும் பாக்கமும் பழுதுறும்). Compounding that extraction with unaccountable dumping of plastics, oil spills, micro-pollutants, and untreated sewage (பொறுப்பறக் கழிவுகள் புகுத்திடின்) creates oxygen-starved marine dead zones and toxic food chains—driving coastal ecosystems past the point of no return (மறுவழி அறவே மீன்வளம் சிதறுமே). True coastal ethics demands binding limits on trawling, zero-waste discharge, and strict legal accountability for every shore we touch.",
    quoteTamil:
      "கண்டலும் கேணியும் கெடுத்து வரம்பற மடிவலையால் வழித்துப் பொறுப்பறக் கழிவுகளைப் புகுத்தினால், மறுவழி அறவே கடலின் மீன்வளம் சிதறும்.",
    quoteEng:
      "Destroy mangroves and sand-wells, scrape seabeds without self-restraint, and dump wastes without ethical accountability—and coastal marine abundance shatters with every path of recovery erased.",

    /* --- E. [SCHOLAR_VIEW — புலவர் பார்வை · யாப்பிலக்கணப் பின்னிணைப்பு] --- */
    scholarView: {
      sectionTitle: "புலவர் பார்வை · யாப்பிலக்கணப் பின்னிணைப்பு (Scholar View)",
      auditTitle: "Prosody & Structural Audit Checkpoints",
      meterAndSeerCount: {
        label: "Meter & Seer Count",
        detail:
          "Nerisai Asiriyappa — 4, 4, 4, 4, 3, 4 (23 seers total; Line 5 strictly Eetrayaladi Muchcheer)",
        status: "PASS"
      },
      classicalEnding: {
        label: "Classical Ending (ஏ)",
        detail:
          "Closes on 'சிதறுமே' (Egara Eeru — evoking marine biodiversity & coastal abundance shattering irreversibly; 100% distinct from all 28 prior endings P-01 through P-28)",
        status: "PASS"
      },
      pureIyarseerFootScan: {
        label: "Pure Iyarseer Foot Scan",
        lines: [
          "L1: கண்டல் (தேமா) | புன்னை (தேமா) | கேணிகள் (கூவிளம்) | கெடுக்க (புளிமா)",
          "L2: நண்டொடு (கூவிளம்) | குருகினம் (கருவிளம்) | கழியினில் (கருவிளம்) | நசுங்கிடும் (கருவிளம்)",
          "L3: வரம்பற (கருவிளம்) | மடிவலை (கருவிளம்) | சுறவொடு (கருவிளம்) | வழித்திட (கருவிளம்)",
          "L4: பரதரின் (கருவிளம்) | படகும் (புளிமா) | பாக்கமும் (கூவிளம்) | பழுதுறும் (கருவிளம்)",
          "L5: பொறுப்பறக் (கருவிளம்) | கழிவுகள் (கருவிளம்) | புகுத்திடின் (கருவிளம்)",
          "L6: மறுவழி (கருவிளம்) | அறவே (புளிமா) | மீன்வளம் (கூவிளம்) | சிதறுமே (கருவிளம்)"
        ],
        status: "PASS (23/23 pure 2-asai Iyarseers)"
      },
      asiriyathalai: {
        label: "Asiriyathalai (தளை)",
        detail:
          "17/17 internal bonds and 5/5 cross-line bonds (22/22 total) are pure Nerondra Asiriyathalai (மா + நேர்) or Niraiondra Asiriyathalai (விளம் + நிரை)",
        status: "PASS"
      },
      coupletRhyme: {
        label: "Couplet Rhyme (Edugai)",
        detail:
          "L1-L2: கண்டல் / நண்டொடு | L3-L4: வரம்பற / பரதரின் | L5-L6: பொறுப்பறக் / மறுவழி",
        status: "PASS (Exact vowel-length & consonant match)"
      },
      alliteration: {
        label: "Alliteration (Monai)",
        detail:
          "L1: கண்டல்/கேணிகள்/கெடுக்க (triple) | L2: நண்டொடு/நசுங்கிடும் | L3: வரம்பற/வழித்திட | L4: பரதரின்/படகும்/பாக்கமும்/பழுதுறும் (quadruple) | L5: பொறுப்பறக்/புகுத்திடின் | L6: மறுவழி/மீன்வளம்",
        status: "PASS (All 6 lines)"
      },
      karupporulVerification: {
        label: "Karupporul Verification",
        waterAndFlora: "கேணிகள், கழியினில், கண்டல், புன்னை",
        faunaAndBirds: "நண்டு, குருகினம், சுறா, மீன்வளம்",
        peopleAndFood: "மடிவலை, பரதர், படகு, பாக்கம்",
        behavioralOodal:
          "Expresses collapsed self-restraint & ethical accountability purely through concrete action (கேணிகள் கெடுக்க, வரம்பற மடிவலை வழித்திட, பொறுப்பறக் கழிவுகள் புகுத்திடின், மறுவழி அறவே சிதறுமே)",
        muthalPorulExclusion:
          "Neithal's space/time markers (எற்பாடு, அறுவகைப் பருவமும், பெருமணல்) cleanly reserved for P-04, P-14 & P-24",
        status: "PASS"
      }
    }
  },

  /* --------------------------------------------------------------------------
     POEM 30 — PALAI (ARID & PARCHED WASTELAND · KARUPPORUL · OODAL)
     -------------------------------------------------------------------------- */
  {
    /* --- A. [POEM_START] COMPLETE KARUPPORUL CLASSIFICATION BLUEPRINT --- */
    poemBlueprint: {
      id: "P-30",
      poemNumber: "பாடல் 30 (Poem 30)",
      uripporul:
        "ஊடல் (Friction & Estrangement: Human Excess, Ecological Rift, Climate Feedback & Reckoning)",
      porulType: "கருப்பொருள் (Natural & Cultural Elements)",
      tinai: "பாலை (Arid & Parched Wasteland)",
      deity: "கொற்றவை (Kotravai — Guardian of dryland endurance & ecological limits)",
      water:
        "வற்றிய சுனை, வற்றிய கிணறு — அருஞ்சுனை, ஆழ்துளை (Scarce desert springs & aquifers drained by mechanized deep borewells)",
      trees: "இலுப்பை, பாலை, ஓமை (Indian Butter Tree, Ivory Tree, Omai)",
      flowers: "குரவம், பாதிரி, மராஅம் (Bottle-Flower, Trumpet Flower, Maraam)",
      fauna: "வலி இழந்த யானை, புலி, செந்நாய் (Fatigued Elephant, Tiger, Wild Dog)",
      birds: "கழுகு, பருந்து, புறா — புள்ளினம் (Vulture, Kite & Dove)",
      people: "எயினர், எயிற்றியர், மறவர் (Resilient Dryland Dwellers)",
      food: "வழிப்பொருள் (Scarce Survival Routes & Foraged Sustenance)",
      stamp:
        "P-30 · ஊடல் (Friction & Estrangement: Human Excess, Ecological Rift, Climate Feedback & Reckoning) · கருப்பொருள் (Natural & Cultural Elements) · பாலை (Arid & Parched Wasteland)"
    },

    /* --- B. QUICK-ACCESS ENGINE KEYS --- */
    id: "P-30",
    number: "30",
    poemNumberLabel: "பாடல் 30 (Poem 30)",
    tinaiKey: "palai",
    tinaiTamil: "பாலை",
    tinaiEng: "Palai — Arid & Parched Wasteland",
    tinaiFull: "பாலை (Arid & Parched Wasteland)",
    uripporul:
      "ஊடல் (Friction & Estrangement: Human Excess, Ecological Rift, Climate Feedback & Reckoning)",
    porul: "கருப்பொருள் (Natural & Cultural Elements)",
    stamp:
      "P-30 · ஊடல் (Friction & Estrangement: Human Excess, Ecological Rift, Climate Feedback & Reckoning) · கருப்பொருள் (Natural & Cultural Elements) · பாலை (Arid & Parched Wasteland)",

    /* --- C. VISUAL ASSET PATH & CAPTION --- */
    image: "assets/images/intro-p30.jpg",
    imageCaption:
      "கருப்பொருள் · நீர்: அருஞ்சுனை, ஆழ்துளை · மரம் & பூ: பாலை, பாதிரி, இலுப்பை · விலங்கு & பறவை: செந்நாய், புள்ளினம் · மக்கள் & உணவு: எயினர், வழிப்பொருள்",

    /* --- D. [READER_VIEW — வாசகர் பார்வை] --- */
    readerViewLabel: "வாசகர் பார்வை · Reader View",
    lines: [
      "அன்று பாலை பாதிரி அரும்ப",
      "இன்று வேரற இலுப்பை வீழும்",
      "செந்நாய் புள்ளினம் நிழலறச் சுருங்க",
      "வெந்திட வழியற எயினரும் பிரிவர்",
      "ஆழ்துளை அருஞ்சுனை உறிஞ்சின்",
      "பாழ்படப் பசையற வெறுமணல் பொசுங்குமே."
    ],
    transliteration: [
      "Aṉṟu pālai pādhiri arumpa",
      "Iṉṟu vēraṟa iluppai vīzhum",
      "Sennāy puḷḷiṉam nizhalaraṟac curuṅga",
      "Vendhiḍa vazhiyaṟa eyiṉarum pirivar",
      "Āzhthuḷai aruñcuṉai uṟiñjiṉ",
      "Pāzhpaḍap pasaiyaṟa veṟumaṇal posuṅgumē."
    ],
    glossary: [
      {
        word: "அன்று பாலை பாதிரி அரும்ப",
        meaning:
          "சங்க காலப் பாலைநிலம் உயிர்ப்பற்ற வெற்றுப் பாலைவனமன்றி, பாதிரி முதலிய மலர்கள் அரும்பி வாழும் தகவமைப்பு நிலமாக விளங்க (Whereas in the Sangam Era Even Palai Supported Budding Paathiri Blooms)"
      },
      {
        word: "இன்று வேரற இலுப்பை வீழும்",
        meaning:
          "இன்றைய நவீன காலத்தில் மனித அழிப்பால் வேரோடு சாய்ந்து வறட்சி தாங்கும் இலுப்பை மரங்களே வீழ்ந்து அழியும் (Today, Stripped to the Roots, Even Drought-Hardy Iluppai Trees Fall)"
      },
      {
        word: "செந்நாய் புள்ளினம்",
        meaning: "பாலை நிலத்துச் செந்நாய்களும் கழுகு, பருந்து, புறா முதலிய பறவையினங்களும் (Wild Dogs & Flocks of Dryland Birds)"
      },
      {
        word: "நிழலறச் சுருங்க",
        meaning: "தங்கி இளைப்பாறக் குறுநிழலும் அற்று உயிர்த்தொகை சுருங்கி அழிய (Dwindling Away Stripped of Shade)"
      },
      {
        word: "வெந்திட வழியற",
        meaning: "மண் வெந்து தகித்து வாழ்வாதார வழிகள் முற்றிலும் அற்றுப்போக (As Earth Scorches and Every Survival Path Vanishes)"
      },
      {
        word: "எயினரும் பிரிவர்",
        meaning: "வறட்சியிலும் தளராத பாலை எயினர் மக்களும் வாழ இயலாது இடம்பெயர்ந்து பிரிவார்கள் (Even Resilient Eyinar Dwellers Are Forced to Depart)"
      },
      {
        word: "ஆழ்துளை அருஞ்சுனை உறிஞ்சின்",
        meaning:
          "ஆழ்துளை எந்திரங்கள் நிலத்தடி நீரையும் அரிய பாலைச் சுனைகளையும் முற்றிலும் உறிஞ்சி எடுத்தால் (If Deep Borewells Suck Dry the Last Precious Springs)"
      },
      {
        word: "பாழ்படப் பசையற வெறுமணல் பொசுங்குமே",
        meaning:
          "உயிர்ப்பசை முற்றிலும் வற்றிப் பாழாகி, உயிரற்ற நவீன வெறுமணல் பாலைவனமாய்ப் பொசுங்கிவிடும் (Ruined and Stripped of All Living Moisture, Sterile Desert Sand Scorches Lifeless)"
      }
    ],
    tamilExplanation:
      "சங்க காலத்தில் 'பாலை' என அழைக்கப்பட்ட நிலம் இன்றைய உயிரற்ற பாலைவனத்தைப் போன்றதன்று; வறட்சிக் காலத்திலும் தன்னைத் தகவமைத்துக்கொண்டு பாலை, ஓமை, இலுப்பை மரங்களொடு பாதிரி, குரவம், மராஅம் மலர்கள் அரும்பி உயிர்களைக் காக்கும் வாழ்வியல் நிலமாகவே அன்று விளங்கியது (அன்று பாலை பாதிரி அரும்ப). ஆனால் இன்றைய நவீன காலத்தில் மனித ஆக்கிரமிப்பு, சுரங்கத் தோண்டல் மற்றும் மரமழிப்பால் வேரோடு பிடுங்கப்பட்டு, கடுமையான வறட்சியையும் தாங்கி நிற்கும் இலுப்பை மரங்களே சாய்ந்து வீழ்கின்றன (இன்று வேரற இலுப்பை வீழும்). அம்மரங்கள் தந்த குறுநிழலும் அற்றுப்போனதால் (நிழலற), பாலைக்குரிய செந்நாய்களும் களிறுகளும், கழுகு, பருந்து, புறா ஆகிய புள்ளினங்களும் உணவும் தஞ்சமும் இன்றி எண்ணிக்கையில் சுருங்கி மறைகின்றன (செந்நாய் புள்ளினம் நிழலறச் சுருங்க). வெப்பம் மிகுந்து நிலம் வெந்து தகிப்பதால் (வெந்திட) உயிர்வாழும் வழிகள் முற்றிலும் அற்றுப்போய் (வழியற), கடினச் சூழலிலும் உறுதி தளராமல் வாழ்ந்த எயினரும் மறவரும் தம் மண்ணை விட்டு இடம்பெயர்ந்து பிரிய நேரிடுகிறது (எயினரும் பிரிவர்). இவ்வாறு எல்லை மீறிய ஆழ்துளை எந்திரங்கள் நிலத்தின் அடியிலிருக்கும் அரிய ஊற்றுகளையும் சுனைகளையும் கடைசித் துளிவரை உறிஞ்சி எடுத்துக்கொண்டே இருந்தால் (ஆழ்துளை அருஞ்சுனை உறிஞ்சின்), மண்ணின் ஈரப்பசையும் உயிர்ச்சத்தும் முற்றிலும் வற்றிப் பாழாகி (பாழ்படப் பசையற), சங்கப் பாலை தன் உயிர்ப்பை முற்றிலும் இழந்து, உயிரற்ற நவீன வெறுமணல் பாலைவனமாய்ப் பொசுங்கிப்போகும் (வெறுமணல் பொசுங்குமே).",
    englishExplanation:
      "Whereas in the Sangam era (Andru) even Palai was an adaptive living dryland where hardy Paalai trees and Paathiri blossoms budded with resilience (Paalai Paathiri Arumpa), today (Indru) human clearing uproots and fells even drought-hardy Iluppai and Omai trees down to their roots (Verara Iluppai Veezhum). Stripped of the sparse canopy shade that once sustained them (Nizhalara), wild dogs (Sennaai), fatigued elephants, and flocks of dryland birds—vultures, kites, and doves (Pullinam)—dwindle away (Surunga). As the exposed earth scorches (Vendhida) and every survival route vanishes (Vazhiyara), even the steadfast Eyinar and Maravar dwellers are forced to leave their homeland (Eyinarum Pirivar). If mechanized deep borewells (Aazhthulai) suck dry the final precious springs and deep aquifers (Arunjunai Urinjin), ruined into waste (Paazhpada) and stripped of every trace of living moisture (Pasaiyara), ancient adaptive Palai collapses into sterile, lifeless modern desert sand that scorches barren (Verumanal Posungume).",
    greenThinking:
      "There is a profound ecological chasm between Sangam-era Palai and the modern-era Desert we are accelerating today. In classical Tolkappiyam, Palai was a seasonal transformation (திரிபு) that still functioned as a finely tuned dryland ecosystem: deep-rooted Iluppai, Paalai, and Omai trees held subsurface moisture, Paathiri and Kuravam flowered in sparse shade (அன்று பாலை பாதிரி அரும்ப), scarce springs nourished elephants, wild dogs, vultures, and doves, and frugal Eyinar communities endured through tight ecological discipline. Today, human-induced pressures worsen drylands past recovery: bulldozing native scrub and dryland trees (இன்று வேரற இலுப்பை வீழும்) destroys micro-shade and triggers wildlife collapse (செந்நாய் புள்ளினம் நிழலறச் சுருங்க), while mechanized deep borewells (ஆழ்துளை அருஞ்சுனை உறிஞ்சின்) mine fossil aquifers that took millennia to recharge—drying out wells, forcing rural climate displacement (எயினரும் பிரிவர்), and stripping soil of organic moisture until living drylands tip into sterile, scorching deserts (பாழ்படப் பசையற வெறுமணல் பொசுங்குமே). Protecting native dryland trees and capping groundwater extraction is what keeps seasonal aridity from hardening into permanent wasteland.",
    quoteTamil:
      "அன்று பாதிரி அரும்பிய சங்கப் பாலையில் இன்று வேரற இலுப்பை வீழ்ந்து ஆழ்துளை சுனையை உறிஞ்சினால், பசையற வெறுமணல் பாலைவனமாய்ப் பொசுங்கும்.",
    quoteEng:
      "Where Sangam Palai once budded with Paathiri, uprooting hardy Iluppai trees and draining aquifers with deep borewells strips the last living moisture—turning adaptive drylands into scorching, lifeless desert.",

    /* --- E. [SCHOLAR_VIEW — புலவர் பார்வை · யாப்பிலக்கணப் பின்னிணைப்பு] --- */
    scholarView: {
      sectionTitle: "புலவர் பார்வை · யாப்பிலக்கணப் பின்னிணைப்பு (Scholar View)",
      auditTitle: "Prosody & Structural Audit Checkpoints",
      meterAndSeerCount: {
        label: "Meter & Seer Count",
        detail:
          "Nerisai Asiriyappa — 4, 4, 4, 4, 3, 4 (23 seers total; Line 5 strictly Eetrayaladi Muchcheer)",
        status: "PASS"
      },
      classicalEnding: {
        label: "Classical Ending (ஏ)",
        detail:
          "Closes on 'பொசுங்குமே' (Egara Eeru — evoking sterile modern desert sand scorching lifeless; 100% distinct from all 29 prior endings P-01 through P-29)",
        status: "PASS"
      },
      pureIyarseerFootScan: {
        label: "Pure Iyarseer Foot Scan",
        lines: [
          "L1: அன்று (தேமா) | பாலை (தேமா) | பாதிரி (கூவிளம்) | அரும்ப (புளிமா)",
          "L2: இன்று (தேமா) | வேரற (கூவிளம்) | இலுப்பை (புளிமா) | வீழும் (தேமா)",
          "L3: செந்நாய் (தேமா) | புள்ளினம் (கூவிளம்) | நிழலறச் (கருவிளம்) | சுருங்க (புளிமா)",
          "L4: வெந்திட (கூவிளம்) | வழியற (கருவிளம்) | எயினரும் (கருவிளம்) | பிரிவர் (புளிமா)",
          "L5: ஆழ்துளை (கூவிளம்) | அருஞ்சுனை (கருவிளம்) | உறிஞ்சின் (புளிமா)",
          "L6: பாழ்படப் (கூவிளம்) | பசையற (கருவிளம்) | வெறுமணல் (கருவிளம்) | பொசுங்குமே (கருவிளம்)"
        ],
        status: "PASS (23/23 pure 2-asai Iyarseers)"
      },
      asiriyathalai: {
        label: "Asiriyathalai (தளை)",
        detail:
          "17/17 internal bonds and 5/5 cross-line bonds (22/22 total) are pure Nerondra Asiriyathalai (மா + நேர்) or Niraiondra Asiriyathalai (விளம் + நிரை)",
        status: "PASS"
      },
      coupletRhyme: {
        label: "Couplet Rhyme (Edugai)",
        detail:
          "L1-L2: அன்று / இன்று | L3-L4: செந்நாய் / வெந்திட | L5-L6: ஆழ்துளை / பாழ்படப்",
        status: "PASS (Exact vowel-length & consonant match)"
      },
      alliteration: {
        label: "Alliteration (Monai)",
        detail:
          "L1: அன்று/அரும்ப & பாலை/பாதிரி (double) | L2: இன்று/இலுப்பை & வேரற/வீழும் (double) | L3: செந்நாய்/சுருங்க | L4: வெந்திட/வழியற | L5: ஆழ்துளை/அருஞ்சுனை | L6: பாழ்படப்/பசையற/பொசுங்குமே (triple)",
        status: "PASS (All 6 lines)"
      },
      karupporulVerification: {
        label: "Karupporul Verification",
        waterAndFlora: "அருஞ்சுனை, பாலை, பாதிரி, இலுப்பை",
        faunaAndBirds: "செந்நாய், புள்ளினம்",
        peopleAndFood: "எயினர், ஆழ்துளை",
        behavioralOodal:
          "Expresses Sangam Palai vs Modern Desert ecological breakdown purely through concrete action (வேரற இலுப்பை வீழும், நிழலறச் சுருங்க, வழியற எயினரும் பிரிவர், ஆழ்துளை அருஞ்சுனை உறிஞ்சின், வெறுமணல் பொசுங்குமே)",
        muthalPorulExclusion:
          "Palai's space/time markers (வேனில், பின்பனி, நண்பகல், நெடுஞ்சுரம்) cleanly reserved for P-05, P-15 & P-25",
        status: "PASS"
      }
    }
  }


];

/* ============================================================================
   4. PILLAR CLOSING SUMMARIES DATABASE (10 SUMMARIES: 1A–5A & 1B–5B)
   PURPOSE: Lossless storage of the closing synopsis after every 5-poem block.
   CURRENT STATE: 2 Summaries loaded ("1A" & "1B") -> Pillar 1 Complete (P-01 to P-10).
   HOW TO ADD MORE: Add a comma (,) after the closing brace `}` of "1B", then
                    copy the same object schema using keys "2A", "2B", ..., "5B".
   ============================================================================ */
const SUMMARIES_DATA = {
  /* ==========================================================================
     SUMMARY 1A — PUNARTHAL × MUTHAL PORUL (P-01 TO P-05)
     ========================================================================== */
  "1A": {
    /* --- A. [SYNOPSIS_START] HEADER METADATA --- */
    key: "1A",
    sectionId: "SEC-1A",
    sectionLabel: "பகுதி 1A நிறைவுச் சுருக்கம் — Section 1A Closing Synopsis",
    titleTamil: "பகுதி 1A நிறைவுச் சுருக்கம்",
    titleEng: "Section 1A Closing Synopsis",
    combination:
      "புணர்தல் (Punartal — Union) -> முதற்பொருள் (Muthal Porul — Space & Time) -> ஐந்திணை (5 Tinai Landscapes)",
    poemRange: "P-01 to P-05",
    endingSuite:
      "மாயுமே (Perishes) -> வற்றுமே (Dries up) -> சாயுமே (Collapses) -> கரையுமே (Erodes away) -> கருகுமே (Scorches to ash)",
    milestoneNote: "",

    /* --- B. [1_TOLKAPPIYAM_VS_REAWAKENED] COMPARISON TABLE --- */
    comparisonRows: [
      {
        dimension: "Core Subject of Punartal",
        classical: "Intimate union between two lovers (Thalaivan & Thalaivi).",
        reawakened:
          "Planetary Harmony, Alignment, Symbiosis & Co-creation between Land, Season, Time, and Living Systems."
      },
      {
        dimension: "Landscape Scope",
        classical: "Locked Punartal primarily to Kurinji (mountains at midnight).",
        reawakened:
          "Unlocks Punartal across all five worlds—showing that mountains, forests, plains, coasts, and even arid drylands survive through their own exact pact with time."
      },
      {
        dimension: "Role of Muthal Porul",
        classical:
          "Space (Nilam) and Time (Pozhudhu) serve as the atmospheric backdrop intensifying human emotion.",
        reawakened:
          "Space and Time are revealed as the active planetary engine—the climate, water, thermal, and tidal clock that generates life itself."
      },
      {
        dimension: "Nature of Disruption",
        classical: "Emotional longing, separation, or social obstacle between two people.",
        reawakened:
          "Human-driven ecological fracture (the 3-seer Line 5 break): deforestation, greenhouse gas (GHG) warming, pollution, river abuse, coastal destruction, and biodiversity loss."
      },
      {
        dimension: "Meter & Lineage",
        classical: "Asiriyappa (Noorpa sutras) naming living ecosystems as Ulagam (\"worlds\").",
        reawakened:
          "Strict 6-line Nerisai Asiriyappa (4, 4, 4, 4, 3, 4 seers, pure Iyarseers, classical 'ஏ' close)—preserving Tolkappiyar's exact ancestral grammar for future generations."
      }
    ],

    /* --- C. [2_FIVE_LANDSCAPE_SNAPSHOT] (P-01 TO P-05) --- */
    snapshotContextHeader: "Time & Season (Muthal Porul)",
    snapshotRows: [
      {
        id: "P-01",
        tinai: "குறிஞ்சி (Mountains)",
        context: "Koothir, Munpani | Midnight (Yamam)",
        symbiosis:
          "Cloud-forest peaks condense sky-moisture into perennial headwaters feeding every valley below.",
        fractureL5: "குன்றும் கூதிரும் குலையின்",
        crisisMirror:
          "Hill deforestation, quarrying, warming peaks -> landslides, flash floods, dried river origins.",
        verdictE: "மாயுமே (Perishes)"
      },
      {
        id: "P-02",
        tinai: "முல்லை (Forests)",
        context: "Kaar Kaalam | Dusk (Maalai)",
        symbiosis:
          "Monsoon clouds and red woodland earth (Sempulam) unite in seasonal timing to regenerate living soil.",
        fractureL5: "காடும் மாரியும் குலையின்",
        crisisMirror:
          "Forest loss, GHG-driven erratic monsoons -> crusted soil, lost carbon sinks, biodiversity loss.",
        verdictE: "வற்றுமே (Dries up)"
      },
      {
        id: "P-03",
        tinai: "மருதம் (Plains)",
        context: "All 6 Seasons | Dawn (Vaikarai)",
        symbiosis:
          "Alluvial silt, sweet water (Theempunal), and year-round seasons co-create sustained nourishment.",
        fractureL5: "வயலொடு பருவமும் வலிகெடின்",
        crisisMirror:
          "Chemical soil pollution, river contamination, floodplain sprawl -> dead rivers, food fragility.",
        verdictE: "சாயுமே (Collapses)"
      },
      {
        id: "P-04",
        tinai: "நெய்தல் (Coast)",
        context: "All 6 Seasons | Sunset (Erpaadu)",
        symbiosis:
          "Sea, vast sand (Perumanal), and saltwater lagoons prove opposites multiply life at balanced margins.",
        fractureL5: "கடலொடு பருவமும் கலங்கிடின்",
        crisisMirror:
          "Marine plastic & sewage pollution, ocean warming, sand mining -> coastal erosion, storm surges, coral death.",
        verdictE: "கரையுமே (Erodes away)"
      },
      {
        id: "P-05",
        tinai: "பாலை (Drylands)",
        context: "Venil, Pinpani | Midday (Nanpagal)",
        symbiosis:
          "Even fierce summer heat co-creates resilient life when tempered by late dew (Pinpani) and measure.",
        fractureL5: "சுரமொடு பருவமும் சுடர்மிகின்",
        crisisMirror:
          "Fossil-fuel GHG excess & global heating past thermal limits -> desertification, wet-bulb extremes.",
        verdictE: "கருகுமே (Scorches to ash)"
      }
    ],

    /* --- D. [3_TAMIL_CLOSING_SYNOPSIS — நிறைவுச் சுருக்கம்] (3 Paragraphs) --- */
    tamilSynopsis: [
      "இப்பகுதியில் அமைந்த ஐந்து பாடல்களும் (P-01 முதல் P-05 வரை) ஒரு மாபெரும் புவி விதியை உலகுக்கு உணர்த்துகின்றன: உயிர்வாழ்க்கை என்பது தற்செயலான நிகழ்வு அல்ல; அது நிலமும் காலமும் தத்தம் அளவோடு இணைந்து நிகழ்த்தும் கூட்டுப்படைப்பு (புணர்தல்).",
      "மலைமுகட்டில் மேகமும் குளிரும் இணைந்து ஊற்றுநீரைப் பிறப்பிப்பதும் (குறிஞ்சி), மாலைப் பொழுதில் கார்கால மழை செம்மண்ணைத் தழுவி உயிர்வளம் ஆக்குவதும் (முல்லை), ஆறு பருவமும் நன்னீரும் வண்டலும் சேர்ந்து உணவளிப்பதும் (மருதம்), கடலும் மணற்கரையும் உவர்க்கழியும் எதிரிணைகளாக இருந்தும் உயிர்நிலை பெருக்குவதும் (நெய்தல்), வெப்பம் மிகுந்த பாலையில்கூட வேனிலும் பின்பனியும் அளவோடு இயைந்து வாழ்வைத் தாங்குவதும் (பாலை) — இவை அனைத்தும் இயற்கையின் முதற்பொருள் ஒத்திசைவே.",
      "இன்று உலகை அச்சுறுத்தும் பருவநிலை மாற்றம், புவி வெப்பமயமாதல், பசுமை இல்ல வாயுக்களின் மிகைப்பு, பல்லுயிர் இழப்பு, சுற்றுச்சூழல் சிதைவு, மாசுபாடு ஆகிய அனைத்திற்கும் மூல காரணம் ஒன்றே: நிலத்தின் இயல்பையும் பருவங்களின் கால ஒழுங்கையும் மனிதன் சிதைத்துவிட்டான். ஐந்தாம் அடியின் முச்சீர் ஓசை முறியவதுபோல, நிலமும் பொழுதும் முறியும்போது உயிர்வாழ்வு மாயும், வற்றும், சாயும், கரையும், கருகும் என்பதே தொல்காப்பிய மரபின் வழியே எதிர்காலத் தலைமுறைக்கு நாம் விட்டுச்செல்லும் அழியாத எச்சரிக்கை."
    ],

    /* --- E. [4_ENGLISH_CLOSING_SYNOPSIS] (3 Paragraphs) --- */
    englishSynopsis: [
      "Together, Poems P-01 through P-05 establish the opening constitutional law of Ulaga Tinai Kappiyam: life on Earth is not sustained by any single resource in isolation, but by the disciplined union (Punartal) of Geography and Time (Muthal Porul).",
      "From the midnight headwaters of Kurinji and the monsoon-kissed red earth of Mullai, across the six-season alluvial plains of Marutham and the tidal estuaries of Neithal, all the way to the heat-and-dew equilibrium of Palai, every biome runs on a non-negotiable alignment between land and seasonal clock. Modern crises—climate change, global warming, rising greenhouse gases (GHG), biodiversity loss, ecological degradation, and air, soil, and ocean pollution—are not separate accidents. They are all symptoms of one root violation: forcing the land out of harmony with its seasons.",
      "Just as the deliberate drop to three seers in Line 5 of every Nerisai Asiriyappa fractures the poem's steady rhythm, breaking Muthal Porul fractures the living world itself. What Tolkappiyar originally mapped as the inner grammar of love returns here as an enduring planetary covenant—reminding any generation, in any century, that humanity thrives only as long as it remains aligned with the five worlds that hold it."
    ],

    /* --- F. [5_MASTER_AXIOM_TAMIL & ENGLISH — பகுதி 1A முதன்மைப் பொன்மொழி] --- */
    axiomLabelTamil: "பகுதி 1A முதன்மைப் பொன்மொழி · Section 1A Master Axiom",
    axiomTamil:
      "நிலமும் பொழுதும் தத்தம் அளவோடு புணரும் ஒத்திசைவே புவியின் உயிர்மூச்சு; அதைச் சிதைக்கும் தலைமுறை தன் எதிர்காலத்தையே வற்றவும் கருகவும் செய்கிறது.",
    axiomEng:
      "The aligned union of land and season is the living breath of Earth; any generation that breaks that pact turns abundance into drought, erosion, and ash."
  },

  /* ==========================================================================
     SUMMARY 1B — PUNARTHAL × KARUPPORUL (P-06 TO P-10)
     ========================================================================== */
  "1B": {
    /* --- A. [SYNOPSIS_START] HEADER METADATA --- */
    key: "1B",
    sectionId: "SEC-1B",
    sectionLabel: "பகுதி 1B நிறைவுச் சுருக்கம் — Section 1B Closing Synopsis",
    titleTamil: "பகுதி 1B நிறைவுச் சுருக்கம்",
    titleEng: "Section 1B Closing Synopsis",
    combination:
      "புணர்தல் (Punartal — Union) -> கருப்பொருள் (Karupporul — Natural & Cultural Elements) -> ஐந்திணை (5 Tinai Landscapes)",
    poemRange: "P-06 to P-10",
    endingSuite:
      "மடியுமே (Perishes/Dies out) -> மறையுமே (Vanishes) -> ஒழியுமே (Ceases) -> உடையுமே (Shatters) -> உலருமே (Withers dry)",
    milestoneNote:
      "P-01 to P-10 COMPLETE (10/10 Unique 'ஏ' Endings | Punartal x Muthal Porul & Karupporul)",

    /* --- B. [1_TOLKAPPIYAM_VS_REAWAKENED] COMPARISON TABLE --- */
    comparisonRows: [
      {
        dimension: "Role of Karupporul",
        classical:
          "Flora, fauna, water sources, deities, livelihoods, and foods act as poetic symbols (Ullurai Uvamam) mirroring the private emotions of lovers.",
        reawakened:
          "Karupporul elements stand forward as a living trophic and cultural web—showing how water, roots, pollinators, apex wildlife, and traditional human livelihoods physically co-create survival together."
      },
      {
        dimension: "Human Position in Nature",
        classical:
          "Kuravar, Idaiyar, Uzhavar, Parathavar, and Eyinar appear primarily as cultural personas rooted in their landscapes.",
        reawakened:
          "Humanity is explicitly woven inside the food web—not above it. When springs, trees, ponds, lagoons, or desert wells fall, human sustenance (Thinai, Varagu, Sennel, Nanmeen, Vazhipporul) collapses alongside biodiversity (Uyirkkulam)."
      },
      {
        dimension: "Expression of Union (Punartal)",
        classical: "Focused on romantic meeting and emotional togetherness.",
        reawakened:
          "Expressed through reciprocal ecological behaviors—roots clasping water (தழுவ), wildlife and humans coexisting peacefully (மருவ), crops aligning with farmers, and scarce resources being shared in restraint (அளவொடு பகிர்ந்திடும்)."
      },
      {
        dimension: "Ecological Architecture Across Section 1A & 1B",
        classical:
          "Section 1A (P-01 to P-05): Proved that Land and Time (Muthal Porul) form the planetary climate clock.",
        reawakened:
          "Section 1B (P-06 to P-10): Proves that Water, Flora, Fauna, and Human Culture (Karupporul) form the living biological circuit powered by that clock."
      }
    ],

    /* --- C. [2_FIVE_LANDSCAPE_SNAPSHOT] (P-06 TO P-10) --- */
    snapshotContextHeader: "Key Elements (Karupporul)",
    snapshotRows: [
      {
        id: "P-06",
        tinai: "குறிஞ்சி (Mountains)",
        context:
          "Aruvi/Sunai springs, Agil trees, Kurinji blooms, honey, peacock, parrot, mountain tiger, Kuravar, Thinai millet",
        symbiosis:
          "Mountain springs, shola forests, pollinators, apex predators, and hill stewards co-create one balanced upland web.",
        fractureL5: "சுனையொடு மரமலர் சிதைந்திடின்",
        crisisMirror:
          "Logging, monocultures, hill mining, habitat loss -> dried springs, pollinator drop, loss of indigenous livelihoods & biodiversity.",
        verdictE: "மடியுமே (Perishes / Dies out)"
      },
      {
        id: "P-07",
        tinai: "முல்லை (Forests & Pastoral Lands)",
        context:
          "Kaattaaru streams, Kondrai & Kaayaa trees, Mullai & Thondri blooms, deer, hare, peacock, Idaiyar herders, Varagu millet",
        symbiosis:
          "Jungle streams, flowering woodland canopies, grazing wildlife, and pastoralists multiply fertile abundance through closed-loop reciprocity.",
        fractureL5: "மரமொடு புனல்வளம் மடிந்திடின்",
        crisisMirror:
          "Deforestation, stream diversion, overgrazing, invasive weeds -> disappearing dryland millets and woodland wildlife extinction.",
        verdictE: "மறையுமே (Vanishes)"
      },
      {
        id: "P-08",
        tinai: "மருதம் (Fertile Agricultural Plains)",
        context:
          "River & well channels, ponds, Marutham trees, lotus, stork, river otter, Uzhavar farmers, Sennel red rice",
        symbiosis:
          "Clean rivers, groundwater springs, lotus wetlands, pest-eating storks, river otters, and farmers co-create chemical-free nourishment.",
        fractureL5: "குளமொடு கழனியும் குலைந்திடின்",
        crisisMirror:
          "Agrochemical overload, industrial river pollution, wetland encroachment, aquifer depletion -> dead rivers and collapsing food security.",
        verdictE: "ஒழியுமே (Ceases to exist)"
      },
      {
        id: "P-09",
        tinai: "நெய்தல் (Seashore & Coastal Region)",
        context:
          "Mangroves (Kandal), saltwater lagoons, coastal sand-wells, Mundagam & Neithal blooms, Andril bird, shark, Parathavar, fish & salt pans",
        symbiosis:
          "Mangrove roots bind lagoons and dunes, protecting freshwater lenses, fish nurseries, marine apex life, and sustainable coastal barter.",
        fractureL5: "கழியொடு மரமலர் குலைந்திடின்",
        crisisMirror:
          "Mangrove clearing, coastal reclamation, plastic/sewage dumping, overfishing -> shattered storm barriers, saltwater intrusion, fishery collapse.",
        verdictE: "உடையுமே (Shatters apart)"
      },
      {
        id: "P-10",
        tinai: "பாலை (Arid & Parched Wasteland)",
        context:
          "Drying springs & wells, Iluppai trees, Paathiri & Kuravam blooms, sparse shade, fatigued elephant, vultures, Eyinar, foraged sustenance",
        symbiosis:
          "Deep-rooted native trees create cooling micro-shade while wildlife, scavenging raptors, and dryland people survive by sharing scarce resources in measure.",
        fractureL5: "மரமொடு கிணறுகள் மடிந்திடின்",
        crisisMirror:
          "Groundwater exhaustion, dryland tree felling, extreme heatwaves -> sterile desertification beyond recovery.",
        verdictE: "உலருமே (Withers completely dry)"
      }
    ],

    /* --- D. [3_TAMIL_CLOSING_SYNOPSIS — நிறைவுச் சுருக்கம்] (3 Paragraphs) --- */
    tamilSynopsis: [
      "பகுதி 1B-இல் அமைந்த ஐந்து பாடல்களும் (P-06 முதல் P-10 வரை) முதற்பொருளாகிய நிலமும் காலமும் படைத்த மேடையில், கருப்பொருளாகிய உயிர்களும் மனிதச் சமூகமும் எவ்வாறு ஒன்றோடொன்று இணைந்து (புணர்தல்) வாழ்வை இயக்குகின்றன என்பதைத் தெளிவுபடுத்துகின்றன.",
      "குறிஞ்சியில் அருவியும் அகிலும் குறிஞ்சித் தேனும் மலைப்புலியும் குறவரும் இணைந்து காக்கும் மலைவளம்; முல்லையில் காட்டாறும் கொன்றை முல்லையும் மானும் இடையரும் பெருக்கும் கானக நலம்; மருதத்தில் ஆறும் ஊற்றும் தாமரையும் நாரையும் நீர்நாயும் உழவோடு படைக்கும் உணவு வளம்; நெய்தலில் கண்டலும் கழியும் மணல்நீரும் அன்றிலும் சுறாவும் பரதவரும் காக்கும் கடலோரப் பாதுகாப்பு; பாலையில் வறுசுனை இலுப்பையும் குறுநிழல் குரவமும் களிறும் கழுகும் எயினரும் அளவோடு பகிர்ந்து காக்கும் தாங்குதிறன் — இவை அனைத்தும் மனிதன் இயற்கைக்கு மேலானவன் அல்லன்; உயிர்க்கூட்டின் ஓர் அங்கமே என்ற உண்மையை நிறுவுகின்றன.",
      "சுனை, மரம், குளம், கழி, கிணறு ஆகிய இயற்கை ஆதாரங்கள் சிதையும்போது, வெறும் காடோ கடலோ மட்டும் அழிவதில்லை; மனிதனின் தினை, வரகு, செந்நெல், நன்மீன், வழிப்பொருள் ஆகிய உணவாதாரமும் அம்முழு உயிர்க்குலமும் உடன் மடியும், மறையும், ஒழியும், உடையும், உலரும் என்பதே தொல்காப்பியக் கருப்பொருள் மரபு இன்றைய தலைமுறைக்கு உணர்த்தும் உயிரியல் உண்மையாகும்."
    ],

    /* --- E. [4_ENGLISH_CLOSING_SYNOPSIS] (3 Paragraphs) --- */
    englishSynopsis: [
      "Building directly on the planetary Space-Time foundation of Section 1A, Poems P-06 through P-10 illuminate the living biological and cultural circuitry of Karupporul across all five ecosystems.",
      "In Kurinji, springs, fragrant trees, 12-year blooms, apex tigers, and Kuravar stewards prove that biodiversity and hill livelihoods rise together. In Mullai, jungle streams, native groves, deer, and pastoral Idaiyar show the strength of closed-loop woodland reciprocity. In Marutham, rivers, lotus wetlands, storks, river otters, and Uzhavar farmers reveal that enduring agriculture depends on chemical-free ecological partnership. In Neithal, mangroves, sand-wells, sharks, Andril birds, and Parathavar fisherfolk guard coastal resilience. And in Palai, deep-rooted trees, sparse shade, elephants, scavenging vultures, and Eyinar dwellers demonstrate that even under harsh scarcity, survival endures through disciplined restraint and mutual sharing.",
      "Together, Sections 1A and 1B complete the entire Punartal (Union) pillar (P-01 to P-10)—ten poems, ten pure Nerisai Asiriyappa compositions, and ten distinct classical 'ஏ' verdicts tracing how human wellbeing and planetary biodiversity flourish only in partnership, and collapse together the moment we sever the web."
    ],

    /* --- F. [5_MASTER_AXIOM_TAMIL & ENGLISH — பகுதி 1B முதன்மைப் பொன்மொழி] --- */
    axiomLabelTamil: "பகுதி 1B முதன்மைப் பொன்மொழி · Section 1B Master Axiom",
    axiomTamil:
      "நீரும் மரமும் மலரும் விலங்கும் மனித உழைப்பும் ஒன்றையொன்று தாங்கிப் பகிர்வதே உயிர்க்குலப் புணர்ச்சி; அவ்வேரை அறுத்தால் மனித உணவும் பல்லுயிரும் உடன் அழியும்.",
    axiomEng:
      "Water, roots, blossoms, wildlife, and human livelihood survive as one intertwined circuit; sever the living elements of any landscape, and humanity's sustenance perishes alongside biodiversity."
  },

/* ==========================================================================
     SUMMARY 2A — IRUTHAL × MUTHAL PORUL (P-11 TO P-15)
     ========================================================================== */
  "2A": {
    /* --- A. [SYNOPSIS_START] HEADER METADATA --- */
    key: "2A",
    sectionId: "SEC-2A",
    sectionLabel: "பகுதி 2A நிறைவுச் சுருக்கம் — Section 2A Closing Synopsis",
    titleTamil: "பகுதி 2A நிறைவுச் சுருக்கம்",
    titleEng: "Section 2A Closing Synopsis",
    combination:
      "இருத்தல் (Iruthal — Waiting) -> முதற்பொருள் (Muthal Porul — Space & Time) -> ஐந்திணை (5 Tinai Landscapes)",
    poemRange: "P-11 to P-15",
    endingSuite:
      "பொலியுமே (Shines forth) -> தழைக்குமே (Flourishes evergreen) -> தொலையுமே (Lost beyond recovery) -> அமிழுமே (Submerges) -> திரியுமே (Mutates into desert)",
    milestoneNote: "",

    /* --- B. [1_TOLKAPPIYAM_VS_REAWAKENED] COMPARISON TABLE --- */
    comparisonRows: [
      {
        dimension: "Core Subject of Iruthal",
        classical:
          "Patient, faithful waiting of the heroine (Thalaivi) for her partner's return during the monsoon dusk.",
        reawakened:
          "Planetary Steadfastness, Dormancy, Trust in Seasonal Cycles & Intergenerational Continuity across all five ecosystems."
      },
      {
        dimension: "Landscape Scope",
        classical: "Locked Iruthal primarily to Mullai (forests at monsoon dusk).",
        reawakened:
          "Unlocks Iruthal across all five worlds—revealing how mountain bedrock, untended forests, rain-fed plains, coastal lagoons, and summer drylands each rely on unhurried patience to sustain life."
      },
      {
        dimension: "Role of Muthal Porul",
        classical: "Seasons and hours heighten the emotional ache of waiting.",
        reawakened:
          "Space and Time operate as Earth's recharge, storage, and buffering clock—proving that dormancy is never idleness, and that breaking seasonal timing betrays nature's waiting."
      },
      {
        dimension: "Shift in Closing Cadence",
        classical:
          "Pillar 1 (P-01 to P-10): Closed uniformly on ecological fracture verdicts.",
        reawakened:
          "Section 2A (P-11 to P-15): Balances affirmative regeneration verdicts (பொலியுமே, தழைக்குமே) with stark cycle-collapse warnings (தொலையுமே, அமிழுமே, திரியுமே), showing Iruthal purely through lived action without repeating label words."
      }
    ],

    /* --- C. [2_FIVE_LANDSCAPE_SNAPSHOT] (P-11 TO P-15) --- */
    snapshotContextHeader: "Time & Season (Muthal Porul)",
    snapshotRows: [
      {
        id: "P-11",
        tinai: "குறிஞ்சி (Mountains)",
        context: "Koothir, Munpani | Midnight (Yamam)",
        symbiosis:
          "Mountain bedrock holds winter dew in silent dormancy, releasing pure water only when the appointed season arrives.",
        fractureL5: "பதறாப் போக்கினில் பொறுத்திடின்",
        crisisMirror:
          "Aquifer over-drilling, impatient extraction, shortened cool recharge seasons -> depleted water reserves before they ripen.",
        verdictE: "பொலியுமே (Shines forth / Flourishes)"
      },
      {
        id: "P-12",
        tinai: "முல்லை (Forests & Pastoral Lands)",
        context: "Kaar Kaalam | Dusk (Maalai)",
        symbiosis:
          "Untended red forest earth banks monsoon rain for both present and future, spontaneously birthing rare medicinal herbs.",
        fractureL5: "இன்றுடன் வருநாள் ஈட்டின்",
        crisisMirror:
          "Deforestation, concrete sprawl, artificial monocultures -> loss of nature's self-healing pharmacy and natural water bank.",
        verdictE: "தழைக்குமே (Flourishes evergreen)"
      },
      {
        id: "P-13",
        tinai: "மருதம் (Fertile Agricultural Plains)",
        context: "All 6 Seasons (Monsoon) | Dawn (Vaikarai)",
        symbiosis:
          "Irrigated Nanjai and rain-fed Punjai wait through dormancy to turn timely monsoon showers into abundant food for all.",
        fractureL5: "தாளமும் சுழற்சியும் தவறின்",
        crisisMirror:
          "Shifting monsoons, chemical soil exhaustion, climate instability -> irreversible topsoil and food-security collapse.",
        verdictE: "தொலையுமே (Lost beyond recovery)"
      },
      {
        id: "P-14",
        tinai: "நெய்தல் (Seashore & Coastal Region)",
        context: "All 6 Seasons | Sunset (Erpaadu)",
        symbiosis:
          "Lagoons and vast sandy shores wait quietly through the year to stand as living shields against cyclones and rising seas.",
        fractureL5: "கரையொடு பெருமணல் குலைந்திடின்",
        crisisMirror:
          "Coastal reclamation, sand mining, mangrove clearing + sea-level rise -> storm surges and floods submerging inland cities.",
        verdictE: "அமிழுமே (Submerges)"
      },
      {
        id: "P-15",
        tinai: "பாலை (Arid & Parched Wasteland)",
        context: "Venil, Pinpani | Midday (Nanpagal)",
        symbiosis:
          "Summer endurance rewarded by dew and timely monsoon enriches soil; unrewarded waiting turns fertile worlds into desert.",
        fractureL5: "பயனறப் பெரும்பெயல் பிசகிடின்",
        crisisMirror:
          "Runaway global heating & failed monsoons -> mountains, forests, and farmlands alike mutating into parched Palai.",
        verdictE: "திரியுமே (Mutates into desert)"
      }
    ],

    /* --- D. [3_TAMIL_CLOSING_SYNOPSIS — நிறைவுச் சுருக்கம்] (2 Paragraphs) --- */
    tamilSynopsis: [
      "பகுதி 2A-இல் அமைந்த ஐந்து பாடல்களும் (P-11 முதல் P-15 வரை) இயற்கையின் மௌன ஆற்றலாகிய 'இருத்தல்' (பொறுமை, உறக்க நிலை, காலச் சுழற்சியில் நம்பிக்கை, தலைமுறைத் தொடர்ச்சி) எனும் புவி விதியை முதற்பொருளின் வழியே வெளிப்படுத்துகின்றன.",
      "குறிஞ்சி மலைப் பாறைகளில் முன்பனித் துளிகள் அமைதியாய்க் கனிந்து காலமறிந்து சுரப்பதும் (பொலியுமே); முல்லைச் செம்மண் பேணுநர் இன்றியும் கார்மழையை இன்றும் நாளைக்குமாய்ப் பொதிந்து அரிய மூலிகைகளைப் பிறப்பித்து என்றும் பசுமையாய் இருப்பதும் (தழைக்குமே); மருதத்தின் நன்செயும் புன்செயும் பருவமழை காத்து நின்று உலகிற்கு உணவளிப்பதும், அச்சுழற்சி தவறினால் மீளிலா அழிவு நேர்வதும் (தொலையுமே); நெய்தலின் கழிமுகமும் பெருமணலும் அமைதியாய்ப் பொறுத்துப் புயலையும் உயர்கடலையும் தடுத்து ஊர்களைக் காப்பதும், அவை குலைந்தால் கடல் நிலம் புகுவதும் (அமிழுமே); பாலையில் வெயில் சுமந்த காத்திருப்புக்குப் பருவமழை பிசகினால் வயலும் மலையும் வனமும் வறள்சுரமாய்த் திரிவதும் (திரியுமே) — இவை அனைத்தும் இயற்கையின் காத்திருப்பு என்பது சோம்பல் அன்று; அதுவே வாழ்வின் காப்பு அரண் என்பதை உணர்த்துகின்றன."
    ],

    /* --- E. [4_ENGLISH_CLOSING_SYNOPSIS] (2 Paragraphs) --- */
    englishSynopsis: [
      "Poems P-11 through P-15 illuminate the quiet planetary law of Iruthal (Waiting: Steadfastness, Dormancy, Trust in Cycles & Continuity) through Muthal Porul (Space & Time) across all five landscapes.",
      "In Kurinji, winter dew matures unseen inside mountain rock until the right season arrives (Poliyume). In Mullai, untended red woodland soil banks monsoon rain for both today and tomorrow, spontaneously birthing rare medicinal herbs and remaining evergreen (Thazhaikkume). In Marutham, irrigated Nanjai and rain-fed Punjai wait through dormancy to feed humanity—warning that breaking seasonal cadence causes irreversible loss (Tholaiyume). In Neithal, lagoons and vast sandy shores wait quietly year-round to intercept cyclones and rising seas, lest the ocean rush inland to submerge settlements (Amizhume). Finally, in Palai, summer endurance proves that when broken monsoons betray nature's waiting, farmlands, mountains, and forests alike mutate into parched desert (Thiriyume)."
    ],

    /* --- F. [5_MASTER_AXIOM_TAMIL & ENGLISH — பகுதி 2A முதன்மைப் பொன்மொழி] --- */
    axiomLabelTamil: "பகுதி 2A முதன்மைப் பொன்மொழி · Section 2A Master Axiom",
    axiomTamil:
      "இயற்கையின் அமைதியான காத்திருப்பு சோம்பல் அன்று; அதுவே நீரையும் வளத்தையும் புயல்காப்பையும் தலைமுறைக்குச் சேமிக்கும் புவி அறம்—அக்காலச் சுழற்சியைச் சிதைத்தால் செழிப்பு அனைத்தும் வறள்சுரமாய்த் திரியும்.",
    axiomEng:
      "Nature's quiet waiting is never idleness—it is the planetary discipline that banks water, fertility, and storm shields across generations; break those seasonal cycles, and every fertile world mutates into desert."
  },


/* ==========================================================================
     SUMMARY 2B — IRUTHAL × KARUPPORUL (P-16 TO P-20)
     ========================================================================== */
  "2B": {
    /* --- A. [SYNOPSIS_START] HEADER METADATA --- */
    key: "2B",
    sectionId: "SEC-2B",
    sectionLabel: "பகுதி 2B நிறைவுச் சுருக்கம் — Section 2B Closing Synopsis",
    titleTamil: "பகுதி 2B நிறைவுச் சுருக்கம்",
    titleEng: "Section 2B Closing Synopsis",
    combination:
      "இருத்தல் (Iruthal — Waiting) -> கருப்பொருள் (Karupporul — Natural & Cultural Elements) -> ஐந்திணை (5 Tinai Landscapes)",
    poemRange: "P-16 to P-20",
    endingSuite:
      "மலருமே (Blossoms forth) -> சுரக்குமே (Wells forth continuously) -> அழியுமே (Perishes from the root) -> கவிழுமே (Capsizes in ruin) -> தளிர்க்குமே (Sprouts green anew)",
    milestoneNote: "",

    /* --- B. [1_TOLKAPPIYAM_VS_REAWAKENED] COMPARISON TABLE --- */
    comparisonRows: [
      {
        dimension: "Core Subject of Iruthal",
        classical:
          "Patient, faithful waiting of the heroine amid forest buds and monsoon signs.",
        reawakened:
          "Biological Dormancy, Slow Maturation, Measured Stewardship & Root-Level Resilience embodied by the living flora, fauna, waters, and peoples of all five ecosystems."
      },
      {
        dimension: "Role of Karupporul",
        classical:
          "Natural elements act as emotional backdrops or poetic messengers mirroring human longing.",
        reawakened:
          "Trees, flowers, springs, pollinators, nurseries, herds, and traditional stewards act as living ecological teachers—proving that nature's highest treasures cannot be rushed, and that breaking their rest cycles collapses the entire web."
      },
      {
        dimension: "Pillar 2 Complete Arc (P-11 to P-20)",
        classical:
          "Section 2A (Muthal Porul): Established Space & Time as Earth's recharge, storage, and buffering clock.",
        reawakened:
          "Section 2B (Karupporul): Grounded that planetary clock in lived biology—from 12-year Kurinji blooms and dormant Mullai buds to Marutham pond rhizomes, salt-enduring Neithal mangroves, and deep-rooted Palai trees—closing Pillar 2 on hopeful regeneration (தளிர்க்குமே)."
      }
    ],

    /* --- C. [2_FIVE_LANDSCAPE_SNAPSHOT] (P-16 TO P-20) --- */
    snapshotContextHeader: "Key Elements (Karupporul)",
    snapshotRows: [
      {
        id: "P-16",
        tinai: "குறிஞ்சி (Mountains)",
        context:
          "Kurinji (12-yr bloom), Sandalwood, Eaglewood, Springs/Waterfalls, Millet, Wild Bees/Honey, Bull Elephant, Parrots, Kuravar",
        symbiosis:
          "Twelve-year blooms, slow-fragrant heartwood, and unrushed honey banking thrive when hill stewards abide patiently alongside wildlife.",
        fractureL5: "களிறொடு குறவரும் நிலைத்திடின்",
        crisisMirror:
          "Premature logging, monoculture replacement of shola meadows, hive destruction -> wiping out decades of slow biological investment.",
        verdictE: "மலருமே (Blossoms forth undiminished)"
      },
      {
        id: "P-17",
        tinai: "முல்லை (Forests & Pastoral Lands)",
        context:
          "Mullai Jasmine, Kondrai, Forest Streams (Kaanpunal), Deer, Hares, Peacocks, Cattle Herds, Idaiyar/Aayar, Varagu Millet, Pure Milk",
        symbiosis:
          "Dormant woodland buds, rotational grazing, and drought-hardy millets keep pure dairy and pastoral wealth flowing across generations.",
        fractureL5: "ஆயரும் வரகொடு அமையின்",
        crisisMirror:
          "Overgrazing, factory dairying, stream diversion -> degraded pastures and loss of pure, natural milk and native grains.",
        verdictE: "சுரக்குமே (Wells forth continuously)"
      },
      {
        id: "P-18",
        tinai: "மருதம் (Fertile Agricultural Plains)",
        context:
          "Lotus, Water Lily, Cool Ponds, Marutham Trees, Freshwater, Seed-Paddy, Farmers, Water Buffalo, Swans",
        symbiosis:
          "Dormant pond tubers, steadfast river trees, and slow-ripening paddy stay intact only if freshwater cycles reward their patience.",
        fractureL5: "பொறுத்தலும் பொருளற வறண்டிடின்",
        crisisMirror:
          "River diversion, dried village tanks, toxic runoff -> fruitless waiting that uproots harvests and wetland biodiversity alike.",
        verdictE: "அழியுமே (Perishes from the root)"
      },
      {
        id: "P-19",
        tinai: "நெய்தல் (Seashore & Coastal Region)",
        context:
          "Mangroves (Kandal), Backwaters (Nedungkazhi), Juvenile Fish, Curlews, Salt Pans, Parathavar Fisherfolk, Sandy Shores",
        symbiosis:
          "Salt-enduring mangroves calm waves and shelter marine nurseries while fisherfolk honor breeding pauses and slow solar salt cycles.",
        fractureL5: "வேரொடு மணற்கரை வழுவின்",
        crisisMirror:
          "Mangrove clearing, sand mining, destructive aquaculture -> collapsing fisheries, saline groundwater, and coastal towns capsizing.",
        verdictE: "கவிழுமே (Capsizes in ruin)"
      },
      {
        id: "P-20",
        tinai: "பாலை (Arid & Parched Wasteland)",
        context:
          "Iluppai, Omai, Maraam, Paathiri, Trickling Desert Springs, Doves, Weary Bull Elephants, Maravar Dwellers",
        symbiosis:
          "Deep-rooted dryland trees lock moisture underground and resilient communities practice frugal fortitude so parched earth can re-green.",
        fractureL5: "பாலை வேரகம் புரக்கின்",
        crisisMirror:
          "Bulldozing native dryland scrub, riverbed mining, aquifer exhaustion -> erasing the final living root-bank needed for recovery.",
        verdictE: "தளிர்க்குமே (Sprouts green anew)"
      }
    ],

    /* --- D. [3_TAMIL_CLOSING_SYNOPSIS — நிறைவுச் சுருக்கம்] (2 Paragraphs) --- */
    tamilSynopsis: [
      "பகுதி 2B-இல் அமைந்த ஐந்து பாடல்களும் (P-16 முதல் P-20 வரை) 'இருத்தல்' எனும் காத்திருப்பு அறத்தை ஐந்திணைக் கருப்பொருட்களின் வாழ்வியல் வழியே உயிரோட்டமாக உணர்த்துகின்றன.",
      "குறிஞ்சியில் பன்னீராண்டு பொறுக்கும் குறிஞ்சியும் மெல்ல மணக்கும் சந்தனமும் விரைவறத் தேன் சேர்க்கும் வண்டினமும் மலைவளத்தைக் குறையற மலரச் செய்கின்றன (மலருமே); முல்லையில் மொட்டுக்குள் அடங்கும் கொன்றையும் ஆனிரையை அளவோடு நடத்தும் ஆயரும் தூய பால்வளத்தைத் தொடர்வுறச் சுரக்கச் செய்கின்றனர் (சுரக்குமே); மருதத்தில் குளத்தில் அடங்கும் தாமரையும் கழனி விதைமணியும் பொறுத்தல் பொருளற வறண்டால் உயிர்நிலை அடிபட அழியும் என எச்சரிக்கின்றன (அழியுமே); நெய்தலில் கடுவுவர் பொறுக்கும் கண்டலும் அலைவலி தணிக்கும் நெடுங்கழியும் வழுவினால் ஊரும் உயிர்வளமும் கவிழும் என உணர்த்துகின்றன (கவிழுமே); இறுதியாகப் பாலையில் ஈரம் அடக்கி நிற்கும் இலுப்பையும் தளரா மறவர் நெறியும் போல வேரகத்தைப் புரந்தால் வறள்சுரமெலாம் சோலையாய்த் தளிர்க்கும் என்ற நம்பிக்கையோடு தூண் 2 நிறைவுறுகிறது (தளிர்க்குமே)."
    ],

    /* --- E. [4_ENGLISH_CLOSING_SYNOPSIS] (2 Paragraphs) --- */
    englishSynopsis: [
      "Poems P-16 through P-20 bring the ecological law of Iruthal (Waiting: Steadfastness, Dormancy, Trust in Cycles & Continuity) to life through the living Karupporul of all five Tinai worlds.",
      "In Kurinji, twelve-year blooms, slow-maturing sandalwood, and unrushed wild bees let mountain abundance blossom undiminished (Malarume). In Mullai, dormant woodland buds, rotational herding, and millet stewardship keep pure dairy flowing continuously (Surakkume). In Marutham, dormant pond lotuses, farmers, and wetland wildlife warn that when waiting turns fruitless and waters dry, the entire living foundation perishes from the root (Azhiyume). In Neithal, salt-enduring mangroves and wave-calming backwaters show that breaking coastal roots and sandy shores capsizes both towns and marine life (Kavizhume). Finally, in Palai, deep-rooted dryland trees, scarce springs, and steadfast human restraint close Pillar 2 on enduring hope: guard the dormant root-sanctuary, and even parched wasteland sprouts green anew like a living grove (Thalirkkume)."
    ],

    /* --- F. [5_MASTER_AXIOM_TAMIL & ENGLISH — பகுதி 2B முதன்மைப் பொன்மொழி] --- */
    axiomLabelTamil: "பகுதி 2B முதன்மைப் பொன்மொழி · Section 2B Master Axiom",
    axiomTamil:
      "உயிர்களின் உறக்கமும் மெதுவான முதிர்ச்சியும் அளவோடு வாழும் பொறுமையுமே கருப்பொருட்களின் உயிர்வேர்; அக்கால ஒழுங்கைப் புரந்தால் பாலைச் சுரமும் சோலையாய்த் தளிர்க்கும்.",
    axiomEng:
      "Dormancy, slow maturation, and measured restraint are the living roots of every ecosystem; honor those patient rhythms, and even parched wasteland sprouts green anew like a living grove."
  },


/* ==========================================================================
     SUMMARY 3A — OODAL × MUTHAL PORUL (P-21 TO P-25)
     ========================================================================== */
  "3A": {
    /* --- A. [SYNOPSIS_START] HEADER METADATA --- */
    key: "3A",
    sectionId: "SEC-3A",
    sectionLabel: "பகுதி 3A நிறைவுச் சுருக்கம் — Section 3A Closing Synopsis",
    titleTamil: "பகுதி 3A நிறைவுச் சுருக்கம்",
    titleEng: "Section 3A Closing Synopsis",
    combination:
      "ஊடல் (Oodal — Friction & Estrangement) -> முதற்பொருள் (Muthal Porul — Space & Time) -> ஐந்திணை (5 Tinai Landscapes)",
    poemRange: "P-21 to P-25",
    endingSuite:
      "சரியுமே (Collapses in landslides) -> வெடிக்குமே (Hardens & cracks wide open) -> கசக்குமே (Turns nectar bitter) -> விழுங்குமே (Irreversibly swallows whole) -> படருமே (Spreads famine across the globe)",
    milestoneNote: "HALF-EPIC MILESTONE · P-01 TO P-25 COMPLETE (25 / 50 SUTRAS)",

    /* --- B. [1_TOLKAPPIYAM_VS_REAWAKENED] COMPARISON TABLE --- */
    comparisonRows: [
      {
        dimension: "Core Subject of Oodal",
        classical:
          "Lover's quarrel triggered when one partner grows careless in abundance, acts out of ego, and breaches trust.",
        reawakened:
          "Planetary Ecological Friction & Climate Feedback—humanity's selfish excess, pollution, and over-extraction clashing against Earth's ancient limits of Space and Time, triggering fierce geophysical pushback."
      },
      {
        dimension: "Role of Muthal Porul",
        classical:
          "Space (Land) and Time (Seasons & Hours) set the emotional backdrop for human estrangement.",
        reawakened:
          "Space and Time become the primary victims and active responders of the climate crisis—melting highland frost, vanishing monsoons, poisoned alluvial dawns, rising cyclonic oceans, and expanding deserts."
      },
      {
        dimension: "Half-Epic Milestone (P-01 to P-25)",
        classical:
          "Pillar 1 (Punartal, P-01 to P-10): Established ecological union and interdependence. Pillar 2 (Iruthal, P-11 to P-20): Established biological dormancy, patience, and trust in cycles.",
        reawakened:
          "Section 3A (Oodal × Muthal Porul, P-21 to P-25): Exposes how breaking that bond turns Earth's own Space and Time against human civilization—setting the stage for Section 3B's Karupporul biodiversity reckoning (P-26 to P-30)."
      }
    ],

    /* --- C. [2_FIVE_LANDSCAPE_SNAPSHOT] (P-21 TO P-25) --- */
    snapshotContextHeader: "Time & Season (Muthal Porul)",
    snapshotRows: [
      {
        id: "P-21",
        tinai: "குறிஞ்சி (Mountains)",
        context: "Mountain peaks/ridges, Cool Autumn (Koothir), Early Winter Dew (Munpani), Midnight (Yamam)",
        symbiosis:
          "Selfish smoke and excess heat melt highland frost and warm autumn midnights, disrupting cloud and rain cycles.",
        fractureL5: "முரணொடு மனிதரும் மிகைசெயின்",
        crisisMirror:
          "Fossil-fuel warming, air pollution, hill-blasting, unscientific slope cutting -> flash floods and mountain landslides.",
        verdictE: "சரியுமே (Trembles and collapses in landslides)"
      },
      {
        id: "P-22",
        tinai: "முல்லை (Forests & Pastoral Lands)",
        context: "Forest expanse, red woodland earth (Sempulam), Monsoon (Kaar), Dusk (Maalai)",
        symbiosis:
          "Reckless burning and clearing of woodlands provokes the sky to withhold rain, scorching dusk and parching red earth.",
        fractureL5: "பிணக்கொடு வனவெளி பிளந்திடின்",
        crisisMirror:
          "Deforestation, wildfires, biotic-pump collapse -> failing monsoons, heat-trapped evenings, and cracked barren soils.",
        verdictE: "வெடிக்குமே (Hardens and cracks wide open)"
      },
      {
        id: "P-23",
        tinai: "மருதம் (Fertile Agricultural Plains)",
        context: "Alluvial silt (Vandal), wet-cultivated plains (Nansey), freshwater basins, All 6 Seasons, Dawn (Vaikarai)",
        symbiosis:
          "Greed, hubris, and chemical toxins foul alluvial soil and dawn air, setting all six seasons at odds and sterilizing fields.",
        fractureL5: "கழிவொடு சமவெளி கெடுத்திடின்",
        crisisMirror:
          "Synthetic pesticides, industrial effluents, smog, floodplain encroachment -> sterile topsoil and toxic food/water.",
        verdictE: "கசக்குமே (Turns nectar-like sustenance bitter)"
      },
      {
        id: "P-24",
        tinai: "நெய்தல் (Seashore & Coastal Region)",
        context: "Deep ocean reservoir, vast surging sea, sandy coastline, All 6 Seasons, Sunset/Afternoon (Erpaadu)",
        symbiosis:
          "Carbon-smoke and excess heat overload Earth's deep ocean sink, provoking wrathful cyclones and relentless sea-level rise.",
        fractureL5: "கோளகம் மனிதரும் குலைக்கின்",
        crisisMirror:
          "Ocean warming, acidification, melting polar ice -> intensifying cyclones, submerged coastlines, irreversible marine loss.",
        verdictE: "விழுங்குமே (Irreversibly swallows coast and life whole)"
      },
      {
        id: "P-25",
        tinai: "பாலை (Arid & Parched Wasteland)",
        context:
          "Pre-existing sprawling desert (Nedunjuram) advancing over green mountains/forests, Late Winter Dew (Pinpani), Summer (Venil), Midday (Nanpagal)",
        symbiosis:
          "Harmful atmospheric gases and limitless resource extraction push ancient deserts outward, drying green zones and stretching summer.",
        fractureL5: "வெஞ்சுரம் விளைவற விரியின்",
        crisisMirror:
          "Anthropogenic desertification, extreme heatwaves, prolonged summers -> crop failure, hunger, and global famine.",
        verdictE: "படருமே (Spreads famine and hunger across the Earth)"
      }
    ],

    /* --- D. [3_TAMIL_CLOSING_SYNOPSIS — நிறைவுச் சுருக்கம்] (2 Paragraphs) --- */
    tamilSynopsis: [
      "பகுதி 3A-இல் அமைந்த ஐந்து பாடல்களும் (P-21 முதல் P-25 வரை) மனிதத் தன்னலமும் எல்லை மீறிய பேராசையும் புவியின் நிலத்தையும் காலத்தையும் (முதற்பொருள்) எவ்வாறு இயற்கை ஊடலாகிய கடும் எதிர்வினைக்குள் தள்ளுகின்றன என்பதைப் பதிவு செய்கின்றன.",
      "குறிஞ்சியில் தன்னலப் புகையும் தணலும் முன்பனியை உருக்கி மலைச்சிலம்பை அதிர்ந்து சரியச் செய்கின்றன (சரியுமே); முல்லையில் கானகத்தைக் கணக்கற எரித்ததால் வானகம் மழையை மறுத்து இருநிலம் இறுகியே வெடிக்கிறது (வெடிக்குமே); மருதத்தில் வஞ்சமும் நஞ்சமும் ஆணவமும் சமவெளியைக் கெடுத்து அமுதெனும் அருவளத்தையே கசப்பாக்குகின்றன (கசக்குமே); நெய்தலில் கரிப்புகை கடலடியை நிறைத்ததால் விரிதிரை வெகுண்டு புயலாய்ச் சுழன்று கரையையும் உயிர்க்குலத்தையும் மீளற விழுங்குகிறது (விழுங்குமே); இறுதியாகப் பாலையில் கொடுவளியும் வளச்சுரண்டலும் நெடுஞ்சுரத்தை மலைவனத்தின் மேல் நகர்த்தி, வெஞ்சுரம் விளைவற விரிந்து பஞ்சமும் பசியும் புவியெலாம் படரச் செய்கின்றன (படருமே)."
    ],

    /* --- E. [4_ENGLISH_CLOSING_SYNOPSIS] (2 Paragraphs) --- */
    englishSynopsis: [
      "Poems P-21 through P-25 chronicle how human selfishness, toxic emissions, and limitless extraction fracture Earth's Space and Time (Muthal Porul), turning ecological Oodal into fierce planetary feedback.",
      "In Kurinji, selfish smoke and heat melt highland frost and disrupt rain cycles until protective mountain ridges tremble and collapse (Sariyume). In Mullai, reckless burning of woodlands makes the sky withhold its rain until the living Earth hardens and cracks wide open (Vedikkume). In Marutham, greed, toxins, and hubris set all six seasons at odds and turn nectar-like sustenance bitter (Kasakkume). In Neithal, carbon-smoke and heat overload the ocean's deep reservoir, unleashing cyclones and rising seas that irreversibly swallow coastlines and marine life (Vizhungume). Finally, in Palai, harmful gases and over-extraction push ancient deserts across green mountains and forests, erasing harvests until famine and hunger spread across the globe (Padarume)."
    ],

    /* --- F. [5_MASTER_AXIOM_TAMIL & ENGLISH — பகுதி 3A முதன்மைப் பொன்மொழி] --- */
    axiomLabelTamil: "பகுதி 3A முதன்மைப் பொன்மொழி · Section 3A Master Axiom",
    axiomTamil:
      "இயற்கையின் நிலமும் காலமும் மனிதத் தன்னலத்தோடு பிணங்கும்போது மலை சரியும், மண் வெடிக்கும், அமுதம் கசக்கும், கடல் விழுங்கும், பஞ்சம் புவியெலாம் படரும்.",
    axiomEng:
      "When human excess picks a quarrel with Earth's Space and Time, mountains collapse, soils crack, nectar turns bitter, oceans swallow the shore, and famine spreads across the globe."
  },



/* ==========================================================================
     SUMMARY 3B — OODAL × KARUPPORUL (P-26 TO P-30)
     ========================================================================== */
  "3B": {
    /* --- A. [SYNOPSIS_START] HEADER METADATA --- */
    key: "3B",
    sectionId: "SEC-3B",
    sectionLabel: "பகுதி 3B நிறைவுச் சுருக்கம் — Section 3B Closing Synopsis",
    titleTamil: "பகுதி 3B நிறைவுச் சுருக்கம்",
    titleEng: "Section 3B Closing Synopsis",
    combination:
      "ஊடல் (Oodal — Friction & Estrangement) -> கருப்பொருள் (Karupporul — Natural & Cultural Elements) -> ஐந்திணை (5 Tinai Landscapes)",
    poemRange: "P-26 to P-30",
    endingSuite:
      "முறியுமே (Snaps the living web) -> தேயுமே (Erodes pastoral sustenance) -> அழுகுமே (Rots living harvests) -> சிதறுமே (Shatters marine wealth irreversibly) -> பொசுங்குமே (Scorches sterile desert sand)",
    milestoneNote: "PILLAR 3 COMPLETE · P-21 TO P-30 (30 / 50 SUTRAS | 60% COMPLETE)",

    /* --- B. [1_TOLKAPPIYAM_VS_REAWAKENED] COMPARISON TABLE --- */
    comparisonRows: [
      {
        dimension: "Core Subject of Oodal (Section 3B)",
        classical:
          "Lovers' estrangement mirrored through specific flora, fauna, water sources, and community life of each Tinai.",
        reawakened:
          "Concrete Human-Induced Biodiversity & Livelihood Collapse—deforestation, toxic effluents, sand mining, concrete encroachment, bottom-trawling, and deep-borewell extraction tearing through every living Karupporul element and recoiling directly upon human communities."
      },
      {
        dimension: "Role of Karupporul",
        classical:
          "Regional trees, flowers, animals, birds, waters, people, and foods provide symbolic texture to Akam emotion.",
        reawakened:
          "Each Karupporul element stands as a real ecological indicator—when trees fall, waters foul, wildlife collides or flees, and native foods rot, dwindle, or shatter, humanity's broken accountability becomes unmistakable."
      },
      {
        dimension: "Pillar 3 Completion Milestone (P-21 to P-30)",
        classical:
          "Section 3A (Muthal Porul, P-21 to P-25): Exposed how human excess fractures Earth's Space and Time (climate, seasons, oceans, deserts).",
        reawakened:
          "Section 3B (Karupporul, P-26 to P-30): Exposed how that same excess tears through living ecosystems, biodiversity, and traditional livelihoods—culminating in forced displacement (எயினரும் பிரிவர்), bridging directly into Pillar 4 (Pirithal — Separation & Migration, P-31 to P-40)."
      }
    ],

    /* --- C. [2_FIVE_LANDSCAPE_SNAPSHOT] (P-26 TO P-30) --- */
    snapshotContextHeader: "Key Elements (Karupporul)",
    snapshotRows: [
      {
        id: "P-26",
        tinai: "குறிஞ்சி (Mountains)",
        context:
          "Vengai, Thekku, Agil, Kurinji blooms, Aruvi waterfalls, Tiger, Tusked Elephant (Madhagari), Parrots, Kuravar, Sirugudi, Foxtail Millet, Mountain Honey",
        symbiosis:
          "Root-level tree felling dries waterfalls and millet slopes, pushing displaced tigers and elephants into conflict with mountain hamlets.",
        fractureL5: "குறவொடு மலைத்தேன் குன்றிடின்",
        crisisMirror:
          "Commercial logging, corridor fragmentation, human-wildlife conflict, pollinator decline -> snapping of the mountain trophic web.",
        verdictE: "முறியுமே (Snaps the living ecological chain)"
      },
      {
        id: "P-27",
        tinai: "முல்லை (Forests & Pastoral Lands)",
        context:
          "Kurundham, Pidavam, Jungle Streams (Vanappunal), Hare, Peacock, Deer, Cattle Herds (Aanirai), Idaiyar, Kodo Millet (Varagu), Pure Milk",
        symbiosis:
          "Woodland clearing and toxic wastewater seepage foul jungle streams, driving away wildlife and weakening grazing herds.",
        fractureL5: "இடையரின் இடமெலாம் சுரண்டிடின்",
        crisisMirror:
          "Deforestation, untreated effluent seepage, encroachment on grazing commons -> steady erosion of native millets and pure milk.",
        verdictE: "தேயுமே (Steadily erodes and dwindles away)"
      },
      {
        id: "P-28",
        tinai: "மருதம் (Fertile Agricultural Plains)",
        context:
          "Riverbeds, Marutham trees, Wells, Tanks, Lotus Ponds, Stork (Naarai), River Otter (Neernaai), Swan (Annam), Farmers (Uzhavar), Paddy, Sugarcane",
        symbiosis:
          "Riverbed sand mining dries wells and tanks; concrete paving buries lotus ponds; chemical overload poisons living farm soil.",
        fractureL5: "உழவரின் உயிர்மண் நஞ்சுறின்",
        crisisMirror:
          "Illegal sand mining, concrete wetland encroachment, synthetic pesticide/fertilizer toxicity -> rotting paddy and sugarcane harvests.",
        verdictE: "அழுகுமே (Rots and decays)"
      },
      {
        id: "P-29",
        tinai: "நெய்தல் (Seashore & Coastal Region)",
        context:
          "Mangroves (Kandal), Punnai, Sand-Wells (Kenigal), Backwater Lagoons (Kazhi), Crab, Coastal Birds (Kuruginam), Shark, Parathavar, Boats, Hamlets, Marine Fish",
        symbiosis:
          "Mangrove destruction crushes estuary life; unrestrained bottom-trawling ruins coastal hamlets; unaccountable waste dumping shatters seas.",
        fractureL5: "பொறுப்பறக் கழிவுகள் புகுத்திடின்",
        crisisMirror:
          "Coastal clearing, destructive bottom-trawling, plastic/oil/chemical marine dumping -> irreversible collapse of coastal marine abundance.",
        verdictE: "சிதறுமே (Irreversibly shatters beyond recovery)"
      },
      {
        id: "P-30",
        tinai: "பாலை (Arid & Parched Wasteland)",
        context:
          "Paalai, Paathiri, Iluppai, Scarce Springs (Arunjunai), Wild Dog (Sennaai), Dryland Birds (Pullinam), Eyinar, Deep Borewells (Aazhthulai)",
        symbiosis:
          "Contrasts adaptive Sangam Palai with modern desertification—uprooting hardy Iluppai trees and draining aquifers with deep borewells.",
        fractureL5: "ஆழ்துளை அருஞ்சுனை உறிஞ்சின்",
        crisisMirror:
          "Dryland deforestation, mechanized fossil-aquifer depletion, rural climate displacement -> sterile, lifeless modern desert sand.",
        verdictE: "பொசுங்குமே (Scorches barren and lifeless)"
      }
    ],

    /* --- D. [3_TAMIL_CLOSING_SYNOPSIS — நிறைவுச் சுருக்கம்] (2 Paragraphs) --- */
    tamilSynopsis: [
      "பகுதி 3B-இல் அமைந்த ஐந்து பாடல்களும் (P-26 முதல் P-30 வரை) மனித ஆக்கிரமிப்பு, மாசுபாடு, சுரண்டல் மற்றும் பொறுப்பற்ற செயல்பாடுகள் ஐந்திணைகளின் உயிர்க்கருப்பொருள்களை எவ்வாறு நேரிடையாகச் சிதைக்கின்றன என்பதைத் துல்லியமாகப் பதிவு செய்கின்றன.",
      "குறிஞ்சியில் வேங்கையும் தேக்கும் வேரற அறுக்கப்பட அருவி வறண்டு புலியும் களிறும் சிறுகுடியோடு பொருதி அகிலொடு உயிர்த்தொடர் முறிகிறது (முறியுமே); முல்லையில் குருந்தொடு பிடவம் அகற்றிக் கழிவுநீரால் வனப்புனலைக் கலக்கி இடையர் இடமெலாம் சுரண்டிட வரகும் பாலும் தேய்கின்றன (தேயுமே); மருதத்தில் நதிமணல் பறித்துப் பொய்கையைக் காரையால் மூடி உழவரின் உயிர்மண்ணை நஞ்சாக்கிட கழனியும் கரும்பொடு கதிர்மணியும் அழுகுகின்றன (அழுகுமே); நெய்தலில் கண்டலும் கேணியும் கெடுத்து வரம்பற மடிவலையால் வழித்துப் பொறுப்பறக் கழிவுகளைப் புகுத்திட மறுவழி அறவே மீன்வளம் சிதறுகிறது (சிதறுமே); இறுதியாகப் பாலையில் அன்று பாதிரி அரும்பிய சங்கப் பாலையில் இன்று வேரற இலுப்பை வீழ்ந்து ஆழ்துளை அருஞ்சுனையை உறிஞ்சிடப் பசையற வெறுமணல் பொசுங்குகிறது (பொசுங்குமே)."
    ],

    /* --- E. [4_ENGLISH_CLOSING_SYNOPSIS] (2 Paragraphs) --- */
    englishSynopsis: [
      "Poems P-26 through P-30 trace how concrete human-induced disruptions—deforestation, toxic effluents, sand mining, concrete sprawl, bottom-trawling, and deep-borewell extraction—unravel the living Karupporul webs of all five Tinai landscapes.",
      "In Kurinji, root-level logging dries waterfalls, triggers tiger and elephant conflict with hill hamlets, and snaps the mountain ecological chain (Muriyume). In Mullai, clearing woodland flora, seeping wastewater into jungle streams, and plundering pastoral commons drive away wildlife and erode native millet and pure milk (Theyume). In Marutham, riverbed sand mining dries wells, concrete buries lotus ponds, and toxic chemicals poison farmers' living soil until paddy and sugarcane rot (Azhugume). In Neithal, mangrove destruction, unrestrained bottom-trawling, and unaccountable waste dumping shatter coastal marine abundance with every path of recovery erased (Sidharume). Finally, in Palai, uprooting drought-hardy Iluppai trees and draining scarce aquifers with deep borewells turns ancient adaptive Palai into sterile, scorching modern desert sand (Posungume)."
    ],

    /* --- F. [5_MASTER_AXIOM_TAMIL & ENGLISH — பகுதி 3B முதன்மைப் பொன்மொழி] --- */
    axiomLabelTamil: "பகுதி 3B முதன்மைப் பொன்மொழி · Section 3B Master Axiom",
    axiomTamil:
      "காடழிப்பு, கழிவுமாசு, வரம்பற்ற சுரண்டல், பொறுப்பற்ற ஆக்கிரமிப்பு ஆகியவை உயிர்த்தொடரை முறிக்கும், உணவைத் தேய்க்கும், விளைச்சலை அழுகச் செய்யும், கடல்வளத்தைச் சிதறடிக்கும், சங்கப் பாலையை உயிரற்ற மணலாய்ப் பொசுக்கும்.",
    axiomEng:
      "Deforestation, toxic effluents, unrestrained extraction, and unaccountable encroachment snap mountain webs, erode pastoral food, rot living harvests, shatter marine wealth, and scorch adaptive drylands into lifeless desert sand."
  }


  /* ==========================================================================
     ADD "2A", "2B", "3A", "3B", "4A", "4B", "5A", "5B" RIGHT BELOW THIS COMMENT:
     Place a comma (,) after the closing brace `}` of "1B" above and paste next.
     ========================================================================== */

};