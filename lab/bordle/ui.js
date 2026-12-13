(function(){"use strict";const h=window.TerritoryAPI,E="http://www.w3.org/2000/svg",se="https://cdn.jsdelivr.net/gh/jdecked/twemoji@15.0.3/assets/svg",H="var(--primary)";let w=null,b=null,f=null,U=!1,I=[],y=!1,x=[],C="",S=0;const $=document.getElementById("outline-container"),P=document.getElementById("outline-svg"),q=[...document.querySelectorAll(".world-svg")],ae=document.getElementById("open-world-btn"),W=document.getElementById("guess-list-scroll"),T=document.getElementById("feedback"),oe=document.getElementById("new-game-btn"),D=document.getElementById("giveup-btn"),re=document.getElementById("share-btn"),_=document.getElementById("open-picker-btn"),B=document.getElementById("picker-filter"),N=document.getElementById("picker-grid"),ce=window.CSS&&CSS.supports("color","color-mix(in srgb, red 50%, blue)");function X(){requestAnimationFrame(()=>{W.scrollTo({top:W.scrollHeight,behavior:"smooth"})})}function V(e){const t=Math.max(0,Math.min(100,e));return ce?`color-mix(in srgb, var(--success) ${t.toFixed(1)}%, var(--danger))`:t>=75?"var(--success)":t>=40?"var(--warning)":"var(--danger)"}function Z(e){return Math.round(e).toLocaleString("en-US")}function le(e){if(!e||e.length!==2)return null;const t=[...e.toUpperCase()].map(n=>(127462+n.charCodeAt(0)-65).toString(16)).join("-");return`${se}/${t}.svg`}function z(e,t){const n=le(e);return n?`<span class="flag-wrap twemoji">
      <img class="img" src="${n}" alt="" loading="lazy"
           onerror="this.style.display='none';this.nextElementSibling.style.display='inline-block'">
      <span class="flag-emoji">${t||""}</span>
    </span>`:`<span class="flag-wrap twemoji"><span class="flag-emoji" style="display:inline-block">${t||""}</span></span>`}function de(e){const n=(e.match(/M[^M]*/g)||[]).map(l=>{const u=l.slice(1).trim().split(/[\s,L]+/).map(Number);let v=1/0,M=1/0,k=-1/0,m=-1/0;for(let R=0;R<u.length;R+=2){const Y=u[R],j=u[R+1];Y<v&&(v=Y),Y>k&&(k=Y),j<M&&(M=j),j>m&&(m=j)}const ne=k-v,ie=m-M;return{minX:v,minY:M,maxX:k,maxY:m,w:ne,h:ie,area:ne*ie}}).filter(l=>Number.isFinite(l.area));if(!n.length)return{x:-1,y:-1,w:2,h:2};const i=n.reduce((l,u)=>u.area>l.area?u:l),s=l=>{const u=Math.min(...l.map(m=>m.minX)),v=Math.min(...l.map(m=>m.minY)),M=Math.max(...l.map(m=>m.maxX)),k=Math.max(...l.map(m=>m.maxY));return{minX:u,minY:v,w:M-u,h:k-v}},o=s(n),r=Math.hypot(i.w,i.h),a=Math.hypot(o.w,o.h),c=n.filter(l=>l.area>=i.area*.1&&Math.abs(l.minX-i.minX)<180),d=s(c.length?c:[i]),L=Math.hypot(d.w,d.h),p=a<=r*2.5?o:L<=r*4?d:i,g=Math.max(p.w,p.h)*.08;return{x:p.minX-g,y:p.minY-g,w:p.w+g*2,h:p.h+g*2}}function ue(e){const n=(e.match(/M[^M]*/g)||[]).map(s=>{const o=s.slice(1).trim().split(/[\s,L]+/).map(Number);let r=1/0,a=1/0,c=-1/0,d=-1/0;for(let g=0;g<o.length;g+=2){const l=o[g],u=o[g+1];l<r&&(r=l),l>c&&(c=l),u<a&&(a=u),u>d&&(d=u)}const L=c-r,p=d-a;return{minX:r,minY:a,w:L,h:p,area:L*p}}).filter(s=>Number.isFinite(s.area)&&s.area>0);if(!n.length)return{x:-1,y:-1,w:2,h:2};const i=n.reduce((s,o)=>o.area>s.area?o:s);return{x:i.minX,y:i.minY,w:i.w,h:i.h}}let J=Promise.resolve();function me(e,t){J=J.then(async()=>{if(!t.isConnected)return;const n=await h.getShape(e);if(!n||!t.isConnected)return;const i=ue(n),s=document.createElementNS(E,"svg");s.classList.add("guess-bg-shape"),s.setAttribute("viewBox",`${i.x} ${i.y} ${i.w} ${i.h}`);const o=i.w>i.h?"xMidYMin slice":"xMaxYMin slice";s.setAttribute("preserveAspectRatio",o),s.setAttribute("aria-hidden","true");const r=document.createElementNS(E,"path");r.setAttribute("d",n),s.appendChild(r),t.prepend(s),await new Promise(a=>setTimeout(a,400))})}function O(){if(P.innerHTML="",!w||!b)return;P.setAttribute("viewBox",`${b.x} ${b.y} ${b.w} ${b.h}`),P.setAttribute("preserveAspectRatio","xMidYMid meet");const e=document.createElementNS(E,"path");e.setAttribute("d",w),e.setAttribute("fill","var(--secondary)"),e.setAttribute("stroke","none"),P.appendChild(e)}function ke(e){if(!e||!e.coordinates)return"";let t=1/0,n=-1/0;const i=a=>{for(const[,c]of a)c<t&&(t=c),c>n&&(n=c)};e.type==="Polygon"?e.coordinates.forEach(i):e.type==="MultiPolygon"&&e.coordinates.forEach(a=>a.forEach(i));const s=Number.isFinite(t)?(t+n)/2:0,o=Math.cos(s*Math.PI/180),r=a=>!a||!a.length?"":a.map(([c,d],L)=>`${L===0?"M":"L"}${(c*o).toFixed(4)},${(-d).toFixed(4)}`).join(" ")+"Z";return e.type==="Polygon"?e.coordinates.map(r).join(" "):e.type==="MultiPolygon"?e.coordinates.flatMap(a=>a.map(r)).join(" "):""}function pe(e,t){return f?{x:f.x+(t+180)/360*f.width,y:f.y+(90-e)/180*f.height}:null}function F(e,t,n,i={}){if(!U){I.push({lat:e,lon:t,colour:n,opts:i});return}const s=pe(e,t),o=Math.max(f.width,f.height)*(i.target?.0115:.0085);q.forEach(r=>{const a=r.querySelector(".pin-group");if(!a)return;i.animate&&a.querySelectorAll(".pin-new").forEach(d=>d.classList.remove("pin-new"));const c=document.createElementNS(E,"circle");if(c.setAttribute("cx",s.x.toFixed(3)),c.setAttribute("cy",s.y.toFixed(3)),c.setAttribute("r",o.toFixed(3)),c.setAttribute("fill",n),c.setAttribute("stroke-width",(o*.35).toFixed(3)),i.target&&c.classList.add("pin-target"),i.animate&&c.classList.add("pin-new"),a.appendChild(c),i.target){const d=document.createElementNS(E,"circle");d.setAttribute("cx",s.x.toFixed(3)),d.setAttribute("cy",s.y.toFixed(3)),d.setAttribute("r",(o*.2).toFixed(3)),d.classList.add("pin-target-core"),a.appendChild(d)}})}function ge(){for(;I.length;){const e=I.shift();F(e.lat,e.lon,e.colour,e.opts)}}function fe(){q.forEach(e=>{e.setAttribute("viewBox","-180 -83.645 360 173.645"),e.setAttribute("preserveAspectRatio","xMidYMid meet"),e.innerHTML='<g class="pin-group"></g>'}),f={x:-180,y:-90,width:360,height:180},U=!0,ge()}function he(){I.length=0,q.forEach(e=>{const t=e.querySelector(".pin-group");t&&(t.innerHTML="")})}function be(e){if(!e)return`
        <div class="metric">
          <div class="metric-head">
            <span class="metric-title">Time zone</span>
            <span class="metric-val muted">Unavailable</span>
          </div>
          <div class="bar bar-tz" style="opacity:.35"></div>
        </div>
      `;const t=e.endPct-e.startPct;return`
      <div class="metric">
        <div class="metric-head">
          <span class="metric-title">Time zone</span>
          <span class="metric-val">${e.bandLabel}<small>hrs</small></span>
        </div>
        <div class="bar bar-tz">
          <div class="tz-seg"
               style="left:${e.startPct}%;width:${t}%;"></div>
          <div class="tz-you"></div>
        </div>
      </div>
    `}function ye(e){const{guess:t,feedback:n}=e,i=V(n.closenessPct),s=n.closenessPct.toFixed(0),o=Math.round(n.directionDeg)%360,r=document.createElement("div");r.className="guess-row",r.style.setProperty("--round-colour",i),r.innerHTML=`
        <div class="guess-name">
          ${z(t.cca2,t.flag)}
          ${t.name}
        </div>

      <div class="dial-cell">
        <svg class="dial" viewBox="-22 -22 44 44" aria-hidden="true">
          <circle class="dial-ring" r="20"></circle>
          <g class="dial-ticks">
            <line x1="0" y1="-20" x2="0" y2="-16.5"></line>
            <line x1="20" y1="0" x2="16.5" y2="0"></line>
            <line x1="0" y1="20" x2="0" y2="16.5"></line>
            <line x1="-20" y1="0" x2="-16.5" y2="0"></line>
          </g>
          <g class="dial-arrow" transform="rotate(${n.directionDeg.toFixed(1)})">
            <path d="M0,-12.5 L4.1,5.6 L0,2.4 L-4.1,5.6 Z" stroke-linejoin="round"></path>
          </g>
          <circle class="dial-hub" r="1.5"></circle>
        </svg>
        <div class="dial-deg">${o}\xB0</div>
      </div>

      <div class="guess-main">
        ${be(n.timezone)}

        <div class="metric">
          <div class="metric-head">
            <span class="metric-title">Closeness</span>
            <span class="metric-val">${s}<small>%</small></span>
          </div>
          <div class="bar bar-prox">
            <div class="bar-fill"></div>
          </div>
        </div>
      </div>
    `,T.appendChild(r),me(t.cca3,r),X();const a=r.querySelector(".bar-fill");requestAnimationFrame(()=>requestAnimationFrame(()=>{a.style.width=s+"%"}))}function ve(e){const t=[];return e.region&&t.push(["Continent",e.region]),e.subregion&&t.push(["Sub-region",e.subregion]),e.area&&t.push(["Area",`${e.areaBucket}<span class="sub-num">\xB7 ${Z(e.area)} km\xB2</span>`]),t.push(["Landlocked",e.landlocked?"Yes":"No"]),e.population&&t.push(["Population",`${e.populationBucket}<span class="sub-num">\xB7 ${Z(e.population)}</span>`]),t.map(([n,i])=>`<div><dt>${n}</dt><dd>${i}</dd></div>`).join("")}function Q(e,t,n,i){const s=document.createElement("div");return s.className=`banner ${e}`,s.innerHTML=`
      <h2>${t}</h2>
      <div class="banner-name">
        ${z(n.cca2,n.flag)}
        <span>${n.name}</span>
      </div>
      <dl class="banner-info">${ve(n)}</dl>
      ${i?`<div class="banner-sub">${i}</div>`:""}
    `,s}function K(e){$.classList.remove("loading"),$.classList.add("error"),document.getElementById("outline-loading").textContent=e}function we(){$.classList.remove("error"),document.getElementById("outline-loading").textContent="Loading outline\u2026"}function A(e){S=e,y=S!==1,document.body.classList.toggle("isInGame",S>0&&S<2),document.body.classList.toggle("isLoading",S===.5),ee()}async function G(e=null){if(A(.5),w=null,b=null,x=[],C="",T.innerHTML="",P.innerHTML="",we(),$.classList.add("loading"),he(),!(await h.newRound(e)).ok){K("Could not load outline. Try New game to retry."),A(2);return}w=h.getTargetShape(),b=de(w),O(),$.classList.remove("loading"),A(1)}window.debugRound=G;function ee(){_.disabled=y,D.disabled=y}function xe(e){const t=h.submitGuess(e);if(!t.ok){t.message&&showMessage(t.message);return}if(t.correct){A(2),C=t.target.name,x.push({guessName:t.guess.name,tzLabel:"\u2014",closenessPct:100}),O(),T.appendChild(Q("win","Solved",t.target,`Found in ${t.guessCount} guess${t.guessCount>1?"es":""}.`)),X(),F(t.guess.latlng[0],t.guess.latlng[1],H,{target:!0,animate:!0});let n="";t.guessCount<=3?n="side":t.guessCount<=6&&(n="top"),fireConfetti(n);return}x.push({guessName:t.guess.name,tzLabel:t.feedback.timezone?t.feedback.timezone.bandLabel:"tz unknown",closenessPct:t.feedback.closenessPct}),ye(t),F(t.guess.latlng[0],t.guess.latlng[1],V(t.feedback.closenessPct),{animate:!0})}function $e(){if(y||!confirm("Are you sure to give up? The answer will be revealed."))return;const e=h.reveal();e.ok&&(A(2),C=e.target.name,O(),ee(),T.appendChild(Q("lose","Revealed",e.target,"You gave up on this one.")),X(),e.target.latlng&&F(e.target.latlng[0],e.target.latlng[1],H,{target:!0,animate:!0}))}function Le(){if(!y)return;const e=C||"Bordle",t=x.length,n=`Bordle \u2014 ${e} (${t} guess${t===1?"":"es"})`,i=x.map((o,r)=>{const a=o.tzLabel.replace(" hrs","h");return`${r+1}. ${o.guessName} \xB7 ${a} \xB7 ${Math.round(o.closenessPct)}%`}),s=[n,...i].join(`
`);navigator.clipboard.writeText(s).then(()=>{showMessage("Results copied to clipboard!")}).catch(()=>{showMessage("Could not copy results to clipboard.")})}function te(e){const t=h.searchCountries(e);if(!t.length){N.innerHTML=`<div class="picker-empty">No territories match \u201C${e}\u201D.</div>`;return}N.innerHTML=t.map(n=>`
      <button class="btn country-btn" type="button" data-cca2="${n.cca2}">
        ${z(n.cca2,n.flag)}
        <span class="country-btn-name">${n.name}</span>
      </button>
    `).join("")}function Me(){y||w&&(B.value="",te(""),openModal("guess"),requestAnimationFrame(()=>B.focus()))}N.addEventListener("click",e=>{const t=e.target.closest(".country-btn");if(!t)return;const n=t.dataset.cca2;closeModal(),xe(n)}),B.addEventListener("input",()=>te(B.value)),B.addEventListener("keydown",e=>{if(e.key==="Enter"){const t=N.querySelector(".country-btn");t&&t.click()}}),_.addEventListener("click",Me),D.addEventListener("click",$e),re.addEventListener("click",Le),ae.addEventListener("click",()=>{openModal("world");const e=document.querySelector("#modal-world .body"),t=document.querySelector("#modal-world .pin-new")||document.querySelector("#modal-world circle:last-of-type");if(e&&t){const n=t.getBoundingClientRect(),i=e.getBoundingClientRect();e.scrollLeft+=n.left+n.width/2-(i.left+i.width/2)}else e&&(e.scrollLeft=(e.scrollWidth-e.clientWidth)/2)}),oe.addEventListener("click",()=>{!y&&x.length&&!confirm("Start a new round? Progress will be lost.")||G()}),(async function(){if(!(await h.init()).ok){$.classList.remove("loading"),K("Could not load world data \u2014 check your connection and refresh.");return}fe(),await G()})()})(),document.body.classList.add("isLoading");
