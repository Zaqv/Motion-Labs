(() => {
  const systemReduced = matchMedia("(prefers-reduced-motion: reduce)");
  const readSetting = (key, fallback) => {
    try { return localStorage.getItem("motion-labs-" + key) ?? fallback; } catch { return fallback; }
  };
  const saveSetting = (key, value) => {
    try { localStorage.setItem("motion-labs-" + key, value); } catch {}
  };
  let presenceEnabled = readSetting("presence", "on") === "on";
  const motionReduced = false;
  let preferredLanguage = readSetting("language", "auto");
  const reduced = { get matches() { return systemReduced.matches || motionReduced; } };
  const applyMotionSetting = () => document.documentElement.classList.toggle("reduce-motion", motionReduced);
  applyMotionSetting();
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const lerp = (a, b, t) => a + (b - a) * t;
  let uid = 0;
  const PROFILE_URL = "";
  const languages = ["en", "pt", "pt-pt", "es", "ru", "ja", "zh", "ko", "de", "th"];
  const detectLanguage = () => {
    const primary = navigator.languages?.[0] || navigator.language || "";
    if (/^pt[-_]PT/i.test(primary)) return "pt-pt";
    if (/^pt(?:[-_]|$)/i.test(primary)) return "pt";
    const code = primary.slice(0, 2).toLowerCase();
    if (window.MOTION_LOCALES[code]) return code;
    if (/^es(?:[-_]|$)/i.test(primary)) return "es";
    return "en";
  };
  let lang = languages.includes(preferredLanguage) ? preferredLanguage : detectLanguage();
  const spanishText = {
    "Press me":"Púlsame", "0 clicks":"0 clics", "1 click":"1 clic", "clicks":"clics",
    "Hold to delete":"Mantén para eliminar", "Release early to cancel":"Suelta antes para cancelar", "Deleted":"Eliminado", "Tap to start over":"Toca para empezar de nuevo",
    "Come closer":"Acércate", "Pull radius: 115 px":"Radio de atracción: 115 px", "Day":"Día", "Week":"Semana", "Month":"Mes", "1,284":"1.284", "9,610":"9.610", "38,402":"38.402", "visits today":"visitas hoy", "visits in 7 days":"visitas en 7 días", "visits in 30 days":"visitas en 30 días", "Sample data":"Datos de ejemplo",
    "Designs transitions that explain the interface before the text does.":"Diseña transiciones que explican la interfaz antes que el texto.", "Prototype":"Prototipo", "Easing":"Suavizado", "Skeleton":"Esqueleto", "Load":"Cargar", "Loading":"Cargando", "Reload":"Volver a cargar", "Publish project":"Publicar proyecto", "Ready to publish":"Listo para publicar", "Published. Tap to repeat.":"Publicado. Toca para repetir.", "Uploading":"Subiendo", "Rename":"Cambiar nombre", "Duplicate":"Duplicar", "Share":"Compartir", "Archive":"Archivar", "Delete":"Eliminar", "Options":"Opciones", "Selected":"Seleccionado",
    "Elastic button":"Botón elástico", "Context menu":"Menú contextual", "Sliding tabs":"Pestañas deslizantes", "Liquid heart":"Corazón líquido", "Open search":"Abrir búsqueda", "Search component":"Buscar componente", "Close search":"Cerrar búsqueda", "Tap the magnifier":"Toca la lupa", "Nothing found. Try another term.":"No se encontró nada. Prueba otra búsqueda.", "Esc closes":"Esc para cerrar", "heart":"corazón", "Drag fast and let go":"Arrastra rápido y suelta", "Like":"Me gusta", "Tap to like":"Toca para indicar que te gusta", "Liked. Tap to drain.":"Te gusta. Toca para vaciar.", "Amount":"Cantidad", "Tap to switch":"Toca para cambiar", "Hover or tap":"Pasa el cursor o toca", "Hidden<br>message":"Mensaje<br>oculto", "Move to reveal":"Muévete para revelar", "Scatter the face":"Dispersa el rostro", "Scroll here":"Desplázate aquí", "Move for depth":"Muévete para ver la profundidad", "Write something":"Escribe algo", "Type here":"Escribe aquí", "Smooth, not robotic.":"Suave, sin parecer robótico.", "Volume":"Volumen",
    "PERSONALIZE BEFORE SENDING":"PERSONALIZA ANTES DE ENVIAR", "My project: [website, app, game, portfolio, store...]":"Mi proyecto: [sitio web, app, juego, portafolio, tienda...]", "Platform: [HTML, React, Roblox Studio...]":"Plataforma: [HTML, React, Roblox Studio...]", "Colors and fonts: [...]":"Colores y fuentes: [...]", "Texts and images: [...]":"Textos e imágenes: [...]", "Where the effect goes: [...]":"Dónde se usa el efecto: [...]", "EFFECT:":"EFECTO:", "Colors, sizes and texts above are examples. Adapt them to my project. If information is missing, ask first. Deliver complete, responsive code with touch support.":"Los colores, tamaños y textos son ejemplos. Adáptalos a mi proyecto. Si falta información, pregunta primero. Entrega el código completo y adaptable, con soporte táctil.",
    "✓ Prompt copied to your clipboard!":"✓ ¡Prompt copiado al portapapeles!", "Could not copy. Select the text and press Ctrl+C.":"No se pudo copiar. Selecciona el texto y pulsa Ctrl+C.",
    "Copy again":"Copiar de nuevo", "⚠ Strongly recommended: customize the prompt before using it. Fill in the [brackets] for a far more accurate answer.":"⚠ Se recomienda personalizar el prompt antes de usarlo. Completa los [corchetes] para obtener una respuesta más precisa.", "Copy prompt":"Copiar prompt", "▶ Test":"▶ Probar", "Reset":"Reiniciar", "Focus view":"Vista ampliada", "scroll-fill":"scroll-que-llena", "Back":"Volver", "Pour over":"Café filtrado", "Slow coffee.":"Café sin prisa.", "Scroll down and fill the whole page.":"Desplázate y llena toda la página.", "The beans.":"Los granos.", "Roasted in small batches, ground when you order.":"Tostados en lotes pequeños y molidos al pedir.", "Cup full.":"Taza llena.", "Demo shop. Open every day, 8am to 7pm.":"Cafetería de muestra. Abierta todos los días, de 8:00 a 19:00.", "Open site ↗":"Abrir sitio ↗", "Search":"Buscar", "Animations":"Animaciones",
    "Guide":"Guía", "Reset all":"Reiniciar todo", "Previous":"Anterior", "Next":"Siguiente", "Replay":"Repetir", "Close":"Cerrar", "Open Zaqv43's profile":"Abrir el perfil de Zaqv43", "Profile link coming soon.":"El enlace al perfil estará disponible pronto.",
    "All":"Todo", "Buttons":"Botones", "Interface":"Interfaz", "Cursor":"Cursor", "Scroll & 3D":"Desplazamiento y 3D", "Grid":"Cuadrícula", "List":"Lista"
  };
  const european = text => text.replace(/Aperte/g, "Carregue").replace(/Mova/g, "Mexa").replace(/tela/g, "ecrã").replace(/arquivo/g, "ficheiro").replace(/Configurações/g, "Definições");
  const t = (en, pt, es) => window.MOTION_LOCALES[lang] ? window.MOTION_LOCALES[lang].ui[en] ?? en : lang === "pt-pt" ? european(pt) : lang === "pt" ? pt : lang === "es" ? (es ?? spanishText[en] ?? en) : en;

  function createScope(board) {
    const controller = new AbortController();
    const timers = new Set();
    const tasks = new Set();
    let frame = 0;
    let last = 0;

    const tick = now => {
      const dt = Math.min((now - last) / 1000, 0.032);
      last = now;
      tasks.forEach(task => { if (task(dt, now) === false) tasks.delete(task); });
      frame = tasks.size ? requestAnimationFrame(tick) : 0;
    };

    const scope = {
      board,
      signal: controller.signal,
      on(target, type, handler, options = {}) {
        target.addEventListener(type, handler, { ...options, signal: controller.signal });
      },
      wait(ms, fn) {
        const id = setTimeout(() => { timers.delete(id); fn(); }, ms);
        timers.add(id);
        return id;
      },
      cancel(id) {
        clearTimeout(id);
        timers.delete(id);
      },
      clear() {
        timers.forEach(clearTimeout);
        timers.clear();
      },
      run(task) {
        tasks.add(task);
        if (!frame) {
          last = performance.now();
          frame = requestAnimationFrame(tick);
        }
      },
      spring(initial, stiffness, damping, render, precision = 0.001) {
        const state = { value: initial, target: initial, velocity: 0, stiffness, damping };
        const task = dt => {
          if (reduced.matches) {
            state.value = state.target;
            state.velocity = 0;
          }
          for (let i = 0; i < 4; i++) {
            const force = (state.target - state.value) * state.stiffness - state.velocity * state.damping;
            state.velocity += force * dt / 4;
            state.value += state.velocity * dt / 4;
          }
          const resting = Math.abs(state.target - state.value) < precision && Math.abs(state.velocity) < precision * 10;
          if (resting) state.value = state.target;
          render(state.value, state.velocity);
          return !resting;
        };
        state.to = target => { state.target = target; scope.run(task); };
        state.kick = velocity => { state.velocity += velocity; scope.run(task); };
        state.set = value => { state.value = state.target = value; state.velocity = 0; render(value, 0); };
        render(initial, 0);
        return state;
      },
      point(element, event) {
        const rect = element.getBoundingClientRect();
        const ratio = rect.width / element.offsetWidth || 1;
        return { x: (event.clientX - rect.left) / ratio, y: (event.clientY - rect.top) / ratio };
      },
      destroy() {
        controller.abort();
        scope.clear();
        tasks.clear();
        cancelAnimationFrame(frame);
      }
    };
    return scope;
  }

  const checkIcon = '<svg class="check" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

  function elastic(s) {
    s.board.innerHTML = `<div class="ripple"></div><div class="center"><button type="button" class="elastic primary">${t("Press me", "Pressione")}</button></div><p class="hint">${t("0 clicks", "0 cliques")}</p>`;
    const button = s.board.querySelector("button");
    const ripple = s.board.querySelector(".ripple");
    const hint = s.board.querySelector(".hint");
    let count = 0;
    let pressed = false;
    let x = 1;
    let y = 1;
    const apply = () => { button.style.transform = `scale(${x},${y})`; };
    const sx = s.spring(1, 420, 11, v => { x = v; apply(); });
    const sy = s.spring(1, 420, 9, v => { y = v; apply(); });
    const press = () => { pressed = true; sx.to(1.08); sy.to(0.84); };
    const release = () => {
      if (!pressed) return;
      pressed = false;
      sx.to(1); sy.to(1); sx.kick(-4); sy.kick(5);
    };
    const celebrate = () => {
      count++;
      hint.textContent = count === 1 ? t("1 click", "1 clique") : `${count} ${t("clicks", "cliques")}`;
      ripple.animate([{ opacity: .9, transform: "scale(1)" }, { opacity: 0, transform: "scale(1.35,1.9)" }], { duration: 600, easing: "cubic-bezier(.16,1,.3,1)" });
    };
    s.on(button, "pointerdown", press);
    s.on(button, "keydown", e => { if ((e.key === " " || e.key === "Enter") && !e.repeat) press(); });
    s.on(button, "keyup", release);
    s.on(window, "pointerup", release);
    s.on(window, "pointercancel", release);
    s.on(button, "click", celebrate);
    return { play() { press(); s.wait(180, () => { release(); celebrate(); }); } };
  }

  function hold(s) {
    s.board.innerHTML = `<div class="center"><button type="button" class="hold"><span>${t("Hold to delete", "Segure para excluir")}</span><span class="fill">${t("Hold to delete", "Segure para excluir")}</span></button></div><p class="percent" style="top:178px">0%</p><p class="hint">${t("Release early to cancel", "Solte antes para cancelar")}</p>`;
    const button = s.board.querySelector("button");
    const [base, fill] = button.querySelectorAll("span");
    const percent = s.board.querySelector(".percent");
    const hint = s.board.querySelector(".hint");
    let progress = 0;
    let holding = false;
    let done = false;
    let running = false;
    const render = () => {
      fill.style.clipPath = `inset(0 ${100 - progress * 100}% 0 0)`;
      percent.textContent = `${Math.round(progress * 100)}%`;
    };
    const scale = s.spring(1, 380, 18, v => { button.style.transform = `scale(${v})`; });
    const finish = () => {
      done = true;
      holding = false;
      button.classList.add("done");
      fill.innerHTML = `${checkIcon} ${t("Deleted", "Excluído")}`;
      base.textContent = "";
      hint.textContent = t("Tap to start over", "Toque para recomeçar");
      scale.to(1); scale.kick(3.5);
    };
    const step = dt => {
      if (done) { running = false; return false; }
      progress = clamp(progress + (holding ? dt / 1.5 : -dt * (0.6 + progress * 2.4)), 0, 1);
      render();
      if (progress === 1) finish();
      running = !done && (holding || progress > 0);
      return running;
    };
    const restart = () => {
      done = false;
      progress = 0;
      button.classList.remove("done");
      base.textContent = fill.textContent = t("Hold to delete", "Segure para excluir");
      hint.textContent = t("Release early to cancel", "Solte antes para cancelar");
      render();
    };
    const start = () => {
      if (done) return restart();
      holding = true;
      scale.to(0.96);
      if (!running) { running = true; s.run(step); }
    };
    const stop = () => {
      if (!holding) return;
      holding = false;
      scale.to(1);
    };
    s.on(button, "pointerdown", start);
    s.on(window, "pointerup", stop);
    s.on(window, "pointercancel", stop);
    s.on(button, "keydown", e => { if ((e.key === " " || e.key === "Enter") && !e.repeat) { e.preventDefault(); start(); } });
    s.on(button, "keyup", e => { e.preventDefault(); stop(); });
    s.on(button, "blur", stop);
    s.on(button, "contextmenu", e => e.preventDefault());
    return { play() { restart(); start(); } };
  }

  function magnet(s) {
    s.board.innerHTML = '<div class="field"></div><div class="magnet-zone"><button type="button" class="magnet primary"><span>' + t("Come closer", "Aproxime-se") + '</span></button></div><p class="hint">' + t("Pull radius: 115 px", "Raio de atração: 115 px") + '</p>';
    const zone = s.board.querySelector(".magnet-zone");
    const field = s.board.querySelector(".field");
    const button = s.board.querySelector("button");
    const label = button.firstElementChild;
    let x = 0;
    let y = 0;
    let press = 1;
    const apply = () => {
      button.style.transform = `translate(${x}px,${y}px) scale(${press})`;
      label.style.transform = `translate(${x * 0.22}px,${y * 0.22}px)`;
    };
    const sx = s.spring(0, 170, 14, v => { x = v; apply(); }, 0.05);
    const sy = s.spring(0, 170, 14, v => { y = v; apply(); }, 0.05);
    const sp = s.spring(1, 500, 16, v => { press = v; apply(); });
    const release = () => { sx.to(0); sy.to(0); field.classList.remove("on"); };
    const attract = (dx, dy) => {
      const distance = Math.hypot(dx, dy);
      if (distance > 115) return release();
      const pull = 0.55 * (1 - Math.pow(distance / 115, 3) * 0.6);
      field.classList.add("on");
      sx.to(dx * pull);
      sy.to(dy * pull);
    };
    const track = e => {
      const p = s.point(zone, e);
      attract(p.x - 160, p.y - 139);
    };
    s.on(zone, "pointermove", track);
    s.on(zone, "pointerdown", track);
    s.on(zone, "pointerleave", release);
    s.on(zone, "pointercancel", release);
    s.on(button, "click", () => { sp.kick(-3); });
    return {
      play() {
        let time = 0;
        s.run(dt => {
          time += dt;
          if (time > 2.2) { release(); return false; }
          attract(Math.cos(time * 3.2) * 75, Math.sin(time * 4.4) * 55);
          return true;
        });
      }
    };
  }

  function tabs(s) {
    const data = [[t("Day", "Dia"), t("1,284", "1.284"), t("visits today", "visitas hoje")], [t("Week", "Semana"), t("9,610", "9.610"), t("visits in 7 days", "visitas em 7 dias")], [t("Month", "Mês"), t("38,402", "38.402"), t("visits in 30 days", "visitas em 30 dias")]];
    s.board.innerHTML = `<div class="tabs" role="tablist"><i class="indicator"></i>${data.map((d, i) => `<button type="button" role="tab" aria-selected="${i === 0}" tabindex="${i ? -1 : 0}">${d[0]}</button>`).join("")}</div><div class="panel" role="tabpanel"><b></b><small></small></div><p class="hint">${t("Sample data", "Dados de exemplo")}</p>`;
    const list = s.board.querySelector(".tabs");
    const indicator = s.board.querySelector(".indicator");
    const buttons = [...list.querySelectorAll("button")];
    const panel = s.board.querySelector(".panel");
    const width = 94;
    let left = 4;
    let right = 4 + width;
    let current = 0;
    const apply = () => {
      const w = Math.max(20, right - left);
      indicator.style.width = `${w}px`;
      indicator.style.transform = `translateX(${left}px) scaleY(${clamp(1 - (w - width) / 500, 0.78, 1.08)})`;
    };
    const fill = i => {
      panel.querySelector("b").textContent = data[i][1];
      panel.querySelector("small").textContent = data[i][2];
    };
    const positions = i => [buttons[i].offsetLeft || 4 + i * width, (buttons[i].offsetLeft || 4 + i * width) + (buttons[i].offsetWidth || width)];
    const sl = s.spring(positions(0)[0], 320, 28, v => { left = v; apply(); }, 0.05);
    const sr = s.spring(positions(0)[1], 320, 28, v => { right = v; apply(); }, 0.05);
    const select = i => {
      if (i === current) return;
      const direction = Math.sign(i - current);
      current = i;
      const [a, b] = positions(i);
      sl.stiffness = direction > 0 ? 190 : 480;
      sr.stiffness = direction > 0 ? 480 : 190;
      sl.damping = direction > 0 ? 23 : 32;
      sr.damping = direction > 0 ? 32 : 23;
      sl.to(a);
      sr.to(b);
      buttons.forEach((button, n) => {
        button.setAttribute("aria-selected", n === i);
        button.tabIndex = n === i ? 0 : -1;
      });
      fill(i);
      panel.animate([{ opacity: 0, transform: `translateX(${direction * 22}px)`, filter: "blur(5px)" }, { opacity: 1, transform: "none", filter: "blur(0)" }], { duration: 450, easing: "cubic-bezier(.16,1,.3,1)" });
    };
    buttons.forEach((button, i) => s.on(button, "click", () => select(i)));
    s.on(list, "keydown", e => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!step) return;
      e.preventDefault();
      const next = (current + step + 3) % 3;
      select(next);
      buttons[next].focus();
    });
    fill(0);
    return { play() { [1, 2, 0].forEach((n, i) => s.wait(i * 650, () => select(n))); } };
  }

  function skeleton(s) {
    s.board.innerHTML = `<div class="profile">
      <div class="bone avatar"></div><div class="real avatar">MC</div>
      <div class="bone name"></div><div class="real name">Marina Costa</div>
      <div class="bone role"></div><div class="real role">Motion designer</div>
      <div class="bone copy"></div><div class="real copy">${t("Designs transitions that explain the interface before the text does.", "Desenha transições que explicam a interface antes do texto.")}</div>
      <div class="bone tag"></div><div class="real tag"><i>${t("Prototype", "Protótipo")}</i><i>Easing</i><i>Lottie</i></div>
    </div><button type="button" class="ghost load-btn" style="justify-content:center">${t("Load", "Carregar")}</button>`;
    const card = s.board.querySelector(".profile");
    const button = s.board.querySelector(".load-btn");
    const bones = [...card.querySelectorAll(".bone")];
    const reals = [...card.querySelectorAll(".real")];
    const reset = () => {
      s.clear();
      [...bones, ...reals].forEach(el => el.getAnimations().forEach(a => a.cancel()));
      card.classList.remove("loading");
    };
    const load = () => {
      reset();
      card.classList.add("loading");
      button.textContent = t("Loading", "Carregando");
      s.wait(1500, () => {
        reals.forEach((real, i) => {
          const options = { duration: 700, delay: i * 130, easing: "cubic-bezier(.16,1,.3,1)", fill: "forwards" };
          bones[i].animate([{ opacity: 1, transform: "scale(1)" }, { opacity: 0, transform: "scale(.96)" }], { ...options, duration: 350 });
          real.animate([{ opacity: 0, transform: "translateY(10px)", filter: "blur(6px)", clipPath: "inset(0 100% 0 0)" }, { opacity: 1, transform: "none", filter: "blur(0)", clipPath: "inset(0 0% 0 0)" }], options);
        });
        s.wait(1300, () => { card.classList.remove("loading"); button.textContent = t("Reload", "Recarregar"); });
      });
    };
    s.on(button, "click", load);
    s.on(card, "click", load);
    return { play: load };
  }

  function progress(s) {
    s.board.innerHTML = `<button type="button" class="morph"><i class="bar"></i><span class="label">${t("Publish project", "Publicar projeto")}</span><span class="result">${checkIcon}</span></button><p class="status" aria-live="polite">${t("Ready to publish", "Pronto para publicar")}</p>`;
    const button = s.board.querySelector("button");
    const bar = button.querySelector(".bar");
    const label = button.querySelector(".label");
    const result = button.querySelector(".result");
    const status = s.board.querySelector(".status");
    let phase = "idle";
    const width = s.spring(200, 260, 22, v => { button.style.width = `${v}px`; }, 0.1);
    const height = s.spring(52, 300, 25, v => { button.style.height = `${Math.max(8, v)}px`; }, 0.1);
    const radius = s.spring(14, 200, 28, v => { button.style.borderRadius = `${Math.max(0, v)}px`; }, 0.1);
    const show = (el, visible) => el.animate([{ opacity: visible ? 0 : 1, transform: `translateY(${visible ? 8 : 0}px)` }, { opacity: visible ? 1 : 0, transform: `translateY(${visible ? 0 : -8}px)` }], { duration: 220, fill: "forwards", easing: "ease-out" });
    const complete = () => {
      phase = "done";
      button.style.background = "";
      bar.style.transform = "scaleX(1)";
      bar.style.background = "var(--ok)";
      width.to(64); height.to(64); radius.to(32);
      show(result, true);
      result.firstElementChild.classList.add("draw");
      status.textContent = t("Published. Tap to repeat.", "Publicado. Toque para repetir.");
    };
    const restart = () => {
      s.clear();
      phase = "idle";
      button.style.background = "";
      width.to(200); height.to(52); radius.to(14);
      show(label, true);
      show(result, false);
      result.firstElementChild.classList.remove("draw");
      bar.style.transform = "scaleX(0)";
      bar.style.background = "";
      button.style.background = "";
      status.textContent = t("Ready to publish", "Pronto para publicar");
    };
    const start = () => {
      if (phase === "done") return restart();
      if (phase !== "idle") return;
      phase = "loading";
      show(label, false);
      button.style.background = "var(--raised)";
      width.to(260); height.to(10); radius.to(8);
      let time = -0.3;
      s.run(dt => {
        if (phase !== "loading") return false;
        time += dt;
        const ratio = clamp(time / 2.4, 0, 1);
        const value = ratio < 0.4 ? lerp(0, 0.62, 1 - Math.pow(1 - ratio / 0.4, 3)) : ratio < 0.65 ? lerp(0.62, 0.72, (ratio - 0.4) / 0.25) : lerp(0.72, 1, Math.pow((ratio - 0.65) / 0.35, 2));
        bar.style.transform = `scaleX(${value})`;
        status.textContent = `${t("Uploading", "Enviando")} ${Math.round(value * 100)}%`;
        if (ratio === 1) { phase = "settling"; s.wait(150, complete); return false; }
        return true;
      });
    };
    s.on(button, "click", start);
    s.on(button, "click", () => { if (phase !== "idle" && phase !== "done") button.style.background = "#333"; });
    return { play() { if (phase === "done") restart(); s.wait(100, start); } };
  }

  function menu(s) {
    const items = [[t("Rename", "Renomear"), "R"], [t("Duplicate", "Duplicar"), "D"], [t("Share", "Compartilhar"), "S"], [t("Archive", "Arquivar"), "A"], [t("Delete", "Excluir"), "⌫"]];
    s.board.innerHTML = `<div class="menu-surface"><button type="button" class="menu-trigger" aria-haspopup="menu" aria-expanded="false">${t("Options", "Opções")} <svg class="plus" viewBox="0 0 14 14"><path d="M7 1v12M1 7h12"/></svg></button><div class="menu-list" role="menu" inert>${items.map(([name, key], i) => `<button type="button" role="menuitem" class="${i === 4 ? "danger" : ""}">${name}<kbd>${key}</kbd></button>`).join("")}</div></div><p class="toast" aria-live="polite"></p>`;
    const surface = s.board.querySelector(".menu-surface");
    const trigger = s.board.querySelector(".menu-trigger");
    const icon = trigger.querySelector("svg");
    const list = s.board.querySelector(".menu-list");
    const options = [...list.children];
    const toast = s.board.querySelector(".toast");
    let open = false;
    const amount = s.spring(0, 300, 23, v => {
      surface.style.width = `${lerp(132, 210, v)}px`;
      surface.style.height = `${Math.max(44, lerp(44, 246, v))}px`;
      surface.style.borderRadius = `${lerp(13, 16, v)}px`;
      icon.style.transform = `rotate(${v * 135}deg)`;
    });
    const toggle = state => {
      if (state === open) return;
      open = state;
      amount.damping = open ? 23 : 32;
      amount.to(open ? 1 : 0);
      trigger.setAttribute("aria-expanded", open);
      list.inert = !open;
      options.forEach((option, i) => {
        option.getAnimations().forEach(a => a.cancel());
        const hidden = { opacity: 0, transform: "translateY(-10px) scale(.92)" };
        const visible = { opacity: 1, transform: "none" };
        option.animate(open ? [hidden, visible] : [visible, hidden], { duration: open ? 380 : 140, delay: open ? 60 + i * 40 : 0, fill: "both", easing: "cubic-bezier(.16,1,.3,1)" });
      });
    };
    s.on(trigger, "click", () => toggle(!open));
    s.on(document, "pointerdown", e => { if (!surface.contains(e.target)) toggle(false); });
    s.on(surface, "keydown", e => {
      if (e.key === "Escape" && open) { e.preventDefault(); e.stopPropagation(); toggle(false); trigger.focus(); }
      if ((e.key === "ArrowDown" || e.key === "ArrowUp") && open) {
        e.preventDefault();
        const index = options.indexOf(document.activeElement);
        const step = e.key === "ArrowDown" ? 1 : -1;
        options[index < 0 ? 0 : (index + step + options.length) % options.length].focus();
      }
      const shortcut = open && items.findIndex(([, key]) => key.toLowerCase() === e.key.toLowerCase() || (e.key === "Backspace" && key === "⌫"));
      if (typeof shortcut === "number" && shortcut >= 0) { e.preventDefault(); options[shortcut].click(); }
    });
    options.forEach((option, i) => s.on(option, "click", () => {
      toggle(false);
      toast.textContent = `${t("Selected", "Ação escolhida")}: ${items[i][0]}`;
      toast.animate([{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none", offset: .15 }, { opacity: 1, offset: .85 }, { opacity: 0 }], { duration: 1800 });
    }));
    return { play() { toggle(true); s.wait(1700, () => toggle(false)); } };
  }

  function search(s) {
    const data = [[t("Elastic button", "Botão elástico"), "spring"], [t("Context menu", "Menu contextual"), "scale"], [t("Sliding tabs", "Aba deslizante"), "layout"], [t("Liquid heart", "Coração líquido"), "svg"], [t("Skeleton", "Esqueleto"), "loading"]];
    s.board.innerHTML = `<div class="search"><button type="button" class="lens" aria-label="${t("Open search", "Abrir busca")}" aria-expanded="false"><svg viewBox="0 0 20 20"><circle cx="8.5" cy="8.5" r="5.5"/><path d="M13 13l4 4"/></svg></button><input type="text" aria-label="${t("Search component", "Buscar componente")}" placeholder="${t("Search component", "Buscar componente")}" tabindex="-1" autocomplete="off"><button type="button" class="close" aria-label="${t("Close search", "Fechar busca")}" tabindex="-1"><svg viewBox="0 0 20 20"><path d="M6 6l8 8M14 6l-8 8"/></svg></button></div><div class="results"></div><p class="hint">${t("Tap the magnifier", "Toque na lupa")}</p>`;
    const box = s.board.querySelector(".search");
    const lens = box.querySelector(".lens");
    const input = box.querySelector("input");
    const close = box.querySelector(".close");
    const results = s.board.querySelector(".results");
    const hint = s.board.querySelector(".hint");
    let open = false;
    const amount = s.spring(0, 260, 21, v => {
      box.style.width = `${Math.max(52, lerp(52, 292, v))}px`;
      input.style.opacity = clamp((v - 0.5) * 2, 0, 1);
      close.style.opacity = clamp((v - 0.6) * 2.5, 0, 1);
      lens.style.rotate = `${Math.sin(clamp(v, 0, 1) * Math.PI) * -22}deg`;
    });
    const normalize = text => text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
    const render = () => {
      if (!open) { results.innerHTML = ""; return; }
      const found = data.filter(d => normalize(d[0]).includes(normalize(input.value.trim()))).slice(0, 3);
      results.innerHTML = found.length ? found.map(d => `<button type="button">${d[0]}<em>${d[1]}</em></button>`).join("") : `<p>${t("Nothing found. Try another term.", "Nada encontrado. Tente outro termo.")}</p>`;
      [...results.children].forEach((row, i) => row.animate([{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }], { duration: 350, delay: i * 50, fill: "backwards", easing: "cubic-bezier(.16,1,.3,1)" }));
    };
    const toggle = (state, focus = true) => {
      open = state;
      amount.to(open ? 1 : 0);
      input.tabIndex = close.tabIndex = open ? 0 : -1;
      lens.setAttribute("aria-expanded", open);
      close.style.pointerEvents = open ? "auto" : "none";
      hint.textContent = open ? t("Esc closes", "Esc fecha") : t("Tap the magnifier", "Toque na lupa");
      if (!open) { input.value = ""; input.blur(); }
      else if (focus) input.focus({ preventScroll: true });
      render();
    };
    close.style.pointerEvents = "none";
    s.on(lens, "click", () => open ? input.focus() : toggle(true));
    s.on(close, "click", () => { toggle(false); lens.focus({ preventScroll: true }); });
    s.on(input, "input", render);
    s.on(input, "keydown", e => { if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); toggle(false); lens.focus(); } });
    s.on(results, "click", e => {
      const row = e.target.closest("button");
      if (!row) return;
      input.value = row.firstChild.textContent;
      render();
    });
    return {
      play() {
        s.clear();
        toggle(true, false);
        input.value = "";
        [...t("heart", "coração")].forEach((letter, i) => s.wait(500 + i * 110, () => { input.value += letter; render(); }));
      }
    };
  }

  function balloon(s) {
    s.board.innerHTML = '<div class="slider" role="slider" tabindex="0" aria-label="' + t("Volume", "Volume", "Volumen") + '" aria-valuemin="0" aria-valuemax="100"><div class="track"><i></i></div><div class="thumb"></div><div class="balloon"><span></span></div></div><p class="hint">' + t("Drag fast and let go", "Arraste rápido e solte") + '</p>';
    const slider = s.board.querySelector(".slider");
    const fill = slider.querySelector("i");
    const thumb = slider.querySelector(".thumb");
    const bubble = slider.querySelector(".balloon");
    const text = bubble.firstElementChild;
    let value = 35;
    let dragging = false;
    let x = 0;
    let angle = 0;
    let size = 1;
    let speed = 0;
    const apply = () => {
      const stretch = clamp(Math.abs(speed) / 4000, 0, 0.14);
      bubble.style.transform = `translateX(${x}px) rotate(${angle}deg) scale(${size * (1 - stretch)},${size * (1 + stretch)})`;
    };
    const tilt = s.spring(0, 120, 7, v => { angle = v; apply(); }, 0.02);
    const follow = s.spring(value * 2.48, 150, 15, (v, velocity) => {
      x = v;
      speed = velocity;
      tilt.to(clamp(-velocity * 0.07, -34, 34));
      apply();
    }, 0.02);
    const grow = s.spring(0.85, 340, 16, v => { size = v; apply(); });
    const set = next => {
      value = clamp(Math.round(next), 0, 100);
      const position = value * 2.48;
      thumb.style.transform = `translateX(${position}px)`;
      fill.style.transform = `scaleX(${value / 100})`;
      text.textContent = value;
      slider.setAttribute("aria-valuenow", value);
      follow.to(position);
    };
    const move = e => set(s.point(slider, e).x / 2.48);
    const release = () => {
      if (!dragging) return;
      dragging = false;
      grow.to(0.85);
    };
    s.on(slider, "pointerdown", e => {
      dragging = true;
      slider.setPointerCapture(e.pointerId);
      grow.to(1.12);
      move(e);
    });
    s.on(slider, "pointermove", e => { if (dragging) move(e); });
    s.on(slider, "pointerup", release);
    s.on(slider, "pointercancel", release);
    s.on(slider, "keydown", e => {
      const next = { ArrowRight: value + 5, ArrowUp: value + 5, ArrowLeft: value - 5, ArrowDown: value - 5, Home: 0, End: 100 }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      set(next);
    });
    set(value);
    return {
      play() {
        grow.to(1.12);
        [90, 12, 65].forEach((n, i) => s.wait(i * 600, () => set(n)));
        s.wait(1900, () => grow.to(0.85));
      }
    };
  }

  function heart(s) {
    const id = `heart-${++uid}`;
    const shape = "M60 104C24 80 8 62 8 40C8 24 20 12 35 12C46 12 55 18 60 28C65 18 74 12 85 12C100 12 112 24 112 40C112 62 96 80 60 104Z";
    s.board.innerHTML = `<div class="center"><button type="button" class="heart-btn" aria-pressed="false" aria-label="${t("Like", "Curtir")}"><svg viewBox="0 0 120 116"><defs><clipPath id="${id}"><path d="${shape}"/></clipPath></defs><g clip-path="url(#${id})"><path class="back" fill="var(--love)" opacity=".45"/><path class="front" fill="var(--love)"/></g><path class="outline" d="${shape}"/></svg></button></div>${'<i class="drop"></i>'.repeat(10)}<p class="hint">${t("Tap to like", "Toque para curtir")}</p>`;
    const button = s.board.querySelector("button");
    const back = s.board.querySelector(".back");
    const front = s.board.querySelector(".front");
    const drops = [...s.board.querySelectorAll(".drop")];
    const hint = s.board.querySelector(".hint");
    let liked = false;
    let level = 0;
    let phase = 0;
    let energy = 0;
    let running = false;
    const wave = (offset, lift) => {
      const top = lerp(122, -4, level) + lift;
      const amplitude = energy * 9 * clamp(Math.min(level, 1 - level) * 5, 0, 1);
      let d = `M0 ${top + Math.sin(offset) * amplitude}`;
      for (let x = 6; x <= 120; x += 6) d += `L${x} ${top + Math.sin(offset + x / 17) * amplitude}`;
      return `${d}L120 130L0 130Z`;
    };
    const draw = () => {
      front.setAttribute("d", wave(phase, 0));
      back.setAttribute("d", wave(-phase * 0.8 + 2, -3));
      front.style.visibility = back.style.visibility = level < 0.005 ? "hidden" : "visible";
    };
    const animate = () => {
      if (running) return;
      running = true;
      s.run(dt => {
        phase += dt * 7;
        energy *= Math.pow(0.3, dt);
        draw();
        running = energy > 0.02 || Math.abs(fill.target - fill.value) > 0.001;
        if (!running) { energy = 0; draw(); }
        return running;
      });
    };
    const fill = s.spring(0, 38, 8.5, v => { level = v; draw(); });
    const pop = s.spring(1, 420, 12, v => { button.style.transform = `scale(${v})`; });
    const splash = () => drops.forEach((drop, i) => {
      const a = i / drops.length * Math.PI * 2;
      const dx = Math.cos(a) * (90 + i % 3 * 16);
      const dy = Math.sin(a) * (80 + i % 2 * 18);
      drop.animate([{ opacity: 1, transform: "translate(0,0) scale(1.4)" }, { opacity: 1, transform: `translate(${dx * .85}px,${dy * .85}px) scale(1)`, offset: .6 }, { opacity: 0, transform: `translate(${dx}px,${dy + 22}px) scale(.2)` }], { duration: 750, easing: "cubic-bezier(.2,.8,.3,1)" });
    });
    const set = state => {
      liked = state;
      energy = 1;
      fill.to(liked ? 1 : 0);
      pop.kick(liked ? 3 : -2);
      button.classList.toggle("on", liked);
      button.setAttribute("aria-pressed", liked);
      hint.textContent = liked ? t("Liked. Tap to drain.", "Curtido. Toque para esvaziar.") : t("Tap to like", "Toque para curtir");
      animate();
      if (liked) s.wait(520, () => { if (liked) { pop.kick(2.5); splash(); } });
    };
    s.on(button, "click", () => set(!liked));
    return { play() { s.clear(); fill.set(0); set(true); } };
  }

  const entry = (title, desc, spec, brief) => ({ title, desc, spec, brief });
  const spanishEntries = {
    "Elastic button": ["Botón elástico", "Se comprime al pulsarlo y rebota como gelatina."],
    "Hold to confirm": ["Mantén para confirmar", "Una acción delicada requiere mantener pulsado durante 1,5 s."],
    "Magnetic button": ["Botón magnético", "Sigue el cursor con un retraso elástico."],
    "Sliding tabs": ["Pestañas deslizantes", "El borde delantero llega antes que el trasero."],
    "Load and reveal": ["Cargar y revelar", "El esqueleto se transforma en contenido en cascada."],
    "Button to progress": ["Botón de progreso", "Se reduce a una barra y termina con una confirmación."],
    "Menu born from button": ["Menú que nace del botón", "El propio botón crece para convertirse en un menú."],
    "Expanding search": ["Búsqueda expansible", "La lupa se estira para convertirse en un campo de búsqueda."],
    "Weighted balloon": ["Globo con peso", "El globo se retrasa, se inclina y se balancea."],
    "Liquid heart": ["Corazón líquido", "Se llena de ondas que se calman poco a poco."],
    "Elastic toggle": ["Interruptor elástico", "El control se estira hacia el otro lado al cambiar."],
    "Exploded view": ["Vista explotada", "Un teléfono se separa en piezas en una animación 3D."],
    "Spotlight cursor": ["Cursor linterna", "Un círculo de luz sigue el cursor sobre una página oscura."],
    "Particle portrait": ["Retrato de partículas", "Miles de partículas forman un retrato y se dispersan con el cursor."],
    "Scroll fill": ["Relleno al desplazar", "La forma se llena como un líquido al desplazarte."],
    "Smooth typing": ["Escritura suave", "El texto aparece con suavidad mientras escribes."],
    "Smooth scroll": ["Desplazamiento suave", "El desplazamiento se desliza hasta su destino."],
    "Cute typing": ["Escritura tierna", "Cada letra aparece saltando con un pequeño corazón."],
    "Cursor text reveal": ["Texto revelado por el cursor", "Un círculo descubre el texto."],
    "3D tilt": ["Inclinación 3D", "La tarjeta se inclina siguiendo el cursor."],
    "3D parallax": ["Paralaje 3D", "Las capas se mueven a distintas velocidades para crear profundidad."],
    "Grid hover glow": ["Brillo de cuadrícula", "Los bloques se iluminan al pasar el cursor y se apagan poco a poco."]
  };
  const animation = (factory, en, pt) => {
    const [title, desc] = spanishEntries[en.title] || [en.title, en.desc];
    return { factory, en, pt, es: entry(title, desc, en.spec, `${title}. ${desc} Crea una interfaz clara, adaptable y compatible con pantallas táctiles.`) };
  };

  const animations = [
    animation(elastic,
      entry("Elastic button", "Squashes on press and wobbles back like jelly.", "spring k420 · c9–11", "Make 1 white elastic button.\nLook: 184x58, white (#EEF0F4), 14 px rounded corners, dark bold text \"Press me\".\nPress and hold: it squashes to 108% width and 84% height.\nRelease: it wobbles back like jelly using two separate springs for width and height (stiffness 420, damping 11 and 9), with opposite pushes (-4 width, +5 height).\nOn click: a thin blue (#7DA2FF) outline of the button expands and fades out in 600 ms."),
      entry("Botão elástico", "Comprime no toque e devolve como gelatina.", "spring k420 · c9–11", "Faça 1 botão branco elástico.\nVisual: 184x58, branco (#EEF0F4), cantos arredondados de 14 px, texto escuro em negrito \"Pressione\".\nSegurando: achata para 108% de largura e 84% de altura.\nSoltando: volta balançando como gelatina, com duas molas separadas para largura e altura (rigidez 420, amortecimento 11 e 9) e empurrões opostos (-4 largura, +5 altura).\nNo clique: um contorno fino azul (#7DA2FF) do botão cresce e some em 600 ms.")),
    animation(hold,
      entry("Hold to confirm", "A destructive action needs 1.5 s of pressure.", "linear 1500 ms · fast rollback", "Make 1 \"hold to delete\" button.\nLook: 240x58, dark (#141418), gray border, 16 px corners, white text \"Hold to delete\".\nHolding for 1.5 s: a blue (#7DA2FF) fill with dark text reveals from left to right at constant speed, and the button shrinks to 96%.\nReleasing early: the fill drains back, faster the fuller it was.\nCompleted: it turns green (#6FE0AE), a check mark draws itself, the text becomes \"Deleted\" and the button bounces once. Show the percentage below. Tapping again resets it."),
      entry("Segurar para confirmar", "Ação destrutiva exige 1,5 s de pressão.", "linear 1500 ms · recuo acelerado", "Faça 1 botão \"segure para excluir\".\nVisual: 240x58, escuro (#141418), borda cinza, cantos de 16 px, texto branco \"Segure para excluir\".\nSegurando por 1,5 s: um preenchimento azul (#7DA2FF) com texto escuro se revela da esquerda para a direita em velocidade constante, e o botão encolhe para 96%.\nSoltando antes: o preenchimento esvazia, mais rápido quanto mais cheio estava.\nCompleto: fica verde (#6FE0AE), um check se desenha, o texto vira \"Excluído\" e o botão dá um pulo. Mostre a porcentagem embaixo. Outro toque reinicia.")),
    animation(magnet,
      entry("Magnetic button", "Follows the cursor with an elastic delay.", "spring k170 · c14", "Make 1 white magnetic button.\nLook: 140x56 pill, white (#EEF0F4), dark bold text \"Come closer\".\nWhen the cursor or finger is within 115 px of its center, the button is pulled about 55% of the way toward it, weaker near the edge.\nThe text moves 22% further than the button, for depth.\nMovement uses springs (stiffness 170, damping 14). When the pointer leaves, it snaps back home with a small overshoot.\nShow a faint dashed circle for the radius that turns blue (#7DA2FF) while active."),
      entry("Botão ímã", "Segue o cursor com atraso elástico.", "spring k170 · c14", "Faça 1 botão ímã branco.\nVisual: pílula de 140x56, branca (#EEF0F4), texto escuro em negrito \"Aproxime-se\".\nQuando o cursor ou dedo chega a 115 px do centro, o botão é puxado cerca de 55% do caminho até ele, mais fraco perto da borda.\nO texto anda 22% a mais que o botão, para dar profundidade.\nO movimento usa molas (rigidez 170, amortecimento 14). Quando o ponteiro sai, volta ao lugar passando um pouco do ponto.\nMostre um círculo tracejado discreto do raio, que fica azul (#7DA2FF) quando ativo.")),
    animation(tabs,
      entry("Sliding tabs", "The leading edge arrives before the trailing one.", "dual spring k480 / k190", "Make 1 segmented tab bar with 3 options: Day, Week, Month.\nLook: dark bar (#141418), 14 px corners, gray text, a white (#FFFFFF) pill behind the selected option with dark text.\nWhen switching, the pill stretches: the edge facing the destination moves with a stiff spring (480, damping 32) and the other edge with a soft spring (190, damping 23).\nWhile stretched it gets slightly thinner.\nThe content below slides in from the direction of travel, going from blurred to sharp."),
      entry("Aba deslizante", "A borda dianteira chega antes da traseira.", "spring duplo k480 / k190", "Faça 1 barra de abas com 3 opções: Dia, Semana, Mês.\nVisual: barra escura (#141418), cantos de 14 px, texto cinza, uma pílula branco (#FFFFFF) atrás da opção selecionada com texto escuro.\nAo trocar, a pílula estica: a borda voltada ao destino usa uma mola rígida (480, amortecimento 32) e a outra uma mola suave (190, amortecimento 23).\nEsticada, ela fica um pouco mais fina.\nO conteúdo embaixo entra do lado do movimento, indo de desfocado a nítido.")),
    animation(skeleton,
      entry("Load and reveal", "The skeleton turns into content in a cascade.", "stagger 130 ms · expo out", "Make 1 profile card that loads and reveals.\nLook: dark card with a thin border and 16 px corners, holding a round avatar, a name, a role, two lines of text and 3 small tags.\nLoading: gray placeholders in the exact size and position of each item, with a soft light sweeping across.\nAfter 1.5 s: reveal one item at a time, 130 ms apart. Each placeholder fades and shrinks to 96% while the real content rises 10 px, unblurs and wipes in from the left over 700 ms.\nAdd 1 small reload button."),
      entry("Carregar e revelar", "O esqueleto vira conteúdo em cascata.", "stagger 130 ms · expo out", "Faça 1 card de perfil que carrega e revela.\nVisual: card escuro com borda fina e cantos de 16 px, com avatar redondo, nome, cargo, duas linhas de texto e 3 etiquetas pequenas.\nCarregando: blocos cinza no tamanho e posição exatos de cada item, com um brilho suave atravessando.\nApós 1,5 s: revele um item por vez, com 130 ms de intervalo. Cada bloco some e encolhe para 96% enquanto o conteúdo sobe 10 px, perde o desfoque e aparece da esquerda para a direita em 700 ms.\nAdicione 1 botão pequeno de recarregar.")),
    animation(progress,
      entry("Button to progress", "Shrinks into a bar and ends in confirmation.", "spring k260 · three-pace upload", "Make 1 white button that turns into a progress bar.\nLook: 200x52, white (#EEF0F4), 14 px corners, dark bold text \"Publish\".\nOn click: it morphs with springs into a thin 260x10 bar.\nThe bar fills white (#FFFFFF) over 2.4 s: fast to 62%, slow to 72%, then accelerating to 100%, with the percentage below.\nAt the end it morphs into a 64 px green (#6FE0AE) circle and draws a check mark.\nTapping the circle brings the button back."),
      entry("Botão vira progresso", "Encolhe em barra e termina em confirmação.", "spring k260 · upload em 3 ritmos", "Faça 1 botão branco que vira barra de progresso.\nVisual: 200x52, branco (#EEF0F4), cantos de 14 px, texto escuro em negrito \"Publicar\".\nNo clique: ele se transforma com molas em uma barra fina de 260x10.\nA barra enche de branco (#FFFFFF) em 2,4 s: rápido até 62%, lento até 72% e acelerando até 100%, com a porcentagem embaixo.\nNo fim vira um círculo verde (#6FE0AE) de 64 px e desenha um check.\nTocar no círculo traz o botão de volta.")),
    animation(menu,
      entry("Menu born from button", "The surface itself grows into a menu.", "spring k300 · c23 · stagger 40 ms", "Make 1 \"Options\" button that grows into a menu.\nLook: 132x44, dark (#141418), gray border, 13 px corners, white text and a plus icon.\nOn click: the button itself expands from its top right corner into a 210x246 menu with a spring (stiffness 300, damping 23; 32 when closing). The plus rotates 135 degrees into an X.\nItems: Rename, Duplicate, Share, Archive, Delete (in pink #FF5D7D). They appear 40 ms apart, rising and scaling up from 92%.\nTapping outside closes it."),
      entry("Menu que nasce do botão", "A própria superfície cresce até virar menu.", "spring k300 · c23 · stagger 40 ms", "Faça 1 botão \"Opções\" que cresce e vira um menu.\nVisual: 132x44, escuro (#141418), borda cinza, cantos de 13 px, texto branco e um ícone de mais.\nNo clique: o próprio botão se expande a partir do canto superior direito até um menu de 210x246 com mola (rigidez 300, amortecimento 23; 32 ao fechar). O mais gira 135 graus e vira um X.\nItens: Renomear, Duplicar, Compartilhar, Arquivar, Excluir (em rosa #FF5D7D). Aparecem com 40 ms de intervalo, subindo e crescendo de 92%.\nTocar fora fecha.")),
    animation(search,
      entry("Expanding search", "The magnifier stretches into a search field.", "spring k260 · c21", "Make 1 search button that opens into a search field.\nLook: a 52 px dark circle (#141418) with a gray border and a white magnifier icon.\nOn click: it stretches to 292 px with a spring (stiffness 260, damping 21) and a slight overshoot.\nThe magnifier moves to the left and tilts up to 22 degrees during the motion. The text field and an X button fade in after the halfway point.\nResults appear below, 50 ms apart, rising softly, with a message when nothing matches. The X reverses everything."),
      entry("Busca que abre", "A lupa estica em um campo de pesquisa.", "spring k260 · c21", "Faça 1 botão de busca que abre em um campo de pesquisa.\nVisual: círculo escuro de 52 px (#141418), borda cinza e ícone de lupa branco.\nNo clique: estica até 292 px com mola (rigidez 260, amortecimento 21), passando um pouco do ponto.\nA lupa fica à esquerda e inclina até 22 graus no movimento. O campo de texto e um botão X aparecem depois da metade.\nOs resultados surgem embaixo, com 50 ms de intervalo, subindo suavemente, com aviso quando não há nada. O X inverte tudo.")),
    animation(balloon,
      entry("Weighted balloon", "The balloon lags, tilts and swings.", "spring k150 · pendulum k120 c7", "Make 1 slider from 0 to 100 with a heavy balloon on top.\nLook: thin dark track, white (#FFFFFF) fill, round white knob, blue rounded balloon with a small pointer showing the value.\nThe knob follows the finger instantly. The balloon chases it with a spring (stiffness 150, damping 15).\nThe balloon speed drives a loose pendulum spring (stiffness 120, damping 7) that tilts it up to 34 degrees.\nIt stretches when moving fast, grows while dragging and keeps swinging after release."),
      entry("Balão com peso", "O balão atrasa, inclina e balança.", "spring k150 · pêndulo k120 c7", "Faça 1 slider de 0 a 100 com um balão pesado em cima.\nVisual: trilho escuro fino, preenchimento branco (#FFFFFF), controle branco redondo, balão azul arredondado com uma pontinha mostrando o valor.\nO controle segue o dedo na hora. O balão vai atrás com mola (rigidez 150, amortecimento 15).\nA velocidade do balão alimenta uma mola de pêndulo solta (rigidez 120, amortecimento 7) que o inclina até 34 graus.\nEle estica quando rápido, cresce durante o arraste e continua balançando depois de soltar.")),
    animation(heart,
      entry("Liquid heart", "Fills with waves that slowly calm down.", "spring k38 · damped wave", "Make 1 like button shaped as a heart that fills with liquid.\nLook: large heart with only a gray outline, 170 px.\nOn click: pink liquid (#FF5D7D) rises from bottom to top with a soft spring (stiffness 38, damping 8.5), made of two overlapping waves that slosh and slowly calm down.\nThe outline turns pink and the heart pops.\nWhen full, 10 small drops burst outward and fade. Tapping again drains it."),
      entry("Coração líquido", "Enche com ondas que se acalmam.", "spring k38 · onda amortecida", "Faça 1 botão de curtir em forma de coração que enche de líquido.\nVisual: coração grande só com contorno cinza, 170 px.\nNo clique: um líquido rosa (#FF5D7D) sobe de baixo para cima com mola suave (rigidez 38, amortecimento 8.5), formado por duas ondas sobrepostas que agitam e vão se acalmando.\nO contorno fica rosa e o coração dá um pop.\nQuando enche, 10 gotinhas saltam para fora e somem. Outro toque esvazia."))
  ];

  const make = (s, html, hint) => {
    s.board.innerHTML = `${html}<p class="hint" style="bottom:${html.includes("range") ? 40 : 10}px">${hint}</p>`;
    return selector => s.board.querySelector(selector);
  };
  const sweep = (s, duration, fn) => {
    let time = 0;
    s.run(dt => {
      time += dt;
      fn(Math.min(time / duration, 1));
      return time < duration;
    });
  };
  const track = (s, el, fn) => ["pointermove", "pointerdown"].forEach(type => s.on(el, type, e => fn(s.point(el, e))));
  const ranged = (s, q, apply) => {
    const input = q(".range");
    const set = v => { input.value = v; apply(v); };
    s.on(input, "input", () => apply(+input.value));
    set(+input.value);
    return { play: () => sweep(s, 2, k => set(Math.round(Math.sin(k * Math.PI) * 100))) };
  };
  const range = value => `<input class="range" type="range" min="0" max="100" value="${value}" aria-label="${t("Amount", "Intensidade")}">`;

  function toggle(s) {
    const q = make(s, '<div class="center"><button type="button" class="toggle" role="switch" aria-checked="false" aria-label="Wi-Fi"><i></i></button></div>', t("Tap to switch", "Toque para ligar"));
    const button = q(".toggle");
    const knob = q("i");
    let left = 6;
    let right = 58;
    let on = false;
    const draw = () => { knob.style.left = `${left}px`; knob.style.width = `${right - left}px`; };
    const a = s.spring(6, 300, 24, v => { left = v; draw(); }, 0.05);
    const b = s.spring(58, 300, 24, v => { right = v; draw(); }, 0.05);
    const flip = () => {
      on = !on;
      a.stiffness = on ? 170 : 520;
      b.stiffness = on ? 520 : 170;
      a.to(on ? 70 : 6);
      b.to(on ? 122 : 58);
      button.setAttribute("aria-checked", on);
    };
    s.on(button, "click", flip);
    return { play: () => { flip(); s.wait(900, flip); } };
  }

  function exploded(s) {
    const lens = [[14, 14], [14, 48], [46, 31]].map(([x, y]) => `<i style="left:${x}px;top:${y}px"></i>`).join("");
    const parts = [`<div class="part back">${lens}</div>`, '<div class="part battery"><b>4500 mAh</b></div>', '<div class="part pcb"><i></i><i></i><i></i></div>', '<div class="part screen"><em></em><strong>9:41</strong><span></span></div>'];
    const q = make(s, `<div class="fx" tabindex="0"><div class="phone">${parts.join("")}</div></div>`, t("Hover or tap", "Passe o mouse ou toque"));
    const layers = [...s.board.querySelectorAll(".part")];
    const phone = q(".phone");
    const area = q(".fx");
    let open = false;
    const amount = s.spring(0, 90, 15, v => {
      phone.style.transform = `rotateX(${v * 52}deg) rotateZ(${v * -38}deg)`;
      layers.forEach((el, i) => { el.style.transform = `translateZ(${(i - 1.5) * (3 + v * 48)}px)`; });
    });
    const set = state => { open = state; amount.to(open ? 1 : 0); };
    s.on(area, "pointerenter", e => { if (e.pointerType === "mouse") set(true); });
    s.on(area, "pointerleave", e => { if (e.pointerType === "mouse") set(false); });
    s.on(area, "pointerup", e => { if (e.pointerType !== "mouse") set(!open); });
    s.on(area, "focus", () => set(true));
    s.on(area, "blur", () => set(false));
    return { play: () => { set(true); s.wait(1800, () => set(false)); } };
  }

  function spotlight(s) {
    const q = make(s, `<div class="fx"><div class="center" style="font-size:30px;font-weight:700;text-align:center">${t("Hidden<br>message", "Mensagem<br>escondida")}</div><div class="dark" style="position:absolute;inset:0"></div></div>`, t("Move to reveal", "Mova para revelar"));
    const move = p => { q(".dark").style.background = `radial-gradient(circle at ${p.x}px ${p.y}px,transparent 45px,#000 85px)`; };
    move({ x: 80, y: 80 });
    track(s, q(".fx"), move);
    return { play: () => sweep(s, 2.5, k => move({ x: 40 + k * 240, y: 139 + Math.sin(k * 7) * 50 })) };
  }

  function portrait(s) {
    const q = make(s, '<div class="fx"><canvas width="320" height="278"></canvas></div>', t("Scatter the face", "Disperse o rosto"));
    const ctx = q("canvas").getContext("2d");
    let dots = [], mouse = null, active = false;
    const step = () => {
      let moving = false;
      ctx.clearRect(0, 0, 320, 278);
      dots.forEach(d => {
        if (mouse) {
          const dx = d.px - mouse.x, dy = d.py - mouse.y, distance = Math.hypot(dx, dy) || 1;
          if (distance < 45) { d.px += dx / distance * 7; d.py += dy / distance * 7; }
        }
        d.px += (d.x - d.px) * 0.08; d.py += (d.y - d.py) * 0.08;
        if (Math.hypot(d.x - d.px, d.y - d.py) > 0.3) moving = true;
        ctx.fillStyle = d.c; ctx.fillRect(d.px, d.py, 2, 2);
      });
      return moving || !!mouse;
    };
    const wake = () => { if (!active) { active = true; s.run(() => (active = step())); } };
    const image = new Image();
    image.onload = () => {
      ctx.clearRect(0, 0, 320, 278);
      ctx.drawImage(image, 21, 0, 278, 278);
      const data = ctx.getImageData(0, 0, 320, 278).data;
      for (let y = 0; y < 278; y += 3) for (let x = 0; x < 320; x += 3) {
        const i = (y * 320 + x) * 4;
        if (data[i + 3] > 100) dots.push({ x, y, px:x, py:y, c:`rgb(${data[i]},${data[i+1]},${data[i+2]})` });
      }
      wake();
    };
    image.src = "assets/mascote-sono.png";
    track(s, q(".fx"), p => { mouse = p; wake(); });
    ["pointerleave", "pointerup", "pointercancel"].forEach(type => s.on(q(".fx"), type, () => { mouse = null; }));
    return { play: () => { dots.forEach(d => { d.px += Math.random()*120-60; d.py += Math.random()*120-60; }); wake(); } };
  }

  function smoothWheel(listener, box, enabled) {
    let target = 0, current = 0, frame = 0, previous = 0;
    const root = box === document.scrollingElement;
    const step = now => {
      current += (target - current) * (1 - Math.exp(-Math.max(0, now - previous) / 110));
      previous = now;
      box.scrollTop = current;
      if (Math.abs(target - current) < .5) {
        box.scrollTop = target;
        box.style.scrollBehavior = '';
        frame = 0;
        return;
      }
      frame = requestAnimationFrame(step);
    };
    listener.addEventListener('wheel', event => {
      if (event.defaultPrevented || event.ctrlKey || !enabled() || (root && document.querySelector('dialog[open]'))) return;
      if (root) {
        for (let node = event.target; node && node !== document.body; node = node.parentElement) {
          if (node.scrollHeight > node.clientHeight && /auto|scroll/.test(getComputedStyle(node).overflowY)) return;
        }
      }
      if (!frame) target = current = box.scrollTop;
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? box.clientHeight : 1;
      const next = Math.max(0, Math.min(box.scrollHeight - box.clientHeight, target + event.deltaY * unit));
      if (next === target && !frame) return;
      event.preventDefault();
      target = next;
      if (!frame) {
        previous = performance.now();
        box.style.scrollBehavior = 'auto';
        frame = requestAnimationFrame(step);
      }
    }, { passive: false });
  }

  function smoothScroll(s) {
    const names = [t("Aurora", "Aurora", "Aurora"), t("Tide", "Maré", "Marea"), t("Ember", "Brasa", "Brasa"), t("Cloud", "Nuvem", "Nube"), t("Orbit", "Órbita", "Órbita"), t("Forest", "Bosque", "Bosque")];
    const rows = Array.from({ length: 18 }, (_, i) => `<article style="display:flex;align-items:center;gap:14px;height:64px;margin:0 20px 10px;padding:0 14px;border:1px solid #262626;border-radius:16px;background:#101010;transform-origin:center"><span style="flex:none;width:36px;height:36px;border-radius:11px;background:linear-gradient(135deg,hsl(${i * 47} 70% 72%),hsl(${i * 47 + 60} 70% 52%))"></span><span style="display:grid;gap:7px;flex:1"><b style="font-size:13px">${names[i % names.length]}</b><span style="height:6px;width:${40 + (i * 29) % 50}%;border-radius:9px;background:#2a2a2a"></span></span><span style="color:#666;font-size:18px">›</span></article>`).join("");
    const q = make(s, `<div class="fx" style="overflow:hidden"><div class="glide" style="position:absolute;inset:0 0 34px;overflow:auto;scrollbar-width:none;padding:20px 0;mask-image:linear-gradient(transparent,#000 18%,#000 82%,transparent)" tabindex="0">${rows}</div><i class="meter" style="position:absolute;right:7px;top:20px;width:3px;height:48px;border-radius:9px;background:#fff"></i></div>`, t("Scroll the list", "Role a lista", "Desplaza la lista"));
    const box = q(".glide");
    const meter = q(".meter");
    const items = [...box.children];
    const paint = () => {
      const middle = box.scrollTop + box.clientHeight / 2;
      items.forEach(item => {
        const distance = Math.min(1, Math.abs(item.offsetTop + item.offsetHeight / 2 - middle) / (box.clientHeight / 2));
        item.style.scale = reduced.matches ? "1" : `${1 - distance * distance * .14}`;
        item.style.opacity = `${1 - distance * distance * .55}`;
      });
      const range = box.scrollHeight - box.clientHeight;
      meter.style.translate = `0 ${range > 0 ? box.scrollTop / range * (box.clientHeight - 88) : 0}px`;
    };
    s.on(box, "scroll", paint);
    smoothWheel(box, box, () => !reduced.matches);
    s.wait(50, paint);
    return { play: () => sweep(s, 4, k => { box.scrollTop = (1 - Math.cos(k * Math.PI * 2)) / 2 * (box.scrollHeight - box.clientHeight); }) };
  }

  function cuteTyping(s) {
    const q = make(s, `<div class="center" style="bottom:60px"><p class="cute" style="margin:0;padding:0 20px;font-size:26px;font-weight:800;text-align:center;overflow-wrap:anywhere"></p></div><input class="writer" maxlength="40" aria-label="${t("Type here", "Digite aqui", "Escribe aquí")}" placeholder="${t("Type here", "Digite aqui", "Escribe aquí")}" autocomplete="off">`, t("Write something cute", "Escreva algo fofo", "Escribe algo bonito"));
    const output = q(".cute");
    const input = q(".writer");
    const colors = ["#ffb3c7", "#ffd6a5", "#fdffb6", "#caffbf", "#e0c3fc"];
    const write = () => {
      const letters = [...input.value];
      while (output.children.length > letters.length) output.lastChild.remove();
      letters.forEach((letter, i) => {
        let char = output.children[i];
        if (char && char.dataset.letter === letter) return;
        if (!char) char = output.appendChild(document.createElement("span"));
        char.dataset.letter = letter;
        char.textContent = letter;
        char.style.cssText = "display:inline-block;white-space:pre;position:relative";
        if (reduced.matches) return;
        char.animate([{ transform: "translateY(18px) scale(.2) rotate(-18deg)", opacity: 0 }, { transform: "translateY(-8px) scale(1.3) rotate(8deg)", opacity: 1, offset: .55 }, { transform: "none" }], { duration: 520, easing: "cubic-bezier(.3,1.4,.5,1)" });
        const spark = char.appendChild(document.createElement("i"));
        spark.textContent = i % 2 ? "✦" : "♥";
        spark.style.cssText = `position:absolute;left:50%;top:0;font-size:12px;font-style:normal;pointer-events:none;color:${colors[i % colors.length]}`;
        spark.animate([{ transform: "translate(-50%,0) scale(.4)", opacity: 1 }, { transform: `translate(${i % 2 ? 40 : -140}%,-34px) scale(1.2)`, opacity: 0 }], { duration: 650, fill: "forwards" }).finished.then(() => spark.remove(), () => {});
      });
    };
    s.on(input, "input", write);
    const play = () => {
      s.clear();
      input.value = "";
      write();
      [...t("Hi, cutie!", "Oi, fofura!", "¡Hola, bonito!")].forEach((letter, i) => s.wait(150 + i * 110, () => { input.value += letter; write(); }));
    };
    s.wait(600, play);
    return { play };
  }


  function textReveal(s) {
    const words = t("Move to discover the hidden message", "Mova para descobrir a mensagem escondida", "Mueve para descubrir el mensaje oculto");
    const layer = style => `<div style="position:absolute;inset:0;display:grid;place-items:center;padding:24px;text-align:center;font-size:27px;font-weight:800;line-height:1.25;${style}">${words}</div>`;
    const q = make(s, `<div class="fx">${layer("color:#2c2c2c")}<div class="reveal" style="position:absolute;inset:0;background:#fff;color:#000">${layer("")}</div></div>`, "");
    const reveal = q(".reveal");
    const move = p => { reveal.style.clipPath = `circle(64px at ${p.x}px ${p.y}px)`; };
    move({ x: 160, y: 139 });
    track(s, q(".fx"), move);
    return { play: () => sweep(s, 3, k => move({ x: 160 + Math.sin(k * 6.28) * 100, y: 139 + Math.sin(k * 12.56) * 40 })) };
  }

  function tilt(s) {
    const q = make(s, `<div class="fx"><div class="tilt" style="position:absolute;left:70px;top:44px;width:180px;height:190px;border-radius:22px;border:1px solid #444;background:linear-gradient(145deg,#222,#080808);transform-style:preserve-3d;transition:transform .12s ease-out"><b style="position:absolute;left:20px;bottom:22px;font-size:22px;transform:translateZ(48px)">${t("Tilt me", "Incline-me", "Inclíname")}</b><i style="position:absolute;right:20px;top:20px;width:44px;height:44px;border-radius:50%;background:#fff;transform:translateZ(70px)"></i></div></div>`, t("Move over the card", "Passe sobre o cartão", "Pasa sobre la tarjeta"));
    const card = q(".tilt");
    const move = p => {
      if (reduced.matches) return;
      const x = Math.max(-1, Math.min(1, (p.x - 160) / 110)), y = Math.max(-1, Math.min(1, (p.y - 139) / 110));
      card.style.transform = `perspective(600px) rotateY(${x * 24}deg) rotateX(${y * -24}deg)`;
    };
    track(s, q(".fx"), move);
    return { play: () => sweep(s, 3, k => move({ x: 160 + Math.sin(k * 6.28) * 100, y: 139 + Math.cos(k * 6.28) * 70 })) };
  }

  function filling(s) {
    const q = make(s, '<div class="fx" style="overflow:auto;touch-action:pan-y;scrollbar-width:none" tabindex="0"><div style="height:800px"></div></div><div style="position:absolute;left:100px;top:30px;width:120px;height:200px;border:3px solid var(--line-strong);border-radius:0 0 30px 30px;overflow:hidden;pointer-events:none"><i class="water" style="position:absolute;inset:0;background:var(--accent);transform-origin:bottom"></i><b style="position:absolute;inset:0;display:grid;place-items:center">0%</b></div>', t("Scroll here", "Role aqui"));
    const box = q(".fx");
    const update = () => {
      const k = box.scrollTop / (box.scrollHeight - box.clientHeight || 1);
      q(".water").style.transform = `scaleY(${k})`;
      q("b").textContent = `${Math.round(k * 100)}%`;
    };
    update();
    s.on(box, "scroll", update);
    s.on(s.board.closest(".stage") || s.board, "wheel", e => {
      const before = box.scrollTop;
      box.scrollTop += e.deltaY;
      if (box.scrollTop !== before) e.preventDefault();
    });
    return { play: () => sweep(s, 2.5, k => { box.scrollTop = k * (box.scrollHeight - box.clientHeight); }) };
  }

  function typeIn(el, text, delay = 0, step = 16) {
    clearTimeout(el.typed);
    el.setAttribute("aria-label", text);
    let index = 0;
    el.replaceChildren(...text.split(/(\s+)/).map(part => {
      if (!part.trim()) return document.createTextNode(part);
      const word = document.createElement("span");
      word.style.display = "inline-block";
      [...part].forEach(letter => {
        const char = document.createElement("span");
        char.textContent = letter;
        char.style.display = "inline-block";
        char.animate([{ opacity: 0, transform: "translateY(.35em)", filter: "blur(4px)" }, { opacity: 1, transform: "none", filter: "blur(0)" }], { duration: 420, delay: delay + index++ * step, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" });
        word.append(char);
      });
      return word;
    }));
    el.typed = setTimeout(() => { el.textContent = text; }, delay + index * step + 500);
  }

  function typing(s) {
    const q = make(s, `<div class="center" style="bottom:60px"><p class="typed" style="margin:0;padding:0 24px;font-size:22px;text-align:center"></p></div><input class="writer" maxlength="60" aria-label="${t("Type here", "Digite aqui", "Escribe aquí")}" placeholder="${t("Type here", "Digite aqui", "Escribe aquí")}" autocomplete="off">`, t("Write something", "Escreva algo", "Escribe algo"));
    const output = q(".typed");
    const input = q(".writer");
    let previous = "";
    const write = () => {
      const value = input.value;
      if (!value.startsWith(previous)) output.textContent = previous = "";
      [...value.slice(previous.length)].forEach(letter => {
        const char = document.createElement("span");
        char.textContent = letter;
        char.style.cssText = "display:inline-block;white-space:pre";
        output.append(char);
        char.animate([{ opacity: 0, transform: "translateY(10px)", filter: "blur(6px)" }, { opacity: 1, transform: "none", filter: "blur(0)" }], { duration: 450, easing: "cubic-bezier(.16,1,.3,1)" });
      });
      previous = value;
    };
    s.on(input, "input", write);
    const play = () => {
      s.clear();
      input.value = "";
      write();
      [...t("Smooth, not robotic.", "Suave, sem parecer robótico.", "Suave, sin parecer robótico.")].forEach((letter, i) => s.wait(200 + i * 75, () => { input.value += letter; write(); }));
    };
    s.wait(600, play);
    return { play };
  }

  function parallax(s) {
    const layers = [
      '<circle cx="232" cy="72" r="34" fill="#fff4d6"/><g fill="#fff"><circle cx="40" cy="40" r="1.5"/><circle cx="96" cy="78" r="1"/><circle cx="150" cy="34" r="1.5"/><circle cx="292" cy="130" r="1"/></g>',
      '<path fill="#4b4f8f" d="M-40 210L50 120L120 185L200 105L290 190L360 140V320H-40Z"/>',
      '<path fill="#2b2d5c" d="M-40 230L30 180L100 225L180 160L260 232L320 190L360 215V320H-40Z"/>',
      '<path fill="#12122b" d="M-40 255Q70 210 160 250T360 240V320H-40Z"/><path fill="#12122b" d="M48 250l14-42 14 42zM250 252l18-54 18 54z"/>'
    ];
    const q = make(s, `<div class="fx" style="background:linear-gradient(#0b0d2a,#7a4d7e)">${layers.map(shape => `<svg class="depth" viewBox="0 0 320 278" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%;overflow:visible">${shape}</svg>`).join("")}</div>`, t("Move for depth", "Mova e veja"));
    const items = [...s.board.querySelectorAll(".depth")];
    const move = p => items.forEach((el, i) => { const x = (p.x - 160) / 160, y = (p.y - 139) / 139; el.style.transform = `perspective(500px) translate(${x * (i + 0.4) * -22}px,${y * (i + 0.4) * -10}px) rotateY(${x * 14}deg) rotateX(${y * -12}deg) scale(${1.25 + i * 0.03})`; });
    move({ x: 160, y: 139 });
    track(s, q(".fx"), move);
    return { play: () => sweep(s, 2.5, k => move({ x: 160 + Math.sin(k * 6.28) * 140, y: 139 + Math.sin(k * 12.56) * 80 })) };
  }

  function gridHoverGlow(s) {
    const q = make(s, '<canvas class="grid-glow" style="transform:perspective(600px) rotateX(48deg) rotateZ(28deg) scale(.95)" aria-label="Grid hover glow"></canvas>', t("Move across the grid", "Mova sobre a grade", "Muévete sobre la cuadrícula"));
    const canvas = q("canvas");
    const ctx = canvas.getContext("2d");
    const width = 320, height = 278, size = 34, fade = 0.93;
    const glow = [255, 255, 255];
    const cols = Math.ceil(width / size), rows = Math.ceil(height / size);
    const cells = new Float32Array(cols * rows);
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.ceil(width * dpr);
    canvas.height = Math.ceil(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    let last = null, running = false;
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        const v = cells[r * cols + c], x = c * size + 1, y = r * size + 1, w = size - 2;
        if (v > 0.01) {
          ctx.fillStyle = `rgba(${glow},${v * 0.85})`;
          ctx.fillRect(x, y, w, w);
          ctx.strokeStyle = `rgba(${glow},${Math.min(1, v)})`;
          ctx.strokeRect(x + 0.5, y + 0.5, w - 1, w - 1);
        }
      }
    };
    const animate = dt => {
      const factor = Math.pow(fade, dt * 60);
      let active = false;
      for (let i = 0; i < cells.length; i++) {
        cells[i] *= factor;
        if (cells[i] > 0.01) active = true;
        else cells[i] = 0;
      }
      draw();
      if (!active) running = false;
      return active;
    };
    const light = (x, y) => {
      const c = Math.floor(x / size), r = Math.floor(y / size);
      if (c < 0 || r < 0 || c >= cols || r >= rows) return;
      cells[r * cols + c] = 1;
      for (const [dc, dr] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const cc = c + dc, rr = r + dr;
        if (cc >= 0 && rr >= 0 && cc < cols && rr < rows) {
          const k = rr * cols + cc;
          cells[k] = Math.max(cells[k], 0.35);
        }
      }
    };
    const move = p => {
      if (last) {
        const dx = p.x - last.x, dy = p.y - last.y;
        const steps = Math.max(1, Math.ceil(Math.hypot(dx, dy) / (size / 2)));
        for (let i = 1; i <= steps; i++) light(last.x + dx * i / steps, last.y + dy * i / steps);
      } else light(p.x, p.y);
      last = p;
      if (reduced.matches) { draw(); return; }
      if (!running) { running = true; s.run(animate); }
    };
    const leave = () => {
      last = null;
      if (reduced.matches) { cells.fill(0); draw(); }
    };
    ["pointermove", "pointerdown"].forEach(type => s.on(canvas, type, e => move({ x: e.offsetX * width / canvas.offsetWidth, y: e.offsetY * height / canvas.offsetHeight }), { passive: true }));
    ["pointerleave", "pointercancel"].forEach(type => s.on(canvas, type, leave));
    draw();
    return { play() {
      last = null;
      if (reduced.matches) { move({ x: width / 2, y: height / 2 }); return; }
      sweep(s, 2, k => {
        move({ x: width / 2 + Math.sin(k * Math.PI * 4) * 140, y: 22 + k * (height - 44) });
        if (k === 1) last = null;
      });
    } };
  }

  const extra = (factory, enTitle, ptTitle, spec, enBrief, ptBrief) => animation(factory, entry(enTitle, enBrief.split(". ")[0] + ".", spec, enBrief), entry(ptTitle, ptBrief.split(". ")[0] + ".", spec, ptBrief));
  animations.push(
    extra(toggle, "Elastic toggle", "Interruptor elástico", "dual spring", "An on/off switch whose knob stretches toward the other side. The leading edge uses a stiff spring and the trailing edge a soft one. The track turns green when on.", "Interruptor cuja bolinha estica ao mudar. A borda da frente usa mola rígida e a de trás, mola suave. O trilho fica verde ao ligar."),
    extra(exploded, "Exploded view", "Vista explodida", "CSS 3D · hover", "A realistic phone that splits into its parts on hover. Screen, board, battery and back glass separate in 3D with a spring, then rejoin when the cursor leaves. Tap works on touch.", "Celular realista que se separa em peças ao passar o mouse. Tela, placa, bateria e traseira se afastam em 3D com mola e se unem quando o cursor sai. No toque, basta tocar."),
    extra(spotlight, "Spotlight cursor", "Modo lanterna", "radial mask", "A dark page lit by a circle that follows the cursor. The content only shows inside the light.", "Página escura iluminada por um círculo no cursor. O conteúdo só aparece dentro da luz."),
    extra(portrait, "Particle portrait", "Retrato de partículas", "canvas sampling", "A portrait built from thousands of small particles. The cursor scatters them and they return to place.", "Retrato formado por milhares de pequenas partículas. O cursor espalha e elas voltam ao lugar."),
    extra(filling, "Scroll fill", "Scroll que enche", "scroll linked", "A shape that fills like rising liquid as you scroll. The fill matches the scroll percentage. Example: a coffee shop page where a cup fills while you scroll.", "Forma que enche como líquido ao rolar. O nível acompanha a porcentagem da rolagem. Exemplo: site de café onde a xícara enche ao rolar."),
    extra(smoothScroll, "Smooth scroll", "Rolagem suave", "lerp · 110 ms", "Scrolling that glides to its destination. Intercept the wheel, keep a target position and move toward it every frame with time based easing of 110 ms. Keep nested scroll areas, keyboard, touch and reduced motion native.", "Rolagem que desliza até o destino. Capture a roda do mouse, guarde a posição alvo e aproxime a cada quadro com suavização de 110 ms baseada no tempo. Mantenha áreas roláveis internas, teclado, toque e movimento reduzido nativos."),
    extra(cuteTyping, "Cute typing", "Digitação fofa", "bounce · 520 ms", "Each typed letter pops in with a bouncy overshoot and releases a tiny pastel heart or star. Letters rise 18 px, scale past 1.3 and settle in 520 ms. Respect reduced motion.", "Cada letra digitada salta com efeito elástico e solta um coraçãozinho ou estrela em tom pastel. Sobe 18 px, passa de 1,3 de escala e assenta em 520 ms. Respeite movimento reduzido."),
    extra(textReveal, "Cursor text reveal", "Texto revelado pelo cursor", "clip-path · 64 px", "The cursor reveals the text with a circular clip-path. Stack a highlighted copy over a dim copy and move the circle with the pointer. Support touch.", "O cursor revela o texto com um clip-path circular. Sobreponha uma cópia destacada a uma cópia apagada e mova o círculo com o ponteiro. Suporte toque."),
    extra(tilt, "3D tilt", "Inclinação 3D", "perspective 600 · 24°", "The card tilts in 3D following the pointer, with inner elements raised using translateZ. Return smoothly and respect reduced motion.", "O cartão inclina em 3D seguindo o ponteiro, com elementos internos elevados por translateZ. Retorne suave e respeite movimento reduzido."),
    extra(typing, "Smooth typing", "Smooth typing", "per letter · 450 ms", "Text that appears softly while you write. Each letter rises 10 px, unblurs and fades in over 450 ms with expo out easing.", "Text that appears softly while you write. Each letter rises 10 px, unblurs and fades in over 450 ms with expo out easing."),
    extra(parallax, "3D parallax", "Paralaxe 3D", "layered depth", "Elements placed at different depths. Cursor or scroll moves each layer by a different amount.", "Elementos separados em profundidades diferentes. Cursor ou rolagem move cada camada em ritmo próprio."),
    extra(gridHoverGlow, "Grid hover glow", "Brilho de grade ao passar", "canvas · 34 px · fade 0.93",
      "A canvas pixel grid lights up under the pointer and fades gradually. Put a canvas after the body opens, fixed to the viewport behind content with position relative and z-index 1. In JavaScript use 34 px cells, no visible base grid, only a glowing trail in the accent color. Light the hovered cell at 1 and its four neighbors at 0.35. Interpolate pointer movement every 17 px. Draw with requestAnimationFrame and fade by 0.93 per 60 Hz frame, normalized by elapsed time. Use devicePixelRatio up to 2, resize the canvas with the viewport, support pointer events and reduced motion.",
      "Uma grade de pixels no canvas acende sob o ponteiro e desaparece aos poucos. Coloque um canvas após abrir o body, fixo na tela atrás do conteúdo, que usa position relative e z-index 1. No JavaScript use células de 34 px, sem grade de fundo visível, apenas o rastro na cor de destaque. Acenda a célula em 1 e as quatro vizinhas em 0,35. Interpole o movimento a cada 17 px. Desenhe com requestAnimationFrame e aplique fade 0,93 por quadro a 60 Hz, ajustado pelo tempo. Use devicePixelRatio até 2, redimensione com a tela e suporte ponteiro e movimento reduzido.")
  );

  const gridGlowEntry = animations.find(item => item.factory === gridHoverGlow);
  gridGlowEntry.es.brief = "Una cuadrícula canvas ilumina los bloques bajo el puntero y se apaga poco a poco. Usa celdas de 34 px, sin cuadrícula de fondo visible, solo el rastro en el color de acento. Ilumina la celda y sus cuatro vecinas, interpola el movimiento cada 17 px y aplica un desvanecimiento de 0,93 por fotograma a 60 Hz, ajustado al tiempo. Coloca el canvas fijo detrás del contenido. Ajusta el tamaño a la ventana y a devicePixelRatio hasta 2. Admite eventos de puntero y movimiento reducido.";

  animations.forEach(item => {
    item["pt-pt"] = entry(european(item.pt.title), european(item.pt.desc), item.pt.spec, item.pt.brief);
    Object.entries(window.MOTION_LOCALES).forEach(([code, locale]) => {
      item[code] = entry(locale.titles[item.en.title] ?? item.en.title, locale.descs[item.en.title] ?? item.en.desc, item.en.spec, item.en.brief);
    });
  });
  const promptFor = item => (lang.startsWith("pt") ? [
    "Adicione o efeito abaixo ao MEU projeto. Não recrie o exemplo nem faça uma página de demonstração.",
    `EFEITO: ${item.pt.title}`,
    item.pt.brief,
    "COMO ADAPTAR\n1. Antes de codar, analise o projeto: tecnologia, cores, fontes, espaçamentos e componentes.\n2. Preserve o comportamento e o movimento descritos. Cores, textos, imagens, tamanhos e cenário são só referência: troque pelos do projeto.\n3. Aplique no elemento existente que mais combina e diga onde aplicou.\n4. Se você não tem acesso ao projeto, pergunte sobre ele antes de escrever código.\n5. Entregue código completo, responsivo, com toque e movimento reduzido."
  ] : lang === "es" ? [
    "Añade el efecto de abajo a MI proyecto. No recrees el ejemplo ni hagas una página de demostración.",
    `EFECTO: ${item.es.title}`,
    item.es.brief,
    "CÓMO ADAPTAR\n1. Antes de programar, analiza el proyecto: tecnología, colores, fuentes, espaciado y componentes.\n2. Conserva el comportamiento y el movimiento descritos. Colores, textos, imágenes, tamaños y escenario son solo referencia: usa los del proyecto.\n3. Aplícalo al elemento existente que mejor encaje e indica dónde.\n4. Si no tienes acceso al proyecto, pregunta por él antes de escribir código.\n5. Entrega código completo y adaptable, con soporte táctil y movimiento reducido."
  ] : [
    "Add the effect below to MY project. Do not recreate the example or build a demo page.",
    `EFFECT: ${item.en.title}`,
    item.en.brief,
    "HOW TO ADAPT\n1. Before coding, study the project: stack, colors, fonts, spacing and components.\n2. Keep the described behavior and motion. Colors, texts, images, sizes and scenario are only references: use the project's own.\n3. Apply it to the existing element that fits best and say where.\n4. If you cannot see the project, ask about it before writing code.\n5. Deliver complete, responsive code with touch and reduced motion support."
  ]).join("\n\n");

  function mount(stage, factory) {
    const board = document.createElement("div");
    board.className = "board";
    stage.replaceChildren(board);
    const scope = createScope(board);
    const api = factory(scope);
    return { board, play: api.play, destroy: () => scope.destroy() };
  }

  const byId = id => document.getElementById(id);
  const grid = byId("grid");
  const dialog = byId("focus");
  const focusStage = byId("focus-stage");
  const ease = "cubic-bezier(.16,1,.3,1)";
  const resetIcon = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 8a5 5 0 1 0 1.6-3.7M3 2.5v2.8h2.8"/></svg>';
  const spin = button => {
    button.classList.add("spin");
    setTimeout(() => button.classList.remove("spin"), 500);
  };
  const label = (el, text) => {
    el.setAttribute("aria-label", text);
    el.title = text;
  };
  let noteAnimation;
  const notify = text => {
    const note = byId("note");
    note.textContent = text;
    noteAnimation?.cancel();
    noteAnimation = note.animate([{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none", offset: .12 }, { opacity: 1, offset: .85 }, { opacity: 0 }], { duration: 2200, easing: "ease-out" });
  };

  const composer = byId("composer");
  const preview = byId("opt-preview");
  const composerCopy = byId("composer-copy");
  let composing = null;
  const status = byId("copy-status");
  const refresh = () => {
    preview.value = promptFor(composing);
  };
  const showStatus = copied => {
    status.classList.toggle("failed", !copied);
    status.textContent = copied
      ? t("✓ Prompt copied to your clipboard!", "✓ Prompt copiado para a área de transferência!")
      : t("Could not copy. Select the text and press Ctrl+C.", "Não foi possível copiar. Selecione o texto e use Ctrl+C.");
    status.animate([{ opacity: 0, transform: "translateY(-8px) scale(.96)" }, { opacity: 1, transform: "none" }], { duration: 420, easing: ease });
  };
  const copyText = async () => {
    if (site.open && step >= 0 && step === steps.length - 1) return;
    preview.focus();
    preview.select();
    try {
      if (document.execCommand("copy")) { showStatus(true); return; }
    } catch {}
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard API unavailable");
      await navigator.clipboard.writeText(preview.value);
      showStatus(true);
    } catch {
      showStatus(false);
    }
  };
  const openComposer = item => {
    if (site.open && step >= 0 && step === steps.length - 1) return;
    composing = item;
    byId("composer-title").textContent = item[lang].title;
    composerCopy.textContent = t("Copy again", "Copiar de novo");
    refresh();
    byId("warn").textContent = t("Paste it into an AI that can see your project, or describe the project along with it.", "Cole numa IA que veja seu projeto, ou descreva o projeto junto.", "Pégalo en una IA que vea tu proyecto, o describe el proyecto.");
    status.textContent = "";
    composer.showModal();
    composer.animate([{ opacity: 0, transform: "translateY(30px) scale(.94)" }, { opacity: 1, transform: "none" }], { duration: 450, easing: ease });
    copyText();
  };
  byId("composer-close").addEventListener("click", () => composer.close());
  composerCopy.addEventListener("click", copyText);

  const cards = animations.map((item, index) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `<div class="card-head"><h2></h2><p class="desc"></p><span class="spec"></span></div><div class="stage"></div><div class="card-foot"><button type="button" class="ghost copy-prompt"></button><div class="actions"><button type="button" class="ghost play"></button><button type="button" class="ghost icon-btn reset">${resetIcon}</button><button type="button" class="ghost icon-btn expand"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 3H13v3.5M13 3L9 7M6.5 13H3V9.5M3 13l4-4"/></svg></button></div></div>`;
    grid.append(card);
    const stage = card.querySelector(".stage");
    const state = { card, item, instance: mount(stage, item.factory) };
    state.reset = () => {
      state.instance.destroy();
      state.instance = mount(stage, item.factory);
      state.instance.board.animate([{ opacity: 0, scale: ".94" }, { opacity: 1, scale: "1" }], { duration: 420, easing: ease });
    };
    const resetButton = card.querySelector(".reset");
    const copyButton = card.querySelector(".copy-prompt");
    resetButton.addEventListener("click", () => { spin(resetButton); state.reset(); });
    card.querySelector(".play").addEventListener("click", () => { state.reset(); state.instance.play(); });
    card.querySelector(".expand").addEventListener("click", () => openFocus(index));
    copyButton.addEventListener("click", () => openComposer(item));
    card.addEventListener("pointermove", e => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
    card.animate([{ opacity: 0, translate: "0 24px" }, { opacity: 1, translate: "0 0" }], { duration: 700, delay: index * 60, easing: ease, fill: "backwards" });
    return state;
  });

  const writeCard = state => {
    const { card, item } = state;
    const copy = item[lang];
    card.querySelector("h2").textContent = copy.title;
    card.querySelector(".desc").textContent = copy.desc;
    card.querySelector(".spec").textContent = copy.spec;
    card.querySelector(".copy-prompt").textContent = t("Copy prompt", "Copiar prompt");
    card.querySelector(".play").textContent = t("▶ Test", "▶ Testar");
    label(card.querySelector(".reset"), t("Reset", "Reiniciar"));
    label(card.querySelector(".expand"), t("Focus view", "Ver em destaque"));
  };

  const site = byId("site");
  const route = () => t("scroll-fill", "scroll-que-enche");
  let siteTransition = null;
  let siteClosing = false;
  const closeSite = () => {
    if (!site.open || siteClosing) return;
    siteClosing = true;
    siteTransition?.cancel();
    if (reduced.matches) { site.close(); return; }
    siteTransition = site.animate([
      { transform: "translateX(0)", opacity: 1 },
      { transform: "translateX(100%)", opacity: .86 }
    ], { duration: 460, easing: "cubic-bezier(.6,0,.84,0)" });
    siteTransition.onfinish = () => { siteTransition = null; siteClosing = false; site.close(); };
  };
  const openSite = () => {
    const menu = [["Espresso", "$3"], [t("Pour over", "Coado"), "$4"], ["Cappuccino", "$5"], ["Cold brew", "$6"]];
    site.innerHTML = `<div class="bar-url"><button type="button" class="ghost">← ${t("Back", "Voltar")}</button><span>motionlabs/${route()}</span></div>
      <div class="coffee"><svg viewBox="0 0 1200 40" preserveAspectRatio="none"><path d="M0 20Q75 0 150 20T300 20T450 20T600 20T750 20T900 20T1050 20T1200 20T1350 20T1500 20V40H0Z"/></svg></div><b class="level">0%</b>
      <div class="cafe" tabindex="0"><div class="track2">
        <section><h3>${t("Slow coffee.", "Café sem pressa.")}</h3><p>${t("Scroll down and fill the whole page.", "Role e encha a página inteira.")} ↓</p></section>
        <section><h3>Menu</h3><ul>${menu.map(([name, price]) => `<li><span>${name}</span><b>${price}</b></li>`).join("")}</ul></section>
        <section><h3>${t("The beans.", "Os grãos.")}</h3><p>${t("Roasted in small batches, ground when you order.", "Torrados em pequenos lotes, moídos na hora do pedido.")}</p></section>
        <section><h3>${t("Cup full.", "Xícara cheia.")}</h3><p>${t("Demo shop. Open every day, 8am to 7pm.", "Cafeteria fictícia. Todos os dias, 8h às 19h.")}</p></section>
      </div></div>`;
    const scroller = site.querySelector(".cafe");
    const coffee = site.querySelector(".coffee");
    const content = scroller.firstElementChild;
    let level = 0;
    let touch = null;
    const pour = delta => {
      level = clamp(level + delta / 1800, 0, 1);
      content.style.transform = `translateY(${-level * Math.max(0, content.offsetHeight - scroller.clientHeight)}px)`;
      coffee.style.height = `${level * (scroller.clientHeight + 30)}px`;
      site.querySelector(".level").textContent = `${Math.round(level * 100)}%`;
      const top = scroller.getBoundingClientRect().bottom - level * (scroller.clientHeight + 30);
      content.querySelectorAll("h3,p,li").forEach(el => {
        const box = el.getBoundingClientRect();
        el.classList.toggle("wet", box.top + box.height / 2 > top);
      });
    };
    scroller.addEventListener("wheel", e => { e.preventDefault(); pour(e.deltaY * (e.deltaMode ? 32 : 1)); }, { passive: false });
    scroller.addEventListener("pointerdown", e => { touch = e.clientY; scroller.setPointerCapture(e.pointerId); });
    scroller.addEventListener("pointermove", e => { if (touch !== null) { pour((touch - e.clientY) * 2.5); touch = e.clientY; } });
    ["pointerup", "pointercancel"].forEach(type => scroller.addEventListener(type, () => { touch = null; }));
    scroller.addEventListener("keydown", e => {
      const delta = { ArrowDown: 120, PageDown: 500, " ": 500, ArrowUp: -120, PageUp: -500, End: 1800, Home: -1800 }[e.key];
      if (delta) { e.preventDefault(); pour(delta); }
    });
    site.querySelector("button").addEventListener("click", closeSite);
    if (!site.open) {
      site.showModal();
      if (!reduced.matches) {
        siteTransition = site.animate([
          { transform: "translateX(100%)", opacity: .86 },
          { transform: "translateX(0)", opacity: 1 }
        ], { duration: 620, easing: "cubic-bezier(.16,1,.3,1)" });
        siteTransition.onfinish = () => { siteTransition = null; };
      }
    }
    scroller.focus();
    location.hash = route();
  };
  site.addEventListener("click", event => { if (event.target === site) closeSite(); });
  site.addEventListener("cancel", event => { event.preventDefault(); closeSite(); });
  site.addEventListener("close", () => {
    siteTransition?.cancel();
    siteTransition = null;
    siteClosing = false;
    location.hash = "";
  });
  const fillCard = cards.find(state => state.item.factory === filling);
  const siteButton = document.createElement("button");
  siteButton.type = "button";
  siteButton.className = "ghost open-site";
  fillCard.card.querySelector(".actions").prepend(siteButton);
  siteButton.addEventListener("click", openSite);
  const compareButtons = [[smoothScroll, "scroll"], [balloon, "balloon"], [tabs, "tabs"], [cards[0].item.factory, "button"]].map(([factory, kind]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "ghost open-site";
    cards.find(state => state.item.factory === factory).card.querySelector(".actions").prepend(button);
    button.addEventListener("click", () => window.openComparison(kind, t));
    return button;
  });
  const writeSiteButton = () => { compareButtons.forEach(button => { button.textContent = t("Open comparison ↗", "Abrir comparação ↗", "Abrir comparación ↗"); }); siteButton.textContent = t("Open site ↗", "Abrir site ↗"); };

  const groups = [
    ["All", "Tudo", "Todo", null],
    ["Buttons", "Botões", "Botones", [elastic, hold, magnet, progress, menu, toggle, heart]],
    ["Interface", "Interface", "Interfaz", [tabs, skeleton, search, balloon]],
    ["Typing", "Digitação", "Escritura", [typing, cuteTyping]],
    ["Scroll & 3D", "Scroll e 3D", "Desplazamiento y 3D", [exploded, filling, smoothScroll]],
    ["Cursor", "Cursor", "Cursor", [spotlight, portrait, parallax, gridHoverGlow, textReveal, tilt]]
  ];
  let group = 0;
  const find = byId("find");
  const field = document.createElement("div");
  field.className = "find-wrap";
  find.before(field);
  const mirror = document.createElement("div");
  mirror.className = "find-text";
  mirror.setAttribute("aria-hidden", "true");
  const line = document.createElement("span");
  mirror.append(line);
  field.append(find, mirror);
  let shown = "";
  const paint = () => {
    const value = find.value;
    let keep = 0;
    while (keep < shown.length && shown[keep] === value[keep]) keep++;
    while (line.children.length > keep) line.lastChild.remove();
    for (let i = keep; i < value.length; i++) {
      const char = document.createElement("span");
      char.textContent = value[i];
      line.append(char);
      char.animate([{ opacity: 0, transform: "translateY(8px)", filter: "blur(5px)" }, { opacity: 1, transform: "none", filter: "blur(0)" }], { duration: 420, easing: ease });
    }
    shown = value;
    requestAnimationFrame(() => { line.style.translate = `${-find.scrollLeft}px 0`; });
  };
  ["scroll", "keyup", "pointerup"].forEach(type => find.addEventListener(type, () => { line.style.translate = `${-find.scrollLeft}px 0`; }));
  const filter = () => {
    paint();
    const term = find.value.trim().toLowerCase();
    cards.forEach(state => {
      const inGroup = !groups[group][3] || groups[group][3].includes(state.item.factory);
      state.card.hidden = !inGroup || !state.item[lang].title.toLowerCase().includes(term);
    });
  };
  const writeNav = () => {
    find.placeholder = t("Search", "Buscar");
    find.setAttribute("aria-label", find.placeholder);
    byId("title").innerHTML = `${t("Animations", "Animações")} <span>2026</span>`;
    const count = i => groups[i][3] ? groups[i][3].length : animations.length;
    catLabel.textContent = t(groups[group][0], groups[group][1], groups[group][2]);
    catItems.forEach((item, i) => {
      item.innerHTML = `${t(groups[i][0], groups[i][1], groups[i][2])}<span>${count(i)}</span>`;
      item.setAttribute("aria-checked", i === group);
    });
    filter();
  };
  const nav = byId("nav");
  nav.innerHTML = `<div class="cat"><button type="button" class="cat-trigger" aria-haspopup="menu" aria-expanded="false"><b></b><svg class="plus" viewBox="0 0 14 14"><path d="M7 1v12M1 7h12"/></svg></button><div class="cat-list" role="menu" inert>${groups.map(() => '<button type="button" class="cat-item" role="menuitemradio"></button>').join("")}</div></div>`;
  const cat = nav.firstElementChild;
  const catTrigger = cat.querySelector(".cat-trigger");
  const catLabel = catTrigger.querySelector("b");
  const catList = cat.querySelector(".cat-list");
  const catItems = [...catList.children];
  const ui = createScope(document.body);
  let catOpen = false;
  const grow = ui.spring(0, 300, 23, v => {
    cat.style.height = `${Math.max(44, lerp(44, 52 + groups.length * 40, v))}px`;
    cat.style.width = `${lerp(78, 100, v)}%`;
    catTrigger.querySelector("svg").style.transform = `rotate(${v * 135}deg)`;
  });
  const setMenu = state => {
    if (state === catOpen) return;
    catOpen = state;
    grow.damping = state ? 23 : 32;
    grow.to(state ? 1 : 0);
    catTrigger.setAttribute("aria-expanded", state);
    catList.inert = !state;
    catItems.forEach((item, i) => {
      item.getAnimations().forEach(a => a.cancel());
      const hidden = { opacity: 0, transform: "translateY(-10px) scale(.92)" };
      const visible = { opacity: 1, transform: "none" };
      item.animate(state ? [hidden, visible] : [visible, hidden], { duration: state ? 380 : 140, delay: state ? 60 + i * 40 : 0, fill: "both", easing: ease });
    });
  };
  const reveal = () => {
    if (reduced.matches) return;
    cards.filter(state => !state.card.hidden).forEach(({ card }, i) => {
      card.classList.add("veil");
      clearTimeout(card.veil);
      card.veil = setTimeout(() => {
        card.classList.remove("veil");
        const lag = Math.min(i, 6) * 30;
        typeIn(card.querySelector("h2"), cards.find(state => state.card === card).item[lang].title, lag);
        typeIn(card.querySelector(".desc"), cards.find(state => state.card === card).item[lang].desc, lag + 180, 9);
        [...card.children].slice(1).forEach(el => el.animate([{ opacity: 0, transform: "translateY(10px)", filter: "blur(6px)", clipPath: "inset(0 100% 0 0)" }, { opacity: 1, transform: "none", filter: "blur(0)", clipPath: "inset(0 0% 0 0)" }], { duration: 700, easing: ease }));
      }, 500 + Math.min(i, 6) * 130);
    });
  };
  catTrigger.addEventListener("click", () => setMenu(!catOpen));
  catItems.forEach((item, i) => item.addEventListener("click", () => {
    group = i;
    setMenu(false);
    writeNav();
    reveal();
  }));
  document.addEventListener("pointerdown", e => { if (!cat.contains(e.target)) setMenu(false); });
  cat.addEventListener("keydown", e => { if (e.key === "Escape") { setMenu(false); catTrigger.focus(); } });

  const views = document.createElement("div");
  views.className = "views";
  views.setAttribute("role", "tablist");
  views.innerHTML = `<i></i><button type="button" role="tab" aria-selected="true">${t("Grid", "Grade", "Cuadrícula")}</button><button type="button" role="tab" aria-selected="false">${t("List", "Lista", "Lista")}</button>`;
  document.querySelector(".tools").prepend(views);
  const pill = views.firstElementChild;
  const tabList = [...views.querySelectorAll("button")];
  let from = 4;
  let to = 84;
  const drawTab = () => {
    pill.style.width = `${Math.max(20, to - from)}px`;
    pill.style.transform = `translateX(${from}px) scaleY(${clamp(1 - (to - from - 80) / 500, 0.78, 1.08)})`;
  };
  const head = ui.spring(4, 320, 28, v => { from = v; drawTab(); }, 0.05);
  const tail = ui.spring(84, 320, 28, v => { to = v; drawTab(); }, 0.05);
  let view = 0;
  tabList.forEach((tab, i) => tab.addEventListener("click", () => {
    if (i === view) return;
    view = i;
    head.stiffness = i ? 190 : 480;
    tail.stiffness = i ? 480 : 190;
    head.to(4 + i * 80);
    tail.to(84 + i * 80);
    tabList.forEach((b, n) => b.setAttribute("aria-selected", n === i));
    grid.classList.toggle("list", i === 1);
    grid.animate([{ opacity: 0, transform: `translateX(${i ? 22 : -22}px)`, filter: "blur(5px)" }, { opacity: 1, transform: "none", filter: "blur(0)" }], { duration: 450, easing: ease });
  }));
  const elasticControlSelector = ".copy-prompt,.open-site,.expand";
  let elasticPressed = null;
  const pressElasticControl = button => {
    elasticPressed = button;
    button.getAnimations().forEach(animation => animation.cancel());
    button.animate([{ transform: "scale(1,1)" }, { transform: "scale(1.1,.82)" }], { duration: 100, easing: "ease-out", fill: "forwards" });
  };
  const releaseElasticControl = () => {
    if (!elasticPressed) return;
    const button = elasticPressed;
    elasticPressed = null;
    button.getAnimations().forEach(animation => animation.cancel());
    button.animate([
      { transform: "scale(1.1,.82)" },
      { transform: "scale(1.16,.74)", offset: .18 },
      { transform: "scale(.92,1.08)", offset: .48 },
      { transform: "scale(1.04,.97)", offset: .76 },
      { transform: "scale(1,1)" }
    ], { duration: 560, easing: "cubic-bezier(.22,.8,.25,1)" });
  };
  document.addEventListener("pointerdown", event => {
    const control = event.target.closest(elasticControlSelector);
    if (control) { pressElasticControl(control); return; }
    event.target.closest(".ghost")?.animate([{ scale: "1" }, { scale: "1.08 .86" }, { scale: ".96 1.05" }, { scale: "1" }], { duration: 450, easing: "ease-out" });
  });
  document.addEventListener("pointerup", releaseElasticControl);
  document.addEventListener("pointercancel", releaseElasticControl);
  document.addEventListener("keydown", event => {
    if (!event.repeat && (event.key === "Enter" || event.key === " ")) {
      const control = event.target.closest?.(elasticControlSelector);
      if (control && !elasticPressed) pressElasticControl(control);
    }
  });
  document.addEventListener("keyup", releaseElasticControl);
  byId("intro").addEventListener("close", reveal);
  setTimeout(() => { if (!byId("intro").open && !byId("site").open) reveal(); });
  find.addEventListener("input", filter);
  byId("reset-all").addEventListener("click", e => {
    spin(e.currentTarget);
    cards.forEach((state, i) => setTimeout(state.reset, i * 45));
  });

  smoothWheel(window, document.scrollingElement, () => !reduced.matches);
  const header = createScope(document.body);

  const applyLanguage = () => {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : lang === "pt-pt" ? "pt-PT" : lang;
    cards.forEach(state => { state.reset(); writeCard(state); });
    const count = animations.length;
    byId("tagline").textContent = t(`${count} HTML animations AI rarely gets right without a very detailed prompt.`, `${count} animações HTML que a IA raramente acerta sem um prompt bem detalhado.`, `${count} animaciones HTML que la IA rara vez logra sin un prompt muy detallado.`);
    byId("guide").textContent = t("Guide", "Guia", "Guía");
    const viewButtons = document.querySelectorAll(".views button");
    if (viewButtons.length === 2) {
      viewButtons[0].textContent = t("Grid", "Grade", "Cuadrícula");
      viewButtons[1].textContent = t("List", "Lista", "Lista");
    }
    byId("reset-all").querySelector("span").textContent = t("Reset all", "Reiniciar tudo", "Reiniciar todo");
    byId("focus-prev").textContent = t("Previous", "Anterior", "Anterior");
    byId("focus-next").textContent = t("Next", "Próxima", "Siguiente");
    byId("focus-play").textContent = t("Replay", "Reproduzir", "Repetir");
    byId("focus-reset").textContent = t("Reset", "Reiniciar", "Reiniciar");
    byId("focus-copy").textContent = t("Copy prompt", "Copiar prompt", "Copiar prompt");
    label(byId("focus-close"), t("Close", "Fechar", "Cerrar"));
    label(byId("composer-close"), t("Close", "Fechar", "Cerrar"));
    label(byId("profile"), t("Open Zaqv43's profile", "Abrir perfil de Zaqv43", "Abrir el perfil de Zaqv43"));
    updateSettingsLabels();
  };

  function updateSettingsLabels() {
    const settingsName = t("Settings", "Configurações", "Configuración");
    byId("settings-open").textContent = settingsName;
    byId("settings-title").textContent = settingsName;
    byId("settings-close").textContent = t("Close", "Fechar", "Cerrar");
    byId("presence-label").textContent = "Discord Rich Presence";
    byId("language-label").textContent = t("Language", "Idioma", "Idioma");
    byId("presence-hint").textContent = t("Show your activity on Discord", "Mostra sua atividade no Discord", "Muestra tu actividad en Discord");
    byId("language-hint").textContent = t("Text shown in the app", "Textos exibidos no app", "Textos de la aplicación");
    byId("language-setting").options[0].textContent = t("Automatic", "Automático", "Automático");
    byId("presence-setting").checked = presenceEnabled;
    byId("language-setting").value = preferredLanguage;
    byId("settings-joke").textContent = t(
      "These settings only exist because of Rich Presence. Settings in an app that mostly shows demos are practically useless '-'.",
      "Essas configurações só existem por causa do Rich Presence. Configurações num app que só tem demonstrações são praticamente inúteis '-'.",
      "Estos ajustes solo existen por el Rich Presence. Los ajustes en una app de demostraciones son prácticamente inútiles '-'."
    );
  }

  const profile = byId("profile");
  if (PROFILE_URL) profile.href = PROFILE_URL;
  else {
    profile.tabIndex = 0;
    const soon = () => notify(t("Profile link coming soon.", "Link do perfil em breve."));
    profile.addEventListener("click", soon);
    profile.addEventListener("keydown", e => { if (e.key === "Enter") soon(); });
  }
  applyLanguage();
  writeSiteButton();
  writeNav();

  const intro = byId("intro");
  const guideButton = byId("guide");
  const ring = document.createElement("div");
  ring.className = "tour-ring";
  const panel = document.createElement("div");
  panel.className = "tour";
  panel.setAttribute("role", "region");
  panel.setAttribute("aria-label", "Site guide");
  panel.innerHTML = '<div class="tour-mascot" aria-hidden="true"><img class="is-active" src="assets/mascote-neutro.png" alt=""><img src="assets/mascote-neutro.png" alt=""></div><div class="tour-content"></div>';
  const mascotSources = {
    bored: "assets/mascote-sono.png",
    neutral: "assets/mascote-neutro.png",
    happy: "assets/mascote-feliz.png",
  };
  const mascotFaces = [...panel.querySelectorAll(".tour-mascot img")];
  let activeMascotFace = 0;
  let mascotIdleTimer = 0;
  let mascotBaseMood = "neutral";
  let mascotLastActivity = Date.now();
  let mascotHiddenAt = 0;
  let mascotAwayOnLoad = 0;
  try {
    const awayAt = Number(localStorage.getItem("motion-lab-mascot-away-at") || 0);
    if (awayAt > 0) mascotAwayOnLoad = Date.now() - awayAt;
  } catch {}
  const setMascotMood = mood => {
    const nextIndex = 1 - activeMascotFace;
    const nextFace = mascotFaces[nextIndex];
    nextFace.src = new URL(mascotSources[mood], document.baseURI).href;
    nextFace.classList.add("is-active");
    mascotFaces[activeMascotFace].classList.remove("is-active");
    activeMascotFace = nextIndex;
  };
  const setMascotBaseMood = mood => {
    mascotBaseMood = mood;
    setMascotMood(mood);
  };
  const scheduleMascotBoredom = () => {
    clearTimeout(mascotIdleTimer);
    mascotIdleTimer = setTimeout(() => {
      if (step >= 0 && Date.now() - mascotLastActivity >= 20000) setMascotBaseMood("bored");
    }, 20000);
  };
  const noteMascotActivity = () => {
    if (step < 0 || document.hidden) return;
    mascotLastActivity = Date.now();
    if (mascotBaseMood === "bored") setMascotBaseMood(stepMoods[step] || "neutral");
    scheduleMascotBoredom();
  };
  document.addEventListener("pointermove", noteMascotActivity, { passive: true });
  ["pointerdown", "keydown", "touchstart", "wheel"].forEach(type => document.addEventListener(type, noteMascotActivity, { passive: true }));
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      mascotHiddenAt = Date.now();
      try { localStorage.setItem("motion-lab-mascot-away-at", String(mascotHiddenAt)); } catch {}
      return;
    }
    const awayFor = mascotHiddenAt ? Date.now() - mascotHiddenAt : mascotAwayOnLoad;
    mascotHiddenAt = 0;
    mascotAwayOnLoad = awayFor >= 20000 ? awayFor : 0;
    try { localStorage.removeItem("motion-lab-mascot-away-at"); } catch {}
    if (step >= 0 && awayFor >= 20000) {
      mascotLastActivity = Date.now() - 20000;
      setMascotBaseMood("bored");
    } else if (awayFor < 20000) noteMascotActivity();
  });
  addEventListener("pagehide", () => {
    try { localStorage.setItem("motion-lab-mascot-away-at", String(Date.now())); } catch {}
  });
  const demo = () => cards.find(state => state.item.factory === toggle);
  const steps = [
    [() => byId("find"), () => t("Search", "Buscar", "Buscar"), () => t("Type a name to find an effect.", "Digite um nome para encontrar um efeito.", "Escribe un nombre para encontrar un efecto.")],
    [() => catOpen ? cat : catTrigger, () => t("Categories", "Categorias", "Categorías"), () => t("Open the menu and pick one.", "Abra o menu e escolha uma.", "Abre el menú y elige una.")],
    [() => demo().card.querySelector(".stage"), () => t("Live demos", "Demonstrações", "Demostraciones"), () => t("Every card works. Try this switch.", "Todos os cards funcionam. Experimente este interruptor.", "Todas las tarjetas funcionan. Prueba este interruptor."), () => demo().instance.play()],
    [() => demo().card.querySelector(".expand"), () => t("Focus view", "Ver em destaque", "Vista ampliada"), () => t("Open any effect in a bigger stage.", "Abra qualquer efeito em uma área maior.", "Abre cualquier efecto en un espacio más grande.")],
    [() => fillCard.card.querySelector(".open-site"), () => t("Demo site", "Site de demonstração", "Sitio de demostración"), () => t("Open the coffee shop and scroll to fill it.", "Abra a cafeteria e role para enchê-la.", "Abre la cafetería y desplázate para llenarla.")]
  ];
  const stepMoods = ["neutral", "neutral", "happy", "neutral", "happy"];
  let step = -1;
  const placeGuideOnTop = () => {
    const dialogs = [...document.querySelectorAll("dialog[open]")];
    const host = dialogs[dialogs.length - 1] || document.body;
    if (panel.parentElement !== host) host.append(ring, panel);
    panel.classList.toggle("in-composer", host === composer);
    ring.hidden = host !== document.body;
  };
  const dialogObserver = new MutationObserver(() => { if (step >= 0) placeGuideOnTop(); });
  dialogObserver.observe(document.body, { subtree: true, attributes: true, attributeFilter: ["open"] });
  const follow = () => {
    if (step < 0) return;
    const box = steps[step][0]().getBoundingClientRect();
    ring.style.cssText = `left:${box.left - 6}px;top:${box.top - 6}px;width:${box.width + 12}px;height:${box.height + 12}px`;
    panel.classList.toggle("top", box.top + box.height / 2 > innerHeight * 0.58);
    requestAnimationFrame(follow);
  };
  const endTour = () => {
    clearTimeout(timer);
    clearTimeout(mascotIdleTimer);
    if (demo()) demo().reset();
    step = -1;
    ring.remove();
    panel.remove();
    if (site.open) closeSite();
    if (dialog.open) dialog.close();
    if (composer.open) composer.close();
  };
  let timer = 0;
  const showStep = index => {
    const previousStep = step;
    clearTimeout(timer);
    if (index >= 1 && (group || find.value)) {
      group = 0;
      find.value = "";
      writeNav();
    }
    if (index >= steps.length) return endTour();
    if (previousStep === 2 && index !== 2) demo().reset();
    step = index;
    const [target, title, text, action] = steps[step];
    panel.setAttribute("aria-label", t("Site guide", "Guia do site", "Guía del sitio"));
    panel.querySelector(".tour-content").innerHTML = `<small>${step + 1} / ${steps.length}</small><h2>${title()}</h2><p>${text()}</p><div><button type="button" class="ghost" data-go="end">${t("Skip", "Pular", "Saltar")}</button><button type="button" class="ghost next" data-go="next">${step === steps.length - 1 ? t("Finish", "Concluir", "Terminar") : t("Next", "Próxima", "Siguiente")}</button></div>`;
    mascotLastActivity = Date.now();
    setMascotBaseMood(stepMoods[step]);
    scheduleMascotBoredom();
    target().scrollIntoView({ behavior: "smooth", block: "center" });
    if (action) setTimeout(() => { if (step === index) action(); }, 700);
  };
  const startTour = () => {
    guideButton.classList.remove("beckon");
    if (intro.open) intro.close();
    group = 0;
    find.value = "";
    writeNav();
    placeGuideOnTop();
    const running = step >= 0;
    const wasAway = mascotAwayOnLoad >= 20000;
    mascotAwayOnLoad = 0;
    showStep(0);
    if (wasAway) {
      mascotLastActivity = Date.now() - 20000;
      setMascotBaseMood("bored");
    }
    if (!running) follow();
  };
  const advance = (event, delay) => {
    if (step < 0 || !steps[step][0]().contains(event.target)) return;
    if (step === 1 && !event.target.closest(".cat-item")) return;
    const current = step;
    clearTimeout(timer);
    timer = setTimeout(() => { if (step === current) showStep(current + 1); }, delay);
  };
  document.addEventListener("click", e => {
    if (step <= 0) return;
    if (step === steps.length - 1 && e.target.closest(".open-site")) return;
    advance(e, step === steps.length - 1 ? 0 : 900);
  }, true);
  document.addEventListener("input", e => { if (step === 0 && e.target.value.trim()) advance(e, 1200); }, true);
  panel.addEventListener("click", e => {
    const button = e.target.closest("button");
    if (!button) return;
    if (button.dataset.go === "end") endTour();
    else showStep(step + 1);
  });
  addEventListener("keydown", e => { if (e.key === "Escape" && step >= 0 && !document.querySelector("dialog[open]")) endTour(); });
  const showIntro = () => {
    byId("intro-title").textContent = t("Welcome to Motion Labs", "Boas-vindas ao Motion Labs", "Bienvenido a Motion Labs");
    byId("intro-body").innerHTML = `<p>${t("A place to find HTML animations that AI rarely makes without very hard prompts. Try the demos, copy the prompt and use it in your own project.", "Um lugar para encontrar animações HTML que a IA raramente cria sem prompts muito detalhados. Experimente as demonstrações, copie o prompt e use no seu projeto.", "Un lugar para encontrar animaciones HTML que la IA rara vez crea sin prompts muy detallados. Prueba las demostraciones, copia el prompt y úsalo en tu proyecto.")}</p>`;
    byId("intro-guide").textContent = t("Take the tour", "Fazer o tour", "Hacer el recorrido");
    byId("intro-close").textContent = t("Explore", "Explorar", "Explorar");
    if (!intro.open) intro.showModal();
  };
  const changeLanguage = nextLanguage => {
    if (!languages.includes(nextLanguage) || nextLanguage === lang) return;
    lang = nextLanguage;
    applyLanguage();
    writeSiteButton();
    writeNav();
    if (intro.open) showIntro();
    if (step >= 0) showStep(step);
  };
  const settings = byId("settings");
  byId("settings-open").addEventListener("click", () => { updateSettingsLabels(); settings.showModal(); });
  byId("settings-close").addEventListener("click", () => settings.close());
  byId("presence-setting").addEventListener("change", async event => {
    presenceEnabled = event.target.checked;
    saveSetting("presence", presenceEnabled ? "on" : "off");
    lastPresence = "";
    await applyPresenceSetting();
    if (presenceEnabled) syncDiscordPresence();
  });
  byId("language-setting").addEventListener("change", event => {
    preferredLanguage = event.target.value;
    saveSetting("language", preferredLanguage);
    changeLanguage(preferredLanguage === "auto" ? detectLanguage() : preferredLanguage);
    updateSettingsLabels();
  });
  byId("intro-guide").addEventListener("click", startTour);
  byId("intro-close").addEventListener("click", () => intro.close());
  guideButton.addEventListener("click", startTour);
  let seen = false;
  try {
    seen = localStorage.getItem("motion-lab-seen") === "1";
    localStorage.setItem("motion-lab-seen", "1");
  } catch {}
  if (location.hash === "#scroll-fill") openSite();
  else if (!seen) {
    guideButton.classList.add("beckon");
    showIntro();
  }

  let focused = null;
  let focusedIndex = 0;

  const fit = () => {
    if (!focused) return;
    const scale = Math.min(focusStage.clientWidth / 320, focusStage.clientHeight / 278, 1.7);
    focused.board.style.transform = `scale(${scale})`;
  };

  function showFocus(index, direction = 0) {
    focusedIndex = (index + animations.length) % animations.length;
    const item = animations[focusedIndex];
    byId("focus-title").textContent = item[lang].title;
    byId("focus-desc").textContent = item[lang].desc;
    byId("focus-spec").textContent = `${focusedIndex + 1} / ${animations.length} · ${item[lang].spec}`;
    if (focused) focused.destroy();
    focused = mount(focusStage, item.factory);
    fit();
    if (direction) focusStage.animate([{ opacity: 0, transform: `translateX(${direction * 32}px)` }, { opacity: 1, transform: "none" }], { duration: 420, easing: ease });
  }

  function openFocus(index) {
    const from = cards[index].card.getBoundingClientRect();
    dialog.showModal();
    showFocus(index);
    const to = dialog.getBoundingClientRect();
    const dx = from.left + from.width / 2 - to.left - to.width / 2;
    const dy = from.top + from.height / 2 - to.top - to.height / 2;
    dialog.animate([{ opacity: 0, transform: `translate(${dx}px,${dy}px) scale(${from.width / to.width})` }, { opacity: 1, transform: "none" }], { duration: 520, easing: ease });
  }

  byId("focus-copy").addEventListener("click", () => { const item = animations[focusedIndex]; dialog.close(); openComposer(item); });
  byId("focus-close").addEventListener("click", () => dialog.close());
  byId("focus-prev").addEventListener("click", () => showFocus(focusedIndex - 1, -1));
  byId("focus-next").addEventListener("click", () => showFocus(focusedIndex + 1, 1));
  byId("focus-reset").addEventListener("click", () => showFocus(focusedIndex));
  byId("focus-play").addEventListener("click", () => { showFocus(focusedIndex); focused.play(); });
  dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener("close", () => {
    if (focused) focused.destroy();
    focused = null;
    focusStage.replaceChildren();
  });

  let lastPresence = "";
  let presenceTimer = 0;
  const applyPresenceSetting = async () => {
    try { await window.__TAURI__?.core?.invoke("set_presence_enabled", { enabled: presenceEnabled }); } catch {}
  };
  const syncDiscordPresence = () => {
    clearTimeout(presenceTimer);
    if (!presenceEnabled) return;
    presenceTimer = setTimeout(async () => {
      if (!presenceEnabled) return;
      const invoke = window.__TAURI__?.core?.invoke;
      if (!invoke) return;
      let detail = t("Idle", "Inativo", "Inactivo");
      let state = null;
      if (composer.open) {
        detail = byId("composer-title").textContent.trim();
        state = t("Viewing prompt", "Vendo prompt", "Viendo el prompt");
      } else if (dialog.open) {
        detail = byId("focus-title").textContent.trim();
        state = t("Viewing full screen", "Vendo em tela cheia", "Viendo en pantalla completa");
      } else if (site.open) {
        detail = t("Café", "Café", "Café");
        state = t("Viewing website", "Vendo em site", "Viendo el sitio");
      }
      const payload = { language: lang, detail, state };
      const encoded = JSON.stringify(payload);
      if (encoded === lastPresence) return;
      lastPresence = encoded;
      try {
        await invoke("update_presence", { update: payload });
      } catch {
        lastPresence = "";
        if (presenceEnabled) setTimeout(syncDiscordPresence, 15000);
      }
    }, 180);
  };
  const presenceObserver = new MutationObserver(syncDiscordPresence);
  [composer, dialog, site].forEach(element => presenceObserver.observe(element, { attributes: true, attributeFilter: ["open"], childList: true, subtree: true }));
  presenceObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  applyPresenceSetting().then(syncDiscordPresence);

  const releaseNotice = byId("release-notice");
  const isNewerRelease = (remote, installed) => {
    const parse = value => /^v?(\d+)\.(\d+)\.(\d+)$/.exec(value.trim())?.slice(1).map(Number);
    const a = parse(remote), b = parse(installed);
    if (!a || !b) return false;
    for (let i = 0; i < 3; i++) {
      if (a[i] !== b[i]) return a[i] > b[i];
    }
    return false;
  };
  const checkPublishedRelease = async () => {
    const getVersion = window.__TAURI__?.app?.getVersion;
    if (!getVersion) return;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    try {
      const installed = await getVersion();
      const response = await fetch("https://api.github.com/repos/Zaqv/Motion-Labs/releases/latest", {
        signal: controller.signal, headers: { Accept: "application/vnd.github+json" }
      });
      if (!response.ok) return;
      const release = await response.json();
      if (!isNewerRelease(release.tag_name || "", installed) ||
          !release.assets?.some(asset => /setup\.exe$/i.test(asset.name))) return;
      const version = release.tag_name;
      byId("release-title").textContent = t("Update available", "Atualização disponível", "Actualización disponible");
      byId("release-description").textContent = t(
        `Motion Labs ${version} is available. Open the official release page to download the installer.`,
        `Motion Labs ${version} está disponível. Abra a página oficial para baixar o instalador.`,
        `Motion Labs ${version} está disponible. Abre la página oficial para descargar el instalador.`
      );
      byId("release-later").textContent = t("Later", "Depois", "Más tarde");
      byId("release-open").textContent = t("Open release page", "Abrir página da release", "Abrir página de la versión");
      releaseNotice.showModal();
    } catch {
      // An unavailable network should never prevent the app from opening.
    } finally { clearTimeout(timeout); }
  };
  byId("release-later").addEventListener("click", () => releaseNotice.close());
  byId("release-open").addEventListener("click", async () => {
    try {
      await window.__TAURI__.core.invoke("open_release_page");
      releaseNotice.close();
    } catch {
      byId("release-status").textContent = t("Could not open the release page.", "Não foi possível abrir a página da release.", "No se pudo abrir la página de la versión.");
    }
  });
  checkPublishedRelease();
  addEventListener("resize", fit);
})();
