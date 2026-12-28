// Ordenar: [pregunta, pasos en el orden correcto, explicación]. Un arreglo por nivel.
const ORDENAR=[
[
 ["Ordena el viaje de la comida",["Boca","Esófago","Estómago","Intestino delgado","Intestino grueso"],"Los nutrientes pasan a la sangre sobre todo en el intestino delgado."],
 ["Ordena el camino del aire al entrar",["Nariz","Faringe","Laringe","Tráquea","Bronquios","Alvéolos"],"En los alvéolos el oxígeno pasa a la sangre."],
 ["Ordena el ciclo del agua, desde el mar",["Evaporación","Condensación","Precipitación","Infiltración"],"El Sol evapora, las nubes se condensan, la lluvia cae y el suelo la absorbe."],
 ["Ordena las fases de la Luna, desde la luna nueva",["Nueva","Cuarto creciente","Llena","Cuarto menguante"],"El ciclo completo dura unos 29 días y medio."],
 ["Ordena qué hacer si te quemas un poco",["Alejarte de lo caliente","Avisar a un adulto","Poner agua fresca 10 minutos","Cubrir con una tela limpia"],"No uses pasta dental, aceite ni hielo."],
 ["Ordena los pisos ecológicos del más alto al más bajo",["Nevados","Puna y Altiplano","Valles","Llanos"],"La temperatura suele subir al bajar."]
],
[
 ["Ordena del más simple al más complejo",["Célula","Tejido","Órgano","Sistema","Organismo"],"Cada nivel está formado por el anterior."],
 ["Ordena la cadena trófica",["Pasto","Vizcacha","Zorro","Hongos que descomponen"],"Productor, consumidores y, al final, descomponedores."],
 ["Ordena las capas de la atmósfera desde el suelo",["Troposfera","Estratosfera","Mesosfera","Termosfera","Exosfera"],"Vivimos en la troposfera."],
 ["Ordena los planetas desde el Sol",["Mercurio","Venus","Tierra","Marte","Júpiter","Saturno","Urano","Neptuno"],"Los cuatro primeros son rocosos y los otros cuatro, gigantes."],
 ["Ordena los pasos para potabilizar el agua",["Coagulación","Sedimentación","Filtración","Desinfección"],"El cloro va al final, cuando el agua ya está clara."],
 ["Ordena de la flor a la planta nueva",["Polinización","Fecundación","Formación del fruto y la semilla","Germinación"],"La semilla germina con agua, aire y buena temperatura."]
],
[
 ["Ordena del más pequeño al más grande",["Planeta Tierra","Sol","Sistema solar","Vía Láctea","Universo"],"Cada uno cabe dentro del siguiente, o es mucho más pequeño."],
 ["Ordena los pasos de una investigación",["Observar","Hacer una pregunta","Proponer una hipótesis","Experimentar","Sacar una conclusión"],"La conclusión suele traer preguntas nuevas."],
 ["Ordena los grupos del más grande al más pequeño",["Reino","Filo","Clase","Orden","Familia","Género","Especie"],"El nombre científico usa los dos últimos."],
 ["Ordena las capas de la Tierra desde afuera",["Corteza","Manto","Núcleo externo","Núcleo interno"],"El núcleo externo es líquido y el interno, sólido."],
 ["Ordena cómo usar el microscopio",["Poner la muestra en la platina","Elegir el objetivo de menor aumento","Enfocar con el tornillo grande","Afinar con el tornillo pequeño","Pasar a un objetivo mayor"],"Empezar con poco aumento permite encontrar la muestra."],
 ["Ordena cómo nace una roca sedimentaria",["La roca se rompe en granos","El río arrastra los granos","Los granos se depositan en capas","Las capas se compactan"],"Por eso en ella se encuentran fósiles."]
],
[
 ["Ordena el camino de la luz hasta que vemos",["Pupila","Cristalino","Retina","Nervio óptico","Cerebro"],"El ojo capta la luz y el cerebro la interpreta."],
 ["Ordena el camino del sonido",["Tímpano","Huesecillos","Cóclea","Nervio auditivo","Cerebro"],"La cóclea convierte la vibración en señal nerviosa."],
 ["Ordena de más a menos energía disponible",["Pasto","Vizcacha","Zorro","Puma"],"En cada paso solo pasa cerca del 10 %. El puma puede cazar zorros."],
 ["Ordena el camino de los nutrientes",["Digestión en el intestino","Paso a la sangre","Llegada a la célula","Respiración celular","Salida de desechos"],"Trabajan juntos los sistemas digestivo, circulatorio, respiratorio y excretor."],
 ["Ordena un acto reflejo",["Tocas algo caliente","La señal va a la médula espinal","La orden llega al músculo","Retiras la mano"],"La orden sale antes de que lo pienses."],
 ["Ordena cómo trabaja una vacuna",["Se aplica la vacuna","Las defensas la reconocen","Se fabrican anticuerpos","Quedan células de memoria"],"Si llega el microbio, la respuesta es más rápida."]
]
];
// Experimentos seguros para casa, siempre con un adulto. Uno por nivel.
const EXPERIMENTOS=[
{t:"El ciclo del agua en una bolsa",pregunta:"¿Qué pasará con el agua si la bolsa queda al sol?",
 materiales:["Una bolsa transparente con cierre","Medio vaso de agua","Cinta adhesiva","Una ventana con sol"],
 pasos:["Pon el agua en la bolsa y ciérrala bien.","Pégala en la ventana con la cinta.","Mírala por la mañana, al mediodía y por la tarde.","Dibuja dónde aparecen las gotas."],
 cuidado:"Pide ayuda para pegar la bolsa. No te subas a sillas ni te asomes por la ventana.",
 porque:"El sol evapora el agua. El vapor toca el plástico, se enfría y se condensa en gotas. Cuando pesan mucho, bajan: es una lluvia pequeña."},
{t:"La levadura infla un globo",pregunta:"¿En qué botella se inflará más el globo: con azúcar o sin azúcar?",
 materiales:["Dos botellas de plástico pequeñas","Dos globos","Dos cucharaditas de levadura seca","Una cucharada de azúcar","Agua tibia"],
 pasos:["Pon la misma cantidad de agua tibia y una cucharadita de levadura en cada botella.","Agrega el azúcar solo en una y escribe cuál es.","Pon un globo en la boca de cada botella.","Espera una hora y compara."],
 cuidado:"Un adulto prepara el agua: tibia, nunca hirviendo. No bebas la mezcla y no uses globos si alguien tiene alergia al látex.",
 porque:"La levadura está viva. Con azúcar tiene alimento y produce dióxido de carbono, que infla el globo. Es el mismo gas que hace crecer el pan."},
{t:"Las capas de un suelo",pregunta:"Si agitas tierra con agua, ¿qué bajará primero?",
 materiales:["Un frasco transparente de plástico con tapa","Tierra de un jardín o maceta","Agua","Una regla"],
 pasos:["Llena un tercio del frasco con tierra y agrega agua casi hasta arriba.","Tapa bien y agita un minuto.","Déjalo quieto y mira al minuto, a la hora y al día siguiente.","Mide cada capa con la regla y anótala."],
 cuidado:"Lávate las manos con jabón después de tocar la tierra. No la botes en el lavamanos.",
 porque:"Los granos grandes de arena caen primero, después el limo y al final la arcilla. Los restos de plantas flotan. Así sabes si tu suelo es más arenoso o más arcilloso."},
{t:"Las fases de la Luna en tu cuarto",pregunta:"¿Dónde debe estar la Luna para verla completa?",
 materiales:["Una lámpara o linterna: será el Sol","Una pelota clara: será la Luna","Un cuarto oscuro","Tu cabeza: será la Tierra"],
 pasos:["Pon la lámpara a la altura de tu cabeza, a dos metros.","Sostén la pelota con el brazo estirado, un poco más arriba de tu cabeza.","Gira despacio hacia la izquierda sin bajar la pelota y mira qué parte se ilumina.","Dibuja lo que ves en cuatro posiciones y ponles nombre."],
 cuidado:"No mires directamente la lámpara y no la toques: puede estar caliente. Quita del piso lo que te haga tropezar.",
 porque:"La lámpara siempre ilumina media pelota. Tú ves más o menos de esa mitad según dónde esté. Con la lámpara detrás de ti ves la luna llena."}
];
