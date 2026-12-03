/* slide 6: without a queue the request waits for the whole build; with a queue it gets 202 at once,
   the deployments wait on the belt (a PostgreSQL table) and the printer (the build container) takes the first one */
const Slide6 = (() => {
  const portrait = () => matchMedia('(max-aspect-ratio:1/1)').matches;
  /* layout box inside the slide, without running transforms */
  const box = sel => {
    const sc = document.getElementById('s5');
    let n = sc.querySelector(sel), x = 0, y = 0;
    const w = n.offsetWidth, h = n.offsetHeight;
    while (n && n !== sc) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
    return { x, y, w, h };
  };
  const hk = () => document.querySelector('#s5 .hk');
  /* Hakkochi next to the printer, feet level with the underside of the belt */
  const spot = () => {
    if (portrait()) return { x:0, y:0 };
    const s = box('.spot'), band = box('.band'), el = hk();
    return { x:s.x + s.w / 2 - el.offsetWidth / 2, y:band.y + band.h - el.offsetHeight };
  };
  /* on the free left part of the belt */
  const onBelt = () => {
    if (portrait()) return { x:0, y:0 };
    const q = box('.queue'), band = box('.band'), el = hk();
    return { x:q.x + q.w * .22 - el.offsetWidth / 2, y:band.y - el.offsetHeight * .93 };
  };
  /* the finished page, held above the head */
  const held = () => {
    const p = spot(), el = hk(), s = box('.sheet');
    return { x:p.x + el.offsetWidth / 2 - s.w / 2, y:p.y - s.h + el.offsetHeight * .24 };
  };
  const beside = (fx, fy, place = spot) => () => {
    const p = place(), el = hk();
    return { x:p.x + el.offsetWidth * fx, y:p.y + el.offsetHeight * fy };
  };
  const to = place => ({ x:() => place().x, y:() => place().y });
  /* distance from a parcel to the middle of the printer */
  const into = n => () => {
    const p = box('.k' + n), c = box('.chamber');
    return { x:c.x + c.w / 2 - p.x - p.w / 2, y:c.y + c.h / 2 - p.y - p.h / 2 };
  };
  const step = (a, b) => () => ({ x:box('.k' + a).x - box('.k' + b).x, y:0 });

  return {
    spot, onBelt, portrait,
    scene:({ $, $$, newTL, heading }) => ({
      hold:14,
      build(){
        const tl = newTL(), one = s => $('#s5 ' + s), all = s => [...$$('#s5 ' + s)];
        heading(tl, 's5');
        const user = one('.user'), sheet = one('.sheet'), zz = one('.zz'), puff = one('.puff'), band = one('.band');
        const layers = all('.page i').reverse(), no = one('.way.no'), yes = one('.way.yes');
        user.dataset.sleep = '0';
        gsap.set([no, yes], { autoAlpha:0, x:-30 });
        gsap.set(one('.floor'), { autoAlpha:0, y:24 });
        gsap.set(one('.track i'), { scaleX:0 });
        gsap.set(one('.long'), { autoAlpha:0 });
        gsap.set(all('.go'), { scale:1 });
        gsap.set(one('.short'), { scaleX:0 });
        gsap.set(one('.code'), { autoAlpha:0, scale:.3 });
        gsap.set(all('.parcel'), { autoAlpha:0, x:0, y:-70, scale:1 });
        gsap.set(band, { backgroundPositionX:0 });
        gsap.set(one('.machine'), { scale:1 });
        gsap.set(one('.page'), { autoAlpha:1 });
        gsap.set(layers, { scaleY:0, transformOrigin:'50% 100%' });
        gsap.set(one('.nozzle'), { y:() => one('.chamber').offsetHeight * .72 });
        gsap.set(one('.nozzle i'), { x:0 });
        gsap.set(one('.meter .fill'), { strokeDashoffset:100 });
        gsap.set(one('.note'), { autoAlpha:0, y:14 });
        gsap.set([sheet, zz, puff], { autoAlpha:0 });

        tl.to([no, yes], { autoAlpha:i => (i ? .45 : 1), x:0, duration:.6, stagger:.15 }, .5)
          .to(one('.floor'), { autoAlpha:1, y:0, duration:.6 }, .8);
        const press = (b, s) => tl.to(b, { scale:.86, duration:.12, repeat:1, yoyo:true }, s);

        /* without a queue: the request stays open and the visitor dozes off */
        press(no.querySelector('.go'), 1.5);
        tl.to(one('.track i'), { scaleX:1, duration:3, ease:'none' }, 1.7)
          .to(one('.long'), { autoAlpha:1, duration:.4 }, 2.2)
          .set(user, { attr:{ 'data-sleep':'1' } }, 3.4)
          .fromTo(user, { rotation:0 }, { rotation:22, duration:.8, immediateRender:false }, 3.4);
        if (!portrait()) tl.fromTo(zz, { autoAlpha:0, ...to(beside(.72, .05, onBelt)) },
          { autoAlpha:1, ...to(beside(.95, -.3, onBelt)), duration:1.2, ease:'sine.out', immediateRender:false }, 3.6)
          .to(zz, { autoAlpha:0, duration:.3 }, 4.9);
        tl.to(no, { autoAlpha:.45, duration:.5 }, 4.9);

        /* with a queue: 202 at once */
        tl.to(yes, { autoAlpha:1, duration:.3 }, 5);
        press(yes.querySelector('.go'), 5.3);
        tl.to(one('.short'), { scaleX:1, duration:.2 }, 5.45)
          .to(one('.code'), { autoAlpha:1, scale:1, duration:.4, ease:'back.out(3)' }, 5.6);

        /* three deployments land on the belt */
        ['.k1', '.k2', '.k3'].forEach((k, i) => tl.to(one(k), { autoAlpha:1, y:0, duration:.55, ease:'bounce.out' }, 6.4 + i * .3));
        tl.to(band, { backgroundPositionX:() => band.offsetWidth * .5, duration:2.2, ease:'power1.inOut' }, 7);

        /* the first one goes into the printer and the page grows layer by layer */
        tl.to(one('.k1'), { ...to(into(1)), scale:.5, duration:.7, ease:'power2.inOut' }, 9.3)
          .to(one('.k1'), { autoAlpha:0, duration:.2 }, 9.85)
          .to(one('.meter .fill'), { strokeDashoffset:0, duration:3.2, ease:'none' }, 10.1)
          .to(one('.nozzle i'), { x:() => one('.chamber').offsetWidth * .24, duration:.2 }, 10)
          .to(one('.nozzle i'), { x:() => -one('.chamber').offsetWidth * .24, duration:.4, repeat:7, yoyo:true, ease:'sine.inOut' }, 10.2)
          .to(one('.nozzle i'), { x:0, duration:.2 }, 13.4)
          .to(one('.nozzle'), { y:0, duration:.25 }, 13.4);
        layers.forEach((l, i) => tl.to(l, { scaleY:1, duration:.45 }, 10.2 + i * .6)
          .to(one('.nozzle'), { y:() => one('.chamber').offsetHeight * [.63, .53, .25, .1][i], duration:.3 }, 10.2 + i * .6));

        /* ready: the next one moves up */
        tl.to(one('.machine'), { scale:1.05, duration:.15, repeat:1, yoyo:true }, 13.35)
          .to(one('.k2'), { ...to(step(1, 2)), duration:.6, ease:'power2.inOut' }, 13.6)
          .to(one('.k3'), { ...to(step(2, 3)), duration:.6, ease:'power2.inOut' }, 13.75)
          .to(band, { backgroundPositionX:() => band.offsetWidth * .7, duration:.75, ease:'power2.inOut' }, 13.6);
        if (!portrait()) {
          const from = () => { const c = box('.chamber'), s = box('.sheet'); return { x:c.x + c.w / 2 - s.w / 2, y:c.y + c.h - s.h }; };
          tl.fromTo(sheet, { autoAlpha:0, ...to(from) }, { autoAlpha:1, ...to(from), duration:.01, immediateRender:false }, 13.5)
            .set(one('.page'), { autoAlpha:0 }, 13.51)
            .to(sheet, { x:() => held().x - box('.sheet').w * .35, y:() => held().y - box('.sheet').h * .45, rotation:-8, duration:.55, ease:'power2.out' }, 13.55)
            /* Hakkochi blows on the warm page, then catches it */
            .fromTo(puff, { autoAlpha:0, ...to(beside(.4, .1)) },
              { autoAlpha:1, ...to(beside(.15, -.35)), duration:.3, repeat:1, immediateRender:false }, 14.1)
            .to(puff, { autoAlpha:0, duration:.15 }, 14.7)
            .to(sheet, { ...to(held), rotation:0, duration:.55, ease:'bounce.out' }, 14.8);
        }
        tl.to(one('.note'), { autoAlpha:1, y:0, duration:.6 }, 15.4);
        return tl;
      }
    })
  };
})();
