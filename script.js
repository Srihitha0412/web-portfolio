// Mobile Menu Toggle
const menuIcon = document.querySelector(".menu-icon");
const mobileNav = document.querySelector(".mobile-nav");

menuIcon.addEventListener("click", () => {
    mobileNav.style.display =
        mobileNav.style.display === "flex" ? "none" : "flex";
});

// Scroll Reveal Animation
function reveal() {
    let reveals = document.querySelectorAll(".reveal");

    for (let i = 0; i < reveals.length; i++) {
        let windowHeight = window.innerHeight;
        let elementTop = reveals[i].getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
            reveals[i].classList.add("active");
        }
    }
}

window.addEventListener("scroll", reveal);
reveal();
// ---------------------- Success Popup ----------------------
const form = document.querySelector("form");
const successPopup = document.getElementById("successPopup");

form.addEventListener("submit", function (e) {
    e.preventDefault(); // prevent page reload

    // Show popup
    successPopup.style.display = "flex";

    // Hide after 3 seconds
    setTimeout(() => {
        successPopup.style.display = "none";
    }, 3000);

    // Optional: Clear form fields
    form.reset();
});
