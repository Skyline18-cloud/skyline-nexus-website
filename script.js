/*=====================================
 SKYLINE NEXUS CONSTRUCTION V4
======================================*/

const loader = document.getElementById("loader");

window.addEventListener("load", () => {
    if (loader) {
        setTimeout(() => {
            loader.style.opacity = "0";
            loader.style.visibility = "hidden";
            loader.style.display = "none";
        }, 800);
    }
});

/*=========================
Mobile Menu
=========================*/

const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector("nav");

if (menuBtn) {
    menuBtn.addEventListener("click", () => {
        nav.classList.toggle("active");
    });
}

document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("active");
    });
});

/*=========================
Counter Animation
=========================*/

const counters = document.querySelectorAll(".counter");

const runCounter = () => {

    counters.forEach(counter => {

        const target = +counter.dataset.target;

        let count = 0;

        const speed = target / 120;

        const update = () => {

            count += speed;

            if (count < target) {

                counter.innerText = Math.floor(count);

                requestAnimationFrame(update);

            } else {

                counter.innerText = target + "+";

            }

        };

        update();

    });

};

const stats = document.querySelector(".stats");

let counterStarted = false;

window.addEventListener("scroll", () => {

    if (!stats) return;

    const top = stats.getBoundingClientRect().top;

    if (top < window.innerHeight - 120 && !counterStarted) {

        counterStarted = true;

        runCounter();

    }

});

/*=========================
Reveal Animation
=========================*/

const reveals = document.querySelectorAll(
    ".section,.service-card,.why-box,.project-card,.testimonial-card,.faq-item"
);

function reveal() {

    reveals.forEach(item => {

        const top = item.getBoundingClientRect().top;

        if (top < window.innerHeight - 100) {

            item.classList.add("active");

        }

    });

}

reveals.forEach(item => item.classList.add("reveal"));

window.addEventListener("scroll", reveal);

window.addEventListener("load", reveal);

/*=========================
Back To Top
=========================*/

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (!topBtn) return;

    if (window.scrollY > 400) {
        topBtn.style.display = "flex";
    } else {
        topBtn.style.display = "none";
    }

});
if (topBtn) {

    topBtn.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}

/*=========================
Sticky Header
=========================*/

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.style.boxShadow = "0 10px 25px rgba(0,0,0,.15)";

    } else {

        header.style.boxShadow = "0 2px 15px rgba(0,0,0,.08)";

    }

});

/*=========================
Thank You Popup
=========================*/

const popup = document.getElementById("thankYouPopup");
const closePopup = document.getElementById("closePopup");

function showPopup() {

    popup.style.display = "flex";

}

function hidePopup() {

    popup.style.display = "none";

}

if (popup && closePopup) {

    closePopup.addEventListener("click", hidePopup);

    window.addEventListener("click", e => {

        if (e.target === popup) {

            hidePopup();

        }

    });

}

/*=========================
AJAX Formspree
=========================*/

async function submitForm(form) {

    const formData = new FormData(form);

    try {

        const response = await fetch(
            "https://formspree.io/f/mgojzbda",
            {
                method: "POST",
                body: formData,
                headers: {
                    "Accept": "application/json"
                }
            }
        );

        if (response.ok) {

            form.reset();

            showPopup();

        } else {

            alert("Unable to submit. Please try again.");

        }

    } catch (error) {

        alert("Network error. Please try again.");

    }

}

const quoteForm = document.getElementById("quoteForm");

if (quoteForm) {

    quoteForm.addEventListener("submit", function (e) {

        e.preventDefault();

        submitForm(this);

    });

}

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (e) {

        e.preventDefault();

        submitForm(this);

    });

}

/*=========================
Smooth Active Navigation
=========================*/

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if (pageYOffset >= sectionTop) {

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

console.log("Skyline Nexus Construction V4 Loaded Successfully");
