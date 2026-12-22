/* Estructura de código para agregarle eventos a los botones, mover el carrusel, reproducir vídeo y subir o eliminar productos del carrito con precio, descuento, y total */

const CLAVE_CARRITO = "carrito";
const SELECTOR_CARRUSEL = ".div__carruselDeCaratulas, .div__carrusel-juego-infantil, .div__carrusel-juego-accion, .div__carrusel-juego-terror";
const SELECTOR_CARATULA = ".div__cuerpo-caratulas-botones, .div__cuerpo-ca-bo";
const SELECTOR_IMAGEN_CARATULA = ".picture__caratulas, .pict__caratulas, .picture__b-caratulas";
const SELECTOR_FLECHAS = '[class*="boton__left"], [class*="boton__right"]';
const mostrarVideo = document.querySelectorAll(".video__ver");

const formularioAyuda = document.querySelector(".main__centro-de-ayuda .formulario");
const areaDeTexto = document.getElementById("comentarios");
const errorComentario = document.getElementById("error__comentarios");
const exitoComentario = document.querySelector(".formulario__exito");
const caracterMinimos = 20;

const elementos = {
  conteo: document.getElementById("conteo"),
  listaCarrito: document.querySelector(".lista__carrito"),
  subtotal: document.getElementById("section__subtotal"),
  descuento: document.getElementById("section__descuento"),
  total: document.getElementById("precio"),
  botonMenu: document.querySelector(".header__toggle"),
  menu: document.getElementById("menu-principal"),
  secciones: document.querySelectorAll('[class*="main__carrusel"]'),
};

const carruselDeSeccion = new Map();

let lightbox = null;

/* Aquí obtenemos los datos del carrito, y con "try" y "catch" 
evitamos que la página se rompa en caso que "localStorage" esté bloqueado o "JSON" esté dañado. */


/* Función para obtener el carrito */
function obtenerCarrito() {
  try {
    return JSON.parse(localStorage.getItem(CLAVE_CARRITO)) || [];
  } catch (error) {
    return [];
  }
}

/* Función para guardar el carrito */
function guardarCarrito(carrito) {
  localStorage.setItem(CLAVE_CARRITO, JSON.stringify(carrito));
}

/* FUnción para formatear Euros */
function formatearEuros(cantidad) {
  return cantidad.toFixed(2) + " €";
}

/* Función para actualizar el conteo */
function actualizarConteo() {
  if (!elementos.conteo) return;
  elementos.conteo.textContent = obtenerCarrito().length;
}

/* Función para añadir un producto al carrito */
function anadirAlCarrito(producto) {
  const carrito = obtenerCarrito();
  let productoExistenete = null;

  carrito.forEach((item) => {
    if (item.nombre === producto.nombre) productoExistenete = item;
  });

  if (productoExistenete) {
    productoExistenete.cantidad = (productoExistenete.cantidad || 1) + 1;
  } else {
    carrito.push(producto);
  }
  guardarCarrito(carrito);
  actualizarConteo();
}

function actualizarConteo() {
  if (!elementos.conteo) return;
  let totalJuegos = 0;
  obtenerCarrito().forEach((producto) => {
    totalJuegos += producto.cantidad || 1;
  });
  elementos.conteo.textContent = totalJuegos;
}

/* Función para eliminar un producto del carrito */
function eliminarDelCarrito(indice) {
  const carrito = obtenerCarrito();
  const producto = carrito[indice];

  if ((producto.cantidad || 1) > 1) {
    producto.cantidad = producto.cantidad - 1;
  } else {
    carrito.splice(indice, 1);
  }
  guardarCarrito(carrito);
  mostrarCarrito();
}

/* Función para leer el producto (caratulas) */
function leerProductoDeCaratula(botonCesta) {
  const caratula = botonCesta.closest(SELECTOR_CARATULA);
  const imagen = caratula.querySelector("img");
  const textoPrecio = botonCesta.nextElementSibling.textContent;
  return {
    nombre: imagen.alt.replace("Portada de ", "").trim(),
    precio: parseFloat(textoPrecio.replace("€", "").replace(",", ".")) || 0,
    imagen: imagen.getAttribute("src"),
    descuento: Number(caratula.dataset.descuento) || 0,
  };
}

/* Función para crear un artículo en el carrito */
function crearArticuloCarrito(producto, indice, precioFinal) {
  const articulo = document.createElement("article");
  articulo.classList.add("carrito-juegos");

  const imagen = document.createElement("img");
  imagen.src = producto.imagen;
  imagen.alt = "Portada de " + producto.nombre;
  imagen.loading = "lazy";
  imagen.classList.add("carrito-juegos__img");

  const titulo = document.createElement("h2");
  titulo.textContent = producto.nombre;

  const precio = document.createElement("p");
  precio.classList.add("precio");
  precio.textContent = producto.descuento
    ? formatearEuros(precioFinal) + " (X" + producto.descuento + ")"
    :formatearEuros(precioFinal);

  const boton = document.createElement("button");
  boton.type = "button";
  boton.title = "Eliminar una unidad del carrito";
  boton.setAttribute("aria-label", "Eliminar una unidad de " + producto.nombre + " del carrito");
  boton.classList.add("botonEliminarCarrito");
  boton.dataset.indice = indice;
  boton.textContent = "X";

  articulo.append(imagen, titulo, precio, boton);
  return articulo;
}

/* Función para mostrar el producto en el carrito */
function mostrarCarrito() {
  if (!elementos.listaCarrito) return;

  const carrito = obtenerCarrito();
  const fragmento = document.createDocumentFragment();
  let subtotal = 0;
  let ahorroTotal = 0;

  carrito.forEach((producto, indice) => {
    const cantidad = producto.cantidad || 1;
    const ahorroJuego = producto.precio * (producto.descuento || 0) / 100;
    const precioFinal = producto.precio - ahorroJuego;
    subtotal += producto.precio * cantidad;
    ahorroTotal += ahorroJuego * cantidad;
    fragmento.append(crearArticuloCarrito(producto, indice, precioFinal));
  });

  elementos.listaCarrito.replaceChildren(fragmento);
  elementos.subtotal.textContent = formatearEuros(subtotal);
  elementos.descuento.textContent = "-" + formatearEuros(ahorroTotal);
  elementos.total.textContent = formatearEuros(subtotal - ahorroTotal);
  actualizarConteo();
}

/* Función para reproducir el vídeo al pasar el cursor sobre la carátula. */
function reproducirVideoHandler(evento) {
  const video = evento.currentTarget.querySelector("video");
  video.play().catch(() => { });
}

/* Función para que el vídeo se detenga cuando el cursor esté fuera de la carátula */
function pausarVideoHandler(evento) {
  const video = evento.currentTarget.querySelector("video");
  video.pause();
  video.currentTime = 0;
}
/* Función para validar el envío del formulario */
function formularioDeAyudaHandler(evento) {
  evento.preventDefault();
  const isValid = areaDeTexto.value.trim().length >= caracterMinimos;
  errorComentario.hidden = isValid;
  areaDeTexto.classList.toggle("formulario__campo--error", !isValid);
  exitoComentario.hidden = !isValid;
  if (isValid) formularioAyuda.reset();
}

/* Función para preparar la banda del carrusel de (los juegos) las caratulas */
function prepararCarruseles() {
  elementos.secciones.forEach((seccion) => {
    const banda = seccion.querySelector(SELECTOR_CARRUSEL);
    if (banda) carruselDeSeccion.set(seccion, banda);
  });
}

/* Función para que el carrusel se desplace al precionar el botón < o > */
function desplazarCarrusel(boton) {
  const seccion = boton.closest('[class*="main__carrusel"]');
  const banda = carruselDeSeccion.get(seccion);
  if (!banda || !banda.firstElementChild) return;

  const direccion = boton.className.includes("left") ? -1 : 1;
  const espacio = parseFloat(getComputedStyle(banda).columnGap) || 0;
  const desplazamiento = banda.firstElementChild.offsetWidth + espacio;

  banda.scrollBy({ left: direccion * desplazamiento, behavior: "smooth" });
}


/* Código para el LightBox */


/* FUnción para crear el Lightbox  */
function crearLightbox() {
  const dialogo = document.createElement("dialog");
  dialogo.classList.add("lightbox");

  const figura = document.createElement("figure");
  figura.classList.add("lightbox__figura");

  const imagen = document.createElement("img");
  imagen.classList.add("lightbox__img");

  const pie = document.createElement("figcaption");

  const cerrar = document.createElement("button");
  cerrar.type = "button";
  cerrar.classList.add("lightbox__cerrar");
  cerrar.setAttribute("aria-label", "Cerrar imagen");
  cerrar.textContent = "✕";

  figura.append(imagen, pie);
  dialogo.append(figura, cerrar);
  dialogo.addEventListener("click", cerrarLightboxHandler);
  document.body.append(dialogo);

  lightbox = { dialogo, imagen, pie };
}
function cerrarLightboxHandler(evento) {
  if (!evento.target.closest(".lightbox__img")) {
    evento.currentTarget.close();
  }
}
function abrirLightbox(imagenCaratula) {
  if (!lightbox) crearLightbox();
  lightbox.imagen.src = imagenCaratula.currentSrc || imagenCaratula.src;
  lightbox.imagen.alt = imagenCaratula.alt;
  lightbox.pie.textContent = imagenCaratula.alt.replace("Portada de ", "");
  lightbox.dialogo.showModal();
}

/* Menú responsive */

function alternarMenu() {
  const isOpen = elementos.menu.classList.toggle("header__ul--abierto");
  elementos.botonMenu.setAttribute("aria-expanded", isOpen);
  elementos.botonMenu.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
}

/* Eventos de los botones */
function clickDocumentHandler(evento) {
  const flecha = evento.target.closest(SELECTOR_FLECHAS);
  if (flecha) {
    desplazarCarrusel(flecha);
    return;
  }

  const botonCesta = evento.target.closest(".cesta");
  if (botonCesta) {
    anadirAlCarrito(leerProductoDeCaratula(botonCesta));
    return;
  }

  const botonEliminar = evento.target.closest(".botonEliminarCarrito");
  if (botonEliminar) {
    eliminarDelCarrito(Number(botonEliminar.dataset.indice));
    return;
  }

  const imagenCaratula = evento.target.closest(SELECTOR_IMAGEN_CARATULA);
  if (imagenCaratula) {
    abrirLightbox(imagenCaratula);
    return;
  }

  if (elementos.botonMenu && elementos.botonMenu.contains(evento.target)) {
    alternarMenu();
  }
}
document.addEventListener("click", clickDocumentHandler);

mostrarVideo.forEach((vista) => {
  vista.addEventListener("mouseenter", reproducirVideoHandler);
  vista.addEventListener("mouseleave", pausarVideoHandler);
});

if (formularioAyuda) {
  formularioAyuda.addEventListener("submit", formularioDeAyudaHandler);
}

prepararCarruseles();
mostrarCarrito();
actualizarConteo();
