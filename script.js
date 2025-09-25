const openMenu = document.getElementById("menu-open-btn");
const closeMenu = document.getElementById("menu-close-btn");
const mobileMenu = document.getElementById("mobile-menu-popup");

openMenu.addEventListener("click", (e) => {
  mobileMenu.classList.remove("hidden");
});

closeMenu.addEventListener("click", (e) => {
  mobileMenu.classList.add("hidden");
});
