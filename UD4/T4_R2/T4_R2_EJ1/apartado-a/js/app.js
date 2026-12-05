//recojo los elementos
let menu = document.getElementById("opciones");
let h1 = document.getElementById("ejemplo");
let marco = document.getElementById("marco");
let oculto = document.getElementById("pOculto");
let pOculto = document.getElementById("oculto");
let parrafos = document.querySelectorAll("parrafo");
let enlaces = document.querySelectorAll("#opciones a")

const temaNormal=()=>{
    document.body.style.margin = 0;
    document.body.style.backgroundColor = "lightyellow";
    document.body.style.borderLeft = "100px solid deepskyblue";
    document.body.style.padding = "20px";

    menu.style.backgroundColor = "lightblue";
    menu.style.border = "solid 2px blue";
    
    enlaces.forEach(a =>{
        a.style.color = "blue";
        a.style.fontWeight = "bold";
        a.style.textDecoration = "none";
        a.style.marginLeft = "10px";
    })

    h1.style.fontSize = "40px";
    h1.style.color = "darkblue";

    oculto.style.visibility ="visible";
    oculto.style.display="block";
    pOculto.style.fontWeight ="bold";

    marco.style.backgroundColor ="yellow";
    marco.style.border ="solid 2px black";
    marco.style.padding = "7px"
}

const temaMinimalista=()=>{
    document.body.style.backgroundColor ="white";
    document.body.style.borderLeft = "none";
    document.body.style.marginLeft = "0px";

    h1.style.fontSize = "40px";
    h1.style.backgroundColor = "white";
    h1.style.color = "black";

    oculto.style.visibility ="hidden";
    oculto.style.display = "none";

    marco.style.backgroundColor ="white";
    marco.style.border ="0px";
    marco.style.padding = "0"

    enlaces.forEach(a =>{
        a.style.color = "blue";
        a.style.fontWeight = "normal";
        a.style.textDecoration = "underline";
        a.style.marginLeft = "0px";
    })

    menu.style.backgroundColor = "white";
    menu.style.border = "none 0px ";
    menu.style.margin = "0px";
}

(function(){
    console.log("main.js funcionando");
    document.getElementById("tema1").addEventListener("click", temaNormal);
    document.getElementById("tema2").addEventListener("click", temaMinimalista);
})();