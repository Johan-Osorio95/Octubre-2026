const selectorCarrusel = ".div__carruselDeCaratulas, .div__carrusel-juego-infantil, .div__carrusel-juego-accion, .div__carrusel-juego-terror";
const selectorCaratula = ".div__cuerpo-caratulas-botones, .div__cuerpo-ca-bo";
const botonesCarrusel = document.querySelectorAll('[class*="boton__left"], [class*="boton__right"]');

botonesCarrusel.forEach(function (boton) {
  const seccion = boton.closest('[class*="main__carrusel"]');
  const cuerpoCarrusel = seccion ? seccion.querySelector(selectorCarrusel) : null;

  if (!cuerpoCarrusel) {
    return;
  }

  const direccion = boton.className.includes("left") ? -1 : 1;

  boton.addEventListener("click", function () {
    const caratula = cuerpoCarrusel.querySelector(selectorCaratula);
    const espacio = parseFloat(getComputedStyle(cuerpoCarrusel).columnGap) || 0;
    const desplazamiento = caratula.offsetWidth + espacio;

    cuerpoCarrusel.scrollBy({ left: direccion * desplazamiento, behavior: "smooth" });
  });
});


/* Guardado y lectura de los datos del carrito */


const miCesta = "carrito";

function obtenerCarrito() {
  return JSON.parse(localStorage.getItem(miCesta)) || [];
}

function guardarCarrito(carrito) {
  localStorage.setItem(miCesta, JSON.stringify(carrito));
}

/* Conteo de los productos agregados al carrito */

function actualizarConteo() {
  const conteo = document.querySelector("#conteo");
  if (!conteo) return;
  conteo.textContent = obtenerCarrito().length;
}

/* Añadir y eliminar los productos del carrito */

function anadirAlCarrito(producto) {
  const carrito = obtenerCarrito();
  carrito.push(producto);
  guardarCarrito(carrito);
  actualizarConteo();
}

function eliminarDelCarrito(indice) {
  const carrito = obtenerCarrito();
  carrito.splice(indice, 1);
  guardarCarrito(carrito);
  mostrarCarrito();
  actualizarConteo();
}

/* Visibilizamos el carrito en el documento carrrito.html */

function mostrarCarrito() {
  const listaProductos = document.querySelector(".lista__carrito");
  const totalElemento = document.querySelector("#precio");
  const subtotalElemento = document.querySelector("#section__subtotal");
  const descuentoElemento = document.querySelector("#section__descuento");
  if (!listaProductos) return;

  const carrito = obtenerCarrito();
  let subtotal = 0;
  let ahorroTotal = 0;
  let total = 0;

  listaProductos.replaceChildren();


  carrito.forEach((producto, indice) => {
    const ahorroJuego = producto.precio * (producto.descuento || 0) / 100;
    const precioFinal = producto.precio - ahorroJuego;

    subtotal += producto.precio;
    ahorroTotal += ahorroJuego;
    total += precioFinal;

    const imagen = document.createElement("img");
    imagen.src = producto.imagen;
    imagen.alt = "Portada de " + producto.nombre;
    imagen.classList.add("carrito-juegos__img");

    const juegos = document.createElement("article");
    juegos.classList.add("carrito-juegos");

    const titulo = document.createElement("h2");
    titulo.textContent = producto.nombre; 

    const precio = document.createElement("p");
    precio.classList.add("precio");
    precio.textContent = producto.descuento
      ? precioFinal.toFixed(2) + " € (-" + producto.descuento + "%)"
      : precioFinal.toFixed(2) + " €";

    const boton = document.createElement("button");
    boton.type = "button";
    boton.classList.add("botonEliminarCarrito");
    boton.dataset.indice = indice;
    boton.textContent = "X";

    juegos.append(imagen, titulo, precio, boton);
    listaProductos.append(juegos);
  });

  subtotalElemento.textContent = subtotal.toFixed(2) + " €";
  descuentoElemento.textContent = "-" + ahorroTotal.toFixed(2) + " €";
  totalElemento.textContent = total.toFixed(2) + " €";
}

document.addEventListener("click", (evento) => {
  const botonCesta = evento.target.closest(".cesta");

  if (botonCesta) {

    const caratula = botonCesta.closest(".div__cuerpo-caratulas-botones, .div__cuerpo-ca-bo");
    const descuento = Number(caratula.dataset.descuento) || 0;
    const imagen = caratula.querySelector("img").getAttribute("src");
    const nombre = caratula.querySelector("img").alt.replace("Portada de ", "").trim();
    const textoPrecio = caratula.querySelector(".precioJuego").textContent;
    const precio = parseFloat(textoPrecio.replace("€", "").replace(",", ".")) || 0;
    anadirAlCarrito({ nombre: nombre, precio: precio, imagen: imagen, descuento: descuento });
    return;

  }

  const botoneEliminar = evento.target.closest("[data-indice]");
  if (botoneEliminar) {
    eliminarDelCarrito(Number(botoneEliminar.dataset.indice));
  }

});

mostrarCarrito();
actualizarConteo(); 