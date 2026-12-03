
//Crea una lista (ul) con 5 elementos (li) en HTML.Luego, usando forEach desde JavaScript, cambia el color de fondo de cada uno.

const color = document.querySelectorAll('.nav__ul');

color.forEach(li => {
  li.style.color = 'red';
});

// Crea varios párrafos en HTML.Utiliza forEach para añadir un emoji al final del texto de cada uno.

const emoji = document.querySelectorAll('.parrafos');

emoji.forEach(p => {
    p.append('🎮');
});

// Selecciona todos los botones de una página y cambia su texto usando forEach.

const texto = document.querySelectorAll('.botones');
const cambiar =document.querySelector('.cambiar');

texto.forEach(botones => {
    cambiar.addEventListener('click', () => {
        botones.textContent = 'presionando';
    });
});