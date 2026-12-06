export const leerCookie = (parametro) => {
    let cookies = document.cookie.split("; ");

    for (let i = 0; i < cookies.length; i++) {
        let elemento = cookies[i].split("=");
        if (elemento[0] === parametro) {
            return decodeURIComponent(elemento[1]);
        }
        
    }

    return null
}

export const crearCookie = (identificador, valor, fechaExpiracion) => {
    let nCookie = `${encodeURIComponent(identificador)}=${encodeURIComponent(valor)}; max-age=${fechaExpiracion}`;
    document.cookie = nCookie;
}

export const borrarCookie = (identificador) => {
    document.cookie = `${encodeURIComponent(identificador)}=; max-age=0;`
}
