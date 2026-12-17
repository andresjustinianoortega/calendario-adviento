// Edita aquí tus 24 actividades (día 1 al día 24)
const actividades = [
  { dia: 1, titulo: "BIENVENIDA A NUESTRO DICIEMBRE", 
      descripcion: "Hola mi amorrr, este es nuestro calendario de adviento. Cada dia del mes hasta navidad se vienen cosas bonitas. ¡Prepárate para 24 días de sorpresas! \n\n En esta oportunidad se me ocurrio que hagamos cosas diferentes y sobre todo, que la pasemos muy bien. Cada dia te presentare una actividad nueva que solo podra ser revisada el dia que toque, otro dia no se activa. La mayoria son actividades en pareja que tambien, por si toca, podemos acomodarlas para hacerlas cuando tengamos mas tiempito, o cuando haya algun evento, o cuando simplemente no nos sintamos de muchas ganas.\n\n Sin muchas vueltas, aqui esta el detalle del primer dia! Te prepare una carta para ti. ¡Espero que te guste!", 
      imagen: "nosotroscongorritos.png"},
  { dia: 2, titulo: "¿Cuanto nos conocemos?", 
      descripcion: "En esta ocasión, vamos a jugar un juego para descubrir cuánto realmente sabemos el uno del otro. Consiste en una ronda de 10 preguntas. El que pierda le debera una penitencia a la otra persona que puede ser cobrada en ese momento o cuando el ganador lo disponga.",
      imagen: "cuestionario.png", enlace: "", textoEnlace: "Ver enlace" },
  { dia: 3, titulo: "Armemos nuestro arbolito", 
    descripcion: "En el dia de hoy, te invito a que armemos nuestro arbolito de navidad juntos. ¡Será un momento muy especial y divertido! \n\n Para esta ocasion tenemos las opciones de realizarlo el dia de hoy o programarlo para cuando tengamos mas tiempo.", 
    imagen: "arbolito.webp", enlace: "", textoEnlace: "Ver enlace" },
  { dia: 4, titulo: "¡Fotitos navideñas!", 
    descripcion: "En esta ocasión, armaremos nuestro arbolito de navidad juntitos y lo decoraremos como mas nos guste.\n\n Una vez terminado el arbolito empiezan las fotos navideñas, mas que un recuerdo, me gustaria hacerlo como tradicion nuestra, para que asi nos emocionemos por cada navidad que pasemos lado a lado.", 
    imagen: "fotonavideña.png" },
  { dia: 5, titulo: "¡Hagamos un postre navideño!", 
    descripcion: "Para esta ocasión, te propongo que hagamos un postre navideño juntos. Dentro de las opciones que contemple tenemos:\n\n - Galletas navideñas \n - Brownies navideños \n - Alguna de tu preferencia",
    imagen: "postres.jpg" },
  { dia: 6, titulo: "Armemos nuestros outfits",
    descripcion: "Esta actividad consiste en que cada uno escoga el outfit de la otra persona. Iremos al ventura nos meteremos a la tienda de preferencia y cada uno escogera el outfit de la otra persona. Al finalizar haremos una encuesta para saber cual outfit esta mas pintudo.\n\n Nuevamente el perdedor tendra una penitencia que sera dictada por el ganador de la actividad. ", 
    imagen: "matching.jpeg"},
  { dia: 7, titulo: "Escogemos nuestros outfitsss", 
    descripcion: "La actividad consiste en escoger el outfits de nuestra pareja. Yo eligire lo que te pondras en el dia y sin excusas usaras eso durante toda la salida JAJAJ, luego iremos a mi casa y yo usare lo que vos escojas para mi. \n\n Luego tendremos una bonita date, luciendo los outfits que cada uno escogio, SIN EXCUSAS",imagen: "outfi.jpeg", enlace: "", textoEnlace: "Ver enlace" },
  { dia: 8, titulo: "Recreando fotosss", 
    descripcion:"Para esta ocasion intentaremos hacer fotos chistosas, ridiculas o de yoga que veamos en tiktok o pinterest JAJAJAJ.", imagen: "graciosas.jpeg", enlace: "", textoEnlace: "Ver enlace" },
  { dia: 9, titulo: "Nuestro Año Nuevooo", 
    descripcion: "Ahora si, el dia de hoy nos sentamos y hablamos bien de nuestro año nuevo. Planes, ideas, itinerarios, costos, todos los detalles para ponernos de acuerdo y que recibamos el 2027 de la mejor manera posible.\n\n Pd. este dia es mi graduacion asi que depende del tiempo JAJAJAJAJ ", imagen: "añonuevo.jpeg", enlace: "", textoEnlace: "Ver enlace" },
  { dia: 10, titulo: "¡Noche de peliculas!", 
    descripcion: "Para esta ocasion tendremos una noche de peliculas. Podemos elegir cualquier pelicula que nos guste y disfrutar juntos.\n\n Lo normal seria escoger entre peliculas navideñas JAJAJ pero en esta ocasion podemos elegir de cualquier genero, una pelicula que nos haga mucha ilusion o una que nos guste muchooo", imagen: "peliculas.jpeg", enlace: "", textoEnlace: "Ver enlace" },
  { dia: 11, titulo: "Pinturas Navideñasss", 
    descripcion: "En este dia, haremos pinturas navideñas juntosss. Cada uno tendra su lienzo y tendra que hacer su propia creacion pero con tematica navideña.\n\n Podemos acompañarlo con algo rico para comer, buena musica o un vinito :)", imagen: "pinturas.jpeg", enlace: "", textoEnlace: "Ver enlace" },
  { dia: 12, titulo: "Playlist combinada", 
    descripcion: "Para esta ocasion haremos una playlist combinada con canciones que nos gusten a ambos. Podemos elegir de cualquier genero y crear una lista que nos haga sentir bien mientras pasamos el tiempo juntos.\n\n Tomar en cuenta el Spotify Wrapped de cada uno, nuestras canciones del nuestro top 5 deben estar si o si. Esta playlist la usaremos siempre que tengamos largos viajes, o momentos juntos", imagen: "playlist.jpeg", enlace: "", textoEnlace: "Ver enlace" },
  { dia: 13, titulo: "Paseo especial", 
    descripcion: "El dia de hoy, alista tus nalgas porque me acompañaras a un paseo especial. Es un cafe con vistas hermosas y un poco lejitos JAJAJA pero valdra totalmente la pena.\n\n Vos encargate de arreglarte y ponerte hermosa como siempre que yo pasare por vos 4:30 pm para llevarte y que tengamos un domingo hermoso en pareja.", 
    imagen: "paseoespecial.jpeg", enlace: "", textoEnlace: "Ver enlace" },
  { dia: 14, titulo: "Planeemos nuestra cena navideña y cartas al futuro", 
    descripcion: "El dia de hoy nos sentaremos a planear detalladamente nuestra cena navideña. Podemos elegir los platos que nos gusten y prepararlos juntos, o podemos optar por realizar una cena en un lugar elegante. \n\n Aqui definimos la fecha, el menu, la entrada, el lugar, la decoracion y todos los detalles que haran de esa noche algo muy bonito para ambos. \n\n Como un extra, propongo la idea que para la cena, cada uno escriba una carta al futuro. Expresando que es lo que esperamos el uno del otro, que es lo que esperamos de la relacion y como queremos que sean nuestras vidas en este 2027.", imagen: "cenanavideña.jpeg", enlace: "", textoEnlace: "Ver enlace" },
  { dia: 15, titulo: "Noche de Girls!!", 
    descripcion: "Para este dia, tendremos una noche de Spa. La noche consiste en granitos, mascarillas, masajes, rasurarme JAJAJA y skincare amigaaa.\n\n De prefrencia, solo como sugerencia, mejor si omitimos los cortes o sangrados de la ecuacion, gracias :)", imagen: "skincare.jpeg", enlace: "", textoEnlace: "Ver enlace" },
  { dia: 16, titulo: "Ida al cine", 
    descripcion: "El dia de hoy tenemos una cita en el cine!! Iremos a ver Avengers: Doomsday, y si, capaz no conoces mucho, pero perdon no puedo aguantar para verla JAJAJA y mucho menos para no hacerlo con vos. \n\n Asi que alista tu mejor outfit y presta atencion porque te explicare el contexto de todo para que no estes tan perdida JAJAJA. ", imagen: "doomsday.webp", enlace: "", textoEnlace: "Ver enlace" },
  { dia: 17, titulo: "Planeemos nuestro año nuevo", 
    descripcion: "Esta vez, nos sentamos a organizar lo que sera nuestro ultimo dia del año. Aqui veremos todo lo que conlleva el viaje que pensamos hacer: \n - Pasaje \n - Estadia \n - Costos \n - Comidas \n - Itinerarios \n - Fechas \n\n Junto con esto, podemos cocinar algo rico para compartir mientras discutimos todos los puntos que debemos tomar en cuenta :)", imagen: "cocha.jpeg", enlace: "", textoEnlace: "Ver enlace" },
  { dia: 18, titulo: "Noche de Girls!!", 
    descripcion: "Para este dia, tendremos una noche de Spa. La noche consiste en granitos, mascarillas, masajes, rasurarme JAJAJA y skincare amigaaa.\n\n De prefrencia, solo como sugerencia, mejor si omitimos los cortes o sangrados de la ecuacion, gracias :)", imagen: "skincare.jpeg", enlace: "", textoEnlace: "Ver enlace" },
  { dia: 19, titulo: "Cenita navideña", 
    descripcion: "Mi amor, el dia de hoy es para nosotros, es nuestra cena navideña. El dia de hoy disfrutemos, no solo de la velada, de nuestra compañia, recordemos y vivamos una noche tranquila, con mucho cariño, besos, abrazos, risas y una muy rica carne :).", imagen: "cenita.jpeg", enlace: "", textoEnlace: "Ver enlace" },
  { dia: 20, titulo: "Fiesta de Meli", 
    descripcion: "Despues de tanto, despues de tantos vestidos, despues de ponernos de acuerdo, hoy disfrutaremos de una noche especial. Aprovechemos para bailar, reirnos, divertirnos como tanto a mi como a vos mas nos encanta. \n\n Ni idea de como sera el tema del trago el dia de hoy por lo que es domingo JAJAJAJ pero juntitos y felices, asi nos quiero ver toda la noche.", 
    imagen: "fiesta.jpeg", enlace: "", textoEnlace: "Ver enlace" },
  { dia: 21, titulo: "Postresito navideño", 
    descripcion: "Cosas que queremos hacer en el año nuevo o en nuestro viaje", imagen: "", enlace: "", textoEnlace: "Ver enlace" },
  { dia: 22, titulo: "Noche de peliculas", 
    descripcion: "10 cosas que amo de ti", imagen: "amo.png", enlace: "", textoEnlace: "Ver enlace" },
  { dia: 23, titulo: "Cenita con los amigos", 
    descripcion: "Descripción de la actividad del día 23.", imagen: "", enlace: "", textoEnlace: "Ver enlace" },
  { dia: 24, titulo: "Nochebuena juntos", 
    descripcion: "Llego el dia mi amor, te espero en la noche para nuestra primera navidad juntos", imagen: "", enlace: "", textoEnlace: "Abrir sorpresa" }
];

const params = new URLSearchParams(window.location.search);
let modoPrueba = params.get("test") === "true";
let toquesTitulo = 0;

const contenedor = document.getElementById("calendario");
const estadoFecha = document.getElementById("estado-fecha");
const tituloCalendario = document.getElementById("titulo-calendario");

const modal = document.getElementById("modal");
const cerrarModal = document.getElementById("cerrar-modal");
const modalDia = document.getElementById("modal-dia");
const modalTitulo = document.getElementById("modal-titulo");
const modalDescripcion = document.getElementById("modal-descripcion");
const modalImagen = document.getElementById("modal-imagen");
const modalEnlace = document.getElementById("modal-enlace");

function puedeAbrirDia(dia) {
  if (modoPrueba) return true;

  const hoy = new Date();
  const mes = hoy.getMonth(); // 11 = Diciembre (enero es 0)
  const diaActual = hoy.getDate();

  // Solo se habilitan días de diciembre que ya llegaron (o ya pasaron)
  return mes === 11 && dia <= diaActual;
}

function abrirModal(item) {
  modalDia.textContent = `${item.dia} de diciembre`;
  modalTitulo.textContent = item.titulo;
  modalDescripcion.textContent = item.descripcion;

  if (item.imagen && item.imagen.trim() !== "") {
    modalImagen.src = item.imagen;
    modalImagen.classList.remove("oculto");
  } else {
    modalImagen.removeAttribute("src");
    modalImagen.classList.add("oculto");
  }

  if (item.enlace && item.enlace.trim() !== "") {
    modalEnlace.href = item.enlace;
    modalEnlace.textContent = item.textoEnlace || "Abrir enlace";
    modalEnlace.classList.remove("oculto");
  } else {
    modalEnlace.removeAttribute("href");
    modalEnlace.classList.add("oculto");
  }

  modal.classList.remove("oculto");
}

function renderizarCalendario() {
  contenedor.innerHTML = "";
  const hoy = new Date();
  const esDiciembre = hoy.getMonth() === 11;

  if (modoPrueba) {
    estadoFecha.textContent = "Modo prueba activo: todos los días desbloqueados";
  } else if (esDiciembre) {
    estadoFecha.textContent = `Hoy es ${hoy.getDate()} de diciembre. Veamos que tenemos para hoy :)`;
  } else {
    estadoFecha.textContent = "Aún no es diciembre. Las casillas se abrirán cuando llegue su día correspondiente.";
  }

  actividades.forEach((item) => {
    const habilitado = puedeAbrirDia(item.dia);
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = `casilla ${habilitado ? "" : "bloqueada"}`;
    boton.innerHTML = `
      <span class="numero">${item.dia}</span>
      <span class="etiqueta">${habilitado ? "de diciembre" : "de diciembre"}</span>
    `;

    boton.addEventListener("click", () => {
      if (!habilitado) return;
      abrirModal(item);
    });

    contenedor.appendChild(boton);
  });
}

tituloCalendario.addEventListener("click", () => {
  toquesTitulo += 1;
  if (toquesTitulo >= 5) {
    modoPrueba = !modoPrueba;
    toquesTitulo = 0;
    renderizarCalendario();
  }
});

cerrarModal.addEventListener("click", () => modal.classList.add("oculto"));
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.classList.add("oculto");
});

renderizarCalendario();