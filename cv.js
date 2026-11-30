const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    if(document.body.classList.contains("light-mode")){
        themeBtn.textContent = "☀️";
    }
    else{
        themeBtn.textContent = "🌙";
    }

});

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    const scrollPosition = window.scrollY;

    const opacity = Math.max(1 - scrollPosition / 300, 0);

    header.style.opacity = opacity;

});

console.log("Welcome to Mpho's Portfolio!");