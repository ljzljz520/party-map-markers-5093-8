// 画片渲染器：把引擎状态画到真实 <canvas> 上；结算从这些画布的像素里采样复测。
// 每张画片对应一席的半壁：左画布映射全壁画 x∈[0,0.5]，右画布映射 x∈[0.5,1]，
// 晾干并置时两张画布内缘相接即为中缝。

import { BLOCK_MAP, PAPER_MAP } from './data.js';
import { rgbToHex } from './engine.js';

function hashStr(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
function mulberry32(seed) {
  let a = seed;
  return () => {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// 把全壁画归一化框映射到某席画片的 CSS 像素矩形。
export function sheetRect(block, seat, W, H) {
  const [bx, by, bw, bh] = block.box;
  if (seat === 'L') {
    return { x: (bx / 0.5) * W, y: by * H, w: (bw / 0.5) * W, h: bh * H };
  }
  return { x: ((bx - 0.5) / 0.5) * W, y: by * H, w: (bw / 0.5) * W, h: bh * H };
}

function paperBackground(ctx, W, H, paper) {
  const g = ctx.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, paper.tintHex);
  g.addColorStop(1, rgbToHex(paper.tint.map((c) => Math.max(0, c - 10))));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 纸纤维与颗粒（确定性）
  const rnd = mulberry32(hashStr('paper-' + paper.id));
  for (let i = 0; i < 900; i++) {
    const x = rnd() * W, y = rnd() * H;
    const a = 0.02 + rnd() * 0.05;
    ctx.fillStyle = rnd() > 0.5 ? `rgba(80,66,44,${a})` : `rgba(255,255,250,${a})`;
    ctx.fillRect(x, y, 1 + rnd() * 1.6, 1 + rnd() * 1.6);
  }
  for (let i = 0; i < 26; i++) {
    const y = rnd() * H;
    ctx.strokeStyle = `rgba(120,100,70,${0.03 + rnd() * 0.03})`;
    ctx.lineWidth = 0.6;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(W * 0.3, y + (rnd() - 0.5) * 8, W * 0.7, y + (rnd() - 0.5) * 8, W, y + (rnd() - 0.5) * 6);
    ctx.stroke();
  }
}

function shade(rgb, amt) {
  return rgb.map((c) => Math.max(0, Math.min(255, Math.round(c + amt))));
}

// 在块矩形内画确定性笔痕（不改变块的基准色，只给真实画片质感）。
function brushTexture(ctx, rect, color, seed, intensity = 1) {
  const rnd = mulberry32(seed);
  const { x, y, w, h } = rect;
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  const strokes = Math.round(26 * intensity);
  for (let i = 0; i < strokes; i++) {
    const vertical = h > w * 1.4; // 缝口竖条走竖笔
    const sx = x + rnd() * w;
    const sy = y + rnd() * h;
    const len = (vertical ? h * 0.18 : w * 0.16) * (0.5 + rnd());
    const jitter = (rnd() - 0.5) * 10;
    const c = shade(color, (rnd() - 0.5) * 26);
    ctx.strokeStyle = `rgba(${c[0]},${c[1]},${c[2]},${0.05 + rnd() * 0.1})`;
    ctx.lineWidth = 2 + rnd() * 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    if (vertical) ctx.quadraticCurveTo(sx + jitter, sy + len * 0.5, sx + jitter * 0.4, sy + len);
    else ctx.quadraticCurveTo(sx + len * 0.5, sy + jitter, sx + len, sy + jitter * 0.4);
    ctx.stroke();
  }
  //  wash 不均：几块淡斑
  for (let i = 0; i < 5; i++) {
    const cx = x + rnd() * w, cy = y + rnd() * h, r = Math.min(w, h) * (0.12 + rnd() * 0.2);
    const c = shade(color, rnd() > 0.5 ? 14 : -16);
    const rg = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
    rg.addColorStop(0, `rgba(${c[0]},${c[1]},${c[2]},0.10)`);
    rg.addColorStop(1, `rgba(${c[0]},${c[1]},${c[2]},0)`);
    ctx.fillStyle = rg;
    ctx.fillRect(x, y, w, h);
  }
  ctx.restore();
}

// 半张壁画的设计幅面比（宽:高 ≈ 480:432）；调用方按画布 CSS 宽度传入高度，
// 避免 canvas 默认 300×150 内在比例把画片压成宽条。
export const SHEET_RATIO_H = 432;
export const SHEET_RATIO_W = 480;
export function sheetHeightForWidth(cssWidth) {
  return Math.max(240, Math.round(cssWidth * SHEET_RATIO_H / SHEET_RATIO_W));
}

export function renderSheet(canvas, run, seat, opts = {}) {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const W = opts.width || canvas.clientWidth || 480;
  const H = opts.height || canvas.clientHeight || sheetHeightForWidth(W);
  if (canvas.width !== Math.round(W * dpr)) canvas.width = Math.round(W * dpr);
  if (canvas.height !== Math.round(H * dpr)) canvas.height = Math.round(H * dpr);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const paperId = run ? run.paperChoice[seat] : 'xuan';
  paperBackground(ctx, W, H, PAPER_MAP[paperId]);

  const seatBlocks = Object.values(run.blocks).filter((b) => b.seat === seat);
  // 先画景块，再画缝口在上
  seatBlocks.sort((a, b) => (a.kind === 'seam' ? 1 : 0) - (b.kind === 'seam' ? 1 : 0));
  for (const blk of seatBlocks) {
    const def = BLOCK_MAP[blk.id];
    const rect = sheetRect(def, seat, W, H);
    const isHover = opts.hoverId === blk.id;
    if (!blk.painted) {
      ctx.save();
      ctx.setLineDash([6, 5]);
      ctx.strokeStyle = 'rgba(74,60,38,0.4)';
      ctx.lineWidth = 1.4;
      ctx.strokeRect(rect.x + 2, rect.y + 2, rect.w - 4, rect.h - 4);
      ctx.setLineDash([]);
      ctx.fillStyle = 'rgba(74,60,38,0.55)';
      ctx.font = '13px "Noto Serif SC", "Songti SC", serif';
      ctx.textAlign = 'center';
      ctx.fillText(blk.name, rect.x + rect.w / 2, rect.y + rect.h / 2);
      ctx.restore();
      if (isHover) highlight(ctx, rect);
      continue;
    }
    const color = run.dried && blk.finalRgb ? blk.finalRgb : blk.wetRgb;
    ctx.save();
    ctx.beginPath();
    ctx.rect(rect.x, rect.y, rect.w, rect.h);
    ctx.clip();
    ctx.fillStyle = rgbToHex(color);
    ctx.fillRect(rect.x, rect.y, rect.w, rect.h);
    brushTexture(ctx, rect, color, hashStr(blk.id + ':' + blk.strokeCount), blk.kind === 'seam' ? 1.2 : 1);
    // 湿色高光：未晾干时给一层水光
    if (!run.dried) {
      const g = ctx.createLinearGradient(rect.x, rect.y, rect.x, rect.y + rect.h);
      g.addColorStop(0, 'rgba(255,255,255,0.16)');
      g.addColorStop(0.5, 'rgba(255,255,255,0.02)');
      g.addColorStop(1, 'rgba(0,0,0,0.05)');
      ctx.fillStyle = g;
      ctx.fillRect(rect.x, rect.y, rect.w, rect.h);
    }
    ctx.restore();
    // 块边
    ctx.strokeStyle = 'rgba(60,48,30,0.18)';
    ctx.lineWidth = 1;
    ctx.strokeRect(rect.x + 0.5, rect.y + 0.5, rect.w - 1, rect.h - 1);
    if (isHover) highlight(ctx, rect);
  }

  // 湿接成功：在内缘画跨缝晕染带（左片在右缘、右片在左缘）
  if (run.wet.joined && run.dried) {
    const seamBlock = run.blocks[seat === 'L' ? 'SL' : 'SR'];
    if (seamBlock.painted) {
      const def = BLOCK_MAP[seamBlock.id];
      const rect = sheetRect(def, seat, W, H);
      const edgeX = seat === 'L' ? rect.x + rect.w : rect.x;
      const grad = ctx.createLinearGradient(edgeX - 26, 0, edgeX + 26, 0);
      const c = seamBlock.finalRgb || seamBlock.wetRgb;
      grad.addColorStop(0, `rgba(${c[0]},${c[1]},${c[2]},0)`);
      grad.addColorStop(0.5, `rgba(${c[0]},${c[1]},${c[2]},0.35)`);
      grad.addColorStop(1, `rgba(${c[0]},${c[1]},${c[2]},0)`);
      ctx.fillStyle = grad;
      ctx.fillRect(edgeX - 26, rect.y, 52, rect.h);
      // 中缝对齐线（并置时的接合处提示）
      ctx.strokeStyle = 'rgba(58,53,44,0.55)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(edgeX, rect.y);
      ctx.lineTo(edgeX, rect.y + rect.h);
      ctx.stroke();
    }
  } else if (run.wet.missed && run.dried) {
    const seamBlock = run.blocks[seat === 'L' ? 'SL' : 'SR'];
    if (seamBlock.painted) {
      const def = BLOCK_MAP[seamBlock.id];
      const rect = sheetRect(def, seat, W, H);
      const edgeX = seat === 'L' ? rect.x + rect.w : rect.x;
      ctx.strokeStyle = 'rgba(58,53,44,0.8)';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(edgeX, rect.y);
      ctx.lineTo(edgeX, rect.y + rect.h);
      ctx.stroke();
    }
  }

  // 画片外沿（纸张毛边感）
  ctx.strokeStyle = 'rgba(90,74,48,0.35)';
  ctx.lineWidth = 2;
  ctx.strokeRect(1, 1, W - 2, H - 2);
}

function highlight(ctx, rect) {
  ctx.save();
  ctx.strokeStyle = '#C0392B';
  ctx.lineWidth = 2.4;
  ctx.setLineDash([8, 4]);
  ctx.strokeRect(rect.x + 2, rect.y + 2, rect.w - 4, rect.h - 4);
  ctx.restore();
}

// 从真实画布块中心取平均色（复测采样）。
export function sampleBlock(canvas, run, blockId) {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const W = canvas.clientWidth || canvas.width / dpr;
  const H = canvas.clientHeight || canvas.height / dpr;
  const def = BLOCK_MAP[blockId];
  const seat = def.seat;
  const rect = sheetRect(def, seat, W, H);
  const cx = Math.round((rect.x + rect.w / 2) * dpr);
  const cy = Math.round((rect.y + rect.h / 2) * dpr);
  const patch = Math.max(6, Math.round(10 * dpr));
  const ctx = canvas.getContext('2d');
  const data = ctx.getImageData(cx - patch / 2, cy - patch / 2, patch, patch).data;
  let r = 0, g = 0, b = 0, n = 0;
  for (let i = 0; i < data.length; i += 4) {
    r += data[i]; g += data[i + 1]; b += data[i + 2]; n++;
  }
  return [Math.round(r / n), Math.round(g / n), Math.round(b / n)];
}

// 色片/罐底样小色卡。
export function drawColorChip(canvas, rgb, label) {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const W = canvas.clientWidth || 120;
  const H = canvas.clientHeight || 96;
  canvas.width = Math.round(W * dpr);
  canvas.height = Math.round(H * dpr);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, W, H);
  const rnd = mulberry32(hashStr('chip' + rgb.join(',')));
  const pad = 6;
  const rad = 10;
  roundRect(ctx, pad, pad, W - pad * 2, H - pad * 2 - (label ? 16 : 0), rad);
  ctx.fillStyle = rgbToHex(rgb);
  ctx.fill();
  ctx.save();
  roundRect(ctx, pad, pad, W - pad * 2, H - pad * 2 - (label ? 16 : 0), rad);
  ctx.clip();
  for (let i = 0; i < 120; i++) {
    const c = shade(rgb, (rnd() - 0.5) * 30);
    ctx.fillStyle = `rgba(${c[0]},${c[1]},${c[2]},${0.05 + rnd() * 0.12})`;
    ctx.fillRect(pad + rnd() * (W - pad * 2), pad + rnd() * (H - pad * 2), 1 + rnd() * 3, 1 + rnd() * 3);
  }
  ctx.restore();
  ctx.strokeStyle = 'rgba(60,48,30,0.4)';
  ctx.lineWidth = 1.5;
  roundRect(ctx, pad, pad, W - pad * 2, H - pad * 2 - (label ? 16 : 0), rad);
  ctx.stroke();
  if (label) {
    ctx.fillStyle = '#3A352C';
    ctx.font = '12px "Noto Serif SC", "Songti SC", serif';
    ctx.textAlign = 'center';
    ctx.fillText(label, W / 2, H - 6);
  }
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

// 把左右两张真实画片并置到一张合成画布（导出/总览用）。
export function compositeSheets(targetCanvas, leftCanvas, rightCanvas, gap = 10) {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const w = leftCanvas.clientWidth || leftCanvas.width / dpr;
  const h = leftCanvas.clientHeight || leftCanvas.height / dpr;
  targetCanvas.width = Math.round((w * 2 + gap) * dpr);
  targetCanvas.height = Math.round(h * dpr + 40 * dpr);
  const ctx = targetCanvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.fillStyle = '#E9E2D0';
  ctx.fillRect(0, 0, w * 2 + gap, h + 40);
  ctx.drawImage(leftCanvas, 0, 10, w, h);
  ctx.drawImage(rightCanvas, w + gap, 10, w, h);
  ctx.fillStyle = 'rgba(58,53,44,0.85)';
  ctx.font = '15px "Noto Serif SC", serif';
  ctx.textAlign = 'center';
  ctx.fillText('左画片 · 左半壁画', w / 2, h + 32);
  ctx.fillText('右画片 · 右半壁画', w + gap + w / 2, h + 32);
  return targetCanvas;
}
