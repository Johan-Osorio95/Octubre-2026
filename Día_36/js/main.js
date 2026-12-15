const buttons = document.querySelectorAll(".nav-button");
const section = document.querySelectorAll("main>section");

buttons.forEach((button, buttonIndex) => {
    button.addEventListener("click", () => {

        const lastActiveButton = document.querySelector(".nav-button.active");
        if(lastActiveButton){
            lastActiveButton.classList.remove("active");
            lastActiveButton.setAttribute("aria-selected", "false");
        }
        
        const lastActiveSection = document.querySelector("main>section.active");
        if(lastActiveSection){
            lastActiveSection.classList.remove("active");
            lastActiveSection.setAttribute("aria-hidden", "true");
        }
        button.classList.add("active");
        button.setAttribute("aria-selected", "true");
        section[buttonIndex].classList.add("active");
        section[buttonIndex].setAttribute("aria-hidden", "false");
    });
});