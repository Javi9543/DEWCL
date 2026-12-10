let minutos = 0;
let segundos = 0;
let interval = null;

const cifras = (numero) => {
    if (numero < 10) {
        return `0${numero}`
    }

    return numero;
}

const pintarReloj = () => {
    document.getElementById("minutos").textContent = cifras(minutos);
    document.getElementById("segundos").textContent = cifras(segundos);
}

const avanzarTiempo = () => {
    segundos++;

    if (segundos === 60) {
        segundos = 0;
        minutos++;
    }

    pintarReloj();
}

const iniciar = () => {
    clearInterval(interval);
    interval = setInterval(avanzarTiempo, 1000)
}

const parar = () => {clearInterval(interval)}

const reiniciar = () => {
    clearInterval(interval);
    segundos = 0;
    minutos = 0;
    pintarReloj();
}

const main = () => {
    console.log("main.js funcionando");
    document.getElementById("start").addEventListener("click", iniciar);
    document.getElementById("stop").addEventListener("click", parar);
    document.getElementById("reset").addEventListener("click", reiniciar);
}

document.addEventListener("DOMContentLoaded", main)