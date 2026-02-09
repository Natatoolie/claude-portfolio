/* ============================================
   natdevs Portfolio — script.js
   ============================================
   Handles:
   1. Scroll-based animations (IntersectionObserver)
   2. Navbar scroll behavior & active link tracking
   3. Mobile hamburger menu toggle
   4. Contact form validation
   5. Back-to-top button
   6. Smooth scroll for anchor links
   ============================================ */

// Wait for DOM to be fully loaded
document.addEventListener("DOMContentLoaded", () => {
  initScrollAnimations();
  initNavbar();
  initMobileMenu();
  initContactForm();
  initBackToTop();
  initSmoothScroll();
});

/* ---- 1. Scroll-Based Animations ----
   Uses IntersectionObserver to add a "visible" class
   when elements enter the viewport, triggering CSS
   transitions defined in style.css.
   ---------------------------------------- */
function initScrollAnimations() {
  const elements = document.querySelectorAll(".animate-on-scroll");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    }
  );

  elements.forEach((el) => observer.observe(el));
}

/* ---- 2. Navbar Behavior ----
   - Adds "scrolled" class on scroll for background change
   - Highlights the active section link based on scroll position
   ---------------------------------------- */
function initNavbar() {
  const navbar = document.getElementById("navbar");
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".navbar__links a:not(.btn)");

  function onScroll() {
    // Toggle scrolled state
    navbar.classList.toggle("scrolled", window.scrollY > 50);

    // Determine which section is currently in view
    let currentSection = "";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 100;
      const sectionHeight = section.offsetHeight;
      if (
        window.scrollY >= sectionTop &&
        window.scrollY < sectionTop + sectionHeight
      ) {
        currentSection = section.getAttribute("id");
      }
    });

    // Update active link
    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${currentSection}`) {
        link.classList.add("active");
      }
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll(); // Run once on load
}

/* ---- 3. Mobile Hamburger Menu ----
   Toggles the nav links panel and hamburger animation.
   Closes the menu when a link is clicked.
   ---------------------------------------- */
function initMobileMenu() {
  const toggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

  toggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    toggle.classList.toggle("active");
    toggle.setAttribute("aria-expanded", isOpen);

    // Prevent body scroll when menu is open
    document.body.style.overflow = isOpen ? "hidden" : "";
  });

  // Close menu when a nav link is clicked
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      toggle.classList.remove("active");
      toggle.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    });
  });
}

/* ---- 4. Contact Form Validation ----
   Client-side validation with error messages.
   Simulates submission with a loading state.
   ---------------------------------------- */
function initContactForm() {
  const form = document.getElementById("contactForm");
  const submitBtn = document.getElementById("submitBtn");
  const formSuccess = document.getElementById("formSuccess");

  const fields = {
    name: {
      el: document.getElementById("name"),
      error: document.getElementById("nameError"),
      validate(value) {
        if (!value.trim()) return "Please enter your name.";
        if (value.trim().length < 2)
          return "Name must be at least 2 characters.";
        return "";
      },
    },
    email: {
      el: document.getElementById("email"),
      error: document.getElementById("emailError"),
      validate(value) {
        if (!value.trim()) return "Please enter your email.";
        // Simple but effective email regex
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) return "Please enter a valid email address.";
        return "";
      },
    },
    message: {
      el: document.getElementById("message"),
      error: document.getElementById("messageError"),
      validate(value) {
        if (!value.trim()) return "Please enter a message.";
        if (value.trim().length < 10)
          return "Message must be at least 10 characters.";
        return "";
      },
    },
  };

  // Real-time validation on blur
  Object.values(fields).forEach((field) => {
    field.el.addEventListener("blur", () => {
      const errorMsg = field.validate(field.el.value);
      field.error.textContent = errorMsg;
      field.el.classList.toggle("error", !!errorMsg);
    });

    // Clear error on input
    field.el.addEventListener("input", () => {
      if (field.el.classList.contains("error")) {
        const errorMsg = field.validate(field.el.value);
        field.error.textContent = errorMsg;
        if (!errorMsg) field.el.classList.remove("error");
      }
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Validate all fields
    let isValid = true;
    Object.values(fields).forEach((field) => {
      const errorMsg = field.validate(field.el.value);
      field.error.textContent = errorMsg;
      field.el.classList.toggle("error", !!errorMsg);
      if (errorMsg) isValid = false;
    });

    if (!isValid) return;

    // Simulate form submission with loading state
    submitBtn.classList.add("loading");
    submitBtn.disabled = true;

    setTimeout(() => {
      submitBtn.classList.remove("loading");
      submitBtn.disabled = false;

      // Show success message
      formSuccess.classList.add("show");

      // Reset form
      form.reset();

      // Hide success message after 5 seconds
      setTimeout(() => {
        formSuccess.classList.remove("show");
      }, 5000);
    }, 1500);
  });
}

/* ---- 5. Back To Top Button ----
   Shows the button after scrolling 500px down.
   Scrolls to top on click.
   ---------------------------------------- */
function initBackToTop() {
  const btn = document.getElementById("backToTop");

  window.addEventListener(
    "scroll",
    () => {
      btn.classList.toggle("visible", window.scrollY > 500);
    },
    { passive: true }
  );

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ---- 6. Smooth Scroll for Anchor Links ----
   Handles all hash links (#) for smooth navigation
   with proper offset for the fixed navbar.
   ---------------------------------------- */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const targetId = link.getAttribute("href");
      if (targetId === "#") return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
}
