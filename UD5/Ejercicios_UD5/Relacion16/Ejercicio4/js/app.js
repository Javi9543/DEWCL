const aniadirElementos = () => {
    let lista = document.getElementById("lista");
    let btn = document.getElementById("anadir");

    btn.addEventListener("click", () => {
        let elemento = document.createElement("li");
        let num = lista.children.length + 1;

        elemento.textContent = `Elemento ${num}`
        lista.appendChild(elemento);
    })
}

const main = () => {
    console.log("Main.js funcionando");
    aniadirElementos();
}

document.addEventListener("DOMContentLoaded", main)