#!/usr/bin/env node
/* 词义插画（120x120，扁平圆润风格，调色板与角色一致）
 * 每个图对应具体词义；抽象词使用颜色/场景符号，不强行配无意义图片。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'art', 'words');
fs.mkdirSync(out, { recursive: true });

const INK = '#36443D', CREAM = '#FFF8EB', PAPER = '#FFFDF7', BAMBOO = '#79A978', BAMBOO_D = '#4F7C57',
  BAMBOO_L = '#BFD8B8', ORANGE = '#F2B66A', ORANGE_D = '#D08F3F', BLUE = '#79A8C6', BLUE_D = '#4C7D9B',
  ROSE = '#E2938A', RED = '#D9695C', BROWN = '#A9784F', BROWN_D = '#7A5334', YELLOW = '#F4D06F', PURPLE = '#B9A7C9', PINK = '#F2A7B5', GRAY = '#C9D2C8', BLUE_L = '#BFD8E6';

const K = `stroke="${INK}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"`;
const F = (d, fill, extra = K) => `<path d="${d}" fill="${fill}" ${extra}/>`;
const C = (x, y, r, fill, extra = K) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
const E = (x, y, rx, ry, fill, extra = K) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${extra}/>`;
const R = (x, y, w, h, rx, fill, extra = K) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${extra}/>`;
const L = (d, stroke = INK, w = 3.5) => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

const face = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><circle cx="-12" cy="0" r="4.5" fill="${INK}"/><circle cx="12" cy="0" r="4.5" fill="${INK}"/><path d="M-8,12 Q0,20 8,12" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/><ellipse cx="-22" cy="9" rx="6" ry="4" fill="${ROSE}" opacity=".6"/><ellipse cx="22" cy="9" rx="6" ry="4" fill="${ROSE}" opacity=".6"/></g>`;

const W = {};

/* ---------- 水果与食物 ---------- */
W.apfel = E(60, 68, 34, 32, RED) + L('M60,40 C60,30 64,24 68,20', INK, 4) + F('M64,26 C78,18 90,24 88,36 C78,38 68,34 64,26 Z', BAMBOO) + E(48, 58, 7, 5, '#fff', 'fill="#fff" opacity=".45"') ;
W.banane = F('M26,54 C34,88 78,98 98,68 C84,76 62,76 48,58 C42,50 32,46 26,54 Z', YELLOW) + L('M26,54 L20,46', BROWN_D, 5) + L('M52,60 C62,72 80,76 96,68', ORANGE_D, 3);
W.orange = C(60, 66, 34, ORANGE) + L('M60,33 V26', INK, 4) + F('M62,28 C74,18 88,22 86,34 C76,38 66,36 62,28 Z', BAMBOO) + C(60, 30, 3, ORANGE_D, '');
W.birne = F('M60,24 C72,24 74,38 72,50 C90,58 88,94 60,96 C32,94 30,58 48,50 C46,38 48,24 60,24 Z', '#D7CB7A') + L('M60,24 V16', INK, 4) + F('M62,20 C72,12 84,16 82,26 C72,28 66,26 62,20 Z', BAMBOO);
W.erdbeere = F('M60,100 C32,88 24,58 34,46 C44,34 76,34 86,46 C96,58 88,88 60,100 Z', RED) + F('M40,46 C46,32 74,32 80,46 C74,54 46,54 40,46 Z', BAMBOO) + [[46, 60], [60, 62], [74, 58], [52, 76], [68, 76], [60, 88]].map(([x, y]) => C(x, y, 2.2, YELLOW, '')).join('');
W.traube = [[44, 46], [60, 42], [76, 46], [52, 62], [68, 60], [44, 76], [60, 76], [76, 74], [60, 92]].map(([x, y]) => C(x, y, 11, PURPLE)).join('') + L('M60,34 V22', BROWN_D, 4) + F('M62,26 C76,16 90,22 86,34 C76,38 66,34 62,26 Z', BAMBOO);
W.broetchen = F('M20,70 C18,44 44,30 60,30 C76,30 102,44 100,70 C98,88 78,94 60,92 C42,94 22,88 20,70 Z', '#E8B878') + L('M42,42 L52,58 M60,36 L60,54 M78,42 L68,58', '#C98F5A', 4);
W.brot = F('M14,78 C10,48 34,34 60,34 C86,34 110,48 106,78 C104,96 86,98 60,96 C34,98 16,96 14,78 Z', '#C98F5A') + L('M34,52 L44,64 M54,46 L64,58 M74,50 L84,62', BROWN_D, 4) + E(60, 36, 40, 8, '#E8B878', `fill="#E8B878"`);
W.kuchen = F('M22,74 L60,58 L98,74 L98,86 L22,86 Z', '#F6E3C8') + F('M22,74 L60,58 L98,74 L98,80 L60,66 L22,80 Z', '#D9A5A0') + F('M22,86 L98,86 L98,98 L22,98 Z', '#FBEED8') + C(70, 44, 7, RED) + L('M70,38 V32', BROWN_D, 3) + L('M38,70 L38,84 M60,60 L60,74', INK, 2.5);
W.kaese = F('M18,82 L74,46 L102,58 L44,92 Z', YELLOW) + F('M18,82 L44,92 L44,98 L18,88 Z', '#E2B85A') + F('M44,92 L102,58 L102,66 L44,100 Z', '#E8C36A') + C(50, 74, 6, '#E2B85A', '') + C(70, 68, 4.5, '#E2B85A', '') + C(84, 66, 3.5, '#E2B85A', '');
W.ei = F('M60,18 C86,18 96,56 96,76 C96,94 80,102 60,102 C40,102 24,94 24,76 C24,56 34,18 60,18 Z', PAPER) + C(60, 68, 20, YELLOW, '');
W.fisch = F('M20,62 C38,34 78,34 96,62 C78,88 38,88 20,62 Z', BLUE) + F('M96,62 L112,44 L110,80 Z', BLUE_D) + C(40, 56, 5, PAPER, '') + C(41, 57, 2.6, INK, '') + L('M56,44 C62,56 62,68 56,80', BLUE_D, 3);
W.fleisch = F('M24,62 C22,38 54,26 82,36 C104,44 102,74 84,86 C64,98 28,88 24,62 Z', '#E2938A') + F('M38,62 C38,50 54,44 68,48 C82,52 82,68 70,76 C56,84 38,78 38,62 Z', '#F3B7AC', '') + L('M78,42 L86,28 M86,28 a7,7 0 1 1 8,6', PAPER, 7);
W.reis = F('M20,60 H100 C98,88 82,98 60,98 C38,98 22,88 20,60 Z', PAPER) + F('M26,60 C32,40 88,40 94,60 Z', '#F3EFE2') + [[44, 50], [56, 46], [68, 50], [62, 54]].map(([x, y]) => C(x, y, 3, '#D8CDB4', '')).join('') + L('M32,78 H88', BLUE, 4);
W.nudeln = F('M20,60 H100 C98,88 82,98 60,98 C38,98 22,88 20,60 Z', ORANGE_D) + F('M28,60 C28,48 92,48 92,60 Z', '#F4D06F') + L('M32,56 q8,-8 16,0 t16,0 t16,0 t12,0 M36,48 q8,-8 16,0 t16,0 t12,0', '#C98F5A', 3.5) + L('M36,78 H84', PAPER, 4);
W.suppe = F('M20,60 H100 C98,88 82,98 60,98 C38,98 22,88 20,60 Z', BLUE) + E(60, 60, 38, 9, '#F4D06F') + C(50, 58, 4, BAMBOO) + C(66, 60, 4, ROSE) + L('M46,42 q6,-10 0,-20 M60,44 q6,-10 0,-20 M74,42 q6,-10 0,-20', GRAY, 4);
W.salat = F('M18,62 H102 C98,90 82,98 60,98 C38,98 22,90 18,62 Z', PAPER) + F('M26,62 C30,40 44,32 52,44 C58,28 76,30 76,44 C88,34 96,48 94,62 Z', BAMBOO) + C(42, 52, 7, '#8FBE8B', '') + C(62, 46, 7, BAMBOO_D, '') + C(78, 54, 6, ROSE, '');

/* ---------- 饮料 ---------- */
W.getraenk = F('M34,34 H86 L80,104 H40 Z', BLUE) + E(60, 34, 26, 6, '#E8F4FA') + L('M72,34 L90,12', ORANGE_D, 6) + L('M44,66 H76', PAPER, 5) + C(56, 56, 2.5, PAPER, '') + C(66, 48, 2, PAPER, '');
W.kaffee = F('M22,46 H86 V74 a22,22 0 0 1 -22,22 H44 a22,22 0 0 1 -22,-22 Z', PAPER) + L('M86,52 C108,52 108,84 86,84', INK, 4) + E(54, 46, 32, 8, BROWN_D) + L('M46,32 q6,-8 0,-16 M64,32 q6,-8 0,-16', GRAY, 4) + E(54, 104, 42, 6, BLUE_D);
W.tee = F('M24,52 H84 V78 a22,22 0 0 1 -22,22 H46 a22,22 0 0 1 -22,-22 Z', BAMBOO_L) + L('M84,58 C106,58 106,88 84,88', INK, 4) + E(54, 52, 30, 7, '#D7EBCF') + L('M66,52 L84,30', INK, 3) + R(80, 24, 14, 14, 3, ORANGE) + L('M44,38 q5,-8 0,-14', GRAY, 3.5);
W.milch = F('M32,44 L60,22 L88,44 V102 H32 Z', PAPER) + F('M32,44 L60,22 L88,44 Z', BLUE) + F('M44,64 C46,54 74,54 76,64 C76,78 70,88 60,90 C50,88 44,78 44,64 Z', BLUE, '') + L('M60,22 V44', INK, 3);
W.wasser = F('M60,16 C44,44 28,58 28,76 C28,94 44,104 60,104 C76,104 92,94 92,76 C92,58 76,44 60,16 Z', BLUE) + L('M44,74 C44,84 50,90 58,92', '#E8F4FA', 5);
W.saft = F('M36,38 H84 L74,104 H46 Z', ORANGE) + E(60, 38, 24, 6, '#FFE6A8') + L('M66,38 L86,12', BLUE_D, 5) + C(48, 64, 3, '#FFE6A8', '') + C(60, 78, 3, '#FFE6A8', '');
W.wein = F('M34,20 H86 C86,54 74,66 60,68 C46,66 34,54 34,20 Z', PAPER) + F('M38,38 H82 C80,56 72,64 60,66 C48,64 40,56 38,38 Z', RED) + L('M60,68 V98 M42,102 H78', INK, 4);
W.bier = R(34, 42, 44, 62, 8, YELLOW) + L('M78,54 H94 a8,8 0 0 1 8,8 V84 a8,8 0 0 1 -8,8 H78', INK, 3.5) + F('M32,42 C32,24 46,18 56,24 C62,14 82,18 82,34 V46 H32 Z', PAPER) + L('M48,56 V84 M62,56 V84', ORANGE_D, 3);

/* ---------- 颜色（色块 + 笔触） ---------- */
const swatch = (col, hi) => C(60, 60, 40, col) + L('M36,44 C42,30 56,24 68,26', hi || '#ffffff', 6) + C(42, 74, 4, hi || '#ffffff', 'fill-opacity=".5"');
W.rot = swatch(RED); W.blau = swatch(BLUE); W.gruen = swatch(BAMBOO); W.gelb = swatch(YELLOW); W.schwarz = swatch('#3A4A42', '#8B978F'); W.weiss = swatch(PAPER, '#ffffff') + C(60, 60, 40, 'none', K);

/* ---------- 自然 ---------- */
W.sonne = [[60, 16], [104, 60], [60, 104], [16, 60], [92, 28], [92, 92], [28, 92], [28, 28]].map(([x, y]) => L(`M60,60 L${x},${y}`, ORANGE_D, 5)).join('') + C(60, 60, 28, YELLOW) + face(60, 58, 0.8);
W.blume = L('M60,60 V108', BAMBOO_D, 6) + F('M60,88 C40,88 32,76 30,64 C46,64 58,74 60,88 Z', BAMBOO) + [0, 60, 120, 180, 240, 300].map(a => E(60 + 20 * Math.cos(a * Math.PI / 180), 38 + 20 * Math.sin(a * Math.PI / 180), 15, 15, ROSE)).join('') + C(60, 38, 13, YELLOW);
W.rose = L('M60,66 V108', BAMBOO_D, 6) + F('M60,90 C42,88 34,78 32,68 C48,68 58,76 60,90 Z', BAMBOO) + C(60, 44, 28, RED) + L('M48,44 a12,12 0 1 1 16,10 a8,8 0 1 1 -10,-8', '#F6B3AC', 4);
W.baum = R(54, 72, 12, 34, 4, BROWN_D) + F('M60,12 C34,12 22,36 28,58 C34,78 86,78 92,58 C98,36 86,12 60,12 Z', BAMBOO) + C(46, 40, 14, '#8FBE8B', '') + C(74, 52, 12, BAMBOO_D, '');
W.berg = F('M10,96 L46,34 L64,64 L78,44 L110,96 Z', GRAY) + F('M34,56 L46,34 L60,58 L52,54 L46,62 L40,54 Z', PAPER) + F('M70,56 L78,44 L92,66 L84,62 L78,68 Z', PAPER) + F('M10,96 H110 V102 H10 Z', BAMBOO);
W.see = E(60, 70, 46, 24, BLUE) + E(42, 66, 14, 4, '#E8F4FA', '') + E(76, 78, 10, 3, '#E8F4FA', '') + C(88, 26, 12, YELLOW);
W.nacht = C(60, 60, 46, '#3B4B63', '') + F('M74,26 A34,34 0 1 0 94,76 A28,28 0 1 1 74,26 Z', YELLOW) + C(88, 36, 3, PAPER, '') + C(98, 58, 2, PAPER, '') + C(78, 18, 2, PAPER, '');

/* ---------- 建筑与地点 ---------- */
W.haus = F('M16,62 L60,24 L104,62 L96,62 V102 H24 V62 Z', CREAM) + F('M10,64 L60,20 L110,64 L104,72 L60,34 L16,72 Z', RED) + R(52, 74, 18, 28, 4, BROWN_D) + R(30, 72, 14, 14, 3, BLUE_L, K) + R(76, 72, 14, 14, 3, BLUE_L, K);
W.wohnung = R(26, 20, 68, 82, 6, CREAM) + F('M20,26 L60,10 L100,26 Z', BLUE) + [[38, 34], [60, 34], [82, 34], [38, 54], [60, 54], [82, 54]].map(([x, y]) => R(x - 7, y - 6, 14, 12, 2, BLUE_L, K)).join('') + R(54, 76, 14, 26, 3, BROWN_D);
W.baeckerei = R(20, 46, 80, 56, 8, CREAM) + F('M14,50 L60,26 L106,50 Z', ORANGE) + F('M58,50 H86 V72 H58 Z', '#BFD8E6') + L('M64,60 C58,50 76,44 80,54 C84,64 68,72 62,66 C58,60 68,54 74,60', ORANGE_D, 4) + R(32, 78, 16, 24, 3, BROWN_D);
W.bahnhof = R(14, 50, 92, 52, 8, CREAM) + F('M8,54 L60,26 L112,54 Z', BLUE_D) + C(60, 38, 10, PAPER) + L('M60,38 V32 M60,38 L66,40', INK, 2.5) + R(28, 66, 16, 14, 2, BLUE_L, K) + R(76, 66, 16, 14, 2, BLUE_L, K) + R(52, 70, 16, 32, 3, BROWN_D) + L('M40,102 H80', GRAY, 4);
W.schule = R(16, 48, 88, 54, 6, '#FBEED8') + F('M10,52 L60,24 L110,52 Z', BAMBOO_D) + C(60, 38, 7, YELLOW) + [[32, 66], [52, 66], [72, 66], [88, 70]].map(([x, y]) => R(x - 6, y - 6, 12, 14, 2, BLUE_L, K)).join('') + L('M100,30 V12 L112,17 L100,22', RED, 3.5) + R(52, 78, 16, 24, 3, BROWN_D);
W.apotheke = R(18, 46, 84, 56, 8, PAPER) + F('M12,50 H108 L102,40 H18 Z', RED) + F('M54,56 H66 V68 H78 V80 H66 V92 H54 V80 H42 V68 H54 Z', BAMBOO) + R(30, 78, 14, 24, 3, BROWN_D);
W.supermarkt = R(14, 54, 92, 48, 8, CREAM) + F('M10,54 L18,30 H102 L110,54 Z', ORANGE) + L('M26,42 V54 M42,42 V54 M60,42 V54 M78,42 V54 M94,42 V54', PAPER, 4) + R(28, 68, 42, 24, 3, BLUE_L, K) + C(84, 92, 8, INK) + C(84, 92, 3.5, GRAY, '');
W.park = F('M14,96 C30,84 90,84 106,96 L106,104 H14 Z', BAMBOO) + C(36, 46, 20, BAMBOO) + R(33, 62, 6, 26, 2, BROWN_D) + C(74, 54, 18, '#8FBE8B') + R(71, 68, 6, 22, 2, BROWN_D) + R(52, 82, 30, 6, 2, BROWN_D) + R(54, 82, 5, 14, 1, BROWN_D) + R(75, 82, 5, 14, 1, BROWN_D);
W.stadt = R(14, 56, 22, 46, 4, CREAM) + F('M12,58 L25,42 L38,58 Z', RED) + R(40, 36, 26, 66, 4, '#DDE6EE') + R(70, 48, 24, 54, 4, CREAM) + F('M68,50 L82,34 L96,50 Z', BLUE) + R(98, 62, 16, 40, 4, '#F6E7CC') + [[46, 46], [60, 46], [46, 62], [60, 62], [22, 68], [78, 60], [78, 76]].map(([x, y]) => R(x - 5, y - 5, 10, 10, 2, BLUE_L, K)).join('') + R(48, 86, 12, 16, 2, BROWN_D);
W.strasse = F('M44,104 L8,104 L52,16 L70,16 Z', GRAY) + F('M70,16 L52,16 L44,104 L92,104 Z', '#8B978F') + L('M60,24 V36 M58,50 V64 M56,78 V94', PAPER, 5) + C(28, 40, 8, BAMBOO) + C(92, 44, 8, BAMBOO);
W.hotel = R(24, 20, 72, 84, 6, '#EFE6DA') + F('M18,24 L60,8 L102,24 Z', BROWN_D) + [[38, 36], [60, 36], [82, 36], [38, 54], [60, 54], [82, 54], [38, 72], [82, 72]].map(([x, y]) => R(x - 6, y - 6, 12, 12, 2, BLUE_L, K)).join('') + R(54, 76, 14, 28, 3, BROWN_D) + C(60, 30, 5, YELLOW, '');
W.kueche = R(12, 62, 96, 40, 6, CREAM) + F('M12,62 H108 V52 H12 Z', '#E8D2A8') + R(22, 70, 30, 26, 3, BLUE_L, K) + R(64, 70, 34, 26, 3, GRAY, K) + C(72, 82, 4.5, INK, '') + C(90, 82, 4.5, INK, '') + E(60, 50, 20, 7, ORANGE_D) + L('M46,46 q-6,8 -8,14 M74,46 q6,8 8,14', GRAY, 3.5);
W.wohnzimmer = R(12, 22, 96, 78, 8, CREAM) + R(24, 34, 32, 26, 4, BLUE_L, K) + R(64, 56, 34, 22, 6, BLUE, K) + R(68, 44, 26, 14, 5, '#A7C9DD', K) + C(32, 78, 9, BAMBOO) + L('M32,78 V88', BROWN_D, 3) + R(12, 92, 96, 8, 2, '#E8D2A8');
W.zimmer = R(14, 22, 92, 82, 8, CREAM) + R(28, 34, 34, 28, 4, BLUE_L, K) + R(70, 34, 22, 18, 3, ORANGE, K) + R(24, 72, 50, 22, 6, BLUE, K) + R(74, 76, 22, 18, 4, '#D9B98C', K);
W.balkon = L('M18,34 V78 M102,34 V78 M18,34 H102 M30,34 V78 M42,34 V78 M54,34 V78 M66,34 V78 M78,34 V78 M90,34 V78 M14,78 H106', INK, 4.5) + F('M60,30 C62,18 82,16 86,28 C78,34 68,34 60,30 Z', BAMBOO) + C(56, 26, 7, BAMBOO_D) + R(54, 30, 12, 10, 3, ORANGE_D, K);
W.heizung = R(16, 40, 88, 46, 10, PAPER) + L('M34,40 V86 M50,40 V86 M66,40 V86 M82,40 V86', GRAY, 5) + L('M28,86 V98 M92,86 V98', INK, 5) + L('M40,28 q6,-8 0,-14 M60,28 q6,-8 0,-14 M80,28 q6,-8 0,-14', ORANGE_D, 3.5);
W.kasse = R(20, 34, 80, 46, 8, GRAY) + R(32, 44, 56, 20, 4, '#3B4B63') + L('M40,54 H64 M72,50 H80 M72,58 H80', BAMBOO_L, 3.5) + R(14, 80, 92, 16, 5, CREAM) + R(84, 26, 12, 14, 3, PAPER) + L('M28,80 V72 H44 V80', INK, 3);
W.einkaufswagen = L('M16,26 H28 L40,76 H92 L102,42 H34', INK, 5) + L('M56,76 V88 M84,76 V88', INK, 4) + C(48, 100, 7, INK) + C(88, 100, 7, INK) + R(46, 44, 48, 24, 4, ORANGE, 'fill="none" stroke="#D08F3F" stroke-width="0"');
W.schluessel = C(34, 44, 20, YELLOW) + C(34, 44, 8, CREAM, '') + L('M48,58 L100,100', ORANGE_D, 9) + L('M82,86 V70 M94,96 V82', ORANGE_D, 8);
W.brille = L('M18,52 V46 a14,14 0 0 1 28,0 V52', INK, 4) + C(34, 64, 20, BLUE_L, 'fill-opacity=".55" stroke="#36443D" stroke-width="5"') + C(86, 64, 20, BLUE_L, 'fill-opacity=".55" stroke="#36443D" stroke-width="5"') + L('M54,62 Q60,54 66,62 M14,60 L4,54 M106,60 L116,54', INK, 4.5);
W.stift = R(24, 78, 72, 16, 4, YELLOW, K) + F('M26,78 L14,86 L26,94 Z', '#F3D9B0') + F('M18,83 L14,86 L18,89 Z', INK, '') + R(82, 78, 14, 16, 3, ROSE) + L('M38,86 H72', ORANGE_D, 3);
W.buch = F('M20,28 H54 C60,28 60,34 60,36 C60,34 60,28 66,28 H100 V92 H66 C60,92 60,98 60,100 C60,98 60,92 54,92 H20 Z', PAPER) + F('M20,28 V92 H54 C60,92 60,100 60,100 V36 C60,32 58,28 54,28 Z', BLUE) + F('M100,28 V92 H66 C60,92 60,100 60,100 V36 C60,32 62,28 66,28 Z', BLUE_D) + L('M30,44 H50 M30,56 H50 M72,44 H92 M72,56 H92', PAPER, 3.5);
W.tasche = F('M24,46 H96 L104,102 H16 Z', ORANGE) + L('M40,48 C40,26 80,26 80,48', INK, 5) + R(50, 62, 20, 14, 4, ORANGE_D, K);
W.flasche = F('M46,16 H74 V34 C84,42 86,54 86,70 V102 H34 V70 C34,54 36,42 46,34 Z', BAMBOO_L) + R(42, 10, 36, 10, 4, BAMBOO_D) + R(38, 64, 44, 26, 4, PAPER, 'fill="#FFFDF7" stroke="#36443D" stroke-width="0" opacity=".7"') + L('M50,70 H70 M50,80 H64', BAMBOO_D, 3);
W.teppich = E(60, 62, 50, 28, ORANGE) + E(60, 62, 38, 20, '#F6D2A6', '') + E(60, 62, 24, 12, ROSE, '') + L('M14,62 H106', ORANGE_D, 2.5);
W.fenster = R(16, 16, 88, 88, 8, PAPER) + R(26, 26, 30, 30, 4, BLUE_L, K) + R(64, 26, 30, 30, 4, BLUE_L, K) + R(26, 64, 30, 30, 4, BLUE_L, K) + R(64, 64, 30, 30, 4, BLUE_L, K) + L('M16,36 C10,60 12,84 18,100 M104,36 C110,60 108,84 102,100', ROSE, 6);
W.tuer = R(34, 10, 52, 100, 8, '#D9B98C') + R(42, 20, 36, 36, 4, '#E8D2A8', K) + R(42, 64, 36, 36, 4, '#E8D2A8', K) + C(76, 62, 4.5, ORANGE_D);
W.bett = F('M14,58 H106 V86 H14 Z', BLUE) + F('M14,46 H34 V62 H14 Z', '#6E9DBB') + R(40, 44, 66, 22, 10, PAPER) + F('M46,66 H106 V86 H46 Z', BLUE_D) + L('M14,86 V94 M106,86 V94', INK, 5) + R(24, 16, 36, 22, 10, PAPER);
W.tisch = R(10, 50, 100, 12, 5, '#C98F5A') + L('M20,62 V98 M100,62 V98', BROWN_D, 7) + L('M20,78 H100', BROWN_D, 4);
W.stuhl = R(26, 16, 68, 42, 12, '#C98F5A') + R(20, 58, 80, 14, 6, '#D9A56C') + L('M26,72 V104 M94,72 V104', BROWN_D, 7) + L('M26,40 H94', BROWN_D, 3, 'none');
W.sofa = R(14, 56, 92, 44, 14, BLUE) + R(22, 38, 76, 34, 12, '#8FBBD6') + R(8, 52, 22, 42, 10, BLUE_D) + R(90, 52, 22, 42, 10, BLUE_D) + R(26, 96, 10, 12, 3, BROWN_D) + R(84, 96, 10, 12, 3, BROWN_D);
W.schrank = R(20, 14, 80, 92, 8, '#D9B98C') + L('M60,14 V106', INK, 4) + R(28, 24, 26, 72, 4, '#E8D2A8', K) + R(66, 24, 26, 72, 4, '#E8D2A8', K) + C(50, 62, 3.5, BROWN_D) + C(70, 62, 3.5, BROWN_D);
W.regal = R(18, 16, 84, 88, 8, '#D9B98C') + L('M18,44 H102 M18,74 H102', INK, 4) + R(28, 24, 10, 20, 2, ROSE) + R(42, 28, 10, 16, 2, BLUE) + R(56, 22, 10, 22, 2, BAMBOO) + R(30, 54, 28, 20, 4, PAPER) + R(68, 54, 22, 20, 4, ORANGE) + R(30, 82, 34, 14, 4, BLUE) + C(80, 90, 6, YELLOW, '');
W.lampe = E(60, 106, 24, 6, '#8B6B4A') + L('M60,104 V46', INK, 6) + F('M34,46 H86 L76,16 H44 Z', ORANGE) + E(60, 48, 17, 7, '#FFE6A8') + L('M24,56 l-8,6 M96,56 l8,6', YELLOW, 4);

/* ---------- 交通 ---------- */
W.fahrrad = C(28, 78, 20, 'none', `fill="none" stroke="${INK}" stroke-width="4.5"`) + C(92, 78, 20, 'none', `fill="none" stroke="${INK}" stroke-width="4.5"`) + L('M28,78 L48,48 H74 L62,78 M48,48 L44,38 H36 M48,48 L60,78', BLUE_D, 4.5) + C(60, 78, 5, BLUE_D) + L('M74,48 L82,38 H92', INK, 4);
W.auto = F('M12,74 C12,62 20,58 28,56 L40,38 C44,32 52,30 60,30 H76 C86,30 94,38 98,50 L104,60 C110,62 110,70 108,76 V86 H98 V78 H26 V86 H12 Z', RED) + F('M46,40 H66 V54 H38 Z', BLUE_L) + F('M72,40 H86 C92,40 96,46 98,54 H72 Z', BLUE_L) + C(30, 84, 8, INK) + C(30, 84, 3.2, GRAY, '') + C(90, 84, 8, INK) + C(90, 84, 3.2, GRAY, '');
W.bus = R(14, 26, 92, 58, 12, YELLOW) + R(22, 36, 32, 20, 4, BLUE_L, K) + R(62, 36, 32, 20, 4, BLUE_L, K) + R(22, 62, 72, 12, 4, '#E8B84B', K) + C(34, 86, 9, INK) + C(34, 86, 3.5, GRAY, '') + C(86, 86, 9, INK) + C(86, 86, 3.5, GRAY, '') + L('M14,66 H24 M98,66 H108', INK, 3.5);
W.bahn = F('M28,82 L38,34 C40,26 48,22 60,22 C72,22 80,26 82,34 L92,82 Z', PAPER) + F('M36,58 H84 L88,78 H32 Z', BLUE) + R(44, 34, 32, 18, 5, BLUE_L, K) + C(40, 84, 6, ORANGE) + C(80, 84, 6, ORANGE) + L('M26,92 H94 M40,92 L32,104 M80,92 L88,104', INK, 4.5);
W.zug = F('M14,74 H92 C100,74 106,68 108,58 L108,50 C108,44 104,40 98,40 H44 L32,24 H14 Z', '#E8EEF3') + F('M14,74 H108 V84 H14 Z', BLUE_D) + R(46, 46, 30, 16, 4, BLUE_L, K) + R(82, 46, 18, 16, 4, BLUE_L, K) + C(34, 88, 7, INK) + C(82, 88, 7, INK) + L('M64,28 V40', ORANGE_D, 4);

/* ---------- 服饰 ---------- */
W.hemd = F('M36,26 L20,38 L28,58 L38,52 V100 H82 V52 L92,58 L100,38 L84,26 L72,34 H48 Z', PAPER) + F('M48,26 L60,44 L72,26', 'none', `fill="none" stroke="${INK}" stroke-width="3.5"`) + C(60, 64, 2.6, GRAY, '') + C(60, 78, 2.6, GRAY, '');
W.hose = F('M32,22 H88 L94,102 H68 L60,58 L52,102 H26 Z', BLUE_D) + R(34, 18, 52, 10, 4, '#3F6C88') + L('M60,34 V58', '#3F6C88', 3.5);
W.jacke = F('M38,24 L22,38 L28,58 L38,52 V100 H82 V52 L92,58 L98,38 L82,24 L60,34 Z', ORANGE) + L('M60,34 V100', ORANGE_D, 4) + L('M36,62 H48 M72,62 H84', ORANGE_D, 4) + C(60, 48, 2.6, INK, '') + C(60, 62, 2.6, INK, '');
W.schuh = F('M18,54 C24,42 40,42 48,52 L58,62 C74,60 96,64 102,78 V90 H18 Z', RED) + R(16, 88, 88, 8, 4, PAPER) + L('M42,56 L52,66 M50,52 L60,62', PAPER, 3.5);
W.kleid = F('M44,24 L36,42 L46,46 L46,58 L22,100 H98 L74,58 V46 L84,42 L76,24 L68,32 H52 Z', ROSE) + L('M46,64 H74 M44,76 H76', '#C9786E', 3.5) + C(60, 62, 4, YELLOW, '');
W.pullover = F('M34,26 L14,48 L26,64 L38,54 V98 H82 V54 L94,64 L106,48 L86,26 L72,34 H48 Z', BAMBOO) + L('M44,34 Q60,46 76,34', BAMBOO_D, 4) + L('M40,88 H80', BAMBOO_D, 4);

/* ---------- 人物 ---------- */
function person(shirt, skin, hair, opts = {}) {
  const longHair = opts.long ? F('M34,44 C30,16 90,16 86,44 L92,72 C80,64 76,56 74,46 C60,36 48,40 40,50 L36,72 Z', hair) : '';
  const shortHair = opts.long ? '' : F('M34,50 C30,20 90,20 86,50 C80,36 70,32 60,32 C48,32 40,38 34,50 Z', hair);
  return `<ellipse cx="60" cy="110" rx="34" ry="5" fill="${INK}" opacity=".12"/>` + longHair +
    F('M22,108 C22,82 38,72 60,72 C82,72 98,82 98,108 Z', shirt) + C(60, 52, 26, skin) + shortHair + face(60, 52, 0.82);
}
W.mutter = person('#E2938A', '#FBDCC4', '#5B4636', { long: true });
W.vater = person('#5C8FAD', '#F6D3B4', '#3B332C');
W.eltern = `<g transform="translate(-14,4) scale(0.85)">${person('#5C8FAD', '#F6D3B4', '#3B332C')}</g><g transform="translate(34,18) scale(0.72)">${person('#E2938A', '#FBDCC4', '#5B4636', { long: true })}</g>`;
W.bruder = person('#79A978', '#F6D3B4', '#3B332C');
W.schwester = person('#F2B66A', '#FBDCC4', '#5B4636', { long: true });
W.kind = `<g transform="translate(10,16) scale(0.82)">${person('#F4D06F', '#FBDCC4', '#7A5334')}</g>`;
W.lehrer = person('#4F7C57', '#F6D3B4', '#6B5B4E') + R(38, 82, 44, 26, 4, PAPER) + L('M46,90 H74 M46,98 H66', GRAY, 3);
W.nachbar = person('#9B86B5', '#F6D3B4', '#7A5334');
W.nachbarin = person('#79A8C6', '#FBDCC4', '#C98F5A', { long: true });
W.teppich = W.teppich;

/* ---------- 其他 ---------- */
W.ball = C(60, 60, 40, PAPER) + F('M60,60 L60,20 A40,40 0 0 1 94,80 Z', '#3A4A42') + F('M60,60 L60,20 A40,40 0 0 0 26,80 Z', '#3A4A42') + C(60, 60, 10, PAPER) + L('M26,80 L94,80', PAPER, 4);
W.hund = F('M26,46 C24,24 46,16 60,22 C74,16 96,24 94,46 L96,78 C96,96 76,104 60,104 C44,104 24,96 24,78 Z', '#D9A56C') + E(32, 54, 14, 24, BROWN_D, `fill="${BROWN_D}"`) + E(88, 54, 14, 24, BROWN_D, `fill="${BROWN_D}"`) + E(60, 74, 22, 16, PAPER) + C(46, 54, 5, INK) + C(74, 54, 5, INK) + E(60, 70, 8, 6, INK) + L('M60,76 V84 M52,86 Q60,92 68,86', INK, 3);

/* 写出全部文件 */
let n = 0;
for (const [name, body] of Object.entries(W)) {
  const content = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">\n${body}\n</svg>\n`;
  fs.writeFileSync(path.join(out, name + '.svg'), content);
  n += 1;
}
console.log('词义插画已生成:', n, '个 →', path.relative(root, out));
