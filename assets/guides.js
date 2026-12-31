/* Guide visuel original, indépendant des sauvegardes de partie. */
window.VALBRUME_VISUALS = {
 atlas:{name:"Atlas de Valbrume",cells:["Valbrume","Forêt des chênes","Tour creuse","Sanctuaire du puits","Rochepont","La porte noire"]},
 portraits:{name:"Personnages de Valbrume",cells:["Garrick","Mara","Néris","Orven","Ysée","Varek"]},
 gardiens:{name:"Gardiens et reliques",cells:["Loup de brume","Cerf gardien","Gardien de pierre","Ombre de brume","Les trois ancres","Lanterne noire et cercle brisé"]},
 lieux1:{name:"Les chemins de Valbrume",cells:["La taverne du Renard","La trace dans la boue","Le moulin arrêté","Le sentier des saules","La carrière","Sous les racines"]},
 lieux2:{name:"Les secrets de Rochepont",cells:["Le coffre de Varek","Marché des lanternes","Le bureau d’Arcel","Les archives","Les trois vannes","La fête des lanternes"]},
 lieux3:{name:"Vers les hauteurs",cells:["Le pont envahi","Le dernier relais","Le monastère du Vent","La forge de Nacre","Le camp perdu","La chapelle abandonnée"]},
 lieux4:{name:"Le sanctuaire",cells:["Le seuil des ancres","La chambre de Racine","La chambre d’Eau","La chambre du Vent","La galerie des souvenirs","La salle du Cœur"]}
};
// Un texte descriptif court, l'illustration et la carte pertinentes par scène.
// La phrase originale « say » et les réponses originales sont conservées.
window.VALBRUME_GUIDES = [
[
["La pluie frappe les vitres. Autour de la cheminée, les clients se taisent. Au loin, une cloche résonne.","lieux1:0","m01","","portraits:1"],
["Vous sortez sur la place humide. Un homme au visage fatigué s’avance vers vous. Les portes des maisons restent closes.","atlas:0","p11","","portraits:0"],
["Le sentier longe des roseaux. Dans la boue, des traces quittent la route. Une brume froide recouvre les environs.","lieux1:1","p12","Si une fouille est incertaine : INT + d20, difficulté 5. Si les joueurs suivent simplement les traces, pas de jet."]
],
[
["Le vieux moulin est silencieux. Sa roue ne tourne plus. La porte est entrouverte, et des sacs sont déchirés.","lieux1:2","m02","Observation si nécessaire : SAG, difficulté 10. Approche silencieuse : DEX, difficulté 10. Le loup n’est à montrer que s’il apparaît.","gardiens:0"],
["Le ruisseau coupe le chemin. La passerelle est brisée. Des saules disparaissent dans le brouillard.","lieux1:3","p12","Si les joueurs choisissent une traversée risquée : DEX ou FOR selon leur méthode, difficulté 10. Un détour sûr ne demande pas de jet."],
["Au milieu des rochers, un abri de fortune se dresse. Un homme blessé se tient à l’intérieur.","lieux1:4","p13"]
],
[
["Les arbres deviennent plus serrés. Une flèche est plantée près du chemin. Une personne vous interpelle depuis les bois.","atlas:1","m03","","portraits:2"],
["Dans la clairière, des chênes tordus entourent une pierre levée. Un cerf blanc et lumineux se tient devant vous.","gardiens:1","m03","Approche calme sans obstacle : pas de jet. Observer un détail caché : SAG, difficulté 10, si nécessaire."],
["Sous les racines, des marches plongent dans l’obscurité. Une corde coupée repose près de l’entrée. Une faible lueur vient d’en bas.","lieux1:5","m04","Descente prudente avec une corde : pas de jet si elle est sûre. Si un passage est instable : DEX, difficulté 10."]
],
[
["Les marches sont humides. Des racines traversent la pierre. Plus bas, vous distinguez de l’eau.","lieux1:5","m04","Pour la voie risquée : DEX, difficulté 10. La galerie stable reste accessible."],
["Un puits répand une lumière bleue. Une statue de pierre veille à proximité. Les racines bougent légèrement.","atlas:3","m04","","gardiens:2"],
["Vous apercevez un socle vide et une pierre verte. Un murmure lointain trouble le silence.","atlas:3","m04","","gardiens:4"]
],
[
["Une tour en ruine se dresse sur une colline. Une charrette vide se trouve près de pierres effondrées. Un mince filet de fumée monte.","atlas:2","m05","Si le groupe se cache : DEX, difficulté 10. Un accueil franc ne nécessite pas automatiquement de jet."],
["La pièce est ronde. Des cartes chiffonnées jonchent le sol. Un petit coffret de bois attire votre regard.","lieux2:0","m05","Si l’ouverture est délicate : DEX, difficulté 10. L’information essentielle doit rester accessible."],
["Le vent souffle autour de la tour. Une cloche fendue grince. Une silhouette se déplace sur les pierres.","atlas:2","m05","","gardiens:3"]
],
[
["Un pont de pierre mène à une ville fortifiée. Des marchands attendent devant les gardes. L’eau coule sous vos pieds.","atlas:4","m06"],
["Les étals se serrent dans la rue. Lanternes et chandelles brillent. Une odeur d’épices flotte dans l’air.","lieux2:1","m06"],
["Le prêteur vous accueille dans un bureau étroit. Une balance de métal et un registre fermé sont posés sur la table.","lieux2:2","m06"]
],
[
["Vous entrez dans une bibliothèque pleine de cartes et de livres. Un homme fatigué lève les yeux de sa table.","lieux2:3","p14","","portraits:3"],
["Derrière les rayonnages poussiéreux, un escalier descend. Un cadenas ferme l’accès aux registres.","lieux2:3","p14","Si une fouille ou une poursuite est incertaine : INT ou DEX selon l’action, difficulté 10. Les textes essentiels restent accessibles."],
["Une carte est étalée sur la table. Trois flèches y sont tracées. L’archiviste vous invite à vous approcher.","lieux2:3","p14","Aucun jet nécessaire. Lis les réponses une à une."]
],
[
["Sous le pont, l’eau frappe les piliers. Vous repérez une trappe et une chaîne. Le courant est fort.","atlas:4","m07","Traversée risquée : FOR ou DEX selon la méthode, difficulté 10. Une voie sûre évite le jet."],
["L’eau remplit une salle de pierre. Trois leviers se dressent près des canaux. Des repères sont gravés sur les parois.","lieux2:4","m07","Les joueurs peuvent résoudre le mécanisme par logique. Pour remarquer un détail : SAG ou INT, difficulté 10."],
["Le bassin retrouve son calme. Une statue de poisson se dresse près d’un cristal bleu.","atlas:3","m07","","gardiens:4"]
],
[
["La place est couverte de lanternes rouges et de fleurs. La musique attire les habitants. Une lanterne reste éteinte.","lieux2:5","m06"],
["Vous débouchez dans une ruelle plus sombre. Une personne vêtue d’un manteau pâle tient un petit coffret.","lieux2:5","m06","Si elle fuit : DEX, difficulté 10. Si les joueurs la convainquent, évite un jet inutile."],
["Les pavés se mettent à luire. La foule recule, et un vent glacé traverse la place.","lieux2:5","m06","Pour une manœuvre urgente et risquée : caractéristique adaptée, difficulté 10. En cas d’échec, applique la complication prévue."]
],
[
["Une cloche d’alarme résonne. Derrière les barrières, le pont disparaît dans une épaisse brume. Des civils cherchent à s’éloigner.","lieux3:0","m07","","gardiens:3"],
["Sur le quai, une fissure laisse apparaître une eau noire. Une grande silhouette domine les pierres.","lieux3:0","m07","","gardiens:3"],
["Dans la salle de garde, la capitaine vous montre une carte du nord. Elle paraît épuisée.","atlas:4","m06","","portraits:4"]
],
[
["Une auberge de montagne offre un peu de chaleur. Des sacs et des manteaux humides encombrent la salle. Dehors, le vent souffle.","lieux3:1","p15"],
["Le sentier se rétrécit. Des pierres commencent à rouler dans la pente. Le sol tremble sous vos pieds.","atlas:5","p15","Déplacement dangereux : DEX, difficulté 10. Si le groupe prend le temps de sécuriser le passage, aucun jet nécessaire."],
["Sous un abri de roche, vous trouvez un messager blessé. Un sac de lettres repose à ses côtés.","atlas:5","p15"]
],
[
["Des murs clairs se dressent au-dessus du col. Des drapeaux claquent dans le vent. Des moines vous observent devant la porte.","lieux3:2","m08"],
["Dans la cour, trois girouettes tournent au-dessus de sculptures de pierre. Le vent traverse le jardin.","lieux3:2","m08","L’observation et la logique peuvent suffire. Demande SAG, difficulté 10, seulement si le groupe cherche un détail."],
["Un cristal pâle flotte dans une chambre ouverte au vent. Vous entendez un chant léger.","lieux4:3","m08","","gardiens:4"]
],
[
["La chaleur des braises vous accueille dans l’atelier. Des outils, des pierres et du métal entourent l’enclume.","lieux3:3","p16"],
["Les soufflets font monter la chaleur. Des pierres de réparation sont préparées près de l’enclume.","lieux3:3","p16","Coopération simple : pas de jet. En urgence, FOR ou DEX selon le geste, difficulté 5."],
["Un mouvement attire votre attention près de la fenêtre. Des pas crissent sur les gravats, dehors.","lieux3:3","p16","Pour repérer une approche dissimulée : SAG, difficulté 10, si nécessaire."]
],
[
["Des tentes déchirées occupent le vallon. Le feu est froid. Des traces humaines marquent la terre.","lieux3:4","p17"],
["Un pont de corde traverse un ravin. Les lanternes sont éteintes. Le brouillard masque le fond du ravin.","lieux3:4","p17","Si traversée risquée : DEX, difficulté 10. Les joueurs peuvent sécuriser ou contourner."],
["Un petit feu brûle près des rochers. Un homme en manteau noir, visiblement épuisé, se tient auprès des flammes.","lieux3:4","p17","","portraits:5"]
],
[
["Les bancs de la chapelle sont cassés. Les vitraux laissent passer une lumière terne. Un miroir noir se dresse sous les voûtes.","lieux3:5","p18"],
["Une inscription apparaît près d’une carte. Le silence s’installe, troublé par une faible lueur.","lieux3:5","p18","","portraits:5"],
["Sur un parchemin, trois chemins convergent vers une porte noire. Le groupe peut choisir sa route.","atlas:5","p18"]
],
[
["La montagne domine un immense portail noir. À ses côtés, une corniche et l’entrée d’un tunnel sont visibles.","atlas:5","m09","Test uniquement en cas de passage risqué : DEX ou FOR, difficulté 10 selon la méthode."],
["Trois niches entourent une porte gravée d’un cercle brisé. Aucun bruit ne trouble le lieu.","lieux4:0","m09"],
["Trois arches s’ouvrent devant vous. Vos propres pas se répètent en échos dans les couloirs.","lieux4:0","m09","Orientation si incertaine : SAG, difficulté 5. Marquer le chemin ou suivre un repère fiable peut éviter le jet."]
],
[
["Le sol est fendu par de profondes racines. Un arbre de pierre s’élève près d’un socle vert.","lieux4:1","p19"],
["Des bassins sombres débordent dans la pièce. Un canal mène vers un socle bleu.","lieux4:2","p19","Pour une action dangereuse dans l’eau : FOR ou DEX selon le geste, difficulté 10."],
["Des cloisons entourent un pilier ajouré. Le vent traverse la chambre jusqu’à un socle blanc.","lieux4:3","p19"]
],
[
["Les parois de verre noir reflètent vos silhouettes. Des voix se superposent autour de vous.","lieux4:4","p20"],
["Dans le froid de la salle, deux personnes sont retenues par des liens de brume. Elles vous aperçoivent.","lieux4:4","p20"],
["Une image vacille dans le cristal noir. Une voix lointaine se fait entendre à nouveau.","lieux4:4","p20","","portraits:5"]
],
[
["Une porte ronde s’ouvre sur une vaste salle. Trois lumières, verte, bleue et blanche, brillent devant vous.","lieux4:5","m10"],
["Une ombre massive se dresse entre les colonnes. Une lueur noire grandit derrière elle.","lieux4:5","m10","","gardiens:3"],
["Le cristal noir tremble. Un murmure remplit la salle. Il semble attendre votre réponse.","lieux4:5","m10"]
],
[
["Les trois socles de pierre se mettent à luire. La brume tourbillonne. Le moment de choisir est arrivé.","lieux4:5","m10","","gardiens:4"],
["La route vous ramène vers Valbrume. Un soleil pâle éclaire le village. Des habitants se rassemblent à votre arrivée.","atlas:0","p11"],
["Sur la place, les cheminées fument. Des habitants vous entourent. La cloche résonne une dernière fois.","atlas:0","p11"]
],
[
["Mara vous montre sa réserve vide. Des sacs et quelques traces de bottes sont visibles près du placard.","lieux1:0","m01","","portraits:1"]
],
[
["Au marché, des gardes entourent un marchand inquiet. Il vous montre son étal et son sac de tissu.","lieux2:1","m06"]
],
[
["Un berger inquiet vous arrête près du sentier. Un bêlement résonne derrière les rochers.","atlas:5","p15"]
],
[
["Béra se penche au-dessus d’une fissure. Un marteau est visible entre les pierres.","lieux3:3","p16"]
],
[
["Le fanal de la route s’est éteint. Un poteau de bois se dresse au bord du sentier.","lieux1:1","p12"]
]
];
// Plans schématiques originaux destinés à orienter les joueurs, sans secrets.
window.VALBRUME_PLANS = [
{id:"p11",name:"Place de Valbrume",rows:["HHHG..GGGHHH","HHHG..GGGHHH","rr....rr....","====OO======","....OO......","HHH.rr..HHHH","HHH.rr..HHHH","GGG.rr..GGGG"],desc:"Place centrale, maisons, ruelles et chemins. Adaptable aux scènes du maire et du retour."},
{id:"p12",name:"Sentier et ruisseau",rows:["GGGgg~~ggGGG","GGggg~~ggGGG","ggg..~~..ggg","=====BB=====","gg...~~...gg","ggggg~~ggggg","GGGgg~~ggGGG","GGGgg~~ggGGG"],desc:"Sentier, ruisseau et passerelle. Place les roseaux et les obstacles selon la scène."},
{id:"p13",name:"Carrière de pierre",rows:["RRRR..RRRRRR","RR...R..RRRR","R...RR....RR","R....rr...RR","R...rrrr...R","RR..HH.....R","RR..HH..RRRR","RRR..E..RRRR"],desc:"Abri de fortune, rochers et accès à la carrière."},
{id:"p14",name:"Archives de Rochepont",rows:["############","#SS..SS..SS#","#SS..SS..SS#","#..........#","#SS..TT..SS#","#SS..TT..SS#","#.....D....#","#####EE#####"],desc:"Rayonnages, table de lecture, porte et accès. Le plan ne révèle pas les secrets du registre."},
{id:"p15",name:"Route du col",rows:["RRRRRR.RRRRR","RR..===..RRR","R..====..RRR","R..==R...RRR","R.==RRR...RR","..==....RRRR",".HHH====...R",".HHH..GGGGGG"],desc:"Relais, sentier de montagne et éboulis. Le danger dépend de la scène."},
{id:"p16",name:"Forge de Nacre",rows:["############","#TT....SS..#","#..FF......#","#..FF..TT..#","#......TT..#","#SS........#","#.......D..#","#####EE#####"],desc:"Atelier, braises, outils, établis, entrée."},
{id:"p17",name:"Camp et ravin",rows:["GGGGRRR...RR","GHHGrr..R..R","GHHGrr.RR..R","G...OO..R..R","GHH.r...R..R","GHH.r...R..R","====BB======","GGGGRRR...RR"],desc:"Tentes, ancien feu, chemin, ravin et pont. Déplace les éléments selon le terrain."},
{id:"p18",name:"Chapelle des voix",rows:["#####DD#####","#..........#","#TT....TT..#","#TT....TT..#","#TT....TT..#","#..........#","#....OO....#","#####EE#####"],desc:"Bancs, espace central et entrée de la chapelle. Aucun secret visible."},
{id:"p19",name:"Les trois chambres",rows:["############","#..#..#....#","#OO#OO#OO..#","#..#~~#....#","#..D..D....#","#..........#","#..........#","#####EE#####"],desc:"Trois espaces séparés et couloir. Utilise ce plan pour les chambres de Racine, d’Eau et du Vent."},
{id:"p20",name:"Galerie du sanctuaire",rows:["############","#SS..SS....#","#..........#","#....D.....#","#..........#","#.OO....OO.#","#..........#","#####EE#####"],desc:"Couloirs, alcôves et salle du sanctuaire, sans emplacement de captifs indiqué."}
];
