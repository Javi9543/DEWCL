import { crearCookie, borrarCookie, leerCookie } from "../utils/funciones.js"

const saludo = () => {
    let usuario = leerCookie("nombre");

    if(!usuario) {
        let nombre = prompt("Introduzca un nombre")
        crearCookie("nombre", nombre, 300);
    }

    let saludo = document.getElementById("saludo");
    saludo.innerText = `Hola, ${leerCookie("nombre")}`;
}

const main = () => {
    saludo();
    document.getElementById("cerrar-sesion").addEventListener("click", (event) => {
        event.preventDefault();
        borrarCookie("nombre");
        location.reload();
    });
    console.log("main.js funcionando");
}

document.addEventListener("DOMContentLoaded", main);