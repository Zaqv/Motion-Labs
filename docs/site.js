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

const calm = matchMedia('(prefers-reduced-motion: reduce)');
const nav = document.querySelector('.sidebar nav');
const pill = document.createElement('span');
pill.className = 'tab-pill';
pill.setAttribute('aria-hidden', 'true');
nav.prepend(pill);
let previous;
function movePill() {
  const link = links.find(item => item.classList.contains('active'));
  if (!link) return;
  const next = { l: link.offsetLeft, t: link.offsetTop, r: nav.clientWidth - link.offsetLeft - link.offsetWidth, b: nav.clientHeight - link.offsetTop - link.offsetHeight };
  const forward = previous && (next.l > previous.l || next.t > previous.t);
  const fast = '.25s cubic-bezier(.3,1.3,.5,1)';
  const slow = '.5s cubic-bezier(.3,1.2,.5,1)';
  const leading = ['r', 'b'];
  pill.style.transition = !previous || calm.matches ? 'none' : [['l', 'left'], ['r', 'right'], ['t', 'top'], ['b', 'bottom']]
    .map(([key, side]) => `${side} ${leading.includes(key) === forward ? fast : slow}`).join(',');
  Object.entries(next).forEach(([key, value]) => pill.style.setProperty(`--${key}`, `${value}px`));
  previous = next;
}
addEventListener('hashchange', movePill);
addEventListener('resize', () => { previous = undefined; movePill(); });
movePill();

download.addEventListener('click', event => {
  event.preventDefault();
  if (download.classList.contains('busy')) return;
  const url = download.href;
  const label = download.textContent;
  const duration = calm.matches ? 0 : 2400;
  const start = performance.now();
  download.classList.add('busy');
  function step(now) {
    const time = duration ? Math.min((now - start) / duration, 1) : 1;
    const amount = time < .3 ? time / .3 * .62 : time < .75 ? .62 + (time - .3) / .45 * .1 : .72 + ((time - .75) / .25) ** 2 * .28;
    download.style.setProperty('--p', amount);
    if (time < 1) return requestAnimationFrame(step);
    download.classList.replace('busy', 'done');
    download.textContent = '✓';
    location.assign(url);
    setTimeout(() => {
      download.classList.remove('done');
      download.textContent = label;
      download.style.removeProperty('--p');
    }, 1800);
  }
  requestAnimationFrame(step);
});
