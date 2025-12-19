const menuOpenButton = document.querySelector("#menu-open-button");
const menucloseButton = document.querySelector("#menu-close-button");

// toggle mobile menu visibility
menuOpenButton.addEventListener("click",() => {
    document.body.classList.toggle("show-mobile-menu");

})

menucloseButton.addEventListener("click" ,()=> menuOpenButton.click())