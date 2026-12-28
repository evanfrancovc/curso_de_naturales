// Arma los ejercicios con las lecciones, los dibujos y los juegos. No toca la pantalla.
const NIVELES=["5.º de primaria","6.º de primaria","1.º de secundaria","2.º de secundaria"];
// Cada pregunta lleva un nombre para el repaso: "suelo:3" es la cuarta pregunta de esa lección.
const PREGUNTAS=LECCIONES.map(n=>n.map(l=>l.q.map(([t,a,otras,exp],i)=>({k:`${l.id}:${i}`,t,a,otras,exp}))));
const REPASO=new Map(PREGUNTAS.flat(2).map(q=>[q.k,q]));

// Azar con semilla: el mismo número da siempre la misma hoja.
function azar(s){return()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function revolver(l,r){const a=l.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const preparar=(q,r)=>Object.assign({},q,{ops:revolver([q.a,...q.otras],r)});

function tandaTema(nivel,i,semilla){const r=azar(semilla);return revolver(PREGUNTAS[nivel][i],r).map(q=>preparar(q,r))}
function tandaRepaso(claves,semilla){const r=azar(semilla);return revolver(claves,r).map(k=>preparar(REPASO.get(k),r))}
// 10 preguntas de todo el curso, sin repetir. "vista" (opcional) dice cuáles ya salieron: las nuevas van primero.
function tandaMezclada(nivel,semilla,vista){
 const r=azar(semilla),l=revolver(PREGUNTAS[nivel].flat(),r);
 return(vista?[...l.filter(q=>!vista(q.k)),...l.filter(q=>vista(q.k))]:l).slice(0,10).map(q=>preparar(q,r));
}
// 4 listas por ronda. Los pasos salen siempre en un orden distinto del correcto.
function tandaOrdenar(nivel,semilla){
 const r=azar(semilla);
 return revolver(ORDENAR[nivel],r).slice(0,4).map(([t,pasos,exp])=>{let m;do m=revolver(pasos,r);while(m.join()===pasos.join());return{t,pasos,mezcla:m,exp}});
}
