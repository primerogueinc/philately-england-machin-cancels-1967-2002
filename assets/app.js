'use strict';

/* Machin cancel ledger - static front end.
   Reads data/cancels.csv at load. No build step, no dependencies.
   The significance rules below mirror SIGNIFICANCE.md; keep the two in step. */

var DATA_URL = 'data/cancels.csv';

var COLUMNS = ['id','entered','denom','colour','sg','format','office_text','office','hpo',
  'town','county','postcode_area','region','lat','lon','date_text','date_iso','time_text',
  'cancel_type','cancel_subtype','slogan','machine_id','diameter_mm','strike','legibility',
  'tier','flags','location','photo','xref','notes'];

/* ---------- CSV ---------- */

function parseCSV(text) {
  text = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  var rows = [], row = [], field = '', inQ = false, i = 0;
  while (i < text.length) {
    var c = text[i];
    if (inQ) {
      if (c === '"') {
        if (text[i + 1] === '"') { field += '"'; i += 2; continue; }
        inQ = false; i++; continue;
      }
      field += c; i++; continue;
    }
    if (c === '"') { inQ = true; i++; continue; }
    if (c === ',') { row.push(field); field = ''; i++; continue; }
    if (c === '\n') { row.push(field); field = ''; rows.push(row); row = []; i++; continue; }
    field += c; i++;
  }
  if (field !== '' || row.length) { row.push(field); rows.push(row); }
  return rows;
}

function toRecords(text) {
  var rows = parseCSV(text).filter(function (r) {
    return r.some(function (c) { return String(c).trim() !== ''; }) &&
           String(r[0] || '').trim().charAt(0) !== '#';
  });
  if (!rows.length) return [];
  var head = rows[0].map(function (h) { return String(h).trim(); });
  return rows.slice(1).map(function (r) {
    var o = {};
    head.forEach(function (h, idx) { o[h] = (r[idx] === undefined ? '' : String(r[idx]).trim()); });
    COLUMNS.forEach(function (c) { if (!(c in o)) o[c] = ''; });
    return o;
  });
}

/* ---------- significance rules ---------- */

var STRIKE_START   = '1971-01-20';
var STRIKE_END     = '1971-03-07';
var PREDECIMAL_END = '1971-08-31';

function isPredecimal(denom) { return /d\s*$/i.test(denom || ''); }

function dateParts(iso) {
  var m = /^(\d{4})(?:-(\d{2}))?(?:-(\d{2}))?$/.exec(String(iso || '').trim());
  if (!m) return null;
  return { y: +m[1], m: m[2] ? +m[2] : null, d: m[3] ? +m[3] : null, full: !!m[3] };
}

function calendarValid(p) {
  if (!p) return true;
  if (p.m !== null && (p.m < 1 || p.m > 12)) return false;
  if (p.d === null) return true;
  var dt = new Date(Date.UTC(p.y, p.m - 1, p.d));
  return dt.getUTCFullYear() === p.y && dt.getUTCMonth() === p.m - 1 && dt.getUTCDate() === p.d;
}

var RULES = [
  { id: 'date-impossible', tier: 2, test: function (r) {
      var p = dateParts(r.date_iso);
      return !!(r.date_iso && (!p || !calendarValid(p)));
    }},
  { id: 'strike-1971', tier: 2, test: function (r) {
      var p = dateParts(r.date_iso);
      if (!p) return false;
      if (!p.full) return p.y === 1971 && (p.m === 1 || p.m === 2 || p.m === 3);
      return r.date_iso >= STRIKE_START && r.date_iso <= STRIKE_END;
    }},
  { id: 'decimal-day', tier: 2, test: function (r) { return r.date_iso === '1971-02-15'; }},
  { id: 'predecimal-late', tier: 2, test: function (r) {
      var p = dateParts(r.date_iso);
      return !!(isPredecimal(r.denom) && p && p.full && r.date_iso > PREDECIMAL_END);
    }},
  { id: 'odd-date', tier: 1, test: function (r) {
      var p = dateParts(r.date_iso);
      if (!p || !p.full || !calendarValid(p)) return false;
      if (p.m === 12 && p.d === 25) return true;
      if (p.m === 2 && p.d === 29) return true;
      return new Date(Date.UTC(p.y, p.m - 1, p.d)).getUTCDay() === 0;
    }},
  { id: 'skeleton',       tier: 2, test: function (r) { return r.cancel_type === 'skeleton'; }},
  { id: 'tpo',            tier: 2, test: function (r) { return r.cancel_type === 'tpo'; }},
  { id: 'paquebot',       tier: 2, test: function (r) { return r.cancel_type === 'paquebot'; }},
  { id: 'fpo-bfpo',       tier: 2, test: function (r) { return r.cancel_type === 'fpo-bfpo'; }},
  { id: 'instructional',  tier: 2, test: function (r) { return r.cancel_type === 'instructional'; }},
  { id: 'registered',     tier: 1, test: function (r) { return r.cancel_type === 'registered'; }},
  { id: 'parcel',         tier: 1, test: function (r) { return r.cancel_type === 'parcel'; }},
  { id: 'philatelic',     tier: 1, test: function (r) { return r.cancel_type === 'philatelic'; }},
  { id: 'pen',            tier: 1, test: function (r) { return r.cancel_type === 'pen'; }},
  { id: 'offshore-admin', tier: 2, test: function (r) { return r.region === 'channel-islands' || r.region === 'isle-of-man'; }},
  { id: 'forces-or-ship', tier: 2, test: function (r) { return r.region === 'bfpo' || r.region === 'ship'; }},
  { id: 'outside-england', tier: 0, test: function (r) { return r.region && r.region !== 'england' && r.region !== 'unknown'; }},
  { id: 'sotn',           tier: 1, test: function (r) { return String(r.strike) === '5' && r.legibility === 'full'; }},
  { id: 'slogan',         tier: 1, test: function (r) { return String(r.slogan || '') !== ''; }}
];

function enrich(r) {
  var auto = [], autoTier = 0;
  RULES.forEach(function (rule) {
    var hit = false;
    try { hit = !!rule.test(r); } catch (e) { hit = false; }
    if (hit) { auto.push(rule.id); if (rule.tier > autoTier) autoTier = rule.tier; }
  });
  var manual = String(r.flags || '').split(';').map(function (s) { return s.trim(); }).filter(Boolean);
  var manualTier = /^[0-3]$/.test(String(r.tier).trim()) ? parseInt(r.tier, 10) : null;
  r._auto = auto;
  r._manual = manual;
  r._flags = auto.concat(manual.filter(function (f) { return auto.indexOf(f) === -1; }));
  r.tier_auto = autoTier;
  r.tier_eff = manualTier === null ? autoTier : manualTier;
  r._tierSource = manualTier === null ? 'from the rules' : 'manual override';
  var p = dateParts(r.date_iso);
  r.year = p ? p.y : null;
  r.decade = p ? (Math.floor(p.y / 10) * 10) + 's' : '';
  r._blob = COLUMNS.map(function (c) { return r[c]; }).join(' \u0001 ').toLowerCase();
  return r;
}

/* ---------- state ---------- */

var RECORDS = [];
var FACETS = [
  ['region', 'Region'], ['county', 'County'], ['postcode_area', 'Postcode area'],
  ['hpo', 'Head post office'], ['cancel_type', 'Cancel type'], ['decade', 'Decade'],
  ['legibility', 'Legibility'], ['format', 'Format'], ['tier_eff', 'Tier'], ['_flagpick', 'Flag']
];
var filters = {};
var view = 'ledger';

/* ---------- helpers ---------- */

function el(t, cls, txt) {
  var n = document.createElement(t);
  if (cls) n.className = cls;
  if (txt !== undefined) n.textContent = txt;
  return n;
}
function esc(s) { return String(s === null || s === undefined ? '' : s); }
function dash(s) { return esc(s).trim() === '' ? '\u2014' : esc(s); }

function tierBadge(t) {
  var b = el('span', 'tier tier' + t, String(t));
  b.title = ['routine', 'notable', 'significant', 'exceptional / verify'][t] || '';
  return b;
}

function flagChip(r, f) {
  var isManualOnly = r._manual.indexOf(f) !== -1 && r._auto.indexOf(f) === -1;
  var s = el('span', 'flag' + (isManualOnly ? ' manual' : ''), f);
  s.title = isManualOnly ? 'set by hand' : 'derived from the rules';
  return s;
}

/* ---------- filtering ---------- */

function activeRecords() {
  var q = String(document.getElementById('q').value || '').trim().toLowerCase();
  var terms = q ? q.split(/\s+/) : [];
  return RECORDS.filter(function (r) {
    for (var i = 0; i < FACETS.length; i++) {
      var key = FACETS[i][0];
      var want = filters[key];
      if (!want) continue;
      if (key === '_flagpick') {
        if (r._flags.indexOf(want) === -1) return false;
        continue;
      }
      var have = (r[key] === undefined || String(r[key]).trim() === '') ? '(blank)' : String(r[key]);
      if (have !== want) return false;
    }
    return terms.every(function (t) { return r._blob.indexOf(t) !== -1; });
  });
}

function sortRecords(rows) {
  var key = document.getElementById('sort').value;
  var descending = document.getElementById('desc').checked;
  var out = rows.slice().sort(function (a, b) {
    var x = a[key], y = b[key];
    if (key === 'tier_eff' || key === 'strike') { x = +x || 0; y = +y || 0; }
    else { x = esc(x).toLowerCase(); y = esc(y).toLowerCase(); }
    if (x === '' && y !== '') return 1;
    if (y === '' && x !== '') return -1;
    return x < y ? -1 : x > y ? 1 : 0;
  });
  return descending ? out.reverse() : out;
}

/* ---------- facets ---------- */

function buildFacets() {
  var host = document.getElementById('facets');
  host.innerHTML = '';
  FACETS.forEach(function (pair) {
    var key = pair[0], label = pair[1];
    var counts = new Map();
    if (key === '_flagpick') {
      RECORDS.forEach(function (r) {
        r._flags.forEach(function (f) { counts.set(f, (counts.get(f) || 0) + 1); });
      });
    } else {
      RECORDS.forEach(function (r) {
        var v = (r[key] === undefined || String(r[key]).trim() === '') ? '(blank)' : String(r[key]);
        counts.set(v, (counts.get(v) || 0) + 1);
      });
    }
    if (counts.size <= 1 && key !== 'region') return;
    var wrap = el('label');
    wrap.appendChild(document.createTextNode(label));
    var sel = el('select');
    sel.appendChild(new Option('All', ''));
    Array.from(counts.entries())
      .sort(function (a, b) { return b[1] - a[1] || String(a[0]).localeCompare(String(b[0])); })
      .forEach(function (e) { sel.appendChild(new Option(e[0] + '  (' + e[1] + ')', e[0])); });
    sel.value = filters[key] || '';
    sel.addEventListener('change', function () { filters[key] = sel.value; render(); });
    wrap.appendChild(sel);
    host.appendChild(wrap);
  });
}

/* ---------- ledger view ---------- */

function renderLedger() {
  var rows = sortRecords(activeRecords());
  document.getElementById('count').textContent = rows.length + ' of ' + RECORDS.length;
  var wrap = document.getElementById('table-wrap');
  wrap.innerHTML = '';
  if (!rows.length) {
    wrap.appendChild(el('div', 'empty', RECORDS.length
      ? 'Nothing matches those filters.'
      : 'Ledger is empty. Add rows to data/cancels.csv.'));
    return;
  }
  var table = el('table');
  var thead = el('thead'), htr = el('tr');
  ['', 'ID', 'Denom', 'Office (read)', 'Office', 'County', 'Date', 'Type', 'Strike', 'Flags', 'Location']
    .forEach(function (h) { htr.appendChild(el('th', null, h)); });
  thead.appendChild(htr);
  table.appendChild(thead);
  var tb = el('tbody');
  rows.forEach(function (r) {
    var tr = el('tr');
    var tdT = el('td'); tdT.appendChild(tierBadge(r.tier_eff)); tr.appendChild(tdT);
    tr.appendChild(el('td', 'mono', r.id));
    tr.appendChild(el('td', null, dash(r.denom)));
    tr.appendChild(el('td', 'raw', dash(r.office_text)));
    tr.appendChild(el('td', null, dash(r.office)));
    tr.appendChild(el('td', null, dash(r.county)));
    tr.appendChild(el('td', 'mono', dash(r.date_iso || r.date_text)));
    tr.appendChild(el('td', null, dash(r.cancel_type)));
    tr.appendChild(el('td', 'mono', dash(r.strike)));
    var tdF = el('td');
    r._flags.slice(0, 4).forEach(function (f) { tdF.appendChild(flagChip(r, f)); });
    if (r._flags.length > 4) tdF.appendChild(el('span', 'flag', '+' + (r._flags.length - 4)));
    tr.appendChild(tdF);
    tr.appendChild(el('td', 'mono', dash(r.location)));
    tr.addEventListener('click', function () { openDetail(r); });
    tb.appendChild(tr);
  });
  table.appendChild(tb);
  wrap.appendChild(table);
}

/* ---------- geography view ---------- */

function tally(rows, key) {
  var m = new Map();
  rows.forEach(function (r) {
    var v = String(r[key] || '').trim() || '(unresolved)';
    m.set(v, (m.get(v) || 0) + 1);
  });
  return m;
}

function barList(title, counts, note) {
  var card = el('div', 'card');
  card.appendChild(el('h2', null, title));
  if (note) card.appendChild(el('p', 'note', note));
  var entries = Array.from(counts.entries())
    .sort(function (a, b) { return b[1] - a[1] || String(a[0]).localeCompare(String(b[0])); });
  if (!entries.length) { card.appendChild(el('div', 'muted', 'No data yet.')); return card; }
  var max = entries[0][1];
  entries.forEach(function (e) {
    var row = el('div', 'bar');
    row.appendChild(el('span', 'name', e[0]));
    var track = el('span', 'track'), fill = el('span', 'fill');
    fill.style.width = Math.max(2, Math.round((e[1] / max) * 100)) + '%';
    track.appendChild(fill);
    row.appendChild(track);
    row.appendChild(el('span', 'n', String(e[1])));
    card.appendChild(row);
  });
  return card;
}

function renderGeography() {
  var rows = activeRecords();
  var host = document.getElementById('view-geography');
  host.innerHTML = '';
  var grid = el('div', 'geo');
  grid.appendChild(barList('By historic county', tally(rows, 'county'),
    'The primary physical filing axis. One binder per county, or per county group for the thin ones.'));
  grid.appendChild(barList('By postcode area', tally(rows, 'postcode_area'),
    'The divider label inside each county binder, and segment 3 of the location code.'));
  grid.appendChild(barList('By head post office', tally(rows, 'hpo'),
    'Useful for sanity-checking a county reading against the office.'));
  grid.appendChild(barList('By office', tally(rows, 'office'),
    'Repeats here are duplicates worth grouping on one card.'));
  grid.appendChild(barList('By region', tally(rows, 'region'), null));
  grid.appendChild(barList('By decade', tally(rows, 'decade'), null));
  host.appendChild(grid);
}

/* ---------- triage view ---------- */

function miniTable(rows, cols) {
  var t = el('table');
  var thead = el('thead'), htr = el('tr');
  htr.appendChild(el('th', null, ''));
  cols.forEach(function (c) { htr.appendChild(el('th', null, c[1])); });
  thead.appendChild(htr);
  t.appendChild(thead);
  var tb = el('tbody');
  rows.forEach(function (r) {
    var tr = el('tr');
    var tdT = el('td'); tdT.appendChild(tierBadge(r.tier_eff)); tr.appendChild(tdT);
    cols.forEach(function (c) {
      var k = c[0];
      if (k === '_flags') {
        var td = el('td');
        r._flags.forEach(function (f) { td.appendChild(flagChip(r, f)); });
        tr.appendChild(td);
      } else {
        var cls = /^(id|date_iso|location|strike)$/.test(k) ? 'mono'
                : (k.slice(-5) === '_text' ? 'raw' : null);
        tr.appendChild(el('td', cls, dash(r[k])));
      }
    });
    tr.addEventListener('click', function () { openDetail(r); });
    tb.appendChild(tr);
  });
  t.appendChild(tb);
  return t;
}

function triageGroup(host, title, blurb, rows, cols, emptyMsg) {
  var g = el('div', 'triage-group');
  g.appendChild(el('h2', null, title + ' \u2014 ' + rows.length));
  g.appendChild(el('p', null, blurb));
  g.appendChild(rows.length ? miniTable(rows, cols) : el('div', 'empty', emptyMsg));
  host.appendChild(g);
}

function renderTriage() {
  var rows = activeRecords();
  var host = document.getElementById('view-triage');
  host.innerHTML = '';

  triageGroup(host, 'Flagged significant (tier 2+)',
    'Pull these out of bulk storage into the significant-items card box as SIG-<id>. Photograph before anything else, and do not pencil the item itself. Tier 3: hands off until a second opinion.',
    rows.filter(function (r) { return r.tier_eff >= 2; })
        .sort(function (a, b) { return b.tier_eff - a.tier_eff || String(a.id).localeCompare(String(b.id)); }),
    [['id', 'ID'], ['office', 'Office'], ['date_iso', 'Date'], ['cancel_type', 'Type'], ['_flags', 'Why'], ['location', 'Location']],
    'Nothing flagged yet.');

  triageGroup(host, 'Unresolved',
    'Office, date or county still blank. Back under the loupe on black card with raking light. Leave it blank rather than guessing \u2014 blank is queryable, a wrong guess is not.',
    rows.filter(function (r) { return !r.office || !r.date_iso || !r.county; }),
    [['id', 'ID'], ['office_text', 'Office (read)'], ['date_text', 'Date (read)'], ['legibility', 'Legibility'], ['strike', 'Strike'], ['location', 'Location']],
    'Nothing unresolved.');

  triageGroup(host, 'Significant but unphotographed',
    'Tier 2+ with no image on file. Shoot these before they are handled again, and absolutely before any soaking.',
    rows.filter(function (r) { return r.tier_eff >= 2 && !r.photo; }),
    [['id', 'ID'], ['office', 'Office'], ['date_iso', 'Date'], ['format', 'Format'], ['location', 'Location']],
    'All significant items photographed.');

  triageGroup(host, 'Waiting on a photograph',
    'Flagged verify-on-photo: an open question the image will settle \u2014 a measurement, an inscription, an arrangement, a doubtful reading. Work this list when photographs land, then clear the flag. The open question itself is in notes.',
    rows.filter(function (r) { return r._flags.indexOf('verify-on-photo') !== -1; }),
    [['id', 'ID'], ['office', 'Office'], ['date_iso', 'Date'], ['cancel_type', 'Type'], ['photo', 'Photo'], ['location', 'Location']],
    'Nothing waiting on a photograph.');

  triageGroup(host, 'Soak risk',
    'Cancel types whose strike normally runs off the stamp onto the envelope, recorded as off-paper. Either the format is wrong, or the context is already gone. Check before any further soaking of similar material.',
    rows.filter(function (r) {
      return ['skeleton','tpo','paquebot','fpo-bfpo','instructional','registered'].indexOf(r.cancel_type) !== -1
             && r.format === 'off-paper';
    }),
    [['id', 'ID'], ['cancel_type', 'Type'], ['format', 'Format'], ['office', 'Office'], ['location', 'Location']],
    'No format conflicts.');
}

/* ---------- detail ---------- */

function openDetail(r) {
  var body = document.getElementById('detail-body');
  body.innerHTML = '';
  body.appendChild(el('h2', null, r.id));
  body.appendChild(el('div', 'dsub',
    [r.denom, r.office || r.office_text, r.date_iso || r.date_text].filter(Boolean).join('  \u00b7  ')));

  var tierLine = el('div');
  tierLine.appendChild(tierBadge(r.tier_eff));
  tierLine.appendChild(document.createTextNode(' tier ' + r.tier_eff + ' (' + r._tierSource + ')'));
  body.appendChild(tierLine);

  if (r._flags.length) {
    var s = el('div', 'sect');
    s.appendChild(el('h3', null, 'Flags'));
    var d = el('div');
    r._flags.forEach(function (f) { d.appendChild(flagChip(r, f)); });
    s.appendChild(d);
    body.appendChild(s);
  }

  [['As read', ['office_text', 'date_text', 'time_text']],
   ['Resolved', ['office', 'hpo', 'town', 'county', 'postcode_area', 'region', 'date_iso']],
   ['Stamp', ['denom', 'colour', 'sg', 'format']],
   ['Cancel', ['cancel_type', 'cancel_subtype', 'slogan', 'machine_id', 'diameter_mm']],
   ['Condition', ['strike', 'legibility']],
   ['Housekeeping', ['location', 'entered', 'photo', 'xref', 'notes']]
  ].forEach(function (g) {
    var s = el('div', 'sect');
    s.appendChild(el('h3', null, g[0]));
    var dl = el('dl');
    g[1].forEach(function (k) {
      dl.appendChild(el('dt', null, k));
      dl.appendChild(el('dd', k.slice(-5) === '_text' ? 'raw' : null, dash(r[k])));
    });
    s.appendChild(dl);
    body.appendChild(s);
  });

  if (r.photo) {
    var img = document.createElement('img');
    img.src = r.photo;
    img.alt = r.id;
    img.onerror = function () { img.replaceWith(el('div', 'muted', 'Image not found: ' + r.photo)); };
    body.appendChild(img);
  }

  document.getElementById('detail').classList.remove('hidden');
  document.getElementById('scrim').classList.remove('hidden');
}

function closeDetail() {
  document.getElementById('detail').classList.add('hidden');
  document.getElementById('scrim').classList.add('hidden');
}

/* ---------- stats ---------- */

function renderStats() {
  var host = document.getElementById('stats');
  host.innerHTML = '';
  var offices = new Set(RECORDS.map(function (r) { return r.office; }).filter(Boolean));
  var counties = new Set(RECORDS.map(function (r) { return r.county; }).filter(Boolean));
  var years = RECORDS.map(function (r) { return r.year; }).filter(Boolean);
  var sig = RECORDS.filter(function (r) { return r.tier_eff >= 2; }).length;
  var unres = RECORDS.filter(function (r) { return !r.office || !r.date_iso || !r.county; }).length;
  var span = years.length
    ? Math.min.apply(null, years) + '\u2013' + Math.max.apply(null, years)
    : '\u2014';
  [['Items', RECORDS.length], ['Offices', offices.size], ['Counties', counties.size],
   ['Date span', span], ['Tier 2+', sig], ['Unresolved', unres]].forEach(function (p) {
    var d = el('div', 'stat');
    d.appendChild(el('b', null, String(p[1])));
    d.appendChild(el('span', null, p[0]));
    host.appendChild(d);
  });
}

/* ---------- wiring ---------- */

function render() {
  var views = document.querySelectorAll('.view');
  for (var i = 0; i < views.length; i++) views[i].classList.add('hidden');
  document.getElementById('view-' + view).classList.remove('hidden');
  var btns = document.querySelectorAll('#tabs button');
  for (var j = 0; j < btns.length; j++) btns[j].classList.toggle('active', btns[j].dataset.view === view);
  if (view === 'ledger') renderLedger();
  else if (view === 'geography') renderGeography();
  else renderTriage();
}

function init() {
  var btns = document.querySelectorAll('#tabs button');
  for (var i = 0; i < btns.length; i++) {
    (function (b) { b.addEventListener('click', function () { view = b.dataset.view; render(); }); })(btns[i]);
  }
  document.getElementById('q').addEventListener('input', render);
  document.getElementById('sort').addEventListener('change', render);
  document.getElementById('desc').addEventListener('change', render);
  document.getElementById('reset').addEventListener('click', function () {
    Object.keys(filters).forEach(function (k) { delete filters[k]; });
    document.getElementById('q').value = '';
    buildFacets();
    render();
  });
  document.getElementById('detail-close').addEventListener('click', closeDetail);
  document.getElementById('scrim').addEventListener('click', closeDetail);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeDetail(); });

  fetch(DATA_URL, { cache: 'no-store' })
    .then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.text();
    })
    .then(function (text) {
      RECORDS = toRecords(text).map(enrich);
      document.getElementById('status').textContent =
        RECORDS.length + ' item' + (RECORDS.length === 1 ? '' : 's') + ' loaded from ' + DATA_URL;
      renderStats();
      buildFacets();
      render();
    })
    .catch(function (err) {
      document.getElementById('status').textContent =
        'Could not load ' + DATA_URL + ' \u2014 ' + err.message;
      document.getElementById('table-wrap').appendChild(el('div', 'empty',
        'Could not load the ledger. If you opened this file directly, serve it over HTTP instead: python3 -m http.server 8000'));
    });
}

document.addEventListener('DOMContentLoaded', init);
