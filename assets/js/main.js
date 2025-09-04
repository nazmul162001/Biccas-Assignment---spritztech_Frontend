// ==========================================================================
// Main JavaScript - Biccas Landing Page
// ==========================================================================

class BiccasApp {
  constructor() {
    this.init();
  }

  init() {
    this.setupMobileMenu();
    this.setupSmoothScrolling();
    this.setupHeaderScroll();
    this.setupAnimations();
    this.setupAccessibility();
  }

  // Mobile Menu Toggle
  setupMobileMenu() {
    const headerToggle = document.querySelector(".header__toggle");
    const mobileMenu = this.createMobileMenu();

    if (headerToggle) {
      headerToggle.addEventListener("click", () => {
        const isExpanded =
          headerToggle.getAttribute("aria-expanded") === "true";
        headerToggle.setAttribute("aria-expanded", !isExpanded);
        mobileMenu.classList.toggle("mobile-menu--open");
        document.body.classList.toggle("menu-open");
      });
    }

    // Close mobile menu when clicking outside
    document.addEventListener("click", (e) => {
      if (
        !e.target.closest(".header") &&
        mobileMenu.classList.contains("mobile-menu--open")
      ) {
        this.closeMobileMenu(headerToggle, mobileMenu);
      }
    });

    // Close mobile menu on escape key
    document.addEventListener("keydown", (e) => {
      if (
        e.key === "Escape" &&
        mobileMenu.classList.contains("mobile-menu--open")
      ) {
        this.closeMobileMenu(headerToggle, mobileMenu);
      }
    });
  }

  createMobileMenu() {
    let mobileMenu = document.querySelector(".mobile-menu");

    if (!mobileMenu) {
      mobileMenu = document.createElement("div");
      mobileMenu.className = "mobile-menu";
      mobileMenu.innerHTML = `
        <div class="mobile-menu__content">
          <nav class="mobile-menu__nav">
            <ul class="nav__list nav--mobile">
              <li class="nav__item">
                <a href="#" class="nav__link nav__link--active">Home</a>
              </li>
              <li class="nav__item">
                <a href="#" class="nav__link">Product</a>
              </li>
              <li class="nav__item">
                <a href="#" class="nav__link">FAQ</a>
              </li>
              <li class="nav__item">
                <a href="#" class="nav__link">Blog</a>
              </li>
              <li class="nav__item">
                <a href="#" class="nav__link">About Us</a>
              </li>
            </ul>
          </nav>
          <div class="mobile-menu__actions">
            <a href="#" class="btn btn--text">Login</a>
            <a href="#" class="btn btn--primary">Sign Up</a>
          </div>
        </div>
      `;
      document.body.appendChild(mobileMenu);
    }

    return mobileMenu;
  }

  closeMobileMenu(headerToggle, mobileMenu) {
    if (headerToggle) {
      headerToggle.setAttribute("aria-expanded", "false");
    }
    mobileMenu.classList.remove("mobile-menu--open");
    document.body.classList.remove("menu-open");
  }

  // Smooth Scrolling
  setupSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach((link) => {
      link.addEventListener("click", (e) => {
        const href = link.getAttribute("href");

        if (href === "#") return;

        e.preventDefault();

        const target = document.querySelector(href);
        if (target) {
          const headerHeight = document.querySelector(".header").offsetHeight;
          const targetPosition = target.offsetTop - headerHeight;

          window.scrollTo({
            top: targetPosition,
            behavior: "smooth",
          });
        }
      });
    });
  }

  // Header Scroll Effect
  setupHeaderScroll() {
    const header = document.querySelector(".header");
    let lastScrollY = window.scrollY;

    window.addEventListener("scroll", () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > 100) {
        header.classList.add("header--scrolled");
      } else {
        header.classList.remove("header--scrolled");
      }

      // Hide/show header on scroll
      if (currentScrollY > lastScrollY && currentScrollY > 200) {
        header.style.transform = "translateY(-100%)";
      } else {
        header.style.transform = "translateY(0)";
      }

      lastScrollY = currentScrollY;
    });
  }

  // Animations
  setupAnimations() {
    // Intersection Observer for animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-in");
        }
      });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll(
      ".hero__title, .hero__description, .hero__actions, .hero__dashboard"
    );
    animateElements.forEach((el) => {
      el.classList.add("animate-on-scroll");
      observer.observe(el);
    });

    // Button hover effects
    const buttons = document.querySelectorAll(".btn");
    buttons.forEach((button) => {
      button.addEventListener("mouseenter", () => {
        button.style.transform = "translateY(-2px)";
      });

      button.addEventListener("mouseleave", () => {
        button.style.transform = "translateY(0)";
      });
    });
  }

  // Accessibility
  setupAccessibility() {
    // Skip link functionality
    const skipLink = document.querySelector(".skip-link");
    if (skipLink) {
      skipLink.addEventListener("click", (e) => {
        e.preventDefault();
        const target =
          document.querySelector("#main-content") ||
          document.querySelector("main");
        if (target) {
          target.focus();
          target.scrollIntoView();
        }
      });
    }

    // Keyboard navigation for mobile menu
    document.addEventListener("keydown", (e) => {
      if (e.key === "Tab") {
        const mobileMenu = document.querySelector(".mobile-menu--open");
        if (mobileMenu) {
          const focusableElements = mobileMenu.querySelectorAll(
            'a, button, [tabindex]:not([tabindex="-1"])'
          );
          const firstElement = focusableElements[0];
          const lastElement = focusableElements[focusableElements.length - 1];

          if (e.shiftKey && document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
          } else if (!e.shiftKey && document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      }
    });

    // ARIA labels and roles
    const headerToggle = document.querySelector(".header__toggle");
    if (headerToggle && !headerToggle.getAttribute("aria-label")) {
      headerToggle.setAttribute("aria-label", "Toggle mobile menu");
    }
  }

  // Utility Methods
  debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }

  throttle(func, limit) {
    let inThrottle;
    return function () {
      const args = arguments;
      const context = this;
      if (!inThrottle) {
        func.apply(context, args);
        inThrottle = true;
        setTimeout(() => (inThrottle = false), limit);
      }
    };
  }
}

// Initialize the app when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  new BiccasApp();
});

// Add CSS for animations
const style = document.createElement("style");
style.textContent = `
  .animate-on-scroll {
    opacity: 0;
    transform: translateY(30px);
    transition: opacity 0.6s ease, transform 0.6s ease;
  }
  
  .animate-in {
    opacity: 1;
    transform: translateY(0);
  }
  
  .header--scrolled {
    background: rgba(255, 255, 255, 0.98);
    box-shadow: 0 2px 20px rgba(0, 0, 0, 0.1);
  }
  
  .header {
    transition: transform 0.3s ease, background 0.3s ease, box-shadow 0.3s ease;
  }
  
  .menu-open {
    overflow: hidden;
  }
  
  .hero__title {
    animation-delay: 0.1s;
  }
  
  .hero__description {
    animation-delay: 0.2s;
  }
  
  .hero__actions {
    animation-delay: 0.3s;
  }
  
  .hero__dashboard {
    animation-delay: 0.4s;
  }
`;
document.head.appendChild(style);
