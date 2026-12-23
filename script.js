// Food Images

let images = [
    "images/pizza.jpg",
    "images/burger.jpg",
    "images/cake.jpg",
    "images/pasta.jpg",
    "images/momos.jpg"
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

setInterval(nextImage, 3000);