// 引擎与场景自检：node scripts/selftest.mjs
import assert from 'node:assert/strict';
import {
  createRun, startSetup, rotateMaterials, sealJar, startPainting,
  useProofSwatch, previewProof, deltaE, rgbToLab, jarBottomSample,
  driedOnPaper, mixWeights, settle, exchangeContracts,
} from '../js/covenant/engine.js';
import { PAPERS, PIGMENTS, UNUSED_REFERENCE, TIMING } from '../js/covenant/data.js';
import { runGolden, runContrast, runProofTimingProbe } from './scenarios.mjs';

let passed = 0;
function test(name, fn) {
  try { fn(); passed++; console.log(`  ✓ ${name}`); }
  catch (e) { console.error(`  ✗ ${name}\n    ${e.stack || e.message}`); process.exitCode = 1; }
}

console.log('颜色数学');
test('ΔE76 黑白相距约 100', () => {
  const d = deltaE([0, 0, 0], [255, 255, 255]);
  assert.ok(Math.abs(d - 100) < 0.5, `ΔE=${d}`);
});
test('默认接壁赭配方混色稳定且为暖褐', () => {
  const c = mixWeights([{ pigment: 'zhe', w: 0.45 }, { pigment: 'teng', w: 0.3 }, { pigment: 'hua', w: 0.25 }]);
  assert.ok(c[0] > 120 && c[0] < 170, `r=${c[0]}`);
  assert.ok(c[2] < c[0] - 50, `b=${c[2]} 应明显低于 r`);
});
test('同一罐色在三种底纸上干后色差确实不同', () => {
  const recipe = [{ pigment: 'zhe', w: 0.45 }, { pigment: 'teng', w: 0.3 }, { pigment: 'hua', w: 0.25 }];
  const bottom = jarBottomSample(recipe);
  const onXuan = driedOnPaper(recipe, 'xuan');
  const onMi = driedOnPaper(recipe, 'mi');
  const onQing = driedOnPaper(recipe, 'qing');
  const dMi = deltaE(onMi, bottom);
  const dQing = deltaE(onQing, bottom);
  assert.ok(dMi > 8, `米黄纸偏移应明显，ΔE=${dMi}`);
  assert.ok(dQing > 8, `青灰纸偏移应明显，ΔE=${dQing}`);
  assert.ok(deltaE(onMi, onQing) > 6, '两种纸结果应可区分');
  console.log(`    罐底样=${bottom.map(Math.round)} 宣=${onXuan.map(Math.round)} 米=${onMi.map(Math.round)} 青=${onQing.map(Math.round)}`);
});
test('未参与选定的参照不在任何可选材料目录中', () => {
  const ids = new Set([...PAPERS.map((p) => p.id), ...PIGMENTS.map((p) => p.id), 'GA', 'GB']);
  assert.ok(!ids.has(UNUSED_REFERENCE.id));
  assert.equal(UNUSED_REFERENCE.status, '未参与选定');
});

console.log('状态机与时限分支');
test('未轮换/未封罐都不能开画', () => {
  const r0 = createRun();
  startSetup(r0);
  assert.throws(() => startPainting(r0));
  const r = createRun();
  startSetup(r);
  rotateMaterials(r);
  assert.throws(() => startPainting(r), /封罐/);
  sealJar(r);
  startPainting(r);
  assert.equal(r.phase, 'painting');
});
test('轮换把两席纸与匣整体对调', () => {
  const r = createRun();
  startSetup(r);
  const before = { ...r.paperChoice };
  rotateMaterials(r);
  assert.equal(r.paperChoice.L, before.R);
  assert.equal(r.paperChoice.R, before.L);
  assert.equal(r.paletteChoice.L, 'GB');
  assert.equal(r.paletteChoice.R, 'GA');
  assert.equal(r.rotations, 1);
});
test('试左半预判湿接可成，试右半预判必失窗口', () => {
  const rL = runProofTimingProbe('L');
  const pL = previewProof(rL, 'L');
  const pR = previewProof(rL, 'R');
  assert.equal(pL.wetWouldJoin, true, `左路径 timeToSR=${pL.timeToSR}`);
  assert.equal(pR.wetWouldJoin, false, `右路径 timeToSR=${pR.timeToSR}`);
  assert.ok(pR.cost >= TIMING.WET_WINDOW - 8, '试右耗时本身应逼近/越过窗口');
});
test('一块色片只能用一次', () => {
  const r = runProofTimingProbe('L');
  useProofSwatch(r, 'L');
  assert.throws(() => useProofSwatch(r, 'R'), /只有一块/);
});
test('契约只能开画后交换且历史留痕', () => {
  const r = createRun(); startSetup(r); rotateMaterials(r); sealJar(r);
  assert.throws(() => exchangeContracts(r), /开画后/);
  startPainting(r);
  exchangeContracts(r);
  assert.equal(r.contracts.L, 'repro');
  assert.equal(r.contracts.R, 'seam');
  assert.equal(r.contractHistory.length, 1);
});

console.log('金局（试左 + 校正 + 封存 + 换约）');
const golden = runGolden();
const g = golden.result;
console.log(`    金局钟点=${g.clock} 湿接=${g.seam.joined} 缝分=${g.seam.score} pairΔE=${g.seam.pairDE} jarΔE avg=${g.seam.jarDEAvg}`);
console.log(`    左席判定=${g.verdicts.L.pass}(${g.verdicts.L.score}) 右席判定=${g.verdicts.R.pass}(${g.verdicts.R.score})`);
for (const seat of ['L', 'R']) {
  for (const row of g.repro[seat].rows) console.log(`    ${seat} ${row.name}: sealed=${row.sealed} dE=${row.dE} ok=${row.ok} score=${row.score}`);
}
test('金局湿接成功', () => assert.equal(g.seam.joined, true));
test('金局契约甲（最终右席持有）达成且跨缝 ΔE≤12', () => {
  assert.equal(g.verdicts.R.contract, 'seam');
  assert.equal(g.verdicts.R.pass, true, g.verdicts.R.reasons.join(' | '));
  assert.ok(g.seam.pairDE <= 12, `pairDE=${g.seam.pairDE}`);
  assert.ok(g.seam.score >= 72);
});
test('金局契约乙（换约后左席持有）四块重制全部合格', () => {
  assert.equal(g.verdicts.L.contract, 'repro');
  assert.equal(g.verdicts.L.pass, true, g.verdicts.L.reasons.join(' | '));
  assert.equal(g.repro.L.rows.every((r) => r.sealed && r.ok), true);
});
test('金局结算头条名两张画片均完成承诺', () => {
  assert.deepEqual(g.fulfilledSeats.sort(), ['L', 'R']);
});

console.log('对照局（试右失时 + 不校正）');
const contrast = runContrast();
const c = contrast.result;
console.log(`    对照局钟点=${c.clock} 湿接=${c.seam.joined} missed=${c.seam.missed} 缝分=${c.seam.score} pairΔE=${c.seam.pairDE} jarAvgΔE=${c.seam.jarDEAvg}`);
console.log(`    左(缝约)判定=${c.verdicts.L.pass}(${c.verdicts.L.score}) 右(重制约)判定=${c.verdicts.R.pass}(${c.verdicts.R.score})`);
test('对照局确实错过湿接时限', () => assert.equal(c.seam.missed, true));
test('对照局缝色承诺（左席）未达成', () => {
  assert.equal(c.verdicts.L.contract, 'seam');
  assert.equal(c.verdicts.L.pass, false);
});
test('对照局右席封存四块，块色可重制承诺仍达成（契约分路判定成立）', () => {
  assert.equal(c.verdicts.R.contract, 'repro');
  assert.equal(c.verdicts.R.pass, true, c.verdicts.R.reasons.join(' | '));
});
test('对照局只有一张画片完成承诺', () => {
  assert.deepEqual(c.fulfilledSeats, ['R']);
});

console.log(`\n自检完成：${passed} 项通过${process.exitCode ? '，存在失败' : '，全部通过'}`);
