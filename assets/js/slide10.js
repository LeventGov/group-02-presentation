/* slide 10: the bachelor thesis as a building in cross-section. The foundation is the shared background (still a
   proposal), the three rooms are the steps of one pipeline, the walls and the roof are the modular monolith.
   One deployment then walks through the building. Hakkochi is the builder. */
const Slide10 = (() => {
  const portrait = () => matchMedia('(max-aspect-ratio:1/1)').matches;
  const board = () => document.querySelector('#s9 .board.' + (portrait() ? 'tall' : 'wide'));
  /* layout box inside the slide, without running transforms */
  const box = sel => {
    const sc = document.getElementById('s9');
    let n = sc.querySelector(sel), x = 0, y = 0;
    const w = n.offsetWidth, h = n.offsetHeight;
    while (n && n !== sc) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
    return { x, y, w, h };
  };

  /* two drawings of the same building: rooms next to each other on a wide screen, as floors on a tall one */
  const LAYOUT = {
    wide:{ vw:1100, vh:560, home:[105, 480], roof:[640, 120],
      rooms:[[220, 205, 220, 215], [440, 205, 220, 215], [660, 205, 220, 215]],
      blocks:[[220, 420, 220, 60], [440, 420, 220, 60], [660, 420, 220, 60]], ground:'M0 481H1100', label:[550, 524],
      gable:'M195 205L300 120H800L905 205Z', mid:550, walls:[220, 205, 660, 275],
      mast:'M34 480V18H550', rope:[550, 18, 120], flag:[740, 120], web:[925, 300, 150, 130],
      req:[105, 285], path:[[105, 318], [330, 318], [550, 318], [770, 318], [1000, 365]] },
    tall:{ vw:600, vh:840, home:[78, 785], roof:[78, 785],
      rooms:[[160, 485, 400, 135], [160, 350, 400, 135], [160, 215, 400, 135]],
      blocks:[[160, 730, 400, 55], [160, 675, 400, 55], [160, 620, 400, 55]], ground:'M0 786H600', label:[360, 822],
      gable:'M142 215L210 118H510L578 215Z', mid:360, walls:[160, 215, 400, 570],
      mast:'M16 785V20H360', rope:[360, 20, 118], flag:[505, 118], web:[8, 235, 134, 120],
      req:[76, 520], path:[[76, 553], [250, 569], [250, 434], [250, 299], [75, 300]] }
  };

  /* Hakkochi: feet on a point of the visible drawing; on a tall screen he keeps to the lane left of the building */
  const at = (cx, fy) => () => {
    const L = LAYOUT[portrait() ? 'tall' : 'wide'], svg = board(), css = getComputedStyle(svg), s = box('.stage10');
    const el = document.querySelector('#s9 .hk'), w = parseFloat(css.width), h = parseFloat(css.height), k = w / L.vw;
    const [x, y] = portrait() ? L.home : [cx, fy];
    return { x:s.x + (s.w - w) / 2 + x * k - el.offsetWidth / 2, y:s.y + (s.h - h) / 2 + y * k - el.offsetHeight * .93 };
  };
  const home = at(...LAYOUT.wide.home), spot = at(...LAYOUT.wide.roof);

  /* start of: foundation, queue room, build room, live room, roof, the deployment, the flag; seconds */
  const T = { base:1.6, queue:5.6, build:8.8, live:11.9, roof:15, run:17.5, flag:19.6 };

  /* builder's outfit (hard hat, vest, tool belt, boots) and the tools he holds: layers on top of the fixed drawing */
  const wear = svg => {
    const NS = 'http://www.w3.org/2000/svg', INK = '#0f3b3f', Y = '#FBBF24', O = '#F97316';
    const outfit = document.createElementNS(NS, 'g');
    const side = x => `<path d="M${x} 90h52v110h-52z" fill="${O}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M${x} 132h52M${x} 152h52" stroke="#FDE68A" stroke-width="9"/>`;
    outfit.innerHTML = `${side(37)}${side(151)}
      <rect x="31" y="168" width="178" height="16" rx="5" fill="#8B5A2B" stroke="${INK}" stroke-width="4"/>
      <rect x="108" y="167" width="24" height="18" rx="3" fill="${Y}" stroke="${INK}" stroke-width="3"/>
      <path d="M52 180h30v18q0 8-8 8H60q-8 0-8-8Z" fill="#A16207" stroke="${INK}" stroke-width="4"/>
      <path d="M60 180v-12M74 180v-17" stroke="#CBD5E1" stroke-width="6" stroke-linecap="round"/>
      <path d="M168 182v24M160 206q8 9 16 0" fill="none" stroke="#CBD5E1" stroke-width="7" stroke-linecap="round"/>
      <path d="M46 74Q48 40 120 40T194 74Z" fill="${Y}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M104 43V72M136 43V72" stroke="#D97706" stroke-width="5"/>
      <rect x="26" y="70" width="188" height="15" rx="7" fill="${Y}" stroke="${INK}" stroke-width="4"/>
      <path d="M62 62q8-12 26-16" fill="none" stroke="#FDE68A" stroke-width="5" stroke-linecap="round"/>`;
    const top = svg.querySelector('.r-top'), handL = svg.querySelector('.r-hand-l');
    top.insertBefore(outfit, handL);
    const add = (parent, before, cls, html) => {
      const g = document.createElementNS(NS, 'g');
      g.setAttribute('class', cls);
      g.innerHTML = html;
      parent.insertBefore(g, before);
    };
    /* a line with a dark edge */
    const line = (d, color, w) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 5}" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
    const left = svg.querySelector('.r-swing-l'), right = svg.querySelector('.r-swing-r');
    const hl = left.querySelector('.h-l'), hr = right.querySelector('.h-r');
    add(right, hr, 'p-key', line('M255 132H290M276 132v14M288 132v14M242 119a13 13 0 1 0 .1 0Z', Y, 6));
    add(right, hr, 'p-wrench', line('M230 130L262 115M284 105a13 13 0 1 0 1 14', '#CBD5E1', 7));
    add(left, hl, 'p-clip', `<rect x="-20" y="80" width="46" height="58" rx="5" fill="#A16207" stroke="${INK}" stroke-width="4"/>
      <rect x="-13" y="91" width="32" height="40" fill="#F8FAFC"/><rect x="-6" y="75" width="18" height="11" rx="3" fill="#CBD5E1" stroke="${INK}" stroke-width="3"/>
      <path d="M-7 101h20M-7 111h20M-7 121h12" stroke="#94A3B8" stroke-width="4"/><path class="p10tick" d="M-9 106l12 13 22-30" fill="none" stroke="#16A34A" stroke-width="9" stroke-linecap="round" opacity="0"/>`);
    add(left, hl, 'p-mug', `<g transform="translate(-16 -4)"><path d="M-2 108q-15 0-15 10t15 10" fill="none" stroke="${INK}" stroke-width="5"/>
      <rect x="-3" y="101" width="32" height="34" rx="6" fill="#F8FAFC" stroke="${INK}" stroke-width="4"/><path d="M-1 116h28" stroke="${O}" stroke-width="8"/>
      <path d="M6 93q-7-8 0-16M20 93q7-8 0-16" fill="none" stroke="#CBD5E1" stroke-width="5" stroke-linecap="round"/></g>`);
    add(top, handL, 'p-rope', line('M-27-130L14 132Q120 188 226 132q16 30 6 74', '#E7C58B', 5));
    add(top, null, 'p10hit', `<path d="M262 212l-6-22M276 214l16-16M282 224h24" fill="none" stroke="#FEF3C7" stroke-width="7" stroke-linecap="round"/>`);
    svg.querySelector('.p10hit').setAttribute('opacity', '0');
    svg.querySelectorAll('.r-leg').forEach(l => { l.setAttribute('fill', '#92400E'); l.setAttribute('stroke', INK); l.setAttribute('stroke-width', '3'); });
  };

  const ROOMS = [
    { cls:'queue', name:'Queue', who:'Season', ask:['Runs once,', 'never lost?'] },
    { cls:'iso', name:'Build isolation', who:'Jonas', ask:['What stops', 'hostile builds?'] },
    { cls:'swap', name:'Live switch', who:'Victoria', ask:['Switch without', 'errors?'] }
  ];
  const BLOCKS = ['What is a PaaS?', 'Our platform', 'One deployment'];

  /* the three pictures, drawn around 0 0 */
  const ART = {
    queue:`<path class="p10belt" d="M-86 32H86"/>${[-52, 0, 52].map(x => `<g transform="translate(${x} 8)"><g class="p10box"><rect x="-20" y="-20" width="40" height="40" rx="5"/><path d="M-20-6H20M0-20V-6"/></g></g>`).join('')}`,
    iso:`<g class="p10bad"><rect x="-27" y="-24" width="54" height="54" rx="9"/><path d="M-16-11L-5-6M16-11L5-6M-14 16L-7 9L0 16L7 9L14 16"/></g>
      <g class="p10cage"><path d="M-44-36H44M-44 40H44M-40-36V40M-20-36V40M0-36V40M20-36V40M40-36V40"/></g>
      <g transform="translate(0 40)"><g class="p10lock"><path d="M-8-6v-7a8 8 0 0 1 16 0v7"/><rect x="-13" y="-8" width="26" height="21" rx="4"/></g></g>`,
    swap:`${[[-44, 'old'], [44, 'new']].map(([x, s]) => `<g transform="translate(${x} -20)"><rect class="p10screen p10${s}" x="-30" y="-20" width="60" height="38" rx="6"/><text class="p10v" y="6">${s}</text></g>`).join('')}
      <path class="p10slot" d="M-26 42H26"/><g class="p10lever"><path d="M0 42V16"/><circle cy="14" r="8"/></g>`
  };

  const drawBoard = (svg, key) => {
    if (svg.childElementCount) return;
    const L = LAYOUT[key], wide = key === 'wide';
    const room = ([x, y, w, h], i) => {
      const r = ROOMS[i], cx = x + w / 2;
      return `<g class="p10room p10r-${r.cls}"><rect class="p10in" x="${x}" y="${y}" width="${w}" height="${h}"/><rect class="p10light" x="${x}" y="${y}" width="${w}" height="${h}"/>
        <text class="p10title" x="${cx}" y="${y + (wide ? 31 : 29)}">${r.name}</text><text class="p10who" x="${cx}" y="${y + (wide ? 56 : 54)}">${r.who}</text>
        <g transform="translate(${cx} ${y + (wide ? 111 : 81) - ({ iso:wide ? 8 : 3, swap:wide ? 5 : 2 }[r.cls] || 0)}) scale(${(wide ? 1 : .5) * (r.cls === 'queue' ? 1 : .88)})">${ART[r.cls]}</g>
        <g class="p10ask">${wide ? `<text x="${cx}" y="${y + 176}">${r.ask[0]}</text><text x="${cx}" y="${y + 201}">${r.ask[1]}</text>` : `<text x="${cx}" y="${y + 127}">${r.ask.join(' ')}</text>`}</g></g>`;
    };
    const [fx, fy] = L.flag, [wx, wy, ww, wh] = L.web, [vx, vy, vw, vh] = L.walls;
    svg.innerHTML = `<path class="p10ground" d="${L.ground}"/>
      ${L.blocks.map(([x, y, w, h], i) => `<g class="p10block"><rect x="${x + 2}" y="${y + 2}" width="${w - 4}" height="${h - 4}" rx="5"/><text x="${x + w / 2}" y="${y + h / 2 + 7}">${BLOCKS[i]}</text></g>`).join('')}
      <text class="p10shared" x="${L.label[0]}" y="${L.label[1]}">shared background (proposal)</text>
      ${L.rooms.map(room).join('')}
      ${wide ? '<g class="p10scaf"><path d="M894 424V479M946 424V479M894 424L946 479"/><rect x="842" y="420" width="116" height="9" rx="3"/></g>' : ''}
      <g class="p10crane"><path class="p10mast" d="${L.mast}"/><path class="p10rope" d="M${L.rope[0]} ${L.rope[1]}V${L.rope[2]}"/></g>
      <rect class="p10walls" x="${vx}" y="${vy}" width="${vw}" height="${vh}" rx="6" pathLength="1"/>
      <g class="p10roof"><path d="${L.gable}"/><text class="p10mono" x="${L.mid}" y="${wide ? 153 : 154}">Modular monolith &middot; Levent</text>
        <text class="p10roofask" x="${L.mid}" y="${wide ? 187 : 191}">Boundaries in one process?</text></g>
      <g class="p10flag" transform="translate(${fx} ${fy})"><g><path class="p10pole" d="M0 0V-82"/><path class="p10cloth" d="M3-80Q26-90 46-76T88-76V-44Q68-34 46-46T3-48Z"/></g></g>
      <g class="p10req"><text x="${L.req[0]}" y="${L.req[1]}">Request</text><path d="M${L.req[0] - 36} ${L.req[1] + 18}h66m-14-11l14 11-14 11"/></g>
      <g class="p10web"><rect class="p10win" x="${wx}" y="${wy}" width="${ww}" height="${wh}" rx="10"/><path class="p10bar" d="M${wx} ${wy + 30}h${ww}"/>
        <circle cx="${wx + 16}" cy="${wy + 15}" r="5" fill="#F2813A"/><circle cx="${wx + 32}" cy="${wy + 15}" r="5" fill="#FBBF24"/><circle cx="${wx + 48}" cy="${wy + 15}" r="5" fill="#4ADE80"/>
        <text x="${wx + ww / 2}" y="${wy + 70}">website</text><rect x="${wx + ww / 2 - 34}" y="${wy + 84}" width="68" height="26" rx="13" fill="#0F766E"/><text class="p10live" x="${wx + ww / 2}" y="${wy + 103}">live</text></g>
      <g class="p10pack"><rect x="-17" y="-17" width="34" height="34" rx="6"/><path d="M-17-5H17M0-17V-5"/></g>`;
  };

  return {
    at, home, spot, wear, portrait, T,
    scene:({ $$, newTL, heading }) => ({
      hold:23,
      build(){
        const tl = newTL();
        heading(tl, 's9');
        Object.keys(LAYOUT).forEach(key => {
          const svg = $$('#s9 .board.' + key)[0], L = LAYOUT[key];
          drawBoard(svg, key);
          const one = s => svg.querySelector(s), all = s => [...svg.querySelectorAll(s)];
          const blocks = all('.p10block'), rooms = all('.p10room'), asks = all('.p10ask'), lights = all('.p10light');
          const pack = one('.p10pack'), roof = one('.p10roof'), rope = one('.p10rope'), walls = one('.p10walls');

          gsap.set(blocks, { autoAlpha:0, y:-90 });
          gsap.set([one('.p10shared'), one('.p10req'), one('.p10web'), one('.p10crane'), pack], { autoAlpha:0 });
          gsap.set(rooms, { autoAlpha:0, x:0, y:0 });
          gsap.set(all('.p10scaf'), { autoAlpha:0 });
          gsap.set(asks, { autoAlpha:0, y:8 });
          gsap.set(lights, { autoAlpha:0 });
          gsap.set(all('.p10box'), { autoAlpha:0, x:-60 });
          gsap.set(one('.p10cage'), { autoAlpha:0, y:-45 });
          gsap.set(one('.p10lock'), { autoAlpha:0, scale:.3, svgOrigin:'0 0' });
          gsap.set(one('.p10lever'), { rotation:-48, svgOrigin:'0 42' });
          gsap.set(one('.p10old'), { fill:'#0F766E' });
          gsap.set(one('.p10new'), { fill:'#0F172A' });
          gsap.set(roof, { autoAlpha:0, y:-95 });
          gsap.set(rope, { attr:{ d:`M${L.rope[0]} ${L.rope[1]}V${L.rope[2] - 95}` } });
          gsap.set(walls, { autoAlpha:0, strokeDasharray:'1 1', strokeDashoffset:1 });
          gsap.set(one('.p10flag>g'), { autoAlpha:0, scaleY:0, svgOrigin:'0 0' });
          gsap.set(pack, { x:L.path[0][0], y:L.path[0][1], scale:1 });
          gsap.set(one('.p10win'), { clearProps:'stroke,strokeWidth' });
          gsap.set(one('.p10lock rect'), { clearProps:'fill' });

          /* the entrance and the foundation, block by block */
          tl.to(one('.p10req'), { autoAlpha:1, duration:.5 }, 1);
          blocks.forEach((b, i) => tl.to(b, { autoAlpha:1, y:0, duration:.55, ease:'bounce.out' }, T.base + i * 1.05));
          tl.to(one('.p10shared'), { autoAlpha:1, duration:.5 }, T.base + 3);

          /* queue room: pushed into place, the packages line up */
          const wide = key === 'wide';
          tl.fromTo(rooms[0], { autoAlpha:0, x:wide ? -150 : 90 }, { autoAlpha:1, x:0, duration:1, ease:'power2.inOut', immediateRender:false }, T.queue + .3)
            .to(all('.p10box'), { autoAlpha:1, x:0, duration:.45, stagger:{ each:.25, from:'end' }, ease:'back.out(1.6)' }, T.queue + 1.4)
            .to(asks[0], { autoAlpha:1, y:0, duration:.4 }, T.queue + 2.3);
          /* build room: the cage drops over the build and is locked */
          tl.fromTo(rooms[1], { autoAlpha:0, y:-70 }, { autoAlpha:1, y:0, duration:.5, ease:'bounce.out', immediateRender:false }, T.build)
            .to(one('.p10cage'), { autoAlpha:1, y:0, duration:.55, ease:'bounce.out' }, T.build + 1)
            .to(one('.p10lock'), { autoAlpha:1, scale:1, duration:.35, ease:'back.out(3)' }, T.build + 1.8)
            .to(one('.p10lock rect'), { fill:'#4ADE80', duration:.15 }, T.build + 2.55)
            .to(asks[1], { autoAlpha:1, y:0, duration:.4 }, T.build + 2.5);
          /* live room: the lever goes over and the light moves from the old version to the new one */
          tl.fromTo(rooms[2], { autoAlpha:0, y:-70 }, { autoAlpha:1, y:0, duration:.5, ease:'bounce.out', immediateRender:false }, T.live)
            .to(one('.p10lever'), { rotation:48, duration:.4, ease:'power3.in' }, T.live + 1.4)
            .to(one('.p10old'), { fill:'#0F172A', duration:.15 }, T.live + 1.75)
            .to(one('.p10new'), { fill:'#16A34A', duration:.15 }, T.live + 1.75)
            .to(asks[2], { autoAlpha:1, y:0, duration:.4 }, T.live + 2.5);

          /* a small scaffold to reach the lever from outside */
          if (wide) tl.to(one('.p10scaf'), { autoAlpha:1, duration:.25 }, T.live - .15).to(one('.p10scaf'), { autoAlpha:0, duration:.35 }, T.live + 2.75);

          /* the roof comes down on the crane, then the walls close around all three rooms */
          tl.to(one('.p10crane'), { autoAlpha:1, duration:.3 }, T.roof - .2)
            .to(roof, { autoAlpha:1, duration:.2 }, T.roof)
            .to(roof, { y:0, duration:1.4, ease:'power1.inOut' }, T.roof + .1)
            .to(rope, { attr:{ d:`M${L.rope[0]} ${L.rope[1]}V${L.rope[2]}` }, duration:1.4, ease:'power1.inOut' }, T.roof + .1)
            .set(walls, { autoAlpha:1 }, T.roof + 1.5)
            .to(walls, { strokeDashoffset:0, duration:.9, ease:'power1.inOut' }, T.roof + 1.5)
            .to(one('.p10crane'), { autoAlpha:0, duration:.4 }, T.roof + 1.8);

          /* one deployment from the front door through the three rooms to the website */
          tl.to(one('.p10web'), { autoAlpha:.35, duration:.3 }, T.run - .1)
            .to(pack, { autoAlpha:1, duration:.2 }, T.run);
          L.path.slice(1).forEach(([x, y], i) => {
            const s = T.run + .2 + i * .45;
            tl.to(pack, { x, y, duration:.45, ease:'sine.inOut' }, s);
            if (i < 3) tl.to(lights[i], { autoAlpha:.28, duration:.2 }, s + .3).to(lights[i], { autoAlpha:.1, duration:.5 }, s + .6);
          });
          tl.to(pack, { autoAlpha:0, scale:.4, duration:.25 }, T.run + 2)
            .to(one('.p10web'), { autoAlpha:1, duration:.3 }, T.run + 2)
            .fromTo(one('.p10win'), { stroke:'#2DD4BF', strokeWidth:3 }, { stroke:'#4ADE80', strokeWidth:9, duration:.35, repeat:1, yoyo:true, immediateRender:false }, T.run + 2.05);

          tl.to(one('.p10flag>g'), { autoAlpha:1, scaleY:1, duration:.55, ease:'back.out(2.2)' }, T.flag + .75);
        });
        return tl;
      }
    })
  };
})();
