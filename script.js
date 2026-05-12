// ============================
// WAIT FOR PAGE TO LOAD
// ============================
document.addEventListener("DOMContentLoaded", () => {

    // ============================
    // HAMBURGER + NAV TOGGLE
    // ============================
    const hamburger = document.querySelector(".hamburger");
    const nav = document.querySelector("nav");

    hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("active");
        nav.classList.toggle("active");
    });

    // ============================
    // CLOSE MENU WHEN LINK CLICKED
    // ============================
    const navLinks = document.querySelectorAll("nav a");

    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            hamburger.classList.remove("active");
            nav.classList.remove("active");
        });
    });


    // ============================
    // HERO SLIDER (AUTO)
    // ============================
    const slides = document.querySelectorAll(".slide");
    let currentSlide = 0;

    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.style.display = (i === index) ? "block" : "none";
        });
    }

    showSlide(currentSlide);

    setInterval(() => {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }, 4000);


    // ============================
    // MENU TOGGLE (VIEW MENU BUTTON)
    // ============================
    const menuBtn = document.querySelector(".menu-toggle");
    const menuContainer = document.querySelector(".menu-container");

    menuBtn.addEventListener("click", () => {
        menuContainer.classList.toggle("active");

        if (menuContainer.classList.contains("active")) {
            menuContainer.style.display = "block";
            menuBtn.textContent = "Hide Menu";
        } else {
            menuContainer.style.display = "none";
            menuBtn.textContent = "View Menu";
        }
    });


    // ============================
    // SMOOTH SCROLL
    // ============================
    const links = document.querySelectorAll("nav a");

    links.forEach(link => {
        link.addEventListener("click", function(e) {
            e.preventDefault();

            const targetId = this.getAttribute("href");

            // Prevent error for "#" link
            if (targetId === "#") return;

            const target = document.querySelector(targetId);

            if (target) {
                target.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });

});