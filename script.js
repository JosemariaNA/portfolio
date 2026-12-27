/**
 * Datos de proyectos destacados.
 * Reemplaza estos espacios con tus proyectos reales cuando estés listo.
 */
const PROJECTS = [
  {
    slot: "QUEST_01",
    status: "ESPACIO RESERVADO",
    title: "Sistema Web de Gestión",
    description:
      "Espacio reservado para tu proyecto principal. Describe aquí el problema que resolviste, tu rol y el impacto logrado.",
    stack: ["React", "TypeScript", "Node.js", "PostgreSQL"],
    repoUrl: "https://github.com/JosemariaNA",
    demoUrl: ""
  },
  {
    slot: "QUEST_02",
    status: "ESPACIO RESERVADO",
    title: "Aplicación Web Freelance",
    description:
      "Espacio reservado para un proyecto desarrollado para cliente o práctica real con diseño responsivo y consumo de API.",
    stack: ["Vue", "Tailwind CSS", "PHP", "MySQL"],
    repoUrl: "https://github.com/JosemariaNA",
    demoUrl: ""
  },
  {
    slot: "QUEST_03",
    status: "ESPACIO RESERVADO",
    title: "API REST & Panel Admin",
    description:
      "Espacio reservado para un proyecto backend/fullstack con autenticación, pruebas en Postman y base de datos relacional.",
    stack: ["JavaScript", "Python", "Java", "Git"],
    repoUrl: "https://github.com/JosemariaNA",
    demoUrl: ""
  }
];

const CONTACT_EMAIL = "napanjosemaria@gmail.com";

function showToast(message) {
  const toast = document.getElementById("pixelToast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("is-visible");

  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2800);
}

function renderProjects() {
  const grid = document.getElementById("projectsGrid");
  if (!grid) return;

  grid.innerHTML = "";

  PROJECTS.forEach((project, index) => {
    const card = document.createElement("article");
    card.className = "pixel-box project-card";
    card.setAttribute("data-reveal", "");
    card.style.setProperty("--reveal-delay", `${index * 90}ms`);

    const banner = document.createElement("div");
    banner.className = "project-banner";

    const slot = document.createElement("span");
    slot.className = "project-slot";
    slot.textContent = project.slot;

    const status = document.createElement("span");
    status.className = "project-status";
    status.textContent = project.status;

    banner.append(slot, status);

    const body = document.createElement("div");
    body.className = "project-body";

    const title = document.createElement("h3");
    title.className = "project-title";
    title.textContent = project.title;

    const desc = document.createElement("p");
    desc.className = "project-desc";
    desc.textContent = project.description;

    const tags = document.createElement("div");
    tags.className = "project-tags";
    project.stack.forEach((tech) => {
      const tag = document.createElement("span");
      tag.className = "project-tag";
      tag.textContent = tech;
      tags.appendChild(tag);
    });

    const links = document.createElement("div");
    links.className = "project-links";

    const repoLink = document.createElement("a");
    repoLink.className = "pixel-btn pixel-btn--ghost";
    repoLink.href = project.repoUrl || "https://github.com/JosemariaNA";
    repoLink.target = "_blank";
    repoLink.rel = "noopener noreferrer";
    repoLink.textContent = "Código";
    links.appendChild(repoLink);

    if (project.demoUrl) {
      const demoLink = document.createElement("a");
      demoLink.className = "pixel-btn pixel-btn--primary";
      demoLink.href = project.demoUrl;
      demoLink.target = "_blank";
      demoLink.rel = "noopener noreferrer";
      demoLink.textContent = "Demo en vivo";
      links.appendChild(demoLink);
    } else {
      const demoPending = document.createElement("button");
      demoPending.type = "button";
      demoPending.className = "pixel-btn pixel-btn--ghost is-placeholder";
      demoPending.textContent = "Demo (Próximamente)";
      demoPending.addEventListener("click", () => {
        showToast("Agrega la URL de demo en script.js cuando publiques este proyecto.");
      });
      links.appendChild(demoPending);
    }

    body.append(title, desc, tags, links);
    card.append(banner, body);
    grid.appendChild(card);
  });
}

function setupSkillFilters() {
  const filterButtons = document.querySelectorAll("[data-skill-filter]");
  const skillCards = document.querySelectorAll(".skill-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.getAttribute("data-skill-filter");

      filterButtons.forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");

      skillCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        const shouldShow = selected === "all" || category === selected;
        card.classList.toggle("is-hidden", !shouldShow);
      });
    });
  });
}

function setupMobileNav() {
  const toggle = document.getElementById("navToggle");
  const nav = document.getElementById("mainNav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

function setupContactActions() {
  const copyBtn = document.getElementById("copyEmailBtn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(CONTACT_EMAIL);
        showToast("Correo copiado: " + CONTACT_EMAIL);
      } catch {
        showToast("Correo: " + CONTACT_EMAIL);
      }
    });
  }

  const cvButtons = [
    document.getElementById("cvButton"),
    document.getElementById("cvButtonFooter")
  ].filter(Boolean);

  cvButtons.forEach((btn) => {
    btn.addEventListener("click", async (event) => {
      if (window.location.protocol === "file:") return;

      try {
        const response = await fetch(btn.getAttribute("href"), { method: "HEAD" });
        if (!response.ok) {
          event.preventDefault();
          showToast("Aún no adjuntas tu CV: guarda el PDF en assets/CV-Josemaria-Napan.pdf");
        }
      } catch {
        event.preventDefault();
        showToast("Aún no adjuntas tu CV: guarda el PDF en assets/CV-Josemaria-Napan.pdf");
      }
    });
  });
}

function setupScrollReveal() {
  const elements = document.querySelectorAll("[data-reveal]");
  if (!elements.length) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced || !("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  elements.forEach((el, idx) => {
    if (!el.style.getPropertyValue("--reveal-delay")) {
      el.style.setProperty("--reveal-delay", `${(idx % 3) * 80}ms`);
    }
    observer.observe(el);
  });
}

function setupActiveNavOnScroll() {
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".main-nav .nav-link");
  if (!sections.length || !navLinks.length || !("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
        });
      });
    },
    { rootMargin: "-40% 0px -50% 0px" }
  );

  sections.forEach((section) => observer.observe(section));
}

function setupPixelParticles() {
  const canvas = document.getElementById("pixelParticles");
  if (!canvas) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const palette = ["#4ade80", "#38bdf8", "#facc15", "#64748b"];
  const particles = [];
  const mouse = { x: -9999, y: -9999 };
  let width = 0;
  let height = 0;
  let animationId = null;

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
  }

  function createParticle(randomY = true) {
    const size = [2, 3, 4][Math.floor(Math.random() * 3)];
    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : height + 10,
      size,
      vy: -(0.22 + Math.random() * 0.45),
      vx: (Math.random() - 0.5) * 0.25,
      alpha: 0.25 + Math.random() * 0.55,
      color: palette[Math.floor(Math.random() * palette.length)]
    };
  }

  function initParticles() {
    particles.length = 0;
    const count = Math.min(55, Math.max(24, Math.floor((width * height) / 28000)));
    for (let i = 0; i < count; i += 1) {
      particles.push(createParticle(true));
    }
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i += 1) {
      const p = particles[i];

      // Interacción sutil con el cursor
      const dx = p.x - mouse.x;
      const dy = p.y - mouse.y;
      const distSq = dx * dx + dy * dy;
      if (distSq < 9000 && distSq > 1) {
        const dist = Math.sqrt(distSq);
        const push = (95 - dist) / 95;
        p.x += (dx / dist) * push * 0.9;
        p.y += (dy / dist) * push * 0.9;
      }

      p.x += p.vx;
      p.y += p.vy;

      if (p.y < -12 || p.x < -12 || p.x > width + 12) {
        particles[i] = createParticle(false);
        continue;
      }

      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      // Coordenadas enteras para mantener bordes pixelados nítidos
      ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
    }

    ctx.globalAlpha = 1;
    animationId = window.requestAnimationFrame(draw);
  }

  window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  window.addEventListener("mouseleave", () => {
    mouse.x = -9999;
    mouse.y = -9999;
  });

  window.addEventListener("resize", () => {
    resize();
    initParticles();
  });

  resize();
  initParticles();
  animationId = window.requestAnimationFrame(draw);

  document.addEventListener("visibilitychange", () => {
    if (document.hidden && animationId) {
      window.cancelAnimationFrame(animationId);
      animationId = null;
    } else if (!document.hidden && !animationId) {
      animationId = window.requestAnimationFrame(draw);
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  renderProjects();
  setupSkillFilters();
  setupMobileNav();
  setupContactActions();
  setupScrollReveal();
  setupActiveNavOnScroll();
  setupPixelParticles();
});
