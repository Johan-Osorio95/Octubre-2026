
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


document.querySelectorAll(".numeros").forEach((button) => {
    button.addEventListener("click", () => {
        const numeros2 = document.querySelectorAll("div");
        numeros2.forEach((numero) => {
            const randomNum = Math.floor(Math.random() * 100) + 1;
            numero.textContent = randomNum;
        });
    });
}); 



    