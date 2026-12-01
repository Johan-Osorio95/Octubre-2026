
// Función para imprimir los números pares del 2 al 100

function numerosPares() {
    for (let i = 2; i < 100; i += 2) {
        console.log(i);
    }
}
numerosPares();

// Crea una función que dibuje un cuadrado de 5x5 con “*” en la consola.Usando 2 for.

function cuadrado() {
    let cuadro = [];

    for (let i = 0; i < 5; i++) {

        cuadro[i] = [];

        for (let j = 0; j < 5; j++) {
            cuadro[i][j] = '*';

        }
    }
    console.log(cuadro);
}
cuadrado();

// Crea una función que dibuje un cuadrado hueco de 5x5 con “*” en la consola.Usando 2 for y if.