// Match by role across layouts and by dataset across experiments.
// The browser interpolates each named layer's bounds in either direction.
const roles = {
  heading: "#slide-title",
  chapter: ".section-label, .cover-course",
  insight: ".takeaway, .cover-question, .closing p, .report-figure figcaption",
  visual: ".timeline, .deck-table, .history, .flow, .report-figure img, .data-process, .data-summary, .label-plot, .trend-plot",
  legend: ".results-chart figcaption, .ablation figcaption",
  axis: ".result-axis",
  wins: ".win-count",
};

export function morphLayers(stage, previous) {
  const names = new Map();
  function register(node, name) {
    if (!node) return;
    const text = name === "visual" ? null : node.textContent;
    names.set(name, text);
    // Leave unmatched arrivals to the slide's own reveal animations.
    if (previous && !previous.has(name)) return;
    node.style.viewTransitionName = "morph-" + name;
    if (name.startsWith("bar-")) {
      node.style.viewTransitionClass = "chart-bar";
    } else if (previous && text !== previous.get(name)) {
      node.style.viewTransitionClass = "changed-text";
    }
    if (previous) node.dataset.matched = "";
  }

  for (const [name, selector] of Object.entries(roles)) {
    register(stage.querySelector(selector), name);
  }
  stage.querySelectorAll(".text-pair > div, .data-list > div").forEach((row, i) => {
    register(row, "line-" + i);
  });
  stage.querySelectorAll("[data-study]").forEach((row) => {
    const id = row.dataset.study;
    register(row.firstElementChild, "label-" + id);
    register(
      row.querySelector(".result-track > span, .ablation-track i"),
      "bar-" + id,
    );
    register(row.querySelector(".zero"), "zero-" + id);
    register(row.querySelector("strong"), "auc-" + id);
    register(row.querySelector("strong + strong"), "acc-" + id);
    if (previous?.has("label-" + id)) row.dataset.sharedStudy = "";
  });
  return names;
}
