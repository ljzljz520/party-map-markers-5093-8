// 揭晓屏：并置两张真实画片 → 像素采样 → 引擎结算 → 罐底样复测与契约判定 → 未选参照现身 → 复演。
import { h, toast, modal, downloadJson } from './dom.js';
import { settle, materialManifest } from './engine.js';
import { BLOCKS, CONTRACTS, UNUSED_REFERENCE } from './data.js';
import { renderSheet, drawColorChip, sheetHeightForWidth } from './render.js';
import { REFERENCE_SVG, REFERENCE_META } from './reference.js';
import { sampleAllSheets } from './screen-paint.js';

export function renderReveal(app) {
  const run = app.run;
  const result = run.result;
  const stage = h('div', { class: 'cw-stage', 'data-test': 'reveal-stage' });

  // 标题横幅
  if (result) {
    const allPass = result.fulfilledSeats.length === 2;
    stage.appendChild(h('div', {
      class: 'map-banner', style: `border-left-color:${allPass ? 'var(--malachite)' : 'var(--cinnabar)'}`,
      'data-test': 'settle-headline',
    }, [
      h('div', {}, [
        h('h1', { style: 'font-size:22px' }, '复测结算 · 哪张画片完成了承诺'),
        h('p', { style: 'color:#e6d9b4;font-size:14px' }, result.headline),
      ]),
      h('div', { class: 'btn-row', style: 'margin-left:auto' }, [
        h('button', { class: 'btn light sm', 'data-test': 'export-result', onclick: () => downloadJson(`接色公约-结算书-${run.id}.json`, materialManifest(run, result)) }, '导出结算书'),
        h('button', { class: 'btn primary sm', 'data-test': 'replay', onclick: () => app.startNew() }, '复演一局（新局）↻'),
      ]),
    ]));
  } else {
    stage.appendChild(h('div', { class: 'card', style: 'text-align:center;padding:40px' }, [
      h('h2', {}, '正在并置真实画片并采样复测…'),
      h('p', { class: 'muted' }, '从 Canvas 像素读取八块颜色，与罐底样、封存配方逐项比对。'),
    ]));
  }

  // 并置画片 + 罐底复测色样
  const juxta = h('div', { class: 'juxtapose-stage card', style: 'padding:18px' });
  juxta.appendChild(h('h2', { class: 'card-title' }, [h('span', { class: 'glyph' }, '并'), '晾干并置 · 两张真实画片']));
  const frame = h('div', { class: 'juxtapose-frame' });
  const wrap = h('div', { class: 'juxtapose-canvas-wrap' });
  const cvL = h('canvas', { class: 'sheet', 'data-test': 'juxta-L' });
  const cvR = h('canvas', { class: 'sheet', 'data-test': 'juxta-R' });
  wrap.append(cvL, h('div', { class: 'juxtapose-gap' }), cvR);
  frame.appendChild(wrap);

  const retest = h('div', { class: 'jar-retest', 'data-test': 'jar-retest' });
  const chipJar = h('canvas'); const chipSL = h('canvas'); const chipSR = h('canvas');
  const seam = result?.seam;
  retest.append(
    retestChip(chipJar, '罐底留样（复测基准）', run.jar.bottomHex, null),
    retestChip(chipSL, '左缝口 · 真实采样', seam?.sLHex || null, seam ? `对罐底 ΔE ${seam.jarDEL}` : null),
    retestChip(chipSR, '右缝口 · 真实采样', seam?.sRHex || null, seam ? `对罐底 ΔE ${seam.jarDER}` : null),
  );
  frame.appendChild(retest);
  if (seam) {
    frame.appendChild(h('div', { class: 'report-table-wrap' }, buildSeamSummary(seam)));
  }
  juxta.appendChild(frame);
  stage.appendChild(juxta);

  // 结算报告
  const reportSlot = h('div', { 'data-test': 'settle-report' });
  if (result) reportSlot.appendChild(buildReport(app, result));
  else reportSlot.appendChild(h('div', { class: 'card', style: 'margin-top:16px' }, h('p', { class: 'muted' }, '复测计算中…')));
  stage.appendChild(reportSlot);

  // 未参与选定的参照揭晓
  stage.appendChild(buildReferenceReveal(app));

  // 底部行动
  const actions = h('div', { class: 'reveal-actions' });
  actions.appendChild(h('button', { class: 'btn primary', 'data-test': 'replay-bottom', onclick: () => app.startNew() }, '揭晓后复演 · 另开一局 ↻'));
  actions.appendChild(h('button', { class: 'btn azurite', onclick: () => app.deps.openArtifact && app.deps.openArtifact('golden-record') }, '回看金局对照结算记录'));
  actions.appendChild(h('button', { class: 'btn ghost', onclick: () => app.deps.goMap && app.deps.goMap() }, '回到组队地图标图层'));
  actions.appendChild(h('button', { class: 'btn ghost', onclick: () => showReviewModal(app) }, '试印路径复盘'));
  stage.appendChild(actions);

  requestAnimationFrame(() => {
    const wL = cvL.clientWidth || 460;
    const wR = cvR.clientWidth || 460;
    renderSheet(cvL, run, 'L', { width: wL, height: sheetHeightForWidth(wL) });
    renderSheet(cvR, run, 'R', { width: wR, height: sheetHeightForWidth(wR) });
    drawColorChip(chipJar, run.jar.bottomSample, '罐底样');
    if (result) {
      drawColorChip(chipSL, result.regionReport.SL.realRgb, '左缝实测');
      drawColorChip(chipSR, result.regionReport.SR.realRgb, '右缝实测');
    } else {
      drawColorChip(chipSL, run.blocks.SL.finalRgb, '左缝预算');
      drawColorChip(chipSR, run.blocks.SR.finalRgb, '右缝预算');
      const samples = sampleAllSheets(app, cvL, cvR);
      const res = settle(run, samples);
      app.recordHistory();
      app.saveDraft();
      toast('像素复测完成，结算书已生成', 'ok');
      app.render();
    }
  });
  return stage;
}

function retestChip(canvas, label, hex, deText) {
  const wrap = h('div', { class: 'retest-chip' }, [canvas, h('div', { class: 'rc-label' }, label)]);
  if (hex) wrap.appendChild(h('div', { class: 'rc-de' }, hex));
  if (deText) {
    const v = Number(deText.replace(/[^\d.]/g, ''));
    wrap.appendChild(h('div', { class: 'rc-de', style: `color:${v <= 6 ? 'var(--malachite)' : v <= 12 ? 'var(--gold)' : 'var(--cinnabar)'}` }, deText));
  }
  return wrap;
}

function buildSeamSummary(seam) {
  const t = h('table', { class: 'kv-table' });
  t.innerHTML = `
    <tr><th>复测项</th><th>数值</th><th>判读</th></tr>
    <tr><td>两缝口并置色差（缝色相连核心）</td><td class="num">ΔE ${seam.pairDE}（阈值 ≤ 12）</td><td>${seam.pairDE <= 12 ? '相连' : '可见断层'}</td></tr>
    <tr><td>左缝对罐底样</td><td class="num">ΔE ${seam.jarDEL}</td><td>${seam.jarDEL <= 10 ? '合样' : '偏色'}</td></tr>
    <tr><td>右缝对罐底样</td><td class="num">ΔE ${seam.jarDER}</td><td>${seam.jarDER <= 10 ? '合样' : '偏色'}</td></tr>
    <tr><td>湿接工序</td><td class="num">${seam.joined ? '窗口内湿接成功' : seam.missed ? '超过 40 工秒，干接硬边' : '—'}</td><td>连续晕染 / 硬边</td></tr>
    <tr><td>契约甲综合分</td><td class="num"><b>${seam.score}</b> / 100（连续性 ${seam.continuity} · 罐底忠实 ${seam.jarFidelity} · 湿接 ${seam.wetScore}）</td><td>${seam.pass ? '承诺达成' : '未达承诺线 72'}</td></tr>`;
  return t;
}

function buildReport(app, result) {
  const wrap = h('div', {});
  const grid = h('div', { class: 'verdict-grid', 'data-test': 'verdict-grid' });
  for (const seat of ['L', 'R']) {
    const v = result.verdicts[seat];
    const seatName = seat === 'L' ? '左画片 · 左队' : '右画片 · 右队';
    const card = h('div', { class: `verdict-card ${v.pass ? 'pass' : 'fail'}`, 'data-test': `verdict-${seat}` });
    card.appendChild(h('div', { class: 'verdict-head' }, [
      h('div', {}, [
        h('div', { class: 'muted small', style: 'letter-spacing:2px' }, seatName),
        h('h3', { style: 'font-size:18px;margin:2px 0' }, v.contractName),
      ]),
      h('div', { class: 'verdict-stamp' }, v.pass ? '承诺达成' : '未达成'),
    ]));
    card.appendChild(h('div', { class: 'verdict-score' }, [`${v.score}`, h('span', { style: 'font-size:15px;color:var(--ink-faint)' }, ' / 100')]));
    const meters = h('div', {});
    if (v.contract === 'seam') {
      meters.appendChild(metricMeter('跨缝连续性', result.seam.continuity));
      meters.appendChild(metricMeter('罐底样忠实', result.seam.jarFidelity));
      meters.appendChild(metricMeter('湿接工序', result.seam.wetScore));
    } else {
      const r = result.repro[seat];
      meters.appendChild(metricMeter('配方重制综合', r.score));
      meters.appendChild(h('div', { class: 'muted small', style: 'margin-top:6px' }, `封存 ${r.rows.filter((x) => x.sealed).length}/4 块；重制平均 ΔE ${r.avgDE}`));
    }
    card.appendChild(meters);
    card.appendChild(h('ul', { class: 'verdict-reasons' }, v.reasons.map((x) => h('li', {}, x))));
    grid.appendChild(card);
  }
  wrap.appendChild(grid);

  // 契约交换历史
  const histCard = h('div', { class: 'card', style: 'margin-top:16px' });
  histCard.appendChild(h('h3', { style: 'font-size:16px;margin-bottom:8px' }, '契约交换留痕（开画后可换，结算按最终归属）'));
  if (!result.contractHistory.length) {
    histCard.appendChild(h('p', { class: 'muted' }, '本局未交换契约：左席始终承担《缝色相连》，右席始终承担《块色可重制》。复演时可在作画屏点「交换契约」试试换约后的归属判定。'));
  } else {
    const t = h('table', { class: 'kv-table' });
    t.innerHTML = '<tr><th>次序</th><th>工序钟</th><th>交换前</th><th>交换后</th></tr>';
    result.contractHistory.forEach((c) => {
      const tr = h('tr', {});
      tr.append(
        h('td', {}, `第 ${c.n} 次`),
        h('td', { class: 'num' }, `${c.clock} 工秒`),
        h('td', {}, `左：${CONTRACTS[c.before.L].name.split(' · ')[1]}｜右：${CONTRACTS[c.before.R].name.split(' · ')[1]}`),
        h('td', {}, `左：${CONTRACTS[c.after.L].name.split(' · ')[1]}｜右：${CONTRACTS[c.after.R].name.split(' · ')[1]}`),
      );
      t.appendChild(tr);
    });
    histCard.appendChild(t);
  }
  wrap.appendChild(histCard);

  // 块色重制复测表（两席）
  for (const seat of ['L', 'R']) {
    const r = result.repro[seat];
    const card = h('div', { class: 'card', style: 'margin-top:16px' });
    card.appendChild(h('h3', { style: 'font-size:16px;margin-bottom:10px' },
      `${seat === 'L' ? '左画片' : '右画片'} · 每块颜色可重制复测（封存配方 → 同纸重制 → 对真实画片采样）`));
    const tw = h('div', { class: 'report-table-wrap' });
    const t = h('table', { class: 'kv-table' });
    t.innerHTML = '<tr><th>画块</th><th>封存配方</th><th>真实采样</th><th>重制色</th><th class="num">ΔE</th><th>判定</th></tr>';
    for (const row of r.rows) {
      const tr = h('tr', {});
      tr.append(
        h('td', {}, row.name),
        h('td', { class: 'small' }, row.sealed ? row.sealedKey : '— 未封存 —'),
        h('td', {}, [h('span', { class: 'swatch-dot', style: `background:${row.realHex}` }), row.realHex]),
        h('td', {}, row.remakeHex ? [h('span', { class: 'swatch-dot', style: `background:${row.remakeHex}` }), row.remakeHex] : '—'),
        h('td', { class: 'num' }, row.dE == null ? '—' : String(row.dE)),
        h('td', {}, row.sealed ? (row.ok ? h('span', { class: 'tag green' }, '重制合格') : h('span', { class: 'tag red' }, '超差')) : h('span', { class: 'tag' }, '无法重制')),
      );
      t.appendChild(tr);
    }
    tw.appendChild(t);
    card.appendChild(tw);
    wrap.appendChild(card);
  }

  // 八块采样总览
  const detail = h('details', { class: 'card', style: 'margin-top:16px' });
  detail.appendChild(h('summary', { style: 'cursor:pointer;font-family:var(--serif);font-size:15px' }, '八块像素采样与引擎预算对照（技术复测明细）'));
  const t2 = h('table', { class: 'kv-table', style: 'margin-top:10px' });
  t2.innerHTML = '<tr><th>块</th><th>底纸</th><th>引擎干色</th><th>Canvas 采样</th><th class="num">ΔE</th></tr>';
  for (const id of BLOCKS.map((b) => b.id)) {
    const rr = result.regionReport[id];
    const tr = h('tr', {});
    tr.append(
      h('td', {}, rr.name),
      h('td', {}, rr.paper),
      h('td', {}, [h('span', { class: 'swatch-dot', style: `background:${rgbHex(rr.expectedRgb)}` }), rgbHex(rr.expectedRgb)]),
      h('td', {}, [h('span', { class: 'swatch-dot', style: `background:${rgbHex(rr.realRgb)}` }), rgbHex(rr.realRgb)]),
      h('td', { class: 'num' }, String(rr.dE)),
    );
    t2.appendChild(tr);
  }
  detail.appendChild(t2);
  wrap.appendChild(detail);
  return wrap;
}

function metricMeter(label, score) {
  const cls = score >= 70 ? '' : score >= 40 ? 'warn' : 'bad';
  return h('div', {}, [
    h('div', { class: 'wet-meter-label' }, [h('span', {}, label), h('b', {}, `${score}`)]),
    h('div', { class: 'meter' }, h('i', { class: cls, style: `width:${score}%` })),
  ]);
}
function rgbHex(rgb) {
  const hx = (v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0');
  return `#${hx(rgb[0])}${hx(rgb[1])}${hx(rgb[2])}`;
}

function buildReferenceReveal(app) {
  const card = h('div', { class: 'reveal-reference', 'data-test': 'unused-reference' });
  const art = h('div', { class: 'ref-art' });
  art.innerHTML = REFERENCE_SVG;
  const text = h('div', {}, [
    h('h3', {}, `${UNUSED_REFERENCE.name}（揭晓现身）`),
    h('p', {}, UNUSED_REFERENCE.description),
    h('p', { style: 'font-size:12.5px;opacity:.8' }, `参照编号 ${REFERENCE_META.id}｜${REFERENCE_META.rule}`),
    h('div', { class: 'btn-row', style: 'margin-top:14px' }, [
      h('button', { class: 'btn light sm', onclick: () => app.deps.openArtifact && app.deps.openArtifact('unused-ref') }, '在对照件库查看 SVG 源件'),
      h('button', { class: 'btn primary sm', 'data-test': 'replay-ref', onclick: () => app.startNew() }, '以新局复演公约 ↻'),
    ]),
  ]);
  card.append(art, text);
  return card;
}

function showReviewModal(app) {
  const run = app.run;
  modal({
    title: '试印路径复盘 · 一块色片的两条路',
    width: 760,
    content: h('div', {}, [
      h('p', { class: 'muted' }, '本局选择：' + (run.swatch.target === 'L' ? '试左半（同案 6 工秒，湿接窗口可保）' : run.swatch.target === 'R' ? '试右半（跨席 34 工秒，越过 40 工秒窗口）' : '未试印') + '。'),
      h('p', { class: 'muted' }, '仓库对照件中保存了两条完整脚本局的真实结算：'),
      h('ul', { style: 'line-height:2;font-size:13.5px;color:var(--ink-soft)' }, [
        h('li', {}, '《金局-试左湿接-结算记录.json》：试左 + 校正 + 全配方封存，双契约达成；'),
        h('li', {}, '《对照局-试右失时-结算记录.json》：试右 + 未校正，湿接失败与色差后果；'),
        h('li', {}, '《金局并置画片.svg》：金局八块按引擎干色生成的并置画片存档。'),
      ]),
      h('p', { class: 'muted' }, '复演时可改选另一条试印路径、交换契约或更换纸/匣，结算会按同一套像素与 ΔE 规则重新判定。'),
    ]),
    actions: [
      { label: '打开对照件库', kind: 'azurite', onClick: (close) => { close(); app.deps.openArtifact && app.deps.openArtifact('contrast-record'); } },
      { label: '知道了', onClick: (close) => close() },
    ],
  });
}
