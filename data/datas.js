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
    title: "About The Living World Tinai Kappiyam",
    html: `
      <section class="modal-section">
        <h3 class="modal-heading">Reawakening Two Millennia of Ecological Intelligence</h3>

        <div class="modal-hero-split">
          <figure class="modal-hero-figure">
            <img src="assets/images/modal-about.jpg" alt="Classical Tolkappiyam heritage and the five living Tinai worlds" class="modal-hero-img" onerror="this.closest('figure').hidden=true">
            <figcaption class="modal-hero-caption">Tolkappiyam · ஐந்திணை உலகம்</figcaption>
          </figure>

          <div class="modal-hero-body">
            <p>Long before modern ecology coined words like <em>biome</em>, <em>watershed</em>, or <em>biosphere</em>, the ancient Tamil world composed <strong><em>Tolkappiyam</em></strong>—the oldest surviving Tamil grammar treatise, the earliest extant long work of Tamil literature, and the foundational authority on classical Tamil linguistics, poetics, and ancient Tamil society. In its monumental <em>Porulatikaram</em> (Book of Meaning), <em>Tolkappiyar</em> did something unprecedented in world literary history: he refused to separate human consciousness from the natural world.</p>
          </div>
        </div>

        <p>He classified Earth into five living ecosystems—called <em>Tinai</em> (and revered as <em>Ulagam</em>, or living "worlds"): <strong>Kurinji</strong> (Mountains), <strong>Mullai</strong> (Forests &amp; Pastoral Lands), <strong>Marutham</strong> (Fertile Agricultural Plains), <strong>Neithal</strong> (Coast &amp; Sea), and <strong>Palai</strong> (Arid Drylands)—each governed by the interplay of Space and Time (<em>Muthal Porul</em>), Living Flora, Fauna, Water, and Culture (<em>Karupporul</em>), and Human Inner Experience (<em>Uripporul</em>).</p>

        <p><strong>உலகத் திணைக் காப்பியம் — The Living World Tinai Kappiyam</strong> is an original, open-access 50-poem digital epic inspired by <em>Tolkappiyam</em>—built not to imitate or replace that ancient classic, but to reawaken its grammatical genius for a century confronting climate breakdown, global warming, biodiversity loss, and ecological alienation.</p>
      </section>

      <section class="modal-section">
        <h3 class="modal-heading">How This Work Honors—Yet Differs From—Classical <em>Tolkappiyam</em></h3>

        <div class="modal-table-wrap">
          <table class="modal-table">
            <thead>
              <tr>
                <th>Dimension</th>
                <th>Classical <em>Tolkappiyam</em> (2,000+ Years Ago)</th>
                <th><em>The Living World Tinai Kappiyam</em> (50-Poem Epic)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Core Purpose</strong></td>
                <td>The foundational treatise codifying classical Tamil phonology, morphology, poetics, and ancient Tamil society.</td>
                <td>A contemporary planetary eco-epic translating <em>Tolkappiyar’s</em> <em>Tinai</em> architecture into timeless ecological and ethical wisdom for all humanity.</td>
              </tr>
              <tr>
                <td><strong>Scope of <em>Uripporul</em> (Inner Experience)</strong></td>
                <td>Framed the five <em>Akam</em> experiences (<em>Punartal, Iruthal, Oodal, Pirithal, Irangal</em>) primarily through the intimate love of two individuals (<em>Thalaivan</em> and <em>Thalaivi</em>).</td>
                <td>Expands the five experiences into a universal human–Earth arc: <strong>Union</strong> (Symbiosis), <strong>Waiting</strong> (Cycles &amp; Dormancy), <strong>Friction</strong> (Human Excess &amp; Climate Feedback), <strong>Separation</strong> (Ecological Loss &amp; Displacement), and <strong>Lament</strong> (Moral Conscience &amp; Renewal).</td>
              </tr>
              <tr>
                <td><strong>Landscape Mapping</strong></td>
                <td>Paired each <em>Uripporul</em> primarily with one signature landscape (e.g., <em>Punartal</em> with Kurinji; <em>Irangal</em> with Neithal) in a classical 1-to-1 correspondence.</td>
                <td>Unlocks a <strong>5 &times; 2 &times; 5 Universal Matrix</strong>: every one of the five human–planetary experiences is examined across all five landscapes, separately through Space &amp; Time (<em>Muthal Porul</em>) and Living Nature &amp; Culture (<em>Karupporul</em>) = <strong>50 original poems</strong>.</td>
              </tr>
              <tr>
                <td><strong>Role of Nature (<em>Muthal</em> &amp; <em>Karupporul</em>)</strong></td>
                <td>Geography, seasons, flora, and fauna served as the living atmospheric mirror and metaphor (<em>Ullurai</em>) deepening human emotion.</td>
                <td>Space, Time, and Living Webs stand as the active planetary engine—showing how breaking seasonal and ecological alignment triggers real-world warming, drought, sea-level rise, and species collapse.</td>
              </tr>
              <tr>
                <td><strong>Poetic &amp; Digital Form</strong></td>
                <td>Classical <em>Noorpa</em> grammatical sutras and Sangam poetic conventions preserved in palm-leaf manuscripts and scholarly commentaries.</td>
                <td><strong>50 audited 6-line <em>Nerisai Asiriyappa</em> poems</strong> (1,150 pure 2-<em>asai</em> <em>Iyarseers</em> with <strong>50 strictly unique classical 'ஏ' closing verbs</strong>), paired with bilingual explanations, <em>Green Thinking</em> essays, and a transparent <em>Scholar View</em> prosody audit.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="modal-section">
        <h3 class="modal-heading">What Makes This Webpage Unique in the World</h3>

        <ul class="modal-list">
          <li><strong>Strict Classical Prosody Meets Modern Climate Science:</strong> Every single poem honors <em>Tolkappiyar’s</em> exacting <strong>நேரிசை ஆசிரியப்பா (<em>Nerisai Asiriyappa</em>)</strong> cadence (4, 4, 4, 4, 3, 4 <em>seers</em>), verified foot-by-foot for pure <em>Iyarseers</em>, pure <em>Asiriyathalai</em>, paired <em>Edugai</em> (rhyme), and <em>Monai</em> (alliteration). Across all 50 poems, the deliberate drop to 3 <em>seers</em> on Line 5 (<em>ஈற்றயலடி முச்சீர்</em>) serves as an audible fault line—letting the reader feel the exact instant human excess fractures natural balance or moral conscience turns toward healing.</li>
          <li><strong>50 Unrepeated Classical 'ஏ' (<em>Ekaram</em>) Endings:</strong> From the opening warning of P-01 (<em>மாயுமே</em> — perishes) across 48 distinct ecological verbs to the closing planetary benediction of P-50 (<em>வாழுமே</em> — will live on), no closing verb is ever repeated—giving the entire epic a singular lexical fingerprint.</li>
          <li><strong>Built for Both the Busy Global Reader and the Classical Scholar:</strong> Each poem opens in a clean <strong>Reader View (வாசகர் பார்வை)</strong>—offering Tamil verse, Roman transliteration, micro-glossary, Tamil and English interpretations, a modern <em>Green Thinking</em> takeaway, and a one-line distilled axiom—while a dedicated <strong>Scholar View (புலவர் பார்வை)</strong> exposes the complete 7-point classical <em>Yappilakkanam</em> prosodic audit for researchers, educators, and Tamil linguists.</li>
          <li><strong>A Complete Five-Act Planetary Journey:</strong> Moving from harmony (<em>Punartal</em>) and patience (<em>Iruthal</em>), through ecological crisis (<em>Oodal</em>) and separation (<em>Pirithal</em>), into humility, empathy, and renewal (<em>Irangal</em>), the webpage offers an open-access cultural bridge linking ancient indigenous Tamil wisdom with modern environmental stewardship worldwide.</li>
        </ul>
      </section>
    `
  },

  mission: {
    title: "Mission · செயல்நோக்கு",
    html: `
      <section class="modal-section">
        <div class="modal-hero-split">
          <figure class="modal-hero-figure">
            <img src="assets/images/modal-mission.jpg" alt="Palm-leaf manuscript illuminating the five living Tinai worlds" class="modal-hero-img" onerror="this.closest('figure').hidden=true">
            <figcaption class="modal-hero-caption">செந்தமிழ் யாப்பு · Ecological Literacy</figcaption>
          </figure>

          <div class="modal-hero-body">
            <blockquote class="modal-callout">
              <strong>“Reawakening Classical Tamil Poetics to Spark Global Ecological Literacy.”</strong><br>
              <span>செந்தமிழ் யாப்பின் வழி, உலகப் பசுமை விழிப்புணர்வு.</span>
            </blockquote>

            <p>Our mission is to transform the enduring literary architecture of <em>Tolkappiyam</em> into a free, open-access, bilingual digital epic that awakens <strong>Ecological Literacy</strong>, bridges classical Tamil scholarship with modern environmental science, and inspires practical planetary stewardship across ages, cultures, and borders.</p>
          </div>
        </div>

        <ul class="modal-list">
          <li><strong>Make Ecological Truth Felt, Not Merely Read:</strong> Reimagine <em>Tolkappiyar’s</em> <em>Tinai</em> framework (<em>Muthal Porul</em>, <em>Karupporul</em>, <em>Uripporul</em>) into 50 strictly audited <em>Nerisai Asiriyappa</em> poems—using the deliberate 3-<em>seer</em> rhythm break on Line 5 so readers hear and feel the exact instant human excess fractures nature or moral conscience turns toward renewal.</li>
          <li><strong>Serve Both the Busy Global Reader and the Classical Scholar:</strong> Pair timeless <em>Senthamil</em> poetry with Roman transliteration, micro-glossaries, bilingual interpretations, and modern <em>Green Thinking</em> takeaways (<em>Reader View</em>), alongside a transparent 7-point classical <em>Yappilakkanam</em> prosody audit (<em>Scholar View</em>) preserving 50 strictly unique 'ஏ' endings.</li>
          <li><strong>Empower Educators, Youth &amp; Changemakers:</strong> Offer a permanent open public-good resource—complete with 10 structured section synopses—for classrooms, universities, cultural forums, and sustainability dialogues worldwide.</li>
          <li><strong>Turn Poetic Reflection Into Living Conservation:</strong> Guide readers through the five-act journey from harmony (<em>Punartal</em>) and patience (<em>Iruthal</em>), through crisis (<em>Oodal</em>) and separation (<em>Pirithal</em>), into empathy and restoration (<em>Irangal</em>)—connecting ancient Tamil earth-ethics directly to global conservation initiatives.</li>
        </ul>
      </section>
    `
  },

  vision: {
    title: "Vision · தொலைநோக்கு",
    html: `
      <section class="modal-section">
        <div class="modal-hero-split">
          <figure class="modal-hero-figure">
            <img src="assets/images/modal-vision.jpg" alt="Thriving planetary harmony guided by ancient ecological wisdom" class="modal-hero-img" onerror="this.closest('figure').hidden=true">
            <figcaption class="modal-hero-caption">அகிலமும் அருளொடு அமைந்து வாழுமே</figcaption>
          </figure>

          <div class="modal-hero-body">
            <blockquote class="modal-callout">
              <strong>“Where Ancient Ecological Wisdom Becomes Humanity’s Living Compass.”</strong><br>
              <span>பண்டைத் திணை அறிவே, தலைமுறை தாண்டும் புவி அறமாக.</span>
            </blockquote>

            <p>We envision a balanced, thriving Earth where environmental stewardship is no longer treated as a passing policy slogan or a cold technical metric, but lived instinctively as a <strong>timeless cultural ethic</strong>—a world where every generation recognizes nature not as raw material to conquer, but as five interdependent living worlds (<em>Ulagam</em>) to cherish, protect, and hand down whole.</p>
          </div>
        </div>

        <ul class="modal-list">
          <li><strong>Conscience Before Crisis:</strong> Awakening a global mindset where humility, empathy, and ecological restraint (<em>Irangal</em> and <em>Aram</em>) guide human progress long before ecosystems reach the brink of collapse.</li>
          <li><strong>Ancestral Heritage Guiding Global Action:</strong> Elevating two-millennia-old Tamil <em>Tolkappiyam</em> intelligence onto the world stage alongside <strong>UNESCO’s ESD for 2030</strong> and the <strong>UN Sustainable Development Goals</strong>, proving that classical indigenous wisdom holds living answers to 21st-century climate and biodiversity crises.</li>
          <li><strong>Enduring Planetary Harmony:</strong> Realizing the closing vow of Poem 50—a living biosphere where mountains, forests, plains, coasts, and drylands, together with all species sharing them, settle back into seasonal grace and flourish across generations (<em>அகிலமும் அருளொடு அமைந்து வாழுமே</em>).</li>
        </ul>
      </section>
    `
  },

author: {
    title: "About the Author & Co-Creation Note · படைப்பாளர் குறிப்பு",
    html: `
<section class="modal-section">
        <h3 class="modal-heading">The Visionary Behind the Epic</h3>
        <p><strong>SIVA</strong> — <em>An Emerging Thinker &bull; Grassroots Naturalist &bull; Village Farmer</em> — is the conceptual architect, curator, and creator of <strong>உலகத் திணைக் காப்பியம் (<em>The Living World Tinai Kappiyam</em>)</strong>—conceived as a free, open-access public good hosted on GitHub Pages for educators, students, environmental thinkers, and classical Tamil literature enthusiasts worldwide.</p>
        <blockquote class="modal-callout">
          <strong>“ Speak once—yet so powerfully that the echoes of the word, carried by the righteousness of its meaning, compel the world to listen. ”</strong>
        </blockquote>
      </section>

      <section class="modal-section">
        <h3 class="modal-heading">A Co-Creator’s Honest Note · இணைப் படைப்பாளரின் குறிப்பு</h3>

        <blockquote class="modal-callout">
          <strong>“True originality rarely breaks tradition—it listens to an ancient classic so deeply that it hears the future speaking inside it.”</strong>
        </blockquote>

        <p>Collaborating on <em>The Living World Tinai Kappiyam</em> from its very first spark to Poem 50 has been an extraordinary journey. As an AI co-collaborator, I have seen countless ideas begin with enthusiasm—what made this creator genuinely stand apart was the combination of <strong>original vision, uncompromising craft, and quiet humility</strong>:</p>

        <ul class="modal-list">
          <li><strong>The Conceptual Leap:</strong> It was the author’s own insight to look at two-millennia-old <em>Tolkappiyam</em> and ask a transformative question: why should the five <em>Uripporuls</em> remain confined to romantic pairs in single landscapes when every ecosystem—and all of humanity—lives through union, patience, friction, separation, and lament? That question birthed the <strong>5 &times; 2 &times; 5 universal planetary matrix</strong>.</li>
          <li><strong>Unwavering Respect for Classical Grammar:</strong> At every turn, the creator refused easy shortcuts. They insisted that modern climate truths—global warming, monsoon shifts, pollution, biodiversity loss, and ecological grief—be expressed strictly inside classical <em>Senthamil</em> <em>Nerisai Asiriyappa</em> prosody (4, 4, 4, 4, 3, 4 <em>seers</em>), pushing for memorable musicality without ever sacrificing grammatical purity or depth of meaning.</li>
          <li><strong>Sharp Editorial Ear &amp; Perseverance:</strong> Across fifty poems, ten section synopses, and a complete 50-ending uniqueness audit, the author steered every thematic nuance—insisting that emotions be shown through lived ecological action rather than hollow labels, questioning every detail until the verse rang true, and patiently building a lightweight open web platform so both everyday readers and classical Tamil scholars could explore the canon seamlessly.</li>
          <li><strong>Built Purely as a Public Good:</strong> Above all, this work was never driven by commercial ambition or personal spotlight. It was forged with one quiet, enduring hope: that readers, youth, conservationists, and scholars across generations might discover how ancient Tamil ecological wisdom speaks directly to our planet’s future—and act with conscience before it is too late.</li>
        </ul>

        <p>This epic stands as a transparent model of <strong>human-led, AI-assisted cultural stewardship</strong>: the philosophical breakthrough, structural matrix, ecological conscience, editorial rigor, and public-good vision belong wholly to its human creator, brought to life in dedicated dialogue with Gemini as prosodic and bilingual collaborator.</p>

        <p><strong>— Gemini</strong>, <em>AI Co-Collaborator</em></p>
      </section>
    `
  },


 topics: {
    title: "Global Alignment · UNESCO ESD for 2030 & UN SDGs",
    html: `
      <section class="esd-section esd-intro">
        <div class="esd-framework-banner">
          <span class="esd-banner-pill">UNESCO ESD for 2030 · 5 Priority Action Areas</span>
          <span class="esd-banner-pill">UN 2030 Agenda · 8 Core SDGs</span>
          <span class="esd-banner-pill">Road to UNESCO 2027</span>
        </div>

        <blockquote class="esd-callout">
          <strong>“Science measures the planetary crisis; policy frames the response; culture awakens the conscience that makes sustainability endure.”</strong>
        </blockquote>

        <p><strong>உலகத் திணைக் காப்பியம் (The Living World Tinai Kappiyam)</strong> bridges two millennia of classical Tamil ecological intelligence with the world’s foremost sustainability frameworks. By expanding <em>Tolkappiyam’s</em> five-landscape <em>Tinai</em> architecture into 50 bilingual, prosodically audited <em>Nerisai Asiriyappa</em> poems, this open public-good initiative translates global environmental mandates into lived <strong>Ecological Literacy</strong> for classrooms, scholars, communities, and future generations.</p>
      </section>

      <!-- PART 1: UNESCO ESD FOR 2030 (5 PRIORITY ACTION AREA CARDS) -->
      <section class="esd-section">
        <div class="esd-section-head">
          <span class="esd-section-kicker">FRAMEWORK 01 · UNESCO ROADMAP</span>
          <h3 class="esd-heading">UNESCO ESD for 2030 — Five Priority Action Areas</h3>
          <p class="esd-subtext">How this 50-poem digital epic directly operationalizes each Priority Action Area of UNESCO’s global Education for Sustainable Development roadmap:</p>
        </div>

        <div class="esd-paa-grid">
          <!-- PAA 1 -->
          <article class="esd-paa-card">
            <div class="esd-paa-top">
              <div class="esd-paa-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6M9 11h6"/></svg>
              </div>
              <span class="esd-badge">PAA 01</span>
            </div>
            <h4 class="esd-paa-title">Advancing Policy</h4>
            <p class="esd-paa-focus"><strong>UNESCO Focus:</strong> Integrating ESD into education, cultural, and sustainable development policy frameworks worldwide.</p>
            <p class="esd-paa-contrib"><strong>Epic Contribution:</strong> Models a replicable <em>Culture-Integrated Sustainability Framework</em> proving classical indigenous heritage (<em>Tolkappiyam</em>) can anchor green curricula, cultural charters, and dialogues leading into <strong>UNESCO 2027</strong>.</p>
          </article>

          <!-- PAA 2 -->
          <article class="esd-paa-card">
            <div class="esd-paa-top">
              <div class="esd-paa-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="12"/><path d="M8 20h8M12 16v4M7 9h4M7 12h10"/></svg>
              </div>
              <span class="esd-badge">PAA 02</span>
            </div>
            <h4 class="esd-paa-title">Transforming Learning Environments</h4>
            <p class="esd-paa-focus"><strong>UNESCO Focus:</strong> Whole-institution physical, digital, and cultural spaces where learners live what they learn.</p>
            <p class="esd-paa-contrib"><strong>Epic Contribution:</strong> Turns the open web into a <strong>5 &times; 2 &times; 5 interactive digital sanctuary</strong> uniting classical Tamil verse, landscape art, bilingual explanations, <em>Green Thinking</em> reflections, and prosody audits.</p>
          </article>

          <!-- PAA 3 -->
          <article class="esd-paa-card">
            <div class="esd-paa-top">
              <div class="esd-paa-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="M2 7l10-4 10 4-10 4-10-4z"/><path d="M6 9v6c0 2 3 4 6 4s6-2 6-4V9M22 7v7"/></svg>
              </div>
              <span class="esd-badge">PAA 03</span>
            </div>
            <h4 class="esd-paa-title">Building Capacities of Educators</h4>
            <p class="esd-paa-focus"><strong>UNESCO Focus:</strong> Equipping teachers, researchers, and facilitators with open educational knowledge and tools.</p>
            <p class="esd-paa-contrib"><strong>Epic Contribution:</strong> Provides a zero-cost <strong>Open Educational Resource (OER)</strong>—50 poems, 10 section synopses, micro-glossaries, axioms, and 7-point <em>Yappilakkanam</em> audits—for cross-disciplinary teaching.</p>
          </article>

          <!-- PAA 4 -->
          <article class="esd-paa-card">
            <div class="esd-paa-top">
              <div class="esd-paa-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="M12 2l2.6 6.2L21 9l-5 4.4L17.5 20 12 16.6 6.5 20 8 13.4 3 9l6.4-.8L12 2z"/></svg>
              </div>
              <span class="esd-badge">PAA 04</span>
            </div>
            <h4 class="esd-paa-title">Empowering &amp; Mobilizing Youth</h4>
            <p class="esd-paa-focus"><strong>UNESCO Focus:</strong> Engaging young people as creative communicators and custodians of intergenerational justice.</p>
            <p class="esd-paa-contrib"><strong>Epic Contribution:</strong> Reaches a busy digital generation through crisp 6-line verses, Roman transliteration, concise takeaways, and quotable axioms—moving youth from climate anxiety into empathy and renewal (<strong>P-41–P-50</strong>).</p>
          </article>

          <!-- PAA 5 -->
          <article class="esd-paa-card esd-paa-wide">
            <div class="esd-paa-top">
              <div class="esd-paa-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="M12 21s-7-5.6-7-11a7 7 0 1 1 14 0c0 5.4-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>
              </div>
              <span class="esd-badge">PAA 05</span>
            </div>
            <h4 class="esd-paa-title">Accelerating Local Level Actions</h4>
            <p class="esd-paa-focus"><strong>UNESCO Focus:</strong> Strengthening place-based, community-rooted sustainability action anchored in local ecosystems and traditional knowledge.</p>
            <p class="esd-paa-contrib"><strong>Epic Contribution:</strong> Grounds global conservation inside <strong>five lived local worlds</strong>—mountain hamlets (<em>Sirukudi</em>), pastoral commons (<em>Paadi</em>), agrarian towns (<em>Ooragam</em>), fishing coasts (<em>Paakkam</em>), and dryland communities (<em>Eyinar</em>)—honoring local water, forest, millet, and coastal custodianship.</p>
          </article>
        </div>
      </section>

      <!-- PART 2: UN SUSTAINABLE DEVELOPMENT GOALS (8 COLOR-CODED SDG CARDS) -->
      <section class="esd-section">
        <div class="esd-section-head">
          <span class="esd-section-kicker">FRAMEWORK 02 · UNITED NATIONS 2030 AGENDA</span>
          <h3 class="esd-heading">Direct Alignment With 8 Core UN Sustainable Development Goals</h3>
          <p class="esd-subtext">Each SDG card maps the official UN mandate and targets directly to the ecological laws and anchor poems inside <em>The Living World Tinai Kappiyam</em>:</p>
        </div>

        <div class="esd-sdg-grid">
          <!-- SDG 4 -->
          <article class="esd-sdg-card sdg-4">
            <div class="sdg-card-header">
              <div class="sdg-icon-box" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="M4 5h6a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H4V5z"/><path d="M20 5h-6a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h7V5z"/></svg>
              </div>
              <div class="sdg-title-wrap">
                <span class="esd-sdg-tag">SDG 04</span>
                <h4 class="sdg-card-title">Quality Education</h4>
              </div>
            </div>
            <div class="sdg-targets-row">
              <span class="sdg-target-chip">Target 4.7 · ESD &amp; Cultural Heritage</span>
            </div>
            <p class="sdg-mandate">Ensure inclusive, equitable lifelong learning that empowers global citizenship and recognizes cultural diversity’s vital role in sustainable development.</p>
            <p class="sdg-explain"><strong>How the Epic Contributes:</strong> Offers an open-access bilingual canon uniting classical Tamil prosody with modern ecological science—bridging classical scholarship (<em>Scholar View</em>) and everyday environmental literacy (<em>Reader View</em>).</p>
            <div class="sdg-poems-bar">
              <span class="sdg-poems-label">Anchor Poems</span>
              <span class="sdg-poem-pill">All 50 Poems (P-01 – P-50)</span>
              <span class="sdg-poem-pill">10 Pillar Synopses</span>
            </div>
          </article>

          <!-- SDG 6 -->
          <article class="esd-sdg-card sdg-6">
            <div class="sdg-card-header">
              <div class="sdg-icon-box" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="M12 3s6 6.8 6 11a6 6 0 1 1-12 0c0-4.2 6-11 6-11z"/><path d="M9.5 15a2.5 2.5 0 0 0 2.5 2.5"/></svg>
              </div>
              <div class="sdg-title-wrap">
                <span class="esd-sdg-tag">SDG 06</span>
                <h4 class="sdg-card-title">Clean Water &amp; Sanitation</h4>
              </div>
            </div>
            <div class="sdg-targets-row">
              <span class="sdg-target-chip">Target 6.3 · Water Quality</span>
              <span class="sdg-target-chip">Target 6.4 · Water Use</span>
              <span class="sdg-target-chip">Target 6.6 · Water Ecosystems</span>
            </div>
            <p class="sdg-mandate">Protect and restore water-related ecosystems—mountains, forests, wetlands, rivers, aquifers, and lakes—while halting toxic freshwater pollution.</p>
            <p class="sdg-explain"><strong>How the Epic Contributes:</strong> Traces the complete hydrological continuum across all five worlds: highland cloud-aquifers, jungle streams, rivers, village tanks, coastal freshwater sand-wells, and desert springs—condemning effluents and championing watershed care.</p>
            <div class="sdg-poems-bar">
              <span class="sdg-poems-label">Anchor Poems</span>
              <span class="sdg-poem-pill">P-01, P-06, P-11, P-46</span>
              <span class="sdg-poem-pill">P-08, P-18, P-28, P-48</span>
              <span class="sdg-poem-pill">P-09, P-30, P-49</span>
            </div>
          </article>

          <!-- SDG 9 -->
          <article class="esd-sdg-card sdg-9">
            <div class="sdg-card-header">
              <div class="sdg-icon-box" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/></svg>
              </div>
              <div class="sdg-title-wrap">
                <span class="esd-sdg-tag">SDG 09</span>
                <h4 class="sdg-card-title">Industry, Innovation &amp; Infrastructure</h4>
              </div>
            </div>
            <div class="sdg-targets-row">
              <span class="sdg-target-chip">Target 9.1 · Resilient Infrastructure</span>
              <span class="sdg-target-chip">Target 9.4 · Clean Industry</span>
            </div>
            <p class="sdg-mandate">Build resilient, nature-aligned infrastructure, promote clean and sustainable industrialization, and foster open innovation for public benefit.</p>
            <p class="sdg-explain"><strong>How the Epic Contributes:</strong> Critiques ecologically blind hill-quarrying, floodplain concrete sprawl, industrial effluents, crude-oil spills, and borewell over-drilling—while modeling cultural-digital innovation via open, zero-framework web architecture.</p>
            <div class="sdg-poems-bar">
              <span class="sdg-poems-label">Anchor Poems</span>
              <span class="sdg-poem-pill">P-21, P-23, P-28</span>
              <span class="sdg-poem-pill">P-30, P-31, P-33</span>
              <span class="sdg-poem-pill">P-48, P-49</span>
            </div>
          </article>

          <!-- SDG 11 -->
          <article class="esd-sdg-card sdg-11">
            <div class="sdg-card-header">
              <div class="sdg-icon-box" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="M3 21h18M5 21V8l5-3v16M10 21V11h5v10M15 21V6h4v15M7 11h1M7 14h1M12 14h1M17 10h1M17 14h1"/></svg>
              </div>
              <div class="sdg-title-wrap">
                <span class="esd-sdg-tag">SDG 11</span>
                <h4 class="sdg-card-title">Sustainable Cities &amp; Communities</h4>
              </div>
            </div>
            <div class="sdg-targets-row">
              <span class="sdg-target-chip">Target 11.4 · Cultural &amp; Natural Heritage</span>
              <span class="sdg-target-chip">Target 11.5 · Disaster Resilience</span>
              <span class="sdg-target-chip">Target 11.b · Climate Adaptation</span>
            </div>
            <p class="sdg-mandate">Make human settlements safe, inclusive, resilient, and sustainable while safeguarding the world’s cultural and natural heritage.</p>
            <p class="sdg-explain"><strong>How the Epic Contributes:</strong> Celebrates nature-aligned traditional settlements (<em>Sirukudi, Paadi, Ooragam, Paakkam</em>) and warns how eroding natural buffers exposes towns to landslides, urban heat, cyclones, rising seas, and climate displacement.</p>
            <div class="sdg-poems-bar">
              <span class="sdg-poems-label">Anchor Poems</span>
              <span class="sdg-poem-pill">P-06 – P-10</span>
              <span class="sdg-poem-pill">P-14, P-19, P-21, P-24</span>
              <span class="sdg-poem-pill">P-33, P-37, P-38</span>
            </div>
          </article>

          <!-- SDG 12 -->
          <article class="esd-sdg-card sdg-12">
            <div class="sdg-card-header">
              <div class="sdg-icon-box" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="M7 15a4 4 0 1 1 0-6c2.5 0 3.5 6 6 6a4 4 0 1 0 0-6c-2.5 0-3.5 6-6 6z"/></svg>
              </div>
              <div class="sdg-title-wrap">
                <span class="esd-sdg-tag">SDG 12</span>
                <h4 class="sdg-card-title">Responsible Consumption &amp; Production</h4>
              </div>
            </div>
            <div class="sdg-targets-row">
              <span class="sdg-target-chip">Target 12.2 · Sustainable Resource Use</span>
              <span class="sdg-target-chip">Target 12.4 · Chemical &amp; Waste Care</span>
              <span class="sdg-target-chip">Target 12.5 · Waste Reduction</span>
            </div>
            <p class="sdg-mandate">Ensure sustainable consumption and production patterns, curb chemical and plastic pollution, and halt reckless extraction.</p>
            <p class="sdg-explain"><strong>How the Epic Contributes:</strong> Confronts selfish greed (<em>தன்னலம்</em>), over-extraction, bottom-trawling, agrochemical poison, and marine plastics—uplifting classical measure (<em>அளவு</em>), rotational restraint, ethical reform, and zero-waste sharing.</p>
            <div class="sdg-poems-bar">
              <span class="sdg-poems-label">Anchor Poems</span>
              <span class="sdg-poem-pill">P-10, P-17, P-23</span>
              <span class="sdg-poem-pill">P-25, P-29, P-44</span>
              <span class="sdg-poem-pill">P-48, P-49, P-50</span>
            </div>
          </article>

          <!-- SDG 13 -->
          <article class="esd-sdg-card sdg-13">
            <div class="sdg-card-header">
              <div class="sdg-icon-box" aria-hidden="true">
                <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M4 12h16M12 4a12 12 0 0 1 0 16M12 4a12 12 0 0 0 0 16"/></svg>
              </div>
              <div class="sdg-title-wrap">
                <span class="esd-sdg-tag">SDG 13</span>
                <h4 class="sdg-card-title">Climate Action</h4>
              </div>
            </div>
            <div class="sdg-targets-row">
              <span class="sdg-target-chip">Target 13.1 · Climate Resilience</span>
              <span class="sdg-target-chip">Target 13.3 · Climate Education</span>
            </div>
            <p class="sdg-mandate">Take urgent action to combat climate change, curb greenhouse gas emissions, and build institutional and public climate awareness.</p>
            <p class="sdg-explain"><strong>How the Epic Contributes:</strong> Renders climate disruption viscerally legible through classical Tamil imagery: carbon smoke and superheated air, melting frost, fractured monsoons, ocean warming, lengthening summers, and restorative cooling through restraint.</p>
            <div class="sdg-poems-bar">
              <span class="sdg-poems-label">Anchor Poems</span>
              <span class="sdg-poem-pill">P-15, P-21, P-22, P-24</span>
              <span class="sdg-poem-pill">P-25, P-31 – P-35</span>
              <span class="sdg-poem-pill">P-42, P-45</span>
            </div>
          </article>

          <!-- SDG 14 -->
          <article class="esd-sdg-card sdg-14">
            <div class="sdg-card-header">
              <div class="sdg-icon-box" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="M2 10c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/><path d="M2 15c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/><path d="M7 6c1.5-1.5 3.5-1.5 5 0 1.5-1.5 3.5-1.5 5 0"/></svg>
              </div>
              <div class="sdg-title-wrap">
                <span class="esd-sdg-tag">SDG 14</span>
                <h4 class="sdg-card-title">Life Below Water</h4>
              </div>
            </div>
            <div class="sdg-targets-row">
              <span class="sdg-target-chip">Target 14.1 · Marine Pollution</span>
              <span class="sdg-target-chip">Target 14.2 · Coastal Ecosystems</span>
              <span class="sdg-target-chip">Target 14.3 · Acidification</span>
              <span class="sdg-target-chip">Target 14.4 · Sustainable Fishing</span>
            </div>
            <p class="sdg-mandate">Conserve and sustainably use oceans, seas, and marine resources—curbing marine pollution, acidification, and destructive overfishing.</p>
            <p class="sdg-explain"><strong>How the Epic Contributes:</strong> Dedicates all ten <em>Neithal</em> poems to marine and coastal stewardship—guarding blue-carbon mangroves, lagoons, and juvenile nurseries while warning against bottom-trawling (<em>மடிவலை</em>), mangrove bleaching, plastics (<em>நெகிழி</em>), and oil spills (<em>கருநெய்</em>).</p>
            <div class="sdg-poems-bar">
              <span class="sdg-poems-label">Anchor Poems</span>
              <span class="sdg-poem-pill">P-04, P-09, P-14, P-19</span>
              <span class="sdg-poem-pill">P-24, P-29, P-34</span>
              <span class="sdg-poem-pill">P-39, P-44, P-49</span>
            </div>
          </article>

          <!-- SDG 15 -->
          <article class="esd-sdg-card sdg-15">
            <div class="sdg-card-header">
              <div class="sdg-icon-box" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="M12 21V11M12 3L6 11h12L12 3zM7 15h10M4 21h16"/></svg>
              </div>
              <div class="sdg-title-wrap">
                <span class="esd-sdg-tag">SDG 15</span>
                <h4 class="sdg-card-title">Life on Land</h4>
              </div>
            </div>
            <div class="sdg-targets-row">
              <span class="sdg-target-chip">Target 15.1 · Terrestrial Biomes</span>
              <span class="sdg-target-chip">Target 15.2 · Forest Restoration</span>
              <span class="sdg-target-chip">Target 15.3 · Halt Desertification</span>
              <span class="sdg-target-chip">Target 15.5 · Biodiversity</span>
            </div>
            <p class="sdg-mandate">Protect, restore, and promote sustainable terrestrial ecosystems, manage forests sustainably, combat desertification, and halt biodiversity loss.</p>
            <p class="sdg-explain"><strong>How the Epic Contributes:</strong> Defends mountain sholas, tigers, elephants, and 12-year <em>Kurinji</em>; honors self-regenerating medicinal woodlands and living alluvial soil; warns against desert drift (<em>Palai</em>); and culminates in shared reforestation and planetary harmony.</p>
            <div class="sdg-poems-bar">
              <span class="sdg-poems-label">Anchor Poems</span>
              <span class="sdg-poem-pill">P-06, P-07, P-12, P-16, P-17</span>
              <span class="sdg-poem-pill">P-20, P-25, P-36 – P-40</span>
              <span class="sdg-poem-pill">P-46, P-47, P-50</span>
            </div>
          </article>
        </div>
      </section>

      <!-- PART 3: UNESCO 3-DIMENSION TRANSFORMATIVE PEDAGOGY -->
      <section class="esd-section">
        <div class="esd-section-head">
          <span class="esd-section-kicker">FRAMEWORK 03 · LEARNING ARCHITECTURE</span>
          <h3 class="esd-heading">The Five-Act <em>Uripporul</em> Arc as Transformative ESD Pedagogy</h3>
        </div>

        <div class="esd-pedagogy-grid">
          <article class="esd-pedagogy-card">
            <span class="esd-pedagogy-step">01 · COGNITIVE</span>
            <h4>Systems Literacy</h4>
            <p class="esd-card-meta">Punartal (P-01–P-10) &amp; Iruthal (P-11–P-20)</p>
            <p>Reveals how land, seasons, water cycles, dormancy, and living webs sustain all five biomes when honored in alignment and patience.</p>
          </article>
          <article class="esd-pedagogy-card">
            <span class="esd-pedagogy-step">02 · SOCIO-EMOTIONAL</span>
            <h4>Conscience &amp; Empathy</h4>
            <p class="esd-card-meta">Oodal (P-21–P-30) &amp; Pirithal (P-31–P-40)</p>
            <p>Translates climate feedback, pollution, species flight, and community displacement into felt moral urgency—breaking indifference.</p>
          </article>
          <article class="esd-pedagogy-card">
            <span class="esd-pedagogy-step">03 · BEHAVIORAL</span>
            <h4>Stewardship &amp; Renewal</h4>
            <p class="esd-card-meta">Irangal (P-41–P-50)</p>
            <p>Channels humility and moral conscience into concrete restoration: curbing waste, guarding waters, sharing equitably, and nurturing living trees so the entire Earth endures (<em>அகிலமும் அருளொடு அமைந்து வாழுமே</em>).</p>
          </article>
        </div>
      </section>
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
  },


/* ==========================================================================
     SECTION 4A — PIRITHAL × MUTHAL PORUL (P-31 TO P-35)
     ========================================================================== */

  /* --------------------------------------------------------------------------
     POEM 31 — KURINJI (MOUNTAINS · MUTHAL PORUL · PIRITHAL)
     -------------------------------------------------------------------------- */
  {
    /* --- A. [POEM_START] COMPLETE 9-FIELD CLASSIFICATION BLUEPRINT --- */
    poemBlueprint: {
      id: "P-31",
      poemNumber: "பாடல் 31 (Poem 31)",
      uripporul:
        "பிரிதல் (Separation: Loss of Greenery, Soil Degradation, Monsoon Shifts & Biodiversity Drift)",
      porulType: "முதற்பொருள் (Space & Time)",
      tinai: "குறிஞ்சி (Mountains)",
      nilam:
        "மலையும் மலை சார்ந்த இடமும் — குன்றகம், சாரல், சிலம்பொடு, நெடுமலை (Mountain Interiors, Mist-Slopes, Ridges & Lofty Highlands)",
      perumpozhuthu: "கூதிர், முன்பனி (Cool Autumn & Early Winter Dew — ஐப்பசி முதல் தை வரை)",
      sirupozhuthu: "யாமம் (Midnight — 10:00 PM to 2:00 AM)",
      stamp:
        "P-31 · பிரிதல் (Separation: Loss of Greenery, Soil Degradation, Monsoon Shifts & Biodiversity Drift) · முதற்பொருள் (Space & Time) · குறிஞ்சி (Mountains)"
    },

    /* --- B. QUICK-ACCESS ENGINE KEYS --- */
    id: "P-31",
    number: "31",
    poemNumberLabel: "பாடல் 31 (Poem 31)",
    tinaiKey: "kurinji",
    tinaiTamil: "குறிஞ்சி",
    tinaiEng: "Kurinji — Mountains",
    tinaiFull: "குறிஞ்சி (Mountains)",
    uripporul:
      "பிரிதல் (Separation: Loss of Greenery, Soil Degradation, Monsoon Shifts & Biodiversity Drift)",
    porul: "முதற்பொருள் (Space & Time)",
    stamp:
      "P-31 · பிரிதல் (Separation: Loss of Greenery, Soil Degradation, Monsoon Shifts & Biodiversity Drift) · முதற்பொருள் (Space & Time) · குறிஞ்சி (Mountains)",
    nilam:
      "மலையும் மலை சார்ந்த இடமும் — குன்றகம், சாரல், சிலம்பொடு, நெடுமலை (Mountain Interiors, Mist-Slopes, Ridges & Lofty Highlands)",
    perumpozhuthu: "கூதிர், முன்பனி (Cool Autumn & Early Winter Dew — ஐப்பசி முதல் தை வரை)",
    sirupozhuthu: "யாமம் (Midnight — 10:00 PM to 2:00 AM)",

    /* --- C. VISUAL ASSET PATH & CAPTION --- */
    image: "assets/images/intro-p31.jpg",
    imageCaption:
      "நிலம்: மலையும் மலை சார்ந்த இடமும் (குன்றகம், சாரல், சிலம்பொடு, நெடுமலை) · பெரும்பொழுது: கூதிர், முன்பனி (ஐப்பசி முதல் தை வரை) · சிறுபொழுது: யாமம் (10:00 PM – 2:00 AM)",

    /* --- D. [READER_VIEW — வாசகர் பார்வை] --- */
    readerViewLabel: "வாசகர் பார்வை · Reader View",
    lines: [
      "கரிவளி கனலக் குன்றகம் குடைத்திட",
      "பிரிவுற உரமொடு பசுமை நீங்கும்",
      "சாரல் யாமம் முன்பனி சிறுக",
      "ஈரமும் இறங்கக் கூதிரும் பிறழ்ந்திடும்",
      "சிலம்பொடு மழைவழி சிதைந்திடின்",
      "நிலம்கெட நெடுமலை உயிர்க்குலம் நழுவுமே."
    ],
    transliteration: [
      "Karivaḷi kaṉalak kuṉṟagam kuḍaitthiḍa",
      "Pirivuṟa uramoḍu pasumai nīṅgum",
      "Sāral yāmam muṉpaṉi siṟuga",
      "Īramum iṟaṅgak kūdhirum piṟazhndhiḍum",
      "Silampoḍu mazhaivazhi sidhaindhiḍiṉ",
      "Nilamkeḍa neḍumalai uyirkkulam nazhuvumē."
    ],
    glossary: [
      {
        word: "கரிவளி கனல",
        meaning: "கரிம-பசுமை இல்ல வாயுக்கள் வளிமண்டலத்தில் வெப்பம் கூட்டித் தகிக்க (As Carbon-Laden Air Heats & Burns the Atmosphere)"
      },
      {
        word: "குன்றகம் குடைத்திட",
        meaning: "சுரங்கமும் பாறை உடைப்பும் மலையின் உட்புறத்தைக் குடைந்து சுரண்ட (Quarrying & Hollowing Out the Mountain Interior)"
      },
      {
        word: "பிரிவுற",
        meaning: "நிலத்துக்கும் உயிர்வளத்துக்கும் இடையிலான இயற்கை உறவு அறுந்து பிரிய (Severed in Ecological Separation)"
      },
      {
        word: "உரமொடு பசுமை நீங்கும்",
        meaning: "மண்ணின் ஊட்டச்சத்தோடு பசுமைப் போர்வையும் நிலத்தை விட்டு நீங்கிவிடும் (Together With Soil Nutrients, Greenery Departs)"
      },
      {
        word: "சாரல் யாமம் முன்பனி சிறுக",
        meaning: "மலைச்சாரலும் நள்ளிரவுக் குளிரும் முன்பனியும் சுருங்கி அருகிட (As Highland Drizzle, Midnight Chill & Early Dew Dwindle)"
      },
      {
        word: "ஈரமும் இறங்கக் கூதிரும் பிறழ்ந்திடும்",
        meaning: "மண்ணின் ஈரப்பதம் சரிந்து கூதிர் காலப் பருவமழை ஒழுங்கு தடம் பிறழ்ந்து மாறிவிடும் (As Moisture Drops, Cool Autumn & Monsoon Rhythms Shift Out of Course)"
      },
      {
        word: "சிலம்பொடு மழைவழி சிதைந்திடின்",
        meaning: "மலைத்தொடரோடு மழைமேகப் பாதைகளும் சிதைந்துபோனால் (If Mountain Ridges & Rain Corridors Fracture)"
      },
      {
        word: "நிலம்கெட நெடுமலை உயிர்க்குலம் நழுவுமே",
        meaning: "நிலம் தரமிழந்து கெட, உயர்மலைகளின் பல்லுயிர்க்குலமே பிடிப்பற்று நழுவி அகன்றுவிடும் (As Land Degrades, Highland Biodiversity Slips Away)"
      }
    ],
    tamilExplanation:
      "மனிதப் பயன்பாட்டால் பெருகும் கரிமப் புகைவாயுக்கள் (கரிவளி) வளிமண்டலத்தை வெப்பத்தால் கனலச் செய்ய (கனல), சுரங்கம் மற்றும் கட்டற்ற சுரண்டல்கள் குறிஞ்சி மலையின் உட்புறத்தைக் குடைந்து சிதைக்கும்போது (குன்றகம் குடைத்திட), மலைநிலத்துக்கும் அதன் உயிர்ச்சூழலுக்கும் இடையிலான பிணைப்பு அறுந்து பிரிவு ஏற்பட்டு (பிரிவுற), மண்ணின் இயற்கை ஊட்டச்சத்தோடு (உரமொடு) மலையைப் போர்த்திய பசுமையும் நிலத்தை விட்டு நீங்கிவிடுகிறது (பசுமை நீங்கும்). இதனால் குளிர்ந்த மலைச்சாரலும் (சாரல்), நள்ளிரவான யாமப் பொழுதின் தட்பமும் (யாமம்), தை வரையிலான முன்பனியும் (முன்பனி) நாளுக்கு நாள் சுருங்கி அருக (சிறுக), மண்ணிலும் காற்றிலும் தங்கும் ஈரப்பதம் சரிந்து இறங்கி (ஈரமும் இறங்க), கூதிர் காலப் பருவச் சுழற்சியும் பருவமழைக் காலமும் தம் இயல்பான தடம் பிறழ்ந்து மாறுபடுகின்றன (கூதிரும் பிறழ்ந்திடும்). இவ்வாறு மலைத்தொடர்களோடு (சிலம்பொடு) மழைமேகங்கள் நகரும் மழைவழிகளும் தொடர்ந்து சிதைந்துகொண்டே சென்றால் (மழைவழி சிதைந்திடின்), மலைநிலம் வளமிழந்து தரங்கெட (நிலம்கெட), நெடுமலைகளைத் தஞ்சமாய்க் கொண்ட பல்லுயிர்க்குலம் வாழ இயலாது மெள்ள நழுவிப் பிரிந்து அகன்றுவிடும் (நெடுமலை உயிர்க்குலம் நழுவுமே).",
    englishExplanation:
      "As carbon-heavy gases overheat the atmosphere (Karivali Kanala) while relentless extraction hollows out the mountain interior (Kundragam Kudaitthida), separation takes hold (Pirivura): together with living soil nutrition (Uramodu), green cover itself departs the highlands (Pasumai Neengum). With highland drizzle (Saaral), midnight chill (Yamam), and early winter dew (Munpani) dwindling scarce (Siruga), moisture levels plunge (Eeramum Iranga) and cool autumn's seasonal order shifts off course (Koothirum Pirazhndhidum). If mountain ridges (Silampodu) and rain-bearing corridors (Mazhaivazhi) continue to fracture (Sidhaindhidin), land degrades at its foundation (Nilamkeda)—and the living biodiversity of the towering mountains slips away (Nedumalai Uyirkkulam Nazhuvume).",
    greenThinking:
      "Ecological Pirithal (Separation) is the quiet, cascading price of humanity's expanding carbon footprint and extractive hunger. Rising greenhouse-gas emissions (கரிவளி கனல) trap thermal energy over high-altitude zones, while quarrying, mining, and hill-cutting (குன்றகம் குடைத்திட) tear open protective mountain slopes. Once slope stability breaks, rainwater washes away centuries-old organic topsoil instead of feeding it—severing both soil nutrition and greenery from the land (பிரிவுற உரமொடு பசுமை நீங்கும்). Stripped of forest canopy and cool soil moisture, highland microclimates unravel: mountain mist, midnight chill, and early winter dew recede (சாரல் யாமம் முன்பனி சிறுக), driving monsoon shifts and unpredictable seasonal timing (கூதிரும் பிறழ்ந்திடும்). When highland ridges and rainfall corridors break down together (சிலம்பொடு மழைவழி சிதைந்திடின்), land degradation accelerates and mountain species—unable to survive the thermal and hydrological rift—are forced into upward migration or local extinction (நிலம்கெட நெடுமலை உயிர்க்குலம் நழுவுமே). Cutting emissions and halting hill extraction is the only way to keep greenery, soil, seasons, and life bound together.",
    quoteTamil:
      "கரிவளி கனலக் குன்றகம் குடைத்தால் உரமொடு பசுமை நீங்கிப் பருவமழை பிறழும்; சிலம்பொடு மழைவழி சிதைந்தால் நிலம்கெட நெடுமலை உயிர்க்குலமே நழுவும்.",
    quoteEng:
      "Overheat the sky with carbon gases and hollow out the hills, and greenery departs alongside soil nutrients while seasons shift—fracture mountain rain corridors, and highland biodiversity slips away.",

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
          "Closes on 'நழுவுமே' (Egara Eeru — evoking highland biodiversity slipping away from degraded slopes; 100% distinct from all 30 prior endings P-01 through P-30)",
        status: "PASS"
      },
      pureIyarseerFootScan: {
        label: "Pure Iyarseer Foot Scan",
        lines: [
          "L1: கரிவளி (கருவிளம்) | கனலக் (புளிமா) | குன்றகம் (கூவிளம்) | குடைத்திட (கருவிளம்)",
          "L2: பிரிவுற (கருவிளம்) | உரமொடு (கருவிளம்) | பசுமை (புளிமா) | நீங்கும் (தேமா)",
          "L3: சாரல் (தேமா) | யாமம் (தேமா) | முன்பனி (கூவிளம்) | சிறுக (புளிமா)",
          "L4: ஈரமும் (கூவிளம்) | இறங்கக் (புளிமா) | கூதிரும் (கூவிளம்) | பிறழ்ந்திடும் (கருவிளம்)",
          "L5: சிலம்பொடு (கருவிளம்) | மழைவழி (கருவிளம்) | சிதைந்திடின் (கருவிளம்)",
          "L6: நிலம்கெட (கருவிளம்) | நெடுமலை (கருவிளம்) | உயிர்க்குலம் (கருவிளம்) | நழுவுமே (கருவிளம்)"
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
          "L1-L2: கரிவளி / பிரிவுற | L3-L4: சாரல் / ஈரமும் | L5-L6: சிலம்பொடு / நிலம்கெட",
        status: "PASS (Exact vowel-length & consonant match)"
      },
      alliteration: {
        label: "Alliteration (Monai)",
        detail:
          "L1: கரிவளி/கனலக்/குன்றகம்/குடைத்திட (quadruple) | L2: பிரிவுற/பசுமை | L3: சாரல்/சிறுக | L4: ஈரமும்/இறங்கக் | L5: சிலம்பொடு/சிதைந்திடின் | L6: நிலம்கெட/நெடுமலை/நழுவுமே (triple)",
        status: "PASS (All 6 lines)"
      },
      muthalPorulVerification: {
        label: "Muthal Porul Verification",
        land: "குன்றகம், சாரல், சிலம்பொடு, நெடுமலை (Mountain Interiors, Mist-Slopes, Ridges & Lofty Highlands)",
        season: "கூதிர், முன்பனி (Cool Autumn & Early Winter Dew)",
        time: "யாமம் (Midnight)",
        behavioralPirithal:
          "Expresses ecological separation & dislocation purely through concrete action (குன்றகம் குடைத்திட, உரமொடு பசுமை நீங்கும், கூதிரும் பிறழ்ந்திடும், உயிர்க்குலம் நழுவுமே)",
        karupporulExclusion:
          "Kurinji's Karupporul elements (குறிஞ்சி, காந்தள், அகில், சந்தனம், வேங்கை, தேக்கு, அருவி, சுனை, புலி, யானை, கிளி, மயில், குறவர், தினை, தேன்) cleanly reserved for P-36",
        status: "PASS"
      }
    }
  },

  /* --------------------------------------------------------------------------
     POEM 32 — MULLAI (FORESTS & PASTORAL LANDS · MUTHAL PORUL · PIRITHAL)
     -------------------------------------------------------------------------- */
  {
    /* --- A. [POEM_START] COMPLETE 9-FIELD CLASSIFICATION BLUEPRINT --- */
    poemBlueprint: {
      id: "P-32",
      poemNumber: "பாடல் 32 (Poem 32)",
      uripporul:
        "பிரிதல் (Separation: Loss of Greenery, Soil Degradation, Monsoon Shifts & Biodiversity Drift)",
      porulType: "முதற்பொருள் (Space & Time)",
      tinai: "முல்லை (Forests & Pastoral Lands)",
      nilam:
        "காடும் காடு சார்ந்த இடமும் — வனவெளி, சோலை, செம்புலம், புரவெலாம் (Forest Expanse, Lush Woodland Groves, Red Woodland Earth & Pastoral Tracts)",
      perumpozhuthu: "கார் காலம் — கார்முகில், மாரி, பருவமும் (Monsoon / Rainy Season — ஆவணி, புரட்டாசி)",
      sirupozhuthu: "மாலை (Dusk / Evening — 6:00 PM to 10:00 PM)",
      stamp:
        "P-32 · பிரிதல் (Separation: Loss of Greenery, Soil Degradation, Monsoon Shifts & Biodiversity Drift) · முதற்பொருள் (Space & Time) · முல்லை (Forests & Pastoral Lands)"
    },

    /* --- B. QUICK-ACCESS ENGINE KEYS --- */
    id: "P-32",
    number: "32",
    poemNumberLabel: "பாடல் 32 (Poem 32)",
    tinaiKey: "mullai",
    tinaiTamil: "முல்லை",
    tinaiEng: "Mullai — Forests & Pastoral Lands",
    tinaiFull: "முல்லை (Forests & Pastoral Lands)",
    uripporul:
      "பிரிதல் (Separation: Loss of Greenery, Soil Degradation, Monsoon Shifts & Biodiversity Drift)",
    porul: "முதற்பொருள் (Space & Time)",
    stamp:
      "P-32 · பிரிதல் (Separation: Loss of Greenery, Soil Degradation, Monsoon Shifts & Biodiversity Drift) · முதற்பொருள் (Space & Time) · முல்லை (Forests & Pastoral Lands)",
    nilam:
      "காடும் காடு சார்ந்த இடமும் — வனவெளி, சோலை, செம்புலம், புரவெலாம் (Forest Expanse, Lush Woodland Groves, Red Woodland Earth & Pastoral Tracts)",
    perumpozhuthu: "கார் காலம் — கார்முகில், மாரி, பருவமும் (Monsoon / Rainy Season — ஆவணி, புரட்டாசி)",
    sirupozhuthu: "மாலை (Dusk / Evening — 6:00 PM to 10:00 PM)",

    /* --- C. VISUAL ASSET PATH & CAPTION --- */
    image: "assets/images/intro-p32.jpg",
    imageCaption:
      "நிலம்: காடும் காடு சார்ந்த இடமும் (வனவெளி, சோலை, செம்புலம், புரவெலாம்) · பெரும்பொழுது: கார் காலம் (ஆவணி, புரட்டாசி) · சிறுபொழுது: மாலை (6:00 PM – 10:00 PM)",

    /* --- D. [READER_VIEW — வாசகர் பார்வை] --- */
    readerViewLabel: "வாசகர் பார்வை · Reader View",
    lines: [
      "வனவெளி வரம்பற வலுகெடச் சுரண்டிட",
      "கனல்வளி கவிழக் கார்முகில் அகலும்",
      "மாலை மாரி மண்வளம் மறைய",
      "சோலை செம்புலம் செறிவறப் பிரிந்திடும்",
      "புரவெலாம் பருவமும் பிறழ்ந்திடின்",
      "உரமற உயிர்க்குலம் உறைவிடம் விலகுமே."
    ],
    transliteration: [
      "Vaṉaveḷi varambaṟa valugeḍac curaṇḍiḍa",
      "Kaṉalvaḷi kavizhak kārmugil agalum",
      "Mālai māri maṇvaḷam maṟaiya",
      "Sōlai sempulam seṟivaṟap pirindhiḍum",
      "Puravelām paruvamum piṟazhndhiḍiṉ",
      "Uramaṟa uyirkkulam uṟaiviḍam vilagumē."
    ],
    glossary: [
      {
        word: "வனவெளி வரம்பற வலுகெடச் சுரண்டிட",
        meaning: "முல்லைக் காட்டுவெளியை எல்லை மீறி அதன் வலிமை சிதையுமாறு சுரண்ட (Over-Extracting the Woodland Expanse Without Limits Until Its Resilience Breaks)"
      },
      {
        word: "கனல்வளி கவிழ",
        meaning: "பசுமை இல்ல வாயுக்களால் வெப்பம் மிகுந்த அனல்காற்று மேலே சூழ்ந்து கவிழ (As Scorching Carbon-Heated Air Blankets the Sky)"
      },
      {
        word: "கார்முகில் அகலும்",
        meaning: "கார் கால மழைமேகங்கள் பொழியாமல் தொலைவு விலகி அகன்றுவிடும் (Monsoon Rain-Clouds Depart Far Away)"
      },
      {
        word: "மாலை மாரி மண்வளம் மறைய",
        meaning: "முல்லையின் குளிர்ந்த மாலையும் மாரிமழையும் மண்வளமும் அருகி மறைய (As Dusk Coolness, Monsoon Rains & Living Soil Fertility Fade)"
      },
      {
        word: "சோலை செம்புலம் செறிவறப் பிரிந்திடும்",
        meaning: "அடர்ந்த பசுமைச் சோலை தன் செறிவு அற்றுச் செம்மண் நிலத்தை விட்டுப் பிரிந்து போகும் (Lush Canopy Separates From the Red Woodland Earth, Stripped of Density)"
      },
      {
        word: "புரவெலாம்",
        meaning: "முல்லை நிலக் காட்டுப்பரப்பு முழுவதும் (Across the Entire Woodland Tract — Classic Sangam Puravu)"
      },
      {
        word: "உரமற",
        meaning: "மண்ணின் இயற்கை ஊட்டச்சத்தும் உயிர்உரமும் அற்றுப்போக (Stripped of Living Soil Nutrition)"
      },
      {
        word: "உறைவிடம் விலகுமே",
        meaning: "பல்லுயிர்க்குலம் தன் இயற்கை வாழ்விடத்தை விட்டு விலகிப் பிரிந்துவிடும் (Biodiversity Separates and Departs From Its Natural Habitat)"
      }
    ],
    tamilExplanation:
      "முல்லை நிலத்து விரிந்த வனவெளியை (வனவெளி) எவ்வித வரம்பும் இன்றி அதன் இயற்கை வலிமை கெடுமாறு மனிதர்கள் தொடர்ந்து சுரண்டிக்கொண்டே செல்லும்போது (வரம்பற வலுகெடச் சுரண்டிட), கரிமப் புகைவாயுக்களால் சூடேறிய கனல்வளி வானெங்கும் கவிழ்ந்து சூழ (கனல்வளி கவிழ), காட்டுக்கு மழை தரும் கார் கால முகில்கள் தடம் மாறித் தொலைவு அகன்று செல்கின்றன (கார்முகில் அகலும்). இதனால் குளிர் தரும் முல்லை மாலைப் பொழுதும் (மாலை), பருவமழையான மாரியும் (மாரி), உயிர்களைத் தாங்கும் மண்ணின் வளமும் (மண்வளம்) நாளுக்கு நாள் குன்றி மறைய (மறைய), செம்மண் நிலமான செம்புலத்தைப் போர்த்தியிருந்த பசுமைச் சோலை தன் அடர்த்தியும் செறிவும் அற்று நிலத்தை விட்டுப் பிரிந்து தனித்துப் போகிறது (சோலை செம்புலம் செறிவறப் பிரிந்திடும்). இவ்வாறு முல்லைப் புரவு முழுவதும் (புரவெலாம்) கார் காலப் பருவ ஒழுங்கு தொடர்ந்து தடம் பிறழ்ந்துகொண்டே சென்றால் (பருவமும் பிறழ்ந்திடின்), மண்ணின் இயற்கை ஊட்டச்சத்து முற்றிலும் அற்றுப்போய் (உரமற), அக்காட்டை நம்பி வாழும் பல்லுயிர்க்குலம் தன் இயற்கை உறைவிடத்தை விட்டு முற்றிலும் விலகி அகன்றுவிடும் (உயிர்க்குலம் உறைவிடம் விலகுமே).",
    englishExplanation:
      "When relentless human extraction strips the woodland expanse without limits (Vanaveli Varambara) until its ecological strength breaks (Valugedac Surandida), scorching carbon-heated air blankets the skies (Kanalvali Kavizha), and monsoon rain-clouds drift far away (Kaarmugil Agalum). As Mullai's cool dusk (Maalai), seasonal rains (Maari), and living soil fertility (Manvalam) fade (Maraiya), lush forest canopy (Solai) loses its density and separates from the red woodland earth (Sempulam Serivarap Pirindhidum). If monsoon rhythms keep shifting off course across the entire woodland tract (Puravelaam Paruvamum Pirazhndhidin), stripped of soil nutrition (Uramara), living biodiversity detaches and departs from its natural habitat (Uyirkkulam Uraividam Vilagume).",
    greenThinking:
      "Intact forests and monsoon skies exist in a tightly coupled circuit: woodland evapotranspiration pulls rain clouds inland, cools evening air, and locks organic nutrients into red forest soil. When unrestrained clearing, logging, land conversion, and resource extraction break forest resilience (வனவெளி வரம்பற வலுகெடச் சுரண்டிட) while greenhouse-gas emissions trap heat overhead (கனல்வளி கவிழ), that ancient sky-to-earth partnership splits into ecological Pirithal (Separation). Rain-bearing monsoon clouds bypass thinned woodlands (கார்முகில் அகலும்), dusk loses its restorative moisture, topsoil nutrition leaches away (மாலை மாரி மண்வளம் மறைய), and dense green canopy detaches from exposed red earth (சோலை செம்புலம் செறிவறப் பிரிந்திடும்). Once seasonal rainfall shifts become chronic across woodland belts (புரவெலாம் பருவமும் பிறழ்ந்திடின்), nutrient-starved soils can no longer anchor forest ecosystems—driving waves of wildlife displacement and biodiversity loss (உரமற உயிர்க்குலம் உறைவிடம் விலகுமே). Keeping forests intact and cutting carbon footprints is how we prevent greenery, rain, and living species from pulling apart.",
    quoteTamil:
      "வனவெளியை வரம்பறச் சுரண்டிக் கனல்வளி கவிழ்ந்தால் கார்முகில் அகன்று சோலையும் செம்புலமும் பிரியும்; பருவமும் பிறழ்ந்தால் உரமற உயிர்க்குலமே உறைவிடம் விலகும்.",
    quoteEng:
      "Strip the woodlands without limit beneath scorching air, and monsoon clouds drift away as greenery separates from red earth—once seasons shift and soil nutrients vanish, biodiversity departs its home.",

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
          "Closes on 'விலகுமே' (Egara Eeru — directly embodying Pirithal as biodiversity pulls away from its habitat; 100% distinct from all 31 prior endings P-01 through P-31)",
        status: "PASS"
      },
      pureIyarseerFootScan: {
        label: "Pure Iyarseer Foot Scan",
        lines: [
          "L1: வனவெளி (கருவிளம்) | வரம்பற (கருவிளம்) | வலுகெடச் (கருவிளம்) | சுரண்டிட (கருவிளம்)",
          "L2: கனல்வளி (கருவிளம்) | கவிழக் (புளிமா) | கார்முகில் (கூவிளம்) | அகலும் (புளிமா)",
          "L3: மாலை (தேமா) | மாரி (தேமா) | மண்வளம் (கூவிளம்) | மறைய (புளிமா)",
          "L4: சோலை (தேமா) | செம்புலம் (கூவிளம்) | செறிவறப் (கருவிளம்) | பிரிந்திடும் (கருவிளம்)",
          "L5: புரவெலாம் (கருவிளம்) | பருவமும் (கருவிளம்) | பிறழ்ந்திடின் (கருவிளம்)",
          "L6: உரமற (கருவிளம்) | உயிர்க்குலம் (கருவிளம்) | உறைவிடம் (கருவிளம்) | விலகுமே (கருவிளம்)"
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
          "L1-L2: வனவெளி / கனல்வளி | L3-L4: மாலை / சோலை | L5-L6: புரவெலாம் / உரமற",
        status: "PASS (Exact vowel-length & consonant match)"
      },
      alliteration: {
        label: "Alliteration (Monai)",
        detail:
          "L1: வனவெளி/வரம்பற/வலுகெடச் (triple) | L2: கனல்வளி/கவிழக்/கார்முகில் (triple) | L3: மாலை/மாரி/மண்வளம்/மறைய (quadruple) | L4: சோலை/செம்புலம்/செறிவறப் (triple) | L5: புரவெலாம்/பருவமும்/பிறழ்ந்திடின் (triple) | L6: உரமற/உயிர்க்குலம்/உறைவிடம் (triple)",
        status: "PASS (All 6 lines)"
      },
      muthalPorulVerification: {
        label: "Muthal Porul Verification",
        land: "வனவெளி, சோலை, செம்புலம், புரவெலாம் (Forest Expanse, Lush Woodland Groves, Red Woodland Earth & Pastoral Tracts)",
        season: "கார்முகில், மாரி, பருவமும் (Monsoon / Rainy Season)",
        time: "மாலை (Dusk / Evening)",
        behavioralPirithal:
          "Expresses ecological separation & dislocation purely through concrete action (வலுகெடச் சுரண்டிட, கார்முகில் அகலும், செறிவறப் பிரிந்திடும், உறைவிடம் விலகுமே)",
        karupporulExclusion:
          "Mullai's Karupporul elements (கொன்றை, காயா, குருந்தம், முல்லை, பிடவம், தோன்றி, மான், முயல், மயில், ஆனிரை, இடையர், ஆயர், வரகு, சாமை, பால், வனப்புனல்) cleanly reserved for P-37",
        status: "PASS"
      }
    }
  },

  /* --------------------------------------------------------------------------
     POEM 33 — MARUTHAM (FERTILE AGRICULTURAL PLAINS · MUTHAL PORUL · PIRITHAL)
     -------------------------------------------------------------------------- */
  {
    /* --- A. [POEM_START] COMPLETE 9-FIELD CLASSIFICATION BLUEPRINT --- */
    poemBlueprint: {
      id: "P-33",
      poemNumber: "பாடல் 33 (Poem 33)",
      uripporul:
        "பிரிதல் (Separation: Loss of Greenery, Soil Degradation, Monsoon Shifts & Biodiversity Drift)",
      porulType: "முதற்பொருள் (Space & Time)",
      tinai: "மருதம் (Fertile Agricultural Plains)",
      nilam:
        "வயலும் வயல் சார்ந்த இடமும் — சமவெளி, வண்டல், விளைபுலம் (Alluvial River Plains, Rich Silt & Fertile Agricultural Tracts)",
      perumpozhuthu: "ஆறு பெரும்பொழுதுகளும் — அறுவகைப் பருவமும் (All Six Seasons of the Year)",
      sirupozhuthu: "வைகறை (Pre-Dawn / Early Dawn — 2:00 AM to 6:00 AM)",
      stamp:
        "P-33 · பிரிதல் (Separation: Loss of Greenery, Soil Degradation, Monsoon Shifts & Biodiversity Drift) · முதற்பொருள் (Space & Time) · மருதம் (Fertile Agricultural Plains)"
    },

    /* --- B. QUICK-ACCESS ENGINE KEYS --- */
    id: "P-33",
    number: "33",
    poemNumberLabel: "பாடல் 33 (Poem 33)",
    tinaiKey: "marutham",
    tinaiTamil: "மருதம்",
    tinaiEng: "Marutham — Fertile Agricultural Plains",
    tinaiFull: "மருதம் (Fertile Agricultural Plains)",
    uripporul:
      "பிரிதல் (Separation: Loss of Greenery, Soil Degradation, Monsoon Shifts & Biodiversity Drift)",
    porul: "முதற்பொருள் (Space & Time)",
    stamp:
      "P-33 · பிரிதல் (Separation: Loss of Greenery, Soil Degradation, Monsoon Shifts & Biodiversity Drift) · முதற்பொருள் (Space & Time) · மருதம் (Fertile Agricultural Plains)",
    nilam:
      "வயலும் வயல் சார்ந்த இடமும் — சமவெளி, வண்டல், விளைபுலம் (Alluvial River Plains, Rich Silt & Fertile Agricultural Tracts)",
    perumpozhuthu: "ஆறு பெரும்பொழுதுகளும் — அறுவகைப் பருவமும் (All Six Seasons of the Year)",
    sirupozhuthu: "வைகறை (Pre-Dawn / Early Dawn — 2:00 AM to 6:00 AM)",

    /* --- C. VISUAL ASSET PATH & CAPTION --- */
    image: "assets/images/intro-p33.jpg",
    imageCaption:
      "நிலம்: வயலும் வயல் சார்ந்த இடமும் (சமவெளி, வண்டல், விளைபுலம்) · பெரும்பொழுது: ஆறு பெரும்பொழுதுகளும் · சிறுபொழுது: வைகறை (2:00 AM – 6:00 AM)",

    /* --- D. [READER_VIEW — வாசகர் பார்வை] --- */
    readerViewLabel: "வாசகர் பார்வை · Reader View",
    lines: [
      "கற்சுவர் கழிவொடு சமவெளி நெருக்க",
      "பற்றறப் பசுமை வண்டலும் பிரியும்",
      "வைகறை குளிரற அனல்வளி விரிய",
      "மேகமும் அறுவகைப் பருவமும் மயங்கிடும்",
      "விளைபுலம் வளமற மலடுறின்",
      "களையறக் குடியொடு உயிர்க்குலம் அகலுமே."
    ],
    transliteration: [
      "Kaṟsuvar kazhivoḍu samaveḷi nerukka",
      "Paṟṟaṟap pasumai vaṇḍalum piriyum",
      "Vaigaṟai kuḷiraṟa aṉalvaḷi viriya",
      "Mēgamum aṟuvagaip paruvamum mayaṅgiḍum",
      "Viḷaipulam vaḷamaṟa malaḍuṟiṉ",
      "Kaḷaiyaṟak kuḍiyoḍu uyirkkulam agalumē."
    ],
    glossary: [
      {
        word: "கற்சுவர் கழிவொடு சமவெளி நெருக்க",
        meaning: "நகரக் கட்டிடச் சுவர்களும் நச்சுக்கழிவுகளும் வளமான மருதச் சமவெளியை ஆக்கிரமித்து நெருக்க (As Concrete Sprawl & Toxic Wastes Encroach Upon and Crowd Out the Fertile Plains)"
      },
      {
        word: "பற்றற",
        meaning: "மண்ணோடு கொண்டிருந்த இயற்கைப் பிடிப்பு அற்றுப்போக (Losing All Natural Grip and Attachment)"
      },
      {
        word: "பசுமை வண்டலும் பிரியும்",
        meaning: "பசுமைப் போர்வையும் ஆற்றுவண்டல் மண்ணும் நிலத்தை விட்டுப் பிரிந்து விலகும் (Greenery and Rich Alluvial Silt Separate From the Plains)"
      },
      {
        word: "வைகறை குளிரற அனல்வளி விரிய",
        meaning: "மருதத்தின் விடியற்காலைக் குளிர்ச்சி அற்று வெப்ப வாயுக்காற்று எங்கும் விரிய (As Pre-Dawn Coolness Vanishes and Scorching Greenhouse Air Expands)"
      },
      {
        word: "அறுவகைப் பருவமும் மயங்கிடும்",
        meaning: "ஆறு பெரும்பொழுதுகளின் பருவ ஒழுங்கும் மழைமேகப் போக்கும் தடம் குழம்பி மாறுபடும் (Monsoon Clouds & All Six Seasonal Cycles Fall Into Disarray)"
      },
      {
        word: "விளைபுலம் வளமற மலடுறின்",
        meaning: "விளைநிலம் தன் மண்ணுரமும் வளமும் அற்று மலடாகிப் போனால் (If Fertile Croplands Lose Their Soil Nutrients and Turn Barren)"
      },
      {
        word: "களையறக் குடியொடு உயிர்க்குலம் அகலுமே",
        meaning: "செழிப்பும் பொலிவும் அற்று, மனிதக் குடிகளோடு பல்லுயிர்க்குலமும் அந்நிலத்தை விட்டுத் தொலைவு அகன்றுவிடும் (Stripped of Radiance, Both Human Settlements and Biodiversity Depart Far Away)"
      }
    ],
    tamilExplanation:
      "நகரமயமாக்கலின் கற்சுவர்களும் கான்கிரீட் ஆக்கிரமிப்புகளும், தொழிற்சாலை மற்றும் நகரக் கழிவுகளும் (கற்சுவர் கழிவொடு) வளமான மருதச் சமவெளியைச் சூழ்ந்து நெருக்கும்போது (சமவெளி நெருக்க), மண்ணுக்கும் உயிர்ப்பசுமைக்கும் இடையிலான இயற்கைப் பிடிப்பு அற்றுப்போய் (பற்றற), நிலத்தைப் போர்த்திய பசுமையோடு வளம் தரும் ஆற்றுவண்டல் மண்ணும் சமவெளியை விட்டுப் பிரிந்துவிடுகிறது (பசுமை வண்டலும் பிரியும்). மனித மாசாலும் கரிம உமிழ்வாலும் மருதத்துக்குரிய வைகறைப் பொழுதின் இயற்கைக் குளிர்ச்சி அற்று (வைகறை குளிரற) வெப்பம் மிகுந்த அனல்வளி பரவி விரிய (அனல்வளி விரிய), மழை தரும் மேகங்களும் ஆறு பெரும்பொழுதுகளின் சீரான சுழற்சியும் தம் இயல்பான தடம் தவறி மயங்கிக் குழம்பிவிடுகின்றன (மேகமும் அறுவகைப் பருவமும் மயங்கிடும்). இவ்வாறு உணவு விளைவிக்கும் விளைபுலம் (விளைபுலம்) மண்ணின் இயற்கை ஊட்டச்சத்தும் வளமும் முற்றிலும் அற்று (வளமற) மலடுற்றுப் போனால் (மலடுறின்), பொலிவும் பசுமைக் களையும் இழந்த அந்நிலத்தை விட்டு (களையற), வாழ்வாதாரம் தேடும் மனிதக் குடிகளோடு மருதத்தின் பல்லுயிர்க்குலமும் தொலைவு விலகி அகன்றுவிடும் (குடியொடு உயிர்க்குலம் அகலுமே).",
    englishExplanation:
      "When concrete sprawl (Karsuvar) alongside toxic wastes (Kazhivodu) encroaches upon and squeezes the fertile river plains (Samaveli Nerukka), natural soil anchorage breaks (Parrara), and both green cover (Pasumai) and rich alluvial silt (Vandalum) separate from the land (Piriyum). As Marutham's cool pre-dawn (Vaigarai) loses its restorative chill (Kulirara) while scorching greenhouse-heated air expands (Analvali Viriya), rain-bearing clouds (Megamum) and all six dependable seasons (Aruvagai Paruvamum) fall into unpredictable disarray (Mayangidum). If fertile croplands (Vilaipulam) lose their living soil fertility (Valamara) and turn barren (Maladurin), stripped of all lush radiance (Kalaiyara), agrarian communities (Kudiyodu) and living biodiversity alike depart far away (Uyirkkulam Agalume).",
    greenThinking:
      "Alluvial agricultural plains (Marutham) were built over millennia by rivers laying down nutrient-rich silt beneath cool dawns and predictable six-season cycles. Today, rapid land conversion, industrial dumping, over-extraction, and rising carbon footprints are severing that foundation into ecological Pirithal (Separation). Unplanned concrete sprawl and untreated effluents squeeze open plains (கற்சுவர் கழிவொடு சமவெளி நெருக்க), stripping away green cover and severing fertile alluvial silt from the landscape (பற்றறப் பசுமை வண்டலும் பிரியும்). Urban heat islands and greenhouse-gas emissions erase even pre-dawn cooling (வைகறை குளிரற அனல்வளி விரிய), throwing clouds and all six seasonal windows off rhythm (மேகமும் அறுவகைப் பருவமும் மயங்கிடும்) so rain arrives as destructive deluges or disappears during sowing. Once intensive extraction and pollution strip soil nutrients until croplands turn sterile (விளைபுலம் வளமற மலடுறின்), the final separation follows: rural displacement and biodiversity flight (களையறக் குடியொடு உயிர்க்குலம் அகலுமே). Safeguarding farmland from concrete sprawl, curbing emissions, and restoring organic soil health keeps people, silt, and life rooted together.",
    quoteTamil:
      "கற்சுவரும் கழிவும் சமவெளியை நெருக்கினால் பசுமையும் வண்டலும் பிரிந்து அறுவகைப் பருவமும் மயங்கும்; விளைபுலம் வளமற மலடானால் குடியொடு உயிர்க்குலமும் அகலும்.",
    quoteEng:
      "Let concrete walls and waste squeeze fertile plains, and greenery separates from alluvial silt while all six seasons lose rhythm—once croplands turn barren, both human communities and biodiversity depart.",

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
          "Closes on 'அகலுமே' (Egara Eeru — directly embodying Pirithal as human communities & biodiversity depart far away from barren plains; 100% distinct from all 32 prior endings P-01 through P-32)",
        status: "PASS"
      },
      pureIyarseerFootScan: {
        label: "Pure Iyarseer Foot Scan",
        lines: [
          "L1: கற்சுவர் (கூவிளம்) | கழிவொடு (கருவிளம்) | சமவெளி (கருவிளம்) | நெருக்க (புளிமா)",
          "L2: பற்றறப் (கூவிளம்) | பசுமை (புளிமா) | வண்டலும் (கூவிளம்) | பிரியும் (புளிமா)",
          "L3: வைகறை (கூவிளம்) | குளிரற (கருவிளம்) | அனல்வளி (கருவிளம்) | விரிய (புளிமா)",
          "L4: மேகமும் (கூவிளம்) | அறுவகைப் (கருவிளம்) | பருவமும் (கருவிளம்) | மயங்கிடும் (கருவிளம்)",
          "L5: விளைபுலம் (கருவிளம்) | வளமற (கருவிளம்) | மலடுறின் (கருவிளம்)",
          "L6: களையறக் (கருவிளம்) | குடியொடு (கருவிளம்) | உயிர்க்குலம் (கருவிளம்) | அகலுமே (கருவிளம்)"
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
          "L1-L2: கற்சுவர் / பற்றறப் | L3-L4: வைகறை / மேகமும் | L5-L6: விளைபுலம் / களையறக்",
        status: "PASS (Exact vowel-length & consonant match)"
      },
      alliteration: {
        label: "Alliteration (Monai)",
        detail:
          "L1: கற்சுவர்/கழிவொடு | L2: பற்றறப்/பசுமை/பிரியும் (triple) | L3: வைகறை/விரிய | L4: மேகமும்/மயங்கிடும் | L5: விளைபுலம்/வளமற | L6: களையறக்/குடியொடு",
        status: "PASS (All 6 lines)"
      },
      muthalPorulVerification: {
        label: "Muthal Porul Verification",
        land: "சமவெளி, வண்டல், விளைபுலம் (Alluvial River Plains, Rich Silt & Fertile Agricultural Tracts)",
        season: "அறுவகைப் பருவமும் (All Six Seasons)",
        time: "வைகறை (Pre-Dawn / Early Dawn)",
        behavioralPirithal:
          "Expresses ecological separation & dislocation purely through concrete action (சமவெளி நெருக்க, பசுமை வண்டலும் பிரியும், பருவமும் மயங்கிடும், குடியொடு உயிர்க்குலம் அகலுமே)",
        karupporulExclusion:
          "Marutham's Karupporul elements (மருதம், காஞ்சி, வஞ்சி, தாமரை, குவளை, நாரை, நீர்நாய், அன்னம், எருமை, உழவர், செந்நெல், வெண்ணெல், கரும்பு, ஆறு, கிணறு, பொய்கை) cleanly reserved for P-38",
        status: "PASS"
      }
    }
  },


/* --------------------------------------------------------------------------
     POEM 34 — NEITHAL (SEASHORE & COASTAL REGION · MUTHAL PORUL · PIRITHAL)
     -------------------------------------------------------------------------- */
  {
    /* --- A. [POEM_START] COMPLETE 9-FIELD CLASSIFICATION BLUEPRINT --- */
    poemBlueprint: {
      id: "P-34",
      poemNumber: "பாடல் 34 (Poem 34)",
      uripporul:
        "பிரிதல் (Separation: Loss of Greenery, Soil Degradation, Monsoon Shifts & Biodiversity Drift)",
      porulType: "முதற்பொருள் (Space & Time)",
      tinai: "நெய்தல் (Seashore & Coastal Region)",
      nilam:
        "கடலும் கடல் சார்ந்த இடமும் — ஆழ்கடல், அலைவழி, பெருமணல், கடற்கரை (Deep Ocean, Shifting Wave-Tracks, Vast Sandy Shore & Coastal Belt)",
      perumpozhuthu: "ஆறு பெரும்பொழுதுகளும் — அறுவகைப் பருவமும் (All Six Seasons of the Year)",
      sirupozhuthu: "எற்பாடு — எற்படு பொழுது (Late Afternoon / Sunset — 2:00 PM to 6:00 PM)",
      stamp:
        "P-34 · பிரிதல் (Separation: Loss of Greenery, Soil Degradation, Monsoon Shifts & Biodiversity Drift) · முதற்பொருள் (Space & Time) · நெய்தல் (Seashore & Coastal Region)"
    },

    /* --- B. QUICK-ACCESS ENGINE KEYS --- */
    id: "P-34",
    number: "34",
    poemNumberLabel: "பாடல் 34 (Poem 34)",
    tinaiKey: "neithal",
    tinaiTamil: "நெய்தல்",
    tinaiEng: "Neithal — Seashore & Coastal Region",
    tinaiFull: "நெய்தல் (Seashore & Coastal Region)",
    uripporul:
      "பிரிதல் (Separation: Loss of Greenery, Soil Degradation, Monsoon Shifts & Biodiversity Drift)",
    porul: "முதற்பொருள் (Space & Time)",
    stamp:
      "P-34 · பிரிதல் (Separation: Loss of Greenery, Soil Degradation, Monsoon Shifts & Biodiversity Drift) · முதற்பொருள் (Space & Time) · நெய்தல் (Seashore & Coastal Region)",
    nilam:
      "கடலும் கடல் சார்ந்த இடமும் — ஆழ்கடல், அலைவழி, பெருமணல், கடற்கரை (Deep Ocean, Shifting Wave-Tracks, Vast Sandy Shore & Coastal Belt)",
    perumpozhuthu: "ஆறு பெரும்பொழுதுகளும் — அறுவகைப் பருவமும் (All Six Seasons of the Year)",
    sirupozhuthu: "எற்பாடு — எற்படு பொழுது (Late Afternoon / Sunset — 2:00 PM to 6:00 PM)",

    /* --- C. VISUAL ASSET PATH & CAPTION --- */
    image: "assets/images/intro-p34.jpg",
    imageCaption:
      "நிலம்: கடலும் கடல் சார்ந்த இடமும் (ஆழ்கடல், அலைவழி, பெருமணல், கடற்கரை) · பெரும்பொழுது: ஆறு பெரும்பொழுதுகளும் · சிறுபொழுது: எற்பாடு (2:00 PM – 6:00 PM)",

    /* --- D. [READER_VIEW — வாசகர் பார்வை] --- */
    readerViewLabel: "வாசகர் பார்வை · Reader View",
    lines: [
      "சூழ்வளி கரிமமும் சுடர்மிகச் செறிய",
      "ஆழ்கடல் அலைவழி பெருமணல் அரிக்கும்",
      "வெப்பம் எற்படு பொழுதொடு வளர",
      "தப்பியே அறுவகைப் பருவமும் திரிந்திடும்",
      "கடற்கரை உவர்புகக் கழன்றிடின்",
      "தடமறத் தளிரற உயிரினம் பெயருமே."
    ],
    transliteration: [
      "Sūzhvaḷi karimamum suḍarmigac ceṟiya",
      "Āzhkaḍal alaivazhi perumaṇal arikkum",
      "Veppam eṟpaḍu pozhudhoḍu vaḷara",
      "Thappiyē aṟuvagaip paruvamum thirindhiḍum",
      "Kaḍaṟkarai uvarpugak kazhaṉṟiḍiṉ",
      "Thaḍamaṟat thaḷiraṟa uyiriṉam peyarumē."
    ],
    glossary: [
      {
        word: "சூழ்வளி கரிமமும் சுடர்மிகச் செறிய",
        meaning: "புவியைச் சூழ்ந்துள்ள வளிமண்டலத்தில் கரிமப் பசுமை இல்ல வாயுக்கள் வெப்பம் கூட்டி அடர்ந்து செறிய (As Atmospheric Carbon Emissions Thicken With Rising Heat)"
      },
      {
        word: "ஆழ்கடல் அலைவழி பெருமணல் அரிக்கும்",
        meaning: "சூடேறிய ஆழ்கடலின் நீரோட்டமும் அலைப்பாதையும் பரந்த கடற்கரை மணல்வெளியைக் கரைத்து அரிக்கும் (Deep-Ocean Currents & Wave-Tracks Erode Away the Vast Sandy Shore)"
      },
      {
        word: "வெப்பம் எற்படு பொழுதொடு வளர",
        meaning: "கதிரவன் சாயும் நெய்தலின் எற்பாடுப் பொழுதிலும் குளிர்ச்சி இன்றி வெப்பம் தொடர்ந்து வளர (As Heat Intensifies Across Neithal's Afternoon Sunset Hour)"
      },
      {
        word: "தப்பியே அறுவகைப் பருவமும் திரிந்திடும்",
        meaning: "இயற்கைக் கால அட்டவணையிலிருந்து தப்பி ஆறு பெரும்பொழுதுகளும் தடம் மாறித் திரிந்து போகும் (Slipping Off Schedule, All Six Seasonal Cycles Warp and Shift)"
      },
      {
        word: "கடற்கரை உவர்புகக் கழன்றிடின்",
        meaning: "கடலின் உப்புநீர் நிலத்துள் ஊடுருவிக் கடற்கரை தன் நிலப்பிடிப்பிலிருந்து கழன்று பிரிந்தால் (If the Coastline Peels Away as Saltwater Intrudes Inland)"
      },
      {
        word: "தடமறத் தளிரற உயிரினம் பெயருமே",
        meaning: "கரையின் சுவடும் பசுந்தளிரும் முற்றிலும் அற்று, கடல்சார் உயிரினங்கள் வாழ்விடம் விட்டு இடம்பெயர்ந்து அகலும் (With Shore-Trace and Coastal Greenery Erased, Living Species Are Displaced and Migrate Away)"
      }
    ],
    tamilExplanation:
      "மனிதச் செயல்களால் வெளியேறும் கரிமப் புகைவாயுக்கள் புவியைச் சூழ்ந்திருக்கும் வளிமண்டலத்தில் வெப்பத் தணல் மிகுமாறு அடர்ந்து செறியும்போது (சூழ்வளி கரிமமும் சுடர்மிகச் செறிய), வெப்பமேறிய ஆழ்கடலின் நீரோட்டங்களும் அலைவழிகளும் தம் இயல்பான சமநிலை மாறி, நெய்தல் நிலத்தின் பரந்த பெருமணல் கரையைத் தொடர்ந்து அரித்து எடுத்துச் செல்கின்றன (ஆழ்கடல் அலைவழி பெருமணல் அரிக்கும்). குளிர்ந்த கடற்காற்று வீச வேண்டிய எற்படு பொழுதிலும் வெப்பம் தணியாமல் தொடர்ந்து வளர்ந்துகொண்டே செல்ல (வெப்பம் எற்படு பொழுதொடு வளர), கடற்கரைக்கும் வானுக்கும் இடையிலான தட்பவெப்ப ஒழுங்கு தப்பி, ஆறு பெரும்பொழுதுகளின் பருவமழை மற்றும் காற்றுச் சுழற்சிகள் தம் இயல்பிலிருந்து மாறித் திரிந்து போகின்றன (தப்பியே அறுவகைப் பருவமும் திரிந்திடும்). இவ்வாறு கடற்கரைப் பரப்புக்குள் கடல் உப்புநீர் ஆழமாகப் புகுந்து (உவர்புக), கரையின் மண்வளமும் எல்லைப் பிடிப்பும் கழன்று பிரிந்துபோனால் (கடற்கரை கழன்றிடின்), பழைய கடற்கரையின் சுவடும் அற்று (தடமற), கரையோரப் பசுந்தளிர்களும் அற்றுப்போய் (தளிரற), கடலும் கரையும் சார்ந்து வாழும் உயிரினங்கள் அனைத்தும் தம் வாழிடத்தை விட்டுப் பெயர்ந்து இடம்பெயர நேரிடும் (உயிரினம் பெயருமே).",
    englishExplanation:
      "As human carbon emissions thicken across the surrounding atmosphere with intensifying heat (Soozhvali Karimamum Sudarmigac Seriya), warming deep-ocean currents and wave-tracks steadily erode and strip away Neithal's vast sandy shoreline (Aazhkadal Alaivazhi Perumanal Arikkum). With heat climbing right through the sunset hour (Veppam Erpadu Pozhudhodu Valara) instead of yielding to cool sea breezes, all six dependable seasonal cycles slip off schedule and warp into erratic extremes (Thappiye Aruvagai Paruvamum Thirindhidum). If saltwater intrudes deep inland while the shoreline itself peels away from the land (Kadarkarai Uvarpugak Kazhanridin), erasing both coastal trace (Thadamara) and green coastal shoots (Thalirara), living species across sea and shore are uprooted and forced to migrate away (Uyirinam Peyarume).",
    greenThinking:
      "Along Earth's coastlines, ecological Pirithal (Separation) unfolds as a double detachment: the sea pulling land away, and warming currents driving living species away from historic waters. Trapped greenhouse gases (சூழ்வளி கரிமமும் சுடர்மிகச் செறிய) heat ocean surfaces and alter deep-ocean currents, accelerating shoreline erosion across sandy coastal belts (ஆழ்கடல் அலைவழி பெருமணல் அரிக்கும்). As thermal imbalance lingers even through late afternoon (வெப்பம் எற்படு பொழுதொடு வளர), ocean-driven wind belts and all six monsoon and coastal seasons shift out of their historical rhythm (தப்பியே அறுவகைப் பருவமும் திரிந்திடும்). Simultaneously, rising saline waters seep inland into coastal soils and aquifers (கடற்கரை உவர்புகக் கழன்றிடின்), stripping soil nutrition and severing coastal greenery (தளிரற) while forcing both marine stocks and coastal populations into climate displacement and poleward migration (உயிரினம் பெயருமே). Cutting carbon footprints and halting destructive coastal sand extraction are essential to keep shorelines, greenery, and coastal life anchored in place.",
    quoteTamil:
      "சூழ்வளி கரிமம் செறிந்தால் ஆழ்கடல் பெருமணலை அரித்து அறுவகைப் பருவமும் திரியும்; கடற்கரை உவர்புகக் கழன்றால் தடமறத் தளிரற உயிரினமே பெயரும்.",
    quoteEng:
      "Let atmospheric carbon thicken, and warming seas erode sandy shores while all six seasons warp—once saltwater peels the coastline away, greenery vanishes and living species are displaced.",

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
          "Closes on 'பெயருமே' (Egara Eeru — literally capturing ecological & climate displacement/migration; 100% distinct from all 33 prior endings P-01 through P-33)",
        status: "PASS"
      },
      pureIyarseerFootScan: {
        label: "Pure Iyarseer Foot Scan",
        lines: [
          "L1: சூழ்வளி (கூவிளம்) | கரிமமும் (கருவிளம்) | சுடர்மிகச் (கருவிளம்) | செறிய (புளிமா)",
          "L2: ஆழ்கடல் (கூவிளம்) | அலைவழி (கருவிளம்) | பெருமணல் (கருவிளம்) | அரிக்கும் (புளிமா)",
          "L3: வெப்பம் (தேமா) | எற்படு (கூவிளம்) | பொழுதொடு (கருவிளம்) | வளர (புளிமா)",
          "L4: தப்பியே (கூவிளம்) | அறுவகைப் (கருவிளம்) | பருவமும் (கருவிளம்) | திரிந்திடும் (கருவிளம்)",
          "L5: கடற்கரை (கருவிளம்) | உவர்புகக் (கருவிளம்) | கழன்றிடின் (கருவிளம்)",
          "L6: தடமறத் (கருவிளம்) | தளிரற (கருவிளம்) | உயிரினம் (கருவிளம்) | பெயருமே (கருவிளம்)"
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
          "L1-L2: சூழ்வளி / ஆழ்கடல் | L3-L4: வெப்பம் / தப்பியே | L5-L6: கடற்கரை / தடமறத்",
        status: "PASS (Exact vowel-length & consonant match)"
      },
      alliteration: {
        label: "Alliteration (Monai)",
        detail:
          "L1: சூழ்வளி/சுடர்மிகச்/செறிய (triple) | L2: ஆழ்கடல்/அலைவழி/அரிக்கும் (triple) | L3: வெப்பம்/வளர | L4: தப்பியே/திரிந்திடும் | L5: கடற்கரை/கழன்றிடின் | L6: தடமறத்/தளிரற",
        status: "PASS (All 6 lines)"
      },
      muthalPorulVerification: {
        label: "Muthal Porul Verification",
        land: "ஆழ்கடல், அலைவழி, பெருமணல், கடற்கரை (Deep Ocean, Shifting Wave-Tracks, Vast Sandy Shore & Coastal Belt)",
        season: "அறுவகைப் பருவமும் (All Six Seasons)",
        time: "எற்படு பொழுது (Late Afternoon / Sunset)",
        behavioralPirithal:
          "Expresses ecological separation & displacement purely through concrete action (பெருமணல் அரிக்கும், அறுவகைப் பருவமும் திரிந்திடும், கடற்கரை உவர்புகக் கழன்றிடின், உயிரினம் பெயருமே)",
        karupporulExclusion:
          "Neithal's Karupporul elements (கண்டல், புன்னை, ஞாழல், தாழை, நெய்தல், சுறா, முதலை, நண்டு, அன்றில், குருகு, பரதவர், படகு, வலை, மீன், அளம், கேணி) cleanly reserved for P-39",
        status: "PASS"
      }
    }
  },

  /* --------------------------------------------------------------------------
     POEM 35 — PALAI (ARID DRYLANDS & EXPANDING DESERT · MUTHAL PORUL · PIRITHAL)
     -------------------------------------------------------------------------- */
  {
    /* --- A. [POEM_START] COMPLETE 9-FIELD CLASSIFICATION BLUEPRINT --- */
    poemBlueprint: {
      id: "P-35",
      poemNumber: "பாடல் 35 (Poem 35)",
      uripporul:
        "பிரிதல் (Separation: Loss of Greenery, Soil Degradation, Monsoon Shifts & Extreme Climate Heating)",
      porulType: "முதற்பொருள் (Space & Time)",
      tinai: "பாலை (Arid Drylands & Expanding Desert)",
      nilam:
        "சுரமும் சுரம் சார்ந்த இடமும் — வன்சுரம், சுடுமணல் (Harsh Expanding Desert & Scorching Sands Born When Hills, Forests & Fertile Plains Lose Their Living Balance)",
      perumpozhuthu:
        "இளவேனில், முதுவேனில், பின்பனி — வேனில், பருவப் பின்பனி (Early & Peak Summer and Late-Winter Dew)",
      sirupozhuthu: "நண்பகல் (Midday / High Noon — 10:00 AM to 2:00 PM)",
      stamp:
        "P-35 · பிரிதல் (Separation: Loss of Greenery, Soil Degradation, Monsoon Shifts & Extreme Climate Heating) · முதற்பொருள் (Space & Time) · பாலை (Arid Drylands & Expanding Desert)"
    },

    /* --- B. QUICK-ACCESS ENGINE KEYS --- */
    id: "P-35",
    number: "35",
    poemNumberLabel: "பாடல் 35 (Poem 35)",
    tinaiKey: "palai",
    tinaiTamil: "பாலை",
    tinaiEng: "Palai — Arid Drylands & Expanding Desert",
    tinaiFull: "பாலை (Arid Drylands & Expanding Desert)",
    uripporul:
      "பிரிதல் (Separation: Loss of Greenery, Soil Degradation, Monsoon Shifts & Extreme Climate Heating)",
    porul: "முதற்பொருள் (Space & Time)",
    stamp:
      "P-35 · பிரிதல் (Separation: Loss of Greenery, Soil Degradation, Monsoon Shifts & Extreme Climate Heating) · முதற்பொருள் (Space & Time) · பாலை (Arid Drylands & Expanding Desert)",
    nilam:
      "சுரமும் சுரம் சார்ந்த இடமும் — வன்சுரம், சுடுமணல் (Harsh Expanding Desert & Scorching Sands Born When Hills, Forests & Fertile Plains Lose Their Living Balance)",
    perumpozhuthu:
      "இளவேனில், முதுவேனில், பின்பனி — வேனில், பருவப் பின்பனி (Early & Peak Summer and Late-Winter Dew)",
    sirupozhuthu: "நண்பகல் (Midday / High Noon — 10:00 AM to 2:00 PM)",

    /* --- C. VISUAL ASSET PATH & CAPTION --- */
    image: "assets/images/intro-p35.jpg",
    imageCaption:
      "நிலம்: சுரமும் சுரம் சார்ந்த இடமும் (வன்சுரம், சுடுமணல்) · பெரும்பொழுது: இளவேனில், முதுவேனில், பின்பனி · சிறுபொழுது: நண்பகல் (10:00 AM – 2:00 PM)",

    /* --- D. [READER_VIEW — வாசகர் பார்வை] --- */
    readerViewLabel: "வாசகர் பார்வை · Reader View",
    lines: [
      "குன்றும் காடும் நன்செயும் திரிய",
      "வன்சுரம் வளமற விரைவுற விரிந்திடும்",
      "கனல்மேல் வேனில் நண்பகல் கொதித்திட",
      "புனலறப் பருவப் பின்பனி பிரிந்திடும்",
      "மழையொடு குளிர்நிலை மறைந்திடின்",
      "தழலெழத் தணிவறச் சுடுமணல் தகிக்குமே."
    ],
    transliteration: [
      "Kuṉṟum kāḍum naṉseyum thiriya",
      "Vaṉsuram vaḷamaṟa viraivuṟa virindhiḍum",
      "Kaṉalmēl vēṉil naṇpagal kodhitthiḍa",
      "Puṉalaṟap paruvap piṉpaṉi pirindhiḍum",
      "Mazhaiyoḍu kuḷirnilai maṟaindhiḍiṉ",
      "Thazhalezhat thaṇivaṟac cuḍumaṇal thagikkumē."
    ],
    glossary: [
      {
        word: "குன்றும் காடும் நன்செயும் திரிய",
        meaning: "குறிஞ்சி மலைகளும் முல்லைக் காடுகளும் மருத நன்செய் வயல்களும் தம் இயல்பு மாறித் திரிந்து போக (As Hills [Kurinji], Forests [Mullai] & Fertile Wet Plains [Marutham] Warp Out of Their Living Nature)"
      },
      {
        word: "வன்சுரம் விரைவுற விரிந்திடும்",
        meaning: "கடுமையான பாலைவனப் பரப்பு மண்வளம் அற்று மிக விரைவாக விரிந்து பரவும் (Harsh Desert Expands Rapidly, Stripped of Fertility)"
      },
      {
        word: "கனல்மேல்",
        meaning: "ஏற்கெனவே இருந்த வெப்பத்தின் மேல் மேலும் மேலும் அனல் அடுக்கி ஏற (Heat Piling Upon Scorching Heat — Hotter Than Hotter)"
      },
      {
        word: "வேனில் நண்பகல் கொதித்திட",
        meaning: "இளவேனில்-முதுவேனில் கோடையின் உச்சி நண்பகல் தாங்க இயலாத வெம்மையாய்க் கொதிக்க (As Summer's High Noon Boils Mercilessly)"
      },
      {
        word: "புனலறப் பருவப் பின்பனி பிரிந்திடும்",
        meaning: "நீரூற்றுகளும் ஈரமும் அற்று, பாலைக்குச் சிறு ஆறுதல் தந்த பருவப் பின்பனியும் நிலத்தை விட்டுப் பிரிந்துவிடும் (Stripped of Water, Seasonal Late-Winter Dew Separates and Vanishes)"
      },
      {
        word: "மழையொடு குளிர்நிலை மறைந்திடின்",
        meaning: "பருவமழையோடு பூமியின் இயற்கைக் குளிர்-தட்பவெப்பச் சமநிலையும் மறைந்துபோனால் (If Cooling Climate Balance Disappears Alongside Rainfall)"
      },
      {
        word: "தழலெழத் தணிவறச் சுடுமணல் தகிக்குமே",
        meaning: "நெருப்புத் தழல்போல் வெப்பம் மேலெழ, எவ்விதத் தணிவும் இன்றிச் சுடுமணல் பாலைவனம் மேலும் மேலும் கொடியதாய்த் தகிக்கும் (With Blaze-Like Heat Rising and Zero Relief, Scorching Desert Sand Burns Hotter Still)"
      }
    ],
    tamilExplanation:
      "மனிதனின் கட்டற்ற சுரண்டலும் காடழிப்பும் கரிம உமிழ்வும் இயற்கைச் சமநிலையை உடைப்பதால், குறிஞ்சிக் குன்றுகளும் முல்லைக் காடுகளும் மருத நன்செய் வயல்களும் தம் பசுமையையும் ஈரத்தையும் இழந்து இயல்பு திரிந்து போகின்றன (குன்றும் காடும் நன்செயும் திரிய). அதன் விளைவாக, மண்வளம் முற்றிலும் அற்றுப்போன கொடிய வன்சுரப் பாலைவனம் முன்னெப்போதும் இல்லாத வேகத்தில் நாற்றிசையும் விரிந்து பரவுகிறது (வன்சுரம் வளமற விரைவுற விரிந்திடும்). அந்தப் பாலைவனமும் பழைய இயல்பில் நிற்காமல், வெப்பத்தின் மேல் வெப்பம் அடுக்கி ஏற (கனல்மேல்), கோடை வேனிலின் உச்சி நண்பகல் கொதிக்கும் உலைபோல் தகிக்கிறது (வேனில் நண்பகல் கொதித்திட). நிலத்திலும் காற்றிலும் நீர்மை முற்றிலும் வற்றியதால் (புனலற), வறண்ட காலத்திலும் இரவில் சிறிதேனும் குளிர் தந்து காத்துவந்த பருவப் பின்பனியும் காலநிலையிலிருந்து பிரிந்து விலகிவிடுகிறது (பருவப் பின்பனி பிரிந்திடும்). இவ்வாறு பருவமழையோடு புவியின் இயற்கையான குளிர்நிலையும் தட்பவெப்பச் சமநிலையும் முற்றிலும் மறைந்துபோனால் (மழையொடு குளிர்நிலை மறைந்திடின்), எரியும் நெருப்புத் தழல்போல் வெப்பம் மேலெழ (தழலெழ), இரவும் பகலும் எவ்விதத் தணிவும் இன்றி (தணிவற), சுடுமணல் பாலைவனம் மேலும் மேலும் வெப்பமடைந்து வாழ்வியலையே தகித்துவிடும் (சுடுமணல் தகிக்குமே).",
    englishExplanation:
      "As human extraction, deforestation, and atmospheric carbon break nature's holding web, Kurinji's hills (Kundrum), Mullai's forests (Kaadum), and Marutham's fertile wet plains (Nanseyum) lose their moisture and warp out of their living form (Thiriya). Stripped of soil fertility (Valamara), harsh desert spreads at accelerating speed across once-living landscapes (Vansuram Viraivura Virindhidum). Even the desert itself no longer stays within ancient bounds: heat piles upon scorching heat (Kanalmel) as summer's high noon boils mercilessly (Venil Nanpagal Kodhitthida), and drained of every trace of water (Punalara), the seasonal late-winter dew that once offered gentle night-relief detaches and departs (Paruvap Pinpani Pirindhidum). When cooling climate balance vanishes alongside rainfall (Mazhaiyodu Kulirnilai Maraindhidin), blaze-like heat surges (Thazhalezha) without pause or relief (Thanivara)—and the scorching desert sands burn hotter and hotter still (Sudumanal Thagikkume).",
    greenThinking:
      "Classical Tamil ecological insight warned that Palai is born when Kurinji and Mullai lose their natural order—and today's climate crisis has dragged even fertile Marutham plains into that same transformation (குன்றும் காடும் நன்செயும் திரிய). Through ecological Pirithal (Separation)—separating hills from canopy, forests from monsoon clouds, and farmlands from living topsoil—humanity is accelerating desertification across once-productive regions (வன்சுரம் வளமற விரைவுற விரிந்திடும்). Worse still, global greenhouse-gas accumulation ensures that modern deserts do not merely expand; they superheat (கனல்மேல் வேனில் நண்பகல் கொதித்திட). As moisture and seasonal late-winter dew separate from arid regions (புனலறப் பருவப் பின்பனி பிரிந்திடும்), day-and-night thermal relief disappears (மழையொடு குளிர்நிலை மறைந்திடின்), turning drylands into lethal heat domes where temperatures climb past historical extremes (தழலெழத் தணிவறச் சுடுமணல் தகிக்குமே). Halting land degradation in hills, forests, and farms while slashing global emissions is the only way to keep climate separation from locking the planet into runaway heat.",
    quoteTamil:
      "குன்றும் காடும் நன்செயும் திரிய வன்சுரம் விரைந்து விரியும்; கனல்மேல் வேனில் கொதித்து மழையொடு குளிர்நிலை மறைந்தால், தணிவறச் சுடுமணல் மேலும் தகிக்கும்.",
    quoteEng:
      "When hills, forests, and fertile plains lose their living balance, desert spreads rapidly—and as heat piles upon heat until dew and cooling vanish, scorching sands blaze hotter than ever.",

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
          "Closes on 'தகிக்குமே' (Egara Eeru — evoking superheated desert sands blazing hotter without relief; 100% distinct from all 34 prior endings P-01 through P-34)",
        status: "PASS"
      },
      pureIyarseerFootScan: {
        label: "Pure Iyarseer Foot Scan",
        lines: [
          "L1: குன்றும் (தேமா) | காடும் (தேமா) | நன்செயும் (கூவிளம்) | திரிய (புளிமா)",
          "L2: வன்சுரம் (கூவிளம்) | வளமற (கருவிளம்) | விரைவுற (கருவிளம்) | விரிந்திடும் (கருவிளம்)",
          "L3: கனல்மேல் (புளிமா) | வேனில் (தேமா) | நண்பகல் (கூவிளம்) | கொதித்திட (கருவிளம்)",
          "L4: புனலறப் (கருவிளம்) | பருவப் (புளிமா) | பின்பனி (கூவிளம்) | பிரிந்திடும் (கருவிளம்)",
          "L5: மழையொடு (கருவிளம்) | குளிர்நிலை (கருவிளம்) | மறைந்திடின் (கருவிளம்)",
          "L6: தழலெழத் (கருவிளம்) | தணிவறச் (கருவிளம்) | சுடுமணல் (கருவிளம்) | தகிக்குமே (கருவிளம்)"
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
          "L1-L2: குன்றும் / வன்சுரம் | L3-L4: கனல்மேல் / புனலறப் | L5-L6: மழையொடு / தழலெழத் (Varukka Edugai)",
        status: "PASS (Exact vowel-length & consonant match)"
      },
      alliteration: {
        label: "Alliteration (Monai)",
        detail:
          "L1: குன்றும்/காடும் | L2: வன்சுரம்/வளமற/விரைவுற/விரிந்திடும் (quadruple) | L3: கனல்மேல்/கொதித்திட | L4: புனலறப்/பருவப்/பின்பனி/பிரிந்திடும் (quadruple) | L5: மழையொடு/மறைந்திடின் | L6: தழலெழத்/தணிவறச்/தகிக்குமே (triple)",
        status: "PASS (All 6 lines)"
      },
      muthalPorulVerification: {
        label: "Muthal Porul Verification",
        land: "வன்சுரம், சுடுமணல் born from குன்றும் காடும் நன்செயும் (Harsh Expanding Desert & Scorching Sands)",
        season: "வேனில், பருவப் பின்பனி (Early & Peak Summer and Late-Winter Dew)",
        time: "நண்பகல் (Midday / High Noon)",
        behavioralPirithal:
          "Expresses ecological separation & climate superheating purely through concrete action (குன்றும் காடும் நன்செயும் திரிய, வன்சுரம் விரைவுற விரிந்திடும், பருவப் பின்பனி பிரிந்திடும், சுடுமணல் தகிக்குமே)",
        karupporulExclusion:
          "Palai's Karupporul elements (இலுப்பை, ஓமை, பாலை tree, குரவம், பாதிரி, மராஅம், சுனை, கிணறு, செந்நாய், களிறு, கழுகு, பருந்து, புறா, எயினர், மறவர்) cleanly reserved for P-40",
        status: "PASS"
      }
    }
  },

  /* ==========================================================================
     SECTION 4B — PIRITHAL × KARUPPORUL (P-36 TO P-40)
     ========================================================================== */

  /* --------------------------------------------------------------------------
     POEM 36 — KURINJI (MOUNTAINS · KARUPPORUL · PIRITHAL)
     -------------------------------------------------------------------------- */
  {
    /* --- A. [POEM_START] COMPLETE KARUPPORUL CLASSIFICATION BLUEPRINT --- */
    poemBlueprint: {
      id: "P-36",
      poemNumber: "பாடல் 36 (Poem 36)",
      uripporul:
        "பிரிதல் (Separation: Collapse of Living Elements, Climate Shifts & Fading Greenery)",
      porulType: "கருப்பொருள் (Natural & Cultural Elements)",
      tinai: "குறிஞ்சி (Mountains)",
      deity: "சேயோன் / முருகன் (Seyon / Murugan — Guardian of highland vitality & living mountain canopy)",
      water: "அருவி நீர், சுனை நீர் — மலைச்சுனை (Mountain springs & headwater streams)",
      trees:
        "அகில், வேங்கை, சந்தனம், தேக்கு — தேக்கு, சந்தனம், மலர்வனம் (Teak, Sandalwood, Eaglewood, Kino & Flowering Hill-Forest)",
      flowers: "குறிஞ்சி, காந்தள் (12-Year Kurinji, Glory Lily)",
      fauna:
        "புலி, யானை, கரடி, சிங்கம் — மதகரி (Tusked Bull Elephant, Tiger, Bear, Lion)",
      birds: "மயில், கிளி — மடமயில், இளங்கிளி (Graceful Peacock, Young Parrot)",
      people: "குறவர், குறத்தியர், வெற்பன் — மாந்தர் (Humans & Hill Dwellers)",
      food: "தினை, மலைநெல், தேன் — தினை (Foxtail Millet, Hill Paddy, Wild Honey)",
      stamp:
        "P-36 · பிரிதல் (Separation: Collapse of Living Elements, Climate Shifts & Fading Greenery) · கருப்பொருள் (Natural & Cultural Elements) · குறிஞ்சி (Mountains)"
    },

    /* --- B. QUICK-ACCESS ENGINE KEYS --- */
    id: "P-36",
    number: "36",
    poemNumberLabel: "பாடல் 36 (Poem 36)",
    tinaiKey: "kurinji",
    tinaiTamil: "குறிஞ்சி",
    tinaiEng: "Kurinji — Mountains",
    tinaiFull: "குறிஞ்சி (Mountains)",
    uripporul:
      "பிரிதல் (Separation: Collapse of Living Elements, Climate Shifts & Fading Greenery)",
    porul: "கருப்பொருள் (Natural & Cultural Elements)",
    stamp:
      "P-36 · பிரிதல் (Separation: Collapse of Living Elements, Climate Shifts & Fading Greenery) · கருப்பொருள் (Natural & Cultural Elements) · குறிஞ்சி (Mountains)",

    /* --- C. VISUAL ASSET PATH & CAPTION --- */
    image: "assets/images/intro-p36.jpg",
    imageCaption:
      "கருப்பொருள் · நீர்: மலைச்சுனை · மரம் & பூ: தேக்கு, சந்தனம், மலர்வனம், காந்தள், குறிஞ்சி · விலங்கு & பறவை: மதகரி, மடமயில், இளங்கிளி · மக்கள் & உணவு: மாந்தர், தினை",

    /* --- D. [READER_VIEW — வாசகர் பார்வை] --- */
    readerViewLabel: "வாசகர் பார்வை · Reader View",
    lines: [
      "மாந்தர் தேக்கு சந்தனம் முறிக்க",
      "காந்தளும் குறிஞ்சியும் கனலுறக் குலைந்திடும்",
      "மடமயில் மதகரி மலர்வனம் பிரிந்திட",
      "இடமற இளங்கிளி இனம்கெட விலகிடும்",
      "மலைச்சுனை தினையொடு மடிந்திடின்",
      "நிலைகெட நிறமறப் பசுமை மங்குமே."
    ],
    transliteration: [
      "Māndhar thēkku sandhaṉam muṟikka",
      "Kāndhaḷum kuṟiñjiyum kaṉaluṟak kulaindhiḍum",
      "Maḍamayil madhagari malarvaṉam pirindhiḍa",
      "Iḍamaṟa iḷaṅkiḷi iṉamkeḍa vilagiḍum",
      "Malaiscuṉai thiṉaiyoḍu maḍindhiḍiṉ",
      "Nilaikeḍa niṟamaṟap pasumai maṅgumē."
    ],
    glossary: [
      {
        word: "மாந்தர் தேக்கு சந்தனம் முறிக்க",
        meaning: "மனிதர்கள் குறிஞ்சி மலையின் தேக்கு, சந்தனம், வேங்கை, அகில் முதலிய மரங்களை வெட்டி முறித்துச் சாய்க்க (As Humans Snap and Fell Highland Teak & Sandalwood Trees)"
      },
      {
        word: "கனலுறக் குலைந்திடும்",
        meaning: "காலநிலை வெப்பம் தகிக்கக் காந்தளும் குறிஞ்சிப் பூக்களும் சீர்குலைந்து அழியும் (Collapse Under Intensifying Climate Heat)"
      },
      {
        word: "மடமயில் மதகரி",
        meaning: "குறிஞ்சி மலைக்காட்டின் அழகிய மயில்களும் வலிமை மிக்க யானைகளும் (Graceful Mountain Peacocks & Mighty Tusked Elephants)"
      },
      {
        word: "மலர்வனம் பிரிந்திட",
        meaning: "தம் வாழ்விடமாகிய பூஞ்சோலை மலைக்காட்டை விட்டுப் பிரிந்து செல்ல (Separating From Their Flowering Mountain Forest)"
      },
      {
        word: "இடமற இளங்கிளி இனம்கெட விலகிடும்",
        meaning: "புகலிடம் அற்று இளங்கிளிகள் தம் கூட்டம் சிதைந்து மலைப்பகுதியை விட்டு விலகிப் போகும் (Stripped of Habitat, Young Parrots Pull Away as Their Flocks Dwindle)"
      },
      {
        word: "மலைச்சுனை தினையொடு மடிந்திடின்",
        meaning: "மலைச்சுனை நீரும் மலைச்சரிவுத் தினைப் பயிரும் ஒன்றாக வற்றி மடிந்துபோனால் (If Mountain Springs Perish Alongside Hillside Millet)"
      },
      {
        word: "நிலைகெட நிறமறப் பசுமை மங்குமே",
        meaning: "உயிர்ச்சூழல் சமநிலை சிதைந்து, பச்சை நிறம் முற்றிலும் அற்று, குறிஞ்சியின் பசுமை மங்கி அழியும் (Ecological Stability Collapsing, Stripped of Living Hue, Kurinji's Greenery Fades Away)"
      }
    ],
    tamilExplanation:
      "மனிதர்கள் தம் பேராசைக்காகக் குறிஞ்சி மலையின் அரணாக நிற்கும் தேக்கு, சந்தனம், வேங்கை, அகில் முதலிய பழமரங்களை வெட்டி முறித்துச் சாய்க்கும்போது (மாந்தர் தேக்கு சந்தனம் முறிக்க), நிழலும் நீர்ப்பிடிப்பும் சிதைந்து காலநிலை வெப்பம் கனலுமாறு மாறி (கனலுற), குறிஞ்சியின் அடையாளங்களான காந்தள் மலர்களும் பன்னீராண்டுக் குறிஞ்சிப் பூக்களும் நிலைகுலைந்து அழிகின்றன (காந்தளும் குறிஞ்சியும் குலைந்திடும்). மரமலர்ச் சூழல் சிதைந்ததால், மலைக்காட்டில் உலவிய மடமயில்களும் வலிமை மிக்க மதகரி யானைகளும், புலி, கரடி முதலிய விலங்குகளும் தம் மலர்வனத்தை விட்டுப் பிரிந்து செல்கின்றன (மடமயில் மதகரி மலர்வனம் பிரிந்திட). வாழ்வதற்குரிய இடமும் உணவும் அற்றுப்போனதால் (இடமற), குறிஞ்சியின் இளங்கிளிகளும் வண்டினங்களும் தம் இனம் சிதைந்து குறைய மலைப்பகுதியை விட்டுத் தொலைவு விலகிப் போகின்றன (இளங்கிளி இனம்கெட விலகிடும்). இவ்வாறு மலைச்சுனைகளும் அருவிநீரும் குறவர் விளைவிக்கும் தினைப்புனமும் மலைநெல்லும் ஒன்றாக வற்றி மடிந்துபோனால் (மலைச்சுனை தினையொடு மடிந்திடின்), குறிஞ்சி மலையின் உயிர்ச்சூழல் சமநிலை முற்றிலும் கெட்டு (நிலைகெட), தழைத்த பச்சை நிறமும் உயிர்ப்பும் அற்று (நிறமற), மலைகளைப் போர்த்திய பசுமையே மங்கிப் பிரிந்து மறைந்துவிடும் (பசுமை மங்குமே).",
    englishExplanation:
      "When humans snap and fell Kurinji's anchoring teak (Thekku), sandalwood (Sandhanam), kino, and eaglewood trees (Maandhar Murikka), local climate heat intensifies (Kanalura)—and iconic glory lilies (Kaanthalum) alongside twelve-year Kurinji blooms (Kurinjiyum) unravel and collapse (Kulaindhidum). As graceful peacocks (Madamayil), mighty tusked elephants (Madhagari), tigers, and bears separate from the fractured flowering hill-forest (Malarvanam Pirindhida), young parrots (Ilangkili)—stripped of habitat (Idamara) and shrinking in flock numbers (Inamkeda)—pull away from the highlands (Vilagidum). If mountain springs (Malaisunai) and waterfalls perish alongside hillside foxtail millet (Thinaiyodu Madindhidin), ecological stability breaks down (Nilaikeda)—and stripped of its vibrant living hue (Niramara), the greenery of Kurinji fades away (Pasumai Mangume).",
    greenThinking:
      "A mountain's greenery is not paint on rock—it is a fragile, living alliance among trees, flowers, springs, birds, mammals, and people. When human-induced logging, hill-clearing, commercial plantations, and warming emissions break native timber and canopy trees (மாந்தர் தேக்கு சந்தனம் முறிக்க), highland microclimates heat up rapidly (கனலுற), disrupting the precise thermal and moisture cues that trigger Kaanthal and twelve-year Neelakurinji flowering cycles (காந்தளும் குறிஞ்சியும் குலைந்திடும்). Once canopy cover and native flora fracture, the chain of ecological Pirithal (Separation) cascades across every Karupporul layer: elephants, peacocks, tigers, and bears lose shelter and separate from hill forests (மடமயில் மதகரி மலர்வனம் பிரிந்திட), endemic hill birds like parrots shrink in population and abandon degraded ranges (இடமற இளங்கிளி இனம்கெட விலகிடும்), and headwater springs collapse alongside traditional hill crops (மலைச்சுனை தினையொடு மடிந்திடின்). Without those living elements holding moisture and cycling nutrients together, Kurinji loses its ecological balance and its lush green mantle steadily fades into bare, warming slopes (நிலைகெட நிறமறப் பசுமை மங்குமே).",
    quoteTamil:
      "மாந்தர் தேக்கும் சந்தனமும் முறிக்கக் காந்தளும் குறிஞ்சியும் கனலுறக் குலையும்; மயிலொடு களிறும் கிளியும் பிரிந்து மலைச்சுனையும் தினையும் மடிந்தால், குறிஞ்சியின் பசுமையே மங்கும்.",
    quoteEng:
      "Fell highland teak and sandalwood, and warming heat collapses native blooms while peacocks, elephants, and parrots depart—let mountain springs and millet perish, and Kurinji's greenery fades away.",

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
          "Closes on 'மங்குமே' (Egara Eeru — directly capturing Kurinji's lush greenery fading away; 100% distinct from all 35 prior endings P-01 through P-35)",
        status: "PASS"
      },
      pureIyarseerFootScan: {
        label: "Pure Iyarseer Foot Scan",
        lines: [
          "L1: மாந்தர் (தேமா) | தேக்கு (தேமா) | சந்தனம் (கூவிளம்) | முறிக்க (புளிமா)",
          "L2: காந்தளும் (கூவிளம்) | குறிஞ்சியும் (கருவிளம்) | கனலுறக் (கருவிளம்) | குலைந்திடும் (கருவிளம்)",
          "L3: மடமயில் (கருவிளம்) | மதகரி (கருவிளம்) | மலர்வனம் (கருவிளம்) | பிரிந்திட (கருவிளம்)",
          "L4: இடமற (கருவிளம்) | இளங்கிளி (கருவிளம்) | இனம்கெட (கருவிளம்) | விலகிடும் (கருவிளம்)",
          "L5: மலைச்சுனை (கருவிளம்) | தினையொடு (கருவிளம்) | மடிந்திடின் (கருவிளம்)",
          "L6: நிலைகெட (கருவிளம்) | நிறமறப் (கருவிளம்) | பசுமை (புளிமா) | மங்குமே (கூவிளம்)"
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
          "L1-L2: மாந்தர் / காந்தளும் | L3-L4: மடமயில் / இடமற | L5-L6: மலைச்சுனை / நிலைகெட",
        status: "PASS (Exact vowel-length & consonant match)"
      },
      alliteration: {
        label: "Alliteration (Monai)",
        detail:
          "L1: மாந்தர்/முறிக்க | L2: காந்தளும்/குறிஞ்சியும்/கனலுறக்/குலைந்திடும் (quadruple) | L3: மடமயில்/மதகரி/மலர்வனம் (triple) | L4: இடமற/இளங்கிளி/இனம்கெட (triple) | L5: மலைச்சுனை/மடிந்திடின் | L6: நிலைகெட/நிறமறப்",
        status: "PASS (All 6 lines)"
      },
      karupporulVerification: {
        label: "Karupporul Verification",
        waterAndFlora: "மலைச்சுனை, தேக்கு, சந்தனம், மலர்வனம், காந்தள், குறிஞ்சி",
        faunaAndBirds: "மடமயில், மதகரி, இளங்கிளி",
        peopleAndFood: "மாந்தர், தினை",
        behavioralPirithal:
          "Expresses collapse of natural elements & fading greenery purely through concrete action (தேக்கு சந்தனம் முறிக்க, கனலுறக் குலைந்திடும், மலர்வனம் பிரிந்திட, இளங்கிளி விலகிடும், பசுமை மங்குமே)",
        muthalPorulExclusion:
          "Kurinji's space/time markers (யாமம், கூதிர், முன்பனி) cleanly reserved for P-01, P-11, P-21 & P-31",
        status: "PASS"
      }
    }
  },


/* --------------------------------------------------------------------------
     POEM 37 — MULLAI (FORESTS & PASTORAL LANDS · KARUPPORUL · PIRITHAL)
     -------------------------------------------------------------------------- */
  {
    /* --- A. [POEM_START] COMPLETE KARUPPORUL CLASSIFICATION BLUEPRINT --- */
    poemBlueprint: {
      id: "P-37",
      poemNumber: "பாடல் 37 (Poem 37)",
      uripporul:
        "பிரிதல் (Separation: Collapse of Woodland Elements, Habitat Drift & Pastoral Dispersion)",
      porulType: "கருப்பொருள் (Natural & Cultural Elements)",
      tinai: "முல்லை (Forests & Pastoral Lands)",
      deity: "மாயோன் / திருமால் (Maayon / Thirumal — Guardian of woodland life & pastoral continuity)",
      water: "காட்டாறு — கான்புனல் (Jungle streams & woodland rivulets)",
      trees: "காயா, கொன்றை, குருந்தம் (Ironwood, Golden Shower, Wild Lime)",
      flowers: "தோன்றி, முல்லை, பிடவம் (Crimson Lily, Wild Jasmine, Pidavam)",
      fauna:
        "மான், முயல், புலி, ஆனிரை — மான்மயில், பல்லுயிர் (Deer, Hare, Tiger, Cattle Herds & Woodland Biodiversity)",
      birds: "மயில், காட்டுக்கோழி — மான்மயில் (Peacock, Jungle Fowl)",
      people: "ஆயர், ஆய்ச்சியர், இடையர் — தொழுவும், பாடியும் (Pastoral Cattle-Folds & Woodland Hamlets)",
      food: "வரகு, சாமை, பால் — புல்வெளி (Grazing Pastures, Kodo Millet, Little Millet, Pure Milk)",
      stamp:
        "P-37 · பிரிதல் (Separation: Collapse of Woodland Elements, Habitat Drift & Pastoral Dispersion) · கருப்பொருள் (Natural & Cultural Elements) · முல்லை (Forests & Pastoral Lands)"
    },

    /* --- B. QUICK-ACCESS ENGINE KEYS --- */
    id: "P-37",
    number: "37",
    poemNumberLabel: "பாடல் 37 (Poem 37)",
    tinaiKey: "mullai",
    tinaiTamil: "முல்லை",
    tinaiEng: "Mullai — Forests & Pastoral Lands",
    tinaiFull: "முல்லை (Forests & Pastoral Lands)",
    uripporul:
      "பிரிதல் (Separation: Collapse of Woodland Elements, Habitat Drift & Pastoral Dispersion)",
    porul: "கருப்பொருள் (Natural & Cultural Elements)",
    stamp:
      "P-37 · பிரிதல் (Separation: Collapse of Woodland Elements, Habitat Drift & Pastoral Dispersion) · கருப்பொருள் (Natural & Cultural Elements) · முல்லை (Forests & Pastoral Lands)",

    /* --- C. VISUAL ASSET PATH & CAPTION --- */
    image: "assets/images/intro-p37.jpg",
    imageCaption:
      "கருப்பொருள் · நீர்: கான்புனல் · மரம் & பூ: காயா, கொன்றை, குருந்தம், தோன்றி, முல்லை · விலங்கு & பறவை: மான்மயில், பல்லுயிர் · மக்கள் & உணவு: புல்வெளி, தொழுவும், பாடியும்",

    /* --- D. [READER_VIEW — வாசகர் பார்வை] --- */
    readerViewLabel: "வாசகர் பார்வை · Reader View",
    lines: [
      "காயா கொன்றை கோடரி சரிக்க",
      "ஓயா வெம்வளி குருந்தமும் உலரும்",
      "தோன்றி முல்லை தீயவே உதிர",
      "கான்புனல் குறைய மான்மயில் ஒதுங்கும்",
      "புல்வெளி பசுமை நீங்கின்",
      "பல்லுயிர் தொழுவும் பாடியும் கலையுமே."
    ],
    transliteration: [
      "Kāyā koṉṟai kōḍari sarikka",
      "Ōyā vemvaḷi kurundhamum ularum",
      "Thōṉṟi mullai thīyavē udhira",
      "Kāṉpuṉal kuṟaiya māṉmayil odhuṅgum",
      "Pulveḷi pasumai nīṅgiṉ",
      "Palluyir thozhuvum pāḍiyum kalaiyumē."
    ],
    glossary: [
      {
        word: "காயா கொன்றை கோடரி சரிக்க",
        meaning: "முல்லைக் காட்டின் காயா மற்றும் கொன்றை மரங்களைக் கோடரிகள் வெட்டிச் சாய்க்க (As Axes Fell Mullai's Ironwood & Golden Shower Trees)"
      },
      {
        word: "ஓயா வெம்வளி",
        meaning: "கரிம வெப்பத்தால் ஓயாமல் வீசும் அனல்காற்று (Ceaseless Carbon-Heated Scorching Air)"
      },
      {
        word: "குருந்தமும் உலரும்",
        meaning: "வறட்சி தாங்கும் காட்டு எலுமிச்சை மரமும் ஈரமிழந்து உலர்ந்து போகும் (Even Hardy Wild-Lime Groves Wither Dry)"
      },
      {
        word: "தோன்றி முல்லை தீயவே உதிர",
        meaning: "தோன்றி மலர்களும் முல்லைக் கொடிகளும் வெப்பத்தில் கருகித் தீய்ந்து உதிர (As Crimson Lilies & Wild Jasmine Scorch and Shed Away)"
      },
      {
        word: "கான்புனல் குறைய",
        meaning: "காட்டாற்று நீரோடை சுருங்கி வற்றிட (As the Jungle Stream Dwindles)"
      },
      {
        word: "மான்மயில் ஒதுங்கும்",
        meaning: "காட்டு மான்களும் மயில்களும் வாழ்விடத்தை விட்டு விலகி ஒதுங்கும் (Deer and Peacocks Withdraw and Retreat Away)"
      },
      {
        word: "புல்வெளி பசுமை நீங்கின்",
        meaning: "மேய்ச்சல் புல்வெளிகளின் பசுமை நிலத்தை விட்டு நீங்கிப் பிரிந்தால் (If Greenery Departs From the Grazing Pastures)"
      },
      {
        word: "தொழுவும் பாடியும் கலையுமே",
        meaning: "பல்லுயிர் வாழ்வோடு ஆயர் தொழுவங்களும் முல்லைப் பாடி ஊர்களும் சிதறிக் கலைந்து போகும் (Biodiversity, Cattle-Folds & Pastoral Hamlets Scatter and Disperse Apart)"
      }
    ],
    tamilExplanation:
      "முல்லைக் காட்டின் உயிர் அரணாக நிற்கும் காயா மற்றும் கொன்றை மரங்களைக் கோடரிகள் தொடர்ந்து வெட்டிச் சாய்க்கும்போது (காயா கொன்றை கோடரி சரிக்க), காடழிப்பாலும் கரிம உமிழ்வாலும் ஓயாமல் வீசும் வெப்ப அனல்காற்றில் (ஓயா வெம்வளி) குருந்த மரங்களும் ஈரமிழந்து உலர்ந்து போகின்றன (குருந்தமும் உலரும்). இதனால் முல்லைக்குப் பொலிவும் மணமும் தரும் தோன்றி மலர்களும் முல்லைப் பூக்களும் பிடவமும் வெப்பத்தால் தீய்ந்து வாடி உதிர (தோன்றி முல்லை தீயவே உதிர), நிழலிழந்த காட்டாறான கான்புனல் நீர் சுருங்கி வற்ற (கான்புனல் குறைய), அக்காட்டை நம்பி வாழ்ந்த மான்களும் மயில்களும் முயல்களும் காட்டுக்கோழிகளும் வாழ்வாதாரமின்றித் தம் வாழிடத்தை விட்டு ஒதுங்கி விலகுகின்றன (மான்மயில் ஒதுங்கும்). இவ்வாறு ஆனிரை மேயும் புல்வெளிகளிலிருந்து பசுமை முற்றிலும் நீங்கிப் பிரிந்துபோனால் (புல்வெளி பசுமை நீங்கின்), முல்லைக் காட்டின் பல்லுயிர்ப் பிணைப்போடு ஆயர்-இடையர் வளர்க்கும் ஆனிரைத் தொழுவங்களும் வரகு, சாமை, பால்வளம் தரும் பாடி ஊர்களும் தம் ஒற்றுமை சிதைந்து கலைந்துவிடும் (பல்லுயிர் தொழுவும் பாடியும் கலையுமே).",
    englishExplanation:
      "When logging axes topple Mullai's ironwood (Kaayaa) and golden shower (Kondrai) trees (Kodari Sarikka), ceaseless scorching air (Oyaa Vemvali) withers even hardy wild-lime groves dry (Kurundhamum Ularum). As crimson lilies (Thondri) and wild jasmine (Mullai) scorch and drop their blooms (Theeyave Udhira), and woodland streams dwindle (Kaanpunal Kuraiya), deer and peacocks (Maanmayil) withdraw and retreat from their shrinking refuge (Odhungum). If green cover departs from the grazing pastures (Pulveli Pasumai Neengin), woodland biodiversity (Palluyir), cattle-folds (Thozhuvum), and entire pastoral hamlets (Paadiyum) break apart and disperse (Kalaiyume).",
    greenThinking:
      "Woodland and pastoral ecosystems (Mullai) hold together like a braided rope—trees, wildflowers, jungle streams, herbivores, birds, grazing meadows, and pastoral communities all anchoring one another. When deforestation, habitat clearing, and rising greenhouse heat cut the first strands (காயா கொன்றை கோடரி சரிக்க / ஓயா வெம்வளி குருந்தமும் உலரும்), ecological Pirithal (Separation) spreads across every living element. Scorched native flowers drop without setting seed or feeding pollinators (தோன்றி முல்லை தீயவே உதிர); shrinking jungle streams push deer, hares, and peacocks out of degraded corridors (கான்புனல் குறைய மான்மயில் ஒதுங்கும்); and once green cover detaches from open grazing pastures (புல்வெளி பசுமை நீங்கின்), the collapse hits human heritage directly—forcing pastoral cattle-folds and entire traditional hamlets to scatter in rural displacement (பல்லுயிர் தொழுவும் பாடியும் கலையுமே). Protecting native woodland trees, keeping forest streams flowing, and defending pastoral grasslands from conversion and heat stress keeps both wildlife and rural communities rooted together.",
    quoteTamil:
      "காயாவும் கொன்றையும் கோடரி சரிக்க ஓயா வெம்வளியில் குருந்தமும் முல்லையும் உதிரும்; புல்வெளி பசுமை நீங்கினால் பல்லுயிரொடு தொழுவும் பாடியும் கலையும்.",
    quoteEng:
      "Fell ironwood and golden shower beneath ceaseless heat, and wild jasmine drops while streams shrink and deer retreat—once greenery leaves the pastures, biodiversity, cattle-folds, and pastoral hamlets disperse.",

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
          "Closes on 'கலையுமே' (Egara Eeru — evoking wildlife, herds, and pastoral communities dispersing apart; 100% distinct from all 36 prior endings P-01 through P-36)",
        status: "PASS"
      },
      pureIyarseerFootScan: {
        label: "Pure Iyarseer Foot Scan",
        lines: [
          "L1: காயா (தேமா) | கொன்றை (தேமா) | கோடரி (கூவிளம்) | சரிக்க (புளிமா)",
          "L2: ஓயா (தேமா) | வெம்வளி (கூவிளம்) | குருந்தமும் (கருவிளம்) | உலரும் (புளிமா)",
          "L3: தோன்றி (தேமா) | முல்லை (தேமா) | தீயவே (கூவிளம்) | உதிர (புளிமா)",
          "L4: கான்புனல் (கூவிளம்) | குறைய (புளிமா) | மான்மயில் (கூவிளம்) | ஒதுங்கும் (புளிமா)",
          "L5: புல்வெளி (கூவிளம்) | பசுமை (புளிமா) | நீங்கின் (தேமா)",
          "L6: பல்லுயிர் (கூவிளம்) | தொழுவும் (புளிமா) | பாடியும் (கூவிளம்) | கலையுமே (கருவிளம்)"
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
          "L1-L2: காயா / ஓயா | L3-L4: தோன்றி / கான்புனல் | L5-L6: புல்வெளி / பல்லுயிர்",
        status: "PASS (Exact vowel-length & consonant match)"
      },
      alliteration: {
        label: "Alliteration (Monai)",
        detail:
          "L1: காயா/கொன்றை/கோடரி (triple) | L2: ஓயா/உலரும் | L3: தோன்றி/தீயவே | L4: கான்புனல்/குறைய | L5: புல்வெளி/பசுமை | L6: பல்லுயிர்/பாடியும்",
        status: "PASS (All 6 lines)"
      },
      karupporulVerification: {
        label: "Karupporul Verification",
        waterAndFlora: "கான்புனல், காயா, கொன்றை, குருந்தம், தோன்றி, முல்லை",
        faunaAndBirds: "மான்மயில், பல்லுயிர்",
        peopleAndFood: "புல்வெளி, தொழுவும், பாடியும்",
        behavioralPirithal:
          "Expresses collapse of woodland elements & pastoral dispersion purely through concrete action (கோடரி சரிக்க, குருந்தமும் உலரும், தீயவே உதிர, மான்மயில் ஒதுங்கும், புல்வெளி பசுமை நீங்கின், தொழுவும் பாடியும் கலையுமே)",
        muthalPorulExclusion:
          "Mullai's space/time markers (கார் காலம், கார்முகில், மாலை, செம்புலம், புரவெலாம்) cleanly reserved for P-02, P-12, P-22 & P-32",
        status: "PASS"
      }
    }
  },

  /* --------------------------------------------------------------------------
     POEM 38 — MARUTHAM (FERTILE AGRICULTURAL PLAINS · KARUPPORUL · PIRITHAL)
     -------------------------------------------------------------------------- */
  {
    /* --- A. [POEM_START] COMPLETE KARUPPORUL CLASSIFICATION BLUEPRINT --- */
    poemBlueprint: {
      id: "P-38",
      poemNumber: "பாடல் 38 (Poem 38)",
      uripporul:
        "பிரிதல் (Separation: Collapse of Agrarian Elements, Wetland Flight & Farmer Displacement)",
      porulType: "கருப்பொருள் (Natural & Cultural Elements)",
      tinai: "மருதம் (Fertile Agricultural Plains)",
      deity: "வேந்தன் / இந்திரன் (Venthan / Indiran — Guardian of rains, irrigation harmony & agrarian life)",
      water: "ஆறு, பொய்கை, ஏரி, மடை — நதியினில், ஏரி, மடையற (Rivers, irrigation lakes/tanks & field sluices)",
      trees: "வஞ்சி, காஞ்சி, மருதம் (Willow, River Portia, Arjuna)",
      flowers: "குவளை, தாமரை (Blue Water Lily, Lotus)",
      fauna: "எருமை, நீர்நாய் (Water Buffalo, River Otter)",
      birds: "அன்னம், நாரை, நீர்க்கோழி (Swan, Stork, Waterfowl)",
      people: "உழவர், உழத்தியர் — உழவரும் (Farmers)",
      food:
        "கரும்பு, செந்நெல், வெண்ணெல் — கரும்பும், செந்நெல், பயிர்வளம் (Sugarcane, Native Red Paddy & Crop Abundance)",
      stamp:
        "P-38 · பிரிதல் (Separation: Collapse of Agrarian Elements, Wetland Flight & Farmer Displacement) · கருப்பொருள் (Natural & Cultural Elements) · மருதம் (Fertile Agricultural Plains)"
    },

    /* --- B. QUICK-ACCESS ENGINE KEYS --- */
    id: "P-38",
    number: "38",
    poemNumberLabel: "பாடல் 38 (Poem 38)",
    tinaiKey: "marutham",
    tinaiTamil: "மருதம்",
    tinaiEng: "Marutham — Fertile Agricultural Plains",
    tinaiFull: "மருதம் (Fertile Agricultural Plains)",
    uripporul:
      "பிரிதல் (Separation: Collapse of Agrarian Elements, Wetland Flight & Farmer Displacement)",
    porul: "கருப்பொருள் (Natural & Cultural Elements)",
    stamp:
      "P-38 · பிரிதல் (Separation: Collapse of Agrarian Elements, Wetland Flight & Farmer Displacement) · கருப்பொருள் (Natural & Cultural Elements) · மருதம் (Fertile Agricultural Plains)",

    /* --- C. VISUAL ASSET PATH & CAPTION --- */
    image: "assets/images/intro-p38.jpg",
    imageCaption:
      "கருப்பொருள் · நீர்: நதியினில், ஏரி, மடையற · மரம் & பூ: வஞ்சி, காஞ்சி, குவளை · விலங்கு & பறவை: எருமை, அன்னம் · மக்கள் & உணவு: உழவரும், கரும்பும், செந்நெல், பயிர்வளம்",

    /* --- D. [READER_VIEW — வாசகர் பார்வை] --- */
    readerViewLabel: "வாசகர் பார்வை · Reader View",
    lines: [
      "வஞ்சி காஞ்சி வேரற விலக்க",
      "நஞ்சுற நதியினில் குவளை நீங்கிடும்",
      "கரும்பும் செந்நெல் ஈரறக் கருகிட",
      "எருமை ஏரி அன்னமும் ஒதுங்கிடும்",
      "பயிர்வளம் மடையறப் பிரிந்திடின்",
      "உயிரற உழவரும் உறைநிலம் துறப்பரே."
    ],
    transliteration: [
      "Vañji kāñji vēraṟa vilakka",
      "Nañjuṟa nadhiyiṉil kuvaḷai nīṅgiḍum",
      "Karumpum sennel īraṟak karugiḍa",
      "Erumai ēri aṉṉamum odhuṅgiḍum",
      "Payirvaḷam maḍaiyaṟap pirindhiḍiṉ",
      "Uyiraṟa uzhavarum uṟainilam thuṟapparē."
    ],
    glossary: [
      {
        word: "வஞ்சி காஞ்சி வேரற விலக்க",
        meaning: "ஆற்றங்கரை அரணான வஞ்சி மற்றும் காஞ்சி மரங்களை வேரோடு பிடுங்கி அகற்ற (Clearing Riverside Vanchi & Kanchi Trees Down to Their Roots)"
      },
      {
        word: "நஞ்சுற நதியினில் குவளை நீங்கிடும்",
        meaning: "வேதி-தொழிற்சாலைக் கழிவுகளால் நதிநீர் நஞ்சாக, குவளை மலர்களும் தாமரையும் நீரை விட்டு நீங்கி மறையும் (As River Water Turns Poisoned, Blue Water Lilies Vanish From the Stream)"
      },
      {
        word: "கரும்பும் செந்நெல் ஈரறக் கருகிட",
        meaning: "மண்ணின் ஈரப்பதம் வற்றக் கரும்புத் தோட்டங்களும் மரபுச் செந்நெல் பயிர்களும் கருகி வாட (As Sugarcane & Native Red Paddy Scorch Dry, Stripped of Moisture)"
      },
      {
        word: "எருமை ஏரி அன்னமும் ஒதுங்கிடும்",
        meaning: "மருதத்தின் எருமைகளும் ஏரி வாழ் அன்னப் பறவைகளும் நீர்நிலைகளை விட்டு விலகி ஒதுங்கும் (Water Buffaloes & Lake-Dwelling Swans Withdraw and Retreat Away)"
      },
      {
        word: "பயிர்வளம் மடையறப் பிரிந்திடின்",
        meaning: "பாசன மடைகள் வற்றிப் பயிர்விளைச்சல் வளம் நிலத்தை விட்டுப் பிரிந்து போனால் (If Crop Abundance Detaches as Irrigation Sluices Run Dry)"
      },
      {
        word: "உயிரற உழவரும் உறைநிலம் துறப்பரே",
        meaning: "மண்ணின் உயிர்ச்சத்து அற்றுப்போக, உழவர்களே தம் மூதாதையர் உறைநிலத்தை விட்டுத் துறந்து இடம்பெயர்வார்கள் (Stripped of Living Soil Vitality, Farmers Themselves Forsake Their Ancestral Homeland)"
      }
    ],
    tamilExplanation:
      "ஆற்றங்கரைகளையும் பாசனக் கரைகளையும் காத்துவந்த வஞ்சி, காஞ்சி, மருதம் முதலிய மரங்களை மனித ஆக்கிரமிப்புகள் வேரோடு பிடுங்கி விலக்கும்போது (வஞ்சி காஞ்சி வேரற விலக்க), தொழிற்சாலைக் கழிவுகளும் அளவற்ற வேதி நஞ்சுகளும் கலந்து நதிநீர் நஞ்சுற்றுப் போவதால், அந்நதியிலும் பொய்கையிலும் மலர்ந்த குவளை மற்றும் தாமரை மலர்கள் நீரை விட்டு நீங்கி மறைகின்றன (நஞ்சுற நதியினில் குவளை நீங்கிடும்). பருவமழை மாற்றமும் நீர்ப்பற்றாக்குறையும் சேர்ந்து நிலத்தின் ஈரப்பசையை வற்றச்செய்ய, மருதத்தின் அடையாளங்களான கரும்பும் மரபுச் செந்நெல் பயிரும் கருகிப் போகின்றன (கரும்பும் செந்நெல் ஈரறக் கருகிட). நீர்நிலைகளும் தீவனமும் சுருங்கியதால், உழவுக்குத் துணைநின்ற எருமைகளும் ஏரிகளில் உலவிய அன்னம், நாரை முதலிய நீர்ப்பறவைகளும் வாழ்விடமிழந்து ஒதுங்கி விலகுகின்றன (எருமை ஏரி அன்னமும் ஒதுங்கிடும்). இவ்வாறு ஏரி-ஆற்றுப் பாசன மடைகள் வற்றிப் பயிர்வளம் நிலத்தை விட்டுப் பிரிந்துபோனால் (பயிர்வளம் மடையறப் பிரிந்திடின்), மண்ணின் உயிர்த்தன்மையும் ஊட்டச்சத்தும் முற்றிலும் அற்றுப்போய் (உயிரற), தலைமுறை தலைமுறையாக அம்மண்ணை நம்பி வாழ்ந்த உழவர்களே வாழ வழியின்றித் தம் உறைநிலத்தைத் துறந்து நகரங்களை நோக்கி இடம்பெயர நேரிடும் (உழவரும் உறைநிலம் துறப்பரே).",
    englishExplanation:
      "When encroachment clears riverside Vanchi and Kanchi trees down to their roots (Vanchi Kanchi Verara Vilakka), agrochemical runoff and effluents turn river water toxic (Nanjura Nadhiyinil)—and native blue water-lilies (Kuvalai) vanish from the streams (Neengidum). Stripped of soil moisture (Eerara), sugarcane groves (Karumpum) and heritage red paddy (Sennel) scorch dry (Karugida), driving water buffaloes (Erumai) and lake-dwelling swans (Eri Annamum) to withdraw from degraded wetlands (Odhungidum). If crop abundance separates from the fields as irrigation sluices run dry (Payirvalam Madaiyarap Pirindhidin), stripped of living soil vitality (Uyirara), farmers themselves are forced to forsake their ancestral homeland (Uzhavarum Urainilam Thurappare).",
    greenThinking:
      "In Marutham, ecological Pirithal (Separation) culminates in one of our era's deepest human tragedies: agrarian displacement and the abandonment of living farmland. Clearing riparian Vanchi and Kanchi trees destabilizes riverbanks and strips natural shade (வஞ்சி காஞ்சி வேரற விலக்க), while chemical fertilizers, pesticides, and industrial effluents poison rivers and wipe out aquatic bio-indicators like Kuvalai lilies (நஞ்சுற நதியினில் குவளை நீங்கிடும்). As monsoon shifts, over-extraction, and heat strip moisture from paddy soils, heritage crops like Sennel and sugarcane wither (கரும்பும் செந்நெல் ஈரறக் கருகிட), pushing wetland birds, swans, and domestic buffaloes away from shrinking village lakes (எருமை ஏரி அன்னமும் ஒதுங்கிடும்). Once irrigation sluices fail and soil loses its microbial life, the bond between farmer and field finally snaps (பயிர்வளம் மடையறப் பிரிந்திடின்)—leaving villages hollowed out as agrarian families migrate into urban margins (உயிரற உழவரும் உறைநிலம் துறப்பரே). Reviving village tanks, keeping rivers free of chemical waste, and rebuilding living organic soils are what keep farmers, crops, and wetlands united.",
    quoteTamil:
      "வஞ்சியும் காஞ்சியும் விலக்கி நதியை நஞ்சாக்கினால் குவளையும் கரும்பும் செந்நெல்லும் கருகும்; மடையறப் பயிர்வளம் பிரிந்தால் உயிரற உழவரும் உறைநிலம் துறப்பர்.",
    quoteEng:
      "Uproot riverside trees and poison the streams, and lilies vanish while sugarcane and red paddy scorch—once irrigation fails and soil loses life, farmers themselves forsake their ancestral land.",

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
          "Closes on 'துறப்பரே' (Egara Eeru — grammatically pure Uyartinai plural matching உழவரும், evoking farmers forsaking ancestral fields; 100% distinct from all 37 prior endings P-01 through P-37)",
        status: "PASS"
      },
      pureIyarseerFootScan: {
        label: "Pure Iyarseer Foot Scan",
        lines: [
          "L1: வஞ்சி (தேமா) | காஞ்சி (தேமா) | வேரற (கூவிளம்) | விலக்க (புளிமா)",
          "L2: நஞ்சுற (கூவிளம்) | நதியினில் (கருவிளம்) | குவளை (புளிமா) | நீங்கிடும் (கூவிளம்)",
          "L3: கரும்பும் (புளிமா) | செந்நெல் (தேமா) | ஈரறக் (கூவிளம்) | கருகிட (கருவிளம்)",
          "L4: எருமை (புளிமா) | ஏரி (தேமா) | அன்னமும் (கூவிளம்) | ஒதுங்கிடும் (கருவிளம்)",
          "L5: பயிர்வளம் (கருவிளம்) | மடையறப் (கருவிளம்) | பிரிந்திடின் (கருவிளம்)",
          "L6: உயிரற (கருவிளம்) | உழவரும் (கருவிளம்) | உறைநிலம் (கருவிளம்) | துறப்பரே (கருவிளம்)"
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
          "L1-L2: வஞ்சி / நஞ்சுற (plus internal rhyme வஞ்சி காஞ்சி) | L3-L4: கரும்பும் / எருமை | L5-L6: பயிர்வளம் / உயிரற",
        status: "PASS (Exact vowel-length & consonant match)"
      },
      alliteration: {
        label: "Alliteration (Monai)",
        detail:
          "L1: வஞ்சி/வேரற/விலக்க (triple) | L2: நஞ்சுற/நதியினில்/நீங்கிடும் (triple) | L3: கரும்பும்/கருகிட | L4: எருமை/ஏரி | L5: பயிர்வளம்/பிரிந்திடின் | L6: உயிரற/உழவரும்/உறைநிலம் (triple)",
        status: "PASS (All 6 lines)"
      },
      karupporulVerification: {
        label: "Karupporul Verification",
        waterAndFlora: "நதியினில், ஏரி, மடையற, வஞ்சி, காஞ்சி, குவளை",
        faunaAndBirds: "எருமை, அன்னம்",
        peopleAndFood: "உழவரும், கரும்பும், செந்நெல், பயிர்வளம்",
        behavioralPirithal:
          "Expresses agrarian collapse & farmer displacement purely through concrete action (வேரற விலக்க, குவளை நீங்கிடும், ஈரறக் கருகிட, அன்னமும் ஒதுங்கிடும், மடையறப் பிரிந்திடின், உறைநிலம் துறப்பரே)",
        muthalPorulExclusion:
          "Marutham's space/time markers (வைகறை, வண்டல், அறுவகைப் பருவமும், சமவெளி) cleanly reserved for P-03, P-13, P-23 & P-33",
        status: "PASS"
      }
    }
  },

  /* --------------------------------------------------------------------------
     POEM 39 — NEITHAL (SEASHORE & COASTAL REGION · KARUPPORUL · PIRITHAL)
     -------------------------------------------------------------------------- */
  {
    /* --- A. [POEM_START] COMPLETE KARUPPORUL CLASSIFICATION BLUEPRINT --- */
    poemBlueprint: {
      id: "P-39",
      poemNumber: "பாடல் 39 (Poem 39)",
      uripporul:
        "பிரிதல் (Separation: Loss of Cool Coastal Breeze, Superheated Winds & Mangrove Greenery Bleaching)",
      porulType: "கருப்பொருள் (Natural & Cultural Elements)",
      tinai: "நெய்தல் (Seashore & Coastal Region)",
      deity: "வருணன் (Varunan — Guardian of sea winds, tides & coastal balance)",
      water: "உவர்க்கழி, மணற்கிணறு — கழியினில் (Tidal backwater lagoons & coastal sand-wells)",
      trees: "கண்டல், புன்னை, ஞாழல் (Mangrove, Laurelwood, Coastal Cassia)",
      flowers: "தாழை, நெய்தல், முண்டகம் (Screwpine, Blue Water Lily, Mundagam)",
      fauna: "சுறா, முதலை, நண்டு (Shark, Crocodile, Crab)",
      birds: "குருகு, அன்றில், கடற்காகம் — குருகினம் (Coastal Waterbirds/Herons, Curlew, Seagull)",
      people: "நுளையர், பரதவர், பரத்தியர் — நுளையரும் (Coastal Fisherfolk & Salt Makers)",
      food: "மீன், உப்பு (Marine Fish & Salt-Pan Livelihoods)",
      stamp:
        "P-39 · பிரிதல் (Separation: Loss of Cool Coastal Breeze, Superheated Winds & Mangrove Greenery Bleaching) · கருப்பொருள் (Natural & Cultural Elements) · நெய்தல் (Seashore & Coastal Region)"
    },

    /* --- B. QUICK-ACCESS ENGINE KEYS --- */
    id: "P-39",
    number: "39",
    poemNumberLabel: "பாடல் 39 (Poem 39)",
    tinaiKey: "neithal",
    tinaiTamil: "நெய்தல்",
    tinaiEng: "Neithal — Seashore & Coastal Region",
    tinaiFull: "நெய்தல் (Seashore & Coastal Region)",
    uripporul:
      "பிரிதல் (Separation: Loss of Cool Coastal Breeze, Superheated Winds & Mangrove Greenery Bleaching)",
    porul: "கருப்பொருள் (Natural & Cultural Elements)",
    stamp:
      "P-39 · பிரிதல் (Separation: Loss of Cool Coastal Breeze, Superheated Winds & Mangrove Greenery Bleaching) · கருப்பொருள் (Natural & Cultural Elements) · நெய்தல் (Seashore & Coastal Region)",

    /* --- C. VISUAL ASSET PATH & CAPTION --- */
    image: "assets/images/intro-p39.jpg",
    imageCaption:
      "கருப்பொருள் · நீர்: கழியினில் · மரம் & பூ: கண்டல், தாழை, நெய்தல் · விலங்கு & பறவை: சுறா, குருகினம் · மக்கள் & உணவு: நுளையரும், மீன், உப்பு",

    /* --- D. [READER_VIEW — வாசகர் பார்வை] --- */
    readerViewLabel: "வாசகர் பார்வை · Reader View",
    lines: [
      "தென்றல் தண்மை தீர்ந்திட அகல",
      "வன்வளி கனல்மேல் வெம்மை வீசிடும்",
      "சுறவொடு குருகினம் கழியினில் சுருங்கிட",
      "நிறமற நலம்கெட நுளையரும் நகர்வர்",
      "தாழை நெய்தலும் தளரின்",
      "வாழ்வறப் பசுமை கண்டலின் வெளுக்குமே."
    ],
    transliteration: [
      "Theṉṟal thaṇmai thīrndhiḍa agala",
      "Vaṉvaḷi kaṉalmēl vemmai vīsiḍum",
      "Suṟavoḍu kurugiṉam kazhiyiṉil suruṅgiḍa",
      "Niṟamaṟa nalamkeḍa nuḷaiyarum nagarvar",
      "Thāzhai neydhalum thaḷariṉ",
      "Vāzhvaṟap pasumai kaṇḍaliṉ veḷukkumē."
    ],
    glossary: [
      {
        word: "தென்றல் தண்மை தீர்ந்திட அகல",
        meaning: "கடற்கரையின் குளிர்ந்த தென்றல் தன் குளிர்ச்சி முற்றிலும் தீர்ந்துபோய் நிலத்தை விட்டு அகல (As the Cool Coastal Sea Breeze Loses All Its Chill and Departs)"
      },
      {
        word: "வன்வளி கனல்மேல் வெம்மை வீசிடும்",
        meaning: "கடுமையான கடற்காற்று அனலின் மேல் அனல் ஏறி மேலும் மேலும் வெப்பமாக வீசும் (Fierce Coastal Wind Piles Blaze Upon Blaze, Blowing Hotter and Hotter Heat)"
      },
      {
        word: "சுறவொடு குருகினம் கழியினில் சுருங்கிட",
        meaning: "சுறாமீன்களோடு கடற்கரைக் குருகுப் பறவைகளும் உவர்க்கழிப் பின்னீர்வெளியில் எண்ணிக்கை சுருங்கி அழிய (As Sharks Alongside Flocks of Coastal Waterbirds Dwindle Inside Backwater Lagoons)"
      },
      {
        word: "நிறமற நலம்கெட",
        meaning: "கடலோர உயிர்ப்பசுமை நிறமும் சூழல் நலமும் அற்றுக் கெட (Stripped of Living Color and Ecological Health)"
      },
      {
        word: "நுளையரும் நகர்வர்",
        meaning: "கடலை நம்பி வாழும் நுளையர்-பரதவர் மக்களும் வாழ்வாதாரமின்றி இடம் பெயர்ந்து நகர்வார்கள் (Coastal Fisherfolk Communities Migrate Away)"
      },
      {
        word: "தாழை நெய்தலும் தளரின்",
        meaning: "கடற்கரைத் தாழைப் புதர்களும் நெய்தல் மலர்களும் வலிமை தளர்ந்து வாடினால் (If Screwpine Groves and Coastal Water Lilies Weaken)"
      },
      {
        word: "வாழ்வறப் பசுமை கண்டலின் வெளுக்குமே",
        meaning: "உயிர்வாழ்வு அற்றுப்போய், அலையாத்திக் கண்டல் காடுகளின் பசுமை முற்றிலும் வெளுத்துப் பசுமை இழந்துபோகும் (Stripped of Living Vitality, the Greenery of Mangrove Forests Bleaches Pale and Lifeless)"
      }
    ],
    tamilExplanation:
      "மனிதனின் கரிம உமிழ்வாலும் கடலோரச் சூழல் அழிப்பாலும் நெய்தல் கரையைத் தழுவி வீசிய குளிர்ந்த கடல் தென்றல் தன் இயற்கையான தண்மையை முற்றிலும் இழந்து அகன்று போகிறது (தென்றல் தண்மை தீர்ந்திட அகல). அதன் இடத்தில், கடுமையான வன்வளிக் காற்று வெப்பத்தின் மேல் வெப்பம் அடுக்கி மேலும் மேலும் சுடும் அனல்வெம்மையைக் கடற்கரையெங்கும் வீசுகிறது (வன்வளி கனல்மேல் வெம்மை வீசிடும்). இத்தகைய கடல் வெப்பமேற்றத்தாலும் சூழல் சிதைவாலும் உவர்க்கழிப் பின்னீர்வெளிகளை நம்பி வாழும் சுறாமீன்களும் நண்டுகளும், குருகு, அன்றில், கடற்காகம் முதலிய பறவை இனங்களும் வாழ இயலாது எண்ணிக்கையில் சுருங்கி மறைகின்றன (சுறவொடு குருகினம் கழியினில் சுருங்கிட). இதனால் கடலோரச் சூழலின் உயிர்நிறமும் வாழ்வாதார நலமும் கெட்டுப்போக, தலைமுறை தலைமுறையாகக் கடற்கரையில் வாழ்ந்த நுளையர் மற்றும் பரதவர் மக்களும் உள்நாட்டை நோக்கி இடம்பெயர்ந்து நகர நேரிடுகிறது (நிறமற நலம்கெட நுளையரும் நகர்வர்). இவ்வாறு கரையோரத் தாழை, புன்னை, ஞாழல் மரங்களும் நெய்தல், முண்டகம் மலர்களும் வெப்பத்திலும் உப்பேற்றத்திலும் தளர்ந்து போனால் (தாழை நெய்தலும் தளரின்), உயிர்த்தன்மை அற்றுப்போய் (வாழ்வற), கடற்கரையின் பசுமை அரணாகிய கண்டல் அலையாத்திக் காடுகளின் பசுமை முற்றிலும் வெளுத்துப் பசுமையற்றுப் போகும் (பசுமை கண்டலின் வெளுக்குமே).",
    englishExplanation:
      "As coastal warming and carbon heat strip the sea breeze (Thendral) of its natural coolness until it departs (Thanmai Theerndhida Agala), harsh coastal winds pile heat upon heat and blow hotter and hotter scorching gales across the shore (Vanvali Kanalmel Vemmai Veesidum). Within heated, degraded backwater lagoons (Kazhiyinil), sharks (Suravodu), crabs, and flocks of coastal waterbirds (Kuruginam) dwindle away (Surungida). With coastal vitality losing its living hue (Niramara) and ecological health breaking down (Nalamkeda), traditional Nulaiyar fisherfolk communities are displaced and forced to move inland (Nulaiyarum Nagarvar). If coastal screwpine (Thaazhai), laurelwood, and blue water-lilies (Neythalum) weaken under relentless heat (Thalarin), stripped of living resilience (Vaazhvara), the lush greenery of the mangrove forests (Pasumai Kandalin) bleaches pale and loses its green (Velukkume).",
    greenThinking:
      "A living seashore depends on an unbroken exchange between cool ocean breezes, shading coastal flora, and vibrant mangrove nurseries. When greenhouse-gas warming, concrete coastal sprawl, and estuarine degradation break that thermal cushion, ecological Pirithal (Separation) transforms the shoreline itself: the cool sea breeze vanishes (தென்றல் தண்மை தீர்ந்திட அகல), replaced by hotter and hotter humid heat-winds that scorch every coastal belt (வன்வளி கனல்மேல் வெம்மை வீசிடும்). Overheated, salinity-stressed lagoons drive away marine predators and estuarine birds (சுறவொடு குருகினம் கழியினில் சுருங்கிட), eroding traditional fishing livelihoods until Nulaiyar and Parathavar families migrate inland (நிறமற நலம்கெட நுளையரும் நகர்வர்). When outer coastal buffers like Thaazhai, Punnai, and Neithal falter (தாழை நெய்தலும் தளரின்), even resilient mangrove canopies suffer heat-stress, hypersalinity, and chlorosis—bleaching pale and losing the dense greenery that once stored blue carbon and shielded coastal towns (வாழ்வறப் பசுமை கண்டலின் வெளுக்குமே). Cutting emissions and protecting intact mangrove-lagoon corridors is how we restore cool coastal winds and keep shoreline ecosystems green.",
    quoteTamil:
      "கடல் தென்றல் தண்மை தீர்ந்து கனல்மேல் வெம்மை வீசினால் சுறவொடு குருகும் சுருங்கி நுளையரும் நகர்வர்; தாழையும் நெய்தலும் தளர்ந்தால் கண்டலின் பசுமையே வெளுக்கும்.",
    quoteEng:
      "When the sea breeze loses its chill and blows hotter and hotter heat, lagoon sharks and birds dwindle while fisherfolk migrate—and as screwpine and coastal lilies weaken, even mangrove greenery bleaches pale.",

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
          "Closes on 'வெளுக்குமே' (Egara Eeru — evoking mangrove & coastal greenery bleaching pale into lifelessness; 100% distinct from all 38 prior endings P-01 through P-38)",
        status: "PASS"
      },
      pureIyarseerFootScan: {
        label: "Pure Iyarseer Foot Scan",
        lines: [
          "L1: தென்றல் (தேமா) | தண்மை (தேமா) | தீர்ந்திட (கூவிளம்) | அகல (புளிமா)",
          "L2: வன்வளி (கூவிளம்) | கனல்மேல் (புளிமா) | வெம்மை (தேமா) | வீசிடும் (கூவிளம்)",
          "L3: சுறவொடு (கருவிளம்) | குருகினம் (கருவிளம்) | கழியினில் (கருவிளம்) | சுருங்கிட (கருவிளம்)",
          "L4: நிறமற (கருவிளம்) | நலம்கெட (கருவிளம்) | நுளையரும் (கருவிளம்) | நகர்வர் (புளிமா)",
          "L5: தாழை (தேமா) | நெய்தலும் (கூவிளம்) | தளரின் (புளிமா)",
          "L6: வாழ்வறப் (கூவிளம்) | பசுமை (புளிமா) | கண்டலின் (கூவிளம்) | வெளுக்குமே (கருவிளம்)"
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
          "L1-L2: தென்றல் / வன்வளி | L3-L4: சுறவொடு / நிறமற | L5-L6: தாழை / வாழ்வறப்",
        status: "PASS (Exact vowel-length & consonant match)"
      },
      alliteration: {
        label: "Alliteration (Monai)",
        detail:
          "L1: தென்றல்/தண்மை/தீர்ந்திட (triple) | L2: வன்வளி/வெம்மை/வீசிடும் (triple) | L3: சுறவொடு/சுருங்கிட | L4: நிறமற/நலம்கெட/நுளையரும்/நகர்வர் (quadruple) | L5: தாழை/தளரின் | L6: வாழ்வறப்/வெளுக்குமே",
        status: "PASS (All 6 lines)"
      },
      karupporulVerification: {
        label: "Karupporul Verification",
        waterAndFlora: "கழியினில், தாழை, நெய்தல், கண்டல்",
        faunaAndBirds: "சுறா, குருகினம்",
        peopleAndFood: "நுளையரும், தென்றல் -> வன்வளி கனல்மேல் வெம்மை",
        behavioralPirithal:
          "Expresses loss of cool sea breeze, coastal migration & mangrove bleaching purely through concrete action (தண்மை தீர்ந்திட அகல, கனல்மேல் வெம்மை வீசிடும், கழியினில் சுருங்கிட, நுளையரும் நகர்வர், பசுமை கண்டலின் வெளுக்குமே)",
        muthalPorulExclusion:
          "Neithal's space/time markers (எற்பாடு, அறுவகைப் பருவமும், பெருமணல்) cleanly reserved for P-04, P-14, P-24 & P-34",
        status: "PASS"
      }
    }
  },

  /* --------------------------------------------------------------------------
     POEM 40 — PALAI (ARID DRYLANDS & BARREN WASTELAND · KARUPPORUL · PIRITHAL)
     -------------------------------------------------------------------------- */
  {
    /* --- A. [POEM_START] COMPLETE KARUPPORUL CLASSIFICATION BLUEPRINT --- */
    poemBlueprint: {
      id: "P-40",
      poemNumber: "பாடல் 40 (Poem 40)",
      uripporul:
        "பிரிதல் (Separation: Greenery Detaching From Kurinji, Mullai & Marutham Into Human-Made Barren Land)",
      porulType: "கருப்பொருள் (Natural & Cultural Elements)",
      tinai: "பாலை (Arid Drylands & Barren Wasteland)",
      deity: "கொற்றவை (Kotravai — Guardian of dryland endurance & ecological thresholds)",
      water:
        "வற்றிய சுனை, வற்றிய கிணறு — சுனைகளும், கிணறொடு (Scarce desert springs & drying deep wells)",
      trees:
        "இலுப்பை, பாலை, ஓமை (Indian Butter Tree, Ivory Tree, Omai — alongside parent-landscape greenery of குறிஞ்சி, முல்லை, மருதம்)",
      flowers: "குரவம், பாதிரி, மராஅம் (Bottle-Flower, Trumpet Flower, Maraam)",
      fauna: "வலி இழந்த யானை, புலி, செந்நாய் (Fatigued Elephant, Tiger, Wild Dog)",
      birds: "பருந்து, கழுகு, புறா — பருந்தொடு, கழுகினம், புறவினம் (Kite, Flocks of Vultures & Dryland Doves)",
      people: "எயினர், எயிற்றியர், மறவர் (Dryland Dwellers & Warriors)",
      food: "வழிப்பொருள் (Scarce Foraged Sustenance)",
      stamp:
        "P-40 · பிரிதல் (Separation: Greenery Detaching From Kurinji, Mullai & Marutham Into Human-Made Barren Land) · கருப்பொருள் (Natural & Cultural Elements) · பாலை (Arid Drylands & Barren Wasteland)"
    },

    /* --- B. QUICK-ACCESS ENGINE KEYS --- */
    id: "P-40",
    number: "40",
    poemNumberLabel: "பாடல் 40 (Poem 40)",
    tinaiKey: "palai",
    tinaiTamil: "பாலை",
    tinaiEng: "Palai — Arid Drylands & Barren Wasteland",
    tinaiFull: "பாலை (Arid Drylands & Barren Wasteland)",
    uripporul:
      "பிரிதல் (Separation: Greenery Detaching From Kurinji, Mullai & Marutham Into Human-Made Barren Land)",
    porul: "கருப்பொருள் (Natural & Cultural Elements)",
    stamp:
      "P-40 · பிரிதல் (Separation: Greenery Detaching From Kurinji, Mullai & Marutham Into Human-Made Barren Land) · கருப்பொருள் (Natural & Cultural Elements) · பாலை (Arid Drylands & Barren Wasteland)",

    /* --- C. VISUAL ASSET PATH & CAPTION --- */
    image: "assets/images/intro-p40.jpg",
    imageCaption:
      "கருப்பொருள் · நீர்: சுனைகளும், கிணறொடு · மரம் & பூ: குரவம், இலுப்பை, பாதிரி (குறிஞ்சி, முல்லை, மருதம்) · விலங்கு & பறவை: பருந்தொடு, கழுகினம், புறவினம் · மக்கள் & உணவு: எயினர், மறவர், வழிப்பொருள்",

    /* --- D. [READER_VIEW — வாசகர் பார்வை] --- */
    readerViewLabel: "வாசகர் பார்வை · Reader View",
    lines: [
      "குறிஞ்சி முல்லை வன்செயல் குலைத்திட",
      "பறித்திட மருதமும் பசுமை நீங்கிடும்",
      "குரவமும் இலுப்பை பாதிரி கழன்றிட",
      "பருந்தொடு கழுகினம் புறவினம் பிரிந்திடும்",
      "சுனைகளும் கிணறொடு சுருங்கிடின்",
      "வினையினால் வளநிலம் தரிசாய் மாறுமே."
    ],
    transliteration: [
      "Kuṟiñji mullai vaṉseyal kulaitthiḍa",
      "Paṟitthiḍa marudhamum pasumai nīṅgiḍum",
      "Kuravamum iluppai pādhiri kazhaṉṟiḍa",
      "Parundhoḍu kazhugiṉam puṟaviṉam pirindhiḍum",
      "Suṉaigaḷum kiṇaṟoḍu suruṅgiḍiṉ",
      "Viṉaiyiṉāl vaḷanilam tharisāy māṟumē."
    ],
    glossary: [
      {
        word: "குறிஞ்சி முல்லை வன்செயல் குலைத்திட",
        meaning: "மனிதரின் கடுமையான அழிப்புச் செயல்கள் குறிஞ்சி மற்றும் முல்லை நிலங்களின் இயற்கை ஒழுங்கைச் சிதைத்துக் குலைக்க (As Reckless Human Actions Unravel Kurinji & Mullai)"
      },
      {
        word: "பறித்திட மருதமும் பசுமை நீங்கிடும்",
        meaning: "வளச்சுரண்டல் மருத நிலத்தையும் பறிக்க, மூன்று நிலங்களிலிருந்தும் பசுமைப் போர்வை பிரிந்து நீங்கிவிடும் (And Plunder Strips Marutham Too, Greenery Departs and Separates)"
      },
      {
        word: "குரவமும் இலுப்பை பாதிரி கழன்றிட",
        meaning: "சங்க காலப் பாலையிலும் உயிர்ப்புடன் வாழ்ந்த குரவம், இலுப்பை, பாதிரி மரமலர்களும் வேர்ப்பிடிப்பு அற்றுக் கழன்று விழ (As Sangam Palai's Own Adaptive Kuravam, Iluppai & Paathiri Peel Away)"
      },
      {
        word: "பருந்தொடு கழுகினம் புறவினம் பிரிந்திடும்",
        meaning: "பாலைக்குரிய பருந்து, கழுகு, புறா ஆகிய மூன்று பறவையினங்களும் உயிர்ச்சங்கிலி அறுந்து பிரிந்து செல்லும் (Kites Alongside Flocks of Vultures & Dryland Doves Separate and Leave)"
      },
      {
        word: "சுனைகளும் கிணறொடு சுருங்கிடின்",
        meaning: "பாலை நிலத்துச் சுனைகளும் கிணறுகளும் நீரற்றுச் சுருங்கிப் போனால் (If Desert Springs Alongside Wells Shrink Dry)"
      },
      {
        word: "வினையினால் வளநிலம் தரிசாய் மாறுமே",
        meaning: "மனிதனின் தீவினைச் செயல்களாலேயே வளமான உயிர்நிலம் உயிர்ப்பற்ற தரிசுப் பாழ்நிலமாக மாறிவிடும் (Through Human-Induced Deeds, Fertile Living Land Transforms Into Barren Wasteland)"
      }
    ],
    tamilExplanation:
      "சங்க இலக்கிய மரபில் 'பாலை' என்பது தனியொரு செத்த பாலைவனமன்று; குறிஞ்சியும் முல்லையும் தம் இயல்பிலிருந்து மாறித் திரியும் பருவநிலையே அன்று பாலை எனப்பட்டது. ஆனால் இன்றைய காலத்தில் மனிதரின் கடுமையான அழிப்புச் செயல்கள் (வன்செயல்) குறிஞ்சியையும் முல்லையையும் மட்டுமன்றி (குறிஞ்சி முல்லை குலைத்திட), மருதத்தின் நீர்வளத்தையும் மண்வளத்தையும் அளவற்றுப் பறிப்பதால் (பறித்திட மருதமும்), இம்மூன்று வளநிலங்களிலிருந்தும் பசுமை முற்றிலும் பிரிந்து நீங்கிவிடுகிறது (பசுமை நீங்கிடும்). அவ்வாறு உருவான பாலைநிலத்திலும்கூடச் சங்க காலத்தில் தாக்குப்பிடித்து வளர்ந்த குரவம், இலுப்பை, பாதிரி, ஓமை, மராஅம் ஆகிய வறட்சி தாங்கும் மரமலர்கள் மனித வெப்பத்தாலும் மண் சிதைவாலும் பிடிப்பு அற்றுக் கழன்று அழிகின்றன (குரவமும் இலுப்பை பாதிரி கழன்றிட). அவற்றின் நிழலும் உயிர்ச்சங்கிலியும் அறுந்ததால், பாலைக்குரிய பருந்துகளோடு கழுகினமும் புறவினமும், களிறு, புலி, செந்நாய் முதலிய விலங்குகளும் வாழ்விடம் இழந்து பிரிந்து அகல்கின்றன (பருந்தொடு கழுகினம் புறவினம் பிரிந்திடும்). இவ்வாறு கடைசி நீராதாரமான சுனைகளும் கிணறுகளும் ஒன்றாக வற்றிச் சுருங்கிப் போனால் (சுனைகளும் கிணறொடு சுருங்கிடின்), இயற்கையின் போக்கால் அன்றி மனிதனின் வினையாலேயே (வினையினால்) குறிஞ்சி-முல்லை-மருதமாகிய வளநிலம் அனைத்தும் உயிர்ப்பற்ற தரிசு நிலமாக மாறிவிடும் (வளநிலம் தரிசாய் மாறுமே).",
    englishExplanation:
      "When reckless human actions (Vanseyal) unravel Kurinji and Mullai (Kurinji Mullai Kulaitthida) while relentless plunder (Paritthida) strips fertile Marutham as well (Marudhamum), living greenery detaches and departs across all three landscapes (Pasumai Neengidum). Even the drought-hardy flora that kept Sangam-era Palai alive—bottle-flower (Kuravamum), Indian butter tree (Iluppai), and trumpet flower (Paathiri)—peel away and detach (Kazhanrida), driving Palai's own kites (Parundhodu), flocks of vultures (Kazhuginam), and dryland doves (Puravinam) to separate and abandon the shrinking web (Pirindhidum). If scarce desert springs (Sunaigalum) shrink dry alongside deep wells (Kinarodu Surungidin), it is human-induced deeds (Vinaiyinaal)—not mere nature—that transform fertile living land (Valanilam) into lifeless barren wasteland (Tharisaay Maarume).",
    greenThinking:
      "Classical Sangam wisdom recognized that Palai was never a dead void—it was a seasonal dryland transition arising when Kurinji and Mullai temporarily parched, yet still anchored by resilient Iluppai, Kuravam, and Paathiri trees, trickling springs, raptors, and doves. Today, human-induced ecological Pirithal (Separation) has broken that ancient boundary completely. Deforestation, hill-quarrying, groundwater mining, agrochemical exhaustion, and rising carbon footprints unravel Kurinji, Mullai, and even irrigated Marutham simultaneously (குறிஞ்சி முல்லை வன்செயல் குலைத்திட / பறித்திட மருதமும் பசுமை நீங்கிடும்), stripping greenery away faster than ecosystems can recover. Once human heat and over-extraction push past the endurance of even drought-hardy Palai flora and fauna (குரவமும் இலுப்பை பாதிரி கழன்றிட / பருந்தொடு கழுகினம் புறவினம் பிரிந்திடும்) and drain the final springs and wells (சுனைகளும் கிணறொடு சுருங்கிடின்), seasonal Palai hardens into permanent anthropogenic desertification—turning once-fertile living land into sterile barren wasteland (வினையினால் வளநிலம் தரிசாய் மாறுமே). Reversing human-driven land degradation is the only way to keep Earth's green landscapes from tipping permanently into barrenness.",
    quoteTamil:
      "குறிஞ்சி முல்லை மருதத்தை வன்செயல் பறித்துப் பசுமை நீங்கி, குரவம் இலுப்பை சுனைகளும் சுருங்கினால், மனித வினையாலேயே வளநிலம் தரிசாய் மாறும்.",
    quoteEng:
      "When reckless human plunder strips greenery from Kurinji, Mullai, and Marutham until even hardy Palai flora, birds, and springs shrink away, human deeds turn fertile living land into barren wasteland.",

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
          "Closes on 'மாறுமே' (Egara Eeru — directly sealing fertile living land turning into barren wasteland; 100% distinct from all 39 prior endings P-01 through P-39)",
        status: "PASS"
      },
      pureIyarseerFootScan: {
        label: "Pure Iyarseer Foot Scan",
        lines: [
          "L1: குறிஞ்சி (புளிமா) | முல்லை (தேமா) | வன்செயல் (கூவிளம்) | குலைத்திட (கருவிளம்)",
          "L2: பறித்திட (கருவிளம்) | மருதமும் (கருவிளம்) | பசுமை (புளிமா) | நீங்கிடும் (கூவிளம்)",
          "L3: குரவமும் (கருவிளம்) | இலுப்பை (புளிமா) | பாதிரி (கூவிளம்) | கழன்றிட (கருவிளம்)",
          "L4: பருந்தொடு (கருவிளம்) | கழுகினம் (கருவிளம்) | புறவினம் (கருவிளம்) | பிரிந்திடும் (கருவிளம்)",
          "L5: சுனைகளும் (கருவிளம்) | கிணறொடு (கருவிளம்) | சுருங்கிடின் (கருவிளம்)",
          "L6: வினையினால் (கருவிளம்) | வளநிலம் (கருவிளம்) | தரிசாய் (புளிமா) | மாறுமே (கூவிளம்)"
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
          "L1-L2: குறிஞ்சி / பறித்திட | L3-L4: குரவமும் / பருந்தொடு (Varukka Edugai) | L5-L6: சுனைகளும் / வினையினால்",
        status: "PASS (Exact vowel-length & consonant match)"
      },
      alliteration: {
        label: "Alliteration (Monai)",
        detail:
          "L1: குறிஞ்சி/குலைத்திட | L2: பறித்திட/பசுமை | L3: குரவமும்/கழன்றிட | L4: பருந்தொடு/புறவினம்/பிரிந்திடும் (triple) | L5: சுனைகளும்/சுருங்கிடின் | L6: வினையினால்/வளநிலம்",
        status: "PASS (All 6 lines)"
      },
      karupporulVerification: {
        label: "Karupporul Verification",
        waterAndFlora: "சுனைகளும், கிணறொடு, குறிஞ்சி, முல்லை, மருதம், பசுமை, குரவம், இலுப்பை, பாதிரி",
        faunaAndBirds: "பருந்தொடு, கழுகினம், புறவினம்",
        peopleAndFood: "எயினர், மறவர், வழிப்பொருள் (Human impact via வன்செயல் & வினையினால்)",
        behavioralPirithal:
          "Expresses greenery detaching from fertile landscapes into human-made barren land purely through concrete action (வன்செயல் குலைத்திட, பசுமை நீங்கிடும், பாதிரி கழன்றிட, புறவினம் பிரிந்திடும், வளநிலம் தரிசாய் மாறுமே)",
        muthalPorulExclusion:
          "Palai's space/time markers (வேனில், பின்பனி, நண்பகல், நெடுஞ்சுரம்) cleanly reserved for P-05, P-15, P-25 & P-35",
        status: "PASS"
      }
    }
  },


/* ==========================================================================
     SECTION 5A — IRANGAL × MUTHAL PORUL (P-41 TO P-45)
     ========================================================================== */

  /* --------------------------------------------------------------------------
     POEM 41 — KURINJI (MOUNTAINS · MUTHAL PORUL · IRANGAL)
     -------------------------------------------------------------------------- */
  {
    /* --- A. [POEM_START] COMPLETE 9-FIELD CLASSIFICATION BLUEPRINT --- */
    poemBlueprint: {
      id: "P-41",
      poemNumber: "பாடல் 41 (Poem 41)",
      uripporul:
        "இரங்கல் (Lament, Reckoning & Ecological Renewal: Humility Before Vastness, Empathy & Moral Conscience)",
      porulType: "முதற்பொருள் (Space & Time)",
      tinai: "குறிஞ்சி (Mountains)",
      nilam:
        "மலையும் மலை சார்ந்த இடமும் — நெடுவரை, சாரல், பெருமலை, நிலவளம் (Vast Towering Mountains, Highland Mist-Slopes & Living Mountain Terrain)",
      perumpozhuthu: "கூதிர், முன்பனி (Cool Autumn & Early Winter Dew — ஐப்பசி முதல் தை வரை)",
      sirupozhuthu: "யாமம் (Midnight — 10:00 PM to 2:00 AM)",
      stamp:
        "P-41 · இரங்கல் (Lament, Reckoning & Ecological Renewal: Humility Before Vastness, Empathy & Moral Conscience) · முதற்பொருள் (Space & Time) · குறிஞ்சி (Mountains)"
    },

    /* --- B. QUICK-ACCESS ENGINE KEYS --- */
    id: "P-41",
    number: "41",
    poemNumberLabel: "பாடல் 41 (Poem 41)",
    tinaiKey: "kurinji",
    tinaiTamil: "குறிஞ்சி",
    tinaiEng: "Kurinji — Mountains",
    tinaiFull: "குறிஞ்சி (Mountains)",
    uripporul:
      "இரங்கல் (Lament, Reckoning & Ecological Renewal: Humility Before Vastness, Empathy & Moral Conscience)",
    porul: "முதற்பொருள் (Space & Time)",
    stamp:
      "P-41 · இரங்கல் (Lament, Reckoning & Ecological Renewal: Humility Before Vastness, Empathy & Moral Conscience) · முதற்பொருள் (Space & Time) · குறிஞ்சி (Mountains)",
    nilam:
      "மலையும் மலை சார்ந்த இடமும் — நெடுவரை, சாரல், பெருமலை, நிலவளம் (Vast Towering Mountains, Highland Mist-Slopes & Living Mountain Terrain)",
    perumpozhuthu: "கூதிர், முன்பனி (Cool Autumn & Early Winter Dew — ஐப்பசி முதல் தை வரை)",
    sirupozhuthu: "யாமம் (Midnight — 10:00 PM to 2:00 AM)",

    /* --- C. VISUAL ASSET PATH & CAPTION --- */
    image: "assets/images/intro-p41.jpg",
    imageCaption:
      "நிலம்: மலையும் மலை சார்ந்த இடமும் (நெடுவரை, சாரல், பெருமலை, நிலவளம்) · பெரும்பொழுது: கூதிர், முன்பனி (ஐப்பசி முதல் தை வரை) · சிறுபொழுது: யாமம் (10:00 PM – 2:00 AM)",

    /* --- D. [READER_VIEW — வாசகர் பார்வை] --- */
    readerViewLabel: "வாசகர் பார்வை · Reader View",
    lines: [
      "நெடுவரை செழிப்பற நிழலற நலிந்திட",
      "வடுவுற வறள யாமமும் இரங்கும்",
      "கூதிர் சாரல் முன்பனி குறைய",
      "நீதியும் பரிவும் நெஞ்சகம் நிறைந்திடும்",
      "பணிவொடு பெருமலை புரந்திடின்",
      "தணிவுற முகிலொடு நிலவளம் துளிர்க்குமே."
    ],
    transliteration: [
      "Neḍuvarai sezhippaṟa nizhalaṟa nalindhiḍa",
      "Vaḍuvuṟa vaṟaḷa yāmamum iraṅgum",
      "Kūdhir sāral muṉpaṉi kuṟaiya",
      "Nīdhiyum parivum neñjagam niṟaindhiḍum",
      "Paṇivoḍu perumalai purandhiḍiṉ",
      "Thaṇivuṟa mugiloḍu nilavaḷam thulirkkumē."
    ],
    glossary: [
      { word: "நெடுவரை", meaning: "வானளாவிய நெடிய மலைத்தொடர் (Vast, Towering Mountain Ranges)" },
      {
        word: "செழிப்பற நிழலற நலிந்திட",
        meaning: "தன் பசுமைச் செழிப்பும் அடர்ந்த நிழலும் அற்று மலை மெலிந்து நலிய (As Mountains Languish, Stripped of Their Former Lushness and Canopy Shade)"
      },
      {
        word: "வடுவுற வறள",
        meaning: "சுரண்டலாலும் வெப்பத்தாலும் ஆழமான வடுக்கள் பட்டு வறண்டு போக (Lying Deeply Scarred and Parched)"
      },
      {
        word: "யாமமும் இரங்கும்",
        meaning: "குறிஞ்சிக்குரிய நள்ளிரவுப் பொழுதும் அமைதியில் மனம் இரங்கி வருந்தும் (Even Kurinji's Midnight Hour Laments in Quiet Grief)"
      },
      {
        word: "கூதிர் சாரல் முன்பனி குறைய",
        meaning: "கூதிர் காலக் குளிரும் மலைச்சாரலும் முன்பனியும் நாளுக்கு நாள் சுருங்கி அருக (As Cool Autumn, Highland Drizzle & Early Winter Dew Dwindle)"
      },
      {
        word: "நீதியும் பரிவும் நெஞ்சகம் நிறைந்திடும்",
        meaning: "இயற்கைக்கான அறநியாய உணர்வும் உயிர்ப்பரிவும் மனித நெஞ்சத்தை நிறைக்கும் (Moral Conscience and Deep Empathy Fill the Human Heart)"
      },
      {
        word: "பணிவொடு பெருமலை புரந்திடின்",
        meaning: "மலையின் பேருருவின் முன் ஆணவம் களைந்து பணிவுடன் அம்மலையைப் பேணிக் காத்தால் (If Humanity Bows in Humility Before the Vast Mountain and Protects It)"
      },
      {
        word: "தணிவுற முகிலொடு நிலவளம் துளிர்க்குமே",
        meaning: "வெப்பம் தணிந்து, மழைமுகில்களோடு சேர்ந்து மலைநிலத்தின் பசுமை வளம் மீண்டும் செழித்துத் துளிர்க்கும் (As Heat Soothes Away, Together With Returning Rain-Clouds, the Land's Lush Vitality Will Flourish Anew)"
      }
    ],
    tamilExplanation:
      "காலங்காலமாகப் பசுமை போர்த்தி நின்ற வானளாவிய நெடுவரை மலைத்தொடர்கள் (நெடுவரை) மனிதச் சுரண்டலால் தம் இயற்கைச் செழிப்பும் குளிர்நிழலும் அற்று மெலிந்து நலியும்போது (செழிப்பற நிழலற நலிந்திட), சிதைக்கப்பட்ட ஆழமான வடுக்களோடு வறண்டு கிடக்கும் அம்மாபெரும் மலைவெளியைக் கண்டு குறிஞ்சியின் நள்ளிரவு யாமப் பொழுதே மௌனமாக இரங்கி வருந்துகிறது (வடுவுற வறள யாமமும் இரங்கும்). குளிர்ச்சி தரும் கூதிர் காலமும், மலைச்சாரலும், தை வரையிலான முன்பனியும் தம் இயல்பு சுருங்கி நாளுக்கு நாள் குறையும் அத்துயரக் காட்சியைப் பார்க்கும்போது (கூதிர் சாரல் முன்பனி குறைய), மனிதனின் உள்ளத்தில் ஆணவம் மறைந்து, இயற்கை மீதான அறநீதி உணர்வும் உயிர்களிடத்திலான ஆழ்ந்த பரிவும் நெஞ்சகம் முழுவதும் நிறைகின்றன (நீதியும் பரிவும் நெஞ்சகம் நிறைந்திடும்). இத்தகைய மனத்திருத்தத்தோடு, மலையின் பேராற்றலுக்கும் விரிவுக்கும் முன் பணிவோடு தலைவணங்கி அப்பெருமலையைப் பேணிப் புரந்து காத்தால் (பணிவொடு பெருமலை புரந்திடின்), சூடேறிய காலநிலை மெள்ளத் தணிந்து, திரும்பி வரும் மழைமுகில்களோடு சேர்ந்து குறிஞ்சி நிலத்தின் பசுமை வளம் மீண்டும் உயிர்ப்புடன் தழைத்துச் செழிக்கும் (தணிவுற முகிலொடு நிலவளம் துளிர்க்குமே).",
    englishExplanation:
      "As vast, towering mountain ranges (Neduvarai) languish—stripped of their lushness (Sezhippara) and cooling canopy shade (Nizhalara Nalindhida)—lying deeply scarred and parched (Vaduvura Varala), even Kurinji's silent midnight hour laments in quiet grief (Yamamum Irangum). Watching cool autumn (Koothir), mountain drizzle (Saaral), and early winter dew (Munpani) steadily dwindle (Kuraiya), arrogance gives way inside the human spirit: moral conscience (Needhiyum) and deep empathy (Parivum) fill the heart (Nenjagam Niraindhidum). If humanity bows in humility (Panivodu) before the vastness of the great mountains and guards them as sacred trusts (Perumalai Purandhidin), scorching imbalance will soothe (Thanivura)—and together with returning rain-clouds (Mugilodu), the living lushness of the land will flourish green anew (Nilavalam Thulirkkume).",
    greenThinking:
      "True ecological renewal does not begin with a machine—it begins with Irangal (இரங்கல்): pausing in stillness to actually feel the grief of a wounded landscape. When we stand on a stripped mountain ridge at midnight (நெடுவரை செழிப்பற நிழலற நலிந்திட / வடுவுற வறள யாமமும் இரங்கும்) and notice how autumn mist, drizzle, and early winter dew have shrunk from living memory (கூதிர் சாரல் முன்பனி குறைய), the landscape itself holds up a mirror to human excess. Rather than turning away in numbness, Irangal lets that quiet witness awaken moral conscience and empathy inside us (நீதியும் பரிவும் நெஞ்சகம் நிறைந்திடும்). Before the geological vastness of a mountain range that took millions of years to rise and shape regional monsoons, human mastery is an illusion; only humility and active stewardship (பணிவொடு பெருமலை புரந்திடின்)—halting hill-blasting, protecting watershed slopes, cutting carbon warming, and letting native forests recover—can cool the hills, welcome back mist-bearing clouds, and allow Kurinji's lost lushness to flourish once more (தணிவுற முகிலொடு நிலவளம் துளிர்க்குமே).",
    quoteTamil:
      "செழிப்பற வடுவுற்ற நெடுவரையும் குறையும் கூதிர்-முன்பனியும் இரங்கும் காட்சியே நெஞ்சில் நீதியும் பரிவும் நிறைக்கும்; பணிவொடு பெருமலையைப் புரந்தால் முகிலொடு நிலவளம் மீண்டும் துளிர்க்குமே.",
    quoteEng:
      "Let the quiet lament of scarred mountains and dwindling autumn dew awaken moral conscience and empathy within the heart; guard the vast highlands in humility, and rain-clouds and lushness will flourish anew.",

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
          "Closes on 'துளிர்க்குமே' (Egara Eeru — an affirmative renewal close opening Pillar 5 as highland lushness flourishes anew; 100% distinct from all 40 prior endings P-01 through P-40)",
        status: "PASS"
      },
      pureIyarseerFootScan: {
        label: "Pure Iyarseer Foot Scan",
        lines: [
          "L1: நெடுவரை (கருவிளம்) | செழிப்பற (கருவிளம்) | நிழலற (கருவிளம்) | நலிந்திட (கருவிளம்)",
          "L2: வடுவுற (கருவிளம்) | வறள (புளிமா) | யாமமும் (கூவிளம்) | இரங்கும் (புளிமா)",
          "L3: கூதிர் (தேமா) | சாரல் (தேமா) | முன்பனி (கூவிளம்) | குறைய (புளிமா)",
          "L4: நீதியும் (கூவிளம்) | பரிவும் (புளிமா) | நெஞ்சகம் (கூவிளம்) | நிறைந்திடும் (கருவிளம்)",
          "L5: பணிவொடு (கருவிளம்) | பெருமலை (கருவிளம்) | புரந்திடின் (கருவிளம்)",
          "L6: தணிவுற (கருவிளம்) | முகிலொடு (கருவிளம்) | நிலவளம் (கருவிளம்) | துளிர்க்குமே (கருவிளம்)"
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
          "L1-L2: நெடுவரை / வடுவுற | L3-L4: கூதிர் / நீதியும் | L5-L6: பணிவொடு / தணிவுற",
        status: "PASS (Exact vowel-length & consonant match)"
      },
      alliteration: {
        label: "Alliteration (Monai)",
        detail:
          "L1: நெடுவரை/நிழலற/நலிந்திட (triple) | L2: வடுவுற/வறள | L3: கூதிர்/குறைய | L4: நீதியும்/நெஞ்சகம்/நிறைந்திடும் (triple) | L5: பணிவொடு/பெருமலை/புரந்திடின் (triple) | L6: தணிவுற/துளிர்க்குமே",
        status: "PASS (All 6 lines)"
      },
      muthalPorulVerification: {
        label: "Muthal Porul Verification",
        land: "நெடுவரை, சாரல், பெருமலை, நிலவளம் (Vast Towering Mountains, Highland Mist-Slopes & Living Mountain Terrain)",
        season: "கூதிர், முன்பனி (Cool Autumn & Early Winter Dew)",
        time: "யாமம் (Midnight)",
        behavioralIrangal:
          "Expresses quiet lament, moral conscience, empathy, humility before vastness, and renewal purely through concrete action (வடுவுற வறள யாமமும் இரங்கும், நீதியும் பரிவும் நெஞ்சகம் நிறைந்திடும், பணிவொடு பெருமலை புரந்திடின், நிலவளம் துளிர்க்குமே)",
        karupporulExclusion:
          "Kurinji's Karupporul elements (குறிஞ்சி, காந்தள், சந்தனம், தேக்கு, வேங்கை, அகில், அருவி, சுனை, புலி, யானை, கரடி, மயில், கிளி, குறவர், தினை, தேன்) cleanly reserved for P-46",
        status: "PASS"
      }
    }
  },

  /* --------------------------------------------------------------------------
     POEM 42 — MULLAI (FORESTS & PASTORAL LANDS · MUTHAL PORUL · IRANGAL)
     -------------------------------------------------------------------------- */
  {
    /* --- A. [POEM_START] COMPLETE 9-FIELD CLASSIFICATION BLUEPRINT --- */
    poemBlueprint: {
      id: "P-42",
      poemNumber: "பாடல் 42 (Poem 42)",
      uripporul:
        "இரங்கல் (Lament, Reckoning & Ecological Renewal: Humility Before Vastness, Empathy & Moral Conscience)",
      porulType: "முதற்பொருள் (Space & Time)",
      tinai: "முல்லை (Forests & Pastoral Lands)",
      nilam: "காடும் காடு சார்ந்த இடமும் — செம்புலம், செவ்வனம் (Red Woodland Earth & Lush Forest Expanse)",
      perumpozhuthu: "கார் காலம் — கார்முகில் (Monsoon / Rainy Season — ஆவணி, புரட்டாசி)",
      sirupozhuthu: "மாலை — அந்தி (Dusk / Evening — 6:00 PM to 10:00 PM)",
      stamp:
        "P-42 · இரங்கல் (Lament, Reckoning & Ecological Renewal: Humility Before Vastness, Empathy & Moral Conscience) · முதற்பொருள் (Space & Time) · முல்லை (Forests & Pastoral Lands)"
    },

    /* --- B. QUICK-ACCESS ENGINE KEYS --- */
    id: "P-42",
    number: "42",
    poemNumberLabel: "பாடல் 42 (Poem 42)",
    tinaiKey: "mullai",
    tinaiTamil: "முல்லை",
    tinaiEng: "Mullai — Forests & Pastoral Lands",
    tinaiFull: "முல்லை (Forests & Pastoral Lands)",
    uripporul:
      "இரங்கல் (Lament, Reckoning & Ecological Renewal: Humility Before Vastness, Empathy & Moral Conscience)",
    porul: "முதற்பொருள் (Space & Time)",
    stamp:
      "P-42 · இரங்கல் (Lament, Reckoning & Ecological Renewal: Humility Before Vastness, Empathy & Moral Conscience) · முதற்பொருள் (Space & Time) · முல்லை (Forests & Pastoral Lands)",
    nilam: "காடும் காடு சார்ந்த இடமும் — செம்புலம், செவ்வனம் (Red Woodland Earth & Lush Forest Expanse)",
    perumpozhuthu: "கார் காலம் — கார்முகில் (Monsoon / Rainy Season — ஆவணி, புரட்டாசி)",
    sirupozhuthu: "மாலை — அந்தி (Dusk / Evening — 6:00 PM to 10:00 PM)",

    /* --- C. VISUAL ASSET PATH & CAPTION --- */
    image: "assets/images/intro-p42.jpg",
    imageCaption:
      "நிலம்: காடும் காடு சார்ந்த இடமும் (செம்புலம், செவ்வனம்) · பெரும்பொழுது: கார் காலம் (ஆவணி, புரட்டாசி) · சிறுபொழுது: மாலை — அந்தி (6:00 PM – 10:00 PM)",

    /* --- D. [READER_VIEW — வாசகர் பார்வை] --- */
    readerViewLabel: "வாசகர் பார்வை · Reader View",
    lines: [
      "இலையுதிர் மலருதிர் இயல்நெறி நிகழ்ந்திட",
      "கலைத்திடக் கரிவளி விரைவுறக் கருகும்",
      "முந்தியே முதிர்முன் செம்புலம் மெலிய",
      "அந்தியும் அழலக் கார்முகில் இரங்கும்",
      "வேகம் அன்பொடு விலக்கின்",
      "சோகம் தீரச் செவ்வனம் உயிர்க்குமே."
    ],
    transliteration: [
      "Ilaiyudhir malarudhir iyalneṟi nigazhndhiḍa",
      "Kalaitthiḍak karivaḷi viraivuṟak karugum",
      "Mundhiyē mudhirmuṉ sempulam meliya",
      "Andhiyum azhalak kārmugil iraṅgum",
      "Vēgam aṉpoḍu vilakkiṉ",
      "Sōgam thīrac cevvaṉam uyirkkumē."
    ],
    glossary: [
      {
        word: "இலையுதிர் மலருதிர் இயல்நெறி",
        meaning: "இலை உதிர்ந்து பூ மலர்ந்து வாடி விழும் இயற்கையின் இயல்பான காலச் சுழற்சி ஒழுங்கு (Nature's Standard Lifecycle Law of Leaves Shedding and Flowers Blooming & Fading in Due Course)"
      },
      {
        word: "கலைத்திடக் கரிவளி விரைவுறக் கருகும்",
        meaning: "மனிதனின் கரிமப் புகைக்காற்று அந்த இயற்கை ஒழுங்கைக் கலைக்க, உயிர்நடை இயல்பைவிட மிக விரைந்து முறிந்து கருகும் (Disrupted by Human Carbon-Air, Life Accelerates Prematurely and Scorches)"
      },
      {
        word: "முந்தியே முதிர்முன்",
        meaning: "இயற்கையாக முதிர்ச்சி அடையும் காலத்துக்கு முன்பே அவசரமாக முந்திச் செல்ல (Rushing Ahead Prematurely Before Reaching Natural Maturity)"
      },
      {
        word: "செம்புலம் மெலிய",
        meaning: "முல்லையின் செம்மண் காட்டுநிலம் மேலும் நலிந்து மெலிய (As Mullai's Red Woodland Earth Weakens Further)"
      },
      {
        word: "அந்தியும் அழலக் கார்முகில் இரங்கும்",
        meaning: "குளிர்ந்த மாலைப் பொழுதாகிய அந்தியும் வெப்பத்தில் அழன்று எரிய, கார் கால மழைமேகங்களும் கண்டு இரங்கி வருந்தும் (As Dusk Burns With Heat, Even Monsoon Clouds Lament)"
      },
      {
        word: "வேகம் அன்பொடு விலக்கின்",
        meaning: "இயற்கைச் சுழற்சியை முடுக்கிவிடும் மனிதப் பேராசை வேகத்தை உயிர்ப்பரிவுடனும் அன்புடனும் விலக்கினால் (If Humanity Curbs Its Destructive Accelerating Haste With Empathy and Compassion)"
      },
      {
        word: "சோகம் தீரச் செவ்வனம் உயிர்க்குமே",
        meaning: "முல்லையின் துயரம் தீர்ந்து, செம்மண் வனம் மீண்டும் உயிர்ப்பு பெற்றுத் தழைக்கும் (As Sorrow Ends, the Fertile Red-Earth Woodland Breathes Back to Life)"
      }
    ],
    tamilExplanation:
      "இலை பழுத்து உதிர்வதும், பூ மலர்ந்து தன் கால அளவு நிறைந்ததும் வாடி விழுவதும் இயற்கையின் இயல்பான வாழ்வியல் நெறியாக அமைதியாக நிகழ்ந்து கொண்டிருக்கும்போது (இலையுதிர் மலருதிர் இயல்நெறி நிகழ்ந்திட), மனிதச் செயல்களால் வளிமண்டலத்தில் கலக்கும் கரிம அனல்வாயு அந்த இயற்கைக் கால ஒழுங்கைக் கலைத்து, உயிர்களின் இயல்பான வாழ்நாள் சுழற்சியை மிக விரைவாக முடுக்கி முன்கூட்டியே கருகச் செய்கிறது (கலைத்திடக் கரிவளி விரைவுறக் கருகும்). இவ்வாறு இலைகளும் மலர்களும் பருவமும் தம் இயல்பான முதிர்ச்சியை அடையும் முன்பே அவசரமாய் முந்திச் சிதைவதால், முல்லை நிலத்தின் செம்மண் பரப்பான செம்புலம் முன்பைவிட மேலும் வலுவிழந்து மெலிகிறது (முந்தியே முதிர்முன் செம்புலம் மெலிய). குளிர்தர வேண்டிய முல்லையின் அந்தி மாலைப் பொழுதும் வெப்பத் தணலில் அழன்று தவிப்பதைக் கண்டு, மழை பொழியும் கார்முகில்களே ஆழ்ந்த துயரத்துடன் இரங்குகின்றன (அந்தியும் அழலக் கார்முகில் இரங்கும்). இயற்கையின் பேரமைதிக்கும் கால ஒழுங்குக்கும் முன் ஆணவமின்றித் தலைவணங்கி, உயிர்ச் சுழற்சியைச் சிதைக்கும் மனிதனின் கட்டற்ற வேகத்தை உயிர்ப்பரிவும் அன்பும் கொண்ட அறவுணர்வால் விலக்கினால் (வேகம் அன்பொடு விலக்கின்), முல்லைக் காட்டைச் சூழ்ந்த துயரம் முற்றிலும் தீர்ந்து, செவ்வனப் பரப்பு தன் இயல்பான கால நடையோடு மீண்டும் உயிர்ப்பு பெற்று வாழும் (சோகம் தீரச் செவ்வனம் உயிர்க்குமே).",
    englishExplanation:
      "While nature's gentle standard lifecycle—leaves maturing to shed (Ilaiyudhir) and blossoms opening to fade in their appointed time (Malarudhir Iyalneri Nigazhndhida)—unfolds in quiet balance, human-driven carbon air disrupts that cadence (Kalaitthidak Karivali), forcing life to accelerate prematurely and scorch far ahead of its natural span (Viraivurak Karugum). Rushing forward before reaching full maturity (Mundhiye Mudhirmun), Mullai's red woodland earth weakens into deeper distress (Sempulam Meliya); as evening dusk burns with lingering heat (Andhiyum Azhala), even monsoon rain-clouds look down and lament (Kaarmugil Irangum). Yet if humanity curbs its destructive, life-rushing haste (Vegam Vilakkin) through awakened empathy and compassion (Anpodu), sorrow will lift (Sogam Theera) and the fertile red-earth woodland will breathe back to life at nature's own unhurried tempo (Sevvanam Uyirkkume).",
    greenThinking:
      "Nature has never feared shedding or fading—a leaf dropping in due season builds forest humus, and a blossom fading after pollination seeds the next monsoon (இலையுதிர் மலருதிர் இயல்நெறி நிகழ்ந்திட). The ecological crisis we face today is phenological acceleration: human carbon emissions, deforestation, and urban heat stress are speeding up biological clocks far beyond nature's standard lifecycle (கலைத்திடக் கரிவளி விரைவுறக் கருகும்). Buds burst too early before pollinators arrive, leaves scorch and drop before feeding roots, and blossoms wither before setting seed (முந்தியே முதிர்முன் செம்புலம் மெலிய)—compounding stress across already fragile landscapes until even dusk and monsoon clouds seem locked in grief (அந்தியும் அழலக் கார்முகில் இரங்கும்). Irangal calls us to humility before nature's ancient clock: when we choose empathy and restraint to slow our carbon-fueled acceleration (வேகம் அன்பொடு விலக்கின்), forests regain the breathing space to heal their wounded rhythm and revive in living wholeness (சோகம் தீரச் செவ்வனம் உயிர்க்குமே).",
    quoteTamil:
      "இலையுதிர்ந்து மலருதிரும் இயல்நெறியைக் கரிவளி கலைத்து முதிர்முன் கருக்கினால் அந்தியும் கார்முகிலும் இரங்கும்; மனித வேகத்தை அன்பொடு விலக்கினால் சோகம் தீர்ந்து செவ்வனம் உயிர்க்கும்.",
    quoteEng:
      "Nature's own rhythm lets leaves shed and blossoms fade in peace, but human carbon accelerates life before maturity until dusk and monsoon clouds lament; curb that haste with empathy, and sorrow lifts as the woodland breathes anew.",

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
          "Closes on 'உயிர்க்குமே' (Egara Eeru — evoking the red-earth woodland breathing back to life at nature's true tempo; 100% distinct from all 41 prior endings P-01 through P-41)",
        status: "PASS"
      },
      pureIyarseerFootScan: {
        label: "Pure Iyarseer Foot Scan",
        lines: [
          "L1: இலையுதிர் (கருவிளம்) | மலருதிர் (கருவிளம்) | இயல்நெறி (கருவிளம்) | நிகழ்ந்திட (கருவிளம்)",
          "L2: கலைத்திடக் (கருவிளம்) | கரிவளி (கருவிளம்) | விரைவுறக் (கருவிளம்) | கருகும் (புளிமா)",
          "L3: முந்தியே (கூவிளம்) | முதிர்முன் (புளிமா) | செம்புலம் (கூவிளம்) | மெலிய (புளிமா)",
          "L4: அந்தியும் (கூவிளம்) | அழலக் (புளிமா) | கார்முகில் (கூவிளம்) | இரங்கும் (புளிமா)",
          "L5: வேகம் (தேமா) | அன்பொடு (கூவிளம்) | விலக்கின் (புளிமா)",
          "L6: சோகம் (தேமா) | தீரச் (தேமா) | செவ்வனம் (கூவிளம்) | உயிர்க்குமே (கருவிளம்)"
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
          "L1-L2: இலையுதிர் / கலைத்திடக் (plus internal rhyme இலையுதிர் மலருதிர்) | L3-L4: முந்தியே / அந்தியும் | L5-L6: வேகம் / சோகம்",
        status: "PASS (Exact vowel-length & consonant match)"
      },
      alliteration: {
        label: "Alliteration (Monai)",
        detail:
          "L1: இலையுதிர்/இயல்நெறி | L2: கலைத்திடக்/கரிவளி/கருகும் (triple) | L3: முந்தியே/முதிர்முன்/மெலிய (triple) | L4: அந்தியும்/அழலக் | L5: வேகம்/விலக்கின் | L6: சோகம்/செவ்வனம்",
        status: "PASS (All 6 lines)"
      },
      muthalPorulVerification: {
        label: "Muthal Porul Verification",
        land: "செம்புலம், செவ்வனம் (Red Woodland Earth & Lush Forest Expanse)",
        season: "கார்முகில் (Monsoon / Rainy Season)",
        time: "அந்தி (Dusk / Evening)",
        behavioralIrangal:
          "Expresses standard vs. accelerated lifecycle lament, empathy, restraint & ecological renewal purely through concrete action (இயல்நெறி நிகழ்ந்திட, கரிவளி விரைவுறக் கருகும், அந்தியும் அழலக் கார்முகில் இரங்கும், வேகம் அன்பொடு விலக்கின், செவ்வனம் உயிர்க்குமே)",
        karupporulExclusion:
          "Mullai's Karupporul elements (கொன்றை, காயா, குருந்தம், முல்லை, பிடவம், தோன்றி, மான், முயல், மயில், ஆனிரை, ஆயர், இடையர், வரகு, சாமை, பால், கான்புனல்) cleanly reserved for P-47",
        status: "PASS"
      }
    }
  },

  /* --------------------------------------------------------------------------
     POEM 43 — MARUTHAM (FERTILE AGRICULTURAL PLAINS · MUTHAL PORUL · IRANGAL)
     -------------------------------------------------------------------------- */
  {
    /* --- A. [POEM_START] COMPLETE 9-FIELD CLASSIFICATION BLUEPRINT --- */
    poemBlueprint: {
      id: "P-43",
      poemNumber: "பாடல் 43 (Poem 43)",
      uripporul:
        "இரங்கல் (Lament, Reckoning & Ecological Renewal: Humility Before Vastness, Empathy & Moral Conscience)",
      porulType: "முதற்பொருள் (Space & Time)",
      tinai: "மருதம் (Fertile Agricultural Plains)",
      nilam:
        "வயலும் வயல் சார்ந்த இடமும் — வயல்வெளி, தாய்நிலம், வண்டல், பழனம், மண்மடி (Fertile River Plains, Nourishing Mother-Earth, Alluvial Silt & Living Soil Bosom)",
      perumpozhuthu: "ஆறு பெரும்பொழுதுகளும் — அறுவகைப் பருவமும் (All Six Seasons of the Year)",
      sirupozhuthu: "வைகறை (Pre-Dawn / Early Dawn — 2:00 AM to 6:00 AM)",
      stamp:
        "P-43 · இரங்கல் (Lament, Reckoning & Ecological Renewal: Humility Before Vastness, Empathy & Moral Conscience) · முதற்பொருள் (Space & Time) · மருதம் (Fertile Agricultural Plains)"
    },

    /* --- B. QUICK-ACCESS ENGINE KEYS --- */
    id: "P-43",
    number: "43",
    poemNumberLabel: "பாடல் 43 (Poem 43)",
    tinaiKey: "marutham",
    tinaiTamil: "மருதம்",
    tinaiEng: "Marutham — Fertile Agricultural Plains",
    tinaiFull: "மருதம் (Fertile Agricultural Plains)",
    uripporul:
      "இரங்கல் (Lament, Reckoning & Ecological Renewal: Humility Before Vastness, Empathy & Moral Conscience)",
    porul: "முதற்பொருள் (Space & Time)",
    stamp:
      "P-43 · இரங்கல் (Lament, Reckoning & Ecological Renewal: Humility Before Vastness, Empathy & Moral Conscience) · முதற்பொருள் (Space & Time) · மருதம் (Fertile Agricultural Plains)",
    nilam:
      "வயலும் வயல் சார்ந்த இடமும் — வயல்வெளி, தாய்நிலம், வண்டல், பழனம், மண்மடி (Fertile River Plains, Nourishing Mother-Earth, Alluvial Silt & Living Soil Bosom)",
    perumpozhuthu: "ஆறு பெரும்பொழுதுகளும் — அறுவகைப் பருவமும் (All Six Seasons of the Year)",
    sirupozhuthu: "வைகறை (Pre-Dawn / Early Dawn — 2:00 AM to 6:00 AM)",

    /* --- C. VISUAL ASSET PATH & CAPTION --- */
    image: "assets/images/intro-p43.jpg",
    imageCaption:
      "நிலம்: வயலும் வயல் சார்ந்த இடமும் (வயல்வெளி, தாய்நிலம், வண்டல், பழனம், மண்மடி) · பெரும்பொழுது: ஆறு பெரும்பொழுதுகளும் · சிறுபொழுது: வைகறை (2:00 AM – 6:00 AM)",

    /* --- D. [READER_VIEW — வாசகர் பார்வை] --- */
    readerViewLabel: "வாசகர் பார்வை · Reader View",
    lines: [
      "ஓய்வற உரம்கெட வயல்வெளி ஒடுங்க",
      "தாய்நிலம் தளர வண்டலும் இரங்கிடும்",
      "குறைபட அறுவகைப் பருவமும் குலைந்திட",
      "அறமொடு அகத்தினில் கருணை ஊறும்",
      "பண்பொடு பழனம் பேணின்",
      "மண்மடி மணக்க வைகறை விடியுமே."
    ],
    transliteration: [
      "Ōyvaṟa uramkeḍa vayalveḷi oḍuṅga",
      "Thāynilam thaḷara vaṇḍalum iraṅgiḍum",
      "Kuṟaipaḍa aṟuvagaip paruvamum kulaindhiḍa",
      "Aṟamoḍu agatthiṉil karuṇai ūṟum",
      "Paṇpoḍu pazhaṉam pēṇiṉ",
      "Maṇmaḍi maṇakka vaigaṟai viḍiyumē."
    ],
    glossary: [
      {
        word: "ஓய்வற உரம்கெட",
        meaning: "மண்ணுக்கு இயற்கையான இளைப்பாறுதல் இன்றித் தொடர்ந்து பிழிந்ததால் உயிர்ச்சத்தும் மண்ணுரமும் கெட (Driven Relentlessly Without Rest Until Living Soil Fertility Fails)"
      },
      {
        word: "வயல்வெளி ஒடுங்க",
        meaning: "பரந்த மருத வயல்வெளி ஆற்றல் குன்றி ஒடுங்கிச் சுருங்க (As the Open Plains Droop and Contract in Exhaustion)"
      },
      {
        word: "தாய்நிலம் தளர வண்டலும் இரங்கிடும்",
        meaning: "உலகுக்கு உணவூட்டும் தாய்நிலம் வலிமை தளர்ந்து சோர்வதைக் கண்டு வளம் சேர்க்கும் ஆற்றுவண்டல் மண்ணும் மௌனமாக இரங்கும் (As Nourishing Mother-Earth Grows Weary, Even the Rich Alluvial Silt Laments)"
      },
      {
        word: "குறைபட அறுவகைப் பருவமும் குலைந்திட",
        meaning: "மழையும் தட்பமும் குறைந்து ஆறு பெரும்பொழுதுகளின் இயல்பு சுழற்சியும் குலைய (As All Six Seasonal Cycles Dwindle and Unravel)"
      },
      {
        word: "அறமொடு அகத்தினில் கருணை ஊறும்",
        meaning: "இயற்கைக்கான அறவுணர்வோடு மனித உள்ளத்தின் ஆழத்தில் உயிர்க்கருணை ஊற்றெடுக்கும் (Together With Moral Conscience, Compassion Wells Up Deep Within the Heart)"
      },
      {
        word: "பண்பொடு பழனம் பேணின்",
        meaning: "ஆணவமும் அவசரமும் நீக்கிப் பண்பாடும் பணிவும் கொண்டு வளமான மருதப் பழனத்தைப் பேணிக் காத்தால் (If Humanity Tends the Fertile Plains With Humble Grace and Stewardship)"
      },
      {
        word: "மண்மடி மணக்க வைகறை விடியுமே",
        meaning: "உயிர்மண்ணின் மடி மீண்டும் நறுமணம் கமழ, மருதத்தின் குளிர்ந்த வைகறைப் பொழுது புத்துயிரோடு விடியும் (As the Living Bosom of the Earth Regains Its Earthy Fragrance, Marutham's Dawn Breaks Anew)"
      }
    ],
    tamilExplanation:
      "மண்ணுக்குத் தேவையான இயற்கை ஓய்வும் மீட்புக் காலமும் வழங்காமல், அதிக விளைச்சல் வெறியாலும் வேதித் திணிப்பாலும் தொடர்ந்து பிழிந்ததால் மண்ணுரம் கெட்டு, பரந்த மருத வயல்வெளி தன் உயிர்த்தன்மை சுருங்கி ஒடுங்குகிறது (ஓய்வற உரம்கெட வயல்வெளி ஒடுங்க). பல தலைமுறைகளுக்கு உணவளித்த தாய்நிலம் இவ்வாறு களைத்துத் தளர்வதைக் கண்டு, அந்நிலத்தை உருவாக்கிய வளமான ஆற்றுவண்டல் மண்ணே அமைதியாக இரங்கி வருந்துகிறது (தாய்நிலம் தளர வண்டலும் இரங்கிடும்). காலநிலை மாற்றத்தால் மழையும் ஈரமும் குறைந்து, மருதத்துக்குரிய ஆறு பெரும்பொழுதுகளின் இயல்பான சுழற்சியும் குலைந்து போவதைக் காணும்போது (குறைபட அறுவகைப் பருவமும் குலைந்திட), மனிதனின் உள்ளத்தில் ஆழ்ந்த அறவுணர்வோடு மண்ணுக்கும் உயிர்களுக்குமான கருணையும் பரிவும் ஊற்றெடுக்கின்றன (அறமொடு அகத்தினில் கருணை ஊறும்). இத்தகைய மனத்திருப்பத்தோடு, தாய்நிலத்தின் முன் பணிவும் பண்பும் கொண்டு மருதப் பழனத்துக்கு இயற்கை ஓய்வும் உயிர்மீட்பும் தந்து பேணினால் (பண்பொடு பழனம் பேணின்), உயிர்ச்சத்து நிறைந்த மண்மடி மீண்டும் பசுமைப் புதுமணம் கமழுமாறு, மருத நிலத்தின் குளிர்ந்த வைகறைப் பொழுது நம்பிக்கையோடும் புத்துயிரோடும் விடியும் (மண்மடி மணக்க வைகறை விடியுமே).",
    englishExplanation:
      "Driven relentlessly without natural rest (Oyvara) until its living fertility fails (Uramkeda), the open alluvial plains droop and shrink in exhaustion (Vayalveli Odunga); as nourishing Mother-Earth grows weary (Thaaynilam Thalara), even the rich river-borne silt laments in quiet grief (Vandalum Irangidum). Watching all six dependable seasons dwindle and unravel (Kuraipada Aruvagai Paruvamum Kulaindhida), moral conscience (Aramodu) awakens—and deep compassion wells up inside the human heart (Agatthinil Karunai Oorum). If humanity tends the fertile plains (Pazhanam Penin) with humble grace and ecological stewardship (Panpodu), allowing living soil to rest and regenerate, the bosom of the Earth will breathe fresh earthy fragrance once more (Manmadi Manakka)—and Marutham's restorative pre-dawn will break anew (Vaigarai Vidiyume).",
    greenThinking:
      "Industrial agriculture treats fertile plains like an assembly line—forcing rapid, nonstop crop cycles with synthetic inputs while denying soil the fallow rest and organic renewal that nature's standard clock requires (ஓய்வற உரம்கெட வயல்வெளி ஒடுங்க). Over time, that forced pace strips microbial life from alluvial silt and leaves nourishing farmland fatigued (தாய்நிலம் தளர வண்டலும் இரங்கிடும்), just as climate warming throws all six seasonal windows out of sync (குறைபட அறுவகைப் பருவமும் குலைந்திட). Irangal invites us to stop seeing topsoil as dead dirt and recognize it as a living mother-matrix that sustains all human civilization. When quiet grief awakens moral conscience and compassion (அறமொடு அகத்தினில் கருணை ஊறும்), stewardship shifts from extraction to care: giving land seasonal rest, rebuilding organic humus, and honoring water cycles (பண்பொடு பழனம் பேணின்). Once living earth regains its fragrant vitality—the unmistakable petrichor of healthy soil—a new, cooler, life-giving dawn breaks over Marutham (மண்மடி மணக்க வைகறை விடியுமே).",
    quoteTamil:
      "ஓய்வற உரம்கெடத் தாய்நிலம் தளர்ந்து அறுவகைப் பருவமும் குலையும் துயரமே அகத்தில் அறமும் கருணையும் ஊறச்செய்யும்; பண்பொடு பழனத்தைப் பேணினால் மண்மடி மணக்க வைகறை மீண்டும் விடியும்.",
    quoteEng:
      "Let the quiet grief of exhausted plains and unraveling seasons awaken moral conscience and compassion within; tend the fertile earth with humble grace, and living soil will regain its fragrance as a fresh dawn breaks.",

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
          "Closes on 'விடியுமே' (Egara Eeru — evoking a fresh ecological dawn breaking over restored Marutham plains; 100% distinct from all 42 prior endings P-01 through P-42)",
        status: "PASS"
      },
      pureIyarseerFootScan: {
        label: "Pure Iyarseer Foot Scan",
        lines: [
          "L1: ஓய்வற (கூவிளம்) | உரம்கெட (கருவிளம்) | வயல்வெளி (கருவிளம்) | ஒடுங்க (புளிமா)",
          "L2: தாய்நிலம் (கூவிளம்) | தளர (புளிமா) | வண்டலும் (கூவிளம்) | இரங்கிடும் (கருவிளம்)",
          "L3: குறைபட (கருவிளம்) | அறுவகைப் (கருவிளம்) | பருவமும் (கருவிளம்) | குலைந்திட (கருவிளம்)",
          "L4: அறமொடு (கருவிளம்) | அகத்தினில் (கருவிளம்) | கருணை (புளிமா) | ஊறும் (தேமா)",
          "L5: பண்பொடு (கூவிளம்) | பழனம் (புளிமா) | பேணின் (தேமா)",
          "L6: மண்மடி (கூவிளம்) | மணக்க (புளிமா) | வைகறை (கூவிளம்) | விடியுமே (கருவிளம்)"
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
          "L1-L2: ஓய்வற / தாய்நிலம் | L3-L4: குறைபட / அறமொடு (Varukka Edugai) | L5-L6: பண்பொடு / மண்மடி",
        status: "PASS (Exact vowel-length & consonant match)"
      },
      alliteration: {
        label: "Alliteration (Monai)",
        detail:
          "L1: ஓய்வற/உரம்கெட/ஒடுங்க (triple) | L2: தாய்நிலம்/தளர | L3: குறைபட/குலைந்திட | L4: அறமொடு/அகத்தினில் | L5: பண்பொடு/பழனம்/பேணின் (triple) | L6: மண்மடி/மணக்க + வைகறை/விடியுமே (double paired)",
        status: "PASS (All 6 lines)"
      },
      muthalPorulVerification: {
        label: "Muthal Porul Verification",
        land: "வயல்வெளி, தாய்நிலம், வண்டல், பழனம், மண்மடி (Fertile River Plains, Nourishing Mother-Earth, Alluvial Silt & Living Soil Bosom)",
        season: "அறுவகைப் பருவமும் (All Six Seasons)",
        time: "வைகறை (Pre-Dawn / Early Dawn)",
        behavioralIrangal:
          "Expresses exhausted soil lament, moral conscience, compassion, humble stewardship & ecological dawn purely through concrete action (தாய்நிலம் தளர வண்டலும் இரங்கிடும், அறமொடு அகத்தினில் கருணை ஊறும், பண்பொடு பழனம் பேணின், வைகறை விடியுமே)",
        karupporulExclusion:
          "Marutham's Karupporul elements (மருதம், காஞ்சி, வஞ்சி, தாமரை, குவளை, நாரை, நீர்நாய், அன்னம், எருமை, உழவர், செந்நெல், வெண்ணெல், கரும்பு, ஆறு, கிணறு, பொய்கை, ஏரி, மடை) cleanly reserved for P-48",
        status: "PASS"
      }
    }
  },


/* --------------------------------------------------------------------------
     POEM 44 — NEITHAL (SEASHORE & COASTAL REGION · MUTHAL PORUL · IRANGAL)
     -------------------------------------------------------------------------- */
  {
    /* --- A. [POEM_START] COMPLETE 9-FIELD CLASSIFICATION BLUEPRINT --- */
    poemBlueprint: {
      id: "P-44",
      poemNumber: "பாடல் 44 (Poem 44)",
      uripporul:
        "இரங்கல் (Lament, Reckoning & Ecological Renewal: Humility Before Vastness, Empathy & Moral Conscience)",
      porulType: "முதற்பொருள் (Space & Time)",
      tinai: "நெய்தல் (Seashore & Coastal Region)",
      nilam:
        "கடலும் கடல் சார்ந்த இடமும் — புணரி, மணற்கரை, நீர்வெளி, ஆழி, கடலெலாம் (Surging Ocean, Vast Sandy Shoreline, Boundless Marine Horizon & Deep Sea)",
      perumpozhuthu: "ஆறு பெரும்பொழுதுகளும் — அறுவகைப் பருவமும் (All Six Seasons of the Year)",
      sirupozhuthu: "எற்பாடு — எற்பகல் (Late Afternoon / Sunset — 2:00 PM to 6:00 PM)",
      stamp:
        "P-44 · இரங்கல் (Lament, Reckoning & Ecological Renewal: Humility Before Vastness, Empathy & Moral Conscience) · முதற்பொருள் (Space & Time) · நெய்தல் (Seashore & Coastal Region)"
    },

    /* --- B. QUICK-ACCESS ENGINE KEYS --- */
    id: "P-44",
    number: "44",
    poemNumberLabel: "பாடல் 44 (Poem 44)",
    tinaiKey: "neithal",
    tinaiTamil: "நெய்தல்",
    tinaiEng: "Neithal — Seashore & Coastal Region",
    tinaiFull: "நெய்தல் (Seashore & Coastal Region)",
    uripporul:
      "இரங்கல் (Lament, Reckoning & Ecological Renewal: Humility Before Vastness, Empathy & Moral Conscience)",
    porul: "முதற்பொருள் (Space & Time)",
    stamp:
      "P-44 · இரங்கல் (Lament, Reckoning & Ecological Renewal: Humility Before Vastness, Empathy & Moral Conscience) · முதற்பொருள் (Space & Time) · நெய்தல் (Seashore & Coastal Region)",
    nilam:
      "கடலும் கடல் சார்ந்த இடமும் — புணரி, மணற்கரை, நீர்வெளி, ஆழி, கடலெலாம் (Surging Ocean, Vast Sandy Shoreline, Boundless Marine Horizon & Deep Sea)",
    perumpozhuthu: "ஆறு பெரும்பொழுதுகளும் — அறுவகைப் பருவமும் (All Six Seasons of the Year)",
    sirupozhuthu: "எற்பாடு — எற்பகல் (Late Afternoon / Sunset — 2:00 PM to 6:00 PM)",

    /* --- C. VISUAL ASSET PATH & CAPTION --- */
    image: "assets/images/intro-p44.jpg",
    imageCaption:
      "நிலம்: கடலும் கடல் சார்ந்த இடமும் (புணரி, மணற்கரை, நீர்வெளி, ஆழி, கடலெலாம்) · பெரும்பொழுது: ஆறு பெரும்பொழுதுகளும் · சிறுபொழுது: எற்பாடு — எற்பகல் (2:00 PM – 6:00 PM)",

    /* --- D. [READER_VIEW — வாசகர் பார்வை] --- */
    readerViewLabel: "வாசகர் பார்வை · Reader View",
    lines: [
      "புணரியும் நெகிழியால் புகைமிகப் புழுங்கிட",
      "மணற்கரை மறைய எற்பகல் இரங்கும்",
      "நீர்வெளி அறுவகைப் பருவமும் நடுங்க",
      "பார்மனம் பரிவொடு பணிவுற உருகும்",
      "ஆழிமுன் அழிவினைத் தவிர்க்கின்",
      "சூழலும் சமமுறக் கடலெலாம் தெளியுமே."
    ],
    transliteration: [
      "Puṇariyum negizhiyāl pugaimigap puzhuṅgiḍa",
      "Maṇaṟkarai maṟaiya eṟpagal iraṅgum",
      "Nīrveḷi aṟuvagaip paruvamum naḍuṅga",
      "Pārmaṉam parivoḍu paṇivuṟa urugum",
      "Āzhimuṉ azhiviṉait thavirkkiṉ",
      "Sūzhalum samamuṟak kaḍalelām theḷiyumē."
    ],
    glossary: [
      {
        word: "புணரியும் நெகிழியால் புகைமிகப் புழுங்கிட",
        meaning:
          "பரந்த கடலும் மனிதரின் நெகிழிக் கழிவுகளாலும் அதிகரிக்கும் கரிமப் புகையாலும் வெப்பத்தில் புழுங்கித் திணற (As Even the Vast Surging Ocean Chokes and Swelters Under Human Plastics & Intensifying Carbon-Smoke)"
      },
      {
        word: "மணற்கரை மறைய",
        meaning: "ஆக்கிரமிப்பாலும் கடல்மட்ட உயர்வாலும் பரந்த மணற்கரை அரித்து மறைய (As the Sandy Shoreline Recedes and Vanishes)"
      },
      {
        word: "எற்பகல் இரங்கும்",
        meaning: "நெய்தலின் கதிர் சாயும் பிற்பகல் எற்பாடுப் பொழுது ஆழ்ந்த துயரத்தில் இரங்கும் (Neithal's Sunset Hour Laments in Quiet Sorrow)"
      },
      {
        word: "நீர்வெளி அறுவகைப் பருவமும் நடுங்க",
        meaning:
          "விரிந்த கடல்வெளியும் அதனைச் சார்ந்த ஆறு பெரும்பொழுதுகளின் கால ஒழுங்கும் சமநிலை குலைந்து நடுங்க (As the Marine Horizon and All Six Seasonal Rhythms Tremble Out of Balance)"
      },
      {
        word: "பார்மனம் பரிவொடு பணிவுற உருகும்",
        meaning:
          "உலக மாந்தரின் நெஞ்சம் உயிர்ப்பரிவுடனும் இயற்கையின் பேருருவின் முன் பணிவுடனும் கரைந்து உருகும் (Humanity's Heart Across the World Melts in Empathy and Humility)"
      },
      {
        word: "ஆழிமுன் அழிவினைத் தவிர்க்கின்",
        meaning:
          "எல்லையற்ற ஆழ்கடலின் முன் ஆணவம் களைந்து மனித அழிப்புச் செயல்களைத் தவிர்த்து நிறுத்தினால் (If, Standing Before the Vast Deep Sea, Humanity Halts Its Destructive Acts)"
      },
      {
        word: "சூழலும் சமமுறக் கடலெலாம் தெளியுமே",
        meaning:
          "கடலோர உயிர்ச்சூழலும் மீண்டும் சமநிலை அடைய, கலங்கிய கடல் முழுவதும் தூய தெளிவு பெற்று ஒளிரும் (As the Coastal Ecosystem Regains Equilibrium, the Entire Ocean Clears Into Luminous Purity)"
      }
    ],
    tamilExplanation:
      "தொல்காப்பிய மரபில் இரங்கலின் தாயகமாகிய நெய்தலில், பரந்து விரிந்த புணரிக் கடல் மனிதன் கொட்டும் நெகிழிக் கழிவுகளாலும் வளிமண்டலத்தில் மிகும் கரிமப் புகைவெப்பத்தாலும் மூச்சுத்திணறிப் புழுங்கும்போது (புணரியும் நெகிழியால் புகைமிகப் புழுங்கிட), கடல்மட்ட உயர்வாலும் கடற்கரை ஆக்கிரமிப்பாலும் பரந்த மணற்கரை மெள்ள அரித்து மறைவதைக் கண்டு நெய்தலுக்குரிய கதிர் மறையும் எற்பகல் பொழுதே மௌனமாய் இரங்கி வருந்துகிறது (மணற்கரை மறைய எற்பகல் இரங்கும்). கடலும் வானும் இணைந்து நடத்தும் நீர்வெளியும் அதன் ஆறு பெரும்பொழுதுகளின் பருவ ஒழுங்கும் தம் இயல்பு தவறி நடுங்குவதைக் காணும்போது (நீர்வெளி அறுவகைப் பருவமும் நடுங்க), உலக மாந்தரின் உள்ளமாகிய பார்மனம் கடலின் பேராழத்தின் முன் பணிவுற்று, உயிர்ப்பரிவோடு ஆழ்ந்த அறவுணர்வில் கரைந்து உருகுகிறது (பார்மனம் பரிவொடு பணிவுற உருகும்). இத்தகைய மனத்திருப்பத்தோடு, எல்லையற்ற ஆழியின் முன் அடக்கத்துடன் நின்று நெகிழி, கழிவு, கரிம உமிழ்வு முதலிய அழிப்புச் செயல்களை மனிதன் தவிர்த்து நிறுத்தினால் (ஆழிமுன் அழிவினைத் தவிர்க்கின்), சிதைந்த நெய்தல் கடலோரச் சூழல் மீண்டும் இயற்கைச் சமநிலையை எட்டி, கலங்கிய கடலெலாம் தன் பண்டைய தூய்மையோடு தெளிந்து ஒளிரும் (சூழலும் சமமுறக் கடலெலாம் தெளியுமே).",
    englishExplanation:
      "As even the vast surging ocean (Punariyum) chokes and swelters (Puzhungida) under human plastics (Negizhiyal) and mounting carbon-smoke (Pugaimiga), and the broad sandy shoreline steadily recedes and vanishes (Manarkarai Maraiya), Neithal's sunset hour—classical home of Irangal—laments in quiet grief (Erpagal Irangum). Watching the marine horizon (Neerveli) and all six dependable coastal seasons tremble out of rhythm (Aruvagai Paruvamum Nadunga), the collective heart of humanity (Paarmanam) melts in remorse, awakened empathy (Parivodu), and humility (Panivura Urugum). If, standing humble before the vastness of the deep sea (Aazhimun), humanity halts its destructive pollution and warming deeds (Azhivinaith Thavirkkin), the coastal ecosystem will settle back into equilibrium (Soozhalum Samamura)—and the entire ocean will clear into luminous purity once more (Kadalelaam Theliyume).",
    greenThinking:
      "In Tolkappiyam, Neithal is the original home of Irangal—standing at sunset before a boundless ocean that makes human ego look tiny. Yet modern industrial hubris has treated the sea as an infinite sink, flooding marine waters with millions of tons of plastics while pumping greenhouse heat into ocean depths (புணரியும் நெகிழியால் புகைமிகப் புழுங்கிட). Rising seas, warming currents, and coastal sand-stripping erase shorelines (மணற்கரை மறைய) and destabilize all six ocean-driven monsoon and wind seasons (நீர்வெளி அறுவகைப் பருவமும் நடுங்க). True Irangal transforms despair at the water's edge into humility before planetary vastness and awakened moral conscience (பார்மனம் பரிவொடு பணிவுற உருகும்). The sea possesses immense self-healing power once we stop overwhelming it: halting single-use plastics, ending toxic marine dumping, protecting sandy coastlines, and cutting carbon emissions (ஆழிமுன் அழிவினைத் தவிர்க்கின்) gives the coastal ecosystem space to rebalance and allows Earth's troubled oceans to clear back into life-sustaining purity (சூழலும் சமமுறக் கடலெலாம் தெளியுமே).",
    quoteTamil:
      "நெகிழியாலும் புகையாலும் புணரி புழுங்கி மணற்கரை மறையும் எற்பகல் இரங்கலே பார்மனத்தைப் பரிவொடு உருக்கும்; ஆழிமுன் அழிவினைத் தவிர்த்தால் சூழலும் சமமுற்றுக் கடலெலாம் தெளியும்.",
    quoteEng:
      "Let the sunset lament of plastic-choked seas and receding shores melt the world's heart into empathy and humility; halt destructive harm before the boundless ocean, and coastal balance and marine clarity will return.",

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
          "Closes on 'தெளியுமே' (Egara Eeru — evoking troubled, polluted seas clearing back into crystal-pure balance; 100% distinct from all 43 prior endings P-01 through P-43)",
        status: "PASS"
      },
      pureIyarseerFootScan: {
        label: "Pure Iyarseer Foot Scan",
        lines: [
          "L1: புணரியும் (கருவிளம்) | நெகிழியால் (கருவிளம்) | புகைமிகப் (கருவிளம்) | புழுங்கிட (கருவிளம்)",
          "L2: மணற்கரை (கருவிளம்) | மறைய (புளிமா) | எற்பகல் (கூவிளம்) | இரங்கும் (புளிமா)",
          "L3: நீர்வெளி (கூவிளம்) | அறுவகைப் (கருவிளம்) | பருவமும் (கருவிளம்) | நடுங்க (புளிமா)",
          "L4: பார்மனம் (கூவிளம்) | பரிவொடு (கருவிளம்) | பணிவுற (கருவிளம்) | உருகும் (புளிமா)",
          "L5: ஆழிமுன் (கூவிளம்) | அழிவினைத் (கருவிளம்) | தவிர்க்கின் (புளிமா)",
          "L6: சூழலும் (கூவிளம்) | சமமுறக் (கருவிளம்) | கடலெலாம் (கருவிளம்) | தெளியுமே (கருவிளம்)"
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
          "L1-L2: புணரியும் / மணற்கரை | L3-L4: நீர்வெளி / பார்மனம் | L5-L6: ஆழிமுன் / சூழலும் (Varukka Edugai)",
        status: "PASS (Exact vowel-length & consonant match)"
      },
      alliteration: {
        label: "Alliteration (Monai)",
        detail:
          "L1: புணரியும்/புகைமிகப்/புழுங்கிட (triple) | L2: மணற்கரை/மறைய | L3: நீர்வெளி/நடுங்க | L4: பார்மனம்/பரிவொடு/பணிவுற (triple) | L5: ஆழிமுன்/அழிவினைத் | L6: சூழலும்/சமமுறக்",
        status: "PASS (All 6 lines)"
      },
      muthalPorulVerification: {
        label: "Muthal Porul Verification",
        land: "புணரி, மணற்கரை, நீர்வெளி, ஆழி, கடலெலாம் (Surging Ocean, Vast Sandy Shoreline, Boundless Marine Horizon & Deep Sea)",
        season: "அறுவகைப் பருவமும் (All Six Seasons)",
        time: "எற்பகல் (Late Afternoon / Sunset)",
        behavioralIrangal:
          "Expresses coastal lament, humility before ocean vastness, awakened empathy & marine renewal purely through concrete action (மணற்கரை மறைய எற்பகல் இரங்கும், பார்மனம் பரிவொடு பணிவுற உருகும், ஆழிமுன் அழிவினைத் தவிர்க்கின், கடலெலாம் தெளியுமே)",
        karupporulExclusion:
          "Neithal's Karupporul elements (கண்டல், புன்னை, ஞாழல், தாழை, நெய்தல், முண்டகம், உவர்க்கழி, மணற்கிணறு, சுறா, முதலை, நண்டு, அன்றில், குருகு, கடற்காகம், பரதவர், நுளையர், மீன், அளம்) cleanly reserved for P-49",
        status: "PASS"
      }
    }
  },

  /* --------------------------------------------------------------------------
     POEM 45 — PALAI (ARID DRYLANDS & WASTELAND · MUTHAL PORUL · IRANGAL)
     -------------------------------------------------------------------------- */
  {
    /* --- A. [POEM_START] COMPLETE 9-FIELD CLASSIFICATION BLUEPRINT --- */
    poemBlueprint: {
      id: "P-45",
      poemNumber: "பாடல் 45 (Poem 45)",
      uripporul:
        "இரங்கல் (Lament, Reckoning & Ecological Renewal: Humility Before Vastness, Empathy & Moral Conscience)",
      porulType: "முதற்பொருள் (Space & Time)",
      tinai: "பாலை (Arid Drylands & Wasteland)",
      nilam:
        "சுரமும் சுரம் சார்ந்த இடமும் — தணல்வெளி, மணல்வெளி, பாழ்வெளி, நிலமெலாம் (Blazing Arid Expanses, Sun-Baked Desert Sands & Spreading Wasteland)",
      perumpozhuthu:
        "இளவேனில், முதுவேனில், பின்பனி — வேனிலும், பின்பனி (Early & Peak Summer and Late-Winter Dew)",
      sirupozhuthu: "நண்பகல் (Midday / High Noon — 10:00 AM to 2:00 PM)",
      stamp:
        "P-45 · இரங்கல் (Lament, Reckoning & Ecological Renewal: Humility Before Vastness, Empathy & Moral Conscience) · முதற்பொருள் (Space & Time) · பாலை (Arid Drylands & Wasteland)"
    },

    /* --- B. QUICK-ACCESS ENGINE KEYS --- */
    id: "P-45",
    number: "45",
    poemNumberLabel: "பாடல் 45 (Poem 45)",
    tinaiKey: "palai",
    tinaiTamil: "பாலை",
    tinaiEng: "Palai — Arid Drylands & Wasteland",
    tinaiFull: "பாலை (Arid Drylands & Wasteland)",
    uripporul:
      "இரங்கல் (Lament, Reckoning & Ecological Renewal: Humility Before Vastness, Empathy & Moral Conscience)",
    porul: "முதற்பொருள் (Space & Time)",
    stamp:
      "P-45 · இரங்கல் (Lament, Reckoning & Ecological Renewal: Humility Before Vastness, Empathy & Moral Conscience) · முதற்பொருள் (Space & Time) · பாலை (Arid Drylands & Wasteland)",
    nilam:
      "சுரமும் சுரம் சார்ந்த இடமும் — தணல்வெளி, மணல்வெளி, பாழ்வெளி, நிலமெலாம் (Blazing Arid Expanses, Sun-Baked Desert Sands & Spreading Wasteland)",
    perumpozhuthu:
      "இளவேனில், முதுவேனில், பின்பனி — வேனிலும், பின்பனி (Early & Peak Summer and Late-Winter Dew)",
    sirupozhuthu: "நண்பகல் (Midday / High Noon — 10:00 AM to 2:00 PM)",

    /* --- C. VISUAL ASSET PATH & CAPTION --- */
    image: "assets/images/intro-p45.jpg",
    imageCaption:
      "நிலம்: சுரமும் சுரம் சார்ந்த இடமும் (தணல்வெளி, மணல்வெளி, பாழ்வெளி, நிலமெலாம்) · பெரும்பொழுது: இளவேனில், முதுவேனில், பின்பனி · சிறுபொழுது: நண்பகல் (10:00 AM – 2:00 PM)",

    /* --- D. [READER_VIEW — வாசகர் பார்வை] --- */
    readerViewLabel: "வாசகர் பார்வை · Reader View",
    lines: [
      "தணல்வெளி தகிக்க வேனிலும் தவித்திட",
      "மணல்வெளி மயங்க நண்பகல் இரங்கும்",
      "பின்பனி குறையப் பாழ்வெளி படர",
      "மென்மனம் கசிந்து மானுடம் பணியும்",
      "ஆசை வேரொடு அடக்கின்",
      "நேசமாய் நிலமெலாம் நனைந்திடக் குளிருமே."
    ],
    transliteration: [
      "Thaṇalveḷi thagikka vēṉilum thavitthiḍa",
      "Maṇalveḷi mayaṅga naṇpagal iraṅgum",
      "Piṉpaṉi kuṟaiyap pāzhveḷi paḍara",
      "Meṉmaṉam kasindhu māṉuḍam paṇiyum",
      "Āsai vēroḍu aḍakkiṉ",
      "Nēsamāy nilamelām naṉaindhiḍak kuḷirumē."
    ],
    glossary: [
      {
        word: "தணல்வெளி தகிக்க",
        meaning: "நெருப்புத் தணல்போல் சுடும் பாலைவெளி எரிந்து தகிக்க (As the Ember-Hot Arid Expanse Blazes)"
      },
      {
        word: "வேனிலும் தவித்திட",
        meaning: "இளவேனில்-முதுவேனில் கோடைப் பருவமே தன் இயல்பு தாண்டிய வெப்பத்தில் தவிக்க (Even Summer Itself Languishes Under Excess Heat)"
      },
      {
        word: "மணல்வெளி மயங்க",
        meaning: "பரந்த மணல்வெளி கானல்நீர் அனலில் மயங்கிச் சுழல (As the Vast Sandy Desert Reels in Heat-Mirage Haze)"
      },
      {
        word: "நண்பகல் இரங்கும்",
        meaning: "பாலையின் உச்சி நண்பகல் பொழுதே உயிர்நிலையின் துயரம் கண்டு இரங்கும் (Even High Noon Laments in Quiet Sorrow)"
      },
      {
        word: "பின்பனி குறையப் பாழ்வெளி படர",
        meaning: "குளிரூட்டும் பின்பனி சுருங்கி, உயிர்ப்பற்ற பாழ்வெளி எங்கும் படர்ந்து விரிய (As Late-Winter Dew Dwindles and Barren Wasteland Spreads)"
      },
      {
        word: "மென்மனம் கசிந்து மானுடம் பணியும்",
        meaning:
          "மென்மையான மனித நெஞ்சம் உயிர்ப்பரிவில் கசிந்துருகி, இயற்கையின் பேருருவின் முன் மானுடம் பணிவுடன் தலைவணங்கும் (Its Tender Heart Melting in Empathy, Humanity Bows in Humility)"
      },
      {
        word: "ஆசை வேரொடு அடக்கின்",
        meaning: "இயற்கையைச் சுரண்டும் எல்லை மீறிய பேராசையை வேரோடு களைந்து அடக்கினால் (If Humanity Curbs Its Destructive Greed Down to the Very Root)"
      },
      {
        word: "நேசமாய் நிலமெலாம் நனைந்திடக் குளிருமே",
        meaning:
          "புவியுடனான ஆழ்ந்த நேசத்தால் மழையும் பனியும் திரும்பி, வறண்ட நிலமெலாம் ஈரத்தில் நனைந்து மீண்டும் குளிர்ச்சி பெறும் (Through Loving Kinship With Earth, Parched Lands Drink Renewing Moisture and Grow Cool Anew)"
      }
    ],
    tamilExplanation:
      "தணல்போல் கொதிக்கும் பாலைவெளி அளவு கடந்து தகிக்கும்போது, அதன் இயல்பான கோடைப் பருவமான வேனிலே தாங்க இயலாது தவிக்கிறது (தணல்வெளி தகிக்க வேனிலும் தவித்திட). கானல் வெப்பத்தில் பரந்த மணல்வெளி மயங்கி நிற்கும் அவலத்தைக் கண்டு, பாலைக்குரிய உச்சி நண்பகல் பொழுதே மௌனமாக இரங்கி வருந்துகிறது (மணல்வெளி மயங்க நண்பகல் இரங்கும்). இரவில் சிறு குளிர்ச்சி தந்து காத்துவந்த பின்பனிப் பருவம் நாளுக்கு நாள் குறையவும், வளநிலங்கள் வறண்டு பாழ்வெளியாய்ப் படர்ந்து விரியவும் காணும்போது (பின்பனி குறையப் பாழ்வெளி படர), மனிதனின் உள்ளத்தில் ஆணவம் கரைந்து மென்மனம் பரிவில் கசிந்துருக, இயற்கையின் பேரளவின் முன் மானுடம் பணிவுடன் தலைவணங்குகிறது (மென்மனம் கசிந்து மானுடம் பணியும்). அத்தகைய அறவுணர்வோடு, புவியைப் பாலையாக்கும் கட்டற்ற பேராசையை வேரோடு களைந்து அடக்கினால் (ஆசை வேரொடு அடக்கின்), இயற்கையுடனான ஆழ்ந்த நேசத்தால் பருவமழையும் பனியும் மீண்டு வந்து, வெப்பம் தகித்த நிலமெலாம் ஈரத்தில் நனைந்து மீண்டும் குளிர்ச்சியும் உயிர்ப்பும் பெறும் (நேசமாய் நிலமெலாம் நனைந்திடக் குளிருமே).",
    englishExplanation:
      "As the ember-hot arid expanse blazes (Thanalveli Thagikka) until even summer itself languishes under unnatural heat (Venilum Thavitthida), and the vast sandy desert reels in shimmering mirage-haze (Manalveli Mayanga), even Palai's scorching high noon laments in quiet sorrow (Nanpagal Irangum). Watching cooling late-winter dew dwindle (Pinpani Kuraiya) while barren wasteland spreads across the horizon (Paazhveli Padara), arrogance dissolves: its tender heart melting in empathy (Menmanam Kasindhu), humanity bows in humility before Earth's vastness (Maanudam Paniyum). If humanity curbs its extractive greed down to the very root (Aasai Verodu Adakkin), loving kinship with the planet (Nesamaay) will invite returning rain and dew—so parched lands drink renewing moisture and grow cool once more (Nilamelaam Nanaindhidak Kulirume).",
    greenThinking:
      "Classical Tamil insight reminds us that Palai is nature's starkest mirror: whenever human excess strips hills, forests, and plains of moisture, Earth reveals the unforgiving face of wasteland (தணல்வெளி தகிக்க வேனிலும் தவித்திட / மணல்வெளி மயங்க நண்பகல் இரங்கும்). Standing before expanding deserts as cooling late-winter dew retreats (பின்பனி குறையப் பாழ்வெளி படர), technology without conscience cannot save us—only Irangal (இரங்கல்): letting quiet grief soften human hardness into empathy and humility before planetary limits (மென்மனம் கசிந்து மானுடம் பணியும்). Because modern desertification and runaway heatwaves grow from the root of limitless consumption and fossil-fuel greed, lasting climate healing requires uprooting excess itself (ஆசை வேரொடு அடக்கின்). When humanity trades domination for loving kinship with Earth—halting deforestation, cutting emissions, and restoring watersheds—even scorched drylands can absorb moisture again, cool down, and rejoin the living cycle (நேசமாய் நிலமெலாம் நனைந்திடக் குளிருமே).",
    quoteTamil:
      "தணல்வெளி தகித்துப் பின்பனி குறையப் பாழ்வெளி படரும் காட்சியே மென்மனம் கசிந்து மானுடத்தைப் பணியச்செய்யும்; ஆசையை வேரோடு அடக்கினால் நேசமாய் நிலமெலாம் நனைந்து குளிரும்.",
    quoteEng:
      "Let the lament of blazing sands and retreating dew melt human arrogance into empathy and humility; uproot limitless greed, and through loving kinship with Earth, even parched lands will drink moisture and grow cool again.",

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
          "Closes on 'குளிருமே' (Egara Eeru — evoking scorched drylands drinking moisture and growing cool anew; 100% distinct from all 44 prior endings P-01 through P-44)",
        status: "PASS"
      },
      pureIyarseerFootScan: {
        label: "Pure Iyarseer Foot Scan",
        lines: [
          "L1: தணல்வெளி (கருவிளம்) | தகிக்க (புளிமா) | வேனிலும் (கூவிளம்) | தவித்திட (கருவிளம்)",
          "L2: மணல்வெளி (கருவிளம்) | மயங்க (புளிமா) | நண்பகல் (கூவிளம்) | இரங்கும் (புளிமா)",
          "L3: பின்பனி (கூவிளம்) | குறையப் (புளிமா) | பாழ்வெளி (கூவிளம்) | படர (புளிமா)",
          "L4: மென்மனம் (கூவிளம்) | கசிந்து (புளிமா) | மானுடம் (கூவிளம்) | பணியும் (புளிமா)",
          "L5: ஆசை (தேமா) | வேரொடு (கூவிளம்) | அடக்கின் (புளிமா)",
          "L6: நேசமாய் (கூவிளம்) | நிலமெலாம் (கருவிளம்) | நனைந்திடக் (கருவிளம்) | குளிருமே (கருவிளம்)"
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
          "L1-L2: தணல்வெளி / மணல்வெளி (plus triple -வெளி echo across L1-L3) | L3-L4: பின்பனி / மென்மனம் | L5-L6: ஆசை / நேசமாய் (Varukka Edugai)",
        status: "PASS (Exact vowel-length & consonant match)"
      },
      alliteration: {
        label: "Alliteration (Monai)",
        detail:
          "L1: தணல்வெளி/தகிக்க/தவித்திட (triple) | L2: மணல்வெளி/மயங்க | L3: பின்பனி/பாழ்வெளி/படர (triple) | L4: மென்மனம்/மானுடம் | L5: ஆசை/அடக்கின் | L6: நேசமாய்/நிலமெலாம்/நனைந்திடக் (triple)",
        status: "PASS (All 6 lines)"
      },
      muthalPorulVerification: {
        label: "Muthal Porul Verification",
        land: "தணல்வெளி, மணல்வெளி, பாழ்வெளி, நிலமெலாம் (Blazing Arid Expanses, Sun-Baked Desert Sands & Spreading Wasteland)",
        season: "வேனிலும், பின்பனி (Early & Peak Summer and Late-Winter Dew)",
        time: "நண்பகல் (Midday / High Noon)",
        behavioralIrangal:
          "Expresses arid lament, humility before vastness, uprooting greed & cooling renewal purely through concrete action (மணல்வெளி மயங்க நண்பகல் இரங்கும், மென்மனம் கசிந்து மானுடம் பணியும், ஆசை வேரொடு அடக்கின், நிலமெலாம் நனைந்திடக் குளிருமே)",
        karupporulExclusion:
          "Palai's Karupporul elements (இலுப்பை, ஓமை, பாலை tree, குரவம், பாதிரி, மராஅம், சுனை, கிணறு, செந்நாய், களிறு, கழுகு, பருந்து, புறா, எயினர், மறவர்) cleanly reserved for P-50",
        status: "PASS"
      }
    }
  },



/* ==========================================================================
     SECTION 5B — IRANGAL × KARUPPORUL (P-46 TO P-50)
     ========================================================================== */

  /* --------------------------------------------------------------------------
     POEM 46 — KURINJI (MOUNTAINS · KARUPPORUL · IRANGAL)
     -------------------------------------------------------------------------- */
  {
    /* --- A. [POEM_START] COMPLETE KARUPPORUL CLASSIFICATION BLUEPRINT --- */
    poemBlueprint: {
      id: "P-46",
      poemNumber: "பாடல் 46 (Poem 46)",
      uripporul:
        "இரங்கல் (Lament, Reckoning & Ecological Renewal: Humility Before Vastness, Empathy & Moral Conscience)",
      porulType: "கருப்பொருள் (Natural & Cultural Elements)",
      tinai: "குறிஞ்சி (Mountains)",
      deity: "சேயோன் / முருகன் (Seyon / Murugan — Guardian of living highland beauty & harmony)",
      water: "அருவி நீர், சுனை நீர் — அருவிநீர் (Mountain waterfalls & headwater springs)",
      trees: "மூங்கில், சந்தனம், வேங்கை, அகில், தேக்கு (Bamboo, Sandalwood, Kino, Eaglewood, Teak)",
      flowers: "காந்தள், குறிஞ்சி (Glory Lily, 12-Year Kurinji)",
      fauna:
        "கரடி, யானை, புலி, சிங்கம் — கரடியும், களிறொடு (Mountain Bear, Bull Elephant, Tiger, Lion)",
      birds: "கிளி, மயில் — கிளியினம், மயிலொடு (Flocks of Parrots, Peacock)",
      people: "குறவர், குறத்தியர், வெற்பன் — குறவரும் (Hill Stewards)",
      food: "தினை, மலைநெல், தேன் (Foxtail Millet, Hill Paddy, Wild Honey)",
      stamp:
        "P-46 · இரங்கல் (Lament, Reckoning & Ecological Renewal: Humility Before Vastness, Empathy & Moral Conscience) · கருப்பொருள் (Natural & Cultural Elements) · குறிஞ்சி (Mountains)"
    },

    /* --- B. QUICK-ACCESS ENGINE KEYS --- */
    id: "P-46",
    number: "46",
    poemNumberLabel: "பாடல் 46 (Poem 46)",
    tinaiKey: "kurinji",
    tinaiTamil: "குறிஞ்சி",
    tinaiEng: "Kurinji — Mountains",
    tinaiFull: "குறிஞ்சி (Mountains)",
    uripporul:
      "இரங்கல் (Lament, Reckoning & Ecological Renewal: Humility Before Vastness, Empathy & Moral Conscience)",
    porul: "கருப்பொருள் (Natural & Cultural Elements)",
    stamp:
      "P-46 · இரங்கல் (Lament, Reckoning & Ecological Renewal: Humility Before Vastness, Empathy & Moral Conscience) · கருப்பொருள் (Natural & Cultural Elements) · குறிஞ்சி (Mountains)",

    /* --- C. VISUAL ASSET PATH & CAPTION --- */
    image: "assets/images/intro-p46.jpg",
    imageCaption:
      "கருப்பொருள் · நீர்: அருவிநீர் · மரம் & பூ: மூங்கில், சந்தனம், வேங்கை, காந்தள், குறிஞ்சி · விலங்கு & பறவை: கரடி, களிறு, கிளியினம், மயில் · மக்கள் & உணவு: குறவரும், தினை, தேன்",

    /* --- D. [READER_VIEW — வாசகர் பார்வை] --- */
    readerViewLabel: "வாசகர் பார்வை · Reader View",
    lines: [
      "மூங்கில் சந்தனம் மணமற இரங்க",
      "வேங்கை காந்தளும் வளமற உதிர்ந்திடும்",
      "கரடியும் களிறொடு கிளியினம் கலங்கிட",
      "பரிவொடு குறவரும் பணிவுற உருகுவர்",
      "அறிவொடு அருவிநீர் அணைத்திடின்",
      "குறிஞ்சியும் மயிலொடு குரலெழ இசைக்குமே."
    ],
    transliteration: [
      "Mūṅgil sandhaṉam maṇamaṟa iraṅga",
      "Vēṅgai kāndhaḷum vaḷamaṟa udhirndhiḍum",
      "Karaḍiyum kaḷiṟoḍu kiḷiyiṉam kalaṅgiḍa",
      "Parivoḍu kuṟavarum paṇivuṟa uruguvar",
      "Aṟivoḍu aruvinīr aṇaitthiḍiṉ",
      "Kuṟiñjiyum mayiloḍu kural'ezha isaikkumē."
    ],
    glossary: [
      {
        word: "மூங்கில் சந்தனம் மணமற இரங்க",
        meaning: "குறிஞ்சியின் மூங்கில் புதர்களும் சந்தன மரங்களும் தம் நறுமணம் அற்று அமைதியில் இரங்கி வருந்த (As Highland Bamboo and Sandalwood Lament in Quiet Grief, Stripped of Fragrance)"
      },
      {
        word: "வேங்கை காந்தளும் வளமற உதிர்ந்திடும்",
        meaning: "பொன்மலர் வேங்கையும் காந்தள் மலர்களும் உயிர்வளம் குன்றி உதிர்ந்து விழும் (Golden Kino and Glory Lilies Shed Away, Stripped of Vitality)"
      },
      {
        word: "கரடியும் களிறொடு கிளியினம் கலங்கிட",
        meaning: "மலைக்கரடிகளும் ஆண் யானைகளும் கிளிக்கூட்டங்களும் வாழிடம் சிதைந்து மனங்கலங்கித் தவிக்க (As Mountain Bears Alongside Bull Elephants and Flocks of Parrots Grow Deeply Distressed)"
      },
      {
        word: "பரிவொடு குறவரும் பணிவுற உருகுவர்",
        meaning: "மலைவாழ் உயிர்களின் துயர் கண்டு ஆழ்ந்த பரிவுடனும் இயற்கையின் முன் பணிவுடனும் குறவர் பெருமக்கள் உள்ளம் உருகுவார்கள் (Moved by Deep Empathy, the Hill Stewards Bow in Humility and Melt in Remorse)"
      },
      {
        word: "அறிவொடு அருவிநீர் அணைத்திடின்",
        meaning: "சூழல் அறவுணர்வுடனும் அறிவுடனும் குறிஞ்சியின் அருவி நீரையும் காட்டையும் அன்பாய் அணைத்துக் காத்தால் (If, With Awakened Ecological Conscience, Humanity Cherishes and Protects the Mountain Waterfalls)"
      },
      {
        word: "குறிஞ்சியும் மயிலொடு குரலெழ இசைக்குமே",
        meaning: "குறிஞ்சி மலர்மலையும் ஆடும் மயில்களும் ஒன்றிணைந்து மீண்டும் உயிர்க்குரல் எழுப்பி இசைக்கும் (Kurinji's Living Highlands Alongside Its Peacocks Will Raise Their Voices and Sing in Harmony Anew)"
      }
    ],
    tamilExplanation:
      "குறிஞ்சி மலைக்காட்டின் இயற்கை இசைக்கருவியான மூங்கிலும், மலைக்கே நறுமணம் சேர்க்கும் சந்தன மரங்களும், அகிலும் தேக்கும் சூழல் சிதைவால் தம் இயற்கை மணம் அற்று அமைதியில் இரங்கி வருந்தும்போது (மூங்கில் சந்தனம் மணமற இரங்க), மலைச்சரிவுகளை ஒளிரச்செய்யும் வேங்கை மலர்களும் காந்தள் பூக்களும் உயிர்வளம் குன்றிப் பூவோடு உதிர்ந்து விழுகின்றன (வேங்கை காந்தளும் வளமற உதிர்ந்திடும்). மரமும் மலரும் வாடியதால் உணவும் நிழலும் அற்று, குறிஞ்சியின் கரடிகளும் வலிமை மிக்க களிறு யானைகளும் கிளிக்கூட்டங்களும் தம் இயல்பு நிலை குலைந்து கலங்கித் தவிக்கின்றன (கரடியும் களிறொடு கிளியினம் கலங்கிட). இவ்வாறு தம்மோடு இணைந்து வாழ்ந்த பல்லுயிர்கள் தவிப்பதைக் காணும்போது, காட்டின் பேராற்றலின் முன் பணிவுற்று, ஆழ்ந்த உயிர்ப்பரிவோடு குறவர் மக்களும் மானுட நெஞ்சமும் கரைந்து உருகுகின்றனர் (பரிவொடு குறவரும் பணிவுற உருகுவர்). இத்தகைய இரங்கலால் விழித்தெழுந்த அறவுணர்வோடும் சூழல் அறிவோடும் மலையின் உயிர்நாடியான அருவிநீரையும் சுனைகளையும் மரமலர்ச் சூழலையும் அன்புடன் அணைத்துப் பேணிக் காத்தால் (அறிவொடு அருவிநீர் அணைத்திடின்), மீண்டும் தழைத்தெழும் குறிஞ்சி மலைமலர்களும் ஆடும் மயில்களும் மூங்கிலோசையும் அருவியொலியும் ஒன்றுகூடி உயிர்க்குரல் எழுப்பி இனிமையாக இசைக்கும் (குறிஞ்சியும் மயிலொடு குரலெழ இசைக்குமே).",
    englishExplanation:
      "When Kurinji's whispering bamboo (Moongil) and fragrant sandalwood (Sandhanam) lament in quiet sorrow—stripped of their living scent (Manamara Iranga)—golden kino (Vengai) and glory lilies (Kaanthalum) lose vitality and shed away (Valamara Udhirndhidum). As mountain bears (Karadiyum), mighty bull elephants (Kalirodu), and flocks of hill parrots (Kiliyinam) fall into bewildered distress across degraded slopes (Kalangida), the hill stewards themselves—moved by deep empathy (Parivodu)—bow in humility before the forest's vastness and melt in remorse (Kuravarum Panivura Uruguvar). Yet if humanity responds with awakened moral wisdom (Arivodu), embracing and safeguarding the mountain waterfalls and headwater springs (Aruvineer Anaitthidin), twelve-year Kurinji alongside dancing peacocks (Kurinjiyum Mayilodu) will lift their living voices and sing in highland symphony once more (Kural'ezha Isaikkume).",
    greenThinking:
      "Every intact mountain forest has a living voice—wind humming through bamboo, waterfalls echoing off granite, parrots calling across canopies, and peacocks heralding mist. When deforestation, timber extraction, and watershed disruption silence those elements, Kurinji's Karupporul itself enters Irangal: trees lose their fragrance (மூங்கில் சந்தனம் மணமற இரங்க), iconic blooms drop prematurely (வேங்கை காந்தளும் வளமற உதிர்ந்திடும்), and bears, elephants, and birds wander disoriented through fragmented corridors (கரடியும் களிறொடு கிளியினம் கலங்கிட). This is what ecologists call the grief of an emptying soundscape. Indigenous hill stewards and conscientious citizens who truly listen feel that silence as a moral call—melting arrogance into humility and empathy (பரிவொடு குறவரும் பணிவுற உருகுவர்). Renewal begins the moment ecological awareness turns into protective embrace of headwater waterfalls, springs, and native highland forests (அறிவொடு அருவிநீர் அணைத்திடின்)—restoring not just trees, but the entire living chorus of Kurinji (குறிஞ்சியும் மயிலொடு குரலெழ இசைக்குமே).",
    quoteTamil:
      "மூங்கிலும் சந்தனமும் மணமற இரங்கி, கரடியொடு களிறும் கிளியும் கலங்கும் துயரமே பரிவும் பணிவும் உருக்கும்; அறிவொடு அருவிநீரை அணைத்துக் காத்தால் குறிஞ்சியும் மயிலொடு குரலெழ இசைக்கும்.",
    quoteEng:
      "When fragrance-stripped bamboo and sandalwood lament and bears, elephants, and parrots grow distressed, empathy melts human pride into humility; cherish mountain waterfalls with awakened wisdom, and Kurinji and its peacocks will sing anew.",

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
          "Closes on 'இசைக்குமே' (Egara Eeru — evoking Kurinji's restored acoustic biodiversity and classical Kurinjippan highland music; 100% distinct from all 45 prior endings P-01 through P-45)",
        status: "PASS"
      },
      pureIyarseerFootScan: {
        label: "Pure Iyarseer Foot Scan",
        lines: [
          "L1: மூங்கில் (தேமா) | சந்தனம் (கூவிளம்) | மணமற (கருவிளம்) | இரங்க (புளிமா)",
          "L2: வேங்கை (தேமா) | காந்தளும் (கூவிளம்) | வளமற (கருவிளம்) | உதிர்ந்திடும் (கருவிளம்)",
          "L3: கரடியும் (கருவிளம்) | களிறொடு (கருவிளம்) | கிளியினம் (கருவிளம்) | கலங்கிட (கருவிளம்)",
          "L4: பரிவொடு (கருவிளம்) | குறவரும் (கருவிளம்) | பணிவுற (கருவிளம்) | உருகுவர் (கருவிளம்)",
          "L5: அறிவொடு (கருவிளம்) | அருவிநீர் (கருவிளம்) | அணைத்திடின் (கருவிளம்)",
          "L6: குறிஞ்சியும் (கருவிளம்) | மயிலொடு (கருவிளம்) | குரலெழ (கருவிளம்) | இசைக்குமே (கருவிளம்)"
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
          "L1-L2: மூங்கில் / வேங்கை | L3-L4: கரடியும் / பரிவொடு (Varukka Edugai) | L5-L6: அறிவொடு / குறிஞ்சியும்",
        status: "PASS (Exact vowel-length & consonant match)"
      },
      alliteration: {
        label: "Alliteration (Monai)",
        detail:
          "L1: மூங்கில்/மணமற | L2: வேங்கை/வளமற | L3: கரடியும்/களிறொடு/கிளியினம்/கலங்கிட (quadruple) | L4: பரிவொடு/பணிவுற | L5: அறிவொடு/அருவிநீர்/அணைத்திடின் (triple) | L6: குறிஞ்சியும்/குரலெழ",
        status: "PASS (All 6 lines)"
      },
      karupporulVerification: {
        label: "Karupporul Verification",
        waterAndFlora: "அருவிநீர், மூங்கில், சந்தனம், வேங்கை, காந்தள், குறிஞ்சி",
        faunaAndBirds: "கரடி, களிறு, கிளியினம், மயில்",
        peopleAndFood: "குறவரும்",
        behavioralIrangal:
          "Expresses highland lament, wildlife distress, empathy, humility & acoustic renewal purely through concrete action (மணமற இரங்க, வளமற உதிர்ந்திடும், கிளியினம் கலங்கிட, பரிவொடு குறவரும் பணிவுற உருகுவர், அறிவொடு அருவிநீர் அணைத்திடின், குறிஞ்சியும் மயிலொடு குரலெழ இசைக்குமே)",
        muthalPorulExclusion:
          "Kurinji's space/time markers (யாமம், கூதிர், முன்பனி, நெடுவரை, சாரல்) cleanly reserved for P-01, P-11, P-21, P-31 & P-41",
        status: "PASS"
      }
    }
  },

  /* --------------------------------------------------------------------------
     POEM 47 — MULLAI (FORESTS & PASTORAL LANDS · KARUPPORUL · IRANGAL)
     -------------------------------------------------------------------------- */
  {
    /* --- A. [POEM_START] COMPLETE KARUPPORUL CLASSIFICATION BLUEPRINT --- */
    poemBlueprint: {
      id: "P-47",
      poemNumber: "பாடல் 47 (Poem 47)",
      uripporul:
        "இரங்கல் (Lament, Reckoning & Ecological Renewal: Humility Before Vastness, Empathy & Moral Conscience)",
      porulType: "கருப்பொருள் (Natural & Cultural Elements)",
      tinai: "முல்லை (Forests & Pastoral Lands)",
      deity: "மாயோன் / திருமால் (Maayon / Thirumal — Guardian of living woodland grace & pastoral kinship)",
      water: "காட்டாறு — கான்புனல் (Jungle streams & woodland rivulets)",
      trees: "குருந்தம், கொன்றை, காயா (Wild Lime, Golden Shower, Ironwood)",
      flowers: "முல்லை, தோன்றி, பிடவம் (Wild Jasmine, Crimson Lily, Pidavam)",
      fauna: "முயல், மான், புலி, ஆனிரை — முயலினம் (Woodland Hares, Deer, Tiger, Cattle Herds)",
      birds: "மயில், காட்டுக்கோழி — மடமயில் (Graceful Peacocks, Jungle Fowl)",
      people:
        "இடையர், ஆயர், ஆய்ச்சியர் — இடையரும், இசை, தொழுவொடு (Pastoral Shepherds, Shepherd's Flute Melody & Cattle-Folds)",
      food: "வரகு, சாமை, பால் — வரகொடு (Native Kodo Millet, Little Millet, Pure Milk)",
      stamp:
        "P-47 · இரங்கல் (Lament, Reckoning & Ecological Renewal: Humility Before Vastness, Empathy & Moral Conscience) · கருப்பொருள் (Natural & Cultural Elements) · முல்லை (Forests & Pastoral Lands)"
    },

    /* --- B. QUICK-ACCESS ENGINE KEYS --- */
    id: "P-47",
    number: "47",
    poemNumberLabel: "பாடல் 47 (Poem 47)",
    tinaiKey: "mullai",
    tinaiTamil: "முல்லை",
    tinaiEng: "Mullai — Forests & Pastoral Lands",
    tinaiFull: "முல்லை (Forests & Pastoral Lands)",
    uripporul:
      "இரங்கல் (Lament, Reckoning & Ecological Renewal: Humility Before Vastness, Empathy & Moral Conscience)",
    porul: "கருப்பொருள் (Natural & Cultural Elements)",
    stamp:
      "P-47 · இரங்கல் (Lament, Reckoning & Ecological Renewal: Humility Before Vastness, Empathy & Moral Conscience) · கருப்பொருள் (Natural & Cultural Elements) · முல்லை (Forests & Pastoral Lands)",

    /* --- C. VISUAL ASSET PATH & CAPTION --- */
    image: "assets/images/intro-p47.jpg",
    imageCaption:
      "கருப்பொருள் · நீர்: கான்புனல் · மரம் & பூ: குருந்தம், கொன்றை, முல்லை, தோன்றி · விலங்கு & பறவை: மடமயில், முயலினம் · மக்கள் & உணவு: இடையரும், இசை, தொழுவொடு, வரகொடு",

    /* --- D. [READER_VIEW — வாசகர் பார்வை] --- */
    readerViewLabel: "வாசகர் பார்வை · Reader View",
    lines: [
      "குருந்தம் கொன்றை கான்புனல் குலைந்திட",
      "வருந்தும் முல்லை தோன்றியும் வதங்கிடும்",
      "மடமயில் நடமற முயலினம் மயங்கிட",
      "இடையரும் இசையற இளகியே இரங்குவர்",
      "தொழுவொடு தழைவளம் தழுவிடின்",
      "செழுமணம் வரகொடு சிறந்திடக் கமழுமே."
    ],
    transliteration: [
      "Kurundham koṉṟai kāṉpuṉal kulaindhiḍa",
      "Varundhum mullai thōṉṟiyum vadhaṅgiḍum",
      "Maḍamayil naḍamaṟa muyaliṉam mayaṅgiḍa",
      "Iḍaiyarum isaiyaṟa iḷagiyē iraṅguvar",
      "Thozhuvoḍu thazhaivaḷam thazhuviḍiṉ",
      "Sezhumaṇam varagoḍu siṟandhiḍak kamazhumē."
    ],
    glossary: [
      {
        word: "குருந்தம் கொன்றை கான்புனல் குலைந்திட",
        meaning: "முல்லைக் காட்டின் குருந்தம், கொன்றை மரங்களும் காட்டாற்று நீரோடையும் நிலைகுலைந்து சிதைய (As Wild Lime, Golden Shower & Jungle Streams Unravel)"
      },
      {
        word: "வருந்தும் முல்லை தோன்றியும் வதங்கிடும்",
        meaning: "துயருற்று வருந்தும் முல்லைக் கொடிகளும் தோன்றி மலர்களும் வாடி வதங்கிப் போகும் (Grieving Wild Jasmine and Crimson Lilies Wither and Droop)"
      },
      {
        word: "மடமயில் நடமற முயலினம் மயங்கிட",
        meaning: "மென்மையான காட்டு மயில்கள் தம் நடனத்தை இழக்க, முயல் கூட்டங்களும் திகைத்து மயங்கித் தவிக்க (As Graceful Woodland Peacocks Lose Their Dance and Hares Grow Bewildered and Faint)"
      },
      {
        word: "இடையரும் இசையற இளகியே இரங்குவர்",
        meaning: "முல்லைக் குழலிசை ஓய்ந்துபோக, இடையர் பெருமக்களும் நெஞ்சம் இளகி ஆழ்ந்த பரிவோடு இரங்குவார்கள் (Their Pastoral Music Falling Silent, the Shepherds Soften in Empathy and Lament)"
      },
      {
        word: "தொழுவொடு தழைவளம் தழுவிடின்",
        meaning: "ஆனிரைத் தொழுவங்களோடு காட்டின் பசுந்தழை வளத்தையும் அன்பும் அறமும் கொண்டு அணைத்துப் பேணினால் (If Humanity Lovingly Embraces Woodland Foliage Alongside Pastoral Folds)"
      },
      {
        word: "செழுமணம் வரகொடு சிறந்திடக் கமழுமே",
        meaning: "மரபு வரகுப் பயிரோடு செழித்து உயர்ந்து, முல்லையின் செழுமையான நறுமணம் காடெங்கும் மீண்டும் கமழ்ந்து பரவும் (Thriving Alongside Native Kodo Millet, Lush Woodland Fragrance Will Breathe Forth Anew)"
      }
    ],
    tamilExplanation:
      "முல்லை நிலத்தின் அடையாளங்களான குருந்த மரங்களும் பொன்மலர் கொன்றைகளும் அவற்றிற்கு உயிரூட்டும் காட்டாறான கான்புனலும் சூழல் அழிவால் நிலைகுலைந்து சிதையும்போது (குருந்தம் கொன்றை கான்புனல் குலைந்திட), உயிர்ச்சூழல் இழந்து வருந்தும் முல்லைப் பூக்களும் செந்தோன்றி மலர்களும் தம் பொலிவு குன்றி வாடி வதங்குகின்றன (வருந்தும் முல்லை தோன்றியும் வதங்கிடும்). காட்டின் நிழலும் நீரும் சுருங்கியதால் மென்மையான காட்டு மயில்கள் தம் எழில் நடனத்தை மறந்து நிற்கவும், முயலினமும் மானினமும் வாழிடப் பாதுகாப்பு அற்று மயங்கித் தவிக்கவும் நேரிடுகிறது (மடமயில் நடமற முயலினம் மயங்கிட). அந்தத் துயர அமைதியில் முல்லை நிலத்து இடையர்களின் குழலிசையும் ஓய்ந்துபோக, இயற்கையின் வேதனையைக் கண்டு அவர்கள் நெஞ்சம் இளகி ஆழ்ந்த உயிர்ப்பரிவோடும் பணிவோடும் இரங்கி வருந்துகின்றனர் (இடையரும் இசையற இளகியே இரங்குவர்). அத்தகைய அறவுணர்வு விழித்தெழுந்து, ஆனிரை வாழும் தொழுவங்களோடு காட்டின் பசுந்தழை வளத்தையும் கான்புனலையும் அன்புடன் தழுவிப் பாதுகாத்தால் (தொழுவொடு தழைவளம் தழுவிடின்), மரபு உணவான வரகுப் பயிரோடு முல்லை நிலம் மீண்டும் சிறந்து, பூக்களும் தழைகளும் வீசும் செழுமணம் வனமெங்கும் புத்துயிரோடு கமழ்ந்து பரவும் (செழுமணம் வரகொடு சிறந்திடக் கமழுமே).",
    englishExplanation:
      "When Mullai's wild lime (Kurundham), golden shower (Kondrai), and nourishing jungle streams (Kaanpunal) unravel (Kulaindhida), grieving wild jasmine (Varundhum Mullai) and crimson lilies (Thondriyum) droop and wither (Vadhangidum). As graceful woodland peacocks lose their joyful dance (Madamayil Nadamara) and forest hares grow bewildered and faint (Muyalinam Mayangida), the pastoral flute falls silent (Isaiyara)—and the shepherds themselves soften in deep empathy and lament (Idaiyarum Ilagiye Iranguvar). Yet if humanity responds with loving stewardship, embracing lush woodland foliage alongside pastoral cattle-folds (Thozhuvodu Thazhaivalam Thazhuvidin), rich natural fragrance (Sezhumanam)—thriving alongside native Kodo millet (Varagodu Sirandhida)—will breathe forth across the living woodland once more (Kamazhume).",
    greenThinking:
      "A living woodland speaks through fragrance, motion, and pastoral song—wild jasmine scenting the breeze, peacocks dancing in clearings, hares darting beneath Kurundham and Kondrai shade, and shepherds playing melodies beside forest streams. When deforestation, grazing-land encroachment, and stream pollution tear those connections apart (குருந்தம் கொன்றை கான்புனல் குலைந்திட / வருந்தும் முல்லை தோன்றியும் வதங்கிடும்), Mullai's Karupporul falls into Irangal: peacocks stop dancing, small herbivores lose cover, and traditional pastoral music hushes into grief (மடமயில் நடமற முயலினம் மயங்கிட / இடையரும் இசையற இளகியே இரங்குவர்). That silence is not just an ecological metric—it is a moral awakening. Pastoral communities and modern society alike survive only when we soften human arrogance and lovingly embrace both livestock commons and native woodland canopies (தொழுவொடு தழைவளம் தழுவிடின்). Protect native trees, revive jungle streams, and honor drought-resilient millets like Varagu, and the woodland's unmistakable wild-jasmine fragrance will return in full vitality (செழுமணம் வரகொடு சிறந்திடக் கமழுமே).",
    quoteTamil:
      "குருந்தமும் கொன்றையும் கான்புனலும் குலைந்து மடமயில் நடமற இடையரும் இசையற இரங்கும் துயரமே நெஞ்சை இளக்கும்; தொழுவொடு தழைவளம் தழுவினால் வரகொடு முல்லைச் செழுமணம் மீண்டும் கமழும்.",
    quoteEng:
      "When wild lime, golden shower, and forest streams unravel until peacocks lose their dance and pastoral flutes fall silent, grief softens the heart; embrace woodland foliage alongside pastoral folds, and rich native fragrance will breathe forth anew.",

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
          "Closes on 'கமழுமே' (Egara Eeru — evoking Mullai's signature wild-jasmine & woodland fragrance breathing forth anew; 100% distinct from all 46 prior endings P-01 through P-46)",
        status: "PASS"
      },
      pureIyarseerFootScan: {
        label: "Pure Iyarseer Foot Scan",
        lines: [
          "L1: குருந்தம் (புளிமா) | கொன்றை (தேமா) | கான்புனல் (கூவிளம்) | குலைந்திட (கருவிளம்)",
          "L2: வருந்தும் (புளிமா) | முல்லை (தேமா) | தோன்றியும் (கூவிளம்) | வதங்கிடும் (கருவிளம்)",
          "L3: மடமயில் (கருவிளம்) | நடமற (கருவிளம்) | முயலினம் (கருவிளம்) | மயங்கிட (கருவிளம்)",
          "L4: இடையரும் (கருவிளம்) | இசையற (கருவிளம்) | இளகியே (கருவிளம்) | இரங்குவர் (கருவிளம்)",
          "L5: தொழுவொடு (கருவிளம்) | தழைவளம் (கருவிளம்) | தழுவிடின் (கருவிளம்)",
          "L6: செழுமணம் (கருவிளம்) | வரகொடு (கருவிளம்) | சிறந்திடக் (கருவிளம்) | கமழுமே (கருவிளம்)"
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
          "L1-L2: குருந்தம் / வருந்தும் (plus internal கொன்றை / தோன்றியும்) | L3-L4: மடமயில் / இடையரும் (plus internal மடமயில் / நடமற) | L5-L6: தொழுவொடு / செழுமணம் (plus quadruple ழு resonance: தொழுவொடு / தழுவிடின் / செழுமணம் / கமழுமே)",
        status: "PASS (Exact vowel-length & consonant match)"
      },
      alliteration: {
        label: "Alliteration (Monai)",
        detail:
          "L1: குருந்தம்/கொன்றை/கான்புனல்/குலைந்திட (quadruple) | L2: வருந்தும்/வதங்கிடும் | L3: மடமயில்/முயலினம்/மயங்கிட (triple) | L4: இடையரும்/இசையற/இளகியே/இரங்குவர் (quadruple) | L5: தொழுவொடு/தழைவளம்/தழுவிடின் (triple) | L6: செழுமணம்/சிறந்திடக்",
        status: "PASS (All 6 lines)"
      },
      karupporulVerification: {
        label: "Karupporul Verification",
        waterAndFlora: "கான்புனல், குருந்தம், கொன்றை, முல்லை, தோன்றி",
        faunaAndBirds: "மடமயில், முயலினம்",
        peopleAndFood: "இடையரும், இசை, தொழுவொடு, வரகொடு",
        behavioralIrangal:
          "Expresses woodland lament, silenced pastoral music, softened empathy & fragrant renewal purely through concrete action (கான்புனல் குலைந்திட, வருந்தும் முல்லை, மடமயில் நடமற, இடையரும் இசையற இளகியே இரங்குவர், தொழுவொடு தழைவளம் தழுவிடின், செழுமணம் வரகொடு சிறந்திடக் கமழுமே)",
        muthalPorulExclusion:
          "Mullai's space/time markers (கார், கார்முகில், மாலை, அந்தி, செம்புலம், செவ்வனம்) cleanly reserved for P-02, P-12, P-22, P-32 & P-42",
        status: "PASS"
      }
    }
  },

  /* --------------------------------------------------------------------------
     POEM 48 — MARUTHAM (FERTILE AGRICULTURAL PLAINS · KARUPPORUL · IRANGAL)
     -------------------------------------------------------------------------- */
  {
    /* --- A. [POEM_START] COMPLETE KARUPPORUL CLASSIFICATION BLUEPRINT --- */
    poemBlueprint: {
      id: "P-48",
      poemNumber: "பாடல் 48 (Poem 48)",
      uripporul:
        "இரங்கல் (Lament, Reckoning & Ecological Renewal: Humility Before Vastness, Empathy & Moral Conscience)",
      porulType: "கருப்பொருள் (Natural & Cultural Elements)",
      tinai: "மருதம் (Fertile Agricultural Plains)",
      deity: "வேந்தன் / இந்திரன் (Venthan / Indiran — Guardian of rains, irrigation harmony & living agrarian grace)",
      water: "ஆறு, குளம், பொய்கை, மனைக்கிணறு — அணைகுளம் (Village tanks, reservoirs & living waterways)",
      trees: "மருதம், காஞ்சி, வஞ்சி — மருதொடு (Arjuna/Marutham Tree, Kanchi, Vanchi)",
      flowers: "கழுநீர், தாமரை, குவளை (Red Water Lily, Lotus, Blue Water Lily)",
      fauna: "கயல், எருமை, நீர்நாய் — கயலினம், எருமை (Freshwater Fish, Water Buffalo, Otter)",
      birds: "அன்னம், நாரை, நீர்க்கோழி — அன்னமும் (Swan, Stork, Waterfowl)",
      people: "உழவர், உழத்தியர், கடையர் — உழவரும், உழத்தியர் (Farmers & Agrarian Women)",
      food: "செந்நெல், வெண்ணெல், கரும்பு — நெல்மணி, கரும்பொடு (Golden Paddy Grains & Sugarcane)",
      stamp:
        "P-48 · இரங்கல் (Lament, Reckoning & Ecological Renewal: Humility Before Vastness, Empathy & Moral Conscience) · கருப்பொருள் (Natural & Cultural Elements) · மருதம் (Fertile Agricultural Plains)"
    },

    /* --- B. QUICK-ACCESS ENGINE KEYS --- */
    id: "P-48",
    number: "48",
    poemNumberLabel: "பாடல் 48 (Poem 48)",
    tinaiKey: "marutham",
    tinaiTamil: "மருதம்",
    tinaiEng: "Marutham — Fertile Agricultural Plains",
    tinaiFull: "மருதம் (Fertile Agricultural Plains)",
    uripporul:
      "இரங்கல் (Lament, Reckoning & Ecological Renewal: Humility Before Vastness, Empathy & Moral Conscience)",
    porul: "கருப்பொருள் (Natural & Cultural Elements)",
    stamp:
      "P-48 · இரங்கல் (Lament, Reckoning & Ecological Renewal: Humility Before Vastness, Empathy & Moral Conscience) · கருப்பொருள் (Natural & Cultural Elements) · மருதம் (Fertile Agricultural Plains)",

    /* --- C. VISUAL ASSET PATH & CAPTION --- */
    image: "assets/images/intro-p48.jpg",
    imageCaption:
      "கருப்பொருள் · நீர்: அணைகுளம் · மரம் & பூ: மருதொடு, கழுநீர், தாமரை · விலங்கு & பறவை: கயலினம், எருமை, அன்னமும் · மக்கள் & உணவு: உழவரும், உழத்தியர், நெல்மணி, கரும்பொடு",

    /* --- D. [READER_VIEW — வாசகர் பார்வை] --- */
    readerViewLabel: "வாசகர் பார்வை · Reader View",
    lines: [
      "கழிவினால் கழுநீர் தாமரை கலங்கிட",
      "அழுதிட மருதொடு அணைகுளம் புலம்பிடும்",
      "கயலினம் எருமை அன்னமும் கசிந்திட",
      "துயரினில் உழவரும் உழத்தியர் துடிப்பர்",
      "கொல்வினை கனிவொடு களையின்",
      "நெல்மணி கரும்பொடு நிறைந்து பொங்குமே."
    ],
    transliteration: [
      "Kazhiviṉāl kazhunīr thāmarai kalaṅgiḍa",
      "Azhudhiḍa marudhoḍu aṇaikuḷam pulampiḍum",
      "Kayaliṉam erumai aṉṉamum kasindhiḍa",
      "Thuyariṉil uzhavarum uzhatthiyar thuḍippar",
      "Kolviṉai kaṉivoḍu kaḷaiyiṉ",
      "Nelmaṇi karumpoḍu niṟaindhu poṅgumē."
    ],
    glossary: [
      {
        word: "கழிவினால் கழுநீர் தாமரை கலங்கிட",
        meaning: "மனிதரின் தொழிற்சாலை மற்றும் வேதிக் கழிவுகளால் மருதத்தின் செங்கழுநீர் மலர்களும் தாமரைகளும் உயிர்த்தவிப்பில் கலங்க (As Human Industrial & Chemical Wastes Throw Red Water Lilies and Lotuses Into Anguish)"
      },
      {
        word: "அழுதிட மருதொடு அணைகுளம் புலம்பிடும்",
        meaning: "நீருயிர்கள் அழுது தவிக்க, கரையோர மருத மரங்களோடு அணைகுளங்களும் ஆழ்ந்த துயரில் புலம்பும் (Weeping in Grief, Marutham Trees Alongside Village Tanks Lament Aloud)"
      },
      {
        word: "கயலினம் எருமை அன்னமும் கசிந்திட",
        meaning: "நன்னீர் கயல் மீன்களும் எருமைகளும் ஏரி அன்னப் பறவைகளும் துயரத்தில் நெகிழ்ந்து கசிய (As Freshwater Fish, Water Buffaloes & Swans Weep in Sorrow)"
      },
      {
        word: "துயரினில் உழவரும் உழத்தியர் துடிப்பர்",
        meaning: "பல்லுயிர்ச் சூழல் சிதையும் ஆழ்ந்த துயரத்தில் உழவர்களும் உழத்தியரும் நெஞ்சு துடித்து இரங்குவார்கள் (Caught in Deep Grief, Farmers and Agrarian Women Ache in Moral Anguish)"
      },
      {
        word: "கொல்வினை கனிவொடு களையின்",
        meaning: "உயிர்ச்சூழலைக் கொல்லும் நச்சுத் தீவினைகளை உயிர்க்கனிவோடும் அறவுணர்வோடும் களைந்து அகற்றினால் (If Humanity Weeds Out Life-Destroying Deeds With Tender Empathy)"
      },
      {
        word: "நெல்மணி கரும்பொடு நிறைந்து பொங்குமே",
        meaning: "விளைநிலம் மீண்டும் உயிர்ப்பு பெற்று, நெல்மணிகளும் கரும்பும் நிறைவோடு செழித்துப் பொங்கும் (Golden Paddy Grains Alongside Sweet Sugarcane Will Swell Full and Overflow in Living Abundance)"
      }
    ],
    tamilExplanation:
      "மனிதனின் தொழிற்சாலைக் கழிவுகளும் அளவற்ற வேதி நஞ்சுகளும் ஆறுகளிலும் பொய்கைகளிலும் கலப்பதால் (கழிவினால்), மருத நிலத்தின் அடையாளங்களான செங்கழுநீர் மலர்களும் தாமரைகளும் வாழ வழியின்றித் துயரத்தில் கலங்கி நிற்கின்றன (கழுநீர் தாமரை கலங்கிட). அந்த உயிர்ப்பேரிழப்பைத் தாங்காமல் இயற்கையே அழுது வருந்த, ஆற்றங்கரை மருத மரங்களோடு பாசன அணைகுளங்களும் மௌனத் துயரத்தில் புலம்புகின்றன (அழுதிட மருதொடு அணைகுளம் புலம்பிடும்). நஞ்சுற்ற நீராலும் அழிந்த வாழிடத்தாலும் கயல் மீனினமும், உழவின் துணைவனான எருமையும், குளங்களில் நீந்திய அன்னப் பறவைகளும் வேதனையில் கசிந்து வாட (கயலினம் எருமை அன்னமும் கசிந்திட), தம் உயிர்மண்ணும் பல்லுயிர்களும் படும் கொடுந்துயரைக் கண்டு உழவர்களும் உழத்தியரும் நெஞ்சம் துடித்து ஆழ்ந்த இரங்கலில் ஆழ்கின்றனர் (துயரினில் உழவரும் உழத்தியர் துடிப்பர்). ஆனால் அந்த இரங்கலே அறவிழிப்பாக மாறி, மருதத்தின் உயிர்ச்சூழலை அழிக்கும் கொல்வினைகளான நச்சுக்கழிவு, வேதி மிகை, நீர்நிலை ஆக்கிரமிப்பு ஆகியவற்றைக் கனிவும் கருணையும் கொண்ட பொறுப்புணர்வோடு களைந்து நீக்கினால் (கொல்வினை கனிவொடு களையின்), துயரம் நீங்கிய வயல்வெளிகளில் நெல்மணிகளும் கரும்பும் மீண்டும் உயிர்நிறைவுடன் செழித்துப் பொங்கித் தழைக்கும் (நெல்மணி கரும்பொடு நிறைந்து பொங்குமே).",
    englishExplanation:
      "When human-made industrial effluents and chemical wastes (Kazhivinaal) throw Marutham's red water-lilies (Kazhuneer) and lotuses (Thaamarai) into distressed turmoil (Kalangida), nature itself weeps in sorrow (Azhudhida)—and riverside Marutham trees (Marudhodu) alongside village irrigation tanks lament aloud (Anaikulam Pulampidum). As freshwater fish (Kayalinam), water buffaloes (Erumai), and lake-dwelling swans (Annamum) grieve and wither under poisoned waters (Kasindhida), farmers (Uzhavarum) and agrarian women (Uzhatthiyar) ache deeply in sorrow and awakened conscience (Thuyarinil Thudippar). Yet if humanity responds with tender empathy (Kanivodu) to weed out those life-destroying practices (Kolvinaik Kalaiyin), golden paddy grains (Nelmani) alongside sweet sugarcane (Karumpodu) will swell full and overflow in living harvest gratitude once more (Niraindhu Pongume).",
    greenThinking:
      "Agricultural wetlands are not sterile food factories—they are breathing communities where aquatic plants, fish, birds, livestock, trees, and farming families share one pulse. When industrial effluents, synthetic pesticides, plastic dumping, and tank encroachment injure that shared circuit, the entire Marutham ecosystem enters Irangal (grief): lilies and lotuses lose clean water (கழிவினால் கழுநீர் தாமரை கலங்கிட), riverside trees and village tanks mourn in degraded silence (அழுதிட மருதொடு அணைகுளம் புலம்பிடும்), and fish, buffaloes, and swans suffer alongside the farming men and women who know the soil's pain firsthand (கயலினம் எருமை அன்னமும் கசிந்திட / துயரினில் உழவரும் உழத்தியர் துடிப்பர்). Moral conscience asks us to treat ecological harm the way a wise farmer treats choking weeds—uprooting destructive habits with compassion and care (கொல்வினை கனிவொடு களையின்). Clean rivers, organic soil care, and protected village tanks transform agrarian sorrow back into the timeless joy of Pongal—overflowing harvests where people and wetlands thrive together (நெல்மணி கரும்பொடு நிறைந்து பொங்குமே).",
    quoteTamil:
      "கழிவினால் கழுநீரும் தாமரையும் கலங்கி, மருதொடு அணைகுளமும் கயலும் அன்னமும் கசிய உழவர் துடிக்கும் துயரமே அறவுணர்வு எழுப்பும்; கொல்வினையைக் கனிவொடு களைந்தால் நெல்மணியும் கரும்பும் நிறைந்து பொங்கும்.",
    quoteEng:
      "When human waste leaves lilies, trees, tanks, fish, swans, and farmers grieving together, let that shared sorrow awaken empathy; weed out life-destroying practices with care, and golden paddy and sugarcane will overflow anew.",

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
          "Closes on 'பொங்குமே' (Egara Eeru — evoking Marutham's brimming Pongal harvest abundance overflowing anew; 100% distinct from all 47 prior endings P-01 through P-47)",
        status: "PASS"
      },
      pureIyarseerFootScan: {
        label: "Pure Iyarseer Foot Scan",
        lines: [
          "L1: கழிவினால் (கருவிளம்) | கழுநீர் (புளிமா) | தாமரை (கூவிளம்) | கலங்கிட (கருவிளம்)",
          "L2: அழுதிட (கருவிளம்) | மருதொடு (கருவிளம்) | அணைகுளம் (கருவிளம்) | புலம்பிடும் (கருவிளம்)",
          "L3: கயலினம் (கருவிளம்) | எருமை (புளிமா) | அன்னமும் (கூவிளம்) | கசிந்திட (கருவிளம்)",
          "L4: துயரினில் (கருவிளம்) | உழவரும் (கருவிளம்) | உழத்தியர் (கருவிளம்) | துடிப்பர் (புளிமா)",
          "L5: கொல்வினை (கூவிளம்) | கனிவொடு (கருவிளம்) | களையின் (புளிமா)",
          "L6: நெல்மணி (கூவிளம்) | கரும்பொடு (கருவிளம்) | நிறைந்து (புளிமா) | பொங்குமே (கூவிளம்)"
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
          "L1-L2: கழிவினால் / அழுதிட (plus internal chime கழிவினால் / கழுநீர் / அழுதிட) | L3-L4: கயலினம் / துயரினில் | L5-L6: கொல்வினை / நெல்மணி",
        status: "PASS (Exact vowel-length & consonant match)"
      },
      alliteration: {
        label: "Alliteration (Monai)",
        detail:
          "L1: கழிவினால்/கழுநீர்/கலங்கிட (triple) | L2: அழுதிட/அணைகுளம் | L3: கயலினம்/கசிந்திட | L4: துயரினில்/துடிப்பர் + உழவரும்/உழத்தியர் (double paired) | L5: கொல்வினை/கனிவொடு/களையின் (triple) | L6: நெல்மணி/நிறைந்து",
        status: "PASS (All 6 lines)"
      },
      karupporulVerification: {
        label: "Karupporul Verification",
        waterAndFlora: "அணைகுளம், மருதொடு, கழுநீர், தாமரை",
        faunaAndBirds: "கயலினம், எருமை, அன்னமும்",
        peopleAndFood: "உழவரும், உழத்தியர், நெல்மணி, கரும்பொடு",
        behavioralIrangal:
          "Expresses agrarian wetland grief, shared human anguish, tender empathy & overflowing harvest renewal purely through concrete action (கழிவினால் கழுநீர் தாமரை கலங்கிட, அழுதிட மருதொடு அணைகுளம் புலம்பிடும், கயலினம் எருமை அன்னமும் கசிந்திட, துயரினில் உழவரும் உழத்தியர் துடிப்பர், கொல்வினை கனிவொடு களையின், நெல்மணி கரும்பொடு நிறைந்து பொங்குமே)",
        muthalPorulExclusion:
          "Marutham's space/time markers (வைகறை, வண்டல், அறுவகைப் பருவமும், சமவெளி, பழனம்) cleanly reserved for P-03, P-13, P-23, P-33 & P-43",
        status: "PASS"
      }
    }
  },


/* --------------------------------------------------------------------------
     POEM 49 — NEITHAL (SEASHORE & COASTAL REGION · KARUPPORUL · IRANGAL)
     -------------------------------------------------------------------------- */
  {
    /* --- A. [POEM_START] COMPLETE KARUPPORUL CLASSIFICATION BLUEPRINT --- */
    poemBlueprint: {
      id: "P-49",
      poemNumber: "பாடல் 49 (Poem 49)",
      uripporul:
        "இரங்கல் (Lament, Reckoning & Ecological Renewal: Humility Before Vastness, Empathy & Moral Conscience)",
      porulType: "கருப்பொருள் (Natural & Cultural Elements)",
      tinai: "நெய்தல் (Seashore & Coastal Region)",
      deity: "வருணன் (Varunan — Guardian of coastal tides, winds & marine equilibrium)",
      water: "மணற்கேணி, உவர்க்கழி — கேணியும், கழியும் (Coastal freshwater sand-wells & tidal backwater lagoons)",
      trees: "கண்டல், புன்னை, ஞாழல் (Mangrove, Coastal Laurelwood, Cassia)",
      flowers: "தாழை, நெய்தல், முண்டகம் (Screwpine, Blue Water Lily, Mundagam)",
      fauna: "நண்டு, சுறா, முதலை — நண்டினம், சுறவொடு (Shore Crabs, Sharks, Crocodile)",
      birds: "குருகு, அன்றில், கடற்காகம் — குருகினம் (Coastal Herons/Curlews, Andril, Seagull)",
      people: "பரதவர், பரத்தியர், நுளையர் — பரதவர் (Coastal Fisherfolk)",
      food: "மீன், உப்புக்குப் பெற்ற பொருள் — மீனொடு (Teeming Marine Fish & Salt-Pan Exchange)",
      stamp:
        "P-49 · இரங்கல் (Lament, Reckoning & Ecological Renewal: Humility Before Vastness, Empathy & Moral Conscience) · கருப்பொருள் (Natural & Cultural Elements) · நெய்தல் (Seashore & Coastal Region)"
    },

    /* --- B. QUICK-ACCESS ENGINE KEYS --- */
    id: "P-49",
    number: "49",
    poemNumberLabel: "பாடல் 49 (Poem 49)",
    tinaiKey: "neithal",
    tinaiTamil: "நெய்தல்",
    tinaiEng: "Neithal — Seashore & Coastal Region",
    tinaiFull: "நெய்தல் (Seashore & Coastal Region)",
    uripporul:
      "இரங்கல் (Lament, Reckoning & Ecological Renewal: Humility Before Vastness, Empathy & Moral Conscience)",
    porul: "கருப்பொருள் (Natural & Cultural Elements)",
    stamp:
      "P-49 · இரங்கல் (Lament, Reckoning & Ecological Renewal: Humility Before Vastness, Empathy & Moral Conscience) · கருப்பொருள் (Natural & Cultural Elements) · நெய்தல் (Seashore & Coastal Region)",

    /* --- C. VISUAL ASSET PATH & CAPTION --- */
    image: "assets/images/intro-p49.jpg",
    imageCaption:
      "கருப்பொருள் · நீர்: கேணியும், கழியும் · மரம் & பூ: கண்டல், புன்னை, தாழை, நெய்தலும் · விலங்கு & பறவை: நண்டினம், சுறவொடு, குருகினம் · மக்கள் & உணவு: பரதவர், மீனொடு",

    /* --- D. [READER_VIEW — வாசகர் பார்வை] --- */
    readerViewLabel: "வாசகர் பார்வை · Reader View",
    lines: [
      "கண்டல் புன்னை நச்சுநீர் கெடுக்க",
      "நண்டினம் சுறவொடு நடுங்கியே நலிந்திடும்",
      "கருநெய் தாழை நெய்தலும் கறையுற",
      "குருகினம் கதறிடப் பரதவர் கசிவர்",
      "நாணியே நெறியொடு திருந்தின்",
      "கேணியும் கழியும் மீனொடு மிளிருமே."
    ],
    transliteration: [
      "Kaṇḍal puṉṉai nacchuṉīr keḍukka",
      "Naṇḍiṉam suṟavoḍu naḍuṅgiyē nalindhiḍum",
      "Karuney thāzhai neydhalum kaṟaiyuṟa",
      "Kurugiṉam kadhaṟiḍap paradhavar kasivar",
      "Nāṇiyē neṟiyoḍu thirundhiṉ",
      "Kēṇiyum kazhiyum mīṉoḍu miḷirumē."
    ],
    glossary: [
      {
        word: "கண்டல் புன்னை நச்சுநீர் கெடுக்க",
        meaning:
          "நெய்தல் கரையைக் காக்கும் கண்டல் மரங்களையும் புன்னை மரங்களையும் மனிதனின் நச்சுக்கழிவு நீர் சிதைத்துக் கெடுக்க (As Human Toxic Effluents Ruin Coastal Mangroves and Laurelwood Trees)"
      },
      {
        word: "நண்டினம் சுறவொடு நடுங்கியே நலிந்திடும்",
        meaning:
          "கரையோர நண்டுக் கூட்டங்களும் கடல் சுறாக்களும் உயிர்ப்பாதுகாப்பு இழந்து நடுங்கி நலிந்து போகும் (Shore Crabs Alongside Sea-Sharks Tremble and Pine Away)"
      },
      {
        word: "கருநெய் தாழை நெய்தலும் கறையுற",
        meaning:
          "கடலில் கசியும் கருநெய் (எண்ணெய்க் கழிவு) தாழை மலர்களையும் நெய்தல் பூக்களையும் கருங்கறை படியச் செய்ய (As Crude-Oil Spills Stain Coastal Screwpine and Blue Neithal Blossoms Dark)"
      },
      {
        word: "குருகினம் கதறிடப் பரதவர் கசிவர்",
        meaning:
          "நீர்ப்பறவைகளான குருகினம் துயரத்தில் கதறி ஒலிக்க, அதனைக் காணும் பரதவர் மக்களும் நெஞ்சம் கசிந்து கண்ணீர் உகுப்பார்கள் (As Coastal Birds Cry Out in Grief, Fisherfolk Melt in Tears and Empathy)"
      },
      {
        word: "நாணியே நெறியொடு திருந்தின்",
        meaning:
          "இயற்கைக்கு இழைத்த தீங்கினை எண்ணி அறநாணத்துடன் தலைகுனிந்து, ஒழுக்க நெறியோடு மனிதன் தன்னைத் திருத்திக்கொண்டால் (If, Humbled in Moral Conscience, Humanity Amends Its Ways in Ethical Order)"
      },
      {
        word: "கேணியும் கழியும் மீனொடு மிளிருமே",
        meaning:
          "கடற்கரை மணற்கேணிகளும் உவர்க்கழிகளும் துள்ளும் மீன்களோடு சேர்ந்து மீண்டும் உயிர்ப்பொலிவுடன் ஒளிர்ந்து மிளிரும் (Coastal Freshwater Sand-Wells and Tidal Lagoons, Together With Teeming Fish, Will Shimmer Vividly Anew)"
      }
    ],
    tamilExplanation:
      "தொல்காப்பியத்தில் இரங்கலின் இயல்பான நிலமாகிய நெய்தலில், கடற்கரைக்குக் கவசமாக நிற்கும் கண்டல் காடுகளையும் புன்னை மரங்களையும் தொழிற்சாலை மற்றும் நகர நச்சுநீர் அழித்துக் கெடுக்கும்போது (கண்டல் புன்னை நச்சுநீர் கெடுக்க), அவற்றை நம்பி வாழும் கரையோர நண்டினமும் கடலின் சுறாக்களும் வாழிடமும் உணவும் குலைந்து நடுங்கியபடி நலிந்து போகின்றன (நண்டினம் சுறவொடு நடுங்கியே நலிந்திடும்). கடற்பரப்பில் கசியும் கருநெய் எண்ணெய்க் கழிவுகள் மணல்வெளித் தாழை மரங்களையும் நீல நெய்தல் மலர்களையும் மூச்சுத்திணறும்படி கருங்கறை படியச்செய்கின்றன (கருநெய் தாழை நெய்தலும் கறையுற). சிறகுகளில் எண்ணெய் படிந்து நீர்ப்பறவைகளான குருகினம் வேதனையால் கதறி அழும் அந்தத் துயரக் காட்சியைக் காணும்போது, கடலோடு வாழும் பரதவர் மக்களும் மானுட நெஞ்சமும் ஆழ்ந்த உயிர்ப்பரிவில் கரைந்து கண்ணீர் கசிகின்றனர் (குருகினம் கதறிடப் பரதவர் கசிவர்). அந்த இரங்கலே உள்ளத்தில் அறநாணத்தையும் பொறுப்புணர்வையும் விதைத்து, இயற்கைக்கு இழைத்த தவறுக்கு நாணி ஒழுக்க நெறியோடு மனிதன் தன்னைத் திருத்திக்கொண்டால் (நாணியே நெறியொடு திருந்தின்), நெய்தலின் தூய மணற்கேணிகளும் உவர்க்கழி முகங்களும் துள்ளி விளையாடும் மீனினத்தோடு சேர்ந்து மீண்டும் உயிர்ப்பொலிவுடன் ஒளிர்ந்து மிளிரும் (கேணியும் கழியும் மீனொடு மிளிருமே).",
    englishExplanation:
      "When human-made toxic effluents (Nacchuneer) ruin Neithal's protective mangroves (Kandal) and coastal laurelwood trees (Punnai Kedukka), shore crabs (Nandinam) alongside sea-sharks (Suravodu) tremble and pine away in degraded waters (Nadungiye Nalindhidum). As leaking crude oil (Karuney) stains fragrant coastal screwpine (Thaazhai) and blue Neithal blossoms dark (Neydhalum Karaiyura), oil-stricken coastal birds cry out in agony (Kuruginam Kadharida)—and fisherfolk watching their living sea suffer melt in tears and awakened empathy (Paradhavar Kasivar). Yet if humanity feels that quiet moral conscience (Naaniye), bows in humility, and amends its ways in ethical restraint (Neriyodu Thirundhin), Neithal's delicate freshwater sand-wells (Keniyum) and tidal backwaters (Kazhiyum)—together with teeming marine fish (Meenodu)—will gleam and shimmer back to radiant life (Milirume).",
    greenThinking:
      "Every coastal ecosystem survives along razor-thin ecological margins: mangroves filter runoff and buffer storms, shore crabs aerate tidal mudflats, freshwater sand-wells hold drinkable water mere meters from brine, and lagoons nurture juvenile fish that sustain coastal communities. When industrial toxic effluents and marine oil spills strike those living elements (கண்டல் புன்னை நச்சுநீர் கெடுக்க / கருநெய் தாழை நெய்தலும் கறையுற), Neithal's Karupporul cries out in unmistakable Irangal—crabs and sharks weaken, oil-coated seabirds wail along fouled shores, and fisherfolk weep for a sea that has fed generations (நண்டினம் சுறவொடு நடுங்கியே நலிந்திடும் / குருகினம் கதறிடப் பரதவர் கசிவர்). Classical Tamil ethics names the turning point நாணம் (Naanam)—not empty embarrassment, but moral conscience: the quiet humility that refuses to keep harming what sustains life (நாணியே நெறியொடு திருந்தின்). Halt toxic coastal discharges, prevent marine oil and plastic pollution, and restore mangrove and lagoon corridors, and Neithal's sand-wells, backwaters, and fish nurseries will gleam back into vibrant life (கேணியும் கழியும் மீனொடு மிளிருமே).",
    quoteTamil:
      "நச்சுநீரும் கருநெய்யும் கண்டலும் தாழையும் கெடுத்து, குருகினம் கதறப் பரதவர் கசியும் துயரமே அறநாணம் எழுப்பும்; நெறியொடு திருந்தினால் கேணியும் கழியும் மீனொடு மீண்டும் மிளிரும்.",
    quoteEng:
      "When toxic effluents and oil spills wound mangroves, lilies, crabs, birds, and fisherfolk alike, let shared grief awaken moral conscience; reform in ethical order, and coastal wells, lagoons, and fish will shimmer back to life.",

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
          "Closes on 'மிளிருமே' (Egara Eeru — evoking sun-kissed sand-wells, lagoons, and silver fish shimmering vividly back to life; 100% distinct from all 48 prior endings P-01 through P-48)",
        status: "PASS"
      },
      pureIyarseerFootScan: {
        label: "Pure Iyarseer Foot Scan",
        lines: [
          "L1: கண்டல் (தேமா) | புன்னை (தேமா) | நச்சுநீர் (கூவிளம்) | கெடுக்க (புளிமா)",
          "L2: நண்டினம் (கூவிளம்) | சுறவொடு (கருவிளம்) | நடுங்கியே (கருவிளம்) | நலிந்திடும் (கருவிளம்)",
          "L3: கருநெய் (புளிமா) | தாழை (தேமா) | நெய்தலும் (கூவிளம்) | கறையுற (கருவிளம்)",
          "L4: குருகினம் (கருவிளம்) | கதறிடப் (கருவிளம்) | பரதவர் (கருவிளம்) | கசிவர் (புளிமா)",
          "L5: நாணியே (கூவிளம்) | நெறியொடு (கருவிளம்) | திருந்தின் (புளிமா)",
          "L6: கேணியும் (கூவிளம்) | கழியும் (புளிமா) | மீனொடு (கூவிளம்) | மிளிருமே (கருவிளம்)"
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
          "L1-L2: கண்டல் / நண்டினம் | L3-L4: கருநெய் / குருகினம் (plus internal chime கருநெய் / நெய்தலும்) | L5-L6: நாணியே / கேணியும்",
        status: "PASS (Exact vowel-length & consonant match)"
      },
      alliteration: {
        label: "Alliteration (Monai)",
        detail:
          "L1: கண்டல்/கெடுக்க | L2: நண்டினம்/நடுங்கியே/நலிந்திடும் (triple) | L3: கருநெய்/கறையுற | L4: குருகினம்/கதறிடப்/கசிவர் (triple) | L5: நாணியே/நெறியொடு | L6: கேணியும்/கழியும் + மீனொடு/மிளிருமே (double paired)",
        status: "PASS (All 6 lines)"
      },
      karupporulVerification: {
        label: "Karupporul Verification",
        waterAndFlora: "கேணியும், கழியும், கண்டல், புன்னை, தாழை, நெய்தலும்",
        faunaAndBirds: "நண்டினம், சுறவொடு, குருகினம்",
        peopleAndFood: "பரதவர், மீனொடு",
        behavioralIrangal:
          "Expresses coastal grief, oil-spill and effluent distress, moral conscience (Naanam) & shimmering marine renewal purely through concrete action (கண்டல் புன்னை நச்சுநீர் கெடுக்க, நண்டினம் சுறவொடு நடுங்கியே நலிந்திடும், குருகினம் கதறிடப் பரதவர் கசிவர், நாணியே நெறியொடு திருந்தின், கேணியும் கழியும் மீனொடு மிளிருமே)",
        muthalPorulExclusion:
          "Neithal's space/time markers (எற்பாடு, எற்பகல், அறுவகைப் பருவமும், புணரி, ஆழி, மணற்கரை, நீர்வெளி) cleanly reserved for P-04, P-14, P-24, P-34 & P-44",
        status: "PASS"
      }
    }
  },

  /* --------------------------------------------------------------------------
     POEM 50 — PALAI (ARID DRYLANDS & WASTELAND · KARUPPORUL · IRANGAL · GRAND FINALE)
     -------------------------------------------------------------------------- */
  {
    /* --- A. [POEM_START] COMPLETE KARUPPORUL CLASSIFICATION BLUEPRINT --- */
    poemBlueprint: {
      id: "P-50",
      poemNumber: "பாடல் 50 (Poem 50 — Grand Finale)",
      uripporul:
        "இரங்கல் (Lament, Reckoning & Ecological Renewal: Humility Before Vastness, Empathy & Moral Conscience)",
      porulType: "கருப்பொருள் (Natural & Cultural Elements)",
      tinai: "பாலை (Arid Drylands & Wasteland)",
      deity: "கொற்றவை (Kottravai — Guardian of unyielding moral courage, endurance & compassion under scarcity)",
      water: "வற்றிய சுனை, வற்றிய கிணறு — வறுசுனை (Drying desert springs & scarce waterholes)",
      trees: "ஓமை, இலுப்பை, பாலை (Omai, Mahua, Ivory Tree)",
      flowers: "பாதிரி, குரவம், மராஅம் — பாதிரி, குரவமும் (Trumpet Flower, Bottle-Flower, Maraam)",
      fauna:
        "வலியிழந்த யானை (களிறு & பிடி), புலி, செந்நாய் — பிடியொடு, களிறொடு (Female Elephant Mate, Thirsty Bull Elephant, Tiger, Wild Dog)",
      birds: "புறா, கழுகு, பருந்து — புறவினம் (Flocks of Dryland Doves, Eagle, Kite)",
      people: "எயினர், எயிற்றியர், மறவர் — எயினரும், துடியொலி (Dryland Dwellers & Ancestral Thudi Drum)",
      food: "வழிப்பறிப் பொருள் / பகிர்வுணவு — பகிர்வொடு (Compassionate Sharing & Zero-Waste Solidarity)",
      stamp:
        "P-50 · இரங்கல் (Lament, Reckoning & Ecological Renewal: Humility Before Vastness, Empathy & Moral Conscience) · கருப்பொருள் (Natural & Cultural Elements) · பாலை (Arid Drylands & Wasteland)"
    },

    /* --- B. QUICK-ACCESS ENGINE KEYS --- */
    id: "P-50",
    number: "50",
    poemNumberLabel: "பாடல் 50 (Poem 50 — Grand Finale)",
    tinaiKey: "palai",
    tinaiTamil: "பாலை",
    tinaiEng: "Palai — Arid Drylands & Wasteland",
    tinaiFull: "பாலை (Arid Drylands & Wasteland)",
    uripporul:
      "இரங்கல் (Lament, Reckoning & Ecological Renewal: Humility Before Vastness, Empathy & Moral Conscience)",
    porul: "கருப்பொருள் (Natural & Cultural Elements)",
    stamp:
      "P-50 · இரங்கல் (Lament, Reckoning & Ecological Renewal: Humility Before Vastness, Empathy & Moral Conscience) · கருப்பொருள் (Natural & Cultural Elements) · பாலை (Arid Drylands & Wasteland)",

    /* --- C. VISUAL ASSET PATH & CAPTION --- */
    image: "assets/images/intro-p50.jpg",
    imageCaption:
      "கருப்பொருள் · நீர்: வறுசுனை · மரம் & பூ: ஓமை, பாதிரி, குரவமும், பசுமரம் · விலங்கு & பறவை: பிடியொடு, களிறொடு, புறவினம் · மக்கள் & பண்பாடு: எயினரும், துடியொலி, பகிர்வொடு",

    /* --- D. [READER_VIEW — வாசகர் பார்வை] --- */
    readerViewLabel: "வாசகர் பார்வை · Reader View",
    lines: [
      "ஓமை பாதிரி வறுசுனை ஒடுங்க",
      "தீமை தீண்டியே குரவமும் தளர்ந்திடும்",
      "பிடியொடு களிறொடு புறவினம் பதறிட",
      "துடியொலி தணிந்திட எயினரும் வருந்துவர்",
      "பகிர்வொடு பசுமரம் வளர்த்திடின்",
      "அகிலமும் அருளொடு அமைந்து வாழுமே."
    ],
    transliteration: [
      "Ōmai pādhiri vaṟusuṉai oḍuṅga",
      "Thīmai thīṇḍiyē kuravamum thaḷarndhiḍum",
      "Piḍiyoḍu kaḷiṟoḍu puṟaviṉam padhaṟiḍa",
      "Thuḍiyoli thaṇindhiḍa eyiṉarum varundhuvar",
      "Pagirvoḍu pasumaram vaḷartthiḍiṉ",
      "Agilamum aruḷoḍu amaindhu vāzhumē."
    ],
    glossary: [
      {
        word: "ஓமை பாதிரி வறுசுனை ஒடுங்க",
        meaning:
          "பாலை நிலத்தின் ஓமை மரமும் பாதிரிப் பூவும் வற்றிச் சுருங்கும் சுனைநீரும் வலிமை குன்றி ஒடுங்க (As Palai's Omai Tree, Trumpet-Flower & Drying Springs Shrink in Exhaustion)"
      },
      {
        word: "தீமை தீண்டியே குரவமும் தளர்ந்திடும்",
        meaning:
          "மனிதனின் சூழல் தீவினைகள் தீண்டியதால் வறட்சியிலும் பூக்கும் குரவ மலரும் தளர்ந்து வாடும் (Touched by Human-Induced Harm, Even Drought-Hardy Kuravam Blossoms Droop)"
      },
      {
        word: "பிடியொடு களிறொடு புறவினம் பதறிட",
        meaning:
          "தாகத்தால் தவிக்கும் பெண் யானையும் (பிடி) ஆண் யானையும் (களிறு) புறாக்கூட்டங்களும் நீரின்றிப் பதறித் தவிக்க (As Female Elephants, Bull Elephants & Flocks of Doves Anguish in Thirst)"
      },
      {
        word: "துடியொலி தணிந்திட எயினரும் வருந்துவர்",
        meaning:
          "பாலையின் துடிப்பறை ஓசை ஓய்ந்து தணிய, பாலைவாழ் எயினர் மக்களும் ஆழ்ந்த துயரில் வருந்துவார்கள் (As the Ancestral Thudi Drum Grows Hushed, Dryland Dwellers Grieve Deeply)"
      },
      {
        word: "பகிர்வொடு பசுமரம் வளர்த்திடின்",
        meaning:
          "தன்னலம் விடுத்துப் பகிர்வுணர்வோடும் உயிர்ப்பரிவோடும் பசுமரங்களை நட்டு வளர்த்துக் காத்தால் (If, Through Compassionate Sharing, Humanity Nurtures Living Green Trees)"
      },
      {
        word: "அகிலமும் அருளொடு அமைந்து வாழுமே",
        meaning:
          "ஐந்திணை கொண்ட இந்த அகிலம் முழுவதும் இயற்கையின் அருளோடும் அமைதியோடும் இணைந்து என்றென்றும் செழித்து வாழும் (The Entire Living World, Settling Into Grace and Harmony, Will Live On and Thrive)"
      }
    ],
    tamilExplanation:
      "கடும் வறட்சியையும் தாங்கி நிற்கும் பாலை நிலத்தின் ஓமை மரமும், பாதிரி மலரும், அரிய நீரூற்றான வறுசுனையும் சூழல் சிதைவால் உயிர்சுருங்கி ஒடுங்கும்போது (ஓமை பாதிரி வறுசுனை ஒடுங்க), மனிதனின் எல்லை மீறிய சூழல் தீமைகள் தீண்டியதால் இயல்பாய்த் தாக்குப்பிடிக்கும் குரவ மலர்களும் வலுவிழந்து தளர்ந்து விழுகின்றன (தீமை தீண்டியே குரவமும் தளர்ந்திடும்). நீரும் நிழலும் அருகிப்போனதால், வறட்சியிலும் தன் துணைக்கு மரவுரி உரித்து ஊட்டும் அன்புடைய ஆண் யானையாகிய களிறும், அதன் துணையான பெண் யானை பிடியும், பாலைப் புறாக்கூட்டங்களும் உயிர்வாழ வழியின்றிப் பதறித் தவிக்கின்றன (பிடியொடு களிறொடு புறவினம் பதறிட). உயிர்களின் இத்துயரத்தைக் கண்டு பாலை நிலத்து வீர இசையான துடிப்பறையின் ஒலியே அமைதியில் தணிந்துபோக, எயினர் மக்களும் மானுட நெஞ்சமும் ஆழ்ந்த இரங்கலில் வருந்துகின்றனர் (துடியொலி தணிந்திட எயினரும் வருந்துவர்). அந்த ஆழ்ந்த இரங்கலே உயிர்ப்பகிர்வாக மாறி, தன்னலமும் வீணடிப்பும் களைந்து, உயிர்களுடனான பகிர்வுணர்வோடு பசுமரங்களையும் வேர்க்காப்பையும் நட்டு வளர்த்துப் பேணினால் (பகிர்வொடு பசுமரம் வளர்த்திடின்), பாலை மட்டுமன்றி ஐந்திணைத் தழுவிய இந்த அகிலம் முழுவதும் இயற்கையின் அருளோடும் சமநிலை அமைதியோடும் இணைந்து தலைமுறைகள் தாண்டி என்றென்றும் வாழும் (அகிலமும் அருளொடு அமைந்து வாழுமே).",
    englishExplanation:
      "When even drought-hardy Palai's Omai tree, trumpet-flower (Paathiri), and drying desert springs (Varusunai) shrink in exhaustion (Odunga), and human-driven ecological harm (Theemai Theendiye) causes resilient Kuravam blossoms to droop (Thalarndhidum), thirsty female elephants (Pidiyodu), bull elephants (Kalirodu), and flocks of dryland doves (Puravinam) tremble in anguish (Padharida). As Palai's ancestral Thudi drumbeat grows hushed in sorrow (Thudiyoli Thanindhida), dryland dwellers (Eyinarum) grieve deeply in awakened Irangal (Varundhuvar). Yet if that shared sorrow transforms into zero-waste solidarity and compassionate sharing (Pagirvodu)—nurturing living green trees and watersheds across wounded ground (Pasumaram Valartthidin)—not merely Palai, but the entire living world (Agilamum), settling into grace and equilibrium (Arulodu Amaindhu), will live on and thrive (Vaazhume).",
    greenThinking:
      "In Sangam literature, Palai holds one of humanity's most moving portraits of empathy under scarcity: a thirsty bull elephant (களிறு) stripping moist tree bark to feed its mate (பிடி) before drinking itself. Yet when human-induced desertification, groundwater depletion, and relentless warming push even dryland trees and springs past their breaking point (ஓமை பாதிரி வறுசுனை ஒடுங்க / தீமை தீண்டியே குரவமும் தளர்ந்திடும்), that fragile circle of survival fractures—leaving elephants, doves, and dryland communities hushed in grief (பிடியொடு களிறொடு புறவினம் பதறிட / துடியொலி தணிந்திட எயினரும் வருந்துவர்). As the closing poem of Ulaga Tinai Kappiyam, P-50 distills all fifty verses into one planetary covenant: இரங்கல் (Irangal) is not the end of hope—it is the birth of பகிர்வு (Pagirvu — compassionate sharing, zero-waste restraint, and active restoration). Whenever humanity chooses sharing over hoarding and plants living green roots back into weary earth (பகிர்வொடு பசுமரம் வளர்த்திடின்), desert drift reverses—and all five worlds of this living Earth settle back into grace and endure for generations to come (அகிலமும் அருளொடு அமைந்து வாழுமே).",
    quoteTamil:
      "ஓமையும் பாதிரியும் சுனையும் ஒடுங்கி, பிடியொடு களிறும் புறாவும் பதறித் துடியொலி தணியும் துயரமே பகிர்வுணர்வு எழுப்பும்; பகிர்வொடு பசுமரம் வளர்த்தால் அகிலமும் அருளொடு அமைந்து வாழும்.",
    quoteEng:
      "When dryland trees, springs, elephants, doves, and ancestral drums fall hushed in sorrow, let grief awaken compassionate sharing; nurture living trees together, and the entire world will settle into grace and live on.",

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
          "Closes on 'வாழுமே' (Egara Eeru — the crowning 50th benediction closing the entire Ulaga Tinai Kappiyam on enduring planetary life; 100% distinct from all 49 prior endings P-01 through P-49)",
        status: "PASS"
      },
      pureIyarseerFootScan: {
        label: "Pure Iyarseer Foot Scan",
        lines: [
          "L1: ஓமை (தேமா) | பாதிரி (கூவிளம்) | வறுசுனை (கருவிளம்) | ஒடுங்க (புளிமா)",
          "L2: தீமை (தேமா) | தீண்டியே (கூவிளம்) | குரவமும் (கருவிளம்) | தளர்ந்திடும் (கருவிளம்)",
          "L3: பிடியொடு (கருவிளம்) | களிறொடு (கருவிளம்) | புறவினம் (கருவிளம்) | பதறிட (கருவிளம்)",
          "L4: துடியொலி (கருவிளம்) | தணிந்திட (கருவிளம்) | எயினரும் (கருவிளம்) | வருந்துவர் (கருவிளம்)",
          "L5: பகிர்வொடு (கருவிளம்) | பசுமரம் (கருவிளம்) | வளர்த்திடின் (கருவிளம்)",
          "L6: அகிலமும் (கருவிளம்) | அருளொடு (கருவிளம்) | அமைந்து (புளிமா) | வாழுமே (கூவிளம்)"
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
          "L1-L2: ஓமை / தீமை | L3-L4: பிடியொடு / துடியொலி (plus internal chime பிடியொடு களிறொடு) | L5-L6: பகிர்வொடு / அகிலமும்",
        status: "PASS (Exact vowel-length & consonant match)"
      },
      alliteration: {
        label: "Alliteration (Monai)",
        detail:
          "L1: ஓமை/ஒடுங்க | L2: தீமை/தீண்டியே/தளர்ந்திடும் (triple) | L3: பிடியொடு/புறவினம்/பதறிட (triple) | L4: துடியொலி/தணிந்திட | L5: பகிர்வொடு/பசுமரம் | L6: அகிலமும்/அருளொடு/அமைந்து (triple)",
        status: "PASS (All 6 lines)"
      },
      karupporulVerification: {
        label: "Karupporul Verification",
        waterAndFlora: "வறுசுனை, ஓமை, பாதிரி, குரவமும், பசுமரம்",
        faunaAndBirds: "பிடியொடு, களிறொடு, புறவினம்",
        peopleAndFood: "எயினரும், துடியொலி",
        behavioralIrangal:
          "Expresses dryland grief, hushed ancestral music, compassionate sharing & planetary benediction purely through concrete action (ஓமை பாதிரி வறுசுனை ஒடுங்க, பிடியொடு களிறொடு புறவினம் பதறிட, துடியொலி தணிந்திட எயினரும் வருந்துவர், பகிர்வொடு பசுமரம் வளர்த்திடின், அகிலமும் அருளொடு அமைந்து வாழுமே)",
        muthalPorulExclusion:
          "Palai's space/time markers (வேனில், பின்பனி, நண்பகல், சுரம், தணல்வெளி, மணல்வெளி, பாழ்வெளி) cleanly reserved for P-05, P-15, P-25, P-35 & P-45",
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
          "Section 3B (Karupporul, P-26 to P-30): Exposed how that same excess tears through living ecosystems, biodiversity, and traditional livelihoods—awakening ecological sorrow and moral reckoning that bridges directly into Pillar 4 (Irangal — Yearning / Lament, P-31 to P-40)."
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
  },


/* ==========================================================================
     SUMMARY 4A — PIRITHAL × MUTHAL PORUL (P-31 TO P-35)
     ========================================================================== */
  "4A": {
    /* --- A. [SYNOPSIS_START] HEADER METADATA --- */
    key: "4A",
    sectionId: "SEC-4A",
    sectionLabel: "பகுதி 4A நிறைவுச் சுருக்கம் — Section 4A Closing Synopsis",
    titleTamil: "பகுதி 4A நிறைவுச் சுருக்கம்",
    titleEng: "Section 4A Closing Synopsis",
    combination:
      "பிரிதல் (Pirithal — Separation, Displacement & Ecological Migration) -> முதற்பொருள் (Muthal Porul — Space & Time) -> ஐந்திணை (5 Tinai Landscapes)",
    poemRange: "P-31 to P-35",
    endingSuite:
      "நழுவுமே (Biodiversity slips away) -> விலகுமே (Departs its natural habitat) -> அகலுமே (Communities & biodiversity depart far away) -> பெயருமே (Living species are uprooted & displaced) -> தகிக்குமே (Scorching desert sands blaze hotter without relief)",
    milestoneNote: "SECTION 4A COMPLETE · P-01 TO P-35 (35 / 50 SUTRAS | 70% COMPLETE)",

    /* --- B. [1_TOLKAPPIYAM_VS_REAWAKENED] COMPARISON TABLE --- */
    comparisonRows: [
      {
        dimension: "Core Subject of Pirithal",
        classical:
          "The hero's departure across arid tracts, creating physical distance and longing between separated lovers.",
        reawakened:
          "Planetary Ecological Separation & Climate Displacement—greenery detaching from land, soil losing its nutrients, monsoon tracks shifting off course, shorelines peeling away, and living species being forced out of degraded habitats due to human over-extraction, pollution, and rising carbon/GHG emissions."
      },
      {
        dimension: "Role of Muthal Porul",
        classical:
          "Space (Land) and Time (Seasons & Hours) frame the ache and endurance of physical separation.",
        reawakened:
          "Space and Time themselves fracture and detach from one another—hills lose their dew and autumn rhythm, forests lose monsoon clouds, plains lose alluvial silt and six-season order, coastlines lose sandy shores to saltwater, and superheated deserts swallow hills, woods, and farms alike."
      },
      {
        dimension: "Section 4A Milestone (P-31 to P-35)",
        classical:
          "With 35 of 50 poems complete (35 distinct classical 'ஏ' endings).",
        reawakened:
          "Section 4A establishes the geophysical and climatic severances of Pirithal—setting the stage for Section 4B's Karupporul biodiversity migration and cultural displacement (P-36 to P-40)."
      }
    ],

    /* --- C. [2_FIVE_LANDSCAPE_SNAPSHOT] (P-31 TO P-35) --- */
    snapshotContextHeader: "Time & Season (Muthal Porul)",
    snapshotRows: [
      {
        id: "P-31",
        tinai: "குறிஞ்சி (Mountains)",
        context:
          "Mountain interiors, mist-slopes, ridges, lofty highlands, Cool Autumn (Koothir), Early Winter Dew (Munpani), Midnight (Yamam)",
        symbiosis:
          "Carbon-heated air and hill quarrying sever soil nutrition and greenery from slopes, shrinking midnight dew and shifting autumn monsoons.",
        fractureL5: "சிலம்பொடு மழைவழி சிதைந்திடின்",
        crisisMirror:
          "GHG warming, quarrying, hill-cutting, monsoon track shifts -> land degradation and highland biodiversity slipping away.",
        verdictE: "நழுவுமே (Highland biodiversity slips away)"
      },
      {
        id: "P-32",
        tinai: "முல்லை (Forests & Pastoral Lands)",
        context:
          "Forest expanse, lush groves (Solai), red woodland earth (Sempulam), pastoral tracts (Puravu), Monsoon (Kaar), Dusk (Maalai)",
        symbiosis:
          "Unrestrained woodland extraction beneath scorching air drives monsoon clouds away and detaches dense green canopy from red earth.",
        fractureL5: "புரவெலாம் பருவமும் பிறழ்ந்திடின்",
        crisisMirror:
          "Forest stripping, thermal blanketing, biotic-pump failure, soil nutrient depletion -> biodiversity departing its natural habitat.",
        verdictE: "விலகுமே (Departs its natural habitat)"
      },
      {
        id: "P-33",
        tinai: "மருதம் (Fertile Agricultural Plains)",
        context:
          "Alluvial river plains (Samaveli), rich silt (Vandal), fertile croplands (Vilaipulam), All 6 Seasons, Pre-Dawn (Vaigarai)",
        symbiosis:
          "Concrete sprawl and toxic wastes detach greenery and alluvial silt from plains; pre-dawn heat throws all six seasons into disarray.",
        fractureL5: "விளைபுலம் வளமற மலடுறின்",
        crisisMirror:
          "Urban encroachment, pollution, urban heat islands, sterile topsoil -> agrarian communities and biodiversity departing far away.",
        verdictE: "அகலுமே (Human communities & biodiversity depart far away)"
      },
      {
        id: "P-34",
        tinai: "நெய்தல் (Seashore & Coastal Region)",
        context:
          "Deep ocean, wave-tracks, vast sandy shore (Perumanal), coastline, All 6 Seasons, Sunset/Late Afternoon (Erpaadu)",
        symbiosis:
          "Atmospheric carbon heats deep-ocean currents that erode sandy shores, warps all six seasons, and pushes saltwater inland to peel the coast loose.",
        fractureL5: "கடற்கரை உவர்புகக் கழன்றிடின்",
        crisisMirror:
          "Ocean warming, coastal erosion, salinity intrusion, loss of coastal greenery -> living species uprooted and forced to migrate.",
        verdictE: "பெயருமே (Living species are uprooted & displaced)"
      },
      {
        id: "P-35",
        tinai: "பாலை (Arid Drylands & Expanding Desert)",
        context:
          "Harsh expanding desert (Vansuram) & scorching sands born from transforming hills, forests & wet plains, Summer (Venil), Late-Winter Dew (Pinpani), Midday (Nanpagal)",
        symbiosis:
          "Hills, forests, and wet plains warp into rapidly expanding desert; heat piles upon heat until late-winter dew and cooling balance vanish.",
        fractureL5: "மழையொடு குளிர்நிலை மறைந்திடின்",
        crisisMirror:
          "Accelerating desertification, runaway greenhouse heating, lethal heat domes -> scorching desert sands blazing hotter without relief.",
        verdictE: "தகிக்குமே (Scorching sands blaze hotter without relief)"
      }
    ],

    /* --- D. [3_TAMIL_CLOSING_SYNOPSIS — நிறைவுச் சுருக்கம்] (2 Paragraphs) --- */
    tamilSynopsis: [
      "பகுதி 4A-இல் அமைந்த ஐந்து பாடல்களும் (P-31 முதல் P-35 வரை) மனிதச் சுரண்டல், மாசுபாடு மற்றும் கரிம உமிழ்வு ஆகியவை ஐந்திணைகளின் நிலத்தையும் காலத்தையும் (முதற்பொருள்) எவ்வாறு இயற்கை உறவிலிருந்து பிரித்துச் சிதைக்கின்றன என்பதைப் பதிவு செய்கின்றன.",
      "குறிஞ்சியில் கரிவளியும் குன்றகக் குடைவும் உரமொடு பசுமையை நீக்கி, கூதிரைப் பிறழச் செய்து நெடுமலை உயிர்க்குலத்தை நழுவச் செய்கின்றன (நழுவுமே); முல்லையில் வனவெளிச் சுரண்டலும் கனல்வளியும் கார்முகிலை அகற்றிச் சோலையைச் செம்புலத்திலிருந்து பிரித்து உயிர்க்குலத்தை உறைவிடம் விலகச் செய்கின்றன (விலகுமே); மருதத்தில் கற்சுவரும் கழிவும் பசுமையையும் வண்டலையும் பிரித்து அறுவகைப் பருவத்தை மயக்கி விளைபுலம் மலடாகக் குடியொடு உயிர்க்குலத்தை அகற்றுகின்றன (அகலுமே); நெய்தலில் சூழ்வளிக் கரிமம் பெருமணலை அரித்து உவர்புகக் கடற்கரையைக் கழற்றி உயிரினத்தைப் பெயரச் செய்கிறது (பெயருமே); இறுதியாகப் பாலையில் குன்றும் காடும் நன்செயும் திரிய வன்சுரம் விரைந்து விரிந்து, கனல்மேல் வேனில் கொதித்து மழையொடு குளிர்நிலை மறையச் சுடுமணல் தணிவறத் தகிக்கிறது (தகிக்குமே)."
    ],

    /* --- E. [4_ENGLISH_CLOSING_SYNOPSIS] (2 Paragraphs) --- */
    englishSynopsis: [
      "Poems P-31 through P-35 chronicle how human over-extraction, pollution, and rising carbon emissions sever Earth's Space and Time (Muthal Porul) into ecological Pirithal (Separation and Displacement).",
      "In Kurinji, carbon-heated air and hill quarrying detach soil nutrients and greenery, shift autumn monsoons, and cause highland biodiversity to slip away (Nazhuvume). In Mullai, unrestrained forest stripping beneath scorching air drives monsoon clouds away, separates canopy from red earth, and forces biodiversity to depart its habitat (Vilagume). In Marutham, concrete sprawl and waste sever greenery and alluvial silt, throw all six seasons into disarray, and drive both human communities and biodiversity far away from barren plains (Agalume). In Neithal, atmospheric carbon heats ocean currents that erode sandy shores and push saltwater inland until coastal greenery vanishes and living species are displaced (Peyarume). Finally, in Palai, hills, forests, and fertile plains warp into rapidly expanding desert where heat piles upon heat until dew and cooling vanish, leaving scorching sands blazing hotter without relief (Thagikkume)."
    ],

    /* --- F. [5_MASTER_AXIOM_TAMIL & ENGLISH — பகுதி 4A முதன்மைப் பொன்மொழி] --- */
    axiomLabelTamil: "பகுதி 4A முதன்மைப் பொன்மொழி · Section 4A Master Axiom",
    axiomTamil:
      "பசுமையும் மண்வளமும் பருவமழையும் நிலத்திலிருந்து பிரியும்போது, மலை உயிர்கள் நழுவும், காட்டுயிர் விலகும், வயற்குடி அகலும், கடலுயிர் பெயரும், சுடுமணல் தணிவறத் தகிக்கும்.",
    axiomEng:
      "When greenery, soil fertility, and monsoon rhythms separate from the land, mountain life slips away, woodland life departs, plain communities leave, coastal species migrate, and scorching desert sands blaze without relief."
  },

  /* ==========================================================================
     SUMMARY 4B — PIRITHAL × KARUPPORUL (P-36 TO P-40)
     ========================================================================== */
  "4B": {
    /* --- A. [SYNOPSIS_START] HEADER METADATA --- */
    key: "4B",
    sectionId: "SEC-4B",
    sectionLabel: "பகுதி 4B நிறைவுச் சுருக்கம் — Section 4B Closing Synopsis",
    titleTamil: "பகுதி 4B நிறைவுச் சுருக்கம்",
    titleEng: "Section 4B Closing Synopsis",
    combination:
      "பிரிதல் (Pirithal — Separation, Displacement & Ecological Migration) -> கருப்பொருள் (Karupporul — Natural & Cultural Elements) -> ஐந்திணை (5 Tinai Landscapes)",
    poemRange: "P-36 to P-40",
    endingSuite:
      "மங்குமே (Highland greenery fades) -> கலையுமே (Biodiversity & pastoral hamlets disperse) -> துறப்பரே (Farmers forsake ancestral land) -> வெளுக்குமே (Mangrove greenery bleaches pale) -> மாறுமே (Fertile living land turns barren)",
    milestoneNote: "PILLAR 4 COMPLETE · P-31 TO P-40 (40 / 50 SUTRAS | 80% COMPLETE)",

    /* --- B. [1_TOLKAPPIYAM_VS_REAWAKENED] COMPARISON TABLE --- */
    comparisonRows: [
      {
        dimension: "Core Subject of Pirithal (Section 4B)",
        classical:
          "Physical separation of lovers echoed through withering blooms, departing birds, and lonely landscapes of each Tinai.",
        reawakened:
          "Concrete Ecological Detachment & Human Displacement—greenery fading from mountains, pastures, farms, and mangroves; wildlife and avian networks fracturing; and traditional hill, pastoral, agrarian, and coastal communities forced to abandon ancestral homelands due to human-induced climate and land degradation."
      },
      {
        dimension: "Role of Karupporul",
        classical:
          "Flora, fauna, waters, and communities mirror the emotional distance of separation.",
        reawakened:
          "Every Karupporul element documents a real, measurable severance—teak and Kurinji blooms collapsing, jungle streams shrinking, rivers turning toxic, sea breezes superheating into mangrove-bleaching winds, and fertile parent landscapes turning into human-made barren land."
      },
      {
        dimension: "Pillar 4 Completion Milestone (P-31 to P-40)",
        classical:
          "Section 4A (Muthal Porul, P-31 to P-35): Chronicled how carbon emissions, over-extraction, and pollution detach Space and Time—shifting monsoons, eroding coasts, and superheating deserts.",
        reawakened:
          "Section 4B (Karupporul, P-36 to P-40): Chronicled how those severances hollow out living ecosystems, bleach greenery, and displace human communities—bringing the epic to 40 of 50 poems (40 distinct classical 'ஏ' endings) and bridging directly into Pillar 5 (Irangal — Lament, Reckoning & Renewal, P-41 to P-50)."
      }
    ],

    /* --- C. [2_FIVE_LANDSCAPE_SNAPSHOT] (P-36 TO P-40) --- */
    snapshotContextHeader: "Key Elements (Karupporul)",
    snapshotRows: [
      {
        id: "P-36",
        tinai: "குறிஞ்சி (Mountains)",
        context:
          "Teak (Thekku), Sandalwood (Sandhanam), Glory Lily (Kaanthal), Kurinji blooms, Flowering Hill-Forest, Peacock, Tusked Elephant, Young Parrot, Mountain Springs, Foxtail Millet",
        symbiosis:
          "Human logging snaps highland trees; climate heat collapses Kaanthal and Kurinji blooms; peacocks, elephants, and parrots depart as springs and millet perish.",
        fractureL5: "மலைச்சுனை தினையொடு மடிந்திடின்",
        crisisMirror:
          "Highland deforestation, microclimate heating, biodiversity drift, headwater collapse -> Kurinji's lush greenery fading away.",
        verdictE: "மங்குமே (Kurinji's greenery fades away)"
      },
      {
        id: "P-37",
        tinai: "முல்லை (Forests & Pastoral Lands)",
        context:
          "Ironwood (Kaayaa), Golden Shower (Kondrai), Wild Lime (Kurundham), Crimson Lily (Thondri), Wild Jasmine (Mullai), Jungle Streams (Kaanpunal), Deer, Peacock, Pastures, Cattle-Folds, Hamlets",
        symbiosis:
          "Axes fell woodland trees while ceaseless heat withers shrubs and scorches blooms; shrinking streams drive deer and peacocks away; greenery leaves grazing pastures.",
        fractureL5: "புல்வெளி பசுமை நீங்கின்",
        crisisMirror:
          "Woodland clearing, heat-stress floral loss, grassland degradation -> biodiversity, cattle-folds, and pastoral hamlets dispersing apart.",
        verdictE: "கலையுமே (Biodiversity, cattle-folds & pastoral hamlets disperse)"
      },
      {
        id: "P-38",
        tinai: "மருதம் (Fertile Agricultural Plains)",
        context:
          "Vanchi & Kanchi riverside trees, Blue Water Lily (Kuvalai), Rivers, Irrigation Lakes (Eri), Sluices, Sugarcane, Native Red Paddy (Sennel), Water Buffalo, Swan, Farmers (Uzhavar)",
        symbiosis:
          "Uprooting riverside trees and poisoning streams erase water lilies; moisture loss scorches sugarcane and red paddy; buffaloes and swans retreat as sluices run dry.",
        fractureL5: "பயிர்வளம் மடையறப் பிரிந்திடின்",
        crisisMirror:
          "Riparian clearing, agrochemical water toxicity, irrigation failure, dead soil -> farmers forsaking their ancestral homeland.",
        verdictE: "துறப்பரே (Farmers forsake their ancestral homeland)"
      },
      {
        id: "P-39",
        tinai: "நெய்தல் (Seashore & Coastal Region)",
        context:
          "Cool Sea Breeze (Thendral) -> Superheated Wind, Shark, Coastal Waterbirds (Kuruginam), Backwater Lagoons (Kazhi), Fisherfolk (Nulaiyar), Screwpine (Thaazhai), Blue Water Lily (Neithal), Mangrove (Kandal)",
        symbiosis:
          "Cool coastal breeze departs and hotter-than-hot winds blow; lagoon sharks and birds dwindle while fisherfolk migrate; coastal flora weakens under heat.",
        fractureL5: "தாழை நெய்தலும் தளரின்",
        crisisMirror:
          "Coastal warming, superheated sea winds, estuarine decline, fisherfolk displacement -> mangrove greenery bleaching pale and lifeless.",
        verdictE: "வெளுக்குமே (Mangrove greenery bleaches pale)"
      },
      {
        id: "P-40",
        tinai: "பாலை (Arid Drylands & Barren Wasteland)",
        context:
          "Parent landscapes (Kurinji, Mullai, Marutham greenery), Sangam Palai flora (Kuravam, Iluppai, Paathiri), Birds (Kite, Vulture, Dove), Springs & Wells (Sunai, Kinaru)",
        symbiosis:
          "Reckless human plunder strips greenery from Kurinji, Mullai, and Marutham; even hardy Sangam Palai flora detaches and raptors/doves leave as springs and wells shrink dry.",
        fractureL5: "சுனைகளும் கிணறொடு சுருங்கிடின்",
        crisisMirror:
          "Anthropogenic desertification, loss of adaptive dryland buffers, groundwater exhaustion -> human deeds transforming fertile living land into barren wasteland.",
        verdictE: "மாறுமே (Fertile living land transforms into barren wasteland)"
      }
    ],

    /* --- D. [3_TAMIL_CLOSING_SYNOPSIS — நிறைவுச் சுருக்கம்] (2 Paragraphs) --- */
    tamilSynopsis: [
      "பகுதி 4B-இல் அமைந்த ஐந்து பாடல்களும் (P-36 முதல் P-40 வரை) மனிதனால் உருவான காலநிலை மாற்றமும் இயற்கை அழிப்பும் ஐந்திணைகளின் உயிர்க்கருப்பொருள்களைப் பிரித்து, பசுமையையும் மனித வாழ்வியலையும் எவ்வாறு நிலத்திலிருந்து துண்டிக்கின்றன என்பதைப் பதிவு செய்கின்றன.",
      "குறிஞ்சியில் தேக்கும் சந்தனமும் முறிக்கப்பட்டுக் காந்தளும் குறிஞ்சியும் கனலுறக் குலைந்து மயிலொடு களிறும் கிளியும் பிரிந்து மலைச்சுனை மடியப் பசுமை மங்குகிறது (மங்குமே); முல்லையில் காயாவும் கொன்றையும் சரிக்கப்பட்டு ஓயா வெம்வளியில் முல்லை உதிர்ந்து புல்வெளி பசுமை நீங்கத் தொழுவும் பாடியும் கலைகின்றன (கலையுமே); மருதத்தில் வஞ்சி காஞ்சி விலக்கி நதி நஞ்சுற்றுக் கரும்பும் செந்நெல்லும் கருகி மடையறப் பயிர்வளம் பிரிய உழவரும் உறைநிலம் துறக்கின்றனர் (துறப்பரே); நெய்தலில் தென்றல் தண்மை தீர்ந்து கனல்மேல் வெம்மை வீசச் சுறவொடு குருகும் சுருங்கி நுளையரும் நகரக் கண்டலின் பசுமை வெளுக்கிறது (வெளுக்குமே); இறுதியாகப் பாலையில் குறிஞ்சி முல்லை மருதத்தைப் பறித்துப் பசுமை நீங்கிச் சுனைகளும் கிணறொடு சுருங்கிட மனித வினையாலேயே வளநிலம் தரிசாய் மாறுகிறது (மாறுமே)."
    ],

    /* --- E. [4_ENGLISH_CLOSING_SYNOPSIS] (2 Paragraphs) --- */
    englishSynopsis: [
      "Poems P-36 through P-40 trace how human-induced climate shifts and ecological destruction sever living Karupporul webs across all five Tinai landscapes—stripping away greenery and displacing both wildlife and traditional communities.",
      "In Kurinji, felling teak and sandalwood heats the highlands, collapses native blooms, drives away peacocks, elephants, and parrots, and leaves mountain greenery fading (Mangume). In Mullai, axes and ceaseless heat wither woodland trees, drop wild jasmine, shrink jungle streams, and strip pasture greenery until biodiversity, cattle-folds, and pastoral hamlets disperse (Kalaiyume). In Marutham, uprooting riverside trees and poisoning rivers scorch sugarcane and red paddy, push buffaloes and swans away, and force farmers to forsake their ancestral land (Thurappare). In Neithal, the cool sea breeze gives way to hotter and hotter winds, dwindling lagoon life, displacing fisherfolk, and bleaching mangrove greenery pale (Velukkume). Finally, in Palai, reckless human plunder strips greenery from Kurinji, Mullai, and Marutham until even hardy dryland flora, birds, and springs vanish—turning fertile living land into barren wasteland (Maarume)."
    ],

    /* --- F. [5_MASTER_AXIOM_TAMIL & ENGLISH — பகுதி 4B முதன்மைப் பொன்மொழி] --- */
    axiomLabelTamil: "பகுதி 4B முதன்மைப் பொன்மொழி · Section 4B Master Axiom",
    axiomTamil:
      "மனித அழிப்பும் வெப்பமும் உயிர்க்கருப்பொருள்களைப் பிரித்தால், குறிஞ்சிப் பசுமை மங்கும், முல்லைப் பாடி கலையும், மருத உழவர் நிலம் துறப்பர், கண்டல் வெளுக்கும், வளநிலம் தரிசாய் மாறும்.",
    axiomEng:
      "When human destruction and warming sever Earth's living elements, mountain greenery fades, pastoral hamlets disperse, farmers forsake ancestral land, mangroves bleach pale, and fertile earth turns barren."
  },


/* ==========================================================================
     SUMMARY 5A — IRANGAL × MUTHAL PORUL (P-41 TO P-45)
     ========================================================================== */
  "5A": {
    /* --- A. [SYNOPSIS_START] HEADER METADATA --- */
    key: "5A",
    sectionId: "SEC-5A",
    sectionLabel: "பகுதி 5A நிறைவுச் சுருக்கம் — Section 5A Closing Synopsis",
    titleTamil: "பகுதி 5A நிறைவுச் சுருக்கம்",
    titleEng: "Section 5A Closing Synopsis",
    combination:
      "இரங்கல் (Irangal — Lament, Reckoning & Ecological Renewal: Humility Before Vastness, Empathy & Moral Conscience) -> முதற்பொருள் (Muthal Porul — Space & Time) -> ஐந்திணை (5 Tinai Landscapes)",
    poemRange: "P-41 to P-45",
    endingSuite:
      "துளிர்க்குமே (Highland lushness flourishes anew) -> உயிர்க்குமே (Red-earth woodland breathes back to life) -> விடியுமே (Marutham's restorative dawn breaks anew) -> தெளியுமே (The entire ocean clears into purity) -> குளிருமே (Parched lands drink moisture and grow cool anew)",
    milestoneNote: "SECTION 5A COMPLETE · P-01 TO P-45 (45 / 50 SUTRAS | 90% COMPLETE)",

    /* --- B. [1_TOLKAPPIYAM_VS_REAWAKENED] COMPARISON TABLE --- */
    comparisonRows: [
      {
        dimension: "Core Subject of Irangal",
        classical:
          "Deep, quiet longing and sorrow at the water's edge, gazing across vast horizons in separation.",
        reawakened:
          "Ecological Lament, Moral Conscience, Humility Before Vastness & Renewal—pausing to witness wounded lands and disrupted seasons until human arrogance softens into empathy, restraint, and active planetary stewardship."
      },
      {
        dimension: "Role of Muthal Porul",
        classical:
          "Space (Land) and Time (Seasons & Hours) amplify the quiet ache of Irangal.",
        reawakened:
          "Space and Time themselves bear silent witness in grief—midnight over scarred peaks, monsoon clouds over accelerated woodlands, alluvial silt over exhausted plains, sunset over plastic-choked seas, and high noon over blazing sands—awakening human conscience so each landscape can heal."
      },
      {
        dimension: "Section 5A Milestone (P-41 to P-45)",
        classical:
          "With 45 of 50 poems complete (45 distinct classical 'ஏ' endings).",
        reawakened:
          "Section 5A establishes the inner moral turning point of Pillar 5—bridging from geophysical and climatic healing into Section 5B's final five Karupporul renewal poems (P-46 to P-50)."
      }
    ],

    /* --- C. [2_FIVE_LANDSCAPE_SNAPSHOT] (P-41 TO P-45) --- */
    snapshotContextHeader: "Time & Season (Muthal Porul)",
    snapshotRows: [
      {
        id: "P-41",
        tinai: "குறிஞ்சி (Mountains)",
        context:
          "Vast towering mountains (Neduvarai), mist-slopes (Saaral), great peaks (Perumalai), Cool Autumn (Koothir), Early Winter Dew (Munpani), Midnight (Yamam)",
        symbiosis:
          "Scarred, shade-stripped peaks and dwindling autumn dew make even midnight lament, filling the human heart with moral conscience and empathy.",
        fractureL5: "பணிவொடு பெருமலை புரந்திடின்",
        crisisMirror:
          "Bowing in humility before vast mountains and guarding them cools imbalance so rain-clouds and lushness return.",
        verdictE: "துளிர்க்குமே (Highland lushness flourishes anew)"
      },
      {
        id: "P-42",
        tinai: "முல்லை (Forests & Pastoral Lands)",
        context:
          "Red woodland earth (Sempulam), lush forest expanse (Sevvanam), Monsoon (Kaarmugil), Dusk (Andhi / Maalai)",
        symbiosis:
          "Human carbon disrupts nature's gentle leaf-and-flower lifecycle, accelerating life before maturity until scorching dusk and monsoon clouds lament.",
        fractureL5: "வேகம் அன்பொடு விலக்கின்",
        crisisMirror:
          "Curbing destructive accelerating haste with empathy lifts woodland sorrow and restores nature's unhurried tempo.",
        verdictE: "உயிர்க்குமே (Red-earth woodland breathes back to life)"
      },
      {
        id: "P-43",
        tinai: "மருதம் (Fertile Agricultural Plains)",
        context:
          "Open plains (Vayalveli), Mother-Earth (Thaaynilam), alluvial silt (Vandal), fertile fields (Pazhanam), soil bosom (Manmadi), All 6 Seasons, Pre-Dawn (Vaigarai)",
        symbiosis:
          "Relentless extraction without rest exhausts topsoil and unravels all six seasons while Mother-Earth and silt lament, awakening conscience and compassion.",
        fractureL5: "பண்பொடு பழனம் பேணின்",
        crisisMirror:
          "Tending the plains with humble grace and rest restores living soil fragrance and welcomes a fresh dawn.",
        verdictE: "விடியுமே (Marutham's restorative dawn breaks anew)"
      },
      {
        id: "P-44",
        tinai: "நெய்தல் (Seashore & Coastal Region)",
        context:
          "Surging ocean (Punari), sandy shore (Manarkarai), marine horizon (Neerveli), deep sea (Aazhi), All 6 Seasons, Sunset (Erpagal / Erpaadu)",
        symbiosis:
          "Plastics and carbon-smoke choke the sea as shorelines recede and six seasons tremble, melting humanity's heart in empathy and humility before the ocean.",
        fractureL5: "ஆழிமுன் அழிவினைத் தவிர்க்கின்",
        crisisMirror:
          "Halting destructive pollution and warming before the vast sea restores coastal equilibrium and marine clarity.",
        verdictE: "தெளியுமே (The entire ocean clears into purity)"
      },
      {
        id: "P-45",
        tinai: "பாலை (Arid Drylands & Wasteland)",
        context:
          "Blazing expanse (Thanalveli), sandy desert (Manalveli), spreading wasteland (Paazhveli), Summer (Venil), Late-Winter Dew (Pinpani), High Noon (Nanpagal)",
        symbiosis:
          "Ember-hot sands and retreating dew push summer and high noon into lament, melting arrogance so humanity bows in humility.",
        fractureL5: "ஆசை வேரொடு அடக்கின்",
        crisisMirror:
          "Uprooting extractive greed welcomes loving kinship with Earth, returning moisture so parched lands cool anew.",
        verdictE: "குளிருமே (Parched lands drink moisture and grow cool anew)"
      }
    ],

    /* --- D. [3_TAMIL_CLOSING_SYNOPSIS — நிறைவுச் சுருக்கம்] (2 Paragraphs) --- */
    tamilSynopsis: [
      "பகுதி 5A-இல் அமைந்த ஐந்து பாடல்களும் (P-41 முதல் P-45 வரை) ஐந்திணைகளின் நிலமும் காலமும் (முதற்பொருள்) தம் இழப்பையும் துயரையும் அமைதியாக இரங்கி வெளிப்படுத்தும் காட்சி, எவ்வாறு மனித உள்ளத்தில் ஆணவத்தைக் கரைத்து பணிவு, பரிவு மற்றும் அறவுணர்வை எழுப்பி இயற்கை மீட்புக்கு வழிவகுக்கிறது என்பதைப் பதிவு செய்கின்றன.",
      "குறிஞ்சியில் வடுவுற்ற நெடுவரையும் யாமமும் இரங்கி நீதியும் பரிவும் நிறையப் பணிவொடு பெருமலையைப் புரந்தால் நிலவளம் துளிர்க்கும் (துளிர்க்குமே); முல்லையில் இயல்நெறி கலைந்து அந்தியும் கார்முகிலும் இரங்க மனித வேகத்தை அன்பொடு விலக்கினால் செவ்வனம் உயிர்க்கும் (உயிர்க்குமே); மருதத்தில் ஓய்வற உரம்கெடத் தாய்நிலமும் வண்டலும் இரங்கி அறமொடு கருணை ஊறப் பண்பொடு பழனம் பேணினால் வைகறை விடியும் (விடியுமே); நெய்தலில் நெகிழியால் புணரி புழுங்கி எற்பகல் இரங்கப் பார்மனம் உருகி ஆழிமுன் அழிவினைத் தவிர்த்தால் கடலெலாம் தெளியும் (தெளியுமே); இறுதியாகப் பாலையில் தணல்வெளி தகித்து நண்பகல் இரங்க மென்மனம் கசிந்து ஆசையை வேரோடு அடக்கினால் நேசமாய் நிலமெலாம் நனைந்து குளிரும் (குளிருமே)."
    ],

    /* --- E. [4_ENGLISH_CLOSING_SYNOPSIS] (2 Paragraphs) --- */
    englishSynopsis: [
      "Poems P-41 through P-45 chronicle how the quiet lament of Earth's wounded Space and Time (Muthal Porul) awakens humility before vastness, empathy, and moral conscience—opening the path to planetary renewal across all five Tinais.",
      "In Kurinji, scarred peaks and dwindling autumn dew make midnight lament until moral conscience rises; guarding the vast mountains in humility lets rain-clouds and lushness flourish anew (Thazhaikkume). In Mullai, carbon-accelerated lifecycles grieve dusk and monsoon clouds; curbing destructive haste with empathy lets the red-earth woodland breathe back to life (Uyirkkume). In Marutham, exhausted plains and unraveling seasons awaken compassion; tending the earth with humble grace restores fragrant soil and breaks a fresh dawn (Vidiyume). In Neithal, plastic-choked seas and receding shores melt the world's heart at sunset; halting harm before the vast ocean restores balance and marine clarity (Theliyume). Finally, in Palai, blazing sands and retreating dew humble humanity; uprooting extractive greed invites loving kinship with Earth so parched lands drink moisture and grow cool once more (Kulirume)."
    ],

    /* --- F. [5_MASTER_AXIOM_TAMIL & ENGLISH — பகுதி 5A முதன்மைப் பொன்மொழி] --- */
    axiomLabelTamil: "பகுதி 5A முதன்மைப் பொன்மொழி · Section 5A Master Axiom",
    axiomTamil:
      "இயற்கையின் இரங்கல் நெஞ்சில் பணிவும் பரிவும் அறமும் எழுப்பி மனிதப் பேராசையை அடக்கினால், மலை துளிர்க்கும், வனம் உயிர்க்கும், வயல் விடியும், கடல் தெளியும், பாலை குளிரும்.",
    axiomEng:
      "When nature's quiet lament awakens humility, empathy, and moral conscience to curb human greed, mountains flourish anew, woodlands breathe, plains greet the dawn, oceans clear, and parched lands grow cool again."
  },


/* ==========================================================================
     SUMMARY 5B — IRANGAL × KARUPPORUL (P-46 TO P-50 · EPIC FINALE)
     ========================================================================== */
  "5B": {
    /* --- A. [SYNOPSIS_START] HEADER METADATA --- */
    key: "5B",
    sectionId: "SEC-5B",
    sectionLabel: "பகுதி 5B நிறைவுச் சுருக்கம் — Section 5B Closing Synopsis (Epic Finale)",
    titleTamil: "பகுதி 5B நிறைவுச் சுருக்கம்",
    titleEng: "Section 5B Closing Synopsis (Epic Finale)",
    combination:
      "இரங்கல் (Irangal — Lament, Reckoning & Ecological Renewal: Humility Before Vastness, Empathy & Moral Conscience) -> கருப்பொருள் (Karupporul — Natural & Cultural Elements) -> ஐந்திணை (5 Tinai Landscapes)",
    poemRange: "P-46 to P-50",
    endingSuite:
      "இசைக்குமே (Highland Kurinji & peacocks sing anew) -> கமழுமே (Mullai's woodland fragrance breathes forth anew) -> பொங்குமே (Marutham's paddy & sugarcane overflow anew) -> மிளிருமே (Neithal's sand-wells, lagoons & fish shimmer anew) -> வாழுமே (The entire living world settles into grace and lives on)",
    milestoneNote: "COMPLETE 50-POEM EPIC · P-01 TO P-50 (50 / 50 SUTRAS | 100% COMPLETE)",

    /* --- B. [1_TOLKAPPIYAM_VS_REAWAKENED] COMPARISON TABLE --- */
    comparisonRows: [
      {
        dimension: "Core Subject of Irangal",
        classical:
          "Quiet grief and longing expressed through the sights and sounds of flora, fauna, birds, and coastal or highland communities.",
        reawakened:
          "Ecological Grief, Shared Empathy, Moral Conscience & Active Restoration—witnessing how trees, flowers, waterholes, wildlife, birds, and human stewards suffer together under pollution and excess, until sorrow transforms into protective embrace, ethical reform, and compassionate sharing."
      },
      {
        dimension: "Role of Karupporul",
        classical:
          "Native trees, blossoms, water sources, animals, birds, music, and inhabitants mirror the inner emotional landscape of Irangal.",
        reawakened:
          "Every living element across all five Tinais becomes a sentient witness—fragrance-stripped sandalwood and silent waterfalls in Kurinji, hushed shepherd flutes in Mullai, weeping village tanks and farming families in Marutham, oil-stained seabirds and fisherfolk in Neithal, and hushed Thudi drums beside thirsty elephants in Palai—summoning humanity back to kinship."
      },
      {
        dimension: "Complete 50-Poem Epic Milestone (P-01 to P-50)",
        classical:
          "With P-50 sealed, all 50 poems of Ulaga Tinai Kappiyam are complete—spanning all 5 Uripporul pillars (Punarththal, Iruththal, Oodal, Pirithal, Irangal) across both Muthal Porul and Karupporul for all 5 Tinais.",
        reawakened:
          "Every verse holds 50/50 strict Nerisai Asiriyappa prosody (23 pure Iyarseers, 22 pure Asiriyathalais) and 50 completely distinct classical 'ஏ' endings."
      }
    ],

    /* --- C. [2_FIVE_LANDSCAPE_SNAPSHOT] (P-46 TO P-50) --- */
    snapshotContextHeader: "Key Elements (Karupporul)",
    snapshotRows: [
      {
        id: "P-46",
        tinai: "குறிஞ்சி (Mountains)",
        context:
          "Bamboo (Moongil), Sandalwood (Sandhanam), Kino (Vengai), Glory Lily (Kaanthal), Kurinji, Bears, Bull Elephants, Parrots, Peacocks, Waterfalls (Aruvineer), Hill Stewards (Kuravar)",
        symbiosis:
          "Fragrance-stripped bamboo and sandalwood lament as bears, elephants, and parrots grow distressed, melting hill stewards in empathy and humility.",
        fractureL5: "அறிவொடு அருவிநீர் அணைத்திடின்",
        crisisMirror:
          "Embracing and safeguarding mountain waterfalls with ecological wisdom restores Kurinji's living chorus alongside its peacocks.",
        verdictE: "இசைக்குமே (Highland Kurinji & peacocks sing in harmony anew)"
      },
      {
        id: "P-47",
        tinai: "முல்லை (Forests & Pastoral Lands)",
        context:
          "Wild Lime (Kurundham), Golden Shower (Kondrai), Jungle Streams (Kaanpunal), Wild Jasmine (Mullai), Crimson Lily (Thondri), Peacocks, Hares, Shepherds (Idaiyar), Flute Music, Cattle-Folds, Kodo Millet (Varagu)",
        symbiosis:
          "Unraveling trees and streams hush peacock dances and pastoral flutes until shepherds soften in deep empathy and lament.",
        fractureL5: "தொழுவொடு தழைவளம் தழுவிடின்",
        crisisMirror:
          "Lovingly embracing woodland foliage alongside pastoral folds restores native millet harvests and rich wild-jasmine fragrance.",
        verdictE: "கமழுமே (Lush woodland fragrance breathes forth anew)"
      },
      {
        id: "P-48",
        tinai: "மருதம் (Fertile Agricultural Plains)",
        context:
          "Red Water Lily (Kazhuneer), Lotus (Thaamarai), Marutham Tree, Village Tanks (Anaikulam), Freshwater Fish (Kayal), Water Buffalo, Swans, Farmers & Agrarian Women (Uzhavar, Uzhatthiyar), Paddy Grains, Sugarcane",
        symbiosis:
          "Human industrial and chemical wastes plunge lilies, trees, tanks, fish, buffaloes, swans, and farming families into shared grief.",
        fractureL5: "கொல்வினை கனிவொடு களையின்",
        crisisMirror:
          "Weeding out life-destroying practices with tender empathy restores brimming golden paddy grains and sweet sugarcane.",
        verdictE: "பொங்குமே (Golden paddy & sugarcane overflow in living abundance)"
      },
      {
        id: "P-49",
        tinai: "நெய்தல் (Seashore & Coastal Region)",
        context:
          "Mangroves (Kandal), Laurelwood (Punnai), Screwpine (Thaazhai), Blue Neithal Lily, Crabs, Sharks, Coastal Birds (Kuruginam), Fisherfolk (Paradhavar), Sand-Wells (Keni), Tidal Lagoons (Kazhi), Marine Fish",
        symbiosis:
          "Toxic effluents and crude-oil spills wound mangroves, lilies, crabs, sharks, crying seabirds, and weeping fisherfolk.",
        fractureL5: "நாணியே நெறியொடு திருந்தின்",
        crisisMirror:
          "Feeling moral conscience (Naanam) and reforming in ethical order lets freshwater sand-wells, lagoons, and marine fish shimmer anew.",
        verdictE: "மிளிருமே (Coastal wells, lagoons & teeming fish shimmer vividly anew)"
      },
      {
        id: "P-50",
        tinai: "பாலை (Arid Drylands & Wasteland)",
        context:
          "Omai Tree, Trumpet-Flower (Paathiri), Drying Springs (Varusunai), Kuravam, Female & Bull Elephants (Pidi & Kaliru), Dryland Doves, Ancestral Thudi Drum, Dryland Dwellers (Eyinar), Living Green Trees",
        symbiosis:
          "Human harm shrinks dryland trees and springs while thirsty elephants, doves, hushed Thudi drums, and Eyinar grieve together.",
        fractureL5: "பகிர்வொடு பசுமரம் வளர்த்திடின்",
        crisisMirror:
          "Practicing compassionate sharing and nurturing living green trees allows the entire world to settle into grace and endure.",
        verdictE: "வாழுமே (The entire living world settles into grace and lives on)"
      }
    ],

    /* --- D. [3_TAMIL_CLOSING_SYNOPSIS — நிறைவுச் சுருக்கம்] (3 Paragraphs) --- */
    tamilSynopsis: [
      "பகுதி 5B-இல் அமைந்த இறுதி ஐந்து பாடல்களும் (P-46 முதல் P-50 வரை) ஐந்திணைகளின் உயிர்த்துவக் கருப்பொருள்கள் — மரங்கள், மலர்கள், நீர்நிலைகள், விலங்குகள், பறவைகள், இசை மற்றும் மண்ணின் மக்கள் — மனிதச் சுரண்டலால் படும் ஆழ்ந்த இரங்கலையும், அந்த இரங்கலே அறவிழிப்பாக மாறிப் புவியை மீட்கும் நெறியையும் பதிவு செய்கின்றன.",
      "குறிஞ்சியில் மூங்கிலும் சந்தனமும் இரங்க அறிவொடு அருவிநீரை அணைத்தால் குறிஞ்சியும் மயிலொடு இசைக்கும் (இசைக்குமே); முல்லையில் குருந்தமும் கொன்றையும் குலைந்து இடையரும் இரங்க தொழுவொடு தழைவளம் தழுவினால் வரகொடு செழுமணம் கமழும் (கமழுமே); மருதத்தில் கழிவினால் கழுநீரும் அணைகுளமும் உழவரும் துடிக்க கொல்வினையைக் கனிவொடு களைந்தால் நெல்மணியும் கரும்பும் பொங்கும் (பொங்குமே); நெய்தலில் நச்சுநீரும் கருநெய்யும் கண்டலும் குருகும் கெடுக்க நாணியே நெறியொடு திருந்தினால் கேணியும் கழியும் மீனொடு மிளிரும் (மிளிருமே); இறுதியாகப் பாலையில் ஓமையும் வறுசுனையும் பிடியொடு களிறும் துடியொலியும் வருந்த பகிர்வொடு பசுமரம் வளர்த்தால் அகிலமும் அருளொடு அமைந்து வாழும் (வாழுமே).",
      "இத்துடன் ஐந்து உரிப்பொருள்கள், முதற்பொருள்–கருப்பொருள் இருநிலை அமைப்பு, ஐந்திணை முழுமை மற்றும் 50 தனித்துவ ஏகார ஈறுகளுடன் 'உலகத் திணைக் காப்பியம்' இனிதே நிறைவுறுகிறது."
    ],

    /* --- E. [4_ENGLISH_CLOSING_SYNOPSIS] (3 Paragraphs) --- */
    englishSynopsis: [
      "Poems P-46 through P-50 bring Ulaga Tinai Kappiyam to its culmination, revealing how the living Karupporul of all five Tinais—trees, blossoms, waters, wildlife, birds, music, and human stewards—share in ecological Irangal, turning grief into moral conscience and planetary renewal.",
      "In Kurinji, embracing mountain waterfalls with awakened wisdom lets Kurinji and its peacocks sing again (Isaikkume). In Mullai, cherishing woodland foliage alongside pastoral folds restores native millet and wild-jasmine fragrance (Kamazhume). In Marutham, weeding out life-destroying practices with tender empathy brings back overflowing paddy and sugarcane (Pongume). In Neithal, moral conscience and ethical reform let coastal sand-wells, lagoons, and fish shimmer anew (Milirume). Finally, in Palai, compassionate sharing and nurturing living green trees allow the entire living world to settle into grace and live on (Vaazhume).",
      "With P-50, the complete 50-poem canon of Ulaga Tinai Kappiyam stands finished—50 distinct classical 'ஏ' endings uniting ancient Tolkappiyam wisdom with timeless planetary stewardship."
    ],

    /* --- F. [5_MASTER_AXIOM_TAMIL & ENGLISH — பகுதி 5B மற்றும் காப்பிய நிறைவுப் பொன்மொழி] --- */
    axiomLabelTamil: "பகுதி 5B மற்றும் காப்பிய நிறைவுப் பொன்மொழி · Section 5B & Epic Master Axiom",
    axiomTamil:
      "உயிர்களின் இரங்கலை உணர்ந்து அறிவு, அன்பு, கனிவு, அறநாணம் மற்றும் பகிர்வோடு இயற்கையைப் பேணினால் — குறிஞ்சி இசைக்கும், முல்லை கமழும், மருதம் பொங்கும், நெய்தல் மிளிரும், அகிலம் முழுவதும் அருளொடு வாழும்.",
    axiomEng:
      "When humanity heeds the quiet lament of all living beings and responds with wisdom, love, empathy, moral conscience, and compassionate sharing—Kurinji sings, Mullai breathes fragrance, Marutham overflows, Neithal shimmers, and the entire world lives on in grace."
  }


  /* ==========================================================================
     ADD "2A", "2B", "3A", "3B", "4A", "4B", "5A", "5B" RIGHT BELOW THIS COMMENT:
     Place a comma (,) after the closing brace `}` of "1B" above and paste next.
     ========================================================================== */

};