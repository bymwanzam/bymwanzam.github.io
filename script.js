/* ---------------------------------------------------------------
   Portfolio config. Edit these to change what the page shows.
---------------------------------------------------------------- */
const CONFIG = {
  user: 'bymwanzam',
  email: '',       // e.g. 'you@example.com', adds an Email button to Contact when set
  linkedin: '',    // e.g. 'https://www.linkedin.com/in/your-handle', adds a LinkedIn button when set
  // Never shown in the live feed, even with "Include forks" ticked.
  exclude: ['hackingtool', 'Ravana', 'ALHacking', 'SniperPhish', 'copilot', 'bymwanzam', 'bymwanzam.github.io'],
  // Case studies whose repository is no longer public: shown without a repository link.
  private: ['dhis2-analysis-docker'],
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
    id: 'sormas-connector', domain: 'health', featured: true,
    tag: 'DHIS2 app · SORMAS integration',
    title: 'SORMAS Connector',
    blurb: 'A DHIS2 app and connector service that turns SORMAS case records into weekly or monthly totals and sends them to DHIS2 / DHIMS2 as aggregate data. No names or case details ever reach the browser or DHIS2.',
    metrics: [['5', 'count types per disease'], ['Dry run', 'before every send'], ['0', 'case details leave the server']],
    stack: ['React', 'DHIS2 App Platform', 'JavaScript', 'Python', 'nginx', 'SORMAS REST API'],
    problem: 'Ghana records notifiable disease cases in SORMAS, but programme managers read their numbers in DHIMS2. Moving totals across by hand is slow, easy to get wrong, and the case lists hold personal details that must not be copied around.',
    built: [
      '<b>Place mapping</b> that links SORMAS regions and districts to DHIS2 org units, suggests matches by name, and writes DHIS2 IDs back into SORMAS only after showing exactly what will change.',
      '<b>Disease mapping rules</b>: SORMAS disease + what to count (all, suspected, probable, confirmed or deaths) → DHIS2 data element and category option, with <b>suggested rules</b> and checks for gaps and clashes.',
      'Each send is <b>validated by DHIS2 as a dry run</b> first, shown next to the current DHIS2 value, and only new or changed values are posted.',
      'A <b>connector service behind nginx</b> that lets in only DHIS2 users allowed to open the app, holds the SORMAS service account, counts cases and discards them, so personal data never leaves the server.',
      'Counting rules match SORMAS’s own: onset week, deaths with their case, responsible district, and weeks matched by dates because the two systems number some years differently.',
    ],
  },
  {
    id: 'Dataset_Builder', domain: 'health',
    tag: 'DHIS2 app · Form design',
    title: 'Dataset Builder',
    blurb: 'Build DHIS2 data sets and their data entry forms the way you would lay them out in Excel: drag data elements onto a sheet, merge cells, colour headings, then save straight to DHIS2.',
    metrics: [['Excel-style', 'sheet editor'], ['Live', 'indicator validation'], ['0', 'lock-in: plain HTML forms']],
    stack: ['TypeScript', 'React', 'DHIS2 App Platform', 'DHIS2 Web API'],
    problem: 'Custom data entry forms in DHIS2 are hand-written HTML. Health programmes design their paper forms in Excel, so turning one into the other took a developer and a lot of trial and error.',
    built: [
      'A <b>spreadsheet editor</b> with merges, borders, fills, format painter, undo/redo and <b>paste from Excel</b> that keeps merged cells and colours.',
      'Dragging a data element <b>unfolds its category options</b> into nested, merged headings with optional totals; typing <b>=</b> looks up a data element or indicator.',
      'An <b>indicator builder</b> where DHIS2 checks each numerator and denominator as you type and reads it back in words.',
      'Forms are saved as <b>one HTML table with inline styles</b>, so they work without the app installed, and existing custom forms are read back into the sheet.',
      'Checks for fields that appear twice, are missing or no longer exist, and <b>unsaved work is kept</b> in the browser.',
    ],
  },
  {
    id: 'AFP-Notification---Django', domain: 'health',
    tag: 'Disease surveillance · GHS',
    title: 'AFP Watch Out & Weekly IDSR',
    blurb: 'A Ghana Health Service surveillance app for AFP 60-day follow-up, weekly IDSR reporting and the meningitis line list, with SMS reminders to district officers and a weekly epidemiological bulletin.',
    metrics: [['60-day', 'AFP follow-up clock'], ['3', 'surveillance modules'], ['SMS', 'reminders to districts']],
    stack: ['Django', 'Python', 'JavaScript', 'SORMAS REST API', 'Fish Africa SMS', 'Excel'],
    problem: 'Every AFP case needs a follow-up exam 60 days after onset, and missed follow-ups weaken polio surveillance. Regions tracked the clock, the weekly IDSR figures and meningitis cases in separate workbooks.',
    built: [
      '<b>AFP alerts</b> for cases past due, due soon or missing a follow-up report, with district and region case reports as PNG, PDF and Excel.',
      '<b>Weekly IDSR</b> entry by district and epi week, upload of the official weekly form, and the <b>Weekly Epidemiological Bulletin</b>.',
      'A <b>meningitis line list</b> with sub-district populations and the WHO alert and epidemic thresholds.',
      'A daily <b>SORMAS sync</b> and <b>SMS reminders</b> to district officers through Fish Africa.',
      '<b>Region-scoped accounts</b>, 12-hour sessions and lockout after repeated wrong passwords. There is also a <a href="https://github.com/bymwanzam/AFP-Notification---Laravel" target="_blank" rel="noopener">Laravel 13 version</a> with DHIMS2 data fetch.',
    ],
  },
  {
    id: 'RHD-e-Registry', domain: 'health',
    tag: 'GovTech · Regional Health Directorate',
    title: 'RHD e-Registry',
    blurb: 'Links a Regional Health Directorate with its district directorates and hospitals to send, route, minute and track official letters, with a locked audit trail and SMS alerts. Live in production.',
    metrics: [['6', 'letter statuses'], ['Locked', 'audit trail'], ['34', 'automated tests']],
    stack: ['Django 6.1', 'Python', 'MySQL / MariaDB', 'JavaScript', 'Fish Africa SMS', 'cPanel'],
    problem: 'Letters between the region and its districts moved on paper. Nobody could say quickly where a letter was sitting, who had minuted it, or which officers were holding things up.',
    built: [
      'Every letter has <b>one current desk</b>; only that officer can act, and the system suggests the next desk on the standard route.',
      'Automatic <b>reference numbers</b> and scanned attachments, with Drafted → Dispatched → Received → Minuted → Actioned → Closed.',
      'An <b>audit trail that cannot be edited or deleted</b>, enforced by the model and by database triggers.',
      '<b>SMS alerts</b> and a weekday reminder for overdue letters, plus dashboards showing where letters sit and who is overdue.',
      'A <b>web set-up page</b> for cPanel hosting that never falls back to a local SQLite file in production.',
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
    id: 'wanzam-store', domain: 'it', featured: true,
    tag: 'E-commerce · Multivendor',
    title: 'Wanzam Marketplace',
    blurb: 'A multivendor marketplace: customers buy from many independent stores in one cart, vendors run their store and payouts from a dashboard, and admins approve stores and oversee orders. Pay on delivery or by MoMo and card through Paystack.',
    metrics: [['3', 'sides: shopper, vendor, admin'], ['Paystack', 'MoMo + cards'], ['Verified', 'before marked paid']],
    stack: ['Django', 'Python', 'Paystack', 'JavaScript', 'HTML / CSS'],
    problem: 'Small Ghanaian sellers want an online shop without building one, and buyers want one checkout across sellers, paid the way they already pay: Mobile Money or cash on delivery.',
    built: [
      'Customer store with search, filters, reviews, wishlist, coupons, <b>delivery fees by region</b> and per-item order tracking.',
      'Vendor dashboard with earnings after commission, <b>product variants with their own stock</b>, low-stock alerts and a <b>payouts statement</b>.',
      '<b>Stock is locked</b> while an order is placed, so the last unit cannot be sold twice; prices always come from the database.',
      'An order is marked paid <b>only after Paystack’s verify endpoint confirms it</b>, never on the return link alone.',
      'Order emails to customers, each vendor (their items only) and the team, sent once even if a payment is confirmed twice.',
    ],
  },
  {
    id: 'Pharm', domain: 'it',
    tag: 'Pharmacy · Next.js',
    title: 'Pharmacy Management System',
    blurb: 'Retail counter and wholesale desk drawing on one shared stock, with batch and expiry tracking, FEFO dispensing, credit terms, procurement and a full audit trail.',
    metrics: [['7', 'staff roles'], ['FEFO', 'batch dispensing'], ['2', 'sales channels, one stock']],
    stack: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL'],
    problem: 'A pharmacy that sells over the counter and supplies other businesses needs both sides to see the same stock, sell the earliest-expiring batch first, and account for controlled substances.',
    built: [
      'A <b>retail POS</b> with barcode search, FEFO batch selection with reason-coded override, cash, card and mobile money.',
      '<b>Wholesale</b> clients with credit limits, order approval, picking, dispatch and invoicing on terms with part payments.',
      '<b>Stock only moves through a ledger</b>: one function writes quantities, always with a matching movement record in the same transaction.',
      '<b>Permissions enforced server-side</b> in every action; hiding a button is never the control.',
      'Reports for sales by channel, fast and slow movers, receivables aging, margin by actual batch cost and a <b>controlled-substances register</b>.',
    ],
  },
  {
    id: 'DressMaker', domain: 'it',
    tag: 'Fashion tech · Pattern drafting',
    title: 'Ayinke Fashion Pattern Studio',
    blurb: 'Drafts sewing patterns from a client’s own measurements: dresses, skirts, kaba-style tops and men’s shirts, with darts, notches and seam allowance, plus a T-shirt designer and an AI “from a photo” mode.',
    metrics: [['4', 'garment types'], ['A4 / Letter', 'tiled PDF export'], ['Claude', 'reads a garment photo']],
    stack: ['JavaScript', 'Node.js', 'SVG', 'jsPDF', 'Claude API'],
    problem: 'Tailors draft patterns by hand for every client. Standard pattern software ignores local styles and fabrics such as Ankara wax print, which does not stretch and needs different finishing.',
    built: [
      'A <b>drafting engine</b> of pure functions following Aldrich’s <i>Metric Pattern Cutting</i>, tested against what a pattern cutter checks: ease, matching seams and sleeve-crown ease.',
      'Exports as <b>full-size SVG, one full-size PDF, or PDFs tiled</b> for A4 or Letter.',
      'A <b>T-shirt designer</b> that redraws the technical sketch and flat pattern as you change silhouette, neckline, sleeve and fabric.',
      '<b>From a photo</b>: Claude picks only among the studio’s own options and lists what it cannot reproduce; the fabric-only path never leaves the browser.',
      'Knows <b>Ankara</b>: bias binding instead of rib, more room in the body, and yardage stated against the standard 6-yard piece.',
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
    repos: [['Dataset_Builder', 'data entry forms', true], ['AFP-Notification---Django', 'AFP, IDSR & meningitis', true], ['bn-android', 'hispghana · Birth Notification app'], ['cpr-capture-plugin'], ['tb-ips-backend', 'hispghana · TB IPS']] },
  { title: 'Store & sync', text: 'Running, configuring and syncing DHIS2, and moving data in from other systems.',
    repos: [['sormas-connector', 'SORMAS → DHIS2', true], ['dhis2-server-tools'], ['dhis2-dev-docker-compose'], ['metadata-synchronization-blessed'], ['dhis2-metadata-series']] },
  { title: 'Check quality', text: 'Catching bad data before it reaches a decision.',
    repos: [['dhis2-analysis-docker', 'Compare page', true], ['hmis-dq-platform', 'WHO DQR on PySpark']] },
  { title: 'Analyse & model', text: 'Trends, spatial risk, forecasts and AI-written summaries.',
    repos: [['geoepi', null, true], ['Link-to-Dhis2-Data', null, true], ['dhis2-python-client']] },
  { title: 'Decide', text: 'Scorecards and decision tables that managers act on.',
    repos: [['Holistic_Assessment', null, true], ['AFP-Notification---Django', 'weekly epi bulletin & alerts', true], ['dhis2-analysis-docker', 'Measles microplan', true]] },
];

const LANG_COLORS = {
  'JavaScript': '#f1e05a', 'TypeScript': '#3178c6', 'Python': '#3572A5', 'R': '#198CE7',
  'PHP': '#4F5D95', 'CSS': '#663399', 'HTML': '#e34c26', 'Jupyter Notebook': '#DA5B0B',
  'Shell': '#89e051', 'Dockerfile': '#384d54', 'Swift': '#F05138', 'Java': '#b07219', 'Hack': '#878787',
  'Blade': '#f7523f', 'Go': '#00ADD8', 'Kotlin': '#A97BFF', 'PowerShell': '#012456', 'Go Template': '#00ADD8',
};

/* Snapshot used when the GitHub API is unreachable or rate-limited. */
const SNAPSHOT = {
  public_repos: 44,
  repos: [
    ['wanzam-store', 'Python', false, '2026-12-20', 'Multivendor marketplace with Paystack Mobile Money and card payments.'],
    ['DressMaker', 'JavaScript', false, '2026-12-19', 'Ayinke Fashion pattern studio: sewing patterns drafted from measurements.'],
    ['Dataset_Builder', 'TypeScript', false, '2026-12-16', 'DHIS2 app for building data sets and entry forms like an Excel sheet.'],
    ['sormas-connector', 'JavaScript', false, '2026-12-16', 'DHIS2 app that sends SORMAS case totals to DHIS2 / DHIMS2.'],
    ['geoepi', 'Jupyter Notebook', false, '2026-12-11', 'Spatial Disease Modeling with R (GHS).'],
    ['Web-App-Builder', 'Blade', false, '2026-12-05', 'Laravel dashboard for building Android apps, with a separate build server.'],
    ['AFP-Notification---Django', 'Python', false, '2026-11-26', 'AFP 60-day follow-up, weekly IDSR and meningitis surveillance (Django).'],
    ['RHD-e-Registry', 'Python', false, '2026-11-19', 'Letter routing and tracking for a Regional Health Directorate.'],
    ['Holistic_Assessment', 'JavaScript', false, '2026-11-03', 'GHS Holistic Assessment DHIS2 app.'],
    ['AFP-Notification---Laravel', 'PHP', false, '2026-11-03', 'AFP Watch Out surveillance app (Laravel 13).'],
    ['esales', 'PHP', false, '2026-09-14', 'PHP/MySQL point of sale.'],
    ['NakeeyatApp', 'TypeScript', false, '2026-09-14', 'Islamic learning app for children.'],
    ['Restuarant', 'JavaScript', false, '2026-09-12', 'Restaurant ordering with Mobile Money.'],
    ['Link-to-Dhis2-Data', 'TypeScript', false, '2026-09-11', 'DHIS2 AI Analytics.'],
    ['Pharm', 'TypeScript', false, '2026-09-04', 'Pharmacy management: retail and wholesale on one stock, FEFO.'],
    ['hmis-dq-platform', 'Python', true, '2026-11-03', 'HMIS data quality & early-warning platform: DHIS2 → S3 → PySpark → WHO DQR.'],
    ['dhis2-dev-docker-compose', null, true, '2026-10-22', 'Docker Compose stack for running the development version of DHIS2.'],
    ['bn-android', null, true, '2026-08-04', 'Ghana Health Service Birth Notification companion Android app.'],
    ['dhis2-server-tools', null, true, '2026-08-21', 'Tools to support installation and management of DHIS2.'],
  ].map(([name, language, fork, d, description]) => ({ name, language, fork, pushed_at: d + 'T00:00:00Z', updated_at: d + 'T00:00:00Z', description, html_url: GH + name, stargazers_count: 0 })),
  langs: { 'JavaScript': 3.93, 'TypeScript': 3.44, 'Python': 2.3, 'PHP': 1.62, 'CSS': 1.08, 'Jupyter Notebook': 1, 'HTML': .67, 'Blade': .64, 'Go': .07, 'Shell': .06, 'Kotlin': .05, 'Java': .04 },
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
  const roles = ['health information systems engineer', 'DHIS2 app developer', 'disease surveillance developer', 'spatial epidemiology analyst', 'data scientist', 'full-stack developer'];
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
    <div class="cta">${CONFIG.private.includes(p.id)
      ? '<span class="muted small">Repository is private. Ask me for a walkthrough.</span>'
      : `<a class="btn primary" href="${GH + p.id}" target="_blank" rel="noopener">View repository ↗</a>`}</div>`;
  dialog.showModal();
}
$('#caseClose').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });

/* Pipeline --------------------------------------------------------- */
$('#pipeline').innerHTML = PIPELINE.map(s => `
  <li><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p>
    <div class="repos">${s.repos.map(([n, note, own]) =>
      CONFIG.private.includes(n)
        ? `<span class="own" title="Built by me · private repository">● ${esc(n)}${note ? ` · ${esc(note)}` : ''}</span>`
        : `<a class="${own ? 'own' : ''}" href="${GH + n}" target="_blank" rel="noopener" title="${own ? 'Built by me' : 'Forked / studied'}">${own ? '● ' : '○ '}${esc(n)}${note ? ` · ${esc(note)}` : ''}</a>`).join('')}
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
