const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector("#site-nav");
const navLinks = document.querySelectorAll("#site-nav a");
const sections = document.querySelectorAll("main section");
const dialog = document.querySelector("#project-dialog");
const dialogImage = document.querySelector("#dialog-image");
const dialogTitle = document.querySelector("#dialog-title");
const dialogKicker = document.querySelector("#dialog-kicker");
const dialogTags = document.querySelector("#dialog-tags");
const dialogExtra = document.querySelector("#dialog-extra");
const dialogClose = document.querySelector(".dialog-close");

function setMenuOpen(open) {
  navMenu.classList.toggle("is-open", open);
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.querySelector(".nav-toggle-label").textContent = open ? "Close" : "Menu";
  document.body.classList.toggle("nav-open", open);
}

navToggle.addEventListener("click", () => {
  setMenuOpen(navToggle.getAttribute("aria-expanded") !== "true");
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
    setMenuOpen(false);
    navToggle.focus();
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 720 && navMenu.classList.contains("is-open")) {
    setMenuOpen(false);
  }
});

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;
      navLinks.forEach((link) => {
        const active = link.getAttribute("href") === `#${id}`;
        link.classList.toggle("is-active", active);
        if (active) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    });
  },
  { rootMargin: "-45% 0px -50% 0px", threshold: 0.01 }
);

sections.forEach((section) => sectionObserver.observe(section));

function openProject(card) {
  const image = card.querySelector("img");
  const title = card.querySelector("h3").textContent;
  const tags = card.querySelector(".tags");
  const more = card.querySelector(".project-more");

  dialogImage.src = image.getAttribute("src");
  dialogImage.alt = image.alt;
  dialogTitle.textContent = title;
  dialogKicker.textContent = card.dataset.kicker || "Project";
  dialogTags.replaceChildren();

  tags.querySelectorAll("li").forEach((item) => {
    dialogTags.append(item.cloneNode(true));
  });

  dialogExtra.replaceChildren();
  if (more) {
    const clone = more.cloneNode(true);
    clone.hidden = false;
    dialogExtra.append(clone);
  }

  if (typeof dialog.showModal === "function") {
    dialog.showModal();
  }
}

document.querySelectorAll(".project-card").forEach((card) => {
  card.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => openProject(card));
  });
});

dialogClose.addEventListener("click", () => dialog.close());

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

document.querySelectorAll("img").forEach((image) => {
  const markBroken = () => {
    image.dataset.broken = "true";
  };
  image.addEventListener("error", markBroken);
  if (image.complete && image.naturalWidth === 0) markBroken();
});
(function () {
  const quests = {
    core: {
      title: "LVL 01 · Engineering Mindset",
      desc: "Computer Engineering student focused on understanding how systems work under the hood, solving problems step by step, and turning ideas into working builds."
    },
    web: {
      title: "LVL 02 · Web & GitHub Lab",
      desc: "Built and deployed a personal portfolio on GitHub Pages, organizing HTML, CSS, JavaScript, and assets for clean live updates."
    },
    systems: {
      title: "LVL 03 · Systems & Logic",
      desc: "Interested in logic, computation, and how software interacts with hardware and browser environments."
    },
    side: {
      title: "BONUS · Side Quest: Grind",
      desc: "Consistent practice, debugging on the fly, and pushing projects across the finish line even on tight deadlines."
    }
  };

  const nodes = Array.from(document.querySelectorAll(".quest-node"));
  const titleEl = document.getElementById("quest-title");
  const descEl = document.getElementById("quest-desc");
  const statusEl = document.getElementById("quest-status");
  const xpEl = document.getElementById("xp-counter");
  const fillEl = document.getElementById("quest-progress-fill");
  const resetBtn = document.getElementById("reset-quest-btn");

  if (!nodes.length || !titleEl || !descEl || !xpEl || !fillEl) return;

  const unlocked = new Set(["core"]);

  function render(activeKey) {
    const data = quests[activeKey] || quests.core;
    titleEl.textContent = data.title;
    descEl.textContent = data.desc;
    statusEl.textContent = unlocked.has(activeKey) ? "UNLOCKED" : "ACTIVE";

    let totalXp = 0;
    nodes.forEach((node) => {
      const key = node.dataset.quest;
      const xp = Number(node.dataset.xp || 0);
      node.classList.toggle("active", key === activeKey);
      if (unlocked.has(key)) {
        totalXp += xp;
      }
    });

    const maxXp = 100;
    const percent = Math.min(100, Math.round((totalXp / maxXp) * 100));
    xpEl.textContent = `${totalXp} / ${maxXp} XP`;
    fillEl.style.width = `${percent}%`;
  }

  nodes.forEach((node) => {
    node.addEventListener("click", () => {
      const key = node.dataset.quest;
      unlocked.add(key);
      render(key);
    });
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      unlocked.clear();
      unlocked.add("core");
      render("core");
    });
  }

  render("core");
})();
