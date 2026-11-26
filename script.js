// Scroll progress bar
const progressBar = document.getElementById("scrollProgress");
window.addEventListener("scroll", () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = (window.scrollY / scrollable) * 100 + "%";
});

// Mobile navigation (copies the desktop links)
const desktopNav = document.getElementById("desktopNav");
const mobileNav = document.getElementById("mobileNav");
const hamburger = document.getElementById("hamburger");
mobileNav.innerHTML = desktopNav.innerHTML;
hamburger.addEventListener("click", () => mobileNav.classList.toggle("open"));
mobileNav.addEventListener("click", (event) => {
  if (event.target.tagName === "A") {
    mobileNav.classList.remove("open");
  }
});

// Highlight the active section in the navigation
const navLinks = document.querySelectorAll("#desktopNav a");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
        });
      }
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);
document.querySelectorAll("section[id]").forEach((section) => observer.observe(section));

// Click-to-enlarge images
const lightbox = document.getElementById("lightbox");
const lightboxImg = lightbox.querySelector("img");
document.querySelectorAll(".zoomable").forEach((img) => {
  img.addEventListener("click", () => {
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightbox.classList.add("open");
  });
});
lightbox.addEventListener("click", () => lightbox.classList.remove("open"));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    lightbox.classList.remove("open");
  }
});
