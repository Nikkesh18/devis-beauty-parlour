
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// Mobile menu open and close

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("open");

    if (navLinks.classList.contains("open")) {
        menuToggle.textContent = "✕";
    } else {
        menuToggle.textContent = "☰";
    }

});

// Close menu after clicking links

navLinks.querySelectorAll("a").forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("open");
        menuToggle.textContent = "☰";

    });

});

// WhatsApp Booking

const phoneNumber = "919787686825";

const message =
    "Hi Devi's Beauty Parlour! I would like to book a beauty appointment.";

const whatsappLink =
    "https://wa.me/" + phoneNumber +
    "?text=" + encodeURIComponent(message);

document.getElementById("whatsappBtn").href = whatsappLink;

// Dynamic Year

document.getElementById("year").textContent =
    new Date().getFullYear();
