'use strict';
// Catalogue prêt à jouer : créer une copie n'écrase jamais les parties enregistrées.
const ADVENTURE_CATALOG = window.MJ_ADVENTURES || [];
function getAdventureTemplate(kind){return ADVENTURE_CATALOG.find(x=>x.id===kind)}
function libraryMeta(c){return c.kind==='valbrume'?{format:'campagne',level:'20 séances + 5 bonus'}:getAdventureTemplate(c.kind)}
function sheetsFor(c){
 if(c.kind==='valbrume')return window.VALBRUME_VISUALS;
 const t=getAdventureTemplate(c.kind);
 if(!t)return {};
 const cells=Array(6).fill(null),offset=['portrait','miroir'].includes(t.id)?3:0;
 t.cells.forEach((v,i)=>cells[offset+i]=v);
 return {[t.sheet]:{name:'Illustrations · '+t.name,cells}};
}
function coverRef(c){return c.kind==='valbrume'?'atlas:0':getAdventureTemplate(c.kind)?.sessions[0]?.scenes[0]?.guide?.imageRef||''}
function libraryCampaignCard(t){
 const val=t.id==='valbrume',kind=t.id,c={kind,maps:[]},running=store.campaigns.find(x=>x.kind===kind);
 const count=val?20:t.sessions.length,scenes=val?65:t.sessions.reduce((a,s)=>a+s.scenes.length,0);
 const ref=val?'atlas:0':t.sessions[0].scenes[0].guide.imageRef;
 return '<article class="card library-card">'+visualBox(c,ref,'library-cover')+'<div class="library-info"><div class="row between"><span class="pill">'+(t.format==='one-shot'?'One-shot':'Campagne')+'</span><span class="small">'+esc(val?'20 séances + 5 bonus':t.format==='one-shot'?'1 soirée · '+t.level.split('·').pop().trim():count+' séances')+'</span></div><h2>'+esc(t.name)+'</h2><p>'+esc(t.description)+'</p><p class="small">'+esc(scenes+' scènes guidées'+(val?'':' · '+t.level.split('·')[0].trim()))+'</p><div class="row">'+(running?btn('Reprendre','switch',running.id,'primary')+btn('Nouvelle partie','start-template',kind,'secondary'):btn('Jouer cette aventure','start-template',kind,'primary full'))+'</div></div></article>'
}
function libraryView(){
 const val={id:'valbrume',name:'Les Brumes de Valbrume',format:'campagne',description:'Trois villageois ont disparu. Une brume étrange enveloppe la vallée.'};
 return title('Bibliothèque d’aventures','Choisis une histoire prête à jouer. Chaque nouvelle partie possède ses propres personnages, notes et sauvegardes.',btn('Mes parties','view','campaigns'))+
 '<div class="stack"><div class="library-head"><h2>Campagnes longues</h2><p class="muted">Une séance par semaine, à ton rythme.</p></div><div class="grid library-grid">'+[val,...ADVENTURE_CATALOG.filter(t=>t.format==='campagne')].map(libraryCampaignCard).join('')+'</div><div class="library-head"><h2>One-shots</h2><p class="muted">Une aventure indépendante à terminer en une soirée.</p></div><div class="grid library-grid">'+ADVENTURE_CATALOG.filter(t=>t.format==='one-shot').map(libraryCampaignCard).join('')+'</div><div class="library-head"><h2>Documents de campagne</h2><p class="muted">Suppléments et extraits fournis à consulter séparément.</p></div>'+documentCard()+communityLibraryCard()+'<section class="card"><h2>Créer ta propre aventure</h2><p>Ajoute des séances, des cartes et tes propres réponses à lire.</p>'+btn('+ Nouvelle campagne','new-campaign','','primary')+'</section></div>';
}
function startTemplate(kind){
 const t=getAdventureTemplate(kind);
 if(!t&&kind!=='valbrume')return;
 let c;
 if(kind==='valbrume'){c=seed().campaigns[0];c.id=uid()}
 else{
  c=newCampaign(t.name,DEFAULT_RULES,t.description);c.kind=t.id;c.format=t.format;c.sessions=copy(t.sessions);c.npcs=t.npcs.map(([name,role,say,notes])=>({id:uid(),name,role,say,notes}));c.monsters=t.monsters.map(creature);
  c.treasures=[{id:uid(),name:'Récompense de fin',amount:t.reward,notes:'À remettre à la conclusion, selon les décisions des héros.',given:false}];
 }
 const old=store.active;
 if(store.campaigns.some(x=>x.name===c.name)){let k=2,base=c.name;while(store.campaigns.some(x=>x.name===base+' — partie '+k))k++;c.name=base+' — partie '+k}
 store.campaigns.push(c);store.active=c.id;
 if(!persist()){store.campaigns.pop();store.active=old;return}
 changeCampaign(c.id);notify('Aventure prête. Commence la première scène.');
}
function mjInstructions(c,s,sc){
 const g=sceneGuide(c,s,sc);
 const items=g.do?g.do.split(/(?<=[.!?])\s+/).filter(Boolean):['Présente les repères visibles : '+(sc.show||'le lieu et les personnages')+'.','Fais lire le texte, puis demande « Que faites-vous ? ». Les choix préparés incluent : '+(sc.choices||[]).slice(0,2).map(q=>q.action).join(' ; ')+'.','Choisis la réaction la plus proche et demande un jet seulement si nécessaire. Pour la suite : '+(sc.exit||'propose une piste logique.') ];
 return '<section class="card mj-steps"><div class="row between"><h2>Ce que tu dois faire (MJ)</h2>'+sound('Écouter les consignes',items.join(' '),'secondary compact')+'</div><ol class="mj-list">'+items.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ol></section>';
}
function sceneTests(c,s,sc){
 const g=sceneGuide(c,s,sc),ok=g.success||'« Tu réussis. Que fais-tu ensuite ? »',fail=g.fail||'« Cela ne se passe pas comme prévu. Comment veux-tu t’y prendre autrement ? »';
 const encounters=c.monsters.filter(m=>(sc.test+' '+(g.do||'')).toLowerCase().includes(m.name.toLowerCase()));
 return '<div class="card"><h2>4 · Test ou combat</h2><p class="pre">'+esc(sc.test||'Pas de jet nécessaire si l’action est certaine.')+'</p>'+(g.testHint&&g.testHint!==sc.test?'<div class="hint"><strong>Proposition MJ modulable :</strong> '+esc(g.testHint)+'</div>':'')+'<div class="row">'+btn('Calculer un test','guide-test','')+btn('Ouvrir le combat','view','combat')+'</div>'+(encounters.length?'<div class="encounter-list"><h3>Adversaires prévus (si nécessaire)</h3>'+encounters.map(m=>'<div class="encounter-row"><div><strong>'+esc(m.name)+'</strong><p class="small">'+esc(m.maxHp+' PV · DEF '+m.def+' · Attaque +'+m.attack+' · '+m.damage)+'</p><p>'+esc(m.behavior)+'</p><p class="small">'+esc(m.morale)+'</p></div>'+btn('Ajouter au combat','scene-add-foe',m.id,'secondary compact')+'</div>').join('')+'</div>':'')+'<details '+(g.success||g.fail?'open':'')+'><summary>Si un jet réussit ou échoue</summary><div class="stack"><div class="result-success"><strong>Réussite</strong><p>'+esc(ok)+'</p>'+sound('Dire la réussite',ok,'secondary')+'</div><div class="result-fail"><strong>Échec</strong><p>'+esc(fail)+'</p>'+sound('Dire l’échec',fail,'secondary')+'</div><p class="muted">Garde les indices essentiels accessibles, même si les dés sont défavorables.</p></div></details><div class="hint next-tip"><strong>Quand passer à la suite ?</strong><p>'+esc(sc.exit||'Laisse les joueurs agir, puis propose une piste logique.')+'</p></div></div>';
}
const BRIEFS={
 couronne:['Des preuves incriminent Soren, qui détourne le cristal vers l’observatoire. Lina est innocente.','Le reçu, le plan d’Alric, les trois vannes, le mot Aurore.','Prépare les profils du complice, de la sentinelle et du golem. Laisse toujours une alternative au combat.'],
 iles:['Nerisol a retiré le battant de la cloche. Les trois notes permettent de rétablir les marées, sans sacrifier personne.','Les signes feuille, étoile, vague ; trois éclats au phare ; le battant de bronze.','Prépare le bateau, les cartes et les profils du crabe, des gardiens et des racines.'],
 pain:['Pip et les esprits ont pris les pains pour manger. Milo peut accepter un arrangement.','Paniers vides, pas de farine, vieux chêne.','Prévois 15–30 minutes d’enquête par lieu, puis un accord et le banquet. Combat facultatif.'],
 portrait:['Ariane est emprisonnée par un serment mal compris. Sa lettre suffit à le rompre.','Le nom Ariane, le mot Souvenir, la lettre du clocher.','Prépare une armure animée. Laisse le groupe parler au portrait et récupérer le coffret.'],
 neige:['Juna et Nol ont trouvé un abri magique. Le véritable défi est de les ramener au refuge.','Les piquets rouges, la corde, le pont, la grotte.','Prépare les provisions et un loup facultatif. Fais réussir une traversée bien préparée.'],
 miroir:['Brio est retenu par son reflet parce qu’il a triché. Une promesse sincère suffit à le libérer.','La clochette, trois coups, les traces réelles, la promesse.','Prépare le reflet rebelle. Le mauvais chemin revient au départ, sans danger arbitraire.']
};
function prepBrief(c){
 const b=BRIEFS[c.kind]; if(!b)return'';
 return '<details class="card"><summary>Préparation du scénario — uniquement pour le MJ</summary><div class="stack"><div><strong>Le secret de l’histoire</strong><p>'+esc(b[0])+'</p></div><div><strong>Indices indispensables</strong><p>'+esc(b[1])+'</p></div><div><strong>À préparer</strong><p>'+esc(b[2])+'</p></div>'+sound('Écouter la préparation',b.join(' '),'secondary')+'</div></details>';
}
function sceneKey(){const c=campaign();return c.id+':'+c.position.s+':'+c.position.c}
function contextualTestText(ok){const sc=scene(),g=sc?sceneGuide(campaign(),session(),sc):{};return testTool.sceneKey===sceneKey()?(ok?g.success:g.fail)||null:null;}
function testResultVoice(ok){const phrase=contextualTestText(ok);return (phrase?'<p class="phrase">'+esc(phrase)+'</p>':'')+sound('Annoncer le résultat',phrase||(ok?'Ton action réussit.':'Ton action échoue. Tu peux essayer autrement.'),'secondary')+btn('Retour à la scène','view','play','secondary compact')}
