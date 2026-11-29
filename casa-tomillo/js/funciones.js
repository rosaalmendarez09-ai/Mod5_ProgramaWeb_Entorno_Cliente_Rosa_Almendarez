// funciones.js - Funciones para cotizar

// declaracion
function enColones(monto) {
  if (monto === null || monto === undefined) {
    return "Cantidad inválida";
  }
  return `₡${monto.toLocaleString("es-CR")}`;
}

// flecha
const conMatricula = (monto) => monto + 10000;

// expresion
const costoGrupo = function (monto, cantidad) {
  if (isNaN(cantidad) || cantidad < 1 || cantidad >= 8) {
    console.log("Cantidad inválida");
    return null;
  }

  let total = conMatricula(monto) * cantidad;

  if (cantidad >= 3) {
    total = total * 0.9;
  }
  return total;
};

// LLamadas
const monto = enColones(95000);
const pago = conMatricula(68000);
const costo1 = costoGrupo(68000, 2);
const costo2 = costoGrupo(95000, 3);
const costo3 = costoGrupo(95000, 9);

const llamadas = console.log(`
${monto} 
${pago}
${enColones(costo1)}
${enColones(costo2)}
${enColones(costo3)}`);
