
// Food Images

let images = [
    "images/pizza.jpg",
    "images/burger.jpg",
    "images/cake.jpg",
    "images/pasta.jpg",
    "images/momos.jpg",
    "images/icecream.jpg",
    "images/sandwich.jpg",
    "images/cofee.jpg",
    "images/biryani.jpg",
    "images/french_fries.jpg",
    "images/garlic_bread.jpg",
    "images/nachos.jpg",
    "images/panipuri.jpg",
    "images/waffles.jpg",
];

// Current Image Position

let currentIndex = 0;

// Display Image

function showImage() {

    document.getElementById("slider-image").src = images[currentIndex];

}

// Next Image

function nextImage() {

    currentIndex++;

    if (currentIndex >= images.length) {
        currentIndex = 0;
    }

    showImage();

}

// Previous Image

function previousImage() {

    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    }

    showImage();

}

// Automatic Image Slider

showImage();

setInterval(nextImage, 3000);

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}
