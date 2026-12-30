// =========================================================================
// LISTA DE JUEGOS — CÓMO AGREGAR UNO NUEVO
// =========================================================================
// 1. Copia el siguiente bloque y pégalo al final de la lista (antes de "];"):
//
//    {
//        titulo: "Nombre del Juego",
//        imagen: "img/nombre-del-archivo.png",
//        descripcion: `
//            Primer párrafo de tu reseña.
//
//            Segundo párrafo (deja una línea en blanco para separar párrafos).
//            También puedes resaltar texto usando **negrita**.
//        `
//    },
//
// 2. Guarda la imagen dentro de la carpeta "img/" con ese mismo nombre.
//    Consejo: en GitHub Pages usa minúsculas y sin espacios (ej: mi-juego.png).
// 3. Guarda y sube los cambios a GitHub. ¡Listo!
// =========================================================================

const JUEGOS = [
    {
        titulo: "Until Then",
        imagen: "img/a.png",
        descripcion: `
            Es una historia en la cual la vas a jugar a tu parecer, vas a decidir lo que te parezca en ese momento.
            Llegara un momento en el cual vas a pensar("Estuvo bien que haya decidido esto"), te vas a cuestionar, vas a tener que darte cuenta que no sabes todo lo que pasa, ni tampoco como tus acciones afectan a los demas.
            Pero no te preocupes,**The World Hasn't Ended Yet**
        `
    },
    {
        titulo: "Kingdom Hearts III",
        imagen: "img/b.png",
        descripcion: `
            Vas a empezar a jugar dos horas despues de que abriste el juego debido a las animaciones(Cero quejas), cuando realmente empieza el juego es un hack and slash pero con personajes de disney, es una locura tener a Goofy y Donald al lado tuyo y hablandote.
            Pasas a otro mundo, descubres nuevas espadas y nuevos combos, cada vez haces mejores combos.
            Una vez que llegas al mundo de Piratas de Caribe te das cuenta que es un juego demasiado lindo por todo, tiene muy buenas animaciones y los mundos todo tipo de detalle.
            Cada vez que pasas de mundos es una experiencia nueva,(Igual preparate para perder un control)
        `
    },
    {
        titulo: "Age of Empires II",
        imagen: "img/c.jpg",
        descripcion: `
            Apareces, creas cincuenta granjas, dos minas y un aserradero, mandas 100 aldeanos repartidos entre todos los trabajos.
            Aparece un caballo de color distinto, asesina uno de tus aldeanos.
            Ascendés hasta la era de los Castillos, preparas 50 catapultas ,50 guerreros, 200 mosqueteros y 300 caballos.
            Procedes a empezar una guerra mundial contra todos, cerras todas sus formas de ingresos sin alianzas y los dominas en recursos atacando sus minas, le armas una muralla de piedra y preparas una defensa.
            A todo esto nadie se esperaba, que en tu base estuvieras preparando una mega incursion
        `
    },
    {
        titulo: "Dispatch",
        imagen: "img/d.png",
        descripcion: `
            Es una buena historia la que te cuentan, mas el agregado de las decisiones que tomas en el camino, decidiendo vos que haces.
            Tiene una buena mecanica que con el tiempo si tomaste tal decision te lo van a hacer saber con el tiempo.
        `
    },
    {
        titulo: "Ancient Wars: Sparta",
        imagen: "img/e.png",
        descripcion: `
            Masacaras a media Roma, derribas estatuas gigantes, pones el pecho contra todos a lo discapacitado mental peleas contra todo lo que te venga.
        `
    },
    {
        titulo: "Battlefield 2",
        imagen: "img/h.png",
        descripcion: `
            Cuando se da el caso que encontras una lobby, y empieza la captura de puntos, parece como si estuvieras en mitad de Siria, saltan tiros por todos lados, te revientan granadas en los pies, aparece un tanque cuando menos te lo esperas.
            Y llegado el caso que te tumbaran, aparece alguien entre mitad de los tiros y el humo (Un medico), te salva, estas a punto de darle las gracias y es bombardeado por un tanque.
        `
    },
    {
        titulo: "Payday 2",
        imagen: "img/banco.png",
        descripcion: `
            Es una adiccion hacer un robo en sigilo, lo practicas, todos los intentos anteriores para que llegue ese momento en que se alinean todos los astros, todas las cosas salen, y se encuentran perfectas.
            Te escapas y suena uno de los mejores Soundtracks que hay para darte ese éxtasis de hacerlo perfecto
        `
    },
    {
        titulo: "Project Winter",
        imagen: "img/cague.png",
        descripcion: `
            Te toco ser asesino, planeas un asesinato junto a tu complice, aparece un gordo barbon con una escopeta y se asusta de todos excepto de vos
            Te volves su amigo, lo invitas a que entre a un lugar en mitad de la nieve contigo , y no lo asesinas porque te cae bien.
            Lo ayudas a completar las misiones y cuando esta justo apunto de salvarse , lo traicionas a sangre fria junto con tu complice
        `
    },
    {
        titulo: "DayZ",
        imagen: "img/correr.png",
        descripcion: `
            Apareces en una ciudad con todo en Ruso, no entendes nada y no pienses que vayas a entender algo
            Despues de pasar horas recorriendo medio mapa te aparece una pantalla en negro que dice "Moriste" ,haces respawn.
            Aprendiste Ruso magicamente sabes que te encontras en Kamishovo, asesinas a media poblacion sin tener compasión con nadie para ir hacia el Norte

            Psdt - El hambre comienza aparecer, junto con las risas de las personas que has ingerido
        `
    },
    {
        titulo: "Cuphead",
        imagen: "img/cumhead.png",
        descripcion: `
            Es interesante jugarlo con alguien, a veces se vuelve medio estresante por el hecho de que es complicado, pero en cada intento avanzas hasta llegar a un punto mas lejos.
            Llegado al caso de que ya te aprendiste el patron, tenes la posibilidad de tener una buena run, es tan satisfactorio ganarle al boss de re mil mierda que te hizo quemar con quien lo estabas jugando
        `
    },
    {
        titulo: "The Walking Dead",
        imagen: "img/dead.png",
        descripcion: `
            Es una historia linda, desde que te presentan a Lee adentro del vehiculo de policia, y conoces a Clementine poco despues.
        `
    },
    {
        titulo: "Until Dawn",
        imagen: "img/dos.png",
        descripcion: `
            Verlo y Jugarlo son dos cosas distintas, desde el punto de vista cuando lo jugas, se hace mucho mas tenso todo, aunque puede ser que te acuerdas las decisiones y hagas como un poco de trampa, te sigue generando ese miedo que alguna vez viste por YT
        `
    },
    {
        titulo: "The Devil in Me",
        imagen: "img/experiencia.png",
        descripcion: `
            Es una experiencia de una noche y nunca mas, cuando te toca estar solo sin tu amigo, estas todo momento pensando que te esta observando alguien, y llegado la parte de los maniquis pasas mucho miedo porque no sabes si en verdad se estan moviendo o sos vos que estas asustado.
            Las decisiones a veces pueden ser medias curiosas como las desarrollan pero no lo hace tan malo.

            PSDT - Nunca te descuides de los Quick Time Events
        `
    },
    {
        titulo: "Ghost of Tsushima",
        imagen: "img/g.png",
        descripcion: `
            Lo podes jugar de dos maneras, sigilo o 1vs1 y me los cojo a todos.
            Si jugas en sigilo, tenes que pensar estrategias y aprender a jugar con todas las herramientas.
            Si jugas en 1vs1 sentis que sos David vs Goliath la mayoria del tiempo contra todos

            Despues en la parte visual y detalles, vale la pena mas recorrer las praderas y las llanuras que ir a la mision
        `
    },
    {
        titulo: "Halo 4",
        imagen: "img/halo.jpg",
        descripcion: `
            Es un juego entretenido por la variedad de armas y enemigos, a veces se hace medio tedioso limpiar las oleadas pero cuando descubris los vehiculos es una experiencia.
        `
    },
    {
        titulo: "First Class Trouble",
        imagen: "img/HDFP.png",
        descripcion: `
            Creas una lobby, empiezas a jugar, encuentras llaves que necesitas para pasar de nivel
            conversas con los que te encontraste, (Pasan de Nivel), todos discuten para sacar al Androide (No sacan a nadie)
            estas en el siguiente nivel se te acerca alguien y comienza a ganar tu confianza aunque desconfies igualmente te alegra no estar solo
            Ves como matan a alguien enfrente tuyo y junto a tu amigo, se complementan para matar al (Androide)

            Mataron a toda la tripulacion y ganaron (Los dos eran humanos por suerte)
        `
    },
    {
        titulo: "Prototype",
        imagen: "img/i.png",
        descripcion: `
            Predecesor del Infamous Second Son, apareces te dan una habilidad y empeza como maniatico hacer lo que tengas ganas, con el tiempo vas consiguiendo mas y mas habilidades para hacer mas estragos.
        `
    },
    {
        titulo: "Cyberpunk 2077",
        imagen: "img/j.png",
        descripcion: `
            Tiene mucho odio este juego pero al final, despues de quinientas actualizaciones es mas jugable, se hace muy entretenido al tener las mejoras y tambien le agrega un detallazo haber visto el anime de Cyberpunk.
            La historia es corta pero cuando te toca manejar hasta un lugar y estas con la radio con un temon es un puntazo
        `
    },
    {
        titulo: "South Park: The Stick of Truth",
        imagen: "img/k.png",
        descripcion: `
            Que decir
        `
    },
    {
        titulo: "High on Life",
        imagen: "img/l.png",
        descripcion: `
            Vivis la experiencia de estar junto a un comediante, el arma te va a cuestionar todo lo que haces, te va a tirar dialogos para que te diviertas, y no vayas a matar a un nene porque el arma te va hacer cuestionar tu moralidad
        `
    },
    {
        titulo: "Lethal Company",
        imagen: "img/lamejor.png",
        descripcion: `
            Uno de los primeros juegos en crear el genero para generar risas entre amigos conjunto al terror
            La primera vez que lo jugas te genera una sensacion de miedo cualquier cosa,cada sonido te perturba
            luego de un par de dias jugado , ya no es tan innovador hasta que metes mods

            Posdata - Con mods , te desquicias por las cosas que te pueden pasar como ver un sordo le hable a un mudo y se entiendan
        `
    },
    {
        titulo: "Black Ops II",
        imagen: "img/m.jpg",
        descripcion: `
            Entretenido el Gun game para pasar el rato, y agregale tambien que tenia los zombies (Mob Of The Dead)
        `
    },
    {
        titulo: "Crash of the Titans",
        imagen: "img/n.jpg",
        descripcion: `
            Un crash mundo abierto, con bichos que podes usar para pelear, cada bicho tiene su propia mecanica y a veces lo precisas tambien para los desafios que te pone el juego.
        `
    },
    {
        titulo: "Satisfactory",
        imagen: "img/o.png",
        descripcion: `
            Apareces te dicen que crees fabricas, haces caso y lo haces, comienzas a tener fallas de energia.
            Descubres el Carbon como medio de energia automatico, de repente pasaste 20 horas haciendo una mega estacion de maquinas a vapor
            Pero no tienes mas deficit de energia,hasta que descubras algo nuevo y repitas este ciclo.
            Descubres el Sulfuro, procedes a industrializar toda una zona para crear armas explosivas para matar a los enemigos
            Descubres el Petroleo, comienzas a crear fabricas de petroleo como modo de energia
            A todo esto no te diste cuenta y solamente piensas en como optimizar y mejorar la eficiencia de todas tus fabricas

            Psdt - Pasaste 100 horas creando una mega fabrica para que en menos de 10 minutos de investigacion descubras que se puede optimizar mas
        `
    },
    {
        titulo: "ObsCure",
        imagen: "img/obs.png",
        descripcion: `
            Un survival horror entre dos, todo lo que puede tener un survival horror pero ademas no te comes todos los sustos y vos solo te asustas, aca vienen a pasar mal los dos.
        `
    },
    {
        titulo: "Pathologic 2",
        imagen: "img/pathologic 2.png",
        descripcion: `
            Es una experiencia al tener que estar decidiendo segun lo que descubres mientras mueres un par de veces.
            El juego te explica desde el primer momento ("No puedes salvar a todos"),a quien vas a salvar?, con quien simpatizas mas?
        `
    },
    {
        titulo: "The Outlast Trials",
        imagen: "img/trials.png",
        descripcion: `
            Es un juego raro porque combina el terror con la diversion, al mismo tiempo te podes asustar como no parar de reir.
            Se hace mas entretenido con la dificultad en lo mas alto posible, te hace jugar casi siempre en sigilo y complementarte con tus amigos para hacer algo, y otra cosa los sustos nunca faltan
        `
    },
    {
        titulo: "The Last of Us",
        imagen: "img/u.png",
        descripcion: `
            Junto al dos, son juegazos, pero prefiero el uno porque con Joel te sentis mas indefenso a comparacion que del dos.
            La escasez de balas, no tener armas ni tampoco cuchillos y estar de frente contra seis chasqueadores es una experiencia complicada y bendita sea que existen los ladrillos
        `
    },
    {
        titulo: "God of War II",
        imagen: "img/v.png",
        descripcion: `
            Juego del Ps2 mitico, entretenido a monton con los combos y las armas que tenes, las peleas contra los jefes, (Te empomas a Afrodita), y tambien peleas contra Zeus en la primera hora de juego
        `
    },
    {
        titulo: "Dying Light",
        imagen: "img/x.png",
        descripcion: `
            Durante el dia sos Jesus, pegas patadas por todos lados, explotas garrafas, y matas a quien se te cante.
            Llega la noche y no hay posibilidad que te animes a salir para hacer lo mismo, la capacidad de los colericos en generarte miedo por estar ahi sin siquiera haberte visto, es increible ,y en el caso de que te esten siguiendo no hay forma de que te de para mirar para atras.
            Tenes dos partes en el juego, pre-gancho y post-gancho. Durante la primera parte te especializas en mejorar el parkour y las habilidades de matar
            Cuando llegas a conseguir el gancho el juego empieza a ser un desquicio de todas las cosas que podes hacer con las habilidades que descubriste anteriormente
        `
    },
    {
        titulo: "NieR: Automata",
        imagen: "img/y.png",
        descripcion: `
            Descubres que cualquier acto que hagas puede terminar como un final, entonces decides guiarte segun que harias tu
            Procedes a erradicar una aldea de robots que te ayudaron para descubrir que existe un final haciendo eso
            Empiezas a tomas decisiones mas conscientes despues con cada cosa que hagas.

            Descubres que existe el Final- E,
            no importa perder todo por ayudar a alguien mas
            **"TE RINDES AQUI?"**
        `
    },
    {
        titulo: "The Expanse",
        imagen: "img/z.png",
        descripcion: `
            Es un juego de decisiones pero al estar en el espacio genera mas tension por el miedo a que puede haber ahi afuera.
            Aunque parezca un juego de terror, es mucho mas intenso que eso te genera la tension del miedo pero te hace animarte a explorar aunque tengas un cuerpo colgando al lado tuyo
        `
    },
    {
        titulo: "Project Zomboid",
        imagen: "img/zomboid.png",
        descripcion: `
            No entendes nada, y vas a morir dentro de poco (Mueres)
            Empiezas devuelta pero intentas evitar errores que te hicieron morir, (Mueres)
            Comprendes que no se trata de solo correr y matar, te empiezas a centrar mas en sobrevivir, lees y te ejercitas
            un dia como cualquiera en una exploracion (Mueres)
            Lo intentas nuevamente ya sabes todo lo necesario para sobrevivir solamente un error te puede matar
            (Moriras)
        `
    },
    {
        titulo: "ARK: Survival Evolved",
        imagen: "img/ark.png",
        descripcion: `
            Es como una droga una vez que empezas y le encontras el sentido a todo.
            Es imposible parar, te consume hasta que consigas todos los dinos al 100%
        `
    },
    {
        titulo: "SOMA",
        imagen: "img/Soma.png",
        descripcion: `
            Es uno de esos terrores que te hacen cuestionarte que estas haciendo, casi no tiene sustos pero te deja en tension
            Te deja cuestionandote (El que pasaria)
        `
    },
    {
        titulo: "Rayman Origins",
        imagen: "img/rayman.png",
        descripcion: `
            Es bueno para pasar el rato, mecanica por niveles, correr como boludo para delante y que cada vez haya mas dificultad en los niveles
        `
    }
];
