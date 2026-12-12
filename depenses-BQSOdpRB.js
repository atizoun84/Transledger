import{S as e,_ as t,d as n,n as r,p as i,u as a}from"./index-B229D2iA.js";import{a as o,c as s,i as c,o as l,s as u,t as d}from"./helpers-B_61C2tc.js";import{t as f}from"./modal-B0S64iRE.js";import{a as p,i as m,s as h}from"./calculs-RYcBe9wH.js";var g=null;async function _(e,n){g=n||null;let r=await t(`mois_actif`)||new Date().toISOString().slice(0,7);e.innerHTML=`
    <h2 class="text-primary fw-bold mb-3" style="font-size:1.05rem;">💸 Dépenses</h2>

    <div class="card card-tl">
      <div class="card-body">
        <div class="row">
          <div class="col-6">
            <label class="form-label">Ville *</label>
            <select id="dep-ville" class="form-select">
              <option value="CTN">Cotonou (CTN)</option>
              <option value="KIN">Kinshasa (KIN)</option>
              <option value="AUTRE">Autres</option>
            </select>
          </div>
          <div class="col-6">
            <label class="form-label">Date *</label>
            <input type="date" id="dep-date" class="form-control" value="${l()}">
          </div>
        </div>
        <div class="row">
          <div class="col-12">
            <label class="form-label">Libellé *</label>
            <input type="text" id="dep-libelle" class="form-control" placeholder="Ex : Carburant, loyer…">
          </div>
        </div>
        <div class="row">
          <div class="col-6">
            <label class="form-label">Montant ($) *</label>
            <input type="number" step="0.01" id="dep-montant" class="form-control" placeholder="0.00">
          </div>
          <div class="col-6">
            <label class="form-label">Agent</label>
            <input type="text" id="dep-agent" class="form-control" placeholder="Nom">
          </div>
        </div>
        <div class="row">
          <div class="col-12">
            <label class="form-label">Observation</label>
            <input type="text" id="dep-obs" class="form-control" placeholder="Notes libres…">
          </div>
        </div>
        <button id="dep-ajouter" class="btn btn-success btn-block mt-2">
          ✅ Enregistrer la dépense
        </button>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <span>📋 Dépenses de ${d(h(r))}</span>
        <div style="display:flex;align-items:center;gap:6px;">
          <span id="dep-total" class="badge bg-primary">—</span>
          <button id="dep-toggle" class="btn-toggle-table">👁️ Afficher</button>
        </div>
      </div>
      <div class="card-body p-0" id="dep-body">
        <div id="dep-liste"></div>
      </div>
    </div>
  `,document.getElementById(`dep-ajouter`).addEventListener(`click`,()=>v()),c(`dep-toggle`,`dep-body`),await b()}async function v(){let n=u(`dep-ville`),r=u(`dep-date`),i=u(`dep-libelle`),o=s(`dep-montant`),c=u(`dep-agent`)||``,l=u(`dep-obs`)||``;if(!r){e.error(`La date est obligatoire`);return}if(!i){e.error(`Le libellé est obligatoire`);return}if(o<=0){e.error(`Le montant doit être supérieur à 0`);return}let d={ville:n,date:r,libelle:i,montant:o,agent:c,obs:l},f=document.getElementById(`dep-ajouter`);f.disabled=!0,f.textContent=`⏳ Enregistrement...`;try{let n=await t(`mois_actif`)||new Date().toISOString().slice(0,7);await a(`depenses`,{mois:n,...d,agentUid:g?.uid||null,agentNomComplet:g?.nom||g?.email||``,agentRole:g?.role||``,createdAt:new Date().toISOString()}),e.success(`✅ Dépense enregistrée`);let r=document.getElementById(`page-container`);r&&await _(r,g)}catch(t){e.error(`Erreur : `+t.message),f.disabled=!1,f.textContent=`✅ Enregistrer la dépense`}}async function y(t){if(!r(g))e.error(`⛔ Seuls les administrateurs et gestionnaires peuvent supprimer.`);else if(await f(`Supprimer cette dépense de <strong>${p(t.montant)} $</strong> ?`))try{await n(`depenses`,t.id),e.success(`✅ Suppression effectuée`),await b()}catch(t){e.error(`Erreur : `+t.message)}}async function b(){let e=document.getElementById(`dep-liste`);if(!e)return;let n=await t(`mois_actif`)||new Date().toISOString().slice(0,7),a=m(await i(`depenses`),n);if(a.length===0){o(e,`Aucune dépense ce mois.`),document.getElementById(`dep-total`).textContent=`Total : 0.00 $`;return}a.sort((e,t)=>(t.date||``).localeCompare(e.date||``)),window._depItems=a;let s=r(g),c=0,l=0,u=0,f=`<div class="table-responsive"><table class="table"><thead><tr>`;f+=`<th>Ville</th><th>Date</th><th>Libellé</th><th>Montant</th><th>Agent</th><th>Créé par</th><th></th>`,f+=`</tr></thead><tbody>`,a.forEach(e=>{e.ville===`CTN`?c+=e.montant||0:e.ville===`KIN`?l+=e.montant||0:u+=e.montant||0;let t=e.ville===`CTN`?`<span class="badge bg-primary">CTN</span>`:e.ville===`KIN`?`<span class="badge bg-success">KIN</span>`:`<span class="badge bg-secondary">Autre</span>`,n=e.agentNomComplet?`<small class="text-secondary">${d(e.agentNomComplet)}</small>`:`<small class="text-secondary">—</small>`,r=s?`<button class="btn btn-sm btn-outline-danger" data-suppr="${e.id}">🗑️</button>`:`<small class="text-secondary" title="Suppression réservée aux admins">🔒</small>`;f+=`<tr>
      <td>${t}</td>
      <td>${d(e.date||`—`)}</td>
      <td class="text-left">${d(e.libelle||`—`)}</td>
      <td class="fw-bold text-danger">${p(e.montant)}</td>
      <td>${d(e.agent||`—`)}</td>
      <td>${n}</td>
      <td>${r}</td>
    </tr>`}),f+=`</tbody></table></div>`,e.innerHTML=f,document.getElementById(`dep-total`).textContent=`CTN : `+p(c)+` | KIN : `+p(l)+` | Autres : `+p(u),e.querySelectorAll(`[data-suppr]`).forEach(e=>{e.addEventListener(`click`,async()=>{let t=parseInt(e.dataset.suppr,10),n=a.find(e=>e.id===t);n&&await y(n)})})}export{_ as render};