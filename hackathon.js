const signInBtnLink = document.querySelector(".signInBtn-Link");
const signUpBtnLink = document.querySelector(".signUpBtn-Link");
const wrapper = document.querySelector(".wrapper");
let btn = document.querySelector("button");

signUpBtnLink.addEventListener("click", ()=>{
    wrapper.classList.add("active");
})

