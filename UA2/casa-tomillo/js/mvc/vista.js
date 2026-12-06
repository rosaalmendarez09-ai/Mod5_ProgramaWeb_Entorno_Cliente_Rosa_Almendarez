/*Comprendiendo archivo vista
Que debo mostrar: Los grupos(talleres) y los ocupados y un mensaje de error si algo falla(no campos)
*/
/* Vista.js - es la que muestra los datos en pantalla */

class VistaGrupo {
  /* Muestra el grupo del modelo */
  mostrar(grupo) {
    const ul = document.getElementById("lista-grupo");
    /* aqui vaciamos la lista */
    ul.innerHTML = "";

    /* creamos la lista de ul */
    grupo.lista.forEach((g) => {
      const li = document.createElement("li");
      li.textContent = `${g.nombre} ${g.personas}`;
      li.innerHTML = `${g.nombre} <strong>${g.personas}</strong>`; //en negrita
      ul.append(li);
    });
    const estado = document.querySelector("#estado-grupo");
    estado.innerHTML = `${grupo.taller} - ${grupo.ocupados()} de 8`;
  }

  error(texto) {
    const aviso = document.getElementById("aviso-grupo");
    aviso.innerHTML = `${texto}`;
    console.error(texto); //muestra en consola
  }
}
