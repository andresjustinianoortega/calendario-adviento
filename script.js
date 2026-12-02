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
  { dia: 4, titulo: "¡Decorar con nuestras propias bolitas navideñas!", 
    descripcion: "En esta ocasión, compramos los materiales necesarios para hacer desde cero nuestras propias bolitas navideñas. De esta forma decoraremos nuestro arbolito y tendra un pedacito nuestro en el.\n\n Para esta ocasion tenemos las opciones de realizarlo el dia de hoy o programarlo para cuando tengamos mas tiempo.", 
    imagen: "bolitas.jpg" },
  { dia: 5, titulo: "¡Hagamos un postre navideño!", 
    descripcion: "Para esta ocasión, te propongo que hagamos un postre navideño juntos. Dentro de las opciones que contemple tenemos:\n\n - Galletas navideñas \n - Brownies navideños \n - Alguna de tu preferencia",
    imagen: "postres.jpg" },
  { dia: 6, titulo: "Armemos nuestros outfits",
    descripcion: "Esta actividad consiste en que cada uno escoga el outfit de la otra persona. Iremos al ventura nos meteremos a la tienda de preferencia y cada uno escogera el outfit de la otra persona. Al finalizar haremos una encuesta para saber cual outfit esta mas pintudo.\n\n Nuevamente el perdedor tendra una penitencia que sera dictada por el ganador de la actividad. ", 
    imagen: "matching.jpeg"},
  { dia: 7, titulo: "Noche de Girlssss", 
    descripcion: "Para este dia, tendremos una noche de Spa. La noche consiste en granitos, mascarillas, masajes, rasurarme JAJAJA y skincare amigaaa.\n\n De prefrencia, solo como sugerencia, mejor si omitimos los cortes o sangrados de la ecuacion, gracias :)", imagen: "skincare.jpeg", enlace: "", textoEnlace: "Ver enlace" },
  { dia: 8, titulo: "10 cosas que amo de ti", 
    descripcion:"Para esta ocasion te prepare un detalle mi amor. Dentro de este frasco encontraras 10 rollitos con las cosas que mas me tienen loco de amor por vos. Para que nunca las olvides y para que sepas, lo importante y valiosa que sos para mi.", imagen: "amo.png", enlace: "", textoEnlace: "Ver enlace" },
  { dia: 9, titulo: "Nuestro Año Nuevooo", 
    descripcion: "Ahora si, el dia de hoy nos sentamos y hablamos bien de nuestro año nuevo. Planes, ideas, itinerarios, costos, todos los detalles para ponernos de acuerdo y que recibamos el 2027 de la mejor manera posible.\n\n Pd. este dia es mi graduacion asi que depende del tiempo JAJAJAJAJ ", imagen: "", enlace: "", textoEnlace: "Ver enlace" },
  { dia: 10, titulo: "¡Noche de peliculas!", 
    descripcion: "Para esta ocasion tendremos una noche de peliculas. Podemos elegir cualquier pelicula que nos guste y disfrutar juntos.\n\n Lo normal seria escoger entre peliculas navideñas JAJAJ pero en esta ocasion podemos elegir de cualquier genero, una pelicula que nos haga mucha ilusion o una que nos guste muchooo", imagen: "peliculas.jpeg", enlace: "", textoEnlace: "Ver enlace" },
  { dia: 11, titulo: "Actividad Día 11", 
    descripcion: "Descripción de la actividad del día 11.", imagen: "", enlace: "", textoEnlace: "Ver enlace" },
  { dia: 12, titulo: "Actividad Día 12", 
    descripcion: "Descripción de la actividad del día 12.", imagen: "", enlace: "", textoEnlace: "Ver enlace" },
  { dia: 13, titulo: "Actividad Día 13", 
    descripcion: "Descripción de la actividad del día 13.", imagen: "", enlace: "", textoEnlace: "Ver enlace" },
  { dia: 14, titulo: "Actividad Día 14", 
    descripcion: "Descripción de la actividad del día 14.", imagen: "", enlace: "", textoEnlace: "Ver enlace" },
  { dia: 15, titulo: "Actividad Día 15", 
    descripcion: "Descripción de la actividad del día 15.", imagen: "", enlace: "", textoEnlace: "Ver enlace" },
  { dia: 16, titulo: "Actividad Día 16", 
    descripcion: "Descripción de la actividad del día 16.", imagen: "", enlace: "", textoEnlace: "Ver enlace" },
  { dia: 17, titulo: "Actividad Día 17", 
    descripcion: "Descripción de la actividad del día 17.", imagen: "", enlace: "", textoEnlace: "Ver enlace" },
  { dia: 18, titulo: "Actividad Día 18", 
    descripcion: "Descripción de la actividad del día 18.", imagen: "", enlace: "", textoEnlace: "Ver enlace" },
  { dia: 19, titulo: "Actividad Día 19", 
    descripcion: "Descripción de la actividad del día 19.", imagen: "", enlace: "", textoEnlace: "Ver enlace" },
  { dia: 20, titulo: "Actividad Día 20", 
    descripcion: "Descripción de la actividad del día 20.", imagen: "", enlace: "", textoEnlace: "Ver enlace" },
  { dia: 21, titulo: "Actividad Día 21", 
    descripcion: "Descripción de la actividad del día 21.", imagen: "", enlace: "", textoEnlace: "Ver enlace" },
  { dia: 22, titulo: "Actividad Día 22", 
    descripcion: "Descripción de la actividad del día 22.", imagen: "", enlace: "", textoEnlace: "Ver enlace" },
  { dia: 23, titulo: "Actividad Día 23", 
    descripcion: "Descripción de la actividad del día 23.", imagen: "", enlace: "", textoEnlace: "Ver enlace" },
  { dia: 24, titulo: "Nochebuena juntos", 
    descripcion: "Descripción especial del 24 de diciembre.", imagen: "", enlace: "", textoEnlace: "Abrir sorpresa" }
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