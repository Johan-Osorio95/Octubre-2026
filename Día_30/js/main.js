
const openButton = document.querySelector(".open");
const closeButton = document.querySelector(".close");
const moveButton = document.querySelector(".move");
const resizeButton = document.querySelector(".resize");
const locationButton = document.querySelector(".location");

let newWindow;

openButton.addEventListener("click", () => {
    newWindow = window.open("", "_blank", "width=400,height=300");
});

closeButton.addEventListener("click", () => {
    newWindow.close("", "_blank", "width=400,height=300");
});

moveButton.addEventListener("click", () => {
    newWindow.moveTo(500, 100);
});

resizeButton.addEventListener("click", () => {
    newWindow.resizeTo(600, 500);
});

locationButton.addEventListener("click", () => {
    newWindow.location.href = "https://www.youtube.com";
});

//Haz una web con 5 <div> de 100px por 100px, numerados del 1 al 5 y un botón. 
// Al pulsar el botón, cada div tiene que cambiar su número interior aleatoriamente (entre 1 y 100, por ejemplo).

function numeroAleatorio(minimo, maximo) {
    return Math.floor(Math.random() * (maximo - minimo + 1)) + minimo;
}

const divNum = document.querySelectorAll(".num");
const botonNum = document.getElementById("cambiarN");

botonNum.addEventListener("click", function () {

    divNum.forEach(function(divN) {
        divN.textContent = numeroAleatorio(1, 100);
    });
});

/* Dos <input type="number">
Un <select> con los operadores: +, -, *, /
Un botón para calcular. 
Al pulsar el botón, debe mostrar el resultado de la operación seleccionada. */


const numero1 = document.getElementById("num1");
const numero2 = document.getElementById("num2");
const selectorOperador = document.getElementById("operador");
const botonOper = document.getElementById("operacion");
const resultado = document.getElementById("resultado");

botonOper.addEventListener("click", function () {

    const num1 = numero1.valueAsNumber;
    const num2 = numero2.valueAsNumber;
    const operador = selectorOperador.value;

    if(Number.isNaN(num1) || Number.isNaN(num2)){
        resultado.textContent = "Introduce los dos valores.";
        return;
    }

    let resultadoBase;

    switch(operador) {
        case "+":
            resultadoBase = num1 + num2;
            break;
        case "-":
            resultadoBase = num1 - num2;
            break;
        case "*":
            resultadoBase = num1 * num2;
            break;
        case "/":
            if(resultado === 0){
                resultado.textContent = "No se puede dividir entre 0.";
                return;
            }
            resultadoBase = num1 / num2;
            break;
    }
    resultado.textContent = `Resultado: ${resultadoBase}`
});
