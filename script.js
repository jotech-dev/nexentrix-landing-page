
/* =====================================
   NEXENTRIX GROUP LTD
   JAVASCRIPT FUNCTIONALITY
===================================== */


/* 1. MOBILE NAVIGATION */

const menuToggle = document.getElementById("menu-toggle");

const navLinks = document.getElementById("nav-links");


function closeMenu() {
    navLinks.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.setAttribute(
        "aria-label",
        "Open navigation menu"
    );
}


function openMenu() {
    navLinks.classList.add("active");

    menuToggle.setAttribute("aria-expanded", "true");

    menuToggle.setAttribute(
        "aria-label",
        "Close navigation menu"
    );
}


menuToggle.addEventListener("click", function () {

    const isOpen = navLinks.classList.contains("active");

    if (isOpen) {
        closeMenu();
    } else {
        openMenu();
    }

});


/* 2. CLOSE MENU AFTER CLICKING A LINK */

const navigationItems = navLinks.querySelectorAll("a");

navigationItems.forEach(function (link) {

    link.addEventListener("click", function () {
        closeMenu();
    });

});


/* 3. CLOSE MENU WHEN CLICKING OUTSIDE */

document.addEventListener("click", function (event) {

    const clickedInsideMenu = navLinks.contains(event.target);

    const clickedToggle = menuToggle.contains(event.target);

    if (!clickedInsideMenu && !clickedToggle) {
        closeMenu();
    }

});


/* 4. CLOSE MENU WITH ESCAPE KEY */

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
        closeMenu();
    }

});


/* 5. AUTOMATIC COPYRIGHT YEAR */

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


/* =====================================
   END OF SCRIPT
===================================== */
