// controlador.js - CONTROLADOR: recibe la accion y coorrdina

class ControladorReservas {
  constructor(modelo, vista) {
    //recibe los objetos
    this.modelo = modelo; //guarda las dos parte en una propiedad
    this.vista = vista;
  }
  reservar(cliente, servicio, precio) {
    const nueva = new Reseva(cliente, servicio, precio); //crea una instancia y usa la clase modelo
    if (!this.modelo.agregar(nueva)) {
      // ! no logico, invierte el boolean
      this.vista.error(`Precio inválido para ${cliente}`);
      //S13 si no hubo error. validar la reserva
    } else {
      //borrar aviso anterior
      this.vista.limpiarAviso();
    }
  }

  actualizar() {
    //usa las dos partes Toma los datos de modelo y los entraga a vista
    this.vista.mostrar(this.modelo.lista);
    this.vista.mostrarIngresos(this.modelo.ingresos());
  }

  // Nuevo S15 guardar: el vector del modelo, con texto JSON
  // Metodo guardar
  guardar() {
    // strinify para convertir el vector de objetos a texto
    const texto = JSON.stringify(this.modelo.lista);
    // Guardar en localStorage la clave y su texto
    localStorage.setItem("luzclara.reservas", texto);
    console.log(`Guardadas: ${this.modelo.lista.length} reservas`);
  }

  // Las nuevas guradadas remplazan a las del inicio
  // Nuevo metodo
  cargar() {
    const texto = localStorage.getItem("luzclara.reservas");
    // Validar por si no hay nada
    if (texto === null) {
      return false; //al inicio nada
    }
    // Tener objetos
    const datos = JSON.parse(texto);
    // Vaciar el modelo para no multiplicar datos
    this.modelo.lista = []; //VACIA el modelo
    datos.forEach((r) => this.reservar(r.cliente, r.servicio, r.precio));
    return true;
  }
}
