let loginBtn = document.querySelector("btn");
let adminId = document.querySelector("#adminId");
let adminpass = document.querySelector("#adminPassword");
let error = document.querySelector("#error")

loginBtn.addEventListener("click",(event)=>{
    event.preventDefault();

    if(adminId.value==="" || adminpass.value===""){
        error.style.color = "red";
        error.innerText ="please fill all credentials";
    }
    else{
        error.innerText="";
        alert("login Successfull!");
    }
})