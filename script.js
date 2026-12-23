
/* =====================================================
   SKYLINE NEXUS CONSTRUCTION & EARTHMOVERS
   MAIN JAVASCRIPT
   ===================================================== */

document.addEventListener("DOMContentLoaded", function () {

  /* =====================================
     1. PAGE LOADER
  ===================================== */

  const pageLoader = document.getElementById("pageLoader");

  window.addEventListener("load", function () {
    setTimeout(function () {
      if (pageLoader) {
        pageLoader.classList.add("hidden");
      }
    }, 500);
  });

  // Fallback in case the load event has already fired
  setTimeout(function () {
    if (pageLoader) {
      pageLoader.classList.add("hidden");
    }
  }, 2500);


  /* =====================================
     2. MOBILE NAVIGATION
  ===================================== */

  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  const navLinks = document.querySelectorAll(".nav-link");

  function closeMenu() {
    if (mainNav) {
      mainNav.classList.remove("open");
    }

    document.body.classList.remove("menu-open");

    if (menuToggle) {
      menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
      menuToggle.setAttribute("aria-label", "Open navigation");
    }
  }

  if (menuToggle && mainNav) {

    menuToggle.addEventListener("click", function () {

      const isOpen = mainNav.classList.toggle("open");

      document.body.classList.toggle("menu-open", isOpen);

      menuToggle.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';

      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
      );

    });

    navLinks.forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", function (event) {
      const clickedInsideNav = mainNav.contains(event.target);
      const clickedToggle = menuToggle.contains(event.target);

      if (!clickedInsideNav && !clickedToggle) {
        closeMenu();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeMenu();
      }
    });

  }


  /* =====================================
     3. STICKY HEADER
  ===================================== */

  const siteHeader = document.getElementById("siteHeader");

  function updateHeader() {
    if (siteHeader) {
      siteHeader.classList.toggle(
        "scrolled",
        window.scrollY > 50
      );
    }
  }

  window.addEventListener("scroll", updateHeader, {
    passive: true
  });

  updateHeader();


  /* =====================================
     4. BACK TO TOP
  ===================================== */

  const backToTop = document.getElementById("backToTop");

  function updateBackToTop() {
    if (backToTop) {
      backToTop.classList.toggle(
        "show",
        window.scrollY > 400
      );
    }
  }

  window.addEventListener("scroll", updateBackToTop, {
    passive: true
  });

  if (backToTop) {
    backToTop.addEventListener("click", function () {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }

  updateBackToTop();


  /* =====================================
     5. SCROLL REVEAL ANIMATION
  ===================================== */

  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
      function (entries, observer) {

        entries.forEach(function (entry) {

          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }

        });

      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -30px 0px"
      }
    );

    revealElements.forEach(function (element) {
      revealObserver.observe(element);
    });

  } else {

    revealElements.forEach(function (element) {
      element.classList.add("visible");
    });

  }


  /* =====================================
     6. ACTIVE NAVIGATION
  ===================================== */

  const sections = document.querySelectorAll(
    "main section[id]"
  );

  if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(
      function (entries) {

        entries.forEach(function (entry) {

          if (entry.isIntersecting) {

            const currentId = entry.target.getAttribute("id");

            navLinks.forEach(function (link) {

              const target = link.getAttribute("href");

              link.classList.toggle(
                "active",
                target === "#" + currentId
              );

            });

          }

        });

      },
      {
        rootMargin: "-25% 0px -65% 0px"
      }
    );

    sections.forEach(function (section) {
      sectionObserver.observe(section);
    });

  }


  /* =====================================
     7. THANK YOU POPUP
  ===================================== */

  const thankYouPopup = document.getElementById("thankYouPopup");
  const closeThankYou = document.getElementById("closeThankYou");
  const thankYouOk = document.getElementById("thankYouOk");

  function showThankYou() {

    if (!thankYouPopup) return;

    thankYouPopup.classList.add("show");
    thankYouPopup.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

  }

  function hideThankYou() {

    if (!thankYouPopup) return;

    thankYouPopup.classList.remove("show");
    thankYouPopup.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

  }

  if (closeThankYou) {
    closeThankYou.addEventListener("click", hideThankYou);
  }

  if (thankYouOk) {
    thankYouOk.addEventListener("click", hideThankYou);
  }

  if (thankYouPopup) {

    thankYouPopup.addEventListener("click", function (event) {

      if (event.target === thankYouPopup) {
        hideThankYou();
      }

    });

  }

  document.addEventListener("keydown", function (event) {

    if (
      event.key === "Escape" &&
      thankYouPopup &&
      thankYouPopup.classList.contains("show")
    ) {
      hideThankYou();
    }

  });


  /* =====================================
     8. AJAX FORM SUBMISSION
     FORMspree integration
  ===================================== */

  const forms = document.querySelectorAll(
    "#quoteForm, #contactForm"
  );

  forms.forEach(function (form) {

    form.addEventListener("submit", async function (event) {

      event.preventDefault();

      const submitButton = form.querySelector(
        'button[type="submit"]'
      );

      if (!submitButton) return;

      if (submitButton.disabled) return;

      const originalHTML = submitButton.innerHTML;

      submitButton.disabled = true;

      submitButton.innerHTML =
        '<i class="fa-solid fa-spinner fa-spin"></i> SENDING...';

      try {

        const formData = new FormData(form);

        const response = await fetch(form.action, {

          method: "POST",

          body: formData,

          headers: {
            "Accept": "application/json"
          }

        });

        if (response.ok) {

          form.reset();

          showThankYou();

        } else {

          let errorMessage = "Unable to submit your enquiry. Please try again.";

          try {

            const result = await response.json();

            if (result.errors && result.errors.length) {
              errorMessage = result.errors
                .map(function (error) {
                  return error.message;
                })
                .join("\n");
            }

          } catch (error) {
            // Keep the default error message
          }

          alert(errorMessage);

        }

      } catch (error) {

        console.error("Form submission error:", error);

        alert(
          "Network error. Please check your internet connection and try again."
        );

      } finally {

        submitButton.disabled = false;
        submitButton.innerHTML = originalHTML;

      }

    });

  });


  /* =====================================
     9. CURRENT YEAR
  ===================================== */

  const currentYear = document.getElementById("currentYear");

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }


  /* =====================================
     10. SMOOTH ANCHOR NAVIGATION
  ===================================== */

  document.querySelectorAll('a[href^="#"]').forEach(function (link) {

    link.addEventListener("click", function (event) {

      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const targetElement = document.querySelector(targetId);

      if (targetElement) {

        event.preventDefault();

        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });

      }

    });

  });


  /* =====================================
     11. IMAGE ERROR HANDLING
  ===================================== */

  document.querySelectorAll("img").forEach(function (image) {

    image.addEventListener("error", function () {

      console.warn(
        "Image could not be loaded:",
        image.getAttribute("src")
      );

    });

  });


  console.log(
    "Skyline Nexus Construction & Earthmovers website loaded successfully."
  );

});
