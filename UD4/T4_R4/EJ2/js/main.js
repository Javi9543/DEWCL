const comprobarUsuario = () => {
    let usuario = document.getElementById("usuario").value;
    
    let minusculas = new RegExp("[a-z]");
    let mayusculas = new RegExp("[A-Z]");
    let long = new RegExp("^.{8,}$")
    
    let cond1 = document.getElementById("minusculasRestantes");
    let cond2 = document.getElementById("mayusculasRestantes");
    let cond3 = document.getElementById("minimoCaracter");

    if (minusculas.test(usuario)) {
        cond1.style.color = "green";
    } else {
        cond1.style.color = "red";
    }

    if (mayusculas.test(usuario)) {
        cond2.style.color = "green";
    } else {
        cond2.style.color = "red";
    }

    if (long.test(usuario)) {
        cond3.style.color = "green";
    } else {
        cond3.style.color = "red";
    }

    console.log("nombre usuario: ", usuario)
}

const main = () => {
    console.log("main.js funcionando")
    document.getElementById("usuario").addEventListener("input", comprobarUsuario);
}

document.addEventListener("DOMContentLoaded", main);