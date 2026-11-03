// Année du pied de page
document.getElementById("y").textContent = new Date().getFullYear();

// Filtre des projets
const buttons = document.querySelectorAll(".filters button");
const projects = document.querySelectorAll(".project");
buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    buttons.forEach((b) => b.classList.toggle("on", b === btn));
    const f = btn.dataset.f;
    projects.forEach((p) => {
      p.hidden = f !== "all" && p.dataset.t !== f;
    });
  });
});

// Lien du menu actif selon la section visible
const links = document.querySelectorAll(".side nav a");
const sections = [...links].map((a) => document.querySelector(a.getAttribute("href")));
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        links.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
      }
    });
  },
  { rootMargin: "-30% 0px -60% 0px" }
);
sections.forEach((s) => s && observer.observe(s));
