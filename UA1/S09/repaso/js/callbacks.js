// callbacks.js - Del ciclo al callback

console.log("—- Con CALLBACKS —- ");

// recibe el nombre y su indice
cursos.forEach((c, i) => console.log(`${i + 1}. ${c.nombre}`));

const transformar = cursos.map((p) => p.precio + 10000);
console.log(`Con matrícula: ${transformar.join(" , ")}`);

const nivelInicial = cursos
  .filter((n) => n.nivel === "Inicial")
  .map((n) => n.nombre);

console.log(`Inicial: ${nivelInicial.join(" , ")}`);
