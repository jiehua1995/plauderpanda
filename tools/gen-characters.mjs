#!/usr/bin/env node
/* 原创美术资源生成器（角色、头像、地图、房间、家具、徽章）
 * 全部为手写 SVG 形状组合，颜色来自 DESIGN_SYSTEM 调色板。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const artDir = path.join(root, 'art');
fs.mkdirSync(path.join(artDir, 'words'), { recursive: true });
fs.mkdirSync(path.join(artDir, 'items'), { recursive: true });
fs.mkdirSync(path.join(artDir, 'badge'), { recursive: true });

const INK = '#36443D';
const CREAM = '#FFF8EB';
const PAPER = '#FFFDF7';
const BAMBOO = '#79A978';
const BAMBOO_D = '#4F7C57';
const ORANGE = '#F2B66A';
const ORANGE_D = '#D08F3F';
const BLUE = '#79A8C6';
const BLUE_D = '#4C7D9B';
const ROSE = '#E2938A';
const RED = '#D9695C';
const BROWN = '#A9784F';
const BROWN_D = '#7A5334';
const YELLOW = '#F4D06F';
const PURPLE = '#B9A7C9';

const svg = (w, h, body, extra = '') =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"${extra}>\n${body}\n</svg>\n`;

const write = (rel, content) => {
  const full = path.join(artDir, rel);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content);
};

/* ---------------- 角色 ---------------- */
const MOODS = {
  happy: 'happy', neutral: 'neutral', think: 'think', wow: 'wow', sad: 'sad', proud: 'proud'
};

function eyes(kind, opts = {}) {
  const dark = opts.dark || INK;
  const lx = opts.leftX ?? 96;
  const rx = opts.rightX ?? 144;
  const y = opts.eyeY ?? 92;
  const gap = opts.gap || 15;
  if (kind === 'happy' || kind === 'proud') {
    return `<path d="M${lx - gap},${y + 4} Q${lx},${y - 12} ${lx + gap},${y + 4}" fill="none" stroke="${dark}" stroke-width="6" stroke-linecap="round"/>` +
      `<path d="M${rx - gap},${y + 4} Q${rx},${y - 12} ${rx + gap},${y + 4}" fill="none" stroke="${dark}" stroke-width="6" stroke-linecap="round"/>`;
  }
  if (kind === 'wow') {
    return `<circle cx="${lx}" cy="${y}" r="11" fill="${PAPER}" stroke="${dark}" stroke-width="3"/><circle cx="${lx + 1}" cy="${y + 1}" r="6" fill="${dark}"/>` +
      `<circle cx="${rx}" cy="${y}" r="11" fill="${PAPER}" stroke="${dark}" stroke-width="3"/><circle cx="${rx + 1}" cy="${y + 1}" r="6" fill="${dark}"/>`;
  }
  if (kind === 'think') {
    return `<circle cx="${lx + 4}" cy="${y - 3}" r="7" fill="${dark}"/><circle cx="${rx + 4}" cy="${y - 3}" r="7" fill="${dark}"/>` +
      `<path d="M${lx - 12},${y - 18} Q${lx},${y - 24} ${lx + 12},${y - 20}" fill="none" stroke="${dark}" stroke-width="4" stroke-linecap="round"/>` +
      `<path d="M${rx - 10},${y - 22} Q${rx + 2},${y - 27} ${rx + 14},${y - 18}" fill="none" stroke="${dark}" stroke-width="4" stroke-linecap="round"/>`;
  }
  if (kind === 'sad') {
    return `<circle cx="${lx}" cy="${y + 2}" r="7" fill="${dark}"/><circle cx="${rx}" cy="${y + 2}" r="7" fill="${dark}"/>` +
      `<path d="M${lx - 12},${y - 15} L${lx + 10},${y - 20} M${rx - 10},${y - 20} L${rx + 12},${y - 15}" stroke="${dark}" stroke-width="4" stroke-linecap="round"/>`;
  }
  // neutral
  return `<circle cx="${lx}" cy="${y}" r="7.5" fill="${dark}"/><circle cx="${rx}" cy="${y}" r="7.5" fill="${dark}"/>` +
    `<circle cx="${lx + 2.5}" cy="${y - 3}" r="2.4" fill="#fff" opacity=".8"/><circle cx="${rx + 2.5}" cy="${y - 3}" r="2.4" fill="#fff" opacity=".8"/>`;
}

function blush(y = 110, color = ORANGE) {
  return `<ellipse cx="76" cy="${y}" rx="11" ry="7" fill="${color}" opacity=".55"/><ellipse cx="164" cy="${y}" rx="11" ry="7" fill="${color}" opacity=".55"/>`;
}

function humanBust(cfg) {
  // 通用拟人动物半身（用于工作人员头像）
  const { fur, earType, earColor, shirt, glasses, muzzle, accessory } = cfg;
  let ears = '';
  if (earType === 'round') ears = `<circle cx="83" cy="44" r="18" fill="${earColor}"/><circle cx="157" cy="44" r="18" fill="${earColor}"/>`;
  if (earType === 'rabbit') ears = `<ellipse cx="88" cy="26" rx="11" ry="30" fill="${earColor}"/><ellipse cx="152" cy="26" rx="11" ry="30" fill="${earColor}"/><ellipse cx="88" cy="28" rx="5" ry="20" fill="#F6C9C9"/><ellipse cx="152" cy="28" rx="5" ry="20" fill="#F6C9C9"/>`;
  if (earType === 'cat') ears = `<path d="M72,58 L76,18 L104,42 Z" fill="${earColor}"/><path d="M168,58 L164,18 L136,42 Z" fill="${earColor}"/>`;
  if (earType === 'floppy') ears = `<ellipse cx="64" cy="76" rx="16" ry="26" fill="${earColor}" transform="rotate(18 64 76)"/><ellipse cx="176" cy="76" rx="16" ry="26" fill="${earColor}" transform="rotate(-18 176 76)"/>`;
  return `<ellipse cx="120" cy="236" rx="56" ry="8" fill="${INK}" opacity=".1"/>` +
    ears +
    `<path d="M70,236 C66,196 80,166 120,164 C160,166 174,196 170,236 Z" fill="${shirt}"/>` +
    `<ellipse cx="120" cy="96" rx="60" ry="54" fill="${fur}" stroke="${INK}" stroke-width="3.5"/>` +
    (muzzle ? `<ellipse cx="120" cy="116" rx="30" ry="22" fill="${muzzle}"/>` : '') +
    eyes('neutral', { eyeY: 92 }) +
    blush(112, ROSE) +
    `<ellipse cx="120" cy="110" rx="8" ry="6" fill="${INK}"/>` +
    `<path d="M120,116 C120,124 112,126 108,123 M120,116 C120,124 128,126 132,123" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>` +
    (glasses ? `<circle cx="96" cy="92" r="18" fill="none" stroke="${INK}" stroke-width="3.2"/><circle cx="144" cy="92" r="18" fill="none" stroke="${INK}" stroke-width="3.2"/><path d="M114,92 H126" stroke="${INK}" stroke-width="3.2"/>` : '') +
    (accessory || '');
}

function panda(mood) {
  const m = mood || 'happy';
  let mouth;
  if (m === 'wow') mouth = `<ellipse cx="120" cy="126" rx="10" ry="12" fill="#7A3B36"/><ellipse cx="120" cy="131" rx="5" ry="5" fill="#F08A82"/>`;
  else if (m === 'sad') mouth = `<path d="M106,132 Q120,122 134,132" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
  else if (m === 'think') mouth = `<ellipse cx="120" cy="128" rx="6" ry="6" fill="none" stroke="${INK}" stroke-width="4"/><path d="M122,128 C128,124 134,128 136,132" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`;
  else if (m === 'proud') mouth = `<path d="M100,122 Q120,144 140,122" fill="#7A3B36" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M106,132 Q120,142 134,132" fill="#F08A82"/>`;
  else mouth = `<path d="M102,122 Q120,140 138,122" fill="#7A3B36" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M108,131 Q120,140 132,131" fill="#F08A82"/>`;
  const sparkle = m === 'proud' ? `<path d="M176,44 l4,10 10,4 -10,4 -4,10 -4,-10 -10,-4 10,-4z" fill="${YELLOW}" stroke="${ORANGE_D}" stroke-width="2"/>` : '';
  return `<ellipse cx="120" cy="228" rx="56" ry="8" fill="${INK}" opacity=".12"/>` +
    sparkle +
    // 身体
    `<path d="M80,226 C62,196 68,158 120,154 C172,158 178,196 160,226 Z" fill="#3A4A42"/>` +
    `<ellipse cx="120" cy="194" rx="30" ry="26" fill="${CREAM}"/>` +
    // 手脚
    `<ellipse cx="94" cy="224" rx="21" ry="11" fill="#3A4A42"/><ellipse cx="146" cy="224" rx="21" ry="11" fill="#3A4A42"/>` +
    `<path d="M76,172 C56,178 50,196 60,204" stroke="#3A4A42" stroke-width="17" stroke-linecap="round" fill="none"/>` +
    `<path d="M164,172 C184,178 190,196 180,204" stroke="#3A4A42" stroke-width="17" stroke-linecap="round" fill="none"/>` +
    // 耳朵
    `<circle cx="70" cy="52" r="21" fill="#3A4A42"/><circle cx="170" cy="52" r="21" fill="#3A4A42"/>` +
    `<circle cx="70" cy="52" r="10" fill="#E2938A" opacity=".6"/><circle cx="170" cy="52" r="10" fill="#E2938A" opacity=".6"/>` +
    // 头
    `<ellipse cx="120" cy="98" rx="64" ry="56" fill="${PAPER}" stroke="${INK}" stroke-width="3.5"/>` +
    // 眼斑
    `<ellipse cx="92" cy="94" rx="17" ry="21" fill="#3A4A42" transform="rotate(-10 92 94)"/>` +
    `<ellipse cx="148" cy="94" rx="17" ry="21" fill="#3A4A42" transform="rotate(10 148 94)"/>` +
    (m === 'happy' || m === 'proud'
      ? `<path d="M82,96 Q92,84 102,96" fill="none" stroke="${CREAM}" stroke-width="5" stroke-linecap="round"/><path d="M138,96 Q148,84 158,96" fill="none" stroke="${CREAM}" stroke-width="5" stroke-linecap="round"/>`
      : m === 'wow'
        ? `<circle cx="92" cy="94" r="8" fill="${CREAM}"/><circle cx="93" cy="95" r="4.5" fill="#3A4A42"/><circle cx="148" cy="94" r="8" fill="${CREAM}"/><circle cx="149" cy="95" r="4.5" fill="#3A4A42"/>`
        : m === 'think'
          ? `<circle cx="96" cy="90" r="5.5" fill="${CREAM}"/><circle cx="152" cy="90" r="5.5" fill="${CREAM}"/>`
          : m === 'sad'
            ? `<circle cx="92" cy="97" r="5.5" fill="${CREAM}"/><circle cx="148" cy="97" r="5.5" fill="${CREAM}"/><path d="M78,78 Q92,70 104,78 M136,78 Q148,70 162,78" fill="none" stroke="${CREAM}" stroke-width="4" stroke-linecap="round"/>`
            : `<circle cx="92" cy="94" r="5.5" fill="${CREAM}"/><circle cx="148" cy="94" r="5.5" fill="${CREAM}"/>`) +
    blush(116, ORANGE) +
    `<ellipse cx="120" cy="112" rx="9" ry="6.5" fill="#3A4A42"/>` +
    mouth;
}

function bear(mood) {
  const m = mood || 'happy';
  return `<ellipse cx="120" cy="228" rx="56" ry="8" fill="${INK}" opacity=".12"/>` +
    `<path d="M80,226 C64,196 70,158 120,154 C170,158 176,196 160,226 Z" fill="${BROWN_D}"/>` +
    `<ellipse cx="120" cy="194" rx="30" ry="26" fill="#E8C9A0"/>` +
    `<ellipse cx="94" cy="224" rx="21" ry="11" fill="${BROWN_D}"/><ellipse cx="146" cy="224" rx="21" ry="11" fill="${BROWN_D}"/>` +
    `<path d="M76,172 C56,178 50,196 60,204" stroke="${BROWN_D}" stroke-width="17" stroke-linecap="round" fill="none"/>` +
    `<path d="M164,172 C184,178 190,196 180,204" stroke="${BROWN_D}" stroke-width="17" stroke-linecap="round" fill="none"/>` +
    `<circle cx="72" cy="52" r="21" fill="${BROWN}"/><circle cx="168" cy="52" r="21" fill="${BROWN}"/>` +
    `<circle cx="72" cy="52" r="10" fill="#E8C9A0"/><circle cx="168" cy="52" r="10" fill="#E8C9A0"/>` +
    `<ellipse cx="120" cy="98" rx="64" ry="56" fill="${BROWN}" stroke="${INK}" stroke-width="3.5"/>` +
    `<ellipse cx="120" cy="114" rx="34" ry="26" fill="#F0D8B4"/>` +
    eyes(m === 'neutral' ? 'neutral' : m === 'wow' ? 'wow' : 'happy', { eyeY: 88 }) +
    `<circle cx="92" cy="88" r="17" fill="none" stroke="${INK}" stroke-width="3.2"/><circle cx="148" cy="88" r="17" fill="none" stroke="${INK}" stroke-width="3.2"/><path d="M109,88 H131 M75,86 L64,82 M165,86 L176,82" stroke="${INK}" stroke-width="3.2"/>` +
    blush(114, ROSE) +
    `<ellipse cx="120" cy="108" rx="9" ry="7" fill="${INK}"/>` +
    (m === 'wow' ? `<ellipse cx="120" cy="124" rx="8" ry="9" fill="#7A3B36"/>` : `<path d="M120,115 C120,124 110,127 105,122 M120,115 C120,124 130,127 135,122" fill="none" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/>`);
}

function goose(mood) {
  const m = mood || 'neutral';
  const mouth = m === 'happy' ? `<path d="M104,112 Q120,124 136,112" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>` : '';
  return `<ellipse cx="120" cy="228" rx="54" ry="8" fill="${INK}" opacity=".12"/>` +
    `<path d="M84,226 C70,198 76,162 120,158 C164,162 170,198 156,226 Z" fill="${PAPER}" stroke="${INK}" stroke-width="3.5"/>` +
    `<path d="M96,206 C86,186 100,168 120,166 C140,168 154,186 144,206 C132,214 108,214 96,206 Z" fill="#E9E4D6"/>` +
    `<ellipse cx="96" cy="224" rx="17" ry="9" fill="${ORANGE}" stroke="${ORANGE_D}" stroke-width="2.5"/><ellipse cx="144" cy="224" rx="17" ry="9" fill="${ORANGE}" stroke="${ORANGE_D}" stroke-width="2.5"/>` +
    `<path d="M106,164 C108,140 112,122 114,108" stroke="${INK}" stroke-width="3.5" fill="none"/><path d="M134,164 C132,140 128,122 126,108" stroke="${INK}" stroke-width="3.5" fill="none"/>` +
    `<ellipse cx="120" cy="112" rx="22" ry="26" fill="${PAPER}"/>` +
    `<ellipse cx="120" cy="90" rx="46" ry="42" fill="${PAPER}" stroke="${INK}" stroke-width="3.5"/>` +
    `<path d="M120,100 L154,110 L120,120 Z" fill="${ORANGE}" stroke="${ORANGE_D}" stroke-width="2.5" stroke-linejoin="round"/>` +
    `<path d="M120,110 L150,110" stroke="${ORANGE_D}" stroke-width="2"/>` +
    (m === 'wow' || m === 'happy'
      ? `<circle cx="96" cy="86" r="10" fill="${PAPER}" stroke="${INK}" stroke-width="3"/><circle cx="97" cy="87" r="5.5" fill="${INK}"/><circle cx="144" cy="86" r="10" fill="${PAPER}" stroke="${INK}" stroke-width="3"/><circle cx="145" cy="87" r="5.5" fill="${INK}"/>`
      : `<circle cx="96" cy="86" r="6" fill="${INK}"/><circle cx="144" cy="86" r="6" fill="${INK}"/>`) +
    `<circle cx="96" cy="86" r="17" fill="none" stroke="${INK}" stroke-width="3.2"/><circle cx="144" cy="86" r="17" fill="none" stroke="${INK}" stroke-width="3.2"/><path d="M113,86 H127 M79,84 L68,80 M161,84 L172,80" stroke="${INK}" stroke-width="3.2"/>` +
    blush(102, ROSE) + mouth +
    `<path d="M110,60 Q120,52 130,60" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`;
}

function fox(mood) {
  const m = mood || 'happy';
  return `<ellipse cx="120" cy="228" rx="54" ry="8" fill="${INK}" opacity=".12"/>` +
    // 尾巴
    `<path d="M154,214 C186,206 204,182 198,160 C184,164 170,176 160,192 Z" fill="#E58B4B" stroke="${INK}" stroke-width="3.5"/><path d="M198,160 C190,162 182,168 176,176 C186,176 194,170 198,160 Z" fill="${PAPER}"/>` +
    `<path d="M84,226 C68,198 74,160 120,156 C166,160 172,198 156,226 Z" fill="#E58B4B" stroke="${INK}" stroke-width="3.5"/>` +
    `<ellipse cx="120" cy="194" rx="28" ry="26" fill="${PAPER}"/>` +
    `<ellipse cx="94" cy="224" rx="19" ry="10" fill="#7A4A2A"/><ellipse cx="146" cy="224" rx="19" ry="10" fill="#7A4A2A"/>` +
    `<path d="M78,172 C58,178 52,196 62,204" stroke="#E58B4B" stroke-width="17" stroke-linecap="round" fill="none"/>` +
    `<path d="M162,172 C182,178 188,196 178,204" stroke="#E58B4B" stroke-width="17" stroke-linecap="round" fill="none"/>` +
    `<path d="M68,70 L72,20 L108,48 Z" fill="#E58B4B" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/><path d="M72,20 L78,42 L92,38 Z" fill="${INK}"/>` +
    `<path d="M172,70 L168,20 L132,48 Z" fill="#E58B4B" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/><path d="M168,20 L162,42 L148,38 Z" fill="${INK}"/>` +
    `<ellipse cx="120" cy="98" rx="62" ry="54" fill="#E58B4B" stroke="${INK}" stroke-width="3.5"/>` +
    `<path d="M120,150 C84,148 74,116 88,100 C98,112 108,120 120,122 C132,120 142,112 152,100 C166,116 156,148 120,150 Z" fill="${PAPER}"/>` +
    eyes(m === 'wow' ? 'wow' : 'happy', { eyeY: 90 }) +
    blush(110, ROSE) +
    `<ellipse cx="120" cy="112" rx="8" ry="6" fill="${INK}"/>` +
    (m === 'wow' ? `<ellipse cx="120" cy="126" rx="7" ry="8" fill="#7A3B36"/>` : `<path d="M120,118 C120,126 111,128 106,123 M120,118 C120,126 129,128 134,123" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>`);
}

function mouse(mood) {
  const m = mood || 'happy';
  return `<ellipse cx="120" cy="230" rx="50" ry="7" fill="${INK}" opacity=".12"/>` +
    `<path d="M150,214 C186,214 196,190 180,182" fill="none" stroke="${PURPLE}" stroke-width="8" stroke-linecap="round"/>` +
    `<path d="M88,226 C78,202 84,172 120,168 C156,172 162,202 152,226 Z" fill="${PURPLE}" stroke="${INK}" stroke-width="3.5"/>` +
    `<ellipse cx="120" cy="200" rx="24" ry="21" fill="#E4DAF0"/>` +
    `<ellipse cx="98" cy="226" rx="14" ry="8" fill="#8E7BA6"/><ellipse cx="142" cy="226" rx="14" ry="8" fill="#8E7BA6"/>` +
    `<circle cx="62" cy="58" r="28" fill="${PURPLE}" stroke="${INK}" stroke-width="3.5"/><circle cx="62" cy="58" r="16" fill="#F4C7C3"/>` +
    `<circle cx="178" cy="58" r="28" fill="${PURPLE}" stroke="${INK}" stroke-width="3.5"/><circle cx="178" cy="58" r="16" fill="#F4C7C3"/>` +
    `<ellipse cx="120" cy="100" rx="54" ry="48" fill="#C4B4D6" stroke="${INK}" stroke-width="3.5"/>` +
    `<ellipse cx="120" cy="118" rx="26" ry="20" fill="#EDE5F5"/>` +
    eyes(m === 'wow' ? 'wow' : 'happy', { eyeY: 92, leftX: 98, rightX: 142, gap: 13 }) +
    blush(114, ROSE) +
    `<ellipse cx="120" cy="112" rx="8" ry="6" fill="#E58BA0"/>` +
    `<path d="M120,118 C120,124 114,126 110,122 M120,118 C120,124 126,126 130,122" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>` +
    `<path d="M84,120 L62,114 M84,126 L62,130 M156,120 L178,114 M156,126 L178,130" stroke="${INK}" stroke-width="2.4" stroke-linecap="round" opacity=".7"/>`;
}

const full = {
  'bao-happy': () => panda('happy'),
  'bao-think': () => panda('think'),
  'bao-wow': () => panda('wow'),
  'bao-sad': () => panda('sad'),
  'bao-proud': () => panda('proud'),
  'bruno-happy': () => bear('happy'),
  'bruno-neutral': () => bear('neutral'),
  'bruno-wow': () => bear('wow'),
  'gisela-neutral': () => goose('neutral'),
  'gisela-happy': () => goose('happy'),
  'gisela-wow': () => goose('wow'),
  'felix-happy': () => fox('happy'),
  'felix-wow': () => fox('wow'),
  'momo-happy': () => mouse('happy')
};

for (const [name, fn] of Object.entries(full)) {
  write(name + '.svg', svg(240, 240, fn()));
}

/* 头像：把全身角色的头部放进圆框 */
function avatarFromFull(fn, bg) {
  const body = fn();
  return svg(120, 120,
    `<circle cx="60" cy="60" r="60" fill="${bg}"/>` +
    `<g transform="translate(-42,-22) scale(0.85)" clip-path="url(#c)">${body}</g>` +
    `<defs><clipPath id="c"><circle cx="60" cy="60" r="60"/></clipPath></defs>`);
}
const avatarBg = {
  'bao-happy': '#FFF3D6', 'bruno-happy': '#F6E7CC', 'gisela-neutral': '#E6F0F5',
  'felix-happy': '#FBE7D6', 'momo-happy': '#EFE8F6'
};
for (const [name, bg] of Object.entries(avatarBg)) {
  const fn = full[name];
  write('npc-' + name.split('-')[0] + '.svg'.replace('.svg', '.svg'), svg(120, 120, `<circle cx="60" cy="60" r="60" fill="${bg}"/><defs><clipPath id="c"><circle cx="60" cy="60" r="60"/></clipPath></defs><g clip-path="url(#c)" transform="translate(-42,-24) scale(0.85)">${fn()}</g>`));
}

/* 工作人员头像 */
const staff = {
  'verkäuferin': { fur: '#F6E3C8', earType: 'rabbit', earColor: '#F6E3C8', shirt: '#F2B66A', muzzle: '#FFF6E6' },
  'mitarbeiter': { fur: '#9FB7C9', earType: 'floppy', earColor: '#8AA4B8', shirt: '#4C7D9B', muzzle: '#DCE6EE' },
  'mitarbeiterin': { fur: '#EFC08E', earType: 'cat', earColor: '#EFC08E', shirt: '#79A978', muzzle: '#FBE9D2' },
  'kassiererin': { fur: '#D8C8B8', earType: 'cat', earColor: '#D8C8B8', shirt: '#E2938A', muzzle: '#F3E9DE' },
  'vermieter': { fur: '#A9784F', earType: 'round', earColor: '#A9784F', shirt: '#5C6B62', muzzle: '#E8C9A0', accessory: '<path d="M108,170 L120,200 L132,170 Z" fill="#F2B66A"/>' },
  'aerztin': { fur: '#F5F1E6', earType: 'cat', earColor: '#F5F1E6', shirt: '#79A978', glasses: true, muzzle: '#FFFDF7', accessory: '<path d="M150,168 v24 M140,176 h20" stroke="#36443D" stroke-width="4" stroke-linecap="round"/>' },
  'nachbarin': { fur: '#C9B8E0', earType: 'rabbit', earColor: '#C9B8E0', shirt: '#79A8C6', muzzle: '#EFE6F7' },
  'staff': { fur: '#BFD8B8', earType: 'round', earColor: '#BFD8B8', shirt: '#4F7C57', muzzle: '#E9F3E4' }
};
/* 工作人员头像（240 画布缩放 0.62 后头部居中） */
for (const [name, cfg] of Object.entries(staff)) {
  write('npc-' + name + '.svg', svg(120, 120,
    `<circle cx="60" cy="60" r="60" fill="#FFF3D6"/><defs><clipPath id="c"><circle cx="60" cy="60" r="60"/></clipPath></defs>` +
    `<g clip-path="url(#c)"><g transform="translate(-14,6) scale(0.62)">${humanBust(cfg)}</g></g>`));
}

/* ---------------- 地图 ---------------- */
function mapSvg() {
  const W = 800, H = 560;
  const road = (d, w = 16) => `<path d="${d}" fill="none" stroke="#FFF8EB" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#E6D3AE" stroke-width="${w - 8}" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="10 12"/>`;
  const tree = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-3" y="0" width="6" height="16" rx="3" fill="#7A5334"/><circle cx="0" cy="-10" r="18" fill="#79A978"/><circle cx="-10" cy="-2" r="12" fill="#8FBE8B"/><circle cx="11" cy="-2" r="12" fill="#5F8F66"/></g>`;
  const bld = (x, y, w, h, wall, roof, win, shape = 'house') => {
    if (shape === 'tower') {
      return `<g transform="translate(${x},${y})"><rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" rx="8" fill="${wall}" stroke="${INK}" stroke-width="3.5"/><polygon points="${-w / 2 - 10},${-h} 0,${-h - 34} ${w / 2 + 10},${-h}" fill="${roof}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/><rect x="-9" y="${-h + 16}" width="18" height="22" rx="8" fill="${win}"/><circle cx="0" cy="${-h - 14}" r="9" fill="#FFF8EB" stroke="${INK}" stroke-width="3"/><path d="M0,${-h - 14} v-5 M0,${-h - 14} l4,2" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/></g>`;
    }
    return `<g transform="translate(${x},${y})"><rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" rx="10" fill="${wall}" stroke="${INK}" stroke-width="3.5"/><polygon points="${-w / 2 - 12},${-h} 0,${-h - 32} ${w / 2 + 12},${-h}" fill="${roof}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/><rect x="${-w / 2 + 14}" y="${-h + 18}" width="${w / 4}" height="${Math.max(16, h / 4)}" rx="5" fill="${win}" stroke="${INK}" stroke-width="2.5"/><rect x="4" y="${-h + 18}" width="${w / 4}" height="${Math.max(16, h / 4)}" rx="5" fill="${win}" stroke="${INK}" stroke-width="2.5"/><rect x="-11" y="${-30}" width="22" height="30" rx="6" fill="#8B6B4A" stroke="${INK}" stroke-width="3"/></g>`;
  };
  const label = (x, y, t) => `<text x="${x}" y="${y}" font-family="'Noto Sans SC','Microsoft YaHei',sans-serif" font-size="17" font-weight="700" fill="#36443D" text-anchor="middle" paint-order="stroke" stroke="#FFF8EB" stroke-width="5" stroke-linejoin="round">${t}</text>`;

  const body =
    `<defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#DCEBF2"/><stop offset=".55" stop-color="#EDF3E2"/><stop offset="1" stop-color="#DCE9CF"/></linearGradient>
      <radialGradient id="sun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFE6A8"/><stop offset="1" stop-color="#FFF3D6" stop-opacity="0"/></radialGradient>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#sky)"/>
    <circle cx="700" cy="76" r="110" fill="url(#sun)"/>
    <circle cx="700" cy="76" r="34" fill="#F4D06F" stroke="#D08F3F" stroke-width="3.5"/>
    <!-- 远山 -->
    <path d="M0,250 C90,150 190,190 260,150 C340,105 420,190 500,160 C580,130 640,180 720,140 C760,120 790,150 800,160 L800,330 L0,330 Z" fill="#BFD8B8" opacity=".8"/>
    <path d="M0,300 C120,230 240,250 340,220 C460,185 560,250 680,220 C740,205 780,230 800,235 L800,400 L0,400 Z" fill="#A9CDA5" opacity=".75"/>
    <!-- 河流 -->
    <path d="M-20,420 C120,380 200,440 320,400 C450,356 520,420 650,380 C720,358 770,380 820,360 L820,420 C760,440 700,420 650,436 C540,466 460,406 340,448 C220,490 130,436 -20,476 Z" fill="#9CC7DE" opacity=".9"/>
    <path d="M60,430 q20,-8 40,0 M380,414 q20,-8 40,0 M600,404 q20,-8 40,0" stroke="#E8F4FA" stroke-width="3" fill="none" stroke-linecap="round"/>
    <!-- 道路 -->
    ${road('M144,437 C200,400 250,380 336,392')}
    ${road('M144,437 C160,360 200,330 272,202')}
    ${road('M200,308 C260,260 320,240 420,250 C480,256 520,300 560,448')}
    ${road('M272,202 C340,160 420,140 496,134')}
    ${road('M440,347 C480,280 560,250 624,213')}
    ${road('M624,213 C660,170 676,130 688,90')}
    ${road('M336,392 C380,430 460,440 560,448')}
    ${road('M496,134 C560,150 600,180 624,213')}
    <!-- 区域插画（名称由可点击的 HTML 标记显示，避免重复与遮挡） -->
    ${bld(144, 437, 58, 46, '#FBEED8', '#B96A4E', '#79A8C6')}
    ${bld(272, 202, 86, 54, '#E8EEF3', '#4C7D9B', '#FBEED8')}
    ${bld(440, 347, 52, 52, '#FBE7C8', '#D08F3F', '#79A8C6')} ${bld(478, 347, 40, 40, '#FBE7C8', '#E2938A', '#79A8C6')}
    ${bld(560, 448, 66, 56, '#F3EFE0', '#79A978', '#79A8C6')}
    ${bld(336, 392, 56, 50, '#F7FBF8', '#E2938A', '#BFD8B8')}
    ${bld(624, 213, 62, 70, '#EFE6DA', '#8B6B4A', '#79A8C6', 'tower')}
    ${bld(200, 308, 74, 48, '#FBEED8', '#79A978', '#79A8C6')}
    ${bld(496, 134, 58, 44, '#FBE7D6', '#E2938A', '#79A8C6')}
    ${bld(688, 90, 66, 60, '#E9E4F2', '#7A6A9B', '#FBEED8', 'tower')}
    <!-- 树木点缀 -->
    ${tree(70, 360, 1.1)} ${tree(228, 430, 0.9)} ${tree(392, 262, 1)} ${tree(520, 300, 0.9)} ${tree(650, 320, 1.1)} ${tree(600, 110, 0.9)} ${tree(110, 150, 1.0)} ${tree(760, 250, 0.9)} ${tree(300, 100, 0.85)} ${tree(430, 480, 0.9)}
    <!-- 指北针 -->
    <g transform="translate(746,500)"><circle r="26" fill="#FFF8EB" stroke="${INK}" stroke-width="3"/><path d="M0,-17 L7,0 L0,-4 L-7,0 Z" fill="#D9695C" stroke="${INK}" stroke-width="2"/><text x="0" y="18" font-family="sans-serif" font-size="12" font-weight="700" fill="#36443D" text-anchor="middle">N</text></g>`;
  return svg(W, H, body);
}
write('map.svg', mapSvg());

/* ---------------- 房间 ---------------- */
function roomSvg() {
  return svg(800, 600,
    `<defs>
      <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FBEED8"/><stop offset="1" stop-color="#F3E2C6"/></linearGradient>
      <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#DDBB8B"/><stop offset="1" stop-color="#C79E6C"/></linearGradient>
      <linearGradient id="win" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BFE0F2"/><stop offset="1" stop-color="#DDEBCF"/></linearGradient>
    </defs>
    <rect width="800" height="600" fill="url(#wall)"/>
    <rect y="410" width="800" height="190" fill="url(#floor)"/>
    <rect y="398" width="800" height="16" fill="#FFF8EB"/>
    <path d="M0,470 H800 M0,522 H800 M0,566 H800 M120,410 L80,600 M300,410 L280,600 M500,410 L510,600 M680,410 L730,600" stroke="#B88F5E" stroke-width="2.5" opacity=".55"/>
    <!-- 窗外竹林 -->
    <rect x="300" y="58" width="220" height="170" rx="14" fill="url(#win)" stroke="#FFF8EB" stroke-width="14"/>
    <rect x="300" y="58" width="220" height="170" rx="14" fill="none" stroke="${INK}" stroke-width="3.5" opacity=".55"/>
    <path d="M408,58 V228 M330,120 C360,100 380,90 400,96 M470,150 C450,120 430,112 418,118" stroke="#5F8F66" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M345,180 q18,-14 36,0 M440,100 q18,-14 36,0 M360,90 q14,-10 28,0" stroke="#4F7C57" stroke-width="4" fill="none" stroke-linecap="round"/>
    <circle cx="470" cy="100" r="18" fill="#F4D06F" opacity=".9"/>
    <path d="M410,58 V228 M300,142 H520" stroke="#FFF8EB" stroke-width="8"/>
    <!-- 小装饰：挂灯 -->
    <path d="M120,0 V46" stroke="${INK}" stroke-width="3"/><path d="M92,46 H148 L138,78 H102 Z" fill="#F2B66A" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
    <ellipse cx="120" cy="84" rx="16" ry="6" fill="#FFE6A8" opacity=".8"/>`);
}
write('room.svg', roomSvg());

/* ---------------- 家具与物品 (120x120) ---------------- */
const items = {
  plant: `<path d="M48,108 H72 L76,86 H44 Z" fill="#D08F3F" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M60,86 V44" stroke="${BAMBOO_D}" stroke-width="7" stroke-linecap="round"/><path d="M60,62 C38,60 30,42 32,30 C48,34 58,46 60,62 Z" fill="${BAMBOO}" stroke="${INK}" stroke-width="3.5"/><path d="M60,54 C82,52 90,34 88,22 C72,26 62,38 60,54 Z" fill="#8FBE8B" stroke="${INK}" stroke-width="3.5"/><path d="M60,44 C50,26 58,12 70,8 C76,24 70,38 60,44 Z" fill="${BAMBOO_D}" stroke="${INK}" stroke-width="3.5"/>`,
  rug: `<ellipse cx="60" cy="62" rx="52" ry="30" fill="#E8D2A8" stroke="${INK}" stroke-width="4"/><ellipse cx="60" cy="62" rx="38" ry="20" fill="none" stroke="${ORANGE_D}" stroke-width="3.5" stroke-dasharray="8 7"/><ellipse cx="60" cy="62" rx="20" ry="9" fill="#BFD8B8" stroke="${BAMBOO_D}" stroke-width="3"/>`,
  lamp: `<ellipse cx="60" cy="112" rx="26" ry="6" fill="${INK}" opacity=".15"/><path d="M60,108 V44" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><ellipse cx="60" cy="110" rx="22" ry="6" fill="#8B6B4A" stroke="${INK}" stroke-width="3.5"/><path d="M34,46 H86 L76,14 H44 Z" fill="${ORANGE}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><ellipse cx="60" cy="48" rx="17" ry="7" fill="#FFE6A8"/><path d="M24,54 l-8,6 M96,54 l8,6 M60,58 v8" stroke="#F4D06F" stroke-width="4" stroke-linecap="round"/>`,
  sofa: `<rect x="14" y="56" width="92" height="44" rx="14" fill="#79A8C6" stroke="${INK}" stroke-width="4"/><rect x="22" y="38" width="76" height="34" rx="12" fill="#8FBBD6" stroke="${INK}" stroke-width="4"/><rect x="8" y="52" width="22" height="42" rx="10" fill="#5C8FAD" stroke="${INK}" stroke-width="4"/><rect x="90" y="52" width="22" height="42" rx="10" fill="#5C8FAD" stroke="${INK}" stroke-width="4"/><rect x="26" y="96" width="10" height="12" rx="3" fill="#7A5334"/><rect x="84" y="96" width="10" height="12" rx="3" fill="#7A5334"/><rect x="44" y="44" width="16" height="16" rx="6" fill="${ORANGE}" stroke="${INK}" stroke-width="3"/><rect x="64" y="46" width="16" height="16" rx="6" fill="#FBEED8" stroke="${INK}" stroke-width="3"/>`,
  shelf: `<rect x="20" y="12" width="80" height="96" rx="8" fill="#D9B98C" stroke="${INK}" stroke-width="4"/><path d="M20,44 H100 M20,76 H100" stroke="${INK}" stroke-width="4"/><rect x="30" y="22" width="10" height="20" rx="2" fill="${ROSE}"/><rect x="44" y="26" width="10" height="16" rx="2" fill="${BLUE}"/><rect x="58" y="20" width="10" height="22" rx="2" fill="${BAMBOO}"/><circle cx="82" cy="36" r="7" fill="${ORANGE}" stroke="${INK}" stroke-width="2.5"/><rect x="32" y="52" width="30" height="20" rx="4" fill="#FBEED8" stroke="${INK}" stroke-width="3"/><rect x="68" y="56" width="22" height="16" rx="4" fill="${ROSE}" stroke="${INK}" stroke-width="3"/><rect x="30" y="86" width="40" height="14" rx="4" fill="${BLUE}" stroke="${INK}" stroke-width="3"/><circle cx="82" cy="92" r="8" fill="${YELLOW}" stroke="${INK}" stroke-width="3"/>`,
  poster: `<rect x="16" y="10" width="88" height="100" rx="6" fill="#FFF8EB" stroke="${INK}" stroke-width="4"/><circle cx="60" cy="50" r="26" fill="${PAPER}" stroke="${INK}" stroke-width="3.5"/><circle cx="46" cy="34" r="9" fill="#3A4A42"/><circle cx="74" cy="34" r="9" fill="#3A4A42"/><ellipse cx="48" cy="50" rx="7" ry="9" fill="#3A4A42"/><ellipse cx="72" cy="50" rx="7" ry="9" fill="#3A4A42"/><ellipse cx="60" cy="62" rx="4" ry="3" fill="#3A4A42"/><path d="M40,82 q20,10 40,0" stroke="${INK}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,
  tea: `<path d="M26,58 H82 V84 a12,12 0 0 1 -12,12 H38 a12,12 0 0 1 -12,-12 Z" fill="#FBEED8" stroke="${INK}" stroke-width="4"/><path d="M82,64 C104,64 104,92 82,92" fill="none" stroke="${INK}" stroke-width="4"/><path d="M26,58 C34,48 48,50 54,54 C60,46 74,48 82,58" fill="${BAMBOO}" stroke="${INK}" stroke-width="3.5"/><path d="M54,54 V30" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><circle cx="54" cy="26" r="5" fill="${ORANGE_D}"/><path d="M42,30 q4,-8 8,0 M62,28 q4,-8 8,0" stroke="#B9C7BE" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="54" cy="106" rx="30" ry="6" fill="#D9B98C" stroke="${INK}" stroke-width="3"/>`,
  hat: `<path d="M20,76 C26,44 94,44 100,76 Z" fill="${BAMBOO}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M14,76 H106 C112,86 104,94 92,92 C78,100 42,100 28,92 C16,94 8,86 14,76 Z" fill="#8FBE8B" stroke="${INK}" stroke-width="4"/><path d="M44,76 C56,64 64,64 76,76" fill="none" stroke="${ORANGE_D}" stroke-width="5"/><path d="M52,60 C50,44 60,34 68,30 C72,44 66,56 58,62 Z" fill="${BAMBOO_D}" stroke="${INK}" stroke-width="3"/>`,
  scarf: `<path d="M22,30 C40,18 84,18 100,32 C104,46 90,54 80,50 C68,46 56,44 46,50 C34,60 18,48 22,30 Z" fill="${ORANGE}" stroke="${INK}" stroke-width="4"/><path d="M72,50 C84,64 88,84 84,104 L64,102 C68,84 64,68 56,56 Z" fill="${ORANGE_D}" stroke="${INK}" stroke-width="4"/><path d="M78,92 l-10,4 M80,80 l-12,3" stroke="#FFE6A8" stroke-width="3.5" stroke-linecap="round"/>`,
  bookmark: `<path d="M36,14 H84 V104 L60,86 L36,104 Z" fill="${BAMBOO}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M48,34 h24 M48,48 h18 M48,62 h24" stroke="${PAPER}" stroke-width="4" stroke-linecap="round"/><circle cx="60" cy="16" r="6" fill="${ORANGE}" stroke="${INK}" stroke-width="3"/>`,
  sign: `<path d="M60,12 L70,24 H86 L90,40 L102,50 L92,64 L96,80 L80,84 L72,98 L60,90 L48,98 L40,84 L24,80 L28,64 L18,50 L30,40 L34,24 H50 Z" fill="${BAMBOO}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M44,54 l12,12 22,-24" fill="none" stroke="${PAPER}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`,
  cup: `<path d="M26,44 H84 V86 a14,14 0 0 1 -14,14 H40 a14,14 0 0 1 -14,-14 Z" fill="${ORANGE}" stroke="${INK}" stroke-width="4"/><path d="M84,54 C106,54 106,84 84,84" fill="none" stroke="${INK}" stroke-width="4"/><ellipse cx="55" cy="46" rx="24" ry="7" fill="#7A5334" stroke="${INK}" stroke-width="3.5"/><circle cx="55" cy="68" r="14" fill="${PAPER}" stroke="${INK}" stroke-width="3"/><ellipse cx="50" cy="62" rx="3.5" ry="4.5" fill="#3A4A42"/><ellipse cx="60" cy="62" rx="3.5" ry="4.5" fill="#3A4A42"/><ellipse cx="55" cy="70" rx="3" ry="2.4" fill="#3A4A42"/>`,
  acorn: `<ellipse cx="60" cy="120" rx="30" ry="5" fill="${INK}" opacity=".12"/><path d="M40,52 C36,84 46,106 60,110 C74,106 84,84 80,52 Z" fill="#C98F5A" stroke="${INK}" stroke-width="4"/><path d="M32,52 C36,30 84,30 88,52 C78,60 42,60 32,52 Z" fill="#8B6B4A" stroke="${INK}" stroke-width="4"/><path d="M60,34 V22" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><circle cx="60" cy="20" r="5" fill="${BROWN}"/>`
};
for (const [name, body] of Object.entries(items)) {
  write('items/' + name + '.svg', svg(120, 120, body));
}

/* ---------------- 成就徽章 (200x200) ---------------- */
const badgeGlyph = {
  paw: `<g fill="#FFF8EB"><ellipse cx="100" cy="112" rx="24" ry="20"/><circle cx="66" cy="82" r="12"/><circle cx="88" cy="66" r="12"/><circle cx="112" cy="66" r="12"/><circle cx="134" cy="82" r="12"/></g>`,
  ear: `<path d="M62,112 C62,72 92,56 112,66 C136,78 132,104 120,110 C110,116 100,110 100,100" fill="none" stroke="#FFF8EB" stroke-width="10" stroke-linecap="round"/><path d="M118,128 q10,14 -6,20 M132,118 q16,18 -4,34" fill="none" stroke="#FFF8EB" stroke-width="7" stroke-linecap="round"/>`,
  book: `<path d="M58,70 h34 a10,10 0 0 1 10,10 v54 a10,10 0 0 0 -10,-10 H58 Z" fill="#FFF8EB"/><path d="M142,70 h-24 a10,10 0 0 0 -10,10 v54 a10,10 0 0 1 10,-10 h24 Z" fill="#FFF8EB" opacity=".85"/>`,
  star: `<path d="M100,52 L112,84 L146,86 L120,108 L129,142 L100,124 L71,142 L80,108 L54,86 L88,84 Z" fill="#FFF8EB"/>`,
  flame: `<path d="M100,50 C104,78 132,84 132,116 A32,32 0 0 1 68,116 C68,98 82,88 86,72 C92,80 96,84 100,88 C98,74 98,62 100,50 Z" fill="#FFF8EB"/>`,
  loop: `<path d="M64,112 a36,36 0 1 1 10,26" fill="none" stroke="#FFF8EB" stroke-width="11" stroke-linecap="round"/><path d="M58,88 l8,26 24,-10" fill="none" stroke="#FFF8EB" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`,
  exam: `<rect x="64" y="54" width="72" height="92" rx="10" fill="#FFF8EB"/><path d="M80,84 h40 M80,102 h40 M80,120 h24" stroke="#7A5334" stroke-width="6" stroke-linecap="round"/><path d="M116,126 l8,8 16,-18" fill="none" stroke="#4F7C57" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`,
  unit: `<path d="M72,52 V148" stroke="#FFF8EB" stroke-width="10" stroke-linecap="round"/><path d="M78,58 H134 L122,78 L134,98 H78 Z" fill="#FFF8EB"/>`,
  bakery: `<path d="M66,86 C58,62 86,48 100,66 C114,48 142,62 134,86 C140,110 114,124 100,108 C86,124 60,110 66,86 Z" fill="none" stroke="#FFF8EB" stroke-width="10" stroke-linejoin="round"/><path d="M82,76 l8,-6 M100,68 l0,10 M118,76 l-8,-6" stroke="#FFF8EB" stroke-width="7" stroke-linecap="round"/>`,
  doctor: `<rect x="82" y="56" width="36" height="92" rx="8" fill="#FFF8EB"/><rect x="54" y="84" width="92" height="36" rx="8" fill="#FFF8EB"/>`,
  cat: `<path d="M66,96 L70,60 L94,78 Q100,74 106,78 L130,60 L134,96 Q146,136 100,142 Q54,136 66,96 Z" fill="#FFF8EB"/><ellipse cx="84" cy="104" rx="7" ry="9" fill="#7A5334"/><ellipse cx="116" cy="104" rx="7" ry="9" fill="#7A5334"/><ellipse cx="100" cy="120" rx="7" ry="5" fill="#7A5334"/>`,
  rabbit: `<ellipse cx="82" cy="64" rx="11" ry="28" fill="#FFF8EB"/><ellipse cx="118" cy="64" rx="11" ry="28" fill="#FFF8EB"/><ellipse cx="100" cy="118" rx="32" ry="28" fill="#FFF8EB"/><circle cx="88" cy="114" r="5" fill="#7A5334"/><circle cx="112" cy="114" r="5" fill="#7A5334"/><ellipse cx="100" cy="128" rx="5" ry="4" fill="#C98F8A"/>`,
  fox: `<path d="M58,116 L64,58 L92,84 Q100,80 108,84 L136,58 L142,116 Q128,146 100,146 Q72,146 58,116 Z" fill="#FFF8EB"/><circle cx="84" cy="110" r="5" fill="#7A5334"/><circle cx="116" cy="110" r="5" fill="#7A5334"/><polygon points="100,120 93,126 107,126" fill="#7A5334"/>`,
  mouse: `<circle cx="68" cy="78" r="22" fill="#FFF8EB"/><circle cx="132" cy="78" r="22" fill="#FFF8EB"/><circle cx="100" cy="118" r="34" fill="#FFF8EB"/><circle cx="88" cy="112" r="5" fill="#7A5334"/><circle cx="112" cy="112" r="5" fill="#7A5334"/><ellipse cx="100" cy="126" rx="5" ry="4" fill="#C98F8A"/>`,
  flag: `<path d="M72,56 V148" stroke="#FFF8EB" stroke-width="10" stroke-linecap="round"/><path d="M78,62 H138 L126,82 L138,102 H78 Z" fill="#FFF8EB"/><circle cx="100" cy="82" r="10" fill="#7A5334"/>`
};
const badges = {
  'first-step': ['#79A978', 'paw'], pronunciation: ['#79A8C6', 'ear'], 'words-50': ['#E5A45B', 'book'],
  'words-150': ['#4F7C57', 'book'], 'streak-3': ['#E2938A', 'flame'], 'streak-7': ['#D08F3F', 'flame'],
  'reviews-100': ['#79A8C6', 'loop'], 'xp-1000': ['#E5B84B', 'star'], exam: ['#8B6B9B', 'exam'],
  bruno: ['#8B6B4A', 'paw'], gisela: ['#5F8FA8', 'flag'], felix: ['#D98A4A', 'fox'], momo: ['#9B86B5', 'mouse'],
  unit: ['#79A978', 'unit'], a1: ['#4F7C57', 'star'], bakery: ['#D08F3F', 'bakery'], doctor: ['#5F9E8F', 'doctor']
};
for (const [name, [color, glyph]] of Object.entries(badges)) {
  write('badge/' + name + '.svg', svg(200, 200,
    `<circle cx="100" cy="100" r="88" fill="${color}" stroke="${INK}" stroke-width="7"/>` +
    `<circle cx="100" cy="100" r="72" fill="none" stroke="#FFF8EB" stroke-width="5" stroke-dasharray="4 10" opacity=".75"/>` +
    `<g transform="translate(100,100) scale(0.92) translate(-100,-100)">${badgeGlyph[glyph] || badgeGlyph.star}</g>` +
    `<path d="M56,158 l-12,26 18,-8 14,12 -4,-28 Z" fill="${color}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>` +
    `<path d="M144,158 l12,26 -18,-8 -14,12 4,-28 Z" fill="${color}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`));
}

console.log('角色、地图、房间、物品与徽章已生成到', path.relative(root, artDir));
