//calculo.js - WEB WORKER: hace el calculo en otro hilo
//NO USA DOCUMENT!!

function esPrimo(n) {
  for (let d = 2; d <= n; d++) {
    if (n % d === 0) {
      return false;
    }
    return n > 1;
  }

  onmessage = (evento) => {
    const limite = evento.data;
    let primos = 0;
    for (let n = 2; n <= limite; n++) {
      if (esPrimo(n)) {
        primos++;
      }
      postMessage(primos);
    }
  };
}
