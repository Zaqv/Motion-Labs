const progress = document.getElementById('progress');
const bar = progress.querySelector('i');
const phase = document.getElementById('phase');
const percent = document.getElementById('percent');
const file = document.getElementById('file');
const texts = {
  en: { checking: 'Checking for updates…', offline: 'No internet connection. Closing…', manual: 'Opening the app to check the available version…', error: 'Could not check or install the update. Opening the app…', installing: 'Installing update…', downloading: 'Downloading update…', progress: 'Update progress' },
  pt: { checking: 'Verificando atualizações…', offline: 'Sem internet. Fechando…', manual: 'Abrindo o app para verificar a versão disponível…', error: 'Não foi possível verificar ou instalar a atualização. Abrindo o app…', installing: 'Instalando atualização…', downloading: 'Baixando atualização…', progress: 'Progresso da atualização' },
  es: { checking: 'Buscando actualizaciones…', offline: 'Sin internet. Cerrando…', manual: 'Abriendo la app para comprobar la versión disponible…', error: 'No se pudo buscar o instalar la actualización. Abriendo la app…', installing: 'Instalando actualización…', downloading: 'Descargando actualización…', progress: 'Progreso de la actualización' }
};
texts.ru = { ...texts.en, checking: 'Проверка обновлений…', offline: 'Нет интернета. Закрытие…', installing: 'Установка обновления…', downloading: 'Загрузка обновления…' };
texts.ja = { ...texts.en, checking: '更新を確認中…', offline: 'ネット接続がありません。終了します…', installing: '更新をインストール中…', downloading: '更新をダウンロード中…' };
texts.zh = { ...texts.en, checking: '正在检查更新…', offline: '无网络连接，正在关闭…', installing: '正在安装更新…', downloading: '正在下载更新…' };
texts.ko = { ...texts.en, checking: '업데이트 확인 중…', offline: '인터넷 연결 없음. 종료합니다…', installing: '업데이트 설치 중…', downloading: '업데이트 다운로드 중…' };
texts.de = { ...texts.en, checking: 'Suche nach Updates…', offline: 'Kein Internet. Wird geschlossen…', installing: 'Update wird installiert…', downloading: 'Update wird geladen…' };
texts.th = { ...texts.en, checking: 'กำลังตรวจหาอัปเดต…', offline: 'ไม่มีอินเทอร์เน็ต กำลังปิด…', installing: 'กำลังติดตั้งอัปเดต…', downloading: 'กำลังดาวน์โหลดอัปเดต…' };
let saved = 'auto';
try { saved = localStorage.getItem('motion-labs-language') || 'auto'; } catch {}
const code = (saved === 'auto' ? navigator.languages?.[0] || navigator.language || '' : saved).slice(0, 2).toLowerCase();
const language = texts[code] ? code : 'en';
const text = texts[language];
document.documentElement.lang = language === 'pt' ? 'pt-BR' : language;
phase.textContent = text.checking;
progress.setAttribute('aria-label', text.progress);
progress.classList.add('checking');
window.__TAURI__?.event?.listen('update-progress', ({payload}) => {
  progress.classList.remove('checking');
  file.textContent = payload.file || '';
  if (payload.phase === 'offline') {
    phase.textContent = text.offline;
    percent.textContent = '';
  } else if (payload.phase === 'manual-check') {
    phase.textContent = text.manual;
    percent.textContent = '';
  } else if (payload.phase === 'error') {
    phase.textContent = text.error;
    percent.textContent = '';
  } else if (payload.phase === 'installing') {
    phase.textContent = text.installing;
    bar.style.width = '100%';
    percent.textContent = '100%';
  } else if (payload.phase === 'downloading') {
    phase.textContent = text.downloading;
    if (payload.total) {
      const value = Math.min(100, Math.round(payload.downloaded / payload.total * 100));
      bar.style.width = `${value}%`;
      percent.textContent = `${value}%`;
      progress.setAttribute('aria-valuenow', value);
    } else { progress.classList.add('checking'); }
  }
});
