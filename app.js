{
  const $ = s => document.querySelector(s);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* nav turns solid after the hero starts to scroll */
  const nav = $('#nav');
  const onScroll = () => nav.classList.toggle('solid', scrollY > 40);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* hero parallax: pointer + scroll move each layer by its depth */
  const layers = [...document.querySelectorAll('.scene .layer')];
  let px = 0, py = 0, sy = 0, queued = false;
  const paint = () => {
    queued = false;
    for (const l of layers) {
      const d = +l.dataset.d;
      l.style.transform = `translate(${(-px * d).toFixed(1)}px, ${(-py * d * 0.6 + sy * d * 0.012).toFixed(1)}px)`;
    }
  };
  const ask = () => { if (!queued) { queued = true; requestAnimationFrame(paint); } };
  if (!reduce) {
    addEventListener('pointermove', e => {
      px = e.clientX / innerWidth - 0.5;
      py = e.clientY / innerHeight - 0.5;
      ask();
    }, { passive: true });
    addEventListener('scroll', () => { sy = Math.min(scrollY, innerHeight); ask(); }, { passive: true });
  }

  /* gentle 3D tilt on feature cards */
  if (!reduce) {
    for (const c of document.querySelectorAll('.tilt')) {
      c.addEventListener('pointermove', e => {
        const r = c.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        c.style.transform = `perspective(800px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg) translateY(-4px)`;
      });
      c.addEventListener('pointerleave', () => { c.style.transform = ''; });
    }
  }

  /* crew: data + drawn portraits */
  const crew = [
    { n: 'Ines Varga', r: 'Navigator', t: 'Reads the wind like a map and can tell where an island will drift by morning.', bg: '#ff7a59', skin: '#c98b6b', hair: '#2a1838', hat: 'goggles', acc: '#2fd6f0' },
    { n: 'Old Tobb', r: 'Salvager', t: 'Pulls anything worth keeping out of the clouds, and a few things that are not.', bg: '#2fd6f0', skin: '#e8b48f', hair: '#f4efe9', hat: 'beard', acc: '#ff7a59' },
    { n: 'Kip', r: 'Rigger', t: 'Climbs the mast in a storm because someone has to, and grins the whole way up.', bg: '#ffd08a', skin: '#8a5a44', hair: '#1d1426', hat: 'bandana', acc: '#e4573f' },
    { n: 'Mara Sol', r: 'Lamplighter', t: 'Keeps the skiff glowing on storm nights so the lost can find their way home.', bg: '#53a688', skin: '#f1c7a5', hair: '#e4573f', hat: 'bun', acc: '#ffd08a' },
    { n: 'Bram and Fig', r: 'Cook and crow', t: 'Bram cooks. Fig steals. Between them, nobody on board ever goes hungry.', bg: '#b9606d', skin: '#d9a07c', hair: '#3a2141', hat: 'cap', acc: '#2fd6f0' }
  ];
  const portrait = c => {
    const hat = {
      goggles: `<path d="M62 92 Q100 58 138 92 L138 100 L62 100 Z" fill="${c.hair}"/><rect x="66" y="96" width="68" height="10" rx="5" fill="#1d1426"/><circle cx="84" cy="101" r="11" fill="${c.acc}" stroke="#1d1426" stroke-width="4"/><circle cx="116" cy="101" r="11" fill="${c.acc}" stroke="#1d1426" stroke-width="4"/>`,
      beard: `<path d="M68 122 Q100 190 132 122 Q120 142 100 142 Q80 142 68 122 Z" fill="${c.hair}"/><path d="M66 96 Q100 66 134 96 Q120 84 100 84 Q80 84 66 96 Z" fill="${c.hair}"/>`,
      bandana: `<path d="M62 100 Q100 60 138 100 Z" fill="${c.acc}"/><path d="M136 96 L158 108 L148 90 Z" fill="${c.acc}"/><circle cx="80" cy="88" r="3" fill="#fff8f2"/><circle cx="104" cy="80" r="3" fill="#fff8f2"/>`,
      bun: `<circle cx="100" cy="62" r="18" fill="${c.hair}"/><path d="M64 108 Q66 70 100 70 Q134 70 136 108 Q122 86 100 86 Q78 86 64 108 Z" fill="${c.hair}"/>`,
      cap: `<path d="M64 98 Q100 56 136 98 Z" fill="${c.hair}"/><path d="M120 94 L160 100 L134 104 Z" fill="${c.hair}"/><g transform="translate(140 60)"><ellipse cx="0" cy="10" rx="16" ry="12" fill="#1d1426"/><circle cx="10" cy="-2" r="9" fill="#1d1426"/><path d="M18 -2 L28 1 L18 4 Z" fill="#ffd08a"/><circle cx="12" cy="-4" r="2" fill="#fff8f2"/></g>`
    }[c.hat];
    return `<svg viewBox="0 0 200 200" aria-hidden="true"><rect width="200" height="200" fill="${c.bg}"/>
      <circle cx="150" cy="44" r="26" fill="#ffffff40"/>
      <path d="M30 200 Q36 150 100 146 Q164 150 170 200 Z" fill="#1d1426"/>
      <path d="M100 146 Q164 150 170 200 L100 200 Z" fill="#00000033"/>
      <path d="M86 150 L100 170 L114 150 Z" fill="${c.acc}"/>
      <rect x="90" y="128" width="20" height="22" fill="${c.skin}"/>
      <circle cx="100" cy="106" r="36" fill="${c.skin}"/>
      <path d="M100 70 A36 36 0 0 1 100 142 Z" fill="#00000018"/>
      <circle cx="87" cy="108" r="4" fill="#1d1426"/><circle cx="113" cy="108" r="4" fill="#1d1426"/>
      <path d="M90 124 Q100 131 110 124" stroke="#1d1426" stroke-width="3" fill="none" stroke-linecap="round"/>
      <circle cx="80" cy="120" r="5" fill="#ff7a5966"/><circle cx="120" cy="120" r="5" fill="#ff7a5966"/>
      ${hat}</svg>`;
  };
  const cards = $('#cards');
  cards.innerHTML = crew.map(c => `<article class="card">${portrait(c)}<h3>${c.n}</h3><p class="role">${c.r}</p><p>${c.t}</p></article>`).join('');
  const step = dir => {
    const w = cards.querySelector('.card').getBoundingClientRect().width + 20;
    cards.scrollBy({ left: dir * w, behavior: reduce ? 'auto' : 'smooth' });
  };
  $('#prev').addEventListener('click', () => step(-1));
  $('#next').addEventListener('click', () => step(1));
  cards.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
  });

  /* skiff builder */
  const hulls = [
    { id: 'drift', n: 'Driftwood', c: '#8a5a3c', s: '#6b4129', st: [70, 30, 50] },
    { id: 'brass', n: 'Brass', c: '#c9963f', s: '#9c7128', st: [40, 85, 60] },
    { id: 'glass', n: 'Cloudglass', c: '#9be7f5', s: '#62c4db', st: [88, 20, 40] }
  ];
  const shapes = [
    { id: 'lateen', n: 'Lateen', mod: [10, 0, 0] },
    { id: 'square', n: 'Square', mod: [0, 0, 15] },
    { id: 'wing', n: 'Wing', mod: [15, -10, -5] }
  ];
  const colors = [
    { n: 'Coral', c: '#ff7a59', d: '#e4573f' },
    { n: 'Sky cyan', c: '#2fd6f0', d: '#1fb3cc' },
    { n: 'Sand', c: '#ffd08a', d: '#f0b25f' },
    { n: 'Ink', c: '#2a1838', d: '#1d1426' }
  ];
  const sel = { hull: 0, shape: 0, color: 0 };
  const sail = (id, c) => ({
    lateen: `<path d="M4 -150 Q86 -90 76 -20 L4 -20 Z" fill="${c.c}"/><path d="M4 -150 Q40 -90 34 -20 L4 -20 Z" fill="${c.d}"/>`,
    square: `<path d="M-60 -140 L66 -140 Q74 -80 66 -24 L-60 -24 Q-68 -80 -60 -140 Z" fill="${c.c}"/><path d="M4 -140 L66 -140 Q74 -80 66 -24 L4 -24 Z" fill="${c.d}"/><rect x="-66" y="-146" width="138" height="8" rx="4" fill="#1d1426"/>`,
    wing: `<path d="M4 -160 C70 -150 110 -60 96 -18 L4 -20 Z" fill="${c.c}"/><path d="M4 -160 C-50 -140 -86 -70 -78 -20 L-4 -20 Z" fill="${c.d}"/>`
  })[id];
  const drawBoat = () => {
    const h = hulls[sel.hull], s = shapes[sel.shape], c = colors[sel.color];
    $('#boat').innerHTML = `<ellipse cx="0" cy="44" rx="120" ry="10" fill="#1d142622"/>
      <g class="rock">
      <rect x="-3" y="-166" width="6" height="168" fill="#1d1426"/>
      ${sail(s.id, c)}
      <path d="M0 -166 L0 -184 L26 -177 L0 -170" fill="#1d1426"/>
      <path d="M-110 0 Q0 52 116 0 L96 -10 L-92 -10 Z" fill="${h.c}"/>
      <path d="M8 -10 L96 -10 L116 0 Q70 30 8 34 Z" fill="${h.s}"/>
      <path d="M-104 -4 L110 -4" stroke="#fff8f255" stroke-width="3"/>
      <circle cx="-50" cy="10" r="6" fill="#ffd08a"/><circle cx="-14" cy="16" r="6" fill="#ffd08a"/><circle cx="24" cy="16" r="6" fill="#ffd08a"/>
      <path d="M-110 0 L-140 -14 M116 0 L146 -16" stroke="#1d1426" stroke-width="4" stroke-linecap="round"/>
      </g>`;
    const names = ['Speed', 'Armour', 'Cargo'];
    $('#stats').innerHTML = h.st.map((v, i) => {
      const val = Math.max(5, Math.min(100, v + s.mod[i]));
      return `<div class="stat"><span>${names[i]}</span><div class="bar"><i style="width:${val}%"></i></div><span>${val}</span></div>`;
    }).join('');
  };
  const group = (el, list, key, label) => {
    el.innerHTML = list.map((o, i) => key === 'color'
      ? `<button class="sw" id="sw-${i}" style="background:${o.c}" aria-label="${o.n} sail" aria-pressed="${i === sel[key]}"></button>`
      : `<button class="opt" id="${key}-${o.id}" aria-pressed="${i === sel[key]}">${o.n}</button>`).join('');
    [...el.children].forEach((b, i) => b.addEventListener('click', () => {
      sel[key] = i;
      [...el.children].forEach((x, j) => x.setAttribute('aria-pressed', j === i));
      drawBoat();
    }));
  };
  group($('#hulls'), hulls, 'hull');
  group($('#shapes'), shapes, 'shape');
  group($('#colors'), colors, 'color');
  drawBoat();
  const adj = ['Quiet', 'Salty', 'Stubborn', 'Lantern', 'Wandering', 'Patient', 'Crooked', 'Bright'];
  const noun = ['Heron', 'Kettle', 'Comet', 'Gull', 'Promise', 'Thimble', 'Squall', 'Moth'];
  $('#rename').addEventListener('click', () => {
    const pick = a => a[Math.floor(Math.random() * a.length)];
    $('#boatName').textContent = `The ${pick(adj)} ${pick(noun)}`;
  });

  /* devlog */
  const log = [
    { d: 'March 2026', h: 'One rope', p: 'A single island and a rope you could swing from. It was already fun.' },
    { d: 'July 2026', h: 'The islands move', p: 'Wind currents arrive, and the map stops being a map.' },
    { d: 'October 2026', h: 'Four on deck', p: 'First online co-op test. Somebody steered into a storm on purpose.' },
    { d: 'December 2026', h: 'Crew and skiffs', p: 'Character art, salvage crafting and the skiff builder you just tried.' },
    { d: 'Next', h: 'Closed playtest', p: 'Small waves of players, starting with the playtest list below.', next: true }
  ];
  $('#timeline').innerHTML = log.map(l => `<li${l.next ? ' class="next"' : ''}><time>${l.d}</time><h3>${l.h}</h3><p>${l.p}</p></li>`).join('');

  /* playtest form (demo only, nothing is sent) */
  $('#form').addEventListener('submit', e => {
    e.preventDefault();
    const email = $('#email'), err = $('#err');
    if (!email.value.trim() || !email.checkValidity()) {
      err.textContent = 'That email looks a little off. Try again?';
      email.focus();
      return;
    }
    err.textContent = '';
    $('#send').textContent = 'You are on the list';
    $('#send').disabled = true;
    $('#done').hidden = false;
  });
}
