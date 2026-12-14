
// =========================================
// STEVE WALTON - VIDEO PORTFOLIO
// MAIN JAVASCRIPT
// =========================================


// 1. PRELOADER

window.addEventListener("load", () => {

    const preloader = document.getElementById("preloader");

    setTimeout(() => {
        preloader.classList.add("done");
    }, 700);

});


// 2. MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", () => {

    const isOpen = navigation.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", isOpen);

});


// Close menu after clicking a navigation link

document.querySelectorAll(".navigation a").forEach(link => {

    link.addEventListener("click", () => {

        navigation.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// 3. SCROLL PROGRESS BAR

const progress = document.getElementById("progress");

function updateProgress() {

    const scrollTop = window.scrollY;

    const scrollHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const percentage =
        scrollHeight > 0
            ? (scrollTop / scrollHeight) * 100
            : 0;

    progress.style.width = percentage + "%";

}

window.addEventListener("scroll", updateProgress);


// 4. SCROLL REVEAL ANIMATIONS

const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});

revealElements.forEach(element => {

    observer.observe(element);

});


// 5. PORTFOLIO FILTERS

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const filter = button.dataset.filter;

        // Update active filter

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        // Filter projects

        projectCards.forEach(card => {

            const category = card.dataset.category;

            if (filter === "all" || category === filter) {

                card.classList.remove("hidden");

            } else {

                card.classList.add("hidden");

            }

        });

    });

});


// 6. WHATSAPP CONTACT

// Replace this placeholder with your WhatsApp number.
// Use country code 254, without + or spaces.
// Example format: 2547XXXXXXXX

const WHATSAPP_NUMBER = "@steve__walton";

const whatsappLink = document.getElementById("whatsappLink");

const whatsappMessage =
    "Hello Steve Walton! I am interested in your video editing services. I would like to discuss a project.";

whatsappLink.href =
    "https://wa.me/" +
    WHATSAPP_NUMBER +
    "?text=" +
    encodeURIComponent(whatsappMessage);

whatsappLink.target = "_blank";
whatsappLink.rel = "noopener noreferrer";


// 7. AUTOMATIC COPYRIGHT YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();


// 8. HEADER BACKGROUND ON SCROLL

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.style.background = "rgba(9,9,9,0.98)";

    } else {

        header.style.background = "rgba(9,9,9,0.95)";

    }

});


// 9. PREVENT EMPTY WHATSAPP NUMBER

whatsappLink.addEventListener("click", event => {

    if (WHATSAPP_NUMBER.includes("X")) {

        event.preventDefault();

        alert(
            "Please add your correct WhatsApp number in js/script.js first."
        );

    }

});

console.log("STEVE WALTON Video Portfolio Loaded Successfully.");
