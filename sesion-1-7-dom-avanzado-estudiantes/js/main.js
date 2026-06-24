// SESIÓN 1.7 - Manipulación Avanzada del DOM
// Proyecto base para estudiantes

const btnCargar = document.querySelector("#btn-cargar");
const btnAgregarFinal = document.querySelector("#btn-agregar-final");
const btnAgregarInicio = document.querySelector("#btn-agregar-inicio");
const btnAviso = document.querySelector("#btn-aviso");
const btnResumen = document.querySelector("#btn-resumen");
const btnReemplazarPrimera = document.querySelector("#btn-reemplazar-primera");

const resumen = document.querySelector("#resumen");
const panelEquipos = document.querySelector("#panel-equipos");
const listaEquipos = document.querySelector("#lista-equipos");

function crearTarjetaEquipo(equipo) {
  // TODO 1: crear un article con document.createElement("article")
  // TODO 2: agregar la clase card-equipo
  // TODO 3: si equipo.destacado es true, agregar la clase destacado
  // TODO 4: crear h3 y párrafos con createElement()
  // TODO 5: asignar contenido con textContent
  // TODO 6: crear botón eliminar
  // TODO 7: al hacer clic, eliminar la tarjeta usando parentElement y remove()
  // TODO 8: agregar los elementos internos con append()
  // TODO 9: retornar la tarjeta
  tarjetaequipo = document.createElement("article");
  tarjetaequipo.classList.add("card-equipo");
  if (equipo.destacado) {
    tarjetaequipo.classList.add("destacado");
  }

  const nombre = document.createElement("h3");
  nombre.textContent = equipo.nombre;

  const ciudad = document.createElement("p");
  ciudad.textContent = `Ciudad: ${equipo.ciudad}`;

  const estadio = document.createElement("p");
  estadio.textContent = `Estadio: ${equipo.estadio}`;

  const botonEliminar = document.createElement("button");
  botonEliminar.textContent = "Eliminar";
  botonEliminar.addEventListener("click", () => {
    tarjetaequipo.parentElement.removeChild(tarjetaequipo);
    actualizarResumen();
  });

  tarjetaequipo.append(nombre, ciudad, estadio, botonEliminar);

  return tarjetaequipo;
}

async function cargarEquipos() {
  try {
    // TODO: usar fetch("data/equipos.json")
    // TODO: convertir la respuesta con .json()
    // TODO: limpiar el contenedor con replaceChildren()
    // TODO: recorrer datos.equipos y crear tarjetas
    // TODO: insertar cada tarjeta con append()
    // TODO: actualizar el resumen
    const datos = await fetch("data/equipos.json")
    const equipos = await datos.json();
    listaEquipos.replaceChildren();
    equipos.equipos.forEach((equipo) => {
      const tarjeta = crearTarjetaEquipo(equipo);
      listaEquipos.append(tarjeta);
    });
    actualizarResumen();
  } catch (error) {
    console.error("Error al cargar equipos:", error);
  }
}

function agregarEquipoAlFinal() {
  // TODO: crear un objeto equipo de prueba
  // TODO: crear una tarjeta y agregarla con append()
  const equipoPrueba = {
    nombre: "Equipo de Prueba final",
    ciudad: "Ciudad de Prueba final",
    estadio: "Estadio de Prueba final",
    destacado: false
  };
  const tarjeta = crearTarjetaEquipo(equipoPrueba);
  listaEquipos.append(tarjeta);
}

function agregarEquipoAlInicio() {
  // TODO: crear un objeto equipo de prueba
  // TODO: crear una tarjeta y agregarla con prepend()
  const equipoPrueba = {
    nombre: "Equipo de Prueba inicio",
    ciudad: "Ciudad de Prueba inicio",
    estadio: "Estadio de Prueba inicio",
    destacado: false
  };
  const tarjeta = crearTarjetaEquipo(equipoPrueba);
  listaEquipos.prepend(tarjeta);
}

function insertarAviso() {
  // TODO: crear un elemento p
  // TODO: asignar clase aviso y texto
  // TODO: insertarlo antes del panel con before()
  const aviso = document.createElement("p");
  aviso.classList.add("aviso");
  aviso.textContent = "aviso 👍";
  panelEquipos.before(aviso);
}

function actualizarResumen() {
  // TODO: usar listaEquipos.children.length
  // TODO: crear un p con el total de tarjetas
  // TODO: usar resumen.replaceChildren(mensaje)
  const totalTarjetas = listaEquipos.children.length;
  const mensaje = document.createElement("p");
  mensaje.textContent = "Total de tarjetas: " + totalTarjetas;
  resumen.replaceChildren(mensaje);
}

function reemplazarPrimeraTarjeta() {
  // TODO: obtener listaEquipos.firstElementChild
  // TODO: validar si existe
  // TODO: crear una nueva tarjeta
  // TODO: reemplazar la primera tarjeta con replaceWith()
  const primeraTarjeta = listaEquipos.firstElementChild;
  if (primeraTarjeta) {
    const equipoReemplazo = {
      nombre: "Equipo Reemplazo",
      ciudad: "Ciudad Reemplazo",
      estadio: "Estadio Reemplazo",
      destacado: true
    };
    const nuevaTarjeta = crearTarjetaEquipo(equipoReemplazo);
    primeraTarjeta.replaceWith(nuevaTarjeta);
  } else {
    alert("No hay tarjetas para reemplazar.");
  }   
}

btnCargar.addEventListener("click", cargarEquipos);
btnAgregarFinal.addEventListener("click", agregarEquipoAlFinal);
btnAgregarInicio.addEventListener("click", agregarEquipoAlInicio);
btnAviso.addEventListener("click", insertarAviso);
btnResumen.addEventListener("click", actualizarResumen);
btnReemplazarPrimera.addEventListener("click", reemplazarPrimeraTarjeta);
