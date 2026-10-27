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
        ${i?`<div class="lightbox-caption">${u(i)}</div>`:``}`),e.classList.add(`open`)}function i(){e.classList.remove(`open`),setTimeout(()=>{t.innerHTML=``},300)}n.addEventListener(`click`,i),e.addEventListener(`click`,t=>{t.target===e&&i()}),document.addEventListener(`keydown`,t=>{t.key===`Escape`&&e.classList.contains(`open`)&&i()}),document.addEventListener(`click`,e=>{let t=e.target.closest(`[data-lightbox="image"]`);if(t){r(`image`,t.dataset.src,t.dataset.caption);return}let n=e.target.closest(`[data-lightbox="video"]`);n&&r(`video`,n.dataset.embed,n.dataset.caption)})}function v(e){let t=document.getElementById(`stat-total`),n=document.getElementById(`stat-hard-law`),r=document.getElementById(`stat-military`),i=document.getElementById(`stat-sources`),a=e.filter(e=>e.bindingStatus===`Binding Hard Law`).length,o=e.filter(e=>e.bindingStatus===`Military Policy & IHL`||e.category===`Military Policy`).length,s=e.reduce((e,t)=>e+(t.sources?t.sources.length:0),0);t&&(t.textContent=e.length),n&&(n.textContent=a),r&&(r.textContent=o),i&&(i.textContent=s)}function y(){let n=o.trim().toLowerCase();t=e.filter(e=>!(r!==`all`&&e.bindingStatus!==r||i!==`all`&&e.region!==i||a!==`all`&&e.era!==a||n&&![e.year,e.title,e.description,e.category,e.jurisdiction,e.bindingStatus,e.era,...(e.sources||[]).map(e=>`${e.label||``} ${e.authority||``}`)].join(` `).toLowerCase().includes(n)));let s=document.getElementById(`results-counter`);s&&(s.textContent=`Showing ${t.length} of ${e.length} milestones`);let c=document.getElementById(`empty-state`);c&&(c.style.display=t.length===0?`block`:`none`),b()}function b(){let e=document.getElementById(`timeline-view-section`),r=document.getElementById(`macro-view-section`),i=document.getElementById(`table-view-section`),a=document.getElementById(`era-jump-bar`);if(t.length===0){e.style.display=`none`,r.style.display=`none`,i.style.display=`none`,g();return}n===`timeline`?(e.style.display=`block`,r.style.display=`none`,i.style.display=`none`,a&&(a.style.display=`flex`),x(t)):n===`macro`?(e.style.display=`none`,r.style.display=`block`,i.style.display=`none`,a&&(a.style.display=`flex`),S(t)):n===`table`&&(e.style.display=`none`,r.style.display=`none`,i.style.display=`block`,a&&(a.style.display=`none`),C(t)),setTimeout(g,100)}function x(e){let t=document.getElementById(`events-wrapper`);t.innerHTML=``;let n=null;e.forEach((r,i)=>{if(r.era&&r.era!==n){n=r.era;let i=e.filter(e=>e.era===n).length,a=document.createElement(`div`);a.className=`era-divider`,a.id=m(n),a.innerHTML=`
        <div class="era-divider-pill">
          <span>${u(n)}</span>
          <span class="era-divider-count">${i} milestones</span>
        </div>
      `,t.appendChild(a)}let a=i%2==0?`left`:`right`,o=document.createElement(`div`);o.className=`event-row ${a}`;let s=h(r.sources),c=f(r.bindingStatus);o.innerHTML=`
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
            ${r.bindingStatus?`<span class="binding-badge ${c}">${u(r.bindingStatus)}</span>`:``}
            <span class="event-category">${u(r.category)}</span>
          </div>
        </div>
        <h2 class="event-title">${u(r.title)}</h2>
        <p class="event-description">${u(r.description)}</p>
        ${s}
      </div>
    `,t.appendChild(o)}),w()}function S(e){let t=document.getElementById(`macro-wrapper`);t.innerHTML=``;let n=[],r=new Map;for(let t of e){let e=t.era||`General Timeline`;r.has(e)||(r.set(e,[]),n.push(e)),r.get(e).push(t)}for(let e of n){let n=r.get(e),i=document.createElement(`div`);i.className=`macro-era-block`,i.id=m(e);let a=``;for(let e of n){let t=f(e.bindingStatus),n=(e.sources||[]).filter(e=>e.type===`link`).map(e=>`<a href="${u(e.url)}" target="_blank" rel="noopener noreferrer" class="macro-source-pill" title="${u(e.authority||``)}">↗ ${u(e.label)}</a>`).join(``);a+=`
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
          </div>
          <div class="macro-card-sources">${n}</div>
        </div>
      `}i.innerHTML=`
      <div class="macro-era-header">
        <h2 class="macro-era-title">⏳ ${u(e)}</h2>
        <span class="era-divider-count">${n.length} milestones</span>
      </div>
      <div class="macro-grid">${a}</div>
    `,t.appendChild(i)}}function C(e){let t=document.getElementById(`table-body`);t.innerHTML=``;let n=[...e].sort((e,t)=>{let n=e[s]??``,r=t[s]??``;return typeof n==`number`&&typeof r==`number`?c?n-r:r-n:c?String(n).localeCompare(String(r)):String(r).localeCompare(String(n))});for(let e of n){let n=document.createElement(`tr`),r=f(e.bindingStatus),i=(e.sources||[]).filter(e=>e.type===`link`).map(e=>`
        <a href="${u(e.url)}" target="_blank" rel="noopener noreferrer" class="table-source-link">
          <span>↗ ${u(e.label)}</span>
        </a>`).join(``);n.innerHTML=`
      <td class="table-year">${u(e.year)}</td>
      <td>
        <div class="table-title">${u(e.title)}</div>
        <div style="font-size: 0.82rem; color: #94a3b8; max-width: 540px;">${u(e.description)}</div>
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
    `,t.appendChild(n)}}function w(){if(!(typeof gsap>`u`||typeof ScrollTrigger>`u`)){if(ScrollTrigger.getAll().forEach(e=>e.kill()),l){let e=document.getElementById(`timeline-progress`);e&&(e.style.height=`100%`),document.querySelectorAll(`.event-card`).forEach(e=>{e.classList.remove(`gsap-init-hidden`),e.style.opacity=`1`,e.style.transform=`none`}),document.querySelectorAll(`.event-node`).forEach(e=>e.classList.add(`active`));return}gsap.fromTo(`#timeline-progress`,{height:`0%`},{height:`100%`,ease:`none`,scrollTrigger:{trigger:`.timeline-section`,start:`top 55%`,end:`bottom 85%`,scrub:!0}}),document.querySelectorAll(`.event-row`).forEach(e=>{let t=e.querySelector(`.event-card`),n=e.querySelector(`.event-node`);ScrollTrigger.create({trigger:e,start:`top 95%`,onEnter:()=>{t.classList.remove(`gsap-init-hidden`),gsap.to(t,{x:0,opacity:1,duration:.6,ease:`power3.out`,overwrite:`auto`})}}),ScrollTrigger.create({trigger:e,start:`top 55%`,onEnter:()=>{n.classList.add(`active`)},onLeaveBack:()=>{l||n.classList.remove(`active`)}})}),ScrollTrigger.refresh()}}function T(e){l=typeof e==`boolean`?e:!l,document.body.classList.toggle(`snapshot-mode`,l);let t=document.getElementById(`toggle-snapshot-btn`),r=document.getElementById(`snapshot-btn-label`),i=document.getElementById(`snapshot-breakout-btn`);if(t&&t.classList.toggle(`active`,l),r&&(r.textContent=l?`Exit Screenshot Mode`:`Full-Page Screenshot Mode`),i){let e=window.self!==window.top;i.style.display=l&&e?`inline-flex`:`none`,i.href=window.location.origin+window.location.pathname+`?snapshot=1`}n===`timeline`&&w(),setTimeout(g,100)}function E(n){let r=t.length>0?t:e,i=new Date().toISOString().slice(0,10);if(n===`print`){T(!0),setTimeout(()=>window.print(),250);return}if(n===`json`){D(new Blob([JSON.stringify(r,null,2)],{type:`application/json;charset=utf-8;`}),`avi-perera-ai-policy-timeline-${i}.json`);return}if(n===`csv`){let e=[`ID`,`Date / Year`,`Historical Era`,`Milestone / Instrument Title`,`Jurisdiction`,`Region`,`Legal Force / Binding Status`,`Category`,`Description`,`Official Primary Sources`],t=e=>`"${String(e??``).replace(/"/g,`""`)}"`,n=r.map(e=>{let n=(e.sources||[]).filter(e=>e.type===`link`).map(e=>`${e.label} (${e.authority||`Official`}): ${e.url}`).join(` | `);return[e.id,e.year,e.era||``,e.title,e.jurisdiction||``,e.region||``,e.bindingStatus||``,e.category||``,e.description||``,n].map(t).join(`,`)}),a=`﻿`+[e.map(t).join(`,`),...n].join(`\r
`);D(new Blob([a],{type:`text/csv;charset=utf-8;`}),`avi-perera-ai-policy-timeline-${i}.csv`);return}if(n===`xls`){let e=``;for(let t of r){let n=(t.sources||[]).filter(e=>e.type===`link`).map(e=>`<a href="${u(e.url)}">${u(e.label)} (${u(e.authority||`Source`)})</a>`).join(`<br style="mso-data-placement:same-cell;"/>`);e+=`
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
      </html>`;D(new Blob([`﻿`,t],{type:`application/vnd.ms-excel;charset=utf-8;`}),`avi-perera-ai-policy-timeline-${i}.xls`)}}function D(e,t){let n=URL.createObjectURL(e),r=document.createElement(`a`);r.href=n,r.download=t,document.body.appendChild(r),r.click(),document.body.removeChild(r),setTimeout(()=>URL.revokeObjectURL(n),1e3)}function O(){let e=document.querySelectorAll(`.view-tab`);e.forEach(t=>{t.addEventListener(`click`,()=>{e.forEach(e=>{e.classList.remove(`active`),e.setAttribute(`aria-selected`,`false`)}),t.classList.add(`active`),t.setAttribute(`aria-selected`,`true`),n=t.dataset.view,b()})});let u=document.getElementById(`search-input`),d=document.getElementById(`search-clear`);u&&u.addEventListener(`input`,e=>{o=e.target.value,d&&(d.style.display=o?`block`:`none`),y()}),d&&d.addEventListener(`click`,()=>{u.value=``,o=``,d.style.display=`none`,y()});let f=document.getElementById(`region-filter`);f&&f.addEventListener(`change`,e=>{i=e.target.value,y()});let p=document.getElementById(`era-filter`);p&&p.addEventListener(`change`,e=>{a=e.target.value,y()});let h=document.querySelectorAll(`.status-pill`);h.forEach(e=>{e.addEventListener(`click`,()=>{h.forEach(e=>e.classList.remove(`active`)),e.classList.add(`active`),r=e.dataset.status,y()})});let g=document.getElementById(`reset-filters-btn`);g&&g.addEventListener(`click`,()=>{r=`all`,i=`all`,a=`all`,o=``,u&&(u.value=``),d&&(d.style.display=`none`),f&&(f.value=`all`),p&&(p.value=`all`),h.forEach(e=>e.classList.toggle(`active`,e.dataset.status===`all`)),y()}),document.querySelectorAll(`[data-era-jump]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=m(e.dataset.eraJump),n=document.getElementById(t);n&&n.scrollIntoView({behavior:`smooth`,block:`start`})})}),document.querySelectorAll(`.policy-table th[data-sort]`).forEach(e=>{e.addEventListener(`click`,()=>{let n=e.dataset.sort;s===n?c=!c:(s=n,c=!0),C(t)})});let _=document.getElementById(`toggle-snapshot-btn`),v=document.getElementById(`snapshot-exit-btn`),x=document.getElementById(`snapshot-print-btn`);_&&_.addEventListener(`click`,()=>T()),v&&v.addEventListener(`click`,()=>T(!1)),x&&x.addEventListener(`click`,()=>window.print()),window.addEventListener(`beforeprint`,()=>{l||T(!0)});let S=document.getElementById(`export-menu-btn`),w=document.getElementById(`export-menu`);S&&w&&(S.addEventListener(`click`,e=>{e.stopPropagation(),w.classList.toggle(`open`)}),document.addEventListener(`click`,()=>{w.classList.remove(`open`)}),w.querySelectorAll(`[data-export]`).forEach(e=>{e.addEventListener(`click`,t=>{t.stopPropagation(),w.classList.remove(`open`),E(e.dataset.export)})}));let D=new URLSearchParams(window.location.search);D.get(`snapshot`)===`1`&&T(!0);let O=D.get(`view`);O&&[`timeline`,`macro`,`table`].includes(O)&&(n=O,e.forEach(e=>e.classList.toggle(`active`,e.dataset.view===O)));let k=document.getElementById(`back-to-top-btn`);k&&(window.addEventListener(`scroll`,()=>{window.scrollY>500?k.classList.add(`visible`):k.classList.remove(`visible`)},{passive:!0}),k.addEventListener(`click`,()=>{window.scrollTo({top:0,behavior:`smooth`})}))}async function k(){try{let n=`v=${new Date().getTime()}`,r=[...window.TIMELINE_DATA_URLS||[],`./data/timeline.json?${n}`,`https://a-vip.github.io/ai-policy-timeline/data/timeline.json?${n}`],i=null;for(let e of r)try{let t=await fetch(e);if(t.ok){i=await t.json();break}}catch{}if(!i)throw Error(`Failed to fetch timeline data`);if(e=i,t=[...e],v(e),y(),typeof ResizeObserver<`u`){let e=new ResizeObserver(()=>g()),t=document.querySelector(`.app-container`);t&&e.observe(t)}window.addEventListener(`resize`,g)}catch(e){console.error(`Error initializing timeline:`,e)}}function A(){document.querySelectorAll(`.glow-hover`).forEach(e=>{e.addEventListener(`mousemove`,t=>{let n=e.getBoundingClientRect(),r=t.clientX-n.left,i=t.clientY-n.top;e.style.setProperty(`--mouse-x`,`${r}px`),e.style.setProperty(`--mouse-y`,`${i}px`)})})}function j(){let e=document.getElementById(`support-modal`),t=document.getElementById(`open-support-btn`),n=document.getElementById(`close-support-btn`),r=document.getElementById(`copy-link-btn`);!e||!t||!n||(t.addEventListener(`click`,()=>e.classList.add(`open`)),n.addEventListener(`click`,()=>e.classList.remove(`open`)),e.addEventListener(`click`,t=>{t.target===e&&e.classList.remove(`open`)}),r&&r.addEventListener(`click`,()=>{navigator.clipboard.writeText(`https://aviperera.com/ai-policy-timeline/`).then(()=>{let e=r.innerHTML;r.innerHTML=`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg> LINK COPIED!`,r.style.color=`#4ade80`,r.style.borderColor=`rgba(74, 222, 128, 0.3)`,setTimeout(()=>{r.innerHTML=e,r.style.color=``,r.style.borderColor=``},2e3)})}))}document.addEventListener(`DOMContentLoaded`,()=>{O(),j(),A(),_(),k()});