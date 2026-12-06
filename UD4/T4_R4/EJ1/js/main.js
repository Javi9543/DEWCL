const validaMayuscula = () => {
    let expRegMay = new RegExp("[A-Z]") /* Creo la expresion regular para comprobar un campo en mayuscula */

    let frase = document.getElementById("valMayuscula").value;
    let mensaje = document.getElementById("mensaje");

    if (expRegMay.test(frase)) {
        mensaje.innerHTML = "frase correcta";
    } else {
        mensaje.innerHTML = "la frase debe tener al menos una mayuscula";
    }
    
}

const validaCorreo = () => {
    let expRegEmail = new RegExp("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$");

    let email = document.getElementById("validarCorreo").value;
    let mensaje = document.getElementById("mensajeEmail");

    if (expRegEmail.test(email)) {
        mensaje.innerHTML = "Email Correcto";
    } else {
        mensaje.innerHTML = "El email debe ser ejemplo@ejemplo.algo";
    }
}
 
const validaLongitud = () => {
   let expRegNum = new RegExp("^[0-9]{8,}$")
   
   let numero = document.getElementById("validarLongitud").value;
   let mensaje = document.getElementById("mensajeLongitud");

   if (expRegNum.test(numero)) {
        mensaje.innerHTML = "Cumple la longitud minima de 8 digitos";
    } else {
        mensaje.innerHTML = "El numero que se debe de introducir es de 8 digitos minimo";
    }
}

document.addEventListener('DOMContentLoaded', () => {
    document.querySelector("button").addEventListener("click", (e) => {
        e.preventDefault();
        console.log('main.js funcionando');
        console.log("Tiene mayuscula: ", validaMayuscula());
        console.log(validaCorreo());
        console.log(validaLongitud());
    });
})