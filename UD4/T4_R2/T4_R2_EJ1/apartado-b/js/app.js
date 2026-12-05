let enlace = null;

function cargarEnlace(archivo){

    if(enlace){
        enlace.remove(); //elimino el enlace
    }
    enlace = document.createElement("link");
    enlace.rel = "stylesheet";
    enlace.href = archivo;

    document.head.appendChild(enlace)
}


function temaNormal(){
    cargarEnlace("./css/tema-normal.css");
}

function temaMinimalista(){
    cargarEnlace("./css/tema-minimalista.css");
}

(function(){
    console.log("main.js funcionando");
    document.getElementById("tema1").addEventListener("click", temaNormal);
    document.getElementById("tema2").addEventListener("click", temaMinimalista);
})();