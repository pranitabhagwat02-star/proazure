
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

// Change Page Content

function changePage(pageName, element) {

    // Get heading element
    let heading = document.getElementById("heading");

    // Get description element
    let description = document.getElementById("description");

    // Change heading
    heading.innerText = "Welcome to " + pageName;

    // Change description
    description.innerText = "You are now viewing the " + pageName + " section.";

    // Remove active class from all links
    let links = document.querySelectorAll(".sidebar nav a");

    links.forEach(function(link) {
        link.classList.remove("active");
    });

    // Add active class to selected link
    element.classList.add("active");
}


// Sidebar Toggle

function toggleSidebar() {

    let sidebar = document.getElementById("sidebar");

    sidebar.classList.toggle("show");

}
