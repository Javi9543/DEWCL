import { saludo, cerrarSesion } from "../utils/funciones.js"

const main = () => {
    saludo();
    document.getElementById("cerrar-sesion").addEventListener("click", (event) => {
        event.preventDefault();
        cerrarSesion();
    });
    console.log("main.js funcionando");
}

document.addEventListener("DOMContentLoaded", main);