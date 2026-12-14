#!/usr/bin/env node
/* 生成发音教室嘴形/舌位示意图（原创手写 SVG）
 * 输出：art/pron/{open,round,ich,diphthong,final,melody}.svg
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'art', 'pron');
fs.mkdirSync(outDir, { recursive: true });

const INK = '#2E3A34';
const LIP = '#E19188';
const LIP_DARK = '#B85F56';
const MOUTH = '#7E4540';
const TONGUE = '#F2A8A0';
const TONGUE_DARK = '#D67E75';
const TEETH = '#FFFDF7';
const BLUE = '#4C7D9B';
const ORANGE = '#C9883B';
const CREAM = '#F3EADB';

function wrap(inner, title) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 200" width="260" height="200" role="img" aria-label="${title}">
  <rect x="6" y="6" width="248" height="188" rx="34" fill="${CREAM}"/>
  ${inner}
</svg>
`;
}

/* 一个正面嘴形：cx cy 中心，rx ry 口腔大小，lip 嘴唇厚度 */
function mouthFront(cx, cy, rx, ry, opt = {}) {
  const thick = opt.thick || 11;
  const innerRx = Math.max(4, rx - thick * 0.75);
  const innerRy = Math.max(4, ry - thick * 0.75);
  const teeth = opt.teeth === false ? '' :
    `<path d="M${cx - innerRx * 0.72},${cy - innerRy * 0.82} Q${cx},${cy - innerRy * 0.55} ${cx + innerRx * 0.72},${cy - innerRy * 0.82} L${cx + innerRx * 0.66},${cy - innerRy * 0.34} Q${cx},${cy - innerRy * 0.1} ${cx - innerRx * 0.66},${cy - innerRy * 0.34} Z" fill="${TEETH}"/>`;
  const tongue = opt.tongue === 'none' ? '' :
    opt.tongue === 'high'
      ? `<path d="M${cx - innerRx * 0.56},${cy + innerRy * 0.38} Q${cx - innerRx * 0.5},${cy - innerRy * 0.12} ${cx},${cy - innerRy * 0.06} Q${cx + innerRx * 0.5},${cy - innerRy * 0.12} ${cx + innerRx * 0.56},${cy + innerRy * 0.38} Q${cx},${cy + innerRy * 0.62} ${cx - innerRx * 0.56},${cy + innerRy * 0.38} Z" fill="${TONGUE}" stroke="${TONGUE_DARK}" stroke-width="2.4" stroke-linejoin="round"/>`
      : `<path d="M${cx - innerRx * 0.62},${cy + innerRy * 0.62} Q${cx - innerRx * 0.48},${cy + innerRy * 0.02} ${cx},${cy + innerRy * 0.12} Q${cx + innerRx * 0.48},${cy + innerRy * 0.02} ${cx + innerRx * 0.62},${cy + innerRy * 0.62} Q${cx},${cy + innerRy * 0.9} ${cx - innerRx * 0.62},${cy + innerRy * 0.62} Z" fill="${TONGUE}" stroke="${TONGUE_DARK}" stroke-width="2.4" stroke-linejoin="round"/>`;
  return `<g>
    <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${LIP}" stroke="${LIP_DARK}" stroke-width="3"/>
    <ellipse cx="${cx}" cy="${cy}" rx="${innerRx}" ry="${innerRy}" fill="${MOUTH}"/>
    <ellipse cx="${cx}" cy="${cy + innerRy * 0.2}" rx="${innerRx * 0.92}" ry="${innerRy * 0.9}" fill="#6B3935"/>
    ${tongue}
    ${teeth}
    <path d="M${cx - rx * 0.62},${cy + ry * 0.86} Q${cx},${cy + ry * 1.1} ${cx + rx * 0.62},${cy + ry * 0.86}" fill="none" stroke="${LIP_DARK}" stroke-width="3.5" stroke-linecap="round" opacity=".7"/>
  </g>`;
}

function arrow(x1, y1, x2, y2, color, opt = {}) {
  const curve = opt.curve || 0;
  const mx = (x1 + x2) / 2 + curve;
  const my = (y1 + y2) / 2 - Math.abs(curve) * 0.5;
  const ex = x2, ey = y2;
  const w = opt.width || 4.5;
  return `<g fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${opt.opacity || 0.9}">
    <path d="M${x1},${y1} Q${mx},${my} ${x2},${y2}"/>
    <path d="M${x2 - 12},${y2 - 5} L${x2},${y2} L${x2 - 6},${y2 + 11}"/>
  </g>`;
}

function dots(x, y, color, count, dx = 12) {
  let s = '';
  for (let i = 0; i < count; i++) s += `<circle cx="${x + i * dx}" cy="${y}" r="3.2" fill="${color}" opacity="${0.75 - i * 0.12}"/>`;
  return s;
}

const files = {};

/* 1. 长短元音：张开的嘴 + 竖直向外的声流 */
files['open.svg'] = wrap(
  `${mouthFront(130, 104, 72, 50, { tongue: 'low', thick: 13 })}
  ${arrow(96, 30, 96, 68, BLUE, { curve: 4 })}
  ${arrow(164, 30, 164, 68, BLUE, { curve: -4 })}
  ${dots(112, 20, BLUE, 4, 10)}
  ${dots(112, 186, BLUE, 4, 10)}`,
  '张口与气流：长元音示意图'
);

/* 2. 圆唇元音：撮圆的小口 + 向内收拢的箭头 */
files['round.svg'] = wrap(
  `${mouthFront(130, 104, 40, 40, { tongue: 'high', thick: 14, teeth: false })}
  ${arrow(44, 74, 82, 92, BLUE, { curve: -8 })}
  ${arrow(216, 74, 178, 92, BLUE, { curve: 8 })}
  <path d="M36,112 Q56,118 76,112" fill="none" stroke="${LIP_DARK}" stroke-width="4" stroke-linecap="round" opacity=".45"/>
  <path d="M224,112 Q204,118 184,112" fill="none" stroke="${LIP_DARK}" stroke-width="4" stroke-linecap="round" opacity=".45"/>
  ${dots(102, 172, ORANGE, 5, 12)}`,
  '圆唇（ü/ö）嘴形示意图'
);

/* 3. ich-Laut：展唇 + 舌前部抬高 */
files['ich.svg'] = wrap(
  `${mouthFront(130, 108, 74, 34, { tongue: 'high', thick: 12 })}
  ${arrow(96, 46, 132, 86, BLUE, { curve: 10 })}
  <path d="M58,96 L74,90 M202,96 L186,90" stroke="${LIP_DARK}" stroke-width="4" stroke-linecap="round" opacity=".5"/>
  <circle cx="150" cy="76" r="4" fill="${BLUE}" opacity=".85"/>
  <circle cx="164" cy="84" r="3.2" fill="${BLUE}" opacity=".6"/>
  <circle cx="176" cy="93" r="2.6" fill="${BLUE}" opacity=".4"/>`,
  '展唇与舌前部抬高（ich-Laut）示意图'
);

/* 4. 双元音：两个嘴形之间的滑动箭头 */
files['diphthong.svg'] = wrap(
  `${mouthFront(88, 106, 42, 36, { tongue: 'low', thick: 11 })}
  ${mouthFront(178, 106, 24, 30, { tongue: 'high', thick: 10, teeth: false })}
  ${arrow(126, 106, 148, 106, ORANGE, { curve: -12, width: 5 })}
  <path d="M62,164 Q130,186 198,160" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 11" opacity=".4"/>`,
  '双元音：从一个口形滑向另一个口形'
);

/* 5. 词尾清化：口形收住 + 气流被截断 */
files['final.svg'] = wrap(
  `${mouthFront(130, 104, 56, 24, { tongue: 'low', thick: 10 })}
  ${arrow(70, 48, 108, 84, BLUE, { curve: 8 })}
  <rect x="116" y="78" width="18" height="12" rx="4" fill="${LIP_DARK}" opacity=".75" transform="rotate(40 125 84)"/>
  ${arrow(164, 118, 196, 152, BLUE, { curve: -8, opacity: 0.35 })}
  <path d="M182,142 L202,162" stroke="${LIP_DARK}" stroke-width="5" stroke-linecap="round"/>`,
  '词尾清化：气流收住示意图'
);

/* 6. 重音与句调：嘴 + 上扬/下降的旋律曲线 */
files['melody.svg'] = wrap(
  `${mouthFront(78, 116, 38, 30, { tongue: 'low', thick: 10 })}
  <path d="M138,148 C150,96 172,80 206,56" fill="none" stroke="${ORANGE}" stroke-width="6" stroke-linecap="round"/>
  <path d="M206,56 L188,58 M206,56 L199,73" fill="none" stroke="${ORANGE}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M138,58 C152,82 170,104 204,142" fill="none" stroke="${BLUE}" stroke-width="6" stroke-linecap="round" stroke-dasharray="1 13"/>
  <circle cx="206" cy="143" r="5" fill="${BLUE}"/>
  ${dots(144, 170, INK, 4, 11)}`,
  '句调上扬与下降示意图'
);

for (const [name, svg] of Object.entries(files)) {
  fs.writeFileSync(path.join(outDir, name), svg);
}
console.log('发音示意图已生成:', Object.keys(files).join(', '));
