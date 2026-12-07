import { crearCookie, borrarCookie, leerCookie } from "../utils/funciones.js";

const saludo = () => {
  let usuario = leerCookie("nombre");

  if (!usuario) {
    let nombre = prompt("Introduzca un nombre");
    crearCookie("nombre", nombre, 300);
  }

  let saludo = document.getElementById("saludo");
  saludo.innerText = `Hola, ${leerCookie("nombre")}`;
};

const confFondo = () => {
  let color = document.getElementById("color").value;
  color = document.body.style.backgroundColor = color;
  crearCookie("fondo", color, 300);
};

const confTexto = () => {
  let texto = document.getElementById("color-texto").value;
  let parrafos = document.querySelectorAll("p");

  parrafos.forEach((p) => {
    p.style.color = texto;
  });
  crearCookie("color-texto", texto, 300);
};


const confTamano = () => {
    let parrafo = document.querySelectorAll("p");
    let tamano = document.getElementById("tamano").value;
    
    parrafo.forEach(p => {
        p.style.fontSize = tamano;
    })

    crearCookie("tamaño", tamano, 300)
}

const cargarFondo = () => {
  let fondo = leerCookie("fondo");

  if (fondo) {
    document.body.style.backgroundColor = fondo;
    document.getElementById("color").value = fondo;
  }
};

const cargarTexto = () => {
  let colorParrafo = leerCookie("color-texto");

  if (colorParrafo) {
    let parrafos = document.querySelectorAll("p");
    parrafos.forEach((p) => {
      p.style.color = colorParrafo;
    });

    document.getElementById("color-texto").value = colorParrafo;
  }
};

const cargarTamano = () => {
    let tamano = leerCookie("tamano");

    if (tamano) {
        let parrafo = document.querySelectorAll("p");
        parrafo.forEach(p => {
            p.style.fontSize = tamano;
        })
    }

    document.getElementById("tamano").value = tamano;
}
const main = () => {
  saludo();
  cargarFondo();
  cargarTexto();
  cargarTamano();
  document
    .getElementById("cerrar-sesion")
    .addEventListener("click", (event) => {
      event.preventDefault();
      borrarCookie("nombre");
      location.reload();
    });

  let colores = document.getElementById("color");
  colores.addEventListener("input", confFondo);
  
  let textos = document.getElementById("color-texto");
  textos.addEventListener("input", confTexto);

  let tamanos = document.getElementById("tamano");
  tamanos.addEventListener("input", confTamano);
  console.log("main.js funcionando");
};

document.addEventListener("DOMContentLoaded", main);
