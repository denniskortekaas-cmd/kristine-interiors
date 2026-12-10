/* Portfolio page: portfolio.kristineinteriors.com
 *
 * All projects live in PROJECTS below; the page is built from it.
 *
 * To add a photo: put two files in images/portfolio/:
 *   <project-id>-<nn>.jpg    at most 1800 px wide (landscape) or 1200 px wide (portrait)
 *   <project-id>-<nn>-s.jpg  half that width
 * strip location data (EXIF) when you make them, then add [nn, width, height, 'description']
 * to a row. A row holds one photo, two photos, or one landscape plus one portrait;
 * the first row of a project is its large opening photo.
 */
{
  const PROJECTS = [
    {
      id: 'park-horizon-3br',
      name: 'Park Horizon',
      meta: '3 bedrooms · Dubai Hills Estate',
      note: 'Pale oak, soft whites and touches of sage, with the greenery of Dubai Hills just outside. Rounded furniture keeps the open rooms soft and calm.',
      cover: '03',
      rows: [
        [['01', 1800, 1200, 'Living room with a curved white sofa and a view over Dubai Hills']],
        [['02', 1200, 1800, 'Oak armchair and palm by the window'], ['03', 1200, 1800, 'Oak console with an arched mirror and two lamps']],
        [['04', 1800, 1200, 'Living room with a curved sofa and round coffee tables']],
        [['05', 1200, 1800, 'Round fluted dining table by the window'], ['06', 1200, 1800, 'Table set in pale blue and white']],
        [['07', 1200, 1800, 'Open book on a stand'], ['08', 1200, 1800, 'Candle and books on a tray']],
        [['09', 1800, 1200, 'Main bedroom with linen bedding and a plaster relief'], ['10', 1800, 1200, 'Main bedroom with oak bedside tables']],
        [['11', 1800, 1200, 'Guest bedroom with sage cushions and abstract prints'], ['12', 1200, 1800, 'Sage cushions and an oak bedside table']],
        [['13', 1800, 1200, 'Guest bedroom with a view of the park']],
        [['14', 1280, 854, 'Study with an oak desk by the window'], ['15', 1200, 1800, 'Oak floor mirror by the window']],
      ],
    },
    {
      id: 'sobha-hartland',
      name: 'Sobha Hartland',
      meta: 'Crest A · 1 bedroom',
      note: 'Warm walnut against a cool white shell. A curved bouclé sofa, sculpted wood and a few soft greens make a one-bedroom feel generous.',
      cover: '09',
      rows: [
        [['01', 1800, 1200, 'Living room with a curved bouclé sofa and two framed prints']],
        [['02', 1600, 1066, 'Open living room and kitchen'], ['03', 1200, 1800, 'Walnut TV unit with a white vase']],
        [['04', 1800, 1200, 'Kitchen with a white island and bar stools'], ['05', 1600, 1066, 'Walnut TV unit and an olive tree']],
        [['06', 1800, 1200, 'Split walnut coffee table seen from above'], ['07', 1600, 1066, 'Walnut coffee table with a book and a moss bowl']],
        [['08', 1600, 1066, 'Bedroom with sage bedding and an upholstered headboard'], ['09', 1200, 1800, 'Organic mirror over a floating walnut vanity']],
      ],
    },
    {
      id: 'park-horizon-2br',
      name: 'Park Horizon',
      meta: '2 bedrooms · Dubai Hills Estate',
      note: 'Sand, taupe and deep chocolate with marble and walnut: a grounded, restful palette carried through every room.',
      cover: '02',
      rows: [
        [['01', 1600, 1066, 'Living room with a taupe corner sofa and marble coffee tables']],
        [['02', 1200, 1800, 'Sofa with chocolate cushions under a wave painting'], ['03', 1200, 1800, 'Marble coffee table with a diffuser']],
        [['04', 1600, 1066, 'Living and dining room with the open kitchen']],
        [['05', 1200, 1800, 'Dining table with eucalyptus and white bowls'], ['06', 1066, 1600, 'Walnut TV unit with a tall white vase']],
        [['07', 1800, 1200, 'Bedroom with a striped bedspread and a walnut dresser'], ['08', 1200, 1800, 'Walnut dresser with a round mirror and an olive tree']],
      ],
    },
    {
      id: 'district-one',
      name: 'Residence 29',
      meta: 'District One · 1 bedroom',
      note: 'Terracotta and sand against white walls, with arches, rounded forms and plenty of natural light.',
      cover: '02',
      rows: [
        [['01', 1600, 1066, 'Living room with a curved sofa and arch prints']],
        [['02', 1066, 1600, 'Rust armchair by the window'], ['03', 1066, 1600, 'Floating oak vanity with a wavy mirror and a bouclé stool']],
        [['04', 1600, 1066, 'Living room with the city beyond the windows'], ['05', 1600, 1066, 'Living and dining room']],
        [['06', 1600, 1066, 'Bedroom with an oak bed and an arched wall']],
      ],
    },
  ];

  const DIR = 'images/portfolio/';
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const file = (p, n, small) => `${DIR}${p.id}-${n}${small ? '-s' : ''}.jpg`;
  const srcset = (p, [n, w]) => `${file(p, n, true)} ${Math.round(w / 2)}w, ${file(p, n)} ${w}w`;

  /* ── Build the page ── */
  const index = document.getElementById('index');
  const holder = document.getElementById('projects');
  index.innerHTML = PROJECTS.map((p) => `
    <a class="pf-card" href="#${esc(p.id)}">
      <span class="pf-card-ph"><img src="${file(p, p.cover, true)}" alt="" width="600" height="900" /></span>
      <span class="pf-card-name">${esc(p.name)}</span>
      <span class="pf-card-sub">${esc(p.meta)}</span>
    </a>`).join('');

  holder.innerHTML = PROJECTS.map((p, pi) => {
    let k = 0;
    const rows = p.rows.map((row) => {
      const ars = row.map(([, w, h]) => w / h);
      const sum = ars.reduce((a, b) => a + b, 0);
      const pp = row.length === 2 && ars.every((a) => a < 1);
      const figs = row.map((img, i) => {
        const [n, w, h, alt] = img, frac = ars[i] / sum;
        const sizes = `(max-width: 640px) ${pp ? 50 : 100}vw, (max-width: 1200px) ${Math.round(frac * 100)}vw, ${Math.round(frac * 1120)}px`;
        return `<figure style="flex:${ars[i].toFixed(4)} 1 0;aspect-ratio:${w}/${h}" tabindex="0" role="button"
          data-p="${pi}" data-k="${k++}" aria-label="${esc(alt)}, open larger">
          <img src="${file(p, n)}" srcset="${srcset(p, img)}" sizes="${sizes}" width="${w}" height="${h}" alt="${esc(alt)}" loading="lazy" decoding="async" />
        </figure>`;
      }).join('');
      return `<div class="pf-row${pp ? ' pp' : ''}">${figs}</div>`;
    }).join('');
    return `
      <section class="pf-project" id="${esc(p.id)}">
        <div class="container">
          <div class="pf-head">
            <div><h2>${esc(p.name)}</h2><p class="pf-meta">${esc(p.meta)}</p></div>
            <p class="pf-note">${esc(p.note)}</p>
          </div>
          <div class="pf-rows">${rows}</div>
        </div>
      </section>`;
  }).join('');

  // Fade each photo in once it has loaded.
  const shown = (img) => img.classList.add('in');
  holder.querySelectorAll('img').forEach((img) => {
    if (img.complete && img.naturalWidth) shown(img);
    else { img.addEventListener('load', () => shown(img)); img.addEventListener('error', () => shown(img)); }
  });

  /* ── Photo viewer ── */
  const lb = document.getElementById('lb');
  const lbImg = document.getElementById('lb-img');
  const lbCap = document.getElementById('lb-cap');
  const flat = PROJECTS.map((p) => p.rows.flat());
  let cur = { p: 0, k: 0 }, opener = null;

  const show = () => {
    const p = PROJECTS[cur.p], list = flat[cur.p], [n, , , alt] = list[cur.k];
    lbImg.src = file(p, n);
    lbImg.alt = alt;
    lbCap.textContent = `${p.name}, ${p.meta.split(' · ')[0]} · ${cur.k + 1} / ${list.length}`;
    [-1, 1].forEach((d) => { const m = list[(cur.k + d + list.length) % list.length]; new Image().src = file(p, m[0]); });
  };
  const step = (d) => { const len = flat[cur.p].length; cur.k = (cur.k + d + len) % len; show(); };
  const open = (fig) => {
    opener = fig;
    cur = { p: +fig.dataset.p, k: +fig.dataset.k };
    show();
    document.documentElement.style.overflow = 'hidden';
    if (lb.showModal) lb.showModal(); else lb.setAttribute('open', '');
  };

  holder.addEventListener('click', (e) => { const f = e.target.closest('figure[data-p]'); if (f) open(f); });
  holder.addEventListener('keydown', (e) => {
    const f = e.target.closest('figure[data-p]');
    if (f && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); open(f); }
  });
  document.getElementById('lb-prev').addEventListener('click', () => step(-1));
  document.getElementById('lb-next').addEventListener('click', () => step(1));
  document.getElementById('lb-close').addEventListener('click', () => lb.close());
  lb.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });
  lb.addEventListener('close', () => {
    document.documentElement.style.overflow = '';
    if (opener) opener.focus({ preventScroll: true });
  });

  // Swipe left or right on a phone.
  const stage = document.getElementById('lb-stage');
  let x0 = null;
  stage.addEventListener('pointerdown', (e) => { x0 = e.clientX; });
  stage.addEventListener('pointerup', (e) => {
    if (x0 === null) return;
    const dx = e.clientX - x0; x0 = null;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
  });

  /* ── WhatsApp button appears once you scroll ── */
  const wa = document.getElementById('whatsapp-btn');
  const onScroll = () => wa.classList.toggle('visible', window.scrollY > 500);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}
