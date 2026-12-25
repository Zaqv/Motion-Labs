window.openComparison = (kind, t) => {
  const dialog = document.createElement("dialog");
  dialog.className = "compare";
  const title = { scroll: t("Smooth scroll", "Rolagem suave", "Desplazamiento suave"), balloon: t("Weighted balloon", "Balão com peso", "Globo con peso"), tabs: t("Sliding tabs", "Aba deslizante", "Pestañas deslizantes"), button: t("Elastic button", "Botão elástico", "Botón elástico"), toggle: t("Elastic toggle", "Interruptor elástico", "Interruptor elástico"), load: t("Load and reveal", "Carregar e revelar", "Cargar y revelar") }[kind];
  const pane = name => `<section><h3>${name}</h3><div class="compare-stage"></div></section>`;
  dialog.innerHTML = `<header><h2>${title}</h2><button type="button" class="ghost">${t("Close", "Fechar", "Cerrar")}</button></header><div class="compare-grid">${pane(t("Stiff", "Duro", "Rígido"))}${pane(t("Smooth", "Suave", "Suave"))}</div>`;
  document.body.append(dialog);
  const [hard, soft] = dialog.querySelectorAll(".compare-stage");
  let frame = 0;
  const loop = step => { const tick = () => { step(); frame = requestAnimationFrame(tick); }; tick(); };

  if (kind === "scroll") {
    const rows = Array.from({ length: 30 }, (_, i) => `<p><b style="background:linear-gradient(135deg,hsl(${i * 47} 70% 72%),hsl(${i * 47 + 60} 70% 52%))"></b><span></span></p>`).join("");
    hard.innerHTML = soft.innerHTML = `<div class="compare-list">${rows}</div>`;
    const a = hard.firstChild, b = soft.firstChild;
    let target = 0;
    dialog.addEventListener("wheel", event => {
      event.preventDefault();
      target = Math.max(0, Math.min(a.scrollHeight - a.clientHeight, target + event.deltaY));
      a.scrollTop = target;
    }, { passive: false });
    let current = 0;
    loop(() => { current += (target - current) * .1; b.scrollTop = current; });
  } else if (kind === "balloon") {
    hard.innerHTML = soft.innerHTML = '<div class="compare-slider"><output>50</output><input type="range" value="50" aria-label="Value"></div>';
    const inputs = dialog.querySelectorAll("input"), bubbles = dialog.querySelectorAll("output");
    let value = 50, position = 50, speed = 0;
    inputs.forEach(input => input.addEventListener("input", () => { value = +input.value; inputs.forEach(other => { other.value = value; }); }));
    loop(() => {
      speed = (speed + (value - position) * .04) * .8;
      position += speed;
      [value, position].forEach((point, i) => {
        bubbles[i].textContent = value;
        bubbles[i].style.left = `${point}%`;
        bubbles[i].style.rotate = i ? `${Math.max(-30, Math.min(30, -speed * 8))}deg` : "0deg";
      });
    });
  } else if (kind === "tabs") {
    const names = [t("Day", "Dia", "Día"), t("Week", "Semana", "Semana"), t("Month", "Mês", "Mes")];
    hard.innerHTML = soft.innerHTML = `<div class="compare-tabs"><i></i>${names.map((name, i) => `<button type="button" data-i="${i}">${name}</button>`).join("")}</div>`;
    soft.firstChild.classList.add("soft");
    let previous = 0;
    const select = index => dialog.querySelectorAll(".compare-tabs").forEach(bar => {
      const pill = bar.querySelector("i");
      pill.style.transition = index > previous ? "right .25s cubic-bezier(.3,1.3,.5,1),left .55s cubic-bezier(.3,1.2,.5,1)" : "left .25s cubic-bezier(.3,1.3,.5,1),right .55s cubic-bezier(.3,1.2,.5,1)";
      if (!bar.classList.contains("soft")) pill.style.transition = "none";
      pill.style.left = `${index * 33.333}%`;
      pill.style.right = `${(2 - index) * 33.333}%`;
      bar.querySelectorAll("button").forEach((button, i) => button.setAttribute("aria-selected", i === index));
    });
    select(0);
    dialog.querySelectorAll(".compare-tabs button").forEach(button => button.addEventListener("click", () => { select(+button.dataset.i); previous = +button.dataset.i; }));
  } else if (kind === "toggle") {
    hard.innerHTML = soft.innerHTML = '<button type="button" class="compare-toggle" aria-pressed="false" aria-label="Toggle"><i></i></button>';
    soft.firstChild.classList.add("soft");
    dialog.querySelectorAll(".compare-toggle").forEach(button => button.addEventListener("click", () => {
      button.setAttribute("aria-pressed", button.getAttribute("aria-pressed") !== "true");
      if (button.classList.contains("soft")) button.firstChild.animate([{ scale: "1 1" }, { scale: "1.6 .8" }, { scale: ".9 1.1" }, { scale: "1 1" }], { duration: 520, easing: "ease-out" });
    }));
  } else if (kind === "load") {
    let timer = 0;
    const lines = '<div class="compare-load"><b></b><b></b><b></b><b></b></div>';
    const run = () => {
      clearTimeout(timer);
      hard.innerHTML = soft.innerHTML = lines;
      hard.firstChild.style.visibility = "hidden";
      soft.firstChild.classList.add("waiting");
      timer = setTimeout(() => {
        hard.firstChild.style.visibility = "";
        soft.firstChild.classList.remove("waiting");
        [...soft.firstChild.children].forEach((line, i) => line.animate([{ opacity: 0, translate: "0 16px" }, { opacity: 1, translate: "0 0" }], { duration: 600, delay: i * 130, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" }));
      }, 1400);
    };
    run();
    dialog.querySelector(".compare-grid").addEventListener("click", run);
  } else {
    hard.innerHTML = soft.innerHTML = `<button type="button" class="compare-button">${t("Press me", "Aperte", "Púlsame")}</button>`;
    soft.firstChild.addEventListener("click", () => soft.firstChild.animate([{ scale: "1 1" }, { scale: "1.16 .78" }, { scale: ".9 1.14" }, { scale: "1.06 .95" }, { scale: ".98 1.02" }, { scale: "1 1" }], { duration: 650, easing: "ease-out" }));
  }

  dialog.querySelector("header button").addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () => { cancelAnimationFrame(frame); dialog.remove(); });
  dialog.showModal();
};
