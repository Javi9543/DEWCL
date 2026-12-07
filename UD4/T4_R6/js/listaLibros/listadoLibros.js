export class ListaLibros {
  constructor() {
    this.libros = [];
    this.leidos = 0;
    this.noLeidos = 0;
    this.siguiente = null;
    this.actual = null;
    this.ultimo = null;
  }

  getLibrosLeidos() {
    return this.libros.filter((libro) => libro.leido).length;
  }

  getLibrosNoLeidos() {
    return this.libros.filter((libro) => !libro.leido).length;
  }

  addLibros(libro) {
    this.libros.push(libro);
    this.noLeidos++;

    if (!this.actual) {
      this.actual = libro;
    } else if (!this.siguiente) {
      this.siguiente = libro;
    }
  }

  terminarActual() {
    if (!this.actual) {
      return;
    }
    this.actual.marcarLibroLeido(this.actual);
  }

  marcarLibroLeido(libro) {
    if (libro.leido) {
      return;
    }

    libro.marcarLeido();

    this.leidos++;
    this.noLeidos--;

    this.ultimo = libro;

    if (libro === this.actual) {
      this.actual = this.siguiente;
    }

    this.siguiente =
      this.libros.find((lib) => !lib.leido && lib !== this.actual) || null;
  }
}
