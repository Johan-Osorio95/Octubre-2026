/* Ejemplo del evento "Click" */
const boton = document.querySelector("#miBoton");

boton.addEventListener("click", () => {
    console.log("Clickeado");
});

/* Ejemplo del evento "Doble click" */
boton.addEventListener("dblclick", () => {
    console.log("Doble Click");
});

/* Ejemplos de los eventos "mouseover y mouseout" */
boton.addEventListener("mouseover", () => {
    boton.style.background = "red";
});

boton.addEventListener("mouseout", () => {
    boton.style.background = "none";
});

/* Desde aquí aplicamos el evento "mousemove" y usamos los eventos "mousedown u mouseup" */

const caja = document.querySelector("#lapiz");

let arrastrar = false;
let moverEnX = 0;
let moverEnY = 0;

caja.addEventListener("mousedown", () => {
    arrastrar = true;
    moverEnX = e.clientX - caja.offsetLeft;
    moverEnY = e.clientY - caja.offsetTop;
});

document.addEventListener("mousemove", (e) => {
    if (!arrastrar) {
        caja.style.left = `${e.clientX - moverEnX}px`;
        caja.style.top = `${e.clientY - moverEnY}px`;
    }
});

document.addEventListener("mouseup", () => {
    arrastrar = false;
});

/* Crea una web con 5 botones. Cada vez que pulses uno, debe cambiar su color de fondo de forma aleatoria. */

function colores() {

    const rojo = Math.floor(Math.random() * 256);
    const verde = Math.floor(Math.random() * 256);
    const azul = Math.floor(Math.random() * 256);

    return `rgb(${rojo}, ${verde}, ${azul})`;
}

const botones = document.querySelectorAll(".boton");

botones.forEach(function (boton) {
    boton.addEventListener("click", () => {
        boton.style.background = colores();
    });
});

/* Crea un HTML con 5 <div> de 100px por 100px y un botón. Cada vez que pulses el botón, los div deben cambiar de color aleatoriamente. */

function coloresDiv() {

    const rojoDiv = Math.floor(Math.random() * 256);
    const verdeDiv = Math.floor(Math.random() * 256);
    const azulDiv = Math.floor(Math.random() * 256);

    return `rgb(${rojoDiv}, ${verdeDiv}, ${azulDiv})`;
}

const botonDiv = document.querySelector(".botonDiv");
const divDivs = document.querySelectorAll(".divs");

divDivs.forEach(function (divColor) {
    botonDiv.addEventListener("click", () => {
        divColor.style.background = coloresDiv();
    });
});

/* Crea una web que capture el movimiento del ratón. Cada vez que se mueva, imprime su posición (x, y) en consola. */

document.addEventListener("mousemove", function (e) {
    const x = e.clientX;
    const y = e.clientY;

    console.log(`x: ${x}, y:${y}`)
});

/* 
Crea un <div> y cada vez que el ratón entre o salga del div, su color debe cambiar aleatoriamente. */


function divColores() {

    const rojoDivc = Math.floor(Math.random() * 256);
    const verdeDivc = Math.floor(Math.random() * 256);
    const azulDivc = Math.floor(Math.random() *256);

    return `rgb(${rojoDivc}, ${verdeDivc}, ${azulDivc})`
}

const divC = document.querySelector(".divColor");

divC.addEventListener("mousemove", function (e) {
    divC.style.background = divColores();
});

