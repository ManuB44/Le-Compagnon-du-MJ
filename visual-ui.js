'use strict';
// Les ajouts ne changent pas les positions, notes, héros ou combats enregistrés.
const guideLookup=new Map();
(window.VALBRUME?.sessions||[]).forEach((s,i)=>s.scenes.forEach((sc,j)=>{
 const row=window.VALBRUME_GUIDES?.[i]?.[j];
 if(row)guideLookup.set(s.title+'\u0000'+sc.title,row);
}));
function sceneGuide(c,s,sc){
 let base=c.kind==='valbrume'&&s&&sc?(guideLookup.get(sc.guideKey||s.title+'\u0000'+sc.title)||[...guideLookup.entries()].find(([k])=>k.endsWith('\u0000'+sc.title))?.[1]):null;
 let custom=sc?.guide||{};
 let fallback={read:base?.[0]||sc?.show||'',imageRef:base?.[1]||'',mapRef:base?.[2]||'',testHint:base?.[3]||'',revealRef:base?.[4]||''};
 return {...fallback,...custom};
}
function visualOptions(c){
 const assets=Object.entries(sheetsFor(c)).flatMap(([sheet,v])=>v.cells.map((name,i)=>name?[sheet+':'+i,name]:null).filter(Boolean));
 return [['','Aucune illustration'],...assets,...c.maps.filter(m=>safeImg(m.src)).map(m=>['upload:'+m.id,m.name])];
}
function mapOptions(c){return [['','Aucune carte'],...allMaps(c).map(m=>[m.id,m.name])]}
function allMaps(c){return [...c.maps,...(c.kind==='valbrume'?window.VALBRUME_PLANS.map(m=>({...m,builtin:true,plan:true})):(getAdventureTemplate(c.kind)?.plans||[]))];}
function getSceneMap(c,s,sc){let ref=sceneGuide(c,s,sc).mapRef, list=allMaps(c);if(ref)return list.find(m=>m.id===ref);if(sc?.guide&&Object.hasOwn(sc.guide,'mapRef'))return null;return list.find(m=>String(s?.map||'').toLowerCase().includes(m.id.toLowerCase())||String(s?.map||'').trim().toLowerCase()===m.name.toLowerCase())}
function visual(c,ref){if(!ref)return null;if(ref.startsWith('upload:')){let m=c.maps.find(m=>m.id===ref.slice(7));return m&&safeImg(m.src)?{name:m.name,src:safeImg(m.src),uploaded:true}:null}const [sheet,cellstr]=ref.split(':'),i=Number(cellstr),sheetData=sheetsFor(c)[sheet];if(!sheetData||!Number.isInteger(i)||i<0||i>5||!sheetData.cells[i])return null;return{name:sheetData.cells[i],src:'assets/'+sheet+'.webp',x:i%2*100,y:Math.floor(i/2)*50}}
function visualBox(c,ref,extra=''){const v=visual(c,ref);if(!v)return '';if(v.uploaded)return '<img class="visual-frame '+extra+'" src="'+attr(v.src)+'" alt="'+attr(v.name)+'">';return '<div role="img" aria-label="'+attr(v.name)+'" class="visual-frame sprite '+extra+'" style="background-image:url('+attr(v.src)+');background-position:'+v.x+'% '+v.y+'%"></div>'}
function visualButton(c,ref,label,extra=''){const v=visual(c,ref);if(!v)return '';return '<button type="button" class="visual-tile '+extra+'" data-action="show-visual" data-id="'+attr(ref)+'">'+visualBox(c,ref)+'<span><strong>'+esc(label||v.name)+'</strong><span class="muted">Agrandir l’image</span></span></button>'}
const TERRAIN={
 '#':['Mur','wall',''], H:['Bâtiment / abri','house','⌂'], G:['Bois / terrain dense','forest','♣'],g:['Herbe / rive','grass',''],'.':['Sol praticable','floor',''],r:['Chemin','path',''], '=':['Route / sentier','road',''],B:['Passage / pont','bridge','═'],'~':['Eau / ruisseau','water','≈'],R:['Rochers / obstacle','rock','◆'],S:['Rayonnage / meuble','shelf','▤'],T:['Table / banc','table','▭'],D:['Porte / passage','door','▯'],E:['Entrée','entry','▵'],F:['Braises / forge','fire','✺'],O:['Repère visible','point','●']
};
function planGrid(m,small=false){
 const cols=m.rows[0].length;
 const cells=m.rows.flatMap(row=>[...row]).map(ch=>TERRAIN[ch]||TERRAIN['.']);
 const used=[...new Set(m.rows.join(''))].filter(ch=>TERRAIN[ch]&&ch!=='.');
 return '<div class="tactical-plan '+(small?'mini':'')+'" role="img" aria-label="'+attr(m.name)+'" style="--cols:'+cols+'">'+cells.map(([label,cls,mark])=>'<span class="terrain '+cls+'" '+(small?'':'title="'+attr(label)+'"')+'>'+esc(mark)+'</span>').join('')+'</div>'+(small?'':'<div class="map-legend">'+used.map(ch=>{const [label,cls,mark]=TERRAIN[ch];return '<span><i class="terrain '+cls+'">'+esc(mark)+'</i>'+esc(label)+'</span>'}).join('')+'</div><p class="small">'+esc(m.desc)+' Plan schématique indicatif, non à l’échelle.</p>');
}
// Illustrations originales, vues de dessus. Les anciens identifiants sont conservés.
const ILLUSTRATED_MAPS=new Set(["m01","m02","m03","m04","m05","m06","m07","m08","m09","m10","p11","p12","p13","p14","p15","p16","p17","p18","p19","p20","couronne-p1","couronne-p2","couronne-p3","couronne-p4","couronne-p5","couronne-p6","couronne-p7","couronne-p8","couronne-p9","couronne-p10","couronne-p11","couronne-p12","iles-p1","iles-p2","iles-p3","iles-p4","iles-p5","iles-p6","iles-p7","iles-p8","iles-p9","iles-p10","iles-p11","iles-p12","pain-p1","pain-p2","pain-p3","portrait-p1","portrait-p2","portrait-p3","neige-p1","neige-p2","neige-p3","miroir-p1","miroir-p2","miroir-p3"]);
function mapArt(m){return m.builtin&&ILLUSTRATED_MAPS.has(m.id)?'assets/cartes-illustrees/'+m.id+'.webp':null}
function mapPreview(m,small=false){
 const art=mapArt(m);
 if(art)return '<img class="'+(small?'map-thumbnail map-illustrated-thumb':'map-big map-illustrated-full')+'" src="'+attr(art)+'" alt="'+attr(m.name+' — carte illustrée vue de dessus')+'" '+(small?'loading="lazy" decoding="async"':'decoding="async"')+'>';
 return m.plan?planGrid(m,small):'<img class="'+(small?'map-thumbnail':'map-big')+'" src="'+attr(safeImg(m.src))+'" alt="'+attr(m.name)+'">';
}
function mapTile(m,label){if(!m)return '';return '<button class="visual-tile map-tile" data-action="show-map" data-id="'+attr(m.id)+'">'+mapPreview(m,true)+'<span><strong>'+esc(label||m.name)+'</strong><span class="muted">'+(mapArt(m)?'Carte illustrée':m.plan?'Plan indicatif':'Carte tactique')+' · Agrandir</span></span></button>'}
function playerText(sc,g){const opening=(sc.say||'Que faites-vous ?').replace(/[«»]/g,'').trim();return [g.read,opening,'Que faites-vous ?'].filter((v,i,a)=>v&&a.indexOf(v)===i).join('\n\n')}
function showVisual(ref){const c=campaign(),v=visual(c,ref);if(!v)return;modal(v.name,visualBox(c,ref,'visual-expanded')+'<div class="row">'+btn('Retour au MJ','close-dialog','','primary full')+'</div>');$('dialog').classList.add('presenter-dialog')}
function playerMode(){const c=campaign(),s=session(),sc=scene();if(!sc)return;const g=sceneGuide(c,s,sc),m=getSceneMap(c,s,sc);modal(sc.title,'<div class="player-content">'+(g.imageRef?visualBox(c,g.imageRef,'visual-expanded'):'')+'<div class="row" style="margin-top:14px">'+btn('🔊 Écouter la scène','speak-scene','','primary big')+(m?btn('Afficher la carte','player-map',m.id,'secondary big'):'')+btn('Retour au MJ','close-dialog','','secondary')+'</div></div>');$('dialog').classList.add('presenter-dialog')}
function inlineGuide(c,s,sc){const g=sceneGuide(c,s,sc),m=getSceneMap(c,s,sc);let hasImage=!!visual(c,g.imageRef);
 return '<section class="card paper reading-card"><div class="row between"><span class="eyebrow">1 · À LIRE AUX JOUEURS</span>'+btn('Mode joueurs','player-mode','','secondary compact')+'</div>'+(g.read?'<p class="narration">'+esc(g.read)+'</p>':'')+'<p class="phrase">'+esc(sc.say||'Que faites-vous ?')+'</p><p class="ask-players">Que faites-vous ?</p><div class="row">'+btn('🔊 Lire toute la scène','speak-scene','','primary big')+sound('Lire la phrase seule',sc.say||'Que faites-vous ?','secondary',openingVoice(c,s,sc))+btn('Copier','copy-phrase','opening','secondary compact')+'</div><div class="voice-scene-tools">'+namedRoleControl(openingVoice(c,s,sc),'Voix de la phrase','opening')+'<div class="row">'+recordButton('opening',sc.say||'Que faites-vous ?',openingVoice(c,s,sc))+recordButton('scene',playerText(sc,g),'narrator').replace('Associer un audio','Audio de toute la scène').replace('Remplacer l’audio','Remplacer l’audio de la scène')+'</div></div></section>'+
 '<section class="card visuals-card"><div class="row between"><h2>2 · Montrer aux joueurs</h2>'+btn('Choisir / importer une image','attach-media','','secondary compact')+'</div><div class="scene-visuals '+(hasImage&&m?'':'single')+'">'+(hasImage?visualButton(c,g.imageRef,visual(c,g.imageRef).name):'')+(m?mapTile(m,m.name):'')+(!hasImage&&!m?'<div class="empty">Associe une illustration ou une carte à cette scène.</div>':'')+'</div>'+(g.revealRef&&visual(c,g.revealRef)?'<details class="reveal-details"><summary>Illustration à révéler uniquement au bon moment</summary>'+visualButton(c,g.revealRef,visual(c,g.revealRef).name)+'</details>':'')+'<p class="small scene-visible"><strong>Repères MJ :</strong> '+esc(sc.show||'Décris les éléments visibles.')+'</p></section>';
}
function attachMedia(){const c=campaign(),s=session(),sc=scene();if(!sc)return;const g=sceneGuide(c,s,sc);modal('Supports de la scène',selectField('imageRef','Illustration principale',visualOptions(c),g.imageRef)+selectField('mapRef','Carte',mapOptions(c),g.mapRef)+selectField('revealRef','Illustration à révéler (facultative)',visualOptions(c),g.revealRef)+area('read','Description à lire',g.read)+area('testHint','Conseil de jet (facultatif)',g.testHint)+area('do','Ce que tu dois faire (MJ)',g.do||'')+area('success','Phrase en cas de réussite',g.success||'')+area('fail','Phrase en cas d’échec',g.fail||'')+'<p class="small">Pour un nouveau visuel, importe une image dans Cartes et illustrations. Elle apparaîtra ensuite ici.</p>',v=>{sc.guide={...g,...v};sc.guideKey=sc.guideKey||s.title+'\u0000'+sc.title;notify('Supports associés à cette scène.')})}
function npcArt(c,name){if(c.kind!=='valbrume')return'';const ref=['Garrick','Mara','Néris','Orven','Ysée','Varek'].indexOf(name);return ref>=0?visualButton(c,'portraits:'+ref,name,'profile-art'):''}
function monsterArt(c,name){if(c.kind!=='valbrume')return'';const refs={'Loup de brume':0,'Cerf gardien':1,'Gardien de pierre':2,'Ombre de brume':3,'Veilleur de brume':3};return refs[name]!==undefined?visualButton(c,'gardiens:'+refs[name],name,'profile-art'):''}
