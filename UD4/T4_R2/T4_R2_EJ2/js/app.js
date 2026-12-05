let parrafo = document.querySelectorAll("p");
let tam = 16


const alinearJustificado=()=>{
    parrafo.forEach(p =>
        p.style.textAlign = "justify",
        console.log("justificado")
    );
}

const alinearIzda=()=>{
    parrafo.forEach(p =>
        p.style.textAlign = "left",
        console.log("alineado a la izquierda")
    );
}


const aumentarFuente = () => {
    tam = tam + 1;
    parrafo.forEach(p => {
        p.style.fontSize = `${tam}px `;
        console.log("Tamaño Fuente: ", tam)
    });
}

const decrementarFuente = () => {
    tam = tam - 1;
    parrafo.forEach(p => {
        p.style.fontSize = `${tam}px `;
        console.log("Tamaño Fuente: ", tam)
    });
}

(function(){
    console.log("main.js funcionando");
        document.getElementById("justificado").addEventListener("click", ()=> alinearJustificado());
    document.getElementById("izquierda").addEventListener("click", ()=> alinearIzda());
    document.getElementById("aumentar").addEventListener("click", () => aumentarFuente())
    document.getElementById("disminuir").addEventListener("click", () => decrementarFuente())
})();