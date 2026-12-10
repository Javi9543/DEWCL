import db from '../data/recetas_daw.json' with {type:'json'}

let formatearRecetas = (lista) => {
    let contenido = document.getElementById("content");
    contenido.innerHTML = "";

    for (const receta of lista) {
        let recetas = document.createElement("div");

        recetas.innerHTML = `
            <h3>${receta.nombre}</h3>
            <p>${receta.descripcion}</p>
        `;

        contenido.appendChild(recetas);
    }
}

let buscador = () => {
    document.getElementById("buscar").addEventListener("click", () => {
       let texto = document.getElementById("buscador").value.toLowerCase();
       let recetas = db.recetas.filter(receta => receta.nombre.toLowerCase().includes(texto));
       formatearRecetas(recetas);
    });
}

let filtrar = () =>{
    
}

(function(){
    console.log('app.js en funcionamiento');
    formatearRecetas(db.recetas);
    buscador();
})();