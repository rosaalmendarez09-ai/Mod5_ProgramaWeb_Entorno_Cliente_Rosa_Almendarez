// registro.js - Clase Registro (ESQUELETO DE APOYO)

// Reglas del negocio (constantes): ya están listas
const PRECIO_EXTRA = 1000; // Aromatizante
const CANTIDAD_DESCUENTO = 3; // desde esta cantidad hay descuento
const PORCENTAJE_DESCUENTO = 10; // % de descuento

class Registro {
  constructor(cliente, item, cantidad, extra, fecha) {
    this.cliente = cliente;
    this.item = item; //datos de json
    this.cantidad = Number(cantidad); //cambia la entrada string a numero
    this.extra = extra;
    this.fecha = fecha || new Date().toISOString(); //no viene la fecha entonces la creamos con .toISOString()
  }

  subtotal() {
    // precio del item × cantidad
    return this.item.precio * this.cantidad;
  }

  descuento() {
    if (this.cantidad >= CANTIDAD_DESCUENTO) {
      return Math.round((this.subtotal() * PORCENTAJE_DESCUENTO) / 100);
    }
    return 0;
  }

  total() {
    const costExtra = this.extra ? PRECIO_EXTRA : 0;
    return this.subtotal() - this.descuento() + costExtra;
    // subtotal - descuento + (PRECIO_EXTRA si extra es true; si no, 0)
  }

  // "cliente · cantidad × nombre · ₡total · fecha"
  // Fecha: new Date(this.fecha).toLocaleDateString("es-CR")
  resumen() {
    const totalFormateado = this.total().toLocaleString("es-CR");

    const fechaFormateado = new Date(this.fecha).toLocaleDateString("es-CR");

    return `${this.cliente} . ${this.cantidad} x ${this.item.nombre} . ₡${totalFormateado} . ${fechaFormateado}`;
  }
}

// Better Comments extension