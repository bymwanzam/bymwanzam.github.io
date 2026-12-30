/* ---------------------------------------------------------------
   Portfolio config. Edit these to change what the page shows.
---------------------------------------------------------------- */
const CONFIG = {
  user: 'bymwanzam',
  email: '',       // e.g. 'you@example.com', adds an Email button to Contact when set
  whatsapp: '',    // full number with country code, digits only, e.g. '233200000000', adds a WhatsApp button when set
  linkedin: '',    // e.g. 'https://www.linkedin.com/in/your-handle', adds a LinkedIn button when set
  booking: '',     // e.g. a Calendly or Google Calendar booking page, adds a "Book a call" button when set
  // Never shown in the live feed, even with "Include forks" ticked.
  exclude: ['hackingtool', 'Ravana', 'ALHacking', 'SniperPhish', 'copilot', 'bymwanzam', 'bymwanzam.github.io'],
  // Case studies whose repository is no longer public: shown without a repository link.
  private: ['dhis2-analysis-docker', 'wanzam-store'],
  cacheMinutes: 60,
};

const GH = 'https://github.com/' + CONFIG.user + '/';

/* ---------------------------------------------------------------
   Case studies, written from each repository's README.
---------------------------------------------------------------- */
const PROJECTS = [
  {
    id: 'maternal-health-android', domain: 'health',
    tag: 'Maternal health · Android, Windows and web',
    title: 'Maternal Health Risk Alert',
    blurb: 'Antenatal risk screening for health workers. It registers women and visits, flags high-risk pregnancies and sends SMS alerts, and it keeps working without internet on a phone or a computer.',
    metrics: [['Offline', 'registers, visits, reports'], ['2', 'apps: Android and Windows'], ['SMS', 'high-risk alerts']],
    stack: ['JavaScript', 'React', 'Capacitor', 'Electron', 'PHP', 'IndexedDB'],
    problem: 'Risk has to be spotted at the antenatal visit itself, and a visit cannot wait for the internet to come back. Health workers needed the full record, the risk rules and the reports on the device in front of them.',
    built: [
      'An <b>offline engine</b>: after the first sign-in, registering women, recording visits, dashboards, maps and exports all work with no connection.',
      '<b>Careful syncing</b>: changes from two people to the same record are merged, and when both changed the same field the Sync page shows both values.',
      '<b>High-risk SMS alerts</b> that queue offline and send when the device is back online.',
      '<b>Protected sign-in</b>: passwords are kept only as salted hashes, and five wrong offline attempts lock the app for 15 minutes.',
      'An Android app and a <a href="https://github.com/bymwanzam/maternal-health-windows" target="_blank" rel="noopener">Windows app</a> that share records through one live server.',
    ],
  },
  {
    id: 'Holistic_Assessment', domain: 'health',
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
    id: 'sormas-connector', domain: 'health',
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
    id: 'Restuarant', domain: 'it',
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
    id: 'wanzam-store', domain: 'it',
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

/* What I offer. The last list names projects that prove it. */
const SERVICES = [
  { name: 'DHIS2 apps and dashboards', text: 'Custom apps, dashboard plugins and data entry forms that run inside the DHIS2 you already have.',
    includes: ['Custom apps', 'Dashboard plugins', 'Data entry forms', 'User roles'], proof: ['Holistic_Assessment', 'Dataset_Builder'] },
  { name: 'Disease surveillance and patient follow-up', text: 'Case registers, follow-up clocks, line lists and SMS reminders, usable in the field with or without internet.',
    includes: ['Case registers', 'Follow-up alerts', 'SMS reminders', 'Weekly bulletins'], proof: ['maternal-health-android', 'AFP-Notification---Django'] },
  { name: 'Connecting health systems', text: 'Move totals between systems such as SORMAS and DHIS2 without retyping them or exposing patient details.',
    includes: ['SORMAS to DHIS2', 'Place and disease mapping', 'Dry runs'], proof: ['sormas-connector'] },
  { name: 'Maps, forecasts and analysis', text: 'Disease maps, hotspots, forecasts and written summaries your team can produce again without a programmer.',
    includes: ['Disease maps', 'Hotspots', 'Forecasts', 'AI-written summaries'], proof: ['geoepi', 'dhis2-analysis-docker', 'Link-to-Dhis2-Data'] },
  { name: 'Shops, ordering and point of sale', text: 'Online stores, restaurants, pharmacies and retail counters, paid by Mobile Money, card or cash.',
    includes: ['Mobile Money', 'Stock control', 'Staff roles', 'Receipts and reports'], proof: ['Restuarant', 'wanzam-store', 'Pharm', 'esales'] },
  { name: 'Office systems and mobile apps', text: 'Letter tracking, approvals and records with a full audit trail, plus Android apps for staff or the public.',
    includes: ['Letter tracking', 'Audit trails', 'Android apps', 'Offline use'], proof: ['RHD-e-Registry', 'NakeeyatApp'] },
];

/* How a project runs. */
const STEPS = [
  { name: 'Talk', text: 'You tell me the problem, who will use the system and what they use today. I ask questions until I can explain it back to you.', tags: ['Your goals', 'Your users', 'What exists now'] },
  { name: 'Plan and quote', text: 'You get the screens, the data and the steps in writing, with a price and a timeline to agree before any building starts.', tags: ['Scope', 'Price', 'Timeline'] },
  { name: 'Build and test', text: 'You try working versions with test data as they are built, so changes happen early, when they are cheap.', tags: ['Working versions', 'Test data', 'Your feedback'] },
  { name: 'Launch and hand over', text: 'I put it on your server or hosting, show your team how to use it, and leave clear notes for whoever runs it next.', tags: ['Set-up', 'Training', 'Documentation'] },
];

/* Ways to work together. Put a price such as 'From GHS 5,000' in price; empty shows "Quoted after we talk". */
const PLANS = [
  { name: 'One tool', price: '', text: 'For a team with one clear problem to fix.', includes: ['One app, form, plugin or report', 'Runs with what you already have', 'Set-up and a walkthrough'] },
  { name: 'A full system', price: '', text: 'For an organisation replacing paper or spreadsheets.', includes: ['Several user roles and dashboards', 'SMS, Mobile Money or DHIS2 connections', 'Hosting set-up and security', 'Staff training and documentation'], lead: true },
  { name: 'Support and improvement', price: '', text: 'For a system that already exists, mine or not.', includes: ['Fixes and new features', 'Server, backup and security checks', 'Data quality and reporting help'] },
];

/* Client reviews. The section stays hidden until you add one, with the client's permission:
   { name: 'Full name', role: 'Job, organisation', before: 'What they said at the start (optional)', quote: 'What they say now' } */
const REVIEWS = [];

const FAQ = [
  ['How much will it cost?', 'It depends on how many people use it, what it connects to and what already exists. After we talk, you get a written quote to agree before any work starts.'],
  ['How long does a project take?', 'A single form or report is much quicker than a full system. The timeline comes with the quote, and you see working versions along the way.'],
  ['Will it work where the internet is poor?', 'It can. The maternal health apps record full antenatal visits offline and sync later, and Nakeeyat runs with no connection at all. Tell me early, because offline use shapes the whole design.'],
  ['Can you work with our existing DHIS2?', 'Yes. My DHIS2 apps install into the server you already run and use its accounts and permissions, so your staff keep one login.'],
  ['How do you protect patient data?', 'Only what is needed gets moved or shown. The SORMAS Connector, for example, sends totals and never names. Passwords and access tokens stay on the server, and roles limit what each person sees.'],
  ['Can customers pay with Mobile Money?', 'Yes. The restaurant and marketplace systems take MTN MoMo, Telecel Cash and AirtelTigo Money through Paystack, along with cards and cash.'],
];

/* Where my work sits along the health-data path. own = I built it. */
const PIPELINE = [
  { title: 'Collect', text: 'Getting data captured at the facility and community level.',
    repos: [['Dataset_Builder', 'data entry forms', true], ['AFP-Notification---Django', 'AFP, IDSR & meningitis', true], ['maternal-health-android', 'antenatal risk screening', true], ['bn-android', 'hispghana · Birth Notification app'], ['cpr-capture-plugin'], ['tb-ips-backend', 'hispghana · TB IPS']] },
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
  public_repos: 45,
  repos: [
    ['maternal-health-windows', 'JavaScript', false, '2026-12-30', 'Antenatal risk screening that works offline: Windows app.'],
    ['maternal-health-android', 'JavaScript', false, '2026-12-30', 'Antenatal risk screening that works offline: Android app.'],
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
  langs: { 'JavaScript': 5.6, 'TypeScript': 3.44, 'Python': 2.3, 'PHP': 1.62, 'CSS': 1.34, 'Jupyter Notebook': 1, 'HTML': .67, 'Blade': .64, 'Go': .07, 'Shell': .06, 'Kotlin': .05, 'Java': .04 },
};
