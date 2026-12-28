// Dibujos con puntos numerados: dos por nivel. Cada forma es [etiqueta, atributos].
// Puntos: [nombre, x, y, explicación]. El orden de los puntos es su número en la hoja impresa.
const circulo=(cx,cy,r,fill,mas)=>["circle",Object.assign({cx,cy,r,fill},mas)];
const camino=(d,fill,mas)=>["path",Object.assign({d,fill},mas)];
const caja=(x,y,width,height,fill,mas)=>["rect",Object.assign({x,y,width,height,fill},mas)];
const LINEA={stroke:"#4b4668","stroke-width":2};
// La Luna: mitad de luz (hacia el Sol, a la izquierda) y mitad oscura.
const luna=(x,y)=>[circulo(x,y,24,"#5a5670",LINEA),camino(`M${x},${y-24}A24,24 0 0 0 ${x},${y+24}Z`,"#fff6cf")];
const DIBUJOS=[
[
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
{id:"dagua",t:"El ciclo del agua",nota:"Dibujo simplificado y sin escala.",alto:420,formas:[
 caja(0,0,700,420,"#dcefff"),circulo(640,60,38,"#ffc93d"),
 camino("M0,420V230L70,140L120,190L170,120L260,240L400,300H700V420Z","#9cc27a",LINEA),
 camino("M170,120L148,148L160,143L172,154L184,142L196,155Z","#fff",LINEA),
 camino("M0,420V350Q180,350 420,372L460,420Z","#c9a36b"),
 camino("M400,300Q430,322 470,322H700V420H440Q400,350 400,300Z","#4b97d6",LINEA),
 camino("M184,150Q215,215 260,240T410,310L402,322Q300,275 246,250T176,152Z","#4b97d6"),
 ...[[190,60,26],[222,46,32],[258,60,26]].map(([x,y,r])=>circulo(x,y,r,"#b9c4d6")),
 ...[180,205,230,255].map(x=>camino(`M${x},92L${x-6},112`,"none",{stroke:"#3f7fc4","stroke-width":4,"stroke-linecap":"round"})),
 ...[500,560,620].map(x=>camino(`M${x},300q-12,-18 0,-36t0,-36t0,-36`,"none",{stroke:"#7d8fb0","stroke-width":4,"stroke-linecap":"round"})),
 ...[70,120].map(x=>camino(`M${x},285V325M${x-8},316L${x},328L${x+8},316`,"none",{stroke:"#2f5f94","stroke-width":4}))],
 puntos:[
 ["Evaporación",530,205,"El calor del Sol convierte el agua líquida en vapor, que sube al aire."],
 ["Condensación",222,28,"El vapor se enfría en lo alto y forma gotitas: así nacen las nubes."],
 ["Precipitación",285,104,"El agua cae de las nubes como lluvia, nieve o granizo."],
 ["Escorrentía",318,246,"El agua corre por el terreno y los ríos hasta un lago o el mar."],
 ["Infiltración",95,262,"Una parte del agua entra en el suelo."],
 ["Agua subterránea",200,385,"Agua guardada bajo tierra. Alimenta pozos y manantiales."]]}
],
[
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
{id:"dflor",t:"Las partes de la flor",nota:"Dibujo simplificado de una flor cortada por la mitad.",alto:460,formas:[
 caja(0,0,700,460,"#eef8e6"),
 caja(340,330,20,130,"#5b9a4a",LINEA),
 camino("M330,320Q150,330 110,150Q230,130 330,290Z","#f3a6c4",LINEA),
 camino("M370,320Q550,330 590,150Q470,130 370,290Z","#f3a6c4",LINEA),
 camino("M325,325Q240,345 215,300Q280,285 335,312Z","#6fae5b",LINEA),
 camino("M375,325Q460,345 485,300Q420,285 365,312Z","#6fae5b",LINEA),
 ["ellipse",Object.assign({cx:350,cy:300,rx:42,ry:44,fill:"#a9d18a"},LINEA)],
 caja(342,140,16,120,"#a9d18a",LINEA),["ellipse",Object.assign({cx:350,cy:134,rx:24,ry:12,fill:"#d8c25a"},LINEA)],
 ...[[335,300],[365,300],[350,322]].map(([x,y])=>circulo(x,y,9,"#fff",LINEA)),
 ...[[318,285,265,165],[382,285,435,165]].flatMap(([a,b,c,d])=>[camino(`M${a},${b}Q${c},${(b+d)/2} ${c},${d}`,"none",{stroke:"#c9a227","stroke-width":6}),["ellipse",Object.assign({cx:c,cy:d,rx:13,ry:22,fill:"#f2c230"},LINEA)]])],
 puntos:[
 ["Pétalo",165,205,"Con su color y su olor atrae a insectos y aves."],
 ["Sépalo",240,325,"Hojita verde que protege la flor cuando es un capullo."],
 ["Estambre",472,170,"Parte masculina: produce el polen."],
 ["Estigma",350,100,"Punta pegajosa del pistilo, donde cae el polen."],
 ["Ovario",410,300,"Base del pistilo. Guarda los óvulos y después se vuelve fruto."],
 ["Óvulo",350,352,"Cuando se une con el polen, se convierte en semilla."],
 ["Tallo",350,415,"Sostiene la flor y lleva agua y nutrientes."]]}
],
[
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
{id:"dtierra",t:"La Tierra por dentro",nota:"Dibujo sin escala: la corteza real es mucho más delgada. Las profundidades son aproximadas.",alto:440,formas:[
 caja(0,0,700,440,"#17153a"),
 circulo(350,220,200,"#8a5a34",LINEA),circulo(350,220,186,"#d9572f"),circulo(350,220,116,"#f29a2e",LINEA),circulo(350,220,58,"#ffe27a",LINEA),
 camino("M350,20A200,200 0 0 0 350,420V220Z","#3b83c0",LINEA),
 camino("M285,70Q230,80 205,120Q235,150 262,138Q300,120 285,70Z","#6fae5b"),camino("M235,190Q200,215 220,270Q250,330 270,300Q300,250 280,210Q262,185 235,190Z","#6fae5b")],
 puntos:[
 ["Corteza",535,140,"Capa de afuera, delgada y rocosa. Mide entre unos 5 km bajo el mar y 70 km bajo las montañas altas."],
 ["Manto",488,275,"La capa más gruesa: llega hasta unos 2.900 km de profundidad. Es roca muy caliente que se mueve despacísimo."],
 ["Núcleo externo",428,178,"Hierro y níquel líquidos. Su movimiento crea el campo magnético de la Tierra."],
 ["Núcleo interno",380,228,"Bola sólida de hierro y níquel. Es muy caliente, pero la presión la mantiene sólida."]]}
],
[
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
 ["Tierra",450,230,"En el lado que mira al Sol es de día. En el otro es de noche."]]},
{id:"dojo",t:"El ojo por dentro",nota:"Dibujo simplificado de un ojo cortado y visto de lado. La luz entra por la izquierda.",alto:420,formas:[
 caja(0,0,700,420,"#fdf3ea"),
 camino("M505,235L700,285V335L490,285Z","#e8c25a",LINEA),
 circulo(370,210,165,"#fff",LINEA),circulo(370,210,150,"#e58a6b"),circulo(370,210,140,"#eaf4fb"),
 camino("M232,120Q150,210 232,300Q215,210 232,120Z","#cfe8f7",LINEA),
 camino("M236,130Q222,155 222,178L240,180Q246,150 250,128Z","#6a8f4e",LINEA),camino("M236,290Q222,265 222,242L240,240Q246,270 250,292Z","#6a8f4e",LINEA),
 ["ellipse",Object.assign({cx:268,cy:210,rx:20,ry:52,fill:"#bfe0f2"},LINEA)],
 ...[190,210,230].map(y=>camino(`M20,${y}H215`,"none",{stroke:"#f0b429","stroke-width":4})),
 camino("M288,190L508,218M288,230L508,218","none",{stroke:"#f0b429","stroke-width":3,"stroke-dasharray":"8 6"})],
 puntos:[
 ["Córnea",194,256,"Capa transparente de adelante. Protege el ojo y empieza a enfocar la luz."],
 ["Iris",250,100,"Parte de color. Abre o cierra la pupila según la cantidad de luz."],
 ["Pupila",228,210,"Abertura por donde entra la luz. Se achica cuando hay mucha."],
 ["Cristalino",284,264,"Lente que cambia de forma para enfocar de cerca o de lejos."],
 ["Retina",505,125,"Capa del fondo. Convierte la luz en señales nerviosas."],
 ["Nervio óptico",612,288,"Lleva las señales de la retina al cerebro."]]}
]
];
// Dibujos que solo acompañan una lección (material.js): no tienen juego ni guardan avance.
const flecha=(x1,y1,x2,y2,color="#4b4668")=>{const a=Math.atan2(y2-y1,x2-x1),q=(d)=>`${(x2-16*Math.cos(a+d)).toFixed(1)},${(y2-16*Math.sin(a+d)).toFixed(1)}`;
 return[camino(`M${x1},${y1}L${x2},${y2}`,"none",{stroke:color,"stroke-width":5}),camino(`M${x2},${y2}L${q(.5)}L${q(-.5)}Z`,color,{stroke:color,"stroke-width":3})]};
const ILUSTRACIONES={
irespirar:{t:"Dos vueltas de la sangre",nota:"Esquema visto de frente: la derecha del cuerpo queda a tu izquierda. Rojo: sangre con mucho oxígeno. Morado: con poco. En el cuerpo toda la sangre es roja.",alto:460,formas:[
 caja(0,0,700,460,"#fdf3ea"),
 camino("M340,20H360V80H340Z","#cfe0ee",LINEA),
 camino("M340,75C250,60 190,110 195,170C230,190 310,180 335,150Z","#f4b6b0",LINEA),
 camino("M360,75C450,60 510,110 505,170C470,190 390,180 365,150Z","#f4b6b0",LINEA),
 camino("M350,215C300,180 265,215 275,260C285,300 330,315 350,330Z","#9a7bc0",LINEA),
 camino("M350,215C400,180 435,215 425,260C415,300 370,315 350,330Z","#e0564f",LINEA),
 caja(220,385,260,50,"#e9d2b4",LINEA),
 camino("M285,225C230,215 215,200 225,178","none",{stroke:"#9a7bc0","stroke-width":12}),
 camino("M475,178C485,200 470,215 415,225","none",{stroke:"#e0564f","stroke-width":12}),
 camino("M425,260C560,270 560,410 480,410","none",{stroke:"#e0564f","stroke-width":12}),
 camino("M220,410C140,410 140,270 275,260","none",{stroke:"#9a7bc0","stroke-width":12}),
 camino("M497,410L522,396V424Z","#e0564f"),camino("M264,261L240,248V276Z","#9a7bc0"),camino("M225,172L211,196H239Z","#9a7bc0"),camino("M411,226L434,209L438,236Z","#e0564f")],
 puntos:[["Tráquea",350,48,"Por aquí entra y sale el aire."],["Pulmones",250,115,"La sangre recibe oxígeno y deja el dióxido de carbono."],["Lado derecho del corazón",316,250,"Envía a los pulmones la sangre con poco oxígeno."],["Lado izquierdo del corazón",384,250,"Empuja a todo el cuerpo la sangre con oxígeno."],["Arteria que va al cuerpo",538,330,"Lleva oxígeno y nutrientes."],["Órganos y músculos",350,410,"Usan el oxígeno y devuelven dióxido de carbono."],["Vena que vuelve",162,330,"Trae la sangre de regreso al corazón."]]},
idigestion:{t:"El camino de la comida",nota:"Dibujo simplificado y sin escala, visto de frente. El hígado y el páncreas ayudan, pero la comida no pasa por ellos.",alto:560,formas:[
 caja(0,0,700,560,"#fdf3ea"),
 camino("M300,20C250,20 240,70 262,100C275,122 300,128 320,125V150C220,160 190,210 185,300V540H515V300C510,210 480,160 380,150V120C410,100 415,20 300,20Z","#f8dcc4",LINEA),
 camino("M262,78C285,70 310,72 330,82L330,96C305,92 285,92 265,92Z","#c9504a",LINEA),
 camino("M330,86C348,92 350,110 350,130V225","none",{stroke:"#d98a7a","stroke-width":14}),
 camino("M344,222C400,200 445,225 435,275C425,320 370,320 340,300L330,285C355,285 368,262 344,222Z","#e58a6b",LINEA),
 camino("M215,235C260,205 325,215 338,240C330,270 250,290 215,285Z","#9b5a3c",LINEA),
 camino("M330,312C360,305 400,320 425,312L428,326C400,338 355,330 330,326Z","#e8c25a",LINEA),
 camino("M240,500V360H460V500H372V530","none",{stroke:"#c98f86","stroke-width":32,"stroke-linejoin":"round"}),
 camino("M332,300C300,330 280,385 330,390H400C430,392 430,415 400,417H305C270,418 270,443 305,444H395C425,446 425,470 395,472H275C262,474 258,482 250,490","none",{stroke:"#e8a79c","stroke-width":17,"stroke-linejoin":"round"})],
 puntos:[["Boca",285,83,"Los dientes trituran y la saliva empieza la digestión."],["Esófago",350,170,"Empuja la comida hacia el estómago."],["Estómago",405,255,"Mezcla y ataca con jugos ácidos."],["Hígado",255,252,"Fabrica la bilis, que ayuda con las grasas."],["Páncreas",400,322,"Envía jugos al intestino delgado."],["Intestino delgado",350,431,"Aquí los nutrientes pasan a la sangre."],["Intestino grueso",240,410,"Recupera agua y forma las heces."],["Ano",372,535,"Por aquí sale lo que no se digirió."]]},
icadena:{t:"La pirámide de la energía",nota:"Los números son un ejemplo con la regla aproximada del 10 %.",alto:430,formas:[
 caja(0,0,700,430,"#eef8e6"),
 camino("M60,400L130,310H570L640,400Z","#7fb65f",LINEA),camino("M138,300L208,210H492L562,300Z","#e6cf7a",LINEA),
 camino("M216,200L286,110H414L484,200Z","#eda75e",LINEA),camino("M294,100L350,25L406,100Z","#d9695a",LINEA)],
 puntos:[["Pasto: productor",350,355,"Guarda 10.000 unidades de energía del Sol."],["Vizcacha: consumidor primario",350,255,"Le llegan unas 1.000."],["Zorro: consumidor secundario",350,155,"Le llegan unas 100."],["Puma: consumidor terciario",350,76,"Le llegan unas 10. Los hongos y las bacterias aprovechan los restos de todos los niveles."]]},
icuenca:{t:"Las partes de una cuenca",nota:"Dibujo simplificado y sin escala.",alto:420,formas:[
 caja(0,0,700,420,"#dcefff"),
 camino("M0,250L110,70L190,150L300,40L420,160L560,60L700,240V420H0Z","#b99a72",LINEA),
 camino("M0,300C150,240 520,230 700,290V420H0Z","#9cc27a",LINEA),
 camino("M300,40L272,72L290,68L302,80L316,66L334,74Z","#fff",LINEA),camino("M110,70L90,103L108,98L122,108L138,98Z","#fff",LINEA),camino("M560,60L532,82L552,82L564,96L578,84L590,88Z","#fff",LINEA),
 camino("M302,82C290,150 330,190 340,250","none",{stroke:"#4c97d6","stroke-width":9}),
 camino("M130,115C170,190 260,230 340,262","none",{stroke:"#4c97d6","stroke-width":7}),
 camino("M556,95C520,180 420,230 345,275","none",{stroke:"#4c97d6","stroke-width":7}),
 camino("M340,248C345,300 300,330 330,372","none",{stroke:"#4c97d6","stroke-width":18}),
 ["ellipse",Object.assign({cx:335,cy:392,rx:170,ry:24,fill:"#4c97d6"},LINEA)],
 caja(440,300,34,26,"#fff",LINEA),camino("M434,300L457,280L480,300Z","#d9695a",LINEA),caja(492,312,34,26,"#fff",LINEA),camino("M486,312L509,292L532,312Z","#d9695a",LINEA)],
 puntos:[["Divisoria",420,140,"Línea de cumbres. Del otro lado, el agua va a otra cuenca."],["Naciente",300,110,"Donde empieza el río: nevados, bofedales y vertientes."],["Afluente",205,203,"Río que se une a otro más grande."],["Río principal",322,322,"Junta el agua de toda la cuenca."],["Zona donde vive la gente",555,335,"Usa el agua. Si la ensucia, afecta a los de más abajo."],["Desembocadura",335,392,"El río llega a otro río, a un lago o al mar."]]},
imicroscopio:{t:"El microscopio compuesto",nota:"Dibujo simplificado. Cada modelo puede tener las piezas en otro lugar.",alto:500,formas:[
 caja(0,0,700,500,"#eef4fb"),
 camino("M200,440H500V475H200Z","#5c6480",LINEA),
 camino("M430,440C520,360 520,190 410,130L390,165C460,215 460,340 385,440Z","#7d86a5",LINEA),
 camino("M285,55L345,30L410,175L350,200Z","#8f99bb",LINEA),camino("M272,38L330,14L345,45L287,70Z","#39405a",LINEA),
 camino("M335,195L425,160L435,185L345,220Z","#39405a",LINEA),
 camino("M345,220L372,210L385,262L365,268Z","#c9a24b",LINEA),camino("M395,200L420,190L440,228L420,238Z","#c9a24b",LINEA),
 caja(250,290,210,16,"#39405a",LINEA),caja(310,282,110,7,"#bfe0f2",LINEA),
 circulo(480,300,24,"#39405a",LINEA),circulo(480,300,11,"#7d86a5",LINEA),
 camino("M340,400H400L390,430H350Z","#ffe08a",LINEA),camino("M352,395L362,315H378L388,395Z","#fff3c4")],
 puntos:[["Ocular",308,42,"Lente donde pones el ojo. Suele aumentar 10 veces."],["Objetivos",375,245,"Lentes de distinto aumento. Se cambian girando el revólver."],["Muestra",330,284,"Va sobre un portaobjetos, muy fina."],["Platina",270,310,"Mesita que sostiene la muestra."],["Tornillos de enfoque",480,300,"El grande acerca; el pequeño afina."],["Luz",370,415,"Atraviesa la muestra desde abajo."],["Brazo",462,215,"Se agarra de aquí para llevarlo, con la otra mano en la base."]]},
ieclipses:{t:"Los dos eclipses",nota:"Sin escala: el Sol real es muchísimo más grande y está mucho más lejos. Arriba, eclipse solar. Abajo, eclipse lunar.",alto:460,formas:[
 caja(0,0,700,460,"#17143a"),
 camino("M0,228H700V232H0Z","#5a5670"),
 circulo(70,115,60,"#ffc93d"),circulo(70,345,60,"#ffc93d"),
 camino("M400,93L560,110V120L400,137Z","#000",{opacity:.75}),
 circulo(400,115,22,"#b9b6c8",LINEA),circulo(590,115,48,"#3f86c6",LINEA),camino("M565,90Q585,75 600,95T580,120Z","#6fae5c"),
 camino("M360,297L650,322V368L360,393Z","#000",{opacity:.75}),
 circulo(360,345,48,"#3f86c6",LINEA),camino("M340,320Q362,308 375,328T352,352Z","#6fae5c"),circulo(590,345,20,"#b5523c",LINEA)],
 puntos:[["Sol",70,115,"Da la luz en los dos casos."],["Luna, en eclipse solar",400,62,"Está en medio y tapa el Sol. Es luna nueva."],["Tierra, en eclipse solar",650,60,"Solo una zona pequeña queda en la sombra: allí se ve el eclipse."],["Tierra, en eclipse lunar",360,270,"Está en medio y su sombra alcanza a la Luna."],["Luna, en eclipse lunar",590,398,"Entra en la sombra y se ve rojiza. Es luna llena. Lo ve toda la mitad de la Tierra que está de noche."]]},
ibrazo:{t:"Doblar el brazo",nota:"Dibujo simplificado. Al estirar el brazo ocurre lo contrario.",alto:430,formas:[
 caja(0,0,700,430,"#fdf3ea"),
 camino("M80,150C200,90 340,110 440,170L560,30L625,85L500,270C470,320 420,320 380,300C260,285 180,270 80,270Z","#f8dcc4",LINEA),
 camino("M95,195C180,190 300,205 420,225","none",{stroke:"#4b4668","stroke-width":32,"stroke-linecap":"round"}),camino("M95,195C180,190 300,205 420,225","none",{stroke:"#f7f3e3","stroke-width":28,"stroke-linecap":"round"}),
 camino("M440,228L575,75","none",{stroke:"#4b4668","stroke-width":22,"stroke-linecap":"round"}),camino("M440,228L575,75","none",{stroke:"#f7f3e3","stroke-width":18,"stroke-linecap":"round"}),camino("M462,240L595,92","none",{stroke:"#4b4668","stroke-width":18,"stroke-linecap":"round"}),camino("M462,240L595,92","none",{stroke:"#e9e2c8","stroke-width":14,"stroke-linecap":"round"}),
 camino("M120,178C200,95 330,105 420,196L466,192L425,205C330,175 220,185 120,178Z","#d9695a",LINEA),
 camino("M120,218C200,240 320,262 440,262L425,250C320,240 220,212 120,218Z","#e9a39a",LINEA)],
 puntos:[["Bíceps",280,140,"Se contrae: se acorta, se engrosa y tira del antebrazo."],["Tríceps",270,250,"Se relaja y se alarga."],["Húmero",150,197,"Hueso del brazo."],["Tendón",445,170,"Une el músculo con el hueso."],["Codo",450,262,"Articulación: permite doblar."],["Radio y cúbito",560,110,"Los dos huesos del antebrazo."]]},
iinvernadero:{t:"El efecto invernadero",nota:"Dibujo simplificado y sin escala.",alto:430,formas:[
 caja(0,0,700,430,"#dcefff"),caja(0,0,700,70,"#17143a"),
 caja(0,120,700,60,"#f4c9a0",{opacity:.8}),
 circulo(70,55,42,"#ffc93d"),camino("M0,360Q350,300 700,360V430H0Z","#7fb65f",LINEA),
 caja(560,300,60,48,"#8f8aa3",LINEA),caja(600,255,16,50,"#8f8aa3",LINEA),circulo(618,235,16,"#b9b6c8"),circulo(636,212,20,"#b9b6c8"),
 ...flecha(105,90,230,318,"#e6a700"),...flecha(300,318,340,40,"#d9534f"),...flecha(400,318,430,185,"#d9534f"),...flecha(445,185,490,318,"#d9534f")],
 puntos:[["Luz del Sol",165,200,"Atraviesa el aire y calienta el suelo."],["Calor que sale",322,250,"Una parte del calor del suelo vuelve al espacio."],["Gases de efecto invernadero",620,150,"Vapor de agua, dióxido de carbono y metano. Atrapan parte del calor."],["Calor que regresa",475,250,"Los gases lo devuelven hacia el suelo."],["Humo de combustibles",560,235,"Agrega gases y el abrigo se engrosa."]]}
};
