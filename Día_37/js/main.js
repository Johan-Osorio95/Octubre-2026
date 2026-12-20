const squares = document.getElementById("square");
const iris = document.getElementById("iris");
const eyeball = document.getElementById("eyeball");

document.addEventListener("mousemove", Event => {

    let posicionX = Event.clientX - window.innerWidth / 2;
    let posicionY = Event.clientY - window.innerHeight / 2;

    squares.style.transform = "translate(" + posicionX * 0.01 + "%, " + posicionY * 0.01 + "%)";
    iris.style.transform = "translate(" + posicionX * 0.06 + "%, " + posicionY * 0.06 + "%)";
    eyeball.style.transform = "translate(" + posicionX * 0.08 + "%, " + posicionY * 0.08 + "%)";

    let veinX = (posicionX * 0.06) + 78;
    let veinY = (posicionY * 0.06);

    squares.style.backgroundPosition = veinX + "px " + veinY + "px";
});