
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





