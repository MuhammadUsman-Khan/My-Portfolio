// The hero demo: three of the checks from the real projects, simplified.
{
  const examples = [
    {
      label: "ScholarFlow AI, simplified: the AI drafts an answer",
      claim: "Attention scales as O(n²), and <mark>halves training cost</mark>.",
      steps: [
        [1, "Retrieve passages from the paper"],
        [1, "Drop passages with low relevance"],
        [0, "Compare each claim with the source text"],
      ],
      verdict: "Unsupported claim flagged. Supported ones link to the page.",
    },
    {
      label: "SafeMeal, simplified: a biscuit, for someone allergic to milk",
      claim: "Wheat, sugar, <mark>whey powder</mark>. Rated: safe.",
      steps: [
        [1, "Read the ingredients from the label"],
        [1, "Look up each one in the allergen rules"],
        [0, "Whey is milk, so the rating is wrong"],
      ],
      verdict: "Changed to Avoid. Rules can only make a rating stricter.",
    },
    {
      label: "Coding agent, simplified: it wants to run",
      claim: "git commit, then <mark>git push origin main</mark>.",
      steps: [
        [1, "Run the tests in a sandbox with no network"],
        [1, "Commit: approved by a person"],
        [0, "Push: denied by a person"],
      ],
      verdict: "Nothing was pushed. Risky actions wait for approval.",
    },
  ];
  const ok = '<svg viewBox="0 0 22 22" role="img" aria-label="Passed"><circle cx="11" cy="11" r="11" fill="#11142a"/><path d="m6.5 11.4 3 3 6-6.6" fill="none" stroke="#fff" stroke-width="2.2"/></svg>';
  const caught = '<svg viewBox="0 0 22 22" role="img" aria-label="Caught"><circle cx="11" cy="11" r="11" fill="#e6f24a"/><path d="M11 5.5v7M11 15v2" stroke="#11142a" stroke-width="2.4"/></svg>';

  const panel = document.getElementById("check-panel");
  const tabs = [...document.querySelectorAll('.tabs [role="tab"]')];

  const show = (n) => {
    const e = examples[n];
    tabs.forEach((t, i) => {
      t.setAttribute("aria-selected", i === n);
      t.tabIndex = i === n ? 0 : -1;
    });
    panel.setAttribute("aria-labelledby", tabs[n].id);
    panel.innerHTML = `<p class="lab">${e.label}</p><p class="claim">${e.claim}</p>
      <ol class="steps">${e.steps.map(([pass, text], i) => `<li style="--i:${i}">${pass ? ok : caught}<span>${text}</span></li>`).join("")}</ol>
      <p class="verdict">${e.verdict}</p>`;
    panel.classList.remove("run");
    void panel.offsetWidth; // restart the animation
    panel.classList.add("run");
  };

  tabs.forEach((t, i) => {
    t.addEventListener("click", () => show(i));
    t.addEventListener("keydown", (ev) => {
      const move = { ArrowRight: 1, ArrowLeft: -1 }[ev.key];
      if (!move) return;
      const next = (i + move + tabs.length) % tabs.length;
      show(next);
      tabs[next].focus();
    });
  });
  show(0);
  document.getElementById("year").textContent = new Date().getFullYear();
}
