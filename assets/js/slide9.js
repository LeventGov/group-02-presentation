/* slide 9: a hostile build as a boxing match: Hakkochi is the platform. Three separate attacks, three rounds:
   break out, copy itself, blow up. After the gong the ring (the build container) is removed and the live site stays on. */
const Slide9 = (() => {
  /* layout box inside the slide, without running transforms */
  const box = sel => {
    const sc = document.getElementById('s8');
    let n = sc.querySelector(sel), x = 0, y = 0;
    const w = n.offsetWidth, h = n.offsetHeight;
    while (n && n !== sc) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
    return { x, y, w, h };
  };
  /* the board is 1000 x 520 with the mat at y 430; Hakkochi stands in the ring, also in portrait */
  const FLOOR = 430;
  const at = (cx, up = 0) => () => {
    const s = box('.stage9'), css = getComputedStyle(document.querySelector('#s8 .board')), el = document.querySelector('#s8 .hk');
    const w = parseFloat(css.width), h = parseFloat(css.height), k = w / 1000;
    return { x:s.x + (s.w - w) / 2 + cx * k - el.offsetWidth / 2, y:s.y + (s.h - h) / 2 + (FLOOR - up) * k - el.offsetHeight * .93 };
  };
  const spot = at(640);

  /* start of every round, of the knock-out punch and of the gong; times in seconds */
  const R1 = 3, R2 = 7.8, R3 = 12, HIT = 15.1, GONG = 17.2;

  /* boxer's outfit (headband, shorts, plaster, gloves): layers on top of the fixed drawing; hakkochi-rig.js is not changed */
  const wear = svg => {
    const NS = 'http://www.w3.org/2000/svg', INK = '#0f3b3f', RED = '#E0483E';
    const star5 = (x, y) => `<path transform="translate(${x} ${y})" d="M0-7L2-2H7L3 1L5 7L0 3L-5 7L-3 1L-7-2H-2Z" fill="#fff"/>`;
    const outfit = document.createElementNS(NS, 'g');
    outfit.innerHTML = `<path d="M34 164H206V186Q206 202 190 202H50Q34 202 34 186Z" fill="#2563EB" stroke="${INK}" stroke-width="5"/>
      <path d="M48 170V200M192 170V200" stroke="${RED}" stroke-width="12"/>
      <path d="M36 167H204" stroke="#F8FAFC" stroke-width="9"/>
      ${star5(78, 186)}${star5(120, 186)}${star5(162, 186)}
      <path d="M204 76q22-4 30 14M204 80q16 8 18 28" fill="none" stroke="${RED}" stroke-width="7" stroke-linecap="round"/>
      <rect x="31" y="67" width="178" height="18" rx="5" fill="${RED}" stroke="${INK}" stroke-width="4"/>
      <g class="p9plaster" opacity="0" transform="translate(150 100) rotate(-28)"><rect x="-17" y="-7" width="34" height="14" rx="6" fill="#F4C99B" stroke="${INK}" stroke-width="2.5"/>
        <path d="M-5-7V7M5-7V7" stroke="${INK}" stroke-width="1.5"/></g>`;
    svg.querySelector('.r-top').insertBefore(outfit, svg.querySelector('.r-hand-l'));
    /* arms for the victory pose, behind the body so only the part outside it shows */
    const arms = document.createElementNS(NS, 'g'), d = 'M46 138Q-4 124 8 40M194 138Q244 124 232 40';
    arms.setAttribute('class', 'p9arms');
    arms.setAttribute('opacity', '0');
    arms.innerHTML = `<path d="${d}" fill="none" stroke="${INK}" stroke-width="19" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#fbf3e2" stroke-width="10" stroke-linecap="round"/>`;
    svg.querySelector('.r-top').prepend(arms);
    [['.r-swing-l', 14, 1], ['.r-swing-r', 226, -1]].forEach(([sel, x, d]) => {
      const g = document.createElementNS(NS, 'g');
      g.innerHTML = `<circle cx="${x}" cy="132" r="23" fill="${RED}" stroke="${INK}" stroke-width="5"/>
        <circle cx="${x + 17 * d}" cy="140" r="9" fill="${RED}" stroke="${INK}" stroke-width="4"/>
        <path d="M${x - 11} 151h22" stroke="#F8FAFC" stroke-width="7" stroke-linecap="round"/>
        <path d="M${x - 10} 120q6-8 15-6" fill="none" stroke="#FCA5A5" stroke-width="4" stroke-linecap="round"/>`;
      svg.querySelector(sel).appendChild(g);
    });
  };

  /* the opponent: a build with red gloves; drawn around 0 0 = between its feet */
  const FOE = `<path d="M-34-22V0M34-22V0" stroke="#64748B" stroke-width="18" stroke-linecap="round"/>
    <rect x="-70" y="-160" width="140" height="142" rx="18" fill="#7C3AED" stroke="#F8FAFC" stroke-width="5"/>
    <path d="M-46-122L-14-108M46-122L14-108" stroke="#fff" stroke-width="8" stroke-linecap="round"/>
    <circle cx="-25" cy="-94" r="9" fill="#fff"/><circle cx="25" cy="-94" r="9" fill="#fff"/>
    <path d="M-34-52L-22-66L-11-52L0-66L11-52L22-66L34-52" fill="none" stroke="#fff" stroke-width="6" stroke-linejoin="round"/>`;
  const GLOVE = x => `<circle cx="${x}" cy="-74" r="27" fill="#B91C1C" stroke="#F8FAFC" stroke-width="4"/>`;
  const target = (y, name) => `<g class="p9out"><rect x="2" y="${y}" width="150" height="52" rx="8"/><text x="77" y="${y + 33}">${name}</text></g>`;
  const star = (cls, x, y) => `<g transform="translate(${x} ${y})"><g class="${cls}"><path d="M0-52L12-20L46-32L27-4L55 12L21 15L25 49L0 25L-24 47L-21 15L-54 11L-27-5L-44-34L-12-20Z"/></g></g>`;
  /* copies of the build in round 2: x, y of their feet */
  const COPIES = [[250, 430], [310, 330], [405, 300], [490, 345], [255, 245], [352, 236], [465, 228], [505, 430]];

  const draw = () => {
    const svg = document.querySelector('#s8 .board');
    if (!svg || svg.childElementCount) return;
    svg.innerHTML = `<rect class="p9gone" x="178" y="206" width="644" height="244" rx="14"/>
      <g class="p9ring">
        <rect class="p9mat" x="178" y="430" width="644" height="26" rx="6"/>
        ${[225, 295, 365].map((y, i) => `<path class="p9rope p9r${i}" d="M196 ${y}H804"/>`).join('')}
        <path class="p9post" d="M192 195V440M808 195V440"/>
        <circle class="p9cap" cx="192" cy="195" r="15"/><circle class="p9cap blue" cx="808" cy="195" r="15"/>
      </g>
      ${target(206, 'host')}${target(284, 'Docker socket')}${target(362, 'other projects')}
      <g class="p9site"><rect class="p9win" x="842" y="262" width="156" height="152" rx="10"/><path class="p9bar" d="M842 296H998"/>
        <circle cx="860" cy="279" r="5" fill="#F2813A"/><circle cx="876" cy="279" r="5" fill="#FBBF24"/><circle cx="892" cy="279" r="5" fill="#4ADE80"/>
        <text class="p9hello" x="920" y="342">live site</text>
        <rect x="878" y="362" width="84" height="30" rx="15" fill="#0F766E"/><circle class="p9lamp" cx="897" cy="377" r="7"/><text class="p9on" x="930" y="384">on</text></g>
      <g class="p9copies">${COPIES.map(([x, y]) => `<g transform="translate(${x} ${y}) scale(.42)"><g class="p9copy">${FOE}${GLOVE(-82)}${GLOVE(82)}</g></g>`).join('')}</g>
      <g class="p9foe" transform="translate(375 430)"><g class="p9move"><g class="p9size">${FOE}
        <g class="p9gl">${GLOVE(-82)}</g><g class="p9gr">${GLOVE(82)}</g>
        <text class="p9tag" y="-24">build</text></g></g></g>
      ${star('p9hit', 566, 300)}${star('p9pow', 465, 318)}
      <g class="p9count"><text class="p9meter" x="500" y="150"><tspan class="p9n">1</tspan> / 256 processes</text></g>
      <g class="p9mem"><rect class="p9track" x="330" y="126" width="340" height="30" rx="15"/><rect class="p9fill" x="334" y="130" width="332" height="22" rx="11"/>
        <text class="p9meter" x="500" y="190">memory 1 GiB</text></g>
      <g class="p9ko" transform="translate(375 250)"><g><text>K.O.</text><text class="p9oom" y="50">OutOfMemory</text></g></g>
      <g class="p9bell" transform="translate(906 150)"><g class="p9swing"><path d="M-40 26C-30 16-34-34 0-34S30 16 40 26Z"/><circle cy="36" r="9"/><path d="M0-34V-52"/></g>
        <text y="76">gong</text></g>
      ${['Round 1', 'Round 2', 'Round 3', 'Time'].map((s, i) => `<g class="p9round p9n${i}"><g><rect x="400" y="26" width="200" height="58" rx="29"/><text x="500" y="65">${s}</text></g></g>`).join('')}`;
  };

  return {
    at, spot, wear, R1, R2, R3, HIT, GONG,
    scene:({ $, $$, newTL, heading }) => ({
      hold:23,
      build(){
        draw();
        const tl = newTL(), one = s => $('#s8 ' + s), all = s => [...$$('#s8 ' + s)];
        heading(tl, 's8');
        const rounds = all('.p9round>g'), cards = all('.card'), copies = all('.p9copy'), outs = all('.p9out');
        const ring = one('.p9ring'), move = one('.p9move'), size = one('.p9size'), gl = one('.p9gl'), n = one('.p9n'), count = { v:1 };

        gsap.set(ring, { autoAlpha:0, y:30 });
        gsap.set(one('.p9gone'), { autoAlpha:0 });
        gsap.set([...outs, one('.p9site')], { autoAlpha:0 });
        gsap.set(outs, { x:-20 });
        gsap.set(one('.p9bell'), { autoAlpha:0 });
        gsap.set(one('.p9swing'), { rotation:0, svgOrigin:'0 -52' });
        gsap.set(move, { autoAlpha:0, x:0, y:-260, rotation:0, svgOrigin:'0 -80' });
        gsap.set(size, { scale:1, svgOrigin:'0 0' });
        gsap.set([gl, one('.p9gr')], { x:0, y:0 });
        gsap.set(one('.p9tag'), { autoAlpha:1 });
        gsap.set(copies, { autoAlpha:0, scale:.2, svgOrigin:'0 0' });
        gsap.set([one('.p9count'), one('.p9mem'), one('.p9ko')], { autoAlpha:0 });
        gsap.set(one('.p9fill'), { scaleX:.06, svgOrigin:'334 141' });
        gsap.set(one('.p9ko>g'), { scale:.3, svgOrigin:'0 0' });
        gsap.set([one('.p9hit'), one('.p9pow')], { autoAlpha:0, scale:.2, svgOrigin:'0 0' });
        gsap.set(rounds, { autoAlpha:0, scale:.5, svgOrigin:'500 55' });
        gsap.set(cards, { autoAlpha:0, y:14 });
        gsap.set(one('.note'), { autoAlpha:0, y:14 });
        n.textContent = '1';
        /* colour flashes of an earlier run stay behind as inline styles; back to the stylesheet */
        gsap.set([...outs.map(o => o.querySelector('rect')), one('.p9win'), one('.p9count text')], { clearProps:'fill,stroke,strokeWidth' });

        const round = (i, s, d) => tl.to(rounds[i], { autoAlpha:1, scale:1, duration:.35, ease:'back.out(2.5)' }, s)
          .to(rounds[i], { autoAlpha:0, duration:.25 }, s + d);
        const card = (i, s) => tl.to(cards[i], { autoAlpha:1, y:0, duration:.45, ease:'back.out(1.8)' }, s);
        const flash = (sel, s) => tl.to(one(sel), { autoAlpha:1, scale:1, duration:.1 }, s)
          .to(one(sel), { autoAlpha:0, scale:1.3, duration:.3 }, s + .14)
          .set(one(sel), { scale:.2 }, s + .5);

        /* the ring, what lies outside it, and the build that climbs in */
        tl.to(ring, { autoAlpha:1, y:0, duration:.7 }, .6)
          .to(outs, { autoAlpha:1, x:0, duration:.4, stagger:.12 }, 1.1)
          .to(one('.p9site'), { autoAlpha:1, duration:.5 }, 1.4)
          .to(move, { autoAlpha:1, y:0, duration:.6, ease:'bounce.out' }, 1.8);

        /* one punch of the build at Hakkochi: pulls back, lunges, returns; d shifts the glove up or down */
        const punch = (s, d = 0, x = 85) => tl.to(move, { x:-22, rotation:-8, duration:.25 }, s)
          .to(move, { x, rotation:9, duration:.18, ease:'power3.in' }, s + .25)
          .to(one('.p9gr'), { x:35, y:d, duration:.18, ease:'power3.in' }, s + .25)
          .to(move, { x:0, rotation:0, duration:.35, ease:'power2.out' }, s + .55)
          .to(one('.p9gr'), { x:0, y:0, duration:.3 }, s + .55);
        /* the build staggers from a counter jab */
        const stagger = s => tl.to(move, { x:-34, rotation:-12, duration:.1 }, s).to(move, { x:0, rotation:0, duration:.14 }, s + .11);

        /* round 1: three punches to get past Hakkochi to the outside; every one is blocked, then two counters */
        round(0, R1, 4.3);
        [3.7, 4.8, 5.9].forEach((s, i) => {
          punch(s, (i - 1) * 26);
          tl.fromTo(outs[i].querySelector('rect'), { stroke:'#4ADE80', strokeWidth:7 }, { stroke:'#4ADE80', strokeWidth:3, duration:.5, immediateRender:false }, s + .5);
          flash('.p9hit', s + .42);
        });
        stagger(7.28); stagger(7.53);
        card(0, 6.8);

        /* round 2: the build copies itself until the process limit */
        round(1, R2, 3.4);
        tl.to(one('.p9count'), { autoAlpha:1, duration:.3 }, R2 + .3)
          .to(copies, { autoAlpha:1, scale:1, duration:.3, stagger:.22, ease:'back.out(2.5)' }, R2 + .6)
          .fromTo(count, { v:1 }, { v:256, duration:2, ease:'power2.in', immediateRender:false,
            onUpdate:() => { n.textContent = Math.round(count.v); } }, R2 + .6)
          .fromTo(one('.p9count text'), { fill:'#F8FAFC' }, { fill:'#FBBF24', duration:.15, repeat:3, yoyo:true, immediateRender:false }, R2 + 2.6)
          .to(one('.p9count text'), { fill:'#FBBF24', duration:.1 }, R2 + 3.25);
        card(1, R2 + 2.8);
        /* meanwhile the first punch misses (Hakkochi ducks), the second one lands */
        punch(R2 + .95, -40); punch(R2 + 1.95);
        flash('.p9hit', R2 + 2.35);
        tl.to(copies, { autoAlpha:0, scale:.2, duration:.3, stagger:.03 }, R3 - .5)
          .to(one('.p9count'), { autoAlpha:0, duration:.3 }, R3 - .5);

        /* round 3: the build blows itself up until the memory limit; one uppercut: knock-out */
        round(2, R3, 2.9);
        tl.to(one('.p9mem'), { autoAlpha:1, duration:.3 }, R3 + .3)
          .to(size, { scale:1.55, duration:2.4, ease:'power1.in' }, R3 + .5)
          .to(one('.p9fill'), { scaleX:1, duration:2.4, ease:'power1.in' }, R3 + .5)
          .to(move, { keyframes:{ x:[0, -5, 5, -6, 6, 0] }, duration:.5, ease:'none' }, HIT - .6);
        flash('.p9pow', HIT);
        tl.to(move, { y:-130, x:-40, rotation:-38, duration:.35, ease:'power2.out' }, HIT)
          .to(move, { y:8, x:-52, rotation:-90, duration:.45, ease:'bounce.out' }, HIT + .35)
          .to(size, { scale:1, duration:.5 }, HIT)
          .to(one('.p9tag'), { autoAlpha:0, duration:.2 }, HIT)
          .to(one('.p9mem'), { autoAlpha:0, duration:.3 }, HIT + .2)
          .to(one('.p9ko'), { autoAlpha:1, duration:.1 }, HIT + .7)
          .to(one('.p9ko>g'), { scale:1, duration:.45, ease:'back.out(3)' }, HIT + .7);
        card(2, HIT + 1);
        /* the swelling build lands one more punch before the knock-out */
        punch(R3 + .9, 0, 60);
        flash('.p9hit', R3 + 1.3);

        /* gong: the time limit; then the whole ring goes, the live site stays on */
        tl.to(one('.p9bell'), { autoAlpha:1, duration:.3 }, GONG - .3)
          .to(one('.p9swing'), { keyframes:{ rotation:[0, 24, -20, 15, -10, 5, 0] }, duration:1.2, ease:'none' }, GONG);
        round(3, GONG, 1.9);
        tl.to(one('.p9ko'), { autoAlpha:0, duration:.4 }, GONG + .8)
          .to(move, { autoAlpha:0, y:-20, duration:.6 }, GONG + 1.1)
          .to(ring, { autoAlpha:0, y:-150, duration:.9, ease:'power2.in' }, GONG + 1.4)
          .to(outs, { autoAlpha:.45, duration:.5 }, GONG + 1.8)
          .to(one('.p9bell'), { autoAlpha:0, duration:.4 }, GONG + 1.8)
          .to(one('.p9gone'), { autoAlpha:1, duration:.5 }, GONG + 2.2);
        card(3, GONG + 2.4);
        tl.fromTo(one('.p9win'), { stroke:'#2DD4BF', strokeWidth:3 }, { stroke:'#4ADE80', strokeWidth:8, duration:.4, repeat:1, yoyo:true, immediateRender:false }, GONG + 3)
          .to(one('.note'), { autoAlpha:1, y:0, duration:.6 }, GONG + 3.4);
        return tl;
      }
    })
  };
})();
