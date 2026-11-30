// Hand-Drawn Children's Crayon & Felt-Tip Marker Scene Illustrator (50 Scenes)
// Uses SVG feTurbulence + feDisplacementMap to give every line an authentic childlike hand-drawn wobble.

const INK = "#2F4154";
const SAGE = "#BCD9C8";
const SAGE_L = "#DDEBE3";
const BLUE = "#B9D0DC";
const OCHRE = "#EED5A3";
const TERRA = "#EAB5A3";
const LAV = "#D9D0E8";
const CREAM = "#FAF6EF";

function wrapSvg(body, accent = SAGE_L) {
  return `
    <svg viewBox="0 0 260 140" class="doodle-scene-svg" role="img" aria-label="劇情兒童塗鴉插畫">
      <defs>
        <filter id="crayon-wobble" x="-8%" y="-8%" width="116%" height="116%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.9" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
      <rect x="4" y="4" width="252" height="132" rx="14" fill="${CREAM}" stroke="${INK}" stroke-width="2" stroke-dasharray="6 4" opacity="0.55" />
      <ellipse cx="130" cy="122" rx="95" ry="10" fill="${accent}" opacity="0.65" />
      <g filter="url(#crayon-wobble)" stroke="${INK}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none">
        ${body}
      </g>
    </svg>
  `;
}

// Reusable tiny hand-drawn doodle motifs
const MOTIFS = {
  rollcall: () => wrapSvg(`
    <!-- Blackboard + ringing 08:05 alarm + SOS phone -->
    <rect x="20" y="18" width="96" height="58" rx="6" fill="${SAGE}" />
    <line x1="34" y1="36" x2="95" y2="36" />
    <line x1="34" y1="50" x2="78" y2="50" />
    <circle cx="152" cy="54" r="24" fill="${OCHRE}" />
    <path d="M134 32 Q128 22 140 24 M170 32 Q176 22 164 24" />
    <line x1="152" y1="54" x2="152" y2="40" />
    <line x1="152" y1="54" x2="165" y2="58" />
    <path d="M122 44 Q117 54 122 64 M182 44 Q187 54 182 64" stroke="#C97B63" />
    <rect x="198" y="34" width="40" height="66" rx="8" fill="${BLUE}" />
    <text x="218" y="64" text-anchor="middle" font-size="13" font-weight="900" fill="#8F3D27" stroke="none">SOS!</text>
    <text x="218" y="82" text-anchor="middle" font-size="10" font-weight="800" fill="${INK}" stroke="none">08:05</text>
  `, OCHRE),

  ppt: () => wrapSvg(`
    <!-- Messy wall-of-text laptop vs clean 3-box slide -->
    <rect x="22" y="26" width="98" height="66" rx="7" fill="${TERRA}" />
    <path d="M12 96 L130 96 L122 108 L20 108 Z" fill="${BLUE}" />
    <line x1="32" y1="38" x2="108" y2="38" /><line x1="32" y1="48" x2="108" y2="48" />
    <line x1="32" y1="58" x2="108" y2="58" /><line x1="32" y1="68" x2="108" y2="68" />
    <line x1="32" y1="78" x2="92" y2="78" />
    <path d="M128 60 L152 60 M145 53 L152 60 L145 67" stroke="#3E6B58" stroke-width="3" />
    <rect x="162" y="26" width="80" height="66" rx="7" fill="${SAGE_L}" />
    <rect x="172" y="36" width="60" height="14" rx="3" fill="${SAGE}" />
    <rect x="172" y="57" width="26" height="24" rx="3" fill="${OCHRE}" />
    <rect x="205" y="57" width="27" height="24" rx="3" fill="${BLUE}" />
    <text x="70" y="122" text-anchor="middle" font-size="10" font-weight="800" fill="#8F3D27" stroke="none">滿滿純文字</text>
    <text x="202" y="122" text-anchor="middle" font-size="10" font-weight="800" fill="#34604E" stroke="none">3格架構!</text>
  `, SAGE_L),

  notes: () => wrapSvg(`
    <!-- Open notebook + highlighter + flying copied pages -->
    <rect x="28" y="30" width="96" height="76" rx="6" fill="${OCHRE}" />
    <line x1="76" y1="30" x2="76" y2="106" />
    <line x1="38" y1="48" x2="68" y2="48" /><line x1="38" y1="62" x2="68" y2="62" stroke="#C97B63" stroke-width="5" opacity="0.6" />
    <line x1="84" y1="48" x2="114" y2="48" /><line x1="84" y1="66" x2="110" y2="66" />
    <rect x="158" y="24" width="44" height="54" rx="4" fill="${CREAM}" transform="rotate(8 180 51)" />
    <rect x="184" y="42" width="44" height="54" rx="4" fill="${BLUE}" transform="rotate(-6 206 69)" />
    <path d="M132 54 Q146 38 158 46" stroke-dasharray="4 4" />
    <text x="206" y="74" text-anchor="middle" font-size="11" font-weight="900" fill="${INK}" stroke="none">重點?</text>
  `, OCHRE),

  poster: () => wrapSvg(`
    <!-- Blank easel + paintbrush + urgent IG clock -->
    <line x1="48" y1="112" x2="68" y2="26" /><line x1="114" y1="112" x2="94" y2="26" />
    <rect x="38" y="26" width="84" height="62" rx="6" fill="${CREAM}" />
    <text x="80" y="64" text-anchor="middle" font-size="18" font-weight="900" fill="#C97B63" stroke="none">?! 空白</text>
    <rect x="154" y="28" width="82" height="72" rx="10" fill="${LAV}" />
    <circle cx="195" cy="56" r="16" fill="${OCHRE}" />
    <line x1="195" y1="56" x2="195" y2="46" /><line x1="195" y1="56" x2="205" y2="56" />
    <text x="195" y="90" text-anchor="middle" font-size="10" font-weight="900" fill="#8F3D27" stroke="none">今晚發 IG!</text>
  `, LAV),

  lunch_cry: () => wrapSvg(`
    <!-- Raincloud + teardrops + warm cup + tissue box -->
    <path d="M40 52 Q36 32 58 32 Q72 20 92 32 Q112 32 108 52 Z" fill="${BLUE}" />
    <path d="M56 64 Q52 74 56 78 Q60 74 56 64 Z M76 68 Q72 78 76 82 Q80 78 76 68 Z M94 64 Q90 74 94 78 Q98 74 94 64 Z" fill="${BLUE}" />
    <rect x="148" y="54" width="44" height="44" rx="8" fill="${OCHRE}" />
    <path d="M192 64 Q206 64 206 76 Q206 88 192 88" />
    <path d="M162 42 Q166 32 162 24 M176 42 Q180 32 176 24" stroke="#C97B63" />
    <text x="170" y="114" text-anchor="middle" font-size="10" font-weight="800" fill="${INK}" stroke="none">熱飲＋聊一下</text>
  `, BLUE),

  dinner: () => wrapSvg(`
    <!-- Opposite signposts: Bento Left vs Bubble Tea Right + sweaty footprints -->
    <line x1="130" y1="22" x2="130" y2="112" stroke-width="3.5" />
    <path d="M130 32 L46 32 L34 45 L46 58 L130 58 Z" fill="${OCHRE}" />
    <text x="84" y="49" text-anchor="middle" font-size="11" font-weight="900" fill="${INK}" stroke="none">← 便當店</text>
    <path d="M130 64 L214 64 L226 77 L214 90 L130 90 Z" fill="${SAGE}" />
    <text x="176" y="81" text-anchor="middle" font-size="11" font-weight="900" fill="${INK}" stroke="none">飲料店 →</text>
    <text x="130" y="126" text-anchor="middle" font-size="10" font-weight="800" fill="#8F3D27" stroke="none">兩家反方向繞 15 分鐘...</text>
  `, OCHRE),

  course: () => wrapSvg(`
    <!-- Tangled yarn + crowded course grid -->
    <rect x="24" y="24" width="110" height="82" rx="8" fill="${SAGE_L}" />
    <line x1="24" y1="46" x2="134" y2="46" /><line x1="24" y1="68" x2="134" y2="68" /><line x1="24" y1="88" x2="134" y2="88" />
    <line x1="60" y1="24" x2="60" y2="106" /><line x1="96" y1="24" x2="96" y2="106" />
    <path d="M168 62 C152 34 218 28 206 64 C194 96 154 88 184 52 C210 26 234 74 198 92" stroke="#C97B63" stroke-width="3" />
    <text x="195" y="118" text-anchor="middle" font-size="11" font-weight="900" fill="#8F3D27" stroke="none">選課大當機!</text>
  `, SAGE_L),

  powerbank: () => wrapSvg(`
    <!-- 2% red phone + powerbank + thought bubble with unreturned umbrella -->
    <rect x="26" y="32" width="44" height="74" rx="8" fill="${TERRA}" />
    <rect x="34" y="54" width="28" height="14" rx="2" fill="${CREAM}" />
    <rect x="36" y="56" width="5" height="10" fill="#C97B63" stroke="none" />
    <text x="48" y="88" text-anchor="middle" font-size="11" font-weight="900" fill="#8F3D27" stroke="none">2%</text>
    <rect x="94" y="48" width="46" height="54" rx="7" fill="${SAGE}" />
    <path d="M117 62 L111 76 L119 76 L114 90" stroke="#B5873F" stroke-width="3" />
    <ellipse cx="198" cy="54" rx="44" ry="30" fill="${BLUE}" stroke-dasharray="4 3" />
    <path d="M174 58 Q198 30 222 58 Z" fill="${OCHRE}" />
    <path d="M198 58 L198 72 Q198 78 192 78" />
    <text x="198" y="102" text-anchor="middle" font-size="9.5" font-weight="800" fill="${INK}" stroke="none">上次的傘借了3週...</text>
  `, TERRA),

  groupbuy: () => wrapSvg(`
    <!-- Cookie box + flying money bills -->
    <rect x="26" y="42" width="76" height="62" rx="8" fill="${OCHRE}" />
    <circle cx="52" cy="68" r="9" fill="${TERRA}" /><circle cx="78" cy="78" r="9" fill="${TERRA}" />
    <text x="64" y="34" text-anchor="middle" font-size="11" font-weight="900" fill="${INK}" stroke="none">團購 +1 +1</text>
    <rect x="136" y="28" width="52" height="28" rx="4" fill="${SAGE}" transform="rotate(-12 162 42)" />
    <text x="162" y="47" text-anchor="middle" font-size="12" font-weight="900" fill="${INK}" stroke="none">$$$</text>
    <rect x="176" y="64" width="56" height="28" rx="4" fill="${SAGE}" transform="rotate(10 204 78)" />
    <text x="204" y="83" text-anchor="middle" font-size="11" font-weight="900" fill="#8F3D27" stroke="none">-$3000</text>
    <path d="M112 68 Q130 58 140 66" stroke-dasharray="4 3" />
  `, OCHRE),

  lovechat: () => wrapSvg(`
    <!-- Speech bubbles + heart + big question mark -->
    <rect x="24" y="24" width="94" height="44" rx="14" fill="${LAV}" />
    <text x="71" y="51" text-anchor="middle" font-size="11" font-weight="800" fill="${INK}" stroke="none">「你在幹嘛?」</text>
    <rect x="134" y="62" width="102" height="46" rx="14" fill="${TERRA}" />
    <text x="185" y="90" text-anchor="middle" font-size="11" font-weight="900" fill="#8F3D27" stroke="none">幫我想怎麼回!!</text>
    <path d="M148 34 C148 24 162 24 162 34 C162 24 176 24 176 34 C176 46 162 54 162 54 C162 54 148 46 148 34 Z" fill="${TERRA}" />
    <text x="196" y="46" font-size="22" font-weight="900" fill="${INK}" stroke="none">?</text>
  `, LAV),

  report: () => wrapSvg(`
    <!-- Copy-paste patchwork paper + scissors + red X -->
    <rect x="34" y="20" width="84" height="96" rx="6" fill="${CREAM}" />
    <rect x="44" y="30" width="60" height="22" rx="3" fill="${TERRA}" transform="rotate(-4 74 41)" />
    <rect x="48" y="58" width="62" height="22" rx="3" fill="${BLUE}" transform="rotate(5 79 69)" />
    <rect x="42" y="84" width="58" height="20" rx="3" fill="${OCHRE}" transform="rotate(-3 71 94)" />
    <path d="M144 36 L196 88 M196 36 L144 88" stroke="#C97B63" stroke-width="5" />
    <text x="195" y="114" text-anchor="middle" font-size="11" font-weight="900" fill="#8F3D27" stroke="none">複製貼上拼裝車</text>
  `, TERRA),

  stage: () => wrapSvg(`
    <!-- Podium + spotlight + shaking lines -->
    <path d="M130 12 L78 106 L182 106 Z" fill="${OCHRE}" opacity="0.45" stroke="none" />
    <rect x="98" y="68" width="64" height="44" rx="5" fill="${BLUE}" />
    <line x1="130" y1="68" x2="130" y2="48" />
    <circle cx="130" cy="44" r="7" fill="${INK}" />
    <path d="M68 48 Q62 58 68 68 M192 48 Q198 58 192 68" stroke="#C97B63" stroke-width="3" />
    <text x="130" y="124" text-anchor="middle" font-size="10.5" font-weight="900" fill="#8F3D27" stroke="none">上台發抖中...</text>
  `, OCHRE),

  scooter: () => wrapSvg(`
    <!-- Cute doodle scooter + opposite direction arrows -->
    <circle cx="72" cy="96" r="14" fill="${INK}" /><circle cx="136" cy="96" r="14" fill="${INK}" />
    <path d="M58 92 L82 64 L126 64 L144 92 Z" fill="${SAGE}" />
    <path d="M122 64 L128 42 L140 42" />
    <path d="M168 38 L234 38 L226 30 M234 38 L226 46" stroke="#C97B63" stroke-width="3" />
    <path d="M234 62 L168 62 L176 54 M168 62 L176 70" stroke="#34604E" stroke-width="3" />
    <text x="200" y="92" text-anchor="middle" font-size="10.5" font-weight="900" fill="#8F3D27" stroke="none">完全反方向!</text>
  `, SAGE_L),

  survey: () => wrapSvg(`
    <!-- Megaphone + spamming 99+ group chat bubbles -->
    <path d="M32 66 L76 42 L76 92 L32 76 Z" fill="${OCHRE}" />
    <rect x="44" y="76" width="12" height="22" rx="3" fill="${TERRA}" />
    <rect x="102" y="22" width="66" height="28" rx="10" fill="${BLUE}" />
    <rect x="148" y="54" width="84" height="28" rx="10" fill="${SAGE_L}" />
    <rect x="108" y="88" width="76" height="26" rx="10" fill="${TERRA}" />
    <circle cx="166" cy="24" r="10" fill="#C97B63" stroke="none" />
    <text x="166" y="28" text-anchor="middle" font-size="9" font-weight="900" fill="#FFF" stroke="none">99+</text>
    <text x="190" y="72" text-anchor="middle" font-size="10" font-weight="800" fill="${INK}" stroke="none">求填問卷!!</text>
  `, BLUE),

  english: () => wrapSvg(`
    <!-- Tall stack of English papers + dizzy spiral -->
    <rect x="34" y="34" width="88" height="20" rx="3" fill="${BLUE}" />
    <rect x="38" y="56" width="88" height="20" rx="3" fill="${SAGE_L}" />
    <rect x="32" y="78" width="88" height="20" rx="3" fill="${OCHRE}" />
    <text x="78" y="48" text-anchor="middle" font-size="10" font-weight="900" fill="${INK}" stroke="none">ABSTRACT...</text>
    <text x="82" y="70" text-anchor="middle" font-size="10" font-weight="900" fill="${INK}" stroke="none">METHODOLOGY</text>
    <text x="76" y="92" text-anchor="middle" font-size="10" font-weight="900" fill="${INK}" stroke="none">8 PAGES PDF</text>
    <path d="M188 64 C188 50 206 50 206 64 C206 82 174 82 174 62 C174 38 220 38 220 66" stroke="#C97B63" stroke-width="3" />
    <text x="196" y="114" text-anchor="middle" font-size="10" font-weight="900" fill="#8F3D27" stroke="none">全英文看霧煞煞</text>
  `, BLUE),

  club_takeover: () => wrapSvg(`
    <!-- Whiteboard covered in sticky notes -->
    <rect x="24" y="18" width="212" height="90" rx="8" fill="${CREAM}" />
    <rect x="36" y="28" width="48" height="30" rx="3" fill="${OCHRE}" transform="rotate(-4 60 43)" />
    <rect x="98" y="26" width="54" height="30" rx="3" fill="${TERRA}" transform="rotate(3 125 41)" />
    <rect x="166" y="30" width="54" height="30" rx="3" fill="${SAGE}" transform="rotate(-3 193 45)" />
    <rect x="64" y="66" width="60" height="30" rx="3" fill="${BLUE}" transform="rotate(2 94 81)" />
    <rect x="142" y="66" width="66" height="30" rx="3" fill="${LAV}" transform="rotate(-2 175 81)" />
    <text x="60" y="47" text-anchor="middle" font-size="10" font-weight="900" fill="${INK}" stroke="none">借場地</text>
    <text x="125" y="45" text-anchor="middle" font-size="10" font-weight="900" fill="${INK}" stroke="none">找講師</text>
    <text x="193" y="49" text-anchor="middle" font-size="10" font-weight="900" fill="${INK}" stroke="none">報到表</text>
    <text x="94" y="85" text-anchor="middle" font-size="10" font-weight="900" fill="${INK}" stroke="none">總召全扛?</text>
    <text x="175" y="85" text-anchor="middle" font-size="10" font-weight="900" fill="${INK}" stroke="none">預算核銷</text>
  `, OCHRE),

  cleanup: () => wrapSvg(`
    <!-- Leaning tower of trash + spilled drink + broom -->
    <path d="M56 108 L64 62 L116 62 L124 108 Z" fill="${BLUE}" />
    <path d="M58 62 Q76 34 92 42 Q112 24 122 62 Z" fill="${OCHRE}" />
    <circle cx="72" cy="24" r="3" fill="${INK}" /><circle cx="110" cy="20" r="3" fill="${INK}" />
    <path d="M158 96 L186 78 L198 96 Z" fill="${TERRA}" />
    <ellipse cx="174" cy="108" rx="28" ry="8" fill="${TERRA}" opacity="0.6" stroke="none" />
    <line x1="224" y1="26" x2="210" y2="96" stroke-width="3.5" />
    <path d="M198 96 L222 96 L226 112 L194 112 Z" fill="${OCHRE}" />
  `, OCHRE),

  excel: () => wrapSvg(`
    <!-- Crumpled receipts + smoking laptop showing #REF! -->
    <path d="M26 98 L34 46 L76 46 L82 98 L72 90 L62 98 L52 90 L42 98 Z" fill="${OCHRE}" />
    <line x1="42" y1="62" x2="68" y2="62" /><line x1="42" y1="74" x2="66" y2="74" />
    <rect x="116" y="34" width="114" height="68" rx="7" fill="${TERRA}" />
    <text x="173" y="75" text-anchor="middle" font-size="20" font-weight="900" fill="#8F3D27" stroke="none">#REF!</text>
    <path d="M152 24 Q158 14 152 8 M178 24 Q184 14 178 8" stroke="#8F3D27" />
    <text x="173" y="120" text-anchor="middle" font-size="10" font-weight="800" fill="${INK}" stroke="none">核銷公式全炸裂</text>
  `, TERRA),

  sponsor: () => wrapSvg(`
    <!-- Blank proposal + big drawn pie ("畫大餅") -->
    <rect x="28" y="24" width="84" height="92" rx="6" fill="${CREAM}" />
    <text x="70" y="54" text-anchor="middle" font-size="11" font-weight="900" fill="${INK}" stroke="none">贊助企劃</text>
    <line x1="42" y1="70" x2="98" y2="70" stroke-dasharray="5 4" />
    <line x1="42" y1="86" x2="92" y2="86" stroke-dasharray="5 4" />
    <circle cx="188" cy="66" r="36" fill="${OCHRE}" />
    <path d="M188 66 L188 30 A36 36 0 0 1 224 66 Z" fill="${TERRA}" />
    <text x="188" y="118" text-anchor="middle" font-size="10" font-weight="900" fill="#8F3D27" stroke="none">掛名免費代寫?</text>
  `, OCHRE),

  midnight_call: () => wrapSvg(`
    <!-- Crescent moon + stars + 01:15 clock + vibrating crying phone -->
    <rect x="18" y="16" width="224" height="106" rx="12" fill="#34465A" opacity="0.12" stroke="none" />
    <path d="M46 28 A18 18 0 1 0 66 54 A14 14 0 1 1 46 28 Z" fill="${OCHRE}" />
    <text x="86" y="42" font-size="14" fill="${OCHRE}" stroke="none">★</text>
    <rect x="108" y="32" width="66" height="36" rx="8" fill="${CREAM}" />
    <text x="141" y="56" text-anchor="middle" font-size="15" font-weight="900" fill="#8F3D27" stroke="none">01:15</text>
    <rect x="194" y="34" width="40" height="68" rx="8" fill="${LAV}" />
    <path d="M186 50 Q181 66 186 82 M242 50 Q247 66 242 82" stroke="#C97B63" stroke-width="3" />
    <text x="214" y="72" text-anchor="middle" font-size="16" stroke="none">😭</text>
  `, LAV),

  breakup_walk: () => wrapSvg(`
    <!-- Night market lanterns + cracked heart + open quiz book -->
    <ellipse cx="52" cy="40" rx="16" ry="20" fill="${TERRA}" />
    <ellipse cx="94" cy="40" rx="16" ry="20" fill="${OCHRE}" />
    <path d="M52 20 L94 20" />
    <path d="M62 84 C62 72 78 72 78 84 C78 72 94 72 94 84 C94 98 78 108 78 108 C78 108 62 98 62 84 Z" fill="${TERRA}" />
    <path d="M78 76 L73 88 L82 94 L76 106" stroke="${CREAM}" stroke-width="2.5" />
    <rect x="146" y="36" width="88" height="68" rx="6" fill="${SAGE_L}" />
    <text x="190" y="66" text-anchor="middle" font-size="12" font-weight="900" fill="#8F3D27" stroke="none">明天小考!</text>
    <line x1="160" y1="80" x2="220" y2="80" />
  `, TERRA),

  vent_loop: () => wrapSvg(`
    <!-- 20 voice messages + endless circular arrow -->
    <rect x="24" y="28" width="110" height="24" rx="12" fill="${LAV}" />
    <text x="79" y="44" text-anchor="middle" font-size="10" font-weight="900" fill="${INK}" stroke="none">▶ |||| 60" (x20)</text>
    <rect x="24" y="62" width="110" height="24" rx="12" fill="${TERRA}" />
    <text x="79" y="78" text-anchor="middle" font-size="10" font-weight="900" fill="${INK}" stroke="none">▶ ||||||| 60"</text>
    <path d="M172 44 A26 26 0 1 1 162 82" stroke="#C97B63" stroke-width="3.5" />
    <path d="M168 36 L172 46 L182 42" stroke="#C97B63" stroke-width="3" />
    <text x="192" y="70" text-anchor="middle" font-size="12" font-weight="900" fill="#8F3D27" stroke="none">Day 5</text>
  `, LAV),

  photo_edit: () => wrapSvg(`
    <!-- Camera + stack of 30 photos + moon -->
    <rect x="28" y="44" width="76" height="54" rx="10" fill="${BLUE}" />
    <circle cx="66" cy="71" r="16" fill="${CREAM}" />
    <circle cx="66" cy="71" r="8" fill="${INK}" />
    <rect x="136" y="32" width="54" height="44" rx="4" fill="${OCHRE}" transform="rotate(-8 163 54)" />
    <rect x="156" y="44" width="54" height="44" rx="4" fill="${SAGE_L}" transform="rotate(6 183 66)" />
    <rect x="174" y="56" width="54" height="44" rx="4" fill="${TERRA}" />
    <text x="201" y="82" text-anchor="middle" font-size="13" font-weight="900" fill="#8F3D27" stroke="none">30張!</text>
  `, BLUE),

  lab_wipe: () => wrapSvg(`
    <!-- Lab flask + computer showing 0.00 + lightning -->
    <path d="M56 30 L56 54 L34 98 Q32 106 42 106 L86 106 Q96 106 94 98 L72 54 L72 30 Z" fill="${SAGE}" />
    <rect x="120" y="32" width="112" height="68" rx="8" fill="${TERRA}" />
    <text x="176" y="72" text-anchor="middle" font-size="22" font-weight="900" fill="#8F3D27" stroke="none">0.00!</text>
    <text x="176" y="92" text-anchor="middle" font-size="9.5" font-weight="800" fill="${INK}" stroke="none">數據全部歸零</text>
  `, SAGE),

  karaoke: () => wrapSvg(`
    <!-- KTV microphone + music notes + 5% battery -->
    <circle cx="72" cy="48" r="18" fill="${LAV}" />
    <line x1="72" y1="66" x2="72" y2="106" stroke-width="5" />
    <text x="112" y="46" font-size="22" fill="#C97B63" stroke="none">♪</text>
    <text x="132" y="72" font-size="18" fill="#5B7B8C" stroke="none">♫</text>
    <rect x="164" y="44" width="66" height="34" rx="6" fill="${CREAM}" />
    <rect x="230" y="53" width="7" height="16" rx="2" fill="${INK}" />
    <rect x="170" y="50" width="10" height="22" fill="#C97B63" stroke="none" />
    <text x="197" y="102" text-anchor="middle" font-size="11" font-weight="900" fill="#8F3D27" stroke="none">電量只剩 5%!</text>
  `, LAV),

  parttime_shift: () => wrapSvg(`
    <!-- Work apron/cup vs colleague beach sun -->
    <rect x="28" y="32" width="78" height="76" rx="10" fill="${OCHRE}" />
    <text x="67" y="66" text-anchor="middle" font-size="13" font-weight="900" fill="${INK}" stroke="none">8hr 早班</text>
    <text x="67" y="88" text-anchor="middle" font-size="10" font-weight="800" fill="#8F3D27" stroke="none">第3次代班!</text>
    <circle cx="192" cy="52" r="22" fill="${TERRA}" />
    <path d="M148 96 Q172 84 196 96 Q220 108 240 94" stroke="#5B7B8C" stroke-width="3" />
    <text x="192" y="118" text-anchor="middle" font-size="10" font-weight="800" fill="${INK}" stroke="none">對方衝外縣市玩</text>
  `, OCHRE),

  deficit: () => wrapSvg(`
    <!-- Long bill -$1800 + empty wallet -->
    <rect x="34" y="20" width="84" height="96" rx="5" fill="${CREAM}" />
    <text x="76" y="48" text-anchor="middle" font-size="11" font-weight="900" fill="${INK}" stroke="none">慶功宴帳單</text>
    <text x="76" y="76" text-anchor="middle" font-size="16" font-weight="900" fill="#8F3D27" stroke="none">-$1,800</text>
    <rect x="148" y="46" width="82" height="54" rx="10" fill="${TERRA}" />
    <path d="M148 64 L230 64" />
    <text x="189" y="88" text-anchor="middle" font-size="12" font-weight="900" fill="${INK}" stroke="none">錢包見底</text>
  `, TERRA),

  cram_exam: () => wrapSvg(`
    <!-- 8 stacked textbooks + red exam circle -->
    <rect x="32" y="24" width="90" height="16" rx="3" fill="${BLUE}" />
    <rect x="28" y="42" width="94" height="16" rx="3" fill="${SAGE}" />
    <rect x="34" y="60" width="88" height="16" rx="3" fill="${OCHRE}" />
    <rect x="30" y="78" width="92" height="16" rx="3" fill="${TERRA}" />
    <rect x="26" y="96" width="96" height="16" rx="3" fill="${LAV}" />
    <circle cx="188" cy="64" r="36" fill="${CREAM}" stroke="#C97B63" stroke-width="3.5" />
    <text x="188" y="60" text-anchor="middle" font-size="13" font-weight="900" fill="#8F3D27" stroke="none">明天大考</text>
    <text x="188" y="78" text-anchor="middle" font-size="10" font-weight="800" fill="${INK}" stroke="none">Ch.1 → Ch.8</text>
  `, OCHRE),

  ac_bill: () => wrapSvg(`
    <!-- AC unit blowing heat + $0 card -->
    <rect x="24" y="24" width="120" height="44" rx="8" fill="${BLUE}" />
    <line x1="36" y1="54" x2="132" y2="54" />
    <path d="M48 76 Q54 88 48 98 M84 76 Q90 88 84 98 M118 76 Q124 88 118 98" stroke="#C97B63" stroke-width="3" />
    <rect x="166" y="44" width="68" height="46" rx="8" fill="${OCHRE}" />
    <text x="200" y="72" text-anchor="middle" font-size="16" font-weight="900" fill="#8F3D27" stroke="none">$0</text>
    <text x="200" y="112" text-anchor="middle" font-size="10" font-weight="800" fill="${INK}" stroke="none">冷氣卡歸零</text>
  `, TERRA),

  extreme_avalanche: () => wrapSvg(`
    <!-- Giant rolling snowball packed with laptop, phone, bento! -->
    <path d="M18 116 L242 28" stroke="#C97B63" stroke-width="2" stroke-dasharray="5 5" />
    <circle cx="152" cy="64" r="46" fill="${TERRA}" />
    <circle cx="136" cy="52" r="14" fill="${OCHRE}" />
    <rect x="156" y="42" width="24" height="18" rx="3" fill="${BLUE}" />
    <rect x="132" y="74" width="32" height="16" rx="3" fill="${SAGE}" />
    <text x="64" y="64" text-anchor="middle" font-size="13" font-weight="900" fill="#8F3D27" stroke="none">🔥 依賴雪崩!</text>
    <text x="64" y="84" text-anchor="middle" font-size="10" font-weight="800" fill="${INK}" stroke="none">三份爛攤子砸來</text>
  `, TERRA),

  extreme_ice: () => wrapSvg(`
    <!-- Frozen phone inside giant ice block -->
    <polygon points="44,24 216,20 228,108 32,112" fill="${BLUE}" opacity="0.8" />
    <rect x="104" y="34" width="52" height="66" rx="8" fill="${CREAM}" />
    <text x="130" y="66" text-anchor="middle" font-size="11" font-weight="900" fill="#24495E" stroke="none">已讀...</text>
    <text x="130" y="84" text-anchor="middle" font-size="10" font-weight="800" fill="#5B7B8C" stroke="none">❄️ 結冰</text>
    <path d="M56 44 L82 62 M194 38 L174 64" stroke="#FFF" stroke-width="3" />
  `, BLUE),

  extreme_crash: () => wrapSvg(`
    <!-- Two schedule cars colliding head-on! -->
    <rect x="22" y="54" width="76" height="36" rx="8" fill="${OCHRE}" />
    <circle cx="42" cy="94" r="9" fill="${INK}" /><circle cx="78" cy="94" r="9" fill="${INK}" />
    <text x="60" y="76" text-anchor="middle" font-size="10" font-weight="900" fill="${INK}" stroke="none">期中死線</text>
    <rect x="162" y="54" width="76" height="36" rx="8" fill="${TERRA}" />
    <circle cx="182" cy="94" r="9" fill="${INK}" /><circle cx="218" cy="94" r="9" fill="${INK}" />
    <text x="200" y="76" text-anchor="middle" font-size="10" font-weight="900" fill="${INK}" stroke="none">答應幫忙</text>
    <polygon points="130,18 140,46 164,38 144,60 158,82 130,68 102,82 116,60 96,38 120,46" fill="#E89B54" />
    <text x="130" y="118" text-anchor="middle" font-size="11" font-weight="900" fill="#8F3D27" stroke="none">💥 行程正面撞車!</text>
  `, TERRA),

  extreme_island: () => wrapSvg(`
    <!-- Tiny lonely island in ocean with broken laptop -->
    <path d="M16 98 Q60 86 104 98 Q148 110 192 98 Q224 88 244 98" stroke="#5B7B8C" stroke-width="3" />
    <path d="M72 96 Q130 56 188 96 Z" fill="${OCHRE}" />
    <rect x="108" y="42" width="44" height="30" rx="5" fill="${TERRA}" />
    <text x="130" y="61" text-anchor="middle" font-size="11" font-weight="900" fill="#8F3D27" stroke="none">ERROR</text>
    <text x="130" y="122" text-anchor="middle" font-size="10.5" font-weight="900" fill="#24495E" stroke="none">孤島效應：找不到人求救</text>
  `, BLUE),

  extreme_15calls: () => wrapSvg(`
    <!-- Shaking smartphone with huge red 15! missed calls badge -->
    <rect x="98" y="24" width="64" height="92" rx="12" fill="${LAV}" />
    <path d="M84 44 Q76 70 84 96 M176 44 Q184 70 176 96" stroke="#C97B63" stroke-width="3.5" />
    <circle cx="164" cy="30" r="18" fill="#C97B63" stroke="none" />
    <text x="164" y="36" text-anchor="middle" font-size="14" font-weight="900" fill="#FFF" stroke="none">15!</text>
    <text x="130" y="74" text-anchor="middle" font-size="11" font-weight="900" fill="${INK}" stroke="none">未接來電</text>
  `, TERRA),

  payoff_star: () => wrapSvg(`
    <!-- Celebratory high-five / stars / bubble tea reward -->
    <circle cx="130" cy="64" r="40" fill="${SAGE_L}" />
    <text x="58" y="46" font-size="22" fill="#B5873F" stroke="none">★</text>
    <text x="196" y="46" font-size="22" fill="#34604E" stroke="none">★</text>
    <text x="130" y="72" text-anchor="middle" font-size="28" stroke="none">🙌</text>
    <text x="130" y="122" text-anchor="middle" font-size="11" font-weight="900" fill="#34604E" stroke="none">✨ 正向神隊友回饋!</text>
  `, SAGE),

  cocoa_chat: () => wrapSvg(`
    <!-- Steaming mug of cocoa + crossroads signpost -->
    <rect x="38" y="48" width="54" height="54" rx="10" fill="${OCHRE}" />
    <path d="M92 60 Q108 60 108 75 Q108 90 92 90" />
    <path d="M54 36 Q60 24 54 16 M74 36 Q80 24 74 16" stroke="#C97B63" />
    <path d="M168 104 L168 30 M168 42 L222 42 L214 34 M168 68 L122 68 L130 60" stroke-width="3" />
    <text x="180" y="122" text-anchor="middle" font-size="10.5" font-weight="800" fill="${INK}" stroke="none">下週你要怎麼過?</text>
  `, OCHRE),

  contest: () => wrapSvg(`
    <!-- Trophy + stack of contest briefs -->
    <path d="M46 32 L106 32 L98 70 Q76 88 54 70 Z" fill="${OCHRE}" />
    <line x1="76" y1="80" x2="76" y2="104" stroke-width="4" />
    <rect x="54" y="102" width="44" height="10" rx="3" fill="${INK}" />
    <rect x="142" y="34" width="84" height="68" rx="8" fill="${BLUE}" />
    <text x="184" y="64" text-anchor="middle" font-size="12" font-weight="900" fill="${INK}" stroke="none">全國競賽</text>
    <text x="184" y="84" text-anchor="middle" font-size="10" font-weight="800" fill="#8F3D27" stroke="none">下週交企劃!</text>
  `, OCHRE),

  night_msg: () => wrapSvg(`
    <!-- Quiet night moon + phone with 3 unread dots + tea -->
    <path d="M46 28 A18 18 0 1 0 66 54 A14 14 0 1 1 46 28 Z" fill="${OCHRE}" />
    <rect x="104" y="28" width="54" height="84" rx="10" fill="${BLUE}" />
    <circle cx="156" cy="32" r="11" fill="#C97B63" stroke="none" />
    <text x="156" y="36" text-anchor="middle" font-size="11" font-weight="900" fill="#FFF" stroke="none">3</text>
    <rect x="186" y="62" width="42" height="40" rx="8" fill="${SAGE}" />
    <path d="M228 70 Q240 70 240 80 Q240 90 228 90" />
    <text x="131" y="76" text-anchor="middle" font-size="10" font-weight="800" fill="${INK}" stroke="none">睡前未讀</text>
  `, LAV)
};

// Map every single one of the 50 scene IDs to its exact visual vignette!
const SCENE_TO_MOTIF = {
  s1_azhe_rollcall: "rollcall",
  s1_xiaoyu_ppt: "ppt",
  s1_chenghan_notes: "notes",
  s1_yijun_poster: "poster",
  s1_xiaohan_lunch: "lunch_cry",
  s2_azhe_dinner: "dinner",
  s2_xiaoyu_course: "course",
  s2_chenghan_powerbank: "powerbank",
  s2_yijun_groupbuy: "groupbuy",
  s2_xiaohan_trash: "lovechat",
  s3_chenghan_report: "report",
  s3_xiaoyu_stage: "stage",
  s3_azhe_scooter: "scooter",
  s3_yijun_survey: "survey",
  s3_xiaohan_english: "english",
  s4_yijun_takeover: "club_takeover",
  s4_azhe_cleanup: "cleanup",
  s4_xiaoyu_budget: "excel",
  s4_chenghan_sponsor: "sponsor",
  s4_xiaohan_shift: "parttime_shift",
  s5_xiaohan_midnight: "midnight_call",
  s5_azhe_breakup: "breakup_walk",
  s5_chenghan_resume: "course",
  s5_yijun_vent: "vent_loop",
  s5_xiaoyu_freework: "photo_edit",
  s6_xiaoyu_ppt_backlash: "ppt",
  s6_xiaoyu_ppt_payoff: "payoff_star",
  s6_chenghan_lab: "lab_wipe",
  s6_yijun_ta: "club_takeover",
  s6_azhe_dorm_noise: "karaoke",
  s7_azhe_dinner_backlash: "dinner",
  s7_azhe_dorm_payoff: "payoff_star",
  s7_xiaohan_karaoke: "karaoke",
  s7_chenghan_shift: "parttime_shift",
  s7_yijun_deficit: "deficit",
  s8_chenghan_backlash: "report",
  s8_chenghan_payoff: "payoff_star",
  s8_xiaohan_backlash: "extreme_15calls",
  s8_xiaoyu_startup: "sponsor",
  s8_yijun_conflict: "vent_loop",
  s9_yijun_backlash: "club_takeover",
  s9_yijun_payoff: "payoff_star",
  s9_xiaoyu_cram: "cram_exam",
  s9_azhe_ac: "ac_bill",
  s9_xiaohan_volunteer: "parttime_shift",
  s10_xiaohan_burnout: "extreme_15calls",
  s10_yijun_retro: "payoff_star",
  s10_azhe_cocoa: "cocoa_chat",
  s10_chenghan_contest: "contest",
  s10_xiaoyu_midnight_msg: "night_msg",
  // 8 Extreme Chain Scenes
  x4_pleaser_avalanche: "extreme_avalanche",
  x4_cold_blowback: "extreme_ice",
  x5_pleaser_double_book: "extreme_crash",
  x5_cold_isolation: "extreme_island",
  x6_pleaser_guilt: "extreme_15calls",
  x6_cold_rumor: "extreme_ice",
  x7_pleaser_final_collapse: "extreme_avalanche",
  x7_cold_final_island: "night_msg"
};

const TAG_MOTIF_BUCKETS = {
  money: ["group_buy", "late_report", "cocoa_chat"],
  errand: ["bento_rain", "dorm_errand", "rain_umbrella"],
  skill_help: ["tutor_code", "slide_crisis", "late_report"],
  team_work: ["slide_crisis", "group_buy", "club_poster"],
  emotion: ["night_msg", "cocoa_chat", "rain_umbrella"],
  social_invite: ["club_poster", "cocoa_chat", "bento_rain"],
  payoff_chat: ["cocoa_chat", "tutor_code", "club_poster"],
  crisis: ["extreme_avalanche", "extreme_crash", "extreme_15calls", "extreme_ice"]
};

export function renderSceneDoodle(scene) {
  let key = SCENE_TO_MOTIF[scene.id];
  if (!key) {
    const bucket = (scene.npcExtreme ? TAG_MOTIF_BUCKETS.crisis : TAG_MOTIF_BUCKETS[scene.sceneTag]) || TAG_MOTIF_BUCKETS.payoff_chat;
    let hash = 0;
    const sid = String(scene.id || "");
    for (let i = 0; i < sid.length; i++) hash = (hash * 31 + sid.charCodeAt(i)) >>> 0;
    key = bucket[hash % bucket.length];
  }
  const fn = MOTIFS[key] || MOTIFS.cocoa_chat;
  return fn();
}

export function getMoodBadge(scene, specialEvent) {
  if (specialEvent && specialEvent.kind === "forced_only") return "🚨";
  if (scene.npcExtreme) return "💥";
  if (scene.exclusiveNpcId) return "⭐";
  if (scene.requiresExtreme === "pleaser") return "🔥";
  if (scene.requiresExtreme === "cold") return "❄️";
  if (scene.requiresNpcGrowth) return "✨";
  if (scene.requiresNpcDep) return "💦";
  if (scene.category === "emotion") return "🌙";
  if (scene.category === "teaching") return "❓";
  if (scene.category === "club") return "📢";
  return "💬";
}
