// Active les animations seulement si JS est disponible
document.documentElement.classList.add("js");

// Année du pied de page
document.getElementById("y").textContent = new Date().getFullYear();

// Menu mobile
const burger = document.getElementById("burger");
const menu = document.getElementById("menu");
burger.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
});
menu.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    menu.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
  })
);

// Texte qui s'écrit (désactivé si l'utilisateur réduit les animations)
const typed = document.getElementById("typed");
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reduce) {
  const words = [
    "Intelligence Artificielle",
    "Data Science",
    "Optimisation mathématique",
    "Développement web"
  ];
  let w = 0, i = 0, del = false;
  function tick() {
    const word = words[w];
    typed.textContent = word.slice(0, i);
    let delay = del ? 35 : 80;
    if (!del && i === word.length) { del = true; delay = 1500; }
    else if (del && i === 0) { del = false; w = (w + 1) % words.length; delay = 350; }
    i += del ? -1 : 1;
    setTimeout(tick, delay);
  }
  typed.textContent = "";
  tick();
}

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
const links = document.querySelectorAll("#menu a:not(.nav-cta)");
const sections = [...links].map((a) => document.querySelector(a.getAttribute("href")));
const spy = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        links.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
      }
    });
  },
  { rootMargin: "-35% 0px -55% 0px" }
);
sections.forEach((s) => s && spy.observe(s));

// Apparition progressive des blocs au défilement
const reveal = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        reveal.unobserve(e.target);
      }
    });
  },
  { threshold: 0.08 }
);
document.querySelectorAll(".reveal").forEach((el) => reveal.observe(el));
