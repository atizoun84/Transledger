import{S as e,_ as t,b as n,g as r,t as i,v as a,y as o}from"./index-B229D2iA.js";import{c as s}from"./helpers-B_61C2tc.js";import{t as c}from"./modal-B0S64iRE.js";import{a as l}from"./calculs-RYcBe9wH.js";async function u(r){let a=await t(`mois_actif`)||new Date().toISOString().slice(0,7),o=Number(await t(`taux_jour`))||0,m=Number(await t(`solde_initial_ctn_`+a))||0,h=Number(await t(`solde_initial_kin_`+a))||0,g=await t(`report_locked_`+a)===!0;r.innerHTML=`
    <h2 class="text-primary fw-bold mb-3" style="font-size:1.05rem;">⚙️ Paramètres</h2>

    <!-- Mois actif -->
    <div class="card">
      <div class="card-header">📅 Mois actif</div>
      <div class="card-body">
        <input type="month" id="param-mois" class="form-control" value="${a}">
        <small class="text-secondary">Toutes les saisies seront rattachées à ce mois.</small>
      </div>
    </div>

    <!-- Taux du jour -->
    <div class="card">
      <div class="card-header">💱 Taux du jour</div>
      <div class="card-body">
        <label class="form-label">Taux (FCFA pour 1 $)</label>
        <div style="display:flex;gap:6px;align-items:center;">
          <span style="white-space:nowrap;">1 $ =</span>
          <input type="number" step="0.01" id="param-taux" class="form-control" value="${o||``}" placeholder="ex: 595">
          <span style="white-space:nowrap;">FCFA</span>
        </div>
        <button id="param-save-taux" class="btn btn-primary btn-block mt-2">💾 Enregistrer le taux</button>
        <small class="text-secondary d-block mt-2">Ce taux sera utilisé par défaut dans tous les formulaires.</small>
      </div>
    </div>

    <!-- Report du mois -->
    <div class="card">
      <div class="card-header">
        <span>🔄 Report du mois précédent</span>
        ${g?`<span class="badge bg-success">🔒 Verrouillé</span>`:``}
      </div>
      <div class="card-body">
        <label class="form-label">Solde initial CTN ($)</label>
        <input type="number" step="0.01" id="param-solde-ctn" class="form-control"
               value="${m||``}" placeholder="0.00"
               ${g?`readonly`:``}
               ${g?`style="background:#f0fdf4;color:#00AA00;font-weight:800;border-color:#00AA00;cursor:not-allowed;"`:``}>

        <label class="form-label mt-2">Solde initial KIN ($)</label>
        <input type="number" step="0.01" id="param-solde-kin" class="form-control"
               value="${h||``}" placeholder="0.00"
               ${g?`readonly`:``}
               ${g?`style="background:#f0fdf4;color:#00AA00;font-weight:800;border-color:#00AA00;cursor:not-allowed;"`:``}>

        ${g?`<button id="param-unlock-report" class="btn btn-danger btn-block mt-2">🔓 Déverrouiller</button>`:`<button id="param-save-report" class="btn btn-success btn-block mt-2">💾 Enregistrer le report</button>`}
      </div>
    </div>

    <!-- Données -->
    <div class="card">
      <div class="card-header">🗄️ Données</div>
      <div class="card-body">
        <button id="param-export" class="btn btn-outline-primary btn-block mb-2">⬇️ Exporter en JSON</button>
        <label class="btn btn-outline-primary btn-block mb-2" style="position:relative;overflow:hidden;">
          ⬆️ Importer un JSON
          <input type="file" id="param-import" accept=".json" style="position:absolute;left:-9999px;">
        </label>
        <button id="param-reset" class="btn btn-outline-danger btn-block">🗑️ Réinitialiser toutes les données</button>
      </div>
    </div>

    <!-- À propos -->
    <div class="card">
      <div class="card-header">ℹ️ À propos</div>
      <div class="card-body small text-secondary">
        <div><strong>TransLedger</strong> v2.0</div>
        <div>Auteur : Atizoun</div>
        <div>Gestion de transferts KIN ↔ CTN</div>
      </div>
    </div>
  `,document.getElementById(`param-mois`).addEventListener(`change`,async t=>{let i=t.target.value;i&&(await n(`mois_actif`,i),e.success(`Mois actif : `+i),await u(r))}),document.getElementById(`param-save-taux`).addEventListener(`click`,async()=>{let t=s(`param-taux`);await n(`taux_jour`,t),await i(),e.success(`Taux enregistré : `+t+` FCFA/$`)}),g?document.getElementById(`param-unlock-report`).addEventListener(`click`,async()=>{await c(`🔓 Déverrouiller le report ?<br><br><small class="text-secondary">Vous pourrez modifier les soldes initiaux du mois.</small>`)&&(await n(`report_locked_`+a,!1),e.info(`Report déverrouillé`),await u(r))}):document.getElementById(`param-save-report`).addEventListener(`click`,async()=>{let t=s(`param-solde-ctn`),i=s(`param-solde-kin`);await n(`solde_initial_ctn_`+a,t),await n(`solde_initial_kin_`+a,i),await n(`report_locked_`+a,!0),e.success(`✅ Report enregistré et verrouillé : CTN `+l(t)+` $, KIN `+l(i)+` $`),await u(r)}),document.getElementById(`param-export`).addEventListener(`click`,d),document.getElementById(`param-import`).addEventListener(`change`,f),document.getElementById(`param-reset`).addEventListener(`click`,p)}async function d(){try{let t=await r(),n=new Blob([JSON.stringify(t,null,2)],{type:`application/json`}),i=URL.createObjectURL(n),a=document.createElement(`a`);a.href=i,a.download=`transledger_backup_`+new Date().toISOString().slice(0,10)+`.json`,document.body.appendChild(a),a.click(),document.body.removeChild(a),URL.revokeObjectURL(i),e.success(`💾 Export JSON effectué`)}catch(t){e.error(`Erreur export : `+t.message)}}async function f(t){let n=t.target.files[0];if(n){if(!await c(`Cette action va REMPLACER toutes les données. Continuer ?`))t.target.value=``;else{try{let t=await n.text(),r=JSON.parse(t);await a(r),e.success(`✅ Import réussi`),setTimeout(async()=>{let e=document.getElementById(`page-container`);e&&await u(e)},500)}catch(t){e.error(`Erreur import : `+t.message)}t.target.value=``}}}async function p(){if(await c(`⚠️ Supprimer TOUTES les données ? Cette action est irréversible.`))try{await o(),e.success(`♻️ Base réinitialisée`),setTimeout(async()=>{let e=document.getElementById(`page-container`);e&&await u(e)},500)}catch(t){e.error(`Erreur reset : `+t.message)}}export{u as render};