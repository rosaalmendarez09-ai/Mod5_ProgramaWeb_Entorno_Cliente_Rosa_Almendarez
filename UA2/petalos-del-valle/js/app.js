// app.js - Pétalos del Valle (ESQUELETO DE APOYO)
// Complete cada sección en orden. Las pistas dicen QUÉ hacer;
// usted escribe el código.
// Pruebe con Live Server y la consola (F12) después de cada sección.

// ---------- Elementos de la página (YA ESTÁN LISTOS)
const botonUb = document.getElementById("ubicar");
const filtro = document.getElementById("filtro");
const listaCatalogo = document.getElementById("lista-catalogo");
const resumenCatalogo = document.getElementById("resumen-catalogo");
const formulario = document.getElementById("formulario");
const cliente = document.getElementById("cliente");
const selItem = document.getElementById("item");
const cantidad = document.getElementById("cantidad");
const extra = document.getElementById("extra");
const estimado = document.getElementById("estimado");
const enviar = document.getElementById("enviar");
const listaRegistros = document.getElementById("lista-registros");
const textoUbicacion = document.getElementById("texto-ubicacion");


// ---------- Datos
const CLAVE_REGISTROS = "petalos-del-valle.registros";
const CLAVE_UBICACION = "petalos-del-valle.ubicacion";
let catalogo = [];      // se llena con el JSON
let registros = [];     // objetos Registro

// Formato de colones: 18500 → "₡18 500"
const colones = (n) => `₡${n.toLocaleString("es-CR")}`;

// switch: devuelve el nombre visible de cada categoría
//?Convierte los codigos desde json para mostrar las catgorias
function nombreCategoria(categoria) {
  switch (categoria) {
    case "ramo":
      return "Ramo";

    case "planta":
      return "Planta";

    case "evento":
      return "Evento";

    default:
      return "Otra categoría";
  }
}


// ---------- 1. Catálogo
function mostrarCatalogo() {
  //?Devuelve todos los servicios o la categoría elegida
  elegidos = catalogo.filter((servicio) => "todos" || servicio.categoria === filtro.value);


  const destacado = catalogo.find((servicio) => servicio.destacado === true); //?Busca el servocio destacado en catalogo

  listaCatalogo.innerHTML = "";//? Es casi obligatorio limpiar para no duplicar elementos

  for (const servicio of elegidos) { //?recorro cada servicio
    const elemento = document.createElement("li");
    let texto = `${servicio.nombre} · ${nombreCategoria(servicio.categoria)} · ${colones(servicio.precio)}`;

    //? identifico servicios no disponibles
    if (!servicio.disponible) {
      elemento.classList.add("agotado");
      texto += " (agotado)";
    }

    //? al destacado le doy la class"destacado"
    if (destacado && servicio.codigo === destacado.codigo) {

      // si es el destacado: classList.add("destacado") y prepend;
      elemento.classList.add("destacado");
      texto += " << Recomendado";
      elemento.textContent = texto;
      listaCatalogo.prepend(elemento);

    } else {  //    si no, append
      elemento.textContent = texto;
      listaCatalogo.append(elemento);
    }
  }

  // d) disponibles = elegidos.filter(…); 
  const disponibles = elegidos.filter((servicio) => servicio.disponible);
  //suma con reduce;
  const suma = disponibles.reduce((acumulado, servicio) =>
    acumulado + servicio.precio, 0
  );
  //promedio redondeado;
  const promedio = disponibles.length > 0
    ? Math.round(suma / disponibles.length)
    : 0; //?utilizo ternario

  // e) resumen: "N disponibles · promedio ₡X"
  resumenCatalogo.textContent =
    `${disponibles.length} disponibles · promedio ${colones(promedio)}`;
}

//!==
function llenarSelect() {
  selItem.innerHTML = "";//? obligatorio limpiar para evitar duplicados

  for (const servicioD of disponibles) {
    const opcion = document.createElement("option");

    //? Por cada disponible: crear <option> con value = codigo
    opcion.value = servicioD.codigo;

    //? nombre y el precio en colones.
    opcion.textContent = `${servicioD.nombre} (${colones(servicioD.precio)})`;

    selItem.append(opcion);
  }
}

// ---------- 2. Formulario
function registroDelFormulario() {

  // Buscar el item elegido con find (codigo === selItem.value)
  const itemElegido = catalogo.find((servicio) => servicio.codigo === selItem.value);

  //evitamos errores sino seleccionaron servicio
  if (!itemElegido) {
    return null;
  }

  //?nombre sin espacios para eso usamos el .trim()
  return new Registro(cliente.value.trim(), itemElegido, cantidad.value, extra.checked);
}

function revisarFormulario() {
  // nombreOk: al menos 3 letras (trim) · cantidadOk: Number(cantidad) >= 1
  // classList.toggle("error", …) en el nombre si escribió algo muy corto
  // enviar.disabled = … (apagado si algo no está bien)
  // estimado: "Total estimado: ₡…" con registroDelFormulario().total()
}

// Pista: addEventListener "input" en cliente y cantidad;
// "change" en item, extra y filtro

// ---------- 3. Historial
function mostrarRegistros() {
  // Vaciar la lista y crear un <li> por registro con r.resumen()
}

function guardarRegistros() {
  // localStorage.setItem(CLAVE_REGISTROS, JSON.stringify(registros))
}

function cargarRegistros() {
  // getItem → si es null, salir · JSON.parse → map(…) a new Registro(…)
}

// Pista: evento "submit" del formulario: preventDefault, crear, push,
// guardar, mostrar, reset y revisarFormulario()

// ---------- 4. Geolocalización
function mostrarUbicacion(u) {
  // "Ubicación guardada: lat, lng · fecha"
}

// Pista: click en #ubicar: revisar "geolocation" in navigator,
// getCurrentPosition(éxito, error). En el éxito: objeto { lat, lng, fecha },
// setItem con JSON.stringify y mostrarUbicacion. En el error: el mensaje.

// ---------- Inicio
// a) Si hay ubicación guardada, mostrarla
// b) cargarRegistros() y mostrarRegistros()
// c) fetch("data/arreglos.json") → respuesta.json() →
//    catalogo = datos.arreglos;
//    mostrarCatalogo(); llenarSelect(); revisarFormulario();
