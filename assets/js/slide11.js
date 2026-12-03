/* slide 11: the close. Hakkochi steps out of the dark and offers a choice between two pills,
   while characters from a deployment log fall very faintly behind him. */
const Slide11 = (() => {
  const portrait = () => matchMedia('(max-aspect-ratio:1/1)').matches;
  /* how far each hand goes out, in units of the drawing; less on a tall screen, where the labels sit below */
  const reach = () => (portrait() ? 36 : 70);

  /* Hakkochi: in the middle of the free area under the title */
  const spot = () => {
    const sc = document.getElementById('s10'), el = sc.querySelector('.hk');
    let n = sc.querySelector('.stage11'), x = 0, y = 0;
    const w = n.offsetWidth, h = n.offsetHeight;
    while (n && n !== sc) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
    return { x:x + (w - el.offsetWidth) / 2, y:y + (h - el.offsetHeight) / 2 };
  };

  /* long coat, small round glasses, the two pills and their labels: layers on top of the fixed drawing */
  const wear = svg => {
    const NS = 'http://www.w3.org/2000/svg', INK = '#0f3b3f';
    const add = (parent, before, cls, html) => {
      const g = document.createElementNS(NS, 'g');
      g.setAttribute('class', cls);
      g.innerHTML = html;
      parent.insertBefore(g, before);
    };
    const top = svg.querySelector('.r-top'), face = svg.querySelector('.r-face');
    const half = `<path d="M31 82Q32 60 54 59L92 96L90 158L100 215Q64 222 24 214L31 190Z" fill="#0B0F17" stroke="#64748B" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M54 59L92 96L74 104L84 116L90 152" fill="#1B2434" stroke="#64748B" stroke-width="3" stroke-linejoin="round"/>
      <path d="M48 128L44 210M70 164L74 214" stroke="#2B3547" stroke-width="3" stroke-linecap="round"/>`;
    add(top, svg.querySelector('.r-hand-l'), 'p11coat',
      `<g>${half}</g><g transform="matrix(-1 0 0 1 240 0)">${half}</g><circle cx="84" cy="172" r="3.5" fill="#94A3B8"/><circle cx="86" cy="188" r="3.5" fill="#94A3B8"/>`);
    add(face, null, 'p11wink', `<path d="M126 119q8-9 16 0" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`);
    const lens = x => `<circle cx="${x}" cy="118" r="10" fill="#0B1220" stroke="#CBD5E1" stroke-width="2.5"/>
      <path d="M${x - 6} 114q2-4 7-5" fill="none" stroke="#E2E8F0" stroke-width="2.5" stroke-linecap="round"/>`;
    add(face, null, 'p11glasses', `${lens(106)}${lens(134)}<path d="M117.5 116q2.5-4 5 0M94.5 117L86 113M145.5 117L154 113" fill="none" stroke="#CBD5E1" stroke-width="2.5" stroke-linecap="round"/>`);
    [['l', 14, '#EF4444', -22], ['r', 226, '#3B82F6', 22]].forEach(([s, x, color, tilt]) => {
      add(svg.querySelector('.r-swing-' + s), svg.querySelector('.h-' + s), 'p11pill p11pill-' + s,
        `<g class="p11glow" fill="${color}"><circle cx="${x}" cy="103" r="30" opacity=".16"/><circle cx="${x}" cy="103" r="21" opacity=".22"/></g>
        <g transform="rotate(${tilt} ${x} 105)"><rect x="${x - 18}" y="95" width="36" height="20" rx="10" fill="${color}" stroke="#F8FAFC" stroke-width="3"/>
          <path d="M${x - 10} 101h13" stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity=".75"/></g>`);
    });
    svg.querySelectorAll('.r-leg').forEach(l => { l.setAttribute('fill', '#111827'); l.setAttribute('stroke', '#64748B'); l.setAttribute('stroke-width', '3'); });
    svg.parentNode.insertAdjacentHTML('beforeend', '<span class="lab11 lab11-l">Questions</span><span class="lab11 lab11-r">More questions</span>');
  };

  const parts = host => {
    const q = s => host.querySelector(s);
    return { pillL:q('.p11pill-l'), pillR:q('.p11pill-r'), glows:[...host.querySelectorAll('.p11glow')],
      labL:q('.lab11-l'), labR:q('.lab11-r'), glasses:q('.p11glasses'), wink:q('.p11wink'),
      eye:[...host.querySelectorAll('.e-open circle')].filter(c => +c.getAttribute('cx') > 120) };
  };
  /* the slide's own parts, either before the first move or in the end pose */
  const pose = (host, done) => {
    const p = parts(host);
    gsap.set(p.pillL, { scale:done ? 1 : 0, svgOrigin:'14 115' });
    gsap.set(p.pillR, { scale:done ? 1 : 0, svgOrigin:'226 115' });
    gsap.set(p.glows, { opacity:done ? 1 : 0 });
    gsap.set([p.labL, p.labR], { autoAlpha:done ? 1 : 0, xPercent:-50, y:done ? 0 : 10 });
    gsap.set(p.glasses, { y:done ? 12 : 0, rotation:done ? 4 : 0, svgOrigin:'120 118' });
    gsap.set(p.wink, { opacity:done ? 1 : 0 });
    gsap.set(p.eye, { opacity:done ? 0 : 1 });
    return p;
  };

  /* columns of the falling log; fixed values, so every replay looks the same */
  const LOG = ['git push', 'queued', 'cloning', 'building', 'build ok', 'new route', 'switching', 'live', 'rollback', '200 OK'];
  const drawRain = box => {
    if (box.childElementCount) return;
    box.innerHTML = Array.from({ length:22 }, (_, i) => {
      const text = [0, 3, 7].map(k => LOG[(i * 3 + k) % LOG.length]).join(' ');
      return `<span style="left:${(i * 4.6 + (i % 3) * .5 + .8).toFixed(1)}%;top:${(i * 37) % 62 - 6}%" data-o="${[.16, .09, .12][i % 3]}">${[...text].join('\n')}</span>`;
    }).join('');
  };

  return {
    spot, reach, portrait, wear, pose,
    scene:({ $$, newTL, heading }) => ({
      hold:15,
      build(){
        const tl = newTL();
        heading(tl, 's10');
        const box = $$('#s10 .rain11')[0];
        drawRain(box);
        [...box.children].forEach((col, i) => {
          tl.fromTo(col, { yPercent:-70 - (i % 4) * 15, autoAlpha:0 },
            { yPercent:0, autoAlpha:+col.dataset.o, duration:6 + (i * 7) % 5, ease:'sine.out' }, ((i * 5) % 11) * .12);
        });
        return tl;
      }
    })
  };
})();
