/* ======================
   Navbar Toggle (Mobile)
====================== */
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".navbar-nav");

if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
}

/* ======================
   Scroll to Top Button
====================== */
const scrollBtn = document.createElement("button");
scrollBtn.textContent = "↑";
scrollBtn.classList.add("scroll-to-top");
document.body.appendChild(scrollBtn);

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    scrollBtn.style.display = "block";
  } else {
    scrollBtn.style.display = "none";
  }
});

scrollBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ======================
   Product Filters
====================== */
const filterButtons = document.querySelectorAll(".filter-buttons button");
const productCards = document.querySelectorAll(".product-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const category = button.getAttribute("data-category");

    productCards.forEach((card) => {
      if (category === "all" || card.classList.contains(category)) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});

/* ======================
   Auto Scroll Reviews (Home)
====================== */
const reviewContainer = document.querySelector(".review-container");
if (reviewContainer) {
  let scrollAmount = 0;
  setInterval(() => {
    scrollAmount += 260;
    if (scrollAmount >= reviewContainer.scrollWidth) {
      scrollAmount = 0;
    }
    reviewContainer.scrollTo({ left: scrollAmount, behavior: "smooth" });
  }, 3000);
}

/* ======================
   Contact Form Validation
====================== */
const contactForm = document.querySelector(".contact-form form");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    const name = contactForm.querySelector("input[name='name']");
    const email = contactForm.querySelector("input[name='email']");
    const subject = contactForm.querySelector("input[name='subject']");
    const message = contactForm.querySelector("textarea[name='message']");

    if (
      !name.value.trim() ||
      !email.value.trim() ||
      !subject.value.trim() ||
      !message.value.trim()
    ) {
      e.preventDefault();
      alert("Please fill out all fields before submitting.");
    }
  });
}

/* ======================
   Extra: Scroll Animations
====================== */
const faders = document.querySelectorAll(".fade-in");

const appearOptions = {
  threshold: 0.2,
  rootMargin: "0px 0px -50px 0px"
};

const appearOnScroll = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("appear");
    observer.unobserve(entry.target);
  });
}, appearOptions);

faders.forEach((fader) => {
  appearOnScroll.observe(fader);
});
