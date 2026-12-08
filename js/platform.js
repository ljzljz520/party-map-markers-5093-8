// 游戏界面试映台外壳：导航、原组队地图（含新增传画工坊节点）、对照件库。
import { h, toast } from './covenant/dom.js';
import { MAP_NODES, MAP_EDGES } from './covenant/data.js';
import { ARTIFACT_BUNDLE } from './covenant/generated-artifacts.js';
import { OPENING_MD } from './covenant/opening.js';
import { REFERENCE_SVG } from './covenant/reference.js';
import { mountWorkshop } from './covenant/ui.js';

const views = {
  map: document.getElementById('view-map'),
  workshop: document.getElementById('view-workshop'),
  artifacts: document.getElementById('view-artifacts'),
};
const navButtons = [...document.querySelectorAll('.nav-btn')];
let workshopController = null;
let selectedNode = 'workshop';
let selectedArtifact = 'map-manifest-md';

function switchView(name, opts = {}) {
  for (const [key, el] of Object.entries(views)) el.classList.toggle('hidden', key !== name);
  navButtons.forEach((b) => b.classList.toggle('active', b.dataset.view === name));
  if (name === 'workshop') {
    if (!workshopController) workshopController = mountWorkshop(views.workshop, {
      goMap: () => switchView('map'),
      openArtifact: (id) => { selectedArtifact = id; switchView('artifacts'); },
    });
    workshopController.show(opts.runId || null);
  }
  if (name === 'artifacts') {
    if (opts.artifact && artifactFile(opts.artifact)) selectedArtifact = opts.artifact;
    renderArtifacts();
  }
  window.scrollTo({ top: 0 });
  if (!opts.noHash) history.replaceState(null, '', `#/${name}${opts.artifact ? '/' + opts.artifact : ''}`);
}

document.getElementById('brand-home').addEventListener('click', () => switchView('map'));
navButtons.forEach((b) => b.addEventListener('click', () => switchView(b.dataset.view)));
window.addEventListener('hashchange', routeHash);
function routeHash() {
  const m = location.hash.match(/^#\/(map|workshop|artifacts)(?:\/([\w-]+))?/);
  if (m) switchView(m[1], { noHash: true, artifact: m[2] });
}

// ---------------- 组队地图 ----------------

const NODE_GLYPH = { gate: '台', team: '队', exchange: '换', mark: '标', workshop: '坊', archive: '档' };
const NODE_COLOR = {
  gate: '#57503f', team: '#2e5e8c', exchange: '#7d5c1c',
  mark: '#3c7a57', workshop: '#b5402f', archive: '#6b5a8c',
};

function renderMap() {
  const root = views.map;
  root.innerHTML = '';
  root.appendChild(h('div', { class: 'map-banner' }, [
    h('div', {}, [
      h('h1', {}, '组队地图 · 传画工坊已挂图'),
      h('p', {}, '这是游戏界面试映台的原组队地图：集合坪、分工巷、交换栈、标图阁照旧。本次在标图阁旁新增一间「传画工坊」，开演《双队传画的接色公约》。点选地图节点查看，或直接进入工坊。'),
    ]),
    h('button', { class: 'btn primary', onclick: () => switchView('workshop') }, '进入传画工坊 →'),
  ]));

  const hero = h('div', { class: 'map-hero' });
  const card = h('div', { class: 'card map-card' });
  card.appendChild(buildMapSvg());
  hero.appendChild(card);

  const side = h('div', { class: 'map-side' });
  const detail = h('div', { class: 'card node-detail', id: 'node-detail' });
  side.appendChild(detail);

  // 标图层：材料对照摘要（由对照件清单提供）
  const annot = h('div', { class: 'card annotation-layer' }, [
    h('h2', { class: 'card-title' }, [h('span', { class: 'glyph' }, '标'), '组队标图 · 材料对照层']),
    h('p', { class: 'muted', style: 'margin:0 0 12px' }, '标图阁为组队标图准备的对照件：交付者可据此回看《双队传画的接色公约》金局实际用过哪份材料、哪份契约与哪条试印路径。'),
    buildAnnotGrid(),
    h('div', { class: 'btn-row', style: 'margin-top:14px' }, [
      h('button', { class: 'btn azurite sm', onclick: () => { selectedArtifact = 'map-manifest-md'; switchView('artifacts'); } }, '查看材料对照件'),
      h('button', { class: 'btn ghost sm', onclick: () => { selectedArtifact = 'opening-md'; switchView('artifacts'); } }, '查看开场对照件'),
    ]),
  ]);
  side.appendChild(annot);
  hero.appendChild(side);
  root.appendChild(hero);

  const legend = h('div', { class: 'map-legend' }, [
    h('span', {}, [h('i', { style: 'background:#b5402f' }), '本次新增工坊']),
    h('span', {}, [h('i', { style: 'background:#2e5e8c' }), '组队节点']),
    h('span', {}, [h('i', { style: 'background:#3c7a57' }), '标图对照']),
    h('span', {}, [h('i', { style: 'background:#b39a63' }), '地图路径']),
  ]);
  card.appendChild(legend);
  renderNodeDetail();
}

function buildMapSvg() {
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 840 500');
  svg.setAttribute('class', 'map-svg');
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', '组队地图：新增传画工坊节点');

  // 底图：羊皮纸 + 地形淡纹
  const defs = document.createElementNS(svgNS, 'defs');
  defs.innerHTML = `
    <radialGradient id="mapPaper" cx="50%" cy="42%" r="75%">
      <stop offset="0%" stop-color="#f6efd9"/>
      <stop offset="100%" stop-color="#e6d8b2"/>
    </radialGradient>
    <filter id="mapGrain"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="3" result="n"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.3 0 0 0 0 0.24 0 0 0 0 0.14 0 0 0 0.10 0"/></filter>`;
  svg.appendChild(defs);
  const bg = document.createElementNS(svgNS, 'rect');
  bg.setAttribute('width', '840'); bg.setAttribute('height', '500');
  bg.setAttribute('fill', 'url(#mapPaper)');
  svg.appendChild(bg);
  const grain = document.createElementNS(svgNS, 'rect');
  grain.setAttribute('width', '840'); grain.setAttribute('height', '500');
  grain.setAttribute('filter', 'url(#mapGrain)');
  svg.appendChild(grain);

  // 装饰山川（淡墨）
  const terrain = document.createElementNS(svgNS, 'g');
  terrain.setAttribute('opacity', '0.16');
  terrain.innerHTML = `
    <path d="M0 470 C120 420 200 455 320 430 C470 398 560 452 700 420 C770 405 810 415 840 405 L840 500 L0 500 Z" fill="#6b5a33"/>
    <path d="M60 120 l40 -52 l42 52 Z M120 120 l30 -38 l32 38 Z" fill="#2e5e8c"/>
    <path d="M600 90 l46 -58 l50 58 Z M660 90 l32 -40 l34 40 Z" fill="#3c7a57"/>
    <path d="M250 470 q120 -30 240 0" fill="none" stroke="#2e5e8c" stroke-width="3"/>`;
  svg.appendChild(terrain);

  // 路径
  for (const [a, b] of MAP_EDGES) {
    const na = MAP_NODES.find((n) => n.id === a);
    const nb = MAP_NODES.find((n) => n.id === b);
    const path = document.createElementNS(svgNS, 'path');
    const mx = (na.x + nb.x) / 2 + (nb.y - na.y) * 0.12;
    const my = (na.y + nb.y) / 2 - (nb.x - na.x) * 0.12;
    path.setAttribute('d', `M ${na.x} ${na.y} Q ${mx} ${my} ${nb.x} ${nb.y}`);
    path.setAttribute('class', 'map-path' + (a === 'workshop' || b === 'workshop' ? ' main' : ''));
    svg.appendChild(path);
  }

  // 节点
  for (const n of MAP_NODES) {
    const g = document.createElementNS(svgNS, 'g');
    g.setAttribute('class', `map-node ${n.kind}${selectedNode === n.id ? ' selected' : ''}`);
    g.setAttribute('transform', `translate(${n.x},${n.y})`);
    g.addEventListener('click', () => { selectedNode = n.id; renderMap(); });
    g.addEventListener('dblclick', () => { if (n.id === 'workshop') switchView('workshop'); });

    const halo = document.createElementNS(svgNS, 'circle');
    halo.setAttribute('r', n.kind === 'workshop' ? 34 : 27);
    halo.setAttribute('fill', NODE_COLOR[n.kind]);
    halo.setAttribute('opacity', '0.12');
    g.appendChild(halo);

    const core = document.createElementNS(svgNS, 'circle');
    core.setAttribute('class', 'node-core');
    core.setAttribute('r', n.kind === 'workshop' ? 25 : 20);
    core.setAttribute('fill', NODE_COLOR[n.kind]);
    core.setAttribute('stroke', '#fbf6e9');
    core.setAttribute('stroke-width', '3');
    g.appendChild(core);

    const glyph = document.createElementNS(svgNS, 'text');
    glyph.setAttribute('text-anchor', 'middle');
    glyph.setAttribute('dy', '6');
    glyph.setAttribute('font-size', n.kind === 'workshop' ? '22' : '18');
    glyph.setAttribute('font-family', '"Noto Serif SC", "Songti SC", serif');
    glyph.setAttribute('fill', '#f7ecd4');
    glyph.textContent = NODE_GLYPH[n.kind];
    g.appendChild(glyph);

    const label = document.createElementNS(svgNS, 'text');
    label.setAttribute('class', 'map-label');
    label.setAttribute('y', n.kind === 'workshop' ? 46 : 40);
    label.textContent = n.name;
    g.appendChild(label);

    const sub = document.createElementNS(svgNS, 'text');
    sub.setAttribute('class', 'map-label-sub');
    sub.setAttribute('y', n.kind === 'workshop' ? 62 : 55);
    sub.textContent = n.kind === 'workshop' ? '双队传画的接色公约' : n.kind === 'mark' ? '材料对照件' : '组队站点';
    g.appendChild(sub);

    if (n.badge) {
      const bg2 = document.createElementNS(svgNS, 'g');
      const pill = document.createElementNS(svgNS, 'rect');
      pill.setAttribute('x', 14); pill.setAttribute('y', -38); pill.setAttribute('width', 46); pill.setAttribute('height', 20);
      pill.setAttribute('rx', 10); pill.setAttribute('fill', '#b5402f');
      const bt = document.createElementNS(svgNS, 'text');
      bt.setAttribute('class', 'map-badge-text');
      bt.setAttribute('x', 37); bt.setAttribute('y', -24);
      bt.textContent = n.badge;
      bg2.appendChild(pill); bg2.appendChild(bt);
      g.appendChild(bg2);
    }
    svg.appendChild(g);
  }

  // 指北针
  const compass = document.createElementNS(svgNS, 'g');
  compass.setAttribute('transform', 'translate(790,60)');
  compass.innerHTML = `<circle r="26" fill="#fbf6e9" stroke="#b39a63" stroke-width="1.5"/>
    <path d="M0 -18 L6 6 L0 2 L-6 6 Z" fill="#b5402f"/>
    <text y="-30" text-anchor="middle" font-size="13" font-family="serif" fill="#57503f">北</text>`;
  svg.appendChild(compass);
  return svg;
}

function renderNodeDetail() {
  const box = document.getElementById('node-detail');
  if (!box) return;
  const n = MAP_NODES.find((x) => x.id === selectedNode) || MAP_NODES[0];
  box.innerHTML = '';
  box.appendChild(h('span', { class: `tag ${n.kind === 'workshop' ? 'red' : n.kind === 'mark' ? 'green' : 'gold'}` }, n.badge || (n.kind === 'workshop' ? '本次新增' : '原组队地图节点')));
  box.appendChild(h('h2', {}, [h('span', { class: 'glyph', style: `background:${NODE_COLOR[n.kind]}` }, NODE_GLYPH[n.kind]), n.name]));
  box.appendChild(h('p', { class: 'muted', style: 'margin:0 0 14px' }, n.desc));
  const row = h('div', { class: 'btn-row' });
  if (n.id === 'workshop') {
    row.appendChild(h('button', { class: 'btn primary', onclick: () => switchView('workshop') }, '开演「双队传画的接色公约」'));
    row.appendChild(h('button', { class: 'btn ghost sm', onclick: () => { selectedArtifact = 'opening-md'; switchView('artifacts'); } }, '先读开场对照件'));
  } else if (n.id === 'mark' || n.id === 'archive') {
    row.appendChild(h('button', { class: 'btn azurite', onclick: () => { selectedArtifact = n.id === 'mark' ? 'map-manifest-md' : 'unused-ref'; switchView('artifacts'); } }, '打开对照件库'));
  } else {
    row.appendChild(h('button', { class: 'btn ghost', onclick: () => switchView('workshop') }, '去传画工坊看看'));
  }
  box.appendChild(row);
}

function buildAnnotGrid() {
  const m = ARTIFACT_BUNDLE.manifest?.covenant?.golden || ARTIFACT_BUNDLE.manifest;
  const items = [];
  if (m && m.materials) {
    const mats = m.materials;
    items.push(annotItem('两席底纸（轮换后）', [
      paperLine('左画片', mats.papers.L), paperLine('右画片', mats.papers.R),
      `轮换执行 ${mats.rotations} 次（纸与颜料匣整体对调）`,
    ]));
    items.push(annotItem('共享罐与罐底样', [
      `预调：${mats.jar.recipeText}`,
      `罐底留样：`, h('span', { class: 'swatch-dot', style: `background:${mats.jar.bottomSampleHex}` }), mats.jar.bottomSampleHex,
    ]));
    items.push(annotItem('试印色片去向', [
      mats.swatch.target === 'L' ? '唯一色片用于：试左半余纸（保住湿接时限）' : mats.swatch.target === 'R' ? '唯一色片用于：试右半（错过左半湿接）' : '色片收存未试',
      mats.swatch.proofHex ? `试印成样 ${mats.swatch.proofHex}，对罐底 ΔE=${mats.swatch.proofDE}` : '本局无试印成样',
    ]));
    items.push(annotItem('契约与结算', [
      `最终归属：左席《${m.settlement?.verdicts?.L?.contract === 'seam' ? '缝色相连' : '块色可重制'}》／右席《${m.settlement?.verdicts?.R?.contract === 'seam' ? '缝色相连' : '块色可重制'}》`,
      m.settlement?.headline || '（构建对照件时生成的金局结算）',
    ]));
  } else {
    items.push(annotItem('对照件尚未构建', [
      '运行 `npm run build:artifacts` 后，这里会显示金局实际材料台账；',
      '当前可直接进入工坊开演，结算后在「对照件库」导出本局台账。',
    ]));
  }
  items.push(annotItem('未参与选定的参照', ['《残壁旧缝》ref-old-seam —— 不在三种底纸、六色颜料与任何选项中；揭晓后并看，复演仍为参照。']));
  return h('div', { class: 'annot-grid' }, items);
}
function annotItem(title, lines) {
  const body = h('div', { class: 'row' });
  for (const line of lines) {
    if (typeof line === 'string') body.appendChild(h('div', {}, line));
    else body.appendChild(line);
  }
  return h('div', { class: 'annot-item' }, [h('h4', {}, title), body]);
}
function paperLine(label, p) {
  return h('div', {}, [label, '：', h('span', { class: 'swatch-dot', style: `background:${p.tintHex}` }), `${p.name} ${p.tintHex}`]);
}

// ---------------- 对照件库 ----------------

function renderArtifacts() {
  const root = views.artifacts;
  root.innerHTML = '';
  root.appendChild(h('div', { class: 'map-banner' }, [
    h('div', {}, [
      h('h1', {}, '对照件库'),
      h('p', {}, '为组队标图准备的对照件：开场可编辑对照件、组队标图材料对照、金局与对照局的真实结算记录、金局并置画片，以及那件未参与选定的参照。仓库 `对照件/` 目录保存同名源文件，交付者可离线回看与编辑。'),
    ]),
  ]));
  const layout = h('div', { class: 'art-layout' });
  const list = h('div', { class: 'art-list' });
  for (const f of ARTIFACT_BUNDLE.files) {
    list.appendChild(h('button', {
      class: `art-item${selectedArtifact === f.id ? ' active' : ''}`,
      onclick: () => { selectedArtifact = f.id; renderArtifacts(); },
    }, [
      h('div', { class: 'ai-name' }, f.name),
      h('div', { class: 'ai-meta' }, `${f.kind.toUpperCase()} · ${f.path}`),
    ]));
  }
  const view = h('div', { class: 'card art-view' });
  layout.appendChild(list);
  layout.appendChild(view);
  root.appendChild(layout);
  renderArtifactView(view, selectedArtifact);
}

function artifactFile(id) { return ARTIFACT_BUNDLE.files.find((f) => f.id === id); }

function renderArtifactView(box, id) {
  box.innerHTML = '';
  const f = artifactFile(id);
  if (!f) { box.appendChild(h('p', { class: 'muted' }, '未找到对照件。')); return; }
  const toolbar = h('div', { class: 'art-toolbar' });
  const servedLink = f.path.replace(/ /g, '%20');
  toolbar.appendChild(h('a', { class: 'btn ghost sm', href: servedLink, target: '_blank', rel: 'noreferrer' }, '在新标签打开源文件'));
  if (f.content != null && f.kind !== 'svg') {
    toolbar.appendChild(h('button', {
      class: 'btn primary sm',
      onclick: () => {
        const ext = f.kind === 'json' ? 'json' : 'md';
        const blobType = f.kind === 'json' ? 'application/json' : 'text/markdown';
        const blob = new Blob([f.content], { type: `${blobType};charset=utf-8` });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url; a.download = f.name; a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        toast('已导出对照件：' + f.name, 'ok');
      },
    }, '下载此对照件'));
  }
  if (id === 'opening-md') {
    toolbar.appendChild(h('button', { class: 'btn azurite sm', onclick: () => switchView('workshop') }, '到开场屏编辑并导出 →'));
  }
  box.appendChild(toolbar);
  box.appendChild(h('h2', { style: 'font-size:20px;margin-bottom:4px' }, f.name));
  box.appendChild(h('p', { class: 'muted small', style: 'margin:0 0 14px' }, `路径：${f.path}　｜　${f.content == null ? '嵌入式内容未生成，请运行 npm run build:artifacts；仓库源文件已随交付存在。' : '内容与仓库源文件一致（构建时嵌入）。'}`));

  if (f.kind === 'svg') {
    const svgText = f.content || (id === 'unused-ref' ? REFERENCE_SVG : '');
    const frame = h('div', { class: 'art-ref-frame' });
    frame.innerHTML = svgText || '<p class="muted">SVG 内容缺失，请运行构建脚本。</p>';
    box.appendChild(frame);
  } else if (f.kind === 'json') {
    let text = f.content;
    try { text = JSON.stringify(JSON.parse(f.content), null, 2); } catch { /* keep raw */ }
    box.appendChild(h('pre', { class: 'art-json' }, text || '// 内容未嵌入'));
  } else {
    box.appendChild(h('pre', { class: 'art-doc' }, f.content || OPENING_MD));
  }
}

// 启动
renderMap();
routeHash();
if (!location.hash) switchView('map', { noHash: true });
