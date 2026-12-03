/* ═════════════ Slides ═════════════
   One play-through, then everything stands still: the clone URL travels to the platform, version 2 fails the check
   while version 1 stays live, and after a fix version 3 passes the check and becomes live. */
const createScenes = api => {
  'use strict';
  const { $, $$, newTL, heading } = api;

  /* layout box inside the road, without running transforms */
  const box = sel => {
    const road = $('#s1 .road');
    let n = $('#s1 ' + sel), x = 0, y = 0;
    const w = n.offsetWidth, h = n.offsetHeight;
    while (n && n !== road) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
    return { x, y, w, h };
  };
  const mid = sel => { const b = box(sel); return { x:b.x + b.w / 2, y:b.y + b.h / 2 }; };

  /* slide 2: the two routes run from the visitors through Caddy to a folder; requests follow those paths */
  const wires = () => {
    const net = $('#s2 .net');
    const at = sel => {
      let n = $('#s2 ' + sel), x = 0, y = 0;
      const w = n.offsetWidth, h = n.offsetHeight;
      while (n && n !== net) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
      return { x, y, w, h };
    };
    const v = at('.who'), c = at('.caddy'), y = c.y + c.h / 2;
    ['1', '3'].forEach(n => {
      const d = at('.d' + n), ex = d.x, ey = d.y + d.h / 2, sx = c.x + c.w, k = (ex - sx) * .55;
      $('#s2 .r' + n).setAttribute('d', `M${v.x + v.w} ${y}L${sx} ${y}C${sx + k} ${y} ${ex - k} ${ey} ${ex} ${ey}`);
    });
  };
  addEventListener('resize', wires);

  return {
    /* what is Netlify: a push turns code into a website, an earlier version can come back;
       then the same page stays and moves onto one machine of our own */
    s3: Slide4.scene({ $, $$, newTL, heading }),
    s4: Slide5.scene({ $, $$, newTL, heading }),
    s5: Slide6.scene({ $, $$, newTL, heading }),
    s6: Slide7.scene({ $, $$, newTL, heading }),
    s7: Slide8.scene({ $, $$, newTL, heading }),
    s8: Slide9.scene({ $, $$, newTL, heading }),
    s9: Slide10.scene({ $$, newTL, heading }),
    s10: Slide11.scene({ $$, newTL, heading }),
    w1: {
      hold: 15,
      build(){
        const tl = newTL();
        const one = s => $('#w1 ' + s), all = s => $$('#w1 ' + s);
        heading(tl, 'w1');

        const bits = all('.canvas>i'), canvas = one('.canvas'), web = one('.web'), addr = one('.web .addr'), push = one('.push');
        /* left, top, width, height in percent of the canvas: first as lines of code, then as a page */
        const rect = ([left, top, width, height]) => ({ left:left + '%', top:top + '%', width:width + '%', height:height + '%' });
        const code = [[0, 6, 34, 6], [6, 22, 46, 6], [12, 38, 30, 6], [12, 54, 52, 6], [6, 70, 26, 6], [0, 86, 18, 6]];
        const page = [[0, 0, 100, 10], [4, 22, 46, 14], [4, 43, 38, 7], [4, 61, 18, 15], [60, 20, 34, 62], [0, 92, 100, 8]];

        bits.forEach((b, i) => gsap.set(b, { ...rect(code[i]), scaleX:0, transformOrigin:'0 50%' }));
        canvas.setAttribute('data-code', '');
        web.setAttribute('data-v', '1');
        addr.removeAttribute('data-lit');
        push.removeAttribute('data-on');
        gsap.set(web, { autoAlpha:0, y:-18, scale:.95 });
        gsap.set(one('.glyph'), { autoAlpha:1, scale:1 });
        gsap.set(one('.act'), { autoAlpha:0, x:-30 });
        gsap.set(one('.p-nf'), { autoAlpha:1, y:0 });
        gsap.set(one('.p-us'), { autoAlpha:0, y:14 });
        gsap.set(one('.a-nf'), { autoAlpha:1, y:0, clipPath:'inset(0% 100% 0% 0%)' });
        gsap.set(one('.a-us'), { autoAlpha:0, y:14 });
        gsap.set(all('.people i'), { autoAlpha:0, scale:.3, x:0 });
        gsap.set(one('.hist'), { autoAlpha:1, y:0 });
        gsap.set([one('.c1'), one('.c2'), one('.mark')], { autoAlpha:0 });
        gsap.set(one('.mark'), { xPercent:0 });
        gsap.set(one('.frame .box'), { autoAlpha:0, scale:1.08 });
        gsap.set(one('.tagline'), { autoAlpha:0 });
        gsap.set(all('.swaps li'), { autoAlpha:0, y:18 });
        gsap.set(all('.swaps .old i'), { scaleX:0 });
        gsap.set(all('.swaps .new'), { autoAlpha:0, x:-12 });

        const press = t => tl.to(push, { scale:.86, duration:.12, repeat:1, yoyo:true }, t)
          .set(push, { attr:{ 'data-on':'' } }, t + .12)
          .set(push, { attr:{ 'data-on':'off' } }, t + .8);
        /* a version changes in one move, never in parts */
        const show = (v, t) => tl.set(web, { attr:{ 'data-v':v } }, t)
          .to(web, { scale:1.03, duration:.18, repeat:1, yoyo:true }, t);

        /* code */
        tl.to(web, { autoAlpha:1, y:0, scale:1, duration:.7, ease:'back.out(1.7)' }, .4)
          .to(bits, { scaleX:1, duration:.4, stagger:.12, ease:'none' }, .9)
          .to(one('.act'), { autoAlpha:1, x:0, duration:.45, ease:'back.out(2)' }, 1.8);

        /* push: the lines of code become a page, with an address and visitors */
        press(2.4);
        tl.to(one('.glyph'), { autoAlpha:0, scale:.4, duration:.3 }, 2.7)
          .set(canvas, { attr:{ 'data-code':'off' } }, 2.9);
        bits.forEach((b, i) => tl.to(b, { ...rect(page[i]), duration:.9, ease:'back.inOut(1.3)' }, 2.8 + i * .07));
        tl.set(addr, { attr:{ 'data-lit':'' } }, 4.1)
          .to(one('.a-nf'), { clipPath:'inset(0% 0% 0% 0%)', duration:.8, ease:'steps(18)' }, 4.1)
          .set(addr, { attr:{ 'data-lit':'off' } }, 5.2)
          .to(all('.people i'), { autoAlpha:1, scale:1, duration:.4, stagger:.18, ease:'back.out(3)' }, 5)
          .to([one('.c1'), one('.mark')], { autoAlpha:1, duration:.4 }, 5.2);

        /* a second push: version 2 goes live; version 1 is kept and published again once */
        press(6.1);
        show('2', 6.8);
        tl.to(one('.c2'), { autoAlpha:1, duration:.3 }, 6.8)
          .to(one('.mark'), { xPercent:100, duration:.5, ease:'back.inOut(1.2)' }, 6.8)
          .to(one('.mark'), { xPercent:0, duration:.6, ease:'power2.inOut' }, 7.9);
        show('1', 8.2);
        tl.to(one('.mark'), { xPercent:100, duration:.6, ease:'power2.inOut' }, 9.1);
        show('2', 9.4);

        /* our own Netlify: the same page, now on one machine */
        tl.to(all('.people i'), { autoAlpha:0, x:30, duration:.3, stagger:.06 }, 10.2)
          .to(one('.hist'), { autoAlpha:0, y:16, duration:.35 }, 10.2)
          .to(one('.frame .box'), { autoAlpha:1, scale:1, duration:.6, ease:'back.out(2)' }, 10.4)
          .to(one('.tagline'), { autoAlpha:1, duration:.4 }, 10.7)
          .to(one('.a-nf'), { autoAlpha:0, y:-14, duration:.3 }, 11)
          .to(one('.a-us'), { autoAlpha:1, y:0, duration:.4 }, 11.15)
          .set(addr, { attr:{ 'data-lit':'' } }, 11.15)
          .set(addr, { attr:{ 'data-lit':'off' } }, 12)
          .to(one('.p-nf'), { autoAlpha:0, y:-14, duration:.3 }, 11.5)
          .to(one('.p-us'), { autoAlpha:1, y:0, duration:.4 }, 11.65);
        const olds = all('.swaps .old i'), news = all('.swaps .new');
        all('.swaps li').forEach((li, i) => {
          const t = 12.1 + i * .9;
          tl.to(li, { autoAlpha:1, y:0, duration:.35, ease:'back.out(2)' }, t)
            .to(olds[i], { scaleX:1, duration:.25 }, t + .35)
            .to(news[i], { autoAlpha:1, x:0, duration:.35, ease:'back.out(2)' }, t + .55);
        });
        return tl;
      }
    },
    s2: {
      hold: 15,
      build(){
        const tl = newTL();
        const one = s => $('#s2 ' + s), all = s => $$('#s2 ' + s);
        heading(tl, 's2');
        wires();

        gsap.set([one('.vis'), one('.caddy'), one('.d1')], { autoAlpha:0, y:-36 });
        gsap.set(one('.d3'), { autoAlpha:0, y:24 });
        gsap.set(one('.r1'), { opacity:0 });
        gsap.set(one('.r3'), { opacity:0 });
        gsap.set(one('.arm'), { rotation:-30 });
        gsap.set(all('.d3 .lines i'), { scaleX:0 });
        gsap.set(one('.d3 .idx'), { autoAlpha:0, x:-14 });
        gsap.set(one('.d3 .idx svg'), { scale:0 });
        gsap.set(one('.d1 .t-live'), { autoAlpha:1, scale:1 });
        gsap.set([one('.d3 .t-live'), one('.t-kept')], { autoAlpha:0, scale:.3 });
        gsap.set(one('.d1'), { '--dim':1 });
        gsap.set(all('.reqs>*'), { autoAlpha:0, xPercent:-50, yPercent:-50 });
        one('.d1').setAttribute('data-live', '');
        one('.d3').removeAttribute('data-live');

        [['.vis', .5], ['.caddy', .8], ['.d1', 1.1]].forEach(([s, t]) =>
          tl.to(one(s), { autoAlpha:1, y:0, duration:.7, ease:'back.out(1.7)' }, t));
        tl.to(one('.r1'), { opacity:1, duration:.5 }, 1.6);

        /* one request along a route, from second t */
        const request = (el, route, t, d, ease = 'sine.inOut') => {
          const path = one('.r' + route), pos = { p:0 };
          const place = () => {
            const pt = path.getPointAtLength(pos.p * path.getTotalLength());
            gsap.set(el, { x:pt.x, y:pt.y });
          };
          tl.fromTo(pos, { p:0 }, { p:1, duration:d, ease, immediateRender:false, onStart:place, onUpdate:place }, t)
            .to(el, { autoAlpha:1, duration:.2 }, t)
            .to(el, { autoAlpha:0, duration:.2 }, t + d - .1);
        };
        const dots = all('.reqs i'), slow = one('.reqs b');
        for (let k = 0; k < 8; k++) request(dots[k], '1', 1.9 + k * .52, 1.5);

        /* version 3 is put in its own folder, next to version 1 */
        tl.to(one('.d3'), { autoAlpha:1, y:0, duration:.6, ease:'back.out(1.6)' }, 3.6)
          .to(one('.r3'), { opacity:.28, duration:.5 }, 3.9)
          .to(all('.d3 .lines i'), { scaleX:1, duration:.8, stagger:.7, ease:'none' }, 4.3)
          .to(one('.d3 .idx'), { autoAlpha:1, x:0, duration:.4 }, 5.9)
          .to(one('.d3 .idx svg'), { scale:1, duration:.45, ease:'back.out(3)' }, 6.6);

        /* a slow request is already past Caddy when the route changes in one move */
        request(slow, '1', 6.1, 4.5, 'power1.out');
        tl.to(one('.arm'), { rotation:30, duration:.35, ease:'back.out(2)' }, 8)
          .to(one('.caddy'), { scale:1.06, duration:.18, repeat:1, yoyo:true }, 8)
          .to(one('.r1'), { opacity:.28, duration:.3 }, 8)
          .to(one('.r3'), { opacity:1, duration:.3 }, 8)
          .set(one('.d1'), { attr:{ 'data-live':'off' } }, 8.1)
          .set(one('.d3'), { attr:{ 'data-live':'' } }, 8.1)
          .to(one('.d1 .t-live'), { autoAlpha:0, scale:.3, duration:.25 }, 8)
          .to(one('.d3 .t-live'), { autoAlpha:1, scale:1, duration:.4, ease:'back.out(3)' }, 8.15);
        for (let k = 0; k < 5; k++) request(dots[8 + k], '3', 8.25 + k * .48, 1.4);

        /* the slow request arrives at version 1; that folder stays */
        tl.to(one('.d1'), { scale:1.05, duration:.22, repeat:1, yoyo:true }, 10.45)
          .to(one('.t-kept'), { autoAlpha:1, scale:1, duration:.4, ease:'back.out(3)' }, 11)
          .to(one('.d1'), { '--dim':.6, duration:.5 }, 11);
        return tl;
      }
    },
    s1: {
      hold: 15,
      build(){
        const tl = newTL();
        const one = s => $('#s1 ' + s), all = s => $$('#s1 ' + s);
        heading(tl, 's1');

        /* start picture; the end picture is what the timeline leaves behind */
        gsap.set(all('.win'), { autoAlpha:0, y:-46, scale:.94 });
        gsap.set(all('.go i'), { autoAlpha:.15 });
        gsap.set(one('.url'), { autoAlpha:0, y:-10 });
        gsap.set(one('.url .mask'), { scaleX:0 });
        gsap.set(one('.url .copy'), { scale:0 });
        gsap.set(one('.packet'), { autoAlpha:0, xPercent:-50, yPercent:-50 });
        gsap.set(all('.checks li'), { opacity:.45 });
        gsap.set(all('.checks .ok, .checks .no'), { autoAlpha:0, scale:.3 });
        gsap.set(all('.spin'), { opacity:0, rotation:0 });
        gsap.set(one('.v1'), { opacity:1 });
        gsap.set(one('.v2'), { opacity:.55 });
        gsap.set(one('.v3'), { opacity:.3 });
        gsap.set(all('.load'), { scaleX:0, autoAlpha:1 });
        gsap.set(all('.v2 .page i, .v3 .page i'), { scaleX:0, opacity:1 });
        gsap.set(one('.failed'), { autoAlpha:0, scale:.3 });
        gsap.set(one('.mark'), { xPercent:0 });
        one('.codebtn').removeAttribute('data-on');
        one('.addr').removeAttribute('data-lit');
        one('.v2').removeAttribute('data-state');
        all('.files i').forEach(i => i.removeAttribute('data-fix'));
        all('.checks li').forEach(li => li.removeAttribute('data-state'));

        /* the three windows drop in, in reading order */
        [['.git', .4], ['.plat', .85], ['.site', 1.3]].forEach(([w, t]) =>
          tl.to(one(w), { autoAlpha:1, y:0, scale:1, duration:.7, ease:'back.out(1.7)' }, t));
        const goes = all('.go');
        const arrows = (n, t) => tl.to(goes[n].children, { autoAlpha:1, duration:.22, stagger:.12 }, t);
        const press = t => tl.to(one('.codebtn'), { scale:.86, duration:.12, repeat:1, yoyo:true }, t)
          .set(one('.codebtn'), { attr:{ 'data-on':'' } }, t + .12);
        /* the clone URL travels to the platform */
        const send = t => {
          tl.fromTo(one('.packet'), { autoAlpha:0, scale:.6, x:() => mid('.url').x, y:() => mid('.url').y },
              { autoAlpha:1, scale:1.1, duration:.25, immediateRender:false }, t)
            .to(one('.packet'), { x:() => mid('.c-clone').x, duration:1.15, ease:'power1.inOut' }, t + .25)
            .to(one('.packet'), { y:() => mid('.c-clone').y - box('.plat').h * .17, duration:.55, ease:'power2.out' }, t + .25)
            .to(one('.packet'), { y:() => mid('.c-clone').y, duration:.6, ease:'power2.in' }, t + .8)
            .to(one('.packet'), { autoAlpha:0, scale:.3, duration:.25 }, t + 1.4);
          arrows(0, t + .4);
        };

        /* Code button, clone URL, first deployment */
        press(2.9);
        tl.to(one('.url'), { autoAlpha:1, y:0, duration:.35 }, 3.15)
          .to(one('.url .mask'), { scaleX:1, duration:.45 }, 3.35)
          .to(one('.url .copy'), { scale:1, duration:.4, ease:'back.out(3)' }, 3.65);
        send(4.1);

        /* a step: spinner turns, then the mark appears */
        const spin = (c, t, d, turns) => {
          const s = one(`.c-${c} .spin`);
          tl.set(one(`.c-${c}`), { attr:{ 'data-state':'busy' } }, t)
            .to(one(`.c-${c}`), { opacity:1, duration:.2 }, t)
            .set(s, { opacity:1 }, t)
            .to(s, { rotation:'+=' + 360 * turns, duration:d, ease:'none' }, t)
            .set(s, { opacity:0 }, t + d);
        };
        const done = (c, t) => {
          tl.set(one(`.c-${c}`), { attr:{ 'data-state':'ok' } }, t)
            .to(one(`.c-${c} .ok`), { autoAlpha:1, scale:1, duration:.4, ease:'back.out(3)' }, t);
        };
        /* a new version loads next to the live one */
        const load = (v, t, d) => tl.to(one(v), { opacity:.85, duration:.3 }, t)
          .to(one(v + ' .load'), { scaleX:.75, duration:d, ease:'none' }, t)
          .to(all(v + ' .page i'), { scaleX:1, duration:.4, stagger:d / 5 }, t + d * .3);

        spin('clone', 5.6, .8, 2); done('clone', 6.4);
        load('.v2', 6.4, 1.8);
        spin('build', 6.6, 1.3, 3); done('build', 7.9);

        /* the check says no: version 2 fails, version 1 stays live */
        spin('check', 8.1, .8, 2);
        tl.set(one('.c-check'), { attr:{ 'data-state':'no' } }, 8.9)
          .to(one('.c-check .no'), { autoAlpha:1, scale:1, duration:.25, ease:'back.out(3)' }, 8.9)
          .set(one('.v2'), { attr:{ 'data-state':'failed' } }, 9)
          .to(one('.v2 .load'), { autoAlpha:0, duration:.3 }, 9)
          .to(all('.v2 .page i'), { opacity:.25, duration:.3 }, 9)
          .to(one('.failed'), { autoAlpha:1, scale:1, duration:.35, ease:'back.out(3)' }, 9.05)
          .to(one('.mark'), { scale:1.07, duration:.25, repeat:1, yoyo:true }, 9.35);

        /* a fix in Git, and a new deployment: the platform starts from a clean list */
        tl.set(one('.files i:nth-child(2)'), { attr:{ 'data-fix':'' } }, 11)
          .to(one('.v2'), { opacity:.75, duration:.4 }, 11)
          .to(all('.checks .ok, .checks .no'), { autoAlpha:0, scale:.3, duration:.25 }, 11)
          .to(all('.checks li'), { opacity:.45, duration:.25 }, 11)
          .set(all('.checks li'), { attr:{ 'data-state':'' } }, 11.1)
          .to(goes[0].children, { autoAlpha:.15, duration:.25 }, 11);
        press(11.4);
        send(11.6);

        spin('clone', 13.05, .55, 1); done('clone', 13.6);
        load('.v3', 13.6, 1.2);
        spin('build', 13.75, .9, 2); done('build', 14.65);
        spin('check', 14.85, .65, 2); done('check', 15.5);
        tl.to(one('.v3 .load'), { scaleX:1, duration:.3 }, 15.2)
          .to(one('.v3'), { opacity:1, duration:.4 }, 15.5)
          .to(one('.v3 .load'), { autoAlpha:0, duration:.3 }, 15.6);
        arrows(1, 15.55);

        /* live moves to version 3, past the failed one; the address stays and lights up once */
        tl.to(one('.mark'), { xPercent:200, duration:.9, ease:'back.inOut(1.2)' }, 15.85)
          .to(one('.v1'), { opacity:.4, duration:.5 }, 16.2)
          .set(one('.addr'), { attr:{ 'data-lit':'' } }, 16.75)
          .to(one('.addr'), { scale:1.06, duration:.3, repeat:1, yoyo:true }, 16.75)
          .set(one('.addr'), { attr:{ 'data-lit':'off' } }, 17.55);
        return tl;
      }
    }
  };
};

/* ═════════════ Presentation engine (same controls as the previous coaching deck, plus A = animations on/off) ═════════════ */
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
let anim = true;
const still = () => RM || !anim;

/* ───────────── Text splitting ───────────── */
function splitWords(el){
  const t = el.textContent.trim(); el.textContent = ''; el.setAttribute('aria-label', t);
  return t.split(/\s+/).map((w, i, arr) => {
    const m = document.createElement('span'); m.className = 'wm'; m.setAttribute('aria-hidden','true');
    const s = document.createElement('span'); s.className = 'w'; s.textContent = w;
    m.appendChild(s); el.appendChild(m); if (i < arr.length - 1) el.appendChild(document.createTextNode(' '));
    return s;
  });
}
const scenes = $$('.scene');
const N = scenes.length;
const H = {};
scenes.forEach(sc => { H[sc.id] = splitWords($('.h', sc)); });

/* ───────────── Helpers for the slide builders ───────────── */
let loops = [];
const addLoop = l => loops.push(l);
const killLoops = () => { loops.forEach(t => t.kill()); loops = []; };
const E_OUT = 'power3.out', ST = 0.06;
const newTL = () => gsap.timeline({ defaults:{ ease:E_OUT } });
const heading = (tl, id) => { gsap.set(H[id], { yPercent:118, rotation:6 }); tl.to(H[id], { yPercent:0, rotation:0, duration:1, stagger:ST }, 0); };
const setPipe = steps => $$('#pipe span').forEach(s => s.classList.toggle('on', steps.includes(s.dataset.step)));
const mascot = createMascot(still);
const SCENES = createScenes({ $, $$, newTL, heading, setPipe, addLoop, still, mascot });

/* ───────────── Engine ───────────── */
let cur = -1, playing = true, auto = false, tlIn = null, holdCall = null;
$('#c-tot').textContent = String(N).padStart(2, '0');
gsap.set('#bar', { scaleX:0 });

function setLabel(txt){
  const el = $('#section-label');
  gsap.killTweensOf(el);
  if (still() || cur < 0) { el.textContent = txt; gsap.set(el, { autoAlpha:1 }); return; }
  gsap.to(el, { autoAlpha:0, duration:.25, onComplete(){ el.textContent = txt; gsap.to(el, { autoAlpha:1, duration:.4 }); } });
}
function setPlaying(p){
  playing = p; document.body.classList.toggle('paused', !p);
  gsap.globalTimeline.paused(!p);
  $('#b-play').setAttribute('aria-label', p ? 'Pause (Space)' : 'Play (Space)');
}
function scheduleHold(){
  if (holdCall) { holdCall.kill(); holdCall = null; }
  if (auto && cur < N - 1) holdCall = gsap.delayedCall(SCENES[scenes[cur].id].hold, () => goTo(cur + 1));
}
/* two slanted bands sweep over the screen while the slide changes */
function wipe(d){
  gsap.fromTo('#wipe i',
    { visibility:'visible', skewX:-14, x:i => d > 0 ? -window.innerWidth * (1.1 + i * .1) : window.innerWidth * (1.3 + i * .1) },
    { x:i => d > 0 ? window.innerWidth * (1.3 + i * .1) : -window.innerWidth * (1.1 + i * .1), duration:.95, ease:'power3.inOut', stagger:.07, overwrite:true,
      onComplete(){ gsap.set(this.targets(), { visibility:'hidden' }); } });
}

function goTo(n){
  if (n < 0 || n >= N || n === cur) return;
  if (holdCall) { holdCall.kill(); holdCall = null; }
  if (tlIn) tlIn.kill();
  killLoops();
  if (!playing) setPlaying(true);
  const prev = cur, d = n > prev ? 1 : -1, sc = scenes[n], moving = !still() && prev >= 0;
  cur = n;
  const dur = still() ? .01 : .5;
  if (moving) wipe(d);
  scenes.forEach((o, i) => {
    if (i === n || i === prev) return;
    gsap.killTweensOf(o); gsap.set(o, { autoAlpha:0 });
  });
  if (prev >= 0) gsap.to(scenes[prev], { autoAlpha:0, scale:moving ? .9 : 1, duration:moving ? .45 : dur, ease:'power2.in', overwrite:true });
  gsap.fromTo(sc, { autoAlpha:0, scale:moving ? 1.08 : 1 }, { autoAlpha:1, scale:1, duration:dur, ease:'power2.out', delay:moving ? .45 : 0, overwrite:true });
  document.body.classList.toggle('on-dark', sc.classList.contains('dark'));
  setLabel(sc.dataset.label);
  setPipe(sc.dataset.pipe.split(' ').filter(Boolean));
  $('#c-cur').textContent = String(n + 1).padStart(2, '0');
  gsap.to('#bar', { scaleX:(n + 1) / N, duration:still() ? .01 : .9, ease:'expo.inOut', overwrite:true });
  tlIn = SCENES[sc.id].build();
  mascot.enter(sc.id, tlIn);
  if (still()) { tlIn.progress(1); mascot.rest(sc.id); } else tlIn.delay(prev < 0 ? .3 : .55);
  tlIn.eventCallback('onComplete', scheduleHold);
  if (still()) scheduleHold();
}
const next = () => goTo(cur + 1), prevScene = () => goTo(cur - 1);
/* plays the animation of the current slide once more, without a slide change */
function replay(){
  if (cur < 0) return;
  if (holdCall) { holdCall.kill(); holdCall = null; }
  if (tlIn) tlIn.kill();
  killLoops();
  if (!playing) setPlaying(true);
  const sc = scenes[cur];
  setPipe(sc.dataset.pipe.split(' ').filter(Boolean));
  tlIn = SCENES[sc.id].build();
  mascot.enter(sc.id, tlIn);
  if (still()) { tlIn.progress(1); mascot.rest(sc.id); }
  tlIn.eventCallback('onComplete', scheduleHold);
  if (still()) scheduleHold();
}
function toggleAuto(){
  auto = !auto;
  document.body.classList.toggle('cinema', auto);
  $('#b-auto').setAttribute('aria-pressed', auto);
  if (auto) { if (tlIn && tlIn.progress() === 1) scheduleHold(); }
  else if (holdCall) { holdCall.kill(); holdCall = null; }
}
function toggleAnim(){
  anim = !anim;
  if (!anim && tlIn) {
    tlIn.progress(1); killLoops();
    const rest = SCENES[scenes[cur].id].rest;
    if (rest) rest();
    mascot.rest(scenes[cur].id);
    setPipe(scenes[cur].dataset.pipe.split(' ').filter(Boolean));
  }
}

/* controls */
$('#b-next').addEventListener('click', next);
$('#b-prev').addEventListener('click', prevScene);
$('#b-play').addEventListener('click', () => setPlaying(!playing));
$('#b-auto').addEventListener('click', toggleAuto);
$('#b-replay').addEventListener('click', replay);
addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  switch (e.key) {
    case 'ArrowRight': case 'PageDown': e.preventDefault(); next(); break;
    case 'ArrowLeft':  case 'PageUp':   e.preventDefault(); prevScene(); break;
    case ' ':          e.preventDefault(); setPlaying(!playing); break;
    case 'Home':       goTo(0); break;
    case 'End':        goTo(N - 1); break;
    case 'c': case 'C': toggleAuto(); break;
    case 'a': case 'A': toggleAnim(); break;
    case 'r': case 'R': replay(); break;
  }
});
addEventListener('keyup', e => { if (e.key === ' ') e.preventDefault(); });
let uiTimer;
addEventListener('mousemove', () => {
  document.body.classList.add('show-ui'); clearTimeout(uiTimer);
  uiTimer = setTimeout(() => document.body.classList.remove('show-ui'), 2500);
});

window.Deck = { get cur(){ return cur; }, goTo, scenes, N };

/* start once fonts are ready (so split text measures correctly) */
(document.fonts && document.fonts.ready ? Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1500))]) : Promise.resolve())
  .then(() => goTo(0));
})();
