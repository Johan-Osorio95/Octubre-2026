/*Crea una página con un div y un botón. Al pulsar el botón, 
añade una clase CSS al div que aplique una animación sencilla 
(por ejemplo, cambio de color o rotación). */

const { Fragment } = require("react/jsx-runtime");


const boton = document.getElementById('boton');
const cuadrado = document.getElementById('cuadro');

boton.addEventListener('click', () => {
    cuadrado.classList.toggle('cuadrado');
});

/* Crea una página con un párrafo (<p>) que tenga una clase aplicada. 
  Al pulsar un botón, elimina esa clase y cambia el color del texto.*/

const boton2 = document.getElementById('boton2');
const texto = document.getElementById('texto');

boton2.addEventListener('click', () => {
    texto.classList.remove('texto');
});

/* Crea una página con un div con bordes. 
     Al pulsar un botón, alterna una clase que cambie el tamaño del div 
     (por ejemplo, de 100px a 200px).*/

const boton3 = document.getElementById('boton3');
const dimension = document.getElementById('dimensionar');

boton3.addEventListener('click', () => {
    dimension.classList.toggle('otro');
});

/* Añade un botón que, al pulsar, cree un nuevo div de 100x100px con un color aleatorio y lo añada a la página. 
Muestra un número incremental dentro del div. Aplica float: left en CSS. */

let contador = 0;
const boton4 = document.getElementById('pulsar');

boton4.addEventListener('click', () => {
    contador++;

    let r = Math.floor(Math.random) * 256;
    let g = Math.floor(Math.random) * 256;
    let b = Math.floor(Math.random) * 256;


    let div = document.createElement('div');

    div.classList.add('divCreado');
    div.innerHTML = contador;
    div.style.background = `rgb(${r}, ${g}, ${b})`;

    document.body.oppendChild(div);
});