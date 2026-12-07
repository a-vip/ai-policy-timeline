(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})(),typeof gsap<`u`&&typeof ScrollTrigger<`u`&&gsap.registerPlugin(ScrollTrigger);var e=[],t=[],n=`timeline`,r=`all`,i=`all`,a=`all`,o=``,s=`sortYear`,c=!0,l=!1;function u(e){return e?String(e).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`):``}function d(e){if(!e)return null;for(let t of[/(?:youtube\.com\/watch\?v=)([a-zA-Z0-9_-]{11})/,/(?:youtu\.be\/)([a-zA-Z0-9_-]{11})/,/(?:youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,/(?:youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/]){let n=e.match(t);if(n)return n[1]}return null}function f(e){switch(e){case`Binding Hard Law`:return`hard-law`;case`Military Policy & IHL`:return`military-ihl`;case`Soft Law & Standards`:return`soft-law`;case`National Strategy`:return`national-strategy`;case`Summit & Conference`:return`summit-conf`;default:return`foundational`}}function p(e){try{return new URL(e).hostname.replace(/^www\./,``)}catch{return`Official Source`}}function m(e){return`era-`+String(e||`general`).toLowerCase().replace(/[^a-z0-9]+/g,`-`).replace(/^-|-$/g,``)}function h(e){if(!e||e.length===0)return``;let t=e.filter(e=>e.type===`link`),n=e.filter(e=>e.type===`image`),r=e.filter(e=>e.type===`video`),i=`
    <div class="sources-section">
      <div class="sources-label">
        <span class="sources-label-left">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
            <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
          </svg>
          Official Sources &amp; Primary Texts (${t.length})
        </span>
      </div>`;if(t.length>0){i+=`<div class="sources-links">`;for(let e of t){let t=e.authority||p(e.url),n=e.badge||`Primary Reference`;i+=`
        <a href="${u(e.url)}" target="_blank" rel="noopener noreferrer" class="source-link-card">
          <div class="source-link-main">
            <svg class="source-link-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
              <polyline points="15 3 21 3 21 9"/>
              <line x1="10" y1="14" x2="21" y2="3"/>
            </svg>
            <div class="source-link-text">
              <span class="source-link-title">${u(e.label)}</span>
              <span class="source-link-authority">${u(t)}</span>
            </div>
          </div>
          <span class="source-badge-pill">${u(n)}</span>
        </a>`}i+=`</div>`}if(n.length>0||r.length>0){i+=`<div class="sources-media">`;for(let e of n)i+=`
        <div class="source-image-thumb" data-lightbox="image" data-src="${u(e.url)}" data-caption="${u(e.label||``)}${e.credit?` — `+u(e.credit):``}">
          <img src="${u(e.url)}" alt="${u(e.label||``)}" loading="lazy"/>
          <div class="thumb-overlay">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="15 3 21 3 21 9"/>
              <line x1="14" y1="10" x2="21" y2="3"/>
              <path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5"/>
            </svg>
          </div>
        </div>`;for(let e of r){let t=d(e.url),n=t?`https://img.youtube.com/vi/${t}/mqdefault.jpg`:``,r=t?`https://www.youtube-nocookie.com/embed/${t}?autoplay=1&rel=0`:e.url;i+=`
        <div class="source-video-thumb" data-lightbox="video" data-embed="${u(r)}" data-caption="${u(e.label||``)}">
          ${n?`<img src="${u(n)}" alt="${u(e.label||``)}" loading="lazy"/>`:``}
          <div class="video-play-btn">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z"/>
            </svg>
          </div>
          <div class="source-video-label">${u(e.label||``)}</div>
        </div>`}i+=`</div>`}return i+=`</div>`,i}function g(){try{if(window.parent&&window.parent!==window){let e=document.querySelector(`.app-container`),t=e?Math.ceil(e.getBoundingClientRect().height):Math.max(document.body.scrollHeight,document.documentElement.scrollHeight);window.parent.postMessage({source:`ai-policy-timeline`,type:`resize`,height:t},`*`)}}catch{}}function _(){let e=document.getElementById(`lightbox`),t=document.getElementById(`lightbox-body`),n=document.getElementById(`lightbox-close`);function r(n,r,i){t.innerHTML=``,n===`image`?t.innerHTML=`
        <img src="${u(r)}" alt="${u(i||``)}"/>
        ${i?`<div class="lightbox-caption">${u(i)}</div>`:``}`:n===`video`&&(t.innerHTML=`
        <iframe src="${u(r)}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>
        ${i?`<div class="lightbox-caption">${u(i)}</div>`:``}`),e.classList.add(`open`)}function i(){e.classList.remove(`open`),setTimeout(()=>{t.innerHTML=``},300)}n.addEventListener(`click`,i),e.addEventListener(`click`,t=>{t.target===e&&i()}),document.addEventListener(`keydown`,t=>{t.key===`Escape`&&e.classList.contains(`open`)&&i()}),document.addEventListener(`click`,e=>{let t=e.target.closest(`[data-lightbox="image"]`);if(t){r(`image`,t.dataset.src,t.dataset.caption);return}let n=e.target.closest(`[data-lightbox="video"]`);n&&r(`video`,n.dataset.embed,n.dataset.caption)})}function v(e){let t=document.getElementById(`stat-total`),n=document.getElementById(`stat-hard-law`),r=document.getElementById(`stat-military`),i=document.getElementById(`stat-sources`),a=e.filter(e=>e.bindingStatus===`Binding Hard Law`).length,o=e.filter(e=>e.bindingStatus===`Military Policy & IHL`||e.category===`Military Policy`).length,s=e.reduce((e,t)=>e+(t.sources?t.sources.length:0),0);t&&(t.textContent=e.length),n&&(n.textContent=a),r&&(r.textContent=o),i&&(i.textContent=s)}function y(){let n=o.trim().toLowerCase();t=e.filter(e=>!(r!==`all`&&e.bindingStatus!==r||i!==`all`&&e.region!==i||a!==`all`&&e.era!==a||n&&![e.year,e.title,e.description,e.category,e.jurisdiction,e.bindingStatus,e.era,...e.keyProvisions||[],...e.themes||[],...(e.sources||[]).map(e=>`${e.label||``} ${e.authority||``}`)].join(` `).toLowerCase().includes(n)));let s=document.getElementById(`results-counter`);s&&(s.textContent=`Showing ${t.length} of ${e.length} milestones`);let c=document.getElementById(`empty-state`);c&&(c.style.display=t.length===0?`block`:`none`),b()}function b(){let e=document.getElementById(`timeline-view-section`),r=document.getElementById(`macro-view-section`),i=document.getElementById(`table-view-section`),a=document.getElementById(`analytics-view-section`),o=document.getElementById(`era-jump-bar`);if(t.length===0){e.style.display=`none`,r.style.display=`none`,i.style.display=`none`,a&&(a.style.display=`none`),g();return}n===`timeline`?(e.style.display=`block`,r.style.display=`none`,i.style.display=`none`,a&&(a.style.display=`none`),o&&(o.style.display=`flex`),C(t)):n===`macro`?(e.style.display=`none`,r.style.display=`block`,i.style.display=`none`,a&&(a.style.display=`none`),o&&(o.style.display=`flex`),w(t)):n===`table`?(e.style.display=`none`,r.style.display=`none`,i.style.display=`block`,a&&(a.style.display=`none`),o&&(o.style.display=`none`),T(t)):n===`analytics`&&(e.style.display=`none`,r.style.display=`none`,i.style.display=`none`,a&&(a.style.display=`block`),o&&(o.style.display=`none`),E(t)),setTimeout(g,100)}function x(e){let t=e.keyProvisions||[],n=e.themes||[];return t.length===0&&n.length===0?``:`<div class="provisions-wrap">${t.map(e=>`<span class="provision-pill">⚖️ ${u(e)}</span>`).join(``)}${n.map(e=>`<button type="button" class="theme-pill" data-theme-filter="${u(e)}" title="Filter timeline by theme: ${u(e)}"># ${u(e)}</button>`).join(``)}</div>`}function S(e){return`
    <div class="card-utility-bar">
      <button type="button" class="card-util-btn" data-cite-id="${u(e.id)}" title="Copy formatted APA / Legal academic citation">
        📋 Cite APA / Legal
      </button>
      <a href="https://aviperera.com/ai-policy-tracker/" target="_top" class="card-util-btn" title="Explore live national &amp; international AI laws on the Global AI Policy Tracker map">
        🌍 View on Policy Map ↗
      </a>
    </div>
  `}function C(e){let t=document.getElementById(`events-wrapper`);t.innerHTML=``;let n=null;e.forEach((r,i)=>{if(r.era&&r.era!==n){n=r.era;let i=e.filter(e=>e.era===n).length,a=document.createElement(`div`);a.className=`era-divider`,a.id=m(n),a.innerHTML=`
        <div class="era-divider-pill">
          <span>${u(n)}</span>
          <span class="era-divider-count">${i} milestones</span>
        </div>
      `,t.appendChild(a)}let a=i%2==0?`left`:`right`,o=document.createElement(`div`);o.className=`event-row ${a}`;let s=h(r.sources),c=x(r),d=S(r),p=f(r.bindingStatus);o.innerHTML=`
      <div class="event-node ${l?`active`:``}"></div>
      <div class="event-card ${l?``:`gsap-init-hidden`}">
        <div class="event-top-meta">
          <div class="event-header">
            <div class="event-year">${u(r.year)}</div>
            <div class="event-jurisdiction-wrap">
              ${r.flag?`<span class="event-flag"><span class="fi fi-${u(r.flag)}"></span></span>`:``}
              <span>${u(r.jurisdiction||``)}</span>
            </div>
          </div>
          <div class="event-badges-right">
            ${r.bindingStatus?`<span class="binding-badge ${p}">${u(r.bindingStatus)}</span>`:``}
            <span class="event-category">${u(r.category)}</span>
          </div>
        </div>
        <h2 class="event-title">${u(r.title)}</h2>
        <p class="event-description">${u(r.description)}</p>
        ${c}
        ${s}
        ${d}
      </div>
    `,t.appendChild(o)}),k()}function w(e){let t=document.getElementById(`macro-wrapper`);t.innerHTML=``;let n=[],r=new Map;for(let t of e){let e=t.era||`General Timeline`;r.has(e)||(r.set(e,[]),n.push(e)),r.get(e).push(t)}for(let e of n){let n=r.get(e),i=document.createElement(`div`);i.className=`macro-era-block`,i.id=m(e);let a=``;for(let e of n){let t=f(e.bindingStatus),n=(e.sources||[]).filter(e=>e.type===`link`).map(e=>`<a href="${u(e.url)}" target="_blank" rel="noopener noreferrer" class="macro-source-pill" title="${u(e.authority||``)}">↗ ${u(e.label)}</a>`).join(``),r=(e.keyProvisions||[]).slice(0,2).map(e=>`<span class="provision-pill" style="font-size:0.66rem;padding:2px 7px;">⚖️ ${u(e)}</span>`).join(``);a+=`
        <div class="macro-card">
          <div>
            <div class="event-top-meta" style="margin-bottom: 8px;">
              <div class="event-header">
                <span class="event-year" style="font-size: 0.82rem; padding: 3px 10px;">${u(e.year)}</span>
                <span class="event-jurisdiction-wrap" style="font-size: 0.72rem;">
                  ${e.flag?`<span class="event-flag"><span class="fi fi-${u(e.flag)}"></span></span>`:``}
                  <span>${u(e.jurisdiction||``)}</span>
                </span>
              </div>
              <span class="binding-badge ${t}">${u(e.bindingStatus||e.category)}</span>
            </div>
            <h3 class="macro-card-title">${u(e.title)}</h3>
            <p class="macro-card-desc">${u(e.description)}</p>
            ${r?`<div class="provisions-wrap" style="margin-bottom:8px;">${r}</div>`:``}
          </div>
          <div class="macro-card-sources">${n}</div>
        </div>
      `}i.innerHTML=`
      <div class="macro-era-header">
        <h2 class="macro-era-title">⏳ ${u(e)}</h2>
        <span class="era-divider-count">${n.length} milestones</span>
      </div>
      <div class="macro-grid">${a}</div>
    `,t.appendChild(i)}}function T(e){let t=document.getElementById(`table-body`);t.innerHTML=``;let n=[...e].sort((e,t)=>{let n=e[s]??``,r=t[s]??``;return typeof n==`number`&&typeof r==`number`?c?n-r:r-n:c?String(n).localeCompare(String(r)):String(r).localeCompare(String(n))});for(let e of n){let n=document.createElement(`tr`),r=f(e.bindingStatus),i=(e.sources||[]).filter(e=>e.type===`link`).map(e=>`
        <a href="${u(e.url)}" target="_blank" rel="noopener noreferrer" class="table-source-link">
          <span>↗ ${u(e.label)}</span>
        </a>`).join(``),a=(e.keyProvisions||[]).map(e=>`<span class="provision-pill" style="font-size:0.65rem;padding:2px 6px;">⚖️ ${u(e)}</span>`).join(``);n.innerHTML=`
      <td class="table-year">${u(e.year)}</td>
      <td>
        <div class="table-title">${u(e.title)}</div>
        <div style="font-size: 0.82rem; color: #94a3b8; max-width: 540px; margin-bottom: 6px;">${u(e.description)}</div>
        ${a?`<div class="provisions-wrap" style="margin-bottom:0;">${a}</div>`:``}
      </td>
      <td style="white-space: nowrap;">
        <div class="event-jurisdiction-wrap">
          ${e.flag?`<span class="event-flag"><span class="fi fi-${u(e.flag)}"></span></span>`:``}
          <span>${u(e.jurisdiction||``)}</span>
        </div>
      </td>
      <td><span class="binding-badge ${r}">${u(e.bindingStatus||``)}</span></td>
      <td><span class="event-category">${u(e.category)}</span></td>
      <td><div class="table-sources-list">${i}</div></td>
    `,t.appendChild(n)}}function E(e){let t=document.getElementById(`analytics-wrapper`);if(!t)return;let n=e.length||1,r=[`Foundational Law & Theory (1899–1989)`,`Early Digital & Autonomous Norms (1990–2016)`,`National Strategies & Soft Law (2017–2021)`,`Generative AI & Global Summits (2022–2023)`,`Binding Hard Law & Treaty Era (2024–2028)`].map(t=>{let r=e.filter(e=>e.era===t).length,i=Math.round(r/n*100);return`
        <div class="analytics-bar-row" data-analytics-era="${u(t)}" title="Click to filter timeline by ${u(t)}">
          <div class="analytics-bar-top">
            <span>${u(t)}</span>
            <span class="analytics-bar-count">${r} milestones (${i}%) →</span>
          </div>
          <div class="analytics-bar-track">
            <div class="analytics-bar-fill" style="width: ${Math.max(i,4)}%;"></div>
          </div>
        </div>
      `}).join(``),i={};e.forEach(e=>{let t=e.bindingStatus||`Other`;i[t]=(i[t]||0)+1});let a={"Binding Hard Law":`#34d399`,"Military Policy & IHL":`#fb7185`,"Soft Law & Standards":`#c084fc`,"National Strategy":`#fbbf24`,"Summit & Conference":`#38bdf8`,"Foundational & Audit":`#94a3b8`},o=Object.entries(i).sort((e,t)=>t[1]-e[1]).map(([e,t])=>{let r=Math.round(t/n*100),i=a[e]||`#38bdf8`;return`
        <div class="analytics-bar-row" data-analytics-status="${u(e)}" title="Click to filter timeline by ${u(e)}">
          <div class="analytics-bar-top">
            <span>${u(e)}</span>
            <span class="analytics-bar-count" style="color:${i};">${t} (${r}%) →</span>
          </div>
          <div class="analytics-bar-track">
            <div class="analytics-bar-fill" style="width: ${Math.max(r,4)}%; background: ${i};"></div>
          </div>
        </div>
      `}).join(``),s={};e.forEach(e=>{let t=e.region||`International / UN`;s[t]=(s[t]||0)+1});let c=Object.entries(s).sort((e,t)=>t[1]-e[1]).map(([e,t])=>{let r=Math.round(t/n*100);return`
        <div class="analytics-bar-row" data-analytics-region="${u(e)}" title="Click to filter timeline by ${u(e)}">
          <div class="analytics-bar-top">
            <span>${u(e)}</span>
            <span class="analytics-bar-count">${t} (${r}%) →</span>
          </div>
          <div class="analytics-bar-track">
            <div class="analytics-bar-fill" style="width: ${Math.max(r,4)}%;"></div>
          </div>
        </div>
      `}).join(``);t.innerHTML=`
    <div class="analytics-grid-2">
      <div class="analytics-card">
        <div class="analytics-card-header">
          <div>
            <h3 class="analytics-card-title">⏳ Chronological Velocity by Historical Era</h3>
            <span class="analytics-card-sub">Click any era bar to filter &amp; inspect milestones</span>
          </div>
        </div>
        ${r}
      </div>

      <div class="analytics-card">
        <div class="analytics-card-header">
          <div>
            <h3 class="analytics-card-title">⚖️ Legal Force &amp; Binding Instrument Breakdown</h3>
            <span class="analytics-card-sub">From voluntary ethics principles to enforceable hard law &amp; treaties</span>
          </div>
        </div>
        ${o}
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
        ${[{name:`Military AI & LAWS`,icon:`🛡️`,desc:`Martens Clause, Art. 36 reviews, UN CCW GGE, UNGA Res. 78/241 & 79/239, DoD 3000.09, REAIM.`},{name:`Frontier & GPAI Safety`,icon:`🚀`,desc:`10²⁵ FLOPs systemic risk thresholds, Bletchley/Seoul/Paris summits, AI Safety Institutes, GPAI Code.`},{name:`Liability & High-Risk Compliance`,icon:`⚖️`,desc:`EU AI Act conformity assessments, Revised Product Liability Directive, Colorado SB 205.`},{name:`Human Rights & Non-Discrimination`,icon:`🏛️`,desc:`CoE Framework Convention (CETS 225), UNESCO Recommendation, NYC Local Law 144 bias audits.`},{name:`Generative AI & Provenance`,icon:`🔍`,desc:`Mandatory synthetic content watermarking, C2PA provenance, China Deep Synthesis & Labeling Measures.`},{name:`Data Privacy & Biometrics`,icon:`🔐`,desc:`GDPR Art. 22 automated profiling restrictions, real-time biometric categorization bans, border IT.`}].map(t=>{let n=e.filter(e=>(e.themes||[]).includes(t.name)).length;return`
        <div class="analytics-theme-card" data-theme-filter="${u(t.name)}">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
            <span style="font-size:1.3rem;">${t.icon}</span>
            <span class="era-divider-count">${n} milestones →</span>
          </div>
          <div style="font-weight:700;font-size:0.95rem;color:#f8fafc;margin-bottom:6px;">${u(t.name)}</div>
          <div style="font-size:0.78rem;color:#94a3b8;line-height:1.45;">${u(t.desc)}</div>
        </div>
      `}).join(``)}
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
        ${c}
      </div>

      <div class="analytics-card">
        <div class="analytics-card-header">
          <div>
            <h3 class="analytics-card-title">📅 Statutory Enforcement Roadmap (2024–2030)</h3>
            <span class="analytics-card-sub">Phased statutory compliance deadlines in force &amp; upcoming</span>
          </div>
        </div>
        <div class="roadmap-grid">
          <div class="roadmap-step">
            <div class="roadmap-date">SEP 2024 • CETS NO. 225</div>
            <div class="roadmap-title">CoE AI Framework Convention</div>
            <div class="roadmap-desc">First legally binding international AI treaty opened for signature in Vilnius.</div>
          </div>
          <div class="roadmap-step">
            <div class="roadmap-date">FEB 2025 • EU AI ACT CH. II</div>
            <div class="roadmap-title">Prohibited AI Bans Enforceable</div>
            <div class="roadmap-desc">Social scoring, untargeted facial scraping &amp; manipulative AI banned (€35M / 7% fines).</div>
          </div>
          <div class="roadmap-step">
            <div class="roadmap-date">AUG 2025 • EU AI ACT CH. V</div>
            <div class="roadmap-title">GPAI &amp; Frontier Model Rules</div>
            <div class="roadmap-desc">Binding transparency, copyright &amp; 10²⁵ FLOPs systemic-risk rules take effect.</div>
          </div>
          <div class="roadmap-step">
            <div class="roadmap-date">DEC 2025 &bull; US EO 14365</div>
            <div class="roadmap-title">DOJ State-Preemption Task Force</div>
            <div class="roadmap-desc">Federal order suing state AI safeguards while Congress has zero omnibus AI law.</div>
          </div>
          <div class="roadmap-step">
            <div class="roadmap-date">JAN 2026 &bull; SOUTH KOREA</div>
            <div class="roadmap-title">Korea AI Basic Act In Force</div>
            <div class="roadmap-desc">Mandatory high-impact AI safety duties &amp; generative AI watermarking take effect.</div>
          </div>
          <div class="roadmap-step">
            <div class="roadmap-date">AUG 2026 &bull; EU AI ACT ANNEX III</div>
            <div class="roadmap-title">High-Risk AI General Application</div>
            <div class="roadmap-desc">Full conformity assessments, FRIAs &amp; national sandboxes enforceable across 27 states.</div>
          </div>
          <div class="roadmap-step">
            <div class="roadmap-date">OCT–NOV 2026 &bull; UNGA L.37 &amp; CCW REVCON</div>
            <div class="roadmap-title">AWS Treaty Vote (163–5–9) vs. CCW Stall</div>
            <div class="roadmap-desc">UNGA backs two-tier LAWS treaty while 7th CCW RevCon delays without binding commitment.</div>
          </div>
          <div class="roadmap-step">
            <div class="roadmap-date">DEC 2026 &bull; DIRECTIVE 2024/2853</div>
            <div class="roadmap-title">EU Strict AI Product Liability</div>
            <div class="roadmap-desc">National transposition deadline for strict civil liability over defective AI software.</div>
          </div>
          <div class="roadmap-step">
            <div class="roadmap-date">JAN 2027 &bull; COLORADO SB 26-189</div>
            <div class="roadmap-title">Repealed SB 24-205 Replaced</div>
            <div class="roadmap-desc">After industry challenges, narrower ADMT rules replace repealed 2024 AI Act.</div>
          </div>
        </div>
      </div>
    </div>
  `}var D=null,O=!1;function k(){D&&=(D.disconnect(),null);let e=document.getElementById(`timeline-progress`),t=document.querySelectorAll(`.event-card`),n=document.querySelectorAll(`.event-node`);if(l||window.matchMedia&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches){e&&(e.style.height=`100%`),t.forEach(e=>{e.classList.remove(`gsap-init-hidden`),e.style.opacity=`1`,e.style.transform=`none`}),n.forEach(e=>e.classList.add(`active`));return}if(`IntersectionObserver`in window?(D=new IntersectionObserver(e=>{e.forEach(e=>{if(!e.isIntersecting)return;let t=e.target,n=t.querySelector(`.event-card`),r=t.querySelector(`.event-node`);n&&(n.classList.remove(`gsap-init-hidden`),n.style.opacity=`1`,n.style.transform=`none`),r&&r.classList.add(`active`),D.unobserve(t)})},{threshold:.01,rootMargin:`120px 0px 120px 0px`}),document.querySelectorAll(`.event-row`).forEach(e=>{if(e.getBoundingClientRect().top<window.innerHeight+120){let t=e.querySelector(`.event-card`),n=e.querySelector(`.event-node`);t&&(t.classList.remove(`gsap-init-hidden`),t.style.opacity=`1`,t.style.transform=`none`),n&&n.classList.add(`active`)}else D.observe(e)})):(t.forEach(e=>e.classList.remove(`gsap-init-hidden`)),n.forEach(e=>e.classList.add(`active`))),!O){O=!0;let e=!1,t=()=>{e=!1;let t=document.getElementById(`timeline-progress`),n=document.querySelector(`.timeline-section`);if(!t||!n||n.style.display===`none`)return;let r=n.getBoundingClientRect(),i=Math.max(1,r.height-window.innerHeight*.45),a=Math.max(0,window.innerHeight*.55-r.top),o=Math.min(100,a/i*100);t.style.height=o.toFixed(1)+`%`};window.addEventListener(`scroll`,()=>{e||(e=!0,requestAnimationFrame(t))},{passive:!0}),t()}}function A(e){l=typeof e==`boolean`?e:!l,document.body.classList.toggle(`snapshot-mode`,l);let t=document.getElementById(`toggle-snapshot-btn`),r=document.getElementById(`snapshot-btn-label`),i=document.getElementById(`snapshot-breakout-btn`);if(t&&t.classList.toggle(`active`,l),r&&(r.textContent=l?`Exit Screenshot Mode`:`Full-Page Screenshot Mode`),i){let e=window.self!==window.top;i.style.display=l&&e?`inline-flex`:`none`,i.href=window.location.origin+window.location.pathname+`?snapshot=1`}n===`timeline`&&k(),setTimeout(g,100)}function j(n){let r=t.length>0?t:e,i=new Date().toISOString().slice(0,10);if(n===`print`){A(!0),setTimeout(()=>window.print(),250);return}if(n===`json`){M(new Blob([JSON.stringify(r,null,2)],{type:`application/json;charset=utf-8;`}),`avi-perera-ai-policy-timeline-${i}.json`);return}if(n===`csv`){let e=[`ID`,`Date / Year`,`Historical Era`,`Milestone / Instrument Title`,`Jurisdiction`,`Region`,`Legal Force / Binding Status`,`Category`,`Description`,`Official Primary Sources`],t=e=>`"${String(e??``).replace(/"/g,`""`)}"`,n=r.map(e=>{let n=(e.sources||[]).filter(e=>e.type===`link`).map(e=>`${e.label} (${e.authority||`Official`}): ${e.url}`).join(` | `);return[e.id,e.year,e.era||``,e.title,e.jurisdiction||``,e.region||``,e.bindingStatus||``,e.category||``,e.description||``,n].map(t).join(`,`)}),a=`﻿`+[e.map(t).join(`,`),...n].join(`\r
`);M(new Blob([a],{type:`text/csv;charset=utf-8;`}),`avi-perera-ai-policy-timeline-${i}.csv`);return}if(n===`xls`){let e=``;for(let t of r){let n=(t.sources||[]).filter(e=>e.type===`link`).map(e=>`<a href="${u(e.url)}">${u(e.label)} (${u(e.authority||`Source`)})</a>`).join(`<br style="mso-data-placement:same-cell;"/>`);e+=`
        <tr>
          <td style="text-align:center; font-weight:bold;">${u(t.year)}</td>
          <td>${u(t.era||``)}</td>
          <td style="font-weight:bold;">${u(t.title)}</td>
          <td>${u(t.jurisdiction||``)}</td>
          <td>${u(t.region||``)}</td>
          <td style="font-weight:bold;">${u(t.bindingStatus||``)}</td>
          <td>${u(t.category||``)}</td>
          <td>${u(t.description||``)}</td>
          <td>${n}</td>
        </tr>`}let t=`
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
            ${e}
          </tbody>
        </table>
      </body>
      </html>`;M(new Blob([`﻿`,t],{type:`application/vnd.ms-excel;charset=utf-8;`}),`avi-perera-ai-policy-timeline-${i}.xls`)}}function M(e,t){let n=URL.createObjectURL(e),r=document.createElement(`a`);r.href=n,r.download=t,document.body.appendChild(r),r.click(),document.body.removeChild(r),setTimeout(()=>URL.revokeObjectURL(n),1e3)}function N(){let u=document.querySelectorAll(`.view-tab`);u.forEach(e=>{e.addEventListener(`click`,()=>{u.forEach(e=>{e.classList.remove(`active`),e.setAttribute(`aria-selected`,`false`)}),e.classList.add(`active`),e.setAttribute(`aria-selected`,`true`),n=e.dataset.view,b()})});let d=document.getElementById(`search-input`),f=document.getElementById(`search-clear`);d&&d.addEventListener(`input`,e=>{o=e.target.value,f&&(f.style.display=o?`block`:`none`),y()}),f&&f.addEventListener(`click`,()=>{d.value=``,o=``,f.style.display=`none`,y()});let p=document.getElementById(`region-filter`);p&&p.addEventListener(`change`,e=>{i=e.target.value,y()});let h=document.getElementById(`era-filter`);h&&h.addEventListener(`change`,e=>{a=e.target.value,y()});let g=document.querySelectorAll(`.status-pill`);g.forEach(e=>{e.addEventListener(`click`,()=>{g.forEach(e=>e.classList.remove(`active`)),e.classList.add(`active`),r=e.dataset.status,y()})});let _=document.getElementById(`reset-filters-btn`);_&&_.addEventListener(`click`,()=>{r=`all`,i=`all`,a=`all`,o=``,d&&(d.value=``),f&&(f.style.display=`none`),p&&(p.value=`all`),h&&(h.value=`all`),g.forEach(e=>e.classList.toggle(`active`,e.dataset.status===`all`)),y()}),document.querySelectorAll(`[data-era-jump]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=m(e.dataset.eraJump),n=document.getElementById(t);n&&n.scrollIntoView({behavior:`smooth`,block:`start`})})}),document.querySelectorAll(`.policy-table th[data-sort]`).forEach(e=>{e.addEventListener(`click`,()=>{let n=e.dataset.sort;s===n?c=!c:(s=n,c=!0),T(t)})});let v=document.getElementById(`toggle-snapshot-btn`),x=document.getElementById(`snapshot-exit-btn`),S=document.getElementById(`snapshot-print-btn`);v&&v.addEventListener(`click`,()=>A()),x&&x.addEventListener(`click`,()=>A(!1)),S&&S.addEventListener(`click`,()=>window.print()),window.addEventListener(`beforeprint`,()=>{l||A(!0)});let C=document.getElementById(`export-menu-btn`),w=document.getElementById(`export-menu`);C&&w&&(C.addEventListener(`click`,e=>{e.stopPropagation(),w.classList.toggle(`open`)}),document.addEventListener(`click`,()=>{w.classList.remove(`open`)}),w.querySelectorAll(`[data-export]`).forEach(e=>{e.addEventListener(`click`,t=>{t.stopPropagation(),w.classList.remove(`open`),j(e.dataset.export)})}));let E=new URLSearchParams(window.location.search);E.get(`snapshot`)===`1`&&A(!0);let D=E.get(`view`);D&&[`timeline`,`macro`,`table`,`analytics`].includes(D)&&(n=D,u.forEach(e=>e.classList.toggle(`active`,e.dataset.view===D))),document.addEventListener(`click`,t=>{let s=t.target.closest(`[data-cite-id]`);if(s){let t=s.dataset.citeId,n=e.find(e=>String(e.id)===String(t));if(n){let e=(n.sources||[]).find(e=>e.type===`link`)?.url||`https://aviperera.com/ai-policy-timeline/`,t=`${n.jurisdiction||`International`}. (${n.year}). ${n.title} [${n.bindingStatus||n.category}]. Primary Source: ${e}. Retrieved from Avi Perera AI Policy Timeline (https://aviperera.com/ai-policy-timeline/).`;navigator.clipboard.writeText(t).then(()=>{let e=s.innerHTML;s.innerHTML=`✓ Citation Copied!`,s.style.color=`#34d399`,s.style.borderColor=`rgba(52, 211, 153, 0.45)`,setTimeout(()=>{s.innerHTML=e,s.style.color=``,s.style.borderColor=``},1800)})}return}let c=t.target.closest(`[data-theme-filter]`);if(c){let e=c.dataset.themeFilter;o=e,d&&(d.value=e),f&&(f.style.display=`block`),n=`timeline`,u.forEach(e=>e.classList.toggle(`active`,e.dataset.view===`timeline`)),y();return}let l=t.target.closest(`[data-analytics-era]`);if(l){let e=l.dataset.analyticsEra;a=e,h&&(h.value=e),n=`timeline`,u.forEach(e=>e.classList.toggle(`active`,e.dataset.view===`timeline`)),y();return}let m=t.target.closest(`[data-analytics-status]`);if(m){let e=m.dataset.analyticsStatus;r=e,g.forEach(t=>t.classList.toggle(`active`,t.dataset.status===e)),n=`timeline`,u.forEach(e=>e.classList.toggle(`active`,e.dataset.view===`timeline`)),y();return}let _=t.target.closest(`[data-analytics-region]`);if(_){let e=_.dataset.analyticsRegion;i=e,p&&(p.value=e),n=`timeline`,u.forEach(e=>e.classList.toggle(`active`,e.dataset.view===`timeline`)),y()}});let O=document.getElementById(`back-to-top-btn`);O&&(window.addEventListener(`scroll`,()=>{window.scrollY>500?O.classList.add(`visible`):O.classList.remove(`visible`)},{passive:!0}),O.addEventListener(`click`,()=>{window.scrollTo({top:0,behavior:`smooth`})}))}async function P(){try{let n=`v=${new Date().getTime()}`,r=[...window.TIMELINE_DATA_URLS||[],`./data/timeline.json?${n}`,`https://a-vip.github.io/ai-policy-timeline/data/timeline.json?${n}`],i=null;for(let e of r)try{let t=await fetch(e);if(t.ok){i=await t.json();break}}catch{}if(!i)throw Error(`Failed to fetch timeline data`);if(e=i,t=[...e],v(e),y(),typeof ResizeObserver<`u`){let e=new ResizeObserver(()=>g()),t=document.querySelector(`.app-container`);t&&e.observe(t)}window.addEventListener(`resize`,g)}catch(e){console.error(`Error initializing timeline:`,e)}}function F(){document.querySelectorAll(`.glow-hover`).forEach(e=>{e.addEventListener(`mousemove`,t=>{let n=e.getBoundingClientRect(),r=t.clientX-n.left,i=t.clientY-n.top;e.style.setProperty(`--mouse-x`,`${r}px`),e.style.setProperty(`--mouse-y`,`${i}px`)})})}function I(){let e=document.getElementById(`support-modal`),t=document.getElementById(`open-support-btn`),n=document.getElementById(`close-support-btn`),r=document.getElementById(`copy-link-btn`);!e||!t||!n||(t.addEventListener(`click`,()=>e.classList.add(`open`)),n.addEventListener(`click`,()=>e.classList.remove(`open`)),e.addEventListener(`click`,t=>{t.target===e&&e.classList.remove(`open`)}),r&&r.addEventListener(`click`,()=>{navigator.clipboard.writeText(`https://aviperera.com/ai-policy-timeline/`).then(()=>{let e=r.innerHTML;r.innerHTML=`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg> LINK COPIED!`,r.style.color=`#4ade80`,r.style.borderColor=`rgba(74, 222, 128, 0.3)`,setTimeout(()=>{r.innerHTML=e,r.style.color=``,r.style.borderColor=``},2e3)})}))}document.addEventListener(`DOMContentLoaded`,()=>{N(),I(),F(),_(),P()});