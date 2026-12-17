import { cargarPilotos, API } from "./api.js"

//recojo los campos del formulario
let id = document.getElementById("id-piloto")
let nombre = document.getElementById("nombre-piloto")
let dorsal = document.getElementById("dorsal-piloto")
let equipo = document.getElementById("equipo-piloto")
let nacionalidad = document.getElementById("pais-piloto")

const cargarAPI = async () => {
    let datos = await cargarPilotos(`${API}/pilotos`)
    verContenido(datos);
}

//1. GET Ver Pilotos
const verContenido = (pilotos) => {
    let tabla = document.getElementById("tabla-pilotos")
    tabla.innerHTML = "";
    
    pilotos.forEach(piloto => {
        let fila = document.createElement("tr");
        
        fila.innerHTML = `
            <td>${piloto.id}</td>
            <td>${piloto.nombre}</td>
            <td>${piloto.numero}</td>
            <td>${piloto.equipo}</td>
            <td>${piloto.pais}</td>
        `
        tabla.appendChild(fila);
    })
};

//GET Piloto por ID
const buscarElementoPorId = async (event) => {
    event.preventDefault();

    let pilotoBuscado = await fetch(`${API}/pilotos/${id.value}`);
    let respuesta = await pilotoBuscado.json()

    verContenido([respuesta]);
    await cargarAPI();
}


//2. POST añadir pilotos
const aniadirElemento = async(event) => {
    event.preventDefault();

    let nuevoPiloto = {
        "nombre": nombre.value,
        "numero": dorsal.value,
        "equipo": equipo.value,
        "pais": nacionalidad.value
    }

    await fetch(`${API}/pilotos`, {
        method: "POST",
        headers: {"Content-type": "application/json"},
        body: JSON.stringify(nuevoPiloto)
    });
    await cargarAPI();
}

// PUT modificar un piloto completo
const modificarElemento = async(event) => {
    event.preventDefault();

    let modificarPiloto = {
        "nombre": nombre.value,
        "numero": dorsal.value,
        "equipo": equipo.value,
        "pais": nacionalidad.value
    }

    await fetch(`${API}/pilotos/${id.value}`, {
        method: "PUT",
        headers: {"Content-type": "application/json"},
        body: JSON.stringify(modificarPiloto)
    });
    await cargarAPI();

}

//PATCH modificar piloto con campos sueltos
const modificarElementos = async (event) => {
    event.preventDefault();
    let pilotoModificado = {};

    if (nombre.value !== ""){
        pilotoModificado.nombre = nombre.value;
    }

    if (dorsal.value !== ""){
        pilotoModificado.numero = dorsal.value;
    }

    if (equipo.value !== ""){
        pilotoModificado.equipo = equipo.value;
    }

    if (nacionalidad.value !== ""){
        pilotoModificado.nacionalidad = nacionalidad.value;
    }

    await fetch(`${API}/pilotos/${id.value}`, {
        method: "PATCH",
        headers: {"Content-type":"application/json"},
        body: JSON.stringify(pilotoModificado)
    });
    await cargarAPI();
}
//DELETE eliminar piloto 
const borrarElemento =  async(event) => {
    event.preventDefault();
    
    await fetch(`${API}/pilotos/${id.value}`,{
        method: "DELETE"
    })
    
    await cargarAPI();
}


const main = () =>{
    console.log("main.js funcionando");

    //muestro todos los elementos.
    cargarAPI()

    //Buscar un elemento por Id.
    document.getElementById("buscar-piloto").addEventListener("click", buscarElementoPorId)

    //Añadir un elemento.
    document.getElementById("aniadir-objeto").addEventListener("click", aniadirElemento);

    //Modificar un elemento completo.
    document.getElementById("modificar-piloto").addEventListener("click", modificarElemento);

    //Modificar campos sueltos de un elemento.
    document.getElementById("modificar-campos").addEventListener("click", modificarElementos);

    //Eleminar un elemento de la BD
    document.getElementById("borrar-objeto").addEventListener("click", borrarElemento);
    
}

document.addEventListener("DOMContentLoaded", main);