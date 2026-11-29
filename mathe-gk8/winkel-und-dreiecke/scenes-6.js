/* Thema 6: Dreiecke konstruieren mit SWS und WSW */
var sA=[205,500],sB=[421,500],sC=[297.6,389.7];
var sN=[["1. Gegeben aufschreiben, dazu","eine Planfigur skizzieren."],["2. Zeichne die Seite c = 6 cm.","Beschrifte A und B."],["3. Geodreieck an A: trage 50°","ab, zeichne den Schenkel."],["4. Miss auf dem Schenkel","b = 4 cm ab. Das ist C."],["5. Verbinde B mit C.","Fertig!"]];
var sS=[
async function(){await gegeben('gegeben: c = 6 cm, α = 50°, b = 4 cm');await planfigur(['b','c'],['alpha']);await note(0)},
async function(){await eckenAB(sA,sB);await write(270,548,'c = 6 cm',{size:32,c:RED,bold:true});await note(1)},
async function(){await geoAn(sA,125,'r',50);await strahl(sA,-50,235,BLUE);await geoWeg();await arcAt(sA,48,-50,0,RED,2.6);await greekAt(sA,72,-25,'α',RED,34);await note(2)},
async function(){await cross(sC[0],sC[1],GR);await write(sC[0]-10,sC[1]-18,'C',{size:36});await write(105,440,'b = 4 cm',{size:30,c:RED,bold:true});await note(3)},
async function(){await line2(sB,sC,BLUE);await write(384,436,'a',{size:32});await note(4);await wait(300);await merke('Merke: SWS – zwei Seiten und','der Winkel dazwischen.')}
];
var wA=[205,500],wB=[421,500],wC=[332.9,347.5];
var wN=[["1. Gegeben aufschreiben, dazu","eine Planfigur skizzieren."],["2. Zeichne die Seite c = 6 cm.","Beschrifte A und B."],["3. Geodreieck an A: trage 50°","ab, zeichne den Schenkel."],["4. Geodreieck an B: trage 60°","ab, zeichne den Schenkel."],["5. Die Schenkel treffen sich","in C. Fertig!"]];
var wS=[
async function(){await gegeben('gegeben: c = 6 cm, α = 50°, β = 60°');await planfigur(['c'],['alpha','beta']);await note(0)},
async function(){await eckenAB(wA,wB);await write(270,548,'c = 6 cm',{size:32,c:RED,bold:true});await note(1)},
async function(){await geoAn(wA,125,'r',50);await strahl(wA,-50,250,BLUE);await geoWeg();await arcAt(wA,48,-50,0,RED,2.6);await greekAt(wA,72,-25,'α',RED,34);await note(2)},
async function(){await geoAn(wB,125,'l',60);await strahl(wB,-120,215,BLUE);await geoWeg();await arcAt(wB,48,-180,-120,RED,2.6);await greekAt(wB,74,-150,'β',RED,34);await note(3)},
async function(){await cross(wC[0],wC[1],GR);await write(wC[0]-8,wC[1]-20,'C',{size:36});await note(4);await wait(300);await merke('Merke: WSW – eine Seite und die','zwei Winkel daran.')}
];
SCN={
sws:{pre:'h',title:'Ein Dreieck konstruieren mit SWS',label:'Teil 1 · SWS',notes:sN,ys:ysOf(sN),steps:sS,red:false,nextLabel:'Weiter: WSW',after:'wsw',aria:'Animierte Konstruktion eines Dreiecks aus zwei Seiten und dem eingeschlossenen Winkel'},
wsw:{pre:'k',title:'Ein Dreieck konstruieren mit WSW',label:'Teil 2 · WSW',notes:wN,ys:ysOf(wN),steps:wS,red:false,nextLabel:'Von vorn',after:null,aria:'Animierte Konstruktion eines Dreiecks aus einer Seite und zwei Winkeln'}
};
var SCN_ORDER=['sws','wsw'];
