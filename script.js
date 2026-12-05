/* =====================================
   NEXORA DIGITAL STUDIO
   WEBSITE INTERACTIONS
===================================== */

"use strict";

const businessEmail = "digitalstudionexora95@gmail.com";

// ELEMENTS
const navbar = document.getElementById("navbar");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navigationItems = document.querySelectorAll(".nav-links a");

// MOBILE NAVIGATION
function closeMenu() {
    if (!menuToggle || !navLinks) return;

    navLinks.classList.remove("show");
    menuToggle.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
}

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("show");

        menuToggle.classList.toggle("open", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navigationItems.forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") closeMenu();
    });

    document.addEventListener("click", event => {
        const clickedInsideMenu =
            navLinks.contains(event.target) ||
            menuToggle.contains(event.target);

        if (!clickedInsideMenu) closeMenu();
    });
}

// NAVBAR SCROLL EFFECT
if (navbar) {
    const updateNavbar = () => {
        navbar.classList.toggle("scrolled", window.scrollY > 40);
    };

    updateNavbar();
    window.addEventListener("scroll", updateNavbar, {
        passive: true
    });
}

// CURRENT YEAR
const yearElement = document.getElementById("currentYear");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// SCROLL REVEAL
const revealElements = document.querySelectorAll(
    ".section-heading, .service-card, .work-card, " +
    ".about-visual, .about-content, .process-item, " +
    ".contact-content, .contact-form"
);

const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if ("IntersectionObserver" in window && !reduceMotion) {
    revealElements.forEach(element => {
        element.classList.add("reveal");
    });

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12 }
    );

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });
}

// ACTIVE NAVIGATION LINK
const pageSections = document.querySelectorAll(
    "main section[id], header[id]"
);

if ("IntersectionObserver" in window) {
    const activeObserver = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;

                navigationItems.forEach(link => {
                    const isActive =
                        link.getAttribute("href") ===
                        "#" + entry.target.id;

                    link.classList.toggle("active", isActive);
                });
            });
        },
        { rootMargin: "-30% 0px -60% 0px" }
    );

    pageSections.forEach(section => {
        activeObserver.observe(section);
    });
}

// CONTACT FORM
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm) {
    contactForm.addEventListener("submit", event => {
        event.preventDefault();

        if (!contactForm.reportValidity()) return;

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const service = document.getElementById("service").value;
        const message = document.getElementById("message").value.trim();

        if (!name || !email || !service || !message) {
            if (formStatus) {
                formStatus.textContent =
                    "Please complete all fields.";
            }
            return;
        }

        const subject = encodeURIComponent(
            "New Project Inquiry - " + service
        );

        const body = encodeURIComponent(
            "Hello NEXORA Digital Studio,\n\n" +
            "Name: " + name + "\n" +
            "Email: " + email + "\n" +
            "Service: " + service + "\n\n" +
            "Project Details:\n" + message + "\n\n" +
            "Sent through the NEXORA website."
        );

        const mailtoLink =
            `mailto:${businessEmail}?subject=${subject}&body=${body}`;

        if (formStatus) {
            formStatus.textContent =
                "Your email application should open now. " +
                "Please review and send your message.";
        }

        window.location.href = mailtoLink;
    });
}

// WEBSITE READY
console.log("NEXORA Digital Studio website loaded successfully.");