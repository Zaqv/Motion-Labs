addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("find");
  const wrap = document.createElement("div");
  const ghost = document.createElement("div");
  wrap.className = "suggest";
  ghost.className = "suggest-ghost";
  ghost.setAttribute("aria-hidden", "true");
  input.before(wrap);
  wrap.append(input, ghost);
  let match = "";
  const update = () => {
    const typed = input.value;
    const titles = [...document.querySelectorAll(".card h2, .card h3")].map(title => title.textContent.trim());
    match = typed ? titles.find(title => title.toLocaleLowerCase().startsWith(typed.toLocaleLowerCase())) || "" : "";
    ghost.replaceChildren();
    if (match.length <= typed.length) return;
    const hidden = document.createElement("span");
    hidden.textContent = typed;
    const rest = match.slice(typed.length);
    const tail = document.createElement("span");
    tail.textContent = rest;
    ghost.append(hidden, tail);
    const style = getComputedStyle(input);
    ghost.style.font = style.font;
    ghost.style.paddingLeft = `${parseFloat(style.paddingLeft) + parseFloat(style.borderLeftWidth)}px`;
  };
  input.addEventListener("input", update);
  input.addEventListener("keydown", event => {
    if (event.key !== "Tab" || event.shiftKey || match.length <= input.value.length) return;
    event.preventDefault();
    input.value = match;
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
});
addEventListener("pointermove", event => {
  const card = event.target.closest?.(".card");
  if (!card) return;
  const box = card.getBoundingClientRect();
  card.style.setProperty("--mx", `${event.clientX - box.left}px`);
  card.style.setProperty("--my", `${event.clientY - box.top}px`);
}, { passive: true });
