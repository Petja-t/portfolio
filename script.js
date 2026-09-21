//Menu
function toggleMenu() {
  const menu = document.querySelector(".menu-links");
  const icon = document.querySelector(".hamburger-icon");
  menu.classList.toggle("open");
  icon.classList.toggle("open");
}

//Modals
const modal = document.getElementById("modal");
const modal2 = document.getElementById("modal2");
const modal3 = document.getElementById("modal3");
const openModalBtn = document.getElementById("openModalBtn");
const closeModalBtn = document.getElementById("closeModalBtn");
const openModalBtn2 = document.getElementById("openModalBtn2");
const closeModalBtn2 = document.getElementById("closeModalBtn2");
const openModalBtn3 = document.getElementById("openModalBtn3");
const closeModalBtn3 = document.getElementById("closeModalBtn3");

//Ensure modal is hidden on page load
modal.style.display = "none";
modal2.style.display = "none";
modal3.style.display = "none";

//Modal 1
openModalBtn.addEventListener("click", () => {
    modal.style.display = "flex";
});
closeModalBtn.addEventListener("click", () => {
    modal.style.display = "none";
});

//Modal 2
openModalBtn2.addEventListener("click", () => {
    modal2.style.display = "flex";
});
closeModalBtn2.addEventListener("click", () => {
    modal2.style.display = "none";
});

//Modal 3
openModalBtn3.addEventListener("click", () => {
    modal3.style.display = "flex";
});
closeModalBtn3.addEventListener("click", () => {
    modal3.style.display = "none";
});


//Close modals when clicking outside of the modal content
window.addEventListener("click", (event) => {
    if (event.target === modal) {
        modal.style.display = "none";
    }
    if (event.target === modal2) {
        modal2.style.display = "none";
    }
    if (event.target === modal3) {
        modal3.style.display = "none";
    }
});

//Project 3 image slider

const sliderImages = [
    "./assets/project-3-1.png",
    "./assets/project-3-2.png",
    "./assets/project-3-3.png",
    "./assets/project-3-4.png",
    "./assets/project-3-5.png",
    "./assets/project-3-6.png",
    "./assets/project-3-7.png",
    "./assets/project-3-8.png",
    "./assets/project-3-9.png",
    "./assets/project-3-10.png",
];

let currentImageIndex = 0;

const sliderImage = document.getElementById("sliderImage");

const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

function updateSliderImage() {
    sliderImage.src = sliderImages[currentImageIndex];
}

nextBtn.addEventListener("click", () => {
    currentImageIndex++;

    if (currentImageIndex >= sliderImages.length) {
        currentImageIndex = 0;
    }

    updateSliderImage();
});

prevBtn.addEventListener("click", () => {
    currentImageIndex--;

    if (currentImageIndex < 0) {
        currentImageIndex = sliderImages.length - 1;
    }

    updateSliderImage();
});