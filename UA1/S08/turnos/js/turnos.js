//turnos.js - Turnos con closure

function crearTurnos(p) {
  let numero = 0;

  return () => {
    numero++;
    return `${p} • turno ${numero}`;
  };
}

const tPanaderia = crearTurnos("Panadería");
const tTartas = crearTurnos("Tartas   ");

console.log(tPanaderia());
console.log(tPanaderia());
console.log(tTartas());
console.log(tPanaderia());
