/* ===================================================
   Soul Aligned Travels — Main JS
   =================================================== */

/* --- Navbar scroll behavior --- */
const nav = document.getElementById('nav');
function onScroll() {
  if (window.scrollY > 40) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* --- Mobile menu toggle --- */
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');
if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    nav.classList.toggle('menu-open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });
  // Close menu on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      nav.classList.remove('menu-open');
      document.body.style.overflow = '';
    });
  });
}

/* --- Contact form --- */
const form = document.getElementById('contactForm');
const successMsg = document.getElementById('formSuccess');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = 'Sending…';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = 'Send Message';
      btn.disabled = false;
      form.reset();
      if (successMsg) {
        successMsg.classList.add('visible');
        setTimeout(() => successMsg.classList.remove('visible'), 5000);
      }
    }, 1200);
  });
}

/* --- Filter buttons (projects.html) --- */
const filterBtns = document.querySelectorAll('.filter-btn');
const journeyGrid = document.getElementById('journeyGrid');
const emptyState  = document.getElementById('emptyState');

if (filterBtns.length && journeyGrid) {
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      const cards  = journeyGrid.querySelectorAll('.card');
      let visible = 0;

      cards.forEach(card => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.style.display = match ? '' : 'none';
        if (match) visible++;
      });

      if (emptyState) {
        emptyState.style.display = visible === 0 ? 'block' : 'none';
      }
    });
  });
}

/* --- Journey detail page (project.html) --- */
const journeys = {
  bali: {
    title:    'Sacred Bali Immersion',
    tag:      'Spiritual',
    meta:     'Indonesia \u2022 14 days \u2022 Apr \u2013 Oct',
    dest:     'Bali, Indonesia',
    dur:      '14 days',
    time:     'April \u2013 October',
    cat:      'Spiritual & Wellness',
    diff:     'Moderate',
    highlights: [
      'Sunrise ceremony at Pura Besakih',
      'Rice terrace walk in Tegallalang',
      'Daily yoga & meditation',
      'Traditional Kecak fire dance',
      'Cooking class with a local family',
    ],
    gradient: 'linear-gradient(135deg, #4a7c59 0%, #2d5a3d 50%, #c4714e 100%)',
    content: `
      <h2>The Invitation</h2>
      <p>Bali is not just a destination — it is a mirror. The moment you step off the plane and breathe in the scent of frangipani and incense, something in you begins to soften. The Island of Gods earned its name, and this 14-day immersion is designed to let you feel exactly why.</p>
      <p>This is not a rush-through itinerary. It is a carefully paced journey that weaves together temple ceremonies, healing rituals, rice terrace walks, and space — lots of gloriously empty space for integration and inner listening.</p>

      <div class="pull-quote">"Bali doesn't ask you to believe anything. It simply shows you beauty until belief becomes irrelevant."</div>

      <h2>The Journey Unfolds</h2>
      <p><strong>Days 1–3: Arrival & Ubud.</strong> Land in Denpasar and head straight to the cultural heart of Bali — Ubud. Check into a rice-field villa, get grounded with a Balinese healing massage, and let the rhythm of the gamelan carry away the jet lag. Begin mornings with guided meditation overlooking the jungle canopy.</p>
      <p><strong>Days 4–6: Temple Circuit.</strong> Rise before dawn for sunrise at Pura Lempuyang, the "Gateway to Heaven." Visit the sacred lake temple Pura Ulun Danu Beratan, and attend a full moon ceremony at Pura Besakih, the mother temple draped in ancient offerings and cloud.</p>

      <div class="img-placeholder"></div>

      <p><strong>Days 7–9: North Bali & the Mountains.</strong> Escape the tourist trail and head north to Munduk. Waterfalls, clove plantations, and a village that feels untouched by time. Trek to Lake Tamblingan at dawn when mist still clings to the caldera.</p>
      <p><strong>Days 10–12: Seminyak & Coast.</strong> Descend to the coast for three days of intentional rest. Yoga at sunrise, long beach walks, fresh seafood at warungs by the water. A surf lesson if the waves call, or simply watching them if they don't.</p>
      <p><strong>Days 13–14: Integration & Farewell.</strong> Return to Ubud for a closing ceremony with a local healer, a final walk through the Monkey Forest, and an unhurried farewell dinner under the stars.</p>

      <h2>What to Expect</h2>
      <ul>
        <li>Daily movement — yoga, walking, or light trekking</li>
        <li>Encounters with genuine Balinese spiritual practice</li>
        <li>Accommodation in boutique guesthouses and jungle villas</li>
        <li>A mixture of solo time and guided group experiences</li>
        <li>Meals that honor both body and culture</li>
      </ul>

      <h2>Practical Notes</h2>
      <p>Best visited April through October (dry season). Lightweight, modest clothing is essential for temple visits — sarongs are often provided. Bali is a deeply conservative Hindu society; respect is the first and most important travel practice.</p>
    `,
  },
  peru: {
    title:    'Inca Trail Pilgrimage',
    tag:      'Adventure',
    meta:     'Peru \u2022 10 days \u2022 May \u2013 Sep',
    dest:     'Cusco & Machu Picchu, Peru',
    dur:      '10 days',
    time:     'May \u2013 September',
    cat:      'Adventure & History',
    diff:     'Challenging',
    highlights: [
      'Classic 4-day Inca Trail trek',
      'Sunrise at the Sun Gate (Inti Punku)',
      'Day in Cusco & the Sacred Valley',
      'Pisac market & local artisans',
      'Andean food & Pisco ceremony',
    ],
    gradient: 'linear-gradient(135deg, #6b4f3a 0%, #2e5430 50%, #c49a6c 100%)',
    content: `
      <h2>Why This Journey</h2>
      <p>The Inca Trail is not simply a hike — it is a pilgrimage that has moved people for centuries. Every stone underfoot was placed by Inca hands. Every pass you crest, every ruin you stumble upon in the mist, is a reminder that you are walking inside a living history.</p>
      <p>This 10-day itinerary builds in time to acclimatize properly, explore the Sacred Valley, and approach Machu Picchu not as a tourist attraction, but as the sacred site it truly is.</p>

      <div class="pull-quote">"The mountains don't care about your plans. They only ask that you show up, one step at a time."</div>

      <h2>Day by Day</h2>
      <p><strong>Days 1–2: Cusco.</strong> Arrive in the ancient Inca capital at 3,400 meters. Take it slow. Coca tea is your friend. Explore the Plaza de Armas, the Qorikancha sun temple, and the market of San Pedro. Let altitude be your teacher in patience.</p>
      <p><strong>Days 3–4: Sacred Valley.</strong> Descend into the Sacred Valley — the lungs of the Inca Empire. Visit Ollantaytambo, Pisac ruins, and spend time with local weavers whose craft contains centuries of knowledge. Sleep in the valley to continue acclimatization.</p>

      <div class="img-placeholder"></div>

      <p><strong>Days 5–8: The Trail.</strong> Four days on the classic Inca Trail. Day two is the hardest — Dead Woman's Pass at 4,215 meters — but the views from the top are the kind that rearrange something inside you. Cloud forests, orchids, ruins hidden in the mist.</p>
      <p><strong>Day 9: Machu Picchu.</strong> Arrive through the Sun Gate at dawn. The citadel reveals itself in layers as the mist lifts. This is your morning. No rush. Return in the afternoon for a guided exploration of the terraces, temples, and the Intihuatana stone.</p>
      <p><strong>Day 10: Return to Cusco.</strong> Train back to Cusco, a final meal, and a toast to where you walked.</p>

      <h2>What You'll Need</h2>
      <ul>
        <li>Good hiking boots (broken in!)</li>
        <li>Layers for cold nights above 4000m</li>
        <li>Permits booked months in advance (trail has daily quotas)</li>
        <li>A spirit willing to be changed</li>
      </ul>
    `,
  },
  morocco: {
    title:    'Desert Soul of Morocco',
    tag:      'Cultural',
    meta:     'Morocco \u2022 9 days \u2022 Year-round',
    dest:     'Morocco (Marrakech to Merzouga)',
    dur:      '9 days',
    time:     'Year-round (avoid July–Aug heat)',
    cat:      'Cultural Immersion',
    diff:     'Easy–Moderate',
    highlights: [
      'Marrakech medina & Djemaa el-Fna',
      'Blue city of Chefchaouen',
      'Sahara camel ride at sunset',
      'Overnight camp under the stars',
      'Berber village hospitality',
    ],
    gradient: 'linear-gradient(135deg, #c9834e 0%, #8b2e14 50%, #d4a853 100%)',
    content: `
      <h2>A Land of Contrasts</h2>
      <p>Morocco is sensory abundance. The call to prayer at dawn, the labyrinthine medinas that seem designed to make you blissfully lost, the scent of cumin and rose water, the silence of the desert at night. Nine days is barely enough — but it's enough to fall irrevocably in love.</p>

      <div class="pull-quote">"The Sahara teaches you the value of one thing at a time: one star, one breath, one grain of sand."</div>

      <h2>The Route</h2>
      <p><strong>Days 1–3: Marrakech.</strong> Begin in the rose-red city. Lose yourself in the souks of the medina. Watch the street performers and storytellers of Djemaa el-Fna at dusk. Visit the Saadian Tombs, the Bahia Palace, and take a cooking class in a riad kitchen.</p>
      <p><strong>Day 4: Atlas Mountains.</strong> A day trip into the High Atlas to the Berber village of Imlil — where mules still carry supplies and hospitality is unstinting. Mint tea, bread from a clay oven, views that make city life feel very far away.</p>

      <div class="img-placeholder"></div>

      <p><strong>Days 5–6: Erg Chebbi & the Sahara.</strong> Drive through the dramatic Dades Gorge and Todra Canyon to reach the dunes of Merzouga. Mount camels at sunset and ride into the Erg Chebbi dunes. Sleep in a luxury desert camp — dinner by firelight, an entire galaxy overhead, silence so complete it hums.</p>
      <p><strong>Days 7–8: Fès.</strong> The medina of Fès el-Bali is the world's largest living medieval city. A guide is essential — not because you'll get lost (you will), but because every alley has a story worth knowing. Watch leather tanners in the famous Chouara tannery, visit madrasas tiled in intricate zellige, drink coffee on a rooftop and watch the city breathe.</p>
      <p><strong>Day 9: Departure.</strong> A last morning in the medina, a last glass of mint tea, and a passport full of more than just stamps.</p>

      <h2>Travel Notes</h2>
      <ul>
        <li>Dress modestly — shoulders and knees covered in medinas</li>
        <li>Bargaining is an art and a pleasure; enjoy it</li>
        <li>Accommodation in riads (traditional courtyard houses) for the full experience</li>
        <li>Best months: March–May and September–November</li>
      </ul>
    `,
  },
};

// Default content for unmapped journeys
function defaultContent(title) {
  return `
    <h2>About This Journey</h2>
    <p>This destination is a place that has called to soul-seekers and adventurers for generations. Every journey here is unique — shaped by the season, the encounters, and what you're ready to receive.</p>
    <p>A full guide for <em>${title}</em> is coming soon. In the meantime, reach out and let's talk about building your perfect itinerary.</p>
    <div class="pull-quote">"The world is a book, and those who do not travel read only one page."</div>
    <h2>Why This Destination</h2>
    <p>This is a journey that offers a rare combination of landscape, culture, and inner quiet — the ingredients for genuine transformation. Whether you come seeking adventure, cultural depth, spiritual renewal, or simply new perspective, this place delivers.</p>
    <a href="index.html#contact" class="btn btn--primary" style="margin-top:1.5rem;">Inquire About This Journey</a>
  `;
}

// Initialize journey detail page
function initJourneyPage() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id') || 'bali';
  const data = journeys[id];

  const heroEl      = document.getElementById('journeyHero');
  const titleEl     = document.getElementById('journeyTitle');
  const tagEl       = document.getElementById('journeyTag');
  const metaEl      = document.getElementById('journeyMeta');
  const mainEl      = document.getElementById('journeyMain');
  const sdDest      = document.getElementById('sdDest');
  const sdDur       = document.getElementById('sdDur');
  const sdTime      = document.getElementById('sdTime');
  const sdCat       = document.getElementById('sdCat');
  const sdDiff      = document.getElementById('sdDiff');
  const hlList      = document.getElementById('sidebarHighlights');

  if (!titleEl) return; // not on journey page

  if (data) {
    if (titleEl)  titleEl.textContent  = data.title;
    if (tagEl)    tagEl.textContent    = data.tag;
    if (metaEl)   metaEl.textContent   = data.meta;
    if (heroEl)   heroEl.style.background = data.gradient;
    if (mainEl)   mainEl.innerHTML     = data.content;
    if (sdDest)   sdDest.textContent   = data.dest;
    if (sdDur)    sdDur.textContent    = data.dur;
    if (sdTime)   sdTime.innerHTML     = data.time;
    if (sdCat)    sdCat.textContent    = data.cat;
    if (sdDiff)   sdDiff.textContent   = data.diff;
    if (hlList && data.highlights) {
      hlList.innerHTML = data.highlights.map(h => `<li>${h}</li>`).join('');
    }
    document.title = `${data.title} — Soul Aligned Travels`;
  } else {
    // Generic fallback
    const guessTitle = id.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
    if (titleEl) titleEl.textContent = guessTitle;
    if (mainEl)  mainEl.innerHTML = defaultContent(guessTitle);
    document.title = `${guessTitle} — Soul Aligned Travels`;
  }
}

if (document.getElementById('journeyTitle')) {
  initJourneyPage();
}

/* --- Intersection Observer for fade-in --- */
const fadeEls = document.querySelectorAll('.card, .testimonial, .value, .stat');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  fadeEls.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
}
