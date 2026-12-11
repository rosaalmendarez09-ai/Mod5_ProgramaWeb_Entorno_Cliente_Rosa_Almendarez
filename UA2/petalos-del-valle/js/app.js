// app.js - Pétalos del Valle (ESQUELETO DE APOYO)
// Complete cada sección en orden. Las pistas dicen QUÉ hacer;
// usted escribe el código.
// Pruebe con Live Server y la consola (F12) después de cada sección.

// ---------- Elementos de la página (YA ESTÁN LISTOS)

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
const botonUb = document.getElementById("ubicar");

// ---------- Datos
const CLAVE_REGISTROS = "petalos-del-valle.registros";
const CLAVE_UBICACION = "petalos-del-valle.ubicacion";
let catalogo = [];      // se llena con el JSON
let registros = [];     // objetos Registro

// Formato de colones: 18500 → "₡18 500"
const colones = (n) => `₡${Number(n).toLocaleString("es-CR")}`;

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
  const elegidos = catalogo.filter((servicio) => filtro.value === "todos" || servicio.categoria === filtro.value);

  const destacado = catalogo.find((servicio) => servicio.destacado === true); //?Busca el servocio destacado en catalogo

  listaCatalogo.innerHTML = "";//? Es casi obligatorio limpiar para no duplicar elementos

  for (const arreglo of elegidos) { //?recorro cada servicio
    const elemento = document.createElement("li");

    let texto = `${arreglo.nombre} · ${nombreCategoria(arreglo.categoria)} · ${colones(arreglo.precio)}`;

    //? identifico servicios no disponibles
    if (!arreglo.disponible) {
      elemento.classList.add("agotado");
      texto += " (agotado)";
    }

    //? al destacado le doy la class"destacado"
    if (destacado && arreglo.codigo === destacado.codigo) {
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


function llenarSelect() {
  selItem.innerHTML = "";//? obligatorio limpiar para evitar duplicados

  const disponibles = catalogo.filter((servicio) => servicio.disponible);

  for (const servicio of disponibles) {
    const opcion = document.createElement("option");

    //? Por cada disponible: crear <option> con value = codigo
    opcion.value = servicio.codigo;

    //? nombre y el precio en colones.
    opcion.textContent = `${servicio.nombre} (${colones(servicio.precio)})`;

    selItem.append(opcion);
  }
}

// ---------- 2. Formulario
function registroDelFormulario() {

  // Buscar el item elegido con find (codigo === selItem.value)
  const itemElegido = catalogo.find((servicio) =>
    servicio.codigo === selItem.value
  );

  //?evitamos errores sino seleccionaron servicio
  if (!itemElegido) {
    return null;
  }

  //?nombre sin espacios para eso usamos el .trim()
  return new Registro(
    cliente.value.trim(),
    itemElegido,
    cantidad.value,
    extra.checked
  );
}

function revisarFormulario() {
  // nombreOk: al menos 3 letras (trim) · cantidadOk: Number(cantidad) >= 1
  const nombreLimpio = cliente.value.trim();

  // classList.toggle("error", …) en el nombre si escribió algo muy corto
  const nombreOk = nombreLimpio.length >= 3; //?nombre no puede ser menor de 3

  const cantidadOk = Number(cantidad.value) >= 1 //? si la cantidad es menor que 1.

  //? ayuda visual por si se digito menos de 3 letras
  cliente.classList.toggle("error", nombreLimpio.length > 0 && !nombreOk);

  // enviar.disabled = … (apagado si algo no está bien)
  enviar.disabled = !(nombreOk && cantidadOk && catalogo.length > 0 && selItem.value);

  // estimado: "Total estimado: ₡…" con registroDelFormulario().total()
  const registro = registroDelFormulario();
  estimado.textContent = `Total estimado: ${colones(registro ? registro.total() : 0)}`;
}


// ---------- 3. Historial
function mostrarRegistros() {
  // Vaciar la lista y crear un <li> por registro con r.resumen()
  listaRegistros.innerHTML = "";
  for (const registro of registros) {
    const elemento = document.createElement("li");//?creo el li

    elemento.textContent = registro.resumen();//?contenido
    listaRegistros.append(elemento);//?lo muestra
  }
}


function guardarRegistros() {

  //?vector: con stringify lo pasamos a texto
  localStorage.setItem(CLAVE_REGISTROS, JSON.stringify(registros));
}

function cargarRegistros() {
  //? devuelve null sino existe
  const datosGuardados = localStorage.getItem(CLAVE_REGISTROS);
  if (datosGuardados === null) {
    registros = [];
    return;
  }

  //? recorremos c/u y creamos el registro(json no conserva metodos)
  try {
    const datos = JSON.parse(datosGuardados);
    registros = datos.map((dato) => new Registro(
      dato.cliente,
      dato.item,
      dato.cantidad,
      dato.extra,
      dato.fecha
    ));
  } catch (error) {  //? evitamos que deje de funcionar
    console.error("No se puede recuperar datos guardados..", error);
    registros = [];
  }
}

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault(); //? cancela envío

  revisarFormulario(); //? repetimos validacion
  if (enviar.disabled) {
    return;
  }

  //? creamos con valores actuales
  const nuevoRegistro = registroDelFormulario();

  registros.push(nuevoRegistro); //? nuevo al final del vector

  //? guardamos 
  guardarRegistros();
  //? mostramos
  mostrarRegistros();
  //? reseteamos
  formulario.reset();
  //?revisamos
  revisarFormulario();
});

cliente.addEventListener("input", revisarFormulario);
cantidad.addEventListener("input", revisarFormulario);


selItem.addEventListener("change", revisarFormulario);
extra.addEventListener("change", revisarFormulario);


filtro.addEventListener("change", mostrarCatalogo);

// ---------- 4. Geolocalización
function mostrarUbicacion(ubicacion) {

  const fechaFormateada = new Date(ubicacion.fecha).toLocaleString("es-CR");//formato local

  textoUbicacion.textContent = `Ubicación guardada: ${ubicacion.lat}, ${ubicacion.lng} . ${fechaFormateada}`;
}

botonUb.addEventListener("click", () => {
  //importante porque hay navegadores que no tienen disponible la geolocalizacion
  if (!("geolocation" in navigator)) {
    textoUbicacion.textContent = "¡La ubicación no está disponible!";
    return;
  }

  navigator.geolocation.getCurrentPosition((posicion) => {
    const ubicacion = {
      lat: Number(posicion.coords.latitude.toFixed(4)),
      lng: Number(posicion.coords.longitude.toFixed(4)),
      fecha: new Date().toISOString()
    };

    localStorage.setItem(CLAVE_UBICACION, JSON.stringify(ubicacion));

    mostrarUbicacion(ubicacion);
  },
    (error) => {
      textoUbicacion.textContent = `No se puede ubicar ${error.message}`;
    }
  );
})

//? Al abrir la página, si hay una ubicación guardada, se muestra.
const ubicacionGuardada = localStorage.getItem(CLAVE_UBICACION);

if (ubicacionGuardada !== null) {
  try {
    mostrarUbicacion(JSON.parse(ubicacionGuardada));
  } catch (error) {
    console.error("No se pudo leer la ubicación guardada", error);
    textoUbicacion.textContent = "La ubicación guardada no válida.";
  }
}

// CargarRegistros() y mostrarRegistros()
cargarRegistros();
mostrarRegistros();

fetch("data/arreglos.json")
  .then((respuesta) => {
    if (!respuesta.ok) {
      throw new Error(`Error HTTP ${respuesta.status} al cargar arreglos.json`);
    }
    return respuesta.json();
  })

  .then((datos) => {
    catalogo = datos.arreglos; //guardamos el vector
    mostrarCatalogo();
    llenarSelect();
    revisarFormulario();
  })

  //? informamos de cualquier error(red o formato) en consola y pagina.
  .catch((error) => {
    console.error("No se pudo cargar el catálogo:", error);
    resumenCatalogo.textContent = "No se pudo cargar el catálogo de arreglos.";
    enviar.disabled = true;
  });

