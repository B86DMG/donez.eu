// ---------- User Dropdown ----------
const userDropdown = document.getElementById("userDropdown");
const username = document.getElementById("username");

username.addEventListener("click", () => {
  userDropdown.classList.toggle("show");
});

window.addEventListener("click", (e) => {
  if (!username.contains(e.target)) {
    userDropdown.classList.remove("show");
  }
});

// ---------- Smooth Scroll to Sections ----------
function scrollToSection(id) {
  const section = document.getElementById(id);
  if (section) {
    section.scrollIntoView({ behavior: "smooth" });
  } else {
    console.warn(`Section with id "${id}" not found.`);
  }
}

// Navbar links smooth scroll or navigation
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", (e) => {
    const href = link.getAttribute("href");
    if (href.startsWith("#")) {
      e.preventDefault();
      const targetId = href.substring(1);
      scrollToSection(targetId);
    }
    // Dacă nu începe cu #, se navighează normal către alt fișier HTML
  });
});

// Hero button scroll
const heroButton = document.querySelector(".hero button");
if (heroButton) {
  heroButton.addEventListener("click", () => {
    scrollToSection("doneaza");
  });
}

// ---------- Back to Top Button ----------
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    backToTop.style.display = "block";
  } else {
    backToTop.style.display = "none";
  }
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ---------- Auto Scroll to Next/Previous Section ----------
const sections = document.querySelectorAll("section");
let isScrolling = false;

window.addEventListener("wheel", (e) => {
  if (isScrolling) return;
  const delta = e.deltaY;
  const currentSection = Array.from(sections).find((section) => {
    const rect = section.getBoundingClientRect();
    return rect.top <= 50 && rect.bottom >= 50;
  });

  if (!currentSection) return;
  let targetSection;
  if (delta > 0) {
    targetSection = currentSection.nextElementSibling;
  } else {
    targetSection = currentSection.previousElementSibling;
  }

  if (targetSection) {
    isScrolling = true;
    targetSection.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => (isScrolling = false), 800);
  }
});

// ---------- Reset Filters ----------
const resetBtn = document.getElementById("reset-filters");
if (resetBtn) {
  resetBtn.addEventListener("click", () => {
    document
      .querySelectorAll(".filter-section input, .filter-section select")
      .forEach((el) => {
        if (el.type === "checkbox" || el.type === "radio") el.checked = false;
        else el.value = "";
      });
  });
}
