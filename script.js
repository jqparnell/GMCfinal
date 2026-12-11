const scenes = [
  {
    category: "POLICY & DESIGN",
    kicker: "01 — POLICY & DESIGN",
    title: "How does tagging enable or constrain user agency, within the context of replies and feed customization?",
    description:
      "WRITE FINDINGS HERE",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=85",
    alt: "IMAGE DESC",
    credit: "CREDIT HERE",
    notes: [
      { position: "top-left", text: "COMMENT 1" },
      { position: "top-right", text: "COMMENT 2" },
      { position: "bottom-left", text: "COMMENT 3" },
    ],
  },
  {
    category: "BUSINESS PRESSURES",
    kicker: "02 — BUSINESS PRESSURES",
    title: "How do recommendation and advertising systems assign value to user activity and tagging practices?",
    description:
      "WRITE FINDINGS HERE",
    image:
      "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1800&q=85",
    alt: "IMAGE DESC",
    credit: "CREDIT HERE",
    notes: [
      { position: "top-left", text: "COMMENT 1" },
      { position: "middle-right", text: "COMMENT 2" },
      { position: "bottom-left", text: "COMMENT 3" },
    ],
  },
  {
    category: "CULTURAL NORMS",
    kicker: "03 — CULTURAL NORMS",
    title: "How do users develop and maintain informal etiquette around tags, and how does that etiquette reflect their expectations of the platform?",
    description:
      "WRITE FINDINGS HERE",
    image:
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1800&q=85",
    alt: "IMAGE DESC",
    credit: "CREDIT HERE",
    notes: [
      { position: "top-right", text: "COMMENT 1" },
      { position: "middle-left", text: "COMMENT 2" },
      { position: "bottom-right", text: "COMMENT 3" },
    ],
  },
];

const image = document.querySelector("#scene-image");
const stage = document.querySelector("#photo-stage");
const trigger = document.querySelector("#image-trigger");
const annotations = document.querySelector("#annotations");
const dots = document.querySelector("#slide-dots");
const previousButton = document.querySelector("#previous-button");
const nextButton = document.querySelector("#next-button");
let activeIndex = 0;

function renderAnnotations(scene) {
  annotations.replaceChildren(
    ...scene.notes.map((note, index) => {
      const card = document.createElement("article");
      card.className = "note-card";
      card.dataset.position = note.position;
      card.style.transitionDelay = `${index * 70}ms`;

      const number = document.createElement("span");
      number.className = "note-number";
      number.textContent = `DETAIL 0${index + 1}`;

      const text = document.createElement("p");
      text.className = "note-text";
      text.textContent = note.text;

      card.append(number, text);
      return card;
    }),
  );
}

function renderDots() {
  dots.replaceChildren(
    ...scenes.map((scene, index) => {
      const button = document.createElement("button");
      button.className = "dot-button";
      button.type = "button";
      button.setAttribute("aria-label", `Show image ${index + 1}: ${scene.title}`);
      button.setAttribute("aria-current", index === activeIndex ? "true" : "false");
      button.addEventListener("click", () => showScene(index));
      return button;
    }),
  );
}

function showScene(index) {
  activeIndex = (index + scenes.length) % scenes.length;
  const scene = scenes[activeIndex];

  stage.classList.remove("has-notes");
  stage.classList.add("is-changing");
  trigger.setAttribute("aria-expanded", "false");
  trigger.setAttribute("aria-label", "Reveal notes about this image");

  document.querySelector("#scene-index").textContent = `0${activeIndex + 1}`;
  document.querySelector("#scene-count").innerHTML =
    `0${activeIndex + 1} <span>/</span> 0${scenes.length}`;
  document.querySelector("#scene-category").textContent = scene.category;
  document.querySelector("#caption-kicker").textContent = scene.kicker;
  document.querySelector("#scene-title").textContent = scene.title;
  document.querySelector("#scene-description").textContent = scene.description;
  document.querySelector("#image-credit").textContent = scene.credit;

  renderAnnotations(scene);
  renderDots();
  image.addEventListener(
    "load",
    () => stage.classList.remove("is-changing"),
    { once: true },
  );
  image.addEventListener(
    "error",
    () => {
      stage.classList.remove("is-changing");
      console.error(`Unable to load gallery image: ${scene.image}`);
    },
    { once: true },
  );
  image.src = scene.image;
  image.alt = scene.alt;
  if (image.complete) stage.classList.remove("is-changing");
}

trigger.addEventListener("click", () => {
  const isExpanded = stage.classList.toggle("has-notes");
  trigger.setAttribute("aria-expanded", String(isExpanded));
  trigger.setAttribute(
    "aria-label",
    isExpanded ? "Hide notes about this image" : "Reveal notes about this image",
  );
});

previousButton.addEventListener("click", () => showScene(activeIndex - 1));
nextButton.addEventListener("click", () => showScene(activeIndex + 1));

document.addEventListener("keydown", (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key === "ArrowLeft") showScene(activeIndex - 1);
  if (event.key === "ArrowRight") showScene(activeIndex + 1);
});

showScene(activeIndex);
