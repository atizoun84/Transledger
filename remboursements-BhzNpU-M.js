import{S as e,_ as t,d as n,n as r,p as i,u as a}from"./index-B229D2iA.js";import{a as o,c as s,i as c,o as l,s as u,t as d}from"./helpers-B_61C2tc.js";import{t as f}from"./modal-B0S64iRE.js";import{a as p,i as m,n as h,s as g}from"./calculs-RYcBe9wH.js";var _=null;async function v(e,n){_=n||null;let r=await t(`mois_actif`)||new Date().toISOString().slice(0,7);e.innerHTML=`
    <h2 class="text-primary fw-bold mb-3" style="font-size:1.05rem;">💸 Remboursements</h2>

    <div class="alert alert-warning">
      <strong>⚠️ Attention :</strong> Un remboursement <strong>débite le solde</strong> de l'agence source. Choisissez bien la source (Cotonou, Kinshasa, ou répartition 50/50).
    </div>

    <div class="card card-tl">
      <div class="card-body">
        <div class="row">
          <div class="col-6">
            <label class="form-label">Date *</label>
            <input type="date" id="remb-date" class="form-control" value="${l()}">
          </div>
          <div class="col-6">
            <label class="form-label">Montant ($) *</label>
            <input type="number" step="0.01" inputmode="decimal" id="remb-montant" class="form-control" placeholder="0.00">
          </div>
        </div>

        <div class="row">
          <div class="col-12">
            <label class="form-label">Source à débiter *</label>
            <select id="remb-source" class="form-select">
              <option value="">— Choisir —</option>
              <option value="CTN">🇧🇯 Cotonou uniquement</option>
              <option value="KIN">🇨🇩 Kinshasa uniquement</option>
              <option value="BOTH">🌍 Les deux (50% / 50%)</option>
            </select>
          </div>
        </div>

        <div id="remb-solde-info" style="display:none;margin-top:8px;"></div>

        <div class="row mt-2">
          <div class="col-12">
            <label class="form-label">Bénéficiaire (nom du client)</label>
            <input type="text" id="remb-benef" class="form-control" placeholder="Nom du client remboursé">
          </div>
        </div>

        <div class="row">
          <div class="col-12">
            <label class="form-label">Motif *</label>
            <select id="remb-motif" class="form-select">
              <option value="">— Choisir —</option>
              <option value="annulation">Annulation de transfert</option>
              <option value="litige">Litige</option>
              <option value="erreur">Erreur de saisie</option>
              <option value="non-retrait">Non-retrait (code expiré)</option>
              <option value="autre">Autre</option>
            </select>
          </div>
        </div>

        <div class="row">
          <div class="col-12">
            <div style="display:flex;align-items:center;gap:6px;margin-bottom:4px;">
              <input type="checkbox" id="remb-use-custom" style="width:16px;height:16px;cursor:pointer;">
              <label for="remb-use-custom" style="font-size:.72rem;font-weight:600;color:#6c757d;cursor:pointer;margin:0;">
                Motif personnalisé
              </label>
            </div>
            <input type="text" id="remb-motif-custom" class="form-control" placeholder="Saisir un motif libre (ex: Client décédé)" disabled style="background:#e9ecef;opacity:.6;">
          </div>
        </div>

        <div class="row">
          <div class="col-12">
            <label class="form-label">Observation</label>
            <input type="text" id="remb-obs" class="form-control" placeholder="Notes libres…">
          </div>
        </div>

        <button id="remb-ajouter" class="btn btn-success btn-block mt-2">
          ✅ Enregistrer le remboursement
        </button>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <span>📋 Remboursements de ${d(g(r))}</span>
        <div style="display:flex;align-items:center;gap:6px;">
          <span id="remb-total" class="badge bg-primary">—</span>
          <button id="remb-toggle" class="btn-toggle-table">👁️ Afficher</button>
        </div>
      </div>
      <div class="card-body p-0" id="remb-body">
        <div id="remb-liste"></div>
      </div>
    </div>
  `,document.getElementById(`remb-ajouter`).addEventListener(`click`,()=>b()),document.getElementById(`remb-source`).addEventListener(`change`,y),c(`remb-toggle`,`remb-body`);let i=document.getElementById(`remb-use-custom`),a=document.getElementById(`remb-motif`),o=document.getElementById(`remb-motif-custom`);i.addEventListener(`change`,()=>{i.checked?(o.disabled=!1,o.style.background=``,o.style.opacity=``,o.focus(),a.disabled=!0,a.style.background=`#e9ecef`,a.style.opacity=`.6`,a.value=``):(o.disabled=!0,o.style.background=`#e9ecef`,o.style.opacity=`.6`,o.value=``,a.disabled=!1,a.style.background=``,a.style.opacity=``)}),await S()}async function y(){let e=u(`remb-source`),n=document.getElementById(`remb-solde-info`);if(!n)return;if(!e){n.style.display=`none`;return}let r=await t(`mois_actif`)||new Date().toISOString().slice(0,7),i=await h(`CTN`,r),a=await h(`KIN`,r),o=``;if(e===`CTN`){let e=i>=0?`#d1e7dd`:`#f8d7da`,t=i>=0?`#198754`:`#dc3545`;o=`<div style="padding:10px 12px;background:${e};border-left:4px solid ${t};border-radius:8px;">
      <div style="font-size:.7rem;color:#666;text-transform:uppercase;font-weight:600;">💵 Solde disponible CTN</div>
      <div style="font-size:1.3rem;font-weight:800;color:${t};">${p(i)} $</div>
    </div>`}else if(e===`KIN`){let e=a>=0?`#d1e7dd`:`#f8d7da`,t=a>=0?`#198754`:`#dc3545`;o=`<div style="padding:10px 12px;background:${e};border-left:4px solid ${t};border-radius:8px;">
      <div style="font-size:.7rem;color:#666;text-transform:uppercase;font-weight:600;">💵 Solde disponible KIN</div>
      <div style="font-size:1.3rem;font-weight:800;color:${t};">${p(a)} $</div>
    </div>`}else e===`BOTH`&&(o=`<div style="display:flex;gap:8px;">
      <div style="flex:1;padding:10px 12px;background:#d1e7dd;border-left:4px solid #198754;border-radius:8px;">
        <div style="font-size:.65rem;color:#666;text-transform:uppercase;font-weight:600;">CTN</div>
        <div style="font-size:1.1rem;font-weight:800;color:#198754;">${p(i)} $</div>
      </div>
      <div style="flex:1;padding:10px 12px;background:#d1e7dd;border-left:4px solid #198754;border-radius:8px;">
        <div style="font-size:.65rem;color:#666;text-transform:uppercase;font-weight:600;">KIN</div>
        <div style="font-size:1.1rem;font-weight:800;color:#198754;">${p(a)} $</div>
      </div>
    </div>
    <small class="text-secondary" style="font-size:.7rem;display:block;margin-top:4px;">Répartition : 50% sur chaque caisse</small>`);n.innerHTML=o,n.style.display=`block`}async function b(){let n=u(`remb-date`),r=s(`remb-montant`),i=u(`remb-source`),o=u(`remb-benef`)||``,c=u(`remb-obs`)||``,l=document.getElementById(`remb-use-custom`),d=``;if(l&&l.checked){if(d=(u(`remb-motif-custom`)||``).trim(),!d){e.error(`Saisissez un motif personnalisé`);return}}else if(d=u(`remb-motif`),!d){e.error(`Choisissez un motif`);return}if(!n){e.error(`La date est obligatoire`);return}if(r<=0){e.error(`Le montant doit être supérieur à 0`);return}if(!i){e.error(`Choisissez la source à débiter`);return}let m=0,g=0;i===`CTN`?m=r:i===`KIN`?g=r:(m=r/2,g=r/2);let y=await t(`mois_actif`)||new Date().toISOString().slice(0,7),b=await h(`CTN`,y),x=await h(`KIN`,y);if(m>b&&!await f(`⚠️ Le solde CTN (${p(b)} $) est insuffisant pour ce débit de ${p(m)} $.<br><br>Continuer quand même ?`)||g>x&&!await f(`⚠️ Le solde KIN (${p(x)} $) est insuffisant pour ce débit de ${p(g)} $.<br><br>Continuer quand même ?`))return;let S={date:n,montant:r,source:i,montantCTN:m,montantKIN:g,beneficiaire:o,motif:d,observation:c},C=document.getElementById(`remb-ajouter`);C.disabled=!0,C.textContent=`⏳ Enregistrement...`;try{await a(`remboursements`,{mois:y,...S,agentUid:_?.uid||null,agentNomComplet:_?.nom||_?.email||``,agentRole:_?.role||``,createdAt:new Date().toISOString()}),e.success(`✅ Remboursement enregistré`);let t=document.getElementById(`page-container`);t&&await v(t,_)}catch(t){e.error(`Erreur : `+t.message),C.disabled=!1,C.textContent=`✅ Enregistrer le remboursement`}}async function x(t){if(!r(_))e.error(`⛔ Réservé aux admins/gestionnaires`);else if(await f(`Supprimer ce remboursement de <strong>${p(t.montant)} $</strong> ?<br><br>
    <small class="text-secondary">Le solde sera RECRÉDITÉ (l'inverse du débit).</small>`))try{await n(`remboursements`,t.id),e.success(`✅ Suppression effectuée`),await S()}catch(t){e.error(`Erreur : `+t.message)}}async function S(){let e=document.getElementById(`remb-liste`);if(!e)return;let n=await t(`mois_actif`)||new Date().toISOString().slice(0,7),a=m(await i(`remboursements`),n);if(a.sort((e,t)=>(t.date||``).localeCompare(e.date||``)),a.length===0){o(e,`Aucun remboursement ce mois.`),document.getElementById(`remb-total`).textContent=`0.00 $`;return}let s=r(_),c=0,l=`<div class="table-responsive"><table class="table"><thead><tr>`;l+=`<th>Date</th><th>Source</th><th>Montant</th><th>Bénéficiaire</th><th>Motif</th><th>Agent</th><th></th>`,l+=`</tr></thead><tbody>`;let u={annulation:`Annulation`,litige:`Litige`,erreur:`Erreur de saisie`,"non-retrait":`Non-retrait`,autre:`Autre`};a.forEach(e=>{c+=e.montant||0;let t=``;t=e.source===`CTN`?`<span class="badge bg-primary">🇧🇯 CTN</span>`:e.source===`KIN`?`<span class="badge bg-success">🇨🇩 KIN</span>`:`<span class="badge bg-secondary">🌍 50/50</span>`;let n=e.agentNomComplet?`<small class="text-secondary">${d(e.agentNomComplet)}</small>`:`<small class="text-secondary">—</small>`,r=s?`<button class="btn btn-sm btn-outline-danger" data-suppr="${e.id}">🗑️</button>`:`<small class="text-secondary">🔒</small>`;l+=`<tr>
      <td>${d(e.date||`—`)}</td>
      <td>${t}</td>
      <td class="fw-bold text-danger">${p(e.montant)}</td>
      <td class="text-left">${d(e.beneficiaire||`—`)}</td>
      <td><small>${u[e.motif]||e.motif||`—`}</small></td>
      <td>${n}</td>
      <td>${r}</td>
    </tr>`}),l+=`</tbody></table></div>`,e.innerHTML=l,document.getElementById(`remb-total`).textContent=`Total : `+p(c)+` $`,e.querySelectorAll(`[data-suppr]`).forEach(e=>{e.addEventListener(`click`,async()=>{let t=parseInt(e.dataset.suppr,10),n=a.find(e=>e.id===t);n&&await x(n)})})}export{v as render};