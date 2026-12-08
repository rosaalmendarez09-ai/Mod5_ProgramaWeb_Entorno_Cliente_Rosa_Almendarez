//principal.js - La página: el mismo cálculo con y sin Web Worker

const limite = document.getElementById("limite");
const resultado = document.getElementById("resultado");
const contador = document.getElementById("contador");
let clics = 0;

//El boton contador demuestra si la página responde
contador.addEventListener("click", () => {
  clics++;
  contador.textContent = `Click aquí: ${clics}`;
});

// PARTE A SIN WORKER

function esPrimo(n) {
  for (let d = 2; d * d <= n; d++) {
    if (n % d === 0) return false;
  }
  return n > 1;
}

document.getElementById("sin-worker").addEventListener("click", () => {
  const inicio = Date.now();
  let primos = 0;
  for (let n = 2; n <= Number(limite.value); n++) {
    //congela la pagina
    if (esPrimo(n)) primos++;
  }

  const ms = Date.now() - inicio;
  resultado.textContent = `Sin worker: ${primos} (${ms} ms)`;
  console.log(resultado.textContent);
});

//PARTE B CON WORKER
document.getElementById("con-worker").addEventListener("click", () => {
  const inicio = Date.now();
  resultado.textContent = "Calculando en el worker...";

  // CREAR
  const trabajador = new Worker("js/calculo.js");
  // RECIBIR
  trabajador.onmessage = (evento) => {
    const ms = Date.now() - inicio;
    resultado.textContent = `CON worker: ${evento.data} primos (${ms} ms)`;
    console.log(resultado.textContent);
    // CERRAR
    trabajador.terminate();
  };

  // ENVIAR
  trabajador.postMessage(Number(limite.value));
  console.log("La página sigue libre mientras el worker calcula");
});
