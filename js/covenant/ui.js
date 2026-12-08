// 传画工坊主控制器：持有本局运行状态、草稿持久化、阶段路由与全局动作。
import { h, toast, downloadText, downloadJson } from './dom.js';
import {
  createRun, startSetup, startPainting, setPaperChoice, setPaletteChoice,
  rotateMaterials, setJarRecipe, sealJar, exchangeContracts, dryPaintings,
  log, materialManifest,
} from '../covenant/engine.js';
import {
  PAPERS, PIGMENTS, PIGMENT_MAP, PALETTE_GROUPS, CONTRACTS, TIMING,
  DEFAULT_JAR_RECIPE,
} from '../covenant/data.js';
import { OPENING_TITLE, OPENING_SUBTITLE, OPENING_BEATS, OPENING_MD } from '../covenant/opening.js';
import { renderPainting } from './screen-paint.js';
import { renderReveal } from './screen-reveal.js';

const DRAFT_KEY = 'covenant-draft-v1';
const HISTORY_KEY = 'covenant-history-v1';

export function mountWorkshop(container, deps = {}) {
  const app = new WorkshopApp(container, deps);
  app.render();
  return app;
}

class WorkshopApp {
  constructor(container, deps) {
    this.container = container;
    this.deps = deps;
    this.run = this.loadDraft() || createRun();
    this.selectedBlock = 'L1';
    this.seatTab = 'L';
    this.mix = null;
    this.hoverBlock = null;
    this.drying = false;
    this.dryingTimer = null;
  }

  loadDraft() {
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (!raw) return null;
      const run = JSON.parse(raw);
      if (!run || !run.blocks || !run.jar) return null;
      if (run.phase === 'drying') { run.phase = 'reveal'; } // 刷新后跳过动画直接结算屏
      return run;
    } catch { return null; }
  }
  saveDraft() {
    try { localStorage.setItem(DRAFT_KEY, JSON.stringify(this.run)); } catch { /* 存储不可用时仅保留内存 */ }
  }
  recordHistory() {
    const r = this.run.result;
    if (!r) return;
    let list = [];
    try { list = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]'); } catch { list = []; }
    list.unshift({
      id: this.run.id, at: new Date().toISOString(),
      headline: r.headline, fulfilled: r.fulfilledSeats,
      seamScore: r.seam.score,
      contracts: { ...this.run.contracts },
      proof: this.run.swatch.target, rotations: this.run.rotations,
    });
    try { localStorage.setItem(HISTORY_KEY, JSON.stringify(list.slice(0, 20))); } catch { /* ignore */ }
  }

  show() { this.render(); }

  // 统一动作包装：引擎抛错时提示且不刷新；成功后持久化并重绘。
  act(fn, okMsg) {
    try {
      const ret = fn();
      this.saveDraft();
      this.render();
      if (okMsg) toast(okMsg, 'ok');
      return ret;
    } catch (e) {
      toast(e.message || '操作未完成', 'error', 4200);
      return null;
    }
  }

  startNew() {
    if (this.dryingTimer) clearTimeout(this.dryingTimer);
    this.run = createRun({ replayOf: this.run.id });
    this.selectedBlock = 'L1';
    this.seatTab = 'L';
    this.mix = null;
    this.drying = false;
    this.saveDraft();
    this.render();
    toast('新一局已开：材料与契约重新选择，未选参照仍只作参照', 'ok');
  }

  exportLedger() {
    downloadJson(`接色公约-材料台账-${this.run.id}.json`, materialManifest(this.run));
    toast('本局材料台账与结算已导出 JSON', 'ok');
  }

  render() {
    const r = this.run;
    this.container.innerHTML = '';
    this.container.appendChild(this.renderHeader());
    this.container.appendChild(this.renderStepper());
    let stage;
    if (r.phase === 'opening') stage = this.renderOpening();
    else if (r.phase === 'setup') stage = this.renderSetup();
    else if (r.phase === 'painting') stage = this.drying ? this.renderDrying() : renderPainting(this);
    else if (r.phase === 'drying') stage = this.renderDrying();
    else stage = renderReveal(this);
    this.container.appendChild(stage);
  }

  renderHeader() {
    const back = h('button', { class: 'btn ghost sm no-print', onclick: () => this.deps.goMap && this.deps.goMap() }, '← 组队地图');
    const ledgerBtn = h('button', { class: 'btn light sm no-print', onclick: () => this.exportLedger() }, '导出本局台账');
    const restart = h('button', { class: 'btn ghost sm no-print', onclick: () => {
      if (confirm('放弃当前本局并从开场重新开始？（已结算记录仍在对照件与历史中）')) this.startNew();
    } }, '复演/重开');
    return h('div', { class: 'cw-header' }, [
      h('div', {}, [
        h('h1', {}, OPENING_TITLE),
        h('div', { class: 'cw-sub' }, `${OPENING_SUBTITLE}　｜　本局 ${this.run.id.slice(-6)}`),
      ]),
      h('div', { class: 'btn-row no-print' }, [back, ledgerBtn, restart]),
    ]);
  }

  renderStepper() {
    const phases = [
      { key: 'opening', label: '开场对照' },
      { key: 'setup', label: '备料立约' },
      { key: 'painting', label: '两席作画' },
      { key: 'drying', label: '晾干并置' },
      { key: 'reveal', label: '复测揭晓' },
    ];
    const order = ['opening', 'setup', 'painting', 'drying', 'reveal'];
    const cur = this.drying ? 'drying' : this.run.phase;
    const curIdx = order.indexOf(cur);
    const bar = h('div', { class: 'stepper' });
    phases.forEach((p, i) => {
      const state = i < curIdx ? 'done' : i === curIdx ? 'active' : '';
      bar.appendChild(h('div', { class: `step-dot ${state}` }, [
        h('span', { class: 'num' }, state === 'done' ? '✓' : String(i + 1)),
        h('span', {}, p.label),
      ]));
      if (i < phases.length - 1) bar.appendChild(h('span', { class: 'step-line' }));
    });
    return bar;
  }

  // ---------------- 开场（可编辑对照件） ----------------
  renderOpening() {
    const wrap = h('div', { class: 'cw-stage opening-wrap' });
    const left = h('div', { class: 'card' });
    left.appendChild(h('h2', { class: 'card-title' }, [h('span', { class: 'glyph' }, '开'), '开场 · 公约戏文']));
    const scroll = h('div', { class: 'opening-scroll' });
    for (const b of OPENING_BEATS) {
      scroll.appendChild(h('div', { class: 'opening-beat' }, [
        h('h3', {}, b.heading), h('p', {}, b.text),
      ]));
    }
    left.appendChild(scroll);

    const editBox = h('div', { class: 'opening-editor', style: 'margin-top:14px' });
    const editor = h('textarea', { id: 'opening-md-editor', class: 'hidden', spellcheck: 'false' }, this.run.openingDraft || OPENING_MD);
    const editToggle = h('button', { class: 'btn ghost sm', type: 'button' }, '编辑开场对照件');
    const editActions = h('div', { class: 'btn-row', style: 'margin-top:10px;display:none' });
    const saveEdit = h('button', { class: 'btn azurite sm', type: 'button' }, '留存到本局');
    const exportMd = h('button', { class: 'btn primary sm', type: 'button' }, '导出同名 .md 对照件');
    const resetEdit = h('button', { class: 'btn ghost sm', type: 'button' }, '恢复内置开场');
    editActions.append(saveEdit, exportMd, resetEdit);
    editToggle.addEventListener('click', () => {
      editor.classList.toggle('hidden');
      editActions.style.display = editor.classList.contains('hidden') ? 'none' : 'flex';
      editToggle.textContent = editor.classList.contains('hidden') ? '编辑开场对照件' : '收起编辑器';
      if (!editor.classList.contains('hidden')) editor.focus();
    });
    saveEdit.addEventListener('click', () => {
      this.run.openingDraft = editor.value;
      this.run.openingEdited = true;
      log(this.run, 'opening-edit', '交付者在应用内编辑了开场对照件（未覆盖仓库源文件，可导出留存）');
      this.saveDraft();
      toast('开场修改已留存到本局；可用「导出同名 .md」保存为可编辑对照件', 'ok', 4200);
    });
    exportMd.addEventListener('click', () => {
      downloadText('双队传画的接色公约-开场对照.md', editor.value);
      toast('已导出 双队传画的接色公约-开场对照.md', 'ok');
    });
    resetEdit.addEventListener('click', () => { editor.value = OPENING_MD; });
    editBox.append(editToggle, editor, editActions);
    left.appendChild(editBox);

    const right = h('div', { class: 'opening-side' });
    const sealCard = h('div', { class: 'card seal-card' }, [
      h('div', { class: 'big-seal' }, '接色'),
      h('h3', { style: 'font-size:18px;letter-spacing:2px' }, '双队传画的接色公约'),
      h('p', { class: 'muted small', style: 'margin:8px 0 0' }, '一块色片 · 一罐共享色 · 两份可换契约 · 一件不参选的参照'),
    ]);
    right.appendChild(sealCard);
    for (const cid of ['seam', 'repro']) {
      const c = CONTRACTS[cid];
      right.appendChild(h('div', { class: `contract-mini ${cid}` }, [
        h('h4', {}, `${c.glyph}　${c.name}`),
        h('p', { class: 'muted small' }, c.promise),
        h('ul', {}, c.criteria.map((x) => h('li', {}, x))),
      ]));
    }
    const enter = h('button', {
      class: 'btn primary block', style: 'margin-top:16px;font-size:16px;padding:14px',
      onclick: () => this.act(() => startSetup(this.run), '进入备料：先选纸、调罐、轮换'),
    }, '开画准备 · 进入备料立约 →');
    right.appendChild(enter);
    wrap.append(left, right);
    return wrap;
  }

  // ---------------- 备料立约 ----------------
  renderSetup() {
    const r = this.run;
    const wrap = h('div', { class: 'cw-stage' });

    // 1. 底纸
    const paperSec = h('div', { class: 'card material-section' }, [
      h('h2', { class: 'card-title' }, [h('span', { class: 'glyph' }, '纸'), '第一步 · 为两席选底纸（初始配对，轮换时对调）']),
      h('p', { class: 'muted', style: 'margin:0 0 12px' }, '共享罐色交给另一队后，会与该席底纸发生不同混色：纸色越强、冷暖偏移越大，干后色差越明显。'),
    ]);
    const paperGrid = h('div', { class: 'grid-2' });
    for (const seat of ['L', 'R']) {
      const col = h('div', {});
      col.appendChild(h('div', { class: 'seat-assign', style: 'margin:0 0 10px' }, [
        h('span', { class: `seat-chip ${seat}` }, seat === 'L' ? '左席 · 左半壁画' : '右席 · 右半壁画'),
        h('span', { class: 'muted small' }, `当前选纸：${PAPERS.find((p) => p.id === r.paperChoice[seat]).name}`),
      ]));
      const grid = h('div', { class: 'choice-grid', style: 'grid-template-columns:repeat(3,1fr)' });
      for (const p of PAPERS) {
        const card = h('button', {
          class: `choice-card${r.paperChoice[seat] === p.id ? ' selected' : ''}`, type: 'button',
          onclick: () => this.act(() => setPaperChoice(r, seat, p.id)),
        }, [
          h('span', { class: 'pick-flag' }, '已选'),
          h('div', { class: 'paper-swatch', style: `background:linear-gradient(135deg,${p.tintHex},${p.tintHex}dd)` }),
          h('h4', {}, [h('span', { class: 'tag', style: 'margin:0' }, p.glyph), p.name]),
          h('p', {}, p.desc),
          h('div', { class: 'tag-row', style: 'margin-top:8px' }, [
            h('span', { class: 'tag' }, `吃水 ${Math.round(p.absorb * 100)}`),
            h('span', { class: 'tag' }, `湿接 ${Math.round(p.wet * 100)}`),
          ]),
        ]);
        grid.appendChild(card);
      }
      col.appendChild(grid);
      paperGrid.appendChild(col);
    }
    paperSec.appendChild(paperGrid);
    wrap.appendChild(paperSec);

    // 2. 颜料匣
    const palSec = h('div', { class: 'card material-section' }, [
      h('h2', { class: 'card-title' }, [h('span', { class: 'glyph' }, '彩'), '第二步 · 两席颜料匣（轮换时与印纸一起对调）']),
    ]);
    const palGrid = h('div', { class: 'grid-2' });
    for (const seat of ['L', 'R']) {
      const col = h('div', {});
      col.appendChild(h('div', { class: 'seat-assign', style: 'margin:0 0 10px' }, [
        h('span', { class: `seat-chip ${seat}` }, seat === 'L' ? '左席颜料匣' : '右席颜料匣'),
      ]));
      const grid = h('div', { class: 'choice-grid' });
      for (const g of PALETTE_GROUPS) {
        const dots = h('span', { class: 'tray-pigments' }, g.pigments.map((pid) => h('span', {
          class: 'pig-dot', style: `background:${PIGMENT_MAP[pid].hex}`, title: PIGMENT_MAP[pid].name,
        })));
        const card = h('button', {
          class: `choice-card${r.paletteChoice[seat] === g.id ? ' selected' : ''}`, type: 'button',
          onclick: () => this.act(() => setPaletteChoice(r, seat, g.id)),
        }, [
          h('span', { class: 'pick-flag' }, '已选'),
          h('h4', {}, [h('span', { class: 'tag', style: 'margin:0' }, g.glyph), g.name]),
          h('div', { style: 'margin:12px 0 4px' }, dots),
          h('p', {}, g.pigments.map((pid) => PIGMENT_MAP[pid].name).join(' · ')),
        ]);
        grid.appendChild(card);
      }
      col.appendChild(grid);
      palGrid.appendChild(col);
    }
    palSec.appendChild(palGrid);
    wrap.appendChild(palSec);

    // 3. 轮换台
    const rotSec = h('div', { class: `card material-section rotation-tray${r.rotations > 0 ? ' rotation-done' : ''}` });
    rotSec.appendChild(this.traySlot('L'));
    const rotateBtn = h('button', {
      class: 'btn primary', type: 'button', style: 'flex-direction:column;gap:2px;padding:14px 22px',
      onclick: () => this.act(() => rotateMaterials(r), `两席完成第 ${r.rotations + 1} 次轮换：颜料匣与印纸已对调`),
    }, [h('span', { class: 'rotate-arrow', style: 'font-size:26px' }, '⇄'), h('span', {}, `轮换颜料与印纸（已轮换 ${r.rotations} 次）`)]);
    rotSec.appendChild(rotateBtn);
    rotSec.appendChild(this.traySlot('R'));
    wrap.appendChild(rotSec);
    wrap.appendChild(h('p', { class: 'muted small', style: 'margin:-10px 4px 18px' }, '公约要求两席轮换颜料和印纸：至少执行一次轮换方可开画；再点一次可换回。结算台账记录每次轮换后的配对。'));

    // 4. 共享罐预调
    wrap.appendChild(this.renderJarSetup());

    // 底部开画
    const ready = r.jar.sealed && r.rotations >= 1;
    const foot = h('div', { class: 'card', style: 'display:flex;align-items:center;gap:16px;flex-wrap:wrap' }, [
      h('div', { style: 'flex:1;min-width:240px' }, [
        h('div', { class: 'stat-line' }, [h('span', {}, '共享罐封罐留底样'), h('b', {}, r.jar.sealed ? '已封罐 ✓' : '未封罐')]),
        h('div', { class: 'stat-line' }, [h('span', {}, '轮换颜料与印纸'), h('b', {}, r.rotations >= 1 ? `已轮换 ${r.rotations} 次 ✓` : '未轮换')]),
      ]),
      h('button', {
        class: 'btn primary', style: 'font-size:17px;padding:14px 34px', disabled: !ready,
        onclick: () => this.act(() => startPainting(r), '开画！左席先执左半壁；开画后可随时交换契约'),
      }, ready ? '开画 · 进入两席作画 →' : '完成封罐与轮换后开画'),
    ]);
    wrap.appendChild(foot);
    return wrap;
  }

  traySlot(seat) {
    const r = this.run;
    const paper = PAPERS.find((p) => p.id === r.paperChoice[seat]);
    const group = PALETTE_GROUPS.find((g) => g.id === r.paletteChoice[seat]);
    return h('div', { class: 'tray-slot' }, [
      h('h4', {}, [h('span', { class: `seat-chip ${seat}`, style: 'margin-right:8px' }, seat === 'L' ? '左席桌' : '右席桌')]),
      h('div', { style: 'margin:8px 0' }, [
        h('span', { class: 'tray-paper', style: `background:${paper.tintHex}` }),
        h('span', { class: 'muted small' }, `印纸：${paper.name}`),
      ]),
      h('div', { style: 'margin:8px 0' }, [
        h('span', { class: 'tray-pigments' }, group.pigments.map((pid) => h('span', {
          class: 'pig-dot', style: `background:${PIGMENT_MAP[pid].hex}`, title: PIGMENT_MAP[pid].name,
        }))),
        h('span', { class: 'muted small', style: 'margin-left:8px' }, `颜料：${group.name}`),
      ]),
    ]);
  }

  renderJarSetup() {
    const r = this.run;
    const sec = h('div', { class: 'card material-section' }, [
      h('h2', { class: 'card-title' }, [h('span', { class: 'glyph' }, '罐'), '第四步 · 上一作者预调共享色，封罐留罐底样']),
      h('p', { class: 'muted', style: 'margin:0 0 12px' }, '默认配方即开场口径「接壁赭」。拖动配比可预调；封罐后配方定格，罐底样成为结算复测的基准色样。'),
    ]);
    const lab = h('div', { class: 'jar-lab' });
    const visual = h('div', { class: 'jar-visual' });
    const canvas = h('canvas', { width: '170', height: '170' });
    visual.appendChild(h('div', { class: 'jar-canvas-wrap' }, canvas));
    const chips = h('div', { class: 'btn-row', style: 'justify-content:center;margin-top:6px' });
    const wetChip = h('canvas', { style: 'width:86px;height:64px' });
    const bottomChip = h('canvas', { style: 'width:86px;height:64px' });
    chips.append(
      h('div', { class: 'retest-chip' }, [wetChip, h('div', { class: 'rc-label' }, '罐中湿色')]),
      h('div', { class: 'retest-chip' }, [bottomChip, h('div', { class: 'rc-label' }, r.jar.bottomHex ? `罐底样 ${r.jar.bottomHex}` : '罐底样（封罐后定格）')]),
    );
    visual.appendChild(chips);
    lab.appendChild(visual);

    const controls = h('div', {});
    const recipe = r.jar.recipe;
    const rows = h('div', {});
    for (const p of PIGMENTS) {
      const item = recipe.find((x) => x.pigment === p.id) || { pigment: p.id, w: 0 };
      const row = h('div', { class: 'recipe-row' }, [
        h('span', { class: 'pig-name' }, [h('span', { class: 'pig-dot', style: `background:${p.hex};width:18px;height:18px` }), p.name]),
        h('input', {
          type: 'range', min: '0', max: '1', step: '0.05', value: String(item.w),
          disabled: r.jar.sealed,
          oninput: (e) => {
            const w = Number(e.target.value);
            const idx = r.jar.recipe.findIndex((x) => x.pigment === p.id);
            if (w <= 0) { if (idx >= 0) r.jar.recipe.splice(idx, 1); }
            else if (idx >= 0) r.jar.recipe[idx].w = w;
            else r.jar.recipe.push({ pigment: p.id, w });
            drawJarPreview();
            // 仅更新数值文本，避免拖动时整屏重绘丢失焦点
            const val = row.querySelector('.w-val'); if (val) val.textContent = w.toFixed(2);
          },
        }),
        h('span', { class: 'w-val' }, item.w.toFixed(2)),
      ]);
      rows.appendChild(row);
    }
    controls.appendChild(rows);
    const actions = h('div', { class: 'recipe-actions' });
    if (!r.jar.sealed) {
      actions.appendChild(h('button', {
        class: 'btn primary',
        onclick: () => this.act(() => sealJar(r), `封罐完成：罐底样 ${r.jar.bottomHex} 已留存，供晾干后复测`),
      }, '封罐 · 留下罐底色样'));
      actions.appendChild(h('button', { class: 'btn ghost sm', onclick: () => {
        r.jar.recipe = DEFAULT_JAR_RECIPE.map((x) => ({ ...x }));
        this.render();
      } }, '恢复默认接壁赭'));
    } else {
      actions.appendChild(h('span', { class: 'tag green', style: 'font-size:13px;padding:6px 14px' }, `罐已封 · 罐底样 ${r.jar.bottomHex}`));
    }
    controls.appendChild(actions);
    lab.appendChild(controls);
    sec.appendChild(lab);

    const drawJarPreview = () => {
      const { drawColorChip } = require_render();
      if (!r.jar.recipe.length) return;
      const { wetColor, jarBottomSample } = require_engine();
      const wet = wetColor(r.jar.recipe);
      drawColorChip(wetChip, wet, '湿色');
      const bottom = r.jar.sealed ? r.jar.bottomSample : jarBottomSample(r.jar.recipe);
      drawColorChip(bottomChip, bottom, r.jar.sealed ? '罐底样' : '干后预测');
      drawJarShape(canvas, wet, r.jar.sealed);
    };
    // 初次绘制（DOM 已挂载后由调用方在 append 后触发）
    requestAnimationFrame(drawJarPreview);
    return sec;
  }

  renderDrying() {
    const wrap = h('div', { class: 'cw-stage drying-stage card' });
    wrap.appendChild(h('h2', { style: 'font-size:24px;letter-spacing:3px' }, '晾架阴干中 · 水分收干，纸色与颜料完成最终混色'));
    wrap.appendChild(h('p', { class: 'muted' }, '两张真实画片正在晾干；随后左右并置，用罐底样逐块复测。'));
    const rack = h('div', { class: 'drying-rack' });
    const cL = h('canvas'); const cR = h('canvas');
    cL.style.width = '280px'; cR.style.width = '280px';
    rack.append(h('div', { class: 'drying-sheet' }, cL), h('div', { class: 'drying-sheet' }, cR));
    wrap.appendChild(rack);
    wrap.appendChild(h('div', { class: 'drying-bar' }, h('i')));
    setTimeout(() => {
      const { renderSheet } = require_render();
      const h = sheetHeightForWidth(300);
      renderSheet(cL, this.run, 'L', { width: 300, height: h });
      renderSheet(cR, this.run, 'R', { width: 300, height: h });
    }, 60);
    if (!this.dryingTimer) {
      this.dryingTimer = setTimeout(() => {
        this.dryingTimer = null;
        this.drying = false;
        if (this.run.phase === 'drying') this.run.phase = 'reveal'; // settle 由 reveal 屏执行
        this.saveDraft();
        this.render();
      }, 2900);
    }
    return wrap;
  }
}

// 延迟 require 式引用，避免模块循环与顶部依赖臃肿
import { renderSheet, drawColorChip, sheetHeightForWidth } from './render.js';
import { wetColor, jarBottomSample } from './engine.js';
function require_render() { return { renderSheet, drawColorChip }; }
function require_engine() { return { wetColor, jarBottomSample }; }
function drawJarShape(canvas, wetRgb, sealed) {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const W = 170, H = 170;
  canvas.width = W * dpr; canvas.height = H * dpr;
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, W, H);
  // 罐身
  ctx.fillStyle = '#d8c9a3';
  ctx.strokeStyle = '#6b5a33'; ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(58, 46); ctx.lineTo(112, 46); ctx.lineTo(120, 60);
  ctx.quadraticCurveTo(128, 120, 112, 146);
  ctx.quadraticCurveTo(85, 156, 58, 146);
  ctx.quadraticCurveTo(42, 120, 50, 60);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  // 罐口
  ctx.fillStyle = '#c3b184';
  ctx.beginPath(); ctx.ellipse(85, 46, 28, 8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  // 罐中色
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(54, 66); ctx.lineTo(116, 66);
  ctx.quadraticCurveTo(122, 118, 108, 142);
  ctx.quadraticCurveTo(85, 150, 62, 142);
  ctx.quadraticCurveTo(48, 118, 54, 66);
  ctx.closePath(); ctx.clip();
  ctx.fillStyle = `rgb(${wetRgb[0]},${wetRgb[1]},${wetRgb[2]})`;
  ctx.fillRect(40, 60, 90, 95);
  const g = ctx.createLinearGradient(50, 66, 120, 146);
  g.addColorStop(0, 'rgba(255,255,255,.28)'); g.addColorStop(.5, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(0,0,0,.18)');
  ctx.fillStyle = g; ctx.fillRect(40, 60, 90, 95);
  ctx.restore();
  // 罐底残样色带
  if (sealed) {
    ctx.fillStyle = '#3a352c';
    ctx.fillRect(60, 138, 50, 5);
  }
  // 标签
  ctx.fillStyle = '#fbf6e9';
  ctx.strokeStyle = '#6b5a33';
  roundRectPath(ctx, 62, 92, 46, 26, 5); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#8e2f22'; ctx.font = 'bold 15px "Noto Serif SC", serif'; ctx.textAlign = 'center';
  ctx.fillText('接色罐', 85, 110);
}
function roundRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
