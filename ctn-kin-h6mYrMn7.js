import{S as e,_ as t,n,p as r,r as i}from"./index-B229D2iA.js";import{a,i as o,t as s}from"./helpers-B_61C2tc.js";import{r as c,t as l}from"./modal-B0S64iRE.js";import{a as u,i as d,n as f}from"./calculs-RYcBe9wH.js";import{n as p,t as m}from"./transfers-D5IxjiNs.js";import{t as h}from"./suppression-DCYWC0Cx.js";var g=`tous`,_=null;function v(e){let t=e.reste===void 0?e.aServir||0:e.reste,n=e.servi||0;return t<=.01?`<span class="badge bg-success">✅ Retiré</span>`:n>0?`<span class="badge bg-warning">🟠 Partiel</span>`:`<span class="badge bg-secondary">🟡 En attente</span>`}async function y(e,n){_=n||null;let r=await t(`mois_actif`)||new Date().toISOString().slice(0,7),a=await f(`CTN`,r);e.innerHTML=`
    <h2 class="text-primary fw-bold mb-3" style="font-size:1.05rem;">📍 Agence Cotonou (Bénin)</h2>

    <div class="card" style="background:linear-gradient(135deg,#0d6e5c,#0a5244);color:#fff;border:none;">
      <div class="card-body" style="display:flex;justify-content:space-between;align-items:center;">
        <span class="small">💼 Solde réel en caisse</span>
        <span class="h5 mb-0 fw-bold" style="font-size:1.2rem;color:${a<0?`#ffb3b3`:`#fff`};">${u(a)} $</span>
      </div>
    </div>

    <div class="kpi-grid" id="ctn-kpis">
      <div class="kpi-card" style="background:var(--tl-primary);">
        <div class="label">Envois</div>
        <div class="value" id="kpi-ctn-envois">—</div>
      </div>
      <div class="kpi-card" style="background:var(--tl-success);">
        <div class="label">Retraits</div>
        <div class="value" id="kpi-ctn-retraits">—</div>
      </div>
      <div class="kpi-card kpi-clickable" style="background:var(--tl-warning);cursor:pointer;" id="kpi-ctn-reste-card">
        <div class="label">À servir <span class="counter-badge zero" id="kpi-ctn-count">0</span></div>
        <div class="value" id="kpi-ctn-reste">—</div>
      </div>
    </div>

    <div class="row">
      <div class="col-6">
        <button id="btn-envoi-ctn" class="btn btn-primary btn-block" style="padding:16px 8px;flex-direction:column;">
          <span style="font-size:1.4rem;">📤</span>
          <span style="font-size:.78rem;">Envoi vers Kinshasa</span>
        </button>
      </div>
      <div class="col-6">
        <button id="btn-retrait-ctn" class="btn btn-success btn-block" style="padding:16px 8px;flex-direction:column;">
          <span style="font-size:1.4rem;">💵</span>
          <span style="font-size:.78rem;">Retrait à Cotonou</span>
        </button>
      </div>
    </div>

    <div class="d-flex gap-1 mb-2" id="ctn-filtres">
      <button type="button" class="btn btn-sm btn-outline-primary filtre-ctn active" data-filtre="tous" style="flex:1;">Tous</button>
      <button type="button" class="btn btn-sm btn-outline-primary filtre-ctn" data-filtre="envois" style="flex:1;">📤 Envois</button>
      <button type="button" class="btn btn-sm btn-outline-primary filtre-ctn" data-filtre="retraits" style="flex:1;">📥 Retraits</button>
      <button type="button" class="btn btn-sm btn-outline-primary filtre-ctn" data-filtre="depenses" style="flex:1;">💸 Dép.</button>
    </div>

    <div class="card">
      <div class="card-header">
        <span>📋 Opérations</span>
        <div style="display:flex;align-items:center;gap:6px;">
          <span id="ctn-totaux" class="badge bg-primary">—</span>
          <button id="ctn-toggle" class="btn-toggle-table">👁️ Afficher</button>
        </div>
      </div>
      <div class="card-body p-0" id="ctn-body">
        <div id="ctn-liste"></div>
      </div>
    </div>
  `,document.getElementById(`btn-envoi-ctn`).addEventListener(`click`,async()=>{await m({from:`CTN`,to:`KIN`,sourceStore:`ctn_kin`,prefixe:`ctn`,profil:_,onSuccess:()=>y(e,_)})}),document.getElementById(`btn-retrait-ctn`).addEventListener(`click`,async()=>{await p({agenceLabel:`Cotonou`,sourceStore:`kin_ctn`,profil:_,onSuccess:()=>y(e,_)})}),document.getElementById(`kpi-ctn-reste-card`).addEventListener(`click`,()=>C()),document.querySelectorAll(`.filtre-ctn`).forEach(e=>{e.addEventListener(`click`,()=>{document.querySelectorAll(`.filtre-ctn`).forEach(e=>e.classList.remove(`active`)),e.classList.add(`active`),g=e.dataset.filtre,x()})}),o(`ctn-toggle`,`ctn-body`),await b(),await x(),i(async()=>{await b(),await x()})}async function b(){let e=await t(`mois_actif`)||new Date().toISOString().slice(0,7),n=d(await r(`kin_ctn`),e),i=d(await r(`ctn_kin`),e),a=d(await r(`retraits`),e),o=i.reduce((e,t)=>e+(t.recu||0),0),s=a.filter(e=>e.sourceStore===`kin_ctn`).reduce((e,t)=>e+(t.montantRetrait||t.montant||0),0),c=n.filter(e=>(e.reste||0)>0),l=c.reduce((e,t)=>e+(t.reste||0),0);document.getElementById(`kpi-ctn-envois`).textContent=u(o)+` $`,document.getElementById(`kpi-ctn-retraits`).textContent=u(s)+` $`,document.getElementById(`kpi-ctn-reste`).textContent=u(l)+` $`;let f=document.getElementById(`kpi-ctn-count`);f.textContent=c.length,f.classList.toggle(`zero`,c.length===0)}async function x(){let e=document.getElementById(`ctn-liste`);if(!e)return;let i=await t(`mois_actif`)||new Date().toISOString().slice(0,7),o=d(await r(`ctn_kin`),i),c=d(await r(`retraits`),i).filter(e=>e.sourceStore===`kin_ctn`),l=d(await r(`depenses`),i).filter(e=>e.ville===`CTN`||e.ville===`AUTRE`),f=[];if((g===`tous`||g===`envois`)&&o.forEach(e=>f.push({type:`envoi`,date:e.date,data:e,store:`ctn_kin`})),(g===`tous`||g===`retraits`)&&c.forEach(e=>f.push({type:`retrait`,date:e.date,data:e,store:`retraits`})),(g===`tous`||g===`depenses`)&&l.forEach(e=>f.push({type:`depense`,date:e.date,data:e,store:`depenses`})),f.length===0){a(e,`Aucune opération.`),document.getElementById(`ctn-totaux`).textContent=`—`;return}f.sort((e,t)=>(t.date||``).localeCompare(e.date||``)),window._ctnOps=f;let p=n(_),m=0,h=0,y=`<div class="table-responsive"><table class="table"><thead><tr>`;y+=`<th>Type</th><th>Date</th><th>Code</th><th>Nom</th><th>Montant</th><th>Statut</th><th>Agent</th><th></th>`,y+=`</tr></thead><tbody>`,f.forEach((e,t)=>{let n=p?`<button class="btn btn-sm btn-outline-danger" data-idx="${t}">🗑️</button>`:`<small class="text-secondary" title="Suppression réservée aux admins">🔒</small>`,r=e.data.agentNomComplet?`<small class="text-secondary">${s(e.data.agentNomComplet)}</small>`:`<small class="text-secondary">—</small>`;if(e.type===`envoi`){let t=e.data;m+=t.recu||0,y+=`<tr>
        <td><span class="badge bg-primary">📤 Envoi</span></td>
        <td>${s(t.date||``)}<br><small class="text-secondary">${s(t.heure||``)}</small></td>
        <td><span class="badge bg-light font-mono" style="font-size:.65rem;">${s(t.code||`—`)}</span></td>
        <td class="text-left">${s(t.beneficiaire||t.expediteur||``)}</td>
        <td class="fw-bold">${u(t.recu)}</td>
        <td>${v(t)}</td>
        <td>${r}</td>
        <td>${n}</td>
      </tr>`}else if(e.type===`retrait`){let t=e.data,i=t.montantRetrait||t.montant||0;h+=i,y+=`<tr style="background:#f0fff4;">
        <td><span class="badge bg-success">📥 Retrait</span></td>
        <td>${s(t.date||``)}<br><small class="text-secondary">${s(t.heure||``)}</small></td>
        <td><span class="badge bg-light font-mono" style="font-size:.65rem;">${s(t.codeEnvoi||`—`)}</span></td>
        <td class="text-left">${s(t.encaisseurNom||t.beneficiaire||``)}${t.estDelegue?` <small class="text-secondary">(délégué)</small>`:``}</td>
        <td class="fw-bold text-success">${u(i)}</td>
        <td><span class="badge bg-success">✅ Effectué</span></td>
        <td>${r}</td>
        <td>${n}</td>
      </tr>`}else if(e.type===`depense`){let t=e.data;y+=`<tr style="background:#fff5f5;">
        <td><span class="badge bg-danger">💸 Dép.</span></td>
        <td>${s(t.date||``)}</td>
        <td>—</td>
        <td class="text-left">${s(t.libelle||``)}${t.ville===`AUTRE`?` <small>[Autre]</small>`:``}</td>
        <td class="fw-bold text-danger">${u(t.montant)}</td>
        <td>—</td>
        <td>${r}</td>
        <td>${n}</td>
      </tr>`}}),y+=`</tbody></table></div>`,e.innerHTML=y,document.getElementById(`ctn-totaux`).textContent=`📤 `+u(m)+` $ | 📥 `+u(h)+` $`,e.querySelectorAll(`[data-idx]`).forEach(e=>{e.addEventListener(`click`,async()=>{let t=parseInt(e.dataset.idx,10),n=f[t];n&&await S(n)})})}async function S(t){if(!n(_)){e.error(`⛔ Suppression réservée aux admins/gestionnaires`);return}let r=t.type===`retrait`?`🗑️ Supprimer ce RETRAIT ? Le transfert source redeviendra "à servir" (le code sera de nouveau actif).`:t.type===`envoi`?`🗑️ Supprimer cet ENVOI ? ⚠️ ATTENTION : tous les retraits associés à ce transfert seront AUSSI supprimés.`:`Supprimer cette opération ?`;if(await l(r))try{let n=await h(t.store,t.data);n.retraitRestaure&&n.transfertRestaure?e.success(`✅ Retrait supprimé. Transfert de nouveau à servir (reste : `+u(n.transfertRestaure.nouveauReste)+` $)`):n.envoiSupprime?e.success(`✅ Envoi supprimé`+(n.retraitsSupprimes>0?` + `+n.retraitsSupprimes+` retrait(s) en cascade`:``)):e.success(`✅ Suppression effectuée`);let r=document.getElementById(`page-container`);r&&await y(r,_)}catch(t){e.error(`Erreur : `+t.message)}}async function C(){let n=await t(`mois_actif`)||new Date().toISOString().slice(0,7),i=d(await r(`kin_ctn`),n).filter(e=>(e.reste||0)>0);if(i.sort((e,t)=>(t.date||``).localeCompare(e.date||``)),i.length===0){e.info(`Aucun transfert à servir 🎉`);return}let a=0,o=`<div class="table-responsive"><table class="table"><thead><tr>`;o+=`<th>Date</th><th>Code</th><th>Bénéficiaire</th><th class="text-end">À servir</th><th class="text-end">Reste</th><th></th>`,o+=`</tr></thead><tbody>`,i.forEach(e=>{a+=e.reste||0,o+=`<tr>
      <td>${s(e.date||``)}</td>
      <td><span class="badge bg-warning font-mono" style="font-size:.75rem;">${s(e.codeSecret||`—`)}</span></td>
      <td class="text-left">${s(e.beneficiaire||``)}</td>
      <td class="text-end">${u(e.aServir)}</td>
      <td class="text-end text-danger fw-bold">${u(e.reste)}</td>
      <td><button class="btn btn-sm btn-success" data-retrait="${e.id}">Retrait</button></td>
    </tr>`}),o+=`</tbody></table></div>`;let l=c({title:`⏳ Transferts à servir à Cotonou`,size:`lg`,body:o,footer:`<span class="small text-secondary">${i.length} transfert(s) — Total : ${u(a)} $</span>
             <button class="btn btn-secondary btn-sm" data-action="close">Fermer</button>`}),f=l.el;f.querySelector(`[data-action="close"]`).addEventListener(`click`,l.close),f.querySelectorAll(`[data-retrait]`).forEach(e=>{e.addEventListener(`click`,async()=>{l.close(),await p({agenceLabel:`Cotonou`,sourceStore:`kin_ctn`,profil:_,onSuccess:async()=>{let e=document.getElementById(`page-container`);e&&await y(e,_)}})})})}export{y as render};