# Curso de Ciencias Naturales: guía para agentes

Las reglas completas están en el `CLAUDE.md` del repositorio de la página principal (`<usuario>.github.io`, del mismo dueño que este). **Léelo antes de cambiar algo.** La hoja de ruta (`HOJA_DE_RUTA.md`) y el traspaso (`docs/TRASPASO.md`) están en ese mismo repositorio.

## Lo propio de este curso

- Contenido: `temas.js` (6 lecciones en primaria y 7 en secundaria, con 7 preguntas), `dibujos.js` (un dibujo con puntos por curso) y `juegos.js` (listas para ordenar y experimentos). `ejercicios.js` arma las rondas, `comun/v1/avance.js` de la página principal guarda el avance e `index.html` lo muestra e imprime.
- Los niveles van de 0 a 3: 5.º y 6.º de primaria, 1.º y 2.º de secundaria.
- En las preguntas, la correcta va primero y solo una opción puede ser válida.
- El repaso usa las 5 cajas de Inglés. El nombre de cada pregunta es su lección y su posición (`suelo:3`): agrega preguntas solo al final y no cambies el `id` de las lecciones ni de los dibujos, porque se mezclaría el avance.
- Cada lección, dibujo y experimento cabe en su hoja. Si alargas algo, revisa la impresión en carta y A4.
- Los temas de Física y Química (mezclas, tabla periódica, medidas, calor, energía eléctrica) van en sus propios cursos.
- Experimentos: solo con cosas de casa, sin fuego ni productos peligrosos, y siempre con un adulto.
- Pubertad, alimentación y salud: datos claros y con respeto, sin consejos médicos ni comentarios sobre el cuerpo de nadie. La sexualidad y la reproducción humana están solo en secundaria, con aprobación del 👨: lección escolar de ciencias y salud, sin dibujos explícitos.
- `lecturas.js` tiene lecturas opcionales de cultura general. Por decisión del 👨, la identidad de género está solo ahí: no la pongas en lecciones, preguntas, avance, hojas ni exámenes.
- Un cambio en `temas.js` puede cambiar las hojas ya impresas con el mismo número: avisa.
- El avance vive en `public.progress` con `course = "naturales"`, y en `localStorage` con el prefijo `naturales:`. Si agregas un dato, agrégalo también en `juntar` y `falta` de `comun/v1/avance.js`, y prueba los seis cursos que lo usan.
- Las preguntas son públicas: sirven para practicar, no para certificados.

## Lo mínimo, si no puedes abrir las reglas completas

- Habla en español sencillo. "👨" marca lo que decide el papá.
- Este repositorio es público: sin claves secretas, contraseñas, nombres, correos ni datos de usuarios.
- Pregunta antes de cambiar la base de datos, borrar, instalar o publicar. Publica solo lo probado.
- Si aparece una herramienta nueva e importante, propone un material corto para `aprende/` en la página principal (máximo uno por fase).
