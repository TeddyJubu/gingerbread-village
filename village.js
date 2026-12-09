function windowAt(x, y, scale = 1) {
  return `<g transform="translate(${x} ${y}) scale(${scale})"><rect class="pane" x="-16" y="-20" width="32" height="40" rx="10"/><path class="sash" d="M0-18v36m-14-18h28"/><path class="icing" d="M-19 22h38"/></g>`;
}

const cottages = [
  {
    name: 'Peppermint Post', icon: '✿', color: '#f2969b', x: 176, y: 359, size: .99,
    shape: `
      <path class="wall" d="M-67-96H67V0H-67Z"/>
      <path class="wall" d="M37-146h21v43H37z"/><path class="icing" d="M34-145h27"/>
      <path class="roof" d="M-84-97-5-169 81-98 71-89-6-151-75-90Z"/>
      <path class="icing" d="M-80-98-5-163 77-98M-65-86q8 11 16 0 8 11 16 0 8 11 16 0 8 11 16 0 8 11 16 0 8 11 16 0 8 11 16 0 8 11 16 0"/>
      <use href="#mint" x="-5" y="-122"/>
      ${windowAt(-40, -49)}${windowAt(41, -49)}
      <path class="door" d="M-18 0v-43a18 18 0 0 1 36 0V0Z"/>
      <path class="icing" d="M-24-1v-44m48 44v-44M-59-12h21m76 0h21"/>
      <path class="piping" d="M-11-24h22m-22 9h22"/>`,
  },
  {
    name: 'Gumdrop Inn', icon: '◆', color: '#efc486', x: 425, y: 389, size: 1.12,
    shape: `
      <path class="wall" d="M-84-96h168V0H-84Z"/>
      <path class="wall" d="M48-157h24v54H48Z"/><path class="icing" d="M43-157h34"/>
      <path class="roof" d="M-99-83-76-142-44-161H43l35 20 21 58Z"/>
      <path class="icing" d="M-96-84-74-139-43-156h84l34 17 21 55M-88-81q9 12 18 0 9 12 18 0 9 12 18 0 9 12 18 0 9 12 18 0 9 12 18 0 9 12 18 0 9 12 18 0 9 12 18 0 9 12 18 0"/>
      <path class="piping" d="M-70-120h21m98 0h21m-143 20h17m109 0h17"/>
      <path class="wall" d="M-42-83v-31l42-32 42 32v31Z"/>
      <path class="icing" d="M-45-111 0-144l45 33"/>
      <circle class="pane" cy="-108" r="14"/><path class="sash" d="M0-121v26m-13-13h26"/>
      ${windowAt(-56, -40)}${windowAt(56, -40)}
      <path class="door" d="M-21 0v-49a21 21 0 0 1 42 0V0Z"/>
      <path class="piping" d="M-10-18q10-15 20 0m-4 5h4"/>
      <path class="icing" d="M-69-8h29m80 0h29"/>
      <circle fill="#f49caa" cx="-46" cy="-145" r="5"/><circle fill="#a9dbb6" cx="46" cy="-145" r="5"/>`,
  },
  {
    name: 'Cinnamon Clock', icon: '◷', color: '#bca7e5', x: 669, y: 352, size: .98,
    shape: `
      <path class="wall" d="M-68-83H68V0H-68Z"/>
      <path class="roof" d="M-80-80-54-112H54l26 32Z"/>
      <path class="icing" d="M-77-83h154"/>
      <path class="wall" d="M-40-170h80V0h-80Z"/>
      <path class="roof" d="M-50-163 0-226l50 63Z"/>
      <path class="icing" d="M-47-166 0-222l47 56M-36-156q9 11 18 0 9 11 18 0 9 11 18 0 9 11 18 0"/>
      <circle cx="0" cy="-130" r="22" fill="#ffdabd" stroke="#744654" stroke-width="3"/>
      <circle cx="0" cy="-130" r="16" fill="#eeb798"/>
      <path d="M0-141v11l8 4" fill="none" stroke="#66394d" stroke-width="3" stroke-linecap="round"/>
      <path class="piping" d="M-26-97h52m-52 48h52"/>
      ${windowAt(0, -74, .75)}
      ${windowAt(-54, -46, .6)}${windowAt(54, -46, .6)}
      <path class="door" d="M-17 0v-25a17 17 0 0 1 34 0V0Z"/>
      <circle fill="#ffd498" cx="8" cy="-18" r="2"/>`,
  },
  {
    name: 'Marshmallow Manor', icon: '✦', color: '#b2dfc3', x: 910, y: 382, size: 1.04,
    shape: `
      <path class="wall" d="M-79-99H77V0H-79Z"/>
      <path class="wall" d="M43-158h21v69H43Z"/><path class="icing" d="M41-159h25"/>
      <path class="roof" d="M-98-88-60-156H40l53 68Z"/>
      <path class="icing" d="M-95-91-58-151h96l51 61M-86-85q8 11 16 0 8 11 16 0 8 11 16 0 8 11 16 0 8 11 16 0 8 11 16 0 8 11 16 0 8 11 16 0 8 11 16 0 8 11 16 0"/>
      <path class="piping" d="M-55-133h84m-95 16H39m-112 16H52"/>
      <path class="wall" d="M-31-91v-29l31-23 31 23v29Z"/><path class="icing" d="m-35-118 35-26 35 26"/>
      <use href="#mint" x="0" y="-113"/>
      ${windowAt(-47, -44)}${windowAt(47, -44)}
      <path class="door" d="M-22 0v-45a22 22 0 0 1 44 0V0Z"/>
      <path class="piping" d="M-13-23 0-34l13 11L0-12Z"/>
      <path class="icing" d="M-65-11h34m62 0h34"/>`,
  },
];

const svg = document.querySelector('#village');
const houseLayer = svg.querySelector('#houses');
const cards = document.querySelector('#cottages');
const count = document.querySelector('#count strong');
const status = document.querySelector('#status');
const segments = [...document.querySelectorAll('.meter-track i')];
const lit = new Set();

let seed = 124;
function random() {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed / 4294967296;
}

svg.querySelector('#stars').innerHTML = Array.from({ length: 78 }, (_, i) => {
  const x = Math.round(random() * 1120);
  const y = Math.round(random() * 248);
  return i % 11 === 0
    ? `<use href="#star" x="${x}" y="${y}" fill="#ffd4bc" opacity=".82"/>`
    : `<circle cx="${x}" cy="${y}" r="${.5 + random() * 1.5}" fill="#ffe5d4" opacity=".63"/>`;
}).join('');

svg.querySelector('#forest').innerHTML = Array.from({ length: 47 }, (_, i) => {
  const x = i * 25 + random() * 12;
  const y = 238 + random() * 60;
  return `<use href="#pine" transform="translate(${x} ${y}) scale(${.42 + random() * .72})" opacity=".83"/>`;
}).join('') + `
  <use href="#pine" transform="translate(44 244) scale(1.39)"/>
  <use href="#pine" transform="translate(1065 232) scale(1.58)"/>
  <use href="#pine" transform="translate(1016 259) scale(.86)"/>
  <use href="#pine" transform="translate(282 269) scale(.84)"/>
  <use href="#pine" transform="translate(559 253) scale(1.04)"/>`;

houseLayer.innerHTML = cottages.map(({ x, y, size, color, shape }, i) => `
  <g class="house" data-cottage="${i}" transform="translate(${x} ${y}) scale(${size})" style="--accent:${color}">
    <ellipse class="glow" cx="0" cy="-50" rx="134" ry="109" fill="url(#halo)"/>
    <ellipse cx="4" cy="7" rx="105" ry="22" fill="#49405b" opacity=".48"/>
    <rect x="-100" y="${i === 2 ? -226 : -169}" width="200" height="${i === 2 ? 230 : 173}" fill="transparent"/>
    ${shape}
    <path d="M-85 3q18-6 33 0t33 0q13-4 27 0t29 0q20-6 45 0" fill="none" stroke="#ffe6df" stroke-width="4" stroke-linecap="round"/>
    <use href="#cane" transform="translate(-88 -32) scale(.76)"/>
    <use href="#cane" transform="translate(97 -27) scale(-.66 .66)"/>
    <circle cx="-73" cy="9" r="4" fill="${color}"/><circle cx="77" cy="9" r="4" fill="${color}"/>
    <g class="sparks" fill="#ffe09f"><use href="#star" x="-95" y="-112"/><use href="#star" x="92" y="-105"/><use href="#star" x="0" y="${i === 2 ? -241 : -181}"/></g>
  </g>`).join('');

svg.querySelector('#snow').innerHTML = Array.from({ length: 66 }, () => {
  const x = Math.round(random() * 1120);
  const y = Math.round(random() * 470);
  const duration = 7 + random() * 13;
  return `<circle class="flake" cx="${x}" cy="0" r="${.7 + random() * 1.75}" fill="#fff1e7" opacity="${.27 + random() * .52}" style="--duration:${duration}s;--delay:${-duration * y / 470}s" />`;
}).join('');
svg.querySelector('#snow').setAttribute('pointer-events', 'none');

cards.innerHTML = cottages.map(({ name, icon, color }, i) => `
  <button class="card" type="button" data-cottage="${i}" aria-pressed="false" aria-label="${name}" style="--accent:${color}">
    <span class="card-icon" aria-hidden="true">${icon}</span>
    <span class="card-name">${name}</span>
    <span class="card-state" aria-hidden="true">LIGHT WINDOW</span>
  </button>`).join('');

function render(message) {
  cottages.forEach((_, i) => {
    const active = lit.has(i);
    houseLayer.children[i].classList.toggle('lit', active);
    const card = cards.children[i];
    card.setAttribute('aria-pressed', active);
    card.querySelector('.card-state').textContent = active ? 'WINDOWS AGLOW' : 'LIGHT WINDOW';
    segments[i].classList.toggle('active', i < lit.size);
  });
  count.textContent = lit.size;
  const complete = lit.size === cottages.length;
  status.classList.toggle('complete', complete);
  status.textContent = complete ? '✦ Village complete! Every window in Sugarplum Hollow is aglow.' : message;
}

function lightCottage(event) {
  const cottage = event.target.closest('[data-cottage]');
  if (!cottage) return;
  const i = Number(cottage.dataset.cottage);
  if (lit.has(i)) {
    lit.delete(i);
    render(`${cottages[i].name} went dark. ${lit.size} of ${cottages.length} houses lit.`);
  } else {
    lit.add(i);
    render(`${cottages[i].name} is aglow! ${lit.size} of ${cottages.length} houses lit.`);
  }
}

houseLayer.addEventListener('click', lightCottage);
cards.addEventListener('click', lightCottage);
document.querySelector('#reset').addEventListener('click', () => {
  lit.clear();
  render('Lights reset. Tap a cottage or use the buttons below to light its windows.');
});
