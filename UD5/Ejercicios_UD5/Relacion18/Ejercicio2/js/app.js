let editar = null;

let reiniciarLista = () => {
    document.getElementById("producto").value = "";
    document.getElementById("submit").textContent = "Enviar"
    editar = null;
}

const limpiar = () => {
    document.getElementById("lista").innerHTML = "";
    reiniciarLista();
}

const aniadirElemento = (elemento) => {
    let lista = document.getElementById("lista");

    let li = document.createElement("li");
    let btnEditar = document.createElement("button");
    let btnEliminar = document.createElement("button");

    li.textContent = elemento;
    btnEditar.textContent = "Editar";
    btnEliminar.textContent = "Eliminar";

    btnEditar.addEventListener("click", () => {
        document.getElementById("producto").value = li.firstChild.textContent;
        document.getElementById("submit").textContent = "Editar";
        editar = li;
    })

    btnEliminar.addEventListener("click", () => {
        if (editar === li) {
            reiniciarLista();
        }
        lista.removeChild(li);
    });

    li.append(btnEditar);
    li.append(btnEliminar);
    lista.append(li);
}

const enviarElementos = () => {
    let texto = document.getElementById("producto").value.trim();

    if (texto === ""){
        return;
    }

    if (editar !== null) {
        editar.firstChild.textContent = texto;
    } else {
        aniadirElemento(texto);
    }

    reiniciarLista();
}

const main = () => {
    console.log("main.js funcionando");
    document.getElementById("submit").addEventListener("click", enviarElementos);
    document.getElementById("limpiar").addEventListener("click", limpiar);
}

document.addEventListener("DOMContentLoaded", main);