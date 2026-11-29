/* Thema 7: Dreiecke konstruieren mit SsW und WWW */
var eA=[205,500],eC=[349,500],eB=[279.4,295.5];
var eN=[["1. Gegeben aufschreiben. Der","Winkel α liegt gegenüber von a."],["2. Zeichne die Seite b = 4 cm.","Beschrifte A und C."],["3. Geodreieck an A: trage 70°","ab, zeichne den Schenkel."],["4. Zirkel auf a = 6 cm. Bogen","um C. Schnittpunkt = B."],["5. Verbinde B mit C.","Fertig!"]];
var eS=[
async function(){await gegeben('gegeben: a = 6 cm, b = 4 cm, α = 70°');await planfigur(['a','b'],['alpha']);await note(0)},
async function(){await line2(eA,eC);await cross(eA[0],eA[1]);await cross(eC[0],eC[1]);await write(eA[0]-34,eA[1]+42,'A',{size:36});await write(eC[0]+10,eC[1]+42,'C',{size:36});await write(235,548,'b = 4 cm',{size:32,c:RED,bold:true});await note(1)},
async function(){await geoAn(eA,125,'r',70);await strahl(eA,-70,235,BLUE);await geoWeg();await arcAt(eA,48,-70,0,RED,2.6);await greekAt(eA,72,-35,'α',RED,34);await note(2)},
async function(){await arcWithCompass(eC,216,-125,-95);await cross(eB[0],eB[1],GR);await write(eB[0]-34,eB[1]-12,'B',{size:36});await write(352,345,'a = 6 cm',{size:30,c:RED,bold:true});await note(3)},
async function(){await line2(eB,eC,BLUE);await note(4);await wait(300);await merke('Merke: SsW – der Winkel liegt','gegenüber der längeren Seite.')}
];
var xA=[205,500],xB=[421,500],xC=[332.9,347.5],xB2=[349,500],xC2=[290.3,398.3];
var xN=[["1. Gegeben: drei Winkel.","Summe prüfen: 180°."],["2. Wähle selbst eine Seite:","zeichne c = 6 cm."],["3. Trage 50° an A und 60° an B","ab. Schnittpunkt = C."],["4. Jetzt mit c = 4 cm: gleiche","Winkel, neues Dreieck."],["5. Gleiche Winkel, aber andere","Größe: nicht eindeutig!"]];
var xS=[
async function(){await gegeben('gegeben: α = 50°, β = 60°, γ = 70°');await planfigur([],['alpha','beta']);await write(250,196,'50° + 60° + 70° = 180°',{size:34,c:BLUE,bold:true});await write(250,238,'✓ passt zur Winkelsumme',{size:30,c:GRN,bold:true});await note(0)},
async function(){await eckenAB(xA,xB);await write(235,548,'c = 6 cm',{size:32,c:RED,bold:true});await note(1)},
async function(){await geoAn(xA,125,'r',50);await strahl(xA,-50,250,BLUE);await geoWeg();await arcAt(xA,48,-50,0,RED,2.6);await greekAt(xA,72,-25,'α',RED,34);await geoAn(xB,125,'l',60);await strahl(xB,-120,215,BLUE);await geoWeg();await arcAt(xB,48,-180,-120,RED,2.6);await greekAt(xB,74,-150,'β',RED,34);await cross(xC[0],xC[1],GR);await write(xC[0]-8,xC[1]-20,'C',{size:36});await note(2)},
async function(){await cross(xB2[0],xB2[1],GRN);await write(343,548,"B'",{size:34,c:GRN});await stroke(linePts(xA[0],xA[1],xB2[0],xB2[1]),{c:GRN,w:3.4,ms:600});await write(235,592,'c = 4 cm',{size:32,c:GRN,bold:true});await strahl(xB2,-120,117.4,GRN);await stroke(linePts(xA[0],xA[1],xC2[0],xC2[1]),{c:GRN,w:3.4,ms:600});await write(236,398,"C'",{size:34,c:GRN});await note(3)},
async function(){await write(372,380,'gleiche Winkel,',{size:32,c:GR,bold:true});await write(372,418,'verschieden groß!',{size:32,c:GR,bold:true});await note(4);await wait(300);await merke('Merke: Winkel allein reichen','nicht – es braucht eine Seite.')}
];
SCN={
ssw:{pre:'e',title:'Ein Dreieck konstruieren mit SsW',label:'Teil 1 · SsW',notes:eN,ys:ysOf(eN),steps:eS,red:false,nextLabel:'Weiter: WWW',after:'www',aria:'Animierte Konstruktion eines Dreiecks aus zwei Seiten und dem Winkel gegenüber der längeren Seite'},
www:{pre:'x',title:'Drei Winkel – reicht das? (WWW)',label:'Teil 2 · WWW',notes:xN,ys:ysOf(xN),steps:xS,red:false,nextLabel:'Von vorn',after:null,aria:'Animierte Erklärung: drei Winkel bestimmen kein Dreieck eindeutig'}
};
var SCN_ORDER=['ssw','www'];
