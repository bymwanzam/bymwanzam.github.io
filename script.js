/* ---------------------------------------------------------------
   Portfolio config. Edit these to change what the page shows.
---------------------------------------------------------------- */
const CONFIG = {
  user: 'bymwanzam',
  email: '',       // e.g. 'you@example.com', adds an Email button to Contact when set
  linkedin: '',    // e.g. 'https://www.linkedin.com/in/your-handle', adds a LinkedIn button when set
  // Never shown in the live feed, even with "Include forks" ticked.
  exclude: ['hackingtool', 'Ravana', 'ALHacking', 'SniperPhish', 'copilot', 'bymwanzam'],
  cacheMinutes: 15,
};

const GH = 'https://github.com/' + CONFIG.user + '/';

/* ---------------------------------------------------------------
   Case studies, written from each repository's README.
---------------------------------------------------------------- */
const PROJECTS = [
  {
    id: 'Holistic_Assessment', domain: 'health', featured: true,
    tag: 'DHIS2 app · Ghana Health Service',
    title: 'GHS Holistic Assessment',
    blurb: "A DHIS2 application that runs the Ghana Health Service's annual holistic assessment of regional and district health-sector performance, covering peer review, scoring and reporting.",
    metrics: [['2', 'entry points'], ['3', 'custom authorities'], ['v1.1.0', 'in production']],
    stack: ['React', 'DHIS2 App Platform', 'JavaScript', 'DHIS2 Datastore'],
    problem: 'Each year regions and districts are scored against national targets, then reviewed by their peers. That work ran on spreadsheets and email, so it was slow to reconcile and hard to audit.',
    built: [
      '<b>Full app with sidebar navigation</b>, plus a <b>dashboard plugin</b> that embeds a compact scorecard directly on DHIS2 dashboards.',
      '<b>Role-based access</b> through three custom DHIS2 authorities: assessment edit, admin and peer review.',
      'A <b>scoring reconciliation test suite</b>, and a test that fails if the datastore namespace in config drifts from the one the code uses.',
      'Shortcuts in the <b>DHIS2 command palette</b> (2.42+) that jump straight to Peer Review or Reports.',
      'Every page shows the <b>build number</b>, because "which build produced this figure?" is the first question asked when a score is disputed.',
    ],
  },
  {
    id: 'geoepi', domain: 'health',
    tag: 'Spatial epidemiology · R',
    title: 'GeoEpi: Spatial Disease Modeling (GHS)',
    blurb: 'Runs five R spatial-epidemiology modules on a server and shows their outputs as interactive maps: choropleths, heat layers and month-by-month forecasts.',
    metrics: [['5', 'R modules'], ['4', 'export formats'], ['Docker', '+ Ubuntu deploy']],
    stack: ['R', 'Python', 'papermill', 'JavaScript', 'Docker', 'GeoJSON / GeoTIFF'],
    problem: 'The disease-modeling course material lived in Colab notebooks, which district teams cannot run reliably and whose maps cannot be shared. Analysts needed the same analysis on their own server, with maps they could hand to decision-makers.',
    built: [
      'Converts Colab notebooks into <b>parameterised papermill runs</b>: Colab-only installs are stripped, and data and output paths are injected as parameters.',
      'A <b>map viewer</b> with switchable fields and a <b>time slider</b> for monthly and forecast layers.',
      'Exports to <b>PNG/JPEG at 1–3×</b> with an optional OpenStreetMap basemap, or every layer, field and month as one ZIP, with titles and legends drawn in.',
      '<b>Module chaining</b>: one click turns Module 2 outputs into the dataset Modules 3–5 expect.',
      '<b>Secure by default</b>: only admin-placed notebooks can run, and users upload data only.',
    ],
  },
  {
    id: 'dhis2-analysis-docker', domain: 'health',
    tag: 'DHIS2 analytics · GIS',
    title: 'DHIS2 Analysis Workspace',
    blurb: 'A read-only workspace for exploring a DHIS2 server: trends, pivots and drill-down maps from region to sub-district, with GeoEpi built in for spatial modeling.',
    metrics: [['8', 'workspace pages'], ['L1–L4', 'drill-down maps'], ['GET-only', 'proxy']],
    stack: ['TypeScript', 'Node.js', 'R', 'Docker Compose', 'DHIS2 Web API'],
    problem: 'Health analysts need to explore DHIS2 data and map it without risking writes to a production HMIS or exposing access tokens in the browser.',
    built: [
      'A <b>server-side proxy</b> that forwards GET requests only, and only to analytics and metadata endpoints, so the token never reaches the browser.',
      '<b>Explore, Pivot, Maps, Compare and Metadata</b> pages. Every chart can also be read as a table.',
      '<b>Compare</b> checks two data elements against each other and flags the org units where the relationship breaks down, which is how data-quality problems show up.',
      'A <b>measles capstone</b> (synthetic data) that ends in a ranked Northern Region decision table and a <b>14-day microplan</b>.',
      'Tokens are checked against <b>/api/me</b> before they are stored, so a bad credential fails right away with a specific reason.',
    ],
  },
  {
    id: 'Link-to-Dhis2-Data', domain: 'health',
    tag: 'AI · DHIS2',
    title: 'DHIS2 AI Analytics',
    blurb: 'Pulls aggregate data from any DHIS2 instance, charts it, and has an LLM (Claude, OpenAI or Gemini) write the analysis. Exports to Excel, CSV, PNG, SVG or Markdown.',
    metrics: [['3', 'AI providers'], ['6', 'export formats'], ['0', 'secrets in browser']],
    stack: ['TypeScript', 'React', 'Vite', 'Node.js', 'Claude / OpenAI / Gemini'],
    problem: 'Program officers can pull numbers out of DHIS2, but writing up what those numbers mean takes time they rarely have.',
    built: [
      'The <b>provider and model are chosen at runtime</b>, and the model list only shows models the key can actually reach.',
      'The DHIS2 token and the AI key both <b>stay on the Node server</b>. The server also gets around DHIS2’s missing CORS headers.',
      'UI credentials are held <b>in memory against a signed session cookie</b>, never written to disk.',
      'The AI is <b>optional</b>: pulling, charting and exporting all work without it.',
    ],
  },
  {
    id: 'NakeeyatApp', domain: 'it',
    tag: 'EdTech · Web + Android',
    title: 'Nakeeyat',
    blurb: 'An Islamic learning app for children. They trace Arabic letters with a finger and learn to read them. Runs in the browser and as a fully offline Android app.',
    metrics: [['114', 'surahs offline'], ['165', 'audio clips'], ['1', 'permission']],
    stack: ['TypeScript', 'React', 'Vite', 'Capacitor', 'Android / iOS'],
    problem: 'Many children who would use this app have unreliable internet. It had to work from a cold start with no connection at all.',
    built: [
      'An <b>Android build that bundles the entire Qur’an and all audio</b>, so it works fully offline.',
      'Gzip and caching cut Al-Baqarah from <b>290 KB to 32 KB</b>, which is the difference between it opening instantly and a child giving up.',
      'The only permission requested is <b>INTERNET</b>: no camera, location or storage, which matters in an app for children.',
      'Includes a <b>headless smoke test</b> that drives the app and screenshots each view.',
    ],
  },
  {
    id: 'Restuarant', domain: 'it', featured: true,
    tag: 'Full-stack · Mobile Money',
    title: 'Restaurant Ordering System',
    blurb: 'Diners order by scanning a table QR code, or order for pickup or delivery, and pay with MTN MoMo, Telecel Cash or AirtelTigo Money through Paystack. Staff work from a POS, a live kitchen display and an admin dashboard.',
    metrics: [['5', 'staff roles'], ['3', 'MoMo networks'], ['Live', 'WebSocket kitchen']],
    stack: ['Django 5.2', 'DRF', 'Channels', 'React 19', 'Tailwind', 'MySQL', 'Paystack'],
    problem: 'Ghanaian restaurants mostly take payment by Mobile Money, but off-the-shelf ordering systems are built around card payments.',
    built: [
      'A <b>customer app</b> with photos, item options, sold-out items, area-based delivery fees and live order tracking.',
      'A <b>POS</b> with open bills per table, split payments, cash change and a MoMo prompt sent to the customer’s phone.',
      'A <b>kitchen display</b> over WebSockets: New → Preparing → Ready, with sound, timers and a sold-out switch.',
      'A <b>payment simulator</b> that covers approvals, OTP and declines, so the whole flow can be tested without live keys.',
    ],
  },
  {
    id: 'esales', domain: 'it',
    tag: 'Retail · PHP',
    title: 'eSales Point of Sale',
    blurb: 'A lightweight POS for retail shops: sales, stock, customers, suppliers, credit sales and repayments, and printed reports. It runs anywhere PHP does.',
    metrics: [['0', 'build steps'], ['2', 'roles'], ['bcrypt', 'auto-migration']],
    stack: ['PHP', 'MySQL', 'jQuery', 'DataTables'],
    problem: 'Small shops need stock and credit tracking on cheap shared hosting or a single XAMPP laptop, with no framework to maintain.',
    built: [
      'Plain PHP with <b>no framework or Composer</b>: drop it in a web root and it runs.',
      '<b>Transparent password migration</b>: a legacy plain-text password is verified on next login and replaced with a bcrypt hash, so no one needs a reset.',
      'A <b>safe upgrade script</b> that adds missing tables and columns without wiping live data.',
    ],
  },
];

/* Where my work sits along the health-data path. own = I built it. */
const PIPELINE = [
  { title: 'Collect', text: 'Getting data captured at the facility and community level.',
    repos: [['bn-android', 'hispghana · Birth Notification app'], ['cpr-capture-plugin'], ['tb-ips-backend', 'hispghana · TB IPS']] },
  { title: 'Store & sync', text: 'Running, configuring and syncing DHIS2 instances.',
    repos: [['dhis2-server-tools'], ['dhis2-dev-docker-compose'], ['metadata-synchronization-blessed'], ['dhis2-metadata-series']] },
  { title: 'Check quality', text: 'Catching bad data before it reaches a decision.',
    repos: [['dhis2-analysis-docker', 'Compare page', true], ['hmis-dq-platform', 'WHO DQR on PySpark']] },
  { title: 'Analyse & model', text: 'Trends, spatial risk, forecasts and AI-written summaries.',
    repos: [['geoepi', null, true], ['Link-to-Dhis2-Data', null, true], ['dhis2-python-client']] },
  { title: 'Decide', text: 'Scorecards and decision tables that managers act on.',
    repos: [['Holistic_Assessment', null, true], ['dhis2-analysis-docker', 'Measles microplan', true]] },
];

const LANG_COLORS = {
  'JavaScript': '#f1e05a', 'TypeScript': '#3178c6', 'Python': '#3572A5', 'R': '#198CE7',
  'PHP': '#4F5D95', 'CSS': '#663399', 'HTML': '#e34c26', 'Jupyter Notebook': '#DA5B0B',
  'Shell': '#89e051', 'Dockerfile': '#384d54', 'Swift': '#F05138', 'Java': '#b07219', 'Hack': '#878787',
};

/* Snapshot used when the GitHub API is unreachable or rate-limited. */
const SNAPSHOT = {
  public_repos: 34,
  repos: [
    ['dhis2-analysis-docker', 'Jupyter Notebook', false, '2026-10-30', 'Read-only DHIS2 analysis workspace with GeoEpi integration.'],
    ['geoepi', 'Jupyter Notebook', false, '2026-10-28', 'Spatial Disease Modeling with R (GHS).'],
    ['Holistic_Assessment', 'JavaScript', false, '2026-09-19', 'GHS Holistic Assessment DHIS2 app.'],
    ['esales', 'PHP', false, '2026-09-14', 'PHP/MySQL point of sale.'],
    ['NakeeyatApp', 'TypeScript', false, '2026-09-14', 'Islamic learning app for children.'],
    ['Restuarant', 'JavaScript', false, '2026-09-12', 'Restaurant ordering with Mobile Money.'],
    ['Link-to-Dhis2-Data', 'TypeScript', false, '2026-09-11', 'DHIS2 AI Analytics.'],
    ['hmis-dq-platform', null, true, '2026-10-09', 'HMIS data quality & early-warning platform: DHIS2 → S3 → PySpark → WHO DQR.'],
    ['bn-android', null, true, '2026-09-02', 'Ghana Health Service Birth Notification companion Android app.'],
    ['dhis2-server-tools', null, true, '2026-08-27', 'Tools to support installation and management of DHIS2.'],
  ].map(([name, language, fork, d, description]) => ({ name, language, fork, pushed_at: d + 'T00:00:00Z', updated_at: d + 'T00:00:00Z', description, html_url: GH + name, stargazers_count: 0 })),
  langs: { 'TypeScript': 1.4, 'JavaScript': 1.7, 'Python': .9, 'Jupyter Notebook': 2, 'PHP': .75, 'R': .1, 'CSS': .2, 'HTML': .1 },
};

/* --------------------------------------------------------------- */
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const daysAgo = iso => Math.max(0, Math.floor((Date.now() - new Date(iso)) / 864e5));
const ago = iso => { const d = daysAgo(iso); return d === 0 ? 'today' : d === 1 ? 'yesterday' : d < 30 ? d + ' days ago' : Math.floor(d / 30) + ' mo ago'; };

/* Theme ---------------------------------------------------------- */
$('#themeToggle').addEventListener('click', () => {
  const root = document.documentElement;
  const isDark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme = isDark ? 'light' : 'dark';
  try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
});

/* Rotating role ---------------------------------------------------- */
(function typeRoles() {
  const roles = ['health information systems engineer', 'DHIS2 app developer', 'spatial epidemiology analyst', 'data scientist', 'full-stack developer'];
  const el = $('#role');
  if (reduced) return;
  let i = 0, j = roles[0].length, deleting = true;
  setTimeout(function tick() {
    const word = roles[i];
    j += deleting ? -1 : 1;
    el.textContent = word.slice(0, j);
    let wait = deleting ? 28 : 55;
    if (deleting && j === 0) { deleting = false; i = (i + 1) % roles.length; wait = 300; }
    else if (!deleting && j === roles[i].length) { deleting = true; wait = 2200; }
    setTimeout(tick, wait);
  }, 2600);
})();

/* ECG background --------------------------------------------------- */
(function ecg() {
  const c = $('#ecg'), ctx = c.getContext('2d');
  let w, h, x = 0, prevY, dpr;
  const beat = t => { // one heartbeat shape over t in [0,1)
    if (t < .08) return Math.sin(t / .08 * Math.PI) * .08;
    if (t < .16) return 0;
    if (t < .19) return -.12;
    if (t < .22) return 1;
    if (t < .25) return -.32;
    if (t < .4) return 0;
    if (t < .52) return Math.sin((t - .4) / .12 * Math.PI) * .18;
    return 0;
  };
  function size() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    w = c.clientWidth; h = c.clientHeight;
    c.width = w * dpr; c.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    x = 0; prevY = undefined;
  }
  const yAt = px => h * .62 - beat((px % 260) / 260) * Math.min(h * .22, 110);
  function frame() {
    const color = getComputedStyle(document.documentElement).getPropertyValue('--ecg').trim();
    ctx.clearRect(x, 0, 40, h); // erase just ahead of the trace, like a monitor sweep
    ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.lineJoin = 'round';
    ctx.beginPath();
    for (let k = 0; k < 4; k++) {
      const y = yAt(x);
      if (prevY !== undefined) { ctx.moveTo(x - 1, prevY); ctx.lineTo(x, y); }
      prevY = y; x += 1;
    }
    ctx.stroke();
    if (x > w) { x = 0; prevY = undefined; }
    requestAnimationFrame(frame);
  }
  size(); addEventListener('resize', size);
  if (reduced) { // static trace
    const color = getComputedStyle(document.documentElement).getPropertyValue('--ecg').trim();
    ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.beginPath();
    for (let px = 0; px < w; px++) px ? ctx.lineTo(px, yAt(px)) : ctx.moveTo(0, yAt(0));
    ctx.stroke();
  } else requestAnimationFrame(frame);
})();

/* Projects --------------------------------------------------------- */
function spark(seed) {
  let s = [...seed].reduce((a, ch) => a + ch.charCodeAt(0), 0), d = 'M0 14';
  for (let i = 1; i <= 7; i++) { s = (s * 9301 + 49297) % 233280; d += ` L${i * 10} ${4 + (s / 233280) * 14}`; }
  return `<svg class="spark" viewBox="0 0 70 22" aria-hidden="true"><path d="${d}"/></svg>`;
}
function renderProjects() {
  $('#projects').innerHTML = PROJECTS.map(p => `
    <article class="card ${p.domain}${p.featured ? ' featured' : ''} reveal" data-domain="${p.domain}" data-id="${p.id}">
      ${spark(p.id)}
      <span class="tag">${esc(p.tag)}</span>
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.blurb)}</p>
      <div class="metric">${p.metrics.map(([v, l]) => `<div><b>${esc(v)}</b>${esc(l)}</div>`).join('')}</div>
      <div class="stack">${p.stack.map(s => `<span>${esc(s)}</span>`).join('')}</div>
      <button class="more" aria-haspopup="dialog">Read the case study →</button>
    </article>`).join('');
  $('#projects').addEventListener('click', e => { const card = e.target.closest('.card'); if (card) openCase(card.dataset.id); });
}
document.querySelectorAll('.filters .chip').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('.filters .chip').forEach(b => { b.classList.toggle('active', b === btn); b.setAttribute('aria-selected', b === btn); });
  const f = btn.dataset.filter;
  document.querySelectorAll('#projects .card').forEach(c => c.classList.toggle('hidden', f !== 'all' && c.dataset.domain !== f));
}));

const dialog = $('#caseDialog');
function openCase(id) {
  const p = PROJECTS.find(x => x.id === id);
  $('#caseBody').innerHTML = `
    <p class="eyebrow">${esc(p.tag)}</p>
    <h2 id="caseTitle">${esc(p.title)}</h2>
    <p class="muted">${esc(p.blurb)}</p>
    <h4>The problem</h4><p>${esc(p.problem)}</p>
    <h4>What I built</h4><ul>${p.built.map(b => `<li>${b}</li>`).join('')}</ul>
    <h4>Stack</h4><div class="stack">${p.stack.map(s => `<span>${esc(s)}</span>`).join('')}</div>
    <div class="cta"><a class="btn primary" href="${GH + p.id}" target="_blank" rel="noopener">View repository ↗</a></div>`;
  dialog.showModal();
}
$('#caseClose').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });

/* Pipeline --------------------------------------------------------- */
$('#pipeline').innerHTML = PIPELINE.map(s => `
  <li><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p>
    <div class="repos">${s.repos.map(([n, note, own]) =>
      `<a class="${own ? 'own' : ''}" href="${GH + n}" target="_blank" rel="noopener" title="${own ? 'Built by me' : 'Forked / studied'}">${own ? '● ' : '○ '}${esc(n)}${note ? ` · ${esc(note)}` : ''}</a>`).join('')}
    </div></li>`).join('');
$('#pipeline').insertAdjacentHTML('afterend', '<p class="legend" style="max-width:1200px;margin:14px auto 0">● built by me · ○ forked from the DHIS2 / HISP Ghana community</p>');

/* Contact extras --------------------------------------------------- */
if (CONFIG.email) $('#contactLinks').insertAdjacentHTML('afterbegin', `<a class="btn primary" href="mailto:${esc(CONFIG.email)}">Email me</a>`);
if (CONFIG.linkedin) $('#contactLinks').insertAdjacentHTML('beforeend', `<a class="btn ghost" href="${esc(CONFIG.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>`);
$('#year').textContent = new Date().getFullYear();

/* Live GitHub data -------------------------------------------------- */
async function getJSON(url) {
  const r = await fetch(url, { headers: { Accept: 'application/vnd.github+json' } });
  if (!r.ok) throw new Error(r.status);
  return r.json();
}
async function loadGitHub() {
  const key = 'gh-cache-' + CONFIG.user;
  try {
    const hit = JSON.parse(sessionStorage.getItem(key) || 'null');
    if (hit && Date.now() - hit.t < CONFIG.cacheMinutes * 6e4) return { ...hit.data, live: true };
  } catch (e) {}

  const api = 'https://api.github.com/users/' + CONFIG.user;
  const [user, repos] = await Promise.all([getJSON(api), getJSON(api + '/repos?per_page=100&sort=pushed')]);
  const own = repos.filter(r => !r.fork && !CONFIG.exclude.includes(r.name));
  // Weight each repo equally so one giant notebook repo doesn't swamp the mix.
  const langs = {};
  await Promise.all(own.map(async r => {
    try {
      const l = await getJSON(r.languages_url);
      const total = Object.values(l).reduce((a, b) => a + b, 0) || 1;
      for (const [k, v] of Object.entries(l)) langs[k] = (langs[k] || 0) + v / total;
    } catch (e) { if (r.language) langs[r.language] = (langs[r.language] || 0) + 1; }
  }));
  const data = { public_repos: user.public_repos, avatar: user.avatar_url, repos, langs };
  try { sessionStorage.setItem(key, JSON.stringify({ t: Date.now(), data })); } catch (e) {}
  return { ...data, live: true };
}

let ALL = [];
function renderRepos() {
  const q = $('#repoSearch').value.trim().toLowerCase();
  const lang = $('#repoLang').value;
  const forks = $('#showForks').checked;
  const list = ALL.filter(r => !CONFIG.exclude.includes(r.name) && (forks || !r.fork) && (!lang || r.language === lang) &&
    (!q || (r.name + ' ' + (r.description || '')).toLowerCase().includes(q)));
  const project = Object.fromEntries(PROJECTS.map(p => [p.id, p]));
  $('#repos').innerHTML = list.length ? list.map(r => {
    const desc = r.description || project[r.name]?.blurb || 'No description yet.';
    return `<a class="repo" href="${esc(r.html_url)}" target="_blank" rel="noopener">
      <span class="name">${esc(r.name)}</span>
      <span class="desc">${esc(desc.length > 140 ? desc.slice(0, 137) + '…' : desc)}</span>
      <span class="meta">
        ${r.language ? `<span><i style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${LANG_COLORS[r.language] || '#999'}"></i> ${esc(r.language)}</span>` : ''}
        ${r.fork ? '<span class="fork">fork</span>' : ''}
        ${r.stargazers_count ? `<span>★ ${r.stargazers_count}</span>` : ''}
        <span>pushed ${ago(r.pushed_at || r.updated_at)}</span>
      </span></a>`;
  }).join('') : '<p class="empty">No repositories match that filter.</p>';
}

function renderData(d) {
  ALL = d.repos.slice().sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at));
  const own = ALL.filter(r => !r.fork && !CONFIG.exclude.includes(r.name));
  const last = ALL.reduce((m, r) => (r.pushed_at > m ? r.pushed_at : m), '');
  const days = last ? daysAgo(last) : null;

  countUp($('#vRepos'), d.public_repos);
  countUp($('#vOwn'), own.length);
  countUp($('#vLangs'), Object.keys(d.langs).length);
  if (days !== null) { countUp($('#vPush'), days); $('#vPushUnit').textContent = days === 1 ? 'day ago' : 'days ago'; }
  if (d.avatar) $('#avatar').src = d.avatar;

  const state = d.live ? 'live · synced ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'offline snapshot';
  $('#syncState').textContent = state;
  $('#footSync').textContent = 'GitHub data: ' + state;
  if (!d.live) document.querySelectorAll('.monitor .dot').forEach(x => x.classList.add('warn'));

  const total = Object.values(d.langs).reduce((a, b) => a + b, 0);
  const sorted = Object.entries(d.langs).filter(([, v]) => v / total >= .01).sort((a, b) => b[1] - a[1]);
  $('#langBar').innerHTML = sorted.map(([k]) => `<span data-l="${esc(k)}" style="width:0;background:${LANG_COLORS[k] || '#999'}" title="${esc(k)}"></span>`).join('');
  requestAnimationFrame(() => setTimeout(() => sorted.forEach(([k, v]) => {
    const el = $(`#langBar [data-l="${CSS.escape(k)}"]`); if (el) el.style.width = (v / total * 100) + '%';
  }), 150));
  $('#langLegend').innerHTML = sorted.map(([k, v]) => `<span><i style="background:${LANG_COLORS[k] || '#999'}"></i>${esc(k)} ${(v / total * 100).toFixed(0)}%</span>`).join('');

  const langs = [...new Set(ALL.map(r => r.language).filter(Boolean))].sort();
  $('#repoLang').innerHTML = '<option value="">All languages</option>' + langs.map(l => `<option>${esc(l)}</option>`).join('');
  renderRepos();
}

function countUp(el, to) {
  if (reduced) { el.textContent = to; return; }
  const start = performance.now(), dur = 1100;
  (function step(t) {
    const p = Math.min(1, (t - start) / dur);
    el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(step);
  })(start);
}

['input', 'change'].forEach(ev => {
  $('#repoSearch').addEventListener(ev, renderRepos);
  $('#repoLang').addEventListener(ev, renderRepos);
  $('#showForks').addEventListener(ev, renderRepos);
});

/* Reveal on scroll -------------------------------------------------- */
function observeReveals() {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
  document.querySelectorAll('.reveal:not(.in)').forEach(el => io.observe(el));
}

/* Boot -------------------------------------------------------------- */
renderProjects();
observeReveals();
loadGitHub().then(renderData).catch(() => renderData({ ...SNAPSHOT, live: false }));
