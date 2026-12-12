import{S as e,_ as t,d as n,n as r,p as i,u as a}from"./index-B229D2iA.js";import{a as o,c as s,i as c,o as l,s as u,t as d}from"./helpers-B_61C2tc.js";import{t as f}from"./modal-B0S64iRE.js";import{a as p,i as m,s as h,t as g}from"./calculs-RYcBe9wH.js";var _=null;async function v(e,n){_=n||null;let r=await t(`mois_actif`)||new Date().toISOString().slice(0,7);e.innerHTML=`
    <h2 class="text-primary fw-bold mb-3" style="font-size:1.05rem;">🔁 Compensations inter-agences</h2>

    <div class="alert alert-info">
      <strong>ℹ️ Info :</strong> Transférez le montant encaissé par l'agence émettrice vers l'agence qui doit payer le bénéficiaire. Compensations <strong>partielles multiples</strong> possibles.
    </div>

    <div class="row">
      <div class="col-6">
        <div class="kpi-card" style="background:var(--tl-primary);">
          <div class="label">🇧🇯 CTN → 🇨🇩 KIN</div>
          <div class="value" id="comp-reste-ctn-kin">—</div>
          <div class="small-xs" style="opacity:.85;">Reste à compenser</div>
        </div>
      </div>
      <div class="col-6">
        <div class="kpi-card" style="background:var(--tl-success);">
          <div class="label">🇨🇩 KIN → 🇧🇯 CTN</div>
          <div class="value" id="comp-reste-kin-ctn">—</div>
          <div class="small-xs" style="opacity:.85;">Reste à compenser</div>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-header">➕ Nouvelle compensation</div>
      <div class="card-body">
        <div class="row">
          <div class="col-12">
            <label class="form-label">Sens *</label>
            <select id="comp-sens" class="form-select">
              <option value="">— Choisir —</option>
              <option value="CTN_KIN">🇧🇯 Cotonou → 🇨🇩 Kinshasa</option>
              <option value="KIN_CTN">🇨🇩 Kinshasa → 🇧🇯 Cotonou</option>
            </select>
          </div>
        </div>
        <div class="row">
          <div class="col-6">
            <label class="form-label">Date *</label>
            <input type="date" id="comp-date" class="form-control" value="${l()}">
          </div>
          <div class="col-6">
            <label class="form-label">Montant ($) *</label>
            <input type="number" step="0.01" inputmode="decimal" id="comp-montant" class="form-control" placeholder="0.00">
          </div>
        </div>
        <div class="row">
          <div class="col-12">
            <label class="form-label">Observation</label>
            <input type="text" id="comp-observation" class="form-control" placeholder="Ex : Compensation partielle #1/3">
          </div>
        </div>
        <button id="comp-ajouter" class="btn btn-success btn-block mt-2">
          ✅ Enregistrer la compensation
        </button>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <span>📋 Historique de ${d(h(r))}</span>
        <div style="display:flex;align-items:center;gap:6px;">
          <span id="comp-totaux" class="badge bg-primary">—</span>
          <button id="comp-toggle" class="btn-toggle-table">👁️ Afficher</button>
        </div>
      </div>
      <div class="card-body p-0" id="comp-body">
        <div id="comp-liste"></div>
      </div>
    </div>
  `,document.getElementById(`comp-ajouter`).addEventListener(`click`,()=>b()),c(`comp-toggle`,`comp-body`),await y(),await S()}async function y(){let e=await t(`mois_actif`)||new Date().toISOString().slice(0,7),n=await g(e);document.getElementById(`comp-reste-ctn-kin`).textContent=p(n.resteCtnKin)+` $`,document.getElementById(`comp-reste-kin-ctn`).textContent=p(n.resteKinCtn)+` $`}async function b(){let n=u(`comp-sens`),r=u(`comp-date`),i=s(`comp-montant`),o=u(`comp-observation`)||``;if(!n){e.error(`Choisissez le sens de la compensation`);return}if(!r){e.error(`La date est obligatoire`);return}if(i<=0){e.error(`Le montant doit être supérieur à 0`);return}let[c,l]=n.split(`_`),d=await t(`mois_actif`)||new Date().toISOString().slice(0,7),f=await g(d),m=c===`CTN`?f.resteCtnKin:f.resteKinCtn;if(i>m+.01){e.error(`Montant supérieur au reste à compenser (`+p(m)+` $)`);return}let h={date:r,source:c,dest:l,montant:i,observation:o,auto:!1},y=document.getElementById(`comp-ajouter`);y.disabled=!0,y.textContent=`⏳ Enregistrement...`;try{await a(`compensations`,{mois:d,...h,agentUid:_?.uid||null,agentNomComplet:_?.nom||_?.email||``,agentRole:_?.role||``,createdAt:new Date().toISOString()}),e.success(`✅ Compensation enregistrée`);let t=document.getElementById(`page-container`);t&&await v(t,_)}catch(t){e.error(`Erreur : `+t.message),y.disabled=!1,y.textContent=`✅ Enregistrer la compensation`}}async function x(t){if(!r(_))e.error(`⛔ Suppression réservée aux admins/gestionnaires`);else if(await f(`🗑️ Supprimer cette compensation de <strong>${p(t.montant)} $</strong> ?`))try{await n(`compensations`,t.id),e.success(`✅ Compensation supprimée`),await S()}catch(t){e.error(`Erreur : `+t.message)}}async function S(){let e=document.getElementById(`comp-liste`);if(!e)return;let n=await t(`mois_actif`)||new Date().toISOString().slice(0,7),a=m(await i(`compensations`),n);a.sort((e,t)=>(t.date||``).localeCompare(e.date||``));let s=document.getElementById(`comp-totaux`);if(a.length===0){o(e,`Aucune compensation enregistrée ce mois.`),s&&(s.textContent=`0`);return}let c=r(_),l=`<div class="table-responsive"><table class="table"><thead><tr>`;l+=`<th>Date</th><th>Sens</th><th>Montant</th><th>Observation</th><th>Agent</th><th></th>`,l+=`</tr></thead><tbody>`;let u=0,f=0;a.forEach(e=>{e.source===`CTN`?u+=e.montant||0:f+=e.montant||0;let t=e.source===`CTN`?`<span class="badge bg-primary">🇧🇯 CTN → 🇨🇩 KIN</span>`:`<span class="badge bg-success">🇨🇩 KIN → 🇧🇯 CTN</span>`,n=e.agentNomComplet?`<small class="text-secondary">${d(e.agentNomComplet)}</small>`:`<small class="text-secondary">—</small>`,r=c?`<button class="btn btn-sm btn-outline-danger" data-suppr="${e.id}">🗑️</button>`:`<small class="text-secondary" title="Suppression réservée aux admins">🔒</small>`;l+=`<tr>
      <td>${d(e.date||`—`)}</td>
      <td>${t}</td>
      <td class="fw-bold">${p(e.montant)}</td>
      <td class="text-left small text-secondary">${d(e.observation||`—`)}</td>
      <td>${n}</td>
      <td>${r}</td>
    </tr>`}),l+=`</tbody></table></div>`,e.innerHTML=l,s&&(s.textContent=`CTN→KIN : `+p(u)+` $ | KIN→CTN : `+p(f)+` $`),e.querySelectorAll(`[data-suppr]`).forEach(e=>{e.addEventListener(`click`,async()=>{let t=parseInt(e.dataset.suppr,10),n=a.find(e=>e.id===t);n&&await x(n)})})}export{v as render};