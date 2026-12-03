// propuestas.js - Las tarjetas de las portadas id="propuestas" class="seccion"

// cuantas en la página
const tarjeta = document.getElementsByClassName("tarjeta");
console.log(`Tarjetas en la página ${tarjeta.length}`);

//Titulos
const titulosTodos = document.querySelectorAll(".tarjeta-titulo");

// titulos con for of
if (titulosTodos.length > 0) {
  for (const t of titulosTodos) {
    console.log(`Titulo: ${t.textContent.trim()}`);
  }
}

const seccion = document.querySelector("#propuestas-seccion");

// revisar da 12 y debe ser 7!!!!!!!!!!
if (seccion) {
  const parrafo = seccion.querySelectorAll("p");
  console.log(`Párrafos en la sección: ${parrafo.length}`);
}

// PRACTICAS DIFERENTES FORMAS DE MOSTRA
//titulos con forEach
// titulosTodos.forEach((t) => console.log(`Titulo: ${t.textContent.trim()}`));

// //primer tarjeta con esa clase
// const titulo1 = document.querySelector(".tarjeta-titulo");
// console.log(`Titulo ${titulo1.textContent}`);

// //tarjeta con esa clase
// const clase = document.getElementsByClassName(".tarjeta-titulo");
// console.log(`Titulo ${titulo1.textContent}`);
