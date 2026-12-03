/* slide 5: Hakkochi carries the project URL from the new project into the build; the built site knows its address */
const Slide5 = (() => {
  const portrait = () => matchMedia('(max-aspect-ratio:1/1)').matches;
  /* layout box inside the slide, without running transforms */
  const box = sel => {
    const sc = document.getElementById('s4');
    let n = sc.querySelector(sel), x = 0, y = 0;
    const w = n.offsetWidth, h = n.offsetHeight;
    while (n && n !== sc) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
    return { x, y, w, h };
  };
  /* where Hakkochi stands under step n */
  const under = n => () => {
    if (portrait()) return { x:0, y:0 };
    const b = box('.p' + n), hk = document.querySelector('#s4 .hk'), note = box('.note');
    return { x:b.x + b.w / 2 - hk.offsetWidth / 2, y:note.y - hk.offsetHeight - hk.offsetHeight * .12 };
  };
  /* the carried URL, just above the head */
  const carried = n => () => {
    const p = under(n)(), hk = document.querySelector('#s4 .hk'), f = box('.fly');
    return { x:p.x + hk.offsetWidth / 2 - f.w / 2, y:p.y - f.h };
  };
  const at = sel => () => box(sel);
  return {
    under,
    scene:({ $, $$, newTL, heading }) => ({
      hold:14,
      build(){
        const tl = newTL(), one = s => $('#s4 ' + s), all = s => $$('#s4 ' + s);
        heading(tl, 's4');
        const fly = one('.fly'), addr = one('.site .addr');
        const to = place => ({ x:() => place().x, y:() => place().y });
        addr.removeAttribute('data-lit');
        gsap.set(all('.col'), { autoAlpha:0, y:-36 });
        gsap.set(one('.a1'), { autoAlpha:0, clipPath:'inset(0% 100% 0% 0%)' });
        gsap.set(one('.slot .adr'), { autoAlpha:0, scale:.9 });
        gsap.set(one('.build'), { scale:1 });
        gsap.set(one('.bar i'), { scaleX:0 });
        gsap.set(addr, { opacity:0 });
        gsap.set(all('.site .line'), { scaleX:0 });
        gsap.set(all('.uses span'), { autoAlpha:0, scale:.3 });
        gsap.set(one('.note'), { autoAlpha:0, y:14 });
        gsap.set(fly, { autoAlpha:0 });

        all('.col').forEach((s, i) => tl.to(s, { autoAlpha:1, y:0, duration:.7, ease:'back.out(1.7)' }, .5 + i * .35));
        /* the address exists as soon as the project does */
        tl.to(one('.a1'), { autoAlpha:1, duration:.1 }, 2)
          .to(one('.a1'), { clipPath:'inset(0% 0% 0% 0%)', duration:.8, ease:'steps(16)' }, 2);
        /* it is carried to the build container */
        tl.fromTo(fly, { autoAlpha:0, ...to(at('.a1')) }, { autoAlpha:1, ...to(at('.a1')), duration:.2, immediateRender:false }, 3.2);
        if (portrait()) tl.to(fly, { ...to(at('.slot')), duration:1.4, ease:'power2.inOut' }, 4);
        else tl.to(fly, { ...to(carried(1)), duration:.6, ease:'power2.inOut' }, 3.45)
          .to(fly, { ...to(carried(2)), duration:1.3, ease:'sine.inOut' }, 4.2)
          .to(fly, { ...to(at('.slot')), duration:.6, ease:'back.out(1.4)' }, 5.7);
        tl.to(one('.slot .adr'), { autoAlpha:1, scale:1, duration:.15 }, 6.25)
          .to(fly, { autoAlpha:0, duration:.15 }, 6.3)
          .to(one('.build'), { scale:1.04, duration:.2, repeat:1, yoyo:true }, 6.3)
          .to(one('.bar i'), { scaleX:1, duration:2.1, ease:'none' }, 6.7);
        /* the built site uses that address */
        tl.to(all('.site .line'), { scaleX:1, duration:.4, stagger:.25 }, 9)
          .to(addr, { opacity:1, duration:.3 }, 9.8)
          .set(addr, { attr:{ 'data-lit':'' } }, 9.8)
          .to(all('.uses span'), { autoAlpha:1, scale:1, duration:.4, stagger:.3, ease:'back.out(3)' }, 10.3)
          .set(addr, { attr:{ 'data-lit':'off' } }, 11)
          .to(one('.note'), { autoAlpha:1, y:0, duration:.6 }, 11.2);
        return tl;
      }
    })
  };
})();
