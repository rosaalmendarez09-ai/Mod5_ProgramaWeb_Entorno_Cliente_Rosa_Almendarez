//inscribir.js - Formulario
const formulario = document.querySelector("#inscripcion-form");
const seccion = document.getElementById("inscripcion");
const nombres = document.getElementById("nombre").value.trim();

const cocina = {
  cocina: "Cocina de la casa",
  panaderia: "Panadería",
  reposteria: "Repostería",
};

const cupos = document.getElementById("personas");

// formulario.addEventListener("submit", (inscribir) => {
//   evento.preventDefault();
// });
