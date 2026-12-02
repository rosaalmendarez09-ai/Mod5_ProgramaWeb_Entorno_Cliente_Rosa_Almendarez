class ControladorGrupo {
  // si lleva constructor
  constructor(modelo, vista) {
    this.modelo = modelo;
    this.vista = vista;
  }

  inscribir(nombre, personas) {
    const nuevaInscripcion = new Inscripcion(nombre, personas);
    const aceptada = this.modelo.agregar(nuevaInscripcion);

    if (!aceptada) {
      this.vista.error(`No hay cupo para ${nombre} (${personas})`);
      return false;
    }
    return true;
  }

  actualizar() {
    this.vista.mostrar(this.modelo);
  }
}
