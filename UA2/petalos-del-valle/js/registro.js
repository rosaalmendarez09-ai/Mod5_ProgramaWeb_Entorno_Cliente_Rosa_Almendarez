// registro.js - Clase Registro (ESQUELETO DE APOYO)

// Reglas del negocio (constantes): ya están listas
const PRECIO_EXTRA = 1500;          // Tarjeta dedicada
const CANTIDAD_DESCUENTO = 3;      // desde esta cantidad hay descuento
const PORCENTAJE_DESCUENTO = 10;   // % de descuento

class Registro {
  constructor(cliente, item, cantidad, extra, fecha) {
    this.cliente = cliente.trim();
    this.item = item; //?objeto del JSON
    // cantidad llega como texto → Number(cantidad)
    this.cantidad = Number(cantidad);//?convertir la entrada a numero
    this.extra = Boolean(extra);//?true or false
    // fecha: si no viene, new Date().toISOString()
    this.fecha = fecha || new Date().toISOString();
  }

  subtotal() {
    return this.item.precio * this.cantidad; //?multiplica el precio * cantidad
    // precio del item × cantidad
  }

  descuento() {
    // if: cantidad >= CANTIDAD_DESCUENTO 
    if (this.cantidad >= CANTIDAD_DESCUENTO) { //?aplica el descuento si la cantidad es mayor o igual a 3
      //     subtotal × PORCENTAJE / 100 (redondeado)
      return Math.round(this.subtotal() * PORCENTAJE_DESCUENTO / 100); //?redondeo con Math al más cercano
    }  // si no, 0
    return 0; //?si no hay descuento 
  }

  total() { //? verifico con ternario si lleva el extra o no.
    const dedicadaExtra = this.extra ? PRECIO_EXTRA : 0;
    // subtotal - descuento + (PRECIO_EXTRA si extra es true; si no, 0)
    return this.subtotal() - this.descuento() + dedicadaExtra;
  }

  resumen() {
    const formateadoTotal = this.total().toLocaleString("es-CR");//?total formateado
    const formateadoFecha = new Date(this.fecha).toLocaleDateString("es-CR");//?fecha con formato
    // "cliente · cantidad × nombre · ₡total · fecha"
    // Fecha: new Date(this.fecha).toLocaleDateString("es-CR")
    return `${this.cliente} · ${this.cantidad} × ${this.item.nombre} · ₡${formateadoTotal} · ${formateadoFecha}`; //? utilizo plantilla literals 
  }
}
