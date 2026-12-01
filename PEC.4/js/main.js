
const botonIzquierdaP = document.getElementById("boton__popularesLeft");
const botonDerechaP = document.getElementById("boton__popularesRight");
const seccionP = botonIzquierdaP.closest("div");
const cuerpoCarruselP = seccionP.querySelector(".div__carruselDeCaratulas");
const caratulaCarruselP = cuerpoCarruselP.querySelector(".div__cuerpo-caratulas-botones").offsetWidth;

botonIzquierdaP.addEventListener("click", function () {
  cuerpoCarruselP.scrollBy({ left: -caratulaCarruselP, behavior: "smooth" });
});

botonDerechaP.addEventListener("click", function () {
  cuerpoCarruselP.scrollBy({ left: caratulaCarruselP, behavior: "smooth" });
});

//Movimiento con botones del carrusel de juegos más vendidos
const botonIzquierdaMv = document.getElementById("boton__masvendidoLeft");
const botonDerechaMv = document.getElementById("boton__masvendidoRight");
const seccionMv = botonIzquierdaMv.closest("div");
const cuerpoCarruselMv = seccionMv.querySelector(".div__carruselDeCaratulas");
const caratulaCarruselMv = cuerpoCarruselMv.querySelector(".div__cuerpo-caratulas-botones").offsetWidth;

botonIzquierdaMv.addEventListener("click", function () {
  cuerpoCarruselMv.scrollBy({ left: -caratulaCarruselMv, behavior: "smooth" });
});

botonDerechaMv.addEventListener("click", function () {
  cuerpoCarruselMv.scrollBy({ left: caratulaCarruselMv, behavior: "smooth" });
});