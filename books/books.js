/* Jocey's Book Recommendations: renders the page from data.json.
   Weekly updates only change data.json; nothing here needs editing. */
(function () {
  'use strict';

  const LONG_BOOK = 450;  // over this, a book gets the "long" label (matches --gauge-mark in books.css)
  const GAUGE_MAX = 700;  // pages that fill a whole gauge (matches --gauge-max)
  const TIERS = [
    { key: 'top',    label: 'Top picks',          code: 'TP' },
    { key: 'strong', label: 'Strong recommends',  code: 'SR' },
    { key: 'look',   label: 'Worth a look',       code: 'WL' }
  ];
  const pad = n => String(n).padStart(2, '0');

  // Small DOM helper: el('div', {class: 'x'}, 'text' | Node | [children])
  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null) continue;
      if (k === 'class') node.className = v; else node.setAttribute(k, v);
    }
    [].concat(children == null ? [] : children).forEach(c => {
      node.append(c instanceof Node ? c : document.createTextNode(String(c)));
    });
    return node;
  }

  function link(text, href, label) {
    return el('a', { href, target: '_blank', rel: 'noopener noreferrer', 'aria-label': label }, text + ' ↗');
  }

  /* ---------- Recommendations ---------- */
  function renderRecs(recs) {
    const list = document.getElementById('recs-list');
    list.textContent = '';
    let n = 0;
    TIERS.forEach(tier => {
      const books = recs.filter(b => b.tier === tier.key);
      if (!books.length) return;
      n += 1;
      list.append(el('div', { class: 'tier tier-' + tier.key }, [
        el('div', { class: 'tier-head' }, [
          el('span', { class: 'tier-num' }, pad(n) + ' /'),
          el('h2', null, tier.label),
          el('span', { class: 'tier-count' }, books.length + (books.length === 1 ? ' book' : ' books'))
        ]),
        ...books.map((b, i) => bookEntry(b, tier.code + '-' + pad(i + 1)))
      ]));
    });
    requestAnimationFrame(fitDescriptions);
  }

  function gauge(pages) {
    const p = Number(pages) || 0;
    const long = p > LONG_BOOK;
    const width = Math.min(p, GAUGE_MAX) / GAUGE_MAX * 100;
    return el('div', { class: 'gauge', title: p + ' pages' }, [
      el('span', { class: 'gauge-track', 'aria-hidden': 'true' }, [
        el('span', { class: 'gauge-line' + (p > GAUGE_MAX ? ' capped' : ''), style: 'width:' + width.toFixed(1) + '%' }),
        el('span', { class: 'gauge-mark' })
      ]),
      el('span', { class: 'gauge-label' + (long ? ' long' : '') }, p + ' pp' + (long ? ' · long' : ''))
    ]);
  }

  function bookEntry(b, id) {
    const q = encodeURIComponent(b.title + ' ' + b.author);
    const gr = b.goodreads || 'https://www.goodreads.com/search?q=' + q;
    const amz = b.amazon || 'https://www.amazon.com/s?k=' + q + '&i=stripbooks';
    const status = (b.status || '').trim();
    const showStatus = status && status.toLowerCase() !== 'to read';
    const why = el('p', { class: 'book-why' }, b.why);
    const more = el('button', { class: 'more-btn', type: 'button', hidden: '' }, 'More');
    more.addEventListener('click', () => { why.classList.remove('clamped'); more.hidden = true; more.dataset.opened = '1'; });
    return el('article', { class: 'book' }, [
      el('span', { class: 'book-id' }, id),
      el('div', { class: 'book-side' }, [
        showStatus ? el('p', { class: 'book-status' + (status.toLowerCase() === 'reading now' ? ' now' : '') }, status) : null,
        el('h3', { class: 'book-title' }, b.title),
        el('p', { class: 'book-author' }, b.author),
        el('p', { class: 'book-meta' }, [b.genre, b.source].filter(Boolean).join(' · ')),
        gauge(b.pages),
        el('div', { class: 'book-links' }, [
          link('Goodreads', gr, b.title + ' on Goodreads'),
          link('Amazon', amz, b.title + ' on Amazon')
        ])
      ].filter(Boolean)),
      why, more
    ]);
  }

  // On phones, long descriptions fold to four lines with a More button.
  const phone = window.matchMedia('(max-width: 720px)');
  function fitDescriptions() {
    document.querySelectorAll('.book').forEach(book => {
      const why = book.querySelector('.book-why');
      const more = book.querySelector('.more-btn');
      if (!why || !more) return;
      if (!phone.matches) { why.classList.remove('clamped'); more.hidden = true; return; }
      if (more.dataset.opened) return;
      why.classList.add('clamped');
      more.hidden = why.scrollHeight <= why.clientHeight + 2;
      if (more.hidden) why.classList.remove('clamped');
    });
  }
  phone.addEventListener('change', fitDescriptions);

  /* ---------- Removed ---------- */
  function renderRemoved(rows) {
    const body = document.getElementById('removed-body');
    body.textContent = '';
    rows.forEach(r => body.append(el('tr', null, [
      el('td', { class: 'rtitle' }, r.title),
      el('td', { class: 'rreason' }, r.reason),
      el('td', null, r.notes)
    ])));
  }

  /* ---------- Reading history ---------- */
  let historyRows = [];
  let historyGrid = null;
  let activeYear = null;
  let historyInitialized = false;

  function filteredData(year) {
    return historyRows
      .map((h, i) => ({ h, i }))
      .filter(({ h }) => year === 'all' || h.year === year)
      // First cell is "year-position" so sorting it follows the order books were read; only the year is shown.
      .map(({ h, i }) => [h.year + '-' + String(i).padStart(3, '0'), h.title, String(h.rating), h.signal]);
  }

  function renderHistoryGrid(year) {
    if (!window.gridjs) return;
    const data = filteredData(year);
    // Only paginate the all-years view; a single year fits on one page.
    const pagination = (year === 'all') ? { limit: 25 } : false;
    if (!historyGrid) {
      historyGrid = new gridjs.Grid({
        columns: [
          { name: 'Order read', width: '160px', formatter: cell => String(cell).slice(0, 4) },
          { name: 'Title', width: '36%' },
          { name: 'Rating', width: '110px' },
          { name: 'Signal', sort: false }
        ],
        data, sort: true, search: true, pagination,
        language: { pagination: { previous: '← Prev', next: 'Next →', showing: 'Showing', results: () => 'books' } }
      });
      // Show "Order read" as the active sort whenever the table draws with no sort chosen.
      // The rows already come in reading order, so this only lights up the arrow.
      historyGrid.on('ready', showDefaultSort);
      historyGrid.render(document.getElementById('history-grid'));
    } else {
      historyGrid.updateConfig({ data, pagination }).forceRender();
    }
  }

  function showDefaultSort() {
    const box = document.getElementById('history-grid');
    if (box.querySelector('.gridjs-sort-asc, .gridjs-sort-desc')) return;
    const first = box.querySelector('th.gridjs-th button.gridjs-sort');
    if (first) first.click();
  }

  function setActiveYear(year) {
    activeYear = year;
    document.querySelectorAll('.tally-card').forEach(c => {
      const on = c.dataset.year === String(year);
      c.classList.toggle('selected', on);
      c.setAttribute('aria-pressed', on);
    });
    // DNFs and older favorites aren't tied to a year: show them with "Total".
    document.getElementById('side-note').hidden = (year !== 'all');
    renderHistoryGrid(year);
  }

  function renderYearTally() {
    const counts = {}, sums = {};
    let total = 0, sum = 0;
    historyRows.forEach(h => {
      const r = Number(h.rating) || 0;
      counts[h.year] = (counts[h.year] || 0) + 1;
      sums[h.year] = (sums[h.year] || 0) + r;
      total += 1; sum += r;
    });
    const years = Object.keys(counts).map(Number).sort((a, b) => a - b);
    const avg = (s, n) => n ? (s / n).toFixed(1) : '—';
    const tile = (key, count, label, a, extra) => el('button', { type: 'button', class: 'tally-card' + (extra || ''), 'data-year': key }, [
      el('div', { class: 'tally-label' }, label),
      el('div', { class: 'tally-count' }, count),
      el('div', { class: 'tally-avg' }, a + '★ avg')
    ]);
    const container = document.getElementById('year-tally');
    container.textContent = '';
    years.forEach(y => container.append(tile(y, counts[y], y, avg(sums[y], counts[y]))));
    container.append(tile('all', total, 'Total', avg(sum, total), ' total'));
    container.querySelectorAll('.tally-card').forEach(card => {
      card.addEventListener('click', () => {
        const y = card.dataset.year === 'all' ? 'all' : Number(card.dataset.year);
        setActiveYear(activeYear === y ? 'all' : y); // clicking again clears the filter
      });
    });
    return years;
  }

  function initHistoryTab() {
    if (historyInitialized || !historyRows.length) return;
    historyInitialized = true;
    const years = renderYearTally();
    const thisYear = new Date().getFullYear();
    setActiveYear(years.includes(thisYear) ? thisYear : (years.length ? years[years.length - 1] : 'all'));
  }

  function renderTitles(id, items) {
    const box = document.getElementById(id);
    box.textContent = '';
    items.forEach(t => box.append(el('span', null, t)));
  }

  /* ---------- Tabs ---------- */
  function activateTab(tab) {
    document.querySelectorAll('nav.tabs button').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
    document.querySelectorAll('section.view').forEach(s => s.classList.toggle('active', s.id === tab));
    // Grid.js needs a visible container to measure, so render after paint.
    if (tab === 'history') requestAnimationFrame(initHistoryTab);
    if (tab === 'recs') requestAnimationFrame(fitDescriptions);
  }
  document.querySelectorAll('nav.tabs button').forEach(btn => {
    btn.addEventListener('click', () => activateTab(btn.dataset.tab));
  });
  // Link under the recommendations (the only way in on phones, where that tab is hidden).
  document.querySelectorAll('.to-removed').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    activateTab('removed');
    document.querySelector('.tabs-bar').scrollIntoView({ block: 'start' });
  }));

  /* ---------- Load ---------- */
  fetch('data.json', { cache: 'no-cache' })
    .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(data => {
      const recs = data.recommendations || [];
      historyRows = data.history || [];
      const firstYear = historyRows.length ? Math.min(...historyRows.map(h => h.year)) : '';
      const updated = String(data.updated || '').replace(/^([A-Za-z]{3})[a-z]*/, '$1');
      document.getElementById('stats').textContent = [
        recs.length + ' picks',
        historyRows.length + ' read since ' + firstYear,
        updated ? 'rev. ' + updated : ''
      ].filter(Boolean).join('  ·  ');
      renderRecs(recs);
      renderRemoved(data.removed || []);
      renderTitles('dnf-list', data.dnf || []);
      renderTitles('fav-list', data.olderFavorites || []);
      // Pre-render history so switching tabs feels instant.
      requestAnimationFrame(() => requestAnimationFrame(initHistoryTab));
    })
    .catch(() => {
      document.getElementById('status').textContent =
        "Couldn't load the book list. If you opened this file directly, serve the folder instead (see README).";
    });
})();
