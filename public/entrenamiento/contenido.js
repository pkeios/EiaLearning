// Temario del curso "Entrenamiento personal con base científica". Mismo formato que public/contenido.js.
// Bases: OMS 2020, ACSM (2009, 2011 y 2026), NSCA, PAR-Q+ y Ministerio de Salud de la Nación.
// Validar con: node tools/validar.js entrenamiento y node tools/metodologia.js entrenamiento
window.TEMARIO = [
{
  id: "bases",
  icono: "🏃",
  titulo: "Qué hace un entrenador personal y qué dice la ciencia",
  nivel: "Básico",
  objetivos: [
    "Explicar qué hace un entrenador personal y en qué casos tiene que derivar a otro profesional",
    "Usar las recomendaciones de la OMS 2020 para saber cuánta actividad física necesita una persona según su edad",
    "Describir un entrenamiento con el principio FITT: frecuencia, intensidad, tiempo y tipo",
  ],
  lecciones: [
    { titulo: "Qué hace (y qué no hace) un entrenador personal", html: `
      <p>En todo el curso acompañamos a <strong>Caro</strong>, de 34 años, que vive en Córdoba capital. Quiere aprender a entrenar bien y empezar ayudando a dos personas: su papá <strong>Rubén</strong>, de 63 años, con la presión alta controlada con pastillas, y su vecina <strong>Lu</strong>, de 29, que nunca hizo ejercicio y se cansa al subir tres pisos por escalera.</p>
      <p class="idea">Un entrenador personal <strong>evalúa, planifica, enseña y acompaña</strong> el ejercicio de una persona. No diagnostica enfermedades, no trata lesiones y no arma dietas: para eso deriva al médico, al kinesiólogo o al nutricionista.</p>
      <p><strong>Derivar</strong> quiere decir mandar a la persona a otro profesional cuando el tema se sale de lo que sabés hacer. Es una muestra de seriedad, no de debilidad.</p>
      <table>
        <tr><th>Lo hace el entrenador</th><th>Lo hace otro profesional</th></tr>
        <tr><td>Preguntar por la salud y los objetivos antes de empezar</td><td>Diagnosticar por qué duele una rodilla (médico, kinesiólogo)</td></tr>
        <tr><td>Medir cosas simples: pulso, cintura, pruebas de fuerza</td><td>Hacer una ergometría o un análisis de sangre (médico)</td></tr>
        <tr><td>Armar el plan y enseñar la técnica de cada ejercicio</td><td>Rehabilitar una lesión (kinesiólogo)</td></tr>
        <tr><td>Dar consejos generales: tomar agua, dormir, comer variado</td><td>Indicar una dieta o suplementos (licenciado en nutrición, médico)</td></tr>
      </table>
      <p>Por ejemplo, si Rubén le cuenta a Caro que le duele el pecho cuando sube la escalera, ella no le arma una rutina "suave": le pide que vaya al médico antes de seguir. Ese dolor puede ser del corazón y solo un médico lo puede estudiar.</p>
      <p><strong>Sobre la formación.</strong> En Argentina, la formación reconocida para trabajar entrenando gente es el <strong>Profesorado o la Licenciatura en Educación Física</strong>; también hay instructorados y tecnicaturas en institutos y universidades. Este curso te da bases sólidas para entrenarte vos y para entender cómo se trabaja, pero <strong>no te habilita como profesional ni reemplaza al médico</strong>. Si querés dedicarte, usalo como punto de partida y averiguá en el instituto de formación docente o la universidad de tu provincia.</p>
      <p>Todo lo que vas a ver está basado en organismos y asociaciones de especialistas: la <strong>OMS</strong> (Organización Mundial de la Salud), el <strong>ACSM</strong> (Colegio Americano de Medicina del Deporte, que publica las guías más usadas para recetar ejercicio) y la <strong>NSCA</strong> (Asociación Nacional de Fuerza y Acondicionamiento de Estados Unidos, que forma y certifica entrenadores).</p>` },
    { titulo: "Cuánto moverse según la OMS", video: { id: "AUX5S0LX-jA", t: "Recomendaciones de la OMS para la actividad física en adultos y personas mayores · Kinesiología UACh (4:13)" }, html: `
      <p class="idea">En 2020 la OMS publicó cuánta actividad física necesita cada edad. Para adultos: <strong>150 a 300 minutos por semana de actividad moderada</strong> (o 75 a 150 de vigorosa) y <strong>fuerza al menos 2 días</strong>. Y una idea que cambia todo: <strong>algo es mejor que nada</strong>.</p>
      <p><strong>Actividad física</strong> es cualquier movimiento del cuerpo que gasta energía: caminar al trabajo, limpiar, bailar, jugar con los chicos. <strong>Ejercicio</strong> es la actividad física planificada y repetida para mejorar algo, como ir tres veces por semana a hacer una rutina. Todo ejercicio es actividad física, pero no al revés.</p>
      <table>
        <tr><th>Edad</th><th>Aeróbica (la que agita la respiración)</th><th>Fuerza y otras</th></tr>
        <tr><td>5 a 17 años</td><td>En promedio 60 minutos por día, moderada a vigorosa</td><td>Vigorosa y de fuerza al menos 3 días por semana</td></tr>
        <tr><td>18 a 64 años</td><td>150 a 300 min por semana moderada, o 75 a 150 vigorosa, o una mezcla</td><td>Fuerza de los grandes grupos musculares 2 días o más</td></tr>
        <tr><td>65 años o más</td><td>Lo mismo que los adultos</td><td>Lo mismo, más ejercicios de equilibrio y fuerza combinados 3 días o más</td></tr>
        <tr><td>Embarazo y posparto</td><td>Al menos 150 min por semana moderada, si no hay contraindicación</td><td>Incluir fuerza suave y estiramientos</td></tr>
      </table>
      <p><strong>Moderada</strong> quiere decir que podés hablar pero no cantar, como caminar rápido. <strong>Vigorosa</strong> quiere decir que solo podés decir pocas palabras seguidas, como trotar o subir una cuesta en bici. En el módulo 3 vas a aprender a medirlo.</p>
      <p>Por ejemplo, Lu puede llegar a 150 minutos así:</p>
      <pre><code>Lunes a viernes: 20 min caminando rápido al ir y volver del súper
                 o la parada del colectivo  →  5 × 20 = 100 min
Sábado:          50 min de caminata por el Parque Sarmiento
Total:           150 min de actividad moderada
Martes y jueves: 20 min de ejercicios de fuerza en casa</code></pre>
      <p>La OMS también recomienda <strong>reducir el tiempo sentado</strong> (comportamiento sedentario): cortar cada tanto las horas de silla, sillón o pantalla con un rato de movimiento. Y si alguien hoy no hace nada, el consejo no es "150 o nada", sino empezar con poco e ir sumando. Diez minutos de caminata ya cuentan.</p>` },
    { titulo: "Las partes de la condición física y el principio FITT", html: `
      <p class="idea">Un buen plan trabaja varias capacidades a la vez y describe cada ejercicio con cuatro datos: <strong>F</strong>recuencia, <strong>I</strong>ntensidad, <strong>T</strong>iempo y <strong>T</strong>ipo. Esa receta se llama <strong>principio FITT</strong>.</p>
      <p>La <strong>condición física</strong> es lo preparado que está tu cuerpo para moverse. Tiene varias partes, y cada una se entrena distinto:</p>
      <ul>
        <li><strong>Resistencia aeróbica:</strong> aguantar un esfuerzo largo, como caminar 40 minutos o subir escaleras sin ahogarte. Depende del corazón y los pulmones.</li>
        <li><strong>Fuerza muscular:</strong> poder hacer fuerza, como levantar un bidón de agua de 6 litros o pararte de una silla sin las manos.</li>
        <li><strong>Flexibilidad y movilidad:</strong> mover las articulaciones en todo su recorrido, como atarte los cordones parado.</li>
        <li><strong>Equilibrio:</strong> no caerte, por ejemplo al subir al colectivo cuando arranca. Muy importante desde los 60.</li>
        <li><strong>Composición corporal:</strong> cuánto de tu peso es músculo, hueso, agua o grasa.</li>
      </ul>
      <p>Para cada parte, el plan se escribe con FITT. El ACSM agrega dos letras más: <strong>V</strong> de volumen (el total de trabajo) y <strong>P</strong> de progresión (cómo va aumentando). Por eso en sus guías vas a ver "FITT-VP".</p>
      <table>
        <tr><th>Letra</th><th>Pregunta</th><th>Ejemplo para Lu (caminata)</th><th>Ejemplo para Lu (fuerza)</th></tr>
        <tr><td>F, frecuencia</td><td>¿Cuántas veces por semana?</td><td>5 días</td><td>2 días, no seguidos</td></tr>
        <tr><td>I, intensidad</td><td>¿Qué tan fuerte?</td><td>Moderada: puede hablar, no cantar</td><td>Que le cuesten las últimas repeticiones</td></tr>
        <tr><td>T, tiempo</td><td>¿Cuánto dura?</td><td>30 minutos</td><td>2 series de 10 a 12 repeticiones</td></tr>
        <tr><td>T, tipo</td><td>¿Qué actividad?</td><td>Caminata rápida</td><td>Sentadilla a la silla, flexiones contra la pared</td></tr>
      </table>
      <p>Por ejemplo, "hacé cardio" es una indicación incompleta. "Caminá rápido 30 minutos, 5 días por semana, a un ritmo en el que puedas hablar pero no cantar" es una indicación FITT: cualquiera la puede seguir y la podés ir ajustando.</p>
      <p>Cuando algo no funciona, FITT te dice qué perilla mover: si Lu ya camina cómoda, podés subir el <strong>tiempo</strong> (35 minutos) o la <strong>intensidad</strong> (una parte en subida), pero de a una cosa por vez.</p>` },
  ],
  practica: [
    "Anotá durante 7 días los minutos de actividad física moderada o vigorosa que hacés y sumalos. Compará el total con los 150 minutos de la OMS.",
    "Escribí una tabla con 4 situaciones de salud (por ejemplo, dolor en el pecho, una lesión de tobillo, querer bajar de peso con dieta, querer ganar fuerza) y anotá en cada una si la resuelve el entrenador o a quién se deriva.",
    "Reescribí con las 4 letras de FITT la indicación \"hacé un poco de ejercicio\" para una persona de tu familia y anotá los números de cada letra.",
  ],
  recursos: [
    { t: "OMS: Directrices sobre actividad física y comportamientos sedentarios (2020, PDF descargable en castellano)", url: "https://iris.who.int/handle/10665/349729" },
    { t: "OMS: Directrices de un vistazo (resumen corto, PDF descargable)", url: "https://iris.who.int/handle/10665/337004" },
    { t: "Ministerio de Salud de la Nación: Manual Director de Actividad Física y Salud (PDF)", url: "https://santafe.gob.ar/index.php/web/content/download/250946/1318017" },
    { t: "Argentina.gob.ar: actividad física y salud", url: "https://www.argentina.gob.ar/salud/actividad-fisica" },
  ],
  quiz: [
    { q: "Si una persona te cuenta que le duele el pecho cuando sube escaleras, ¿qué hacés?", opciones: ["Le pedís que vaya al médico antes de seguir entrenando", "Le armás una rutina más suave", "Le decís que es falta de estado y que va a pasar", "Le recomendás estirar antes de subir"], correcta: 0, explicacion: "Un dolor de pecho con el esfuerzo puede ser del corazón y lo tiene que estudiar un médico. La rutina más suave tienta porque parece prudente, pero igual la expone a un riesgo sin diagnóstico." },
    { q: "Tu vecina quiere bajar de peso y te pide que le armes una dieta. ¿Qué corresponde?", opciones: ["Armársela con lo que leíste", "Darle consejos generales y derivarla a un licenciado en nutrición", "Recomendarle un suplemento", "Decirle que con el ejercicio alcanza"], correcta: 1, explicacion: "Indicar una dieta es tarea del nutricionista o del médico. Armarla vos tienta porque parece ayudar, pero se sale de lo que hace un entrenador." },
    { q: "Según la OMS, ¿cuánta actividad aeróbica moderada por semana necesita un adulto de 18 a 64 años?", opciones: ["30 minutos", "60 minutos por día sin excepción", "150 a 300 minutos", "500 minutos"], correcta: 2, explicacion: "Son 150 a 300 minutos moderados (o 75 a 150 vigorosos). Los 60 minutos diarios tientan, pero esa es la cifra para chicos y adolescentes." },
    { q: "Tu papá tiene 68 años. Además de lo aeróbico y la fuerza, ¿qué agrega la OMS para su edad?", opciones: ["Nada más", "Solo estiramientos", "Correr más rápido", "Ejercicios de equilibrio y fuerza combinados 3 días o más"], correcta: 3, explicacion: "Desde los 65 la OMS suma actividad multicomponente con equilibrio, para prevenir caídas. \"Nada más\" tienta porque las cifras aeróbicas son las mismas que en adultos, pero se agrega el equilibrio." },
    { q: "Si alguien hoy no hace nada de actividad física, ¿qué le recomendás según la OMS?", opciones: ["Que espere a tener tiempo para 150 minutos", "Que empiece con poco, como 10 minutos de caminata, y vaya sumando", "Que arranque con 300 minutos", "Que solo haga fuerza"], correcta: 1, explicacion: "La OMS dice que algo es mejor que nada. Esperar a poder hacer 150 tienta porque parece la meta, pero deja a la persona sin moverse." },
    { q: "Si Lu camina rápido y puede hablar pero no cantar, ¿en qué intensidad está?", opciones: ["Moderada", "Vigorosa", "Muy liviana", "Máxima"], correcta: 0, explicacion: "Hablar sí, cantar no, es la señal de intensidad moderada. Vigorosa tienta porque se agita, pero en vigorosa solo se dicen pocas palabras seguidas." },
    { q: "¿Qué diferencia hay entre actividad física y ejercicio?", opciones: ["Son lo mismo", "El ejercicio es solo en el gimnasio", "El ejercicio es actividad física planificada y repetida para mejorar algo", "La actividad física es solo deporte"], correcta: 2, explicacion: "Toda actividad que mueve el cuerpo es actividad física; el ejercicio es la planificada. \"Solo en el gimnasio\" tienta, pero una rutina en casa también es ejercicio." },
    { q: "Tenés que escribir una indicación para Lu. ¿Cuál cumple con FITT?", opciones: ["Hacé cardio", "Movete más", "Caminá bastante", "Caminá rápido 30 minutos, 5 días por semana, a un ritmo en el que puedas hablar"], correcta: 3, explicacion: "Tiene frecuencia, intensidad, tiempo y tipo. \"Caminá bastante\" tienta porque dice el tipo, pero no dice cuánto ni qué tan fuerte." },
    { q: "Lu ya camina 30 minutos cómoda. Querés que progrese. ¿Qué hacés?", opciones: ["Subís el tiempo y la intensidad a la vez", "Cambiás una sola cosa, por ejemplo 35 minutos al mismo ritmo", "La dejás igual para siempre", "Le pedís que corra 30 minutos"], correcta: 1, explicacion: "Se mueve una perilla por vez para ver cómo responde. Subir todo junto tienta porque avanza rápido, pero es más fácil que se pase de carga." },
    { q: "Tu abuela practica pararse en un pie agarrada de la mesada. ¿Qué parte de la condición física entrena?", opciones: ["La resistencia aeróbica", "La composición corporal", "El equilibrio", "La fuerza máxima"], correcta: 2, explicacion: "Pararse en un pie entrena el equilibrio. La fuerza tienta porque las piernas trabajan, pero el objetivo principal es no caerse." },
    { q: "¿Qué agregan la V y la P en el \"FITT-VP\" del ACSM?", opciones: ["Volumen y progresión", "Velocidad y potencia", "Vitaminas y proteínas", "Variedad y pausa"], correcta: 0, explicacion: "Volumen es el total de trabajo y progresión es cómo aumenta. Velocidad y potencia tientan porque suenan a entrenamiento, pero no son esas letras." },
    { q: "Tu amigo hizo un curso online de un fin de semana y quiere cobrar como entrenador de gimnasio. ¿Qué le decís?", opciones: ["Que ya está habilitado", "Que con ese curso puede atender personas con lesiones", "Que no hace falta ninguna formación", "Que la formación reconocida es el Profesorado o la Licenciatura en Educación Física, o un instructorado serio"], correcta: 3, explicacion: "Un curso corto da bases, no habilita. \"Ya está habilitado\" tienta porque el curso tiene certificado, pero no reemplaza una formación reconocida." },
  ],
},
{
  id: "evaluar",
  icono: "📋",
  titulo: "Antes de empezar: salud, objetivos y mediciones",
  nivel: "Básico",
  objetivos: [
    "Hacer una entrevista inicial con el cuestionario PAR-Q+ y decidir cuándo hace falta el médico",
    "Escribir un objetivo concreto, medible y con fecha",
    "Tomar mediciones simples (pulso en reposo, cintura, prueba de la silla) y anotarlas para comparar",
  ],
  lecciones: [
    { titulo: "La entrevista y el cuestionario PAR-Q+", html: `
      <p class="idea">Antes del primer ejercicio se pregunta por la salud. La herramienta más usada en el mundo es el <strong>PAR-Q+</strong>, un cuestionario de 7 preguntas de sí o no. Si todas dan "no", la persona puede empezar de a poco. <strong>Si alguna da "sí", primero se consulta.</strong></p>
      <p>El <strong>PAR-Q+</strong> (Cuestionario de Aptitud para la Actividad Física para Todos) lo armaron especialistas de Canadá y está traducido y validado al castellano. Estas son sus 7 preguntas generales, resumidas:</p>
      <ol>
        <li>¿Algún médico te dijo que tenés un problema del corazón o presión alta?</li>
        <li>¿Sentís dolor en el pecho en reposo, en la vida diaria o al hacer actividad física?</li>
        <li>¿Perdiste el equilibrio por mareos o te desmayaste en los últimos 12 meses?</li>
        <li>¿Te diagnosticaron otra enfermedad crónica (que dura mucho tiempo, como diabetes o asma)?</li>
        <li>¿Tomás medicamentos recetados para una enfermedad crónica?</li>
        <li>¿Tenés, o tuviste en el último año, un problema de huesos, articulaciones, músculos o tendones que pueda empeorar con más actividad?</li>
        <li>¿Algún médico te dijo que solo podés hacer actividad física con supervisión médica?</li>
      </ol>
      <p>Por ejemplo, Rubén contesta "sí" a la 1 y a la 5: tiene presión alta y toma pastillas. No quiere decir que no pueda entrenar, sino que el cuestionario sigue con preguntas más específicas, y lo prudente es que vaya a su médico con el plan, que le haga un <strong>apto médico</strong> (la constancia de que puede hacer actividad física) y que le diga si tiene que cuidar algo. Muchos gimnasios y clubes de Argentina lo piden igual a todo el mundo.</p>
      <p>Lu contesta "no" a las 7. Puede empezar con actividad de intensidad baja a moderada y subir de a poco.</p>
      <p><strong>Durante cualquier sesión, se para y se pide ayuda</strong> si aparece alguno de estos signos de alarma:</p>
      <table>
        <tr><th>Signo</th><th>Qué hacés</th></tr>
        <tr><td>Dolor u opresión en el pecho, el brazo o la mandíbula</td><td>Parar, que se siente, llamar al 107 (emergencias médicas) o al 911</td></tr>
        <tr><td>Mareo fuerte, confusión o desmayo</td><td>Parar, acostarla con las piernas elevadas si está consciente, llamar al 107</td></tr>
        <tr><td>Falta de aire que no corresponde al esfuerzo o palpitaciones raras</td><td>Parar y no seguir ese día; consultar al médico</td></tr>
        <tr><td>Dolor agudo en una articulación</td><td>Parar ese ejercicio; si no mejora, consultar</td></tr>
      </table>
      <p>Saber primeros auxilios y RCP (reanimación) suma muchísimo, pero se aprende en un curso presencial; este curso no lo reemplaza.</p>` },
    { titulo: "Objetivos que se pueden medir", html: `
      <p class="idea">"Quiero estar mejor" no es un objetivo: es un deseo. Un objetivo sirve cuando dice <strong>qué</strong>, <strong>cuánto</strong> y <strong>para cuándo</strong>, porque así sabés si el plan funciona.</p>
      <p>Una forma muy usada de chequearlo es que el objetivo sea <strong>concreto, medible, alcanzable, importante para la persona y con fecha</strong>. En inglés se dice SMART, por las iniciales.</p>
      <table>
        <tr><th>Deseo</th><th>Objetivo medible</th></tr>
        <tr><td>"Quiero tener más aire" (Lu)</td><td>Subir los 3 pisos de mi edificio sin parar, en 8 semanas</td></tr>
        <tr><td>"No quiero quedarme sin fuerza" (Rubén)</td><td>Pasar de 10 a 13 repeticiones en la prueba de la silla de 30 segundos, en 10 semanas</td></tr>
        <tr><td>"Quiero bajar la panza"</td><td>Caminar 150 minutos por semana durante 3 meses y medir la cintura cada 4 semanas</td></tr>
      </table>
      <p>Fijate el tercer ejemplo: el objetivo no es "bajar 10 kilos", sino algo que la persona controla (los minutos que camina), más una medición para ver el efecto. Los objetivos de <strong>conducta</strong> (lo que hacés) suelen funcionar mejor que los de <strong>resultado</strong> (lo que querés que pase), porque dependen de vos.</p>
      <p><strong>La entrevista también pregunta:</strong></p>
      <ul>
        <li>¿Para qué querés entrenar? ¿Qué te gustaría poder hacer que hoy te cuesta?</li>
        <li>¿Cuántos días y minutos tenés de verdad? (mejor 2 días que se cumplen que 5 que no)</li>
        <li>¿Qué hiciste antes? ¿Qué te gustó y qué dejaste, y por qué?</li>
        <li>¿Dónde vas a entrenar y con qué cosas? (casa, plaza, gimnasio)</li>
      </ul>
      <p>Por ejemplo, Lu dice que puede martes y jueves después de las 19 y sábados a la mañana, en su casa y en la plaza de la cuadra. Ya con eso Caro sabe que el plan no puede depender de máquinas de gimnasio.</p>
      <p>Anotá todo en una ficha. Esa ficha y los datos personales de salud son <strong>confidenciales</strong>: no se comparten ni se suben a redes sin permiso escrito de la persona.</p>` },
    { titulo: "Mediciones simples para comparar después", video: { id: "kIDebd2TYv4", t: "Test de ponerse de pie en 30 segundos · Kinesiología UC (0:51)" }, html: `
      <p class="idea">Las mediciones iniciales no son para poner nota: son la <strong>foto del día 1</strong> para comparar a las 4 u 8 semanas. Siempre se miden igual: misma hora, mismo lugar, misma forma.</p>
      <table>
        <tr><th>Medición</th><th>Cómo se hace</th><th>Para qué sirve</th></tr>
        <tr><td>Pulso en reposo</td><td>Sentado 5 minutos, contar los latidos en la muñeca durante 30 segundos y multiplicar por 2</td><td>En adultos suele estar entre 60 y 100 por minuto; con el entrenamiento aeróbico tiende a bajar</td></tr>
        <tr><td>Presión arterial</td><td>Tensiómetro automático de brazo, sentado 5 minutos, brazo apoyado a la altura del corazón</td><td>Si da 140/90 o más en varias tomas, la persona tiene que ver al médico</td></tr>
        <tr><td>Perímetro de cintura</td><td>Cinta métrica a mitad de camino entre la última costilla y el hueso de la cadera, al final de soltar el aire</td><td>Según la OMS, el riesgo sube por encima de 80 cm en mujeres y 94 cm en hombres</td></tr>
        <tr><td>Prueba de la silla, 30 segundos</td><td>Silla sin apoyabrazos contra la pared, brazos cruzados; contar cuántas veces se para del todo y se sienta</td><td>Mide la fuerza de piernas; muy útil en adultos mayores</td></tr>
        <tr><td>Flexiones</td><td>Contra la pared, en la mesada o en el piso según el nivel; contar las que salen con buena técnica</td><td>Mide la fuerza de brazos y pecho</td></tr>
      </table>
      <p>El <strong>IMC</strong> (índice de masa corporal) es el peso en kilos dividido la altura en metros al cuadrado. Entre 18,5 y 24,9 se considera normal, de 25 a 29,9 sobrepeso y 30 o más obesidad. Por ejemplo, Lu pesa 70 kg y mide 1,62 m:</p>
      <pre><code>1,62 × 1,62 = 2,62
70 ÷ 2,62 = 26,7  →  rango de sobrepeso</code></pre>
      <p>Ojo: el IMC no distingue músculo de grasa. Una persona muy musculosa puede dar "sobrepeso" estando sana. Por eso se combina con la cintura y, sobre todo, con lo que la persona puede hacer.</p>
      <p>Por ejemplo, la ficha de Rubén el día 1 quedó así: pulso 72, presión 132/84 (ya con su medicación), cintura 101 cm, prueba de la silla 10 repeticiones, 8 flexiones contra la mesada. Cada número se vuelve a medir a las 4 semanas, de la misma forma.</p>
      <p><strong>Seguridad en la prueba de la silla:</strong> la silla apoyada contra la pared para que no se corra, y vos al lado si la persona es mayor o tiene problemas de equilibrio. Si aparece dolor o mareo, se corta la prueba.</p>` },
  ],
  practica: [
    "Contestá el PAR-Q+ de 7 preguntas para vos o para un familiar y anotá cuántos \"sí\" salieron y qué harías en cada caso.",
    "Convertí 3 deseos de tu entorno (por ejemplo, \"quiero estar mejor\") en objetivos medibles con qué, cuánto y para cuándo, y anotalos en una tabla.",
    "Medí tu pulso en reposo 3 mañanas seguidas, sentado, contando 30 segundos y multiplicando por 2. Anotá los 3 valores y el promedio.",
    "Hacé la prueba de la silla de 30 segundos con la silla contra la pared y anotá las repeticiones en una ficha con la fecha, para repetirla en 4 semanas.",
  ],
  recursos: [
    { t: "Health & Fitness Journal of Canada: traducción y validación del PAR-Q+ al castellano (artículo, PDF descargable)", url: "https://hfjc.library.ubc.ca/index.php/HFJC/article/view/291" },
    { t: "PAR-Q+ y ePARmed-X+: los cuestionarios oficiales para descargar", url: "https://eparmedx.com/" },
    { t: "Universidad de Zaragoza: cuestionario PAR-Q en castellano (PDF)", url: "https://saludable.unizar.es/sites/saludable/files/users/deportes/pdf/parq.pdf" },
    { t: "MedlinePlus: índice de masa corporal", url: "https://medlineplus.gov/spanish/ency/article/007196.htm" },
  ],
  quiz: [
    { q: "Tu papá contesta \"sí\" a la pregunta del PAR-Q+ sobre presión alta. ¿Qué hacés?", opciones: ["No lo dejás entrenar nunca", "Lo hacés entrenar igual, sin cambiar nada", "Le pedís que consulte a su médico con el plan y que le haga el apto antes de empezar", "Le pedís que deje la medicación para ver cómo responde"], correcta: 2, explicacion: "Un \"sí\" pide consultar, no prohibir. \"Nunca\" tienta porque parece prudente, pero el ejercicio suele ayudar a la presión con control médico." },
    { q: "Si una persona contesta \"no\" a las 7 preguntas del PAR-Q+, ¿qué indica?", opciones: ["Que puede empezar con intensidad baja a moderada y subir de a poco", "Que puede hacer cualquier cosa desde el primer día", "Que tiene que ir igual a una ergometría", "Que no necesita calentar"], correcta: 0, explicacion: "Puede empezar, pero de a poco. \"Cualquier cosa desde el día 1\" tienta porque no hay riesgos marcados, pero la progresión gradual sigue siendo la regla." },
    { q: "Durante una sesión, Rubén dice que siente una opresión en el pecho que le baja al brazo. ¿Qué hacés?", opciones: ["Le das agua y siguen más despacio", "Le pedís que estire", "Lo dejás descansar 10 minutos y retoman", "Paran, lo sentás y llamás al 107 o al 911"], correcta: 3, explicacion: "Es un signo de alarma que puede ser un infarto. Seguir más despacio tienta porque parece cuidarlo, pero se pierde tiempo valioso." },
    { q: "¿Cuál de estos es un objetivo medible?", opciones: ["Quiero estar mejor", "Subir los 3 pisos de mi edificio sin parar, en 8 semanas", "Quiero tener más energía", "Quiero entrenar en serio"], correcta: 1, explicacion: "Dice qué, cuánto y para cuándo. \"Entrenar en serio\" tienta porque suena firme, pero no se puede medir." },
    { q: "Querés ayudar a alguien a bajar la cintura. ¿Qué objetivo conviene más?", opciones: ["Bajar 10 kilos en un mes", "Estar flaco para el verano", "Caminar 150 minutos por semana durante 3 meses y medir la cintura cada 4 semanas", "No comer nada después de las 18"], correcta: 2, explicacion: "Es un objetivo de conducta que la persona controla, más una medición. Bajar 10 kilos en un mes tienta por lo concreto, pero no depende solo de ella y es demasiado rápido." },
    { q: "Lu solo puede martes, jueves y sábado, en su casa y en la plaza. ¿Qué te dice eso para el plan?", opciones: ["Que tiene que anotarse en un gimnasio", "Que el plan tiene que usar el peso del cuerpo y cosas simples, en esos 3 días", "Que entrene los 7 días igual", "Que no puede entrenar"], correcta: 1, explicacion: "El plan se arma con el tiempo y el lugar reales. Mandarla al gimnasio tienta porque hay más máquinas, pero si no puede ir, el plan no se cumple." },
    { q: "Si querés comparar el pulso en reposo de hoy con el de dentro de 4 semanas, ¿cómo lo medís?", opciones: ["Siempre igual: misma hora, sentado 5 minutos, 30 segundos por 2", "Apenas termina de caminar", "Cuando se acuerde, a cualquier hora", "Parado y después de un café"], correcta: 0, explicacion: "Si se mide distinto, la comparación no sirve. Medir cuando se acuerde tienta por cómodo, pero el pulso cambia mucho con la hora, el café o el movimiento." },
    { q: "Tenés que tomar la presión en reposo. ¿Cómo lo hacés?", opciones: ["Parado, recién llegado", "Con el brazo colgando", "Después de subir la escalera", "Sentado 5 minutos, brazo apoyado a la altura del corazón, con tensiómetro de brazo"], correcta: 3, explicacion: "Así se evita que dé más alta por el esfuerzo o la postura. Tomarla apenas llega tienta porque ahorra tiempo, pero sube los valores." },
    { q: "Lu pesa 70 kg y mide 1,62 m. ¿Cuál es su IMC aproximado?", opciones: ["21,5", "43,2", "26,7", "30,1"], correcta: 2, explicacion: "1,62 × 1,62 = 2,62 y 70 ÷ 2,62 = 26,7. El 43,2 tienta porque sale de dividir por la altura una sola vez, pero hay que dividir por la altura al cuadrado." },
    { q: "Un levantador de pesas muy musculoso tiene IMC 28. ¿Qué concluís?", opciones: ["Que seguro tiene exceso de grasa", "Que el IMC no distingue músculo de grasa: hay que mirar también la cintura y su salud", "Que tiene que dejar de entrenar fuerza", "Que tiene obesidad"], correcta: 1, explicacion: "El IMC solo usa peso y altura. Concluir que tiene grasa de más tienta porque el número cae en sobrepeso, pero el peso puede ser músculo." },
    { q: "Vas a hacer la prueba de la silla con una persona de 75 años. ¿Qué cuidás?", opciones: ["La silla contra la pared y vos al lado; si hay dolor o mareo, se corta", "Que la haga lo más rápido posible sin importar cómo", "Que use una silla con rueditas", "Que la haga con los ojos cerrados"], correcta: 0, explicacion: "La silla fija y tu presencia evitan caídas. Hacerla lo más rápido posible tienta porque suma repeticiones, pero aumenta el riesgo de caerse." },
    { q: "Una persona te pide subir a tus redes el video de su primera evaluación con su peso. ¿Qué hacés?", opciones: ["Lo subís igual, es contenido", "Lo subís sin la cara", "Lo subís y después le preguntás", "Solo lo subís si ella te da permiso por escrito"], correcta: 3, explicacion: "Los datos de salud son confidenciales. Subirlo sin la cara tienta porque parece anónimo, pero igual necesitás su permiso." },
  ],
},
{
  id: "intensidad",
  icono: "💓",
  titulo: "Medir la intensidad: pulso, esfuerzo y repeticiones en reserva",
  nivel: "Básico",
  objetivos: [
    "Tomar el pulso, estimar la frecuencia cardíaca máxima y calcular un rango de intensidad moderada",
    "Usar la escala de esfuerzo de 0 a 10 y la prueba del habla cuando el pulso no sirve",
    "Regular la fuerza con las repeticiones en reserva (RIR)",
  ],
  lecciones: [
    { titulo: "El pulso y la frecuencia cardíaca máxima", html: `
      <p class="idea">La <strong>frecuencia cardíaca</strong> (FC) es cuántas veces late el corazón por minuto. Cuanto más fuerte el esfuerzo, más sube. Comparando el pulso con un máximo estimado, podés saber si una persona está en intensidad moderada o vigorosa.</p>
      <p><strong>Cómo tomar el pulso:</strong> apoyá la yema del índice y el mayor en la muñeca, del lado del pulgar (pulso radial). No uses el pulgar, porque tiene su propio pulso. Contá los latidos durante 15 segundos y multiplicá por 4. Durante el ejercicio, contalo apenas parás, porque baja rápido.</p>
      <p>La <strong>frecuencia cardíaca máxima</strong> (FC máx) es lo más alto que puede latir tu corazón. Medirla de verdad pide una prueba de esfuerzo con médico, así que se <strong>estima</strong> con una fórmula. La más usada hoy es la de Tanaka:</p>
      <pre><code>FC máx estimada = 208 − 0,7 × edad

Lu, 29 años:     208 − 0,7 × 29 = 208 − 20,3 = 188 latidos por minuto
Rubén, 63 años:  208 − 0,7 × 63 = 208 − 44,1 = 164 latidos por minuto</code></pre>
      <p>La vieja fórmula "220 menos la edad" da números parecidos en jóvenes, pero se equivoca más en personas mayores. Las dos son estimaciones: en una persona concreta el error puede ser de 10 latidos o más, para arriba o para abajo.</p>
      <p>Con la FC máx, el ACSM define los rangos de intensidad como porcentajes:</p>
      <table>
        <tr><th>Intensidad</th><th>% de la FC máx</th><th>Lu (máx 188)</th><th>Rubén (máx 164)</th></tr>
        <tr><td>Liviana</td><td>57 a 63 %</td><td>107 a 118</td><td>93 a 103</td></tr>
        <tr><td>Moderada</td><td>64 a 76 %</td><td>120 a 143</td><td>105 a 125</td></tr>
        <tr><td>Vigorosa</td><td>77 a 95 %</td><td>145 a 179</td><td>126 a 156</td></tr>
      </table>
      <p>Por ejemplo, para el 64 % de Lu: 188 × 0,64 = 120. Si después de 10 minutos de caminata rápida Lu cuenta 33 latidos en 15 segundos, tiene 33 × 4 = 132: está en moderada.</p>
      <p><strong>Una trampa importante:</strong> algunos remedios para la presión, como los betabloqueantes, bajan el pulso. Rubén puede estar esforzándose mucho y tener el pulso bajo. En personas con medicación así, la fórmula no sirve: se usa la escala de esfuerzo de la próxima lección y lo que indique el médico.</p>
      <p>Los relojes y pulseras que miden el pulso ayudan, pero se equivocan más cuando movés mucho los brazos. Tomá el pulso a mano de vez en cuando para comparar.</p>` },
    { titulo: "La escala de esfuerzo y la prueba del habla", video: { id: "iGYbqx55vCE", t: "Escala de Borg o índice de esfuerzo percibido (RPE) · CASMAC Fisioterapia (1:56)" }, html: `
      <p class="idea">El <strong>esfuerzo percibido</strong> es cuánto le cuesta a la persona, puesto en un número de 0 a 10. No necesita reloj ni cuentas, funciona aunque tome medicación y la OMS lo usa para definir moderado (5 o 6) y vigoroso (7 u 8).</p>
      <p>La versión original la armó el investigador sueco Gunnar Borg y va de 6 a 20; por eso se llama <strong>escala de Borg</strong>. La de 0 a 10 es una versión más fácil de explicar. En inglés le dicen RPE (rating of perceived exertion).</p>
      <table>
        <tr><th>Número</th><th>Cómo se siente</th><th>Prueba del habla</th></tr>
        <tr><td>0 a 2</td><td>Nada o muy poco: estar sentado, caminar lento</td><td>Podés cantar</td></tr>
        <tr><td>3 a 4</td><td>Liviano: caminar tranquilo</td><td>Hablás sin problema</td></tr>
        <tr><td>5 a 6</td><td>Moderado: la respiración se agita</td><td>Hablás en frases, pero no podés cantar</td></tr>
        <tr><td>7 a 8</td><td>Vigoroso: cuesta bastante</td><td>Solo decís unas pocas palabras seguidas</td></tr>
        <tr><td>9 a 10</td><td>Máximo: no se aguanta más de unos segundos</td><td>No podés hablar</td></tr>
      </table>
      <p>La <strong>prueba del habla</strong> es la forma más simple de controlar la intensidad: pedile a la persona que te cuente qué hizo el fin de semana mientras camina. Si contesta con frases enteras pero no podría cantar una canción, está en moderado.</p>
      <p><strong>Cómo enseñar la escala:</strong> el primer día, explicá qué es el 0 (estar sentado) y qué es el 10 (lo máximo que puede imaginar). Después preguntá el número en distintos momentos. Al principio la gente se equivoca; en 2 o 3 sesiones se vuelve bastante precisa.</p>
      <p>Por ejemplo, Caro le dice a su papá: "Caminamos a un ritmo de 5. Si en algún momento sentís que es un 7, bajamos". Rubén toma un remedio que le baja el pulso, así que esta escala es su guía principal. Si el número le parece raro para lo que está haciendo (un 8 caminando en llano), es una señal para parar y comentarlo con el médico.</p>
      <ul>
        <li>Preguntá el número durante el esfuerzo, no al final del día.</li>
        <li>No sugieras el número ("¿esto es un 5, no?"): dejá que la persona lo diga.</li>
        <li>Anotalo en la ficha junto al pulso, para ver cómo cambia con las semanas: el mismo esfuerzo debería sentirse más fácil.</li>
      </ul>` },
    { titulo: "Repeticiones en reserva para la fuerza", html: `
      <p class="idea">En los ejercicios de fuerza, la intensidad se regula con las <strong>repeticiones en reserva</strong> (RIR): cuántas repeticiones más podrías haber hecho con buena técnica cuando cortás la serie.</p>
      <p>Una <strong>repetición</strong> es hacer el movimiento una vez (bajar y subir en una sentadilla). Una <strong>serie</strong> es un grupo de repeticiones seguidas, sin descanso. Si hacés 10 sentadillas, descansás y hacés otras 10, hiciste 2 series de 10.</p>
      <table>
        <tr><th>RIR</th><th>Qué quiere decir</th><th>Cuándo se usa</th></tr>
        <tr><td>4 o más</td><td>Te sobraban muchas: fue fácil</td><td>Para aprender la técnica las primeras semanas</td></tr>
        <tr><td>2 a 3</td><td>Te sobraban 2 o 3: las últimas cuestan</td><td>La zona de trabajo habitual para principiantes</td></tr>
        <tr><td>1</td><td>Te sobraba una sola</td><td>Personas con experiencia, en algunas series</td></tr>
        <tr><td>0</td><td>No podías hacer ni una más (fallo muscular)</td><td>No hace falta llegar acá para progresar</td></tr>
      </table>
      <p>El <strong>fallo muscular</strong> es el momento en que el músculo ya no puede completar otra repetición con buena técnica. La revisión del ACSM de 2026, que juntó 137 revisiones científicas, encontró que entrenar hasta el fallo <strong>no da resultados claramente mejores</strong> en adultos sanos. Lo que sí importa es que el esfuerzo sea alto: que las últimas repeticiones cuesten.</p>
      <p>Por ejemplo, Lu hace sentadillas a la silla. En la serie de 12, Caro le pregunta: "¿Cuántas más podías hacer bien?". Lu dice "como 6 más". RIR 6: es muy fácil. Caro le pide que la próxima serie baje más lento (3 segundos para bajar) o que sostenga un bidón de 5 litros. Ahora Lu termina las 12 y dice "2 más, no mucho más". RIR 2: está en la zona.</p>
      <pre><code>Ficha de Lu, martes:
Sentadilla a la silla   serie 1: 12 rep, RIR 6  → muy fácil
                        serie 2: 12 rep con bidón 5 L, RIR 2  ✔
Flexiones en la mesada  serie 1: 10 rep, RIR 3  ✔
                        serie 2: 10 rep, RIR 2  ✔</code></pre>
      <p>Igual que con la escala de esfuerzo, al principio la gente calcula mal: suele creer que no puede más cuando todavía le quedan varias. Con la práctica mejora. Por seguridad, <strong>nunca se busca el fallo en ejercicios con barra por encima del cuerpo</strong> o sin alguien que ayude.</p>` },
  ],
  practica: [
    "Calculá tu FC máx estimada con la fórmula 208 − 0,7 × edad y tu rango moderado (64 a 76 %). Anotá los dos números.",
    "Caminá rápido 10 minutos, pará y tomá el pulso 15 segundos. Multiplicá por 4 y compará el resultado con tu rango moderado.",
    "Hacé 3 tramos de 3 minutos de caminata a distinto ritmo y anotá en una tabla tu número de esfuerzo de 0 a 10 y si podías hablar o cantar en cada uno.",
    "Hacé 2 series de sentadillas a la silla y anotá las repeticiones y el RIR de cada serie.",
  ],
  recursos: [
    { t: "ACSM (Garber y otros, 2011): cantidad y calidad de ejercicio para adultos, con las tablas de intensidad (resumen en PubMed)", url: "https://pubmed.ncbi.nlm.nih.gov/21694556/" },
    { t: "Guías de actividad física de Estados Unidos, 2.ª edición (PDF descargable, en inglés)", url: "https://odphp.health.gov/sites/default/files/2019-09/Physical_Activity_Guidelines_2nd_edition.pdf" },
    { t: "OPS: actividad física, datos y recomendaciones", url: "https://www.paho.org/es/temas/actividad-fisica" },
  ],
  quiz: [
    { q: "Tenés que tomar el pulso en la muñeca. ¿Qué dedos usás?", opciones: ["El pulgar", "La yema del índice y el mayor", "Toda la palma", "El meñique"], correcta: 1, explicacion: "El índice y el mayor no tienen un pulso fuerte propio. El pulgar tienta porque es el que más se usa para apretar, pero su propio pulso confunde la cuenta." },
    { q: "¿Cuál es la FC máx estimada de una persona de 40 años con la fórmula de Tanaka?", opciones: ["180", "220", "168", "200"], correcta: 0, explicacion: "208 − 0,7 × 40 = 208 − 28 = 180. El 168 tienta porque sale de restar la edad entera a 208, pero hay que multiplicar la edad por 0,7." },
    { q: "Lu tiene una FC máx estimada de 188. Después de caminar cuenta 33 latidos en 15 segundos. ¿En qué intensidad está?", opciones: ["Liviana", "Vigorosa", "Máxima", "Moderada"], correcta: 3, explicacion: "33 × 4 = 132, dentro de su moderada (120 a 143). Liviana tienta porque 33 parece poco, pero es la cuenta de 15 segundos: hay que multiplicar por 4." },
    { q: "Tu papá toma un betabloqueante para la presión. ¿Cómo controlás su intensidad?", opciones: ["Con la fórmula de FC máx, como a todos", "Con el reloj inteligente únicamente", "Con la escala de esfuerzo de 0 a 10 y lo que indique su médico", "Haciéndolo llegar al 95 % de su FC máx"], correcta: 2, explicacion: "Ese remedio baja el pulso, así que la fórmula engaña. Usar la fórmula como a todos tienta por simple, pero puede estar esforzándose mucho con el pulso bajo." },
    { q: "Mientras camina, una persona contesta con frases enteras pero no podría cantar. ¿Qué número de la escala de 0 a 10 corresponde más o menos?", opciones: ["1", "9", "5 o 6", "10"], correcta: 2, explicacion: "Hablar sí y cantar no es moderado, 5 o 6. El 9 tienta porque está agitada, pero con un 9 no podría hablar en frases." },
    { q: "Si querés que la escala de esfuerzo sea útil, ¿cómo preguntás?", opciones: ["\"Esto es un 5, ¿no?\"", "\"¿Qué número del 0 al 10 es ahora?\" y dejás que conteste", "Al final del día, \"¿cuánto te costó todo?\"", "No preguntás: lo adivinás mirándola"], correcta: 1, explicacion: "La pregunta abierta, durante el esfuerzo, da el dato real. Sugerir el número tienta porque es más rápido, pero la persona suele aceptar lo que le decís." },
    { q: "Rubén camina en llano a un ritmo suave y dice que siente un 8. ¿Qué hacés?", opciones: ["Paran y le sugerís comentarlo con el médico, porque no corresponde al esfuerzo", "Seguís igual, es normal", "Le pedís que acelere", "Le decís que es falta de costumbre"], correcta: 0, explicacion: "Un esfuerzo que no corresponde a lo que se hace es una señal para parar. \"Es falta de costumbre\" tienta porque a veces lo es, pero puede ocultar un problema." },
    { q: "Lu termina una serie de 12 y dice que podía hacer 6 más. ¿Qué RIR tiene y qué cambiás?", opciones: ["RIR 0, bajás la carga", "RIR 12, dejás igual", "RIR 2, está bien", "RIR 6, es muy fácil: agregás un poco de carga o bajás más lento"], correcta: 3, explicacion: "Le sobraban 6, muy lejos de la zona de 2 a 3. \"Dejás igual\" tienta porque la técnica salió bien, pero el estímulo es poco para progresar." },
    { q: "¿Qué encontró la revisión del ACSM de 2026 sobre entrenar hasta el fallo muscular?", opciones: ["Que es obligatorio para ganar fuerza", "Que no da resultados claramente mejores en adultos sanos; importa que el esfuerzo sea alto", "Que es peligroso siempre", "Que solo sirve en mayores de 65"], correcta: 1, explicacion: "Alcanza con un esfuerzo alto, sin llegar al fallo. \"Obligatorio\" tienta porque se dice mucho en los gimnasios, pero la evidencia no lo respalda." },
    { q: "¿Qué es una serie?", opciones: ["Un grupo de repeticiones seguidas, sin descanso", "Un día de entrenamiento", "Un ejercicio distinto", "El descanso entre ejercicios"], correcta: 0, explicacion: "Una serie son repeticiones seguidas. \"Un ejercicio distinto\" tienta porque cada ejercicio tiene sus series, pero no es lo mismo." },
    { q: "Usás un reloj que mide el pulso y marca 170 mientras Lu hace movimientos de brazos suaves. ¿Qué hacés?", opciones: ["Le pedís que pare de inmediato y llamás al 107", "Confiás en el reloj: está en vigorosa", "Lo comparás tomando el pulso a mano, porque los relojes se equivocan con mucho movimiento de brazos", "Lo ignorás para siempre"], correcta: 2, explicacion: "Con movimiento de brazos el sensor falla más; el pulso a mano confirma. Confiar en el reloj tienta porque da un número exacto, pero ese número puede estar mal." },
    { q: "Si una persona quiere buscar el fallo en press de banca con barra, ¿qué condición es imprescindible?", opciones: ["Hacerlo rápido", "Hacerlo sin calentar", "Hacerlo sola para concentrarse", "No hacerlo sin alguien que ayude a sostener la barra"], correcta: 3, explicacion: "Con barra por encima del cuerpo, fallar sin ayuda puede aplastarla. Hacerlo sola tienta para concentrarse, pero es justamente lo peligroso." },
  ],
},
{
  id: "fuerza",
  icono: "🏋️",
  titulo: "Entrenamiento de fuerza: principios y progresión",
  nivel: "Intermedio",
  objetivos: [
    "Explicar los principios de sobrecarga progresiva, especificidad, individualización, recuperación y reversibilidad",
    "Armar una rutina de fuerza para principiantes con las recomendaciones del ACSM",
    "Hacer progresar a una persona con la doble progresión, sin saltos peligrosos",
  ],
  lecciones: [
    { titulo: "Los principios del entrenamiento", html: `
      <p class="idea">El cuerpo se adapta a lo que le pedís. Si cada tanto le pedís un poco más, mejora; si le pedís siempre lo mismo, se estanca; si dejás de pedirle, pierde lo ganado. Eso se ordena en cinco <strong>principios del entrenamiento</strong>.</p>
      <table>
        <tr><th>Principio</th><th>Qué dice</th><th>Ejemplo</th></tr>
        <tr><td><strong>Sobrecarga progresiva</strong></td><td>Para seguir mejorando, el esfuerzo tiene que aumentar de a poco con el tiempo</td><td>Lu pasa de sentadilla a la silla sin peso a sostener un bidón de 5 litros</td></tr>
        <tr><td><strong>Especificidad</strong></td><td>Mejorás en lo que entrenás</td><td>Si Rubén quiere subir escaleras sin cansarse, entrena subir escalones y fuerza de piernas, no solo brazos</td></tr>
        <tr><td><strong>Individualización</strong></td><td>Cada persona responde distinto; el plan se ajusta a ella</td><td>Rubén y Lu hacen sentadillas, pero con distinta altura de silla y distinta cantidad</td></tr>
        <tr><td><strong>Recuperación</strong></td><td>El cuerpo mejora mientras descansa, no mientras entrena</td><td>Fuerza martes y jueves, no lunes y martes seguidos con los mismos músculos</td></tr>
        <tr><td><strong>Reversibilidad</strong></td><td>Si dejás de entrenar, lo ganado se va perdiendo</td><td>Después de un mes de vacaciones sin moverse, se retoma con menos carga</td></tr>
      </table>
      <p>La <strong>carga</strong> es el peso que movés: una mancuerna, un bidón, una barra o tu propio cuerpo. La <strong>adaptación</strong> es el cambio que hace el cuerpo para aguantar mejor lo que le pedís: músculos más fuertes, huesos más densos, un corazón que bombea más sangre en cada latido.</p>
      <p>Por ejemplo, la primera semana Lu terminó las flexiones contra la mesada muy cansada. En la cuarta semana, las mismas 10 flexiones le resultan fáciles (RIR 5). Su cuerpo se adaptó. Si Caro no cambia nada, Lu va a mantener lo logrado pero no va a seguir mejorando. Es el momento de aplicar la sobrecarga progresiva: flexiones contra una superficie más baja, como el respaldo del sillón.</p>
      <p><strong>Lo que la fuerza le da a la salud</strong> (y por qué la OMS la pide 2 días por semana): más fuerza para la vida diaria, huesos más fuertes, menos riesgo de caídas en mayores, mejor control del azúcar en sangre y ayuda con el dolor de espalda. No es solo para quien quiere "músculos grandes".</p>
      <p>Un mito común: "las mujeres que hacen pesas se ponen enormes". Ganar mucha masa muscular es lento y difícil para cualquiera; lo habitual es ganar fuerza y firmeza, no volumen exagerado.</p>` },
    { titulo: "Armar la rutina: series, repeticiones y días", html: `
      <p class="idea">Para principiantes sanos, el ACSM recomienda <strong>2 a 3 días por semana</strong>, trabajando <strong>todos los grandes grupos musculares</strong>, con <strong>8 a 12 repeticiones</strong> por serie (10 a 15 en mayores o muy desentrenados) y un esfuerzo que haga costar las últimas.</p>
      <p>Las <strong>variables</strong> de una rutina de fuerza son las perillas que podés mover:</p>
      <table>
        <tr><th>Variable</th><th>Para principiantes</th></tr>
        <tr><td>Días por semana</td><td>2 o 3, con al menos un día de descanso entre sesiones para los mismos músculos</td></tr>
        <tr><td>Ejercicios</td><td>6 a 8 que cubran piernas, cadera, empuje, tracción y tronco (los vemos en el módulo 5)</td></tr>
        <tr><td>Series por ejercicio</td><td>Empezar con 1 o 2; la revisión de 2026 aconseja llegar a <strong>al menos 2</strong></td></tr>
        <tr><td>Repeticiones</td><td>8 a 12 (10 a 15 en mayores o muy desentrenados)</td></tr>
        <tr><td>Esfuerzo</td><td>RIR 2 a 3: las últimas cuestan, la técnica sigue bien</td></tr>
        <tr><td>Descanso entre series</td><td>1 a 2 minutos (más si la carga es pesada)</td></tr>
      </table>
      <p>El <strong>volumen</strong> es el total de trabajo: series por repeticiones por carga. Por ejemplo, 2 series de 10 sentadillas con 5 kg son 2 × 10 × 5 = 100 kg de volumen. Para principiantes, más volumen ayuda hasta cierto punto, pero cada serie extra suma un poco menos.</p>
      <p><strong>Lo que dice la evidencia más nueva.</strong> En 2026 el ACSM actualizó su postura sobre fuerza con una revisión de 137 revisiones científicas y más de 30.000 personas. Sus conclusiones principales para adultos sanos:</p>
      <ul>
        <li>Lo central es entrenar <strong>al menos 2 veces por semana</strong>, con <strong>esfuerzo alto</strong> y <strong>todos los grandes músculos</strong>.</li>
        <li>Máquinas o pesas libres (mancuernas, barras) dan resultados parecidos: elegí lo que la persona tenga y disfrute.</li>
        <li>No hace falta llegar al fallo ni usar planes complicados.</li>
        <li>Muchas formas de entrenar funcionan: con cargas pesadas y pocas repeticiones, o livianas con muchas, si el esfuerzo es alto.</li>
      </ul>
      <p>Por ejemplo, la rutina de Lu en casa, martes y jueves:</p>
      <pre><code>Calentamiento: 5 min de caminata en el lugar y movilidad
1. Sentadilla a la silla        2 × 12   RIR 2-3
2. Puente de glúteos en el piso 2 × 12   RIR 2-3
3. Flexiones en la mesada       2 × 10   RIR 2-3
4. Remo con mochila cargada     2 × 12   RIR 2-3
5. Estocada atrás con apoyo     2 × 8 por pierna
6. Plancha en antebrazos        2 × 20 segundos
Descanso: 1 minuto entre series</code></pre>
      <p>Todo eso entra en unos 30 minutos y no necesita gimnasio.</p>` },
    { titulo: "Cómo progresar: la doble progresión", html: `
      <p class="idea">La forma más simple y segura de aplicar la sobrecarga progresiva es la <strong>doble progresión</strong>: primero subís las repeticiones dentro de un rango; cuando llegás arriba, subís un poco la carga y volvés abajo del rango.</p>
      <p>Funciona así, con un rango de 8 a 12 repeticiones:</p>
      <ol>
        <li>Elegís una carga con la que salgan 8 repeticiones con RIR 2 o 3.</li>
        <li>Cada sesión intentás sumar 1 o 2 repeticiones, con buena técnica.</li>
        <li>Cuando hacés 12 en todas las series, y te pasa en 2 sesiones seguidas, subís la carga.</li>
        <li>Con la carga nueva volvés a 8 repeticiones y empezás de nuevo.</li>
      </ol>
      <p>¿Cuánto subir? El ACSM habla de <strong>2 a 10 %</strong> de la carga. Con pesos chicos, el salto mínimo que tengas (por ejemplo, de 4 a 5 kg) puede ser más que eso; en ese caso, quedate más tiempo en 12 repeticiones o bajá más lento antes de subir.</p>
      <pre><code>Remo con mancuerna de Rubén (rango 10 a 15, por ser mayor)
Semana 1:  4 kg   2 × 10   RIR 3
Semana 2:  4 kg   2 × 12   RIR 3
Semana 3:  4 kg   2 × 14   RIR 2
Semana 4:  4 kg   2 × 15   RIR 2   ← segunda sesión seguida en 15
Semana 5:  5 kg   2 × 10   RIR 2   ← sube la carga, vuelve a 10</code></pre>
      <p>Por ejemplo, si en casa no hay mancuernas más pesadas, hay otras formas de progresar sin cambiar el peso:</p>
      <ul>
        <li>Bajar más lento (3 o 4 segundos para bajar).</li>
        <li>Hacer el ejercicio más difícil: flexiones de la mesada al respaldo del sillón, y después al piso con rodillas apoyadas.</li>
        <li>Agregar una serie más.</li>
        <li>Pasar de dos piernas a una (de sentadilla a estocada).</li>
      </ul>
      <p><strong>Señales de que te pasaste:</strong> la técnica se rompe (la espalda se arquea, las rodillas se van hacia adentro), aparece dolor en una articulación (no el ardor del músculo), o al día siguiente el cansancio no deja hacer la vida normal. En esos casos se vuelve a la carga anterior.</p>
      <p><strong>Seguridad con el equipo:</strong> revisá que las mancuernas tengan los discos bien ajustados, usá los seguros en las barras, dejá espacio libre alrededor y no dejes pesas en el piso donde alguien pueda tropezar. Para levantar algo del piso, acercalo al cuerpo y doblá las rodillas y la cadera.</p>` },
  ],
  practica: [
    "Escribí una tabla con los 5 principios del entrenamiento y un ejemplo propio de cada uno.",
    "Armá una rutina de 6 ejercicios para 2 días por semana con series, repeticiones, RIR y descanso, y calculá cuántos minutos dura.",
    "Calculá el volumen de 2 ejercicios de tu rutina (series × repeticiones × kilos) y anotalo.",
    "Registrá durante 3 sesiones un ejercicio con doble progresión: anotá carga, repeticiones y RIR, y marcá cuándo te tocaría subir.",
  ],
  recursos: [
    { t: "ACSM 2026: prescripción del entrenamiento de fuerza en adultos sanos (texto completo gratis, en inglés)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12965823" },
    { t: "ACSM 2009: modelos de progresión en el entrenamiento de fuerza (resumen en PubMed)", url: "https://pubmed.ncbi.nlm.nih.gov/19204579/" },
    { t: "MedlinePlus: cómo evitar lesiones relacionadas con el ejercicio", url: "https://medlineplus.gov/spanish/ency/patientinstructions/000859.htm" },
  ],
  quiz: [
    { q: "Lu hace desde hace un mes las mismas 10 flexiones en la mesada y ya le resultan fáciles. ¿Qué principio tenés que aplicar?", opciones: ["Reversibilidad", "Sobrecarga progresiva: hacerlas un poco más difíciles", "Especificidad", "Descanso total"], correcta: 1, explicacion: "Si el estímulo no sube, se estanca. Reversibilidad tienta porque también habla de cambios, pero se refiere a perder lo ganado al dejar." },
    { q: "Rubén quiere subir la escalera de su casa sin cansarse. ¿Qué principio te dice que entrene subir escalones?", opciones: ["Especificidad", "Reversibilidad", "Recuperación", "Volumen"], correcta: 0, explicacion: "Mejorás en lo que entrenás. Volumen tienta porque más trabajo parece más útil, pero si es de brazos no ayuda tanto a subir escaleras." },
    { q: "Querés entrenar fuerza 2 días por semana con los mismos ejercicios. ¿Qué días elegís?", opciones: ["Lunes y martes", "Sábado y domingo", "Martes y jueves", "Jueves y viernes"], correcta: 2, explicacion: "Así hay un día de descanso entre sesiones de los mismos músculos. Días seguidos tientan por organización, pero no dejan recuperar." },
    { q: "Después de un mes sin entrenar por una gripe, una persona vuelve. ¿Qué hacés?", opciones: ["Sigue con la última carga", "Le subís la carga para recuperar", "La hacés empezar de cero total", "Retoma con menos carga y vuelve a subir de a poco"], correcta: 3, explicacion: "Por reversibilidad perdió parte de lo ganado. Seguir con la última carga tienta porque ya la manejaba, pero hoy puede ser demasiado." },
    { q: "Según el ACSM, ¿cuántas repeticiones por serie convienen para principiantes sanos?", opciones: ["Las que salgan hasta el fallo", "1 a 3", "30 a 50", "8 a 12"], correcta: 3, explicacion: "8 a 12 (10 a 15 en mayores o muy desentrenados). 1 a 3 tienta porque se ve en levantadores, pero es para experimentados con objetivos de fuerza máxima." },
    { q: "Tu amiga solo tiene mancuernas y le dijeron que sin máquinas no progresa. ¿Qué le decís?", opciones: ["Que tiene razón", "Que necesita barra olímpica", "Que la revisión del ACSM de 2026 encontró resultados parecidos con máquinas y con pesas libres", "Que solo sirven las bandas elásticas"], correcta: 2, explicacion: "El tipo de equipo no cambió los resultados de forma consistente. \"Tiene razón\" tienta porque los gimnasios lo repiten, pero la evidencia no lo respalda." },
    { q: "Hacés 2 series de 10 sentadillas con 5 kg. ¿Cuál es el volumen?", opciones: ["17", "100 kg", "50 kg", "20 kg"], correcta: 1, explicacion: "2 × 10 × 5 = 100 kg. 50 tienta porque es una sola serie, pero el volumen suma todas." },
    { q: "Con doble progresión en rango 8 a 12, Lu hizo 12 en todas las series 2 sesiones seguidas. ¿Qué hacés?", opciones: ["Subís la carga un poco y vuelve a 8 repeticiones", "Pasa a 20 repeticiones con la misma carga", "Dobla la carga", "La dejás igual"], correcta: 0, explicacion: "Es la señal para subir la carga y volver al piso del rango. Doblar la carga tienta porque avanza rápido, pero es un salto peligroso." },
    { q: "Rubén usa 4 kg en el remo y no tenés mancuernas más pesadas. Ya hace 15 repeticiones cómodas. ¿Cómo progresa?", opciones: ["No puede progresar", "Que use una pesa de 10 kg que tiene el vecino", "Que deje de hacer remo", "Bajar más lento o agregar una serie"], correcta: 3, explicacion: "Se puede hacer más difícil sin cambiar el peso. La pesa de 10 kg tienta porque es carga, pero más que duplicar es un salto peligroso." },
    { q: "Si durante una serie las rodillas de Lu empiezan a irse hacia adentro y aparece dolor en la rodilla, ¿qué hacés?", opciones: ["Termina la serie igual", "Corta la serie y vuelve a la carga anterior", "Le pedís que vaya más rápido", "Le das un antiinflamatorio"], correcta: 1, explicacion: "Técnica rota y dolor articular son señales de que se pasó. Terminar la serie tienta por completar, pero arriesga una lesión." },
    { q: "¿Cuánto descanso entre series conviene en general para principiantes?", opciones: ["10 segundos", "10 minutos", "1 a 2 minutos", "Nada"], correcta: 2, explicacion: "1 a 2 minutos permite repetir la serie con buena técnica. Nada de descanso tienta porque ahorra tiempo, pero la segunda serie sale peor." },
    { q: "Vas a dejar una barra cargada con discos en el soporte. ¿Qué revisás?", opciones: ["Que los discos tengan los seguros puestos y que no queden pesas en el paso", "Que la barra brille", "Que esté inclinada", "Nada, ya está en el soporte"], correcta: 0, explicacion: "Los seguros evitan que se deslicen los discos y el paso libre evita tropiezos. \"Ya está en el soporte\" tienta, pero un disco suelto se puede caer al sacarla." },
  ],
},
{
  id: "tecnica",
  icono: "🦵",
  titulo: "Técnica de los movimientos básicos",
  nivel: "Intermedio",
  objetivos: [
    "Reconocer los seis patrones de movimiento y elegir una versión para cada nivel",
    "Enseñar la sentadilla y la bisagra de cadera y corregir sus errores comunes",
    "Enseñar empujes, tracciones y plancha con una respiración segura",
  ],
  lecciones: [
    { titulo: "Los seis patrones de movimiento", html: `
      <p class="idea">Casi todos los ejercicios de fuerza son variantes de <strong>seis patrones de movimiento</strong>. Si una rutina tiene al menos uno de cada uno, trabaja todo el cuerpo, que es lo que piden la OMS y el ACSM.</p>
      <p>Un <strong>patrón de movimiento</strong> es una forma básica de moverse que usamos todo el día. Por ejemplo, sentarse y pararse de una silla es el mismo patrón que la sentadilla del gimnasio. Por eso entrenarlos ayuda en la vida diaria.</p>
      <table>
        <tr><th>Patrón</th><th>En la vida diaria</th><th>Nivel 1 (casa)</th><th>Nivel 2</th><th>Nivel 3</th></tr>
        <tr><td><strong>Sentadilla</strong></td><td>Sentarse y pararse</td><td>Sentadilla a la silla</td><td>Sentadilla sosteniendo un bidón</td><td>Sentadilla con mancuernas o barra</td></tr>
        <tr><td><strong>Bisagra de cadera</strong></td><td>Levantar algo del piso</td><td>Puente de glúteos en el piso</td><td>Bisagra con palo de escoba en la espalda</td><td>Peso muerto con mancuernas</td></tr>
        <tr><td><strong>Empuje</strong></td><td>Empujar una puerta pesada</td><td>Flexiones contra la pared</td><td>Flexiones en la mesada</td><td>Flexiones en el piso</td></tr>
        <tr><td><strong>Tracción</strong></td><td>Tirar de una puerta, cargar bolsas</td><td>Remo con banda elástica</td><td>Remo con mochila cargada</td><td>Remo con mancuerna o en máquina</td></tr>
        <tr><td><strong>Una pierna</strong></td><td>Subir escalones, caminar</td><td>Subir un escalón agarrado de la baranda</td><td>Estocada atrás con apoyo</td><td>Estocada caminando</td></tr>
        <tr><td><strong>Tronco</strong></td><td>Mantenerse firme al cargar algo</td><td>Plancha contra la mesada</td><td>Plancha en antebrazos</td><td>Caminata llevando un peso en una mano</td></tr>
      </table>
      <p>🗂️ Para cada patrón hay muchas más variantes, con fotos, en la <a href="ejercicios.html">biblioteca de ejercicios</a> del curso.</p>
      <p>El <strong>tronco</strong> (o "core", en inglés) son los músculos que rodean la columna: abdominales, espalda baja, cola y diafragma. Su trabajo principal es mantener la columna firme mientras los brazos y las piernas se mueven.</p>
      <p>Por ejemplo, Rubén empieza todo en nivel 1. Lu arranca en nivel 1 en bisagra (es el patrón más difícil de aprender) y en nivel 2 en el resto. Cuando un nivel sale con buena técnica en todas las repeticiones y RIR 3 o más, pasa al siguiente.</p>
      <p><strong>Cómo se enseña un ejercicio</strong>, en cuatro pasos que usan los entrenadores:</p>
      <ol>
        <li><strong>Mostrar:</strong> hacelo vos, en silencio, de frente y de costado.</li>
        <li><strong>Explicar</strong> con una o dos indicaciones cortas, no diez. "Cola atrás, pecho alto" sirve más que una clase de anatomía.</li>
        <li><strong>Probar:</strong> la persona hace 3 a 5 repeticiones mientras mirás.</li>
        <li><strong>Corregir</strong> de a una cosa, empezando por la que puede lastimar.</li>
      </ol>
      <p>Filmar una serie con el celular de costado (con permiso de la persona) ayuda mucho: la persona ve lo que vos ves.</p>` },
    { titulo: "Sentadilla y bisagra de cadera", video: { id: "BjixzWEw4EY", t: "¿Cómo hacer sentadillas correctamente? Bien y mal hechas · FisioOnline (4:56)" }, html: `
      <p class="idea">En la <strong>sentadilla</strong> se doblan mucho las rodillas y la cadera a la vez, con el tronco bastante derecho. En la <strong>bisagra de cadera</strong> la cadera va hacia atrás, las rodillas se doblan poco y el tronco se inclina hacia adelante con la espalda recta. Parecen iguales, pero no lo son.</p>
      <table>
        <tr><th></th><th>Sentadilla</th><th>Bisagra de cadera</th></tr>
        <tr><td>Rodillas</td><td>Se doblan mucho</td><td>Se doblan poco, un poco flojas</td></tr>
        <tr><td>Cadera</td><td>Baja</td><td>Va hacia atrás, como cerrando una puerta con la cola</td></tr>
        <tr><td>Tronco</td><td>Bastante derecho</td><td>Inclinado hacia adelante, espalda recta</td></tr>
        <tr><td>Músculos principales</td><td>Muslos de adelante y cola</td><td>Cola y parte de atrás del muslo</td></tr>
      </table>
      <p><strong>Sentadilla a la silla, paso a paso:</strong></p>
      <ol>
        <li>Pies al ancho de la cadera o un poco más, puntas apenas hacia afuera.</li>
        <li>Llevá la cola hacia atrás y abajo, como para sentarte.</li>
        <li>Las rodillas van en la misma dirección que las puntas de los pies.</li>
        <li>Tocá la silla apenas, sin desplomarte, y subí empujando el piso con todo el pie.</li>
      </ol>
      <p><strong>Errores comunes de la sentadilla:</strong> rodillas que se van hacia adentro (corregí con "rodillas hacia afuera, como abriendo el piso"), talones que se levantan (bajá menos o separá un poco más los pies) y desplomarse en la silla. Un mito: "las rodillas nunca pueden pasar la punta del pie". En la mayoría de las personas pasar un poco es normal y seguro; lo que importa es que el pie quede entero apoyado y la rodilla siga la dirección del pie.</p>
      <p><strong>Bisagra con palo de escoba:</strong> apoyá un palo en la espalda tocando tres puntos: nuca, entre los omóplatos y la cola. Llevá la cadera hacia atrás inclinando el tronco. Si el palo se despega de alguno de los tres puntos, la espalda se está curvando. Por ejemplo, Lu al principio despegaba el palo de la cola: estaba doblando la espalda en vez de llevar la cadera atrás. Con la indicación "cerrá una puerta con la cola" lo corrigió en dos series.</p>
      <p><strong>Seguridad:</strong> no se levanta peso del piso con la espalda redondeada, sobre todo con carga pesada. Si la persona no puede mantener la espalda recta, se queda con el puente de glúteos y el palo hasta aprender. Ante dolor de espalda que baja por la pierna, se para y se deriva.</p>` },
    { titulo: "Empujes, tracciones, plancha y respiración", video: { id: "AD1YG9b88bk", t: "Cómo hacer correctamente la plancha y errores más frecuentes · FisioOnline (8:44)" }, html: `
      <p class="idea">En empujes, tracciones y plancha, el cuerpo funciona como una tabla: <strong>cabeza, espalda y cadera en línea</strong>. Y se respira: soltar el aire en el esfuerzo y tomarlo al volver, <strong>sin aguantar la respiración</strong> mucho tiempo.</p>
      <p><strong>Flexiones (empuje):</strong></p>
      <ul>
        <li>Manos un poco más anchas que los hombros, a la altura del pecho.</li>
        <li>Codos a unos 45 grados del cuerpo, no abiertos en cruz.</li>
        <li>Cuerpo en línea: ni la cadera colgando ni la cola para arriba.</li>
        <li>Cuanto más alta la superficie (pared, mesada, sillón), más fácil.</li>
      </ul>
      <p><strong>Remo (tracción):</strong> con una mano y una rodilla apoyadas en una silla, espalda recta, tirá de la mochila o la mancuerna hacia la cadera llevando el codo atrás, sin girar el tronco. Pensá en "guardar el omóplato en el bolsillo de atrás".</p>
      <p><strong>Plancha (tronco):</strong> antebrazos en el piso, codos debajo de los hombros, cuerpo en línea. Apretá la cola y la panza como si te fueran a dar un golpecito. Si la cadera se hunde o duele la espalda baja, apoyá las rodillas o hacela contra la mesada. Es mejor 20 segundos bien hechos que un minuto mal.</p>
      <p><strong>La respiración.</strong> Aguantar el aire y hacer fuerza a la vez se llama <strong>maniobra de Valsalva</strong>. Sube mucho la presión arterial durante el esfuerzo. Los levantadores experimentados la usan en cargas muy pesadas, pero para principiantes, y sobre todo para personas con presión alta o problemas del corazón, la regla es:</p>
      <pre><code>Soltar el aire  → en la parte difícil (subir de la sentadilla, empujar)
Tomar el aire   → en la parte fácil (bajar)
Nunca           → aguantar el aire durante toda la serie</code></pre>
      <p>Por ejemplo, Caro escucha a Rubén y se da cuenta de que en el remo se pone colorado y no respira. Le pide que cuente en voz alta las repeticiones: hablando, es imposible aguantar el aire.</p>
      <p><strong>Bandas elásticas:</strong> revisá que no tengan cortes ni zonas finas antes de usarlas, anclalas en algo firme (no en una puerta que se pueda abrir hacia vos) y no las estires apuntando a la cara.</p>` },
  ],
  practica: [
    "Escribí una rutina con un ejercicio de cada uno de los 6 patrones, en el nivel que te corresponda, y anotá series y repeticiones.",
    "Filmate de costado haciendo 5 sentadillas a la silla y compará el video con los 4 pasos de la lección: anotá qué paso falló.",
    "Probá la bisagra con el palo de escoba 2 series de 8 y anotá en cuántas repeticiones se despegó el palo de alguno de los 3 puntos.",
    "Hacé 3 planchas: medí cuántos segundos aguantás con buena técnica y anotá en qué momento la cadera empezó a hundirse.",
  ],
  recursos: [
    { t: "ACE: biblioteca de ejercicios con fotos y pasos (en inglés)", url: "https://www.acefitness.org/resources/everyone/exercise-library/" },
    { t: "ACSM 2026: grupos musculares y patrones a cubrir en la semana (texto completo, en inglés)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12965823" },
    { t: "MedlinePlus: ejercicio y condición física", url: "https://medlineplus.gov/spanish/exerciseandphysicalfitness.html" },
  ],
  quiz: [
    { q: "Si una rutina tiene sentadilla, flexiones y plancha, ¿qué patrones le faltan para cubrir todo el cuerpo?", opciones: ["Ninguno", "Bisagra de cadera, tracción y una pierna", "Solo tracción", "Solo correr"], correcta: 1, explicacion: "Faltan tres de los seis patrones. \"Solo tracción\" tienta porque es el que más se olvida, pero también faltan la bisagra y el trabajo a una pierna." },
    { q: "Tu papá tiene que aprender a levantar cajones del piso sin lastimarse. ¿Qué patrón entrenás?", opciones: ["Empuje", "Plancha lateral", "Bisagra de cadera", "Flexiones"], correcta: 2, explicacion: "Levantar del piso es una bisagra. El empuje tienta porque se usa fuerza de brazos, pero el movimiento principal es de cadera." },
    { q: "Ves que a Lu se le van las rodillas hacia adentro en la sentadilla. ¿Qué indicación le das?", opciones: ["\"Rodillas hacia afuera, siguiendo la punta de los pies\"", "\"Juntá más las rodillas\"", "\"Bajá más rápido\"", "\"Levantá los talones\""], correcta: 0, explicacion: "La rodilla tiene que seguir la dirección del pie. Juntar las rodillas tienta porque parece más prolijo, pero empeora el error." },
    { q: "Alguien te dice que en la sentadilla las rodillas nunca pueden pasar la punta del pie. ¿Qué le contestás?", opciones: ["Que tiene razón siempre", "Que nunca hay que doblar las rodillas", "Que la sentadilla es peligrosa", "Que pasar un poco es normal en la mayoría; importa el pie apoyado y la rodilla siguiendo el pie"], correcta: 3, explicacion: "Es un mito muy difundido. \"Tiene razón siempre\" tienta porque se repite mucho, pero obliga a posturas raras sin beneficio." },
    { q: "Durante la bisagra con el palo, a Lu se le despega de la cola. ¿Qué está pasando?", opciones: ["Está doblando la espalda en vez de llevar la cadera atrás", "Lo está haciendo perfecto", "Tiene el palo muy largo", "Está respirando mal"], correcta: 0, explicacion: "El palo despegado muestra que la columna se curva. \"Está perfecto\" tienta porque se inclina, pero lo hace con la espalda, no con la cadera." },
    { q: "Tenés que enseñar un ejercicio nuevo. ¿Qué orden seguís?", opciones: ["Explicar 10 detalles y después mostrar", "Mostrar, explicar con 1 o 2 indicaciones, probar y corregir de a una cosa", "Que lo haga solo mirando un video", "Corregir todo a la vez"], correcta: 1, explicacion: "Mostrar, explicar corto, probar y corregir. Explicar muchos detalles tienta porque parece completo, pero la persona no puede atender a todo a la vez." },
    { q: "Rubén tiene presión alta y en el remo se pone colorado sin respirar. ¿Qué hacés?", opciones: ["Le pedís que aguante más el aire para hacer más fuerza", "Le subís la carga", "Le pedís que cuente las repeticiones en voz alta y suelte el aire al tirar", "Lo dejás, es normal"], correcta: 2, explicacion: "Aguantar el aire (Valsalva) sube mucho la presión. Aguantar para hacer más fuerza tienta porque lo hacen levantadores, pero en él es riesgoso." },
    { q: "Durante la plancha, a Lu se le hunde la cadera y le duele la espalda baja. ¿Qué cambiás?", opciones: ["Que aguante un minuto más", "Que levante una pierna", "Que la haga con los ojos cerrados", "Que apoye las rodillas o la haga contra la mesada"], correcta: 3, explicacion: "Una versión más fácil permite mantener la línea sin dolor. Aguantar más tienta para ganar resistencia, pero refuerza la mala postura." },
    { q: "¿Qué superficie hace más fáciles las flexiones?", opciones: ["El piso", "Una más alta, como la pared o la mesada", "Una más baja que el piso", "Cualquiera da igual"], correcta: 1, explicacion: "Cuanto más alto el apoyo de las manos, menos peso cargás. El piso tienta porque es la flexión \"de verdad\", pero es la más difícil." },
    { q: "Vas a usar una banda elástica. ¿Qué revisás?", opciones: ["Que no tenga cortes, anclarla en algo firme y no estirarla apuntando a la cara", "Solo el color", "Que esté atada al picaporte de una puerta que abre hacia vos", "Nada"], correcta: 0, explicacion: "Una banda cortada o mal anclada puede golpearte. La puerta tienta porque es cómoda, pero si se abre, la banda sale disparada." },
    { q: "¿Qué es el tronco o \"core\"?", opciones: ["Solo los abdominales que se ven", "Los músculos de los brazos", "Los músculos que rodean la columna y la mantienen firme", "La parte de arriba de la espalda"], correcta: 2, explicacion: "Incluye abdominales, espalda baja, cola y diafragma. \"Solo los abdominales\" tienta porque es lo que se ve, pero el tronco es todo el cinturón." },
    { q: "Si una persona siente un dolor de espalda que le baja por la pierna haciendo la bisagra, ¿qué hacés?", opciones: ["Que siga con menos peso", "Que estire fuerte la pierna", "Que haga sentadillas en lugar de bisagra", "Parás y la derivás al médico o al kinesiólogo"], correcta: 3, explicacion: "Un dolor que baja por la pierna puede ser de un nervio y necesita diagnóstico. Seguir con menos peso tienta porque parece cuidarla, pero no sabés qué tiene." },
  ],
},
{
  id: "rutinas",
  icono: "🗂️",
  titulo: "Biblioteca de ejercicios y cómo armar rutinas",
  nivel: "Intermedio",
  objetivos: [
    "Elegir ejercicios para cada músculo y cada patrón según el equipo disponible: casa, plaza o gimnasio",
    "Ordenar una sesión y elegir cómo repartir la semana (cuerpo completo, torso y piernas, empuje, tracción y piernas)",
    "Ajustar repeticiones, series, descanso y volumen semanal según el objetivo: salud, músculo, fuerza, resistencia o potencia",
  ],
  lecciones: [
    { titulo: "Catálogo de piernas y cadera", html: `
      <p class="idea">Para cada patrón hay muchas variantes. Elegís la que se adapta al <strong>equipo</strong> que hay, al <strong>nivel</strong> de la persona y a lo que <strong>le duele o no</strong>. Conocer varias te deja cambiar un ejercicio sin perder el objetivo.</p>
      <p>Dos palabras que vas a ver en todos los manuales: un ejercicio <strong>multiarticular</strong> (o compuesto) mueve varias articulaciones a la vez, como la sentadilla (cadera, rodilla y tobillo); uno <strong>monoarticular</strong> (o de aislamiento) mueve una sola, como la extensión de rodilla en máquina. Los multiarticulares son la base de la rutina; los de aislamiento completan.</p>
      <table>
        <tr><th>Ejercicio</th><th>Equipo</th><th>Músculos principales</th><th>Clave técnica</th></tr>
        <tr><td colspan="4"><strong>Sentadilla</strong></td></tr>
        <tr><td>Sentadilla a la silla o al cajón</td><td>Silla</td><td>Muslo de adelante (cuádriceps) y glúteos</td><td>Tocar apenas, sin desplomarse</td></tr>
        <tr><td>Sentadilla copa (goblet)</td><td>Una mancuerna, pesa rusa o bidón al pecho</td><td>Cuádriceps y glúteos</td><td>El peso pegado al pecho ayuda a mantener el tronco derecho</td></tr>
        <tr><td>Prensa de piernas</td><td>Máquina</td><td>Cuádriceps y glúteos</td><td>No despegar la cola del respaldo al bajar</td></tr>
        <tr><td>Sentadilla con barra</td><td>Barra y jaula con seguros</td><td>Cuádriceps, glúteos y tronco</td><td>Solo con técnica aprendida y los seguros a la altura justa</td></tr>
        <tr><td colspan="4"><strong>Bisagra de cadera</strong></td></tr>
        <tr><td>Puente de glúteos</td><td>Piso</td><td>Glúteos y parte de atrás del muslo (isquiotibiales)</td><td>Subir apretando la cola, sin arquear la espalda</td></tr>
        <tr><td>Empuje de cadera (hip thrust)</td><td>Banco o sillón firme, peso sobre la cadera</td><td>Glúteos</td><td>La espalda apoyada en el borde; mentón hacia el pecho</td></tr>
        <tr><td>Peso muerto rumano</td><td>Mancuernas o barra</td><td>Isquiotibiales, glúteos y espalda baja</td><td>Rodillas apenas flojas, el peso baja pegado a las piernas</td></tr>
        <tr><td>Balanceo con pesa rusa (swing)</td><td>Pesa rusa</td><td>Glúteos e isquiotibiales</td><td>El impulso sale de la cadera, no de los brazos; solo cuando la bisagra ya sale bien</td></tr>
        <tr><td colspan="4"><strong>Una pierna</strong></td></tr>
        <tr><td>Subida al escalón</td><td>Escalón o cajón firme</td><td>Cuádriceps y glúteos</td><td>Empujar con la pierna de arriba, no impulsarse con la de abajo</td></tr>
        <tr><td>Estocada atrás</td><td>Peso del cuerpo o mancuernas</td><td>Cuádriceps y glúteos</td><td>La rodilla de atrás baja cerca del piso, sin golpearlo</td></tr>
        <tr><td>Sentadilla búlgara</td><td>Pie de atrás sobre un banco</td><td>Cuádriceps y glúteos</td><td>Más difícil: necesita buen equilibrio</td></tr>
        <tr><td colspan="4"><strong>Aislamiento</strong></td></tr>
        <tr><td>Elevación de talones</td><td>Escalón y pared para apoyarse</td><td>Pantorrillas (gemelos)</td><td>Bajar lento hasta estirar</td></tr>
        <tr><td>Extensión de rodilla y curl de piernas</td><td>Máquinas</td><td>Cuádriceps; isquiotibiales</td><td>Movimiento controlado, sin golpes</td></tr>
      </table>
      <p>🗂️ Cada ejercicio, con fotos y pasos, está en la <a href="ejercicios.html">biblioteca de ejercicios</a> (203 en total): <a href="ejercicios.html#sentadilla">sentadilla (13)</a> · <a href="ejercicios.html#bisagra">bisagra de cadera (21)</a> · <a href="ejercicios.html#unapierna">una pierna (15)</a> · <a href="ejercicios.html#aislpiernas">aislamiento y pantorrillas (15)</a>. Podés filtrar por lugar (casa, plaza o gimnasio) y por nivel, e imprimir la lista.</p>
      <p>Por ejemplo, a Rubén la sentadilla copa le molesta la rodilla derecha. Caro no saca el patrón: lo cambia por subida al escalón bajo, que a él no le duele, y sigue trabajando las mismas piernas. Si el dolor sigue en cualquier variante, ahí se deriva.</p>` },
    { titulo: "Catálogo de torso, brazos y tronco", video: { id: "Qq6eCPXhXqY", t: "Rutina breve de ejercicios de fuerza · Kinesiología UC (13:13)" }, html: `
      <p class="idea">El torso se organiza en <strong>empujes y tracciones</strong>, cada uno <strong>horizontal</strong> (hacia adelante o hacia atrás) o <strong>vertical</strong> (hacia arriba o hacia abajo). La revisión del ACSM de 2026 propone cubrir esas direcciones en la semana para trabajar todos los grandes músculos.</p>
      <table>
        <tr><th>Ejercicio</th><th>Equipo</th><th>Músculos principales</th><th>Clave técnica</th></tr>
        <tr><td colspan="4"><strong>Empuje horizontal</strong></td></tr>
        <tr><td>Flexiones (pared, mesada, piso)</td><td>Ninguno</td><td>Pecho, hombros y tríceps</td><td>Cuerpo en línea, codos a 45 grados</td></tr>
        <tr><td>Press de pecho con mancuernas</td><td>Banco y mancuernas</td><td>Pecho, hombros y tríceps</td><td>Bajar hasta la altura del pecho, sin rebotar</td></tr>
        <tr><td colspan="4"><strong>Empuje vertical</strong></td></tr>
        <tr><td>Press de hombros sentado</td><td>Mancuernas o botellas cargadas</td><td>Hombros y tríceps</td><td>Sin arquear la espalda baja; parar si duele el hombro</td></tr>
        <tr><td>Flexión pica</td><td>Ninguno</td><td>Hombros y tríceps</td><td>Cadera alta, cabeza baja entre las manos; nivel avanzado</td></tr>
        <tr><td colspan="4"><strong>Tracción horizontal</strong></td></tr>
        <tr><td>Remo con banda o mochila</td><td>Banda elástica o mochila</td><td>Espalda media y bíceps</td><td>Codos atrás, omóplatos juntos</td></tr>
        <tr><td>Remo invertido en barra baja</td><td>Barra baja firme de plaza</td><td>Espalda y bíceps</td><td>Cuanto más vertical el cuerpo, más fácil; revisar que la barra esté firme</td></tr>
        <tr><td>Remo con mancuerna o en polea</td><td>Mancuerna o máquina</td><td>Espalda y bíceps</td><td>Sin girar el tronco</td></tr>
        <tr><td colspan="4"><strong>Tracción vertical</strong></td></tr>
        <tr><td>Jalón al pecho</td><td>Máquina con polea</td><td>Dorsales y bíceps</td><td>Llevar la barra al pecho, no detrás de la nuca</td></tr>
        <tr><td>Dominada asistida</td><td>Barra alta y banda elástica gruesa</td><td>Dorsales y bíceps</td><td>Bajar controlado; la banda bien enganchada</td></tr>
        <tr><td colspan="4"><strong>Brazos (aislamiento)</strong></td></tr>
        <tr><td>Curl de bíceps</td><td>Mancuernas o banda</td><td>Bíceps</td><td>Codos quietos al costado</td></tr>
        <tr><td>Extensión de tríceps</td><td>Mancuerna o banda</td><td>Tríceps</td><td>Solo se mueve el antebrazo</td></tr>
        <tr><td>Elevaciones laterales</td><td>Mancuernas livianas</td><td>Hombros</td><td>Subir hasta la altura del hombro, no más</td></tr>
        <tr><td colspan="4"><strong>Tronco</strong></td></tr>
        <tr><td>Plancha frontal y lateral</td><td>Piso</td><td>Abdominales y oblicuos</td><td>Cuerpo en línea</td></tr>
        <tr><td>Bicho muerto (dead bug)</td><td>Piso</td><td>Abdominales</td><td>Espalda baja pegada al piso mientras se estiran brazo y pierna contrarios</td></tr>
        <tr><td>Perro-pájaro (bird dog)</td><td>Piso, en cuatro apoyos</td><td>Espalda baja y glúteos</td><td>Estirar brazo y pierna contrarios sin que gire la cadera</td></tr>
        <tr><td>Caminata del granjero</td><td>Dos bolsas, bidones o mancuernas</td><td>Tronco, agarre y hombros</td><td>Caminar derecho, sin inclinarse</td></tr>
      </table>
      <p>🗂️ En la biblioteca: <a href="ejercicios.html#empujeh">empuje horizontal (21)</a> · <a href="ejercicios.html#empujev">empuje vertical (11)</a> · <a href="ejercicios.html#tracch">tracción horizontal (18)</a> · <a href="ejercicios.html#traccv">tracción vertical (11)</a> · <a href="ejercicios.html#brazos">brazos y hombros (26)</a> · <a href="ejercicios.html#tronco">tronco (18)</a>.</p>
      <p>Por ejemplo, en la plaza de la cuadra de Lu hay barras a dos alturas. Con la baja hace remo invertido (tracción horizontal) y con la alta, colgada unos segundos con los pies apoyados en un banco, empieza a preparar la dominada. Antes de usarlas, Caro las sacude para ver que estén firmes.</p>
      <p><strong>Ejercicios que conviene evitar o dejar para más adelante</strong> con principiantes: jalón o press por detrás de la nuca (fuerza mucho el hombro), fondos entre bancos con los hombros muy abajo, y abdominales con tirones del cuello. Casi siempre hay una variante más segura que trabaja lo mismo.</p>` },
    { titulo: "Armar la rutina según días, lugar y objetivo", html: `
      <p class="idea">Una rutina se arma en tres decisiones: <strong>cómo repartir la semana</strong>, <strong>en qué orden van los ejercicios</strong> y <strong>cuántas repeticiones y series</strong> según el objetivo. Para la mayoría, conviene trabajar cada músculo <strong>2 veces por semana</strong>.</p>
      <p><strong>1. Repartir la semana.</strong> Una revisión de Schoenfeld y otros (2016) encontró que entrenar cada grupo muscular 2 veces por semana da más crecimiento muscular que 1 sola vez.</p>
      <table>
        <tr><th>Días disponibles</th><th>División</th><th>Para quién</th></tr>
        <tr><td>2 o 3</td><td><strong>Cuerpo completo</strong>: todo el cuerpo en cada sesión (rutinas A y B que se alternan)</td><td>Principiantes y casi todo el mundo</td></tr>
        <tr><td>4</td><td><strong>Torso y piernas</strong>: lunes torso, martes piernas, jueves torso, viernes piernas</td><td>Intermedios con tiempo</td></tr>
        <tr><td>5 o 6</td><td><strong>Empuje, tracción y piernas</strong>, dos veces por semana</td><td>Avanzados con mucha experiencia</td></tr>
      </table>
      <p><strong>2. Ordenar la sesión.</strong> Después del calentamiento: primero los multiarticulares y los más técnicos (cuando la persona está fresca), después los de aislamiento, y el tronco al final. Para ahorrar tiempo se puede hacer una <strong>superserie</strong>: alternar dos ejercicios que no usan los mismos músculos, como flexiones y remo, descansando entre pares.</p>
      <p><strong>3. Ajustar al objetivo.</strong> Una revisión de 2021 (Schoenfeld, Grgic y otros) mostró que el músculo crece con un rango amplio de repeticiones si las series terminan cerca del fallo; la fuerza máxima sí pide cargas pesadas.</p>
      <table>
        <tr><th>Objetivo</th><th>Repeticiones</th><th>Esfuerzo</th><th>Descanso</th><th>Volumen</th></tr>
        <tr><td>Salud general</td><td>8 a 15</td><td>RIR 2 a 3</td><td>1 a 2 min</td><td>2 series por ejercicio, 2 o 3 días</td></tr>
        <tr><td>Más músculo (hipertrofia)</td><td>6 a 30, sobre todo 6 a 15</td><td>RIR 0 a 3</td><td>1,5 a 3 min</td><td>Unas 10 a 20 series por músculo por semana</td></tr>
        <tr><td>Fuerza máxima</td><td>1 a 6, cargas pesadas</td><td>RIR 1 a 3</td><td>2 a 5 min</td><td>Solo con técnica firme y experiencia</td></tr>
        <tr><td>Resistencia muscular</td><td>15 o más</td><td>RIR 1 a 3</td><td>30 a 60 s</td><td>Circuitos</td></tr>
        <tr><td>Potencia en mayores</td><td>6 a 10, carga liviana a moderada</td><td>Lejos del fallo</td><td>1 a 2 min</td><td>Subir rápido y controlado, bajar lento</td></tr>
      </table>
      <p>La <strong>hipertrofia</strong> es el aumento del tamaño del músculo. La <strong>potencia</strong> es hacer fuerza rápido, como pararse ágil de una silla o recuperar el equilibrio al tropezar: en personas mayores se entrena con cargas livianas, subiendo con rapidez y bajando lento. Contar <strong>series semanales por músculo</strong> es sumar todas las series de la semana que lo trabajan: 3 series de sentadilla más 2 de estocada, 2 días, son 10 series de cuádriceps.</p>
      <p>Por ejemplo, las rutinas de Lu y Caro:</p>
      <pre><code>LU · casa y plaza · cuerpo completo A/B, martes, jueves y sábado
A: sentadilla copa con bidón 3×10 · puente 3×12 · flexiones mesada
   + remo invertido (superserie) 3×10 · plancha 3×25 s
B: estocada atrás 3×8 por pierna · peso muerto rumano con mochila 3×10
   · press de hombros con botellas + remo con banda 3×12 · bicho muerto 3×8

CARO · gimnasio · torso/piernas, 4 días · objetivo: más músculo
Torso: press de pecho 3×8 · remo en polea 3×10 · press de hombros 3×10
       · jalón al pecho 3×10 · curl y tríceps 2×12
Piernas: sentadilla con barra 3×6 · peso muerto rumano 3×8 · prensa 2×12
         · curl de piernas 2×12 · pantorrillas 3×12 · plancha lateral 2×30 s</code></pre>
      <p>Si alguien pierde peso con un plan de comida, el objetivo de la fuerza es <strong>conservar el músculo</strong>: se sigue entrenando con esfuerzo alto, y la parte de la comida la arma un licenciado en nutrición.</p>` },
  ],
  practica: [
    "Elegí 2 variantes de cada patrón para tu caso: una para casa y una para el lugar donde entrenarías, y anotalas en una tabla con equipo y nivel.",
    "Armá una rutina A y una B de cuerpo completo con 5 o 6 ejercicios cada una, en el orden correcto, con series, repeticiones y descanso.",
    "Calculá las series semanales por músculo de tu rutina para cuádriceps, glúteos, pecho y espalda, y anotá si quedan entre 10 y 20 para tu objetivo.",
    "Cronometrá tu rutina hecha con superseries y sin ellas, y anotá cuántos minutos ahorrás.",
  ],
  recursos: [
    { t: "Schoenfeld y otros (2021): recomendaciones de carga para fuerza, hipertrofia y resistencia (texto completo gratis, en inglés)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7927075/" },
    { t: "Schoenfeld y otros (2016): volumen semanal de series y aumento del músculo (PubMed)", url: "https://pubmed.ncbi.nlm.nih.gov/27433992/" },
    { t: "Schoenfeld y otros (2016): frecuencia de entrenamiento por grupo muscular (PubMed)", url: "https://pubmed.ncbi.nlm.nih.gov/27102172/" },
    { t: "ACE: biblioteca de ejercicios con fotos y pasos (en inglés)", url: "https://www.acefitness.org/resources/everyone/exercise-library/" },
  ],
  quiz: [
    { q: "Tu papá siente molestia en la rodilla con la sentadilla copa, pero no al subir un escalón bajo. ¿Qué hacés?", opciones: ["Sacás todos los ejercicios de piernas", "Cambiás a subida al escalón y seguís trabajando las piernas; si duele en todo, derivás", "Le subís la carga para que se acostumbre", "Le decís que aguante"], correcta: 1, explicacion: "Se cambia la variante sin perder el patrón. Sacar todo tienta porque parece cuidarlo, pero pierde la fuerza de piernas que más necesita." },
    { q: "Si querés un ejercicio multiarticular para piernas, ¿cuál elegís?", opciones: ["Extensión de rodilla en máquina", "Elevación de talones", "Sentadilla copa", "Curl de bíceps"], correcta: 2, explicacion: "La sentadilla mueve cadera, rodilla y tobillo. La extensión de rodilla tienta porque es de piernas, pero mueve una sola articulación." },
    { q: "Si Lu entrena en una plaza con barras a dos alturas, ¿qué tracción horizontal puede hacer?", opciones: ["Remo invertido en la barra baja, después de revisar que esté firme", "Press de hombros", "Puente de glúteos", "Flexiones de brazos"], correcta: 0, explicacion: "El remo invertido tira hacia el cuerpo en horizontal. Las flexiones tientan porque usan la barra, pero son un empuje, no una tracción." },
    { q: "Tenés una rutina con flexiones, press de pecho y press de hombros. ¿Qué te falta para equilibrar el torso?", opciones: ["Más empujes", "Nada", "Más pantorrillas", "Tracciones horizontales y verticales, como remo y jalón"], correcta: 3, explicacion: "Sin tracciones el torso queda desequilibrado. \"Más empujes\" tienta porque ya funcionan bien, pero agrava la falta de espalda." },
    { q: "Un principiante quiere hacer jalón por detrás de la nuca. ¿Qué le proponés?", opciones: ["Jalón al pecho, que trabaja lo mismo con menos carga para el hombro", "Que lo haga con más peso", "Que lo haga rápido", "Que lo haga igual, todos lo hacen"], correcta: 0, explicacion: "La variante al pecho es más segura para el hombro. \"Todos lo hacen\" tienta, pero fuerza el hombro sin beneficio extra." },
    { q: "Lu puede entrenar 3 días por semana y es principiante. ¿Qué división elegís?", opciones: ["Empuje, tracción y piernas, una vez cada uno", "Un músculo por día", "Cuerpo completo con rutinas A y B que se alternan", "Solo piernas"], correcta: 2, explicacion: "Así trabaja cada músculo 2 o más veces por semana. Empuje, tracción y piernas tienta porque es popular, pero con 3 días cada músculo se entrena una sola vez." },
    { q: "Según la revisión de 2016 sobre frecuencia, ¿cuántas veces por semana conviene trabajar cada músculo para que crezca?", opciones: ["Una sola vez, bien fuerte", "Todos los días", "Una vez por mes", "Al menos 2 veces"], correcta: 3, explicacion: "Dos veces por semana dio más crecimiento que una. \"Una sola vez, bien fuerte\" tienta por la idea del día de pecho, pero rinde menos." },
    { q: "Tenés que ordenar sentadilla, curl de bíceps, plancha y peso muerto rumano. ¿Cómo los ordenás?", opciones: ["Curl, plancha, sentadilla, peso muerto", "Sentadilla, peso muerto rumano, curl de bíceps, plancha", "Plancha, curl, peso muerto, sentadilla", "Da igual el orden"], correcta: 1, explicacion: "Primero los multiarticulares con la persona fresca, después el aislamiento y el tronco al final. Empezar por la plancha tienta para activar, pero cansa el tronco que necesitás firme después." },
    { q: "Querés ahorrar tiempo en la sesión de Lu. ¿Qué superserie armás?", opciones: ["Flexiones y remo, alternados", "Sentadilla y estocada, sin descanso", "Dos ejercicios de pecho seguidos", "Peso muerto y swing seguidos"], correcta: 0, explicacion: "Empuje y tracción no compiten por los mismos músculos. Sentadilla y estocada tientan por ser parecidas, pero cansan las mismas piernas y la segunda sale peor." },
    { q: "Caro quiere ganar músculo. ¿Qué volumen semanal por músculo le sirve como referencia?", opciones: ["2 series por semana", "100 series por semana", "Unas 10 a 20 series por músculo por semana", "No importa el volumen"], correcta: 2, explicacion: "Más series dan más músculo hasta cerca de 18 a 20, donde la ganancia se achica. 100 tienta porque \"más es mejor\", pero no se puede recuperar de eso." },
    { q: "Si Lu hace 3 series de sentadilla y 2 de estocada, 2 días por semana, ¿cuántas series semanales de cuádriceps suma?", opciones: ["5", "6", "12", "10"], correcta: 3, explicacion: "(3 + 2) × 2 = 10. El 5 tienta porque es lo de un solo día, pero hay que sumar los dos días." },
    { q: "Tu papá, de 63 años, quiere pararse más ágil de la silla. ¿Qué agregás a su fuerza?", opciones: ["Cargas máximas de 1 repetición", "Trabajo de potencia: subir rápido y controlado con carga liviana, bajar lento", "Nada, ya hace caminatas", "Series hasta el fallo todos los días"], correcta: 1, explicacion: "La potencia es fuerza rápida, clave para la agilidad y el equilibrio en mayores. La carga máxima tienta porque es \"más fuerza\", pero no entrena la velocidad y es riesgosa para él." },
  ],
},
{
  id: "cardio",
  icono: "🚴",
  titulo: "Cardio, calentamiento y movilidad",
  nivel: "Intermedio",
  objetivos: [
    "Armar una sesión con calentamiento, parte principal y vuelta a la calma",
    "Planificar un entrenamiento aeróbico continuo o por intervalos y hacerlo progresar sin saltos",
    "Indicar estiramientos y movilidad con las pautas del ACSM",
  ],
  lecciones: [
    { titulo: "Las partes de una sesión", html: `
      <p class="idea">Toda sesión tiene tres partes: <strong>calentamiento</strong> (5 a 10 minutos), <strong>parte principal</strong> y <strong>vuelta a la calma</strong> (5 a 10 minutos). Calentar prepara el cuerpo; volver a la calma lo ayuda a bajar de a poco.</p>
      <table>
        <tr><th>Parte</th><th>Para qué</th><th>Qué se hace</th><th>Tiempo</th></tr>
        <tr><td>Calentamiento</td><td>Subir la temperatura del músculo y el pulso de a poco, ensayar los movimientos</td><td>Caminata o bici suave, movilidad de articulaciones, versiones fáciles de los ejercicios del día</td><td>5 a 10 min</td></tr>
        <tr><td>Parte principal</td><td>El objetivo de la sesión</td><td>Fuerza, aeróbico o las dos cosas</td><td>20 a 45 min</td></tr>
        <tr><td>Vuelta a la calma</td><td>Bajar el pulso gradualmente</td><td>Caminata suave, respiración tranquila, estiramientos si se quiere</td><td>5 a 10 min</td></tr>
      </table>
      <p><strong>Un buen calentamiento</strong> va de menos a más y se parece a lo que viene después. Si la sesión es de sentadillas, el calentamiento incluye unas sentadillas sin peso. Si es una caminata rápida, empieza con caminata lenta. Se habla de <strong>calentamiento específico</strong> cuando se ensaya el ejercicio del día con poca carga.</p>
      <p>Por ejemplo, el calentamiento de Lu antes de su rutina de fuerza:</p>
      <pre><code>2 min  caminar en el lugar, cada vez más rápido
1 min  círculos de brazos y de cadera
1 min  10 sentadillas a la silla sin peso, lentas
1 min  10 flexiones contra la pared
→ empieza la parte principal</code></pre>
      <p><strong>¿Por qué no frenar de golpe?</strong> Después de un esfuerzo largo, la sangre está repartida en las piernas. Si una persona se queda quieta de golpe, sobre todo si es mayor o hizo un esfuerzo fuerte, puede marearse. Unos minutos de caminata suave lo evitan.</p>
      <p><strong>El ambiente también cuenta.</strong> En el verano de Córdoba, con 35 grados al mediodía, Caro pasa las caminatas de su papá a la mañana temprano o al atardecer, con agua y gorra. Calor fuerte, humedad alta o mucho frío piden bajar la intensidad. Ropa cómoda y calzado cerrado que sujete bien el pie son parte de la seguridad.</p>
      <p><strong>Hidratación:</strong> tomar agua antes, y durante si la sesión es larga o hace calor. Para sesiones de menos de una hora, el agua alcanza; las bebidas deportivas no hacen falta para la mayoría de las personas.</p>` },
    { titulo: "Entrenamiento aeróbico: continuo e intervalos", html: `
      <p class="idea">El entrenamiento aeróbico puede ser <strong>continuo</strong> (el mismo ritmo todo el tiempo) o por <strong>intervalos</strong> (tramos más fuertes con tramos suaves en el medio). Los dos sirven. Lo importante es empezar por debajo de lo que la persona puede y subir de a poco.</p>
      <p>Se llama <strong>aeróbico</strong> al ejercicio que usa grandes músculos de forma rítmica durante un rato largo, con el corazón y los pulmones trabajando más: caminar, trotar, nadar, andar en bici, bailar, remar.</p>
      <table>
        <tr><th>Tipo</th><th>Cómo es</th><th>Bueno para</th><th>Cuidado</th></tr>
        <tr><td>Continuo</td><td>30 min de caminata rápida al mismo ritmo, esfuerzo 5 a 6</td><td>Empezar, personas mayores, construir la base</td><td>Puede aburrir; variá el recorrido</td></tr>
        <tr><td>Intervalos</td><td>Alternar 1 min fuerte (esfuerzo 7 a 8) con 2 min suave, varias veces</td><td>Ganar tiempo, pasar de caminar a trotar</td><td>Más exigente: no al principio ni sin apto en personas con riesgo</td></tr>
      </table>
      <p>Cuando los tramos fuertes son muy intensos (esfuerzo 8 a 9) se habla de <strong>HIIT</strong> (entrenamiento por intervalos de alta intensidad). Funciona y ahorra tiempo, pero es para personas que ya tienen una base y no tienen factores de riesgo sin controlar.</p>
      <p><strong>Cómo progresar:</strong> primero se sube la frecuencia (más días) y el tiempo, y recién después la intensidad. Una regla práctica de muchos entrenadores es no subir el total semanal más de un 10 % por semana. No es una ley científica exacta, pero evita saltos.</p>
      <p>Por ejemplo, el plan de Lu para pasar de caminar a trotar 20 minutos seguidos:</p>
      <pre><code>Semanas 1 y 2:  caminata rápida 30 min, 3 días
Semanas 3 y 4:  8 × (1 min trote suave + 2 min caminata)
Semanas 5 y 6:  6 × (2 min trote + 2 min caminata)
Semanas 7 y 8:  4 × (4 min trote + 1 min caminata)
Semana 9:       prueba: 20 min de trote suave seguido
Si una semana cuesta mucho (esfuerzo 8 o más), se repite antes de avanzar.</code></pre>
      <p>Para Rubén, que tiene presión alta y 63 años, Caro empieza con caminata continua 20 minutos, 3 días, en esfuerzo 4 a 5, y suma 5 minutos cada dos semanas hasta 40. Los intervalos los consulta antes con su médico.</p>
      <p><strong>Dolor que avisa:</strong> el dolor en la canilla, el talón o la rodilla que aparece al correr y empeora de una semana a otra suele ser señal de que se subió muy rápido. Se baja la carga y, si no mejora, se consulta.</p>` },
    { titulo: "Flexibilidad y movilidad", html: `
      <p class="idea">La <strong>flexibilidad</strong> es cuánto se puede estirar un músculo; la <strong>movilidad</strong> es cuánto se puede mover una articulación con control. El ACSM recomienda estirar <strong>2 a 3 días por semana</strong>, sosteniendo cada estiramiento <strong>10 a 30 segundos</strong>, hasta sumar unos <strong>60 segundos</strong> por músculo.</p>
      <p>Hay dos tipos principales de estiramiento:</p>
      <ul>
        <li><strong>Estático:</strong> llevás el músculo hasta una tensión leve y te quedás quieto. Por ejemplo, sentado con una pierna estirada, inclinarte hacia el pie hasta sentir tirar atrás del muslo.</li>
        <li><strong>Dinámico:</strong> movimientos controlados que llevan la articulación por su recorrido, sin quedarse quieto. Por ejemplo, balancear una pierna hacia adelante y atrás agarrado de la pared.</li>
      </ul>
      <table>
        <tr><th>Pauta del ACSM</th><th>Valor</th></tr>
        <tr><td>Días por semana</td><td>2 a 3 como mínimo; todos los días da más resultado</td></tr>
        <tr><td>Intensidad</td><td>Hasta sentir tirantez leve, nunca dolor</td></tr>
        <tr><td>Tiempo por estiramiento</td><td>10 a 30 segundos (30 a 60 en personas mayores)</td></tr>
        <tr><td>Total por músculo</td><td>Unos 60 segundos, por ejemplo 2 × 30 o 4 × 15</td></tr>
        <tr><td>Cuándo</td><td>Con el músculo caliente: después de la sesión o después de unos minutos de movimiento</td></tr>
      </table>
      <p><strong>¿Antes o después?</strong> En el calentamiento conviene la movilidad dinámica. Los estiramientos estáticos largos (más de 60 segundos por músculo) justo antes de un esfuerzo de fuerza o velocidad pueden bajar un poco el rendimiento por un rato, así que mejor dejarlos para la vuelta a la calma o para otro momento del día.</p>
      <p>Por ejemplo, Rubén no llega a atarse los cordones parado sin apoyarse. Caro le arma una rutina de 10 minutos, 3 días, después de la caminata:</p>
      <pre><code>Parte de atrás del muslo (sentado en el borde de la silla)  2 × 30 s por pierna
Pantorrilla (manos en la pared, una pierna atrás)          2 × 30 s por pierna
Pecho (antebrazo en el marco de la puerta)                 2 × 30 s por lado
Cadera (estocada suave agarrado del respaldo)              2 × 30 s por lado</code></pre>
      <p>🗂️ Fotos y pasos de cada uno en la biblioteca: <a href="ejercicios.html#estiramiento">estiramientos y movilidad (25)</a> · <a href="ejercicios.html#cardio">cardio (9)</a>.</p>
      <p><strong>Qué no hacer:</strong> rebotar para llegar más lejos, estirar con dolor o forzar a otra persona empujándola. Si una persona tiene una prótesis de cadera o rodilla, o una operación reciente, los movimientos permitidos los indica su médico o kinesiólogo.</p>` },
  ],
  practica: [
    "Escribí una sesión completa con las 3 partes y los minutos de cada una, y cronometrá cuánto te lleva hacerla.",
    "Armá un plan de 6 semanas para pasar de caminar a trotar 10 minutos seguidos y anotá cuántos minutos de trote suma cada semana.",
    "Medí cuántos centímetros te faltan para tocarte la punta de los pies sentado en el borde de una silla con la pierna estirada. Hacé la rutina de estiramiento 3 días por semana y volvé a medir en 4 semanas.",
  ],
  recursos: [
    { t: "ACSM (Garber y otros, 2011): pautas de aeróbico, fuerza y flexibilidad para adultos (PubMed)", url: "https://pubmed.ncbi.nlm.nih.gov/21694556/" },
    { t: "Guías de actividad física de Estados Unidos, 2.ª edición: cómo progresar sin lastimarse (PDF, en inglés)", url: "https://odphp.health.gov/sites/default/files/2019-09/Physical_Activity_Guidelines_2nd_edition.pdf" },
    { t: "MedlinePlus: cómo evitar lesiones relacionadas con el ejercicio", url: "https://medlineplus.gov/spanish/ency/patientinstructions/000859.htm" },
  ],
  quiz: [
    { q: "Tenés que armar el calentamiento para una sesión de sentadillas. ¿Qué incluís?", opciones: ["Estiramientos estáticos de 2 minutos por músculo", "Nada, se empieza directo con la carga", "Caminata suave, movilidad y unas sentadillas sin peso", "Un trote a máxima velocidad"], correcta: 2, explicacion: "Va de menos a más y ensaya el ejercicio del día. Los estiramientos largos tientan porque se hacían antes, pero pueden bajar el rendimiento justo antes." },
    { q: "Después de una caminata rápida, Rubén quiere sentarse de golpe en el banco. ¿Qué le sugerís?", opciones: ["Que se siente, ya terminó", "Que camine suave unos minutos antes, para que el pulso baje de a poco", "Que corra un poco más", "Que se acueste en el piso"], correcta: 1, explicacion: "Frenar de golpe puede marear, sobre todo en mayores. Sentarse tienta porque descansa, pero la vuelta a la calma evita el mareo." },
    { q: "En Córdoba hacen 35 grados al mediodía de enero. ¿Qué hacés con la caminata de tu papá?", opciones: ["La pasás a la mañana temprano o al atardecer, con agua y gorra", "La hacen igual al mediodía", "La hacen más rápido para terminar antes", "La hacen con campera para transpirar más"], correcta: 0, explicacion: "El calor fuerte aumenta el riesgo; se elige un horario fresco. Hacerla más rápido tienta para terminar antes, pero sube el esfuerzo con calor." },
    { q: "Tu vecina nunca trotó y quiere llegar a 20 minutos seguidos. ¿Cómo empezás?", opciones: ["20 minutos de trote el primer día", "HIIT a máxima intensidad", "Correr todos los días desde el lunes", "Caminata rápida y después intervalos de trote y caminata que se van alargando"], correcta: 3, explicacion: "Se construye una base y se progresa de a poco. Trotar 20 minutos el primer día tienta porque es la meta, pero lo más probable es que se agote o se lastime." },
    { q: "Querés que Rubén progrese en sus caminatas. ¿Qué subís primero?", opciones: ["La intensidad al máximo", "La frecuencia y el tiempo, y después la intensidad", "Todo a la vez", "Nada, se mantiene igual siempre"], correcta: 1, explicacion: "Primero más días y minutos, después más fuerte. Subir todo a la vez tienta para avanzar rápido, pero multiplica el riesgo de lesión." },
    { q: "Si una persona camina 100 minutos por semana, según la regla práctica del 10 %, ¿cuánto podría hacer la semana siguiente?", opciones: ["200 minutos", "150 minutos", "Unos 110 minutos", "100 minutos para siempre"], correcta: 2, explicacion: "10 % de 100 es 10: unos 110. 150 tienta porque es la cifra de la OMS, pero el salto sería del 50 %." },
    { q: "¿Qué es el HIIT?", opciones: ["Intervalos de alta intensidad con pausas, para personas con base y sin riesgos sin controlar", "Caminar lento mucho tiempo", "Un tipo de estiramiento", "Levantar pesas hasta el fallo"], correcta: 0, explicacion: "Alterna tramos muy intensos con pausas. Pesas hasta el fallo tienta porque también es intenso, pero no es lo mismo." },
    { q: "Lu siente un dolor en la canilla que aparece al trotar y empeora cada semana. ¿Qué hacés?", opciones: ["Que siga, ya se le va a pasar", "Que trote más para acostumbrarse", "Que cambie de zapatillas y siga igual", "Bajás la carga y, si no mejora, que consulte"], correcta: 3, explicacion: "Un dolor que empeora suele avisar que se subió muy rápido. Seguir tienta porque \"ya se pasa\", pero puede terminar en una lesión que la frene semanas." },
    { q: "Según el ACSM, ¿cuánto tiempo se sostiene un estiramiento estático en un adulto?", opciones: ["10 a 30 segundos", "2 segundos", "5 minutos", "Hasta que duela"], correcta: 0, explicacion: "10 a 30 segundos, sumando unos 60 por músculo. \"Hasta que duela\" tienta porque parece más efectivo, pero el estiramiento va hasta tirantez leve." },
    { q: "Tenés una sesión de fuerza pesada. ¿Qué tipo de estiramiento conviene en el calentamiento?", opciones: ["Estático de más de 60 segundos por músculo", "Movilidad dinámica", "Rebotes fuertes", "Ninguno ni nada de calentamiento"], correcta: 1, explicacion: "La movilidad dinámica prepara sin bajar el rendimiento. El estático largo tienta porque se asocia con calentar, pero puede restar fuerza por un rato." },
    { q: "Rubén tiene una prótesis de cadera. ¿Cómo armás sus estiramientos de cadera?", opciones: ["Igual que a todos", "Con rebotes suaves", "Con los movimientos que indiquen su médico o kinesiólogo", "Empujándolo para que llegue más lejos"], correcta: 2, explicacion: "Con prótesis hay movimientos que pueden estar prohibidos. \"Igual que a todos\" tienta por simple, pero ciertos estiramientos pueden dañar la prótesis." },
    { q: "Si una persona quiere ganar flexibilidad más rápido, ¿qué le recomendás?", opciones: ["Rebotar para llegar más lejos", "Estirar con dolor", "Que otra persona la empuje fuerte", "Estirar más días por semana, sin dolor"], correcta: 3, explicacion: "Más días da más resultado, siempre en tirantez leve. Rebotar tienta porque llega más lejos, pero aumenta el riesgo de desgarro." },
  ],
},
{
  id: "poblaciones",
  icono: "👵",
  titulo: "Entrenar a personas distintas",
  nivel: "Intermedio",
  objetivos: [
    "Adaptar el entrenamiento a personas mayores con fuerza, equilibrio y prevención de caídas",
    "Reconocer qué recomienda la OMS en el embarazo y las señales para parar",
    "Saber qué cuidar con presión alta, diabetes y dolor, y cuándo derivar",
  ],
  lecciones: [
    { titulo: "Personas mayores: fuerza y equilibrio", video: { id: "oQOpND3ksoU", t: "Rutina breve de ejercicios de equilibrio · Kinesiología UC (11:14)" }, html: `
      <p class="idea">Con los años se pierde músculo y equilibrio, y eso aumenta las caídas. La buena noticia: la fuerza y el equilibrio se pueden entrenar a cualquier edad. La OMS pide para mayores de 65 <strong>actividad multicomponente al menos 3 días por semana</strong>.</p>
      <p><strong>Multicomponente</strong> quiere decir que combina varias cosas en la misma sesión: fuerza, equilibrio y algo aeróbico. La pérdida de masa y fuerza muscular con la edad se llama <strong>sarcopenia</strong>, y es una de las principales razones por las que las personas mayores pierden independencia.</p>
      <table>
        <tr><th>Componente</th><th>Ejemplos</th><th>Cuidado</th></tr>
        <tr><td>Fuerza</td><td>Pararse de la silla, subir un escalón, remo con banda</td><td>10 a 15 repeticiones, técnica antes que peso</td></tr>
        <tr><td>Equilibrio</td><td>Parado con un pie delante del otro, en un pie agarrado del respaldo, caminar en línea</td><td>Siempre con un apoyo firme al lado (mesada, respaldo) y vos cerca</td></tr>
        <tr><td>Aeróbico</td><td>Caminata, bici fija, baile</td><td>Esfuerzo 4 a 6, en terreno parejo</td></tr>
        <tr><td>Movilidad</td><td>Estiramientos de cadera, hombros y pantorrillas</td><td>30 a 60 segundos, sin dolor</td></tr>
      </table>
      <p><strong>Cómo progresar el equilibrio</strong> (siempre al lado de un apoyo):</p>
      <ol>
        <li>Pies juntos, 30 segundos.</li>
        <li>Un pie apenas delante del otro (semitándem).</li>
        <li>Un pie justo delante del otro, talón con punta (tándem).</li>
        <li>En un pie.</li>
        <li>Lo mismo, soltando el apoyo o girando la cabeza.</li>
      </ol>
      <p>Por ejemplo, la sesión de Rubén los lunes, miércoles y viernes, 40 minutos: 20 de caminata, 10 de fuerza (silla, escalón, remo y flexiones en la mesada) y 10 de equilibrio y estiramientos. En 10 semanas pasó de 10 a 14 repeticiones en la prueba de la silla y ya puede quedarse 30 segundos en tándem.</p>
      <p><strong>Seguridad en la casa:</strong> sacá alfombras sueltas de la zona de trabajo, usá zapatillas cerradas (no ojotas ni medias solas), buena luz y una silla firme sin rueditas. Si la persona se cayó en el último año o se marea al pararse, se cuenta al médico antes de empezar con el equilibrio.</p>` },
    { titulo: "Embarazo y posparto", video: { id: "6GeFedof8h4", t: "Ejercicios físicos en el segundo trimestre del embarazo · Chile Crece Más (7:56)" }, html: `
      <p class="idea">La OMS recomienda a las embarazadas sin contraindicaciones <strong>al menos 150 minutos por semana de actividad moderada</strong>, con fuerza suave y estiramientos. El ejercicio en el embarazo es seguro y bueno para la mayoría, pero <strong>siempre con el visto bueno de quien controla el embarazo</strong>.</p>
      <p>Una <strong>contraindicación</strong> es una situación de salud en la que algo no se debe hacer. En el embarazo, algunas las define el obstetra o la obstétrica: por ejemplo, ciertos problemas de placenta, de cuello del útero o de presión. Por eso, la primera pregunta siempre es: "¿Qué te dijo tu obstetra sobre hacer ejercicio?".</p>
      <table>
        <tr><th>Suele estar bien</th><th>Conviene evitar</th></tr>
        <tr><td>Caminata, bici fija, natación, aquagym</td><td>Deportes de contacto (fútbol, artes marciales)</td></tr>
        <tr><td>Fuerza con cargas moderadas y buena respiración</td><td>Actividades con riesgo de caída (equitación, patinaje)</td></tr>
        <tr><td>Estiramientos suaves, yoga y pilates para embarazadas</td><td>Hacer ejercicio con mucho calor o humedad</td></tr>
        <tr><td>Ejercicios de suelo pélvico</td><td>Aguantar la respiración haciendo fuerza</td></tr>
      </table>
      <p>El <strong>suelo pélvico</strong> es el grupo de músculos que sostiene la vejiga, el útero y el recto, como una hamaca en la base de la pelvis. En el embarazo y después del parto conviene fortalecerlo; lo enseña mejor una kinesióloga especializada.</p>
      <p><strong>Señales para parar y consultar enseguida</strong> (según el Colegio Americano de Obstetras y Ginecólogos, ACOG): sangrado vaginal, contracciones regulares y dolorosas, pérdida de líquido, mareo o desmayo, dolor en el pecho, falta de aire antes de empezar, dolor de cabeza fuerte, o dolor e hinchazón en la pantorrilla.</p>
      <p>Por ejemplo, una amiga de Lu está embarazada de 5 meses y quiere sumarse a las caminatas. Caro le pide que primero lo hable con su obstetra. Con el visto bueno, caminan a un ritmo en el que puede hablar, a la mañana, con agua, y bajan el ritmo cuando ella lo pide.</p>
      <p><strong>Después del parto</strong>, el regreso depende de cómo fue el parto (vaginal o cesárea) y del control médico. Se arranca con caminatas y suelo pélvico, y se vuelve a la fuerza y al trote de a poco. Este curso no reemplaza la orientación de un profesional especializado en embarazo.</p>` },
    { titulo: "Presión alta, diabetes y dolor", html: `
      <p class="idea">El ejercicio ayuda a controlar la presión alta y la diabetes tipo 2, y muchas veces mejora el dolor de espalda. Pero cada caso tiene sus cuidados, y <strong>el que indica el tratamiento es el médico</strong>: el entrenador adapta el ejercicio y avisa cuando algo no anda bien.</p>
      <table>
        <tr><th>Situación</th><th>Qué cuidar</th><th>Cuándo no se entrena ese día y se consulta</th></tr>
        <tr><td>Presión alta (hipertensión)</td><td>Respirar sin aguantar el aire, subir y bajar de a poco, aeróbico casi todos los días y fuerza 2 a 3</td><td>Si la presión en reposo da muy alta, por ejemplo 160/100 o más, o hay dolor de cabeza fuerte o visión borrosa</td></tr>
        <tr><td>Diabetes</td><td>Tener a mano algo dulce (caramelos, jugo); si usa insulina u otros remedios que bajan el azúcar, el médico le dice cómo controlarse antes y después</td><td>Si tiene temblores, sudor frío, confusión o mareo (puede ser azúcar baja): parar y que coma algo dulce</td></tr>
        <tr><td>Dolor de espalda común</td><td>Moverse suele ayudar más que el reposo; elegir ejercicios que no aumenten el dolor</td><td>Dolor que baja por la pierna con hormigueo, pérdida de fuerza, o dolor después de un golpe</td></tr>
        <tr><td>Lesión reciente o cirugía</td><td>Seguir lo que indique el kinesiólogo o el médico</td><td>Siempre: no se improvisa</td></tr>
      </table>
      <p>La <strong>hipoglucemia</strong> es tener el azúcar en sangre demasiado bajo. Puede pasar en personas con diabetes que usan insulina u otros remedios, sobre todo con ejercicio largo o si no comieron. Es una urgencia: se para, se le da algo dulce y, si no mejora en unos minutos o está confundida, se llama al 107.</p>
      <p><strong>El semáforo del dolor.</strong> Muchos kinesiólogos usan una regla práctica para el dolor durante el ejercicio, en una escala de 0 a 10:</p>
      <pre><code>Verde     0 a 2   Se puede seguir
Amarillo  3 a 5   Se puede seguir con cuidado, si al día siguiente
                  no está peor que antes
Rojo      más de 5, o dolor que aumenta de una sesión a otra
                  → parar ese ejercicio y consultar</code></pre>
      <p>Hay que distinguir el dolor de articulación (agudo, en un punto, que cambia con el movimiento) del ardor del músculo trabajando, que es normal y se va al parar la serie. También es normal el <strong>dolor muscular de aparición tardía</strong>, que aparece 24 a 72 horas después de un ejercicio nuevo y se va solo en pocos días.</p>
      <p>Por ejemplo, Rubén llega un día con 165/102 medido en su casa. Caro no lo hace entrenar: lo hace descansar, le vuelve a tomar la presión a los 10 minutos y, como sigue alta, le pide que llame a su médico. La sesión se pasa a otro día.</p>` },
  ],
  practica: [
    "Armá una sesión multicomponente de 30 minutos para una persona mayor con los minutos de fuerza, equilibrio, aeróbico y movilidad, y revisá con una lista de 4 puntos la seguridad de la casa donde se haría.",
    "Practicá la progresión de equilibrio al lado de la mesada: anotá cuántos segundos aguantás en cada uno de los 5 niveles.",
    "Escribí una tarjeta con las 8 señales para parar en el embarazo y las 3 de azúcar baja, y anotá qué harías en cada caso.",
    "Durante 2 semanas, anotá en tu ficha de entrenamiento el dolor de 0 a 10 de cada ejercicio y marcá con colores si fue verde, amarillo o rojo.",
  ],
  recursos: [
    { t: "OMS: Directrices 2020, capítulos de personas mayores, embarazo y enfermedades crónicas (PDF descargable)", url: "https://iris.who.int/handle/10665/349729" },
    { t: "MedlinePlus: ejercicio para personas mayores", url: "https://medlineplus.gov/spanish/exerciseforolderadults.html" },
    { t: "ACOG: ejercicio durante el embarazo, preguntas frecuentes (en inglés)", url: "https://www.acog.org/womens-health/faqs/exercise-during-pregnancy" },
  ],
  quiz: [
    { q: "Tu abuela tiene 74 años. ¿Qué tipo de actividad le pide la OMS al menos 3 días por semana?", opciones: ["Solo caminatas", "Multicomponente: fuerza, equilibrio y algo aeróbico", "Solo estiramientos", "Correr intervalos"], correcta: 1, explicacion: "Desde los 65 la OMS pide combinar fuerza y equilibrio. Solo caminatas tienta porque es lo más común, pero no entrena el equilibrio ni la fuerza lo suficiente." },
    { q: "¿Qué es la sarcopenia?", opciones: ["Una lesión de rodilla", "Un tipo de estiramiento", "La pérdida de masa y fuerza muscular con la edad", "Una forma de diabetes"], correcta: 2, explicacion: "Es la pérdida muscular de la edad, que se puede frenar con fuerza. Lesión de rodilla tienta porque afecta las piernas, pero no es lo mismo." },
    { q: "Si vas a hacer ejercicios de equilibrio en un pie con Rubén, ¿qué cuidás?", opciones: ["Que tenga un apoyo firme al lado y vos cerca", "Que lo haga en medias sobre la alfombra", "Que lo haga con los ojos cerrados desde el primer día", "Que se suelte de todo para que aprenda"], correcta: 0, explicacion: "El apoyo y tu presencia evitan caídas. Soltarse de todo tienta para que aprenda rápido, pero es la forma más fácil de caerse." },
    { q: "Tu amiga embarazada quiere empezar a caminar con vos. ¿Qué es lo primero?", opciones: ["Que empiece con trote", "Que haga fuerza máxima", "Que no haga nada hasta el parto", "Que lo hable con quien controla su embarazo"], correcta: 3, explicacion: "Hay contraindicaciones que solo conoce su obstetra. No hacer nada tienta porque parece seguro, pero la OMS recomienda moverse a la mayoría de las embarazadas." },
    { q: "Si durante una caminata una embarazada tiene sangrado vaginal, ¿qué hacés?", opciones: ["Paran y consulta enseguida", "Siguen más despacio", "Esperan a la próxima consulta", "Le das agua y siguen"], correcta: 0, explicacion: "Es una señal para parar y consultar ya. Seguir despacio tienta porque parece prudente, pero puede ser una complicación." },
    { q: "¿Cuál de estas actividades conviene evitar en el embarazo?", opciones: ["Caminata", "Natación", "Deportes de contacto como el fútbol", "Bici fija"], correcta: 2, explicacion: "El contacto y las caídas son el riesgo principal. La natación tienta a pensar que es riesgosa por el agua, pero es de las más recomendadas." },
    { q: "Tu papá llega con la presión en 165/102. ¿Qué hacés?", opciones: ["Entrenan más suave", "No entrena ese día: descansa, se la volvés a tomar y, si sigue alta, llama al médico", "Le hacés hacer fuerza máxima", "Que tome otra pastilla por su cuenta"], correcta: 1, explicacion: "Con presión muy alta en reposo no se entrena. Entrenar más suave tienta porque parece intermedio, pero el riesgo es justamente arrancar con la presión así." },
    { q: "Una persona con diabetes que usa insulina empieza a temblar, transpira frío y está confusa. ¿Qué hacés?", opciones: ["Que siga, es cansancio", "Que tome agua", "Que se acueste y duerma", "Parás y le das algo dulce; si no mejora o sigue confusa, llamás al 107"], correcta: 3, explicacion: "Puede ser hipoglucemia, una urgencia. Agua tienta porque es lo habitual al cansarse, pero no sube el azúcar." },
    { q: "Si Lu siente un dolor de 4 sobre 10 en la rodilla haciendo estocadas, y al día siguiente está igual que antes, ¿qué dice el semáforo?", opciones: ["Amarillo: puede seguir con cuidado", "Rojo: dejar el ejercicio para siempre", "Verde: no hay que mirar nada", "Que vaya a la guardia"], correcta: 0, explicacion: "3 a 5 que no empeora al día siguiente es amarillo. Rojo tienta porque hay dolor, pero el rojo es más de 5 o un dolor que aumenta." },
    { q: "Dos días después de su primera rutina, Lu tiene los muslos doloridos al bajar escaleras. ¿Qué es lo más probable?", opciones: ["Un desgarro", "Una lesión de rodilla", "Dolor muscular de aparición tardía, que se va solo en pocos días", "Falta de calcio"], correcta: 2, explicacion: "Aparece 24 a 72 horas después de un ejercicio nuevo. Desgarro tienta porque duele, pero un desgarro es un dolor agudo en el momento." },
    { q: "Una persona tiene dolor de espalda que le baja por la pierna con hormigueo. ¿Qué hacés?", opciones: ["Le das ejercicios de espalda que viste en internet", "La derivás al médico antes de seguir", "Que haga reposo absoluto un mes", "Que estire fuerte"], correcta: 1, explicacion: "Dolor con hormigueo en la pierna necesita diagnóstico. Los ejercicios de internet tientan porque parecen específicos, pero no sabés la causa." },
    { q: "Para el dolor de espalda común sin señales de alarma, ¿qué suele ayudar más?", opciones: ["Reposo absoluto en cama", "No moverse nunca más", "Ejercicios de máxima carga", "Moverse con ejercicios que no aumenten el dolor"], correcta: 3, explicacion: "En el dolor común, moverse suele ayudar más que el reposo. El reposo tienta porque parece cuidar la espalda, pero suele alargar el problema." },
  ],
},
{
  id: "planificar",
  icono: "📅",
  titulo: "Planificar, recuperarse y sostener el hábito",
  nivel: "Avanzado",
  objetivos: [
    "Armar una semana y un bloque de 4 semanas con progresión y semana de descarga",
    "Explicar el papel del sueño, la alimentación y el descanso en la recuperación, y reconocer el exceso de entrenamiento",
    "Usar técnicas de cambio de conducta y reglas de ética para acompañar a una persona",
  ],
  lecciones: [
    { titulo: "La semana y el bloque de 4 semanas", html: `
      <p class="idea">Un plan se arma de lo chico a lo grande: la <strong>sesión</strong>, la <strong>semana</strong> y el <strong>bloque</strong> de 4 a 6 semanas. Dentro de un bloque la carga sube de a poco; al final se hace una semana más liviana y se vuelve a medir.</p>
      <p>La <strong>periodización</strong> es organizar el entrenamiento en etapas que cambian en el tiempo. Para deportistas puede ser muy compleja. Para la mayoría de las personas alcanza con algo simple: la revisión del ACSM de 2026 no encontró que los planes complicados den mejores resultados en adultos sanos.</p>
      <p><strong>Una semana que cumple con la OMS</strong> para Lu:</p>
      <table>
        <tr><th>Día</th><th>Qué hace</th><th>Minutos</th></tr>
        <tr><td>Lunes</td><td>Caminata rápida</td><td>30</td></tr>
        <tr><td>Martes</td><td>Fuerza cuerpo completo</td><td>35</td></tr>
        <tr><td>Miércoles</td><td>Caminata rápida</td><td>30</td></tr>
        <tr><td>Jueves</td><td>Fuerza cuerpo completo</td><td>35</td></tr>
        <tr><td>Viernes</td><td>Caminata rápida</td><td>30</td></tr>
        <tr><td>Sábado</td><td>Intervalos de trote y caminata en la plaza</td><td>40</td></tr>
        <tr><td>Domingo</td><td>Descanso</td><td>-</td></tr>
      </table>
      <pre><code>Aeróbico: 30 + 30 + 30 + 40 = 130 minutos
Faltan 20 para los 150 de la OMS: alarga 2 caminatas 10 minutos cada una
Fuerza: 2 días (martes y jueves) ✔</code></pre>
      <p><strong>Un bloque de 4 semanas</strong> con doble progresión y semana de descarga:</p>
      <pre><code>Semana 1: aprender y ajustar cargas, RIR 3
Semana 2: sumar repeticiones, RIR 2 a 3
Semana 3: sumar repeticiones o carga, RIR 2
Semana 4: DESCARGA: mitad de las series, misma carga, RIR 4
          + volver a medir (prueba de la silla, flexiones, cintura)
→ Bloque 2: arranca con lo aprendido, ajustando ejercicios</code></pre>
      <p>La <strong>semana de descarga</strong> es una semana más liviana que deja que el cuerpo se recupere del todo y sirve para medir sin cansancio acumulado. No es obligatoria en principiantes, pero ayuda a ordenar el plan y a ver el avance.</p>
      <p>Por ejemplo, al terminar el primer bloque Lu pasó de 10 a 14 flexiones en la mesada y de caminar 30 minutos a hacer 6 tramos de 2 minutos de trote. En el bloque 2, Caro cambia las flexiones a la altura del sillón y suma un día de caminata.</p>
      <p><strong>El plan tiene que ser realista.</strong> Si la persona puede 3 días, se arma para 3, no para 5. Un plan modesto que se cumple da mucho más que uno ideal que se abandona en la segunda semana.</p>` },
    { titulo: "Recuperación: sueño, comida y descanso", html: `
      <p class="idea">El músculo no se fortalece durante la sesión: se fortalece <strong>después</strong>, mientras descansás, dormís y comés. Sin recuperación, más entrenamiento no da más resultado; da más cansancio y más riesgo de lesión.</p>
      <table>
        <tr><th>Pilar</th><th>Pauta general</th><th>Quién lo indica en detalle</th></tr>
        <tr><td>Sueño</td><td>Los adultos necesitan 7 horas o más por noche</td><td>Médico si hay insomnio o ronquidos con pausas</td></tr>
        <tr><td>Alimentación</td><td>Comer variado, con verduras, frutas, legumbres, cereales y fuentes de proteína (carne, huevo, leche, legumbres); tomar agua</td><td>Licenciado en nutrición</td></tr>
        <tr><td>Proteína</td><td>Las personas que entrenan suelen necesitar más que las sedentarias</td><td>Licenciado en nutrición o médico, sobre todo si hay enfermedad de los riñones</td></tr>
        <tr><td>Días de descanso</td><td>Al menos 48 horas entre sesiones de fuerza de los mismos músculos para principiantes</td><td>El entrenador, en el plan</td></tr>
      </table>
      <p>La <strong>proteína</strong> es el nutriente que el cuerpo usa para reparar y construir músculo. La recomendación general para adultos es de 0,8 gramos por kilo de peso por día; la Sociedad Internacional de Nutrición Deportiva (ISSN) dice que en personas que entrenan suele ir de 1,4 a 2,0. No hace falta suplementos para llegar: con comida alcanza en la mayoría de los casos. El detalle lo arma un profesional de la nutrición.</p>
      <p>Por ejemplo, Lu entrenaba bien pero dormía 5 horas porque se quedaba con el celular. Sus repeticiones no subían y se sentía agotada. Caro no le cambió la rutina: le propuso dejar el celular fuera de la pieza a las 23. En dos semanas dormía 7 horas y volvió a progresar.</p>
      <p><strong>Señales de que la carga es demasiada</strong> para la recuperación que tiene la persona:</p>
      <ul>
        <li>Cansancio que no se va con un día de descanso.</li>
        <li>Rendimiento que baja varias sesiones seguidas.</li>
        <li>Pulso en reposo varios latidos más alto que lo habitual durante varios días.</li>
        <li>Dormir mal, irritabilidad, falta de ganas de entrenar.</li>
        <li>Dolores que se repiten o resfríos seguidos.</li>
      </ul>
      <p>Si aparecen, se baja la carga una semana (como una descarga) y se revisan el sueño, la comida y el estrés. Si siguen, se consulta al médico: el cansancio persistente también puede ser anemia u otro problema de salud.</p>
      <p><strong>Ojo con los suplementos y "quemadores":</strong> el entrenador no los vende ni los recomienda. Muchos productos que se venden por redes no tienen controles; en Argentina, la ANMAT es la que autoriza suplementos y medicamentos.</p>` },
    { titulo: "Sostener el hábito y trabajar con ética", html: `
      <p class="idea">El mejor plan es el que la persona <strong>sigue haciendo dentro de un año</strong>. La <strong>adherencia</strong> (cumplir el plan con el tiempo) se construye con objetivos chicos, registro, apoyo y un plan B para los días malos.</p>
      <p>Técnicas de cambio de conducta que tienen respaldo y se usan mucho:</p>
      <ul>
        <li><strong>Empezar chico:</strong> mejor 2 días de 20 minutos que se cumplen que 5 de una hora que no.</li>
        <li><strong>Atar el hábito a algo que ya hacés:</strong> "después de dejar a los chicos en la escuela, camino 20 minutos".</li>
        <li><strong>Registrar:</strong> anotar cada sesión en un cuaderno o en el celular. Ver el avance motiva.</li>
        <li><strong>Plan B:</strong> si llueve, la caminata se cambia por 15 minutos de rutina en casa.</li>
        <li><strong>Apoyo:</strong> entrenar con alguien, avisar a la familia, mandar un mensaje después de cada sesión.</li>
        <li><strong>Aceptar las recaídas:</strong> faltar una semana no arruina nada. Lo que importa es volver.</li>
      </ul>
      <p><strong>Cómo se habla:</strong> el entrenador pregunta más de lo que ordena. "¿Qué te costó más esta semana?" y "¿qué te parece que podemos cambiar?" funcionan mejor que "tenés que esforzarte más". Se felicita el esfuerzo y la constancia, no solo los resultados.</p>
      <pre><code>Registro de Lu (cuaderno)
Fecha   Qué hice                  Esfuerzo  Cómo me sentí
12/3    Fuerza, 2 series todo     6         Bien, flexiones costaron
13/3    Caminata 30 min           5         Con música, se pasó volando
15/3    Llovió: rutina casa 15'   6         Plan B cumplido ✔</code></pre>
      <p><strong>Ética del entrenador</strong>, según los códigos de las asociaciones profesionales como la NSCA:</p>
      <table>
        <tr><th>Sí</th><th>No</th></tr>
        <tr><td>Explicar el plan y sus riesgos, y tener el consentimiento de la persona</td><td>Prometer resultados ("bajás 10 kilos en un mes")</td></tr>
        <tr><td>Guardar la confidencialidad de los datos de salud</td><td>Compartir fotos o datos sin permiso escrito</td></tr>
        <tr><td>Derivar cuando algo se sale de tu rol</td><td>Diagnosticar, indicar dietas o vender suplementos</td></tr>
        <tr><td>Respetar el cuerpo y los límites de cada persona</td><td>Burlarse, presionar o tocar sin pedir permiso para corregir</td></tr>
        <tr><td>Seguir formándote con fuentes serias</td><td>Repetir lo que está de moda en redes sin revisar</td></tr>
      </table>
      <p>Por ejemplo, para corregir la postura de Lu en la bisagra, Caro primero le pregunta: "¿Te puedo tocar la espalda para mostrarte dónde va?". Si Lu prefiere que no, usa el palo de escoba y el espejo.</p>` },
  ],
  practica: [
    "Armá tu semana con los minutos de aeróbico y los días de fuerza, sumá el total y compáralo con los 150 minutos de la OMS.",
    "Escribí un bloque de 4 semanas con la semana de descarga y la fecha en que vas a volver a medir.",
    "Anotá durante 7 días las horas que dormís y tu esfuerzo de 0 a 10 en cada sesión, y compará las sesiones después de dormir más y menos de 7 horas.",
    "Llevá un registro de 2 semanas con fecha, qué hiciste, esfuerzo y cómo te sentiste, y anotá cuántas sesiones cumpliste de las planeadas.",
  ],
  recursos: [
    { t: "ISSN: postura sobre proteína y ejercicio (texto completo gratis, en inglés)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5477153/" },
    { t: "ACSM 2026: periodización y volumen en el entrenamiento de fuerza (texto completo, en inglés)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12965823" },
    { t: "Argentina.gob.ar: mantenerse activo", url: "https://www.argentina.gob.ar/salud/actividad-fisica/mantenerse-activo" },
  ],
  quiz: [
    { q: "Lu puede entrenar 3 días. Tu plan ideal es de 5. ¿Qué hacés?", opciones: ["Le armás el de 5 igual, para que se esfuerce", "Le armás un plan para 3 días que pueda cumplir", "Le decís que sin 5 días no sirve", "Le armás uno de 7"], correcta: 1, explicacion: "Un plan que se cumple da más que uno ideal que se abandona. El de 5 tienta porque parece mejor, pero si no lo puede hacer no da resultados." },
    { q: "¿Qué encontró el ACSM en 2026 sobre la periodización compleja en adultos sanos?", opciones: ["Que es imprescindible", "Que solo sirve en verano", "Que no da resultados consistentemente mejores que planes simples", "Que es peligrosa"], correcta: 2, explicacion: "Los planes simples funcionan igual para la mayoría. \"Imprescindible\" tienta porque se ve en atletas, pero no se encontró esa ventaja en adultos sanos." },
    { q: "Tenés que planificar la semana 4 de un bloque como semana de descarga. ¿Qué es?", opciones: ["Una semana más liviana para recuperarse del todo y volver a medir", "Una semana con el doble de series", "Una semana sin moverse nada", "Una semana de prueba de fuerza máxima"], correcta: 0, explicacion: "Baja la carga para recuperar y medir sin cansancio. \"Sin moverse nada\" tienta porque es descanso, pero la descarga mantiene el movimiento con menos volumen." },
    { q: "Lu duerme 5 horas, está agotada y no sube repeticiones. ¿Qué cambiás primero?", opciones: ["Le subís la carga para que reaccione", "Le agregás un día más", "Le das un suplemento", "Trabajan sobre el sueño, por ejemplo dejar el celular fuera de la pieza"], correcta: 3, explicacion: "El problema es la recuperación. Subir la carga tienta para \"destrabar\", pero suma cansancio a un cuerpo que no descansa." },
    { q: "¿Cuántas horas de sueño necesitan los adultos?", opciones: ["4", "7 o más", "12", "Da igual"], correcta: 1, explicacion: "La pauta para adultos es 7 horas o más. \"Da igual\" tienta porque cada uno se acostumbra, pero dormir menos afecta la recuperación." },
    { q: "Una persona te pregunta cuántos gramos exactos de proteína tiene que comer. Tiene una enfermedad de los riñones. ¿Qué hacés?", opciones: ["Le das la cifra de 2 gramos por kilo", "Le recomendás un batido de proteínas", "Le explicás la idea general y la derivás al médico o a un licenciado en nutrición", "Le decís que no coma proteína"], correcta: 2, explicacion: "Con enfermedad renal la cifra la decide un profesional. Los 2 gramos tientan porque es un número de las guías, pero puede ser riesgoso en su caso." },
    { q: "Tu pulso en reposo está 8 latidos más alto que lo habitual hace 5 días, dormís mal y rendís menos. ¿Qué hacés?", opciones: ["Bajás la carga una semana y revisás sueño, comida y estrés; si sigue, al médico", "Entrenás más fuerte", "No cambiás nada", "Tomás un quemador"], correcta: 0, explicacion: "Son señales de carga excesiva para tu recuperación. Entrenar más fuerte tienta para \"salir del pozo\", pero lo profundiza." },
    { q: "Si alguien que entrenás te pide que le vendas un \"quemador de grasa\" que vio en redes, ¿qué le decís?", opciones: ["Que sí, si es barato", "Que lo compre online sin mirar", "Que lo tome con el doble de dosis", "Que el entrenador no vende ni recomienda suplementos y que eso lo consulte con un médico"], correcta: 3, explicacion: "No es tu rol y muchos de esos productos no tienen control de la ANMAT. Venderlo tienta porque es ingreso extra, pero puede dañar su salud." },
    { q: "Si Lu dice que no camina porque se olvida, ¿qué técnica de cambio de conducta le proponés?", opciones: ["Atar la caminata a algo que ya hace, como dejar a su sobrino en la escuela", "Que se sienta culpable", "Que camine 2 horas el domingo para compensar", "Que deje de intentarlo"], correcta: 0, explicacion: "Atar el hábito a una rutina existente ayuda a no olvidarlo. Compensar con 2 horas tienta, pero un esfuerzo grande y aislado no forma el hábito." },
    { q: "Si una persona falta una semana entera por trabajo, ¿qué le decís?", opciones: ["Que perdió todo y tiene que empezar de cero", "Que no tiene voluntad", "Que es normal tener recaídas y lo importante es volver; retoman con algo más liviano", "Que entrene doble la semana que viene"], correcta: 2, explicacion: "Faltar una semana no arruina el proceso. Entrenar doble tienta para recuperar, pero aumenta el riesgo de lesión y de abandono." },
    { q: "Querés corregir la postura de alguien tocándole la espalda. ¿Qué hacés antes?", opciones: ["Nada, es parte del trabajo", "Le pedís permiso; si no quiere, usás otra forma, como un palo o el espejo", "Lo tocás y después le explicás", "Le pedís a otra persona que lo toque"], correcta: 1, explicacion: "El contacto siempre se pide. \"Es parte del trabajo\" tienta por práctico, pero corregir sin permiso falta el respeto a sus límites." },
    { q: "¿Cuál de estas frases es ética para un entrenador?", opciones: ["\"Con mi plan bajás 10 kilos en un mes, garantizado\"", "\"Te armo una dieta y te vendo las proteínas\"", "\"Te subo a redes para mostrar el antes y después\"", "\"Este es el plan, estos sus riesgos; si te duele algo de esta forma, lo vemos con tu médico\""], correcta: 3, explicacion: "Explica el plan, los riesgos y cuándo derivar. La promesa de 10 kilos tienta porque vende, pero promete un resultado que no se puede garantizar." },
  ],
},
{
  id: "proyecto",
  icono: "🎯",
  titulo: "Proyecto final: un plan de 8 semanas para una persona real",
  nivel: "Avanzado",
  objetivos: [
    "Hacer una evaluación inicial completa con PAR-Q+, objetivos y mediciones",
    "Escribir un plan de 8 semanas con FITT, progresión, semana de descarga y plan B",
    "Aplicarlo, volver a medir y evaluarlo con una rúbrica",
  ],
  lecciones: [
    { titulo: "Evaluar y armar tu biblioteca", html: `
      <p class="idea">El proyecto final es hacer, de principio a fin, lo que hace un entrenador: <strong>evaluar, planificar, acompañar 8 semanas y volver a medir</strong>. Podés hacerlo para vos o para alguien de tu familia que esté de acuerdo.</p>
      <p><strong>Paso 1: la evaluación inicial.</strong> Usá lo del módulo 2:</p>
      <ol>
        <li>PAR-Q+ de 7 preguntas. Si hay algún "sí", primero la consulta médica y el apto.</li>
        <li>Entrevista: para qué, cuántos días reales, dónde y con qué, qué hizo antes.</li>
        <li>Un objetivo de conducta y uno de resultado, medibles y con fecha de 8 semanas.</li>
        <li>Mediciones del día 1: pulso en reposo, cintura, prueba de la silla de 30 segundos, flexiones y una prueba aeróbica simple (por ejemplo, cuántos minutos camina rápido sin parar).</li>
      </ol>
      <p>Por ejemplo, la ficha de Lu: PAR-Q+ sin ningún "sí"; martes, jueves y sábado; en casa y en la plaza; objetivo de conducta "entrenar 3 días por semana durante 8 semanas"; objetivo de resultado "subir los 3 pisos sin parar"; día 1: pulso 78, cintura 84 cm, silla 14, flexiones en la mesada 10, camina rápido 25 minutos.</p>
      <p><strong>Tu biblioteca de consulta.</strong> Estos son los textos de referencia que usan las carreras y certificaciones serias. Los de descarga libre los tenés en los recursos de cada módulo.</p>
      <table>
        <tr><th>Obra</th><th>Autor o institución</th><th>Editorial y año</th><th>Acceso</th></tr>
        <tr><td>Directrices sobre actividad física y comportamientos sedentarios</td><td>OMS</td><td>OMS, 2020/2021, en castellano</td><td>PDF gratis</td></tr>
        <tr><td>Manual Director de Actividad Física y Salud de la República Argentina</td><td>Ministerio de Salud de la Nación</td><td>2013</td><td>PDF gratis</td></tr>
        <tr><td>Resistance Training Prescription for Muscle Function, Hypertrophy, and Physical Performance in Healthy Adults</td><td>ACSM (postura oficial)</td><td>Medicine and Science in Sports and Exercise, 2026</td><td>Texto completo gratis, en inglés</td></tr>
        <tr><td>Manual ACSM para la valoración y prescripción del ejercicio (traducción de la 12.ª edición)</td><td>ACSM</td><td>Wolters Kluwer, 2026, en castellano</td><td>Libro pago</td></tr>
        <tr><td>ACSM's Guidelines for Exercise Testing and Prescription, 12.ª edición</td><td>ACSM (editor: Cemal Ozemek y otros)</td><td>Wolters Kluwer, 2025</td><td>Libro pago, en inglés</td></tr>
        <tr><td>NSCA's Essentials of Personal Training, 3.ª edición</td><td>NSCA (editores: Brad J. Schoenfeld y Ronald L. Snarr)</td><td>Human Kinetics, 2022</td><td>Libro pago, en inglés</td></tr>
        <tr><td>Fisiología del esfuerzo y del deporte</td><td>Jack H. Wilmore y David L. Costill</td><td>Paidotribo, 6.ª edición, 2007</td><td>Libro pago, en bibliotecas universitarias</td></tr>
      </table>
      <p>Los libros pagos suelen estar en las bibliotecas de los institutos de educación física y de las universidades públicas. Desconfiá de los PDF "gratis" de libros pagos que circulan por redes: además de ser copias ilegales, muchas veces son ediciones viejas o traen virus.</p>` },
    { titulo: "Escribir el plan de 8 semanas", html: `
      <p class="idea">El plan se escribe en una sola hoja, para que la persona lo entienda sin vos. Tiene <strong>dos bloques de 4 semanas</strong>, cada uno con progresión y su semana de descarga y medición.</p>
      <p>Usá esta plantilla:</p>
      <pre><code>PLAN DE 8 SEMANAS · Nombre: ______  · Fecha de inicio: ______
Objetivo de conducta: _________________________________
Objetivo de resultado: ________________________________

SEMANA TIPO
Día      Qué            F/I/T/T
_____    Fuerza          2 series · 8-12 rep · RIR 2-3 · 6 ejercicios
_____    Aeróbico        __ min · esfuerzo 5-6 · caminata / bici
_____    Equilibrio      (si tiene 65 o más) __ min

EJERCICIOS DE FUERZA (uno por patrón)
Sentadilla: ______  Bisagra: ______  Empuje: ______
Tracción: ______    Una pierna: ______  Tronco: ______

PROGRESIÓN
Semanas 1-3: doble progresión · aeróbico +5 min cada semana
Semana 4:    descarga + volver a medir
Semanas 5-7: nivel siguiente en los ejercicios que salen bien
Semana 8:    descarga + medición final

SEGURIDAD
Señales para parar: _______________  Teléfono de emergencia: 107
PLAN B (si llueve o no hay tiempo): 15 min de ______</code></pre>
      <p>Por ejemplo, en el plan de Lu el aeróbico arranca en caminata rápida de 25 minutos (lo que hacía el día 1), sube a 30 y 35, y en el segundo bloque pasa a intervalos de trote y caminata. Para la fuerza eligió: sentadilla a la silla con bidón, puente de glúteos, flexiones en la mesada, remo con mochila, estocada atrás con apoyo y plancha en antebrazos.</p>
      <p><strong>Antes de empezar, revisá el plan con estas preguntas:</strong></p>
      <ul>
        <li>¿Cumple con la OMS para su edad, o se acerca de a poco?</li>
        <li>¿Tiene un ejercicio de cada patrón?</li>
        <li>¿Hay al menos un día de descanso entre sesiones de fuerza?</li>
        <li>¿Cada aumento es chico (una cosa por vez, no más de 10 % en aeróbico)?</li>
        <li>¿Están escritas las señales para parar y el plan B?</li>
        <li>Si hubo algún "sí" en el PAR-Q+, ¿lo vio el médico?</li>
      </ul>
      <p>Durante las 8 semanas, cada sesión se anota en el registro: fecha, qué se hizo, repeticiones, RIR o esfuerzo y cómo se sintió. Ese registro es la prueba de que el plan se aplicó y te dice cuándo progresar.</p>` },
    { titulo: "Volver a medir y evaluar con la rúbrica", html: `
      <p class="idea">A las 8 semanas, se repiten las mediciones del día 1 <strong>de la misma forma</strong> y se evalúa el proyecto con la <strong>rúbrica</strong>: una lista de criterios con puntaje.</p>
      <table>
        <tr><th>Criterio</th><th>2 puntos</th><th>1 punto</th><th>0 puntos</th></tr>
        <tr><td>Evaluación inicial</td><td>PAR-Q+, entrevista y 4 mediciones anotadas con fecha</td><td>Falta una parte</td><td>Sin PAR-Q+ o sin mediciones</td></tr>
        <tr><td>Objetivos</td><td>Uno de conducta y uno de resultado, medibles y con fecha</td><td>Uno solo, o sin fecha</td><td>Deseos sin número</td></tr>
        <tr><td>Plan FITT</td><td>Cada componente con frecuencia, intensidad, tiempo y tipo</td><td>Falta una letra en algún componente</td><td>Indicaciones vagas</td></tr>
        <tr><td>Fuerza completa</td><td>Un ejercicio de cada uno de los 6 patrones, en el nivel justo</td><td>Faltan 1 o 2 patrones</td><td>Faltan 3 o más</td></tr>
        <tr><td>Progresión y recuperación</td><td>Doble progresión, aumentos chicos y 2 semanas de descarga</td><td>Progresión sin descarga</td><td>Sin progresión o con saltos grandes</td></tr>
        <tr><td>Seguridad</td><td>Señales para parar escritas, derivación si hubo un "sí" y plan B</td><td>Falta una</td><td>Faltan dos o más</td></tr>
        <tr><td>Registro y comparación</td><td>Registro de las 8 semanas y tabla día 1 contra semana 8</td><td>Registro incompleto</td><td>Sin registro</td></tr>
      </table>
      <pre><code>Total: ___ de 14
12 a 14 → plan sólido: armá el siguiente bloque con los nuevos números
8 a 11  → mejorá los criterios con 1 o 0 antes del próximo bloque
0 a 7   → repasá los módulos de evaluación, fuerza y planificación</code></pre>
      <p><strong>Si el criterio de seguridad sacó 0, el plan no se aplica</strong> aunque el total sea alto.</p>
      <p>Por ejemplo, la comparación de Lu:</p>
      <table>
        <tr><th>Medición</th><th>Día 1</th><th>Semana 8</th></tr>
        <tr><td>Pulso en reposo</td><td>78</td><td>72</td></tr>
        <tr><td>Cintura</td><td>84 cm</td><td>81 cm</td></tr>
        <tr><td>Prueba de la silla</td><td>14</td><td>19</td></tr>
        <tr><td>Flexiones</td><td>10 en la mesada</td><td>12 en el sillón (más difícil)</td></tr>
        <tr><td>Sesiones cumplidas</td><td>-</td><td>21 de 24</td></tr>
      </table>
      <p>Lu sacó 13 de 14: le faltó escribir el plan B en la hoja (lo tenía en la cabeza). Y cumplió su objetivo: subió los 3 pisos sin parar en la semana 7. Fijate que lo más importante no es un número suelto, sino que <strong>cumplió 21 de 24 sesiones</strong>: el hábito es lo que hace que los resultados sigan.</p>
      <p>Si querés dedicarte a esto, el paso siguiente es la formación profesional: el Profesorado o la Licenciatura en Educación Física, o una certificación reconocida. Este proyecto es un muy buen primer ejercicio, pero no reemplaza esa formación.</p>` },
  ],
  practica: [
    "Hacé la evaluación inicial completa de una persona (vos o un familiar que esté de acuerdo): PAR-Q+, entrevista, 2 objetivos y 4 mediciones anotadas con fecha.",
    "Escribí el plan de 8 semanas con la plantilla y revisalo con las 6 preguntas de la lección.",
    "Aplicá el plan y llevá el registro de cada sesión: al final, anotá cuántas sesiones se cumplieron de las planeadas.",
    "Repetí las mediciones en la semana 8, armá la tabla día 1 contra semana 8 y puntuá el proyecto con la rúbrica: anotá tu total de 14.",
  ],
  recursos: [
    { t: "Wolters Kluwer: Manual ACSM para la valoración y prescripción del ejercicio (en castellano, 2026)", url: "https://shop.lww.com/p/9788410871229" },
    { t: "Wolters Kluwer: ACSM's Guidelines for Exercise Testing and Prescription, 12.ª edición (2025)", url: "https://shop.lww.com/p/9781975219208" },
    { t: "OMS: Directrices sobre actividad física (PDF descargable en castellano)", url: "https://iris.who.int/handle/10665/349729" },
    { t: "Ministerio de Salud de la Nación: Manual Director de Actividad Física y Salud (PDF)", url: "https://santafe.gob.ar/index.php/web/content/download/250946/1318017" },
  ],
  quiz: [
    { q: "Vas a empezar el proyecto con tu tía. ¿Qué es lo primero?", opciones: ["Armar la rutina", "La evaluación inicial con PAR-Q+, entrevista y mediciones", "Comprar mancuernas", "Subir una foto del antes"], correcta: 1, explicacion: "Sin evaluar no sabés si puede empezar ni desde dónde. Armar la rutina tienta porque es la parte divertida, pero viene después." },
    { q: "Tu tía contesta \"sí\" a una pregunta del PAR-Q+. ¿Qué hacés antes de aplicar el plan?", opciones: ["Nada, el plan es suave", "Lo aplicás y le preguntás al médico después", "Que lo vea su médico y tenga el apto", "Cambiás de persona"], correcta: 2, explicacion: "Un \"sí\" pide consulta antes de empezar. \"El plan es suave\" tienta, pero no sabés qué riesgo tiene sin la consulta." },
    { q: "¿Cuál de estos objetivos es de conducta?", opciones: ["Entrenar 3 días por semana durante 8 semanas", "Bajar 3 cm de cintura", "Pasar de 14 a 19 en la prueba de la silla", "Pesar 65 kilos"], correcta: 0, explicacion: "Describe lo que la persona hace y controla. Bajar 3 cm tienta porque es medible, pero es un resultado, no una conducta." },
    { q: "En tu plan, la semana 4 y la semana 8 son de descarga. ¿Qué más hacés en esas semanas?", opciones: ["Prueba de fuerza máxima", "Nada", "Duplicar el aeróbico", "Volver a medir de la misma forma que el día 1"], correcta: 3, explicacion: "Sin cansancio acumulado, las mediciones son comparables. La prueba de fuerza máxima tienta porque mide fuerza, pero no es lo que se midió el día 1." },
    { q: "Tu plan tiene sentadilla, flexiones, remo y plancha. ¿Qué te falta para el criterio de fuerza completa?", opciones: ["Nada", "Bisagra de cadera y un ejercicio a una pierna", "Solo más series", "Correr"], correcta: 1, explicacion: "Faltan 2 de los 6 patrones, así que saca 1 punto. \"Nada\" tienta porque son 4 ejercicios variados, pero no cubren todos los patrones." },
    { q: "Si el plan sube el aeróbico de 25 a 50 minutos de una semana a la otra, ¿qué criterio pierde puntos?", opciones: ["Objetivos", "Registro", "Progresión y recuperación, por el salto grande", "Evaluación inicial"], correcta: 2, explicacion: "Duplicar es un salto grande. Registro tienta porque se anota igual, pero el problema es cuánto subió." },
    { q: "Tu proyecto sacó 13 de 14 pero el criterio de seguridad dio 0. ¿Qué pasa?", opciones: ["El plan no se aplica hasta corregir la seguridad", "Se aplica igual, 13 es alto", "Se aplica la mitad", "Se borra el criterio"], correcta: 0, explicacion: "La seguridad no se compensa con otros puntos. \"13 es alto\" tienta, pero ese 0 puede significar una persona en riesgo." },
    { q: "Lu mejoró varios números, pero ¿qué dato muestra mejor que el hábito se instaló?", opciones: ["La cintura", "El pulso", "Las flexiones", "Que cumplió 21 de 24 sesiones"], correcta: 3, explicacion: "La adherencia es lo que sostiene los resultados. La cintura tienta porque es lo que más se mira, pero un número suelto no dice si va a seguir." },
    { q: "Encontrás en redes un PDF gratis del libro de la NSCA. ¿Qué hacés?", opciones: ["Lo bajás, es lo mismo", "Lo buscás en la biblioteca de un instituto de educación física o una universidad pública", "Lo compartís en grupos", "Lo imprimís para vender"], correcta: 1, explicacion: "Las bibliotecas tienen los libros de forma legal y segura. Bajarlo tienta porque es gratis, pero es una copia ilegal que puede ser vieja o traer virus." },
    { q: "Querés que la persona siga el plan sin vos. ¿Qué tiene que tener la hoja?", opciones: ["Solo los nombres de los ejercicios", "Un enlace a un video", "FITT de cada parte, progresión, señales para parar y plan B", "Tus redes sociales"], correcta: 2, explicacion: "Con eso la persona sabe qué hacer, cuánto y cuándo parar. Los nombres solos tientan por simples, pero no dicen cuánto ni con qué esfuerzo." },
    { q: "Si al volver a medir usás otra silla, más alta, para la prueba, ¿qué problema hay?", opciones: ["La comparación no sirve porque cambiaste la forma de medir", "Ninguno", "Que la persona se cansa más", "Que tarda más"], correcta: 0, explicacion: "Para comparar, todo tiene que ser igual. \"Ninguno\" tienta porque es la misma prueba, pero una silla más alta hace más fácil pararse." },
    { q: "Terminaste el proyecto y querés trabajar de entrenador. ¿Qué paso sigue?", opciones: ["Abrir un gimnasio mañana", "Cobrar con este certificado como profesional", "Atender lesiones", "Formarte en el Profesorado o la Licenciatura en Educación Física, o una certificación reconocida"], correcta: 3, explicacion: "El curso da bases, no habilita. Cobrar con este certificado tienta porque ya hiciste un plan real, pero no reemplaza la formación profesional." },
  ],
},
];
