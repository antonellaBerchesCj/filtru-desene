// "Today I am…" in Spanish. intro: at most 30 words. ask: before the video. look: the clue to watch for.
// act: 5 to 10 minutes without a screen. fact: "Did you know?". bravo: at the end of the mission.
window.SHOO_JOB_TEXT = window.SHOO_JOB_TEXT || {};
window.SHOO_JOB_TEXT.es = {
worlds: { wild: "Animales y naturaleza", rescue: "Salud y rescate", travel: "Viajes y exploración", build: "Construir e inventar", art: "Arte y espectáculo", daily: "Cocina y oficios de cada día", sport: "Deporte y equipo", school: "Escuela y cuentos" },
skills: { animals: "Animales", nature: "Naturaleza", help: "Ayudar a la gente", listen: "Escuchar", hands: "Manos hábiles", science: "Ciencia", patience: "Paciencia", notice: "Ver los detalles", calm: "Mantener la calma", plan: "Hacer planes", team: "Trabajo en equipo", brave: "Valentía", move: "Movimiento y deporte", explain: "Explicar", machines: "Máquinas", travel: "Viajes", build: "Construir", measure: "Medir y contar", puzzles: "Resolver acertijos", draw: "Dibujo y colores", imagine: "Imaginación", computers: "Ordenadores", stage: "El escenario", music: "Música", food: "Comida y cocina", words: "Libros y palabras", ask: "Hacer preguntas" },
jobs: {
  vet: {
    name: "Veterinario/a",
    title: "Detective de patitas",
    intro: "Trabajas en una clínica de animales. Un cachorro cojea y no puede decirte por qué. Mira, escucha y toca con cuidado para resolver el misterio.",
    ask: "¿Cómo descubres qué le molesta a un cachorro?",
    look: "Encuentra un instrumento que ayude a ver o a oír lo que va mal.",
    act: "Abre una clínica para un peluche. Escucha su corazón, envuelve su patita con papel higiénico y escribe la receta: descanso, agua y dos abrazos.",
    fact: "La nariz de cada perro tiene su propio dibujo, casi como tu huella del dedo.",
    bravo: "¡Muy bien! Tu paciente peludo ya se siente mejor."
  },
  dogtrainer: {
    name: "Adiestrador/a de perros",
    title: "El idioma de las colas",
    intro: "Adiestras perros. Un cachorro juguetón te mira. Todavía no conoce tus palabras, pero le encanta aprender.",
    ask: "¿Cómo aprende un cachorro una orden nueva?",
    look: "Mira las orejas y la cola del perro. ¿Cuándo está atento?",
    act: "Pide a alguien de casa que sea el cachorro. Sin palabras, enséñale tres señales con la mano: siéntate, gira, ven. Aplaude cuando le salga.",
    fact: "Los perros guía empiezan a aprender de cachorros y viven con una familia.",
    bravo: "¡Buen trabajo! Tuviste paciencia y tu cachorro aprendió."
  },
  ranger: {
    name: "Guardabosques",
    title: "Quien cuida el bosque",
    intro: "Cuidas un bosque. Es temprano, caminas despacio y ves huellas frescas en el sendero. Todo el bosque cuenta contigo.",
    ask: "¿Cómo descubres qué animales viven en un bosque?",
    look: "¿Qué cuida el guardabosques? Encuentra dos cosas.",
    act: "Siéntate junto a una ventana o en el jardín y quédate en silencio tres minutos. Luego dibuja todo lo que viste y oíste: pájaros, árboles, viento, nubes.",
    fact: "Un árbol hace un anillo nuevo cada año. Cuenta los anillos y sabrás su edad.",
    bravo: "¡Bravo! Contigo el bosque está a salvo."
  },
  beekeeper: {
    name: "Apicultor/a",
    title: "El secreto de la colmena",
    intro: "Cuidas abejas. Te pones el traje blanco y abres despacio la colmena. Dentro trabajan miles de abejas.",
    ask: "¿Cómo encuentran las abejas el camino a su colmena?",
    look: "¿Dónde guardan las abejas la miel?",
    act: "Esconde una flor de papel en la habitación. Baila como una abeja para mostrar a alguien dónde está, sin hablar ni señalar. Después, cambiad.",
    fact: "Las abejas bailan para decirse dónde están las flores.",
    bravo: "¡Bravo! Las abejas compartirían su miel contigo."
  },
  gardener: {
    name: "Jardinero/a",
    title: "El jardín se despierta",
    intro: "Cuidas un jardín. Tienes una semilla en la mano. Dentro duerme una planta entera que te espera.",
    ask: "¿Cómo eliges un buen lugar para una planta?",
    look: "¿Qué necesita una planta para crecer? Encuentra dos cosas.",
    act: "Pon una alubia seca sobre papel de cocina mojado, en un vaso, cerca de la ventana. Dibújala hoy. Mírala cada día y dibuja lo que cambia.",
    fact: "El girasol no es una sola flor. En su centro viven cientos de flores pequeñitas.",
    bravo: "¡Genial! Algo verde crece gracias a ti."
  },
  doctor: {
    name: "Médico/a de familia",
    title: "Escuchar corazones",
    intro: "Trabajas en una consulta. Llega un niño con tos y un poco de miedo. Le sonríes, lo escuchas con atención y lo ayudas.",
    ask: "¿Qué oye el médico cuando escucha tu corazón?",
    look: "¿Qué se usa para escuchar el corazón?",
    act: "Pon un tubo de papel de cocina en el pecho de alguien y escucha su corazón. Pídele que salte diez veces. Escucha otra vez. ¿Qué cambió?",
    fact: "Tu corazón es más o menos tan grande como tu puño.",
    bravo: "¡Muy bien! Escuchaste con los oídos y con el corazón."
  },
  dentist: {
    name: "Dentista",
    title: "Quien cuida las sonrisas",
    intro: "Eres dentista. Tu paciente abre la boca: ¡aaaah! Con un espejito y manos suaves cuidas cada diente.",
    ask: "¿Cómo ve el dentista la parte de atrás de los dientes?",
    look: "¿Qué instrumentos ves cerca de los dientes?",
    act: "Una caja de huevos es una boca grande. Pon bolitas de papel entre los «dientes» y límpialos todos con un cepillo viejo. Cuenta hasta sesenta.",
    fact: "La parte de fuera de tus dientes es lo más duro de todo tu cuerpo.",
    bravo: "¡Qué brillo! Tu paciente se va con una gran sonrisa."
  },
  nurse: {
    name: "Enfermero/a",
    title: "La ronda de los buenos días",
    intro: "Trabajas en un hospital. Vas de cama en cama con una palabra amable para cada persona. Las cosas pequeñas ayudan mucho.",
    ask: "¿Cómo se mide la temperatura del cuerpo?",
    look: "¿Cómo ayuda la enfermera a que la gente se sienta segura?",
    act: "Haz una ficha para un juguete enfermo. Mídelo con una cinta, ponle un pañuelo en el brazo y apunta cómo durmió, qué comió y cómo se siente.",
    fact: "En verano y en invierno, tu cuerpo está a unos 37 grados.",
    bravo: "¡Gracias! Contigo cerca, todos se sienten mejor."
  },
  firefighter: {
    name: "Bombero/a",
    title: "¡Suena la alarma!",
    intro: "Eres parte de los bomberos. Suena la campana. Botas, chaqueta, casco, y tu equipo está listo. Juntos vais a ayudar.",
    ask: "¿Por qué llevan los bomberos ropa especial?",
    look: "¿Qué llevan los bomberos para protegerse? Encuentra tres cosas.",
    act: "Prepara una chaqueta, botas y un gorro. Cuenta cuánto tardas en ponértelos. Luego busca dos salidas de tu casa con una persona adulta.",
    fact: "Los bomberos dejan los pantalones ya metidos en las botas, para saltar dentro.",
    bravo: "¡Bravo! Tu equipo puede contar contigo."
  },
  lifeguard: {
    name: "Socorrista",
    title: "Ojos en las olas",
    intro: "Eres socorrista. Desde tu silla alta ves toda la playa. Vigilas el agua para que todos puedan jugar.",
    ask: "¿Qué significan las banderas de la playa?",
    look: "¿Cómo sabes dónde se puede nadar con seguridad?",
    act: "Haz tres banderas de papel: verde, amarilla y roja. Verde: todos «nadan» por la habitación. Amarilla: despacio. Roja: ¡quietos! Turnaos para ser socorrista.",
    fact: "En muchas playas, la bandera roja significa: no entres en el agua.",
    bravo: "¡Muy bien! Vigilaste y todos están a salvo."
  },
  police: {
    name: "Policía local",
    title: "Ayuda en la calle",
    intro: "Eres policía cerca de un colegio. Cuando levantas la mano, los coches paran y los niños cruzan con seguridad.",
    ask: "¿Cómo ayuda la policía a los niños a cruzar la calle cerca del colegio?",
    look: "¿Cómo protege la policía a la gente? Encuentra una manera.",
    act: "Haz un paso de peatones en el suelo con tiras de papel. Ayuda a tus juguetes a cruzar: para, mira a los dos lados, mira otra vez y camina.",
    fact: "En algunas ciudades, los policías van a caballo.",
    bravo: "¡Gracias! Contigo toda la calle es más segura."
  },
  astronaut: {
    name: "Astronauta",
    title: "Flotando al trabajo",
    intro: "Eres astronauta. Flotas por la estación espacial, tu lápiz también flota y la Tierra brilla en la ventana.",
    ask: "¿Qué hace el agua cuando escurres una toalla en el espacio?",
    look: "Mira las cosas que nadie sujeta. ¿Qué hacen?",
    act: "Ponte dos pares de calcetines en las manos. ¡Son tus guantes espaciales! Construye la torre más alta que puedas. Así trabajan los astronautas.",
    fact: "Los astronautas de la estación espacial ven unos dieciséis amaneceres al día.",
    bravo: "¡Misión cumplida! Te damos la bienvenida a la Tierra."
  },
  pilot: {
    name: "Piloto de avión",
    title: "Por encima de las nubes",
    intro: "Pilotas un avión. Revisas cada botón, hablas con la torre y despegas. Desde arriba, las casas parecen juguetes.",
    ask: "¿Cómo sabe un piloto por dónde volar entre las nubes?",
    look: "Encuentra un botón, una palanca o una pantalla en la cabina. ¿Para qué servirá?",
    act: "Haz un avión de papel. Pon una hoja en el suelo: es la pista. Haz cinco aterrizajes y cuenta cuántos llegan a ella.",
    fact: "La caja negra de un avión es en realidad naranja, para encontrarla fácilmente.",
    bravo: "¡Aterrizaje perfecto! Tus pasajeros aplauden."
  },
  train: {
    name: "Maquinista de tren",
    title: "Próxima parada: aventura",
    intro: "Conduces un tren. Las puertas se cierran y la señal está en verde. Cientos de personas viajan contigo.",
    ask: "¿Cómo sabe el maquinista cuándo empezar a frenar?",
    look: "¿Qué mira el maquinista mientras el tren avanza?",
    act: "Pon una hoja en el suelo: es la estación. Empuja un cochecito para que pare justo allí. Inténtalo diez veces.",
    fact: "Un tren rápido puede necesitar más de un kilómetro para parar. Por eso, lejos de las vías.",
    bravo: "¡Bravo! Todos llegaron bien gracias a ti."
  },
  bus: {
    name: "Conductor/a de autobús",
    title: "La ciudad sobre ruedas",
    intro: "Conduces un autobús. ¡Buenos días, buenos días! Conoces cada calle y llevas a cada persona a su destino.",
    ask: "¿Cómo ve el conductor lo que pasa detrás del autobús?",
    look: "¿Qué partes del autobús protegen a las personas?",
    act: "Pon sillas en fila. Dibuja un recorrido con cuatro paradas y haz billetes. Anuncia cada parada y deja subir y bajar a tus pasajeros.",
    fact: "Alrededor del autobús hay lugares donde el conductor no te ve. Espera a que se vaya y después cruza.",
    bravo: "¡Gracias! Todos llegaron con una sonrisa."
  },
  diver: {
    name: "Buzo",
    title: "El mundo silencioso",
    intro: "Buceas en el mar. Respiras el aire de tu botella y bajas. Alrededor todo es azul, tranquilo y lleno de sorpresas.",
    ask: "¿Cómo se habla bajo el agua?",
    look: "¿Qué se pone el buzo antes de entrar en el agua?",
    act: "¡Juega a bucear en tierra! Muévete despacio y usa solo señales: mira, para, ven, todo bien. Encontrad juntos tres cosas escondidas.",
    fact: "Para los buzos, el pulgar hacia arriba no significa «genial». Significa «subimos».",
    bravo: "¡Qué buena inmersión! Has vuelto con un tesoro."
  },
  bridge: {
    name: "Ingeniero/a de puentes",
    title: "El puente más fuerte",
    intro: "Diseñas puentes. Hay dos pueblos y un río entre ellos. Tu idea va a unir a las personas.",
    ask: "¿Qué forma hace más resistente un puente de papel?",
    look: "¿Qué formas ves en los puentes?",
    act: "Pon una hoja sobre dos montones de libros. ¿Cuántas monedas aguanta? Ahora dóblala como un abanico y prueba otra vez.",
    fact: "El metal se alarga un poco con el calor, así que los puentes grandes crecen en verano.",
    bravo: "¡Bravo! Tu puente se mantiene firme."
  },
  architect: {
    name: "Arquitecto/a",
    title: "La casa de tu cabeza",
    intro: "Diseñas casas. Tu hoja aún está en blanco. Pronto habrá puertas, ventanas y quizá un tobogán desde el dormitorio.",
    ask: "¿Cómo dibujas una casa antes de construirla?",
    look: "¿Qué se hace primero, antes de construir una casa?",
    act: "Dibuja la casa de tus sueños como la ve un pájaro desde arriba. Luego construye una habitación con cajas, libros o bloques y regálala a un juguete.",
    fact: "Los edificios muy altos se mueven un poco con el viento, y así están seguros.",
    bravo: "¡Qué casa! A alguien le encantaría vivir ahí."
  },
  mechanic: {
    name: "Mecánico/a",
    title: "El médico de los coches",
    intro: "Trabajas en un taller. Llega un coche que hace: ¡clonc, clonc! Escuchas, miras debajo y encuentras la causa.",
    ask: "¿Por qué necesita un coche la suspensión?",
    look: "¿Qué herramientas reconoces?",
    act: "Haz una rampa con un libro y deja bajar un cochecito. Cambia una sola cosa: más alta, más baja, una toalla en el camino. ¿Cuándo llega más lejos?",
    fact: "Un coche tiene miles de piezas, desde grandes puertas hasta tornillos diminutos.",
    bravo: "¡Qué reparación! El coche ronronea como un gato."
  },
  carpenter: {
    name: "Carpintero/a",
    title: "El olor de la madera",
    intro: "Trabajas con madera. Delante de ti hay una tabla. Mides, piensas, unes las piezas y pronto es una silla.",
    ask: "¿Cómo construyes una silla que no cojee?",
    look: "Observa la madera. ¿Cómo cambia?",
    act: "Construye una silla para un juguete con cartón o bloques. Primero mide el juguete con los dedos. ¿Se sienta sin moverse?",
    fact: "Algunos edificios de madera muy antiguos se hicieron sin un solo clavo.",
    bravo: "¡Qué bonito trabajo! Mediste bien y construiste con cuidado."
  },
  robotics: {
    name: "Ingeniero/a de robótica",
    title: "¡Despierta, robot!",
    intro: "Construyes robots. En tu mesa hay ruedas, cables y dos ojos brillantes. Un clic, ¡y te saluda!",
    ask: "¿Cómo nota un robot que tiene un obstáculo delante?",
    look: "¿Qué sabe hacer el robot? Encuentra dos cosas.",
    act: "Alguien de casa es tu robot. Dile órdenes exactas: dos pasos adelante, gira a la derecha, levanta el brazo. ¿Puedes llevarlo a la puerta de la cocina?",
    fact: "Los robots han recorrido Marte y han enviado fotos a la Tierra.",
    bravo: "¡Bip, bip, bravo! Tu robot está orgulloso de ti."
  },
  programmer: {
    name: "Programador/a",
    title: "Las órdenes secretas",
    intro: "Programas ordenadores. Escribes órdenes pequeñas, una tras otra, y un personaje cobra vida en la pantalla.",
    ask: "¿Cómo le dices a un personaje que salte?",
    look: "¿Qué pasa después de cada orden?",
    act: "Dibuja flechas en papel que lleven un juguete por la habitación: adelante, adelante, izquierda. Otra persona las sigue. ¿Camino equivocado? Busca el error y arréglalo.",
    fact: "En el fondo, un ordenador solo conoce dos signos: 0 y 1.",
    bravo: "¡Código terminado! Encontraste los errores y seguiste adelante."
  },
  gamedesigner: {
    name: "Diseñador/a de juegos",
    title: "Quien inventa las reglas",
    intro: "Inventas juegos. Los jugadores esperan. ¿Habrá un dragón, un laberinto o un pastel volador? ¡Tú decides!",
    ask: "¿Cómo inventas un nivel divertido?",
    look: "¿Qué hay que decidir antes de poder jugar?",
    act: "Dibuja un camino con veinte casillas y tres sorpresas. Juega con alguien y con un dado. Luego cambia una regla para que sea más divertido.",
    fact: "Muchos videojuegos empiezan en papel, con un lápiz.",
    bravo: "¡Nivel superado! La gente se divirtió con tu idea."
  },
  actor: {
    name: "Actor / Actriz",
    title: "Mil caras",
    intro: "Estás en el escenario. Se abre el telón y la luz te ilumina. Hoy puedes ser rey, gato o viento.",
    ask: "¿Cómo muestras una emoción sin palabras?",
    look: "Mira las caras y las manos. ¿Qué emoción descubres?",
    act: "Di «buenos días» de cinco maneras: con alegría, con sueño, con miedo, con orgullo, en secreto. Luego muestra una emoción sin palabras y que tu familia adivine.",
    fact: "En la antigua Grecia, los actores llevaban máscaras que mostraban una emoción.",
    bravo: "¡Bravo! Haz una reverencia, el público aplaude."
  },
  singer: {
    name: "Cantante",
    title: "La voz se despierta",
    intro: "Eres cantante. Detrás del telón tarareas bajito. Pronto la sala estará en silencio y todos te oirán.",
    ask: "¿Cómo calienta la voz un cantante antes de un concierto?",
    look: "¿Qué sonidos oyes: agudos, graves, fuertes, suaves?",
    act: "Zumba como una abeja, sube y baja como una sirena y haz vibrar los labios. Ahora da un pequeño concierto con una cuchara como micrófono.",
    fact: "Al cantar, dos pequeños pliegues de tu garganta se mueven cientos de veces por segundo.",
    bravo: "¡Otra, otra! Tu voz alegró el día."
  },
  dancer: {
    name: "Bailarín / Bailarina",
    title: "Una historia sin palabras",
    intro: "Bailas en un escenario. La música empieza en tus pies, sube a tus hombros y todo tu cuerpo empieza a hablar.",
    ask: "¿Cómo cuentas una historia con el movimiento?",
    look: "¿Qué emoción muestran los bailarines con el cuerpo?",
    act: "Pon música o tararea. Baila la historia de una semilla: duerme, siente la lluvia, crece, se abre y se mece con el viento.",
    fact: "La punta de las zapatillas de ballet se endurece con capas de tela y pegamento.",
    bravo: "¡Bravo! Contaste una historia sin una sola palabra."
  },
  painter: {
    name: "Pintor/a",
    title: "La caza de colores",
    intro: "Pintas cuadros. Tu pincel espera y el papel está en blanco. ¿Qué color va primero hoy?",
    ask: "¿Cómo consigues diez tonos de verde?",
    look: "¿Qué colores ves? ¿Qué pasa cuando se juntan?",
    act: "Coge pinturas o lápices de colores. Haz todos los verdes que puedas: más amarillo, más azul, un poco de blanco. Ponle a cada uno un nombre gracioso.",
    fact: "Con rojo, amarillo, azul y blanco puedes mezclar muchísimos colores.",
    bravo: "¡Qué colores! Tu dibujo hace el mundo más bonito."
  },
  photographer: {
    name: "Fotógrafo/a",
    title: "Atrapar la luz",
    intro: "Haces fotos. Esperas en silencio. Y de pronto, por un segundo, la luz es perfecta. ¡Clic!",
    ask: "¿Cómo cambias una foto con la luz?",
    look: "¿Qué se hace para que una foto salga bien?",
    act: "Ilumina un juguete con una linterna desde un lado, desde arriba y desde abajo. ¿Cómo cambia su cara? Dibuja la imagen que más te guste.",
    fact: "La palabra «fotografía» significa dibujar con luz.",
    bravo: "¡Clic! Tú ves cosas que otros pasan de largo."
  },
  animator: {
    name: "Animador/a de cine",
    title: "Dibujos que corren",
    intro: "Haces dibujos animados. Tu dibujo está quieto en el papel. Pasas la página, y otra, ¡y de pronto salta!",
    ask: "¿Cómo haces que un dibujo se mueva?",
    look: "¿Qué cambia de un dibujo al siguiente?",
    act: "En la esquina de diez páginas de un cuaderno dibuja una pelota, cada vez un poco más arriba. Pasa rápido las páginas con el pulgar. ¡Salta!",
    fact: "Un segundo de película puede necesitar veinticuatro imágenes.",
    bravo: "¡Se mueve! Diste vida a un dibujo."
  },
  fashion: {
    name: "Diseñador/a de moda",
    title: "Del dibujo al vestido",
    intro: "Diseñas ropa. En tu mesa hay tela, botones y un lápiz. ¿Qué debería llevar alguien que explora el mundo?",
    ask: "¿Cómo pasa una prenda del dibujo a la pasarela?",
    look: "¿Qué materiales y herramientas ves?",
    act: "Dibuja un traje para un juguete. Luego hazlo con servilletas, un pañuelo, calcetines o una cinta, y organiza un desfile en la alfombra.",
    fact: "El hilo de seda lo hacen unas orugas.",
    bravo: "¡Qué estilo! Tu idea ya se puede llevar puesta."
  },
  chef: {
    name: "Cocinero/a",
    title: "La orquesta de las ollas",
    intro: "Trabajas en una cocina. Algo hierve, algo huele de maravilla. Tu equipo espera que digas: ¡listo!",
    ask: "¿Cómo combinas ingredientes crujientes y blandos?",
    look: "¿Qué se prepara antes de cocinar?",
    act: "Con una persona adulta, elige algo blando y algo crujiente que te guste. Haz con ello una cara divertida en un plato. Luego prueba: ¿cuál se oye?",
    fact: "El gorro alto y blanco de la cocina tiene un nombre: toque.",
    bravo: "¡Delicioso! Todos quieren repetir."
  },
  baker: {
    name: "Panadero/a",
    title: "Antes que el sol",
    intro: "Haces pan. La ciudad duerme, pero tus manos ya están en la masa. Pronto la calle olerá a pan.",
    ask: "¿Por qué crece la masa?",
    look: "¿Qué le pasa a la masa antes de ser pan?",
    act: "Con una persona adulta, mezcla harina, agua y un poco de sal. Amasa tres minutos y forma cinco panecillos. Son para jugar, no para comer.",
    fact: "¡La levadura está viva! Hace las burbujas que levantan la masa.",
    bravo: "¡Muy bien! La mañana empieza contigo."
  },
  pastry: {
    name: "Pastelero/a",
    title: "Una tarta como un planeta",
    intro: "Haces tartas. Delante de ti hay una tarta blanca. Un remolino más, una estrella más, y es mágica.",
    ask: "¿Cómo decoras una tarta como un planeta?",
    look: "¿Qué paso te gustaría probar?",
    act: "Pon un cuenco boca abajo: es tu tarta. Decórala como un planeta con papel, botones y plastilina. ¿Qué planeta es?",
    fact: "El chocolate se hace con semillas que crecen en un árbol.",
    bravo: "¡Guau! Es casi demasiado bonita para comerla."
  },
  barber: {
    name: "Peluquero/a",
    title: "El baile de las tijeras",
    intro: "Trabajas en una peluquería. Peine, un poco de agua, ¡chas, chas! Tu cliente se mira al espejo y sonríe.",
    ask: "¿Cómo se consigue que los dos lados del corte sean iguales?",
    look: "¿Qué herramientas se usan en la peluquería?",
    act: "Dibuja una cara y pega tiras de papel como pelo. Córtalo para que los dos lados sean iguales. ¡Solo pelo de papel, nunca de verdad!",
    fact: "Tu pelo crece más o menos un centímetro al mes.",
    bravo: "¡Qué buen corte! Tu cliente se siente como nuevo."
  },
  footballer: {
    name: "Futbolista",
    title: "Mirada arriba, balón cerca",
    intro: "Juegas al fútbol. Tienes el balón en los pies, tu equipo te llama, la grada canta. ¿A quién se lo pasas?",
    ask: "¿Cómo ves a quién pasar el balón cuando te rodean los rivales?",
    look: "¿Qué practican los jugadores una y otra vez?",
    act: "Haz una pelota con un par de calcetines. Pásala diez veces entre dos sillas con el interior del pie. Levanta la vista antes de cada pase.",
    fact: "Un futbolista puede correr unos diez kilómetros en un partido.",
    bravo: "¡Gol! Y el mejor pase fue el tuyo."
  },
  coach: {
    name: "Entrenador/a",
    title: "Quien une al equipo",
    intro: "Entrenas a un equipo. Unos son rápidos, otros tímidos, alguien se ríe. Juntos pueden ser un equipo de verdad.",
    ask: "¿Cómo ayudas a un equipo a trabajar unido?",
    look: "¿Cómo ayuda el entrenador a mejorar a los jugadores?",
    act: "Inventa un entrenamiento con tres pruebas: salta, mantén el equilibrio, lanza calcetines a una caja. Entrena a tu familia y di algo bueno a cada uno.",
    fact: "Tu cuerpo también aprende mientras duermes. Por eso hay que descansar antes de un partido.",
    bravo: "¡Gran entrenamiento! Gracias a ti, todos han mejorado un poco."
  },
  teacher: {
    name: "Maestro/a",
    title: "Quien lo explica todo",
    intro: "Das clase. Veinte pares de ojos te miran. Coges una pizza y, de repente, los números son fáciles.",
    ask: "¿Cómo explicas las fracciones con una pizza?",
    look: "¿Cómo se vuelve fácil algo difícil?",
    act: "Dibuja y recorta una pizza de papel. Dóblala en mitades y luego en cuartos. Explica a un juguete o a tu familia qué es una mitad.",
    fact: "Cuando explicas algo a un amigo, tú también lo aprendes mejor.",
    bravo: "¡Gracias! Ahora lo entendemos todos."
  },
  writer: {
    name: "Escritor/a",
    title: "Érase una vez, tú",
    intro: "Escribes cuentos. Tienes un lápiz y nadie sabe todavía qué va a pasar. Ni siquiera el dragón.",
    ask: "¿Cómo inventas un héroe inolvidable?",
    look: "¿Qué pasa antes de que un cuento o un libro esté listo?",
    act: "Inventa un héroe. ¿Qué le gusta? ¿De qué tiene miedo? ¿Qué lleva en el bolsillo? Dibújalo y escribe dos frases.",
    fact: "Quien escribe suele repetir la misma historia muchas veces, hasta que queda bien.",
    bravo: "¿Fin? ¡No, principio! Tu héroe quiere más historias."
  },
  librarian: {
    name: "Bibliotecario/a",
    title: "La sala del tesoro",
    intro: "Trabajas en una biblioteca. En tus estantes hay miles de historias, y alguien pregunta: ¿tienes una de ballenas?",
    ask: "¿Cómo encuentras un libro entre miles?",
    look: "¿Cómo se encuentra un libro en la biblioteca?",
    act: "Coge diez libros. Ordénalos por tamaño, luego por color y luego por tema. ¿Cómo se encuentra uno más fácilmente? Haz también un marcapáginas.",
    fact: "En algunos lugares, los libros viajan hasta los niños en burro o en camello.",
    bravo: "¡Bravo! Gracias a ti, un libro encontró a su lector."
  },
  reporter: {
    name: "Reportero/a",
    title: "La caza de preguntas",
    intro: "Cuentas noticias. Libreta, micrófono, buenos zapatos. Hoy ha pasado algo y quieres contarlo con la verdad.",
    ask: "¿Qué le preguntarías a un explorador?",
    look: "¿Qué se hace antes de hablar por el micrófono?",
    act: "Usa una cuchara como micrófono. Haz cinco preguntas a alguien de casa: quién, qué, dónde, cuándo y por qué. Luego cuenta la noticia a toda la familia.",
    fact: "Los buenos reporteros comprueban una historia con más de una persona.",
    bravo: "Y ahora, las noticias: ¡has hecho un gran trabajo!"
  }
}
};
