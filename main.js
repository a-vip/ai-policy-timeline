// Register ScrollTrigger if available
if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// ── State ──
let allEvents = [];
let filteredEvents = [];
let currentView = 'timeline'; // 'timeline' | 'macro' | 'table'
let currentStatusFilter = 'all';
let currentRegionFilter = 'all';
let currentEraFilter = 'all';
let currentSearchQuery = '';
let tableSortField = 'sortYear';
let tableSortAsc = true;
let isSnapshotMode = false;

// ── Helpers ──

function escapeHTML(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/** Extract YouTube video ID from various URL formats */
function getYouTubeId(url) {
  if (!url) return null;
  const patterns = [
    /(?:youtube\.com\/watch\?v=)([a-zA-Z0-9_-]{11})/,
    /(?:youtu\.be\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/,
  ];
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) return match[1];
  }
  return null;
}

/** Map bindingStatus to CSS class */
function getBindingBadgeClass(bindingStatus) {
  switch (bindingStatus) {
    case 'Binding Hard Law':
      return 'hard-law';
    case 'Military Policy & IHL':
      return 'military-ihl';
    case 'Soft Law & Standards':
      return 'soft-law';
    case 'National Strategy':
      return 'national-strategy';
    case 'Summit & Conference':
      return 'summit-conf';
    default:
      return 'foundational';
  }
}

/** Extract clean domain fallback if authority is not set */
function getAuthorityFallback(url) {
  try {
    const u = new URL(url);
    return u.hostname.replace(/^www\./, '');
  } catch {
    return 'Official Source';
  }
}

/** Slugify era string for anchor IDs */
function getEraId(era) {
  return 'era-' + String(era || 'general').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

/** Build the upgraded high-authority sources HTML block for a single event */
function buildSourcesHTML(sources) {
  if (!sources || sources.length === 0) return '';

  const links = sources.filter(s => s.type === 'link');
  const images = sources.filter(s => s.type === 'image');
  const videos = sources.filter(s => s.type === 'video');

  let html = `
    <div class="sources-section">
      <div class="sources-label">
        <span class="sources-label-left">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
            <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
          </svg>
          Official Sources &amp; Primary Texts (${links.length})
        </span>
      </div>`;

  if (links.length > 0) {
    html += '<div class="sources-links">';
    for (const link of links) {
      const authority = link.authority || getAuthorityFallback(link.url);
      const badge = link.badge || 'Primary Reference';
      html += `
        <a href="${escapeHTML(link.url)}" target="_blank" rel="noopener noreferrer" class="source-link-card">
          <div class="source-link-main">
            <svg class="source-link-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
              <polyline points="15 3 21 3 21 9"/>
              <line x1="10" y1="14" x2="21" y2="3"/>
            </svg>
            <div class="source-link-text">
              <span class="source-link-title">${escapeHTML(link.label)}</span>
              <span class="source-link-authority">${escapeHTML(authority)}</span>
            </div>
          </div>
          <span class="source-badge-pill">${escapeHTML(badge)}</span>
        </a>`;
    }
    html += '</div>';
  }

  if (images.length > 0 || videos.length > 0) {
    html += '<div class="sources-media">';

    for (const img of images) {
      html += `
        <div class="source-image-thumb" data-lightbox="image" data-src="${escapeHTML(img.url)}" data-caption="${escapeHTML(img.label || '')}${img.credit ? ' — ' + escapeHTML(img.credit) : ''}">
          <img src="${escapeHTML(img.url)}" alt="${escapeHTML(img.label || '')}" loading="lazy"/>
          <div class="thumb-overlay">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="15 3 21 3 21 9"/>
              <line x1="14" y1="10" x2="21" y2="3"/>
              <path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5"/>
            </svg>
          </div>
        </div>`;
    }

    for (const vid of videos) {
      const ytId = getYouTubeId(vid.url);
      const thumbUrl = ytId
        ? `https://img.youtube.com/vi/${ytId}/mqdefault.jpg`
        : '';
      const embedUrl = ytId
        ? `https://www.youtube-nocookie.com/embed/${ytId}?autoplay=1&rel=0`
        : vid.url;

      html += `
        <div class="source-video-thumb" data-lightbox="video" data-embed="${escapeHTML(embedUrl)}" data-caption="${escapeHTML(vid.label || '')}">
          ${thumbUrl ? `<img src="${escapeHTML(thumbUrl)}" alt="${escapeHTML(vid.label || '')}" loading="lazy"/>` : ''}
          <div class="video-play-btn">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z"/>
            </svg>
          </div>
          <div class="source-video-label">${escapeHTML(vid.label || '')}</div>
        </div>`;
    }

    html += '</div>';
  }

  html += '</div>';
  return html;
}

// ── Parent Iframe Height Sync (Fixes WordPress 100vh Iframe Trap) ──
function notifyParentHeight() {
  try {
    if (window.parent && window.parent !== window) {
      const appContainer = document.querySelector('.app-container');
      const h = appContainer
        ? Math.ceil(appContainer.getBoundingClientRect().height)
        : Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);
      window.parent.postMessage(
        {
          source: 'ai-policy-timeline',
          type: 'resize',
          height: h
        },
        '*'
      );
    }
  } catch {
    // Ignore cross-origin frame errors
  }
}

// ── Lightbox ──
function setupLightbox() {
  const overlay = document.getElementById('lightbox');
  const body = document.getElementById('lightbox-body');
  const closeBtn = document.getElementById('lightbox-close');

  function openLightbox(type, src, caption) {
    body.innerHTML = '';
    if (type === 'image') {
      body.innerHTML = `
        <img src="${escapeHTML(src)}" alt="${escapeHTML(caption || '')}"/>
        ${caption ? `<div class="lightbox-caption">${escapeHTML(caption)}</div>` : ''}`;
    } else if (type === 'video') {
      body.innerHTML = `
        <iframe src="${escapeHTML(src)}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>
        ${caption ? `<div class="lightbox-caption">${escapeHTML(caption)}</div>` : ''}`;
    }
    overlay.classList.add('open');
  }

  function closeLightbox() {
    overlay.classList.remove('open');
    setTimeout(() => { body.innerHTML = ''; }, 300);
  }

  closeBtn.addEventListener('click', closeLightbox);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('open')) closeLightbox();
  });

  document.addEventListener('click', (e) => {
    const imageThumb = e.target.closest('[data-lightbox="image"]');
    if (imageThumb) {
      openLightbox('image', imageThumb.dataset.src, imageThumb.dataset.caption);
      return;
    }
    const videoThumb = e.target.closest('[data-lightbox="video"]');
    if (videoThumb) {
      openLightbox('video', videoThumb.dataset.embed, videoThumb.dataset.caption);
    }
  });
}

// ── Update KPI Stats ──
function updateKPIStats(events) {
  const totalEl = document.getElementById('stat-total');
  const hardLawEl = document.getElementById('stat-hard-law');
  const militaryEl = document.getElementById('stat-military');
  const sourcesEl = document.getElementById('stat-sources');

  const hardLawCount = events.filter(e => e.bindingStatus === 'Binding Hard Law').length;
  const militaryCount = events.filter(e => e.bindingStatus === 'Military Policy & IHL' || e.category === 'Military Policy').length;
  const totalSources = events.reduce((acc, e) => acc + (e.sources ? e.sources.length : 0), 0);

  if (totalEl) totalEl.textContent = events.length;
  if (hardLawEl) hardLawEl.textContent = hardLawCount;
  if (militaryEl) militaryEl.textContent = militaryCount;
  if (sourcesEl) sourcesEl.textContent = totalSources;
}

// ── Filter Logic ──
function applyFilters() {
  const q = currentSearchQuery.trim().toLowerCase();

  filteredEvents = allEvents.filter(event => {
    if (currentStatusFilter !== 'all' && event.bindingStatus !== currentStatusFilter) {
      return false;
    }
    if (currentRegionFilter !== 'all' && event.region !== currentRegionFilter) {
      return false;
    }
    if (currentEraFilter !== 'all' && event.era !== currentEraFilter) {
      return false;
    }
    if (q) {
      const searchable = [
        event.year,
        event.title,
        event.description,
        event.category,
        event.jurisdiction,
        event.bindingStatus,
        event.era,
        ...(event.sources || []).map(s => `${s.label || ''} ${s.authority || ''}`)
      ]
        .join(' ')
        .toLowerCase();
      if (!searchable.includes(q)) return false;
    }
    return true;
  });

  const counterEl = document.getElementById('results-counter');
  if (counterEl) {
    counterEl.textContent = `Showing ${filteredEvents.length} of ${allEvents.length} milestones`;
  }

  const emptyEl = document.getElementById('empty-state');
  if (emptyEl) {
    emptyEl.style.display = filteredEvents.length === 0 ? 'block' : 'none';
  }

  renderActiveView();
}

// ── Render Views ──
function renderActiveView() {
  const timelineSec = document.getElementById('timeline-view-section');
  const macroSec = document.getElementById('macro-view-section');
  const tableSec = document.getElementById('table-view-section');
  const eraJumpBar = document.getElementById('era-jump-bar');

  if (filteredEvents.length === 0) {
    timelineSec.style.display = 'none';
    macroSec.style.display = 'none';
    tableSec.style.display = 'none';
    notifyParentHeight();
    return;
  }

  if (currentView === 'timeline') {
    timelineSec.style.display = 'block';
    macroSec.style.display = 'none';
    tableSec.style.display = 'none';
    if (eraJumpBar) eraJumpBar.style.display = 'flex';
    renderTimelineView(filteredEvents);
  } else if (currentView === 'macro') {
    timelineSec.style.display = 'none';
    macroSec.style.display = 'block';
    tableSec.style.display = 'none';
    if (eraJumpBar) eraJumpBar.style.display = 'flex';
    renderMacroView(filteredEvents);
  } else if (currentView === 'table') {
    timelineSec.style.display = 'none';
    macroSec.style.display = 'none';
    tableSec.style.display = 'block';
    if (eraJumpBar) eraJumpBar.style.display = 'none';
    renderTableView(filteredEvents);
  }

  setTimeout(notifyParentHeight, 100);
}

/** VIEW 1: Interactive Vertical Timeline */
function renderTimelineView(events) {
  const wrapper = document.getElementById('events-wrapper');
  wrapper.innerHTML = '';

  let lastEra = null;

  events.forEach((event, index) => {
    // Insert Era Divider when entering a new era
    if (event.era && event.era !== lastEra) {
      lastEra = event.era;
      const eraCount = events.filter(e => e.era === lastEra).length;
      const divider = document.createElement('div');
      divider.className = 'era-divider';
      divider.id = getEraId(lastEra);
      divider.innerHTML = `
        <div class="era-divider-pill">
          <span>${escapeHTML(lastEra)}</span>
          <span class="era-divider-count">${eraCount} milestones</span>
        </div>
      `;
      wrapper.appendChild(divider);
    }

    const isEven = index % 2 === 0;
    const sideClass = isEven ? 'left' : 'right';

    const row = document.createElement('div');
    row.className = `event-row ${sideClass}`;

    const sourcesHTML = buildSourcesHTML(event.sources);
    const badgeClass = getBindingBadgeClass(event.bindingStatus);

    row.innerHTML = `
      <div class="event-node ${isSnapshotMode ? 'active' : ''}"></div>
      <div class="event-card ${isSnapshotMode ? '' : 'gsap-init-hidden'}">
        <div class="event-top-meta">
          <div class="event-header">
            <div class="event-year">${escapeHTML(event.year)}</div>
            <div class="event-jurisdiction-wrap">
              ${event.flag ? `<span class="event-flag"><span class="fi fi-${escapeHTML(event.flag)}"></span></span>` : ''}
              <span>${escapeHTML(event.jurisdiction || '')}</span>
            </div>
          </div>
          <div class="event-badges-right">
            ${event.bindingStatus ? `<span class="binding-badge ${badgeClass}">${escapeHTML(event.bindingStatus)}</span>` : ''}
            <span class="event-category">${escapeHTML(event.category)}</span>
          </div>
        </div>
        <h2 class="event-title">${escapeHTML(event.title)}</h2>
        <p class="event-description">${escapeHTML(event.description)}</p>
        ${sourcesHTML}
      </div>
    `;
    wrapper.appendChild(row);
  });

  setupGSAPAnimations();
}

/** VIEW 2: Macro / Era Matrix View */
function renderMacroView(events) {
  const wrapper = document.getElementById('macro-wrapper');
  wrapper.innerHTML = '';

  const eras = [];
  const eraMap = new Map();

  for (const ev of events) {
    const eraName = ev.era || 'General Timeline';
    if (!eraMap.has(eraName)) {
      eraMap.set(eraName, []);
      eras.push(eraName);
    }
    eraMap.get(eraName).push(ev);
  }

  for (const eraName of eras) {
    const eraEvents = eraMap.get(eraName);
    const block = document.createElement('div');
    block.className = 'macro-era-block';
    block.id = getEraId(eraName);

    let cardsHTML = '';
    for (const ev of eraEvents) {
      const badgeClass = getBindingBadgeClass(ev.bindingStatus);
      const links = (ev.sources || []).filter(s => s.type === 'link');
      const linksHTML = links
        .map(
          l =>
            `<a href="${escapeHTML(l.url)}" target="_blank" rel="noopener noreferrer" class="macro-source-pill" title="${escapeHTML(l.authority || '')}">↗ ${escapeHTML(l.label)}</a>`
        )
        .join('');

      cardsHTML += `
        <div class="macro-card">
          <div>
            <div class="event-top-meta" style="margin-bottom: 8px;">
              <div class="event-header">
                <span class="event-year" style="font-size: 0.82rem; padding: 3px 10px;">${escapeHTML(ev.year)}</span>
                <span class="event-jurisdiction-wrap" style="font-size: 0.72rem;">
                  ${ev.flag ? `<span class="event-flag"><span class="fi fi-${escapeHTML(ev.flag)}"></span></span>` : ''}
                  <span>${escapeHTML(ev.jurisdiction || '')}</span>
                </span>
              </div>
              <span class="binding-badge ${badgeClass}">${escapeHTML(ev.bindingStatus || ev.category)}</span>
            </div>
            <h3 class="macro-card-title">${escapeHTML(ev.title)}</h3>
            <p class="macro-card-desc">${escapeHTML(ev.description)}</p>
          </div>
          <div class="macro-card-sources">${linksHTML}</div>
        </div>
      `;
    }

    block.innerHTML = `
      <div class="macro-era-header">
        <h2 class="macro-era-title">⏳ ${escapeHTML(eraName)}</h2>
        <span class="era-divider-count">${eraEvents.length} milestones</span>
      </div>
      <div class="macro-grid">${cardsHTML}</div>
    `;
    wrapper.appendChild(block);
  }
}

/** VIEW 3: Research Table View */
function renderTableView(events) {
  const tbody = document.getElementById('table-body');
  tbody.innerHTML = '';

  const sorted = [...events].sort((a, b) => {
    const valA = a[tableSortField] ?? '';
    const valB = b[tableSortField] ?? '';
    if (typeof valA === 'number' && typeof valB === 'number') {
      return tableSortAsc ? valA - valB : valB - valA;
    }
    return tableSortAsc
      ? String(valA).localeCompare(String(valB))
      : String(valB).localeCompare(String(valA));
  });

  for (const ev of sorted) {
    const tr = document.createElement('tr');
    const badgeClass = getBindingBadgeClass(ev.bindingStatus);
    const links = (ev.sources || []).filter(s => s.type === 'link');

    const sourcesHTML = links
      .map(
        l => `
        <a href="${escapeHTML(l.url)}" target="_blank" rel="noopener noreferrer" class="table-source-link">
          <span>↗ ${escapeHTML(l.label)}</span>
        </a>`
      )
      .join('');

    tr.innerHTML = `
      <td class="table-year">${escapeHTML(ev.year)}</td>
      <td>
        <div class="table-title">${escapeHTML(ev.title)}</div>
        <div style="font-size: 0.82rem; color: #94a3b8; max-width: 540px;">${escapeHTML(ev.description)}</div>
      </td>
      <td style="white-space: nowrap;">
        <div class="event-jurisdiction-wrap">
          ${ev.flag ? `<span class="event-flag"><span class="fi fi-${escapeHTML(ev.flag)}"></span></span>` : ''}
          <span>${escapeHTML(ev.jurisdiction || '')}</span>
        </div>
      </td>
      <td><span class="binding-badge ${badgeClass}">${escapeHTML(ev.bindingStatus || '')}</span></td>
      <td><span class="event-category">${escapeHTML(ev.category)}</span></td>
      <td><div class="table-sources-list">${sourcesHTML}</div></td>
    `;
    tbody.appendChild(tr);
  }
}

// ── GSAP ScrollTrigger Animations ──
function setupGSAPAnimations() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  ScrollTrigger.getAll().forEach(t => t.kill());

  if (isSnapshotMode) {
    const progressEl = document.getElementById('timeline-progress');
    if (progressEl) progressEl.style.height = '100%';
    document.querySelectorAll('.event-card').forEach(c => {
      c.classList.remove('gsap-init-hidden');
      c.style.opacity = '1';
      c.style.transform = 'none';
    });
    document.querySelectorAll('.event-node').forEach(n => n.classList.add('active'));
    return;
  }

  // 1. Animate the center glowing line progress
  gsap.fromTo(
    '#timeline-progress',
    { height: '0%' },
    {
      height: '100%',
      ease: 'none',
      scrollTrigger: {
        trigger: '.timeline-section',
        start: 'top 55%',
        end: 'bottom 85%',
        scrub: true
      }
    }
  );

  // 2. Animate each event card as soon as it enters the bottom of the viewport (top 95%),
  //    and light up the center node when the glowing progress line reaches it (top 55%)
  const rows = document.querySelectorAll('.event-row');

  rows.forEach((row) => {
    const card = row.querySelector('.event-card');
    const node = row.querySelector('.event-node');

    ScrollTrigger.create({
      trigger: row,
      start: 'top 95%',
      onEnter: () => {
        card.classList.remove('gsap-init-hidden');
        gsap.to(card, {
          x: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power3.out',
          overwrite: 'auto'
        });
      }
    });

    ScrollTrigger.create({
      trigger: row,
      start: 'top 55%',
      onEnter: () => {
        node.classList.add('active');
      },
      onLeaveBack: () => {
        if (!isSnapshotMode) {
          node.classList.remove('active');
        }
      }
    });
  });

  ScrollTrigger.refresh();
}

// ── Snapshot / Full-Page Screenshot Mode ──
function toggleSnapshotMode(forceState) {
  isSnapshotMode = typeof forceState === 'boolean' ? forceState : !isSnapshotMode;
  document.body.classList.toggle('snapshot-mode', isSnapshotMode);

  const btn = document.getElementById('toggle-snapshot-btn');
  const label = document.getElementById('snapshot-btn-label');
  const breakoutBtn = document.getElementById('snapshot-breakout-btn');

  if (btn) btn.classList.toggle('active', isSnapshotMode);
  if (label) {
    label.textContent = isSnapshotMode ? 'Exit Screenshot Mode' : 'Full-Page Screenshot Mode';
  }
  if (breakoutBtn) {
    const inIframe = window.self !== window.top;
    breakoutBtn.style.display = (isSnapshotMode && inIframe) ? 'inline-flex' : 'none';
    breakoutBtn.href = window.location.origin + window.location.pathname + '?snapshot=1';
  }

  if (currentView === 'timeline') {
    setupGSAPAnimations();
  }
  setTimeout(notifyParentHeight, 100);
}

// ── Data Extraction & Exports (Excel .XLS, .CSV, .JSON, Print PDF) ──
function exportDataset(format) {
  const dataToExport = filteredEvents.length > 0 ? filteredEvents : allEvents;
  const dateStamp = new Date().toISOString().slice(0, 10);

  if (format === 'print') {
    toggleSnapshotMode(true);
    setTimeout(() => window.print(), 250);
    return;
  }

  if (format === 'json') {
    const blob = new Blob([JSON.stringify(dataToExport, null, 2)], { type: 'application/json;charset=utf-8;' });
    triggerDownload(blob, `avi-perera-ai-policy-timeline-${dateStamp}.json`);
    return;
  }

  if (format === 'csv') {
    const headers = [
      'ID',
      'Date / Year',
      'Historical Era',
      'Milestone / Instrument Title',
      'Jurisdiction',
      'Region',
      'Legal Force / Binding Status',
      'Category',
      'Description',
      'Official Primary Sources'
    ];

    const escapeCSV = (val) => {
      const s = String(val ?? '').replace(/"/g, '""');
      return `"${s}"`;
    };

    const rows = dataToExport.map(ev => {
      const links = (ev.sources || [])
        .filter(s => s.type === 'link')
        .map(s => `${s.label} (${s.authority || 'Official'}): ${s.url}`)
        .join(' | ');

      return [
        ev.id,
        ev.year,
        ev.era || '',
        ev.title,
        ev.jurisdiction || '',
        ev.region || '',
        ev.bindingStatus || '',
        ev.category || '',
        ev.description || '',
        links
      ]
        .map(escapeCSV)
        .join(',');
    });

    // Include UTF-8 BOM (\uFEFF) so Microsoft Excel opens UTF-8 characters properly
    const csvContent = '\uFEFF' + [headers.map(escapeCSV).join(','), ...rows].join('\r\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    triggerDownload(blob, `avi-perera-ai-policy-timeline-${dateStamp}.csv`);
    return;
  }

  if (format === 'xls') {
    // Rich Excel XML / HTML Workbook that opens natively in Excel with formatting and clickable links
    let tableRows = '';
    for (const ev of dataToExport) {
      const linksHTML = (ev.sources || [])
        .filter(s => s.type === 'link')
        .map(s => `<a href="${escapeHTML(s.url)}">${escapeHTML(s.label)} (${escapeHTML(s.authority || 'Source')})</a>`)
        .join('<br style="mso-data-placement:same-cell;"/>');

      tableRows += `
        <tr>
          <td style="text-align:center; font-weight:bold;">${escapeHTML(ev.year)}</td>
          <td>${escapeHTML(ev.era || '')}</td>
          <td style="font-weight:bold;">${escapeHTML(ev.title)}</td>
          <td>${escapeHTML(ev.jurisdiction || '')}</td>
          <td>${escapeHTML(ev.region || '')}</td>
          <td style="font-weight:bold;">${escapeHTML(ev.bindingStatus || '')}</td>
          <td>${escapeHTML(ev.category || '')}</td>
          <td>${escapeHTML(ev.description || '')}</td>
          <td>${linksHTML}</td>
        </tr>`;
    }

    const excelHTML = `
      <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
      <head>
        <meta charset="UTF-8">
        <!--[if gte mso 9]>
        <xml>
          <x:ExcelWorkbook>
            <x:ExcelWorksheets>
              <x:ExcelWorksheet>
                <x:Name>AI Policy Timeline</x:Name>
                <x:WorksheetOptions><x:DisplayGridlines/></x:WorksheetOptions>
              </x:ExcelWorksheet>
            </x:ExcelWorksheets>
          </x:ExcelWorkbook>
        </xml>
        <![endif]-->
        <style>
          table { border-collapse: collapse; font-family: Arial, sans-serif; font-size: 10pt; }
          th { background-color: #0f172a; color: #38bdf8; font-weight: bold; border: 1px solid #334155; padding: 8px; }
          td { border: 1px solid #cbd5e1; padding: 6px; vertical-align: top; }
        </style>
      </head>
      <body>
        <table>
          <thead>
            <tr>
              <th>Date / Year</th>
              <th>Historical Era</th>
              <th>Instrument / Milestone</th>
              <th>Jurisdiction</th>
              <th>Region</th>
              <th>Legal Force</th>
              <th>Category</th>
              <th>Summary &amp; Legal Significance</th>
              <th>Official Primary Sources</th>
            </tr>
          </thead>
          <tbody>
            ${tableRows}
          </tbody>
        </table>
      </body>
      </html>`;

    const blob = new Blob(['\uFEFF', excelHTML], { type: 'application/vnd.ms-excel;charset=utf-8;' });
    triggerDownload(blob, `avi-perera-ai-policy-timeline-${dateStamp}.xls`);
  }
}

function triggerDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// ── Interactive Controls & Event Listeners ──
function setupControls() {
  // View Tabs
  const viewTabs = document.querySelectorAll('.view-tab');
  viewTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      viewTabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      currentView = tab.dataset.view;
      renderActiveView();
    });
  });

  // Search Input
  const searchInput = document.getElementById('search-input');
  const searchClear = document.getElementById('search-clear');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      currentSearchQuery = e.target.value;
      if (searchClear) {
        searchClear.style.display = currentSearchQuery ? 'block' : 'none';
      }
      applyFilters();
    });
  }
  if (searchClear) {
    searchClear.addEventListener('click', () => {
      searchInput.value = '';
      currentSearchQuery = '';
      searchClear.style.display = 'none';
      applyFilters();
    });
  }

  // Region & Era Dropdowns
  const regionFilter = document.getElementById('region-filter');
  if (regionFilter) {
    regionFilter.addEventListener('change', (e) => {
      currentRegionFilter = e.target.value;
      applyFilters();
    });
  }

  const eraFilter = document.getElementById('era-filter');
  if (eraFilter) {
    eraFilter.addEventListener('change', (e) => {
      currentEraFilter = e.target.value;
      applyFilters();
    });
  }

  // Binding Status Pills
  const statusPills = document.querySelectorAll('.status-pill');
  statusPills.forEach(pill => {
    pill.addEventListener('click', () => {
      statusPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      currentStatusFilter = pill.dataset.status;
      applyFilters();
    });
  });

  // Reset Filters Button
  const resetBtn = document.getElementById('reset-filters-btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      currentStatusFilter = 'all';
      currentRegionFilter = 'all';
      currentEraFilter = 'all';
      currentSearchQuery = '';
      if (searchInput) searchInput.value = '';
      if (searchClear) searchClear.style.display = 'none';
      if (regionFilter) regionFilter.value = 'all';
      if (eraFilter) eraFilter.value = 'all';
      statusPills.forEach(p => p.classList.toggle('active', p.dataset.status === 'all'));
      applyFilters();
    });
  }

  // Era Quick-Jump Buttons
  document.querySelectorAll('[data-era-jump]').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = getEraId(btn.dataset.eraJump);
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Table Sorting
  document.querySelectorAll('.policy-table th[data-sort]').forEach(th => {
    th.addEventListener('click', () => {
      const field = th.dataset.sort;
      if (tableSortField === field) {
        tableSortAsc = !tableSortAsc;
      } else {
        tableSortField = field;
        tableSortAsc = true;
      }
      renderTableView(filteredEvents);
    });
  });

  // Snapshot Mode Buttons
  const snapBtn = document.getElementById('toggle-snapshot-btn');
  const snapExitBtn = document.getElementById('snapshot-exit-btn');
  const snapPrintBtn = document.getElementById('snapshot-print-btn');

  if (snapBtn) snapBtn.addEventListener('click', () => toggleSnapshotMode());
  if (snapExitBtn) snapExitBtn.addEventListener('click', () => toggleSnapshotMode(false));
  if (snapPrintBtn) snapPrintBtn.addEventListener('click', () => window.print());

  // Automatically enable Snapshot mode before printing
  window.addEventListener('beforeprint', () => {
    if (!isSnapshotMode) toggleSnapshotMode(true);
  });

  // Export Menu Dropdown
  const exportBtn = document.getElementById('export-menu-btn');
  const exportMenu = document.getElementById('export-menu');

  if (exportBtn && exportMenu) {
    exportBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      exportMenu.classList.toggle('open');
    });

    document.addEventListener('click', () => {
      exportMenu.classList.remove('open');
    });

    exportMenu.querySelectorAll('[data-export]').forEach(item => {
      item.addEventListener('click', (e) => {
        e.stopPropagation();
        exportMenu.classList.remove('open');
        exportDataset(item.dataset.export);
      });
    });
  }

  // Check URL params for ?snapshot=1 or ?view=...
  const params = new URLSearchParams(window.location.search);
  if (params.get('snapshot') === '1') {
    toggleSnapshotMode(true);
  }
  const viewParam = params.get('view');
  if (viewParam && ['timeline', 'macro', 'table'].includes(viewParam)) {
    currentView = viewParam;
    viewTabs.forEach(t => t.classList.toggle('active', t.dataset.view === viewParam));
  }

  // Back to Top Floating Button
  const backToTopBtn = document.getElementById('back-to-top-btn');
  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 500) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    }, { passive: true });

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

// ── Timeline Init ──
async function initTimeline() {
  try {
    const cacheBuster = `v=${new Date().getTime()}`;
    const candidateUrls = [
      ...(window.TIMELINE_DATA_URLS || []),
      `./data/timeline.json?${cacheBuster}`,
      `https://a-vip.github.io/ai-policy-timeline/data/timeline.json?${cacheBuster}`
    ];

    let loadedEvents = null;
    for (const url of candidateUrls) {
      try {
        const response = await fetch(url);
        if (response.ok) {
          loadedEvents = await response.json();
          break;
        }
      } catch {
        // try next fallback URL
      }
    }

    if (!loadedEvents) throw new Error('Failed to fetch timeline data');
    allEvents = loadedEvents;
    filteredEvents = [...allEvents];

    updateKPIStats(allEvents);
    applyFilters();

    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(() => notifyParentHeight());
      const appContainer = document.querySelector('.app-container');
      if (appContainer) ro.observe(appContainer);
    }
    window.addEventListener('resize', notifyParentHeight);
  } catch (error) {
    console.error('Error initializing timeline:', error);
  }
}

function setupGlowHover() {
  const cards = document.querySelectorAll('.glow-hover');
  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });
}

function setupModal() {
  const modal = document.getElementById('support-modal');
  const openBtn = document.getElementById('open-support-btn');
  const closeBtn = document.getElementById('close-support-btn');
  const copyBtn = document.getElementById('copy-link-btn');

  if (!modal || !openBtn || !closeBtn) return;

  openBtn.addEventListener('click', () => modal.classList.add('open'));
  closeBtn.addEventListener('click', () => modal.classList.remove('open'));
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('open');
  });

  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      navigator.clipboard.writeText('https://aviperera.com/ai-policy-timeline/').then(() => {
        const originalText = copyBtn.innerHTML;
        copyBtn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg> LINK COPIED!';
        copyBtn.style.color = '#4ade80';
        copyBtn.style.borderColor = 'rgba(74, 222, 128, 0.3)';
        setTimeout(() => {
          copyBtn.innerHTML = originalText;
          copyBtn.style.color = '';
          copyBtn.style.borderColor = '';
        }, 2000);
      });
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  setupControls();
  setupModal();
  setupGlowHover();
  setupLightbox();
  initTimeline();
});
