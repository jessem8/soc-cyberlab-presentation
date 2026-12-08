(() => {
  const intro = [
    ['Le SOC, la tour de contrôle', 'Une équipe surveille les systèmes, enquête sur les alertes et organise la réponse.'],
    ['Une journée ordinaire', 'Les postes Windows et Linux produisent des événements, même lorsque tout fonctionne normalement.'],
    ['Collecter les traces', 'Un agent récupère les journaux sur chaque machine et les transmet à la plateforme de sécurité.'],
    ['Du journal au SIEM', 'Le SIEM rassemble les événements et aide les analystes à repérer les comportements suspects.'],
    ['Des systèmes, des formats', 'Windows et Linux écrivent leurs journaux différemment. Les champs extraits permettent de les comparer.'],
    ['À vous de choisir', 'Suivons maintenant une série de tentatives de connexion sur une machine Windows ou Linux.']
  ];
  const steps = [
    ['Des tentatives répétées', 'Une source extérieure essaie plusieurs fois de se connecter au compte privilégié.'],
    ['La machine garde une trace', 'Chaque échec apparaît dans le journal local de la machine ciblée.'],
    ['L’agent collecte', 'Un agent lit le journal de la machine et récupère les événements utiles.'],
    ['Le journal voyage', 'L’agent transmet les événements à la plateforme de collecte du SOC.'],
    ['Comprendre les champs', 'Le système extrait les informations utiles : compte, adresse source et heure.'],
    ['Relier les indices', 'Dans ce scénario, cinq échecs depuis une même adresse en 60 secondes déclenchent une règle illustrative.'],
    ['Une alerte est créée', 'Les événements associés deviennent une alerte consultable par l’équipe de sécurité.'],
    ['Le SIEM attire l’attention', 'L’analyste examine l’alerte, sa source, sa cible et les événements qui la justifient.'],
    ['Transmettre au SOAR', 'L’alerte et son contexte sont transmis à un outil d’orchestration simulé.'],
    ['Un playbook se met en marche', 'Le playbook organise les étapes de vérification et prépare une proposition de réponse.'],
    ['Recevoir l’alerte', 'Le dossier contient la machine ciblée, l’adresse source et les traces associées.'],
    ['Ajouter du contexte', 'Le scénario complète le dossier avec le rôle de la machine et le compte concerné.'],
    ['Vérifier les indices', 'L’analyste et les outils confrontent les événements avant de décider.'],
    ['Évaluer la gravité', 'La répétition et le compte privilégié font de cette alerte un sujet prioritaire dans le scénario.'],
    ['La décision humaine', 'L’analyste peut approuver le blocage simulé ou refuser et transmettre le dossier au niveau supérieur.'],
    ['Appliquer la décision', 'La réponse suit le choix de l’analyste.'],
    ['Garder une trace', 'Le ticket documente les indices, la décision et la réponse pour la suite de l’enquête.'],
    ['Fin du workflow', 'Le playbook termine son travail. Une escalade peut laisser le ticket ouvert pour un autre analyste.'],
    ['Ce que montre le scénario', 'Windows et Linux produisent des traces différentes, mais le SOC suit une démarche commune.']
  ];
  // The full laboratory retains every technical step; the oral route groups them into speaking beats.
  const introRoute = [0, 1, 3, 5];
  const incidentRoute = [0, 1, 2, 5, 7, 9, 11, 13, 14, 15, 16, 18];
  const ui = document.createElement('div');
  ui.id = 'pitch-ui';
  ui.innerHTML = `<div class="pitch-top"><div><div class="pitch-brand">SOC <span>Cyberlab</span> · Simulation</div><div class="pitch-camera" hidden><span>Glisser pour tourner · Molette pour zoomer</span><button data-action="center">Recentrer</button></div></div><div class="pitch-options-wrap"><button class="pitch-options-button" aria-expanded="false" aria-controls="pitch-menu">Options</button><div class="pitch-menu" id="pitch-menu" hidden><button data-menu="camera" aria-pressed="false">Caméra libre</button><button data-menu="view">Afficher le plan 2D</button><button data-menu="detail">Ouvrir le laboratoire complet</button><button data-menu="restart">Recommencer</button><button data-menu="scenario">Choisir un scénario</button><button data-menu="fullscreen">Plein écran</button><a href="guide-oral.html" target="_blank" rel="noopener">Script et consignes</a></div></div></div>
  <div class="pitch-bottom"><section class="pitch-narrative" aria-live="polite"><h1></h1><p></p></section><div class="pitch-controls"><button data-action="previous">Précédent</button><button class="primary" data-action="play">Lecture</button><button data-action="next">Suivant</button><div class="pitch-progress" aria-label="Progression de la présentation"><div class="pitch-progress-labels"><span>1 · Journée normale</span><span>2 · Attaque</span><span>3 · Réponse</span></div><div class="pitch-progress-track"><div class="pitch-progress-fill"></div></div></div></div></div>
  <div class="pitch-modal" hidden role="dialog" aria-modal="true" aria-labelledby="pitch-modal-title"><div class="pitch-modal-inner"><h2 id="pitch-modal-title"></h2><div class="pitch-modal-content"></div><div class="pitch-modal-actions"></div></div></div>`;
  const ret = document.createElement('button');
  ret.className = 'pitch-return'; ret.textContent = 'Retour à la présentation';
  document.body.append(ui, ret);
  const $ = s => ui.querySelector(s);
  const menu = $('.pitch-menu'), menuButton = $('.pitch-options-button');
  const modal = $('.pitch-modal'), actions = $('.pitch-modal-actions');
  let store, position, lastKey = '', closedKey = '', focusBeforeModal = null;
  const menuClose = () => { menu.hidden = true; menuButton.setAttribute('aria-expanded', 'false'); };
  function hideModal() {
    modal.hidden = true;
    for (const item of [$('.pitch-top'), $('.pitch-bottom'), document.querySelector('#root')]) item.inert = false;
    if (focusBeforeModal?.getClientRects().length) focusBeforeModal.focus();
    else menuButton.focus();
  }
  const closeModal = () => { hideModal(); closedKey = lastKey; };
  const button = (label, fn, cls='') => { const b=document.createElement('button'); b.type='button'; b.textContent=label; b.className=cls; b.addEventListener('click', fn); actions.append(b); };
  function openModal(title, markup, choices, dismissible=true, type='choice') {
    focusBeforeModal = document.activeElement;
    modal.dataset.kind = type;
    $('#pitch-modal-title').textContent = title;
    $('.pitch-modal-content').innerHTML = markup;
    actions.replaceChildren();
    for (const [label, fn, cls] of choices) button(label, fn, cls);
    if (dismissible) button('Retour à la scène', closeModal, 'pitch-close');
    modal.hidden = false;
    for (const item of [$('.pitch-top'), $('.pitch-bottom'), document.querySelector('#root')]) item.inert = true;
    actions.querySelector('button')?.focus();
  }
  function chooseScenario() {
    menuClose();
    if (!store.getState().m.paused) store.getState().toggle();
    openModal('Choisissez le scénario', '<p>La démarche est commune ; la source des journaux et la réponse dépendent du système.</p>', [
      ['ATTAQUE WINDOWS', () => selectScenario('Windows'), 'primary'],
      ['ATTAQUE LINUX', () => selectScenario('Linux'), '']
    ]);
  }
  function selectScenario(os) {
    hideModal();
    document.querySelector('.top nav button')?.click();
    window.__socRuntime.view?.setFree(false);
    store.getState().start(os);
    $('[data-action="next"]').focus();
  }

  function siemBriefing(m) {
    const runtime = window.__socRuntime;
    const events = runtime.events(m).slice(0, 5);
    const first = events[0];
    if (!first) return '<p>La règle attend les premières traces de connexion.</p>';
    const rows = events.map(event => '<tr><td>'+runtime.clock(event.t,true)+'</td><td>'+event.type+'</td><td>'+event.ip+'</td><td>Échec</td></tr>').join('');
    const elapsed = events.at(-1).t - first.t;
    return '<p class="pitch-tag">Gravité élevée · à examiner</p><dl class="pitch-facts"><div><dt>Source</dt><dd>'+first.ip+'</dd></div><div><dt>Hôte</dt><dd>'+first.host+'</dd></div><div><dt>Compte</dt><dd>'+first.user+'</dd></div></dl><div class="pitch-table"><table><thead><tr><th>Heure</th><th>Trace</th><th>IP source</th><th>Résultat</th></tr></thead><tbody>'+rows+'</tbody></table></div><p>Ces cinq échecs proviennent de la même adresse en '+elapsed+' secondes. La règle fixe une fenêtre de 60 secondes. L’équipe attribue l’alerte à un analyste qui examine les traces et leur contexte.</p>';
  }

  function showMoment(m, i) {
    if (!m.os || modal.hidden === false || closedKey === lastKey) return;
    const proceed = [['Continuer', () => { closeModal(); next(); }, 'primary']];
    if (i === 7) openModal('SIEM · examiner l’alerte', siemBriefing(m), proceed, true, 'briefing');
    if (i === 9) {
      const event = window.__socRuntime.events(m)[0];
      openModal('SOAR · organiser la réponse', '<p>Le SOAR ouvre un dossier pour <strong>'+event.host+'</strong> et suit une procédure appelée playbook.</p><ol class="pitch-workflow"><li><strong>Recevoir</strong>Rattacher les échecs de connexion au dossier.</li><li><strong>Enrichir et vérifier</strong>Vérifier le rôle de la machine et les privilèges du compte '+event.user+'.</li><li><strong>Décider</strong>Attendre la validation de l’analyste.</li><li><strong>Répondre et documenter</strong>Simuler le blocage ou transmettre le dossier au niveau 2, puis consigner la décision.</li></ol>', proceed, true, 'briefing');
    }
    if (i === 14 && !m.decision) openModal('Quelle décision prendre ?', '<p>L’analyste vérifie les indices et choisit la suite. La simulation reste en attente jusqu’à sa décision.</p>', [
      ['APPROUVER LE BLOCAGE', () => decide('approved'), 'primary'],
      ['REFUSER ET ESCALADER', () => decide('refused'), 'danger']
    ], false, 'decision');
    if (!modal.hidden && !m.paused) store.getState().toggle();
  }
  function decide(choice) {
    hideModal();
    store.getState().vote(choice);
    $('[data-action="next"]').focus();
  }
  function render() {
    if (!document.body.classList.contains('soutenance')) return;
    const m=store.getState().m, i=position(m).i, item=(m.os?steps:intro)[i], key=(m.os||'intro')+'-'+i;
    if (!item) return;
    const route=m.os?incidentRoute:introRoute;
    if (!route.includes(i)) { store.getState().seek(route.find(n=>n>i) ?? route.at(-1)); return; }
    const changed=key!==lastKey;
    if (changed) {
      lastKey=key;
      closedKey='';
      if (!modal.hidden) hideModal();
      $('.pitch-narrative h1').textContent=item[0];
      let text=item[1];
      if (m.os && i===1) text=m.os==='Windows'?'Windows enregistre les échecs de connexion dans son journal Security, avec l’identifiant 4625.':'Linux enregistre ici les échecs SSH sous la forme « Failed password ».';
      if (m.os && i>=15) {
        const event=window.__socRuntime.events(m)[0];
        const status=window.__socRuntime.status(m);
        if (i===15) text=status.blocked
          ? 'Le pare-feu de '+event.host+' bloque l’adresse '+event.ip+' dans la simulation.'
          : 'Le blocage est refusé. Le niveau 2 reçoit le dossier et la surveillance de '+event.host+' continue.';
        if (i===16) text='Le ticket '+status.ticket+' consigne les échecs sur '+event.host+' et '+(status.blocked?'le blocage simulé.':'la transmission au niveau 2.');
        if (i===18) text=status.closed
          ? 'Le playbook se termine. Le ticket '+status.ticket+' est clos après le blocage simulé sur '+event.host+'.'
          : 'Le playbook se termine. Le ticket '+status.ticket+' reste ouvert au niveau 2 pour poursuivre l’enquête sur '+event.host+'.';
      }
      $('.pitch-narrative p').textContent=text;
      const activeAct=!m.os?0:i<9?1:2;
      const labels=$('.pitch-progress-labels').children;
      for (let n=0;n<labels.length;n++) {
        if (n===activeAct) labels[n].setAttribute('aria-current','step');
        else labels[n].removeAttribute('aria-current');
      }
    }
    const end=Boolean(m.os && i===18);
    const play=$('[data-action="play"]'), playLabel=m.paused?'Lecture':'Pause';
    if (play.textContent!==playLabel) play.textContent=playLabel;
    $('[data-action="play"]').disabled=end;
    $('[data-action="previous"]').disabled=i===0 && !m.os;
    $('[data-action="next"]').disabled=Boolean(m.os && i===18);
    const {offset} = window.__socRuntime;
    const responseStart = offset(m.os,9);
    const progress = !m.os ? 100/3*m.at/offset(null,6)
      : m.at < responseStart ? 100/3*(1+m.at/responseStart)
      : 100/3*(2+(m.at-responseStart)/(offset(m.os,18)-responseStart));
    $('.pitch-progress-fill').style.width=Math.min(100,progress)+'%';
    if (changed) showMoment(m,i);
    if ((!m.os && i===5 || end) && !store.getState().m.paused) store.getState().toggle();
  }
  function next() {
    const m=store.getState().m, i=position(m).i;
    if (!m.os && i===intro.length-1) { chooseScenario(); return; }
    if (m.os && i===14 && !m.decision) { closedKey=''; showMoment(m,i); return; }
    const route=m.os?incidentRoute:introRoute;
    store.getState().seek(route.find(n=>n>i) ?? route.at(-1));
  }
  function previous() {
    const m=store.getState().m, i=position(m).i;
    if (m.os && i===0) { store.getState().reset(); store.getState().seek(5); return; }
    const route=m.os?incidentRoute:introRoute;
    store.getState().seek([...route].reverse().find(n=>n<i) ?? 0);
  }
  menuButton.addEventListener('click',()=>{menu.hidden=!menu.hidden;menuButton.setAttribute('aria-expanded',String(!menu.hidden));});
  $('[data-menu="detail"]').addEventListener('click',()=>{
    menuClose();
    document.body.classList.replace('soutenance','details');
    document.querySelector('.top nav button')?.focus();
  });
  ret.addEventListener('click',()=>{
    document.querySelector('.top nav button')?.click();
    const state=store.getState();
    if (!state.m.paused) state.toggle();
    if (state.stepwise) state.setStepwise(false);
    document.body.classList.replace('details','soutenance');
    lastKey='';
    render();
    if (modal.hidden) menuButton.focus();
  });
  $('[data-menu="restart"]').addEventListener('click',()=>{
    menuClose();
    window.__socRuntime.view?.setFree(false);
    store.getState().reset();
    menuButton.focus();
  });
  $('[data-menu="scenario"]').addEventListener('click',chooseScenario);
  function updateCameraControls() {
    const view=window.__socRuntime.view;
    if (!view) return;
    $('.pitch-camera').hidden=!view.free || view.flat;
    const camera=$('[data-menu="camera"]');
    camera.setAttribute('aria-pressed',String(view.free && !view.flat));
    camera.disabled=view.flat;
    const viewButton=$('[data-menu="view"]');
    viewButton.disabled=view.unavailable;
    viewButton.textContent=view.unavailable?'Plan 2D actif · WebGL indisponible':view.flat?'Afficher la scène 3D':'Afficher le plan 2D';
  }
  $('[data-menu="camera"]').addEventListener('click',()=>{
    const view=window.__socRuntime.view;
    view?.setFree(!view.free);
    menuClose();
    menuButton.focus();
  });
  $('[data-menu="view"]').addEventListener('click',()=>{
    const view=window.__socRuntime.view;
    if (view && !view.unavailable) { view.setFree(false); view.setFlat(!view.flat); }
    menuClose();
    menuButton.focus();
  });
  $('[data-action="center"]').addEventListener('click',()=>{
    window.__socRuntime.view?.setFree(false);
    menuButton.focus();
  });
  window.addEventListener('soc-view',updateCameraControls);
  $('[data-menu="fullscreen"]').addEventListener('click',()=>{menuClose();if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen().catch(()=>{});});
  $('[data-action="previous"]').addEventListener('click',previous);
  $('[data-action="next"]').addEventListener('click',next);
  $('[data-action="play"]').addEventListener('click',()=>store.getState().toggle());
  document.addEventListener('keydown', e => {
    if (!document.body.classList.contains('soutenance') || document.querySelector('dialog[open]')) return;
    if (e.key === 'Tab' && !modal.hidden) {
      const buttons = [...actions.querySelectorAll('button')];
      const first = buttons[0], last = buttons.at(-1);
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      return;
    }
    if (e.key === 'Escape') {
      if (!modal.hidden && modal.dataset.kind !== 'decision') closeModal();
      if (!menu.hidden) { menuClose(); menuButton.focus(); }
      return;
    }
    const key = e.key.toLowerCase();
    if (e.ctrlKey || e.metaKey || e.altKey || !['h','f','arrowleft','arrowright',' '].includes(key)) return;
    if (key === ' ' && e.target.closest('button, a, [role="button"]')) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    if (!modal.hidden) return;
    if (key === 'h') menuButton.click();
    if (key === 'f') $('[data-menu="fullscreen"]').click();
    if (key === 'arrowleft' && !$('[data-action="previous"]').disabled) previous();
    if (key === 'arrowright' && !$('[data-action="next"]').disabled) next();
    if (key === ' ' && !$('[data-action="play"]').disabled) store.getState().toggle();
  }, true);
  function connect(){if(!window.__socRuntime){requestAnimationFrame(connect);return;}store=window.__socRuntime.store;position=window.__socRuntime.position;document.body.classList.add('soutenance');store.subscribe(render);render();updateCameraControls();}
  connect();
})();
