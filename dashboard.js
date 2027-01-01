// Select navigation links
let navLinks = document.querySelectorAll(".nav-link");

// Select heading and description
let heading = document.getElementById("heading");
let description = document.getElementById("description");

// Food Gallery navigation messages
let pageMessages = {

    "Home": "Explore our Food Gallery and discover delicious food!",

    "About": "Learn more about our Food Gallery website.",

    "Gallery": "Explore beautiful pictures of delicious food.",

    "Food Menu": "Discover our delicious food menu.",

    "Categories": "Explore different food categories.",

    "Contact": "Get in touch with us for any questions or suggestions.",

    "Settings": "Manage your Food Gallery preferences."

};

// Navigation click event
navLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        let pageName = this.getAttribute("data-page");

        // Update heading
        heading.innerText = "Welcome to " + pageName + "!";

        // Update description
        description.innerText = pageMessages[pageName];

        // Remove active class from all links
        navLinks.forEach(function(item) {
            item.classList.remove("active");
        });

        // Highlight selected navigation
        this.classList.add("active");

        // Close sidebar on mobile
        sidebar.classList.remove("show");

    });

});

// Mobile sidebar toggle
let menuToggle = document.getElementById("menuToggle");

let sidebar = document.getElementById("sidebar");

menuToggle.addEventListener("click", function() {

    sidebar.classList.toggle("show");

});

// Logout button
let logoutBtn = document.getElementById("logoutBtn");

logoutBtn.addEventListener("click", function() {

    let confirmLogout = confirm("Are you sure you want to logout?");

    if (confirmLogout) {

        window.location.href = "login.html";

    }

});