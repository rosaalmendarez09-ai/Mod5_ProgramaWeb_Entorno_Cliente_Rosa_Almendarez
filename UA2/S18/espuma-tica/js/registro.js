// registro.js - Clase Registro (ESQUELETO DE APOYO)

// Reglas del negocio (constantes): ya están listas
const PRECIO_EXTRA = 1000; // Aromatizante
const CANTIDAD_DESCUENTO = 3; // desde esta cantidad hay descuento
const PORCENTAJE_DESCUENTO = 10; // % de descuento

class Registro {
  constructor(cliente, item, cantidad, extra, fecha) {
    this.cliente = cliente;
    this.item = item;
    this.cantidad = Number(cantidad); //cambia la entrada string a numero
    this.extra = extra;
    this.fecha = fecha || new Date().toISOString();
  }

  subtotal() {
    return this.item.precio * this.cantidad;
    // precio del item × cantidad
  }

  descuento() {
    if (this.cantidad >= CANTIDAD_DESCUENTO) {
      return Math.round((this.subtotal() * PORCENTAJE_DESCUENTO) / 100); //redondeado
    }
    return 0;
  }

  total() {
    const extra = this.extra ? PRECIO_EXTRA : 0;
    return this.subtotal() - this.descuento() + extra;
    // subtotal - descuento + (PRECIO_EXTRA si extra es true; si no, 0)
  }

  resumen() {
    const dia = new Date(this.fecha).toLocaleDateString("es-CR");
    return (
      `${this.cliente} . ${this.cantidad} X ${this.item.nombre}` +
      ` . ₡{this.total().toLocaleString("es-CR")} . ${dia}`
    );
  }
}

// "cliente · cantidad × nombre · ₡total · fecha"
// Fecha: new Date(this.fecha).toLocaleDateString("es-CR")
