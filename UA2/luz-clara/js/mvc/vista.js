//vista.js - VISTA: Muestra los datos (por ahora en consola)
class VisitaReservas {
  //recibe la ista de reservas del modelo y la escribe en el <ol>
  mostrar(lista) {
    //el <ol> id="lista-reservas" que se agregó en contacto.html
    const ol = document.getElementById("lista-reservas");
    //varciar el ol para no repetir reservas
    ol.innerHTML = "";
    //r: cada reserva (objeto Reserva del modelo)
    lista.forEach((r) => {
      const li = document.createElement("li");
      //el texto: cliente y servicio de la reserva
      li.textContent = `${r.cliente} . ${r.servicio}`;
      //Lo agrega al final de <ol>
      ol.append(li);
    });
  }
  //Recibe el total de ingresos y los va escribir en <p id="ingresos">
  mostrarIngresos(monto) {
    const p = document.getElementById("ingresos");
    const m = monto.toLocaleString("es-CR");
    //innerHTML porque lleva la etiqueta <strong>
    p.innerHTML = `Ingresos: <strong>¢${m}</strong>`;
  }

  error(texto) {
    const aviso = document.getElementById("aviso-reservas");
    // textContent: solo texto, en la pagina
    aviso.textContent = texto;

    // pintar de rojo el mesaje de error
    aviso.classList.add("aviso-error"); //S13 estilo por clase
    // y tambien en rojo en la consola
    console.error(texto);
  }

  // nuevo (S13) Lo llama el CONTROLADOR en reservar() si el modelo acepto la reserva
  // metodo nuevo lo llama el controlador para borrar el aviso si la reserva es valida
  limpiarAviso() {
    const aviso = document.getElementsById("aviso-reservas");
    aviso.textContent = "";
    // quita el rojo y deja aspecto normal
    aviso.classList.remove("aviso-error");
  }
}
