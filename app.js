const burgerContainer= document.getElementById("burgerContainer")
const nav= document.getElementById("nav-ul-mobile") 

function toggle(){
    let navStyle=window.getComputedStyle(nav).getPropertyValue("display")
if (navStyle==="flex") {
    burgerContainer.addEventListener("click", function (){nav.style.display="none"})
} else {
    burgerContainer.addEventListener("click", function (){nav.style.display="flex"})
}}