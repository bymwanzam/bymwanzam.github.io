/* Page behaviour. Content lives in data.js, pictures in art.js, map shapes in ghana.js. */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const daysAgo = iso => Math.max(0, Math.floor((Date.now() - new Date(iso)) / 864e5));
const ago = iso => { const d = daysAgo(iso); return d === 0 ? 'today' : d === 1 ? 'yesterday' : d < 30 ? d + ' days ago' : d < 60 ? 'a month ago' : d < 365 ? Math.floor(d / 30) + ' months ago' : 'over a year ago'; };
const byId = Object.fromEntries(PROJECTS.map(p => [p.id, p]));

/* Theme and menu --------------------------------------------------- */
$('#themeToggle').addEventListener('click', () => {
  const root = document.documentElement;
  const isDark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme = isDark ? 'light' : 'dark';
  try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
});
const menuToggle = $('#menuToggle');
const setMenu = open => { $('.nav').classList.toggle('open', open); menuToggle.setAttribute('aria-expanded', open); };
menuToggle.addEventListener('click', () => setMenu(!$('.nav').classList.contains('open')));
$('#menu').addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
addEventListener('keydown', e => { if (e.key === 'Escape' && $('.nav').classList.contains('open')) { setMenu(false); menuToggle.focus(); } });

/* Hero map: each regional capital sends data to Accra --------------- */
(function drawMap() {
  const [, , ax, ay] = GHANA.find(g => g[1] === 'Accra');
  const others = GHANA.filter(g => g[1] !== 'Accra');
  const route = ([, , x, y]) => { // arc bowed to the east
    const mx = (x + ax) / 2 + (ay - y) * .16, my = (y + ay) / 2 - Math.abs(ax - x) * .12;
    return `M${x} ${y}Q${mx.toFixed(1)} ${my.toFixed(1)} ${ax} ${ay}`;
  };
  $('#map').innerHTML = `
    <g class="shadow" transform="translate(12 14)">${GHANA.map(g => `<path d="${g[4]}"/>`).join('')}</g>
    <g class="regions">${GHANA.map((g, i) => `<path class="t${i % 3}" data-i="${i}" d="${g[4]}"/>`).join('')}</g>
    <g class="routes">${others.map(g => `<path d="${route(g)}"/>`).join('')}</g>
    <g class="towns">${others.map(g => `<circle cx="${g[2]}" cy="${g[3]}" r="4.5"/>`).join('')}</g>
    ${reduced ? '' : `<g class="packets">${others.map((g, i) => `<circle r="6"><animateMotion dur="${(3 + (ay - g[3]) / 220).toFixed(1)}s" begin="${(-i * .9).toFixed(1)}s" repeatCount="indefinite" path="${route(g)}"/></circle>`).join('')}</g>`}
    <g class="hub"><circle cx="${ax}" cy="${ay}" r="15"/><circle cx="${ax}" cy="${ay}" r="7"/></g>`;
  const note = $('#mapNote'), idle = note.textContent;
  const show = e => {
    const p = e.target.closest('.regions path');
    $$('.regions path.on').forEach(x => x.classList.remove('on'));
    if (p) p.classList.add('on');
    note.textContent = p ? `${GHANA[p.dataset.i][0]} Region, capital ${GHANA[p.dataset.i][1]}` : idle;
  };
  $('#map').addEventListener('pointerover', show);
  $('#map').addEventListener('click', show);
  $('#map').addEventListener('pointerleave', show);
})();

/* Services ---------------------------------------------------------- */
const SERVICES = [
  ['DHIS2 apps and dashboards', 'Custom apps, dashboard plugins and data entry forms that run inside the DHIS2 you already have.', ['Holistic_Assessment', 'Dataset_Builder']],
  ['Disease surveillance and patient follow-up', 'Case registers, follow-up clocks, line lists and SMS reminders, usable in the field with or without internet.', ['maternal-health-android', 'AFP-Notification---Django']],
  ['Connecting health systems', 'Move totals between systems such as SORMAS and DHIS2 without retyping them or exposing patient details.', ['sormas-connector']],
  ['Maps, forecasts and analysis', 'Disease maps, hotspots, forecasts and written summaries your team can produce again without a programmer.', ['geoepi', 'dhis2-analysis-docker', 'Link-to-Dhis2-Data']],
  ['Shops, ordering and point of sale', 'Online stores, restaurants, pharmacies and retail counters, paid by Mobile Money, card or cash.', ['Restuarant', 'wanzam-store', 'Pharm', 'esales']],
  ['Office systems and mobile apps', 'Letter tracking, approvals and records with a full audit trail, plus Android apps for staff or the public.', ['RHD-e-Registry', 'NakeeyatApp']],
];
$('#serviceList').innerHTML = SERVICES.map(([name, text, ids]) => `
  <article>
    <h3>${esc(name)}</h3>
    <div><p>${esc(text)}</p>
    <p class="eg">Built so far: ${ids.map(id => `<a href="#work/${id}">${esc(byId[id].title)}</a>`).join(', ')}</p></div>
    <a class="btn line" href="#contact" data-ask="${esc(name)}" aria-label="Ask about ${esc(name)}">Ask about this</a>
  </article>`).join('');

/* Work --------------------------------------------------------------- */
const lead = Object.keys(ART).map(id => byId[id]);
const rest = PROJECTS.filter(p => !ART[p.id]);
$('#projects').innerHTML = lead.map(p => `
  <article class="card" data-domain="${p.domain}">
    <div class="art">${ART[p.id]}</div>
    <div class="body">
      <h3><a href="#work/${p.id}">${esc(p.title)}</a></h3>
      <p class="kind">${esc(p.tag)}</p>
      <p>${esc(p.blurb)}</p>
    </div>
  </article>`).join('');
$('#moreProjects').innerHTML = rest.map(p => `
  <article data-domain="${p.domain}">
    <h3><a href="#work/${p.id}">${esc(p.title)}</a></h3>
    <p class="kind">${esc(p.tag)}</p>
  </article>`).join('');
$$('.filters .chip').forEach(btn => btn.addEventListener('click', () => {
  $$('.filters .chip').forEach(b => b.setAttribute('aria-pressed', b === btn));
  const f = btn.dataset.filter;
  $$('#work [data-domain]').forEach(c => { c.hidden = f !== 'all' && c.dataset.domain !== f; });
}));

/* Case studies: every one has its own link, #work/<id> --------------- */
const dialog = $('#caseDialog');
const ORDER = [...lead, ...rest];
function openCase(p) {
  const i = ORDER.indexOf(p), next = ORDER[(i + 1) % ORDER.length];
  $('#caseBody').innerHTML = `
    ${ART[p.id] ? `<div class="art">${ART[p.id]}</div>` : ''}
    <div class="case">
      <h2 id="caseTitle" tabindex="-1">${esc(p.title)}</h2>
      <p class="kind">${esc(p.tag)}</p>
      <div class="metric">${p.metrics.map(([v, l]) => `<div><b>${esc(v)}</b>${esc(l)}</div>`).join('')}</div>
      <h3>The problem</h3><p>${esc(p.problem)}</p>
      <h3>What I built</h3><ul>${p.built.map(b => `<li>${b}</li>`).join('')}</ul>
      <h3>Made with</h3><p>${p.stack.map(esc).join(', ')}</p>
      <div class="cta">
        <a class="btn solid" href="#contact" data-like="${esc(p.title)}">Ask for something like this</a>
        ${CONFIG.private.includes(p.id) ? '' : `<a class="btn line" href="${GH + p.id}" target="_blank" rel="noopener">View the code</a>`}
      </div>
      ${CONFIG.private.includes(p.id) ? '<p class="fine">The code is private. Ask me for a walkthrough.</p>' : ''}
      <a class="next" href="#work/${next.id}">Next: ${esc(next.title)}</a>
    </div>`;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  $('#caseTitle').focus({ preventScroll: true });
}
function route() {
  const p = location.hash.startsWith('#work/') && byId[decodeURIComponent(location.hash.slice(6))];
  if (p) openCase(p); else if (dialog.open) dialog.close();
}
addEventListener('hashchange', route);
$('#caseClose').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
dialog.addEventListener('close', () => { if (location.hash.startsWith('#work/')) history.replaceState(null, '', '#work'); });

/* Pipeline ------------------------------------------------------------ */
$('#pipeline').innerHTML = PIPELINE.map(s => `
  <li><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p>
    ${s.repos.map(([n, note, own]) => own
      ? `<a class="own" href="#work/${n}">${esc(byId[n].title)}</a>`
      : `<a href="${GH + n}" target="_blank" rel="noopener">${esc(n)}${note ? ` (${esc(note)})` : ''}</a>`).join('')}
  </li>`).join('');

/* Project brief --------------------------------------------------------- */
$('#bType').innerHTML = [...SERVICES.map(s => s[0]), 'Something else'].map(n => `<option>${esc(n)}</option>`).join('');
function briefText() {
  const v = id => $(id).value.trim();
  const who = [v('#bName'), v('#bOrg')].filter(Boolean).join(', ');
  return [
    `Hello Baba Yahaya,${who ? ` this is ${who}.` : ''}`,
    `I need: ${v('#bType')}`,
    v('#bWhen') && `When: ${v('#bWhen')}`,
    v('#bText') && `\n${v('#bText')}`,
  ].filter(Boolean).join('\n');
}
const actions = [];
if (CONFIG.whatsapp) actions.push(['Send on WhatsApp', () => open(`https://wa.me/${CONFIG.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(briefText())}`, '_blank', 'noopener')]);
if (CONFIG.email) actions.push(['Send by email', () => { location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent('Project: ' + $('#bType').value)}&body=${encodeURIComponent(briefText())}`; }]);
actions.push(['Copy message', async () => {
  const say = m => { $('#briefStatus').textContent = m; };
  try {
    await navigator.clipboard.writeText(briefText());
    say('Copied. Paste it into a message to me on X' + (CONFIG.email || CONFIG.whatsapp ? ', email or WhatsApp.' : ' (@Mohammedbabagh).'));
  } catch (e) { say('Your browser blocked copying. Here is the message to select:\n\n' + briefText()); }
}]);
$('#briefActions').innerHTML = actions.map(([t], i) => `<button type="button" class="btn ${i ? 'line' : 'solid'}" data-act="${i}">${t}</button>`).join('') +
  (CONFIG.whatsapp || CONFIG.email ? '' : '<a class="btn line" href="https://x.com/Mohammedbabagh" target="_blank" rel="noopener">Open X to send it</a>');
$('#briefActions').addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (b) actions[b.dataset.act][1](); });
$('#brief').addEventListener('submit', e => e.preventDefault());
document.addEventListener('click', e => { // "Ask about this" fills in the form
  const a = e.target.closest('[data-ask],[data-like]');
  if (!a) return;
  if (a.dataset.ask) $('#bType').value = a.dataset.ask;
  else {
    const p = PROJECTS.find(x => x.title === a.dataset.like), s = SERVICES.find(x => x[2].includes(p.id));
    $('#bType').value = s ? s[0] : 'Something else';
    if (!$('#bText').value.trim()) $('#bText').value = `Something like ${p.title}. `;
  }
});
const link = (href, t) => `<li><a href="${esc(href)}"${href.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${esc(t)}</a></li>`;
$('#contactLinks').insertAdjacentHTML('afterbegin',
  (CONFIG.email ? link('mailto:' + CONFIG.email, CONFIG.email) : '') + (CONFIG.linkedin ? link(CONFIG.linkedin, 'LinkedIn') : ''));
$('#year').textContent = new Date().getFullYear();

/* Live GitHub data ------------------------------------------------------- */
async function getJSON(url) {
  const r = await fetch(url, { headers: { Accept: 'application/vnd.github+json' } });
  if (!r.ok) throw new Error(r.status);
  return r.json();
}
async function loadGitHub() {
  const key = 'gh-cache-2-' + CONFIG.user;
  try {
    const hit = JSON.parse(localStorage.getItem(key) || 'null');
    if (hit && Date.now() - hit.t < CONFIG.cacheMinutes * 6e4) return { ...hit.data, live: true };
  } catch (e) {}
  const api = 'https://api.github.com/users/' + CONFIG.user;
  const [user, raw] = await Promise.all([getJSON(api), getJSON(api + '/repos?per_page=100&sort=pushed')]);
  const repos = raw.map(({ name, language, fork, pushed_at, description, html_url, stargazers_count, languages_url }) => ({ name, language, fork, pushed_at, description, html_url, stargazers_count, languages_url }));
  const own = repos.filter(r => !r.fork && !CONFIG.exclude.includes(r.name));
  // Weight each repo equally so one giant repo doesn't swamp the mix.
  const langs = {};
  await Promise.all(own.map(async r => {
    try {
      const l = await getJSON(r.languages_url);
      const total = Object.values(l).reduce((a, b) => a + b, 0) || 1;
      for (const [k, v] of Object.entries(l)) langs[k] = (langs[k] || 0) + v / total;
    } catch (e) { if (r.language) langs[r.language] = (langs[r.language] || 0) + 1; }
  }));
  const data = { public_repos: user.public_repos, repos, langs };
  try { localStorage.setItem(key, JSON.stringify({ t: Date.now(), data })); } catch (e) {}
  return { ...data, live: true };
}

let ALL = [], showAll = false;
const FIRST = 6;
function renderRepos() {
  const q = $('#repoSearch').value.trim().toLowerCase(), lang = $('#repoLang').value, forks = $('#showForks').checked;
  const list = ALL.filter(r => !CONFIG.exclude.includes(r.name) && (forks || !r.fork) && (!lang || r.language === lang) &&
    (!q || (r.name + ' ' + (r.description || '') + ' ' + (byId[r.name]?.blurb || '')).toLowerCase().includes(q)));
  const shown = showAll ? list : list.slice(0, FIRST);
  $('#repos').innerHTML = shown.length ? shown.map(r => {
    const desc = r.description || byId[r.name]?.blurb || '';
    return `<a class="repo" href="${esc(r.html_url)}" target="_blank" rel="noopener">
      <b>${esc(r.name)}</b>
      <span class="desc">${esc(desc.length > 120 ? desc.slice(0, 117).trimEnd() + '…' : desc)}</span>
      <span class="meta">${[r.language, r.fork && 'fork', r.stargazers_count && r.stargazers_count + ' stars', 'updated ' + ago(r.pushed_at)].filter(Boolean).map(esc).join(' · ')}</span></a>`;
  }).join('') : '<p>No repositories match. Try another word or include forks.</p>';
  const more = $('#moreRepos');
  more.hidden = list.length <= FIRST;
  more.textContent = showAll ? 'Show fewer' : `Show all ${list.length}`;
}
$('#moreRepos').addEventListener('click', () => { showAll = !showAll; renderRepos(); });
$('#repoSearch').addEventListener('input', renderRepos);
$('#repoLang').addEventListener('change', renderRepos);
$('#showForks').addEventListener('change', renderRepos);

function renderData(d) {
  ALL = d.repos.slice().sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at));
  const own = ALL.filter(r => !r.fork && !CONFIG.exclude.includes(r.name));
  $('#codeSummary').textContent = `${own.length} original projects among ${d.public_repos} public repositories. Last update ${ago(ALL[0].pushed_at)}.` +
    (d.live ? '' : ' GitHub could not be reached, so this is a saved copy.');
  const total = Object.values(d.langs).reduce((a, b) => a + b, 0);
  const top = Object.entries(d.langs).filter(([, v]) => v / total >= .02).sort((a, b) => b[1] - a[1]);
  const color = k => LANG_COLORS[k] || '#999';
  $('#langBar').innerHTML = top.map(([k, v]) => `<span style="flex:${v};background:${color(k)}"></span>`).join('');
  $('#langLegend').innerHTML = top.map(([k, v]) => `<span><i style="background:${color(k)}"></i>${esc(k)} ${Math.round(v / total * 100)}%</span>`).join('');
  $('#repoLang').innerHTML = '<option value="">All languages</option>' +
    [...new Set(ALL.map(r => r.language).filter(Boolean))].sort().map(l => `<option>${esc(l)}</option>`).join('');
  renderRepos();
}

route();
loadGitHub().catch(() => ({ ...SNAPSHOT, live: false })).then(renderData);
