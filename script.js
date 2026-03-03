document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".header");
  const heroContent = document.querySelector(".hero-content");
  const infoCards = document.querySelectorAll(".info-card");

  // Header scroll effect
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.style.background = "rgba(0, 0, 0, 0.9)";
      header.style.padding = "15px 50px";
    } else {
      header.style.background =
        "linear-gradient(to bottom, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 100%)";
      header.style.padding = "20px 50px";
    }
  });

  // Intersection Observer for reveal animations
  const revealOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      }
    });
  }, revealOptions);

  // Observe all elements with .reveal class
  document.querySelectorAll(".reveal").forEach((el) => {
    revealObserver.observe(el);
  });

  // Menu Page Tabs Functionality
  const tabItems = document.querySelectorAll(".tab-item");
  if (tabItems.length > 0) {
    tabItems.forEach((tab) => {
      tab.addEventListener("click", (e) => {
        e.preventDefault();
        tabItems.forEach((item) => item.classList.remove("active"));
        tab.classList.add("active");

        // Here you would typically filter the menu items based on the tab
        const target = tab.querySelector("a").getAttribute("href");
        console.log(`Filtering for category: ${target}`);
      });
    });
  }

  // Search Bar Functionality
  const searchInput = document.querySelector(".search-bar input");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      const searchTerm = e.target.value.toLowerCase();
      console.log(`Searching for: ${searchTerm}`);
      // Implement search filtering logic here
    });
  }

  // Initial reveal for hero elements (if not handled by CSS animation)
  // Here we'll just add a slight delay to the info cards
  infoCards.forEach((card, index) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(20px)";
    card.style.transition = `all 0.6s ease ${0.8 + index * 0.2}s`;

    setTimeout(() => {
      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
    }, 100);
  });
});
