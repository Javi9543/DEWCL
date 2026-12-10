import { Libro } from "./listaLibros/libro.js";
import { ListaLibros } from "./listaLibros/listadoLibros.js";
const listaLibros = new ListaLibros();

const aniadirLibros = (e) => {
    e.preventDefault()
    let titulo = document.getElementById("titulo").value;
    let autor =  document.getElementById("autor").value;
    let genero = document.getElementById("genero").value;  

    listaLibros.addLibros(new Libro(titulo, genero, autor));

    console.log(listaLibros);
    pintarLibros();

    e.target.reset();
}


const pintarLibros = () => {
    let lista = document.getElementById("lista-libros");
    lista.innerHTML = "";

    listaLibros.libros.forEach(libro => {
        let li = document.createElement("li");
        li.textContent = `${libro.titulo} | ${libro.autor} | ${libro.esFechaLectura()}`

        li.addEventListener("click", () => {
            listaLibros.marcarLibroLeido(libro);
            pintarLibros();
        })

        lista.appendChild(li);

    });

    let contLibros = document.getElementById("contador-leidos");
    contLibros.textContent = `Total Leidos: ${listaLibros.leidos} de ${listaLibros.libros.length}`;
}
const main = () => {
    console.log("main.js funcionando");
    let btnCrear = document.getElementById("aniadir-libros");
    btnCrear.addEventListener("submit", aniadirLibros);
    
}

document.addEventListener("DOMContentLoaded", main);