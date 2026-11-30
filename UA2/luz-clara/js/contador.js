//contador.js - cuenta caracteres de un mensaje

const mensaje = document.getElementById("mensaje");
const ayudaMensaje = mensaje.nextElementSibling;
mensaje.addEventListener("input", () => {
  const quedan = 300 - mensaje.value.length; //carateres escritos;
  ayudaMensaje.textContent = `Quedan ${quedan} caracteres.`;
});

mensaje.addEventListener("keydown", (e) => {
  if (e.kay === "Enter") {
    console.log("Enter: salto de línea en el mensaje");
  }
});
