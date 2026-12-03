/* slide 4: Hakkochi puts on the racing suit, gets into one small car and drives the share on v2 to 10, 40 and 100 % */
const Slide4 = (() => {
  const SIZE = .34, W = 480 * SIZE, Y = 150 - 145 * SIZE, X0 = 340, SPAN = 660;
  const PW = 70,PH = PW * 240 / 260, PY = 150 - 218 * PH / 240, PX = cx => cx - 130 * PW / 260;
  const frag = s => { const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.innerHTML = s; return g; };
  const nested = (parent, x, y, w) => {
    const g = frag(HAKKOCHI_SVG);
    parent.appendChild(g);
    const s = g.querySelector('svg');
    Object.entries({ x, y, width:w, height:w * 240 / 260, overflow:'visible' }).forEach(([k, v]) => s.setAttribute(k, v));
    dressUp(s);
    return s;
  };
  return {
    scene:({ $, $$, newTL, heading }) => ({
      hold:15,
      build(){
        const tl = newTL(), one = s => $('#s3 ' + s), all = s => [...$$('#s3 ' + s)];
        heading(tl, 's3');
        const car = one('.car'), pal = one('.pal'), share = one('.share'), marks = all('.marks text');
        car.innerHTML = `<g transform="scale(${SIZE})"><g class="body">${I4_SIDE()}<g clip-path="url(#s4glass)"><g class="driver"></g></g></g></g>`;
        const driver = car.querySelector('.driver'), body = car.querySelector('.body'), rims = car.querySelectorAll('.rim');
        const d = nested(driver, 223, -14, 78); d.querySelector('.r-shadow').style.display = 'none'; d.dataset.mood = 'happy';
        pal.innerHTML = '';
        const hk = nested(pal, 0, 0, PW), q = s => hk.querySelector(s), jump = q('.r-jump'), hand = q('.r-swing-r');
        const suit = hk.querySelectorAll('.c-suit, .c-glove'), helmet = hk.querySelectorAll('.c-helmet'), legs = [q('.r-leg-l'), q('.r-leg-r')];
        marks.forEach(m => m.classList.remove('on'));
        hk.dataset.mood = 'neutral';
        gsap.set(car, { x:X0 - W - 1000, y:Y });
        gsap.set(pal, { x:PX(60), y:PY, opacity:0 });
        gsap.set(suit, { opacity:0 }); gsap.set(helmet, { opacity:0, y:-80 });
        gsap.set(jump, { y:0, scaleX:1, scaleY:1, svgOrigin:'120 218' });
        gsap.set(driver, { opacity:0 });
        gsap.set(share, { attr:{ width:0 } }); gsap.set(one('.v2'), { opacity:0 }); gsap.set(one('.v1'), { opacity:1 });
        const tags = all('.g-tags span');
        gsap.set([...tags, one('.g-ask')], { autoAlpha:0, y:14 });

        const mood = (m, t) => tl.set(hk, { attr:{ 'data-mood':m } }, t);
        const hop = (t, h) => tl.to(jump, { scaleY:.88, scaleX:1.08, duration:.09 }, t)
          .to(jump, { y:-h, scaleY:1.06, scaleX:.96, duration:.22, ease:'power2.out' }, t + .09)
          .to(jump, { y:0, scaleY:1, scaleX:1, duration:.22, ease:'power2.in' }, t + .31);
        const drive = (t, from, to, dur) => {
          tl.to(car, { x:to - W, duration:dur, ease:'power2.inOut' }, t)
            .to(rims, { rotation:`+=${(to - from) * 3}`, svgOrigin:'0 0', duration:dur, ease:'power2.inOut' }, t)
            .to(body, { keyframes:{ y:[0, -4, 0] }, duration:dur, ease:'none' }, t);
        };

        /* hello, hop into the suit, helmet drops */
        tl.to(pal, { opacity:1, duration:.4 }, .6);
        hop(1, 70);
        tl.set(suit, { opacity:1 }, 1.32).to(helmet, { opacity:1, y:0, duration:.55, ease:'bounce.out' }, 1.6);
        mood('happy', 2.1);
        /* the car rolls up, Hakkochi walks over and jumps in */
        tl.to(car, { x:X0 - W, duration:1.3, ease:'power3.out' }, 2.2)
          .to(rims, { rotation:900, svgOrigin:'0 0', duration:1.3, ease:'power3.out' }, 2.2);
        mood('wow', 2.5); mood('happy', 3.5);
        tl.to(pal, { x:PX(105), duration:.55, ease:'sine.inOut' }, 3.6);
        for (let k = 0; k < 3; k++) tl.to(legs[k % 2], { y:-14, duration:.09, repeat:1, yoyo:true }, 3.6 + k * .18);
        tl.to(pal, { x:PX(X0 - W * .45), duration:.55, ease:'none' }, 4.2)
          .to(pal, { keyframes:{ y:[PY, PY - 52, PY - 4] }, duration:.55, ease:'none' }, 4.2)
          .to(pal, { opacity:0, duration:.1 }, 4.68)
          .to(driver, { opacity:1, duration:.15 }, 4.72)
          .to(body, { y:6, duration:.12, repeat:1, yoyo:true }, 4.75);
        tl.set(d, { attr:{ 'data-mood':'focus' } }, 5.2)
          .to(tags[0], { autoAlpha:1, y:0, duration:.5 }, 5.2)
          .to(tags[1], { autoAlpha:1, y:0, duration:.5 }, 7.1)
          .to(tags[2], { autoAlpha:1, y:0, duration:.5 }, 11.2);
        /* three steps, one at a time */
        let from = X0;
        [[5.5, .1], [7.4, .4], [9.3, 1]].forEach(([t, p], n) => {
          const to = X0 + SPAN * p;
          drive(t, from, to, .9);
          tl.to(share, { attr:{ width:SPAN * p }, duration:.9, ease:'power2.inOut' }, t)
            .call(() => marks.forEach((m, k) => m.classList.toggle('on', k === n)), null, t + .85);
          from = to;
        });
        tl.to(one('.v2'), { opacity:1, duration:.3 }, 6.2)
          .to(one('.v1'), { opacity:0, duration:.3 }, 9.8);
        /* gets out behind the car and waves */
        tl.set(d, { attr:{ 'data-mood':'happy' } }, 10.3)
          .to(driver, { opacity:0, duration:.1 }, 10.6)
          .set(pal, { x:PX(1000 - W * .55), y:PY - 30 }, 10.55)
          .to(pal, { opacity:1, duration:.1 }, 10.62)
          .to(pal, { x:PX(1000 - W - 48), duration:.6, ease:'none' }, 10.62)
          .to(pal, { keyframes:{ y:[PY - 30, PY - 62, PY] }, duration:.6, ease:'none' }, 10.62);
        hop(11.35, 30);
        tl.to(hand, { rotation:-125, svgOrigin:'206 132', duration:.25 }, 11.95)
          .to(hand, { rotation:-95, duration:.16, repeat:3, yoyo:true }, 12.2)
          .to(hand, { rotation:0, duration:.3 }, 12.9)
          .to(one('.g-ask'), { autoAlpha:1, y:0, duration:.6 }, 11.8);
        return tl;
      }
    }),
    place:() => () => ({ x:0, y:0 }),
    mascot:t => t
  };
})();
