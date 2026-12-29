// Disable right click
// document.addEventListener("contextmenu", (e) => {
//   e.preventDefault();
// });

// Reduced motion: no smooth scroll, no typing, no intro wait
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Shown by the time machine a moment ago (class set in the head): no intro either
const arrived = document.documentElement.classList.contains("tm");

// Smooth scroll (self-hosted Lenis; if it fails to load, the page still scrolls normally)
const lenis =
  !calm && window.Lenis
    ? new Lenis({ smooth: true, duration: 2, anchors: { offset: -130 } })
    : null;

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

if (lenis) requestAnimationFrame(raf);

// Preloader animation
const header = document.querySelector("header");
const titleRest = document.querySelector(".title-rest");
const logo = document.querySelector(".logo");
const nav = document.querySelector(".nav-ul");

document.addEventListener("DOMContentLoaded", () => {
  preloadScroll();
  setTimeout(
    () => {
      logo.classList.add("resize");
      nav.classList.add("ul-appear");
      if (!arrived) header.style.animation = "shrink 1s ease-out forwards";
      setTimeout(() => {
        header.style.animation = "none";
      }, 1000);

      setTimeout(() => {
        header.classList.add("header-intro");
      }, 1000);

      window.addEventListener("scroll", () => {
        header.classList.toggle("header-onscroll", window.scrollY > 50);
      });
    },
    calm || arrived ? 0 : 2500,
  );
});

function preloadScroll() {
  window.scrollTo({
    top: 1,
    behavior: "smooth",
  });
}

// Hero section typewriter effect
const arr = [
  "A Front-End Developer.",
  "A Java Programmer.",
  "An Aspiring Full-Stack Developer.",
  "An IT Student.",
  "Always Improving!",
];

const rotate = document.querySelector(".rotate");

let arrIndex = 0;

function typeWriter(text, i, callback) {
  if (arrIndex === arr.length - 1) {
    rotate.style.textShadow = ` 0 0 30px #e8d4a8, 0 0 40px #e8d4a8, 0 0 55px #e8d4a8, 0 0 100px #e8d4a8`;
  } else {
    rotate.style.textShadow = ` 0 0 5px #e8d4a8`;
  }
  if (i < text.length) {
    rotate.innerHTML =
      text.substring(0, i + 1) + '<span class="cursor"></span>';
    setTimeout(() => typeWriter(text, i + 1, callback), 100);
  } else {
    setTimeout(() => {
      for (let j = 0; j < text.length; j++) {
        setTimeout(() => {
          rotate.innerHTML =
            text.substring(0, text.length - j - 1) +
            '<span class="cursor"></span>';
        }, j * 30);
      }
    }, 2000);
    setTimeout(callback, 3500);
  }
}

function startTextAnimation() {
  if (arrIndex < arr.length) {
    typeWriter(arr[arrIndex], 0, () => {
      arrIndex++;
      startTextAnimation();
    });
  } else {
    arrIndex = 0;
    startTextAnimation();
  }
}
if (calm) rotate.textContent = arr[0];
else
  setTimeout(
    () => {
      startTextAnimation();
    },
    arrived ? 300 : 2800,
  );

/* Skills lightbox behavior: center clicked skill and reveal transitions */
document.addEventListener("DOMContentLoaded", () => {
  const containers = document.querySelectorAll(".skills .skills-container");
  let active = null;
  let activeOverlay = null;

  if (!containers.length) return;

  // function to close currently active skill with staged reverse timing
  function closeActive() {
    if (!active) return;
    // first shrink progress
    active.classList.remove("progress-visible");
    // then shrink the proficiency bar after 200ms
    setTimeout(() => {
      active.classList.remove("bars-visible");
      if (activeOverlay) {
        activeOverlay.classList.remove("visible");
        activeOverlay.setAttribute("aria-hidden", "true");
      }
    }, 200);
    // finally remove active and restore scrolling after another 220ms
    setTimeout(() => {
      if (active) active.classList.remove("active");

      // re-enable all other skills
      const allSkills = document.querySelectorAll(".skills .skill");
      allSkills.forEach((s) => {
        if (s !== active) {
          s.style.pointerEvents = "auto";
          s.style.opacity = "1";
          s.style.cursor = "pointer";
        }
      });

      document.body.style.overflow = "";
      active = null;
      activeOverlay = null;
      if (window._skillDocCloseHandler) {
        document.removeEventListener("click", window._skillDocCloseHandler);
        window._skillDocCloseHandler = null;
      }
    }, 420);
  }

  containers.forEach((container) => {
    // ensure container is a positioning context
    container.style.position = container.style.position || "relative";

    // create a per-container overlay
    const overlay = document.createElement("div");
    overlay.className = "container-overlay";
    overlay.setAttribute("aria-hidden", "true");
    container.appendChild(overlay);

    const skills = container.querySelectorAll(".skill");

    // ensure each skill has a close button (do not change existing classes/ids)
    skills.forEach((skill) => {
      if (!skill.querySelector(".close-btn")) {
        const btn = document.createElement("button");
        btn.className = "close-btn";
        btn.setAttribute("aria-label", "Close");
        btn.innerHTML = "&times;";
        // clicking the close button should close the active skill without bubbling
        btn.addEventListener("click", (ev) => {
          ev.stopPropagation();
          closeActive();
        });
        skill.appendChild(btn);
      }
    });

    skills.forEach((skill) => {
      skill.addEventListener("click", (e) => {
        e.stopPropagation(); // don't let this click bubble to document close handler
        // if clicked skill is already active, ignore
        if (active === skill) return;

        // if another skill is active in ANY container, do not allow new activation
        if (active) return;

        // if another skill is active, begin quick reverse sequence
        if (active && active !== skill) {
          active.classList.remove("progress-visible");
          setTimeout(() => {
            active.classList.remove("bars-visible");
            if (activeOverlay) {
              activeOverlay.classList.remove("visible");
              activeOverlay.setAttribute("aria-hidden", "true");
            }
          }, 180);
          setTimeout(() => {
            if (active) active.classList.remove("active");
          }, 360);
        }

        // activate clicked skill within its container
        skill.classList.add("active");

        // disable all other skills in all containers
        const allSkills = document.querySelectorAll(".skills .skill");
        allSkills.forEach((s) => {
          if (s !== skill) {
            s.style.pointerEvents = "none";
            s.style.opacity = "0.5";
            s.style.cursor = "not-allowed";
          }
        });

        // tiny delay so the initial click won't trigger a global close
        setTimeout(() => {
          overlay.classList.add("visible");
          overlay.setAttribute("aria-hidden", "false");
        }, 10);
        document.body.style.overflow = "hidden";
        active = skill;
        activeOverlay = overlay;

        // staged reveal: show proficiency bar after 0.2s, then progress after 0.5s
        setTimeout(() => skill.classList.add("bars-visible"), 200);
        setTimeout(() => skill.classList.add("progress-visible"), 500);

        // add document-level click handler to close when clicking anywhere
        if (window._skillDocCloseHandler)
          document.removeEventListener("click", window._skillDocCloseHandler);
        window._skillDocCloseHandler = function docClose() {
          closeActive();
        };
        document.addEventListener("click", window._skillDocCloseHandler);
      });
    });

    // clicking the overlay closes the active skill
    overlay.addEventListener("click", () => {
      closeActive();
    });
  });

  // global escape key closes any active
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && active) closeActive();
  });
});

// Skill levels legend: opens on hover, keyboard focus, or a tap/click on the ⓘ button
const infoBlock = document.getElementById("Skill-info-block");
const infoBtn = document.getElementById("Info");
infoBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  infoBtn.setAttribute("aria-expanded", infoBlock.classList.toggle("open"));
});
document.addEventListener("click", (e) => {
  if (!infoBlock.contains(e.target)) {
    infoBlock.classList.remove("open");
    infoBtn.setAttribute("aria-expanded", "false");
  }
});
