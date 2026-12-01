// Petit utilitaire : exécute un bloc sans que son erreur bloque le reste
function safe(name, fn) {
  try { fn(); } catch (e) { console.error("[portfolio] " + name, e); }
}

// Année du pied de page
safe("annee", () => {
  const y = document.getElementById("y");
  if (y) y.textContent = new Date().getFullYear();
});

// Menu mobile
safe("menu", () => {
  const burger = document.getElementById("burger");
  const menu = document.getElementById("menu");
  if (!burger || !menu) return;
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
});

// Texte qui s'écrit (désactivé si l'utilisateur réduit les animations)
safe("typed", () => {
  const typed = document.getElementById("typed");
  if (!typed) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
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
});

// Filtre des projets
safe("filtres", () => {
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
});

// Lien du menu actif selon la section visible
safe("scrollspy", () => {
  if (!("IntersectionObserver" in window)) return;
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
});

// Apparition progressive des blocs au défilement
// Le contenu reste visible par défaut : on ne le masque (classe "js")
// qu'une fois l'observateur correctement mis en place.
safe("reveal", () => {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) || !items.length) return;

  const reveal = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          reveal.unobserve(e.target);
        }
      });
    },
    { threshold: 0, rootMargin: "0px 0px -5% 0px" }
  );
  items.forEach((el) => reveal.observe(el));

  // Active le masquage initial seulement maintenant
  document.documentElement.classList.add("js");

  // Filet de sécurité : si un bloc est encore caché après 2,5 s, on l'affiche
  setTimeout(() => {
    items.forEach((el) => el.classList.add("in"));
  }, 2500);
});
