window.motionEffects = ({ make, reduced, t }) => {
  const spring = "cubic-bezier(.34,1.5,.64,1)";
  const run = (el, frames, duration, options) => el.animate(frames, { duration: reduced.matches ? 0 : duration, easing: spring, fill: "forwards", ...options });
  const box = (s, html, hint) => make(s, `<div class="fx fxn" style="touch-action:none">${html}</div>`, hint);
  const button = (label, extra = "") => `<button type="button" class="fxn-btn" style="${extra}">${label}</button>`;
  const loop = (s, action, every = 2600) => { const play = () => { s.clear(); action(); }; const repeat = () => { action(); s.wait(every, repeat); }; s.wait(700, repeat); return { play }; };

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
    decode();
    return loop(s, decode);
  }

  function weightedDrag(s) {
    const q = box(s, '<div class="fxn-weight"></div>', t("Drag and let go", "Arraste e solte", "Arrastra y suelta"));
    const el = q(".fxn-weight");
    let start = null;
    const place = (x, y, ms) => run(el, { translate: `${x}px ${y}px`, rotate: `${x / 8}deg` }, ms, { easing: ms > 500 ? spring : "ease-out" });
    s.on(el, "pointerdown", e => { s.clear(); el.setPointerCapture(e.pointerId); start = { x: e.clientX, y: e.clientY }; });
    s.on(el, "pointermove", e => { if (start) place((e.clientX - start.x) * .65, (e.clientY - start.y) * .65, 180); });
    ["pointerup", "pointercancel"].forEach(type => s.on(el, type, () => { start = null; place(0, 0, 700); }));
    return loop(s, () => { place(80, -30, 500); s.wait(600, () => place(0, 0, 700)); });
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
    const q = box(s, `<div class="fxn-toasts"></div>${button(t("Notify", "Notificar", "Avisar"), "left:90px;bottom:36px")}`, "");
    const list = q(".fxn-toasts");
    let count = 0;
    const push = () => {
      const toast = document.createElement("div");
      toast.textContent = `${t("Notification", "Notificação", "Aviso")} ${++count}`;
      list.prepend(toast);
      run(toast, [{ translate: "0 -30px", opacity: 0 }, { translate: "0 0", opacity: 1 }], 450);
      [...list.children].forEach((item, i) => { item.style.cssText = `top:${i * 16}px;scale:${1 - i * .06};z-index:${9 - i}`; });
      [...list.children].slice(3).forEach(item => item.remove());
    };
    s.on(q(".fxn-btn"), "click", push);
    return loop(s, push, 1800);
  }

  function swipeActions(s) {
    const q = box(s, `<div class="fxn-row"><span style="background:#34c759">✓</span><span style="background:#ff453a">✕</span><p>${t("Swipe me", "Me arraste", "Deslízame")}</p></div>`, t("Drag sideways", "Arraste para os lados", "Arrastra a los lados"));
    const item = q("p");
    let start = null, x = 0;
    const move = (value, ms) => { x = value; run(item, { translate: `${value}px 0` }, ms); };
    s.on(item, "pointerdown", e => { s.clear(); item.setPointerCapture(e.pointerId); start = e.clientX; });
    s.on(item, "pointermove", e => { if (start !== null) move(Math.max(-110, Math.min(110, e.clientX - start)), 60); });
    ["pointerup", "pointercancel"].forEach(type => s.on(item, type, () => { start = null; move(Math.abs(x) > 70 ? Math.sign(x) * 80 : 0, 500); }));
    return loop(s, () => { move(80, 600); s.wait(900, () => move(-80, 700)); s.wait(1900, () => move(0, 500)); }, 3200);
  }

  function drawnCheck(s) {
    const q = box(s, '<div class="fxn-mid"><svg class="fxn-check" viewBox="0 0 52 52"><circle cx="26" cy="26" r="23" pathLength="1"/><path d="M15 27l8 8 15-17" pathLength="1"/></svg></div>', t("Click to confirm", "Clique para confirmar", "Clic para confirmar"));
    const draw = () => {
      run(q("circle"), [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], 600, { easing: "ease-out" });
      run(q("path"), [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], 350, { delay: 500, fill: "both" });
      run(q("svg"), [{ scale: 1 }, { scale: 1.18 }, { scale: 1 }], 350, { delay: 850 });
    };
    s.on(q(".fxn"), "click", draw);
    return loop(s, draw);
  }

  function depthCarousel(s) {
    const q = box(s, `<div class="fxn-deck">${[1, 2, 3, 4, 5].map(n => `<div>${n}</div>`).join("")}</div>`, t("Drag or click", "Arraste ou clique", "Arrastra o haz clic"));
    const cards = [...q(".fxn-deck").children];
    let index = 2, start = 0;
    const show = () => cards.forEach((c, i) => { let d = ((i - index) % 5 + 7) % 5 - 2; run(c, { transform: `translateX(${d * 62}px) translateZ(${-Math.abs(d) * 90}px) rotateY(${-d * 32}deg)`, opacity: 1 - Math.abs(d) * .3 }, 600); c.style.zIndex = 5 - Math.abs(d); });
    s.on(q(".fxn"), "pointerdown", e => { start = e.clientX; });
    s.on(q(".fxn"), "pointerup", e => { index = (index + (e.clientX - start > 30 ? 4 : 1)) % 5; show(); });
    show();
    return loop(s, () => { index = (index + 1) % 5; show(); });
  }

  function foldDelete(s) {
    const q = box(s, '<div class="fxn-fold"></div>', t("Click an item to delete", "Clique para excluir", "Clic para borrar"));
    const list = q(".fxn-fold");
    const fill = () => { list.innerHTML = [1, 2, 3].map(n => `<p>Item ${n}</p>`).join(""); };
    const remove = item => { if (!item) return; run(item, { transform: "perspective(400px) rotateX(-95deg)", opacity: 0, height: "0px", margin: "0px", padding: "0px" }, 650, { easing: "ease-in" }).finished.then(() => item.remove(), () => {}); };
    s.on(list, "click", e => { const item = e.target.closest("p"); if (item) remove(item); else fill(); });
    fill();
    return loop(s, () => { if (!list.children.length) fill(); else remove(list.firstElementChild); }, 1500);
  }

  return [
    [liquidTheme, "Liquid theme", "Tema líquido", "clip-path · 800 ms", "A circular liquid mask spreads the light theme over the dark one. Use CSS variables for palettes and the View Transitions API when available.", "Uma máscara circular espalha o tema claro sobre o escuro. Use variáveis CSS nas paletas e View Transitions API quando houver."],
    [rollingCounter, "Rolling counter", "Contador rolante", "translateY · stagger 180 ms", "Each digit rolls vertically to its value and slows down smoothly.", "Cada algarismo rola na vertical até o valor e desacelera suavemente."],
    [textDecode, "Text decode", "Texto decodificado", "55 ms per step", "Random characters progressively resolve into the real text.", "Caracteres aleatórios viram aos poucos o texto correto."],
    [weightedDrag, "Weighted drag", "Arraste com peso", "resistance .65 · spring", "Drag with Pointer Events, move with resistance and spring back on release.", "Arraste com Pointer Events, mova com resistência e volte com mola ao soltar."],
    [fanGallery, "Fan gallery", "Galeria em leque", "22° · stagger 35 ms", "Stacked cards fan out with different rotations and collect again.", "Cartões empilhados abrem em leque e voltam a se recolher."],
    [notifications, "Notification stack", "Pilha de notificações", "max 3", "Notifications slide in, stack with depth and keep at most three visible.", "Avisos entram suaves, empilham com profundidade e mostram no máximo três."],
    [swipeActions, "Swipe actions", "Ações ao deslizar", "110 px · elastic", "Drag an item sideways to reveal approve and delete actions, with elastic return.", "Arraste o item para revelar aprovar e excluir, com retorno elástico."],
    [drawnCheck, "Drawn checkmark", "Check desenhado", "stroke-dashoffset", "Draw a circle, then the check, then pulse, using SVG stroke dash.", "Desenhe o círculo, depois o check e um pulso, com stroke-dashoffset em SVG."],
    [depthCarousel, "Depth carousel", "Carrossel 3D", "rotateY · translateZ", "Centered card stands out while side cards recede in perspective. Support drag.", "Cartão central em destaque e laterais em perspectiva. Suporte arrastar."],
    [foldDelete, "Fold delete", "Excluir dobrando", "rotateX · 650 ms", "The item folds in 3D, fades and is removed.", "O item dobra em 3D, some e é removido."]
  ];
};
