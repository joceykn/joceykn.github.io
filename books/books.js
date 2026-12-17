/* Jocey's Book Recommendations — renders the page from data.json.
   Weekly updates only change data.json; nothing here needs editing. */
(function () {
  'use strict';

  const LONG_BOOK = 450; // page counts above this get the "long" badge
  const TIERS = [
    { key: 'top',    label: 'Top Pick' },
    { key: 'strong', label: 'Strong Recommend' },
    { key: 'look',   label: 'Worth a Look' }
  ];
  const ICONS = {
    gr:  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.346.026c.422-.083.859.037 1.179.325.346.284.55.705.557 1.153-.023.457-.247.88-.612 1.156l-2.182 1.748a.601.601 0 0 0-.255.43.52.52 0 0 0 .11.424 5.886 5.886 0 0 1 .832 6.58c-1.394 2.79-4.503 3.99-7.501 2.927a.792.792 0 0 0-.499-.01c-.224.07-.303.18-.453.383l-.014.02-.941 1.254s-.792.985.457.935c3.027-.119 3.817-.119 5.439-.01 2.641.18 3.806 1.903 3.806 3.275 0 1.623-1.036 3.383-3.809 3.383a117.46 117.46 0 0 0-5.517-.03c-.31.005-.597.013-.835.02-.228.006-.41.011-.52.011-.712 0-1.648-.186-1.66-1.068-.008-.729.624-1.12 1.11-1.172.43-.045.815.007 1.24.064.252.034.518.07.815.088.185.011.366.025.552.038.53.038 1.102.08 1.926.087.427.005.759.01 1.025.015.695.012.941.016 1.28-.015 1.248-.112 1.832-.61 1.832-1.376 0-.805-.584-1.264-1.698-1.414-1.564-.213-2.33-.163-3.72-.074a87.66 87.66 0 0 1-1.669.095c-.608.029-2.449.026-2.682-1.492-.053-.416-.073-1.116.807-2.325l.75-1.003c.36-.49.582-.898.053-1.559 0 0-.39-.468-.52-.638-1.215-1.587-1.512-4.08-.448-6.114 1.577-3.011 5.4-4.26 8.37-2.581.253.143.438.203.655.163.201-.032.27-.167.363-.344.02-.04.042-.082.067-.126.004-.01.241-.465.535-1.028l.734-1.41a1.493 1.493 0 0 1 1.041-.785ZM9.193 13.243c1.854.903 3.912.208 5.254-2.47 1.352-2.699.827-5.11-1.041-6.023C10.918 3.537 8.81 5.831 8.017 7.41c-1.355 2.698-.717 4.886 1.147 5.818Z"/></svg>',
    amz: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M.045 18.02c.072-.116.187-.124.348-.022 3.636 2.11 7.594 3.166 11.87 3.166 2.852 0 5.668-.533 8.447-1.595l.315-.14c.138-.06.234-.1.293-.13.226-.088.39-.046.525.13.12.174.09.336-.12.48-.256.19-.6.41-1.006.654-1.244.743-2.64 1.316-4.185 1.726a17.617 17.617 0 01-10.951-.577 17.88 17.88 0 01-5.43-3.35c-.1-.074-.151-.15-.151-.22 0-.047.021-.09.051-.13zm6.565-6.218c0-1.005.247-1.863.743-2.577.495-.71 1.17-1.25 2.04-1.615.796-.335 1.756-.575 2.912-.72.39-.046 1.033-.103 1.92-.174v-.37c0-.93-.105-1.558-.3-1.875-.302-.43-.78-.65-1.44-.65h-.182c-.48.046-.896.196-1.246.46-.35.27-.575.63-.675 1.096-.06.3-.206.465-.435.51l-2.52-.315c-.248-.06-.372-.18-.372-.39 0-.046.007-.09.022-.15.247-1.29.855-2.25 1.82-2.88.976-.616 2.1-.975 3.39-1.05h.54c1.65 0 2.957.434 3.888 1.29.135.15.27.3.405.48.12.165.224.314.283.45.075.134.15.33.195.57.06.254.105.42.135.51.03.104.062.3.076.615.01.313.02.493.02.553v5.28c0 .376.06.72.165 1.036.105.313.21.54.315.674l.51.674c.09.136.136.256.136.36 0 .12-.06.226-.18.314-1.2 1.05-1.86 1.62-1.963 1.71-.165.135-.375.15-.63.045a6.062 6.062 0 01-.526-.496l-.31-.347a9.391 9.391 0 01-.317-.42l-.3-.435c-.81.886-1.603 1.44-2.4 1.665-.494.15-1.093.227-1.83.227-1.11 0-2.04-.343-2.76-1.034-.72-.69-1.08-1.665-1.08-2.94l-.05-.076zm3.753-.438c0 .566.14 1.02.425 1.364.285.34.675.512 1.155.512.045 0 .106-.007.195-.02.09-.016.134-.023.166-.023.614-.16 1.08-.553 1.424-1.178.165-.28.285-.58.36-.91.09-.32.12-.59.135-.8.015-.195.015-.54.015-1.005v-.54c-.84 0-1.484.06-1.92.18-1.275.36-1.92 1.17-1.92 2.43l-.035-.02zm9.162 7.027c.03-.06.075-.11.132-.17.362-.243.714-.41 1.05-.5a8.094 8.094 0 011.612-.24c.14-.012.28 0 .41.03.65.06 1.05.168 1.172.33.063.09.099.228.099.39v.15c0 .51-.149 1.11-.424 1.8-.278.69-.664 1.248-1.156 1.68-.073.06-.14.09-.197.09-.03 0-.06 0-.09-.012-.09-.044-.107-.12-.064-.24.54-1.26.806-2.143.806-2.64 0-.15-.03-.27-.087-.344-.145-.166-.55-.257-1.224-.257-.243 0-.533.016-.87.046-.363.045-.7.09-1 .135-.09 0-.148-.014-.18-.044-.03-.03-.036-.047-.02-.077 0-.017.006-.03.02-.063v-.06z"/></svg>'
  };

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

  function iconLink(kind, href, label) {
    const a = el('a', { class: kind, href, target: '_blank', rel: 'noopener noreferrer',
      title: kind === 'gr' ? 'Goodreads' : 'Amazon', 'aria-label': label });
    a.innerHTML = ICONS[kind]; // fixed SVG markup above, never data
    return a;
  }

  /* ---------- Recommendations ---------- */
  function renderRecs(recs) {
    const section = document.getElementById('recs-list');
    section.textContent = '';
    TIERS.forEach(tier => {
      const books = recs.filter(b => b.tier === tier.key);
      if (!books.length) return;
      const grid = el('div', { class: 'card-grid' }, books.map(bookCard));
      section.append(el('div', { class: 'tier-block tier-' + tier.key }, [
        el('div', { class: 'tier-heading' }, [tier.label + ' ', el('span', { class: 'tier-count' }, '(' + books.length + ')')]),
        grid
      ]));
    });
  }

  function bookCard(b) {
    const q = encodeURIComponent(b.title + ' ' + b.author);
    const gr = b.goodreads || 'https://www.goodreads.com/search?q=' + q;
    const amz = b.amazon || 'https://www.amazon.com/s?k=' + q + '&i=stripbooks';
    const long = Number(b.pages) > LONG_BOOK;
    return el('div', { class: 'card' }, [
      el('div', { class: 'card-title' }, b.title),
      el('div', { class: 'card-author' }, [
        el('span', null, b.author),
        el('span', { class: 'card-links' }, [
          iconLink('gr', gr, b.title + ' on Goodreads'),
          iconLink('amz', amz, b.title + ' on Amazon')
        ])
      ]),
      el('div', { class: 'card-genre' }, b.genre),
      el('p', { class: 'card-why' }, b.why),
      el('div', { class: 'card-footer' }, [
        el('span', { class: 'badge source' }, b.source),
        el('span', { class: 'badge status' }, b.status),
        el('span', { class: 'badge pages' + (long ? ' long' : '') }, b.pages + ' pages')
      ])
    ]);
  }

  /* ---------- Removed ---------- */
  function renderRemoved(rows) {
    const body = document.getElementById('removed-body');
    body.textContent = '';
    rows.forEach(r => body.append(el('tr', null, [
      el('td', { class: 'rtitle' }, r.title), el('td', null, r.reason), el('td', null, r.notes)
    ])));
  }

  /* ---------- Reading history ---------- */
  let historyRows = [];
  let historyGrid = null;
  let activeYear = null;
  let historyInitialized = false;

  function filteredData(year) {
    return historyRows
      .filter(h => year === 'all' || h.year === year)
      .map(h => [h.year, h.title, String(h.rating), h.signal]);
  }

  function renderHistoryGrid(year) {
    if (!window.gridjs) return;
    const data = filteredData(year);
    // Only paginate the all-years view; a single year fits on one page.
    const pagination = (year === 'all') ? { limit: 15 } : false;
    if (!historyGrid) {
      historyGrid = new gridjs.Grid({
        columns: ['Year', 'Title', 'Rating', 'Signal'],
        data, sort: true, search: true, pagination,
        style: { table: { fontSize: '13.5px' } }
      });
      historyGrid.render(document.getElementById('history-grid'));
    } else {
      historyGrid.updateConfig({ data, pagination }).forceRender();
    }
  }

  function setActiveYear(year) {
    activeYear = year;
    document.querySelectorAll('.tally-card').forEach(c => {
      c.classList.toggle('selected', c.dataset.year === String(year));
    });
    // DNFs and older favorites aren't tied to a year: show them with "Total".
    document.getElementById('side-note').style.display = (year === 'all') ? 'grid' : 'none';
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
    const tile = (key, count, label, a, extra) => el('div', { class: 'tally-card' + (extra || ''), 'data-year': key }, [
      el('div', { class: 'tally-count' }, count),
      el('div', { class: 'tally-label' }, label),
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

  function renderChips(id, items, cls) {
    const box = document.getElementById(id);
    box.textContent = '';
    items.forEach(t => box.append(el('span', { class: 'chip ' + cls }, t)));
  }

  /* ---------- Tabs ---------- */
  function activateTab(tab) {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
    document.querySelectorAll('section').forEach(s => s.classList.toggle('active', s.id === tab));
    // Grid.js needs a visible container to measure, so render after paint.
    if (tab === 'history') requestAnimationFrame(initHistoryTab);
  }
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => activateTab(btn.dataset.tab));
  });
  // Link under the recommendations (the only way in on phones, where that tab is hidden).
  document.querySelectorAll('.to-removed').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    activateTab('removed');
    document.querySelector('nav.tabs').scrollIntoView({ block: 'start' });
  }));

  /* ---------- Load ---------- */
  fetch('data.json', { cache: 'no-cache' })
    .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(data => {
      const recs = data.recommendations || [];
      historyRows = data.history || [];
      document.getElementById('meta-recs').textContent = recs.length + ' recommendations';
      const firstYear = historyRows.length ? Math.min(...historyRows.map(h => h.year)) : '';
      document.getElementById('meta-read').textContent = historyRows.length + ' books read since ' + firstYear;
      document.getElementById('meta-updated').textContent = 'Last updated: ' + (data.updated || '');
      renderRecs(recs);
      renderRemoved(data.removed || []);
      renderChips('dnf-list', data.dnf || [], 'chip-dnf');
      renderChips('fav-list', data.olderFavorites || [], 'chip-fav');
      // Pre-render history so switching tabs feels instant.
      requestAnimationFrame(() => requestAnimationFrame(initHistoryTab));
    })
    .catch(() => {
      document.getElementById('status').textContent =
        "Couldn't load the book list. If you opened this file directly, serve the folder instead (see README).";
    });
})();
