//catalogo.js - Catálogo de un JSON, con fetch y metodos de vectores
//select del filtro para leer el value y escuchar el change
const filtro = document.getElementById("filtro");

const listCat = document.getElementById("lista-catalogo");

const resumenCat = document.getElementById("resumen-catalogo");

//vector vacío para llenearlo luego.Guarda servicios cuando vengan del JSON

let catalogo = [];
//Dibuja o crea los servicios disponibles de categoría elegida

function mostrarCatalogo() {
  const elegidos = catalogo
    //Solo los elegidos con filter
    .filter((s) => s.disponible) //solo disponibles
    .filter((s) => filtro.value === "todos" || s.categoria === filtro.value) //solo la categoria
    //ordenar por precio del más barato al más caro
    .sort((a, b) => a.precio - b.precio); //de mayor a menor
  //limpiar lista para no acumular al cambiar el filtro
  listCat.innerHTML = "";
  //crear <li> por servicio
  elegidos.forEach((s) => {
    const li = document.createElement("li");
    li.textContent = `${s.nombre} . ¢${s.precio.toLocaleString("es-CR")}`;
    listCat.append(li);
  });

  //reduce: suma de precios - promedio
  const suma = elegidos.reduce((total, s) => total + s.precio, 0);
  //Promedio redondeado
  const promedio = Math.round(suma / elegidos.length);
  const prom = promedio.toLocaleString("es-CR");
  const n = elegidos.length;

  resumenCat.textContent = `${n} servicios . Promedio ${prom}`;

  //id mostrados para comprobar por consola

  const ids = elegidos.map((s) => s.id).join(" , ");
  console.log(`Filtro ${filtro.value}: ${ids}`);
}

//fetch: pide archivos JSON; then: dice que hacer cuando llegue el JSON
fetch("data/servicios.json")
  .then((respuesta) => respuesta.json())
  .then((datos) => {
    //Llenamos el catalogo[]
    catalogo = datos.servicios; //el vector dentro del objeto
    console.log(`Servicios recibidos: ${catalogo.length}`);
    //Llamada a la funcion
    mostrarCatalogo();
  });

//filtrar en vivo
filtro.addEventListener("change", mostrarCatalogo);
