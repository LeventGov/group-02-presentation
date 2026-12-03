/* slide 8: what changed since 27 November as a jigsaw: Hakkochi picks up the four loose parts one by one,
   carries each to its place. The finished picture is a broken page at first; one punch and the website is live. */
const Slide8 = (() => {
  const portrait = () => matchMedia('(max-aspect-ratio:1/1)').matches;
  const box = sel => {
    const sc = document.getElementById('s7');
    let n = sc.querySelector(sel), x = 0, y = 0;
    const w = n.offsetWidth, h = n.offsetHeight;
    while (n && n !== sc) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
    return { x, y, w, h };
  };

  /* the board is 800 x 500; the loose pieces lie under it on a floor line, drawn small */
  const FLOOR = 640, LOOSE = .42;
  /* an svg has no offset box: the board is centred in .stage8. k = pixels per board unit */
  const geo = () => {
    const s = box('.stage8'), css = getComputedStyle(document.querySelector('#s7 .board')), el = document.querySelector('#s7 .hk');
    const w = parseFloat(css.width), h = parseFloat(css.height);
    return { x:s.x + (s.w - w) / 2, y:s.y + (s.h - h) / 2, w, h, k:w / 800, el };
  };
  /* Hakkochi on the floor line, centred under board position cx */
  const at = cx => () => {
    if (portrait()) return { x:0, y:0 };
    const b = geo();
    return { x:b.x + cx * b.k - b.el.offsetWidth / 2, y:b.y + FLOOR * b.k - b.el.offsetHeight * .93 };
  };
  /* where Hakkochi stands at the end: against the right side of the finished picture */
  const spot = () => {
    if (portrait()) return { x:0, y:0 };
    const b = geo();
    return { x:b.x + b.w - b.el.offsetWidth * .06, y:b.y + b.h - b.el.offsetHeight * .93 };
  };

  /* a knob on a straight edge; the neighbour draws the same curve the other way round */
  const down = (x, a, b, d) => { const m = (a + b) / 2, s = Math.sign(b - a);
    return `L${x} ${m - 32 * s}C${x + 58 * d} ${m - 58 * s} ${x + 58 * d} ${m + 58 * s} ${x} ${m + 32 * s}L${x} ${b}`; };
  const across = (y, a, b, d) => { const m = (a + b) / 2, s = Math.sign(b - a);
    return `L${m - 32 * s} ${y}C${m - 58 * s} ${y + 58 * d} ${m + 58 * s} ${y + 58 * d} ${m + 32 * s} ${y}L${b} ${y}`; };

  /* pile: where the loose piece lies; turn: how crooked it lies there */
  const PIECES = [
    { name:'API', d:`M0 0H400${down(400, 0, 250, 1)}${across(250, 400, 0, 1)}Z`, mid:[200, 125], tag:[112, 205], pile:520, turn:-9 },
    { name:'worker', d:`M400 0H800V250${across(250, 800, 400, -1)}${down(400, 250, 0, 1)}Z`, mid:[600, 125], tag:[688, 205], pile:80, turn:8 },
    { name:'build container', d:`M0 250${across(250, 0, 400, 1)}${down(400, 250, 500, -1)}H0Z`, mid:[200, 375], tag:[156, 455], pile:740, turn:7 },
    { name:'proxy', d:`M400 250${across(250, 400, 800, -1)}V500H400${down(400, 500, 250, -1)}Z`, mid:[600, 375], tag:[688, 455], pile:300, turn:-6 }
  ];

  /* per piece: walk to the pile, lift it, carry it under its place, put it in; times in seconds */
  const STEPS = [
    { lift:3.4, carry:3.8, way:.9, put:4.8 },
    { go:5.35, lift:6, carry:6.4, way:.9, put:7.4 },
    { go:7.95, lift:8.6, carry:9, way:.9, put:10 },
    { go:10.55, lift:11.2, carry:11.6, way:.8, put:12.5 }
  ];
  const FLIGHT = .45;
  /* when the broken page shows and when the punch lands */
  const BROKEN = 14.3, HIT = 16.16;
  /* how crooked every piece sits while the page is broken: x, y, rotation */
  const CROOKED = [[-11, -7, -2.5], [13, -11, 2], [-13, 10, 1.8], [10, 12, -2.2]];
  /* Hakkochi leans back for the punch and then lunges at the picture */
  const shifted = f => () => {
    if (portrait()) return { x:0, y:0 };
    const s = spot();
    return { x:s.x + geo().el.offsetWidth * f, y:s.y };
  };
  const wind = shifted(.32), lunge = shifted(-.22);

  /* the finished picture: a browser window with the site; every piece shows its own quarter */
  const PICTURE = `<g id="p8pic">
    <rect width="800" height="500" fill="#fff"/>
    <rect width="800" height="82" fill="#E2F5F4"/>
    <circle cx="38" cy="41" r="9" fill="#F2813A"/><circle cx="68" cy="41" r="9" fill="#FBBF24"/><circle cx="98" cy="41" r="9" fill="#4ADE80"/>
    <rect x="134" y="18" width="620" height="46" rx="23" fill="#fff"/>
    <text x="164" y="49" class="p8url">hello-a1b2.platform.localhost</text>
    <text x="400" y="292" class="p8hello">Hello World</text>
    <rect x="322" y="326" width="156" height="42" rx="21" fill="#0F766E"/>
    <circle cx="350" cy="347" r="7" fill="#4ADE80"/>
    <text x="414" y="355" class="p8live">live</text>
  </g>`;

  /* the same window when it does not work yet */
  const BADPIC = `<g id="p8badpic">
    <rect width="800" height="500" fill="#F1F5F9"/>
    <rect width="800" height="82" fill="#CBD5E1"/>
    <circle cx="38" cy="41" r="9" fill="#94A3B8"/><circle cx="68" cy="41" r="9" fill="#94A3B8"/><circle cx="98" cy="41" r="9" fill="#94A3B8"/>
    <rect x="134" y="18" width="620" height="46" rx="23" fill="#fff"/>
    <text x="164" y="49" class="p8url">hello-a1b2.platform.localhost</text>
    <path d="M352 118H424L452 146V176L428 164L404 182L378 166L352 180ZM352 202L378 188L404 204L428 186L452 198V244H352Z" fill="#94A3B8"/>
    <text x="400" y="322" class="p8oops">Page broken</text>
    <rect x="315" y="350" width="170" height="42" rx="21" fill="#B91C1C"/>
    <circle cx="343" cy="371" r="7" fill="#FECACA"/>
    <text x="414" y="379" class="p8live">offline</text>
  </g>`;

  const draw = () => {
    const svg = document.querySelector('#s7 .board');
    if (!svg || svg.childElementCount) return;
    svg.innerHTML = `<defs>${PIECES.map((p, i) => `<clipPath id="p8c${i}"><path d="${p.d}"/></clipPath>`).join('')}${PICTURE}${BADPIC}</defs>
      <rect class="p8frame" width="800" height="500" rx="6"/>
      <g class="p8all">${PIECES.map((p, i) => `<g class="p8piece">
        <path class="p8back p8k${i}" d="${p.d}"/>
        <g clip-path="url(#p8c${i})"><use class="p8bad" href="#p8badpic"/><use class="p8img" href="#p8pic"/></g>
        <path class="p8edge" d="${p.d}"/>
        <text class="p8name" x="${p.mid[0]}" y="${p.mid[1] + 14}">${p.name}</text>
        <g class="p8tag" transform="translate(${p.tag[0]} ${p.tag[1]})"><g>
          <rect x="${-(p.name.length * 7.5 + 18)}" y="-20" width="${p.name.length * 15 + 36}" height="38" rx="19"/>
          <text y="7">${p.name}</text></g></g>
      </g>`).join('')}</g>
      <rect class="p8flash" width="800" height="500" rx="6"/>
      <g class="p8pow"><g><path d="M0-78L19-30L68-48L40-6L82 18L31 22L38 72L0 38L-36 70L-31 22L-80 16L-40-8L-66-50L-18-30Z"/></g></g>`;
  };

  return {
    spot, at, wind, lunge, portrait, PIECES, STEPS, FLIGHT, BROKEN, HIT,
    scene:({ $, $$, newTL, heading }) => ({
      hold:20,
      build(){
        draw();
        const tl = newTL(), one = s => $('#s7 ' + s), all = s => [...$$('#s7 ' + s)];
        heading(tl, 's7');
        const pieces = all('.p8piece'), b = geo();
        /* piece positions are offsets from its own slot */
        const pileX = p => p.pile - p.mid[0], pileY = p => FLOOR - 125 * LOOSE - p.mid[1];
        const headY = p => FLOOR - b.el.offsetHeight * .93 / b.k - 30 - p.mid[1];
        gsap.set(one('.when'), { autoAlpha:0, y:10 });
        gsap.set(one('.when .then'), { autoAlpha:1 });
        gsap.set(one('.when .now'), { autoAlpha:0 });
        gsap.set(one('.p8frame'), { autoAlpha:0 });
        gsap.set(one('.p8flash'), { autoAlpha:0 });
        gsap.set([...all('.p8img'), ...all('.p8bad')], { autoAlpha:0 });
        gsap.set(one('.p8all'), { x:0 });
        /* the star sits where the fist lands, against the right side of the picture */
        gsap.set(one('.p8pow'), { x:800, y:500 - b.el.offsetHeight * .45 / b.k });
        gsap.set(one('.p8pow>g'), { autoAlpha:0, scale:.2, svgOrigin:'0 0' });
        gsap.set(all('.p8edge'), { autoAlpha:1 });
        gsap.set([...all('.p8name'), ...all('.p8back')], { autoAlpha:1 });
        gsap.set(one('.board'), { attr:{ class:'board' } });
        gsap.set(all('.p8tag>g'), { autoAlpha:0, scale:.4, transformOrigin:'50% 50%' });
        gsap.set(one('.note'), { autoAlpha:0, y:14 });
        pieces.forEach((g, i) => {
          const p = PIECES[i];
          gsap.set(g, { autoAlpha:0, x:pileX(p), y:pileY(p) - 40, scale:LOOSE, rotation:p.turn, svgOrigin:p.mid.join(' ') });
        });

        tl.to(one('.when'), { autoAlpha:1, y:0, duration:.5 }, .6)
          .to(one('.p8frame'), { autoAlpha:1, duration:.6 }, 1);
        /* last week: the parts are there, but loose */
        pieces.forEach((g, i) => tl.to(g, { autoAlpha:1, y:pileY(PIECES[i]), duration:.7, ease:'back.out(1.4)' }, 1.3 + i * .3));
        /* this week: lifted, carried and put in one by one (in portrait the pieces go on their own) */
        pieces.forEach((g, i) => {
          const p = PIECES[i], s = STEPS[i], landed = s.put + FLIGHT;
          if (!portrait()) {
            tl.to(g, { y:headY(p), rotation:0, duration:.35, ease:'power2.out' }, s.lift)
              .to(g, { x:0, duration:s.way, ease:'sine.inOut' }, s.carry);
          }
          tl.to(g, { x:0, y:0, rotation:0, scale:1, duration:FLIGHT, ease:'power2.inOut' }, s.put)
            .fromTo(g.querySelector('.p8edge'), { stroke:'#FBBF24', strokeWidth:10 }, { stroke:'#fff', strokeWidth:3, duration:.6, immediateRender:false }, landed);
        });

        /* put together, but it does not work yet: grey page, pieces sitting crooked */
        tl.to(one('.p8flash'), { autoAlpha:.9, duration:.15 }, BROKEN - .15)
          .set(all('.p8bad'), { autoAlpha:1 }, BROKEN)
          .set([...all('.p8name'), ...all('.p8back')], { autoAlpha:0 }, BROKEN)
          .to(one('.p8frame'), { autoAlpha:0, duration:.3 }, BROKEN)
          .to(one('.p8flash'), { autoAlpha:0, duration:.5 }, BROKEN);
        pieces.forEach((g, i) => {
          const [x, y, rotation] = CROOKED[i];
          tl.to(g, { x, y, rotation, duration:.3, ease:'back.out(3)' }, BROKEN + .1)
            .to(g, { x:0, y:0, rotation:0, duration:.22, ease:'back.out(2.5)' }, HIT);
        });
        /* one punch and it is the website we expect */
        tl.to(one('.p8pow>g'), { autoAlpha:1, scale:1, duration:.12, ease:'power2.out' }, HIT)
          .to(one('.p8pow>g'), { autoAlpha:0, scale:1.35, duration:.35 }, HIT + .15)
          .to(one('.p8all'), { keyframes:{ x:[0, -18, 12, -7, 3, 0] }, duration:.45, ease:'none' }, HIT)
          .to(one('.p8flash'), { autoAlpha:.85, duration:.06 }, HIT)
          .set(all('.p8img'), { autoAlpha:1 }, HIT + .06)
          .set(all('.p8bad'), { autoAlpha:0 }, HIT + .06)
          /* one shadow around the whole picture instead of one per piece */
          .set(one('.board'), { attr:{ class:'board done' } }, HIT + .06)
          .to(one('.p8flash'), { autoAlpha:0, duration:.6 }, HIT + .07)
          .to(one('.when .then'), { autoAlpha:0, duration:.2 }, HIT)
          .to(one('.when .now'), { autoAlpha:1, duration:.3 }, HIT + .2)
          /* the seams go away: it is one website now */
          .to(all('.p8edge'), { autoAlpha:0, duration:.8 }, HIT + .45)
          .to(all('.p8tag>g'), { autoAlpha:1, scale:1, duration:.4, stagger:.15, ease:'back.out(2.5)' }, HIT + .65)
          .to(one('.note'), { autoAlpha:1, y:0, duration:.6 }, HIT + 1.45);
        return tl;
      }
    })
  };
})();
