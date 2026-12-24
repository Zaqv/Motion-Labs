const status = document.getElementById('release-status');
const download = document.getElementById('download-button');
async function loadRelease() {
  try {
    const response = await fetch('https://api.github.com/repos/Zaqv/Motion-Labs/releases/latest', {headers:{Accept:'application/vnd.github+json'}});
    if (response.status === 404) {
      status.textContent = 'No release published yet.';
      return;
    }
    if (!response.ok) throw new Error('GitHub unavailable');
    const release = await response.json();
    const setup = release.assets.find(asset => /setup\.exe$/i.test(asset.name));
    status.textContent = setup ? release.tag_name : `${release.tag_name} · installer unavailable`;
    if (setup) { download.href = setup.browser_download_url; download.hidden = false; }
  } catch {
    status.textContent = 'Could not reach GitHub. Check the releases link below.';
  }
}
loadRelease();
const links = [...document.querySelectorAll('.sidebar nav a')];
function updateNavigation() {
  const current = location.hash || '#overview';
  links.forEach(link => { link.classList.toggle('active', link.hash === current); if(link.hash === current) link.setAttribute('aria-current','location'); else link.removeAttribute('aria-current'); });
}
addEventListener('hashchange', updateNavigation);
updateNavigation();
