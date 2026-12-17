// The reader uses the same bilingual record as the homepage.
(() => {
  const dialog = document.getElementById("cvReader");
  if (!dialog.showModal) return;

  function addEntry(container, source, selectors) {
    const entry = document.createElement("div");
    entry.className = "cv-entry";
    for (const selector of selectors) {
      const original = source.querySelector(selector);
      if (original) entry.append(original.cloneNode(true));
    }
    container.append(entry);
  }

  for (const [section, id] of [["education", "cvEducation"], ["positions", "cvPositions"]]) {
    const container = document.getElementById(id);
    for (const item of document.querySelectorAll('[data-cv-section="' + section + '"]')) {
      addEntry(container, item, [".tl__period", ".tl__org", ".tl__role", ".tl__desc"]);
    }
  }
  for (const paper of document.querySelectorAll(".pub")) {
    addEntry(document.getElementById("cvPapers"), paper, ["h3", ".pub__authors", ".pub__venue", ".pub__flag"]);
  }

  const submissions = document.querySelector("#publications .submitted-papers");
  if (submissions) document.getElementById("cvPapers").append(submissions.cloneNode(true));

  const trigger = document.getElementById("openCV");
  trigger.removeAttribute("download");
  trigger.removeAttribute("target");
  trigger.href = "#cvReader";
  trigger.setAttribute("aria-haspopup", "dialog");
  trigger.querySelector('[lang="en"]').textContent = "Read CV";
  trigger.querySelector('[lang="zh"]').textContent = "阅读简历";
  trigger.querySelector("svg").remove();
  trigger.addEventListener("click", (event) => {
    event.preventDefault();
    dialog.showModal();
    dialog.scrollTop = 0;
  });
  document.getElementById("cvPrint").addEventListener("click", () => window.print());
  dialog.addEventListener("keydown", (event) => event.stopPropagation());
})();
