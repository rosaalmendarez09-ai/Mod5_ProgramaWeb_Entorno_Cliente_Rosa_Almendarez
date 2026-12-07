// evento.js - El objeto evento (final de index.html)

// El enlace «Reservar una Sesión» de la portada (<a class="boton">)
const enlace = document.querySelector(".portada .boton");
// (evento): el navegador entrega un objeto con datos de lo que pasó
enlace.addEventListener("click", (evento) => {
  // preventDefault: cancela la acción normal (el enlace NO navega)
  evento.preventDefault();
  // type: qué evento ocurrió
  console.log(`Tipo de evento: ${evento.type}`);
  // target: el nodo donde ocurrió (aquí, el enlace) y su texto
  console.log(`Ocurrió en: ${evento.target.textContent}`);
});
