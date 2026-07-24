let studentBtn = document.querySelector("#student");
let adminBtn = document.querySelector("#admin");

studentBtn.addEventListener("click",()=>{
    window.location.href = "student.html";
})

adminBtn.addEventListener("click",()=>{
    window.location.href = "admin.html";
})