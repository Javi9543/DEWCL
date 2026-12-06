const getCookie = () => {
    let cookies = document.cookie.split("; ");

    for (let i = 0; i < cookies.length; i++) {
        let elemento = cookies[i].split("=");
        if (elemento[0] === "nombre") {
            return elemento[1];
        }
        
    }

    return null
}

export const saludo = () => {
    let usuario = getCookie("nombre");
    
    if (!usuario) {
        let nombre = prompt("Introduzca su nombre");
        document.cookie = "nombre=" + nombre + "; max-age=60";
    }
    
    let saludo = document.getElementById("saludo");
    saludo.innerText = "Hola, " + getCookie("nombre")
}

export const cerrarSesion = () => {
    document.cookie = "nombre= ; max-age=0";
}
