/* racing suit: a layer on top of the fixed Hakkochi drawing; hakkochi-rig.js is not changed */
const dressUp = (() => {
  const NS = 'http://www.w3.org/2000/svg', INK = '#0f3b3f', RED = '#E0483E', WHITE = '#F8FAFC';
  const frag = s => { const g = document.createElementNS(NS, 'g'); g.innerHTML = s; return g; };
  const checker = x => [0,1,2,3,4,5].map(i => `<rect x="${x + i * 8}" y="${184 + (i % 2) * 8}" width="8" height="8" fill="${INK}"/>`).join('');
  const SUIT = `<g class="c-suit"><path d="M37 150H89V184H37ZM151 150H203V184H151Z" fill="${RED}"/><path d="M37 150H89M151 150H203" stroke="${WHITE}" stroke-width="5"/>
    <rect x="38" y="184" width="50" height="16" fill="${WHITE}"/><rect x="152" y="184" width="50" height="16" fill="${WHITE}"/>${checker(39)}${checker(153)}
    <circle cx="62" cy="116" r="18" fill="${WHITE}" stroke="${INK}" stroke-width="4"/><text x="62" y="123" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="19" font-weight="700" fill="${INK}">02</text>
    <rect x="34" y="62" width="172" height="140" rx="16" fill="none" stroke="${INK}" stroke-width="6"/></g>`;
  const HELMET = `<g class="c-helmet"><path d="M48 70C50 40 80 30 120 30C160 30 190 40 192 70Z" fill="${RED}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M66 47C90 36 150 36 174 47" fill="none" stroke="${WHITE}" stroke-width="6" stroke-linecap="round"/><rect x="62" y="56" width="116" height="15" rx="7" fill="#1E3A4A" stroke="${INK}" stroke-width="4"/><path d="M74 63h26" stroke="#8fd3ee" stroke-width="4" stroke-linecap="round"/></g>`;
  const glove = cx => `<g class="c-glove"><circle cx="${cx}" cy="132" r="12" fill="${RED}" stroke="${INK}" stroke-width="4"/><path d="M${cx - 7} 138h14" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/></g>`;
  return svg => {
    const q = s => svg.querySelector(s);
    q('.r-top').insertBefore(frag(SUIT), q('.r-face'));
    q('.r-top').insertBefore(frag(HELMET), q('path[d="M120 62V40"]'));
    q('.r-swing-l').appendChild(frag(glove(14)));
    q('.r-swing-r').appendChild(frag(glove(226)));
  };
})();
