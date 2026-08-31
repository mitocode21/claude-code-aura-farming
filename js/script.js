const mewingFrames = [
  { art: `        .-------.\n       /  ▔   ▔  \\\n      |     •     |\n      |    ___    |\n       \\👆________/\n        \`-------'`, caption: '"tracing the jaw..."' },
  { art: `        .-------.\n       /  ▔   ▔  \\\n      |     •     |\n      |    ___    |\n       \\____👆____/\n        \`-------'`, caption: '"...following through..."' },
  { art: `        .-------.\n       /  ▔   ▔  \\\n      |     •     |\n      |    ___    |\n       \\________👆/\n        \`-------'`, caption: '"...defining the angle..."' },
  { art: `        .-------.\n       /  ▔   ▔  \\\n      |     •     |\n      |    ___    |\n       ✦═════════✦\n        \`-------'`, caption: '"certified jawline ✓"' },
];

const shhFrames = [
  { art: `        .-------.\n       /  ▔   ▔  \\\n      |     •     |\n      |    👆     |\n       \\_________/\n        \`-------'`, caption: '"...shh, farming in silence..."' },
];

const sixSevenFrames = [
  { art: `  🖐️\n        .-------.\n       /  ▔   ▔  \\\n      |     •     |\n      |    ___    |\n       \\_________/\n        \`-------'\n                   🖐️`, caption: '"...six..."' },
  { art: `                   🖐️\n        .-------.\n       /  ▔   ▔  \\\n      |     •     |\n      |    ___    |\n       \\_________/\n        \`-------'\n  🖐️`, caption: '"...seven..."' },
];

const sequence = [
  ...mewingFrames.map((f) => ({ ...f, verb: 'Mewing' })),
  ...Array(3).fill(shhFrames).flat().map((f) => ({ ...f, verb: 'Shushing' })),
  ...Array(4).fill(sixSevenFrames).flat().map((f) => ({ ...f, verb: 'Six-seven-ing' })),
];

const asciiEl = document.getElementById('ascii');
const captionEl = document.getElementById('caption');
const verbEl = document.getElementById('verb');
const elapsedEl = document.getElementById('elapsed');
const auraEl = document.getElementById('aura');

let index = 0;
let aura = 0;
const start = Date.now();
const intervalMs = 460;

function render() {
  const frame = sequence[index % sequence.length];
  asciiEl.textContent = frame.art;
  captionEl.textContent = frame.caption;
  verbEl.textContent = frame.verb;

  aura += 1;
  auraEl.textContent = aura.toString();
  elapsedEl.textContent = Math.floor((Date.now() - start) / 1000).toString();

  index += 1;
}

const fsBtn = document.getElementById('fsBtn');
const fsIcon = document.getElementById('fsIcon');
const expandPath = 'M8 3H5a2 2 0 0 0-2 2v3M16 3h3a2 2 0 0 1 2 2v3M8 21H5a2 2 0 0 1-2-2v-3M16 21h3a2 2 0 0 0 2-2v-3';
const collapsePath = 'M9 3v3a2 2 0 0 1-2 2H4M21 8h-3a2 2 0 0 1-2-2V3M3 16h3a2 2 0 0 1 2 2v3M16 21v-3a2 2 0 0 1 2-2h3';

function updateFsIcon() {
  const isFs = Boolean(document.fullscreenElement);
  fsIcon.querySelector('path').setAttribute('d', isFs ? collapsePath : expandPath);
  fsBtn.setAttribute('title', isFs ? 'Exit fullscreen' : 'Toggle fullscreen');
}

fsBtn.addEventListener('click', () => {
  if (document.fullscreenElement) {
    document.exitFullscreen();
  } else {
    document.documentElement.requestFullscreen().catch(() => {});
  }
});
document.addEventListener('fullscreenchange', updateFsIcon);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    verbEl.textContent = 'Interrupted';
    verbEl.style.opacity = '0.6';
  }
});

render();
setInterval(render, intervalMs);
setInterval(() => {
  elapsedEl.textContent = Math.floor((Date.now() - start) / 1000).toString();
}, 1000);
