'use strict';
let coRefCategoryName='Tous', coRefSearch='', coRefLimit=48;
const CO_REF_CATS=['Tous','Mes favoris','Règles','Races','Profils','Voies','Capacités','Créatures','Familles de créatures','Armes','Armures et boucliers','Équipement','États préjudiciables','Outils CO-DRS'];
function coRefFavorites(){const c=campaign();return Array.isArray(c.coLinks)?c.coLinks:[]}
function coFavButton(id){const saved=coRefFavorites().includes(id);return btn(saved?'★ Dans ma campagne':'☆ Ajouter à ma campagne','codrs-favorite',id,saved?'primary compact':'secondary compact','aria-pressed="'+saved+'"')}
function coToggleFavorite(id){if(!CO_REFERENCE.some(r=>r.id===id)&&!COMMUNITY_GROUPS.some(g=>'doc:'+g.id===id))return;const c=campaign(),f=coRefFavorites();c.coLinks=f.includes(id)?f.filter(x=>x!==id):[...f,id];persist();render()}
function coRefCategory(id){if(!CO_REF_CATS.includes(id))return;coRefCategoryName=id;coRefSearch='';coRefLimit=48;showPage('codrs')}
function coRefCreature(id){const e=CO_REFERENCE.find(r=>r.id===id&&r.category==='Créatures');if(e)editorMonster('new',{name:e.title,source:e.url})}
function coRefMatches(...v){return docNorm(coRefSearch).split(' ').every(w=>docNorm(v.join(' ')).includes(w))}
function coRefCard(r){return '<article class="card co-ref-card"><span class="muted small">'+esc(r.category)+'</span><h2>'+esc(r.title)+'</h2>'+(r.detail?'<p class="small">'+esc(r.detail)+'</p>':'')+'<div class="row">'+docExternal(r.url,'Ouvrir la fiche','primary')+(r.category==='Créatures'?btn('Préparer la créature','codrs-creature',r.id):'')+coFavButton(r.id)+'</div></article>'}
function coRefView(){
 const c=campaign(),favs=coRefFavorites(),rs=CO_REFERENCE.filter(r=>(coRefCategoryName==='Tous'||(coRefCategoryName==='Mes favoris'?favs.includes(r.id):r.category===coRefCategoryName))&&coRefMatches(r.title,r.category,r.detail)),gs=coRefCategoryName==='Mes favoris'?COMMUNITY_GROUPS.filter(g=>favs.includes('doc:'+g.id)&&coRefMatches(g.title,g.universe,g.category)):[],total=rs.length+gs.length;
 return title('CO-DRS : références','Chroniques Oubliées Fantasy · première édition',docExternal('https://www.co-drs.org/fr/jeu','Site CO-DRS'))+
 '<section class="card"><div class="row">'+btn('Documents et scénarios','doc-category','Tous','primary big')+btn('Cartes de bataille','doc-category','Cartes de bataille','secondary')+btn('Mes favoris','codrs-category','Mes favoris','secondary')+'</div><p class="small">Favoris de la campagne : <strong>'+esc(c.name)+'</strong>. Les règles complètes restent sur le site source.</p></section>'+
 '<section class="card document-filters"><label class="field"><span>Rechercher une règle, une créature ou un objet</span><input id="codrs-search" value="'+attr(coRefSearch)+'" placeholder="Ex. : gobelin, perception, bouclier"></label><div class="doc-category-list">'+CO_REF_CATS.map(k=>btn(k,'codrs-category',k,k===coRefCategoryName?'primary':'secondary','aria-pressed="'+(k===coRefCategoryName)+'"')).join('')+'</div><p class="muted small" aria-live="polite">'+total+' résultat(s) sur '+CO_REFERENCE.length+' références</p></section>'+
 (gs.length?'<h2>Documents favoris</h2><div class="grid community-grid">'+gs.map(docGroupCard).join('')+'</div>':'')+
 (rs.length?'<div class="grid community-grid">'+rs.slice(0,coRefLimit).map(coRefCard).join('')+'</div>':'')+
 (rs.length>coRefLimit?'<div class="row" style="margin-top:16px">'+btn('Afficher 48 références supplémentaires','codrs-more','','primary big')+'</div>':'')+
 (!total?empty(coRefCategoryName==='Mes favoris'?'Ajoute une règle ou une ressource à cette campagne.':'Aucune référence trouvée.',btn('Toutes les références','codrs-category','Tous','primary')):'')+
 '<section class="card doc-notice"><p>Les titres et liens sont consultables hors connexion après installation du cache. Les pages sources exigent Internet. Les documents téléchargés et importés restent sur ton appareil.</p></section>'
}
