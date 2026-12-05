const bodyEstilos = ()=> {
    document.body.style.margin = "0";
    document.body.style.backgroundColor = "#1b1b1b"
}

const estiloContenedor = () => {
    let cont = document.getElementById("contenedor");
    cont.style.width = "400px";
    cont.style.margin = "20px auto";
}

const coloresAleatorios = () => {
    let r = Math.floor(Math.random() * 256)
    let g = Math.floor(Math.random() * 256)
    let b = Math.floor(Math.random() * 256);
    let color = `RGB(${r}, ${g}, ${b})`;

    return color;
}

const generarCuadrados = () => {
    let contenedor = document.getElementById("contenedor");
    contenedor.innerHTML = "";
    for (let i = 0; i < 6; i++) {
        let div = document.createElement("div");

        div.classList.add("cuadrado");
        div.style.padding = "6em";
        div.style.cursor = "pointer";
        div.style.borderRadius = "10%"
        div.style.backgroundColor = coloresAleatorios();
        div.addEventListener("click", mostrarColor);
        contenedor.appendChild(div);
    }

}

const mostrarColor = (event) => {
    let color = event.target.style.backgroundColor;
    document.getElementById("rgb").textContent = color;
}

const main = () => {
    console.log("main.js funcionando");
    let btn = document.getElementById("nuevosColores");
    bodyEstilos();
    btn.addEventListener("click", () => generarCuadrados());
    estiloContenedor();
}

document.addEventListener("DOMContentLoaded", main);