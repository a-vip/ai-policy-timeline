// Register ScrollTrigger if available
if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// ── State ──
let allEvents = [];
let filteredEvents = [];
let currentView = 'timeline'; // 'timeline' | 'macro' | 'table' | 'analytics'
let currentStatusFilter = 'all';
let currentRegionFilter = 'all';
let currentEraFilter = 'all';
let currentAudienceFilter = 'all';
let currentPathway = 'all';
let currentSearchQuery = '';
let currentLens = 'balanced'; // 'balanced' | 'public' | 'research'
let tableSortField = 'sortYear';
let tableSortAsc = true;
let isSnapshotMode = false;
let activeDossierId = null;
let activeCiteFormat = 'apa';

const PATHWAY_DEFS = {
  all: {
    label: 'Complete Chronology (1899–2030)',
    desc: 'Every verified treaty, law, court ruling, summit, and AI milestone chronologically.',
    match: () => true
  },
  rights: {
    label: '🔐 Your Privacy, Deepfakes & Everyday Rights',
    desc: 'Follow how privacy laws, bans on deepfake abuse & nudifiers, and court rulings protect ordinary citizens.',
    match: (e) => {
      const ag = e.affectedGroups || [];
      const th = (e.themes || []).join(' ').toLowerCase();
      return ag.includes('Privacy & Civil Rights') || th.includes('privacy') || th.includes('provenance') || ['22', '68', '82', '83', '84', '85', '99', '103', '106', '107', '115', '116'].includes(String(e.id));
    }
  },
  creators: {
    label: '🎨 Workers, Creators, Hiring & Copyright',
    desc: 'See how strikes, workplace bias statutes, voice-cloning bans, and $1.5B copyright rulings protect creators & workers.',
    match: (e) => {
      const ag = e.affectedGroups || [];
      return ag.includes('Workers & Creators') || ['42', '104', '105', '107', '108', '112', '114'].includes(String(e.id));
    }
  },
  laws: {
    label: '🛡️ Killer Robots & Rules of War (LAWS)',
    desc: 'Trace autonomous weapons governance from the 1899 Martens Clause and Geneva Art. 36 to the Nov 2026 UN CCW Review Conference.',
    match: (e) => {
      return e.bindingStatus === 'Military Policy & IHL' || (e.themes || []).includes('Military AI & LAWS') || e.category === 'Military Policy';
    }
  },
  courts: {
    label: '⚖️ Landmark Court Rulings & Legal Precedents',
    desc: 'Explore binding courtroom battles that held airlines, police forces, governments, and frontier AI labs accountable.',
    match: (e) => {
      return e.category === 'Judicial Precedent' || ['82', '83', '84', '85', '86', '93', '100', '104', '106', '108', '114'].includes(String(e.id));
    }
  },
  recent: {
    label: '🚀 Major 2025–2026 Turning Points',
    desc: 'Focused brief of binding laws taking effect, EU Digital Omnibus changes, US deregulation lawsuits, and UN summits in 2025–2026.',
    match: (e) => Number(e.sortYear) >= 2025 && Number(e.sortYear) < 2027
  }
};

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

/** Build the upgraded collapsible high-authority sources HTML block for a single event */
function buildSourcesHTML(sources) {
  if (!sources || sources.length === 0) return '';

  const links = sources.filter(s => s.type === 'link');
  const images = sources.filter(s => s.type === 'image');
  const videos = sources.filter(s => s.type === 'video');

  let html = `
    <div class="sources-section sources-section-collapsible">
      <button type="button" class="sources-toggle-btn" aria-expanded="false">
        <span class="sources-label-left">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-1px;margin-right:4px;">
            <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
            <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
          </svg>
          Official Sources &amp; Primary Texts (${links.length})
        </span>
        <span class="sources-toggle-hint" style="font-family:'JetBrains Mono',monospace;font-size:0.68rem;color:#38bdf8;">Show &darr;</span>
      </button>
      <div class="sources-collapsible-body">`;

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

  html += '</div></div>';
  return html;
}

/** Format Plain-English Callout & Audience Tags */
function buildPlainEnglishHTML(event) {
  const pe = event.plainEnglish || '';
  const why = event.whyItMatters || '';
  const groups = event.affectedGroups || [];
  if (!pe && !why && groups.length === 0) return '';

  const groupPills = groups
    .map(g => `<button type="button" class="audience-pill" data-audience-pick="${escapeHTML(g)}" title="Filter milestones affecting ${escapeHTML(g)}">👥 ${escapeHTML(g)}</button>`)
    .join('');

  return `
    ${groupPills ? `<div class="audience-pills-row">${groupPills}</div>` : ''}
    ${(pe || why) ? `
      <div class="plain-english-box">
        <span class="pe-eyebrow">💡 In Plain English</span>
        ${pe ? `<p class="pe-summary">${escapeHTML(pe)}</p>` : ''}
        ${why ? `<p class="pe-why"><strong>Why it matters:</strong> ${escapeHTML(why)}</p>` : ''}
      </div>` : ''}
    <div class="legal-details-wrap">
      <button type="button" class="legal-details-toggle" data-toggle-legal>📄 Show Full Legal &amp; Historical Detail &darr;</button>
    </div>
  `;
}

function getTrackerCountryUrl(event) {
  const j = String(event.jurisdiction || '');
  const mapMap = {
    'United States': 'United States',
    'European Union': 'European Union',
    'South Korea': 'South Korea',
    'China': 'China',
    'United Kingdom': 'United Kingdom',
    'Canada': 'Canada',
    'Japan': 'Japan',
    'Brazil': 'Brazil',
    'Vietnam': 'Vietnam',
    'Rwanda': 'Rwanda',
    'India': 'India',
    'Singapore': 'Singapore'
  };
  for (const [k, v] of Object.entries(mapMap)) {
    if (j.includes(k)) return `https://aviperera.com/ai-policy-tracker/?country=${encodeURIComponent(v)}`;
  }
  return 'https://aviperera.com/ai-policy-tracker/';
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
  const pwDef = PATHWAY_DEFS[currentPathway] || PATHWAY_DEFS.all;

  filteredEvents = allEvents.filter(event => {
    if (currentPathway !== 'all' && !pwDef.match(event)) {
      return false;
    }
    if (currentStatusFilter !== 'all' && event.bindingStatus !== currentStatusFilter) {
      return false;
    }
    if (currentRegionFilter !== 'all' && event.region !== currentRegionFilter) {
      return false;
    }
    if (currentEraFilter !== 'all' && event.era !== currentEraFilter) {
      return false;
    }
    if (currentAudienceFilter !== 'all' && !(event.affectedGroups || []).includes(currentAudienceFilter)) {
      return false;
    }
    if (q) {
      const searchable = [
        event.year,
        event.title,
        event.description,
        event.plainEnglish,
        event.whyItMatters,
        event.category,
        event.jurisdiction,
        event.bindingStatus,
        event.era,
        ...(event.affectedGroups || []),
        ...(event.keyProvisions || []),
        ...(event.themes || []),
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

  const bannerEl = document.getElementById('active-pathway-banner');
  const bannerCopy = document.getElementById('pathway-banner-copy');
  if (bannerEl && bannerCopy) {
    if (currentPathway !== 'all') {
      bannerCopy.innerHTML = `<strong>Guided Storyline Active — ${escapeHTML(pwDef.label)}:</strong> ${escapeHTML(pwDef.desc)} (${filteredEvents.length} matching milestones)`;
      bannerEl.classList.add('visible');
    } else {
      bannerEl.classList.remove('visible');
    }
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
  const analyticsSec = document.getElementById('analytics-view-section');
  const eraJumpBar = document.getElementById('era-jump-bar');

  if (filteredEvents.length === 0) {
    timelineSec.style.display = 'none';
    macroSec.style.display = 'none';
    tableSec.style.display = 'none';
    if (analyticsSec) analyticsSec.style.display = 'none';
    notifyParentHeight();
    return;
  }

  if (currentView === 'timeline') {
    timelineSec.style.display = 'block';
    macroSec.style.display = 'none';
    tableSec.style.display = 'none';
    if (analyticsSec) analyticsSec.style.display = 'none';
    if (eraJumpBar) eraJumpBar.style.display = 'flex';
    renderTimelineView(filteredEvents);
  } else if (currentView === 'macro') {
    timelineSec.style.display = 'none';
    macroSec.style.display = 'block';
    tableSec.style.display = 'none';
    if (analyticsSec) analyticsSec.style.display = 'none';
    if (eraJumpBar) eraJumpBar.style.display = 'flex';
    renderMacroView(filteredEvents);
  } else if (currentView === 'table') {
    timelineSec.style.display = 'none';
    macroSec.style.display = 'none';
    tableSec.style.display = 'block';
    if (analyticsSec) analyticsSec.style.display = 'none';
    if (eraJumpBar) eraJumpBar.style.display = 'none';
    renderTableView(filteredEvents);
  } else if (currentView === 'analytics') {
    timelineSec.style.display = 'none';
    macroSec.style.display = 'none';
    tableSec.style.display = 'none';
    if (analyticsSec) analyticsSec.style.display = 'block';
    if (eraJumpBar) eraJumpBar.style.display = 'none';
    renderAnalyticsView(filteredEvents);
  }

  setTimeout(notifyParentHeight, 100);
}

/** Build Key Provisions & Theme Pills for an Event Card */
function buildProvisionsAndThemesHTML(event) {
  const provisions = event.keyProvisions || [];
  const themes = event.themes || [];
  if (provisions.length === 0 && themes.length === 0) return '';

  const provHTML = provisions
    .map(p => `<span class="provision-pill">⚖️ ${escapeHTML(p)}</span>`)
    .join('');
  const themeHTML = themes
    .map(t => `<button type="button" class="theme-pill" data-theme-filter="${escapeHTML(t)}" title="Filter timeline by theme: ${escapeHTML(t)}"># ${escapeHTML(t)}</button>`)
    .join('');

  return `<div class="provisions-wrap">${provHTML}${themeHTML}</div>`;
}

/** Build Card Utility Bar (Full Dossier + Academic Citation + Policy Map Cross-Link) */
function buildCardUtilityHTML(event) {
  const mapUrl = getTrackerCountryUrl(event);
  return `
    <div class="card-utility-bar">
      <button type="button" class="card-util-btn" data-dossier-id="${escapeHTML(event.id)}" style="border-color:rgba(56,189,248,0.35);color:#38bdf8;" title="Open full plain-English &amp; legal dossier with APA/Legal/BibTeX citations">
        🔍 Open Dossier
      </button>
      <button type="button" class="card-util-btn" data-cite-id="${escapeHTML(event.id)}" title="Copy formatted APA / Legal academic citation">
        📋 Cite APA
      </button>
      <a href="${escapeHTML(mapUrl)}" target="_top" class="card-util-btn" title="Explore live national &amp; international AI laws on the Global AI Policy Tracker map">
        🌍 Policy Map ↗
      </a>
    </div>
  `;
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
    const plainHTML = buildPlainEnglishHTML(event);
    const provisionsHTML = buildProvisionsAndThemesHTML(event);
    const utilityHTML = buildCardUtilityHTML(event);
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
        <h2 class="event-title"><button type="button" class="event-title-btn" data-dossier-id="${escapeHTML(event.id)}" title="Click to open full dossier">${escapeHTML(event.title)}</button></h2>
        ${plainHTML}
        <p class="event-description">${escapeHTML(event.description)}</p>
        ${provisionsHTML}
        ${sourcesHTML}
        ${utilityHTML}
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
      const provHTML = (ev.keyProvisions || [])
        .slice(0, 2)
        .map(p => `<span class="provision-pill" style="font-size:0.66rem;padding:2px 7px;">⚖️ ${escapeHTML(p)}</span>`)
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
            <h3 class="macro-card-title"><button type="button" class="event-title-btn" data-dossier-id="${escapeHTML(ev.id)}">${escapeHTML(ev.title)}</button></h3>
            <p class="macro-card-desc">${escapeHTML(currentLens === 'public' && ev.plainEnglish ? ev.plainEnglish : ev.description)}</p>
            ${provHTML ? `<div class="provisions-wrap" style="margin-bottom:8px;">${provHTML}</div>` : ''}
          </div>
          <div class="macro-card-sources">${linksHTML}<button type="button" class="macro-source-pill" style="cursor:pointer;" data-dossier-id="${escapeHTML(ev.id)}">🔍 Open Dossier</button></div>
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

    const provHTML = (ev.keyProvisions || [])
      .map(p => `<span class="provision-pill" style="font-size:0.65rem;padding:2px 6px;">⚖️ ${escapeHTML(p)}</span>`)
      .join('');

    tr.innerHTML = `
      <td class="table-year">${escapeHTML(ev.year)}</td>
      <td>
        <div class="table-title"><button type="button" class="event-title-btn" data-dossier-id="${escapeHTML(ev.id)}">${escapeHTML(ev.title)}</button></div>
        <div style="font-size: 0.82rem; color: var(--text-muted); max-width: 540px; margin-bottom: 6px;">${escapeHTML(currentLens === 'public' && ev.plainEnglish ? ev.plainEnglish : ev.description)}</div>
        ${provHTML ? `<div class="provisions-wrap" style="margin-bottom:0;">${provHTML}</div>` : ''}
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

/** VIEW 4: Analytics & Legal Evolution Dashboard */
function renderAnalyticsView(events) {
  const wrapper = document.getElementById('analytics-wrapper');
  if (!wrapper) return;

  const total = events.length || 1;

  // 1. Era counts
  const eraOrder = [
    'Foundational Law & Theory (1899–1989)',
    'Early Digital & Autonomous Norms (1990–2016)',
    'National Strategies & Soft Law (2017–2021)',
    'Generative AI & Global Summits (2022–2023)',
    'Binding Hard Law & Treaty Era (2024–2028)'
  ];
  const eraRowsHTML = eraOrder
    .map(era => {
      const count = events.filter(e => e.era === era).length;
      const pct = Math.round((count / total) * 100);
      return `
        <div class="analytics-bar-row" data-analytics-era="${escapeHTML(era)}" title="Click to filter timeline by ${escapeHTML(era)}">
          <div class="analytics-bar-top">
            <span>${escapeHTML(era)}</span>
            <span class="analytics-bar-count">${count} milestones (${pct}%) →</span>
          </div>
          <div class="analytics-bar-track">
            <div class="analytics-bar-fill" style="width: ${Math.max(pct, 4)}%;"></div>
          </div>
        </div>
      `;
    })
    .join('');

  // 2. Legal Force / Binding Status counts
  const statusMap = {};
  events.forEach(e => {
    const s = e.bindingStatus || 'Other';
    statusMap[s] = (statusMap[s] || 0) + 1;
  });
  const statusColors = {
    'Binding Hard Law': '#34d399',
    'Military Policy & IHL': '#fb7185',
    'Soft Law & Standards': '#c084fc',
    'National Strategy': '#fbbf24',
    'Summit & Conference': '#38bdf8',
    'Foundational & Audit': '#94a3b8'
  };
  const statusRowsHTML = Object.entries(statusMap)
    .sort((a, b) => b[1] - a[1])
    .map(([status, count]) => {
      const pct = Math.round((count / total) * 100);
      const color = statusColors[status] || '#38bdf8';
      return `
        <div class="analytics-bar-row" data-analytics-status="${escapeHTML(status)}" title="Click to filter timeline by ${escapeHTML(status)}">
          <div class="analytics-bar-top">
            <span>${escapeHTML(status)}</span>
            <span class="analytics-bar-count" style="color:${color};">${count} (${pct}%) →</span>
          </div>
          <div class="analytics-bar-track">
            <div class="analytics-bar-fill" style="width: ${Math.max(pct, 4)}%; background: ${color};"></div>
          </div>
        </div>
      `;
    })
    .join('');

  // 3. Regional Distribution
  const regionMap = {};
  events.forEach(e => {
    const r = e.region || 'International / UN';
    regionMap[r] = (regionMap[r] || 0) + 1;
  });
  const regionRowsHTML = Object.entries(regionMap)
    .sort((a, b) => b[1] - a[1])
    .map(([region, count]) => {
      const pct = Math.round((count / total) * 100);
      return `
        <div class="analytics-bar-row" data-analytics-region="${escapeHTML(region)}" title="Click to filter timeline by ${escapeHTML(region)}">
          <div class="analytics-bar-top">
            <span>${escapeHTML(region)}</span>
            <span class="analytics-bar-count">${count} (${pct}%) →</span>
          </div>
          <div class="analytics-bar-track">
            <div class="analytics-bar-fill" style="width: ${Math.max(pct, 4)}%;"></div>
          </div>
        </div>
      `;
    })
    .join('');

  // 4. Substantive Governance Themes
  const themeCatalog = [
    { name: 'Military AI & LAWS', icon: '🛡️', desc: 'Martens Clause, Art. 36 reviews, UN CCW GGE, UNGA Res. 78/241 & 79/239, DoD 3000.09, REAIM.' },
    { name: 'Frontier & GPAI Safety', icon: '🚀', desc: '10²⁵ FLOPs systemic risk thresholds, Bletchley/Seoul/Paris summits, AI Safety Institutes, GPAI Code.' },
    { name: 'Liability & High-Risk Compliance', icon: '⚖️', desc: 'EU AI Act conformity assessments, Revised Product Liability Directive, Colorado SB 205.' },
    { name: 'Human Rights & Non-Discrimination', icon: '🏛️', desc: 'CoE Framework Convention (CETS 225), UNESCO Recommendation, NYC Local Law 144 bias audits.' },
    { name: 'Generative AI & Provenance', icon: '🔍', desc: 'Mandatory synthetic content watermarking, C2PA provenance, China Deep Synthesis & Labeling Measures.' },
    { name: 'Data Privacy & Biometrics', icon: '🔐', desc: 'GDPR Art. 22 automated profiling restrictions, real-time biometric categorization bans, border IT.' }
  ];

  const themeCardsHTML = themeCatalog
    .map(t => {
      const count = events.filter(e => (e.themes || []).includes(t.name)).length;
      return `
        <div class="analytics-theme-card" data-theme-filter="${escapeHTML(t.name)}">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
            <span style="font-size:1.3rem;">${t.icon}</span>
            <span class="era-divider-count">${count} milestones →</span>
          </div>
          <div style="font-weight:700;font-size:0.95rem;color:var(--text-color);margin-bottom:6px;">${escapeHTML(t.name)}</div>
          <div style="font-size:0.78rem;color:var(--text-muted);line-height:1.45;">${escapeHTML(t.desc)}</div>
        </div>
      `;
    })
    .join('');

  // 5. Public Audience Impact Breakdown
  const audienceCounts = {};
  events.forEach(e => {
    (e.affectedGroups || ['Everyday Public']).forEach(g => {
      audienceCounts[g] = (audienceCounts[g] || 0) + 1;
    });
  });
  const audienceRowsHTML = Object.entries(audienceCounts)
    .sort((a, b) => b[1] - a[1])
    .map(([aud, count]) => {
      const pct = Math.round((count / total) * 100);
      return `
        <div class="analytics-bar-row" data-analytics-audience="${escapeHTML(aud)}" title="Click to filter timeline to ${escapeHTML(aud)}">
          <div class="analytics-bar-top">
            <span>👥 ${escapeHTML(aud)}</span>
            <span class="analytics-bar-count">${count} (${pct}%) →</span>
          </div>
          <div class="analytics-bar-track">
            <div class="analytics-bar-fill" style="width: ${Math.max(pct, 5)}%; background: linear-gradient(90deg, #818cf8, #38bdf8);"></div>
          </div>
        </div>
      `;
    })
    .join('');

  wrapper.innerHTML = `
    <div class="analytics-grid-2">
      <div class="analytics-card">
        <div class="analytics-card-header">
          <div>
            <h3 class="analytics-card-title">⏳ Chronological Velocity by Historical Era</h3>
            <span class="analytics-card-sub">Click any era bar to filter &amp; inspect milestones</span>
          </div>
        </div>
        ${eraRowsHTML}
      </div>

      <div class="analytics-card">
        <div class="analytics-card-header">
          <div>
            <h3 class="analytics-card-title">⚖️ Legal Force &amp; Binding Instrument Breakdown</h3>
            <span class="analytics-card-sub">From voluntary ethics principles to enforceable hard law &amp; treaties</span>
          </div>
        </div>
        ${statusRowsHTML}
      </div>
    </div>

    <div class="analytics-card" style="margin-bottom: 24px;">
      <div class="analytics-card-header">
        <div>
          <h3 class="analytics-card-title">👥 Who AI Policy Protects &amp; Regulates (Click to Filter)</h3>
          <span class="analytics-card-sub">Bridging everyday consumer &amp; worker protections with frontier safety &amp; humanitarian war law</span>
        </div>
      </div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:10px;">
        ${audienceRowsHTML}
      </div>
    </div>

    <div class="analytics-card" style="margin-bottom: 24px;">
      <div class="analytics-card-header">
        <div>
          <h3 class="analytics-card-title">🎯 Core Substantive AI Governance &amp; Security Domains</h3>
          <span class="analytics-card-sub">Click any domain card to filter the timeline to those instruments</span>
        </div>
      </div>
      <div class="analytics-theme-grid">
        ${themeCardsHTML}
      </div>
    </div>

    <div class="analytics-grid-2">
      <div class="analytics-card">
        <div class="analytics-card-header">
          <div>
            <h3 class="analytics-card-title">🌍 Regional &amp; Multilateral Distribution</h3>
            <span class="analytics-card-sub">Click any jurisdiction bloc to filter milestones</span>
          </div>
        </div>
        ${regionRowsHTML}
      </div>

      <div class="analytics-card">
        <div class="analytics-card-header">
          <div>
            <h3 class="analytics-card-title">📅 Statutory Enforcement Roadmap (2025–2028)</h3>
            <span class="analytics-card-sub">Includes Regulation (EU) 2026/1744 Digital Omnibus updates &amp; UN milestones</span>
          </div>
        </div>
        <div class="roadmap-grid">
          <div class="roadmap-step">
            <div class="roadmap-date">DEC 2025 &bull; US EO 14365</div>
            <div class="roadmap-title">DOJ State-Preemption Task Force</div>
            <div class="roadmap-desc">Federal order suing state AI safeguards while Congress has zero omnibus AI law.</div>
          </div>
          <div class="roadmap-step">
            <div class="roadmap-date">JAN 2026 &bull; KOREA, VIETNAM &amp; IL</div>
            <div class="roadmap-title">National Statutory AI Laws Live</div>
            <div class="roadmap-desc">South Korea AI Basic Act, Vietnam Law 71/2025 &amp; Illinois HB 3773 enter into force.</div>
          </div>
          <div class="roadmap-step">
            <div class="roadmap-date">JUL–AUG 2026 &bull; EU &amp; US COURTS</div>
            <div class="roadmap-title">Digital Omnibus &amp; Bartz $1.5B Settlement</div>
            <div class="roadmap-desc">Reg. (EU) 2026/1744 keeps Art. 50 transparency live (Aug 2) alongside UN Scientific Panel report.</div>
          </div>
          <div class="roadmap-step">
            <div class="roadmap-date">NOV–DEC 2026 &bull; UN &amp; EU BANS</div>
            <div class="roadmap-title">CCW Decision 1 &amp; EU Nudifier/CSAM Ban</div>
            <div class="roadmap-desc">7th CCW delays binding AWS treaty while EU outlaws AI nudifiers &amp; CSAM (Dec 2) + Revised PLD.</div>
          </div>
          <div class="roadmap-step">
            <div class="roadmap-date">JAN 2027 &bull; COLORADO SB 26-189</div>
            <div class="roadmap-title">Repealed SB 24-205 Replaced</div>
            <div class="roadmap-desc">Narrower ADMT disclosures replace repealed 2024 Colorado AI Act after lobbying pressure.</div>
          </div>
          <div class="roadmap-step">
            <div class="roadmap-date">DEC 2027–AUG 2028 &bull; EU OMNIBUS</div>
            <div class="roadmap-title">Annex III &amp; Annex I High-Risk Rules</div>
            <div class="roadmap-desc">Revised EU AI Act deadlines for high-risk credit/hiring/health (Dec 2027) &amp; products (Aug 2028).</div>
          </div>
        </div>
      </div>
    </div>
  `;
}

// ── Lightweight IntersectionObserver Reveal + Smooth rAF Scroll Progress Bar ──
var _tlObs = null;
var _tlScrollBound = false;
function setupGSAPAnimations() {
  if (_tlObs) {
    _tlObs.disconnect();
    _tlObs = null;
  }

  const progressEl = document.getElementById('timeline-progress');
  const cards = document.querySelectorAll('.event-card');
  const nodes = document.querySelectorAll('.event-node');

  if (isSnapshotMode || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
    if (progressEl) progressEl.style.height = '100%';
    cards.forEach(c => {
      c.classList.remove('gsap-init-hidden');
      c.style.opacity = '1';
      c.style.transform = 'none';
    });
    nodes.forEach(n => n.classList.add('active'));
    return;
  }

  if ('IntersectionObserver' in window) {
    _tlObs = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const row = en.target;
        const card = row.querySelector('.event-card');
        const node = row.querySelector('.event-node');
        if (card) {
          card.classList.remove('gsap-init-hidden');
          card.style.opacity = '1';
          card.style.transform = 'none';
        }
        if (node) node.classList.add('active');
        _tlObs.unobserve(row);
      });
    }, { threshold: 0.01, rootMargin: '120px 0px 120px 0px' });

    document.querySelectorAll('.event-row').forEach((row) => {
      const r = row.getBoundingClientRect();
      if (r.top < window.innerHeight + 120) {
        const card = row.querySelector('.event-card');
        const node = row.querySelector('.event-node');
        if (card) { card.classList.remove('gsap-init-hidden'); card.style.opacity = '1'; card.style.transform = 'none'; }
        if (node) node.classList.add('active');
      } else {
        _tlObs.observe(row);
      }
    });
  } else {
    cards.forEach(c => c.classList.remove('gsap-init-hidden'));
    nodes.forEach(n => n.classList.add('active'));
  }

  if (!_tlScrollBound) {
    _tlScrollBound = true;
    let rafPending = false;
    const syncBar = () => {
      rafPending = false;
      const bar = document.getElementById('timeline-progress');
      const sec = document.querySelector('.timeline-section');
      if (!bar || !sec || sec.style.display === 'none') return;
      const rect = sec.getBoundingClientRect();
      const total = Math.max(1, rect.height - window.innerHeight * 0.45);
      const passed = Math.max(0, window.innerHeight * 0.55 - rect.top);
      const pct = Math.min(100, (passed / total) * 100);
      bar.style.height = pct.toFixed(1) + '%';
    };
    window.addEventListener('scroll', () => {
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(syncBar);
      }
    }, { passive: true });
    syncBar();
  }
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
      'Plain-English Summary',
      'Why It Matters',
      'Who It Affects',
      'Full Legal & Technical Summary',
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
        ev.plainEnglish || '',
        ev.whyItMatters || '',
        (ev.affectedGroups || []).join(', '),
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
          <td>${escapeHTML(ev.plainEnglish || '')}</td>
          <td>${escapeHTML((ev.affectedGroups || []).join(', '))}</td>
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
              <th>Binding / Legal Force</th>
              <th>Category</th>
              <th>Plain-English Takeaway</th>
              <th>Who It Affects</th>
              <th>Full Legal Summary</th>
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

  const audienceFilter = document.getElementById('audience-filter');
  if (audienceFilter) {
    audienceFilter.addEventListener('change', (e) => {
      currentAudienceFilter = e.target.value;
      applyFilters();
    });
  }

  // Reader Lens Switcher (Balanced / Plain English / Researcher)
  const setReaderLens = (lens) => {
    currentLens = ['balanced', 'public', 'research'].includes(lens) ? lens : 'balanced';
    document.body.classList.remove('lens-balanced', 'lens-public', 'lens-research');
    document.body.classList.add(`lens-${currentLens}`);
    document.querySelectorAll('#lens-switcher .lens-btn').forEach(b => b.classList.toggle('active', b.dataset.lens === currentLens));
    try { localStorage.setItem('avi-tl-lens', currentLens); } catch {}
    if (allEvents.length > 0) renderActiveView();
  };
  try {
    const savedLens = localStorage.getItem('avi-tl-lens');
    if (savedLens) setReaderLens(savedLens);
  } catch {}
  document.querySelectorAll('#lens-switcher .lens-btn').forEach(btn => {
    btn.addEventListener('click', () => setReaderLens(btn.dataset.lens));
  });

  // Guided Thematic Storylines (Hero strip & Clear banner)
  const selectPathway = (pwKey, shouldScroll = true) => {
    currentPathway = PATHWAY_DEFS[pwKey] ? pwKey : 'all';
    document.querySelectorAll('#pathways-strip .pathway-pill').forEach(p => p.classList.toggle('active', p.dataset.pathway === currentPathway));
    applyFilters();
    if (shouldScroll && currentPathway !== 'all') {
      const target = document.getElementById('active-pathway-banner') || document.querySelector('.command-bar-wrapper');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };
  document.querySelectorAll('#pathways-strip .pathway-pill').forEach(pill => {
    pill.addEventListener('click', () => selectPathway(pill.dataset.pathway, true));
  });
  const clearPathwayBtn = document.getElementById('clear-pathway-btn');
  if (clearPathwayBtn) {
    clearPathwayBtn.addEventListener('click', () => selectPathway('all', false));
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
      currentAudienceFilter = 'all';
      currentPathway = 'all';
      currentSearchQuery = '';
      if (searchInput) searchInput.value = '';
      if (searchClear) searchClear.style.display = 'none';
      if (regionFilter) regionFilter.value = 'all';
      if (eraFilter) eraFilter.value = 'all';
      if (audienceFilter) audienceFilter.value = 'all';
      document.querySelectorAll('#pathways-strip .pathway-pill').forEach(p => p.classList.toggle('active', p.dataset.pathway === 'all'));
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
  if (viewParam && ['timeline', 'macro', 'table', 'analytics'].includes(viewParam)) {
    currentView = viewParam;
    viewTabs.forEach(t => t.classList.toggle('active', t.dataset.view === viewParam));
  }

  // Delegated clicks for Cite button, Theme pills, and Analytics bars
  document.addEventListener('click', (e) => {
    const citeBtn = e.target.closest('[data-cite-id]');
    if (citeBtn) {
      const id = citeBtn.dataset.citeId;
      const ev = allEvents.find(x => String(x.id) === String(id));
      if (ev) {
        const primaryUrl = (ev.sources || []).find(s => s.type === 'link')?.url || 'https://aviperera.com/ai-policy-timeline/';
        const citation = `${ev.jurisdiction || 'International'}. (${ev.year}). ${ev.title} [${ev.bindingStatus || ev.category}]. Primary Source: ${primaryUrl}. Retrieved from Avi Perera AI Policy Timeline (https://aviperera.com/ai-policy-timeline/).`;
        navigator.clipboard.writeText(citation).then(() => {
          const orig = citeBtn.innerHTML;
          citeBtn.innerHTML = '✓ Citation Copied!';
          citeBtn.style.color = '#34d399';
          citeBtn.style.borderColor = 'rgba(52, 211, 153, 0.45)';
          setTimeout(() => {
            citeBtn.innerHTML = orig;
            citeBtn.style.color = '';
            citeBtn.style.borderColor = '';
          }, 1800);
        });
      }
      return;
    }

    const themeBtn = e.target.closest('[data-theme-filter]');
    if (themeBtn) {
      const theme = themeBtn.dataset.themeFilter;
      currentSearchQuery = theme;
      if (searchInput) searchInput.value = theme;
      if (searchClear) searchClear.style.display = 'block';
      currentView = 'timeline';
      viewTabs.forEach(t => t.classList.toggle('active', t.dataset.view === 'timeline'));
      applyFilters();
      return;
    }

    const eraRow = e.target.closest('[data-analytics-era]');
    if (eraRow) {
      const era = eraRow.dataset.analyticsEra;
      currentEraFilter = era;
      if (eraFilter) eraFilter.value = era;
      currentView = 'timeline';
      viewTabs.forEach(t => t.classList.toggle('active', t.dataset.view === 'timeline'));
      applyFilters();
      return;
    }

    const statusRow = e.target.closest('[data-analytics-status]');
    if (statusRow) {
      const status = statusRow.dataset.analyticsStatus;
      currentStatusFilter = status;
      statusPills.forEach(p => p.classList.toggle('active', p.dataset.status === status));
      currentView = 'timeline';
      viewTabs.forEach(t => t.classList.toggle('active', t.dataset.view === 'timeline'));
      applyFilters();
      return;
    }

    const regionRow = e.target.closest('[data-analytics-region]');
    if (regionRow) {
      const region = regionRow.dataset.analyticsRegion;
      currentRegionFilter = region;
      if (regionFilter) regionFilter.value = region;
      currentView = 'timeline';
      viewTabs.forEach(t => t.classList.toggle('active', t.dataset.view === 'timeline'));
      applyFilters();
      return;
    }

    const audPick = e.target.closest('[data-audience-pick], [data-analytics-audience]');
    if (audPick) {
      const aud = audPick.dataset.audiencePick || audPick.dataset.analyticsAudience;
      currentAudienceFilter = aud;
      if (audienceFilter) audienceFilter.value = aud;
      currentView = 'timeline';
      viewTabs.forEach(t => t.classList.toggle('active', t.dataset.view === 'timeline'));
      applyFilters();
      return;
    }

    const legalToggle = e.target.closest('[data-toggle-legal]');
    if (legalToggle) {
      const card = legalToggle.closest('.event-card');
      if (card) {
        const exp = card.classList.toggle('show-legal-expanded');
        legalToggle.innerHTML = exp ? '📄 Hide Full Legal Detail &uarr;' : '📄 Show Full Legal &amp; Historical Detail &darr;';
      }
      return;
    }

    const srcToggle = e.target.closest('.sources-toggle-btn');
    if (srcToggle) {
      const sec = srcToggle.closest('.sources-section-collapsible');
      if (sec) {
        const open = sec.classList.toggle('is-open');
        srcToggle.setAttribute('aria-expanded', String(open));
        const hint = srcToggle.querySelector('.sources-toggle-hint');
        if (hint) hint.innerHTML = open ? 'Hide &uarr;' : 'Show &darr;';
      }
      return;
    }

    const dossierBtn = e.target.closest('[data-dossier-id]');
    if (dossierBtn) {
      openDossierModal(dossierBtn.dataset.dossierId);
    }
  });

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
  setupUniversalFeatures();
  initTimeline().then(() => {
    const p = new URLSearchParams(window.location.search);
    const ms = p.get('milestone') || p.get('event');
    if (ms) openDossierModal(ms);
  });
});

function formatCitationText(ev, fmt = 'apa') {
  const jur = ev.jurisdiction || 'International';
  const primaryUrl = (ev.sources || []).find(s => s.type === 'link')?.url || 'https://aviperera.com/ai-policy-timeline/';
  if (fmt === 'legal') {
    return `${jur}, '${ev.title}' (${ev.year}) [${ev.bindingStatus || ev.category}], accessed at ${primaryUrl}.`;
  }
  if (fmt === 'bibtex') {
    const key = `perera_${String(ev.year).replace(/[^a-zA-Z0-9]/g, '')}_${ev.id}`;
    return `@misc{${key}, author={${jur}}, title={${ev.title}}, year={${String(ev.sortYear || ev.year).slice(0, 4)}}, note={${ev.bindingStatus || ev.category}}, howpublished={\\url{${primaryUrl}}}}`;
  }
  return `${jur}. (${ev.year}). ${ev.title} [${ev.bindingStatus || ev.category}]. Primary Source: ${primaryUrl}. Retrieved from Avi Perera AI Policy Timeline (https://aviperera.com/ai-policy-timeline/?milestone=${ev.id}).`;
}

function openDossierModal(eventId) {
  const modal = document.getElementById('dossier-modal');
  const body = document.getElementById('dossier-modal-body');
  if (!modal || !body || allEvents.length === 0) return;

  const list = filteredEvents.length > 0 ? filteredEvents : allEvents;
  let idx = list.findIndex(x => String(x.id) === String(eventId));
  let ev = idx >= 0 ? list[idx] : allEvents.find(x => String(x.id) === String(eventId));
  if (!ev) return;

  activeDossierId = ev.id;
  const prevEv = idx > 0 ? list[idx - 1] : null;
  const nextEv = idx >= 0 && idx < list.length - 1 ? list[idx + 1] : null;
  const eyebrow = document.getElementById('dossier-modal-eyebrow');
  if (eyebrow) eyebrow.textContent = `${ev.year} • ${ev.jurisdiction || 'Global'}`;

  const links = (ev.sources || []).filter(s => s.type === 'link');
  const linksHtml = links.map(l => `
    <a href="${escapeHTML(l.url)}" target="_blank" rel="noopener noreferrer" class="source-link-card" style="margin-bottom:6px;">
      <div class="source-link-main">
        <div class="source-link-text">
          <span class="source-link-title">↗ ${escapeHTML(l.label)}</span>
          <span class="source-link-authority">${escapeHTML(l.authority || getAuthorityFallback(l.url))}</span>
        </div>
      </div>
      <span class="source-badge-pill">${escapeHTML(l.badge || 'Primary Source')}</span>
    </a>`).join('');

  body.innerHTML = `
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
      <span class="binding-badge ${getBindingBadgeClass(ev.bindingStatus)}">${escapeHTML(ev.bindingStatus || ev.category)}</span>
      <span class="event-category">${escapeHTML(ev.category)}</span>
      ${(ev.affectedGroups || []).map(g => `<span class="audience-pill">👥 ${escapeHTML(g)}</span>`).join('')}
    </div>
    <h2 id="dossier-title" style="margin:0 0 12px;font-size:1.38rem;line-height:1.3;">${escapeHTML(ev.title)}</h2>
    ${(ev.plainEnglish || ev.whyItMatters) ? `
      <div class="plain-english-box">
        <span class="pe-eyebrow">💡 Plain-English Summary</span>
        <p class="pe-summary">${escapeHTML(ev.plainEnglish || '')}</p>
        ${ev.whyItMatters ? `<p class="pe-why"><strong>Why it matters in practice:</strong> ${escapeHTML(ev.whyItMatters)}</p>` : ''}
      </div>` : ''}
    <div style="margin:14px 0;">
      <div class="modal-label">⚖️ Detailed Legal &amp; Policy Context</div>
      <p style="font-size:0.93rem;line-height:1.62;margin:0;color:var(--text-color);">${escapeHTML(ev.description)}</p>
    </div>
    ${(ev.keyProvisions || []).length ? `<div class="provisions-wrap" style="margin-bottom:14px;">${ev.keyProvisions.map(p => `<span class="provision-pill">⚖️ ${escapeHTML(p)}</span>`).join('')}</div>` : ''}
    <div style="margin-bottom:14px;">
      <div class="modal-label">🔗 Verified Primary Texts &amp; Sources</div>
      ${linksHtml}
    </div>
    <div style="margin-bottom:12px;">
      <div class="modal-label">📋 Copy Academic / Legal Citation</div>
      <div class="cite-tabs-row">
        <button type="button" class="cite-tab-btn ${activeCiteFormat === 'apa' ? 'active' : ''}" data-cite-fmt="apa">APA 7th</button>
        <button type="button" class="cite-tab-btn ${activeCiteFormat === 'legal' ? 'active' : ''}" data-cite-fmt="legal">Legal / OSCOLA</button>
        <button type="button" class="cite-tab-btn ${activeCiteFormat === 'bibtex' ? 'active' : ''}" data-cite-fmt="bibtex">BibTeX</button>
      </div>
      <div class="cite-preview-box" id="dossier-cite-preview">${escapeHTML(formatCitationText(ev, activeCiteFormat))}</div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button type="button" class="nav-btn" id="dossier-copy-cite-btn">Copy Citation</button>
        <button type="button" class="nav-btn" id="dossier-copy-link-btn">🔗 Copy Direct Link</button>
        <a href="${escapeHTML(getTrackerCountryUrl(ev))}" target="_top" class="nav-btn">🌍 View on Policy Map ↗</a>
      </div>
    </div>
    <div class="dossier-nav-row">
      ${prevEv ? `<button type="button" class="nav-btn" data-dossier-nav="${escapeHTML(prevEv.id)}">&larr; ${escapeHTML(prevEv.year)}</button>` : '<span></span>'}
      ${nextEv ? `<button type="button" class="nav-btn" data-dossier-nav="${escapeHTML(nextEv.id)}">${escapeHTML(nextEv.year)} &rarr;</button>` : '<span></span>'}
    </div>
  `;

  body.querySelectorAll('[data-cite-fmt]').forEach(btn => {
    btn.addEventListener('click', () => {
      activeCiteFormat = btn.dataset.citeFmt;
      body.querySelectorAll('[data-cite-fmt]').forEach(b => b.classList.toggle('active', b === btn));
      const box = document.getElementById('dossier-cite-preview');
      if (box) box.textContent = formatCitationText(ev, activeCiteFormat);
    });
  });

  document.getElementById('dossier-copy-cite-btn')?.addEventListener('click', (e) => {
    navigator.clipboard.writeText(formatCitationText(ev, activeCiteFormat)).then(() => {
      e.target.textContent = '✓ Copied Citation!';
      setTimeout(() => { e.target.textContent = 'Copy Citation'; }, 1600);
    });
  });
  document.getElementById('dossier-copy-link-btn')?.addEventListener('click', (e) => {
    const shareUrl = `${window.location.origin}${window.location.pathname}?milestone=${encodeURIComponent(ev.id)}`;
    navigator.clipboard.writeText(shareUrl).then(() => {
      e.target.textContent = '✓ Link Copied!';
      setTimeout(() => { e.target.textContent = '🔗 Copy Direct Link'; }, 1600);
    });
  });
  body.querySelectorAll('[data-dossier-nav]').forEach(btn => {
    btn.addEventListener('click', () => openDossierModal(btn.dataset.dossierNav));
  });

  modal.classList.add('open');
}

function setupUniversalFeatures() {
  const filterToggle = document.getElementById('tl-mobile-filter-toggle');
  const cmdBarWrap = document.querySelector('.command-bar-wrapper');
  if (filterToggle && cmdBarWrap) {
    filterToggle.addEventListener('click', () => {
      const open = cmdBarWrap.classList.toggle('tl-filters-open');
      filterToggle.setAttribute('aria-expanded', String(open));
      filterToggle.textContent = open ? '✕ Hide Filter Controls' : '🔎 Search, Filters & Reading Lens';
    });
  }

  const dossierModal = document.getElementById('dossier-modal');
  document.getElementById('close-dossier-btn')?.addEventListener('click', () => dossierModal?.classList.remove('open'));
  dossierModal?.addEventListener('click', (e) => { if (e.target === dossierModal) dossierModal.classList.remove('open'); });

  const glossaryModal = document.getElementById('glossary-modal');
  document.getElementById('open-glossary-btn')?.addEventListener('click', () => glossaryModal?.classList.add('open'));
  document.getElementById('close-glossary-btn')?.addEventListener('click', () => glossaryModal?.classList.remove('open'));
  glossaryModal?.addEventListener('click', (e) => { if (e.target === glossaryModal) glossaryModal.classList.remove('open'); });

  const fontClasses = ['', 'font-comfort-lg', 'font-comfort-xl'];
  const fontLabels = ['Aa', 'A+', 'A++'];
  let fontIdx = 0;
  try {
    const savedF = Number(localStorage.getItem('avi-tl-font-scale') || 0);
    if (savedF >= 0 && savedF < fontClasses.length) fontIdx = savedF;
  } catch {}
  const applyFontIdx = () => {
    document.body.classList.remove('font-comfort-lg', 'font-comfort-xl');
    if (fontClasses[fontIdx]) document.body.classList.add(fontClasses[fontIdx]);
    const btn = document.getElementById('font-scale-btn');
    if (btn) btn.innerHTML = `<span>${fontLabels[fontIdx]}</span>`;
    const mBtn = document.getElementById('modal-font-scale-btn');
    if (mBtn) mBtn.textContent = `Text Size: ${fontLabels[fontIdx]}`;
  };
  applyFontIdx();
  const cycleFont = () => {
    fontIdx = (fontIdx + 1) % fontClasses.length;
    try { localStorage.setItem('avi-tl-font-scale', String(fontIdx)); } catch {}
    applyFontIdx();
  };
  document.getElementById('font-scale-btn')?.addEventListener('click', cycleFont);
  document.getElementById('modal-font-scale-btn')?.addEventListener('click', cycleFont);

  const setTlTheme = (theme) => {
    const next = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('avi-theme', next); } catch {}
    const icon = document.getElementById('tl-theme-icon');
    if (icon) icon.textContent = next === 'light' ? '🌙' : '☀️';
    const mThemeBtn = document.getElementById('modal-theme-btn');
    if (mThemeBtn) mThemeBtn.textContent = next === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode';
  };
  try {
    const urlTheme = new URLSearchParams(window.location.search).get('theme');
    const stored = urlTheme || localStorage.getItem('avi-theme');
    if (stored) setTlTheme(stored);
  } catch {}
  const toggleTheme = () => {
    const cur = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    setTlTheme(cur === 'light' ? 'dark' : 'light');
  };
  document.getElementById('tl-theme-btn')?.addEventListener('click', toggleTheme);
  document.getElementById('modal-theme-btn')?.addEventListener('click', toggleTheme);
  window.addEventListener('message', (ev) => {
    if (ev.data && ev.data.type === 'avi-theme') setTlTheme(ev.data.theme);
  });

  document.getElementById('mq-views-btn')?.addEventListener('click', () => {
    const order = ['timeline', 'macro', 'table', 'analytics'];
    const nextView = order[(order.indexOf(currentView) + 1) % order.length];
    document.querySelector(`.view-tab[data-view="${nextView}"]`)?.click();
    window.scrollTo({ top: document.querySelector('.command-bar-wrapper')?.offsetTop || 0, behavior: 'smooth' });
  });
  document.getElementById('mq-filter-btn')?.addEventListener('click', () => {
    if (cmdBarWrap) {
      cmdBarWrap.classList.add('tl-filters-open');
      filterToggle?.setAttribute('aria-expanded', 'true');
      if (filterToggle) filterToggle.textContent = '✕ Hide Filter Controls';
      cmdBarWrap.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
  document.getElementById('mq-eras-btn')?.addEventListener('click', () => {
    const eraBar = document.getElementById('era-jump-bar');
    if (eraBar) eraBar.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
  document.getElementById('mq-guide-btn')?.addEventListener('click', () => glossaryModal?.classList.add('open'));
  document.getElementById('mq-top-btn')?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
      e.preventDefault();
      if (cmdBarWrap) cmdBarWrap.classList.add('tl-filters-open');
      document.getElementById('search-input')?.focus();
    } else if (e.key === 'Escape') {
      dossierModal?.classList.remove('open');
      glossaryModal?.classList.remove('open');
      document.getElementById('support-modal')?.classList.remove('open');
    }
  });
}
