/*Comprendiendo archivo vista
Que debo mostrar: Los grupos(talleres) y los ocupados y un mensaje de error si algo falla(no campos)
*/

class VistaGrupo {
  // no necesita constructor
  mostrar(grupo) {
    console.log(`${grupo.taller} • ${grupo.ocupados()} de 8`);

    grupo.lista.forEach((grupo) =>
      console.log(`- ${grupo.nombre}: ${grupo.personas}`),
    );
  }

  inscripcion(taller, nombre, personas) {
    console.log(`${taller} • ${nombre} • ${personas}`);
  }

  error(texto) {
    console.error(texto); //mensaje en rojo de Elena Ruiz(no cabe) y grupo con 7 de 8
  }
}
