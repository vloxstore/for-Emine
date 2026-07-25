const navBtn = document.querySelector(".nav-btn");
const navScreen = document.querySelector(".nav-screen");
const body = document.body;

navBtn.addEventListener("click", function() {
    navScreen.classList.toggle("show");
    navBtn.classList.toggle("cross");
    body.classList.toggle("off");
})