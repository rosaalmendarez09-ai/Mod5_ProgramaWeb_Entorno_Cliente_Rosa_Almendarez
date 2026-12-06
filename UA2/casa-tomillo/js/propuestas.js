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

// revisar debe ser 7!!!!!!!!!!
const seccion = document.getElementById("propuestas");
const parrafos = seccion.getElementsByTagName("p");
console.log(`Párrafos en la sección: ${parrafos.length}`);

// innerHTML primer class = "tarjeta-dato"
const precio = document.querySelector(".tarjeta-dato");
const monto = 68000;
const formateo = monto.toLocaleString("es-CR");
// innerHTML = " ";
precio.innerHTML = `<strong>4 sesiones · ₡${formateo}</strong>`;
document.getElementsByClassName("tarjeta-dato");

//  DIFERENTES FORMAS DE MOSTRA
//titulos con forEach
// titulosTodos.forEach((t) => console.log(`Titulo: ${t.textContent.trim()}`));

// //primer tarjeta con esa clase
// const titulo1 = document.querySelector(".tarjeta-titulo");
// console.log(`Titulo ${titulo1.textContent}`);

// //tarjeta con esa clase
// const clase = document.getElementsByClassName(".tarjeta-titulo");
// console.log(`Titulo ${titulo1.textContent}`);

// Crear y agregar el aviso de matrícula al final de la sección
const aviso = document.createElement("p");
aviso.className = "aviso-matricula";
aviso.textContent = "Matrícula abierta ₡10 000 por persona.";
seccion.append(aviso);
aviso.innerHTML =
  "<p style = 'text-align: center'>Matrícula abierta ₡10 000 por persona.</p>";
