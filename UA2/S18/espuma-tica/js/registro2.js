//! R2 · CLASE REGISTRO
//! Este archivo modela una cita individual y concentra las reglas de negocio.
//! Se carga antes de app.js para que la clase Registro exista cuando app.js la utilice.

//! R2 · Constantes: valores centrales del negocio; así evitamos repetir números
//! mágicos en varios métodos y podemos cambiar una regla en un solo lugar.
const PRECIO_EXTRA = 1000; //! R2: costo del aromatizante en colones.
const CANTIDAD_DESCUENTO = 3; //! R2: cantidad mínima que activa el descuento.
const PORCENTAJE_DESCUENTO = 10; //! R2: porcentaje aplicado al subtotal.

//! R2 · class Registro: plantilla para construir objetos que representan citas.
class Registro {
  //! R2 · constructor: recibe los datos necesarios para crear una cita. item = json
  constructor(cliente, item, cantidad, extra, fecha) {
    this.cliente = cliente.trim();
    this.item = item;
    this.cantidad = Number(cantidad);
    this.extra = Boolean(extra);
    this.fecha = fecha || new Date().toISOString();
  }

  //! R2 · subtotal(): multiplica el precio unitario por la cantidad solicitada.
  subtotal() {
    return this.item.precio * this.cantidad;
  }

  //! R2 · descuento(): aplica el 10 % solo cuando la cantidad es 3 o más.
  descuento() {
    if (this.cantidad >= CANTIDAD_DESCUENTO) {
      //! R2: Math.round redondea el resultado al colón más cercano.
      return Math.round((this.subtotal() * PORCENTAJE_DESCUENTO) / 100);
    }
    //! R2: cuando no se alcanza la cantidad mínima, no hay descuento.
    return 0;
  }

  //! R2 · total(): resta el descuento y suma el aromatizante cuando fue marcado.
  total() {
    const costoExtra = this.extra ? PRECIO_EXTRA : 0; //si agrego algo extra sino es 0
    return this.subtotal() - this.descuento() + costoExtra;
  }

  //! R2 · resumen(): crea el texto solicitado para mostrar la cita en el historial.
  resumen() {
    const totalFormateado = this.total().toLocaleString("es-CR");
    const fechaFormateada = new Date(this.fecha).toLocaleDateString("es-CR");

    //cliente, cantidad,
    return `${this.cliente} · ${this.cantidad} × ${this.item.nombre} · ₡${totalFormateado} · ${fechaFormateada}`;
  }
}
