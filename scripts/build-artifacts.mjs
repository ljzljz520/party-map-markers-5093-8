// 生成全部「对照件」交付物，并把内容嵌入 js/covenant/generated-artifacts.js。
// 运行：node scripts/build-artifacts.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { runGolden, runContrast } from './scenarios.mjs';
import { OPENING_TITLE, OPENING_SUBTITLE, OPENING_BEATS, OPENING_MD } from '../js/covenant/opening.js';
import { REFERENCE_SVG, REFERENCE_META } from '../js/covenant/reference.js';
import { MAP_NODES, MAP_EDGES, UNUSED_REFERENCE, BLOCKS } from '../js/covenant/data.js';
import { rgbToHex } from '../js/covenant/engine.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIR = path.join(ROOT, '对照件');
fs.mkdirSync(DIR, { recursive: true });
const now = new Date().toISOString();
const write = (name, content) => {
  const p = path.join(DIR, name);
  fs.writeFileSync(p, content, 'utf8');
  console.log('  wrote 对照件/' + name, `(${Buffer.byteLength(content)} bytes)`);
  return p;
};

console.log('运行金局与对照局脚本复演…');
const golden = runGolden();
const contrast = runContrast();

// 1) 开场可编辑对照件（md + 结构化 json）
write('双队传画的接色公约-开场对照.md', OPENING_MD);
write('双队传画的接色公约-开场对照.json', JSON.stringify({
  schema: 'two-team-color-covenant/opening@1',
  title: OPENING_TITLE, subtitle: OPENING_SUBTITLE, version: 'covenant-1.0',
  generatedAt: now, editable: true, beats: OPENING_BEATS, markdown: OPENING_MD,
}, null, 2));

// 2) 未参与选定的参照 SVG
write(REFERENCE_META.fileName, REFERENCE_SVG);

// 3) 两局真实操作与结算记录
const goldenRecord = {
  kind: 'covenant-run-record',
  scenario: 'golden-proof-left-wet-join',
  generatedAt: now,
  note: '金局：默认材料 → 轮换一次（左席得米黄笺+云土匣，右席得澄心宣+山色匣）→ 封罐 → 交换契约（左担块色可重制、右担缝色相连）→ 唯一色片试左半 → 双缝智能校正并回校 → 右缝窗口内湿接 → 八块全封存 → 晾干结算。',
  manifest: golden.manifest,
  actionLog: golden.run.actions,
};
write('金局-试左湿接-结算记录.json', JSON.stringify(goldenRecord, null, 2));

const contrastRecord = {
  kind: 'covenant-run-record',
  scenario: 'contrast-proof-right-missed-window',
  generatedAt: now,
  note: '对照局：同一材料与轮换；唯一色片试右半（34 工秒）越过 40 工秒湿接窗口；缝色不校正；右席四块封存。结果：左席《缝色相连》未达成（湿接失败、缝分 57），右席《块色可重制》达成（100）。',
  manifest: contrast.manifest,
  actionLog: contrast.run.actions,
};
write('对照局-试右失时-结算记录.json', JSON.stringify(contrastRecord, null, 2));

// 4) 金局并置画片 SVG（按引擎干色绘制的真实存档图）
write('金局并置画片.svg', buildGoldenSvg(golden));

// 5) 组队标图-材料对照（json + md）
const mapManifest = {
  schema: 'game-preview-stage/team-map-annotation@1',
  generatedAt: now,
  stage: '游戏界面试映台',
  map: {
    name: '原组队地图',
    nodes: MAP_NODES,
    edges: MAP_EDGES,
    addedNode: 'workshop',
    addedNodeTitle: '传画工坊 · 双队传画的接色公约',
  },
  covenant: {
    openingArtifact: '对照件/双队传画的接色公约-开场对照.md',
    unusedReference: UNUSED_REFERENCE,
    unusedReferenceFile: `对照件/${REFERENCE_META.fileName}`,
    golden: golden.manifest,
    contrastSummary: {
      scenario: contrastRecord.scenario,
      headline: contrast.result.headline,
      seam: contrast.result.seam,
      verdicts: contrast.result.verdicts,
      recordFile: '对照件/对照局-试右失时-结算记录.json',
    },
  },
  delivererGuide: [
    '在试映台打开「组队地图」，点「传画工坊」节点进入公约；标图阁与「组队标图 · 材料对照层」展示本件摘要。',
    '交付者可在「对照件库」回看开场、材料台账、两局结算与并置画片；仓库 对照件/ 目录为同源文件。',
    '应用内每局可「导出本局台账」；结算后可「复演一局」更换材料、试印方向与契约归属。',
  ],
};
write('组队标图-材料对照.json', JSON.stringify(mapManifest, null, 2));
write('组队标图-材料对照.md', buildMapMarkdown(mapManifest, golden, contrast));

// 6) 生成应用内嵌入包
const files = [
  { id: 'opening-md', name: '双队传画的接色公约-开场对照.md', kind: 'md', path: '对照件/双队传画的接色公约-开场对照.md', file: '双队传画的接色公约-开场对照.md' },
  { id: 'opening-json', name: '双队传画的接色公约-开场对照.json', kind: 'json', path: '对照件/双队传画的接色公约-开场对照.json', file: '双队传画的接色公约-开场对照.json' },
  { id: 'map-manifest-json', name: '组队标图-材料对照.json', kind: 'json', path: '对照件/组队标图-材料对照.json', file: '组队标图-材料对照.json' },
  { id: 'map-manifest-md', name: '组队标图-材料对照.md', kind: 'md', path: '对照件/组队标图-材料对照.md', file: '组队标图-材料对照.md' },
  { id: 'golden-record', name: '金局-试左湿接-结算记录.json', kind: 'json', path: '对照件/金局-试左湿接-结算记录.json', file: '金局-试左湿接-结算记录.json' },
  { id: 'contrast-record', name: '对照局-试右失时-结算记录.json', kind: 'json', path: '对照件/对照局-试右失时-结算记录.json', file: '对照局-试右失时-结算记录.json' },
  { id: 'golden-svg', name: '金局并置画片.svg', kind: 'svg', path: '对照件/金局并置画片.svg', file: '金局并置画片.svg' },
  { id: 'unused-ref', name: '未参与选定的参照-残壁旧缝.svg', kind: 'svg', path: `对照件/${REFERENCE_META.fileName}`, file: REFERENCE_META.fileName },
];
const bundle = {
  generatedAt: now,
  files: files.map((f) => ({ id: f.id, name: f.name, kind: f.kind, path: f.path, content: fs.readFileSync(path.join(DIR, f.file), 'utf8') })),
  manifest: mapManifest,
};
const bundlePath = path.join(ROOT, 'js/covenant/generated-artifacts.js');
fs.writeFileSync(bundlePath, `// 由 scripts/build-artifacts.mjs 自动生成，请勿手改；运行 npm run build:artifacts 刷新。\nexport const ARTIFACT_BUNDLE = ${JSON.stringify(bundle, null, 2)};\n`, 'utf8');
console.log('  wrote js/covenant/generated-artifacts.js', `(${Buffer.byteLength(fs.readFileSync(bundlePath))} bytes)`);
console.log('\n对照件构建完成：', DIR);

// ---------------- SVG 生成 ----------------

function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

function buildGoldenSvg(g) {
  const W = 980, H = 600;
  const sheetW = 430, sheetH = 430, y0 = 70;
  const Lx = 30, Rx = 520;
  const paperHex = { L: '#EBD9B4', R: '#F6F2E7' }; // 轮换后 L=米黄, R=宣白
  const r = g.result;
  const rectFor = (block, seat) => {
    const [bx, by, bw, bh] = block.box;
    if (seat === 'L') return { x: Lx + (bx / 0.5) * sheetW, y: y0 + by * sheetH, w: (bw / 0.5) * sheetW, h: bh * sheetH };
    return { x: Rx + ((bx - 0.5) / 0.5) * sheetW, y: y0 + by * sheetH, w: (bw / 0.5) * sheetW, h: bh * sheetH };
  };
  const parts = [];
  parts.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" font-family="'Noto Serif SC','Songti SC',serif">`);
  parts.push(`<rect width="${W}" height="${H}" fill="#EFE7D2"/>`);
  parts.push(`<text x="${W / 2}" y="38" text-anchor="middle" font-size="26" fill="#2c2820" letter-spacing="4">金局并置画片 · 试左半 · 湿接成功（引擎干色存档）</text>`);
  for (const [seat, x0] of [['L', Lx], ['R', Rx]]) {
    parts.push(`<rect x="${x0}" y="${y0}" width="${sheetW}" height="${sheetH}" rx="6" fill="${paperHex[seat]}" stroke="#8a7448" stroke-width="2"/>`);
    parts.push(`<text x="${x0 + sheetW / 2}" y="${y0 + sheetH + 28}" text-anchor="middle" font-size="17" fill="#57503f">${seat === 'L' ? '左画片 · 左队（换约后担《块色可重制》100 分）' : '右画片 · 右队（换约后担《缝色相连》94 分）'}</text>`);
  }
  for (const b of BLOCKS) {
    const seat = b.seat;
    const rc = rectFor(b, seat);
    const rr = r.regionReport[b.id];
    const fill = rgbToHex(rr.realRgb);
    parts.push(`<rect x="${rc.x.toFixed(1)}" y="${rc.y.toFixed(1)}" width="${rc.w.toFixed(1)}" height="${rc.h.toFixed(1)}" fill="${fill}" stroke="rgba(60,48,30,.35)" stroke-width="1.2"/>`);
    parts.push(`<text x="${(rc.x + rc.w / 2).toFixed(1)}" y="${(rc.y + rc.h / 2).toFixed(1)}" text-anchor="middle" font-size="13" fill="${luminance(rr.realRgb) > 150 ? '#3a352c' : '#f7ecd4'}" opacity="0.92">${esc(b.name)}</text>`);
  }
  // 中缝接合虚线
  const seamX = Lx + sheetW;
  parts.push(`<line x1="${seamX}" y1="${y0 + 20}" x2="${seamX}" y2="${y0 + sheetH - 20}" stroke="#3a352c" stroke-width="2" stroke-dasharray="7 7" opacity="0.7"/>`);
  // 底部复测色样
  const chips = [
    ['罐底留样', r.jarBottomHex],
    ['左缝实测 ' + r.seam.sLHex + ` ΔE${r.seam.jarDEL}`, r.seam.sLHex],
    ['右缝实测 ' + r.seam.sRHex + ` ΔE${r.seam.jarDER}`, r.seam.sRHex],
  ];
  let cx = 150;
  for (const [label, hex] of chips) {
    parts.push(`<rect x="${cx}" y="540" width="64" height="40" rx="7" fill="${hex}" stroke="#6b5a33" stroke-width="1.5"/>`);
    parts.push(`<text x="${cx + 32}" y="596" text-anchor="middle" font-size="13" fill="#57503f">${esc(label)}</text>`);
    cx += 280;
  }
  parts.push(`<text x="${W - 30}" y="560" text-anchor="end" font-size="13" fill="#8a8168">跨缝 ΔE ${r.seam.pairDE} ｜ 湿接 ${r.seam.joined ? '成功' : '失败'} ｜ 双契约达成</text>`);
  parts.push('</svg>');
  return parts.join('\n');
}
function luminance(rgb) { return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]; }

function buildMapMarkdown(m, goldenRun, contrastRun) {
  const g = m.covenant.golden;
  const lines = [];
  lines.push('# 组队标图 · 材料对照件');
  lines.push('');
  lines.push('> 用途：为游戏界面试映台「组队地图」的标图层提供对照依据。交付者可凭本件回看《双队传画的接色公约》金局实际使用的材料、工序与结算；配套 JSON 供系统读取，应用内「对照件库」可直接查看全部源件。');
  lines.push('');
  lines.push(`生成时间：${m.generatedAt}　｜　版本：covenant-1.0`);
  lines.push('');
  lines.push('## 一、组队地图标图节点');
  lines.push('');
  lines.push('| 节点 | 类型 | 标图说明 |');
  lines.push('| --- | --- | --- |');
  for (const n of m.map.nodes) lines.push(`| ${n.name}（${n.id}） | ${n.kind}${n.badge ? '·' + n.badge : ''} | ${n.desc} |`);
  lines.push('');
  lines.push(`本次在地图新增节点 **${m.map.addedNodeTitle}**（workshop，坐标 ${MAP_NODES.find((n) => n.id === 'workshop').x},${MAP_NODES.find((n) => n.id === 'workshop').y}），与「分工巷 / 交换栈 / 标图阁」有路相连。`);
  lines.push('');
  lines.push('## 二、金局用过哪份材料（可回溯）');
  lines.push('');
  lines.push('### 底纸与颜料匣（轮换后实际配对）');
  lines.push('');
  lines.push(`| 席别 | 底纸 | 纸色 | 颜料匣 | 颜料 |`);
  lines.push(`| --- | --- | --- | --- | --- |`);
  for (const seat of ['L', 'R']) {
    const p = g.materials.papers[seat];
    const pal = g.materials.palettes[seat];
    lines.push(`| ${seat === 'L' ? '左席/左画片' : '右席/右画片'} | ${p.name} | ${p.tintHex} | ${pal.name} | ${pal.pigments.join('、')} |`);
  }
  lines.push('');
  lines.push(`轮换执行次数：**${g.materials.rotations}**（初始 L=澄心宣+山色匣、R=米黄笺+云土匣；执行一次轮换后对上表配对）。`);
  lines.push('');
  lines.push('### 共享罐（上一作者预调）与罐底样');
  lines.push('');
  lines.push(`- 配方：${g.materials.jar.recipeText}`);
  lines.push(`- 封罐罐底留样色：\`${g.materials.jar.bottomSampleHex}\``);
  lines.push('');
  lines.push('### 唯一试印色片');
  lines.push('');
  lines.push(`- 去向：${g.materials.swatch.target === 'L' ? '试左半余纸（耗 6 工秒，湿接窗口保全）' : g.materials.swatch.target === 'R' ? '试右半余纸（耗 34 工秒，错过湿接）' : '未试'}`);
  if (g.materials.swatch.proofHex) lines.push(`- 试印成样：\`${g.materials.swatch.proofHex}\`，对罐底样 ΔE=${g.materials.swatch.proofDE}`);
  lines.push('');
  lines.push('### 契约归属与交换');
  lines.push('');
  lines.push(`- 初始：左席《缝色相连》、右席《块色可重制》；开画后交换 ${g.materials.contractHistory.length} 次。`);
  lines.push(`- 最终：左席担《${g.settlement.verdicts.L.contract === 'seam' ? '缝色相连' : '块色可重制'}》（${g.settlement.verdicts.L.score} 分，${g.settlement.verdicts.L.pass ? '达成' : '未达成'}）；右席担《${g.settlement.verdicts.R.contract === 'seam' ? '缝色相连' : '块色可重制'}》（${g.settlement.verdicts.R.score} 分，${g.settlement.verdicts.R.pass ? '达成' : '未达成'}）。`);
  lines.push('');
  lines.push('### 八块颜色台账');
  lines.push('');
  lines.push('| 画块 | 席 | 底纸 | 配方 | 封存 | 干后色 |');
  lines.push('| --- | --- | --- | --- | --- | --- |');
  for (const b of g.materials.blocks) {
    lines.push(`| ${b.name} | ${b.seat} | ${b.paper} | ${b.recipeText || '—'} | ${b.sealed ? '是' : '否'} | \`${b.finalHex}\` |`);
  }
  lines.push('');
  lines.push('### 复测结算');
  lines.push('');
  const s = g.settlement.seam;
  const jarBottomHex = g.settlement.jarBottomHex || g.materials.jar.bottomSampleHex;
  lines.push(`- 罐底样 \`${jarBottomHex}\`；左缝实测 \`${s.sLHex}\`（ΔE ${s.jarDEL}）；右缝实测 \`${s.sRHex}\`（ΔE ${s.jarDER}）；跨缝 ΔE ${s.pairDE}。`);
  lines.push(`- 湿接：${s.joined ? '窗口内成功' : '失败'}；契约甲综合 ${s.score} 分（${s.pass ? '达成' : '未达成'}）。`);
  lines.push(`- 头条：${g.settlement.headline}`);
  lines.push('');
  lines.push('## 三、对照局（试右半失时）');
  lines.push('');
  lines.push(`- ${m.covenant.contrastSummary.headline}`);
  lines.push(`- 缝分 ${m.covenant.contrastSummary.seam.score}（湿接 missed=${m.covenant.contrastSummary.seam.missed}，跨缝 ΔE ${m.covenant.contrastSummary.seam.pairDE}）。`);
  lines.push(`- 完整记录：\`对照件/${'对照局-试右失时-结算记录.json'}\`。`);
  lines.push('');
  lines.push('## 四、未参与选定的参照');
  lines.push('');
  lines.push(`- 《${UNUSED_REFERENCE.name}》（${UNUSED_REFERENCE.id}）：${UNUSED_REFERENCE.description}`);
  lines.push(`- 源件：\`对照件/${REFERENCE_META.fileName}\`。它不在三种底纸、六色颜料、两组匣与任何选项中；揭晓后现身并允许复演。`);
  lines.push('');
  lines.push('## 五、交付者回看路径');
  lines.push('');
  m.delivererGuide.forEach((tip, i) => lines.push(`${i + 1}. ${tip}`));
  lines.push('');
  lines.push('## 六、对照件清单');
  lines.push('');
  for (const f of ['双队传画的接色公约-开场对照.md', '双队传画的接色公约-开场对照.json', '组队标图-材料对照.json', '组队标图-材料对照.md', '金局-试左湿接-结算记录.json', '对照局-试右失时-结算记录.json', '金局并置画片.svg', REFERENCE_META.fileName]) {
    lines.push(`- 对照件/${f}`);
  }
  lines.push('');
  return lines.join('\n');
}
