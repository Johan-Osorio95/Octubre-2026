/* Crea un array de 10 posiciones y muéstralo por consola. */

const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
console.log(numeros);

console.log(numeros[2]);
console.log(numeros[3]);

console.log(numeros.length);

numeros.push("'-'");
numeros.unshift("'_'");

numeros.splice(4, 6);

numeros.indexOf(10);
numeros.reverse(0, 10);

const juegos = 'La práctica hace al maestro';
const palabras = juegos.split(' ');

console.log(palabras);

const palabras2 = juegos.split('');
console.log(palabras2);

let vocales = ['😀', '😱', '😥', '😨', '🤔', 'a', 'e', 'i', 'o', 'u'];

vocales.forEach((cadaVocal, i) => {
    console.log(cadaVocal);
    console.log(i)
});

/* Busca si existe un valor en el array y muéstralo (con includes y find). */


const nombre = ["johan", "Sebastian", "Rodriguez", "Osorio"];
const buscar = "Sebastian";

/* ****** includes ****** */

const existente = nombre.includes(buscar);

if(existente){
    console.log(`"${buscar}" Sí, existe el nombre.`);
} else {
    console.log(`"${buscar}" No, no existe el nombre. `);
}

/* ****** find ****** */

const encontrar = nombre.find(function(nombre) {
    return nombre === buscar;
});

if(encontrar){
    console.log(`Se ha encontrado "${encontrar}"`);
}else {
    console.log(`No se ha encontrado (undefined)`);
}

/* Filtra los valores según una condición (ej: que contengan una letra o sean mayores que X si son números). */

const nombres = ["Johan", "Sebastian", "Rodriguez", "Osorio"];
const encontrarLetra = "s";

const laLetra = nombres.filter(function(miLetra) {
    return miLetra.toLowerCase().includes(encontrarLetra);
});
console.log(`El nombre "${laLetra}" tienen la letra: "${encontrarLetra}".`);
console.log(nombres);


const numerico = [10, 20, 30, 40, 50];
const encontrarNumero = 25;

const valor = numerico.filter(function(miValor) {
    return miValor > encontrarNumero;
});
console.log(`Los numero: "${valor}" son mayores que: "${encontrarNumero}".`);
console.log(numerico);

/* Reduce un array de números y muestra la suma (reduce). */

const num = [15, 25, 35, 45, 55];

const suma = num.reduce(function(sumar, valor) { 
    return sumar + valor;
}, 0);
console.log(`El resultado de la suma es: ${suma}`);

/* Deconstruye un array (ej: const [a, b, c] = array) y muestra cada variable por consola. */

const deconstruir = ["Carro", "Moto", "Avión",];

const [a, b, c] = deconstruir;

console.log(a);
console.log(b);
console.log(c);

/* Usa map en un array de strings y crea una lista <ul> en HTML con todos los nombres. */

const juegosFavoritos = ["RemnantII", "God of war", "Resident Evil", "It takes two", "Sillent Hill"];

const miLista = document.getElementById("listaJuegos");

const elementoLi = juegosFavoritos.map(function(juego) {
    const li = document.createElement("li");
    li.textContent = juego;
    return li;
});

miLista.replaceChildren(...elementoLi);