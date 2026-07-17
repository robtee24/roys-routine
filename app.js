const steps = [
  {
    category: "First things first",
    title: "Get the bath ready",
    summary: "Fill the tub with just a few inches of comfortably warm water.",
    safety: "Keep a hand on Roy at all times while he is in the bath.",
    icon: "bath",
    details: [
      "The little seal temperature reader should be around 100°F.",
      "If the reader is not working, test the water with your hand — comfortably warm, not hot.",
      "Set out the towel and outfit before bringing him into the bathroom."
    ]
  },
  {
    category: "Bath time",
    title: "A little splash and play",
    summary: "Put Roy in the tub and let him enjoy his bath toys for a little while.",
    safety: "Keep a hand on Roy at all times while he is in the bath.",
    icon: "bubbles",
    details: [
      "He can sit in the bathtub or in his little Angelcare seat.",
      "Use the cup to wet him; he is okay with water on his face.",
      "Use a washcloth and soap to clean his bottom.",
      "No need to wash his hair."
    ]
  },
  {
    category: "After the bath",
    title: "Dry off & head to his room",
    summary: "Wrap him in his towel, bring him to his room, and dry him very well.",
    safety: "Dry carefully in all his little rolls and creases.",
    icon: "towel",
    details: [
      "Close his door and place him on the changing table.",
      "Tap the outer top edge of the Hatch once to start bedtime music.",
      "Make sure he is dry before continuing."
    ]
  },
  {
    category: "Care time",
    title: "Probiotic, diaper & lotion",
    summary: "Take care of his nighttime diaper and give him a little baby massage.",
    safety: "Shake the probiotic bottle for 10 seconds before giving Roy 5 drops.",
    icon: "heart",
    details: [
      "Put on his nighttime diaper.",
      "Use any of the lotions for a gentle baby massage.",
      "You can sit him up while applying lotion and brush his hair.",
      "Pick him up and hang the towel on his closet door knob."
    ]
  },
  {
    category: "Getting cozy",
    title: "Pajamas & sleep sack",
    summary: "Lay out his sleep sack, put on his pajamas, then zip him into the sack.",
    safety: "Make sure Roy is comfortable and fully dry before getting him dressed.",
    icon: "moon",
    details: [
      "Lay the sleep sack down first with pajamas on top.",
      "Put on his pajamas.",
      "Zip him into his sleep sack."
    ]
  },
  {
    category: "Wind down",
    title: "Offer his bedtime bottle",
    summary: "Sit down with Roy, offer his bottle, and burp him as needed.",
    safety: "It is okay if he does not finish the whole bottle.",
    icon: "bottle",
    details: [
      "Give him a pacifier after his bottle.",
      "When he pops off and turns his face in, he is likely ready for sleep.",
      "If he still has energy, read him a book, say bedtime prayers, or hold and rock him until very sleepy."
    ]
  },
  {
    category: "Sleepy time",
    title: "Help him settle",
    summary: "Give Roy a moment to get very sleepy in your arms before laying him down.",
    safety: "If he needs more comfort, it is always okay to pause and rock him.",
    icon: "book",
    details: [
      "You can read him a book.",
      "He may want to lay his head on your chest or shoulder.",
      "Say bedtime prayers — whatever you’d like.",
      "Hold or rock him until he is very sleepy."
    ]
  },
  {
    category: "Goodnight",
    title: "Put Roy to bed",
    summary: "Switch the Hatch to brown noise, lay Roy in his crib, and turn on the baby monitor.",
    safety: "Lay him on his back in the crib.",
    icon: "crib",
    details: [
      "Once he is almost asleep, tap the outer top edge of the Hatch; it should switch from music to brown noise.",
      "Draw the curtains connecting the rooms.",
      "If he cries, pick him up, comfort him until calm, then try laying him back in the crib.",
      "Relax — there is no need to let him cry."
    ]
  }
];

const icons = {
  bath: '<svg viewBox="0 0 48 48"><path d="M8 25h32v7c0 5-4 9-9 9H17c-5 0-9-4-9-9v-7Z"/><path d="M5 25h38M14 21v-4a4 4 0 0 1 4-4h3"/><path d="M9 41v3M39 41v3"/></svg>',
  bubbles: '<svg viewBox="0 0 48 48"><circle cx="16" cy="16" r="5"/><circle cx="30" cy="11" r="3"/><circle cx="31" cy="25" r="8"/><circle cx="17" cy="33" r="4"/></svg>',
  towel: '<svg viewBox="0 0 48 48"><path d="M12 8h24v32H12z"/><path d="m12 40 24-32M19 8l17 18"/></svg>',
  heart: '<svg viewBox="0 0 48 48"><path d="M24 39S9 30 9 19a8 8 0 0 1 15-4 8 8 0 0 1 15 4c0 11-15 20-15 20Z"/></svg>',
  moon: '<svg viewBox="0 0 48 48"><path d="M34 35A16 16 0 0 1 16 12 16 16 0 1 0 34 35Z"/></svg>',
  bottle: '<svg viewBox="0 0 48 48"><path d="M19 7h10v7l4 4v21a4 4 0 0 1-4 4H19a4 4 0 0 1-4-4V18l4-4V7Z"/><path d="M19 7h10M15 25h18"/></svg>',
  book: '<svg viewBox="0 0 48 48"><path d="M24 12c-5-5-13-4-16-2v26c5-3 12-2 16 2 4-4 11-5 16-2V10c-3-2-11-3-16 2Z"/><path d="M24 12v26"/></svg>',
  crib: '<svg viewBox="0 0 48 48"><path d="M9 17h30v22H9zM9 25h30M15 17v22M33 17v22M12 39v4M36 39v4"/></svg>'
};

let currentStep = Number(localStorage.getItem("roys-routine-step")) || 0;
currentStep = Math.min(Math.max(currentStep, 0), steps.length);
let completionTimer;

const ui = {
  card: document.querySelector("#step-card"),
  number: document.querySelector("#step-number"),
  category: document.querySelector("#step-category"),
  icon: document.querySelector("#step-icon"),
  title: document.querySelector("#step-title"),
  summary: document.querySelector("#step-summary"),
  safetyText: document.querySelector("#safety-text"),
  details: document.querySelector("#step-details"),
  detailsToggle: document.querySelector("#details-toggle"),
  progressLabel: document.querySelector("#progress-label"),
  progressPercent: document.querySelector("#progress-percent"),
  progressTrack: document.querySelector(".progress-track"),
  progressFill: document.querySelector("#progress-fill"),
  complete: document.querySelector("#complete-button"),
  back: document.querySelector("#back-button"),
  allStepsList: document.querySelector("#all-steps-list"),
  allStepsDialog: document.querySelector("#all-steps-dialog"),
  timeline: document.querySelector("#timeline-button"),
  timelineDialog: document.querySelector("#timeline-dialog"),
  help: document.querySelector("#help-button"),
  helpDialog: document.querySelector("#help-dialog"),
  celebration: document.querySelector("#completion-celebration"),
  actions: document.querySelector(".actions"),
  footer: document.querySelector(".footer-note"),
};

function render() {
  const isDone = currentStep === steps.length;
  const percent = Math.round((currentStep / steps.length) * 100);
  ui.progressFill.style.width = `${percent}%`;
  ui.progressTrack.setAttribute("aria-valuenow", currentStep);
  ui.progressPercent.textContent = `${percent}% complete`;

  if (isDone) {
    ui.progressLabel.textContent = "Bedtime routine complete";
    ui.card.replaceWith(document.querySelector("#complete-template").content.cloneNode(true));
    ui.actions.innerHTML = '<button class="button button-secondary full-width" id="restart-button">Start again</button>';
    ui.footer.textContent = "Roy’s routine is saved and ready for the next babysitter.";
    document.querySelector("#restart-button").addEventListener("click", restart);
    return;
  }

  const step = steps[currentStep];
  ui.back.disabled = currentStep === 0;
  ui.complete.disabled = false;
  ui.complete.innerHTML = "<span>Mark step complete</span>";
  ui.progressLabel.textContent = `Step ${currentStep + 1} of ${steps.length}`;
  ui.number.textContent = String(currentStep + 1).padStart(2, "0");
  ui.category.textContent = step.category;
  ui.icon.innerHTML = icons[step.icon];
  ui.title.textContent = step.title;
  ui.summary.textContent = step.summary;
  ui.safetyText.textContent = step.safety;
  ui.details.innerHTML = `<ul>${step.details.map((detail) => `<li>${detail}</li>`).join("")}</ul>`;
  ui.details.hidden = true;
  ui.detailsToggle.setAttribute("aria-expanded", "false");
  ui.detailsToggle.firstChild.textContent = "See step details";
  renderAllSteps();
}

function renderAllSteps() {
  ui.allStepsList.innerHTML = steps.map((step, index) => `
    <li class="${index === currentStep ? "is-current" : ""}">
      <strong>${step.title}</strong>
      <span>${index < currentStep ? "Completed" : index === currentStep ? "You are here" : step.summary}</span>
    </li>
  `).join("");
}

function completeStep() {
  if (completionTimer) return;

  ui.complete.disabled = true;
  ui.complete.textContent = "Step marked complete";
  ui.celebration.hidden = false;
  completionTimer = window.setTimeout(() => {
    ui.celebration.hidden = true;
    completionTimer = undefined;
    currentStep += 1;
    localStorage.setItem("roys-routine-step", currentStep);
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, 1250);
}

function goBack() {
  if (currentStep === 0) return;
  currentStep -= 1;
  localStorage.setItem("roys-routine-step", currentStep);
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function restart(event) {
  event.preventDefault();
  currentStep = 0;
  localStorage.removeItem("roys-routine-step");
  window.location.reload();
}

ui.complete.addEventListener("click", completeStep);
ui.back.addEventListener("click", goBack);
ui.timeline.addEventListener("click", () => ui.timelineDialog.showModal());
ui.help.addEventListener("click", () => ui.helpDialog.showModal());
document.querySelector("#open-fussy-tips").addEventListener("click", () => {
  ui.timelineDialog.close();
  ui.helpDialog.showModal();
});
document.querySelector("#open-all-steps").addEventListener("click", () => {
  ui.timelineDialog.close();
  ui.allStepsDialog.showModal();
});
ui.detailsToggle.addEventListener("click", () => {
  const isOpen = ui.detailsToggle.getAttribute("aria-expanded") === "true";
  ui.detailsToggle.setAttribute("aria-expanded", String(!isOpen));
  ui.detailsToggle.firstChild.textContent = isOpen ? "See step details" : "Hide step details";
  ui.details.hidden = isOpen;
});
document.querySelectorAll("[data-close-dialog]").forEach((button) => {
  button.addEventListener("click", () => document.querySelector(`#${button.dataset.closeDialog}`).close());
});
document.querySelector(".brand").addEventListener("click", restart);

render();
