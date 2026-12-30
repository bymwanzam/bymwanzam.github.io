/* Page behaviour. Every page loads this file; each block runs only where its
   elements exist. Content lives in data.js, pictures in art.js, map shapes in ghana.js. */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const daysAgo = iso => Math.max(0, Math.floor((Date.now() - new Date(iso)) / 864e5));
const ago = iso => { const d = daysAgo(iso); return d === 0 ? 'today' : d === 1 ? 'yesterday' : d < 30 ? d + ' days ago' : d < 60 ? 'a month ago' : d < 365 ? Math.floor(d / 30) + ' months ago' : 'over a year ago'; };
const on = (sel, fn) => { const el = $(sel); if (el) fn(el); };
const page = id => 'project.html?id=' + encodeURIComponent(id);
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

/* Colour choice ------------------------------------------------------ */
const markPalette = () => $$('[data-palette]', $('.foot')).forEach(b => b.setAttribute('aria-pressed', b.dataset.palette === (document.documentElement.dataset.palette || 'sun')));
$$('[data-palette]', $('.foot')).forEach(b => b.addEventListener('click', () => {
  document.documentElement.dataset.palette = b.dataset.palette;
  try { localStorage.setItem('palette', b.dataset.palette); } catch (e) {}
  markPalette();
}));
markPalette();

/* Hero map: lines run from Bolgatanga to every other capital -- */
on('#map', () => {
  const [, , ax, ay] = GHANA.find(g => g[1] === 'Bolgatanga');
  const others = GHANA.filter(g => g[1] !== 'Bolgatanga');
  const route = ([, , x, y]) => { // arc bowed to the east
    const mx = (x + ax) / 2 + (y - ay) * .14, my = (y + ay) / 2 - Math.abs(ax - x) * .12;
    return `M${ax} ${ay}Q${mx.toFixed(1)} ${my.toFixed(1)} ${x} ${y}`;
  };
  $('#map').innerHTML = `
    <g class="shadow" transform="translate(12 14)">${GHANA.map(g => `<path d="${g[4]}"/>`).join('')}</g>
    <g class="regions">${GHANA.map((g, i) => `<path class="t${i % 3}" data-i="${i}" d="${g[4]}"/>`).join('')}</g>
    <g class="routes">${others.map(g => `<path d="${route(g)}"/>`).join('')}</g>
    <g class="towns">${others.map(g => `<circle cx="${g[2]}" cy="${g[3]}" r="4.5"/>`).join('')}</g>
    ${reduced ? '' : `<g class="packets">${others.map((g, i) => `<circle r="6"><animateMotion dur="${(3 + Math.abs(ay - g[3]) / 220).toFixed(1)}s" begin="${(-i * .9).toFixed(1)}s" repeatCount="indefinite" path="${route(g)}"/></circle>`).join('')}</g>`}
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
});

/* Services, packages, questions, reviews ------------------------------ */
on('#serviceList', el => { el.innerHTML = SERVICES.map(s => `
  <article>
    <h3>${esc(s.name)}</h3>
    <div><p>${esc(s.text)}</p>
    <ul class="tags">${s.includes.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
    <p class="eg">Built so far: ${s.proof.map(id => `<a href="${page(id)}">${esc(byId[id].title)}</a>`).join(', ')}</p></div>
    <a class="btn line" href="contact.html?need=${encodeURIComponent(s.name)}" aria-label="Ask about ${esc(s.name)}">Ask about this</a>
  </article>`).join(''); });
on('#planList', el => { el.innerHTML = PLANS.map(p => `
  <article${p.lead ? ' class="lead"' : ''}>
    <h3>${esc(p.name)}</h3><p>${esc(p.text)}</p>
    <p class="price">${esc(p.price || 'Quoted after we talk')}</p>
    <ul>${p.includes.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
    <a class="btn" href="contact.html?plan=${encodeURIComponent(p.name)}" aria-label="Ask about ${esc(p.name)}">Ask about this</a>
  </article>`).join(''); });
on('#faqList', el => { el.innerHTML = FAQ.map(([q, a], i) => `<details name="faq"${i ? '' : ' open'}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join(''); });
on('#reviewList', el => {
  if (!REVIEWS.length) return;
  $('#reviews').hidden = false;
  el.innerHTML = REVIEWS.map(r => `<figure>${r.before ? `<div><b>At the start</b><p>${esc(r.before)}</p></div>` : ''}
    <blockquote><p>${esc(r.quote)}</p><figcaption><b>${esc(r.name)}</b>${esc(r.role)}</figcaption></blockquote></figure>`).join('');
});
if (CONFIG.booking) $$('[data-book]').forEach(el => el.insertAdjacentHTML('beforeend', `<a class="btn line" href="${esc(CONFIG.booking)}" target="_blank" rel="noopener">Book a call</a>`));

/* Projects -------------------------------------------------------------- */
// A screenshot in its frame; `sizes` tells the browser how wide it will be drawn.
const shot = ([file, alt], sizes, lazy = true) => `<img class="shot" src="shots/${file}.webp" srcset="shots/${file}-s.webp 720w, shots/${file}.webp 1440w" sizes="${sizes}" width="1440" height="900" alt="${esc(alt)}"${lazy ? ' loading="lazy"' : ''}>`;
const lead = Object.keys(SHOTS).map(id => byId[id]);
const rest = PROJECTS.filter(p => !SHOTS[p.id]);
const ORDER = [...lead, ...rest];
// Background and text colour behind each project's screenshot.
const TONE = {
  'maternal-health-android': ['#ff5a3c', '#17123a'], 'RHD-e-Registry': ['#3a35e0', '#ffffff'], 'geoepi': ['#dcdaff', '#17123a'],
  'AFP-Notification---Django': ['#cfeee4', '#17123a'], 'Restuarant': ['#ffc52e', '#17123a'], 'wanzam-store': ['#17123a', '#ffffff'],
  'DressMaker': ['#cfeee4', '#17123a'], 'Pharm': ['#dcdaff', '#17123a'], 'NakeeyatApp': ['#ffc52e', '#17123a'],
};
const tone = id => TONE[id] ? `style="--panel-bg:${TONE[id][0]};--panel-ink:${TONE[id][1]}"` : '';
on('#projectCount', el => { el.textContent = PROJECTS.length; el.dataset.count = PROJECTS.length; });
on('#stack', el => { // full-screen panels that slide over one another
  const picks = ['maternal-health-android', 'Restuarant', 'RHD-e-Registry', 'geoepi'];
  el.innerHTML = picks.map(id => byId[id]).map(p => `
  <article class="panel" ${tone(p.id)}>
    <div class="panel-in">
      <div>
        <h3>${esc(p.title)}</h3><p class="what">${esc(p.tag)}</p><p>${esc(p.blurb)}</p>
        <p class="big"><b>${esc(p.metrics[0][0])}</b> ${esc(p.metrics[0][1])}</p>
        <a class="btn" href="${page(p.id)}" aria-label="Read about ${esc(p.title)}">Read the project</a>
      </div>
      <div class="art">${shot(SHOTS[p.id][0], '(max-width: 860px) 100vw, 740px')}<p class="note">Real screen, demo data</p></div>
    </div>
  </article>`).join('');
});
on('#projects', el => {
  el.innerHTML = lead.map(p => `
  <article class="card" data-domain="${p.domain}">
    <div class="art" ${tone(p.id)}>${shot(SHOTS[p.id][0], '(max-width: 860px) 100vw, 600px')}</div>
    <div class="body"><h3><a href="${page(p.id)}">${esc(p.title)}</a></h3><p class="kind">${esc(p.tag)}</p><p>${esc(p.blurb)}</p></div>
  </article>`).join('');
  $('#moreProjects').innerHTML = rest.map(p => `
  <article data-domain="${p.domain}"><h3><a href="${page(p.id)}">${esc(p.title)}</a></h3><p class="kind">${esc(p.tag)}</p></article>`).join('');
  $$('.filters .chip').forEach(btn => btn.addEventListener('click', () => {
    $$('.filters .chip').forEach(b => b.setAttribute('aria-pressed', b === btn));
    const f = btn.dataset.filter;
    $$('#work [data-domain]').forEach(c => { c.hidden = f !== 'all' && c.dataset.domain !== f; });
  }));
});
on('#caseBody', el => { // project.html?id=<id>
  const p = byId[new URLSearchParams(location.search).get('id')];
  if (!p) { el.innerHTML = '<section class="page-head field"><h1>Project not found</h1><p class="lede">The link may be old. <a href="work.html">See all projects</a>.</p></section>'; return; }
  const next = ORDER[(ORDER.indexOf(p) + 1) % ORDER.length], hidden = CONFIG.private.includes(p.id);
  const pics = SHOTS[p.id] || [], full = (s, sizes, lazy) => `<a href="shots/${s[0]}.webp" target="_blank" rel="noopener">${shot(s, sizes, lazy)}</a>`;
  document.title = p.title + ' | Baba Yahaya Mohammed';
  el.innerHTML = `
    <section class="case-head field" ${tone(p.id)}>
      <div><a class="back" href="work.html">All projects</a><h1>${esc(p.title)}</h1><p class="what">${esc(p.tag)}</p><p class="lede">${esc(p.blurb)}</p></div>
      ${pics.length ? `<div class="art">${full(pics[0], '(max-width: 900px) 100vw, 600px', false)}<p class="note">Real screen, demo data. Select it to see it full size.</p></div>` : ''}
    </section>
    <section class="section case">
      <div class="metric">${p.metrics.map(([v, l]) => `<div><b>${esc(v)}</b>${esc(l)}</div>`).join('')}</div>
      <div class="case-row"><h2>The problem</h2><p>${esc(p.problem)}</p></div>
      <div class="case-row"><h2>What I built</h2><ul>${p.built.map(b => `<li>${b}</li>`).join('')}</ul></div>
      ${pics.length > 1 ? `<div class="case-shots">${pics.slice(1).map(s => `<figure>${full(s, '(max-width: 760px) 100vw, 600px')}<figcaption>${esc(s[1])}</figcaption></figure>`).join('')}</div>` : ''}
      <div class="case-row"><h2>Made with</h2><div><ul class="tags">${p.stack.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
        <div class="cta"><a class="btn solid" href="contact.html?like=${encodeURIComponent(p.id)}">Ask for something like this</a>
        ${hidden ? '' : `<a class="btn line" href="${GH + p.id}" target="_blank" rel="noopener">View the code</a>`}</div>
        ${hidden ? '<p class="fine">The code is private. Ask me for a walkthrough.</p>' : ''}</div></div>
    </section>
    <a class="next-up" href="${page(next.id)}"><span>Next project</span><b>${esc(next.title)}</b></a>`;
});

/* Process: cards travel sideways while the section is pinned ------------- */
on('#stepList', track => {
  track.innerHTML = STEPS.map((s, i) => `<li><span class="n" aria-hidden="true">${i + 1}</span><h3>${esc(s.name)}</h3><p>${esc(s.text)}</p><ul class="tags">${s.tags.map(t => `<li>${esc(t)}</li>`).join('')}</ul></li>`).join('');
  const sec = $('#process'), wide = matchMedia('(min-width: 861px) and (min-height: 640px)');
  let travel = 0;
  const move = () => {
    if (!travel) return;
    const p = Math.min(1, Math.max(0, -sec.getBoundingClientRect().top / travel));
    track.style.transform = `translateX(${-p * travel}px)`;
  };
  const measure = () => {
    const pinned = wide.matches && !reduced;
    sec.classList.toggle('pinned', pinned);
    track.style.transform = '';
    travel = pinned ? Math.max(0, track.scrollWidth - track.clientWidth) : 0;
    sec.style.height = travel ? `calc(100svh + ${travel}px)` : '';
    move();
  };
  addEventListener('scroll', move, { passive: true });
  addEventListener('resize', measure);
  document.fonts.ready.then(measure);
  measure();
});

/* Pipeline ------------------------------------------------------------ */
on('#pipeline', el => { el.innerHTML = PIPELINE.map(s => `
  <li><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p>
    ${s.repos.map(([n, note, own]) => own
      ? `<a class="own" href="${page(n)}">${esc(byId[n].title)}</a>`
      : `<a href="${GH + n}" target="_blank" rel="noopener">${esc(n)}${note ? ` (${esc(note)})` : ''}</a>`).join('')}
  </li>`).join(''); });

/* Project brief: turns the form into a message ------------------------- */
on('#brief', form => {
  $('#bTypes').innerHTML = [...SERVICES.map(s => s.name), 'Something else'].map(n => `<label><input type="checkbox" value="${esc(n)}"><span>${esc(n)}</span></label>`).join('');
  const tick = name => { const b = $$('#bTypes input').find(x => x.value === name); if (b) b.checked = true; };
  const q = new URLSearchParams(location.search), like = byId[q.get('like')], plan = PLANS.find(p => p.name === q.get('plan'));
  if (q.get('need')) tick(q.get('need'));
  if (like) { tick(SERVICES.find(s => s.proof.includes(like.id))?.name); $('#bText').value = `Something like ${like.title}. `; }
  if (plan) $('#bText').value = `I'm interested in "${plan.name}". `;
  const text = () => {
    const v = id => $(id).value.trim();
    const who = [v('#bName'), v('#bOrg')].filter(Boolean).join(', '), needs = $$('#bTypes input:checked').map(x => x.value);
    return [
      `Hello Baba Yahaya,${who ? ` this is ${who}.` : ''}`,
      needs.length && `I need help with: ${needs.join('; ')}`,
      v('#bWhen') && `When: ${v('#bWhen')}`,
      v('#bBudget') && `Budget: ${v('#bBudget')}`,
      v('#bText') && `\n${v('#bText')}`,
    ].filter(Boolean).join('\n');
  };
  const say = m => { $('#briefStatus').textContent = m; };
  const actions = [];
  if (CONFIG.whatsapp) actions.push(['Send on WhatsApp', () => open(`https://wa.me/${CONFIG.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(text())}`, '_blank', 'noopener')]);
  if (CONFIG.email) actions.push(['Send by email', () => { location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent('Project enquiry')}&body=${encodeURIComponent(text())}`; }]);
  actions.push(['Copy message', async () => {
    try {
      await navigator.clipboard.writeText(text());
      say('Copied. Paste it into a message to me on X' + (CONFIG.email || CONFIG.whatsapp ? ', email or WhatsApp.' : ' (@Mohammedbabagh).'));
    } catch (e) { say('Your browser blocked copying. Here is the message to select:\n\n' + text()); }
  }]);
  $('#briefActions').innerHTML = actions.map(([t], i) => `<button type="button" class="btn ${i ? 'line' : 'solid'}" data-act="${i}">${t}</button>`).join('') +
    (CONFIG.whatsapp || CONFIG.email ? '' : '<a class="btn line" href="https://x.com/Mohammedbabagh" target="_blank" rel="noopener">Open X to send it</a>');
  $('#briefActions').addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (b) actions[b.dataset.act][1](); });
  form.addEventListener('submit', e => e.preventDefault());
  const link = (href, t) => `<li><a href="${esc(href)}"${href.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${esc(t)}</a></li>`;
  $('#contactLinks').insertAdjacentHTML('afterbegin',
    (CONFIG.booking ? link(CONFIG.booking, 'Book a call') : '') + (CONFIG.email ? link('mailto:' + CONFIG.email, CONFIG.email) : '') + (CONFIG.linkedin ? link(CONFIG.linkedin, 'LinkedIn') : ''));
});
$('#year').textContent = new Date().getFullYear();

/* Sections rise and numbers count up as they come into view -------------- */
if (!reduced && 'IntersectionObserver' in window) {
  const seen = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    seen.unobserve(e.target);
    const to = +e.target.dataset.count;
    if (!to) { e.target.classList.remove('wait'); return; }
    const t0 = performance.now();
    (function step(t) {
      const p = Math.min(1, Math.max(0, (t - t0) / 900));
      e.target.textContent = Math.round(to * (1 - (1 - p) ** 3));
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  }), { rootMargin: '0px 0px -8% 0px' });
  $$('.section > h2, .head-row, .services article, .card, .rows article, .promises article, .plans article, .faq details, .portrait, .bio > *, .reviews figure, .case-row, .closing > *')
    .forEach(el => { if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('wait'); seen.observe(el); } });
  $$('[data-count]').forEach(el => seen.observe(el));
}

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

on('#repos', () => {
  $('#moreRepos').addEventListener('click', () => { showAll = !showAll; renderRepos(); });
  $('#repoSearch').addEventListener('input', renderRepos);
  $('#repoLang').addEventListener('change', renderRepos);
  $('#showForks').addEventListener('change', renderRepos);
  loadGitHub().catch(() => ({ ...SNAPSHOT, live: false })).then(renderData);
});
