// clic.js - Responder a clic y doble clic (final de index.html)

// Los 3 títulos de las tarjetas de servicio (<h3 class="tarjeta-titulo">)
const titulosClic = document.querySelectorAll(".tarjeta-titulo");
// t: cada título. A cada uno se le registran dos eventos
titulosClic.forEach((t) => {
  // "click": cuando la persona hace UN clic sobre ese título
  t.addEventListener("click", () => {
    console.log(`Clic en el título: ${t.textContent}`);
  });
  // "dblclick": cuando hace DOBLE clic; el título pasa a MAYÚSCULAS
  t.addEventListener("dblclick", () => {
    t.textContent = t.textContent.toUpperCase();
    console.log(`Doble clic: ahora dice ${t.textContent}`);
  });
});
// Esta línea corre al cargar: registrar un evento NO lo ejecuta
console.log("Eventos registrados: esperando clics");
