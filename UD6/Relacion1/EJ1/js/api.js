export async function cargarPilotos (url){
    let respuesta = await fetch(url);
    let datos = await respuesta.json()
    return datos;
}
