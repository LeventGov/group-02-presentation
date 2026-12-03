/* BMW i4 M50, flat side view facing right, 480 x 146 units. Own drawing. */
const I4_SIDE = (() => {
  /* drawn in 2000-wide reference coordinates, mapped into 480 x 146 */
  const L = '#dbeee5', PAINT = '#648f7a', LOW = '#4a6d5d', HI = '#b4d6c6', INK = '#0b1512', GLASS = '#14242b', GLINT = '#2c4a56', BLK = '#0d1214';
  const SPOKE = '<path d="M-7-17L-17-82L-8-84L0-40L8-84L17-82L7-17Z" fill="#e8eef0" stroke="#0d1214" stroke-width="3" stroke-linejoin="round"/>';
  const wheel = x => `<g transform="translate(${x} 882)"><circle r="119" fill="${BLK}"/><circle r="94" fill="#20282b" stroke="#c3ced2" stroke-width="6"/>
    <path d="M22-62A66 66 0 0 1 66-6" fill="none" stroke="#d2382d" stroke-width="20"/>
    <g class="rim">${[0, 72, 144, 216, 288].map(a => `<g transform="rotate(${a})">${SPOKE}</g>`).join('')}<circle r="24" fill="${BLK}"/><circle r="12" fill="#1d9bf0" stroke="#e8eef0" stroke-width="5"/></g></g>`;
  return () => `<g transform="scale(.303) translate(-205 -523)">
    <path d="M247 634C246 624 252 618 262 617C290 622 320 620 340 612C420 583 505 552 590 530C680 507 770 499 872 499C960 499 1040 509 1095 528C1170 562 1240 605 1296 645C1420 650 1520 660 1600 678C1680 698 1745 725 1778 752C1788 775 1786 810 1783 846C1790 880 1788 900 1786 912C1760 928 1730 933 1708 935L1640 945C1648 800 1590 748 1535 748C1465 748 1405 810 1412 938L665 938C672 810 612 742 542 742C465 742 402 808 408 915L250 884C235 870 220 855 213 840L214 760C218 735 228 718 250 694L248 668Z" fill="${PAINT}" stroke="${L}" stroke-width="12" stroke-linejoin="round"/>
    <path d="M215 775C300 722 380 735 450 770C560 722 600 720 660 790L690 828L1300 862L1385 850C1420 765 1480 735 1540 735C1600 740 1650 760 1783 846L1786 912C1760 928 1730 933 1708 935L1640 945C1648 800 1590 748 1535 748C1465 748 1405 810 1412 938L665 938C672 810 612 742 542 742C465 742 402 808 408 915L250 884L213 840Z" fill="${LOW}"/>
    <path d="M392 912C392 800 458 728 542 728C628 728 690 800 686 938M1388 938C1384 805 1450 733 1535 733C1620 733 1682 805 1662 944" fill="none" stroke="${INK}" stroke-width="14"/>
    <path d="M490 608C530 574 600 548 672 536C760 522 870 520 960 530C1030 540 1075 552 1110 566C1170 592 1220 625 1252 656L1060 650L520 615C500 615 492 614 490 608Z" fill="${GLASS}" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>
    <path d="M925 566C930 556 940 554 950 556L1050 572C1085 585 1120 605 1148 625L945 618Z" fill="${GLINT}"/>
    <path d="M862 526L900 527L930 642L872 638Z" fill="${INK}"/><path d="M676 540L646 628" stroke="${INK}" stroke-width="9"/>
    <path d="M340 612C420 583 505 552 590 530M1096 532L1290 643" fill="none" stroke="#8fb3a6" stroke-width="6"/>
    <path d="M300 702C600 720 1100 725 1620 748M1300 652C1450 662 1580 690 1700 722" fill="none" stroke="${HI}" stroke-width="8" stroke-linecap="round"/>
    <path d="M600 630C585 650 584 668 592 680C620 730 660 790 694 828M908 640C920 668 927 700 926 730L926 845M1252 655C1290 680 1303 710 1304 740C1308 780 1305 820 1298 862" fill="none" stroke="${INK}" stroke-width="5"/>
    <rect x="470" y="646" width="94" height="42" rx="12" fill="none" stroke="${INK}" stroke-width="4"/>
    <path d="M645 690C648 680 660 682 728 688C732 700 726 708 716 708L656 704C646 702 644 696 645 690ZM956 700C958 692 970 693 1038 698C1042 710 1036 720 1026 719L966 715C956 713 955 706 956 700Z" fill="${INK}"/>
    <path d="M680 897L730 881L1310 893L1296 905L1392 930L672 930Z" fill="${BLK}"/>
    <path d="M1333 826H1370M1316 861H1350" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
    <path d="M1147 604C1165 598 1195 604 1212 612L1213 628L1220 658C1190 660 1160 650 1148 645Z" fill="${INK}"/><path d="M1156 620L1204 626" stroke="${L}" stroke-width="5"/>
    <path d="M249 668C280 658 330 655 372 657C385 662 384 670 372 676L300 702L252 704C246 692 246 678 249 668Z" fill="${INK}"/>
    <path d="M251 674C262 668 268 668 272 670L300 686L338 662L370 664L372 672L305 698L254 697C250 690 249 680 251 674Z" fill="#d2382d"/>
    <path d="M1622 730C1660 722 1720 732 1750 750C1755 762 1752 775 1745 778C1700 770 1650 755 1622 730Z" fill="#e9f6fb" stroke="${INK}" stroke-width="6"/>
    <path d="M1675 738L1690 756L1712 758M1708 742L1722 762L1744 766" fill="none" stroke="#5b8fa6" stroke-width="5"/>
    <path d="M1726 808L1775 818L1768 850L1786 905L1750 918L1712 908ZM214 766L262 762L292 890L246 884L222 855Z" fill="${BLK}"/>
    <path d="M1732 826H1766M1730 848H1762M1726 868H1766M1722 886H1750" stroke="#6f877d" stroke-width="5"/>
    <path d="M636 515C650 507 665 507 685 510" fill="none" stroke="${INK}" stroke-width="11" stroke-linecap="round"/>
    ${wheel(542)}${wheel(1535)}</g>`;
})();
