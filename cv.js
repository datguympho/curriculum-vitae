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

console.log("Welcome to Mpho's Portfolio!");