
// Función para imprimir los números pares del 2 al 100

function numerosPares() {
    for (let i = 0; i < 100; i++) {
        if (i % 2 === 0) {
            console.log(i);
        }
    }
}
numerosPares();
console.log('');
// Crea una función que dibuje un cuadrado de 5x5 con “*” en la consola.Usando 2 for.

function cuadrado() {

    for (let fila = 0; fila < 5; fila++) {

        let linea = '';

        for (let columna = 0; columna < 5; columna++) {
            linea += '*';
        }
        console.log(linea);
    }
}
cuadrado();
console.log('');
// Crea una función que dibuje un cuadrado hueco de 5x5 con “*” en la consola.Usando 2 for y if.

function cuadradoHueco() {

    const cuadroHueco = 5;

    for (let fila = 0; fila < cuadroHueco; fila++) {
        let linea = '';

        for (let columna = 0; columna < cuadroHueco; columna++) {

            if (fila === 0 || fila === 4 || columna === 0 || columna === 4) {
                linea += '*';

            } else {

                linea += ' ';
            }
        }
        console.log(linea);
    }

}
cuadradoHueco();
console.log('');

/*Haz que las 3 funciones anteriores (pares, cuadrado lleno, cuadrado hueco) 
  reciban los números por parámetro. Por ejemplo: mostrarPares(inicio, fin) o dibujarCuadrado(tamaño).*/

function numerosParesParam(inicio, fin) {

    for (let i = inicio; i <= fin; i++) {

        if (i % 2 === 0) {
            console.log(i);
        }
    }
}
numerosParesParam(2, 100);
console.log('');

function dibujarCuadrado(tamaño) {
    for (let fila = 0; fila < tamaño; fila++) {

        let linea = '';

        for (let columna = 0; columna < tamaño; columna++) {
            linea += '*';
        }
        console.log(linea);
    }
}
dibujarCuadrado(5);
console.log('');

function dibujarCuadradoHueco(tamaño) {

    for (let fila = 0; fila < tamaño; fila++) {
        let linea = '';

        for (let columna = 0; columna < tamaño; columna++) {
            
            if (fila === 0 || fila === tamaño - 1 || columna === 0 || columna === tamaño - 1) {
                linea += '*';
            } else {
                linea += ' ';
            }
        }
        console.log(linea);
    }
}
dibujarCuadradoHueco(5);
console.log('');

/*Crea una función “saludar” que muestre un alert con un nombre recibido como argumento.
Crea otra función procesarEntradaUsuario que pida el nombre con prompt y pase el resultado a saludar.*/

function saludar(nombre) {
    alert(`Hola, ${nombre}!`);
}   

function procesarEntradaUsuario(saludar) {
    const nombre = prompt("Por favor, ingresa tu nombre:");
    saludar(nombre);
}
procesarEntradaUsuario(saludar);

//Usa setTimeout() para mostrar un mensaje en la consola 3 segundos después de cargar la página.

setTimeout(() => {
    console.log("Han pasado 3 segundos desde que se cargó la página.");
}, 3000);

console.log('');

//Usa setInterval() para imprimir la hora actual en la consola cada segundo.

const intervalo = setInterval(() => {
    const fechaActual = new Date();
    const hora = fechaActual.toLocaleTimeString();
    console.log(`Hora actual: ${hora}`);
}, 1000);

setTimeout(() => {
    clearInterval(intervalo);
    console.log("Se ha detenido la impresión de la hora.");
}, 5000);

// Crea un contador en HTML y actualízalo cada segundo con setInterval() hasta llegar a 10, luego detenerlo.

let contador = 0;
const contadorElemento = document.getElementById("contador");

const intervaloContador = setInterval(() => {
    contador++;
    contadorElemento.textContent = contador;
    if (contador === 10) {
        clearInterval(intervaloContador);
    }
}, 1000);

const mensajeElemento = document.getElementById("mensaje");
setTimeout(() => {
    mensajeElemento.textContent = "¡El contador ha llegado a 10!";
}, 10000);