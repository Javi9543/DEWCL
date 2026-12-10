const sumar = () => {
    let contador = document.getElementById("contador");
    let btnIncrementar = document.getElementById("sumar");
    let nums = 0;

    btnIncrementar.addEventListener("click", () => {
        contador.innerHTML = nums++;
    })
}

const main = () => {
    sumar()
};

document.addEventListener("DOMContentLoaded", main)