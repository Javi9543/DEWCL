const ocultarArticulo = () => {
    let mostrar = document.getElementById("mostrar");
    let oculto = document.getElementById("oculto");

    oculto.style.display = "none";


    mostrar.addEventListener("click", (e) => {
        e.preventDefault();
        
        if (oculto.style.display === "none") {
            oculto.style.display = "inline";
            mostrar.textContent = "Mostrar Menos";
        } else {
            oculto.style.display = "inline";
            mostrar.textContent = "Mostrar Más";
        }
    });
}


const main = () => {
    console.log("main.js funcionando");
    ocultarArticulo()
}

document.addEventListener("DOMContentLoaded", main)