const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-nav");
const compactLayout = matchMedia("(max-width: 1160px)");

function setMenu(open) {
  menuButton.setAttribute("aria-expanded", String(open));
  navigation.hidden = compactLayout.matches && !open;
}

function syncLayout() {
  menuButton.hidden = !compactLayout.matches;
  setMenu(false);
}

menuButton.addEventListener("click", () => {
  setMenu(menuButton.getAttribute("aria-expanded") !== "true");
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && compactLayout.matches && !navigation.hidden) {
    setMenu(false);
    menuButton.focus();
  }
});

compactLayout.addEventListener("change", syncLayout);
syncLayout();

const carousel = document.querySelector(".campus-carousel");

if (carousel) {
  const slides = [...carousel.querySelectorAll(".campus-slide")];
  const bar = carousel.querySelector(".carousel-bar");
  const status = carousel.querySelector(".carousel-status");
  let current = 0;

  function showPhoto(index) {
    slides[current].hidden = true;
    current = (index + slides.length) % slides.length;
    slides[current].hidden = false;
    status.textContent = `Photo ${current + 1} of ${slides.length}`;
  }

  carousel.querySelector(".carousel-prev").addEventListener("click", () => showPhoto(current - 1));
  carousel.querySelector(".carousel-next").addEventListener("click", () => showPhoto(current + 1));
  showPhoto(0);
  bar.hidden = false;
}
