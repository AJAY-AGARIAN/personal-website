// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Enhanced navbar scroll effect
window.addEventListener("scroll", function () {
  const navbar = document.querySelector("nav");
  if (window.scrollY > 50) {
    navbar.classList.add("shadow-2xl");
    navbar.style.background = "rgba(255, 255, 255, 0.95)";
  } else {
    navbar.classList.remove("shadow-2xl");
    navbar.style.background = "rgba(255, 255, 255, 0.9)";
  }
});

// Intersection Observer for animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver(function (entries) {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Observe cards and animate them
document.querySelectorAll(".card-hover").forEach((item, index) => {
  item.style.opacity = "0";
  item.style.transform = "translateY(30px)";
  item.style.transition = `opacity 0.8s ease ${
    index * 0.1
  }s, transform 0.8s ease ${index * 0.1}s`;
  observer.observe(item);
});

// Mobile menu functionality
const mobileMenuButton =
  document.querySelector(".md\\:hidden button") ||
  document.querySelector(".md\\:hidden") ||
  document.querySelector("nav button.md\\:hidden") ||
  document.querySelector("nav button");
// create mobile menu (same markup as original)
const mobileMenu = document.createElement("div");
mobileMenu.className =
  "md:hidden glass-effect px-6 py-4 space-y-3 hidden absolute top-full left-0 right-0 border-t border-white/20";
mobileMenu.innerHTML = `
            <a href="#about" class="block py-3 text-gray-700 hover:text-primary font-medium transition-colors">About</a>
            <a href="#experience" class="block py-3 text-gray-700 hover:text-primary font-medium transition-colors">Experience</a>
            <a href="#projects" class="block py-3 text-gray-700 hover:text-primary font-medium transition-colors">Projects</a>
            <a href="#contact" class="block py-3 text-gray-700 hover:text-primary font-medium transition-colors">Contact</a>
        `;

// Append mobile menu under nav if button exists
if (mobileMenuButton && mobileMenuButton.parentNode) {
  mobileMenuButton.parentNode.parentNode.appendChild(mobileMenu);
  mobileMenuButton.addEventListener("click", function () {
    mobileMenu.classList.toggle("hidden");
  });
}

// Form submission handler (first form on page)
const contactForm = document.querySelector("form");
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const button = this.querySelector('button[type="submit"]');
    const originalText = button ? button.innerHTML : "";
    if (button) {
      button.innerHTML =
        '<i class="fas fa-spinner fa-spin mr-3"></i>Sending...';
      button.disabled = true;
    }

    setTimeout(() => {
      if (button) {
        button.innerHTML = '<i class="fas fa-check mr-3"></i>Message Sent!';
        setTimeout(() => {
          if (button) {
            button.innerHTML = originalText;
            button.disabled = false;
          }
          try {
            this.reset();
          } catch (err) {
            /* noop */
          }
        }, 2000);
      }
    }, 1500);
  });
}

// Button interactions
document.querySelectorAll("button").forEach((button) => {
  button.addEventListener("click", function (e) {
    if (this.textContent.includes("Download Resume")) {
      // Create a ripple effect
      const ripple = document.createElement("span");
      ripple.className =
        "absolute inset-0 bg-white/30 rounded-2xl animate-ping";
      this.style.position = "relative";
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);

      setTimeout(() => {
        alert("Resume download would start here. This is a demo portfolio.");
      }, 300);
    } else if (
      this.textContent.includes("View My Work") ||
      this.textContent.includes("View Projects")
    ) {
      document
        .querySelector("#projects")
        .scrollIntoView({ behavior: "smooth" });
    }
  });
});

// Add parallax effect to hero section
window.addEventListener("scroll", function () {
  const scrolled = window.pageYOffset;
  const heroSection = document.querySelector(".hero-gradient");
  if (heroSection) {
    heroSection.style.transform = `translateY(${scrolled * 0.5}px)`;
  }
});

// Add typing effect to hero title (simplified)
const heroTitle = document.querySelector("h1");
if (heroTitle) {
  heroTitle.addEventListener("mouseenter", function () {
    this.style.textShadow = "0 0 20px rgba(255,255,255,0.5)";
  });
  heroTitle.addEventListener("mouseleave", function () {
    this.style.textShadow = "none";
  });
}
