addEventListener("DOMContentLoaded", () => {
  const added = ["Elastic button", "Hold to confirm", "Magnetic button", "Elastic toggle", "Sliding tabs", "Load and reveal", "Button to progress", "Menu born from button", "Expanding search", "Weighted balloon", "Liquid heart", "Exploded view", "Spotlight cursor", "Particle portrait", "Scroll fill", "Smooth typing", "3D parallax", "Grid hover glow", "Smooth scroll", "Cute typing", "3D tilt", "Liquid theme", "Rolling counter", "Text decode", "Weighted drag", "Fan gallery", "Notification stack", "Slide to accept", "Drawn checkmark", "Depth carousel"];
  const hard = ["Exploded view", "Particle portrait", "Grid hover glow", "Weighted drag", "Depth carousel", "Weighted balloon", "Liquid heart"];
  const simple = ["Elastic button", "Elastic toggle", "Cute typing", "Smooth typing", "Text decode", "Fan gallery", "Drawn checkmark", "Rolling counter", "Hold to confirm"];
  const level = name => hard.includes(name) ? 3 : simple.includes(name) ? 1 : 2;
  const rank = { default: () => 0, recent: name => -added.indexOf(name), oldest: name => added.indexOf(name), simple: level, hard: name => -level(name) };
  const words = { en: ["Default", "Recently added", "Oldest", "Simplest", "Hardest"], pt: ["Padrão", "Mais recentes", "Mais antigos", "Mais simples", "Mais difíceis"], es: ["Predeterminado", "Más recientes", "Más antiguos", "Más simples", "Más difíciles"] };
  const wrap = document.createElement("div");
  wrap.className = "funnel";
  wrap.innerHTML = `<button type="button" class="ghost" aria-label="Sort" aria-expanded="false"><svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M2 3h12L9.5 8.5V13l-3-1.5v-3z"/></svg></button><div class="funnel-menu" hidden></div>`;
  document.querySelector(".tools").prepend(wrap);
  const [button, menu] = wrap.children;
  button.addEventListener("click", () => {
    const labels = words[document.documentElement.lang.slice(0, 2)] || words.en;
    menu.replaceChildren(...Object.keys(rank).map((key, i) => {
      const option = document.createElement("button");
      option.type = "button";
      option.textContent = labels[i];
      option.addEventListener("click", () => {
        document.querySelectorAll(".card[data-name]").forEach(card => { card.style.order = rank[key](card.dataset.name); });
        menu.hidden = true;
        button.setAttribute("aria-expanded", "false");
      });
      return option;
    }));
    menu.hidden = !menu.hidden;
    button.setAttribute("aria-expanded", String(!menu.hidden));
  });
});
