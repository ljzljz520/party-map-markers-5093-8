// 双队传画的接色公约 —— 纯逻辑引擎（无 DOM）。
// 浏览器 UI、Node 自检、对照件生成脚本共用本模块，保证「操作—采样—结算」同一套规则。

import {
  PAPERS, PAPER_MAP, PIGMENT_MAP, PALETTE_MAP, DEFAULT_JAR_RECIPE,
  BLOCKS, BLOCK_MAP, SEAT_BLOCKS, CONTRACTS, TIMING, THRESHOLDS,
} from './data.js';

export const clamp = (v, lo = 0, hi = 255) => Math.max(lo, Math.min(hi, v));
export const round1 = (v) => Math.round(v * 10) / 10;

export function hexToRgb(hex) {
  const h = hex.replace('#', '');
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}
export function rgbToHex([r, g, b]) {
  const h = (v) => clamp(Math.round(v)).toString(16).padStart(2, '0');
  return `#${h(r)}${h(g)}${h(b)}`;
}
export function mixWeights(recipe) {
  const total = recipe.reduce((s, x) => s + x.w, 0) || 1;
  const out = [0, 0, 0];
  for (const item of recipe) {
    const rgb = PIGMENT_MAP[item.pigment].rgb;
    const w = item.w / total;
    for (let i = 0; i < 3; i++) out[i] += rgb[i] * w;
  }
  return out.map((v) => clamp(v));
}
export function recipeKey(recipe) {
  return recipe
    .map((x) => `${x.pigment}:${round1(x.w)}`)
    .sort()
    .join('|');
}

// 干缩：水彩/颜料干后整体略浅、略冷一点点（罐底残样与纸上共同经历的干化）。
const DRY_SHIFT = [12, 14, 18];
const JAR_RESIDUE_PAPER = { tint: [232, 226, 210], strength: 0.05, shift: [0, 0, 0] };

// 颜料配比 -> 湿色（罐中/笔上所见）。
export const wetColor = (recipe) => mixWeights(recipe);

// 颜料配比 -> 在指定底纸上晾干后的真实色（渲染器与复测都以此为准）。
export function driedOnPaper(recipeOrRgb, paperIdOrPaper) {
  const paper = typeof paperIdOrPaper === 'string' ? PAPER_MAP[paperIdOrPaper] : paperIdOrPaper;
  const isRgb = Array.isArray(recipeOrRgb) && typeof recipeOrRgb[0] === 'number';
  const wet = isRgb ? recipeOrRgb : mixWeights(recipeOrRgb);
  const dry = wet.map((c, i) => clamp(c + DRY_SHIFT[i]));
  const k = paper.strength;
  const out = dry.map((c, i) => clamp(c * (1 - k) + paper.tint[i] * k + paper.shift[i]));
  return out.map((v) => Math.round(v));
}

// 罐底留样：共享预调色在罐底残垢上干后的色样（复测基准，封罐时定格）。
export function jarBottomSample(jarRecipe) {
  return driedOnPaper(jarRecipe, JAR_RESIDUE_PAPER);
}

// sRGB -> Lab（D65），用于真实色差 ΔE76。
export function rgbToLab([r, g, b]) {
  const srgb = [r, g, b].map((v) => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  const [lr, lg, lb] = srgb;
  let x = (lr * 0.4124564 + lg * 0.3575761 + lb * 0.1804375) / 0.95047;
  let y = lr * 0.2126729 + lg * 0.7151522 + lb * 0.0721785;
  let z = (lr * 0.0193339 + lg * 0.119192 + lb * 0.9503041) / 1.08883;
  const f = (t) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
  const fx = f(x), fy = f(y), fz = f(z);
  return [116 * fy - 16, 500 * (fx - fy), 200 * (fy - fz)];
}
export function deltaE(a, b) {
  const la = rgbToLab(a), lb = rgbToLab(b);
  return Math.sqrt((la[0] - lb[0]) ** 2 + (la[1] - lb[1]) ** 2 + (la[2] - lb[2]) ** 2);
}
export const de = (a, b) => Math.round(deltaE(a, b) * 10) / 10;

function scoreByDE(dE, stops) {
  if (dE <= stops[0][0]) return stops[0][1];
  for (let i = 1; i < stops.length; i++) {
    const [x1, y1] = stops[i - 1];
    const [x2, y2] = stops[i];
    if (dE <= x2) return Math.round(y1 + ((dE - x1) / (x2 - x1)) * (y2 - y1));
  }
  return stops[stops.length - 1][1];
}
const continuityScore = (dE) => scoreByDE(dE, [[0, 100], [4, 92], [8, 70], [14, 40], [22, 12], [30, 0]]);
const fidelityScore = (dE) => scoreByDE(dE, [[0, 100], [3, 94], [6, 82], [10, 62], [16, 34], [24, 8], [32, 0]]);
const blockScore = (dE) => scoreByDE(dE, [[0, 100], [4, 92], [8, 78], [14, 50], [22, 20], [30, 0]]);

// ---------- 运行状态 ----------

let RUN_SEQ = 0;
export function createRun(options = {}) {
  RUN_SEQ += 1;
  const run = {
    id: options.id || `covenant-${Date.now().toString(36)}-${RUN_SEQ}`,
    createdAt: new Date().toISOString(),
    phase: 'opening', // opening | setup | painting | drying | reveal
    openingEdited: false,
    openingDraft: null,
    // 备料：两席各自选定的底纸与颜料匣（轮换前的初始配对）
    paperChoice: { L: 'xuan', R: 'mi' },
    paletteChoice: { L: 'GA', R: 'GB' },
    rotations: 0,
    rotationLog: [],
    // 共享罐：上一作者预调配方，封罐时定格罐底样
    jar: {
      recipe: DEFAULT_JAR_RECIPE.map((x) => ({ ...x })),
      sealed: false,
      sealedAt: null,
      bottomSample: null,
      bottomHex: null,
    },
    // 契约初始归属：左席重缝色相连，右席重块色可重制；开画后可交换
    contracts: { L: 'seam', R: 'repro' },
    contractHistory: [],
    // 工序时钟（工秒）
    clock: 0,
    // 湿接
    wet: { startClock: null, deadline: null, slPaintedAt: null, srPaintedAt: null, joined: false, missed: false },
    // 唯一一块试印色片
    swatch: { used: false, target: null, cost: 0, atClock: null, proofRgb: null, proofHex: null, proofDE: null },
    activeSeat: 'L',
    handoffDone: false,
    blocks: {},
    actions: [],
    dried: false,
    dryAt: null,
    result: null,
    replayOf: options.replayOf || null,
  };
  for (const b of BLOCKS) {
    run.blocks[b.id] = {
      id: b.id, seat: b.seat, kind: b.kind, name: b.name, box: b.box,
      painted: false,
      recipe: null,            // 最近一次落笔使用的配方
      wetRgb: null,
      finalRgb: null,          // 晾干后该块的真实色（引擎预算，渲染器同式绘制）
      sealedRecipe: null,      // 契约乙封存的配方快照
      sealedAt: null,
      strokeCount: 0,
    };
  }
  log(run, 'create', '开局：双队传画的接色公约', { materials: { papers: run.paperChoice, palettes: run.paletteChoice } });
  return run;
}

export function log(run, type, detail, extra = {}) {
  const entry = { t: run.clock, wall: new Date().toISOString(), type, detail, ...extra };
  run.actions.push(entry);
  return entry;
}

export function cloneRun(run) {
  return JSON.parse(JSON.stringify(run));
}

// ---------- 开场 / 阶段 ----------

export function startSetup(run) {
  run.phase = 'setup';
  log(run, 'phase', '开场毕，进入备料立约');
  return run;
}
export function startPainting(run) {
  if (!run.jar.sealed) throw new Error('共享罐尚未封罐留底样，不能开画');
  if (run.rotations < 1) throw new Error('请先在轮换台执行一次「轮换颜料与印纸」');
  run.phase = 'painting';
  run.activeSeat = 'L';
  log(run, 'phase', '开画：左席作为上一作者先执半壁，契约已生效（开画后可交换）');
  return run;
}

// ---------- 备料操作 ----------

export function setPaperChoice(run, seat, paperId) {
  if (!PAPER_MAP[paperId]) throw new Error('未知底纸');
  if (run.phase === 'painting' || run.phase === 'drying' || run.phase === 'reveal') {
    throw new Error('开画后底纸已上案，不能更换；可在复演新局中重选');
  }
  run.paperChoice[seat] = paperId;
  log(run, 'material', `${seat === 'L' ? '左席' : '右席'}选定底纸：${PAPER_MAP[paperId].name}`, { seat, paper: paperId });
}
export function setPaletteChoice(run, seat, groupId) {
  if (!PALETTE_MAP[groupId]) throw new Error('未知颜料匣');
  if (run.phase !== 'setup' && run.phase !== 'opening') throw new Error('开画后颜料匣已轮换到位');
  run.paletteChoice[seat] = groupId;
  log(run, 'material', `${seat === 'L' ? '左席' : '右席'}选定颜料匣：${PALETTE_MAP[groupId].name}`, { seat, palette: groupId });
}

// 两席轮换颜料和印纸：两张纸、两个匣整体对调。返回轮换后的实际配对。
export function rotateMaterials(run) {
  if (run.phase !== 'setup' && run.phase !== 'opening') throw new Error('轮换只在备料阶段的交接台上执行');
  const p = run.paperChoice;
  const g = run.paletteChoice;
  [p.L, p.R] = [p.R, p.L];
  [g.L, g.R] = [g.R, g.L];
  run.rotations += 1;
  run.rotationLog.push({ n: run.rotations, pair: { papers: { ...p }, palettes: { ...g } }, at: run.rotations });
  log(run, 'rotate', `第 ${run.rotations} 次轮换：两席交换印纸与颜料匣`, {
    pairAfter: { papers: { ...p }, palettes: { ...g } },
  });
  return currentPairing(run);
}

// 轮换（含玩家重选）后，某席实际使用的纸与匣。
export function currentPairing(run) {
  return {
    papers: { ...run.paperChoice },
    palettes: { ...run.paletteChoice },
  };
}
export function seatPaper(run, seat) {
  return PAPER_MAP[run.paperChoice[seat]];
}
export function seatPalette(run, seat) {
  return PALETTE_MAP[run.paletteChoice[seat]];
}

// 预调共享罐（上一作者的动作；默认即开场指定配方，玩家可改配比）。
export function setJarRecipe(run, recipe) {
  if (run.jar.sealed) throw new Error('罐已封，配方定格；罐底样已留存');
  const clean = normalizeRecipe(recipe);
  run.jar.recipe = clean;
  return clean;
}
export function normalizeRecipe(recipe) {
  const items = (recipe || [])
    .filter((x) => x && PIGMENT_MAP[x.pigment] && Number(x.w) > 0)
    .map((x) => ({ pigment: x.pigment, w: Number(round1(x.w)) }));
  if (!items.length) throw new Error('至少保留一种颜料且配比大于 0');
  return items;
}
export function sealJar(run) {
  const recipe = normalizeRecipe(run.jar.recipe);
  run.jar.recipe = recipe;
  run.jar.sealed = true;
  run.jar.sealedAt = run.clock;
  const sample = jarBottomSample(recipe);
  run.jar.bottomSample = sample;
  run.jar.bottomHex = rgbToHex(sample);
  log(run, 'jar-seal', `封罐留底样：${recipe.map((x) => `${PIGMENT_MAP[x.pigment].name}${x.w}`).join(' / ')} → 罐底样 ${run.jar.bottomHex}`, {
    recipe, bottomSample: sample, bottomHex: run.jar.bottomHex,
  });
  return run.jar.bottomSample;
}

// ---------- 契约交换（开画后） ----------

export function exchangeContracts(run, by = 'player') {
  if (run.phase !== 'painting') throw new Error('契约只能在开画后交换');
  const before = { ...run.contracts };
  [run.contracts.L, run.contracts.R] = [run.contracts.R, run.contracts.L];
  run.contractHistory.push({
    n: run.contractHistory.length + 1,
    clock: run.clock,
    phase: run.phase,
    by,
    before,
    after: { ...run.contracts },
  });
  log(run, 'contract-exchange', `交换契约：左席改担《${CONTRACTS[run.contracts.L].name.split(' · ')[1]}》，右席改担《${CONTRACTS[run.contracts.R].name.split(' · ')[1]}》`, {
    history: run.contractHistory.at(-1),
  });
  return { ...run.contracts };
}

// ---------- 工序时钟 ----------

function spend(run, seconds, type, detail) {
  run.clock += seconds;
  if (detail) log(run, type, detail, { cost: seconds, clock: run.clock });
  return run.clock;
}

// ---------- 作画操作 ----------

// 在某块上以配方落笔（实际操作：混色 + 上纸）。返回该块湿色与预算干色。
export function paintBlock(run, blockId, recipe, options = {}) {
  if (run.phase !== 'painting') throw new Error('尚未开画');
  const block = run.blocks[blockId];
  if (!block) throw new Error('未知画块');
  const clean = normalizeRecipe(recipe);
  block.recipe = clean;
  block.wetRgb = wetColor(clean);
  block.finalRgb = driedOnPaper(clean, run.paperChoice[block.seat]);
  block.painted = true;
  block.strokeCount += options.strokes || 1;
  spend(run, TIMING.PAINT_BLOCK_COST, 'paint', `落笔 ${block.name}：${clean.map((x) => `${PIGMENT_MAP[x.pigment].name}${x.w}`).join('·')}（湿色 ${rgbToHex(block.wetRgb)}，预算干色 ${rgbToHex(block.finalRgb)}）`, {
    block: blockId, recipe: clean, wet: block.wetRgb, dry: block.finalRgb,
  });

  if (blockId === 'SL' && run.wet.startClock === null) {
    run.wet.startClock = run.clock - TIMING.PAINT_BLOCK_COST; // 起笔时刻（扣掉本次耗时）
    run.wet.slPaintedAt = run.wet.startClock;
    run.wet.deadline = run.wet.startClock + TIMING.WET_WINDOW;
    log(run, 'wet-start', `左缝口湿笔落下，湿接时限 ${TIMING.WET_WINDOW} 工秒（截止于钟点 ${run.wet.deadline}）`);
  }
  return block;
}

// 玩家在试印后对已湿的左缝回笔校正（用校正配方重上 S-L）。
export function retouchSeam(run, side, recipe) {
  const id = side === 'L' ? 'SL' : 'SR';
  const block = run.blocks[id];
  if (!block.painted) throw new Error('缝口尚未落底笔，不能回笔');
  const clean = normalizeRecipe(recipe);
  block.recipe = clean;
  block.wetRgb = wetColor(clean);
  block.finalRgb = driedOnPaper(clean, run.paperChoice[block.seat]);
  block.strokeCount += 1;
  spend(run, TIMING.RETOUCH_COST, 'retouch', `湿笔回校 ${block.name}，改用校正配方`, { block: id, recipe: clean });
  return block;
}

// 封存某块配方（契约乙的实际操作）。封存快照用于结算时的重制复测。
export function sealBlockRecipe(run, blockId) {
  const block = run.blocks[blockId];
  if (!block || !block.painted) throw new Error('该块尚未落笔，无配方可封');
  block.sealedRecipe = block.recipe.map((x) => ({ ...x }));
  block.sealedAt = run.clock;
  log(run, 'recipe-seal', `封存 ${block.name} 配方（${recipeKey(block.sealedRecipe)}），可供晾干后重制复测`, {
    block: blockId, recipe: block.sealedRecipe,
  });
  return block.sealedRecipe;
}

// 唯一一块试印色片：选择试左半 / 试右半 / 不试。
export function useProofSwatch(run, target) {
  if (run.swatch.used) throw new Error('色片只有一块，已经试印过');
  if (!run.blocks.SL.painted) throw new Error('须先落下左缝湿笔，才到试印抉择');
  if (target === 'skip') {
    run.swatch.used = true;
    run.swatch.target = 'skip';
    run.swatch.cost = TIMING.SKIP_PROOF_COST;
    run.swatch.atClock = run.clock;
    log(run, 'proof-skip', '把唯一色片收存不用：失去一次试印校准');
    return run.swatch;
  }
  if (target !== 'L' && target !== 'R') throw new Error('试印目标只能是左半或右半');
  const cost = target === 'L' ? TIMING.PROOF_LEFT_COST : TIMING.PROOF_RIGHT_COST;
  spend(run, cost, 'proof', `色片在${target === 'L' ? '左半余纸（同案，6 工秒）' : '右半余纸（跨席送片候干，34 工秒）'}试印`, {
    target, cost,
  });
  const paperId = run.paperChoice[target];
  const proofRgb = driedOnPaper(run.jar.recipe, paperId);
  run.swatch.used = true;
  run.swatch.target = target;
  run.swatch.cost = cost;
  run.swatch.atClock = run.clock;
  run.swatch.proofRgb = proofRgb;
  run.swatch.proofHex = rgbToHex(proofRgb);
  run.swatch.proofDE = de(proofRgb, run.jar.bottomSample);
  log(run, 'proof-result', `试印成样 ${run.swatch.proofHex}（${PAPER_MAP[paperId].name}），与罐底样 ${run.jar.bottomHex} 色差 ΔE=${run.swatch.proofDE}`, {
    proof: proofRgb, paper: paperId, de: run.swatch.proofDE,
  });
  return run.swatch;
}

// 交罐换席：把共享罐与台账交给右席。
export function handoffToRight(run) {
  if (run.handoffDone) return run;
  if (!run.swatch.used) throw new Error('请先在试印台处置唯一色片（试左/试右/收存）');
  spend(run, TIMING.HANDOFF_COST, 'handoff', '左席把共享罐、罐底样与配方台账交给右席（交罐换席）');
  run.handoffDone = true;
  run.activeSeat = 'R';
  log(run, 'seat-switch', '右席就案，开始右半作画');
  spend(run, TIMING.SWITCH_SEAT_COST, 'switch', '席位轮换就座（1 工秒）');
  return run;
}

// 右缝落笔时登记湿接是否仍在窗口内。应通过 paintBlock('SR', ...) 完成。
export function markSeamJoin(run) {
  if (run.blocks.SR.painted) {
    run.wet.srPaintedAt = run.blocks.SR ? run.clock - TIMING.PAINT_BLOCK_COST : run.clock;
    const t = run.wet.srPaintedAt;
    if (run.wet.deadline != null && t <= run.wet.deadline) {
      run.wet.joined = true;
      log(run, 'wet-join', `右缝在湿接窗口内接上（Δ钟点 ${t - run.wet.startClock}/${TIMING.WET_WINDOW}）：湿接成功，中缝晕染相连`);
    } else {
      run.wet.missed = true;
      log(run, 'wet-miss', `右缝落笔时已过湿接时限（Δ钟点 ${t - run.wet.startClock} > ${TIMING.WET_WINDOW}）：左缝已干，只能干接，中缝留硬边`);
    }
  }
  return run.wet;
}

// 便捷包装：右缝落笔并判定湿接。
export function paintRightSeam(run, recipe) {
  paintBlock(run, 'SR', recipe);
  markSeamJoin(run);
  return run.blocks.SR;
}

export function allBlocksPainted(run) {
  return BLOCKS.every((b) => run.blocks[b.id].painted);
}

// 晾干：所有预算干色已定；渲染器据此把湿色过渡为干色。
export function dryPaintings(run) {
  if (run.phase !== 'painting') throw new Error('当前阶段不能晾干');
  if (!allBlocksPainted(run)) throw new Error('还有画块未落笔，不能晾干并置');
  run.phase = 'drying';
  run.dried = true;
  run.dryAt = run.clock;
  for (const b of BLOCKS) {
    const blk = run.blocks[b.id];
    if (blk.recipe) blk.finalRgb = driedOnPaper(blk.recipe, run.paperChoice[blk.seat]);
  }
  log(run, 'dry', '两席画片入晾架：水分收干，纸色与颜料完成最终混色');
  return run;
}

// ---------- 结算 ----------

// samples: 可选，来自真实 Canvas 像素采样 { blockId: [r,g,b] }。
// 缺省时用引擎预算干色（Node 对照件 / 自检）。
export function settle(run, samples = null) {
  if (run.result) return run.result;
  const jar = run.jar.bottomSample;
  const sampled = (id) => {
    if (samples && samples[id]) return samples[id];
    return run.blocks[id].finalRgb;
  };
  const regionReport = {};
  for (const b of BLOCKS) {
    const blk = run.blocks[b.id];
    const real = sampled(b.id);
    const expected = blk.finalRgb || driedOnPaper(blk.recipe || run.jar.recipe, run.paperChoice[b.seat]);
    regionReport[b.id] = {
      id: b.id, name: b.name, seat: b.seat, kind: b.kind,
      paper: run.paperChoice[b.seat],
      recipe: blk.recipe,
      sealedRecipe: blk.sealedRecipe,
      expectedRgb: expected,
      realRgb: real,
      dE: de(real, expected),
    };
  }

  const sL = sampled('SL');
  const sR = sampled('SR');
  const seamPairDE = de(sL, sR);
  const jarDE_L = de(sL, jar);
  const jarDE_R = de(sR, jar);
  const jarDEAvg = round1((jarDE_L + jarDE_R) / 2);
  const continuity = continuityScore(seamPairDE);
  const jarFidelity = fidelityScore(jarDEAvg);
  const wetScore = run.wet.joined ? 100 : run.wet.missed ? 25 : 10;
  const seamScore = Math.round(0.45 * continuity + 0.35 * jarFidelity + 0.2 * wetScore);
  const seamPass = seamScore >= THRESHOLDS.seamPassScore && seamPairDE <= THRESHOLDS.seamMaxPairDE;

  // 契约乙：按席统计其 4 块的封存配方重制复测。
  const repro = {};
  for (const seat of ['L', 'R']) {
    const rows = SEAT_BLOCKS[seat].map((id) => {
      const blk = run.blocks[id];
      const row = regionReport[id];
      let remakeRgb = null;
      let remakeDE = null;
      let ok = false;
      if (blk.sealedRecipe) {
        remakeRgb = driedOnPaper(blk.sealedRecipe, run.paperChoice[seat]);
        remakeDE = de(remakeRgb, row.realRgb);
        ok = remakeDE <= THRESHOLDS.reproMaxBlockDE;
      }
      return {
        id, name: blk.name, sealed: !!blk.sealedRecipe,
        sealedKey: blk.sealedRecipe ? recipeKey(blk.sealedRecipe) : null,
        remakeRgb, remakeHex: remakeRgb ? rgbToHex(remakeRgb) : null,
        realHex: rgbToHex(row.realRgb),
        dE: remakeDE, ok,
        score: blk.sealedRecipe ? blockScore(remakeDE) : 0,
      };
    });
    const score = Math.round(rows.reduce((s, r) => s + r.score, 0) / rows.length);
    const allSealed = rows.every((r) => r.sealed);
    const allOk = rows.every((r) => r.ok);
    const avgDE = round1(rows.filter((r) => r.dE != null).reduce((s, r) => s + r.dE, 0) / Math.max(1, rows.filter((r) => r.dE != null).length));
    const pass = allSealed && allOk && score >= THRESHOLDS.reproPassScore;
    repro[seat] = { rows, score, allSealed, allOk, avgDE, pass };
  }

  // 按「结算时最终契约归属」判定每张画片/每队是否完成承诺（交换历史保留）。
  const verdicts = {};
  for (const seat of ['L', 'R']) {
    const contractId = run.contracts[seat];
    if (contractId === 'seam') {
      verdicts[seat] = {
        contract: 'seam', contractName: CONTRACTS.seam.name,
        pass: seamPass, score: seamScore,
        metrics: { pairDE: seamPairDE, jarDE_L, jarDE_R, jarDEAvg, continuity, jarFidelity, wetScore, joined: run.wet.joined },
        reasons: buildSeamReasons(run, { seamPass, seamPairDE, jarDEAvg }),
      };
    } else {
      const r = repro[seat];
      verdicts[seat] = {
        contract: 'repro', contractName: CONTRACTS.repro.name,
        pass: r.pass, score: r.score,
        metrics: { avgDE: r.avgDE, allSealed: r.allSealed, allOk: r.allOk, sealedCount: r.rows.filter((x) => x.sealed).length },
        reasons: buildReproReasons(r),
      };
    }
  }

  const fulfilled = ['L', 'R'].filter((s) => verdicts[s].pass);
  const result = {
    settledAt: new Date().toISOString(),
    clock: run.clock,
    jarBottomHex: run.jar.bottomHex,
    jarBottomRgb: jar,
    seam: {
      sLHex: rgbToHex(sL), sRHex: rgbToHex(sR),
      pairDE: seamPairDE, jarDEL: jarDE_L, jarDER: jarDE_R, jarDEAvg,
      continuity, jarFidelity, wetScore,
      joined: run.wet.joined, missed: run.wet.missed,
      startClock: run.wet.startClock, deadline: run.wet.deadline,
      srPaintedAt: run.wet.srPaintedAt,
      score: seamScore, pass: seamPass,
    },
    repro,
    regionReport,
    verdicts,
    fulfilledSeats: fulfilled,
    headline: buildHeadline(run, verdicts, fulfilled),
    contractHistory: run.contractHistory,
    swatch: { ...run.swatch, proofRgb: run.swatch.proofRgb || null },
    rotations: run.rotations,
  };
  run.result = result;
  run.phase = 'reveal';
  log(run, 'settle', `结算完成：${result.headline}`, { result });
  return result;
}

function buildSeamReasons(run, m) {
  const reasons = [];
  if (run.wet.joined) reasons.push(`湿接在时限内完成（右缝落笔钟点 ${run.wet.srPaintedAt} ≤ 截止 ${run.wet.deadline}），中缝晕染相连。`);
  else if (run.wet.missed) reasons.push(`错过左半湿接时限（${run.wet.srPaintedAt} > ${run.wet.deadline} 工秒），中缝为干接硬边。`);
  else reasons.push('未记录完整湿接过程。');
  reasons.push(`两缝口并置色差 ΔE=${m.seamPairDE}（阈值 ≤ ${THRESHOLDS.seamMaxPairDE}）。`);
  reasons.push(`两缝口对罐底样复测平均 ΔE=${m.jarDEAvg}。`);
  if (!m.seamPass) reasons.push('缝色综合分未达承诺线，或跨缝色差超出容差。');
  return reasons;
}
function buildReproReasons(r) {
  const reasons = [];
  reasons.push(`已封存配方 ${r.rows.filter((x) => x.sealed).length}/4 块；重制平均 ΔE=${r.avgDE}。`);
  for (const row of r.rows) {
    if (!row.sealed) reasons.push(`${row.name} 未封存配方，无法重制。`);
    else if (!row.ok) reasons.push(`${row.name} 重制 ΔE=${row.dE} 超过 ${THRESHOLDS.reproMaxBlockDE}。`);
  }
  if (r.pass) reasons.push('四块均可凭封存配方在同底纸上重制，颜色复测达标。');
  return reasons;
}
function buildHeadline(run, verdicts, fulfilled) {
  const name = (s) => (s === 'L' ? '左画片（左队）' : '右画片（右队）');
  if (fulfilled.length === 2) return `两张画片均完成承诺：${name('L')} 与 ${name('R')} 各自契约复测通过。`;
  if (fulfilled.length === 1) {
    const s = fulfilled[0];
    return `${name(s)}完成了《${CONTRACTS[verdicts[s].contract].name.split(' · ')[1]}》承诺；另一张画片未通过复测，可对照复盘后复演。`;
  }
  return '两张画片均未完成各自契约承诺：查看复测报告中的色差与工序记录，调整试印取舍与配方封存后复演。';
}

// ---------- 试印路径预判（不改变状态，供 UI 与复盘对照） ----------

export function previewProof(run, target) {
  // timeToSR 口径与 markSeamJoin 一致：预计「右缝起笔」距左缝起笔的工秒数
  // （右缝落笔本身的 PAINT_BLOCK_COST 发生在起笔判定之后，不计入）。
  const elapsed = run.wet.startClock != null ? run.clock - run.wet.startClock : 0;
  const proofCost = target === 'L' ? TIMING.PROOF_LEFT_COST : target === 'R' ? TIMING.PROOF_RIGHT_COST : 0;
  const timeToSR = elapsed + proofCost + TIMING.HANDOFF_COST + TIMING.SWITCH_SEAT_COST;
  if (target === 'skip') {
    return { target, cost: 0, elapsedNow: elapsed, timeToSR, window: TIMING.WET_WINDOW, wetWouldJoin: timeToSR <= TIMING.WET_WINDOW };
  }
  const paperId = run.paperChoice[target];
  const proofRgb = driedOnPaper(run.jar.recipe, paperId);
  return {
    target, cost: proofCost, elapsedNow: elapsed, timeToSR, window: TIMING.WET_WINDOW,
    wetWouldJoin: timeToSR <= TIMING.WET_WINDOW,
    proofRgb, proofHex: rgbToHex(proofRgb),
    proofDE: de(proofRgb, run.jar.bottomSample || jarBottomSample(run.jar.recipe)),
    paper: PAPER_MAP[paperId],
  };
}

// 求解：在给定底纸上，微调配方使干后色逼近目标色（供玩家「校正参考」与金局脚本使用）。
// 简单坐标下降：对各颜料权重做 ±步长搜索。
export function compensateRecipe(recipe, paperId, targetRgb, iterations = 60) {
  let best = normalizeRecipe(recipe).map((x) => ({ ...x }));
  const bestDE = () => deltaE(driedOnPaper(best, paperId), targetRgb);
  let bestD = bestDE();
  const pool = ['zhe', 'teng', 'hua', 'shiLv', 'zhu', 'bai'];
  for (let it = 0; it < iterations; it++) {
    let improved = false;
    for (const pid of pool) {
      const existing = best.find((x) => x.pigment === pid);
      for (const delta of [-0.08, 0.08, -0.02, 0.02]) {
        const trial = best.map((x) => ({ ...x }));
        if (existing) {
          existing.w = Math.max(0.02, round1(existing.w + delta));
        } else if (delta > 0) {
          trial.push({ pigment: pid, w: delta });
        } else continue;
        const norm = normalizeRecipe(trial);
        const d = deltaE(driedOnPaper(norm, paperId), targetRgb);
        if (d < bestD - 0.05) {
          best = norm; bestD = d; improved = true;
          break;
        }
      }
      if (improved) break;
    }
    if (!improved) break;
  }
  return { recipe: best, de: Math.round(bestD * 10) / 10, rgb: driedOnPaper(best, paperId) };
}

// 导出一份可序列化的材料台账（对照件用）。
export function materialManifest(run, result = run.result) {
  return {
    schema: 'two-team-color-covenant/material-manifest@1',
    runId: run.id,
    createdAt: run.createdAt,
    materials: {
      papers: {
        L: { id: run.paperChoice.L, name: PAPER_MAP[run.paperChoice.L].name, tintHex: PAPER_MAP[run.paperChoice.L].tintHex },
        R: { id: run.paperChoice.R, name: PAPER_MAP[run.paperChoice.R].name, tintHex: PAPER_MAP[run.paperChoice.R].tintHex },
      },
      palettes: {
        L: { id: run.paletteChoice.L, name: PALETTE_MAP[run.paletteChoice.L].name, pigments: PALETTE_MAP[run.paletteChoice.L].pigments },
        R: { id: run.paletteChoice.R, name: PALETTE_MAP[run.paletteChoice.R].name, pigments: PALETTE_MAP[run.paletteChoice.R].pigments },
      },
      rotations: run.rotations,
      rotationLog: run.rotationLog,
      jar: {
        recipe: run.jar.recipe,
        recipeText: run.jar.recipe.map((x) => `${PIGMENT_MAP[x.pigment].name} ${x.w}`).join(' / '),
        bottomSampleHex: run.jar.bottomHex,
      },
      swatch: { target: run.swatch.target, cost: run.swatch.cost, proofHex: run.swatch.proofHex, proofDE: run.swatch.proofDE },
      contractsFinal: { ...run.contracts },
      contractHistory: run.contractHistory,
      blocks: BLOCKS.map((b) => {
        const blk = run.blocks[b.id];
        return {
          id: b.id, name: b.name, seat: b.seat, paper: run.paperChoice[b.seat],
          recipe: blk.recipe, recipeText: blk.recipe ? blk.recipe.map((x) => `${PIGMENT_MAP[x.pigment].name} ${x.w}`).join(' / ') : null,
          sealed: !!blk.sealedRecipe,
          sealedRecipe: blk.sealedRecipe,
          finalHex: blk.finalRgb ? rgbToHex(blk.finalRgb) : null,
        };
      }),
      unusedReference: 'ref-old-seam（未参与任何选定）',
    },
    settlement: result ? {
      headline: result.headline,
      fulfilledSeats: result.fulfilledSeats,
      jarBottomHex: run.jar.bottomHex,
      seam: result.seam,
      verdicts: result.verdicts,
    } : null,
    actionCount: run.actions.length,
  };
}
