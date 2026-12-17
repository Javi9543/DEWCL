/* Para pruebas en local: export const API = "http://localhost:3000" */
export const API = "https://my-json-server.typicode.com/Javi9543/DEWCL"

export async function cargarPilotos (url){
    let respuesta = await fetch(url);
    let datos = await respuesta.json()
    return datos;
}
