const progress = document.getElementById('progress');
const bar = progress.querySelector('i');
const phase = document.getElementById('phase');
const percent = document.getElementById('percent');
const file = document.getElementById('file');
progress.classList.add('checking');
window.__TAURI__?.event?.listen('update-progress', ({payload}) => {
  progress.classList.remove('checking');
  file.textContent = payload.file || '';
  if (payload.phase === 'manual-check') {
    phase.textContent = 'Abrindo o app para verificar a versão disponível…';
    percent.textContent = '';
  } else if (payload.phase === 'error') {
    phase.textContent = 'Não foi possível verificar ou instalar a atualização. Abrindo o app…';
    percent.textContent = '';
  } else if (payload.phase === 'installing') {
    phase.textContent = 'Instalando atualização…';
    bar.style.width = '100%';
    percent.textContent = '100%';
  } else if (payload.phase === 'downloading') {
    phase.textContent = 'Baixando atualização…';
    if (payload.total) {
      const value = Math.min(100, Math.round(payload.downloaded / payload.total * 100));
      bar.style.width = `${value}%`;
      percent.textContent = `${value}%`;
      progress.setAttribute('aria-valuenow', value);
    } else { progress.classList.add('checking'); }
  }
});
