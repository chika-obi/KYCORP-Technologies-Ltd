document.addEventListener("DOMContentLoaded", () => {

  // =======================
  // HERO ANIMATION
  // =======================
  const heroTitle = document.querySelector(".hero-title");
  const heroSubtitle = document.querySelector(".hero-subtitle");

  setTimeout(() => {
    heroTitle.style.transition = "all 1s ease";
    heroTitle.style.opacity = 1;
    heroTitle.style.transform = "translateY(0)";
  }, 200);

  setTimeout(() => {
    heroSubtitle.style.transition = "all 1s ease";
    heroSubtitle.style.opacity = 1;
    heroSubtitle.style.transform = "translateY(0)";
  }, 600);

  // =======================
  // COUNTER ANIMATION
  // =======================
  const counters = document.querySelectorAll(".counter");

  counters.forEach(counter => {
    const updateCount = () => {
      const target = +counter.getAttribute("data-target");
      const count = +counter.innerText;
      const increment = Math.ceil(target / 100);

      if (count < target) {
        counter.innerText = count + increment;
        setTimeout(updateCount, 20);
      } else {
        counter.innerText = target;
      }
    };
    updateCount();
  });

  // =======================
  // TESTIMONIAL SLIDER
  // =======================
  const testimonials = document.querySelectorAll(".testimonial");
  let currentTestimonial = 0;

  setInterval(() => {
    testimonials[currentTestimonial].classList.remove("active");
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    testimonials[currentTestimonial].classList.add("active");
  }, 5000);

  // =======================
  // SMOOTH SCROLL NAVIGATION
  // =======================
  const links = document.querySelectorAll('nav a[href^="#"], .sticky-contact');

  links.forEach(link => {
    link.addEventListener("click", function(e) {
      e.preventDefault();
      const targetEl = document.querySelector(this.getAttribute("href"));
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // =======================
  // PORTFOLIO LIGHTBOX
  // =======================
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const caption = document.getElementById("caption");
  const closeBtn = document.querySelector(".close");
  const portfolioImages = document.querySelectorAll(".portfolio-img");

  portfolioImages.forEach(img => {
    img.addEventListener("click", () => {
      lightbox.style.display = "block";
      lightboxImg.src = img.src;
      caption.innerText = img.alt;
    });
  });

  closeBtn.addEventListener("click", () => {
    lightbox.style.display = "none";
  });

  // Close lightbox on outside click
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      lightbox.style.display = "none";
    }
  });

  // =======================
  // OPTIONAL: STICKY CONTACT HOVER EFFECT
  // =======================
  const stickyBtn = document.querySelector(".sticky-contact");
  stickyBtn.addEventListener("mouseenter", () => {
    stickyBtn.style.transform = "translateY(-5px)";
    stickyBtn.style.boxShadow = "0 14px 35px rgba(0,0,0,0.15)";
  });
  stickyBtn.addEventListener("mouseleave", () => {
    stickyBtn.style.transform = "translateY(0)";
    stickyBtn.style.boxShadow = "0 8px 20px rgba(0,0,0,0.1)";
  });

});
