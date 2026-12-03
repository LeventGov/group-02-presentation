/* ═════════════ Hakkochi, the project mascot ═════════════
   The drawing is in hakkochi-rig.js. Hakkochi walks along under the three windows, in time with the slide,
   and then stands still: one play-through, no loops (coaching feedback: repeating movement distracts). */
const createMascot = still => {
  'use strict';
  /* every slide has its own copy of the drawing; use() points the moves at the copy of the current slide */
  const rigs = {};
  let scene, el, r, current = 's1';
  const make = id => {
    const sc = document.getElementById(id), host = sc.querySelector('.hk');
    host.innerHTML = HAKKOCHI_SVG;
    if (id === 's6') Slide7.wear(host.querySelector('.hkr'));
    if (id === 's8') Slide9.wear(host.querySelector('.hkr'));
    if (id === 's9') Slide10.wear(host.querySelector('.hkr'));
    if (id === 's10') Slide11.wear(host.querySelector('.hkr'));
    const q = s => host.querySelector(s);
    return { scene:sc, el:host, svg:q('.hkr'), shadow:q('.r-shadow'), jump:q('.r-jump'), top:q('.r-top'), face:q('.r-face'),
      legs:[q('.r-leg-l'), q('.r-leg-r')], handL:q('.r-hand-l'), handR:q('.r-hand-r'),
      swingL:q('.r-swing-l'), swingR:q('.r-swing-r'), hammer:q('.p-hammer'), plaster:q('.p9plaster'), arms:q('.p9arms') };
  };
  const use = id => { current = id; r = rigs[id] || (rigs[id] = make(id)); scene = r.scene; el = r.el; };

  /* ───── places: under a window, feet just above the team line ───── */
  const portrait = () => matchMedia('(max-aspect-ratio:1/1)').matches;
  const box = sel => {
    let n = scene.querySelector(sel), x = 0, y = 0;
    const w = n.offsetWidth, h = n.offsetHeight;
    while (n && n !== scene) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
    return { x, y, w, h };
  };
  /* in portrait Hakkochi keeps its CSS corner and only changes pose */
  const under = (win, f) => () => {
    if (portrait()) return { x:0, y:0 };
    const w = box(win), team = box('.team');
    return { x:w.x + w.w * f - el.offsetWidth / 2, y:team.y - el.offsetHeight };
  };
  const P = { git:under('.git', .3), plat:under('.plat', .42), site:under('.site', .5) };
  /* slide 2: centred under Caddy */
  const caddy = () => {
    if (portrait()) return { x:0, y:0 };
    const c = box('.caddy');
    return { x:c.x + c.w / 2 - el.offsetWidth / 2, y:c.y + c.h + el.offsetHeight * .12 };
  };
  /* intro: left of the browser window, under the push button */
  const pusher = () => {
    if (portrait()) return { x:0, y:0 };
    const a = box('.act'), team = box('.team');
    return { x:a.x + a.w / 2 - el.offsetWidth / 2, y:team.y - el.offsetHeight };
  };
  const REST = { w1:pusher, s1:P.site, s2:caddy, s3:Slide4.place(), s4:Slide5.under(3), s5:Slide6.spot, s6:Slide7.spot, s7:Slide8.spot, s8:Slide9.spot, s9:Slide10.spot, s10:Slide11.spot };

  /* what is Netlify: points at each push, is happy with the page, waves when it is on our machine */
  const explaining = t => {
    appear(t, pusher, 1.2);
    prop(t, 'point-r', 2.1); look(t, 6, -8, 2.1); hop(t, 2.4, 24, .4);
    prop(t, '', 3); mood(t, 'wow', 3.1); look(t, 8, -6, 3.1);
    mood(t, 'happy', 4.2);
    prop(t, 'point-r', 5.9); mood(t, 'neutral', 5.9); hop(t, 6.1, 24, .4);
    prop(t, '', 6.7); look(t, 8, -4, 6.8);
    mood(t, 'focus', 7.8); mood(t, 'happy', 9.5);
    look(t, 8, -8, 10.4); look(t, 8, 0, 12.1);
    look(t, 0, 0, 14.4);
    wave(t, 14.5, .9);
  };

  /* ───── moves; each adds to timeline t at second s ───── */
  const xy = place => ({ x:() => place().x, y:() => place().y });
  const mood = (t, m, s) => t.set(r.svg, { attr:{ 'data-mood':m } }, s);
  const prop = (t, p, s) => t.set(r.svg, { attr:{ 'data-prop':p } }, s);
  const look = (t, x, y, s) => t.to(r.face, { x, y, duration:.25 }, s);
  const appear = (t, place, s) => t.fromTo(el, { autoAlpha:0, scale:.4, ...xy(place) },
    { autoAlpha:1, scale:1, ...xy(place), duration:.5, ease:'back.out(2)', immediateRender:false }, s);
  const walk = (t, place, s, d, dir = 1) => {
    const n = Math.max(2, Math.round(d / .18)), step = d / n;
    t.to(el, { ...xy(place), duration:d, ease:'sine.inOut' }, s)
     .to(r.jump, { rotation:6 * dir, duration:d * .3 }, s)
     .to(r.jump, { rotation:0, duration:d * .3 }, s + d * .7)
     .to(r.face, { x:8 * dir, duration:d * .3 }, s)
     .to(r.face, { x:0, duration:d * .3 }, s + d * .7);
    for (let k = 0; k < n; k++) {
      t.to(r.legs[k % 2], { y:-14, duration:step / 2, repeat:1, yoyo:true, ease:'sine.out' }, s + k * step)
       .to([r.swingL, r.swingR], { y:i => (i === k % 2 ? -12 : 10), duration:step / 2, repeat:1, yoyo:true }, s + k * step);
    }
    t.to([r.swingL, r.swingR], { y:0, duration:.15 }, s + d);
  };
  const hop = (t, s, h, d) => t
    .to(r.jump, { scaleY:.88, scaleX:1.08, duration:d * .15 }, s)
    .to(r.jump, { y:-h, scaleY:1.07, scaleX:.95, duration:d * .35, ease:'power2.out' }, s + d * .15)
    .to(r.jump, { y:0, scaleY:1, scaleX:1, duration:d * .35, ease:'power2.in' }, s + d * .5)
    .to(r.jump, { scaleY:.9, scaleX:1.07, duration:d * .07, repeat:1, yoyo:true }, s + d * .85)
    .to(r.shadow, { scale:.65, duration:d * .35, repeat:1, yoyo:true }, s + d * .15);
  const hands = (t, l, rr, s) => t
    .to(r.handL, { y:l, duration:.25, ease:'back.out(2)' }, s)
    .to(r.handR, { y:rr, duration:.25, ease:'back.out(2)' }, s);
  const wave = (t, s, d) => {
    t.to(r.handR, { y:-52, x:6, duration:d * .2, ease:'power2.out' }, s)
     .to(r.handR, { keyframes:{ x:[6, 20, -6, 20, -6, 6] }, duration:d * .6, ease:'none' }, s + d * .2)
     .to(r.handR, { y:0, x:0, duration:d * .2, ease:'power2.inOut' }, s + d * .8);
  };

  const reset = () => {
    gsap.set([r.jump, r.top, r.face, r.shadow, r.handL, r.handR, r.swingL, r.swingR, r.hammer, ...r.legs],
      { x:0, y:0, rotation:0, scale:1 });
    gsap.set(r.jump, { svgOrigin:'120 218' });
    gsap.set(r.top, { svgOrigin:'120 200' });
    gsap.set(r.shadow, { svgOrigin:'120 224' });
    gsap.set(r.hammer, { svgOrigin:'226 132' });
    gsap.set(el, { transformOrigin:'50% 100%' });
    r.svg.dataset.mood = 'neutral';
    r.svg.dataset.prop = '';
  };
  const rest = id => {
    use(id);
    reset();
    r.svg.dataset.mood = 'happy';
    gsap.set(el, { autoAlpha:1, scale:1, ...REST[id]() });
    /* slide 6 ends with the printed page held above the head */
    if (id === 's5' && !portrait()) gsap.set([r.handL, r.handR], { y:-64 });
    /* slide 9 ends with both gloves in the air */
    if (id === 's8') { gsap.set(r.handL, { x:-6, y:-104 }); gsap.set(r.handR, { x:6, y:-104 }); gsap.set([r.plaster, r.arms], { attr:{ opacity:1 } }); }
    /* slide 11 ends with both pills held out, the glasses slipped and a wink */
    if (id === 's10') {
      const x = Slide11.reach();
      r.svg.dataset.mood = 'neutral';
      Slide11.pose(el, true); handOrigins();
      gsap.set(el, { filter:'brightness(1)' });
      gsap.set(r.handL, { x:-x, y:6, scale:1.2 }); gsap.set(r.handR, { x, y:6, scale:1.2 });
      gsap.set(r.jump, { scaleY:1.04, scaleX:1.03 });
      gsap.set(r.face, { rotation:-4, svgOrigin:'120 130' });
    }
    /* slide 10 ends sitting on the roof next to the flag */
    if (id === 's9') { gsap.set(r.svg, { scaleX:1 }); gsap.set(r.legs[0], { x:-17, y:-3 }); gsap.set(r.legs[1], { x:17, y:-3 }); gsap.set(r.top, { y:9 }); gsap.set([r.handL, r.handR], { y:20 }); r.svg.dataset.prop = 'mug'; }
  };
  addEventListener('resize', () => { if (el) gsap.set(el, REST[current]()); });

  /* slide 11: out of the dark in a long coat, a pill in each hand, a moment of doubt and a wink */
  const handOrigins = () => { gsap.set(r.handL, { svgOrigin:'14 132' }); gsap.set(r.handR, { svgOrigin:'226 132' }); };
  const choosing = t => {
    const p = Slide11.pose(el, false), x = Slide11.reach(), both = [r.handL, r.handR];
    handOrigins();
    gsap.set(el, { filter:'brightness(1)' });
    t.fromTo(el, { autoAlpha:0, scale:.74, filter:'brightness(0)', ...xy(Slide11.spot) },
      { autoAlpha:1, scale:1, filter:'brightness(1)', ...xy(Slide11.spot), duration:1.7, ease:'power1.inOut', immediateRender:false }, .9);
    for (let k = 0; k < 6; k++) t.to(r.legs[k % 2], { y:-11, duration:.13, repeat:1, yoyo:true }, .95 + k * .26);
    mood(t, 'focus', .9);
    hop(t, 2.65, 12, .35);
    /* both hands forward, then they open one by one */
    t.to(r.handL, { x:-x, y:-4, duration:.6, ease:'back.out(1.5)' }, 3.2)
     .to(r.handR, { x, y:-4, duration:.6, ease:'back.out(1.5)' }, 3.2);
    const open = (hand, pill, label, dir, s) => {
      look(t, 9 * dir, 3, s);
      t.to(hand, { y:-18, duration:.2, repeat:1, yoyo:true }, s + .15)
       .to(pill, { scale:1, duration:.45, ease:'back.out(2.6)' }, s + .3)
       .to(label, { autoAlpha:1, y:0, duration:.4 }, s + .65);
    };
    open(r.handL, p.pillL, p.labL, -1, 4.2);
    open(r.handR, p.pillR, p.labR, 1, 5.5);
    look(t, 0, 0, 6.55);
    /* doubts: one hand, the other, back again */
    [-1, 1, -1].forEach((d, i) => {
      const s = 7 + i * .5;
      look(t, 9 * d, 3, s);
      t.to(r.top, { rotation:5 * d, duration:.3 }, s)
       .to(d < 0 ? r.handL : r.handR, { y:-16, duration:.3 }, s)
       .to(d < 0 ? r.handR : r.handL, { y:4, duration:.3 }, s);
    });
    look(t, 0, -4, 8.5); mood(t, 'neutral', 8.5);
    t.to(r.top, { rotation:0, duration:.25 }, 8.5)
     .to(both, { y:-34, duration:.25, ease:'back.out(2)' }, 8.55)
     .to(r.top, { y:6, duration:.25, repeat:1, yoyo:true }, 8.55);
    /* and leaves the choice to the room */
    look(t, 0, 0, 9.35);
    t.to(both, { y:6, scale:1.2, duration:.5, ease:'back.out(2)' }, 9.35)
     .to(r.jump, { scaleY:1.04, scaleX:1.03, duration:.5 }, 9.35);
    t.to(p.glasses, { y:12, rotation:4, duration:.45, ease:'bounce.out' }, 10.35);
    t.set(p.wink, { opacity:1 }, 11.05).set(p.eye, { opacity:0 }, 11.05)
     .to(r.face, { rotation:-4, svgOrigin:'120 130', duration:.2 }, 11.05);
    t.to(p.glows, { opacity:1, duration:.9, ease:'sine.inOut' }, 11.3);
  };

  /* slide 2: watches the new folder, checks index.html, jumps when the route changes */
  const switching = t => {
    appear(t, caddy, 1.2);
    mood(t, 'happy', 1.8); wave(t, 1.8, 1); mood(t, 'neutral', 2.8);
    look(t, 8, 4, 3.6);
    mood(t, 'focus', 4.3); prop(t, 'point-r', 4.3);
    prop(t, 'lens', 5.9);
    prop(t, '', 7.3); mood(t, 'happy', 7.3); look(t, 0, -6, 7.4);
    hands(t, -52, -52, 7.8); hop(t, 7.85, 40, .6); hands(t, 0, 0, 8.45);
    look(t, 8, 6, 8.7);
    look(t, 8, -6, 10.3);
    look(t, 0, 0, 11.2);
    wave(t, 11.3, 1.05);
  };

  /* slide 5: picks up the project URL, carries it into the build and walks on to the built site */
  const carrying = t => {
    appear(t, Slide5.under(1), 1.6);
    mood(t, 'happy', 2); look(t, 0, -9, 2.1);
    hands(t, -52, -52, 3.2); look(t, 0, 0, 3.8);
    walk(t, Slide5.under(2), 4.2, 1.3);
    hands(t, -64, -64, 5.65); hop(t, 5.7, 36, .55); hands(t, 0, 0, 6.25);
    mood(t, 'focus', 6.7); prop(t, 'hammer', 6.7); look(t, 3, 4, 6.7);
    t.to(r.hammer, { rotation:55, duration:.21, repeat:5, yoyo:true, ease:'power2.in' }, 6.8)
     .to(r.top, { y:5, duration:.21, repeat:5, yoyo:true }, 6.8);
    prop(t, '', 8.2); mood(t, 'happy', 8.2); look(t, 0, 0, 8.2);
    walk(t, Slide5.under(3), 8.4, 1.2);
    look(t, 0, -9, 9.7); hop(t, 10.3, 36, .55);
    look(t, 0, 0, 11.3);
    wave(t, 11.5, 1.05);
  };

  /* slide 6: dozes off on the belt with the waiting visitor, wakes at 202, slips when the belt starts,
     leaps over the printer, follows the print head and cools the page before showing it */
  const queueing = t => {
    const belt = Slide6.onBelt, spot = Slide6.spot, wide = !Slide6.portrait();
    /* a point on the belt, a fraction of Hakkochi's width away from the starting place */
    const along = f => () => (wide ? { x:belt().x + el.offsetWidth * f, y:belt().y } : { x:0, y:0 });
    appear(t, belt, 1.2);
    look(t, 6, -8, 1.5);
    /* yawns, then slumps */
    mood(t, 'yawn', 2.2); hands(t, -46, -46, 2.2); t.to(r.jump, { scaleY:1.07, scaleX:.96, duration:.45, repeat:1, yoyo:true }, 2.2);
    hands(t, 0, 0, 2.9);
    mood(t, 'sleep', 3.3); look(t, 0, 7, 3.3);
    t.to(r.top, { rotation:11, y:9, duration:.9, ease:'sine.inOut' }, 3.3);
    /* wide awake at 202 */
    mood(t, 'wow', 5.6); look(t, 6, -6, 5.6);
    t.to(r.top, { rotation:0, y:0, duration:.2, ease:'back.out(3)' }, 5.6);
    hands(t, -40, -40, 5.6); hop(t, 5.65, 42, .55); hands(t, 0, 0, 6.2);
    mood(t, 'happy', 6.4); look(t, 8, 0, 6.5);
    /* the belt carries Hakkochi along; walking against it ends in a slip */
    t.to(el, { ...xy(along(.45)), duration:.6, ease:'power1.in' }, 7);
    mood(t, 'focus', 7.4); look(t, -8, 0, 7.4);
    walk(t, along(0), 7.6, .7, -1);
    mood(t, 'warn', 8.3);
    t.to(r.jump, { rotation:-24, duration:.18, ease:'power2.out' }, 8.3)
     .to(r.jump, { keyframes:{ rotation:[-24, 12, -9, 5, 0] }, duration:.6, ease:'none' }, 8.48)
     .to(r.legs[0], { y:-26, x:14, duration:.18, repeat:1, yoyo:true }, 8.3);
    hands(t, -60, -20, 8.3); hands(t, -20, -60, 8.55); hands(t, 0, 0, 8.8);
    /* leaps over the printer to the other side */
    const top = () => (wide ? spot().y - el.offsetHeight * 1.25 : 0);
    mood(t, 'happy', 9.1);
    t.to(el, { x:() => spot().x, duration:.85, ease:'none' }, 9.1)
     .to(el, { y:top, duration:.45, ease:'power2.out' }, 9.1)
     .to(el, { y:() => spot().y, duration:.4, ease:'power2.in' }, 9.55)
     .to(r.jump, { scaleY:.86, scaleX:1.1, duration:.1, repeat:1, yoyo:true }, 9.9);
    /* eyes go with the print head */
    mood(t, 'focus', 10);
    t.to(r.face, { x:-2, y:3, duration:.2 }, 10)
     .to(r.face, { x:-12, duration:.4, repeat:7, yoyo:true, ease:'sine.inOut' }, 10.2);
    /* the page is out: blows on it, catches it and shows it */
    mood(t, 'happy', 13.45); look(t, -8, -9, 13.6);
    mood(t, 'yawn', 14.05);
    t.to(r.top, { rotation:-6, y:-4, duration:.25, repeat:1, yoyo:true }, 14.1);
    hands(t, -64, -64, 14.65); mood(t, 'happy', 14.9); look(t, 0, 0, 14.9);
    t.to(r.top, { y:7, duration:.15, repeat:1, yoyo:true }, 15.25);
    hop(t, 15.65, 22, .5);
  };

  /* slide 7: mission control with a headset: shakes the head at the sites of users, follows the checklist,
     counts down, hits the launch button and watches the rocket all the way to main */
  const launching = t => {
    appear(t, Slide7.spot, 1.5);
    look(t, 8, -2, 1.9);
    mood(t, 'focus', 2.7); look(t, 9, 7, 2.7);
    t.to(r.top, { keyframes:{ rotation:[0, -7, 7, -6, 6, 0] }, duration:.8, ease:'none' }, 3.1);
    /* turns to the checklist */
    look(t, -10, 0, 4.2); prop(t, 'point-l', 4.4);
    prop(t, '', 5.6); mood(t, 'happy', 5.6); hands(t, 0, -44, 5.6); hands(t, 0, 0, 6.05);
    mood(t, 'focus', 6.3); look(t, -10, 2, 6.3);
    [7.5, 7.9].forEach(s => t.to(r.top, { y:6, duration:.13, repeat:1, yoyo:true }, s));
    mood(t, 'happy', 8.5); hop(t, 8.55, 26, .45);
    /* counts down along, then hits the button */
    mood(t, 'focus', 9.1); look(t, 8, -6, 9.1);
    [9.2, 9.8, 10.4].forEach((s, i) => hands(t, 0, -26 - i * 18, s));
    hands(t, 0, 18, 10.95); t.to(r.top, { rotation:7, y:8, duration:.14, repeat:1, yoyo:true }, 10.95);
    hands(t, 0, 0, 11.3);
    mood(t, 'wow', 11.4); look(t, 9, 4, 11.4);
    look(t, 10, -9, 12.2);
    t.to(r.top, { rotation:-8, duration:1.2, ease:'sine.inOut' }, 11.9);
    /* landed on main */
    mood(t, 'happy', 13.45); t.to(r.top, { rotation:0, duration:.25 }, 13.45);
    hands(t, -52, -52, 13.55); hop(t, 13.6, 48, .6); hands(t, 0, 0, 14.2);
    look(t, 0, 0, 14.3);
    wave(t, 14.5, 1.05);
  };

  /* since 27 November: picks up the loose pieces one by one, carries each under its place and puts it in
     (a bigger hop for the top row), then steps aside to look at the website */
  const puzzling = t => {
    const { PIECES, STEPS, FLIGHT, BROKEN, HIT, at, wind, lunge, spot } = Slide8;
    appear(t, at(PIECES[0].pile), 2.7);
    STEPS.forEach((s, i) => {
      const p = PIECES[i], to = p.mid[0], top = p.mid[1] < 250;
      if (s.go) walk(t, at(p.pile), s.go, s.lift - s.go - .05, p.pile > PIECES[i - 1].mid[0] ? 1 : -1);
      mood(t, 'focus', s.lift); look(t, 0, -8, s.lift); hands(t, -60, -60, s.lift);
      walk(t, at(to), s.carry, s.way, to > p.pile ? 1 : -1);
      hands(t, -72, -72, s.put); hop(t, s.put - .05, top ? 40 : 18, .5); look(t, 0, -9, s.put);
      hands(t, 0, 0, s.put + .35); mood(t, 'happy', s.put + FLIGHT);
    });
    walk(t, spot, 13.15, .9, 1);
    /* broken page: surprised, then alarmed */
    look(t, -10, -3, 14.1); mood(t, 'wow', BROKEN + .1); mood(t, 'warn', BROKEN + .55);
    /* leans back, then one punch with the left hand */
    mood(t, 'focus', HIT - .7);
    t.to(el, { ...xy(wind), duration:.45, ease:'power2.out' }, HIT - .65)
     .to(r.jump, { rotation:13, duration:.45, ease:'power2.out' }, HIT - .65)
     .to(r.handL, { x:26, y:-26, duration:.45, ease:'power2.out' }, HIT - .65)
     .to(el, { ...xy(lunge), duration:.16, ease:'power3.in' }, HIT - .16)
     .to(r.jump, { rotation:-17, duration:.16, ease:'power3.in' }, HIT - .16)
     .to(r.handL, { x:-46, y:-30, duration:.16, ease:'power3.in' }, HIT - .16)
     .to(el, { ...xy(spot), duration:.45, ease:'power2.inOut' }, HIT + .3)
     .to(r.jump, { rotation:0, duration:.45, ease:'power2.inOut' }, HIT + .3)
     .to(r.handL, { x:0, y:0, duration:.45, ease:'power2.inOut' }, HIT + .3);
    mood(t, 'happy', HIT + .5); hop(t, HIT + .85, 22, .45);
    look(t, 0, 0, HIT + 1.45);
    wave(t, HIT + 1.55, 1.05);
  };

  /* slide 9: boxer in the ring against the hostile build: shadow boxing, blocks, counters, takes a hit and comes back,
     one uppercut, and both gloves in the air */
  const boxing = t => {
    const { at, spot, R1, R2, R3, HIT, GONG } = Slide9;
    const guard = s => t.to(r.handL, { x:34, y:-14, duration:.2 }, s).to(r.handR, { x:-26, y:-8, duration:.2 }, s);
    const jab = (h, s, x, y = -18) => t.to(h, { x, y, duration:.11, ease:'power3.in' }, s)
      .to(h, { x:h === r.handL ? 34 : -26, y:h === r.handL ? -14 : -8, duration:.13 }, s + .12);
    const move = (place, s, d, ease = 'sine.inOut') => t.to(el, { ...xy(place), duration:d, ease }, s);
    /* takes the blow on the gloves: slides and leans back, then stands up again */
    const block = (s, y) => t.to(r.handL, { y:-14 + y, duration:.15 }, s - .15)
      .to(r.jump, { x:20, rotation:8, scaleY:.94, duration:.1 }, s)
      .to(r.jump, { x:0, rotation:0, scaleY:1, duration:.3, ease:'back.out(2)' }, s + .14)
      .to(r.handL, { y:-14, duration:.2 }, s + .2);
    t.set([r.plaster, r.arms], { attr:{ opacity:0 } }, 0);
    t.set(r.arms, { attr:{ opacity:1 } }, HIT + 1.25);
    appear(t, spot, 1.4);
    /* warm-up: light on the feet and a few punches in the air */
    mood(t, 'focus', 2.2); look(t, -10, 0, 2.2); guard(2.2);
    hop(t, 2.4, 18, .3); hop(t, 2.75, 18, .3);
    jab(r.handL, 2.45, -34); jab(r.handR, 2.75, -92); jab(r.handL, 3.05, -34);
    /* round 1: three blocks, then steps in with a one-two */
    [R1 + 1.12, R1 + 2.22, R1 + 3.32].forEach((s, i) => block(s, (i - 1) * 26));
    hop(t, 4.55, 12, .3); hop(t, 5.65, 12, .3);
    move(at(578), 6.85, .35); hop(t, 6.85, 16, .35);
    jab(r.handL, 7.18, -38); jab(r.handR, 7.43, -100);
    move(spot, 7.7, .35);
    mood(t, 'happy', 7.7);
    /* round 2: ducks under the first punch, the second one lands; shakes it off and comes back */
    mood(t, 'wow', R2 + .8); look(t, -10, -6, R2 + .8);
    t.to(r.jump, { scaleY:.66, scaleX:1.2, duration:.18 }, R2 + 1.15).to(r.jump, { scaleY:1, scaleX:1, duration:.25 }, R2 + 1.6);
    move(at(722), R2 + 2.38, .22, 'power3.out');
    t.to(r.jump, { rotation:20, duration:.2 }, R2 + 2.38)
     .to([r.handL, r.handR], { x:0, y:22, duration:.2 }, R2 + 2.38)
     .to(r.plaster, { attr:{ opacity:1 }, duration:.1 }, R2 + 2.45);
    mood(t, 'warn', R2 + 2.38);
    t.to(r.jump, { rotation:0, duration:.25 }, R2 + 2.9)
     .to(r.top, { keyframes:{ rotation:[0, -8, 8, -6, 6, 0] }, duration:.45, ease:'none' }, R2 + 2.9);
    mood(t, 'focus', R2 + 3.3); look(t, -10, 0, R2 + 3.3); guard(R2 + 3.35);
    hop(t, R2 + 3.4, 20, .35);
    move(spot, R2 + 3.5, .45); hop(t, R2 + 3.8, 20, .35);
    /* round 3: pushed back once more, then ducks low and swings from below */
    block(R3 + 1.3, 0);
    move(at(690), R3 + 1.35, .4, 'power2.out');
    mood(t, 'warn', R3 + 1.5); look(t, -10, -7, R3 + 1.5); mood(t, 'focus', HIT - .7);
    t.to(r.jump, { scaleY:.76, scaleX:1.15, rotation:12, duration:.4 }, HIT - .6)
     .to(r.handL, { x:14, y:46, duration:.4 }, HIT - .6);
    move(at(545, 36), HIT - .2, .2, 'power3.in');
    t.to(r.jump, { scaleY:1.14, scaleX:.92, rotation:-16, duration:.2, ease:'power3.in' }, HIT - .2)
     .to(r.handL, { x:-38, y:-84, duration:.2, ease:'power3.in' }, HIT - .2);
    move(spot, HIT + .45, .5);
    t.to(r.jump, { scaleY:1, scaleX:1, rotation:0, duration:.4 }, HIT + .45)
     .to([r.handL, r.handR], { x:0, y:0, duration:.3 }, HIT + .5);
    /* knock-out: both gloves up, and they stay up */
    mood(t, 'happy', HIT + .8); look(t, 0, 0, HIT + .9);
    t.to(r.handL, { x:-6, y:-104, duration:.35, ease:'back.out(2.5)' }, HIT + 1)
     .to(r.handR, { x:6, y:-104, duration:.35, ease:'back.out(2.5)' }, HIT + 1);
    hop(t, HIT + 1.3, 44, .6);
    /* looks up at the gong, watches the ring go, jumps once more */
    look(t, 10, -9, GONG);
    look(t, -8, -9, GONG + 1.5);
    look(t, 0, 0, GONG + 2.7);
    hop(t, GONG + 3, 50, .65);
  };

  /* slide 10: the builder hammers the foundation down, pushes the first room in with gloves on, turns the key in
     the lock, pulls the lever with a wrench, hoists the roof by its rope, ticks off the deployment, climbs on top,
     raises the flag and sits down with a mug */
  const building = t => {
    const { at, home, spot, T } = Slide10, wide = !Slide10.portrait();
    const go = (place, s, d, h = 34) => { t.to(el, { ...xy(place), duration:d, ease:'sine.inOut' }, s); hop(t, s, h, d); };
    const down = s => t.to(r.jump, { scaleY:.76, scaleX:1.16, duration:.12, repeat:1, yoyo:true }, s);
    const key = r.svg.querySelector('.p-key'), hit = r.svg.querySelector('.p10hit'), tick = r.svg.querySelector('.p10tick');
    gsap.set(key, { scaleY:1, svgOrigin:'262 132' });
    gsap.set([hit, tick], { attr:{ opacity:0 } });
    /* on a wide screen he works from the right of a room, mirrored, so he never stands in front of its text */
    const face = (dir, s) => { if (wide) t.set(r.svg, { scaleX:dir }, s); };
    gsap.set(r.svg, { scaleX:1 });
    appear(t, home, .7);
    mood(t, 'happy', 1); wave(t, .95, .55);
    /* foundation: up onto every block as soon as it has landed, and one blow with the hammer */
    mood(t, 'focus', T.base); look(t, 8, 4, T.base);
    prop(t, 'hammer', T.base); t.to(r.handR, { x:24, duration:.2 }, T.base);
    [330, 550, 770].forEach((x, i) => {
      const s = T.base + .55 + i * 1.05;
      go(at(x, 420), s, .42, 46);
      t.to(r.hammer, { rotation:-35, duration:.14 }, s + .4)
       .to(r.hammer, { rotation:112, duration:.16, ease:'power3.in' }, s + .56)
       .to(r.handR, { y:40, duration:.16, ease:'power3.in' }, s + .56)
       .to(hit, { attr:{ opacity:1 }, duration:.04 }, s + .72)
       .to(hit, { attr:{ opacity:0 }, duration:.14 }, s + .8)
       .to(r.hammer, { rotation:0, duration:.16 }, s + .82)
       .to(r.handR, { y:0, duration:.16 }, s + .82);
      down(s + .72);
    });
    prop(t, '', T.base + 3.6); t.to(r.handR, { x:0, duration:.15 }, T.base + 3.6);
    go(home, T.base + 3.65, .4, 60);
    /* queue room: shoulder against it */
    mood(t, 'focus', T.queue); look(t, 9, 0, T.queue); prop(t, 'gloves', T.queue);
    t.to(r.jump, { rotation:13, duration:.25 }, T.queue + .1).to([r.handL, r.handR], { x:20, y:-16, duration:.25 }, T.queue + .1);
    if (wide) walk(t, at(165, 480), T.queue + .3, 1);
    t.to(r.jump, { rotation:0, duration:.25 }, T.queue + 1.35).to([r.handL, r.handR], { x:0, y:0, duration:.25 }, T.queue + 1.35);
    mood(t, 'happy', T.queue + 1.5); look(t, 8, -6, T.queue + 1.5); prop(t, '', T.queue + 1.7);
    /* build room: jumps in with the key, waits for the cage and turns the key in the lock */
    prop(t, 'key', T.build + .3);
    go(at(682, 420), T.build + .45, .55, 70); face(-1, T.build + .75);
    mood(t, 'wow', T.build + 1.05); look(t, 9, -6, T.build + 1.05);
    mood(t, 'focus', T.build + 1.55); look(t, 9, 3, T.build + 1.55);
    t.to(r.handR, { x:wide ? 64 : 20, y:wide ? -60 : -34, duration:.25, ease:'back.out(2)' }, T.build + 1.65)
     .to(key, { scaleY:-1, duration:.15, repeat:3, yoyo:true, ease:'sine.inOut' }, T.build + 2)
     .to(r.handR, { x:0, y:0, duration:.2 }, T.build + 2.75);
    mood(t, 'happy', T.build + 2.6); prop(t, '', T.build + 2.95);
    /* live room: hooks the wrench on the lever and pulls it over */
    prop(t, 'wrench', T.live + .3);
    go(at(886, 420), T.live - .12, .45, 70);
    mood(t, 'focus', T.live + .95); look(t, 9, 2, T.live + .95);
    t.to(r.handR, { x:wide ? 62 : 18, y:-60, duration:.3 }, T.live + 1)
     .to(r.jump, { rotation:-12, duration:.3 }, T.live + 1.05)
     .to(r.handR, { x:wide ? 70 : 26, y:-34, duration:.35, ease:'power3.in' }, T.live + 1.4)
     .to(r.jump, { rotation:14, duration:.35, ease:'power3.in' }, T.live + 1.4)
     .to(r.handR, { x:0, y:0, duration:.3 }, T.live + 1.95)
     .to(r.jump, { rotation:0, duration:.3 }, T.live + 1.95);
    mood(t, 'happy', T.live + 1.9); hop(t, T.live + 2.05, 30, .4); prop(t, '', T.live + 2.2);
    /* roof: back to the crane and hoist it down, hand over hand */
    go(home, T.live + 2.6, .55, 60); face(1, T.live + 3.15);
    mood(t, 'focus', T.roof); look(t, 8, -9, T.roof); prop(t, 'rope', T.roof);
    for (let k = 0; k < 6; k++) {
      t.to(k % 2 ? r.handL : r.handR, { y:-72, duration:.12 }, T.roof + .05 + k * .24)
       .to(k % 2 ? r.handL : r.handR, { y:6, duration:.12 }, T.roof + .17 + k * .24);
    }
    t.to(r.jump, { scaleY:.93, duration:.12, repeat:11, yoyo:true }, T.roof + .05)
     .to([r.handL, r.handR], { y:0, duration:.2 }, T.roof + 1.55);
    mood(t, 'happy', T.roof + 1.6); look(t, 8, -4, T.roof + 1.6); prop(t, '', T.roof + 1.65);
    /* follows the deployment with a clipboard and ticks it off */
    prop(t, 'clip', T.run - .4); t.to(r.handL, { y:-14, duration:.25 }, T.run - .4);
    look(t, 6, 0, T.run); look(t, 10, 0, T.run + 1.1);
    t.to(tick, { attr:{ opacity:1 }, duration:.15 }, T.run + 1);
    /* climbs onto the roof, raises the flag and sits down */
    mood(t, 'happy', T.run + 1.05); mood(t, 'focus', T.flag - .6);
    prop(t, '', T.flag - .4); t.to(r.handL, { y:0, duration:.2 }, T.flag - .4);
    t.to(r.jump, { scaleY:.72, scaleX:1.18, duration:.2 }, T.flag - .55).to(r.jump, { scaleY:1, scaleX:1, duration:.2 }, T.flag - .3);
    t.to(el, { x:() => spot().x, duration:.8, ease:'none' }, T.flag - .35)
     .to(el, { keyframes:{ y:wide ? [() => at(105, 480)().y, () => spot().y - el.offsetHeight * .55, () => spot().y] : [() => spot().y, () => spot().y - el.offsetHeight * .55, () => spot().y] }, duration:.8, ease:'none' }, T.flag - .35);
    mood(t, 'wow', T.flag - .35); down(T.flag + .45);
    mood(t, 'happy', T.flag + .55); look(t, 9, -4, T.flag + .55);
    t.to(r.handR, { x:20, y:6, duration:.18 }, T.flag + .55).to(r.handR, { x:14, y:-70, duration:.45, ease:'back.out(2)' }, T.flag + .75);
    hop(t, T.flag + 1.35, 40, .5);
    t.to(r.handR, { x:0, y:0, duration:.25 }, T.flag + 1.9);
    look(t, 0, 0, T.flag + 2);
    t.to(r.legs[0], { x:-17, y:-3, duration:.35, ease:'back.out(2)' }, T.flag + 2.1)
     .to(r.legs[1], { x:17, y:-3, duration:.35, ease:'back.out(2)' }, T.flag + 2.1)
     .to(r.top, { y:9, duration:.35, ease:'back.out(2)' }, T.flag + 2.1)
     .to([r.handL, r.handR], { y:20, duration:.35 }, T.flag + 2.15);
    prop(t, 'mug', T.flag + 2.15);
    wave(t, T.flag + 2.65, .85);
    t.to(r.handR, { y:20, duration:.25 }, T.flag + 3.5);
  };

  return {
    enter(id, t){
      use(id);
      reset();
      gsap.set(el, { autoAlpha:0 });
      if (id === 's3') return Slide4.mascot(t);
      if (id === 's4') return carrying(t);
      if (id === 's5') return queueing(t);
      if (id === 's6') return launching(t);
      if (id === 's7') return puzzling(t);
      if (id === 's8') return boxing(t);
      if (id === 's9') return building(t);
      if (id === 's10') return choosing(t);
      if (id === 'w1') return explaining(t);
      if (id === 's2') return switching(t);
      /* says hello under the Git window */
      appear(t, P.git, 1.2);
      mood(t, 'happy', 1.7); wave(t, 1.7, 1); mood(t, 'neutral', 2.7);
      /* points at the clone URL and walks along with it */
      prop(t, 'point-r', 2.85); look(t, 5, -8, 2.85); hop(t, 3.65, 24, .4);
      prop(t, '', 4.2); look(t, 0, 0, 4.2);
      walk(t, P.plat, 4.35, 1.15);
      look(t, 0, -9, 5.6);
      /* build: hammer */
      const hammer = (s, n) => {
        mood(t, 'focus', s); prop(t, 'hammer', s); look(t, 3, 4, s);
        t.to(r.hammer, { rotation:55, duration:.21, repeat:n, yoyo:true, ease:'power2.in' }, s + .1)
         .to(r.top, { y:5, duration:.21, repeat:n, yoyo:true }, s + .1);
      };
      hammer(6.55, 5);
      /* check: magnifier; version 2 fails and Hakkochi startles */
      prop(t, 'lens', 8); look(t, -6, -8, 8);
      prop(t, '', 8.9); mood(t, 'warn', 8.9);
      t.to(r.top, { keyframes:{ rotation:[0, -9, 9, -7, 7, -3, 0] }, duration:.6, ease:'none' }, 8.95);
      look(t, 8, -6, 9.4);
      /* back to Git for the fix, then along with the new deployment */
      mood(t, 'focus', 9.9); look(t, 0, 0, 9.9);
      walk(t, P.git, 9.9, 1, -1);
      hammer(11, 1);
      prop(t, 'point-r', 11.5); mood(t, 'neutral', 11.5); look(t, 5, -8, 11.5);
      prop(t, '', 11.95); look(t, 0, 0, 11.95);
      walk(t, P.plat, 12, 1);
      hammer(13.75, 3);
      prop(t, 'lens', 14.85); look(t, -6, -8, 14.85);
      prop(t, '', 15.5); mood(t, 'happy', 15.5); look(t, 0, 0, 15.5);
      /* walks to the site, jumps when version 3 is live, waves and stays */
      walk(t, P.site, 15.55, 1);
      look(t, 0, -9, 16.6);
      hands(t, -52, -52, 16.7); hop(t, 16.7, 55, .6); hands(t, 0, 0, 17.3);
      look(t, 0, 0, 17.4);
      wave(t, 17.55, 1.05);
    },
    /* static end state when animations are switched off */
    rest
  };
};
