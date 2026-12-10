const nEnlaces = () => {
    let enlaces = document.querySelectorAll("a");

    let cantEnlaces = enlaces.length;

    return cantEnlaces;
}

const penultimoEnlace = () => {
    let enlaces = document.querySelectorAll("a");
    let pos = enlaces.length - 2;
    let penultimoEnlace = enlaces[pos];

    return penultimoEnlace;
}

const enlacesGoogle = () => {
    let enlaces = document.querySelectorAll("a");
    let contGoogle = 0;

    enlaces.forEach((enlace) => {
        if (enlace.href.includes("google")) {
            contGoogle++;
        }
    })

    return contGoogle;
}


const main = () => {
    console.log("main.js funcionando");
    console.log("Num Enlaces en la página", nEnlaces());
    console.log("Penultimo enlace: ", penultimoEnlace());
    console.log("Num Enlaces a google: ", enlacesGoogle())
}

document.addEventListener("DOMContentLoaded", main)