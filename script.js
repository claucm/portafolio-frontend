const menuButton = document.querySelector("[data-menu-button]");
const nav = document.querySelector("[data-nav]");
const header = document.querySelector("[data-header]");

document.querySelector("[data-year]").textContent = new Date().getFullYear();

menuButton?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});

nav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

const updateHeader = () => header?.classList.toggle("scrolled", window.scrollY > 24);
window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

document.querySelectorAll("[data-gallery]").forEach((gallery) => {
  const track = gallery.querySelector("[data-gallery-track]");
  const slides = [...track.querySelectorAll("img")];
  const status = gallery.querySelector("[data-gallery-status]");
  let current = 0;

  const render = () => {
    slides.forEach((slide) => { slide.style.transform = `translateX(-${current * 100}%)`; });
    if (status) {
      status.textContent = `${String(current + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
    }
  };

  gallery.querySelector("[data-gallery-prev]")?.addEventListener("click", () => {
    current = (current - 1 + slides.length) % slides.length;
    render();
  });
  gallery.querySelector("[data-gallery-next]")?.addEventListener("click", () => {
    current = (current + 1) % slides.length;
    render();
  });
  render();
});

const previewDialog = document.querySelector("[data-preview-dialog]");
const previewImage = previewDialog?.querySelector("[data-preview-image]");
const previewTitle = previewDialog?.querySelector("[data-preview-title]");
const previewDescription = previewDialog?.querySelector("[data-preview-description]");

document.querySelectorAll("[data-preview]").forEach((project) => {
  project.addEventListener("click", () => {
    if (!previewDialog || !previewImage || !previewTitle || !previewDescription) return;
    previewImage.src = project.dataset.previewImage;
    previewImage.alt = project.querySelector("img")?.alt || "Vista ampliada del proyecto";
    previewTitle.textContent = project.dataset.previewTitle;
    previewDescription.textContent = project.dataset.previewDescription;
    previewDialog.showModal();
  });
});

previewDialog?.querySelector("[data-preview-close]")?.addEventListener("click", () => previewDialog.close());
previewDialog?.addEventListener("click", (event) => {
  if (event.target === previewDialog) previewDialog.close();
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: .12 });

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));
