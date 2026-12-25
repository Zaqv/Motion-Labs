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
    status.textContent = 'Latest release';
    download.href = 'https://github.com/Zaqv/Motion-Labs/releases/latest';
    download.hidden = false;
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
    download.innerHTML = '<svg class="check" viewBox="0 0 24 24" aria-label="Done"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
    location.assign(url);
    setTimeout(() => {
      download.classList.remove('done');
      download.textContent = label;
      download.style.removeProperty('--p');
    }, 1800);
  }
  requestAnimationFrame(step);
});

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
smoothWheel(window, document.scrollingElement, () => !matchMedia('(prefers-reduced-motion: reduce)').matches);

const sections = links.map(link => document.querySelector(link.hash));
let spyFrame = 0;
function followScroll() {
  spyFrame = 0;
  const page = document.scrollingElement;
  const atEnd = page.scrollTop + innerHeight >= page.scrollHeight - 4;
  let index = sections.length - 1;
  if (!atEnd) while (index > 0 && sections[index].getBoundingClientRect().top > innerHeight * .4) index--;
  const active = links[index];
  if (active.classList.contains('active')) return;
  links.forEach(link => { link.classList.toggle('active', link === active); link.removeAttribute('aria-current'); });
  active.setAttribute('aria-current', 'location');
  movePill();
}
addEventListener('scroll', () => { spyFrame ||= requestAnimationFrame(followScroll); }, { passive: true });
followScroll();
