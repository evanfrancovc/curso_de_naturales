// Dibujos con puntos numerados: uno por nivel. Cada forma es [etiqueta, atributos].
// Puntos: [nombre, x, y, explicación]. El orden de los puntos es su número en la hoja impresa.
const circulo=(cx,cy,r,fill,mas)=>["circle",Object.assign({cx,cy,r,fill},mas)];
const camino=(d,fill,mas)=>["path",Object.assign({d,fill},mas)];
const caja=(x,y,width,height,fill,mas)=>["rect",Object.assign({x,y,width,height,fill},mas)];
const LINEA={stroke:"#4b4668","stroke-width":2};
// La Luna: mitad de luz (hacia el Sol, a la izquierda) y mitad oscura.
const luna=(x,y)=>[circulo(x,y,24,"#5a5670",LINEA),camino(`M${x},${y-24}A24,24 0 0 0 ${x},${y+24}Z`,"#fff6cf")];
const DIBUJOS=[
{id:"dpisos",t:"Los pisos ecológicos",nota:"Dibujo simplificado y sin escala. Las alturas son aproximadas.",alto:400,formas:[
 caja(0,0,700,400,"#dcefff"),
 camino("M0,400V215L60,120L95,165L125,205H255L320,90L375,165L440,235L520,300L590,335L700,345V400Z","#c9a36b",LINEA),
 camino("M60,120L38,155L52,150L62,160L74,148L82,150Z","#fff",LINEA),
 camino("M320,90L288,147L304,138L320,152L336,138L355,138Z","#fff",LINEA),
 camino("M125,205H255V222H125Z","#e6cf7a"),
 camino("M378,169L440,235L478,266L470,285L432,252L368,185Z","#4f9d5b"),
 camino("M478,266L520,300L560,320L556,338L515,320L470,285Z","#a9cf6f"),
 camino("M560,320L590,335L700,345V400H560Z","#3f8f6b"),
 camino("M600,362Q630,352 655,364T700,364V376Q680,378 655,374T600,372Z","#5aa9e6")],
 puntos:[
 ["Nevados",320,66,"Más de unos 5.000 metros. Hay nieve y hielo, y casi no crecen plantas. Ejemplos: Sajama e Illimani."],
 ["Altiplano y puna",190,178,"Entre unos 3.500 y 5.000 metros. Frío y seco. Hay paja brava, quinua, papa, llamas y vicuñas."],
 ["Yungas",430,196,"Entre unos 1.000 y 3.000 metros. Laderas húmedas con neblina. Hay café, cítricos y el oso jucumari."],
 ["Valles",535,284,"Entre unos 1.500 y 3.000 metros. Clima templado. Hay maíz, trigo, duraznos y uvas."],
 ["Llanos",640,318,"Menos de unos 500 metros. Calor, ríos grandes, selvas y sabanas. Viven el jaguar y el bufeo."]]},
{id:"datmosfera",t:"Las capas de la atmósfera",nota:"Dibujo sin escala. Las alturas son aproximadas y cambian según el lugar y la época.",alto:500,formas:[
 caja(0,0,700,100,"#17153a"),caja(0,100,700,100,"#2b2f6e"),caja(0,200,700,90,"#4663ad"),caja(0,290,700,90,"#7fb2e5"),caja(0,380,700,120,"#c8e7fb"),
 camino("M0,500V478Q350,440 700,478V500Z","#6fae63",LINEA),
 ...[[60,30],[150,70],[290,25],[430,60],[540,28],[650,75],[90,125],[600,130]].map(([x,y])=>circulo(x,y,2.5,"#fff")),
 // satélite
 caja(498,42,24,18,"#e8e6f5"),caja(462,46,32,10,"#8aa2e8"),caja(526,46,32,10,"#8aa2e8"),
 // aurora
 camino("M400,180Q430,120 470,160T540,140T610,165L605,185Q560,160 530,170T460,182T400,195Z","#6ee7a8",{opacity:.8}),
 // meteoro
 camino("M560,215L470,262L482,270Z","#ffd27a"),circulo(476,266,8,"#ff8f4d"),
 // capa de ozono y globo
 caja(0,325,700,10,"#fff",{opacity:.45}),circulo(520,325,20,"#f4f2ff",LINEA),caja(514,352,12,9,"#8a6b43"),
 // nubes y lluvia
 ...[[470,415,20],[495,405,26],[525,415,20]].map(([x,y,r])=>circulo(x,y,r,"#fff")),...[470,490,510,530].map(x=>caja(x,438,3,12,"#3f7fc4"))],
 puntos:[
 ["Troposfera",180,425,"Desde el suelo hasta unos 12 km. Aquí vivimos, y aquí ocurren las nubes y la lluvia."],
 ["Estratosfera",180,330,"Hasta unos 50 km. Tiene la capa de ozono, que filtra buena parte de los rayos ultravioleta."],
 ["Mesosfera",180,245,"Hasta unos 85 km. Aquí se queman la mayoría de los meteoros, las \"estrellas fugaces\"."],
 ["Termosfera",180,150,"Hasta unos 600 km. Aquí brillan las auroras y viaja la Estación Espacial Internacional."],
 ["Exosfera",180,50,"La capa más lejana. Los gases son poquísimos y se pierden en el espacio. Hay satélites."]]},
{id:"dcelula",t:"La célula vegetal",nota:"Dibujo simplificado: los colores y tamaños no son reales.",alto:440,formas:[
 caja(30,20,640,400,"#8fbf6a",Object.assign({rx:40},LINEA)),
 caja(48,38,604,364,"#f3c98b",Object.assign({rx:30},LINEA)),
 caja(56,46,588,348,"#eaf6d6",{rx:26}),
 camino("M270,90Q440,60 480,150T440,330Q330,370 270,290T270,90Z","#b9def5",LINEA),
 circulo(160,150,64,"#d9b8ee",LINEA),circulo(175,160,20,"#9a6cc0"),
 ...[[560,120],[570,310]].flatMap(([x,y])=>[["ellipse",Object.assign({cx:x,cy:y,rx:56,ry:30,fill:"#4fa35a"},LINEA)],...[-26,0,26].map(d=>caja(x+d-8,y-12,16,24,"#2f7a3d",{rx:5}))]),
 ["ellipse",Object.assign({cx:160,cy:310,rx:62,ry:30,fill:"#f08d6b"},LINEA)],camino("M112,310L128,292L144,328L160,292L176,328L192,292L208,310","none",{stroke:"#8f3f25","stroke-width":4}),
 ...[[95,240],[112,250],[240,245],[235,265],[530,205],[548,215],[600,215],[250,370]].map(([x,y])=>circulo(x,y,5,"#4b4668"))],
 puntos:[
 ["Pared celular",350,29,"Capa rígida de afuera. Da firmeza. La célula animal no la tiene."],
 ["Membrana",350,394,"Rodea a la célula y controla lo que entra y sale. Aquí está pegada a la pared."],
 ["Núcleo",135,115,"Guarda el ADN, con las instrucciones de la célula."],
 ["Vacuola",375,210,"Bolsa grande que guarda agua y otras sustancias. Cuando se vacía, la planta se marchita."],
 ["Cloroplasto",560,78,"Hace la fotosíntesis. Contiene clorofila, que es verde."],
 ["Mitocondria",160,358,"Libera la energía de los alimentos. Está en células vegetales y animales."],
 ["Ribosomas",575,215,"Puntos diminutos que fabrican proteínas."]]},
{id:"dluna",t:"Las fases de la Luna",nota:"Dibujo sin escala, visto desde arriba del polo norte. La mitad iluminada siempre mira al Sol.",alto:460,formas:[
 caja(0,0,700,460,"#17153a"),
 circulo(-10,230,110,"#ffc93d"),
 ...[90,230,370].map(y=>camino(`M130,${y-3}H185V${y-9}L200,${y}L185,${y+9}V${y+3}H130Z`,"#ffe08a")),
 circulo(450,230,150,"none",{stroke:"#8f8bb8","stroke-width":2,"stroke-dasharray":"8 8"}),
 circulo(450,230,46,"#1c3d6e",LINEA),camino("M450,184A46,46 0 0 0 450,276Z","#5aa9e6"),
 ...luna(300,230),...luna(450,380),...luna(600,230),...luna(450,80)],
 puntos:[
 ["Sol",50,230,"Ilumina siempre la mitad de la Tierra y la mitad de la Luna."],
 ["Luna nueva",300,280,"La Luna está entre el Sol y la Tierra. Casi no la vemos. Aquí puede haber un eclipse solar."],
 ["Cuarto creciente",505,400,"Una semana después de la luna nueva. Vemos iluminada la mitad de su cara."],
 ["Luna llena",600,280,"La Tierra está entre el Sol y la Luna. Vemos toda su cara iluminada. Aquí puede haber un eclipse lunar."],
 ["Cuarto menguante",505,60,"Una semana después de la luna llena. Otra vez vemos la mitad: la otra."],
 ["Tierra",450,230,"En el lado que mira al Sol es de día. En el otro es de noche."]]}
];
