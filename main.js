/* ============================================================
   Soul Aligned Travels — main.js
   ============================================================ */

/* ---- Nav scroll + mobile burger ---- */
const nav    = document.getElementById('nav');
const burger = document.getElementById('navBurger');
const menu   = document.getElementById('navMenu');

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
  let cur = 0;
  heroImgs[0].classList.add('active');
  setInterval(() => {
    heroImgs[cur].classList.remove('active');
    cur = (cur + 1) % heroImgs.length;
    heroImgs[cur].classList.add('active');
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
      const cats = (item.dataset.cat || '').split(' ');
      const show = filter === 'all' || cats.includes(filter);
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

/* ---- Property collaboration data ---- */
const PROPERTIES = {
  'bald-seagle': {
    title:       'The Bald Seagle',
    cat:         'Paid Collab • Waterfront',
    meta:        'Port Orchard, WA • Puget Sound • Nov 9–13, 2026',
    location:    'Port Orchard, WA',
    dates:       'Nov 9–13, 2026',
    type:        'Paid Collaboration',
    host:        'Rachel',
    deliverables:'Reels',
    status:      'Content in Progress',
    gradient:    'radial-gradient(ellipse at 35% 55%, #0a1a2a 0%, #0d1520 55%, #060a10 100%)',
    intro:       'MCM waterfront retreat on Puget Sound — soaking tub, wood-burning stove, kayaks, and unobstructed views of Rich Passage. The first paid collaboration for Soul Aligned Travels.',
    highlights:  ['Furnished waterfront deck','Unobstructed views of Rich Passage','Soaking tub','Wood-burning stove','Kayaks included'],
    body: `
      <h2>The Property</h2>
      <p>The Bald Seagle is a mid-century modern waterfront retreat sitting right on Puget Sound in Port Orchard. It’s the kind of place that immediately slows your nervous system down — a wall of windows facing Rich Passage, a wood-burning stove to curl up beside, a soaking tub with a view.</p>
      <div class="pull-quote">“First paid collaboration for Soul Aligned Travels — and the kind of stay that makes you understand why people fall in love with the PNW.”</div>
      <h2>The Collaboration</h2>
      <p>Rachel reached out for content that would capture the MCM character and the unbeatable waterfront setting. We spent five days living in the space, shooting at golden hour on the deck, kayaking at dawn, and capturing the warmth of the interior in the evenings.</p>
      <p>The brief was to show the property as an escape — a place to actually decompress, not just check in.</p>
      <h2>What We Captured</h2>
      <ul>
        <li>Golden hour on the furnished waterfront deck</li>
        <li>Kayak launch at dawn, Rich Passage in the background</li>
        <li>Fireside evenings with the wood-burning stove</li>
        <li>Soaking tub with Puget Sound views</li>
        <li>MCM interior details and styling</li>
      </ul>
    `,
  },

  'chestnut-cottage': {
    title:       'Chestnut Cottage at Haven',
    cat:         'Trade • Lakefront',
    meta:        'Lakewood, WA • Lake Steilacoom • Oct 20–22, 2026',
    location:    'Lakewood, WA',
    dates:       'Oct 20–22, 2026',
    type:        'Trade Collaboration',
    host:        'Lisa Klinkhammer',
    deliverables:'6 Reels delivered (2 bonus)',
    status:      'Completed',
    videos: [
      { type: 'drive', url: 'https://drive.google.com/file/d/1E0L0Xwm4CMpOhA5PosoUPBB_S45x6dtE/preview' },
      { type: 'drive', url: 'https://drive.google.com/file/d/1julGF92jjBrdp-T_q_z314Zm-il5pnZc/preview' },
      { type: 'drive', url: 'https://drive.google.com/file/d/1R2JDDkM58kzmSRBfJ-hW-BQFnXlOEAvx/preview' },
      { type: 'drive', url: 'https://drive.google.com/file/d/1La21yQipEjvVUeyLzxQxoDY-BkbjDPLI/preview' },
      { type: 'drive', url: 'https://drive.google.com/file/d/1nEG4g06sF0qMSj-UQHCBRjIgVQUR3hI3/preview' },
      { type: 'drive', url: 'https://drive.google.com/file/d/1txzB8oBsmjFvju2t-27nkwdqTqq773KO/preview' },
    ],
    gradient:    'radial-gradient(ellipse at 55% 45%, #2a1a08 0%, #1a2a3a 50%, #0a1218 100%)',
    intro:       'Lakefront cottage on Lake Steilacoom with spa bath, heated floors, four coffee brew methods, and a firepit right at the water’s edge. The “mama bear” of the Haven family of three properties.',
    highlights:  ['Spa bath','Heated floors','4 coffee brew methods','Firepit at the water’s edge','Part of Haven — 3 sister properties','6 Reels delivered (2 more than promised)','Content now used in paid social ads'],
    body: `
      <h2>The Property</h2>
      <p>Chestnut Cottage is the “mama bear” of Haven — a family of three lakefront properties on Lake Steilacoom in Lakewood. It’s warm, considered, and completely dialed in: heated floors underfoot, a spa bath to sink into, four different ways to brew your morning coffee, and a firepit positioned right at the water’s edge.</p>
      <div class="pull-quote">“Lisa delivered six reels — two more than promised — and is now using them for paid social ads. That’s the goal.”</div>
      <h2>The Collaboration</h2>
      <p>Host Lisa Klinkhammer manages all three Haven properties: Chestnut Cottage (mama bear), Heron House (papa bear), and Little Leaf (baby bear). This was our first stay together, and the brief was to capture the warmth and intention behind the curation of the space.</p>
      <p>We over-delivered — six reels instead of four — because the property kept giving. Lisa has since used the content in paid social ads, which is exactly the outcome we aim for.</p>
      <h2>What We Captured</h2>
      <ul>
        <li>Evening firepit at the lake’s edge, water reflecting the sky</li>
        <li>Morning coffee ritual — all four brew methods</li>
        <li>Spa bath scenes with lake views</li>
        <li>The warmth of heated floors on a crisp October morning</li>
        <li>Cottage exterior in autumn light</li>
        <li>Quiet dock moments at sunrise</li>
      </ul>
    `,
  },

  'lodges-on-vashon': {
    title:       'Lodges on Vashon',
    cat:         'Trade • Island',
    meta:        'Vashon Island, WA • July 2026 • 2 nights',
    location:    'Vashon Island, WA',
    dates:       'July 2026',
    type:        'Trade Collaboration',
    host:        'Toña Molina Zubia (COO)',
    deliverables:'Reels delivered',
    status:      'Completed — First SAT Collab',
    videos: [
      { type: 'instagram', url: 'https://www.instagram.com/reel/DcQ-qyEoV-l/embed/' },
      { type: 'instagram', url: 'https://www.instagram.com/reel/Db8vsFVI_69/embed/' },
    ],
    gradient:    'radial-gradient(ellipse at 40% 50%, #1a3020 0%, #0d1f14 55%, #080f0a 100%)',
    intro:       'Boutique lodges on Vashon Island — the first ever Soul Aligned Travels collaboration. A two-night stay that set the tone for everything that followed.',
    highlights:  ['Boutique island lodges','Vashon Island ferry access','First SAT collaboration','Reels delivered'],
    body: `
      <h2>Where It All Began</h2>
      <p>Every story has a first chapter. For Soul Aligned Travels, it was here — Lodges on Vashon, a collection of boutique lodges on Vashon Island, Washington. A two-night trade stay that turned into the foundation of everything this brand has become.</p>
      <div class="pull-quote">“The one that started it all. Vashon Island in July, and a collaboration that showed me exactly what this work could be.”</div>
      <h2>The Collaboration</h2>
      <p>Host Toña Molina Zubia (COO) brought us in to capture the distinctive character of the lodges — the quiet of island life, the beauty of the architecture, and the feeling of being completely away from the city without being far from it.</p>
      <p>Vashon Island is accessible only by ferry, which creates a natural decompression ritual just getting there. The lodges lean into that: they’re designed to feel like a destination, not just a place to sleep.</p>
      <h2>What We Captured</h2>
      <ul>
        <li>Lodge exteriors in the island summer light</li>
        <li>The ferry crossing — Seattle skyline receding</li>
        <li>Interior warmth and architectural details</li>
        <li>Island exploration — farms, art, slow mornings</li>
      </ul>
    `,
  },

  'rain-society': {
    title:       'Vashon ⬦ The Rain Society',
    cat:         'Trade • Wellness',
    meta:        'Vashon Island, WA • December 17, 2026',
    location:    'Vashon Island, WA',
    dates:       'December 17, 2026',
    type:        'Trade Collaboration',
    host:        'Toña Molina Zubia',
    deliverables:'Launch content',
    status:      'Upcoming — Dec 17',
    gradient:    'radial-gradient(ellipse at 45% 50%, #1a2a1e 0%, #101a12 55%, #060d08 100%)',
    intro:       'A return to Vashon Island to capture the launch of a new wellness package: sauna, cold plunge, red light therapy, and a salt cave at The Rain Society, paired with a Lodges stay.',
    highlights:  ['Sauna','Cold plunge','Red light therapy','Salt cave','Paired Lodges stay','Wellness launch content'],
    body: `
      <h2>A Return to Vashon</h2>
      <p>Lodges on Vashon is launching a new wellness partnership with The Rain Society, opening December 8. We’re returning to the island on December 17 to capture the launch — a full wellness immersion pairing the lodge stay with the new sauna, cold plunge, red light therapy, and salt cave experience.</p>
      <div class="pull-quote">“The perfect PNW winter wellness escape — and we get to be the ones who introduce it to the world.”</div>
      <h2>The Collaboration</h2>
      <p>This one-night stay is focused on launch content for The Rain Society’s new wellness offerings. The brief is to show the full arc: arriving at the lodges, moving into the wellness space, the contrast of heat and cold, and the deep quiet that follows.</p>
      <p>Winter on Vashon has a different texture than summer — moodier, more atmospheric, perfect for the wellness story we’re telling.</p>
    `,
  },

  'little-leaf': {
    title:       'Little Leaf Cottage at Haven',
    cat:         'Trade • Couples Retreat',
    meta:        'Lakewood, WA • Lake Steilacoom • Dates TBD',
    location:    'Lakewood, WA',
    dates:       'TBD',
    type:        'Trade Collaboration',
    host:        'Lisa Klinkhammer',
    deliverables:'Reels',
    status:      'Upcoming',
    gradient:    'radial-gradient(ellipse at 40% 60%, #182814 0%, #0f1a0a 55%, #080d05 100%)',
    intro:       'The “baby bear” of the Haven family on Lake Steilacoom. A couples retreat collaboration with Michael — capturing the smaller, cozier side of the Haven experience.',
    highlights:  ['Cozy couples retreat','Part of the Haven family','Lake Steilacoom access','Flexible timing'],
    body: `
      <h2>The Baby Bear</h2>
      <p>Little Leaf is the smallest and most intimate of the three Haven properties on Lake Steilacoom — the “baby bear” to Chestnut Cottage’s mama and Heron House’s papa. We’ll be approaching this one as a couples retreat collaboration with Michael.</p>
      <div class="pull-quote">“Small but perfect — Little Leaf is Haven at its most intimate.”</div>
      <h2>The Collaboration</h2>
      <p>After the success of the Chestnut Cottage content (now running as paid social ads), host Lisa Klinkhammer has invited us back to document Little Leaf. The angle will be romantic and cozy — a weekend escape for two.</p>
      <p>Dates are flexible. Stay tuned.</p>
    `,
  },

  'heron-house': {
    title:       'Heron House at Haven',
    cat:         'Trade • Lakefront',
    meta:        'Lakewood, WA • Lake Steilacoom • Available Dec 1',
    location:    'Lakewood, WA',
    dates:       'Available Dec 1, 2026',
    type:        'Trade Collaboration',
    host:        'Lisa Klinkhammer',
    deliverables:'Reels',
    status:      'Upcoming',
    gradient:    'radial-gradient(ellipse at 60% 40%, #0a1e1e 0%, #061414 55%, #030808 100%)',
    intro:       'The “papa bear” of Haven — the largest of the three Lake Steilacoom properties. Available from December 1. Part of the ongoing Haven collaboration with host Lisa Klinkhammer.',
    highlights:  ['Largest Haven property','Lake Steilacoom','Part of the Haven family','Available Dec 1'],
    body: `
      <h2>The Papa Bear</h2>
      <p>Heron House is the largest of the three Haven properties — the “papa bear” to Chestnut Cottage and Little Leaf. It sits on the same stretch of Lake Steilacoom in Lakewood, sharing the same water access, the same firepit culture, and the same intention behind the curation.</p>
      <div class="pull-quote">“The full Haven trilogy — we started with Chestnut, we’re doing Little Leaf, and Heron House completes the story.”</div>
      <h2>The Collaboration</h2>
      <p>Host Lisa Klinkhammer has the property available from December 1. No dates are set yet, but this is the final piece of the Haven collaboration arc — giving us a complete content library for all three properties and a full picture of what a stay at Haven looks like.</p>
    `,
  },

  'puyallup-cottage': {
    title:       'Puyallup Riverfront Cottage',
    cat:         'Trade • Riverfront',
    meta:        'Puyallup, WA • Puyallup River • Dates TBD',
    location:    'Puyallup, WA',
    dates:       'TBD',
    type:        'Trade Collaboration',
    host:        'Lisa Klinkhammer',
    deliverables:'Reels',
    status:      'Upcoming',
    gradient:    'radial-gradient(ellipse at 50% 50%, #1a2a10 0%, #0f1a0a 55%, #080d05 100%)',
    intro:       'A cozy cottage on the Puyallup River — separate from the Haven properties. A potential sisters trip collab with Caroline. Dates to be confirmed.',
    highlights:  ['Riverside location','Puyallup River','Separate from Haven properties','Sisters trip angle'],
    body: `
      <h2>The Property</h2>
      <p>Host Lisa Klinkhammer also manages this riverside cottage on the Puyallup River — entirely separate from the Haven family of properties in Lakewood. It’s a cozy, intimate space with a very different energy: the sound of a river instead of a lake, a more wooded, tucked-away feeling.</p>
      <div class="pull-quote">“A river cottage, a sisters trip, and the kind of content that makes people want to pack a bag immediately.”</div>
      <h2>The Collaboration</h2>
      <p>A sisters trip content angle with Caroline was initially planned for this one, but the window may have shifted. Dates are TBD — we’re keeping it flexible and will confirm when the timing is right.</p>
    `,
  },
};

/* ---- Init single property page ---- */
function initProperty() {
  const titleEl = document.getElementById('jrnyTitle');
  if (!titleEl) return;

  const id = new URLSearchParams(window.location.search).get('id') || 'bald-seagle';
  const d  = PROPERTIES[id];

  if (!d) {
    titleEl.textContent = 'Coming Soon';
    return;
  }

  document.title = `${d.title} — Soul Aligned Travels`;

  const set = (sel, val, html) => {
    const el = document.getElementById(sel);
    if (!el) return;
    if (html) el.innerHTML = val; else el.textContent = val;
  };

  set('jrnyTitle',     d.title);
  set('jrnyCat',       d.cat);
  set('jrnyMeta',      d.meta);
  set('jrnyBody',      d.body, true);
  set('jrnyIntroLeft', `<p>${d.intro}</p>`, true);

  const hero = document.getElementById('jrnyHero');
  if (hero) hero.style.background = d.gradient;

  const imgFull = document.getElementById('jrnyImgFull');
  if (imgFull) imgFull.style.background = d.gradient;

  const img2a = document.getElementById('jrnyImg2a');
  if (img2a) img2a.style.background = d.gradient.replace(/ellipse at [\d%]+ [\d%]+/, 'ellipse at 25% 60%');
  const img2b = document.getElementById('jrnyImg2b');
  if (img2b) img2b.style.background = d.gradient.replace(/ellipse at [\d%]+ [\d%]+/, 'ellipse at 70% 35%');

  const specs = document.getElementById('jrnySpecs');
  if (specs) {
    specs.innerHTML = [
      ['Location',     d.location],
      ['Stay Dates',   d.dates],
      ['Type',         d.type],
      ['Host',         d.host],
      ['Deliverables', d.deliverables],
      ['Status',       d.status],
    ].map(([k, v]) => `<li><span>${k}</span><strong>${v}</strong></li>`).join('');
  }

  const hlList = document.getElementById('jrnyHlList');
  if (hlList) {
    hlList.innerHTML = d.highlights.map(h => `<li>${h}</li>`).join('');
  }

  // Video section
  const videoSection = document.getElementById('jrnyVideo');
  const videoGrid    = document.getElementById('jrnyVideoGrid');
  if (videoSection && videoGrid && d.videos && d.videos.length) {
    videoSection.style.display = '';
    videoGrid.innerHTML = d.videos.map(v => {
      if (v.type === 'instagram') {
        return `<div class="jrny-video__item">
          <iframe src="${v.url}" allowfullscreen scrolling="no" allowtransparency></iframe>
        </div>`;
      }
      if (v.type === 'drive') {
        return `<div class="jrny-video__item">
          <iframe src="${v.url}" allow="autoplay" allowfullscreen></iframe>
        </div>`;
      }
      if (v.type === 'video') {
        return `<div class="jrny-video__item">
          <video src="${v.url}" controls playsinline muted loop></video>
        </div>`;
      }
      return '';
    }).join('');
  }

  // Update "More Work" to exclude current
  const moreGrid = document.getElementById('moreGrid');
  if (moreGrid) {
    const others = Object.entries(PROPERTIES)
      .filter(([k]) => k !== id)
      .slice(0, 3);
    moreGrid.innerHTML = others.map(([k, p]) => `
      <a href="project.html?id=${k}" class="gal-item">
        <div class="gal-item__bg gal-item__bg--${k.replace(/-/g, '-')}"></div>
        <div class="gal-item__info">
          <span class="gal-item__cat">${p.cat}</span>
          <h2 class="gal-item__title">${p.title}</h2>
          <p class="gal-item__meta">${p.location}</p>
        </div>
      </a>
    `).join('');
  }
}

initProperty();

/* ---- Fade-in on scroll ---- */
function initFade() {
  const els = document.querySelectorAll('.sel-item, .gal-item, .num, .jrny-hl-list li');
  if (!('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity   = '1';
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
