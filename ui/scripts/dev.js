addEventListener("DOMContentLoaded", async () => {
  const invoke = window.__TAURI__?.core.invoke;
  if (!invoke) return;
  const live = location.hostname === "dev.localhost";
  const enabled = await invoke("dev_status");
  if (enabled && !live) return location.replace("http://dev.localhost/index.html");
  if (live) {
    const first = await invoke("dev_stamp");
    setInterval(async () => {
      if (await invoke("dev_stamp") !== first) location.reload();
    }, 1000);
  }
  const settings = document.getElementById("settings");
  const language = () => document.documentElement.lang.slice(0, 2);
  const say = messages => {
    const note = document.createElement("p");
    note.setAttribute("role", "alert");
    note.textContent = messages[language()] || messages.en;
    settings.append(note);
    setTimeout(() => note.remove(), 4000);
  };
  let typed = "";
  settings.addEventListener("keydown", async event => {
    if (event.key.length !== 1) return;
    typed = (typed + event.key).slice(-19);
    const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(typed));
    const hex = [...new Uint8Array(bytes)].map(byte => byte.toString(16).padStart(2, "0")).join("");
    if (hex !== "970bb3498e1ecb58880197299948ff1185091c052f33cd69d7cdcddcb94aa1b9") return;
    typed = "";
    try {
      await invoke("dev_set", { enabled: !enabled });
      location.replace(enabled ? "http://tauri.localhost/index.html" : "http://dev.localhost/index.html");
    } catch {
      say({ en: "Error: required project files not found.", pt: "Erro: arquivos necessários não encontrados.", es: "Error: faltan los archivos necesarios." });
    }
  });
});
