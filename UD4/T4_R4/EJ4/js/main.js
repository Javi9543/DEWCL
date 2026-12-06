const valido = (campo, exp) => {
    if (exp){
        campo.style.border = "4px solid green"
    } else {
        campo.style.border = "4px solid red"
    }
};

const validarRegistro = (e) => {
    e.preventDefault();

    const nombre = document.getElementById("nombre");
    const apellido = document.getElementById("apellido");
    const telefono = document.getElementById("telefono");
    const email = document.getElementById("email");
    const contrasenya = document.getElementById("contrasenya");
    const confirmar = document.getElementById("confirmacion");
    const terminos = document.getElementById("terminos");

    let ExpRegNombre = new RegExp("^[a-zA-ZáéíóúÁÉÍÓÚñÑ ]{2,}$");
    let ExpRegTel = new RegExp("^[0-9]{9}$");
    let ExpRegEmail = new RegExp("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$");
    let ExpRegcontr = new RegExp("^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9]).{8,}$");

    let nombreVal = ExpRegNombre.test(nombre.value);
    let apellidoVal = ExpRegNombre.test(apellido.value);
    let telefonoVal = ExpRegTel.test(telefono.value);
    let EmailVal = ExpRegEmail.test(email.value);
    let contVal = ExpRegcontr.test(contrasenya.value);
    let contConf = confirmar.value !== "" && confirmar.value === contrasenya.value;

    valido(nombre, nombreVal);
    valido(apellido, apellidoVal);
    valido(telefono, telefonoVal);
    valido(email, EmailVal);
    valido(contrasenya, contVal);
    valido(confirmar, contConf);

    if (terminos.checked){
        terminos.parentElement.style.color = "";
    } else {
        terminos.parentElement.style.color = "red";
    }

    if (nombreVal && apellidoVal && telefonoVal && EmailVal && contVal && contConf && terminos.checked ){
        alert("Registro Realizado con exito")
    }
};


const main = () => {
    console.log("main.js funcionando");
    document.getElementById("registro").addEventListener("submit", validarRegistro);
}

document.addEventListener("DOMContentLoaded", main)