campoTitular.addEventListener("keyup", (e) => {
  // Escape se atiende en keydown (abajo): aquí se ignora
  if (e.key !== "Escape") {
    const nombre = campoTitular.value;
    avisoTitular.textContent = `La reserva quedará a nombre de: ${nombre}`;
  }
});
// keydown: al BAJAR la tecla; aquí solo interesa Escape
campoTitular.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    campoTitular.value = ""; // vacía el campo
    avisoTitular.textContent = "Se borró el nombre.";
  }
});
