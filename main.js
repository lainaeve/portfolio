/* ============================================================
   Soul Aligned Travels — main.js
   ============================================================ */

/* ---- Nav: scroll class + mobile burger ---- */
const nav     = document.getElementById('nav');
const burger  = document.getElementById('navBurger');
const menu    = document.getElementById('navMenu');

function updateNav() {
  if (!nav) return;
  if (window.scrollY > 60) nav.classList.add('scrolled');
  else nav.classList.remove('scrolled');
}
window.addEventListener('scroll', updateNav, { passive: true });
updateNav();

if (burger && menu) {
  burger.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    nav.classList.toggle('menu-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });
  menu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      menu.classList.remove('open');
      nav.classList.remove('menu-open');
      document.body.style.overflow = '';
    });
  });
}

/* ---- Hero background crossfade ---- */
const heroImgs = document.querySelectorAll('.hero__img');
if (heroImgs.length) {
  let current = 0;
  heroImgs[0].classList.add('active');
  setInterval(() => {
    heroImgs[current].classList.remove('active');
    current = (current + 1) % heroImgs.length;
    heroImgs[current].classList.add('active');
  }, 5000);
}

/* ---- Gallery filter ---- */
const filterBtns = document.querySelectorAll('.gal-filter__btn');
const galItems   = document.querySelectorAll('#gallery .gal-item');
const galEmpty   = document.getElementById('galEmpty');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    let count = 0;
    galItems.forEach(item => {
      const show = filter === 'all' || item.dataset.cat === filter;
      item.style.display = show ? '' : 'none';
      if (show) count++;
    });
    if (galEmpty) galEmpty.style.display = count === 0 ? 'block' : 'none';
  });
});

/* ---- Contact form ---- */
const form   = document.getElementById('contactForm');
const formOk = document.getElementById('formOk');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('.cform__btn');
    const orig = btn.textContent;
    btn.textContent = 'Sending…';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = orig;
      btn.disabled = false;
      form.reset();
      if (formOk) { formOk.classList.add('visible'); setTimeout(() => formOk.classList.remove('visible'), 5000); }
    }, 1200);
  });
}

/* ---- Journey data ---- */
const JOURNEYS = {
  bali: {
    title:    'Sacred Bali Immersion',
    cat:      'Spiritual',
    meta:     'Indonesia \u2022 14 days \u2022 Apr \u2013 Oct',
    dest:     'Bali, Indonesia',
    dur:      '14 days',
    time:     'April \u2013 October',
    category: 'Spiritual & Wellness',
    diff:     'Moderate',
    intro:    'Temple ceremonies, rice terrace walks, and sunrise yoga at the heart of the Island of Gods. A 14-day immersion designed to let Bali\u2019s sacred heart work on you.',
    gradient: 'radial-gradient(ellipse at 40% 50%, #1e4a30 0%, #0d2518 50%, #050f0a 100%)',
    highlights: ['Sunrise ceremony at Pura Besakih','Rice terrace walk in Tegallalang','Daily yoga & meditation','Traditional Kecak fire dance','Cooking class with a local family'],
    body: `
      <h2>The Invitation</h2>
      <p>Bali is not just a destination \u2014 it is a mirror. The moment you step off the plane and breathe in the scent of frangipani and incense, something in you begins to soften.</p>
      <div class="pull-quote">\u201CBali doesn\u2019t ask you to believe anything. It simply shows you beauty until belief becomes irrelevant.\u201D</div>
      <h2>The Journey Unfolds</h2>
      <p><strong>Days 1\u20133:</strong> Arrive in Ubud. Rice-field villa, Balinese healing massage, morning meditation over the jungle canopy.</p>
      <p><strong>Days 4\u20136:</strong> Temple circuit. Sunrise at Pura Lempuyang, full moon ceremony at Pura Besakih draped in ancient offerings and cloud.</p>
      <p><strong>Days 7\u20139:</strong> North Bali & the Mountains. Waterfalls, clove plantations, and the village of Munduk. Trek to Lake Tamblingan at dawn.</p>
      <p><strong>Days 10\u201312:</strong> Seminyak & coast. Yoga at sunrise, long beach walks, fresh seafood, optional surfing.</p>
      <p><strong>Days 13\u201314:</strong> Integration & farewell. Closing ceremony with a local healer, a final walk through the Monkey Forest.</p>
      <h2>What to Expect</h2>
      <ul>
        <li>Daily movement \u2014 yoga, walking, or light trekking</li>
        <li>Encounters with genuine Balinese spiritual practice</li>
        <li>Accommodation in boutique guesthouses and jungle villas</li>
        <li>Meals that honor both body and culture</li>
      </ul>
    `,
  },
  peru: {
    title:    'Inca Trail Pilgrimage',
    cat:      'Adventure',
    meta:     'Peru \u2022 10 days \u2022 May \u2013 Sep',
    dest:     'Cusco & Machu Picchu',
    dur:      '10 days',
    time:     'May \u2013 September',
    category: 'Adventure & History',
    diff:     'Challenging',
    intro:    'Follow ancient Inca paths through cloud forests and mountain passes to the lost city of Machu Picchu. A true pilgrimage on sacred ground.',
    gradient: 'radial-gradient(ellipse at 50% 40%, #2a1e10 0%, #1a1008 50%, #0f0a05 100%)',
    highlights: ['Classic 4-day Inca Trail trek','Sunrise at the Sun Gate (Inti Punku)','Day in Cusco & the Sacred Valley','Pisac market & local artisans','Andean food & Pisco ceremony'],
    body: `
      <h2>Why This Journey</h2>
      <p>The Inca Trail is not simply a hike \u2014 it is a pilgrimage that has moved people for centuries. Every stone underfoot was placed by Inca hands.</p>
      <div class="pull-quote">\u201CThe mountains don\u2019t care about your plans. They only ask that you show up, one step at a time.\u201D</div>
      <h2>Day by Day</h2>
      <p><strong>Days 1\u20132:</strong> Cusco acclimatization. Coca tea, Plaza de Armas, the Qorikancha sun temple.</p>
      <p><strong>Days 3\u20134:</strong> Sacred Valley. Ollantaytambo, Pisac ruins, time with local weavers.</p>
      <p><strong>Days 5\u20138:</strong> The Trail. Four days on the classic route. Day two peaks at Dead Woman\u2019s Pass at 4,215 meters.</p>
      <p><strong>Day 9:</strong> Machu Picchu at dawn through the Sun Gate. The citadel reveals itself in layers as the mist lifts.</p>
      <p><strong>Day 10:</strong> Train back to Cusco, final meal, toast.</p>
    `,
  },
  morocco: {
    title:    'Desert Soul of Morocco',
    cat:      'Cultural',
    meta:     'Morocco \u2022 9 days \u2022 Year-round',
    dest:     'Marrakech to Merzouga',
    dur:      '9 days',
    time:     'Year-round (avoid Jul\u2013Aug)',
    category: 'Cultural Immersion',
    diff:     'Easy\u2013Moderate',
    intro:    'From the medinas of Marrakech to sleeping under stars in the Sahara dunes of Merzouga. Nine days barely enough \u2014 but enough to fall irrevocably in love.',
    gradient: 'radial-gradient(ellipse at 60% 50%, #3a1a08 0%, #240e04 50%, #140802 100%)',
    highlights: ['Marrakech medina & Djemaa el-Fna','Atlas Mountain village visit','Sahara camel ride at sunset','Overnight desert camp under stars','Fès medina with a local guide'],
    body: `
      <h2>A Land of Contrasts</h2>
      <p>Morocco is sensory abundance. The call to prayer at dawn, labyrinthine medinas designed to make you blissfully lost, the scent of cumin and rose water, the silence of the desert at night.</p>
      <div class="pull-quote">\u201CThe Sahara teaches you the value of one thing at a time: one star, one breath, one grain of sand.\u201D</div>
      <h2>The Route</h2>
      <p><strong>Days 1\u20133:</strong> Marrakech. Souks, Djemaa el-Fna at dusk, Bahia Palace, cooking class in a riad kitchen.</p>
      <p><strong>Day 4:</strong> Atlas Mountains. Berber village of Imlil \u2014 mint tea, clay-oven bread, views that make city life feel very far away.</p>
      <p><strong>Days 5\u20136:</strong> Erg Chebbi & the Sahara. Camel ride into the dunes at sunset. Luxury desert camp, firelight dinner, an entire galaxy overhead.</p>
      <p><strong>Days 7\u20138:</strong> Fès. The world\u2019s largest living medieval city. Chouara tannery, intricate madrasas, rooftop coffee.</p>
      <p><strong>Day 9:</strong> A last glass of mint tea, and a passport full of more than just stamps.</p>
    `,
  },
};

function defaultJourney(id) {
  const title = id.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  return {
    title,
    cat:      'Journey',
    meta:     'Destination \u2022 Details coming soon',
    dest:     title,
    dur:      'TBC',
    time:     'TBC',
    category: 'Travel',
    diff:     'TBC',
    intro:    'A full guide for this destination is coming soon. Reach out and let\u2019s talk about building your perfect itinerary.',
    gradient: 'radial-gradient(ellipse at 40% 50%, #1a1a1a 0%, #0d0d0d 100%)',
    highlights: ['Full details coming soon'],
    body: `<h2>Coming Soon</h2><p>This destination is being documented. In the meantime, <a href="index.html#contact" style="color:var(--accent)">get in touch</a> to start planning.</p>`,
  };
}

/* ---- Init single journey page ---- */
function initJourney() {
  const titleEl = document.getElementById('jrnyTitle');
  if (!titleEl) return;

  const id = new URLSearchParams(window.location.search).get('id') || 'bali';
  const d  = JOURNEYS[id] || defaultJourney(id);

  document.title = `${d.title} \u2014 Soul Aligned Travels`;

  const set = (sel, val, html) => {
    const el = document.getElementById(sel);
    if (!el) return;
    if (html) el.innerHTML = val; else el.textContent = val;
  };

  set('jrnyTitle',    d.title);
  set('jrnyCat',      d.cat);
  set('jrnyMeta',     d.meta);
  set('jrnyBody',     d.body, true);
  set('jrnyIntroLeft', `<p>${d.intro}</p>`, true);

  const hero = document.getElementById('jrnyHero');
  if (hero) hero.style.background = d.gradient;

  const imgFull = document.getElementById('jrnyImgFull');
  if (imgFull) imgFull.style.background = d.gradient;

  const img2a = document.getElementById('jrnyImg2a');
  if (img2a) img2a.style.background = d.gradient.replace('40% 50%', '25% 60%');
  const img2b = document.getElementById('jrnyImg2b');
  if (img2b) img2b.style.background = d.gradient.replace('40% 50%', '70% 35%');

  const specs = document.getElementById('jrnySpecs');
  if (specs) {
    specs.innerHTML = [
      ['Destination', d.dest],
      ['Duration',    d.dur],
      ['Best time',   d.time],
      ['Category',    d.category],
      ['Difficulty',  d.diff],
    ].map(([k, v]) => `<li><span>${k}</span><strong>${v}</strong></li>`).join('');
  }

  const hlList = document.getElementById('jrnyHlList');
  if (hlList) {
    hlList.innerHTML = d.highlights.map(h => `<li>${h}</li>`).join('');
  }
}

initJourney();

/* ---- Fade-in on scroll ---- */
function initFade() {
  const els = document.querySelectorAll('.sel-item, .gal-item, .num, .jrny-hl-list li');
  if (!('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.08 });

  els.forEach((el, i) => {
    el.style.opacity    = '0';
    el.style.transform  = 'translateY(18px)';
    el.style.transition = `opacity 0.7s ${i * 0.05}s ease, transform 0.7s ${i * 0.05}s ease`;
    io.observe(el);
  });
}
initFade();
