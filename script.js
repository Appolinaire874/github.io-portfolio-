// Chaque bloc est isolé : une erreur dans l'un n'empêche pas les autres
function safe(name, fn) {
  try { fn(); } catch (e) { console.error("[portfolio] " + name, e); }
}

document.documentElement.classList.add("js");

// Thème clair / sombre (mémorisé, sombre par défaut)
safe("theme", () => {
  const root = document.documentElement;
  const btn = document.getElementById("theme-toggle");
  const meta = document.querySelector('meta[name="theme-color"]');
  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  const apply = (t) => {
    root.dataset.theme = t;
    if (meta) meta.content = t === "light" ? "#f7f8fa" : "#0a0f1a";
  };
  apply(saved || "dark");
  if (btn) btn.addEventListener("click", () => {
    const next = root.dataset.theme === "light" ? "dark" : "light";
    apply(next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  });
});

// Année du pied de page
safe("annee", () => {
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
});

// Menu mobile
safe("menu", () => {
  const burger = document.getElementById("burger");
  const menu = document.getElementById("nav-links");
  if (!burger || !menu) return;
  const close = () => {
    menu.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
  };
  burger.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    burger.setAttribute("aria-expanded", String(open));
  });
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", close));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
});

// Filtre des projets (un projet peut appartenir à plusieurs catégories)
safe("filtres", () => {
  const buttons = document.querySelectorAll(".filter");
  const projects = document.querySelectorAll(".project");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.toggle("active", b === btn));
      const f = btn.dataset.f;
      projects.forEach((p) => {
        const cats = (p.dataset.category || "").split(" ");
        p.hidden = f !== "all" && !cats.includes(f);
      });
    });
  });
});

// Lien du menu actif selon la section visible
safe("scrollspy", () => {
  if (!("IntersectionObserver" in window)) return;
  const links = document.querySelectorAll(".nav-links a");
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          links.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
        }
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );
  links.forEach((a) => {
    const s = document.querySelector(a.getAttribute("href"));
    if (s) spy.observe(s);
  });
});

// Apparition douce au scroll
safe("reveal", () => {
  const items = document.querySelectorAll(".section-head, .about-grid, .project, .skill-row, .timeline li, .contact");
  items.forEach((el) => el.classList.add("reveal"));
  if (!("IntersectionObserver" in window)) { items.forEach((el) => el.classList.add("in")); return; }
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }),
    { threshold: 0.08 }
  );
  items.forEach((el) => io.observe(el));
});
