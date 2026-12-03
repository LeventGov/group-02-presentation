/* slide 7: the CI of our own application as a rocket launch: lint says go, then the three test jobs side by side,
   countdown, and our platform code flies to main. The sites that users deploy are not on board. */
const Slide7 = (() => {
  const portrait = () => matchMedia('(max-aspect-ratio:1/1)').matches;
  /* layout box inside the slide, without running transforms */
  const box = sel => {
    const sc = document.getElementById('s6');
    let n = sc.querySelector(sel), x = 0, y = 0;
    const w = n.offsetWidth, h = n.offsetHeight;
    while (n && n !== sc) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
    return { x, y, w, h };
  };
  /* Hakkochi at the launch console, feet level with its foot */
  const spot = () => {
    if (portrait()) return { x:0, y:0 };
    const s = box('.spot'), c = box('.console'), el = document.querySelector('#s6 .hk');
    return { x:s.x + s.w / 2 - el.offsetWidth * .2, y:c.y + c.h - el.offsetHeight * .93 };
  };
  /* how far the ship climbs from the pad to the top of the planet, which is straight above it */
  const flight = () => {
    const s = box('.ship'), p = box('.planet');
    return { y:p.y + p.h * .12 - s.y - s.h };
  };
  /* headset: a layer on top of the fixed drawing; hakkochi-rig.js is not changed */
  const wear = svg => {
    const NS = 'http://www.w3.org/2000/svg', INK = '#0f3b3f', ORANGE = '#f2813a';
    const g = document.createElementNS(NS, 'g');
    g.innerHTML = `<path d="M32 108C26 66 56 52 84 52H156C184 52 214 66 208 108" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
      <rect x="22" y="94" width="22" height="38" rx="9" fill="${ORANGE}" stroke="${INK}" stroke-width="4"/>
      <rect x="196" y="94" width="22" height="38" rx="9" fill="${ORANGE}" stroke="${INK}" stroke-width="4"/>
      <path d="M34 130C38 156 62 160 90 152" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
      <circle cx="93" cy="151" r="6" fill="${INK}"/>`;
    svg.querySelector('.r-top').insertBefore(g, svg.querySelector('.r-hand-l'));
  };
  addEventListener('resize', () => {
    const ship = document.querySelector('#s6 .ship');
    if (ship && ship.dataset.landed === '1') gsap.set(ship, flight());
  });

  return {
    spot, wear, portrait,
    scene:({ $, $$, newTL, heading }) => ({
      hold:14,
      build(){
        const tl = newTL(), one = s => $('#s6 ' + s), all = s => [...$$('#s6 ' + s)];
        heading(tl, 's6');
        const ship = one('.ship'), rows = all('.job'), counts = all('.count b'), flame = one('.flame');
        ship.dataset.landed = '0';
        rows.forEach(r => { r.dataset.state = ''; });
        gsap.set([one('.what'), one('.sub')], { autoAlpha:0, y:12 });
        gsap.set(one('.list'), { autoAlpha:0, x:-30 });
        gsap.set([one('.desk'), one('.sky')], { autoAlpha:0, y:30 });
        gsap.set(ship, { y:0 });
        gsap.set(one('.rocket'), { scale:1, transformOrigin:'50% 100%' });
        gsap.set(flame, { autoAlpha:0, scaleY:.2, transformOrigin:'50% 0%' });
        gsap.set(all('.smoke i'), { autoAlpha:0, scale:.3, x:0 });
        gsap.set(counts, { autoAlpha:0, scale:1.8 });
        gsap.set(one('.button'), { y:0 });
        gsap.set(one('.others'), { autoAlpha:0, x:30 });
        gsap.set(one('.others .cross'), { scale:0 });
        gsap.set(one('.merged'), { autoAlpha:0, scale:.3 });
        gsap.set(one('.planet'), { scale:1 });
        gsap.set(one('.note'), { autoAlpha:0, y:14 });

        tl.to(one('.what'), { autoAlpha:1, y:0, duration:.5, ease:'back.out(2)' }, .3)
          .to(one('.sub'), { autoAlpha:1, y:0, duration:.5 }, .8)
          .to(one('.sky'), { autoAlpha:1, y:0, duration:.7 }, 1.1)
          .to(one('.list'), { autoAlpha:1, x:0, duration:.6 }, 1.4)
          .to(one('.desk'), { autoAlpha:1, y:0, duration:.6 }, 1.4);

        /* the sites of users stay on the ground */
        tl.to(one('.others'), { autoAlpha:1, x:0, duration:.5, ease:'back.out(1.6)' }, 2.4)
          .to(one('.others .cross'), { scale:1, duration:.4, ease:'back.out(3)' }, 3)
          .to(one('.others'), { autoAlpha:.55, duration:.5 }, 4.2);

        const state = (r, s, t) => tl.set(r, { attr:{ 'data-state':s } }, t);
        const go = (r, t) => { state(r, 'go', t); tl.fromTo(r.querySelector('.st'), { scale:1.7 }, { scale:1, duration:.35, ease:'back.out(3)', immediateRender:false }, t); };
        /* lint first, then the other three side by side */
        state(rows[0], 'busy', 4.4); go(rows[0], 5.6);
        rows.slice(1).forEach((r, i) => state(r, 'busy', 6.2 + i * .1));
        go(rows[1], 7.5); go(rows[2], 7.9); go(rows[3], 8.5);

        /* countdown, button, lift-off */
        counts.forEach((c, i) => tl.to(c, { autoAlpha:1, scale:1, duration:.25, ease:'back.out(2)' }, 9.2 + i * .6)
          .to(c, { autoAlpha:0, scale:.5, duration:.2 }, 9.6 + i * .6));
        tl.to(one('.button'), { y:() => one('.button').offsetHeight * .6, duration:.12, repeat:1, yoyo:true }, 11)
          .to(flame, { autoAlpha:1, scaleY:1, duration:.25 }, 11.15)
          .to(one('.rocket'), { x:3, duration:.05, repeat:9, yoyo:true, ease:'none' }, 11.15)
          .set(one('.rocket'), { x:0 }, 11.66)
          .to(all('.smoke i'), { autoAlpha:.8, scale:1, x:i => (i - 1.5) * one('.rocket').offsetWidth * .5, duration:.7, stagger:.04 }, 11.3)
          .to(all('.smoke i'), { autoAlpha:0, scale:1.5, duration:.8 }, 12.2)
          .to(ship, { y:() => flight().y, duration:1.7, ease:'power2.inOut' }, 11.65)
          .to(one('.rocket'), { scale:.6, duration:1.7, ease:'power1.inOut' }, 11.65)
          .to(flame, { autoAlpha:0, scaleY:.2, duration:.3 }, 13.2)
          .set(ship, { attr:{ 'data-landed':'1' } }, 13.36)
          .to(one('.planet'), { scale:1.08, duration:.2, repeat:1, yoyo:true }, 13.35)
          .to(one('.merged'), { autoAlpha:1, scale:1, duration:.45, ease:'back.out(3)' }, 13.6)
          .to(one('.note'), { autoAlpha:1, y:0, duration:.6 }, 13.9);
        return tl;
      }
    })
  };
})();
