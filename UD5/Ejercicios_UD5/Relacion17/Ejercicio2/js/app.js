let piezas = [];

const piezaProxima = (a, b) => {
    let fila1 = Math.floor(a / 4);
    let col1 = a % 4;
    let fila2 = Math.floor(b / 4);
    let col2 = b % 4;

    let fila = fila1 === fila2 && Math.abs(col1 - col2) === 1;
    let columna = col1 === col2 && Math.abs(fila1 - fila2) === 1;

    return fila || columna;
}

const cambiaPieza = (a, b) => {
    let auxiliar = piezas[a];
    piezas[a] = piezas[b];
    piezas[b] = auxiliar;
}

const resuelto = () => {
    for (let i = 0; i < 15; i++) {
        if (piezas[i] !== i + 1) {
            return false;
        }
    }

    return true;
}

const mezclar = () => {
    piezas = [];

    for (let i = 1; i <= 15; i++) {
        piezas.push(i);
    }

    piezas.push(0);

    for (let num = 0; num < 300; num++) {
        let espacio = piezas.indexOf(0);

        let siguiente = [];

        for (let i = 0; i < 16; i++) {
            if (piezaProxima(i, espacio)) {
                siguiente.push(i);
            }
        }

        let seleccion = siguiente[Math.floor(Math.random() * siguiente.length)];
        cambiaPieza(espacio, seleccion);
    }

    if (resuelto()) {
        mezclar();
    }
}

const pintarTablero = () => {
    let tablero = document.getElementById("tablero");
    tablero.innerHTML = "";

    let fila;

    piezas.forEach((valor, i) => {
        if (i % 4 === 0) {
            fila = document.createElement("tr");
            tablero.appendChild(fila);
        }

        let pieza = document.createElement("td");

        if (valor !== 0) {
            pieza.textContent = valor;
        }

        pieza.addEventListener("click", () => movimiento(i));
        fila.appendChild(pieza);
    });
}

const movimiento = (i) => {
    if (resuelto()) {
        return;
    }

    let espacio = piezas.indexOf(0);

    if (piezaProxima(i, espacio)) {
        cambiaPieza(i, espacio);
        pintarTablero();

        if (resuelto()) {
            document.getElementById("mensaje").textContent = "Puzzle resuelto";
        }
    }
}

const partida = () => {
    document.getElementById("mensaje").textContent = "";
    mezclar();
    pintarTablero();
}

const main = () => {
    console.log("main.js funcionando");
    partida();
    document.getElementById("nueva").addEventListener("click", partida);
}

document.addEventListener("DOMContentLoaded", main);