
/* =========================================
   1. ENABLE JAVASCRIPT STYLES
========================================= */

document.documentElement.classList.add("js-enabled");


/* =========================================
   2. MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

function closeMenu() {
    navLinks.classList.remove("open");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
}

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

});


// Close menu when a navigation link is clicked

const navigationItems = navLinks.querySelectorAll("a");

navigationItems.forEach((link) => {

    link.addEventListener("click", () => {
        closeMenu();
    });

});


// Close menu using Escape key

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
        closeMenu();
        menuToggle.focus();
    }

});


// Close mobile menu if screen becomes larger

window.addEventListener("resize", () => {

    if (window.innerWidth > 650) {
        closeMenu();
    }

});


/* =========================================
   3. SCROLL REVEAL ANIMATIONS
========================================= */

const revealElements = document.querySelectorAll(".reveal");

const observerOptions = {
    threshold: 0.12,
    rootMargin: "0px 0px -40px 0px"
};

const revealObserver = new IntersectionObserver((entries, observer) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

        }

    });

}, observerOptions);


// Reveal elements when they enter the screen

revealElements.forEach((element) => {
    revealObserver.observe(element);
});


/* =========================================
   4. AUTOMATIC FOOTER YEAR
========================================= */

const yearElement = document.getElementById("current-year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


/* =========================================
   5. INITIALIZE
========================================= */

console.log("Fajar Noor Portfolio Loaded Successfully!");
