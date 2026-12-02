// Pregunta rápida al terminar cada nivel por primera vez: hay que acertarla para pasar al siguiente.
// No la llevan los niveles de "pasos" (ya traen preguntas), los retos, el taller ni la ruta guiada.
// p: pregunta · o: opciones (se muestran mezcladas) · c: índice de la correcta · e: explicación al acertar.
const QUIZ = {
  // ---------- Mundo 2 · La protoboard ----------
  '2-4': {p: "¿Para qué sirve llevar 5V y GND a los rieles de la protoboard?", o: ["Para tener energía a lo largo de toda la protoboard y conectar componentes fácilmente", "Para que el Arduino funcione más rápido", "Para provocar un cortocircuito controlado"], c: 0, e: "Los rieles reparten la energía como una regleta."},
  '2-5': {p: "Si el riel + de arriba ya tiene 5V, ¿cómo le das energía al riel + de abajo?", o: ["Uniendo los dos rieles + con un cable", "Uniendo el riel + con el riel −", "No se puede: cada riel necesita su propio Arduino"], c: 0, e: "Un cable entre los dos rieles + hace que ambos tengan 5V."},
  '2-6': {p: "En la zona central, ¿qué agujeros están conectados con el de la columna 10, fila a?", o: ["Los de la columna 10, de la fila a a la e", "Todos los de la fila a", "Ninguno: cada agujero está solo"], c: 0, e: "Cada columna (a–e) es una tira de metal: sus 5 agujeros están unidos."},
  '2-6b': {p: "¿Qué es un cortocircuito?", o: ["Cuando 5V se une directo con GND, sin nada en el medio", "Cuando un cable es muy corto", "Cuando el LED se enciende muy rápido"], c: 0, e: "Sin nada que la frene pasa muchísima corriente, y eso puede dañar la placa."},
  '2-7': {p: "Si encuentras un cable que une el riel + con el riel −, ¿qué debes hacer?", o: ["Quitarlo, porque provoca un cortocircuito", "Dejarlo, así hay más energía", "Agregar otro cable igual"], c: 0, e: "Ese cable une 5V con GND directo: es un cortocircuito."},
  '2-8': {p: "¿Están conectadas las dos mitades de la protoboard a través del canal del centro?", o: ["No: el canal las separa y para unirlas se usa un cable", "Sí, siempre están conectadas", "Solo cuando el Arduino está encendido"], c: 0, e: "El canal separa la mitad de arriba (f–j) de la de abajo (a–e)."},
  '2-9': {p: "¿Por qué conviene usar los rieles para llevar 5V a varias columnas?", o: ["Porque desde el riel se saca energía en cualquier punto con cables cortos", "Porque los rieles dan más voltaje", "Porque así no hace falta GND"], c: 0, e: "El riel reparte la misma energía a lo largo de toda la protoboard."},

  // ---------- Mundo 3 · Primer circuito ----------
  '3-1': {p: "¿Para qué sirve la resistencia en el circuito del LED?", o: ["Frena la corriente para que el LED no se queme", "Hace que el LED brille de otro color", "Guarda energía para después"], c: 0, e: "Sin resistencia pasa demasiada corriente y el LED se quema."},
  '3-1b': {p: "¿Qué pasa si conectas un LED al revés?", o: ["No se enciende, pero no se daña", "Se enciende con más fuerza", "Explota de inmediato"], c: 0, e: "El LED solo deja pasar la corriente de la pata larga (+) a la corta (−)."},
  '3-2': {p: "Cuando un LED no enciende, ¿qué conviene revisar primero?", o: ["Que la corriente tenga un camino completo de 5V a GND y que el LED no esté al revés", "Que los cables sean de color rojo", "Que la protoboard sea nueva"], c: 0, e: "El color del cable no importa: importa por dónde pasa la corriente."},
  '3-3': {p: "¿Por qué se quemó el LED en el experimento?", o: ["Porque no tenía resistencia y le llegó demasiada corriente", "Porque estaba al revés", "Porque el cable era corto"], c: 0, e: "La resistencia limita la corriente; sin ella, el LED recibe más de la que soporta."},
  '3-3b': {p: "Si las dos patas del LED están en la misma columna, ¿por qué no se enciende?", o: ["Porque la tira de metal une las dos patas y la corriente no pasa por el LED", "Porque el LED tiene que estar vertical", "Porque esa columna no tiene energía"], c: 0, e: "Las patas quedan unidas por dentro: el LED queda «puenteado»."},
  '3-4': {p: "¿Se puede armar un circuito sin protoboard?", o: ["Sí, conectando los cables directo a las patas de los componentes", "No, la protoboard es obligatoria", "Solo si el LED es verde"], c: 0, e: "Lo importante es que el camino de la corriente esté completo."},
  '3-5': {p: "Si conectas dos LEDs, ¿cuántas resistencias necesitas?", o: ["Una para cada LED", "Ninguna, porque son dos", "Una para los dos, siempre"], c: 0, e: "Cada LED necesita su propia protección."},
  '3-6': {p: "En el semáforo, ¿por dónde regresa la corriente de los tres LEDs?", o: ["Por GND, después de pasar por cada LED", "Por el pin 5V", "No regresa: se queda en los LEDs"], c: 0, e: "La corriente sale por 5V, pasa por la resistencia y el LED, y regresa por GND."},
  '3-7': {p: "Para encender 4 LEDs sin llenar la mesa de cables, ¿qué te ayuda más?", o: ["Usar los rieles + y − para repartir 5V y GND", "Usar un cable distinto para cada agujero", "Poner todos los LEDs en la misma columna"], c: 0, e: "Los rieles reparten la energía y ahorran cables."},
  '3-8': {p: "¿Cuál de estos NO impide que un LED se encienda?", o: ["Usar un cable de otro color", "Poner el LED al revés", "Dejar un hueco en el camino de la corriente"], c: 0, e: "El color del cable es solo para ordenarse."},

  // ---------- Mundo 4 · Primer programa ----------
  '4-1': {p: "¿Qué hace el bloque «poner pin 13 en ALTO»?", o: ["Le da 5V al pin 13 y el LED se enciende", "Apaga la placa", "Lee si un botón está presionado"], c: 0, e: "ALTO (HIGH) = 5V en el pin; BAJO (LOW) = 0V."},
  '4-2': {p: "¿Por qué el parpadeo va dentro de «repetir siempre»?", o: ["Porque así se repite una y otra vez sin parar", "Porque «al iniciar» no acepta bloques", "Porque así el LED brilla más"], c: 0, e: "«Al iniciar» (setup) corre una vez; «repetir siempre» (loop), sin parar."},
  '4-3': {p: "Para que el LED parpadee más rápido, ¿qué cambias en el programa?", o: ["Los milisegundos de «esperar», por un número más pequeño", "El número del pin", "Nada: la velocidad no se puede cambiar"], c: 0, e: "Menos espera = parpadeo más rápido (1000 ms = 1 segundo)."},
  '4-4': {p: "¿Por qué sin «esperar» el LED parece quedar a medias?", o: ["Porque se enciende y se apaga tan rápido que el ojo no lo nota", "Porque el Arduino se apaga", "Porque el LED se quemó"], c: 0, e: "El loop se repite miles de veces por segundo: sin pausas, el cambio no se ve."},
  '4-5': {p: "El LED está en el pin 8, pero el programa usa el pin 13. ¿Qué pasa?", o: ["El LED no hace nada, porque el programa controla otro pin", "El LED parpadea igual", "El Arduino cambia el pin solo"], c: 0, e: "El pin del programa tiene que ser el mismo donde está conectado el LED."},
  '4-6': {p: "En el código, ¿qué hace delay(500);?", o: ["Espera 500 milisegundos (medio segundo)", "Enciende el pin 500", "Repite el programa 500 veces"], c: 0, e: "delay pausa el programa: 1000 ms = 1 segundo."},
  '4-7': {p: "En el semáforo programado, ¿qué haces antes de encender la luz verde?", o: ["Apagar la luz roja", "Encender también la amarilla", "Reiniciar el Arduino"], c: 0, e: "Para que haya una sola luz, se apaga una antes de encender la siguiente."},
  '4-8': {p: "En el S-O-S, ¿qué diferencia un destello largo de uno corto?", o: ["Cuánto tiempo queda encendido el LED (600 ms o 200 ms)", "El pin que se usa", "El color del LED"], c: 0, e: "Cambiando la espera con el LED encendido se forman los cortos y los largos."},
  '4-9': {p: "Para que dos LEDs se turnen, ¿qué hace el programa?", o: ["Enciende uno y apaga el otro, espera, y luego al revés", "Enciende los dos, espera y apaga los dos", "Deja uno encendido para siempre"], c: 0, e: "Nunca están los dos encendidos al mismo tiempo."},
  '4-10': {p: "Para dar 5 destellos sin repetir 5 veces los mismos bloques, ¿qué usas?", o: ["Un bloque «contar» (for) que se repita 5 veces", "Cinco Arduinos", "Un «esperar» más largo"], c: 0, e: "El for repite un grupo de bloques las veces que le digas."},

  // ---------- Mundo 5 · Entrada digital ----------
  '5-1': {p: "¿Qué hace un pulsador cuando lo presionas?", o: ["Une sus dos lados y deja pasar la corriente", "Guarda energía", "Cambia el color del LED"], c: 0, e: "Presionado cierra el circuito; suelto, lo abre."},
  '5-2': {p: "¿Por qué el LED se encendió sin presionar el pulsador girado?", o: ["Porque quedaron en el circuito las patas que ya están unidas por dentro", "Porque el pulsador se rompió", "Porque el LED estaba al revés"], c: 0, e: "Girado, el pulsador conecta el circuito todo el tiempo."},
  '5-3': {p: "En este circuito, ¿qué lee «leer pin digital 2» cuando presionas el botón?", o: ["1 (ALTO)", "0 (BAJO)", "El número 2"], c: 0, e: "Presionado llega 5V al pin 2 y lee 1; suelto, la resistencia lo lleva a 0."},
  '5-4': {p: "¿Para qué sirve la resistencia de 10 kΩ del botón?", o: ["Para que el pin lea 0 sin presionar y no quede «flotando»", "Para que el botón suene", "Para que el LED brille más"], c: 0, e: "Sin ella, el pin queda al aire y lee valores al azar."},
  '5-5': {p: "Con INPUT_PULLUP, ¿qué lee el pin cuando presionas el botón?", o: ["0 (BAJO)", "1 (ALTO)", "1023"], c: 0, e: "INPUT_PULLUP deja el pin en 1; al presionar, el botón lo une a GND y lee 0."},
  '5-6': {p: "En el interruptor, ¿para qué sirve la variable?", o: ["Para recordar si el LED está encendido o apagado", "Para medir la luz", "Para contar los segundos"], c: 0, e: "Cada vez que presionas y sueltas, la variable cambia de estado."},
  '5-7': {p: "¿Por qué hay que contar cada presión una sola vez?", o: ["Porque el loop es muy rápido y una presión larga contaría muchas veces", "Porque el botón solo funciona una vez", "Porque el LED se cansa"], c: 0, e: "Se cuenta el momento en que el botón pasa de suelto a presionado."},
  '5-8': {p: "Mientras el botón está presionado, ¿qué hace el programa?", o: ["Enciende y apaga el LED con esperas, como un parpadeo", "Deja el LED encendido fijo", "Apaga el Arduino"], c: 0, e: "Dentro del «si está presionado» va el parpadeo; si no, el LED queda apagado."},
  '5-9': {p: "¿Cuántos milisegundos son los 3 segundos de la luz de escalera?", o: ["3000 ms", "300 ms", "3 ms"], c: 0, e: "1 segundo = 1000 milisegundos."},
  '5-10': {p: "¿Qué hace la instrucción visitas = visitas + 1?", o: ["Le suma 1 al valor que ya tenía la variable", "Pone la variable en 1", "Borra la variable"], c: 0, e: "Toma el valor anterior, le suma 1 y lo guarda otra vez."},

  // ---------- Mundo 6 · Sonido ----------
  '6-1': {p: "¿Qué hace un buzzer?", o: ["Convierte la electricidad en sonido", "Convierte el sonido en luz", "Mide la distancia"], c: 0, e: "Por dentro tiene un disco que vibra muy rápido."},
  '6-2': {p: "¿Por qué el buzzer al revés no suena?", o: ["Porque tiene polaridad: la corriente debe entrar por la pata +", "Porque se quemó", "Porque le falta una resistencia"], c: 0, e: "Como el LED, este buzzer funciona en un solo sentido."},
  '6-3': {p: "Para que los pitidos sean más cortos, ¿qué cambias?", o: ["La espera con el pin 8 encendido (menos de 200 ms)", "El número del pin", "El color del cable"], c: 0, e: "El sonido dura lo que el pin queda encendido."},
  '6-4': {p: "En «sonar nota», ¿qué cambia el número de Hz?", o: ["La nota: más Hz suena más agudo", "El volumen", "El pin del buzzer"], c: 0, e: "Do = 262 Hz es más grave que Mi = 330 Hz."},
  '6-5': {p: "Para que el buzzer suene solo mientras presionas, ¿qué bloque necesitas?", o: ["Un «si… si no» que lea el botón", "Solo «esperar»", "Un bloque «contar»"], c: 0, e: "Si el botón está presionado, suena; si no, silencio."},
  '6-6': {p: "En la escala Do-Re-Mi-Fa-Sol, ¿qué nota tiene más Hz?", o: ["Sol (392 Hz)", "Do (262 Hz)", "Todas tienen los mismos Hz"], c: 0, e: "La escala sube de grave a agudo: los Hz van aumentando."},
  '6-7': {p: "En la sirena, ¿cómo se logra que el sonido suba poco a poco?", o: ["Con un for que aumenta los Hz de a poco", "Con un solo tone muy largo", "Apagando el buzzer"], c: 0, e: "El for cambia la nota en pasos pequeños, uno tras otro."},
  '6-8': {p: "¿Para qué sirve la función nota() en la melodía?", o: ["Para no repetir las mismas instrucciones en cada nota", "Para apagar el buzzer para siempre", "Para leer el botón"], c: 0, e: "Una función agrupa instrucciones que se usan muchas veces."},
  '6-9': {p: "En el «din-don», ¿qué nota suena primero?", o: ["La aguda (659 Hz)", "La grave (523 Hz)", "Las dos a la vez"], c: 0, e: "«Din» es la aguda y «don» la grave."},
  '6-10': {p: "En el theremin, ¿cómo se pasa de la perilla a la nota?", o: ["Convirtiendo (map) la lectura de A0 a un rango de Hz", "Con un «esperar» más largo", "Usando el pin 13"], c: 0, e: "map pasa de 0–1023 (perilla) a, por ejemplo, 200–1000 Hz."},

  // ---------- Mundo 7 · Señal analógica ----------
  '7-1': {p: "¿Entre qué valores lee un pin analógico como A0?", o: ["De 0 a 1023", "Solo 0 o 1", "De 0 a 255"], c: 0, e: "El Arduino convierte de 0 a 5 V en un número de 0 a 1023."},
  '7-2': {p: "¿Por qué se convierte la lectura de 0–1023 a 0–255?", o: ["Porque el brillo (analogWrite) solo acepta de 0 a 255", "Porque la perilla está mal", "Para que el LED parpadee"], c: 0, e: "La lectura llega a 1023, pero el brillo va de 0 a 255."},
  '7-3': {p: "¿Qué pasa si usas la lectura sin convertir en analogWrite?", o: ["Al pasar de 255, el brillo «da la vuelta» y vuelve a empezar", "El LED brilla 4 veces más", "Nada, funciona igual"], c: 0, e: "analogWrite solo entiende de 0 a 255."},
  '7-4': {p: "Si A0 lee 700, ¿qué hace «si A0 es mayor que 512 → LED en ALTO»?", o: ["Enciende el LED", "Apaga el LED", "No hace nada"], c: 0, e: "700 es mayor que 512: la condición se cumple."},
  '7-5': {p: "Si usas la lectura de A0 como milisegundos de espera, ¿qué pasa con la perilla arriba?", o: ["El parpadeo es más lento", "El parpadeo es más rápido", "El LED se apaga"], c: 0, e: "Más milisegundos de espera = parpadeo más lento."},
  '7-6': {p: "Con una lectura de 600, ¿cuántos LEDs enciende el medidor?", o: ["2", "3", "Ninguno"], c: 0, e: "600 pasa de 256 y de 512, pero no de 768."},
  '7-7': {p: "¿Qué voltaje corresponde a una lectura de 1023?", o: ["5 V", "1023 V", "0 V"], c: 0, e: "0 = 0 V y 1023 = 5 V: voltios = lectura × 5.0 / 1023.0."},
  '7-8': {p: "Si la lectura es 500, ¿qué LED enciende el termómetro?", o: ["El amarillo", "El verde", "El rojo"], c: 0, e: "500 está entre 341 y 681."},
  '7-9': {p: "¿Cómo haces que la perilla funcione al revés?", o: ["Convirtiendo de 0–1023 a 255–0", "Cambiando el pin a 13", "Quitando la conversión"], c: 0, e: "Con la salida al revés, abajo da el máximo y arriba el mínimo."},
  '7-10': {p: "¿Cuándo suena la alarma del tanque?", o: ["Cuando la lectura de A0 es mayor que 900", "Cuando la lectura es 0", "Cuando se presiona un botón"], c: 0, e: "Más de 900 significa que el agua está por desbordarse."},

  // ---------- Mundo 8 · Brillo y colores ----------
  '8-1': {p: "Para dejar el LED a medio brillo con «poner pin ~9 al valor», ¿qué número usas?", o: ["Cerca de 127", "255", "1023"], c: 0, e: "0 = apagado y 255 = máximo; la mitad es más o menos 127."},
  '8-2': {p: "¿Por qué el LED del pin 8 no se encendió poco a poco?", o: ["Porque el pin 8 no tiene ~ y no puede hacer PWM", "Porque el LED estaba al revés", "Porque faltaba un delay"], c: 0, e: "Solo los pines 3, 5, 6, 9, 10 y 11 (con ~) pueden dar «medio encendido»."},
  '8-3': {p: "Para que el LED se apague poco a poco, ¿cómo cuenta el segundo for?", o: ["De 255 a 0, restando", "De 0 a 255, sumando", "Siempre en 255"], c: 0, e: "El primer for sube el brillo; el segundo lo baja."},
  '8-4': {p: "¿Cuántos LEDs hay dentro de un LED RGB?", o: ["Tres: rojo, verde y azul", "Uno blanco", "Dos: rojo y azul"], c: 0, e: "RGB = Red, Green, Blue (rojo, verde y azul)."},
  '8-5': {p: "¿Qué colores enciendes para formar morado?", o: ["Rojo y azul", "Rojo y verde", "Verde y azul"], c: 0, e: "Rojo + azul = morado; rojo + verde = amarillo."},
  '8-6': {p: "Para pasar de rojo a verde en el LED RGB, ¿qué hace el programa?", o: ["Apaga el rojo y enciende el verde", "Enciende los tres colores", "Cambia el pin del LED"], c: 0, e: "Un color a la vez: se apaga uno antes de encender el siguiente."},
  '8-7': {p: "¿Qué se forma al encender rojo, verde y azul al mismo tiempo?", o: ["Luz blanca", "Negro", "Café"], c: 0, e: "Con luz, los tres colores juntos forman el blanco."},
  '8-8': {p: "Si el rojo sube con la perilla y el azul baja, ¿qué color se ve al medio?", o: ["Morado (rojo + azul)", "Verde", "Blanco"], c: 0, e: "Al medio, los dos están a la mitad: rojo + azul = morado."},
  '8-9': {p: "¿Qué colores forman el celeste?", o: ["Verde y azul", "Rojo y azul", "Rojo y verde"], c: 0, e: "Verde + azul = celeste."},
  '8-10': {p: "Cuando la variable del color pasa del último color, ¿qué hace el programa?", o: ["Vuelve al primero (rojo)", "Se detiene para siempre", "Apaga el Arduino"], c: 0, e: "Después del azul, la variable vuelve a 0 y empieza otra vez."},

  // ---------- Mundo 9 · Movimiento preciso ----------
  '9-1': {p: "¿Qué tiene de especial un servomotor?", o: ["Gira a un ángulo exacto, de 0° a 180°", "Gira sin parar muy rápido", "Produce sonido"], c: 0, e: "Le dices a qué ángulo ir y se queda ahí."},
  '9-2': {p: "¿Por qué hace falta «esperar» después de mover el servo?", o: ["Para darle tiempo de llegar a la posición", "Para que se enfríe", "Para cambiar de pin"], c: 0, e: "El servo tarda un poco en girar."},
  '9-3': {p: "El pin 9 le envía la orden al servo. ¿Qué más necesita para moverse?", o: ["Energía: el cable rojo a 5V y el negro a GND", "Un LED", "Un botón"], c: 0, e: "La señal dice a dónde ir; la energía mueve el motor."},
  '9-4': {p: "Para mover el servo con la perilla, ¿a qué rango conviertes la lectura?", o: ["De 0–1023 a 0–180 grados", "De 0–1023 a 0–255", "No hace falta convertir"], c: 0, e: "El servo entiende ángulos de 0 a 180."},
  '9-5': {p: "En la barrera, ¿qué pasa al soltar el botón?", o: ["El servo baja a 0°", "El servo se queda en 90°", "El servo gira sin parar"], c: 0, e: "Presionado: 90°; suelto: 0°."},
  '9-6': {p: "Para que el servo vaya despacio de 0° a 180°, ¿qué hace el for?", o: ["Avanza de 1 en 1 grado esperando un poco en cada paso", "Lo manda a 180° de una vez", "Apaga el servo"], c: 0, e: "Muchos pasos pequeños con pausas cortas = movimiento lento."},
  '9-7': {p: "¿Cuántas órdenes de «mover servo» necesitas para pasar por 0°, 90° y 180°?", o: ["Tres, una por posición, con una espera después de cada una", "Una sola", "Ninguna"], c: 0, e: "Cada posición es una orden seguida de 1 segundo de espera."},
  '9-8': {p: "En un for de 0 a 180 «de a 30», ¿qué valores toma la variable?", o: ["0, 30, 60, 90, 120, 150 y 180", "Del 0 al 30", "Solo 0 y 180"], c: 0, e: "«De a 30» significa que suma 30 en cada vuelta."},
  '9-9': {p: "¿Qué lee el girasol para saber a dónde girar?", o: ["La fotorresistencia en A0 (la luz)", "El botón", "El pin 13"], c: 0, e: "Más luz = número más alto = ángulo más grande."},
  '9-10': {p: "¿Qué hace que la barrera automática suba?", o: ["Que el sensor ultrasónico mida menos de 15 cm", "Que la perilla esté arriba", "Que pase 1 segundo"], c: 0, e: "Si hay un carro cerca, el servo sube a 90°."},

  // ---------- Mundo 10 · Sensores ----------
  '10-1': {p: "En este circuito, ¿qué pasa con el número que lee A0 cuando hay más luz?", o: ["Aumenta", "Disminuye", "Siempre es 0"], c: 0, e: "Más luz da un número más alto, hasta 1023."},
  '10-2': {p: "En la luz de noche, ¿cuándo se enciende el LED?", o: ["Cuando la lectura de A0 es menor que 500 (poca luz)", "Cuando hay mucha luz", "Siempre"], c: 0, e: "Poca luz = número bajo = LED encendido."},
  '10-3': {p: "¿Por qué la fotorresistencia necesita la resistencia fija de 10 kΩ?", o: ["Para formar un divisor de voltaje y que A0 reciba valores que cambian", "Para que brille", "Para hacer un cortocircuito"], c: 0, e: "Las dos se reparten los 5 V; así el voltaje en A0 cambia con la luz."},
  '10-4': {p: "¿Cómo mide la distancia el sensor ultrasónico?", o: ["Lanza un sonido (TRIG) y mide cuánto tarda en volver el eco (ECHO)", "Con una cámara", "Con luces de colores"], c: 0, e: "Como un murciélago: más tiempo de eco = más lejos."},
  '10-5': {p: "¿Cuándo suena el buzzer en la alarma de retroceso?", o: ["Cuando la distancia es menor que 20 cm", "Cuando la distancia es mayor que 20 cm", "Cuando hay mucha luz"], c: 0, e: "Cerca suena; lejos, silencio."},
  '10-6': {p: "A 30 cm, ¿cuántos LEDs enciende la barra de distancia?", o: ["1", "2", "3"], c: 0, e: "30 es menor que 50, pero no es menor que 25."},
  '10-7': {p: "¿Qué instrucción escribe la palabra OSCURO en el monitor?", o: ['Serial.println("OSCURO");', "digitalWrite(13, HIGH);", "delay(500);"], c: 0, e: "Serial.println escribe en el monitor."},
  '10-8': {p: "A 35 cm, ¿qué luz enciende el semáforo de distancia?", o: ["La amarilla", "La roja", "La verde"], c: 0, e: "35 está entre 20 y 49 cm."},
  '10-9': {p: "¿Cómo sabe la alarma que abrieron el cajón?", o: ["Al abrirlo entra luz y la lectura pasa de 600", "Porque el cajón hace ruido", "Porque el cajón tiene un botón"], c: 0, e: "Cerrado está oscuro; abierto, entra luz."},
  '10-10': {p: "Si el sensor mide 12 cm, ¿cuántos milímetros son?", o: ["120 mm", "12 mm", "1,2 mm"], c: 0, e: "1 cm = 10 mm: se multiplica por 10."},

  // ---------- Mundo 11 · Motores ----------
  '11-1': {p: "En el driver L298N, ¿para qué sirve ENA?", o: ["Para controlar la velocidad del motor", "Para elegir el color", "Para medir la distancia"], c: 0, e: "IN1 e IN2 eligen el sentido; ENA, la velocidad."},
  '11-2': {p: "Para que el motor gire hacia atrás, ¿qué cambias?", o: ["Inviertes IN1 e IN2: el que estaba en ALTO pasa a BAJO y al revés", "Desconectas ENA", "Cambias el motor de lugar"], c: 0, e: "Al invertir IN1 e IN2, la corriente pasa al revés por el motor."},
  '11-3': {p: "¿Por qué no se conecta un motor directo a un pin del Arduino?", o: ["Porque el pin da muy poca corriente y el motor puede dañarlo", "Porque el motor gira demasiado rápido", "Porque los pines solo sirven para LEDs"], c: 0, e: "Un pin da unos 20 mA; el motor necesita mucho más. Para eso está el driver."},
  '11-4': {p: "¿Qué instrucción hace esperar 2 segundos en cada sentido?", o: ["delay(2000);", "pinMode(8, OUTPUT);", "analogRead(A0);"], c: 0, e: "2000 milisegundos = 2 segundos."},
  '11-5': {p: "Con «poner pin ~10 al valor 120», ¿cómo gira el motor?", o: ["Más despacio que con 255", "A máxima velocidad", "Hacia atrás"], c: 0, e: "En ENA, 255 es la máxima velocidad y 0 lo detiene."},
  '11-6': {p: "En este nivel, ¿cómo se detiene el motor?", o: ["Poniendo IN1 e IN2 en BAJO", "Poniendo ENA en 255", "Invirtiendo IN1 e IN2"], c: 0, e: "Sin diferencia entre IN1 e IN2, el motor no recibe corriente."},
  '11-7': {p: "¿Qué hace un arranque suave?", o: ["Sube la velocidad (ENA) poco a poco con un for", "Enciende el motor de golpe", "Cambia el sentido del motor"], c: 0, e: "Acelerar de a poco cuida el motor y lo que mueve."},
  '11-8': {p: "¿Qué conversión une la perilla con la velocidad del motor?", o: ["De 0–1023 a 0–255 para ENA", "De 0–1023 a 0–180", "No hace falta ninguna"], c: 0, e: "ENA usa PWM: de 0 a 255."},
  '11-9': {p: "¿Para qué sirve escribir funciones como adelante() o parar()?", o: ["Para ordenar el código y usarlo con un solo nombre", "Para que el motor gire más rápido", "Para ahorrar batería"], c: 0, e: "Una función agrupa instrucciones: luego basta con llamarla."},
  '11-10': {p: "¿Qué hace el robot cuando el sensor mide menos de 20 cm?", o: ["Retrocede", "Avanza más rápido", "Enciende un LED y sigue igual"], c: 0, e: "Obstáculo cerca: retrocede; camino libre: avanza."},
};
