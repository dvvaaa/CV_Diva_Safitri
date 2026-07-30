// =========================================
// CV WEBSITE DIVA SAFITRI
// =========================================

console.log("Website CV Diva Safitri Berhasil Dibuka!");

// =========================================
// TAHUN OTOMATIS DI FOOTER
// =========================================

const footer = document.querySelector("footer p");

if (footer) {
    footer.innerHTML = `© ${new Date().getFullYear()} Diva Safitri | Personal Portfolio`;
}

// =========================================
// ANIMASI MUNCUL SAAT SCROLL
// =========================================

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {
    threshold: 0.2
});

sections.forEach(section => {

    section.classList.add("hidden");

    observer.observe(section);

});

// =========================================
// NAVBAR ACTIVE SAAT SCROLL
// =========================================

const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if (window.scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

// =========================================
// EFEK TOMBOL
// =========================================

const buttons = document.querySelectorAll(".btn");

buttons.forEach(button => {

    button.addEventListener("mouseenter", () => {

        button.style.transition = "0.3s";

        button.style.transform = "translateY(-3px)";

    });

    button.addEventListener("mouseleave", () => {

        button.style.transform = "translateY(0px)";

    });

});

// =========================================
// LOADING
// =========================================

window.addEventListener("load", () => {

    document.body.style.opacity = "1";

});