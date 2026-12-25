(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})(),typeof gsap<`u`&&typeof ScrollTrigger<`u`&&gsap.registerPlugin(ScrollTrigger);var e=[],t=[],n=`timeline`,r=`all`,i=`all`,a=`all`,o=`all`,s=`all`,c=``,l=`balanced`,u=`sortYear`,d=!0,f=!1,p=`apa`,m={all:{label:`Complete Chronology (1899–2030)`,desc:`Every verified treaty, law, court ruling, summit, and AI milestone chronologically.`,match:()=>!0},rights:{label:`🔐 Your Privacy, Deepfakes & Everyday Rights`,desc:`Follow how privacy laws, bans on deepfake abuse & nudifiers, and court rulings protect ordinary citizens.`,match:e=>{let t=e.affectedGroups||[],n=(e.themes||[]).join(` `).toLowerCase();return t.includes(`Privacy & Civil Rights`)||n.includes(`privacy`)||n.includes(`provenance`)||[`22`,`68`,`82`,`83`,`84`,`85`,`99`,`103`,`106`,`107`,`115`,`116`].includes(String(e.id))}},creators:{label:`🎨 Workers, Creators, Hiring & Copyright`,desc:`See how strikes, workplace bias statutes, voice-cloning bans, and $1.5B copyright rulings protect creators & workers.`,match:e=>(e.affectedGroups||[]).includes(`Workers & Creators`)||[`42`,`104`,`105`,`107`,`108`,`112`,`114`].includes(String(e.id))},laws:{label:`🛡️ Killer Robots & Rules of War (LAWS)`,desc:`Trace autonomous weapons governance from the 1899 Martens Clause and Geneva Art. 36 to the Nov 2026 UN CCW Review Conference.`,match:e=>e.bindingStatus===`Military Policy & IHL`||(e.themes||[]).includes(`Military AI & LAWS`)||e.category===`Military Policy`},courts:{label:`⚖️ Landmark Court Rulings & Legal Precedents`,desc:`Explore binding courtroom battles that held airlines, police forces, governments, and frontier AI labs accountable.`,match:e=>e.category===`Judicial Precedent`||[`82`,`83`,`84`,`85`,`86`,`93`,`100`,`104`,`106`,`108`,`114`].includes(String(e.id))},recent:{label:`🚀 Major 2025–2026 Turning Points`,desc:`Focused brief of binding laws taking effect, EU Digital Omnibus changes, US deregulation lawsuits, and UN summits in 2025–2026.`,match:e=>Number(e.sortYear)>=2025&&Number(e.sortYear)<2027}};function h(e){return e?String(e).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`):``}function g(e){if(!e)return null;for(let t of[/(?:youtube\.com\/watch\?v=)([a-zA-Z0-9_-]{11})/,/(?:youtu\.be\/)([a-zA-Z0-9_-]{11})/,/(?:youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,/(?:youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/]){let n=e.match(t);if(n)return n[1]}return null}function _(e){switch(e){case`Binding Hard Law`:return`hard-law`;case`Military Policy & IHL`:return`military-ihl`;case`Soft Law & Standards`:return`soft-law`;case`National Strategy`:return`national-strategy`;case`Summit & Conference`:return`summit-conf`;default:return`foundational`}}function v(e){try{return new URL(e).hostname.replace(/^www\./,``)}catch{return`Official Source`}}function y(e){return`era-`+String(e||`general`).toLowerCase().replace(/[^a-z0-9]+/g,`-`).replace(/^-|-$/g,``)}function b(e){if(!e||e.length===0)return``;let t=e.filter(e=>e.type===`link`),n=e.filter(e=>e.type===`image`),r=e.filter(e=>e.type===`video`),i=`
    <div class="sources-section sources-section-collapsible">
      <button type="button" class="sources-toggle-btn" aria-expanded="false">
        <span class="sources-label-left">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-1px;margin-right:4px;">
            <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
            <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
          </svg>
          Official Sources &amp; Primary Texts (${t.length})
        </span>
        <span class="sources-toggle-hint" style="font-family:'JetBrains Mono',monospace;font-size:0.68rem;color:#38bdf8;">Show &darr;</span>
      </button>
      <div class="sources-collapsible-body">`;if(t.length>0){i+=`<div class="sources-links">`;for(let e of t){let t=e.authority||v(e.url),n=e.badge||`Primary Reference`;i+=`
        <a href="${h(e.url)}" target="_blank" rel="noopener noreferrer" class="source-link-card">
          <div class="source-link-main">
            <svg class="source-link-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
              <polyline points="15 3 21 3 21 9"/>
              <line x1="10" y1="14" x2="21" y2="3"/>
            </svg>
            <div class="source-link-text">
              <span class="source-link-title">${h(e.label)}</span>
              <span class="source-link-authority">${h(t)}</span>
            </div>
          </div>
          <span class="source-badge-pill">${h(n)}</span>
        </a>`}i+=`</div>`}if(n.length>0||r.length>0){i+=`<div class="sources-media">`;for(let e of n)i+=`
        <div class="source-image-thumb" data-lightbox="image" data-src="${h(e.url)}" data-caption="${h(e.label||``)}${e.credit?` — `+h(e.credit):``}">
          <img src="${h(e.url)}" alt="${h(e.label||``)}" loading="lazy"/>
          <div class="thumb-overlay">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="15 3 21 3 21 9"/>
              <line x1="14" y1="10" x2="21" y2="3"/>
              <path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5"/>
            </svg>
          </div>
        </div>`;for(let e of r){let t=g(e.url),n=t?`https://img.youtube.com/vi/${t}/mqdefault.jpg`:``,r=t?`https://www.youtube-nocookie.com/embed/${t}?autoplay=1&rel=0`:e.url;i+=`
        <div class="source-video-thumb" data-lightbox="video" data-embed="${h(r)}" data-caption="${h(e.label||``)}">
          ${n?`<img src="${h(n)}" alt="${h(e.label||``)}" loading="lazy"/>`:``}
          <div class="video-play-btn">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z"/>
            </svg>
          </div>
          <div class="source-video-label">${h(e.label||``)}</div>
        </div>`}i+=`</div>`}return i+=`</div></div>`,i}function x(e){let t=e.plainEnglish||``,n=e.whyItMatters||``,r=e.affectedGroups||[];if(!t&&!n&&r.length===0)return``;let i=r.map(e=>`<button type="button" class="audience-pill" data-audience-pick="${h(e)}" title="Filter milestones affecting ${h(e)}">👥 ${h(e)}</button>`).join(``);return`
    ${i?`<div class="audience-pills-row">${i}</div>`:``}
    ${t||n?`
      <div class="plain-english-box">
        <span class="pe-eyebrow">💡 In Plain English</span>
        ${t?`<p class="pe-summary">${h(t)}</p>`:``}
        ${n?`<p class="pe-why"><strong>Why it matters:</strong> ${h(n)}</p>`:``}
      </div>`:``}
    <div class="legal-details-wrap">
      <button type="button" class="legal-details-toggle" data-toggle-legal>📄 Show Full Legal &amp; Historical Detail &darr;</button>
    </div>
  `}function S(e){let t=String(e.jurisdiction||``);for(let[e,n]of Object.entries({"United States":`United States`,"European Union":`European Union`,"South Korea":`South Korea`,China:`China`,"United Kingdom":`United Kingdom`,Canada:`Canada`,Japan:`Japan`,Brazil:`Brazil`,Vietnam:`Vietnam`,Rwanda:`Rwanda`,India:`India`,Singapore:`Singapore`}))if(t.includes(e))return`https://aviperera.com/ai-policy-tracker/?country=${encodeURIComponent(n)}`;return`https://aviperera.com/ai-policy-tracker/`}function C(){try{if(window.parent&&window.parent!==window){let e=document.querySelector(`.app-container`),t=e?Math.ceil(e.getBoundingClientRect().height):Math.max(document.body.scrollHeight,document.documentElement.scrollHeight);window.parent.postMessage({source:`ai-policy-timeline`,type:`resize`,height:t},`*`)}}catch{}}function w(){let e=document.getElementById(`lightbox`),t=document.getElementById(`lightbox-body`),n=document.getElementById(`lightbox-close`);function r(n,r,i){t.innerHTML=``,n===`image`?t.innerHTML=`
        <img src="${h(r)}" alt="${h(i||``)}"/>
        ${i?`<div class="lightbox-caption">${h(i)}</div>`:``}`:n===`video`&&(t.innerHTML=`
        <iframe src="${h(r)}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>
        ${i?`<div class="lightbox-caption">${h(i)}</div>`:``}`),e.classList.add(`open`)}function i(){e.classList.remove(`open`),setTimeout(()=>{t.innerHTML=``},300)}n.addEventListener(`click`,i),e.addEventListener(`click`,t=>{t.target===e&&i()}),document.addEventListener(`keydown`,t=>{t.key===`Escape`&&e.classList.contains(`open`)&&i()}),document.addEventListener(`click`,e=>{let t=e.target.closest(`[data-lightbox="image"]`);if(t){r(`image`,t.dataset.src,t.dataset.caption);return}let n=e.target.closest(`[data-lightbox="video"]`);n&&r(`video`,n.dataset.embed,n.dataset.caption)})}function T(e){let t=document.getElementById(`stat-total`),n=document.getElementById(`stat-hard-law`),r=document.getElementById(`stat-military`),i=document.getElementById(`stat-sources`),a=e.filter(e=>e.bindingStatus===`Binding Hard Law`).length,o=e.filter(e=>e.bindingStatus===`Military Policy & IHL`||e.category===`Military Policy`).length,s=e.reduce((e,t)=>e+(t.sources?t.sources.length:0),0);t&&(t.textContent=e.length),n&&(n.textContent=a),r&&(r.textContent=o),i&&(i.textContent=s)}function E(){let n=c.trim().toLowerCase(),l=m[s]||m.all;t=e.filter(e=>!(s!==`all`&&!l.match(e)||r!==`all`&&e.bindingStatus!==r||i!==`all`&&e.region!==i||a!==`all`&&e.era!==a||o!==`all`&&!(e.affectedGroups||[]).includes(o)||n&&![e.year,e.title,e.description,e.plainEnglish,e.whyItMatters,e.category,e.jurisdiction,e.bindingStatus,e.era,...e.affectedGroups||[],...e.keyProvisions||[],...e.themes||[],...(e.sources||[]).map(e=>`${e.label||``} ${e.authority||``}`)].join(` `).toLowerCase().includes(n)));let u=document.getElementById(`results-counter`);u&&(u.textContent=`Showing ${t.length} of ${e.length} milestones`);let d=document.getElementById(`active-pathway-banner`),f=document.getElementById(`pathway-banner-copy`);d&&f&&(s===`all`?d.classList.remove(`visible`):(f.innerHTML=`<strong>Guided Storyline Active — ${h(l.label)}:</strong> ${h(l.desc)} (${t.length} matching milestones)`,d.classList.add(`visible`)));let p=document.getElementById(`empty-state`);p&&(p.style.display=t.length===0?`block`:`none`),D()}function D(){let e=document.getElementById(`timeline-view-section`),r=document.getElementById(`macro-view-section`),i=document.getElementById(`table-view-section`),a=document.getElementById(`analytics-view-section`),o=document.getElementById(`era-jump-bar`);if(t.length===0){e.style.display=`none`,r.style.display=`none`,i.style.display=`none`,a&&(a.style.display=`none`),C();return}n===`timeline`?(e.style.display=`block`,r.style.display=`none`,i.style.display=`none`,a&&(a.style.display=`none`),o&&(o.style.display=`flex`),A(t)):n===`macro`?(e.style.display=`none`,r.style.display=`block`,i.style.display=`none`,a&&(a.style.display=`none`),o&&(o.style.display=`flex`),j(t)):n===`table`?(e.style.display=`none`,r.style.display=`none`,i.style.display=`block`,a&&(a.style.display=`none`),o&&(o.style.display=`none`),M(t)):n===`analytics`&&(e.style.display=`none`,r.style.display=`none`,i.style.display=`none`,a&&(a.style.display=`block`),o&&(o.style.display=`none`),N(t)),setTimeout(C,100)}function O(e){let t=e.keyProvisions||[],n=e.themes||[];return t.length===0&&n.length===0?``:`<div class="provisions-wrap">${t.map(e=>`<span class="provision-pill">⚖️ ${h(e)}</span>`).join(``)}${n.map(e=>`<button type="button" class="theme-pill" data-theme-filter="${h(e)}" title="Filter timeline by theme: ${h(e)}"># ${h(e)}</button>`).join(``)}</div>`}function k(e){let t=S(e);return`
    <div class="card-utility-bar">
      <button type="button" class="card-util-btn" data-dossier-id="${h(e.id)}" style="border-color:rgba(56,189,248,0.35);color:#38bdf8;" title="Open full plain-English &amp; legal dossier with APA/Legal/BibTeX citations">
        🔍 Open Dossier
      </button>
      <button type="button" class="card-util-btn" data-cite-id="${h(e.id)}" title="Copy formatted APA / Legal academic citation">
        📋 Cite APA
      </button>
      <a href="${h(t)}" target="_top" class="card-util-btn" title="Explore live national &amp; international AI laws on the Global AI Policy Tracker map">
        🌍 Policy Map ↗
      </a>
    </div>
  `}function A(e){let t=document.getElementById(`events-wrapper`);t.innerHTML=``;let n=null;e.forEach((r,i)=>{if(r.era&&r.era!==n){n=r.era;let i=e.filter(e=>e.era===n).length,a=document.createElement(`div`);a.className=`era-divider`,a.id=y(n),a.innerHTML=`
        <div class="era-divider-pill">
          <span>${h(n)}</span>
          <span class="era-divider-count">${i} milestones</span>
        </div>
      `,t.appendChild(a)}let a=i%2==0?`left`:`right`,o=document.createElement(`div`);o.className=`event-row ${a}`;let s=b(r.sources),c=x(r),l=O(r),u=k(r),d=_(r.bindingStatus);o.innerHTML=`
      <div class="event-node ${f?`active`:``}"></div>
      <div class="event-card ${f?``:`gsap-init-hidden`}">
        <div class="event-top-meta">
          <div class="event-header">
            <div class="event-year">${h(r.year)}</div>
            <div class="event-jurisdiction-wrap">
              ${r.flag?`<span class="event-flag"><span class="fi fi-${h(r.flag)}"></span></span>`:``}
              <span>${h(r.jurisdiction||``)}</span>
            </div>
          </div>
          <div class="event-badges-right">
            ${r.bindingStatus?`<span class="binding-badge ${d}">${h(r.bindingStatus)}</span>`:``}
            <span class="event-category">${h(r.category)}</span>
          </div>
        </div>
        <h2 class="event-title"><button type="button" class="event-title-btn" data-dossier-id="${h(r.id)}" title="Click to open full dossier">${h(r.title)}</button></h2>
        ${c}
        <p class="event-description">${h(r.description)}</p>
        ${l}
        ${s}
        ${u}
      </div>
    `,t.appendChild(o)}),I()}function j(e){let t=document.getElementById(`macro-wrapper`);t.innerHTML=``;let n=[],r=new Map;for(let t of e){let e=t.era||`General Timeline`;r.has(e)||(r.set(e,[]),n.push(e)),r.get(e).push(t)}for(let e of n){let n=r.get(e),i=document.createElement(`div`);i.className=`macro-era-block`,i.id=y(e);let a=``;for(let e of n){let t=_(e.bindingStatus),n=(e.sources||[]).filter(e=>e.type===`link`).map(e=>`<a href="${h(e.url)}" target="_blank" rel="noopener noreferrer" class="macro-source-pill" title="${h(e.authority||``)}">↗ ${h(e.label)}</a>`).join(``),r=(e.keyProvisions||[]).slice(0,2).map(e=>`<span class="provision-pill" style="font-size:0.66rem;padding:2px 7px;">⚖️ ${h(e)}</span>`).join(``);a+=`
        <div class="macro-card">
          <div>
            <div class="event-top-meta" style="margin-bottom: 8px;">
              <div class="event-header">
                <span class="event-year" style="font-size: 0.82rem; padding: 3px 10px;">${h(e.year)}</span>
                <span class="event-jurisdiction-wrap" style="font-size: 0.72rem;">
                  ${e.flag?`<span class="event-flag"><span class="fi fi-${h(e.flag)}"></span></span>`:``}
                  <span>${h(e.jurisdiction||``)}</span>
                </span>
              </div>
              <span class="binding-badge ${t}">${h(e.bindingStatus||e.category)}</span>
            </div>
            <h3 class="macro-card-title"><button type="button" class="event-title-btn" data-dossier-id="${h(e.id)}">${h(e.title)}</button></h3>
            <p class="macro-card-desc">${h(l===`public`&&e.plainEnglish?e.plainEnglish:e.description)}</p>
            ${r?`<div class="provisions-wrap" style="margin-bottom:8px;">${r}</div>`:``}
          </div>
          <div class="macro-card-sources">${n}<button type="button" class="macro-source-pill" style="cursor:pointer;" data-dossier-id="${h(e.id)}">🔍 Open Dossier</button></div>
        </div>
      `}i.innerHTML=`
      <div class="macro-era-header">
        <h2 class="macro-era-title">⏳ ${h(e)}</h2>
        <span class="era-divider-count">${n.length} milestones</span>
      </div>
      <div class="macro-grid">${a}</div>
    `,t.appendChild(i)}}function M(e){let t=document.getElementById(`table-body`);t.innerHTML=``;let n=[...e].sort((e,t)=>{let n=e[u]??``,r=t[u]??``;return typeof n==`number`&&typeof r==`number`?d?n-r:r-n:d?String(n).localeCompare(String(r)):String(r).localeCompare(String(n))});for(let e of n){let n=document.createElement(`tr`),r=_(e.bindingStatus),i=(e.sources||[]).filter(e=>e.type===`link`).map(e=>`
        <a href="${h(e.url)}" target="_blank" rel="noopener noreferrer" class="table-source-link">
          <span>↗ ${h(e.label)}</span>
        </a>`).join(``),a=(e.keyProvisions||[]).map(e=>`<span class="provision-pill" style="font-size:0.65rem;padding:2px 6px;">⚖️ ${h(e)}</span>`).join(``);n.innerHTML=`
      <td class="table-year">${h(e.year)}</td>
      <td>
        <div class="table-title"><button type="button" class="event-title-btn" data-dossier-id="${h(e.id)}">${h(e.title)}</button></div>
        <div style="font-size: 0.82rem; color: var(--text-muted); max-width: 540px; margin-bottom: 6px;">${h(l===`public`&&e.plainEnglish?e.plainEnglish:e.description)}</div>
        ${a?`<div class="provisions-wrap" style="margin-bottom:0;">${a}</div>`:``}
      </td>
      <td style="white-space: nowrap;">
        <div class="event-jurisdiction-wrap">
          ${e.flag?`<span class="event-flag"><span class="fi fi-${h(e.flag)}"></span></span>`:``}
          <span>${h(e.jurisdiction||``)}</span>
        </div>
      </td>
      <td><span class="binding-badge ${r}">${h(e.bindingStatus||``)}</span></td>
      <td><span class="event-category">${h(e.category)}</span></td>
      <td><div class="table-sources-list">${i}</div></td>
    `,t.appendChild(n)}}function N(e){let t=document.getElementById(`analytics-wrapper`);if(!t)return;let n=e.length||1,r=[`Foundational Law & Theory (1899–1989)`,`Early Digital & Autonomous Norms (1990–2016)`,`National Strategies & Soft Law (2017–2021)`,`Generative AI & Global Summits (2022–2023)`,`Binding Hard Law & Treaty Era (2024–2028)`].map(t=>{let r=e.filter(e=>e.era===t).length,i=Math.round(r/n*100);return`
        <div class="analytics-bar-row" data-analytics-era="${h(t)}" title="Click to filter timeline by ${h(t)}">
          <div class="analytics-bar-top">
            <span>${h(t)}</span>
            <span class="analytics-bar-count">${r} milestones (${i}%) →</span>
          </div>
          <div class="analytics-bar-track">
            <div class="analytics-bar-fill" style="width: ${Math.max(i,4)}%;"></div>
          </div>
        </div>
      `}).join(``),i={};e.forEach(e=>{let t=e.bindingStatus||`Other`;i[t]=(i[t]||0)+1});let a={"Binding Hard Law":`#34d399`,"Military Policy & IHL":`#fb7185`,"Soft Law & Standards":`#c084fc`,"National Strategy":`#fbbf24`,"Summit & Conference":`#38bdf8`,"Foundational & Audit":`#94a3b8`},o=Object.entries(i).sort((e,t)=>t[1]-e[1]).map(([e,t])=>{let r=Math.round(t/n*100),i=a[e]||`#38bdf8`;return`
        <div class="analytics-bar-row" data-analytics-status="${h(e)}" title="Click to filter timeline by ${h(e)}">
          <div class="analytics-bar-top">
            <span>${h(e)}</span>
            <span class="analytics-bar-count" style="color:${i};">${t} (${r}%) →</span>
          </div>
          <div class="analytics-bar-track">
            <div class="analytics-bar-fill" style="width: ${Math.max(r,4)}%; background: ${i};"></div>
          </div>
        </div>
      `}).join(``),s={};e.forEach(e=>{let t=e.region||`International / UN`;s[t]=(s[t]||0)+1});let c=Object.entries(s).sort((e,t)=>t[1]-e[1]).map(([e,t])=>{let r=Math.round(t/n*100);return`
        <div class="analytics-bar-row" data-analytics-region="${h(e)}" title="Click to filter timeline by ${h(e)}">
          <div class="analytics-bar-top">
            <span>${h(e)}</span>
            <span class="analytics-bar-count">${t} (${r}%) →</span>
          </div>
          <div class="analytics-bar-track">
            <div class="analytics-bar-fill" style="width: ${Math.max(r,4)}%;"></div>
          </div>
        </div>
      `}).join(``),l=[{name:`Military AI & LAWS`,icon:`🛡️`,desc:`Martens Clause, Art. 36 reviews, UN CCW GGE, UNGA Res. 78/241 & 79/239, DoD 3000.09, REAIM.`},{name:`Frontier & GPAI Safety`,icon:`🚀`,desc:`10²⁵ FLOPs systemic risk thresholds, Bletchley/Seoul/Paris summits, AI Safety Institutes, GPAI Code.`},{name:`Liability & High-Risk Compliance`,icon:`⚖️`,desc:`EU AI Act conformity assessments, Revised Product Liability Directive, Colorado SB 205.`},{name:`Human Rights & Non-Discrimination`,icon:`🏛️`,desc:`CoE Framework Convention (CETS 225), UNESCO Recommendation, NYC Local Law 144 bias audits.`},{name:`Generative AI & Provenance`,icon:`🔍`,desc:`Mandatory synthetic content watermarking, C2PA provenance, China Deep Synthesis & Labeling Measures.`},{name:`Data Privacy & Biometrics`,icon:`🔐`,desc:`GDPR Art. 22 automated profiling restrictions, real-time biometric categorization bans, border IT.`}].map(t=>{let n=e.filter(e=>(e.themes||[]).includes(t.name)).length;return`
        <div class="analytics-theme-card" data-theme-filter="${h(t.name)}">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
            <span style="font-size:1.3rem;">${t.icon}</span>
            <span class="era-divider-count">${n} milestones →</span>
          </div>
          <div style="font-weight:700;font-size:0.95rem;color:var(--text-color);margin-bottom:6px;">${h(t.name)}</div>
          <div style="font-size:0.78rem;color:var(--text-muted);line-height:1.45;">${h(t.desc)}</div>
        </div>
      `}).join(``),u={};e.forEach(e=>{(e.affectedGroups||[`Everyday Public`]).forEach(e=>{u[e]=(u[e]||0)+1})}),t.innerHTML=`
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
          <h3 class="analytics-card-title">👥 Who AI Policy Protects &amp; Regulates (Click to Filter)</h3>
          <span class="analytics-card-sub">Bridging everyday consumer &amp; worker protections with frontier safety &amp; humanitarian war law</span>
        </div>
      </div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:10px;">
        ${Object.entries(u).sort((e,t)=>t[1]-e[1]).map(([e,t])=>{let r=Math.round(t/n*100);return`
        <div class="analytics-bar-row" data-analytics-audience="${h(e)}" title="Click to filter timeline to ${h(e)}">
          <div class="analytics-bar-top">
            <span>👥 ${h(e)}</span>
            <span class="analytics-bar-count">${t} (${r}%) →</span>
          </div>
          <div class="analytics-bar-track">
            <div class="analytics-bar-fill" style="width: ${Math.max(r,5)}%; background: linear-gradient(90deg, #818cf8, #38bdf8);"></div>
          </div>
        </div>
      `}).join(``)}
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
        ${l}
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
  `}var P=null,F=!1;function I(){P&&=(P.disconnect(),null);let e=document.getElementById(`timeline-progress`),t=document.querySelectorAll(`.event-card`),n=document.querySelectorAll(`.event-node`);if(f||window.matchMedia&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches){e&&(e.style.height=`100%`),t.forEach(e=>{e.classList.remove(`gsap-init-hidden`),e.style.opacity=`1`,e.style.transform=`none`}),n.forEach(e=>e.classList.add(`active`));return}if(`IntersectionObserver`in window?(P=new IntersectionObserver(e=>{e.forEach(e=>{if(!e.isIntersecting)return;let t=e.target,n=t.querySelector(`.event-card`),r=t.querySelector(`.event-node`);n&&(n.classList.remove(`gsap-init-hidden`),n.style.opacity=`1`,n.style.transform=`none`),r&&r.classList.add(`active`),P.unobserve(t)})},{threshold:.01,rootMargin:`120px 0px 120px 0px`}),document.querySelectorAll(`.event-row`).forEach(e=>{if(e.getBoundingClientRect().top<window.innerHeight+120){let t=e.querySelector(`.event-card`),n=e.querySelector(`.event-node`);t&&(t.classList.remove(`gsap-init-hidden`),t.style.opacity=`1`,t.style.transform=`none`),n&&n.classList.add(`active`)}else P.observe(e)})):(t.forEach(e=>e.classList.remove(`gsap-init-hidden`)),n.forEach(e=>e.classList.add(`active`))),!F){F=!0;let e=!1,t=()=>{e=!1;let t=document.getElementById(`timeline-progress`),n=document.querySelector(`.timeline-section`);if(!t||!n||n.style.display===`none`)return;let r=n.getBoundingClientRect(),i=Math.max(1,r.height-window.innerHeight*.45),a=Math.max(0,window.innerHeight*.55-r.top),o=Math.min(100,a/i*100);t.style.height=o.toFixed(1)+`%`};window.addEventListener(`scroll`,()=>{e||(e=!0,requestAnimationFrame(t))},{passive:!0}),t()}}function L(e){f=typeof e==`boolean`?e:!f,document.body.classList.toggle(`snapshot-mode`,f);let t=document.getElementById(`toggle-snapshot-btn`),r=document.getElementById(`snapshot-btn-label`),i=document.getElementById(`snapshot-breakout-btn`);if(t&&t.classList.toggle(`active`,f),r&&(r.textContent=f?`Exit Screenshot Mode`:`Full-Page Screenshot Mode`),i){let e=window.self!==window.top;i.style.display=f&&e?`inline-flex`:`none`,i.href=window.location.origin+window.location.pathname+`?snapshot=1`}n===`timeline`&&I(),setTimeout(C,100)}function R(n){let r=t.length>0?t:e,i=new Date().toISOString().slice(0,10);if(n===`print`){L(!0),setTimeout(()=>window.print(),250);return}if(n===`json`){z(new Blob([JSON.stringify(r,null,2)],{type:`application/json;charset=utf-8;`}),`avi-perera-ai-policy-timeline-${i}.json`);return}if(n===`csv`){let e=[`ID`,`Date / Year`,`Historical Era`,`Milestone / Instrument Title`,`Jurisdiction`,`Region`,`Legal Force / Binding Status`,`Category`,`Plain-English Summary`,`Why It Matters`,`Who It Affects`,`Full Legal & Technical Summary`,`Official Primary Sources`],t=e=>`"${String(e??``).replace(/"/g,`""`)}"`,n=r.map(e=>{let n=(e.sources||[]).filter(e=>e.type===`link`).map(e=>`${e.label} (${e.authority||`Official`}): ${e.url}`).join(` | `);return[e.id,e.year,e.era||``,e.title,e.jurisdiction||``,e.region||``,e.bindingStatus||``,e.category||``,e.plainEnglish||``,e.whyItMatters||``,(e.affectedGroups||[]).join(`, `),e.description||``,n].map(t).join(`,`)}),a=`﻿`+[e.map(t).join(`,`),...n].join(`\r
`);z(new Blob([a],{type:`text/csv;charset=utf-8;`}),`avi-perera-ai-policy-timeline-${i}.csv`);return}if(n===`xls`){let e=``;for(let t of r){let n=(t.sources||[]).filter(e=>e.type===`link`).map(e=>`<a href="${h(e.url)}">${h(e.label)} (${h(e.authority||`Source`)})</a>`).join(`<br style="mso-data-placement:same-cell;"/>`);e+=`
        <tr>
          <td style="text-align:center; font-weight:bold;">${h(t.year)}</td>
          <td>${h(t.era||``)}</td>
          <td style="font-weight:bold;">${h(t.title)}</td>
          <td>${h(t.jurisdiction||``)}</td>
          <td>${h(t.region||``)}</td>
          <td style="font-weight:bold;">${h(t.bindingStatus||``)}</td>
          <td>${h(t.category||``)}</td>
          <td>${h(t.plainEnglish||``)}</td>
          <td>${h((t.affectedGroups||[]).join(`, `))}</td>
          <td>${h(t.description||``)}</td>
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
              <th>Binding / Legal Force</th>
              <th>Category</th>
              <th>Plain-English Takeaway</th>
              <th>Who It Affects</th>
              <th>Full Legal Summary</th>
              <th>Official Primary Sources</th>
            </tr>
          </thead>
          <tbody>
            ${e}
          </tbody>
        </table>
      </body>
      </html>`;z(new Blob([`﻿`,t],{type:`application/vnd.ms-excel;charset=utf-8;`}),`avi-perera-ai-policy-timeline-${i}.xls`)}}function z(e,t){let n=URL.createObjectURL(e),r=document.createElement(`a`);r.href=n,r.download=t,document.body.appendChild(r),r.click(),document.body.removeChild(r),setTimeout(()=>URL.revokeObjectURL(n),1e3)}function B(){let p=document.querySelectorAll(`.view-tab`);p.forEach(e=>{e.addEventListener(`click`,()=>{p.forEach(e=>{e.classList.remove(`active`),e.setAttribute(`aria-selected`,`false`)}),e.classList.add(`active`),e.setAttribute(`aria-selected`,`true`),n=e.dataset.view,D()})});let h=document.getElementById(`search-input`),g=document.getElementById(`search-clear`);h&&h.addEventListener(`input`,e=>{c=e.target.value,g&&(g.style.display=c?`block`:`none`),E()}),g&&g.addEventListener(`click`,()=>{h.value=``,c=``,g.style.display=`none`,E()});let _=document.getElementById(`region-filter`);_&&_.addEventListener(`change`,e=>{i=e.target.value,E()});let v=document.getElementById(`era-filter`);v&&v.addEventListener(`change`,e=>{a=e.target.value,E()});let b=document.getElementById(`audience-filter`);b&&b.addEventListener(`change`,e=>{o=e.target.value,E()});let x=t=>{l=[`balanced`,`public`,`research`].includes(t)?t:`balanced`,document.body.classList.remove(`lens-balanced`,`lens-public`,`lens-research`),document.body.classList.add(`lens-${l}`),document.querySelectorAll(`#lens-switcher .lens-btn`).forEach(e=>e.classList.toggle(`active`,e.dataset.lens===l));try{localStorage.setItem(`avi-tl-lens`,l)}catch{}e.length>0&&D()};try{let e=localStorage.getItem(`avi-tl-lens`);e&&x(e)}catch{}document.querySelectorAll(`#lens-switcher .lens-btn`).forEach(e=>{e.addEventListener(`click`,()=>x(e.dataset.lens))});let S=(e,t=!0)=>{if(s=m[e]?e:`all`,document.querySelectorAll(`#pathways-strip .pathway-pill`).forEach(e=>e.classList.toggle(`active`,e.dataset.pathway===s)),E(),t&&s!==`all`){let e=document.getElementById(`active-pathway-banner`)||document.querySelector(`.command-bar-wrapper`);e&&e.scrollIntoView({behavior:`smooth`,block:`start`})}};document.querySelectorAll(`#pathways-strip .pathway-pill`).forEach(e=>{e.addEventListener(`click`,()=>S(e.dataset.pathway,!0))});let C=document.getElementById(`clear-pathway-btn`);C&&C.addEventListener(`click`,()=>S(`all`,!1));let w=document.querySelectorAll(`.status-pill`);w.forEach(e=>{e.addEventListener(`click`,()=>{w.forEach(e=>e.classList.remove(`active`)),e.classList.add(`active`),r=e.dataset.status,E()})});let T=document.getElementById(`reset-filters-btn`);T&&T.addEventListener(`click`,()=>{r=`all`,i=`all`,a=`all`,o=`all`,s=`all`,c=``,h&&(h.value=``),g&&(g.style.display=`none`),_&&(_.value=`all`),v&&(v.value=`all`),b&&(b.value=`all`),document.querySelectorAll(`#pathways-strip .pathway-pill`).forEach(e=>e.classList.toggle(`active`,e.dataset.pathway===`all`)),w.forEach(e=>e.classList.toggle(`active`,e.dataset.status===`all`)),E()}),document.querySelectorAll(`[data-era-jump]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=y(e.dataset.eraJump),n=document.getElementById(t);n&&n.scrollIntoView({behavior:`smooth`,block:`start`})})}),document.querySelectorAll(`.policy-table th[data-sort]`).forEach(e=>{e.addEventListener(`click`,()=>{let n=e.dataset.sort;u===n?d=!d:(u=n,d=!0),M(t)})});let O=document.getElementById(`toggle-snapshot-btn`),k=document.getElementById(`snapshot-exit-btn`),A=document.getElementById(`snapshot-print-btn`);O&&O.addEventListener(`click`,()=>L()),k&&k.addEventListener(`click`,()=>L(!1)),A&&A.addEventListener(`click`,()=>window.print()),window.addEventListener(`beforeprint`,()=>{f||L(!0)});let j=document.getElementById(`export-menu-btn`),N=document.getElementById(`export-menu`);j&&N&&(j.addEventListener(`click`,e=>{e.stopPropagation(),N.classList.toggle(`open`)}),document.addEventListener(`click`,()=>{N.classList.remove(`open`)}),N.querySelectorAll(`[data-export]`).forEach(e=>{e.addEventListener(`click`,t=>{t.stopPropagation(),N.classList.remove(`open`),R(e.dataset.export)})}));let P=new URLSearchParams(window.location.search);P.get(`snapshot`)===`1`&&L(!0);let F=P.get(`view`);F&&[`timeline`,`macro`,`table`,`analytics`].includes(F)&&(n=F,p.forEach(e=>e.classList.toggle(`active`,e.dataset.view===F))),document.addEventListener(`click`,t=>{let s=t.target.closest(`[data-cite-id]`);if(s){let t=s.dataset.citeId,n=e.find(e=>String(e.id)===String(t));if(n){let e=(n.sources||[]).find(e=>e.type===`link`)?.url||`https://aviperera.com/ai-policy-timeline/`,t=`${n.jurisdiction||`International`}. (${n.year}). ${n.title} [${n.bindingStatus||n.category}]. Primary Source: ${e}. Retrieved from Avi Perera AI Policy Timeline (https://aviperera.com/ai-policy-timeline/).`;navigator.clipboard.writeText(t).then(()=>{let e=s.innerHTML;s.innerHTML=`✓ Citation Copied!`,s.style.color=`#34d399`,s.style.borderColor=`rgba(52, 211, 153, 0.45)`,setTimeout(()=>{s.innerHTML=e,s.style.color=``,s.style.borderColor=``},1800)})}return}let l=t.target.closest(`[data-theme-filter]`);if(l){let e=l.dataset.themeFilter;c=e,h&&(h.value=e),g&&(g.style.display=`block`),n=`timeline`,p.forEach(e=>e.classList.toggle(`active`,e.dataset.view===`timeline`)),E();return}let u=t.target.closest(`[data-analytics-era]`);if(u){let e=u.dataset.analyticsEra;a=e,v&&(v.value=e),n=`timeline`,p.forEach(e=>e.classList.toggle(`active`,e.dataset.view===`timeline`)),E();return}let d=t.target.closest(`[data-analytics-status]`);if(d){let e=d.dataset.analyticsStatus;r=e,w.forEach(t=>t.classList.toggle(`active`,t.dataset.status===e)),n=`timeline`,p.forEach(e=>e.classList.toggle(`active`,e.dataset.view===`timeline`)),E();return}let f=t.target.closest(`[data-analytics-region]`);if(f){let e=f.dataset.analyticsRegion;i=e,_&&(_.value=e),n=`timeline`,p.forEach(e=>e.classList.toggle(`active`,e.dataset.view===`timeline`)),E();return}let m=t.target.closest(`[data-audience-pick], [data-analytics-audience]`);if(m){let e=m.dataset.audiencePick||m.dataset.analyticsAudience;o=e,b&&(b.value=e),n=`timeline`,p.forEach(e=>e.classList.toggle(`active`,e.dataset.view===`timeline`)),E();return}let y=t.target.closest(`[data-toggle-legal]`);if(y){let e=y.closest(`.event-card`);e&&(y.innerHTML=e.classList.toggle(`show-legal-expanded`)?`📄 Hide Full Legal Detail &uarr;`:`📄 Show Full Legal &amp; Historical Detail &darr;`);return}let x=t.target.closest(`.sources-toggle-btn`);if(x){let e=x.closest(`.sources-section-collapsible`);if(e){let t=e.classList.toggle(`is-open`);x.setAttribute(`aria-expanded`,String(t));let n=x.querySelector(`.sources-toggle-hint`);n&&(n.innerHTML=t?`Hide &uarr;`:`Show &darr;`)}return}let S=t.target.closest(`[data-dossier-id]`);S&&G(S.dataset.dossierId)});let I=document.getElementById(`back-to-top-btn`);I&&(window.addEventListener(`scroll`,()=>{window.scrollY>500?I.classList.add(`visible`):I.classList.remove(`visible`)},{passive:!0}),I.addEventListener(`click`,()=>{window.scrollTo({top:0,behavior:`smooth`})}))}async function V(){try{let n=`v=${new Date().getTime()}`,r=[...window.TIMELINE_DATA_URLS||[],`./data/timeline.json?${n}`,`https://a-vip.github.io/ai-policy-timeline/data/timeline.json?${n}`],i=null;for(let e of r)try{let t=await fetch(e);if(t.ok){i=await t.json();break}}catch{}if(!i)throw Error(`Failed to fetch timeline data`);if(e=i,t=[...e],T(e),E(),typeof ResizeObserver<`u`){let e=new ResizeObserver(()=>C()),t=document.querySelector(`.app-container`);t&&e.observe(t)}window.addEventListener(`resize`,C)}catch(e){console.error(`Error initializing timeline:`,e)}}function H(){document.querySelectorAll(`.glow-hover`).forEach(e=>{e.addEventListener(`mousemove`,t=>{let n=e.getBoundingClientRect(),r=t.clientX-n.left,i=t.clientY-n.top;e.style.setProperty(`--mouse-x`,`${r}px`),e.style.setProperty(`--mouse-y`,`${i}px`)})})}function U(){let e=document.getElementById(`support-modal`),t=document.getElementById(`open-support-btn`),n=document.getElementById(`close-support-btn`),r=document.getElementById(`copy-link-btn`);!e||!t||!n||(t.addEventListener(`click`,()=>e.classList.add(`open`)),n.addEventListener(`click`,()=>e.classList.remove(`open`)),e.addEventListener(`click`,t=>{t.target===e&&e.classList.remove(`open`)}),r&&r.addEventListener(`click`,()=>{navigator.clipboard.writeText(`https://aviperera.com/ai-policy-timeline/`).then(()=>{let e=r.innerHTML;r.innerHTML=`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg> LINK COPIED!`,r.style.color=`#4ade80`,r.style.borderColor=`rgba(74, 222, 128, 0.3)`,setTimeout(()=>{r.innerHTML=e,r.style.color=``,r.style.borderColor=``},2e3)})}))}document.addEventListener(`DOMContentLoaded`,()=>{B(),U(),H(),w(),K(),V().then(()=>{let e=new URLSearchParams(window.location.search),t=e.get(`milestone`)||e.get(`event`);t&&G(t)})});function W(e,t=`apa`){let n=e.jurisdiction||`International`,r=(e.sources||[]).find(e=>e.type===`link`)?.url||`https://aviperera.com/ai-policy-timeline/`;return t===`legal`?`${n}, '${e.title}' (${e.year}) [${e.bindingStatus||e.category}], accessed at ${r}.`:t===`bibtex`?`@misc{${`perera_${String(e.year).replace(/[^a-zA-Z0-9]/g,``)}_${e.id}`}, author={${n}}, title={${e.title}}, year={${String(e.sortYear||e.year).slice(0,4)}}, note={${e.bindingStatus||e.category}}, howpublished={\\url{${r}}}}`:`${n}. (${e.year}). ${e.title} [${e.bindingStatus||e.category}]. Primary Source: ${r}. Retrieved from Avi Perera AI Policy Timeline (https://aviperera.com/ai-policy-timeline/?milestone=${e.id}).`}function G(n){let r=document.getElementById(`dossier-modal`),i=document.getElementById(`dossier-modal-body`);if(!r||!i||e.length===0)return;let a=t.length>0?t:e,o=a.findIndex(e=>String(e.id)===String(n)),s=o>=0?a[o]:e.find(e=>String(e.id)===String(n));if(!s)return;s.id;let c=o>0?a[o-1]:null,l=o>=0&&o<a.length-1?a[o+1]:null,u=document.getElementById(`dossier-modal-eyebrow`);u&&(u.textContent=`${s.year} • ${s.jurisdiction||`Global`}`);let d=(s.sources||[]).filter(e=>e.type===`link`).map(e=>`
    <a href="${h(e.url)}" target="_blank" rel="noopener noreferrer" class="source-link-card" style="margin-bottom:6px;">
      <div class="source-link-main">
        <div class="source-link-text">
          <span class="source-link-title">↗ ${h(e.label)}</span>
          <span class="source-link-authority">${h(e.authority||v(e.url))}</span>
        </div>
      </div>
      <span class="source-badge-pill">${h(e.badge||`Primary Source`)}</span>
    </a>`).join(``);i.innerHTML=`
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
      <span class="binding-badge ${_(s.bindingStatus)}">${h(s.bindingStatus||s.category)}</span>
      <span class="event-category">${h(s.category)}</span>
      ${(s.affectedGroups||[]).map(e=>`<span class="audience-pill">👥 ${h(e)}</span>`).join(``)}
    </div>
    <h2 id="dossier-title" style="margin:0 0 12px;font-size:1.38rem;line-height:1.3;">${h(s.title)}</h2>
    ${s.plainEnglish||s.whyItMatters?`
      <div class="plain-english-box">
        <span class="pe-eyebrow">💡 Plain-English Summary</span>
        <p class="pe-summary">${h(s.plainEnglish||``)}</p>
        ${s.whyItMatters?`<p class="pe-why"><strong>Why it matters in practice:</strong> ${h(s.whyItMatters)}</p>`:``}
      </div>`:``}
    <div style="margin:14px 0;">
      <div class="modal-label">⚖️ Detailed Legal &amp; Policy Context</div>
      <p style="font-size:0.93rem;line-height:1.62;margin:0;color:var(--text-color);">${h(s.description)}</p>
    </div>
    ${(s.keyProvisions||[]).length?`<div class="provisions-wrap" style="margin-bottom:14px;">${s.keyProvisions.map(e=>`<span class="provision-pill">⚖️ ${h(e)}</span>`).join(``)}</div>`:``}
    <div style="margin-bottom:14px;">
      <div class="modal-label">🔗 Verified Primary Texts &amp; Sources</div>
      ${d}
    </div>
    <div style="margin-bottom:12px;">
      <div class="modal-label">📋 Copy Academic / Legal Citation</div>
      <div class="cite-tabs-row">
        <button type="button" class="cite-tab-btn ${p===`apa`?`active`:``}" data-cite-fmt="apa">APA 7th</button>
        <button type="button" class="cite-tab-btn ${p===`legal`?`active`:``}" data-cite-fmt="legal">Legal / OSCOLA</button>
        <button type="button" class="cite-tab-btn ${p===`bibtex`?`active`:``}" data-cite-fmt="bibtex">BibTeX</button>
      </div>
      <div class="cite-preview-box" id="dossier-cite-preview">${h(W(s,p))}</div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button type="button" class="nav-btn" id="dossier-copy-cite-btn">Copy Citation</button>
        <button type="button" class="nav-btn" id="dossier-copy-link-btn">🔗 Copy Direct Link</button>
        <a href="${h(S(s))}" target="_top" class="nav-btn">🌍 View on Policy Map ↗</a>
      </div>
    </div>
    <div class="dossier-nav-row">
      ${c?`<button type="button" class="nav-btn" data-dossier-nav="${h(c.id)}">&larr; ${h(c.year)}</button>`:`<span></span>`}
      ${l?`<button type="button" class="nav-btn" data-dossier-nav="${h(l.id)}">${h(l.year)} &rarr;</button>`:`<span></span>`}
    </div>
  `,i.querySelectorAll(`[data-cite-fmt]`).forEach(e=>{e.addEventListener(`click`,()=>{p=e.dataset.citeFmt,i.querySelectorAll(`[data-cite-fmt]`).forEach(t=>t.classList.toggle(`active`,t===e));let t=document.getElementById(`dossier-cite-preview`);t&&(t.textContent=W(s,p))})}),document.getElementById(`dossier-copy-cite-btn`)?.addEventListener(`click`,e=>{navigator.clipboard.writeText(W(s,p)).then(()=>{e.target.textContent=`✓ Copied Citation!`,setTimeout(()=>{e.target.textContent=`Copy Citation`},1600)})}),document.getElementById(`dossier-copy-link-btn`)?.addEventListener(`click`,e=>{let t=`${window.location.origin}${window.location.pathname}?milestone=${encodeURIComponent(s.id)}`;navigator.clipboard.writeText(t).then(()=>{e.target.textContent=`✓ Link Copied!`,setTimeout(()=>{e.target.textContent=`🔗 Copy Direct Link`},1600)})}),i.querySelectorAll(`[data-dossier-nav]`).forEach(e=>{e.addEventListener(`click`,()=>G(e.dataset.dossierNav))}),r.classList.add(`open`)}function K(){let e=document.getElementById(`tl-mobile-filter-toggle`),t=document.querySelector(`.command-bar-wrapper`);e&&t&&e.addEventListener(`click`,()=>{let n=t.classList.toggle(`tl-filters-open`);e.setAttribute(`aria-expanded`,String(n)),e.textContent=n?`✕ Hide Filter Controls`:`🔎 Search, Filters & Reading Lens`});let r=document.getElementById(`dossier-modal`);document.getElementById(`close-dossier-btn`)?.addEventListener(`click`,()=>r?.classList.remove(`open`)),r?.addEventListener(`click`,e=>{e.target===r&&r.classList.remove(`open`)});let i=document.getElementById(`glossary-modal`);document.getElementById(`open-glossary-btn`)?.addEventListener(`click`,()=>i?.classList.add(`open`)),document.getElementById(`close-glossary-btn`)?.addEventListener(`click`,()=>i?.classList.remove(`open`)),i?.addEventListener(`click`,e=>{e.target===i&&i.classList.remove(`open`)});let a=[``,`font-comfort-lg`,`font-comfort-xl`],o=[`Aa`,`A+`,`A++`],s=0;try{let e=Number(localStorage.getItem(`avi-tl-font-scale`)||0);e>=0&&e<a.length&&(s=e)}catch{}let c=()=>{document.body.classList.remove(`font-comfort-lg`,`font-comfort-xl`),a[s]&&document.body.classList.add(a[s]);let e=document.getElementById(`font-scale-btn`);e&&(e.innerHTML=`<span>${o[s]}</span>`);let t=document.getElementById(`modal-font-scale-btn`);t&&(t.textContent=`Text Size: ${o[s]}`)};c();let l=()=>{s=(s+1)%a.length;try{localStorage.setItem(`avi-tl-font-scale`,String(s))}catch{}c()};document.getElementById(`font-scale-btn`)?.addEventListener(`click`,l),document.getElementById(`modal-font-scale-btn`)?.addEventListener(`click`,l);let u=e=>{let t=e===`light`?`light`:`dark`;document.documentElement.setAttribute(`data-theme`,t);try{localStorage.setItem(`avi-theme`,t)}catch{}let n=document.getElementById(`tl-theme-icon`);n&&(n.textContent=t===`light`?`🌙`:`☀️`);let r=document.getElementById(`modal-theme-btn`);r&&(r.textContent=t===`light`?`🌙 Dark Mode`:`☀️ Light Mode`)};try{let e=new URLSearchParams(window.location.search).get(`theme`)||localStorage.getItem(`avi-theme`);e&&u(e)}catch{}let d=()=>{u((document.documentElement.getAttribute(`data-theme`)===`light`?`light`:`dark`)==`light`?`dark`:`light`)};document.getElementById(`tl-theme-btn`)?.addEventListener(`click`,d),document.getElementById(`modal-theme-btn`)?.addEventListener(`click`,d),window.addEventListener(`message`,e=>{e.data&&e.data.type===`avi-theme`&&u(e.data.theme)}),document.getElementById(`mq-views-btn`)?.addEventListener(`click`,()=>{let e=[`timeline`,`macro`,`table`,`analytics`],t=e[(e.indexOf(n)+1)%e.length];document.querySelector(`.view-tab[data-view="${t}"]`)?.click(),window.scrollTo({top:document.querySelector(`.command-bar-wrapper`)?.offsetTop||0,behavior:`smooth`})}),document.getElementById(`mq-filter-btn`)?.addEventListener(`click`,()=>{t&&(t.classList.add(`tl-filters-open`),e?.setAttribute(`aria-expanded`,`true`),e&&(e.textContent=`✕ Hide Filter Controls`),t.scrollIntoView({behavior:`smooth`,block:`start`}))}),document.getElementById(`mq-eras-btn`)?.addEventListener(`click`,()=>{let e=document.getElementById(`era-jump-bar`);e&&e.scrollIntoView({behavior:`smooth`,block:`center`})}),document.getElementById(`mq-guide-btn`)?.addEventListener(`click`,()=>i?.classList.add(`open`)),document.getElementById(`mq-top-btn`)?.addEventListener(`click`,()=>window.scrollTo({top:0,behavior:`smooth`})),document.addEventListener(`keydown`,e=>{e.key===`/`&&document.activeElement?.tagName!==`INPUT`&&document.activeElement?.tagName!==`TEXTAREA`?(e.preventDefault(),t&&t.classList.add(`tl-filters-open`),document.getElementById(`search-input`)?.focus()):e.key===`Escape`&&(r?.classList.remove(`open`),i?.classList.remove(`open`),document.getElementById(`support-modal`)?.classList.remove(`open`))})}