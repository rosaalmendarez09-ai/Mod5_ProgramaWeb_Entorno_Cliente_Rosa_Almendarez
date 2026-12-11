//inscribir.js - Formulario
const formulario = document.querySelector("#inscripcion-form");
const seccion = document.getElementById("inscripcion");
const nombres = document.getElementById("nombre");
const cupos = document.getElementById("personas");

const cocina = {
  cocina: "Cocina de la casa",
  panaderia: "Panadería",
  reposteria: "Repostería",
};

cupos.addEventListener("input", (inscribir) => {
  inscribir.preventDefault();


  const nombre = nombres.value.trim();
  const cupo = Number(cupos.value);

  grupoPan.inscribir(nombre, cupo);
  grupoPan.actualizar();
  formulario.reset();

});
