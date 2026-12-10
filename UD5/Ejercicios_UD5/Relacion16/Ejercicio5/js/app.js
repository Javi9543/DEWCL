const nuevoInput = () => {
    let archivo = document.getElementById("archivo");
    let espacio = document.createElement("br");
    let input = document.createElement("input");
    
    input.type="file";
    
    archivo.appendChild(espacio);
    archivo.appendChild(espacio);
    archivo.appendChild(input);
}

const main = () => {
    console.log("main.js Funcionando");
    let btn = document.getElementById("archivo-nuevo");
    btn.addEventListener("click", nuevoInput);
}

document.addEventListener("DOMContentLoaded", main);