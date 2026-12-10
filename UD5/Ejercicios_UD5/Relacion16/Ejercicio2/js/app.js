const ocultarArticulo = () => {
    let mostrar = document.getElementById("mostrar");
    let oculto = document.getElementById("oculto");

    oculto.style.display = "none";

   mostrar.addEventListener("click", () => {
    if(oculto.style.display === "none"){
        oculto.style.display = "inline";
    }
   })
}

const main = () => {
    console.log("main.js funcionando");
    ocultarArticulo()
}

document.addEventListener("DOMContentLoaded", main)