document.addEventListener("DOMContentLoaded", () => {
  
  // 1. Smooth Loader Fade-out
  const loader = document.getElementById("loader");
  if (loader) {
    setTimeout(() => {
      loader.style.opacity = "0";
      setTimeout(() => {
        loader.style.display = "none";
        // Initialize Scroll Effects after loading finishes
        initScrollReveal();
      }, 600);
    }, 400);
  }

  // 2. Responsive Mobile Menu Toggle
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.querySelector(".nav-links");
  if (hamburger) {
    hamburger.addEventListener("click", () => {
      navLinks.classList.toggle("active");
      hamburger.classList.toggle("open");
    });
  }

  // 3. Navbar Shrink Effect on Scroll
  const navbar = document.getElementById("navbar");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.classList.add("shrunk");
    } else {
      navbar.classList.remove("shrunk");
    }
  });

  // 4. Ultra Smooth Scroll-Driven Reveal (Intersection Observer)
  function initScrollReveal() {
    const revealElements = document.querySelectorAll(".scroll-reveal");
    
    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          
          // If this entry happens to be the stats section, trigger the counters
          if (entry.target.id === "stats") {
            startStatsCounter();
          }
          
          observer.unobserve(entry.target); // Animates only once for professional stability
        }
      });
    }, {
      threshold: 0.15 // Triggers animation when 15% of the element is visible
    });

    revealElements.forEach(el => observer.observe(el));
  }

  // 5. Counting Animation for Real Estate Authority
  let countersTriggered = false;
  function startStatsCounter() {
    if (countersTriggered) return;
    countersTriggered = true;

    const stats = document.querySelectorAll(".stat-num");
    stats.forEach((stat) => {
      const target = parseInt(stat.getAttribute("data-count"), 10);
      let current = 0;
      const duration = 2000; // Complete within 2 seconds
      const increment = target / (duration / 16);

      const updateCount = () => {
        current += increment;
        if (current < target) {
          stat.innerText = Math.floor(current);
          requestAnimationFrame(updateCount);
        } else {
          stat.innerText = target;
        }
      };
      updateCount();
    });
  }
});