// mouse.js - Eventos del mouse (final de index.html)

// La caja de texto de la portada y su párrafo «bajada»
const caja = document.querySelector(".portada-caja");
const bajada = document.querySelector(".portada-bajada");
// mouseover: el puntero ENTRA en la caja
caja.addEventListener("mouseover", () => {
  console.log("mouseover: el puntero entró a la caja");
});
// mouseout: el puntero SALE de la caja
caja.addEventListener("mouseout", () => {
  console.log("mouseout: el puntero salió de la caja");
});
// mousemove: CADA movimiento dentro de la caja (muchas veces por segundo)
caja.addEventListener("mousemove", (e) => {
  // clientX / clientY: posición del puntero en la ventana, en píxeles
  bajada.textContent = `Puntero en x: ${e.clientX} · y: ${e.clientY}`;
});
