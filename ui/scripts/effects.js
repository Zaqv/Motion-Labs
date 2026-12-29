window.motionEffects = ({ make, reduced, t }) => {
  const spring = "cubic-bezier(.34,1.5,.64,1)";
  const run = (el, frames, duration, options) => el.animate(frames, { duration: reduced.matches ? 0 : duration, easing: spring, fill: "forwards", ...options });
  const box = (s, html, hint) => make(s, `<div class="fx fxn" style="touch-action:none">${html}</div>`, hint);
  const button = (label, extra = "") => `<button type="button" class="fxn-btn" style="${extra}">${label}</button>`;
  const loop = () => ({ play: () => {} });
  const check = '<svg class="check draw" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

  function liquidTheme(s) {
    const q = box(s, `<div class="fxn-theme"><b>Aa</b></div><div class="fxn-theme light"><b>Aa</b></div>${button(t("Toggle theme", "Trocar tema", "Cambiar tema"), "left:90px;bottom:36px")}`, "");
    const light = q(".light");
    let on = false;
    light.style.clipPath = "circle(0 at 50% 85%)";
    const toggle = () => { on = !on; run(light, { clipPath: `circle(${on ? 150 : 0}% at 50% 85%)` }, 800, { easing: "cubic-bezier(.7,0,.2,1)" }); };
    s.on(q(".fxn-btn"), "click", toggle);
    return loop(s, toggle);
  }

  function rollingCounter(s) {
    const strip = "0123456789".split("").map(n => `<i>${n}</i>`).join("");
    const q = box(s, `<div class="fxn-count">${`<span><em>${strip}</em></span>`.repeat(5)}</div>`, t("Click for a new value", "Clique para novo valor", "Clic para otro valor"));
    const digits = [...q(".fxn-count").querySelectorAll("em")];
    const roll = () => digits.forEach((el, i) => run(el, { transform: `translateY(${-Math.floor(Math.random() * 10) * 48}px)` }, 900 + i * 180, { easing: "cubic-bezier(.16,1,.3,1)" }));
    s.on(q(".fxn"), "click", roll);
    return loop(s, roll);
  }

  function textDecode(s) {
    const word = "MOTION LABS";
    const q = box(s, '<div class="fxn-mid"><output class="fxn-code"></output></div>', t("Click to decode", "Clique para decodificar", "Clic para descifrar"));
    const out = q("output");
    const decode = () => {
      for (let step = 0; step <= 24; step++) s.wait(reduced.matches ? 0 : step * 55, () => { out.textContent = [...word].map((c, i) => i < step / 2 || c === " " ? c : "#$%&01<>/"[Math.floor(Math.random() * 10)]).join(""); });
    };
    s.on(q(".fxn"), "click", () => { s.clear(); decode(); });
    out.textContent = word;
    return loop();
  }

  function weightedDrag(s) {
    const q = box(s, `<div class="fxn-list">${["Aurora", "Tide", "Ember", "Cloud"].map((name, i) => `<p><b style="background:hsl(${i * 70} 65% 65%)"></b>${name}</p>`).join("")}</div>`, t("Drag a card to reorder", "Arraste um cartão para reordenar", "Arrastra una tarjeta"));
    const rows = [...q(".fxn-list").children];
    const layout = skip => rows.forEach((row, i) => { if (row !== skip) row.style.top = `${i * 52}px`; });
    let held = null, startY = 0, startTop = 0;
    rows.forEach(row => {
      s.on(row, "pointerdown", e => { row.setPointerCapture(e.pointerId); held = row; startY = e.clientY; startTop = rows.indexOf(row) * 52; row.classList.add("held"); });
      s.on(row, "pointermove", e => {
        if (held !== row) return;
        const top = Math.max(-10, Math.min(166, startTop + e.clientY - startY));
        row.style.top = `${top}px`;
        rows.splice(rows.indexOf(row), 1);
        rows.splice(Math.max(0, Math.min(3, Math.round(top / 52))), 0, row);
        layout(row);
      });
      ["pointerup", "pointercancel"].forEach(type => s.on(row, type, () => { held = null; row.classList.remove("held"); layout(); }));
    });
    layout();
    return loop();
  }

  function fanGallery(s) {
    const q = box(s, [0, 1, 2, 3, 4].map(i => `<div class="fxn-fan" style="background:hsl(${200 + i * 35} 60% 65%)"></div>`).join(""), t("Click to fan out", "Clique para abrir", "Clic para abrir"));
    const cards = [...q(".fxn").querySelectorAll(".fxn-fan")];
    let open = false;
    const toggle = () => { open = !open; cards.forEach((c, i) => run(c, { rotate: `${open ? (i - 2) * 22 : (i - 2) * 2}deg` }, 600, { delay: i * 35 })); };
    s.on(q(".fxn"), "click", toggle);
    return loop(s, toggle);
  }

  function notifications(s) {
    const q = box(s, `<div class="fxn-toasts">${[1, 2, 3].map(n => `<div>${t("Notification", "Notificação", "Aviso")} ${n}</div>`).join("")}</div>`, t("Click to expand", "Clique para abrir", "Clic para abrir"));
    const toasts = [...q(".fxn-toasts").children];
    let open = false;
    const layout = () => toasts.forEach((item, i) => { item.style.cssText = `top:${i * (open ? 64 : 12)}px;scale:${open ? 1 : 1 - i * .07};z-index:${9 - i};transition-delay:${i * 50}ms`; });
    s.on(q(".fxn"), "click", () => { open = !open; layout(); });
    layout();
    return loop();
  }

  function slideAccept(s) {
    const q = box(s, `<div class="fxn-slide"><span>${t("Slide to accept", "Deslize para aceitar", "Desliza para aceptar")}</span><i>›</i></div>`, t("Hold and slide", "Segure e deslize", "Mantén y desliza"));
    const track = q(".fxn-slide"), knob = q("i");
    let start = null, x = 0, done = false;
    const limit = () => track.clientWidth - 60;
    const set = value => { x = value; knob.style.translate = `${value}px 0`; q("span").style.opacity = 1 - value / limit(); };
    s.on(knob, "pointerdown", e => { if (done) return; knob.setPointerCapture(e.pointerId); start = e.clientX; knob.style.transition = "none"; });
    s.on(knob, "pointermove", e => { if (start !== null) set(Math.max(0, Math.min(limit(), e.clientX - start))); });
    ["pointerup", "pointercancel"].forEach(type => s.on(knob, type, () => {
      if (start === null) return;
      start = null;
      knob.style.transition = "";
      done = x > limit() * .85;
      set(done ? limit() : 0);
      if (done) { track.classList.add("accepted"); knob.innerHTML = check; }
    }));
    s.on(track, "dblclick", () => { done = false; track.classList.remove("accepted"); knob.textContent = "›"; set(0); });
    return loop();
  }

  function drawnCheck(s) {
    const q = box(s, '<div class="fxn-mid"><svg class="fxn-check" viewBox="0 0 52 52"><circle class="fill" cx="26" cy="26" r="23"/><circle class="ring" cx="26" cy="26" r="23" pathLength="1"/><path d="M15 27l8 8 15-17" pathLength="1"/></svg></div>', t("Click to confirm", "Clique para confirmar", "Clic para confirmar"));
    s.on(q(".fxn"), "click", () => {
      const draw = [{ strokeDashoffset: 1, opacity: 1 }, { strokeDashoffset: 0, opacity: 1 }];
      [q(".fill"), q("path"), q(".ring")].forEach(el => el.getAnimations().forEach(a => a.cancel()));
      run(q(".ring"), draw, 700, { easing: "ease-in-out" });
      run(q(".fill"), [{ scale: 0, opacity: 0 }, { scale: 1, opacity: 1 }], 400, { delay: 650, fill: "both" });
      run(q("path"), draw, 350, { delay: 950, easing: "ease-out" });
      run(q("svg"), [{ scale: "1 1" }, { scale: "1.2 .85" }, { scale: ".92 1.1" }, { scale: "1.04 .97" }, { scale: "1 1" }], 600, { delay: 1150, easing: "ease-out" });
    });
    return loop();
  }

  function depthCarousel(s) {
    const q = box(s, `<div class="fxn-deck">${[1, 2, 3, 4, 5].map(n => `<div>${n}</div>`).join("")}</div>`, t("Drag or click", "Arraste ou clique", "Arrastra o haz clic"));
    const cards = [...q(".fxn-deck").children];
    let index = 2, start = 0;
    const show = () => cards.forEach((c, i) => { let d = ((i - index) % 5 + 7) % 5 - 2; run(c, { transform: `translateX(${d * 104}px) translateZ(${-Math.abs(d) * 90}px) rotateY(${-d * 32}deg)`, opacity: 1 - Math.abs(d) * .3 }, 600); c.style.zIndex = 5 - Math.abs(d); });
    s.on(q(".fxn"), "pointerdown", e => { start = e.clientX; });
    s.on(q(".fxn"), "pointerup", e => { index = (index + (e.clientX - start > 30 ? 4 : 1)) % 5; show(); });
    show();
    return loop(s, () => { index = (index + 1) % 5; show(); });
  }

  return [
    [liquidTheme, "Liquid theme", "Tema líquido", "clip-path · 800 ms", "A circular liquid mask spreads the light theme over the dark one. Use CSS variables for palettes and the View Transitions API when available.", "Uma máscara circular espalha o tema claro sobre o escuro. Use variáveis CSS nas paletas e View Transitions API quando houver."],
    [rollingCounter, "Rolling counter", "Contador rolante", "translateY · stagger 180 ms", "Each digit rolls vertically to its value and slows down smoothly.", "Cada algarismo rola na vertical até o valor e desacelera suavemente."],
    [textDecode, "Text decode", "Texto decodificado", "55 ms per step", "Random characters progressively resolve into the real text.", "Caracteres aleatórios viram aos poucos o texto correto."],
    [weightedDrag, "Weighted drag", "Arraste com peso", "reorder · spring", "Drag a list card with weight and drop it in a new position while the others move aside with a spring.", "Arraste um cartão da lista com peso e solte em nova posição enquanto os outros abrem espaço com mola."],
    [fanGallery, "Fan gallery", "Galeria em leque", "22° · stagger 35 ms", "Stacked cards fan out with different rotations and collect again.", "Cartões empilhados abrem em leque e voltam a se recolher."],
    [notifications, "Notification stack", "Pilha de notificações", "max 3", "Notifications slide in, stack with depth and keep at most three visible.", "Avisos entram suaves, empilham com profundidade e mostram no máximo três."],
    [slideAccept, "Slide to accept", "Deslizar para aceitar", "threshold 85%", "Hold the knob and slide to the end to accept, like answering a phone call. Snap back below 85 percent and finish with a springy check.", "Segure o botão e deslize até o fim para aceitar, como atender uma ligação. Volte abaixo de 85 por cento e conclua com um check molenga."],
    [drawnCheck, "Drawn checkmark", "Check desenhado", "stroke-dashoffset", "Draw a circle, then the check, then pulse, using SVG stroke dash.", "Desenhe o círculo, depois o check e um pulso, com stroke-dashoffset em SVG."],
    [depthCarousel, "Depth carousel", "Carrossel 3D", "rotateY · translateZ", "Centered card stands out while side cards recede in perspective. Support drag.", "Cartão central em destaque e laterais em perspectiva. Suporte arrastar."]
  ];
};
