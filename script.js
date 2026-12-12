
// ==========================================
// SITE 1101 PORTFOLIO — MAIN JAVASCRIPT
// ==========================================


// 1. MOBILE NAVIGATION

const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector("#site-nav");
const navLinks = document.querySelectorAll("#site-nav a");

function setMenuOpen(open) {
  if (!navToggle || !navMenu) return;

  navMenu.classList.toggle("is-open", open);
  navToggle.setAttribute("aria-expanded", String(open));

  const label = navToggle.querySelector(".nav-toggle-label");

  if (label) {
    label.textContent = open ? "Close" : "Menu";
  }

  document.body.classList.toggle("nav-open", open);
}

if (navToggle && navMenu) {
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
}


// 2. ACTIVE NAVIGATION SECTION

const sections = document.querySelectorAll("main section");

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const id = entry.target.id;

        navLinks.forEach((link) => {
          const active = link.getAttribute("href") === `#${id}`;

          link.classList.toggle("is-active", active);

          if (active) {
            link.setAttribute("aria-current", "true");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      });
    },
    {
      rootMargin: "-45% 0px -50% 0px",
      threshold: 0.01
    }
  );

  sections.forEach((section) => sectionObserver.observe(section));
}


// 3. PROJECT DETAILS DIALOG

const dialog = document.querySelector("#project-dialog");
const dialogImage = document.querySelector("#dialog-image");
const dialogTitle = document.querySelector("#dialog-title");
const dialogKicker = document.querySelector("#dialog-kicker");
const dialogTags = document.querySelector("#dialog-tags");
const dialogExtra = document.querySelector("#dialog-extra");
const dialogClose = document.querySelector(".dialog-close");

function openProject(card) {
  if (!dialog || !dialogImage || !dialogTitle ||
      !dialogKicker || !dialogTags || !dialogExtra) {
    return;
  }

  const image = card.querySelector(".project-media img");
  const title = card.querySelector("h3");
  const tags = card.querySelector(".tags");
  const more = card.querySelector(".project-more");

  if (image) {
    dialogImage.src = image.getAttribute("src");
    dialogImage.alt = image.alt;
  }

  dialogTitle.textContent = title ? title.textContent : "Project";
  dialogKicker.textContent = card.dataset.kicker || "Project";

  dialogTags.replaceChildren();

  if (tags) {
    tags.querySelectorAll("li").forEach((item) => {
      dialogTags.append(item.cloneNode(true));
    });
  }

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
  card.querySelectorAll(".project-media, .text-btn").forEach((button) => {
    button.addEventListener("click", () => openProject(card));
  });
});

if (dialog && dialogClose) {
  dialogClose.addEventListener("click", () => dialog.close());

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });
}


// ==========================================
// 4. INTERACTIVE QUEST MODE
// ==========================================

(() => {

  const questData = {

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


  // HTML ELEMENTS

  const nodes = [...document.querySelectorAll(".quest-node")];

  const title = document.getElementById("quest-title");
  const desc = document.getElementById("quest-desc");
  const status = document.getElementById("quest-status");

  const xpCounter = document.getElementById("xp-counter");
  const progressFill = document.getElementById("quest-progress-fill");
  const progressTrack = document.querySelector(".quest-progress-track");

  const resetButton = document.getElementById("reset-quest-btn");
  const detailBox = document.getElementById("quest-detail-box");


  // Stop if the Quest Mode HTML is missing

  if (
    !nodes.length ||
    !title ||
    !desc ||
    !status ||
    !xpCounter ||
    !progressFill ||
    !resetButton ||
    !detailBox
  ) {
    return;
  }


  // STORAGE

  const storageKey = "fakhraddin-site1101-quest-v1";

  const mainOrder = ["core", "web", "systems"];

  const allKeys = ["core", "web", "systems", "side"];

  let state = {
    completed: ["core"]
  };

  let activeKey = "core";


  // LOAD SAVED PROGRESS

  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));

    if (saved && Array.isArray(saved.completed)) {
      state.completed = [
        ...new Set(saved.completed.filter((key) => allKeys.includes(key)))
      ];

      if (!state.completed.includes("core")) {
        state.completed.unshift("core");
      }
    }

  } catch (error) {
    state.completed = ["core"];
  }


  // CREATE COMPLETE BUTTON IF NEEDED

  let completeButton = document.getElementById("complete-quest-btn");

  if (!completeButton) {
    completeButton = document.createElement("button");
    completeButton.type = "button";
    completeButton.id = "complete-quest-btn";
    completeButton.className = "quest-complete-btn";
    completeButton.textContent = "Complete quest (+25 XP)";
    detailBox.append(completeButton);
  }


  // CREATE FEEDBACK ELEMENT IF NEEDED

  let feedback = document.getElementById("quest-feedback");

  if (!feedback) {
    feedback = document.createElement("p");
    feedback.id = "quest-feedback";
    feedback.className = "quest-feedback";
    feedback.setAttribute("aria-live", "polite");
    detailBox.append(feedback);
  }


  // CHECK LEVEL ACCESS

  function isUnlocked(key) {

    if (key === "core" || key === "side") {
      return true;
    }

    const index = mainOrder.indexOf(key);

    return index > 0 &&
      state.completed.includes(mainOrder[index - 1]);

  }


  // SAVE PROGRESS

  function saveState() {

    try {
      localStorage.setItem(storageKey, JSON.stringify(state));

    } catch (error) {
      feedback.textContent =
        "Progress cannot be saved in this browser session.";
    }

  }


  // CALCULATE XP

  function getTotalXP() {

    return state.completed.reduce((total, key) => {

      const node = nodes.find(
        (item) => item.dataset.quest === key
      );

      return total + (node ? Number(node.dataset.xp || 25) : 25);

    }, 0);

  }


  // UPDATE THE INTERFACE

  function render() {

    const quest = questData[activeKey];

    title.textContent = quest.title;
    desc.textContent = quest.desc;

    const unlocked = isUnlocked(activeKey);
    const completed = state.completed.includes(activeKey);


    // STATUS

    status.textContent = completed
      ? "COMPLETED"
      : unlocked
        ? "UNLOCKED"
        : "LOCKED";


    // COMPLETE BUTTON

    completeButton.hidden = !unlocked || completed;
    completeButton.disabled = !unlocked || completed;

    completeButton.textContent =
      activeKey === "side"
        ? "Complete side quest (+25 XP)"
        : "Complete quest (+25 XP)";


    // FEEDBACK

    if (completed) {

      feedback.textContent =
        "Quest completed. Your progress is saved on this device.";

    } else if (unlocked) {

      feedback.textContent =
        "Complete this quest to earn XP and unlock the next level.";

    } else {

      feedback.textContent =
        "Complete the previous level to unlock this quest.";

    }


    // UPDATE QUEST BUTTONS

    nodes.forEach((node) => {

      const key = node.dataset.quest;

      const nodeUnlocked = isUnlocked(key);
      const nodeCompleted = state.completed.includes(key);

      node.classList.toggle("active", key === activeKey);
      node.classList.toggle("locked", !nodeUnlocked);
      node.classList.toggle("completed", nodeCompleted);

      node.setAttribute(
        "aria-pressed",
        String(key === activeKey)
      );

      node.setAttribute(
        "aria-disabled",
        String(!nodeUnlocked)
      );

      node.disabled = !nodeUnlocked;

    });


    // UPDATE XP

    const totalXP = Math.min(100, getTotalXP());

    xpCounter.textContent = `${totalXP} / 100 XP`;

    progressFill.style.width = `${totalXP}%`;

    if (progressTrack) {
      progressTrack.setAttribute(
        "aria-valuenow",
        String(totalXP)
      );
    }

  }


  // CLICK LEVEL BUTTONS

  nodes.forEach((node) => {

    node.addEventListener("click", () => {

      const key = node.dataset.quest;

      if (!questData[key] || !isUnlocked(key)) {
        return;
      }

      activeKey = key;

      render();

    });

  });


  // COMPLETE QUEST

  completeButton.addEventListener("click", () => {

    if (!isUnlocked(activeKey)) return;

    if (state.completed.includes(activeKey)) return;


    // Award XP

    state.completed.push(activeKey);

    state.completed = [...new Set(state.completed)];

    saveState();


    // Automatically select the next level

    const index = mainOrder.indexOf(activeKey);

    if (index >= 0 && index < mainOrder.length - 1) {
      activeKey = mainOrder[index + 1];
    }


    render();

  });


  // RESET ALL PROGRESS

  resetButton.addEventListener("click", () => {

    const confirmed = window.confirm(
      "Are you sure you want to reset all Quest Mode progress?"
    );

    if (!confirmed) return;

    state = {
      completed: ["core"]
    };

    activeKey = "core";

    saveState();

    render();

  });


  // INITIAL DISPLAY

  render();

})();


// ==========================================
// 5. IMAGE ERROR HANDLING
// ==========================================

document.querySelectorAll("img").forEach((image) => {

  const markBroken = () => {
    image.dataset.broken = "true";
  };

  image.addEventListener("error", markBroken);

  if (image.complete && image.naturalWidth === 0) {
    markBroken();
  }

});
