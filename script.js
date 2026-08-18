/* =========================================
    XIV COLLECTIONS - MORE BUTTON
========================================= */

const moreBtn = document.getElementById("moreBtn");
const moreText = document.getElementById("moreText");
const moreArrow = document.getElementById("moreArrow");

const extraProducts = document.querySelectorAll(".extra-product");

let productsOpen = false;


moreBtn.addEventListener("click", () => {

    productsOpen = !productsOpen;


    if (productsOpen) {

        extraProducts.forEach((product) => {
            product.classList.add("show");
        });

        moreText.textContent = "Less";

        moreBtn.classList.add("active");

    } else {

        extraProducts.forEach((product) => {
            product.classList.remove("show");
        });

        moreText.textContent = "More";

        moreBtn.classList.remove("active");

    }

});



// ===================================

//    Carousel SEction script 

// ==================================


 const carousel = document.querySelector(".products-carousel");
    const nextBtn = document.querySelector(".next-btn");
    const prevBtn = document.querySelector(".prev-btn");

    nextBtn.addEventListener("click", () => {
        carousel.scrollBy({
            left: carousel.clientWidth,
            behavior: "smooth"
        });
    });

    prevBtn.addEventListener("click", () => {
        carousel.scrollBy({
            left: -carousel.clientWidth,
            behavior: "smooth"
        });
    });


    