class Curso {
  constructor(nombre, precio, vacantes) {
    this.nombre = nombre;
    this.precio = precio;
    this.vacantes = vacantes;
  }

  // metodo
  inscribir(cantidad) {
    if (
      typeof cantidad !== "number" ||
      !Number.isInteger(cantidad) ||
      cantidad <= 0
    ) {
      console.log("Cantidad inválida");
      return;
    }

    if (cantidad > this.vacantes) {
      alert(`Solo quedan ${this.vacantes} cupos`);
      return;
    }

    this.vacantes -= cantidad;
    console.log(`Inscritas ${cantidad}. Quedan ${this.vacantes}`);
  }
  // metodo
  resumen() {
    return `${this.nombre} • ${enColones(this.precio)} • ${this.vacantes} cupos`;
  }
}

// metodo

// FUERA DE CLASS
const masaMadre = new Curso("Panadería • Masa madre", 95000, 8);
const tartas = new Curso("Repostería • Tartas", 82000, 3);

// Llamadas
console.log(masaMadre.resumen());
masaMadre.inscribir(2);
tartas.inscribir(5);
tartas.inscribir(3);
console.log(tartas.resumen());
