// 作画屏：契约条、两席画案（真实 Canvas）、调色/封存、唯一试印色片抉择、交罐、工序台账。
import { h, toast } from './dom.js';
import {
  paintBlock, paintRightSeam, retouchSeam, sealBlockRecipe,
  useProofSwatch, handoffToRight, exchangeContracts, dryPaintings,
  previewProof, compensateRecipe, wetColor, driedOnPaper, rgbToHex, de,
} from './engine.js';
import {
  BLOCKS, BLOCK_MAP, SEAT_BLOCKS, CONTRACTS, TIMING, PIGMENT_MAP, PAPER_MAP,
} from './data.js';
import { renderSheet, drawColorChip, sheetRect, sampleBlock, sheetHeightForWidth } from './render.js';

// 依据某席当前轮换到的颜料匣，为景块生成一套好看的建议配比。
export function suggestedRecipe(run, block) {
  if (block.kind === 'seam') return run.jar.recipe.map((x) => ({ ...x }));
  const group = run.paletteChoice[block.seat];
  const ids = ['GA', 'GB'].includes(group)
    ? (group === 'GA' ? ['hua', 'shiLv', 'zhe'] : ['teng', 'zhu', 'bai'])
    : ['zhe', 'teng', 'hua'];
  const patterns = { L1: [0.55, 0.3, 0.15], L2: [0.2, 0.55, 0.25], L3: [0.15, 0.25, 0.6],
    R1: [0.55, 0.3, 0.15], R2: [0.2, 0.55, 0.25], R3: [0.15, 0.25, 0.6] };
  const ratios = patterns[block.id] || [0.4, 0.4, 0.2];
  return ids.map((pid, i) => ({ pigment: pid, w: ratios[i] })).filter((x) => x.w > 0);
}

export function ensureMix(app) {
  const id = app.selectedBlock;
  if (app.mixFor === id && app.mix) return app.mix;
  const block = app.run.blocks[id];
  app.mix = block.recipe ? block.recipe.map((x) => ({ ...x })) : suggestedRecipe(app.run, BLOCK_MAP[id]);
  app.mixFor = id;
  return app.mix;
}

export function renderPainting(app) {
  const run = app.run;
  const stage = h('div', { class: 'cw-stage' });
  stage.appendChild(renderContractBar(app));

  const layout = h('div', { class: 'paint-layout' });
  layout.appendChild(renderDesk(app));
  layout.appendChild(renderSidePanel(app));
  stage.appendChild(layout);

  // 试印台 / 试印结果
  if (run.blocks.SL.painted && !run.swatch.used) stage.appendChild(renderProofStage(app));
  if (run.swatch.used) stage.appendChild(renderProofResult(app));

  // 交罐与晾干行动条
  stage.appendChild(renderActionBar(app));
  return stage;
}

// ---------------- 契约条 ----------------
function renderContractBar(app) {
  const run = app.run;
  const bar = h('div', { class: 'contract-bar' });
  for (const seat of ['L', 'R']) {
    const cid = run.contracts[seat];
    const c = CONTRACTS[cid];
    bar.appendChild(h('div', { class: `contract-slot holder-${seat}` }, [
      h('div', { class: 'cs-seat' }, seat === 'L' ? '左队 · 左画片' : '右队 · 右画片'),
      h('h4', {}, `${c.glyph} ${c.name.split(' · ')[1]}`),
      h('p', {}, c.promise),
    ]));
  }
  const swapWrap = h('div', { class: 'contract-swap-wrap' }, [
    h('button', {
      class: 'btn azurite contract-swap-btn', 'data-test': 'swap-contract',
      onclick: () => app.act(() => exchangeContracts(run), '两份契约已交换：结算按交换后的最终归属判定（历史留痕）'),
    }, `⇄ 交换契约${run.contractHistory.length ? `（已换 ${run.contractHistory.length} 次）` : ''}`),
  ]);
  bar.insertBefore(swapWrap, bar.children[1]);
  return bar;
}

// ---------------- 画案 ----------------
function renderDesk(app) {
  const run = app.run;
  const seat = app.seatTab;
  const card = h('div', { class: 'card desk-card' });

  const tabs = h('div', { class: 'seat-tabs' });
  for (const s of ['L', 'R']) {
    const locked = s === 'R' && !run.handoffDone;
    const tab = h('button', {
      class: `seat-tab ${s}${seat === s ? ' active' : ''}${locked ? ' locked' : ''}`,
      'data-test': `seat-tab-${s}`,
      onclick: () => { app.seatTab = s; app.selectedBlock = SEAT_BLOCKS[s][0]; app.mixFor = null; app.render(); },
    }, `${s === 'L' ? '左席画案' : '右席画案'}${locked ? ' 🔒' : ''}`);
    tabs.appendChild(tab);
  }

  const remain = run.wet.deadline != null ? run.wet.deadline - run.clock : TIMING.WET_WINDOW;
  const wetStatus = !run.wet.startClock ? '左缝未起笔'
    : run.wet.joined ? '湿接成功'
      : run.wet.missed ? '已失时限 · 干接硬边'
        : remain < 12 ? '湿接窗口将闭' : '湿接计时中';
  const clock = h('div', { class: `clock-pill${run.wet.startClock && !run.wet.joined && !run.wet.missed && remain < 12 ? ' urgent' : ''}` }, [
    `工序钟 ${run.clock} 工秒`, '｜', wetStatus,
  ]);
  card.appendChild(h('div', { class: 'desk-topbar' }, [tabs, clock]));

  if (run.wet.startClock) {
    const pct = Math.max(0, Math.min(100, (remain / TIMING.WET_WINDOW) * 100));
    card.appendChild(h('div', { class: 'wet-meter-wrap' }, [
      h('div', { class: 'wet-meter-label' }, [
        h('span', {}, `左缝湿接时限（窗口 ${TIMING.WET_WINDOW} 工秒）`),
        h('span', {}, `余量 ${Math.max(0, Math.round(remain))} 工秒`),
      ]),
      h('div', { class: 'wet-meter' }, h('i', { class: remain < 12 && !run.wet.joined ? 'danger' : '', style: `width:${pct}%` })),
    ]));
  }

  const box = h('div', { class: 'sheet-canvas-box' });
  const canvas = h('canvas', { 'data-test': `sheet-canvas-${seat}` });
  canvas.style.width = '100%';
  box.appendChild(canvas);
  card.appendChild(box);

  const hint = h('div', { class: 'sheet-hint' }, seat === 'L'
    ? '左席只见左半：点按画块可直接落笔；也可在右侧选块、调色后点「落笔上纸」。左缝口落下湿笔后，试印抉择即出现。'
    : run.handoffDone
      ? '右席已接罐：绘制右半三块景与右缝口；若左缝湿接窗口未闭，右缝落笔会自动判为湿接。'
      : '右席半壁在交罐轮换后开启：请先在下方试印台处置唯一色片并交罐。');
  card.appendChild(hint);

  // 锁定遮罩提示（右席未交罐）
  if (seat === 'R' && !run.handoffDone) {
    const cover = h('div', { style: 'position:relative' });
    box.style.position = 'relative';
    const mask = h('div', {
      style: 'position:absolute;inset:10px;border-radius:4px;background:rgba(44,40,32,.55);display:grid;place-items:center;color:#f0e7d0;font-family:var(--serif);font-size:18px;letter-spacing:3px;text-align:center;padding:20px;pointer-events:none',
    }, '右席半壁暂遮<br/>交罐换席后开启');
    mask.innerHTML = '右席半壁暂遮<br/>交罐换席后开启';
    box.appendChild(mask);
  }

  requestAnimationFrame(() => {
    drawSheet(app, canvas, seat);
    canvas.addEventListener('click', (e) => {
      const id = hitBlock(canvas, e, seat);
      if (!id) return;
      app.selectedBlock = id;
      app.mixFor = null;
      commitSelected(app, id);
    });
    canvas.addEventListener('mousemove', (e) => {
      const id = hitBlock(canvas, e, seat);
      if (id !== app.hoverBlock) { app.hoverBlock = id; drawSheet(app, canvas, seat); canvas.style.cursor = id ? 'pointer' : 'crosshair'; }
    });
  });
  return card;
}

function drawSheet(app, canvas, seat) {
  const w = canvas.clientWidth || 480;
  renderSheet(canvas, app.run, seat, {
    hoverId: app.hoverBlock && app.selectedBlock ? app.hoverBlock : null,
    width: w,
    height: sheetHeightForWidth(w),
  });
}

function hitBlock(canvas, e, seat) {
  const rect = canvas.getBoundingClientRect();
  if (!rect.width) return null;
  const x = e.clientX - rect.left, y = e.clientY - rect.top;
  for (const def of BLOCKS.filter((b) => b.seat === seat)) {
    const r = sheetRect(def, seat, rect.width, rect.height);
    if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return def.id;
  }
  return null;
}

// ---------------- 右侧面板：块列表 + 调色 + 封存 ----------------
function renderSidePanel(app) {
  const run = app.run;
  const seat = app.seatTab;
  const panel = h('div', { class: 'side-panel' });

  // 画块清单
  const listBox = h('div', { class: 'panel-box' });
  listBox.appendChild(h('h3', {}, '本席画块（点击选择）'));
  const list = h('div', { class: 'block-list' });
  for (const id of SEAT_BLOCKS[seat]) {
    const b = run.blocks[id];
    const selected = app.selectedBlock === id;
    const state = b.sealedRecipe ? '配方已封' : b.painted ? '已落笔' : '未画';
    const dotColor = b.painted ? rgbHexSafe(b.finalRgb || b.wetRgb) : 'repeating-linear-gradient(45deg,#d8c9a3,#d8c9a3 4px,#efe6cd 4px,#efe6cd 8px)';
    const btn = h('button', {
      class: `block-btn${selected ? ' selected' : ''}${b.painted ? ' done' : ''}${b.sealedRecipe ? ' sealed' : ''}`,
      'data-test': `block-${id}`,
      onclick: () => { app.selectedBlock = id; app.mixFor = null; app.render(); },
    }, [
      h('span', { class: 'b-dot', style: `background:${dotColor}` }),
      h('span', {}, b.name),
      h('span', { class: 'b-state' }, state),
    ]);
    list.appendChild(btn);
  }
  listBox.appendChild(list);
  panel.appendChild(listBox);

  // 调色与落笔
  const mixBox = h('div', { class: 'panel-box', 'data-test': 'mixer-box' });
  const block = run.blocks[app.selectedBlock];
  const mix = ensureMix(app);
  mixBox.appendChild(h('h3', {}, `调色落笔 · ${block.name}`));
  mixBox.appendChild(h('div', { class: 'muted small', style: 'margin-bottom:8px' },
    `底纸：${PAPER_MAP[run.paperChoice[block.seat]].name}（${PAPER_MAP[run.paperChoice[block.seat]].tintHex}）${block.kind === 'seam' ? '　｜　缝口接色应对罐底样' : ''}`));

  const swatches = h('div', { class: 'mixer-swatches' });
  const availablePigments = block.kind === 'seam'
    ? Object.keys(PIGMENT_MAP)
    : (run.paletteChoice[block.seat] === 'GA' ? ['hua', 'shiLv', 'zhe'] : ['teng', 'zhu', 'bai']);
  for (const pid of availablePigments) {
    const p = PIGMENT_MAP[pid];
    const active = mix.some((x) => x.pigment === pid);
    swatches.appendChild(h('button', {
      class: `mix-pig${active ? ' active' : ''}`, title: `${p.name}（点击加入/移出）`,
      'data-test': `mix-pig-${pid}`,
      style: `background:${p.hex}`,
      onclick: () => {
        const idx = app.mix.findIndex((x) => x.pigment === pid);
        if (idx >= 0) app.mix.splice(idx, 1);
        else app.mix.push({ pigment: pid, w: 0.6 });
        app.render();
      },
    }));
  }
  mixBox.appendChild(swatches);

  const sliders = h('div', {});
  for (const item of [...mix]) {
    const p = PIGMENT_MAP[item.pigment];
    const row = h('div', { class: 'recipe-row', style: 'grid-template-columns:84px 1fr 48px' }, [
      h('span', { class: 'pig-name' }, [h('span', { class: 'pig-dot', style: `background:${p.hex};width:16px;height:16px` }), p.name]),
      h('input', {
        type: 'range', min: '0.05', max: '1', step: '0.05', value: String(item.w),
        'data-test': `mix-weight-${item.pigment}`,
        oninput: (e) => { item.w = Number(e.target.value); label.textContent = item.w.toFixed(2); updatePreview(); },
      }),
      h('span', { class: 'w-val' }, item.w.toFixed(2)),
    ]);
    const label = row.querySelector('.w-val');
    sliders.appendChild(row);
  }
  mixBox.appendChild(sliders);

  const preview = h('div', { class: 'mix-preview' });
  const chip = h('canvas', { class: 'chip', 'data-test': 'mix-preview-chip' });
  const meta = h('div', { class: 'mp-meta' });
  preview.append(chip, meta);
  mixBox.appendChild(preview);

  if (block.kind === 'seam') {
    const corrRow = h('div', { class: 'btn-row', style: 'margin:6px 0 10px' });
    corrRow.appendChild(h('button', {
      class: 'btn ghost sm', 'data-test': 'mix-jar-reset',
      onclick: () => { app.mix = run.jar.recipe.map((x) => ({ ...x })); app.mixFor = app.selectedBlock; app.render(); },
    }, '用罐原配方'));
    corrRow.appendChild(h('button', {
      class: 'btn azurite sm', 'data-test': 'mix-auto-correct',
      onclick: () => {
        const target = run.jar.bottomSample;
        const res = compensateRecipe(run.jar.recipe, run.paperChoice[block.seat], target);
        app.mix = res.recipe; app.mixFor = app.selectedBlock;
        app.render();
        toast(`校正配方对该纸干后 ΔE≈${res.de}（逼近罐底样 ${run.jar.bottomHex}）`, 'ok');
      },
    }, '智能校正到罐底样'));
    mixBox.appendChild(corrRow);
  }

  const canPaint = block.seat === run.activeSeat;
  const applyLabel = !block.painted ? '落笔上纸' : block.kind === 'seam' ? '湿笔回校此缝口' : '重笔上纸';
  mixBox.appendChild(h('button', {
    class: 'btn primary block', 'data-test': 'apply-paint', disabled: !canPaint || mix.length === 0,
    onclick: () => commitSelected(app, app.selectedBlock),
  }, canPaint ? applyLabel : `需由${run.activeSeat === 'L' ? '左席' : '右席'}当前操作（请切换画案/先交罐）`));
  mixBox.appendChild(h('button', {
    class: 'btn ghost block', style: 'margin-top:8px', 'data-test': 'seal-block',
    disabled: !block.painted,
    onclick: () => app.act(() => sealBlockRecipe(run, app.selectedBlock), `已封存「${block.name}」配方，可在结算时重制复测`),
  }, block.sealedRecipe ? '重新封存此块配方' : '封存此块配方（契约乙）'));
  if (!canPaint) mixBox.appendChild(h('p', { class: 'muted small', style: 'margin:8px 0 0;color:var(--cinnabar-deep)' }, '当前执席为另一席；本块仅供查看。'));
  panel.appendChild(mixBox);

  // 台账
  const ledgerBox = h('div', { class: 'panel-box' });
  ledgerBox.appendChild(h('h3', {}, '工序与材料台账'));
  const ledger = h('div', { class: 'ledger', 'data-test': 'ledger' });
  const entries = run.actions.slice(-40);
  for (const e of entries) {
    const cls = ['proof', 'wet-start', 'wet-join', 'wet-miss', 'contract-exchange', 'settle', 'jar-seal', 'rotate'].includes(e.type) ? e.type : '';
    ledger.appendChild(h('div', { class: 'ledger-entry' }, [
      h('span', { class: 'le-clock' }, `${e.t}″`),
      h('span', { class: `le-type ${cls}` }, typeLabel(e.type)),
      h('span', {}, e.detail),
    ]));
  }
  ledgerBox.appendChild(ledger);
  panel.appendChild(ledgerBox);

  requestAnimationFrame(() => {
    const wet = wetColor(mix);
    const dry = driedOnPaper(mix, run.paperChoice[block.seat]);
    drawColorChip(chip, dry, '干后预测');
    let metaHtml = `湿色 <b>${rgbToHex(wet)}</b><br/>干后（${PAPER_MAP[run.paperChoice[block.seat]].name}）<b>${rgbToHex(dry)}</b>`;
    if (block.kind === 'seam' && run.jar.bottomSample) {
      const d = de(dry, run.jar.bottomSample);
      metaHtml += `<br/>对罐底样 ΔE <b style="color:${d <= 6 ? 'var(--malachite)' : d <= 12 ? 'var(--gold)' : 'var(--cinnabar)'}">${d}</b>`;
    }
    meta.innerHTML = metaHtml;
    const el = ledgerBox.querySelector('.ledger');
    if (el) el.scrollTop = el.scrollHeight;
    // 滑块实时预览
    window.__covenantUpdatePreview = () => {
      const m = ensureMix(app);
      const d2 = driedOnPaper(m, run.paperChoice[block.seat]);
      drawColorChip(chip, d2, '干后预测');
      let html = `湿色 <b>${rgbToHex(wetColor(m))}</b><br/>干后 <b>${rgbToHex(d2)}</b>`;
      if (block.kind === 'seam' && run.jar.bottomSample) html += `<br/>对罐底样 ΔE <b>${de(d2, run.jar.bottomSample)}</b>`;
      meta.innerHTML = html;
    };
  });
  return panel;
}

function updatePreview() { if (window.__covenantUpdatePreview) window.__covenantUpdatePreview(); }

function rgbHexSafe(rgb) { return rgb ? rgbToHex(rgb) : '#ddd'; }
function typeLabel(t) {
  return ({ create: '开局', phase: '阶段', material: '选料', rotate: '轮换', 'jar-seal': '封罐',
    'contract-exchange': '换约', paint: '落笔', retouch: '回校', 'recipe-seal': '封方',
    proof: '试印', 'proof-result': '试印', 'proof-skip': '试印', handoff: '交罐',
    'seat-switch': '换席', 'wet-start': '湿接', 'wet-join': '湿接', 'wet-miss': '失时',
    dry: '晾干', settle: '结算', 'opening-edit': '开场' })[t] || '工序';
}

// ---------------- 动作提交 ----------------
function commitSelected(app, id) {
  const run = app.run;
  const block = run.blocks[id];
  if (!block) return;
  if (block.seat !== run.activeSeat) { toast('当前执席不能绘制另一席的画块', 'error'); return; }
  const mix = ensureMix(app);
  if (!mix.length) { toast('调色盅为空：至少加入一种颜料', 'error'); return; }
  try {
    if (id === 'SR' && !block.painted) {
      paintRightSeam(run, mix);
      toast(run.wet.joined ? '右缝在湿接窗口内接上：中缝晕染相连' : '右缝落笔时已过时限：中缝干接留硬边', run.wet.joined ? 'ok' : 'error', 4200);
    } else if (id === 'SL' && !block.painted) {
      paintBlock(run, 'SL', mix);
      toast('左缝湿笔落下，湿接时限开始计时', 'ok');
    } else if (block.kind === 'seam' && block.painted) {
      retouchSeam(run, block.seat, mix);
      toast(`已用校正配方湿笔回校${block.name}`);
    } else {
      paintBlock(run, id, mix);
      toast(`${block.name} 已落笔（干后预算色 ${rgbToHex(block.finalRgb)}）`, 'ok');
    }
    app.mixFor = null;
    app.saveDraft();
    app.render();
  } catch (e) { toast(e.message, 'error', 4200); }
}

// ---------------- 试印台 ----------------
function renderProofStage(app) {
  const run = app.run;
  const sec = h('div', { class: 'proof-stage', 'data-test': 'proof-stage' });
  sec.appendChild(h('h3', {}, '唯一一块试印色片 · 先试哪里？'));
  sec.appendChild(h('p', { class: 'muted', style: 'color:#d8cba4;margin:6px 0 0' },
    '色片只有一块，试印即消耗。试左半同案省时，湿接时限充足；试右半要跨席送片候干，耗时足以越过左半湿接窗口。选择会写入台账并影响结算。'));
  const grid = h('div', { class: 'proof-grid' });
  for (const target of ['L', 'R', 'skip']) {
    const p = previewProof(run, target);
    const isL = target === 'L', isR = target === 'R';
    const title = target === 'skip' ? '收存色片，不试印' : `在${isL ? '左半' : '右半'}余纸试印`;
    const desc = target === 'skip'
      ? '不获得任何试印色样，也不耗时；两缝均按罐原配方上纸。'
      : `试印成样落在${p.paper.name}上，与罐底样预测 ΔE≈${p.proofDE}。`;
    const handoffTail = TIMING.HANDOFF_COST + TIMING.SWITCH_SEAT_COST;
    const elapsedNote = `左缝起笔后已耗 ${p.elapsedNow} 工秒、交罐换席 ${handoffTail} 工秒`;
    const timing = target === 'skip'
      ? `${elapsedNote}；预计右缝起笔距左缝起笔 ${p.timeToSR}/${p.window} 工秒 → ${p.wetWouldJoin ? '湿接可成' : '湿接将失'}`
      : `试印耗 ${p.cost} 工秒；${elapsedNote}；预计右缝起笔距左缝起笔 ${p.timeToSR}/${p.window} 工秒 → ${p.wetWouldJoin ? '湿接可成' : '必错过左半湿接时限'}`;
    const card = h('button', {
      class: 'proof-option', type: 'button', 'data-test': `proof-${target}`,
      onclick: () => app.act(() => useProofSwatch(run, target),
        target === 'L' ? '色片已用于左半：测得左纸混色，可回校左缝/为右缝调校正色'
          : target === 'R' ? '色片已用于右半：右纸校色有据，但左半湿接时限已被消耗'
            : '色片已收存：失去试印校准'),
    }, [
      h('h4', {}, title),
      h('p', {}, desc),
      h('span', { class: 'cost' }, timing),
    ]);
    grid.appendChild(card);
  }
  sec.appendChild(grid);
  return sec;
}

function renderProofResult(app) {
  const run = app.run;
  const s = run.swatch;
  const sec = h('div', { class: 'card', style: 'margin-top:16px;border-left:5px solid var(--gold)' });
  const head = h('div', { class: 'swatch-chip-stage' });
  const physical = h('div', { class: `swatch-physical${s.used ? ' used' : ''}` }, [
    h('span', { class: 'one-tag' }, '唯一色片 · 已用'),
    h('canvas', { 'data-test': 'proof-chip-canvas' }),
  ]);
  head.appendChild(physical);
  const info = h('div', { style: 'flex:1;min-width:240px' });
  if (s.target === 'skip') {
    info.appendChild(h('h3', { style: 'font-size:17px;margin-bottom:6px' }, '色片收存未试'));
    info.appendChild(h('p', { class: 'muted' }, '本局没有试印成样；缝口颜色完全按罐配方与各席底纸自然混色。'));
  } else {
    info.appendChild(h('h3', { style: 'font-size:17px;margin-bottom:6px' },
      `试印于${s.target === 'L' ? '左半' : '右半'} · ${PAPER_MAP[run.paperChoice[s.target]].name}`));
    info.appendChild(h('div', { class: 'stat-line' }, [h('span', {}, '试印干色'), h('b', {}, s.proofHex)]));
    info.appendChild(h('div', { class: 'stat-line' }, [h('span', {}, '罐底留样'), h('b', {}, run.jar.bottomHex)]));
    info.appendChild(h('div', { class: 'stat-line' }, [h('span', {}, '复测色差'), h('b', { style: `color:${s.proofDE <= 6 ? 'var(--malachite)' : s.proofDE <= 12 ? 'var(--gold)' : 'var(--cinnabar)'}` }, `ΔE ${s.proofDE}`)]));
    info.appendChild(h('p', { class: 'muted small', style: 'margin-top:8px' }, s.target === 'L'
      ? '同案试印耗时短，湿接窗口仍在：可回选「左缝口」用校正配方湿笔回校，或选「右缝口」用智能校正逼近其底纸。'
      : '跨席试印耗去 34 工秒，左缝湿接窗口已难以保全；可凭试印色样精确校正右缝，但中缝大概率为干接硬边。'));
  }
  head.appendChild(info);
  sec.appendChild(head);

  if (!run.handoffDone) {
    sec.appendChild(h('div', { class: 'btn-row', style: 'margin-top:14px' }, [
      h('button', {
        class: 'btn primary', 'data-test': 'handoff',
        onclick: () => {
          const w = handoffToRight(run);
          app.seatTab = 'R'; app.selectedBlock = 'R1'; app.mixFor = null;
          app.saveDraft(); app.render();
          toast(`共享罐与台账已交右席（工序钟 ${w.clock} 工秒）`, 'ok');
        },
      }, '交罐换席 · 右席就案 →'),
    ]));
  } else {
    sec.appendChild(h('div', { class: 'tag green', style: 'margin-top:12px;font-size:13px' }, '已完成交罐换席，右席作画中'));
  }
  requestAnimationFrame(() => {
    const cv = physical.querySelector('canvas');
    if (s.proofRgb) drawColorChip(cv, s.proofRgb, `${s.target === 'L' ? '左' : '右'}纸试印`);
    else drawColorChip(cv, run.jar.bottomSample, '色片未试');
  });
  return sec;
}

// ---------------- 底部行动条 ----------------
function renderActionBar(app) {
  const run = app.run;
  const painted = BLOCKS.filter((b) => run.blocks[b.id].painted).length;
  const sealed = BLOCKS.filter((b) => run.blocks[b.id].sealedRecipe).length;
  const allPainted = painted === BLOCKS.length;
  const bar = h('div', { class: 'card', style: 'margin-top:18px;display:flex;gap:18px;align-items:center;flex-wrap:wrap' });
  bar.appendChild(h('div', { style: 'flex:1;min-width:260px' }, [
    h('div', { class: 'stat-line' }, [h('span', {}, '八块画片落笔'), h('b', { 'data-test': 'progress-paint' }, `${painted}/8`)]),
    h('div', { class: 'stat-line' }, [h('span', {}, '配方封存（契约乙复测依据）'), h('b', { 'data-test': 'progress-seal' }, `${sealed}/8`)]),
    h('div', { class: 'stat-line' }, [h('span', {}, '试印色片 / 交罐'), h('b', {}, `${run.swatch.used ? '已处置' : '待处置'} / ${run.handoffDone ? '已交罐' : '未交罐'}`)]),
  ]));
  bar.appendChild(h('button', {
    class: 'btn malachite', style: 'font-size:16px;padding:14px 30px', 'data-test': 'dry',
    disabled: !allPainted,
    onclick: () => app.act(() => dryPaintings(run), '八块齐备，入晾架晾干…'),
  }, allPainted ? '晾干 · 并置真实画片 →' : `还差 ${8 - painted} 块落笔`));
  return bar;
}

// 结算屏需要的真实采样（供 screen-reveal 使用）
export function sampleAllSheets(app, canvasL, canvasR) {
  const samples = {};
  for (const b of BLOCKS) {
    const cv = b.seat === 'L' ? canvasL : canvasR;
    samples[b.id] = sampleBlock(cv, app.run, b.id);
  }
  return samples;
}
