# Gameverse

Web de **Gameverse**, una tienda de videojuegos hecha con HTML, CSS y JavaScript.

Usé una variedad de imágenes y vídeos como ejemplo de práctica.

Usé como referencia, para el diseño de la web, el ejemplo de la PEC-03, donde creé el diseño en Figma: [Ver diseño en Figma](https://www.figma.com/design/imBMytLTG3RjlJtIGJ9pIn/Johan-Sebasti%C3%A1n-Rodr%C3%ADguez-Osorio?node-id=0-1&t=gsfKSWzVIhm27nMo-1)

Usé HTML5, CSS3 (custom properties, Flexbox, Grid, `clamp()`, `@media`), JavaScript sin librerías (DOM, `localStorage`, `<dialog>`), nombres de clases inspirados en BEM, unidades relativas (`rem`, `em`, `vw`, `%`) y diseño responsive.

## Arquitectura

```mermaid
flowchart LR
    Diseno["Diseño Figma de la PEC-03"] --> HTML["Páginas HTML semánticas"]
    HTML --> CSS["css/main.css"]
    CSS --> Variables["Custom properties · colores en :root"]
    HTML --> Imagenes["images · carátulas, banners e iconos"]
    HTML --> Videos["videos · .webm y .mp4"]
    HTML --> JS["js/main.js"]
    JS --> Storage["localStorage · carrito"]
```

## Páginas

| Archivo | Página | Contenido |
|---|---|---|
| `index.html` | Inicio | Carruseles de juegos populares y más vendidos, con botones de comprar y añadir a la cesta, y vídeo al pasar el cursor sobre algunas carátulas. |
| `generos.html` | Géneros | Un carrusel por género: infantiles, acción y terror. |
| `juegosgratis.html` | Gratis | Título "Gratis por tiempo limitado" y tres carruseles de carátulas. |
| `biblioteca.html` | Biblioteca | Tres columnas con los juegos divididos en Tus juegos, Más jugados y Favoritos; cada juego lleva los botones "Jugar" y "Eliminar". |
| `carrito.html` | Carrito | Lista de los juegos añadidos, con subtotal, descuento y total. |
| `centrodeayuda.html` | Centro de ayuda | Formulario para enviar una incidencia con validación, y preguntas frecuentes en acordeón. |
| `iniciosesion.html` | Inicio de sesión | Formulario de email y contraseña, con los botones "Iniciar" y "Crear" y un enlace "Olvidé mi contraseña". |

## Interacciones añadidas (PEC 5)

Todas están en `js/main.js`, enlazado en el `<head>` con `defer`. No hay `onclick`, `<script>` ni `style=` dentro del HTML.

| Interacción | Cómo funciona | Páginas |
|---|---|---|
| Menú responsive | En pantallas de 900 px o menos aparece el botón ☰. Al pulsarlo, `classList.toggle` añade o quita la clase `header__ul--abierto` y se actualizan `aria-expanded` y `aria-label`. | Las 7 |
| Carrusel | Las flechas ◀ ▶ mueven la banda de carátulas con `scrollBy`, el ancho de una tarjeta cada vez. En pantallas de 900 px o menos se ocultan y se desliza con el dedo. | `index`, `generos`, `juegosgratis` |
| Lightbox | Al pulsar una carátula se crea una ventana `<dialog>` con la imagen ampliada. Se cierra con la ✕, pulsando fuera de la imagen o con Esc. | `index`, `generos`, `juegosgratis`, `biblioteca` |
| Carrito | El botón "Cesta" guarda el juego en `localStorage` y actualiza el contador del menú. En el carrito, la "X" lo elimina y se recalculan subtotal, descuento y total. | Añadir: `index`, `generos`, `juegosgratis`. Ver y eliminar: `carrito` |
| Vídeo al pasar el cursor | Con `mouseenter` se reproduce el vídeo de la carátula y con `mouseleave` se pausa y vuelve al inicio. | `index` |
| Validación de formulario | Al enviar, `preventDefault` evita recargar la página. Si el detalle tiene menos de 20 caracteres se muestra un aviso de error; si no, un mensaje de confirmación y se vacía el formulario. | `centrodeayuda` |
| Acordeón | Preguntas frecuentes con `<details>` y `<summary>`. Al abrir una se cierra la otra gracias al atributo `name`. No necesita JavaScript. | `centrodeayuda` |

## Bloques pendientes de la PEC 4 completados

- Carruseles con eventos de movimiento en JavaScript en todos los HTML que los tienen, no solo en `index.html`.
- Todo `margin` y `padding` abreviados.
- Más unidades relativas (`rem`, `em`, `vw`, `%`) y `clamp()` para tamaños adaptables.
- Ajustes para pantallas 2K y 4K (`@media` de 1921 px y 2560 px en adelante).
- Optimización del JS: constantes y selectores guardados una sola vez, delegación de eventos con `closest` y nombres claros.
- Menú responsive en la cabecera.
- Lightbox y acordeón acordes al diseño.

## Diagrama del flujo de eventos

```mermaid
flowchart TD
    U["Usuario"] --> C["click en el documento"]
    U --> M["mouseenter / mouseleave en una carátula con vídeo"]
    U --> S["submit del formulario de ayuda"]
    U --> D["click en la ventana del lightbox"]

    C --> CH["clickDocumentHandler"]
    CH -->|"flecha"| F1["desplazarCarrusel · scrollBy"]
    CH -->|"botón Cesta"| F2["leerProductoDeCaratula"]
    F2 --> F3["anadirAlCarrito"]
    F3 --> LS[("localStorage")]
    F3 --> F4["actualizarConteo"]
    CH -->|"botón X"| F5["eliminarDelCarrito"]
    F5 --> LS
    F5 --> F6["mostrarCarrito · totales"]
    CH -->|"carátula"| F7["abrirLightbox"]
    CH -->|"botón ☰"| F8["alternarMenu · classList.toggle + aria-expanded"]

    M --> V1["reproducirVideoHandler · play"]
    M --> V2["pausarVideoHandler · pause"]

    S --> SH["formularioDeAyudaHandler · preventDefault"]
    SH --> OK{"¿20 caracteres o más?"}
    OK -->|"sí"| E1["confirmación y reset del formulario"]
    OK -->|"no"| E2["aviso de error y clase formulario__campo--error"]

    D --> CL["cerrarLightboxHandler · close"]
```

## Orden del JavaScript

`main.js` sigue siempre el mismo orden: primero las constantes (`const`), después las variables (`let`), luego las funciones (`function`) y al final los listeners (`addEventListener`). Las funciones que responden a eventos terminan en `Handler`, los booleanos empiezan por `is` (`isOpen`, `isValid`) y, antes de añadir un listener en un elemento que puede no existir, se comprueba con `if`.

## Componentes creados

| Componente | Clases |
|---|---|
| Banner | `banner`, `banner__section`, `banner__logo`, `banner__h1`, `banner__botones` |
| Menú de navegación | `header`, `header__nav`, `header__toggle`, `header__ul`, `header__ul--abierto` |
| Carrusel | `div__carruselDeCaratulas` y las clases de carrusel de cada género |
| Tarjeta de juegos | `picture__caratulas`, `carruselboton`, `video__ver` |
| Columnas de biblioteca | `main__biblioteca` |
| Carrito | `div__carrito`, `lista__carrito`, `carrito-juegos`, `div__saldos` |
| Formularios | `formulario`, `formulario__campo-de-texto`, `formulario__boton`, `formulario__error`, `formulario__exito` |
| Acordeón | `acordeon`, `acordeon__item`, `acordeon__resumen` |
| Lightbox | `lightbox`, `lightbox__img`, `lightbox__cerrar` |
| Footer | `footer`, `footer__div`, `footer__mapa` |

## Cambios al diseño

- Cambié los enlaces del navegador, porque al separarlos se veían muy amontonados.
- Cambié, en la página de Biblioteca, el nombre del videojuego por un botón "Jugar".
- Cambié el Footer, para que no fuese tan sencillo: le agregué unos enlaces para brindar información, centré el texto "derechos reservados..." y cambié el nombre de las redes sociales por el logo de estas.
- Alineé los enlaces de (menú, valoración, ayuda, ingresar) hacia la esquina superior izquierda, para agregar el nombre de la web (Gameverse).
- Agregué imágenes que acompañan el estilo del diseño en las páginas de "Inicio de sesión" y "Centro de ayuda".
- Dejé el logo centrado, entre el título y los enlaces (menú, valoración, ayuda, ingresar).
- Añadí la página de Centro de ayuda, que no aparece en el diseño de Figma.
- Añadí la página del Carrito y reproducción de vídeo sobre algunas carátulas.
- Cambié la lupa del buscador por un icono SVG.

## Diagrama de páginas y navegación

Todas las páginas comparten el mismo menú (header) y los mismos botones del banner, así que desde cualquiera se puede ir a las demás.

```mermaid
flowchart TD
    NAV["Navegación común<br>(header + botones del banner)"]

    NAV -->|Inicio| INDEX["index.html<br>Inicio"]
    NAV -->|Géneros| GENEROS["generos.html<br>Géneros"]
    NAV -->|Gratis| GRATIS["juegosgratis.html<br>Gratis por tiempo limitado"]
    NAV -->|Biblioteca| BIBLIOTECA["biblioteca.html<br>Biblioteca"]
    NAV -->|Carrito| CARRITO["carrito.html<br>Carrito"]
    NAV -->|Ayuda| AYUDA["centrodeayuda.html<br>Centro de ayuda"]
    NAV -->|Ingresar| LOGIN["iniciosesion.html<br>Inicio de sesión"]

    NAV -.->|"enlaces sin página (href #)"| PENDIENTES["T & C · Info-Legal · Info-Gameverse · Tienda<br>Olvidé mi contraseña"]
```

## Estructura del proyecto

```text
.
├── index.html
├── generos.html
├── juegosgratis.html
├── biblioteca.html
├── carrito.html
├── centrodeayuda.html
├── iniciosesion.html
├── README.md
├── css/
│   └── main.css
├── js/
│   └── main.js
├── fonts/
│   └── quanticovdiecinuevelatinregular.woff2
├── videos/
│   └── archivos .webm y .mp4
└── images/
```

## Accesibilidad y optimización

- Imágenes en `<picture>` con `.webp` y `.png` o `.jpg`, con `loading="lazy"` y `alt`.
- Vídeos con `.webm` y `.mp4`, `poster`, `muted`, `loop` y `preload="none"`.
- Icono SVG en el buscador y mapa en un `<iframe>` con `loading="lazy"`.
- `preconnect` a Google y `preload` de la fuente en el `<head>`.
- `title` o `aria-label` en enlaces y botones, y enlaces externos con `target="_blank"` y `rel="noopener noreferrer"`.
- Avisos del formulario con `role="alert"` y `role="status"`.
- Un solo CSS, comentado por secciones y sin `!important`.
- Respeto a `prefers-reduced-motion`.

## Responsive

El diseño de la página se adapta con `@media`:

| Ancho | Cambios principales |
|---|---|
| 1280px o menos, y 2560px o más | Se ocultan las imágenes decorativas del inicio de sesión y del centro de ayuda. |
| 900px o menos | Aparece el menú hamburguesa, se ocultan las flechas de los carruseles, la biblioteca y el footer pasan a una sola columna. |
| 600px o menos | El banner se centra y la biblioteca muestra 2 carátulas por fila. |
| 450px o menos | Los carruseles se estrechan al 80 % del ancho. |
| 1921px o más | Las carátulas aumentan de tamaño para pantallas 2K y 4K. |
