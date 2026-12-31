'use strict';
// Built-in recorded voices are used first; device synthesis is the fallback for new text.
const VOICE_ROLES=[
 {id:'narrator',name:'Narrateur',tag:'Description des lieux',pitch:1,speed:1,demo:'La forêt s’étend devant vous. Une lumière apparaît entre les arbres.'},
 {id:'male',name:'Homme',tag:'Marchand, garde, habitant',pitch:.8,speed:1,demo:'Bonjour, voyageurs. Que puis-je faire pour vous ?'},
 {id:'female',name:'Femme',tag:'Aubergiste, guide, magicienne',pitch:1.2,speed:1,demo:'Approchez. Je dois vous raconter quelque chose.'},
 {id:'elder',name:'Vieillard',tag:'Sage ou ancien',pitch:.76,speed:.83,demo:'Il y a fort longtemps, j’ai entendu parler de cet endroit.'},
 {id:'warrior',name:'Guerrier',tag:'Capitaine ou chevalier',pitch:.66,speed:1.05,demo:'Restez derrière moi ! Nous devons protéger le village.'},
 {id:'goblin',name:'Gobelin',tag:'Créature malicieuse',pitch:1.58,speed:1.17,demo:'Hé, hé ! Vous cherchez le trésor ? J’ai peut-être une idée !'},
 {id:'monster',name:'Monstre',tag:'Créature impressionnante',pitch:.46,speed:.79,demo:'Qui ose troubler mon repos ? Reculez !'},
 {id:'spirit',name:'Esprit',tag:'Fantôme ou entité magique',pitch:1.31,speed:.8,demo:'Écoutez ma voix. Je connais un secret que le vent emporte.'}
];
const NPC_VOICE_ROLES={
 valbrume:{Garrick:'male',Mara:'female','Néris':'female',Orven:'elder','Ysée':'warrior',Varek:'male',Hadran:'male','Sélie et Téo':'male',Eline:'elder','Béra':'female','Le Cœur':'spirit',Arcel:'male'},
 couronne:{Lina:'female','Dame Maëlle':'warrior',Soren:'male',Alric:'elder',Nima:'female'},
 iles:{Tala:'female',Ivo:'male',Sila:'female',Oru:'male',Nerisol:'male'},
 pain:{Milo:'male',Pip:'goblin',Aveline:'female'},
 portrait:{'Éloi':'male',Ariane:'spirit',Dorian:'elder'},
 neige:{Marn:'male',Juna:'female',Nol:'male'},
 miroir:{'Zélie':'female',Brio:'male','Le Reflet':'spirit'}
};
function roleId(v){return VOICE_ROLES.some(r=>r.id===v)?v:'narrator'}
function profile(v){const id=roleId(v),base=VOICE_ROLES.find(r=>r.id===id),saved=store.settings.voiceProfiles?.[id]||{};return {...base,voice:typeof saved.voice==='string'?saved.voice:'',pitch:clamp(num(saved.pitch,base.pitch),.1,2),speed:clamp(num(saved.speed,base.speed),.5,1.5)}}
function roleName(v){return VOICE_ROLES.find(r=>r.id===roleId(v)).name}
function roleOptions(){return VOICE_ROLES.map(r=>[r.id,r.name])}
function voiceSelect(role,label='Voix du dialogue',more=''){return selectField('voice-role',label,roleOptions(),roleId(role),more)}
function npcVoice(c,n){return roleId(n?.voiceRole||NPC_VOICE_ROLES[c.kind]?.[n?.name]||'narrator')}
function inferVoice(c,txt){let text=String(txt||'').toLocaleLowerCase('fr');let found=c.npcs.filter(n=>n.name&&text.includes(n.name.toLocaleLowerCase('fr')));return found.length===1?npcVoice(c,found[0]):'narrator'}
const VALBRUME_FIRST_ROLES={
 'La taverne du Renard':{opening:'narrator',choices:{'Parler à Mara':'female','Interroger les clients':'male','Commander à boire / attendre':'female','Menacer Mara':'female'}},
 'Le maire Garrick':{opening:'male',choices:{'Accepter':'male',"Demander plus d'argent":'male','Demander des preuves':'male','Refuser la mission':'male'}},
 'Une trace dans la boue':{opening:'narrator',choices:{'Suivre les pas':'narrator','Examiner la pierre':'narrator','Appeler les disparus':'narrator','Revenir au village':'narrator'}}
};
function responseVoice(c,sc,ch){return roleId(ch?.voiceRole||(c.kind==='valbrume'?VALBRUME_FIRST_ROLES[sc?.title]?.choices?.[ch?.action]:null)||inferVoice(c,ch?.action))}
function openingVoice(c,s,sc){return roleId(sc?.guide?.voiceRole||(c.kind==='valbrume'?VALBRUME_FIRST_ROLES[sc?.title]?.opening:null)||'narrator')}
let mergedVoicePack=null;
function integratedPack(){
 if(mergedVoicePack)return mergedVoicePack;
 const old=window.MJ_RECORDED_VOICES||{clips:[],previews:{},data:{}},natural=window.MJ_NATURAL_VOICES||{clips:[],previews:{},targets:{}};
 const preferred=new Map();
 for(const clip of [...natural.clips,...old.clips]){
  const key=[clip.kind,clip.role,cleanVoiceText(clip.text)].join('\u0000');
  if(!preferred.has(key))preferred.set(key,clip);
 }
 mergedVoicePack={clips:[...preferred.values()],previews:{...old.previews,...natural.previews},data:old.data||{},targets:natural.targets||{}};
 return mergedVoicePack;
}
function naturalClips(c){return integratedPack().clips.filter(a=>a.natural&&(a.kind==='*'||a.kind===voiceCampaignKind(c)))}
function naturalCoverage(c){const target=integratedPack().targets;return {have:naturalClips(c).length,total:(target['*']||0)+(target[voiceCampaignKind(c)]||0)}}
function nativeQuality(v){const n=String(v?.name||'').toLocaleLowerCase('fr');return /neural|naturel|natural|premium|enhanced|haute qualité|online|wavenet/.test(n)?4:/google|siri/.test(n)?3:/microsoft|apple/.test(n)?2:v?.localService?1:0}
function preferredNativeVoice(role,p){
 const vs=frenchVoices();
 const explicit=vs.find(v=>v.voiceURI===p.voice)||vs.find(v=>v.voiceURI===store.settings.voice);
 if(explicit)return {v:explicit,manual:true};
 const fem=['female','spirit'].includes(role);
 const masc=['male','elder','warrior','goblin','monster'].includes(role);
 const voiceGender=v=>/\b(denise|sylvie|julie|hortense|audrey|amélie|amelie|céline|celine|eloise|éloïse|siwis|brigitte|vivienne)\b/i.test(v.name)?'f':/\b(henri|thomas|paul|rémy|remy|antoine|nicolas|guillaume|gilles|tom|alain)\b/i.test(v.name)?'m':'';
 const sorted=[...vs].sort((a,b)=>{
 const score=v=>nativeQuality(v)*10+(v.lang.toLowerCase()==='fr-fr'?4:0)+((fem&&voiceGender(v)==='f'||masc&&voiceGender(v)==='m')?6:0);
 return score(b)-score(a);
 });
 return {v:sorted[0],manual:false};
}
let offlineVoiceBusy=false,offlineVoiceStatus='';
async function cacheCampaignVoices(){
 if(offlineVoiceBusy)return;
 const c=campaign(),clips=integratedPack().clips.filter(a=>a.kind==='*'||a.kind===voiceCampaignKind(c));
 const paths=[...new Set(clips.map(a=>a.src).filter(s=>typeof s==='string'&&s.startsWith('assets/voices')))];
 if(!paths.length){notify('Aucun audio à télécharger.');return}
 if(!('caches' in window)){notify('Le stockage hors connexion est indisponible.');return}
 offlineVoiceBusy=true;let done=0,failed=0;
 const show=()=>{offlineVoiceStatus='Téléchargement des voix : '+done+' / '+paths.length+(failed?' · '+failed+' en erreur':'');const el=$('voice-offline-status');if(el)el.textContent=offlineVoiceStatus;};
 show();
 try{
  const cache=await caches.open('compagnon-mj-github-v12');
  for(const src of paths){try{const url=new URL(src,location.href).href;if(!await cache.match(url)){const r=await fetch(url);if(!r.ok||r.redirected)throw Error('audio indisponible');await cache.put(url,r.clone());}done++;}catch{failed++;}show()}
  offlineVoiceStatus=failed?done+' voix prêtes hors ligne ; '+failed+' n’ont pas pu être téléchargées.':done+' extraits prêts hors ligne.';
 }catch{offlineVoiceStatus='Impossible de préparer les voix hors connexion.'}
 offlineVoiceBusy=false;if(page==='voices')render();notify(offlineVoiceStatus);
}
function recordedRate(){return clamp(num(store.settings.recordedRate,1),.75,1.25)}
function setRecordedRate(v){store.settings.recordedRate=clamp(num(v,1),.75,1.25);const a=dockPlayer();if(a){a.playbackRate=recordedRate();if('preservesPitch'in a)a.preservesPitch=true}persist()}
function naturalVoiceView(c){
 const cov=naturalCoverage(c);
 return '<section class="card"><h2>Voix expressives</h2><p><strong>'+cov.have+' / '+cov.total+'</strong> textes enregistrés avec les nouvelles voix pour cette campagne.</p><p class="muted small">Les nouveaux MP3 sont prioritaires. Les autres enregistrements restent disponibles. Les phrases sans MP3 utilisent la meilleure voix française détectée sur ton appareil.</p><label class="field"><span>Vitesse des enregistrements</span><select data-recorded-rate>'+[[.75,'Très lente'],[.9,'Un peu plus lente'],[1,'Naturelle'],[1.1,'Rapide'],[1.25,'Très rapide']].map(([v,t])=>'<option value="'+v+'" '+(recordedRate()===v?'selected':'')+'>'+t+'</option>').join('')+'</select></label><label class="check-label"><input type="checkbox" data-recorded-fallback '+(store.settings.voiceAutoFallback!==false?'checked':'')+'> Utiliser la voix du téléphone pour les textes sans MP3</label><div class="row">'+btn(offlineVoiceBusy?'Téléchargement…':'Préparer les voix hors connexion','voice-offline','','primary big',offlineVoiceBusy?'disabled':'')+'</div><p id="voice-offline-status" role="status" class="small">'+esc(offlineVoiceStatus)+'</p></section>';
}
function automaticImprovVoice(c,text){
 if(c.improvVoice)return c.improvVoice;
 const sc=scene(),found=sc?.choices?.find(q=>cleanVoiceText(q.say)===cleanVoiceText(text));
 return found?responseVoice(c,sc,found):'narrator';
}
function embeddedAudio(clip){const data=clip&&integratedPack().data?.[clip.src];return data?'data:audio/mpeg;base64,'+data:''}
function hasPhoneSpeech(){return !!window.speechSynthesis&&typeof window.speechSynthesis.speak==='function'&&typeof window.SpeechSynthesisUtterance==='function'}
function voiceCampaignKind(c){if(c?.kind&&c.kind!=='custom')return c.kind;return /^Les Brumes de Valbrume(?:\s*\(importée\))?$/i.test(c?.name||'')?'valbrume':c?.kind}
function integratedVoice(c,text,role,preview=false){const pack=integratedPack(),id=roleId(role);if(preview)return pack.previews[id];const key=cleanVoiceText(text);const options=pack.clips.filter(a=>(a.kind==='*'||a.kind===voiceCampaignKind(c))&&cleanVoiceText(a.text)===key);return options.find(a=>a.role===id)||(!hasPhoneSpeech()&&options.length===1?options[0]:undefined)}
function integratedCount(c){return integratedPack().clips.filter(a=>a.kind===voiceCampaignKind(c)||a.kind==='*').length}

function namedRoleControl(role,label,scope,id=''){return '<label class="field speech-role-field"><span>'+esc(label)+'</span><select data-voice-scope="'+attr(scope)+'" data-voice-target="'+attr(id)+'" aria-label="'+attr(label)+'">'+roleOptions().map(([k,n])=>'<option value="'+attr(k)+'" '+(roleId(role)===k?'selected':'')+'>'+esc(n)+'</option>').join('')+'</select></label>'}
function frenchVoices(){if(!('speechSynthesis' in window))return[];try{return window.speechSynthesis.getVoices().filter(v=>(v.lang||'').toLowerCase().startsWith('fr'))}catch{return[]}}
function voiceList(p){const vs=frenchVoices();return '<label class="field"><span>Voix française de l’appareil</span><select data-profile-role="'+p.id+'" data-profile-key="voice"><option value="">Automatique / voix française améliorée si disponible</option>'+vs.map(v=>'<option value="'+attr(v.voiceURI)+'" '+(p.voice===v.voiceURI?'selected':'')+'>'+esc(v.name+(v.localService?' (locale)':''))+'</option>').join('')+'</select></label>'}
function sliderRow(p,key,label,min,max,step){const val=p[key];return '<label class="voice-slider"><span>'+esc(label)+' <strong id="voice-value-'+p.id+'-'+key+'">'+Number(val).toFixed(2)+'</strong></span><input type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+val+'" data-profile-role="'+p.id+'" data-profile-key="'+key+'" aria-label="'+attr(label+' '+p.name)+'"></label>'}
function voicesView(){
 const c=campaign(),vs=frenchVoices(),recordings=Array.isArray(c.voiceClips)?c.voiceClips:[],pack=integratedPack(),total=Object.keys(pack.previews).length;
 return title('Voix et dialogues','Écoute les voix françaises intégrées. Les phrases enregistrées se jouent directement dans les scènes.',btn('Retour à la scène','view','play'))+
 '<div class="stack">'+naturalVoiceView(c)+'<section class="card voice-intro"><div class="row between"><div><h2>'+total+' voix audio intégrées</h2><p class="muted">'+integratedCount(c)+' phrases audio disponibles dans cette campagne.</p></div><div class="row">'+btn('Arrêter la lecture','stop')+'</div></div><p>Les MP3 sont inclus directement dans l’application. Si la lecture ne démarre pas, appuie sur ▶ dans le lecteur audio qui s’affiche. Les phrases non enregistrées nécessitent une synthèse vocale disponible sur ton appareil.</p></section>'+
 '<div class="grid voice-grid">'+VOICE_ROLES.map(r=>{const p=profile(r.id),clip=pack.previews[r.id];return '<section class="card voice-card"><div class="row between"><div><h2>'+esc(r.name)+'</h2><p class="muted">'+esc(r.tag)+'</p></div>'+sound('Écouter',clip?.text||r.demo,'primary compact',r.id,true)+'</div><p class="voice-status">'+(clip?.natural?'● Voix expressive enregistrée':clip?'● Audio d’origine':'Synthèse du téléphone')+'</p><details class="voice-fallback"><summary>Réglages pour les textes non enregistrés</summary>'+voiceList(p)+sliderRow(p,'pitch','Hauteur (grave → aiguë)',.1,2,.05)+sliderRow(p,'speed','Vitesse',.5,1.5,.05)+'<div class="row">'+btn('Réinitialiser ce style','reset-voice',r.id,'secondary compact')+'</div></details></section>'}).join('')+'</div>'+
 '<section class="card"><h2>Mes enregistrements</h2><p>Ajoute un autre fichier audio à une phrase de cette campagne. Ton enregistrement sera prioritaire sur les voix intégrées.</p><div class="row">'+btn('Importer un audio','attach-voice','free','primary')+'</div>'+(recordings.length?'<div class="stack recording-list">'+recordings.map(a=>'<div class="recording-item"><div><strong>'+esc(roleName(a.role))+'</strong><p>'+esc(a.text)+'</p><small>'+esc(a.name||'Enregistrement')+'</small></div><div class="row">'+sound('Écouter',a.text,'secondary compact',a.role)+btn('Retirer','remove-voice-clip',a.id,'danger compact')+'</div></div>').join('')+'</div>':'<p class="muted">Aucun enregistrement personnel dans '+esc(c.name)+'.</p>')+'<p class="small">MP3, WAV ou M4A, 500 Ko maximum par fichier personnel.</p></section>'+
 '<section class="card"><h2>Synthèse vocale de secours</h2><p>'+(!hasPhoneSpeech()?'Ce navigateur ne permet pas la synthèse des nouveaux textes. Les MP3 intégrés restent disponibles. ': '')+vs.length+' voix française'+(vs.length!==1?'s':'')+' détectée'+(vs.length!==1?'s':'')+'. Elle sert à lire les nouveaux textes qui ne possèdent pas encore d’enregistrement audio.</p>'+btn('Actualiser les voix','refresh-voices')+'</section></div>';
}
function setProfileControl(t){
 const id=roleId(t.dataset.profileRole),key=t.dataset.profileKey;if(!['voice','pitch','speed'].includes(key))return;
 store.settings.voiceProfiles=store.settings.voiceProfiles||{};
 const current=store.settings.voiceProfiles[id]||{};
 current[key]=key==='voice'?t.value:clamp(num(t.value,1),key==='pitch'?.1:.5,key==='pitch'?2:1.5);
 store.settings.voiceProfiles[id]=current;const shown=$('voice-value-'+id+'-'+key);if(shown)shown.textContent=Number(current[key]).toFixed(2);
 persist();
}
function setSpeechScope(t){
 const c=campaign(),sc=scene(),role=roleId(t.value),scope=t.dataset.voiceScope;
 if(scope==='opening'&&sc)sc.guide={...sc.guide,voiceRole:role};
 if(scope==='choice'&&sc?.choices?.[Number(t.dataset.voiceTarget)])sc.choices[Number(t.dataset.voiceTarget)].voiceRole=role;
 if(scope==='npc'){const n=c.npcs.find(n=>n.id===t.dataset.voiceTarget);if(n)n.voiceRole=role}
 if(scope==='improv')c.improvVoice=role;
 persist();render();
}
function saveRoleControl(t){if(Object.hasOwn(t.dataset,'recordedFallback')){store.settings.voiceAutoFallback=t.checked;persist();return true}if(Object.hasOwn(t.dataset,'recordedRate')){setRecordedRate(t.value);return true}if(t.dataset.profileRole){setProfileControl(t);return true}if(t.dataset.voiceScope){setSpeechScope(t);return true}return false}
function cleanVoiceText(t){return String(t??'').normalize('NFC').replace(/[«»]/g,'').replace(/[‘’]/g,"'").replace(/…/g,'...').trim().replace(/\s+/g,' ')}
function safeVoiceSrc(s){return typeof s==='string'&&/^data:audio\/(?:mpeg|mp3|wav|wave|x-wav|ogg|mp4|aac|webm|x-m4a|m4a|flac);base64,[A-Za-z0-9+/=]+$/i.test(s)&&s.length<=700000?s:''}
function voiceClip(c,text,role){const key=cleanVoiceText(text);return (Array.isArray(c?.voiceClips)?c.voiceClips:[]).find(a=>a.role===roleId(role)&&cleanVoiceText(a.text)===key&&safeVoiceSrc(a.src))}
function sanitizeVoiceClips(list){return Array.isArray(list)?list.filter(a=>a&&typeof a.text==='string'&&safeVoiceSrc(a.src)).slice(0,200).map(a=>({id:typeof a.id==='string'?a.id:uid(),text:a.text.slice(0,10000),role:roleId(a.role),name:String(a.name||'Audio').slice(0,100),src:safeVoiceSrc(a.src)})):[]}
let voicePlayToken=0,activeVoiceAudio=null;
function dockPlayer(){return $('recorded-player')}
function showAudioDock(role,clip){const dock=$('audio-dock'),player=dockPlayer();if(!dock||!player)return null;const dialog=$('dialog');if(dialog?.open&&dock.parentElement!==dialog)dialog.appendChild(dock);else if(!dialog?.open&&dock.parentElement!==document.body)document.body.appendChild(dock);dock.hidden=false;$('audio-title').textContent='Voix enregistrée · '+roleName(role);$('audio-status').textContent='Chargement de l’enregistrement…';const link=$('audio-direct');link.hidden=!clip?.src;if(clip?.src){link.href=clip.src;}return player}
function audioStatus(t){const e=$('audio-status');if(e)e.textContent=t}
function stopVoice(){voicePlayToken++;if(activeVoiceAudio){try{activeVoiceAudio.onended=null;activeVoiceAudio.onerror=null;activeVoiceAudio.onplaying=null;activeVoiceAudio.pause();activeVoiceAudio.currentTime=0}catch{}activeVoiceAudio=null}const dock=$('audio-dock');if(dock)dock.hidden=true;if(window.speechSynthesis){try{window.speechSynthesis.cancel()}catch{}}}
function playSpeechPart(text,role,token,done,bypassRecording=false){
 if(token!==voicePlayToken)return;
 const part=cleanVoiceText(text);if(!part){done();return}
 const custom=!bypassRecording&&voiceClip(campaign(),part,role);
 const builtIn=integratedVoice(campaign(),part,role,bypassRecording);
 const src=custom?safeVoiceSrc(custom.src):embeddedAudio(builtIn)||builtIn?.src;
 function nativeSpeech(){
  if(token!==voicePlayToken)return;
  if(store.settings.voiceAutoFallback===false){notify('Cette phrase ne possède pas encore de MP3.');done();return}
  if(!hasPhoneSpeech()){notify('Cette phrase n’est pas encore enregistrée et ce navigateur ne propose pas de synthèse vocale. Essaye une voix intégrée dans le menu Voix.');done();return}
  try{
   const p=profile(role),u=new window.SpeechSynthesisUtterance(part);u.lang='fr-FR';
   const picked=preferredNativeVoice(role,p),v=picked.v;
   u.rate=picked.manual?clamp(num(store.settings.rate,.86)*p.speed,.5,1.5):clamp(num(store.settings.rate,.86)*p.speed,.85,1.12);
   u.pitch=picked.manual?p.pitch:clamp(p.pitch,.92,1.08);if(v)u.voice=v;
   u.onend=()=>{if(token===voicePlayToken)done()};
   u.onerror=e=>{if(token!==voicePlayToken)return;if(!['interrupted','canceled'].includes(e.error))notify('La voix du téléphone est indisponible pour ce texte non enregistré.');done()};
   window.speechSynthesis.speak(u);if(!v)notify('Aucune voix française détectée. Vérifie les réglages de ton téléphone.');
  }catch{notify('La synthèse vocale est indisponible pour ce texte non enregistré.');done()}
 }
 if(!src){nativeSpeech();return}
 // Use one stable native player for all recordings. The embedded MP3 does not
 // depend on requests, redirects, voice engines, or an active service worker.
 const a=showAudioDock(builtIn?.role||role,builtIn);if(!a){notify('Le lecteur audio ne peut pas s’ouvrir.');return}
 activeVoiceAudio=a;let fallback=false,attempt=0;
 function start(source){
  if(token!==voicePlayToken)return;const serial=++attempt;
  const valid=()=>token===voicePlayToken&&serial===attempt;
  function failed(e){if(!valid())return;if(e?.name==='NotAllowedError'){audioStatus('Appuie sur ▶ pour lancer la voix.');return}
   if(!fallback&&builtIn?.src&&source!==builtIn.src){fallback=true;start(builtIn.src);return}
   audioStatus('La lecture automatique a échoué. Appuie sur ▶ ou ouvre le fichier MP3.');
  }
  a.onended=()=>{if(valid()){audioStatus('Lecture terminée.');done()}};
  a.onplaying=()=>{if(valid())audioStatus('Lecture en cours…')};a.onerror=()=>failed(a.error);
  try{a.src=source;a.load();a.playbackRate=recordedRate();if('preservesPitch'in a)a.preservesPitch=true;const promise=a.play();if(promise?.catch)promise.catch(failed)}catch(e){failed(e)}
 }
 start(src);
}
function speakVoiced(text,role='narrator',preview=false){if(!text)return;stopVoice();const token=voicePlayToken;playSpeechPart(text,role,token,()=>{},preview)}
function speakScene(){
 const c=campaign(),s=session(),sc=scene();if(!sc)return;const g=sceneGuide(c,s,sc),full=playerText(sc,g);
 if(voiceClip(c,full,'narrator')||(!sc.guide?.voiceRole&&!voiceClip(c,sc.say,openingVoice(c,s,sc))&&!voiceClip(c,g.read,'narrator')&&!integratedVoice(c,g.read,'narrator')?.natural&&!integratedVoice(c,sc.say,openingVoice(c,s,sc))?.natural&&integratedVoice(c,full,'narrator'))){speakVoiced(full,'narrator');return}
 const opening=cleanVoiceText(sc.say||'Que faites-vous ?'),read=cleanVoiceText(g.read),items=[];
 if(read)items.push([read,'narrator']);if(opening&&opening!==read)items.push([opening,openingVoice(c,s,sc)]);if(!items.some(x=>x[0]==='Que faites-vous ?'))items.push(['Que faites-vous ?','narrator']);
 stopVoice();const token=voicePlayToken;let i=0;function next(){if(token===voicePlayToken&&i<items.length){const [t,r]=items[i++];playSpeechPart(t,r,token,next)}}next();
}
function recordingContext(id){
 const c=campaign(),s=session(),sc=scene();if(id==='opening'&&sc)return{role:openingVoice(c,s,sc),text:sc.say||'Que faites-vous ?'};
 if(id==='scene'&&sc)return{role:'narrator',text:playerText(sc,sceneGuide(c,s,sc))};
 if(id==='choice'&&sc?.choices?.[choiceIndex]){const q=sc.choices[choiceIndex];return{role:responseVoice(c,sc,q),text:q.say}}
 if(id.startsWith('npc:')){let n=c.npcs.find(n=>n.id===id.slice(4));if(n)return{role:npcVoice(c,n),text:n.say}}
 return{role:'narrator',text:''}
}
function recordButton(scope,text,role){const clip=voiceClip(campaign(),text,role),builtin=integratedVoice(campaign(),text,role);return btn(clip||builtin?'Remplacer l’audio':'Associer un audio','attach-voice',scope,'secondary compact')}
function attachVoice(id){
 const ctx=recordingContext(id),c=campaign();
 modal('Associer un enregistrement', '<p class="muted">Campagne : '+esc(c.name)+'</p>'+area('voice-text','Phrase exacte à associer',ctx.text,'id="voice-clip-text" required')+selectField('voice-role','Voix / rôle',roleOptions(),ctx.role,'id="voice-clip-role"')+'<label class="field"><span>Fichier audio (500 Ko maximum)</span><input type="file" id="voice-clip-file" accept="audio/mpeg,audio/wav,audio/ogg,audio/mp4,audio/aac,audio/webm,audio/flac,.mp3,.wav,.m4a,.ogg,.aac,.webm,.flac"></label><p class="small">Le fichier remplace la lecture de cette phrase quand le texte et le rôle correspondent. Tu peux conserver plusieurs rôles pour un même texte.</p><div class="row">'+btn('Enregistrer l’audio','save-voice-clip','','primary')+btn('Annuler','close-dialog')+'</div>');
}
async function saveVoiceClip(){
 const c=campaign(),text=$('voice-clip-text')?.value?.trim(),role=roleId($('voice-clip-role')?.value),f=$('voice-clip-file')?.files?.[0];
 if(!text||!f){notify('Choisis un fichier audio et renseigne la phrase.');return}
 if(f.size>500000){notify('Le fichier dépasse 500 Ko. Utilise un MP3 court ou compressé.');return}
 const formats={mp3:'audio/mpeg',wav:'audio/wav',m4a:'audio/mp4',ogg:'audio/ogg',aac:'audio/aac',webm:'audio/webm',flac:'audio/flac'};
 const ext=f.name.split('.').pop().toLowerCase(),mime=String(f.type||'').toLowerCase().startsWith('audio/')?f.type:formats[ext];
 if(!mime||!formats[ext]&& !String(f.type).startsWith('audio/')){notify('Format audio non reconnu.');return}
 try{
  const arr=new Uint8Array(await f.arrayBuffer());let binary='';for(let i=0;i<arr.length;i+=8192)binary+=String.fromCharCode(...arr.subarray(i,i+8192));let src='data:'+mime+';base64,'+btoa(binary);if(!safeVoiceSrc(src)){notify('Format audio non pris en charge.');return}
  if(campaign().id!==c.id){notify('La campagne active a changé.');return}
  const before=Array.isArray(c.voiceClips)?c.voiceClips:[],old=voiceClip(c,text,role);
  c.voiceClips=before.filter(a=>a.id!==old?.id).concat([{id:uid(),text:text.slice(0,10000),role,name:f.name.slice(0,100),src}]);
  if(!persist()){c.voiceClips=before;return}
  $('dialog').close();render();notify('Enregistrement associé à la phrase.');
 }catch{notify('Impossible de lire ce fichier audio.')}
}
function removeVoiceClip(id){
 const c=campaign(),clip=(c.voiceClips||[]).find(a=>a.id===id);if(!clip)return;
 confirmation('Retirer cet enregistrement de cette campagne ?',()=>{stopVoice();c.voiceClips=c.voiceClips.filter(a=>a.id!==id)});
}
