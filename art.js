/* ---------------------------------------------------------------
   Illustrations for the six lead projects, keyed by project id.
   A project with a picture here gets a large card; the rest are rows.
   Colours: S sun, I ink, C cobalt, R coral, W white, L lilac.
---------------------------------------------------------------- */
const ART = (() => {
  const S = '#ffc52e', I = '#17123a', C = '#3a35e0', R = '#ff5a3c', W = '#ffffff', L = '#c9c7ff';
  const rect = (x, y, w, h, f, r = 0, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${more}/>`;
  const circ = (x, y, r, f, more = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${more}/>`;
  const line = (d, s, w = 3, more = '') => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
  const text = (x, y, t, f, size = 13, more = '') => `<text x="${x}" y="${y}" fill="${f}" font-size="${size}" font-weight="600" ${more}>${t}</text>`;
  const svg = (bg, body) => `<svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${rect(0, 0, 400, 260, bg)}${body}</svg>`;

  /* Laptop and phone holding the same record */
  const maternal = svg(R, `
    ${rect(52, 54, 232, 154, I, 12)}${rect(62, 64, 212, 134, W, 4)}
    <path d="M28 208h280l-14 18H42z" fill="${I}"/><path d="M28 208h280l-3 5H31z" fill="${C}"/>
    ${text(76, 88, 'Antenatal visits', I, 14)}
    ${[0, 1, 2, 3].map(i => `${circ(84, 110 + i * 23, 7, i === 1 ? R : L)}${rect(98, 106 + i * 23, [70, 86, 58, 76][i], 8, '#dcdaf5', 4)}${rect(200, 104 + i * 23, 60, 13, i === 1 ? R : '#e9e8fb', 6)}`).join('')}
    ${text(209, 137.5, 'High risk', W, 10)}
    <path d="M272 90h96v160h-96z" fill="${I}" opacity=".25"/>
    ${rect(262, 74, 98, 172, I, 16)}${rect(269, 84, 84, 152, W, 9)}
    ${rect(269, 84, 84, 42, C, 9)}${text(280, 110, 'Offline', W, 14)}
    ${line('M279 156h12l5-14 9 26 7-18 4 6h26', R, 3.5)}
    ${rect(279, 182, 62, 8, '#dcdaf5', 4)}${rect(279, 196, 44, 8, '#dcdaf5', 4)}
    ${rect(279, 212, 64, 16, S, 8)}${text(311, 224, 'Saved', I, 11, 'text-anchor="middle"')}`);

  /* Scorecard table */
  const shades = [S, S, C, L, S, C, L, S, R, C, S, S, L, S, C, C, L, S, S, R];
  const holistic = svg(C, `
    <path d="M70 44h284v196H70z" fill="${I}"/>${rect(56, 30, 284, 196, W, 6)}
    ${rect(56, 30, 284, 34, S, 6)}${text(72, 52, 'Annual assessment', I, 15)}
    ${[0, 1, 2, 3, 4].map(r => rect(72, 82 + r * 28, [66, 52, 72, 46, 60][r], 9, '#d9d7f2', 4.5) +
      [0, 1, 2, 3].map(c => rect(158 + c * 42, 76 + r * 28, 36, 22, shades[r * 4 + c], 3)).join('')).join('')}
    ${circ(338, 206, 36, S)}${line('M322 207l11 11 21-24', I, 7)}`);

  /* Choropleth with a month slider, drawn from the real region shapes */
  const heat = [S, L, R, C, S, C, L, R, S, C, R, L, S, C, L, R];
  const geo = svg('#dcdaff', `
    <g transform="translate(118 -34) scale(.42)"><g transform="translate(16 18)">${GHANA.map(g => `<path d="${g[4]}" fill="${I}"/>`).join('')}</g>
    ${GHANA.map((g, i) => `<path d="${g[4]}" fill="${heat[i]}" stroke="${I}" stroke-width="4" stroke-linejoin="round"/>`).join('')}</g>
    ${rect(40, 210, 320, 36, I, 18)}<path d="M58 219l14 9-14 9z" fill="${S}"/>
    ${line('M88 228h250', '#5d56a0', 4)}${line('M88 228h142', S, 4)}${circ(230, 228, 8, W)}`);

  /* Table seen from above: plate, QR card, phone */
  const qr = [0, 1, 2, 4, 6, 7, 9, 12, 13, 15, 18, 19, 20, 22, 24];
  const restaurant = svg(S, `
    ${circ(178, 146, 128, '#e39a10')}${circ(170, 134, 128, W)}
    ${circ(148, 142, 74, L)}${circ(142, 134, 74, C)}${circ(142, 134, 54, W)}
    <path d="M104 138a38 34 0 0 1 76-8c4 26-18 42-40 40-20-2-36-12-36-32z" fill="${R}"/>
    ${[[126, 122], [150, 116], [160, 140], [134, 148], [148, 134]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="7" ry="4" fill="${S}" transform="rotate(${x} ${x} ${y})"/>`).join('')}
    ${line('M50 92v84M42 92v22q8 10 16 0V92', I, 5)}
    <g transform="rotate(-8 262 76)">${rect(232, 38, 62, 74, I, 6)}${rect(239, 45, 48, 48, W, 2)}
    ${qr.map(n => rect(243 + n % 5 * 8, 49 + Math.floor(n / 5) * 8, 8, 8, I)).join('')}${text(263, 106, 'Scan', S, 10, 'text-anchor="middle"')}</g>
    <g transform="rotate(9 320 166)">${rect(284, 92, 84, 150, I, 14)}${rect(291, 101, 70, 132, W, 7)}
    ${circ(326, 142, 21, C)}${line('M317 143l7 7 12-14', W, 5)}${text(326, 184, 'MoMo paid', I, 12, 'text-anchor="middle"')}${rect(301, 198, 50, 8, '#dcdaf5', 4)}${rect(309, 212, 34, 8, '#dcdaf5', 4)}</g>`);

  /* Three market stalls, one basket */
  const stall = (x, a, b) => `${rect(x + 6, 78, 84, 86, W)}${rect(x + 6, 78, 84, 16, I, 0, 'opacity=".18"')}
    ${[0, 1, 2, 3].map(i => `<path d="M${x + i * 24} 44h24v36a12 12 0 0 1-24 0z" fill="${i % 2 ? b : a}"/>`).join('')}
    ${rect(x, 128, 96, 36, a)}${circ(x + 24, 118, 11, b)}${circ(x + 47, 118, 11, S)}${circ(x + 70, 118, 11, R)}${rect(x, 126, 96, 7, I)}`;
  const market = svg(I, `
    ${rect(0, 164, 400, 96, C)}${stall(28, R, W)}${stall(152, S, W)}${stall(276, L, W)}
    ${line('M76 172v14q0 14 60 18M324 172v14q0 14-60 18M200 172v18', W, 3, 'stroke-dasharray="2 8"')}
    <path d="M142 196h116l-13 52H155z" fill="${S}"/><path d="M200 196h58l-13 52h-45z" fill="#e39a10"/>
    ${line('M164 196q36-40 72 0', W, 6)}${rect(134, 191, 132, 11, W, 5)}`);

  /* Bodice and sleeve pattern pieces under a tape measure */
  const dress = svg('#cfeee4', `
    <path d="M80 34l40-4q10 26 40 26l12 44q-16 26 6 44v88H70z" fill="${I}" opacity=".2" transform="translate(9 10)"/>
    <path d="M70 26l44-6q10 28 46 30l10 46q-16 26 8 46v90H62z" fill="${W}" stroke="${I}" stroke-width="3"/>
    ${line('M79 36l28-5q12 27 44 29l8 36q-14 28 8 50v76H72z', C, 2, 'stroke-dasharray="6 6"')}
    ${line('M112 232l12-68 12 68M178 158l-46-10 46-4', R, 3)}${line('M92 80v104M86 90l6-10 6 10M86 174l6 10 6-10', I, 2.5)}
    <path d="M232 104q20-6 34-40 22-34 44 0 14 34 38 40l-22 132h-74z" fill="${S}" stroke="${I}" stroke-width="3"/>
    ${line('M246 110q20-8 32-38 12-20 22 0 12 30 32 38l-18 114h-52z', I, 2, 'stroke-dasharray="6 6"')}${line('M290 118v88M284 128l6-10 6 10', I, 2.5)}
    <path d="M-10 214q110-44 208 0t212-10v26q-112 54-212 10t-208 0z" fill="${R}"/>
    ${line('M20 206v12M50 199v18M80 196v12M110 196v18M140 200v12M170 206v18M200 215v12M230 223v18M260 227v12M290 226v18M320 222v12M350 216v18M380 209v12', W, 2.5)}`);

  return {
    'maternal-health-android': maternal, 'Holistic_Assessment': holistic, 'geoepi': geo,
    'Restuarant': restaurant, 'wanzam-store': market, 'DressMaker': dress,
  };
})();
