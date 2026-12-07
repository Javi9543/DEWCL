export class Libro {
    constructor(titulo, genero, autor){
        this.titulo = titulo;
        this.autor = autor;
        this.genero = genero;
        this.leido = false;
        this.fechaLectura = null;
    }


    marcarLeido(){
        this.leido = true;
        this.fechaLectura = new Date(Date.now());
    }

    esFechaLectura(){
        if(!this.leido){
            return "Sin leer";
        } else {
            return `El libro se leyó en la fecha: ${this.fechaLectura.toLocaleDateString()}`;
        }
    }

    toString(){
        return `${this.titulo}: ${this.autor}`
    }
}