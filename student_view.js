let menuBtn = document.querySelector("#menuBtn");
let sideMenu = document.querySelector("#sideMenu");
let overlay = document.querySelector("#overlay");


menuBtn.addEventListener("click",()=>{

    sideMenu.classList.toggle("active");
    overlay.classList.toggle("active");

});


overlay.addEventListener("click",()=>{

    sideMenu.classList.remove("active");
    overlay.classList.remove("active");

});