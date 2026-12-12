import{S as e,_ as t,d as n,n as r,p as i,u as a}from"./index-B229D2iA.js";import{a as o,c as s,i as c,o as l,s as u,t as d}from"./helpers-B_61C2tc.js";import{t as f}from"./modal-B0S64iRE.js";import{a as p,i as m,s as h}from"./calculs-RYcBe9wH.js";var g=null;async function _(e,n){g=n||null;let r=await t(`mois_actif`)||new Date().toISOString().slice(0,7),a=(await i(`agents`)).filter(e=>e.actif!==!1);e.innerHTML=`
    <h2 class="text-primary fw-bold mb-3" style="font-size:1.05rem;">💼 Approvisionnement</h2>

    <div class="card card-tl">
      <div class="card-body">
        <div class="row">
          <div class="col-6">
            <label class="form-label">Date *</label>
            <input type="date" id="appro-date" class="form-control" value="${l()}">
          </div>
          <div class="col-6">
            <label class="form-label">Montant ($) *</label>
            <input type="number" step="0.01" id="appro-montant" class="form-control" placeholder="0.00">
          </div>
        </div>
        <div class="row">
          <div class="col-12">
            <label class="form-label">Agence à approvisionner *</label>
            <div class="d-flex gap-2">
              <label style="flex:1;display:flex;align-items:center;gap:6px;padding:8px;border:1px solid var(--tl-border);border-radius:8px;">
                <input type="radio" name="appro-agence" value="CTN">
                <span>🇧🇯 Cotonou</span>
              </label>
              <label style="flex:1;display:flex;align-items:center;gap:6px;padding:8px;border:1px solid var(--tl-border);border-radius:8px;">
                <input type="radio" name="appro-agence" value="KIN">
                <span>🇨🇩 Kinshasa</span>
              </label>
            </div>
          </div>
        </div>
        <div class="row">
          <div class="col-12">
            <label class="form-label">Agent apporteur *</label>
            <select id="appro-agent" class="form-select">
              <option value="">— Choisir un agent —</option>
              ${a.map(e=>`<option value="${d(e.nom)}">${d(e.nom)}</option>`).join(``)}
            </select>
          </div>
        </div>
        <div class="row">
          <div class="col-12">
            <label class="form-label">Libellé</label>
            <input type="text" id="appro-libelle" class="form-control" placeholder="Ex : Apport caisse KIN">
          </div>
        </div>
        <div class="row">
          <div class="col-12">
            <label class="form-label">Observation</label>
            <textarea id="appro-observation" class="form-control" rows="2" placeholder="Notes libres…"></textarea>
          </div>
        </div>
        <button id="appro-ajouter" class="btn btn-success btn-block mt-2">
          ✅ Enregistrer l'approvisionnement
        </button>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <span>📋 Transactions de ${d(h(r))}</span>
        <div style="display:flex;align-items:center;gap:6px;">
          <span id="appro-total" class="badge bg-primary">—</span>
          <button id="appro-toggle" class="btn-toggle-table">👁️ Afficher</button>
        </div>
      </div>
      <div class="card-body p-0" id="appro-body">
        <div id="appro-liste"></div>
      </div>
    </div>
  `,document.getElementById(`appro-ajouter`).addEventListener(`click`,()=>v()),c(`appro-toggle`,`appro-body`),await b()}async function v(){let n=u(`appro-date`),r=document.querySelector(`input[name="appro-agence"]:checked`),i=r?r.value:``,o=s(`appro-montant`),c=document.getElementById(`appro-agent`)?.value||``,l=u(`appro-libelle`)||``,d=u(`appro-observation`)||``;if(!n){e.error(`La date est obligatoire`);return}if(!i){e.error(`Choisissez une agence`);return}if(o<=0){e.error(`Le montant doit être supérieur à 0`);return}if(!c){e.error(`Choisissez un agent apporteur`);return}let f={date:n,agence:i,montant:o,agentNom:c,libelle:l,observation:d},p=document.getElementById(`appro-ajouter`);p.disabled=!0,p.textContent=`⏳ Enregistrement...`;try{let n=await t(`mois_actif`)||new Date().toISOString().slice(0,7);await a(`appro`,{mois:n,...f,agentUid:g?.uid||null,agentNomComplet:g?.nom||g?.email||``,agentRole:g?.role||``,createdAt:new Date().toISOString()}),e.success(`✅ Approvisionnement enregistré`);let r=document.getElementById(`page-container`);r&&await _(r,g)}catch(t){e.error(`Erreur : `+t.message),p.disabled=!1,p.textContent=`✅ Enregistrer l'approvisionnement`}}async function y(t){if(!r(g))e.error(`⛔ Seuls les administrateurs et gestionnaires peuvent supprimer.`);else if(await f(`Supprimer cet approvisionnement de <strong>${p(t.montant)} $</strong> ?`))try{await n(`appro`,t.id),e.success(`✅ Suppression effectuée`),await b()}catch(t){e.error(`Erreur : `+t.message)}}async function b(){let e=document.getElementById(`appro-liste`);if(!e)return;let n=await t(`mois_actif`)||new Date().toISOString().slice(0,7),a=m(await i(`appro`),n);if(a.length===0){o(e,`Aucune transaction ce mois.`),document.getElementById(`appro-total`).textContent=`Total : 0.00 $`;return}a.sort((e,t)=>(t.date||``).localeCompare(e.date||``)),window._approItems=a;let s=r(g),c=0,l=0,u=`<div class="table-responsive"><table class="table"><thead><tr>`;u+=`<th>Date</th><th>Agence</th><th>Agent</th><th>Libellé</th><th>Montant</th><th>Créé par</th><th></th>`,u+=`</tr></thead><tbody>`,a.forEach(e=>{e.agence===`CTN`?c+=e.montant||0:e.agence===`KIN`&&(l+=e.montant||0);let t=e.agence===`CTN`?`<span class="badge bg-primary">🇧🇯 CTN</span>`:`<span class="badge bg-success">🇨🇩 KIN</span>`,n=e.agentNomComplet?`<small class="text-secondary">${d(e.agentNomComplet)}</small>`:`<small class="text-secondary">—</small>`,r=s?`<button class="btn btn-sm btn-outline-danger" data-suppr="${e.id}">🗑️</button>`:`<small class="text-secondary" title="Suppression réservée aux admins">🔒</small>`;u+=`<tr>
      <td>${d(e.date||`—`)}</td>
      <td>${t}</td>
      <td>${d(e.agentNom||`—`)}</td>
      <td class="text-left">${d(e.libelle||`—`)}</td>
      <td class="fw-bold">${p(e.montant)}</td>
      <td>${n}</td>
      <td>${r}</td>
    </tr>`}),u+=`</tbody></table></div>`,e.innerHTML=u,document.getElementById(`appro-total`).textContent=`CTN : `+p(c)+` $ | KIN : `+p(l)+` $`,e.querySelectorAll(`[data-suppr]`).forEach(e=>{e.addEventListener(`click`,async()=>{let t=parseInt(e.dataset.suppr,10),n=a.find(e=>e.id===t);n&&await y(n)})})}export{_ as render};