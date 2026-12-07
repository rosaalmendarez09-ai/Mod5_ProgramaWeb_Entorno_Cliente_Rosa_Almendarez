// formulario.js - Los controles del formulario

const nivel = document.getElementsByName("nivel");
console.log(`Opciones de nivel: ${nivel.length}`);

nivel.forEach((v) => {
  console.log(`Value de una opción: ${v.value}`);
});

const value = document.getElementsByTagName("input");

console.log(`Campos <input> en la página: ${value.length}`);

const talleres = document.getElementById("taller");

console.log("Talleres en la lista:", talleres.options.length - 1);

const primerTaller = talleres.options[1];

console.log(`Primer taller: ${primerTaller.textContent.trim()}`);
