import Logo from './Logo'

/** Графика первого экрана. */
export default function HeroArt() {
  return (
 <svg className="art" viewBox="0 0 1440 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
   <linearGradient id="a" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0"/><stop offset=".45" stopColor="#fff" stopOpacity=".22"/><stop offset=".7" stopColor="#fff" stopOpacity=".04"/><stop offset="1" stopColor="#fff" stopOpacity=".16"/></linearGradient>
   <linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".1"/><stop offset="1" stopColor="#fff" stopOpacity="0"/></linearGradient>
   <linearGradient id="e" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0"/><stop offset=".4" stopColor="#eee6df" stopOpacity=".75"/><stop offset=".7" stopColor="#eee6df" stopOpacity=".12"/><stop offset="1" stopColor="#eee6df" stopOpacity=".6"/></linearGradient>
   <linearGradient id="v" x1="0" y1="0" x2="0" y2="800" gradientUnits="userSpaceOnUse"><stop offset=".5" stopColor="#e8e0d9" stopOpacity=".55"/><stop offset=".95" stopColor="#e8e0d9" stopOpacity="0"/></linearGradient>
  </defs>
  <path fill="url(#b)" d="M770 0C740 150 690 330 560 500 690 400 800 210 860 0Z"/>
  <path fill="url(#b)" d="M1440 0C1200 40 1060 90 960 210 870 320 780 440 650 500 900 470 1000 330 1100 250 1200 160 1320 120 1440 150Z"/>
  <path fill="url(#a)" d="M440 740C560 620 660 540 800 535 960 530 1020 620 1170 590 1300 560 1360 470 1440 440L1440 240C1330 290 1310 420 1200 500 1080 585 960 520 820 540 680 560 570 610 440 740Z"/>
  <path fill="url(#a)" opacity=".55" d="M880 590C1030 570 1120 470 1190 350 1260 240 1350 190 1440 170L1440 330C1330 350 1270 470 1170 540 1080 605 970 610 880 590Z"/>
  <g fill="none" stroke="url(#e)" strokeWidth="1.2">
   <path d="M440 740C570 610 660 540 800 535 960 530 1020 620 1170 590 1300 560 1360 470 1440 440"/>
   <path d="M520 650C640 540 740 530 850 535 980 540 1080 480 1150 360S1300 220 1440 190"/>
   <path d="M620 520C760 440 840 270 960 190S1240 80 1440 60" opacity=".6"/>
   <path d="M560 500C690 390 790 200 830 0" opacity=".35"/>
  </g>
  <circle cx="985" cy="350" r="222" fill="none" stroke="#e8e0d9" strokeOpacity=".17" strokeDasharray="1045 351" transform="rotate(92 985 350)"/>
  <path d="M1074 0V285M1074 505V780" stroke="url(#v)"/>
  <circle cx="1074" cy="128" r="2" fill="#e8e0d9"/><circle cx="1074" cy="567" r="2" fill="#e8e0d9"/><Logo className="heromark" x="974" y="303" width="200" height="184" color="#e8e0d9" />
 </svg>
  )
}
