const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-B229D2iA.js","./rolldown-runtime-DK3Fl9T5.js","./firebase-xAqBbcgB.js","./index-BKb4GZ-m.css"])))=>i.map(i=>d[i]);
import{S as e,_ as t,m as n,u as r,x as i}from"./index-B229D2iA.js";import{c as a,n as o,o as s,r as c,s as l,t as u}from"./helpers-B_61C2tc.js";import{r as d}from"./modal-B0S64iRE.js";import{a as f}from"./calculs-RYcBe9wH.js";async function p(n){let{from:r,to:i,sourceStore:o,prefixe:c,profil:u,onSuccess:f}=n,p=Number(await t(`taux_jour`))||0,h=r===`KIN`?`Kinshasa`:`Cotonou`,g=i===`CTN`?`Cotonou`:`Kinshasa`,_=d({title:`📤 Envoi `+h+` → `+g,size:`lg`,body:`
      <div class="row">
        <div class="col-6">
          <label class="form-label">Date *</label>
          <input type="date" id="env-date" class="form-control" value="${s()}">
        </div>
        <div class="col-6">
          <label class="form-label">Heure</label>
          <input type="time" id="env-heure" class="form-control">
        </div>
      </div>
      <div class="row">
        <div class="col-12">
          <label class="form-label">Expéditeur (nom)</label>
          <input type="text" id="env-exp" class="form-control">
        </div>
      </div>
      <div class="row">
        <div class="col-12">
          <label class="form-label">Téléphone expéditeur</label>
          <input type="tel" id="env-tel-exp" class="form-control">
        </div>
      </div>
      <div class="row">
        <div class="col-12">
          <label class="form-label">Bénéficiaire à ${g}</label>
          <input type="text" id="env-benef" class="form-control">
        </div>
      </div>
      <div class="row">
        <div class="col-12">
          <label class="form-label">Téléphone bénéficiaire</label>
          <input type="tel" id="env-tel-benef" class="form-control">
        </div>
      </div>
      <div class="row">
        <div class="col-6">
          <label class="form-label">Montant reçu ($) *</label>
          <input type="number" step="0.01" inputmode="decimal" id="env-recu" class="form-control" placeholder="0.00">
        </div>
        <div class="col-6">
          <label class="form-label">Commission ($) *</label>
          <input type="number" step="0.01" inputmode="decimal" id="env-comm" class="form-control" placeholder="0.00" value="0">
        </div>
      </div>
      <div class="row">
        <div class="col-6">
          <label class="form-label">À servir ($)</label>
          <input type="number" step="0.01" id="env-aservir" class="form-control bg-light" readonly>
        </div>
        <div class="col-6">
          <label class="form-label">Taux du jour</label>
          <input type="number" step="0.01" id="env-taux" class="form-control" value="${p||``}">
        </div>
      </div>
      `,footer:`
      <button type="button" class="btn btn-secondary btn-sm" data-action="cancel">Annuler</button>
      <button type="button" class="btn btn-success btn-sm" id="env-submit">✅ Valider et enregistrer</button>
    `,onClose:()=>{}}),v=_.el,y=v.querySelector(`#env-recu`),b=v.querySelector(`#env-comm`),x=v.querySelector(`#env-aservir`),S=()=>{let e=parseFloat(y.value)||0,t=parseFloat(b.value)||0;return x.value=(e-t).toFixed(2),{recu:e,commission:t,aServir:e-t}};[`input`,`change`,`blur`,`keyup`].forEach(e=>{y.addEventListener(e,S),b.addEventListener(e,S)}),S(),v.querySelector(`[data-action="cancel"]`).addEventListener(`click`,_.close),v.querySelector(`#env-submit`).addEventListener(`click`,async()=>{let t=l(`env-date`),n=a(`env-recu`),s=a(`env-comm`);if(t===null){e.error(`La date est obligatoire`);return}if(n<=0){e.error(`Le montant reçu doit être supérieur à 0`);return}if(s<0){e.error(`La commission ne peut pas être négative`);return}if(s>=n){e.error(`La commission doit être inférieure au montant reçu`);return}let d=n-s;await m({data:{date:t,heure:l(`env-heure`)||``,taux:a(`env-taux`),expediteur:l(`env-exp`)||``,telExp:l(`env-tel-exp`)||``,beneficiaire:l(`env-benef`)||``,telephone:l(`env-tel-benef`)||``,recu:n,commission:s,aServir:d,servi:0,reste:d},from:r,to:i,sourceStore:o,prefixe:c,modal:_,profil:u,onSuccess:f})})}async function m({data:n,from:a,to:s,sourceStore:l,prefixe:u,modal:d,profil:f,onSuccess:p}){let m=d.el.querySelector(`#env-submit`);m&&(m.disabled=!0,m.textContent=`⏳ Enregistrement...`);try{let{dbGetAll:m}=await i(async()=>{let{dbGetAll:e}=await import(`./index-B229D2iA.js`).then(e=>e.h);return{dbGetAll:e}},__vite__mapDeps([0,1,2,3]),import.meta.url),g=await c(async e=>m(e)),_=await o(u,async e=>m(e)),v={mois:await t(`mois_actif`)||new Date().toISOString().slice(0,7),...n,servi:0,code:_,codeSecret:g,type:`envoi`,reste:n.aServir,agentUid:f?f.uid:null,agentNomComplet:f&&(f.nom||f.email)||``,agentRole:f?f.role:``,createdAt:new Date().toISOString()};await r(l,v),d.close(),e.success(`✅ Envoi enregistré`),h({codeSecret:g,codeEnvoi:_,expediteur:v.expediteur,beneficiaire:v.beneficiaire,montant:v.aServir,source:a===`KIN`?`Kinshasa`:`Cotonou`,dest:s===`CTN`?`Cotonou`:`Kinshasa`}),typeof p==`function`&&await p()}catch(t){e.error(`Erreur : `+t.message),m&&(m.disabled=!1,m.textContent=`✅ Valider et enregistrer`)}}function h(e){let{codeSecret:t,codeEnvoi:n,expediteur:r,beneficiaire:i,montant:a,source:o,dest:s}=e,c=`🔐 RETRAIT AFRI LINK LEDGER
━━━━━━━━━━━━━━━━━━━━━━━━
Code envoi : `+n+`
Expéditeur : `+(r||`—`)+`
Bénéficiaire : `+(i||`—`)+`
Agence : `+o+` → `+s+`
Montant à servir : `+f(a)+` $

🔑 CODE SECRET : `+t+`
━━━━━━━━━━━━━━━━━━━━━━━━
Présentez ce code à l'agence `+s+` pour retirer les fonds.`,l=d({title:`✅ Envoi enregistré avec succès`,headerClass:`modal-success`,body:`
      <div class="text-center">
        <p class="text-secondary small mb-2">🔐 CODE SECRET À COMMUNIQUER AU BÉNÉFICIAIRE</p>
        <div class="code-secret-display" id="succ-code">${t}</div>
        <div class="d-flex gap-2 mt-3" style="justify-content:center;">
          <button class="btn btn-primary btn-sm" id="succ-copie-code">📋 Copier le code</button>
          <button class="btn btn-outline-primary btn-sm" id="succ-copie-tout">📋 Copier tout</button>
        </div>
        <div id="succ-feedback" class="text-success small mt-2" style="display:none;">✅ Copié !</div>
        <hr>
        <div class="text-left small">
          <div class="d-flex justify-between mb-1"><span class="text-secondary">Code envoi :</span><strong>${n}</strong></div>
          <div class="d-flex justify-between mb-1"><span class="text-secondary">Expéditeur :</span><strong>${u(r||`—`)}</strong></div>
          <div class="d-flex justify-between mb-1"><span class="text-secondary">Bénéficiaire :</span><strong>${u(i||`—`)}</strong></div>
          <div class="d-flex justify-between mb-1"><span class="text-secondary">À servir :</span><strong class="text-success">${f(a)} $</strong></div>
        </div>
      </div>
    `,footer:`<button type="button" class="btn btn-success btn-block fw-bold" data-action="close">✅ Terminé</button>`}),p=l.el;p.querySelector(`[data-action="close"]`).addEventListener(`click`,l.close);let m=async e=>{try{if(navigator.clipboard&&navigator.clipboard.writeText)return await navigator.clipboard.writeText(e),!0;let t=document.createElement(`textarea`);return t.value=e,t.style.position=`fixed`,t.style.opacity=`0`,document.body.appendChild(t),t.select(),document.execCommand(`copy`),document.body.removeChild(t),!0}catch{return!1}},h=p.querySelector(`#succ-feedback`),g=p.querySelector(`#succ-code`),_=()=>{h.style.display=`block`,g.classList.add(`copie-success`),setTimeout(()=>g.classList.remove(`copie-success`),700)};p.querySelector(`#succ-copie-code`).addEventListener(`click`,async()=>{await m(t)&&_()}),p.querySelector(`#succ-copie-tout`).addEventListener(`click`,async()=>{await m(c)&&_()}),setTimeout(async()=>{await m(c)&&_()},400)}async function g(t){let{agenceLabel:n,sourceStore:r,profil:a,onSuccess:o}=t,s=d({title:`💵 Retrait — `+n,headerClass:`modal-success`,size:`lg`,body:`
      <div class="alert alert-info small">
        <strong>ℹ️ Info :</strong> Saisissez le <strong>code secret</strong> communiqué par l'expéditeur.
      </div>
      <label class="form-label">Code secret (6 chiffres)</label>
      <input type="text" id="ret-code" class="form-control text-center font-mono"
             maxlength="6" placeholder="••••••"
             style="letter-spacing:.5rem;font-size:1.5rem;">
      <button class="btn btn-outline-primary btn-sm btn-block mt-2" id="ret-verifier">
        🔍 Vérifier le code
      </button>

      <div id="ret-resultat" style="display:none;">
        <div class="alert alert-success small mb-2 mt-2">✅ Transfert trouvé !</div>
        <div class="card bg-light">
          <div class="card-body p-2 small">
            <div><strong>Code envoi :</strong> <span id="ret-info-code">—</span></div>
            <div><strong>Expéditeur :</strong> <span id="ret-info-exp">—</span></div>
            <div><strong>Bénéficiaire :</strong> <span id="ret-info-benef">—</span></div>
            <div><strong>Date envoi :</strong> <span id="ret-info-date">—</span></div>
            <hr class="my-2">
            <div class="d-flex justify-between"><span>À servir :</span><strong id="ret-info-aservir">—</strong></div>
            <div class="d-flex justify-between"><span>Déjà servi :</span><strong id="ret-info-servi">—</strong></div>
            <div class="d-flex justify-between text-danger"><span>Reste :</span><strong id="ret-info-reste">—</strong></div>
          </div>
        </div>

        <div class="card border-primary mt-3">
          <div class="card-body p-2">
            <div class="d-flex justify-between align-center mb-2">
              <strong class="small">🙋 Personne qui encaisse le retrait</strong>
              <label class="form-check-label small mb-0" style="cursor:pointer;">
                <input type="checkbox" id="ret-delegue-check" class="form-check-input me-1">
                Délégué / autre personne
              </label>
            </div>
            <div class="mb-2">
              <label class="form-label small mb-1">Nom complet de l'encaisseur *</label>
              <input type="text" id="ret-encaisseur-nom" class="form-control form-control-sm" placeholder="Nom du bénéficiaire ou délégué">
            </div>
            <div>
              <label class="form-label small mb-1">Téléphone de l'encaisseur <span id="ret-tel-req" style="display:none;color:#dc3545;">*</span></label>
              <input type="tel" id="ret-encaisseur-tel" class="form-control form-control-sm" placeholder="Ex : +243 ... ou +229 ...">
            </div>
          </div>
        </div>

        <label class="form-label mt-3">Montant à retirer maintenant ($)</label>
        <input type="number" step="0.01" inputmode="decimal" id="ret-montant" class="form-control">
<button class="btn btn-success btn-block mt-3 fw-bold" id="ret-submit">
          ✅ Confirmer le retrait
        </button>
      </div>
    `,onClose:()=>{}}),c=s.el,l={item:null,sourceStore:r},u=c.querySelector(`#ret-delegue-check`),p=c.querySelector(`#ret-encaisseur-nom`),m=c.querySelector(`#ret-encaisseur-tel`),h=c.querySelector(`#ret-tel-req`);u.addEventListener(`change`,()=>{let e=l.item;h.style.display=u.checked?`inline`:`none`,u.checked?(p.value.trim()===(e?.beneficiaire||``).trim()&&(p.value=``),m.value=``,p.focus()):e&&(p.value=e.beneficiaire||``,m.value=e.telephone||``)}),c.querySelector(`#ret-verifier`).addEventListener(`click`,async()=>{let{dbGetAll:t}=await i(async()=>{let{dbGetAll:e}=await import(`./index-B229D2iA.js`).then(e=>e.h);return{dbGetAll:e}},__vite__mapDeps([0,1,2,3]),import.meta.url),n=c.querySelector(`#ret-code`).value.trim();if(n.length!==6){e.error(`Le code doit faire 6 chiffres`);return}let a=(await t(r)).find(e=>e.codeSecret===n&&(e.reste||0)>0);a===void 0?(e.error(`Code invalide ou transfert déjà soldé`),c.querySelector(`#ret-resultat`).style.display=`none`):(l.item=a,c.querySelector(`#ret-info-code`).textContent=a.code||`—`,c.querySelector(`#ret-info-exp`).textContent=a.expediteur||`—`,c.querySelector(`#ret-info-benef`).textContent=a.beneficiaire||`—`,c.querySelector(`#ret-info-date`).textContent=a.date||`—`,c.querySelector(`#ret-info-aservir`).textContent=f(a.aServir)+` $`,c.querySelector(`#ret-info-servi`).textContent=f(a.servi||0)+` $`,c.querySelector(`#ret-info-reste`).textContent=f(a.reste)+` $`,u.checked=!1,h.style.display=`none`,p.value=a.beneficiaire||``,m.value=a.telephone||``,c.querySelector(`#ret-montant`).value=(a.reste||0).toFixed(2),c.querySelector(`#ret-montant`).max=a.reste||0,c.querySelector(`#ret-resultat`).style.display=`block`)}),c.querySelector(`#ret-submit`).addEventListener(`click`,async()=>{if(l.item===null)return;let t=parseFloat(c.querySelector(`#ret-montant`).value)||0,i=p.value.trim(),d=m.value.trim(),h=l.item,g=h.reste||0,v=u.checked||i.toLowerCase()!==(h.beneficiaire||``).trim().toLowerCase();i?v&&!d?(e.error(`Renseignez le numéro de téléphone du délégué`),m.focus()):t<=0?e.error(`Montant invalide`):t>g?e.error(`Le montant dépasse le reste à servir (`+f(g)+` $)`):await _({data:{date:new Date().toISOString().slice(0,10),heure:new Date().toTimeString().slice(0,5),codeEnvoi:h.code||``,codeSecret:h.codeSecret||``,expediteur:h.expediteur||``,beneficiaire:h.beneficiaire||``,telephone:h.telephone||``,encaisseurNom:i,encaisseurTelephone:d,estDelegue:v,montant:t,montantRetrait:t,resteApres:g-t,transfertId:h.id,sourceStore:r},item:h,sourceStore:r,modal:s,agenceLabel:n,profil:a,onSuccess:o}):(e.error(`Renseignez le nom de la personne qui encaisse`),p.focus())})}async function _({data:i,item:a,sourceStore:o,modal:s,agenceLabel:c,profil:l,onSuccess:u}){let d=s.el.querySelector(`#ret-submit`);d&&(d.disabled=!0,d.textContent=`⏳ Enregistrement...`);try{a.servi=(a.servi||0)+i.montant,a.reste=(a.aServir||0)-a.servi,await n(o,a);let d=await t(`mois_actif`)||new Date().toISOString().slice(0,7);await r(`retraits`,{mois:d,...i,agence:c,agentUid:l?l.uid:null,agentNomComplet:l&&(l.nom||l.email)||``,agentRole:l?l.role:``,createdAt:new Date().toISOString()}),e.success(`✅ Retrait validé : `+f(i.montant)+` $ — Reste : `+f(a.reste)+` $`),s.close(),typeof u==`function`&&await u()}catch(t){e.error(`Erreur : `+t.message),d&&(d.disabled=!1,d.textContent=`✅ Confirmer le retrait`)}}export{g as n,p as t};