// 双队传画的接色公约 —— 材料目录（浏览器与 Node 共用，无 DOM 依赖）
// 所有颜色均以 sRGB 数值参与混色与结算，Canvas 渲染与引擎复测共用同一份数据。

export const SCHEMA_VERSION = 'covenant-1.0';

export const SEATS = [
  { id: 'L', name: '左席', team: '左队 · 看左半壁', half: '左半壁画' },
  { id: 'R', name: '右席', team: '右队 · 看右半壁', half: '右半壁画' },
];

// 底纸：tint 为纸基本色，strength 为纸色向干后色的混入强度，shift 为冷暖偏色，
// absorb 吸水（影响湿接窗口内晕染），wet 湿接亲和度。
export const PAPERS = [
  {
    id: 'xuan',
    name: '澄心宣',
    glyph: '宣',
    tint: [246, 242, 231],
    tintHex: '#F6F2E7',
    strength: 0.14,
    shift: [0, 0, 0],
    absorb: 0.9,
    wet: 0.95,
    desc: '中性白宣，吃色匀、湿接最顺；干后颜色略浅，偏色最小。',
  },
  {
    id: 'mi',
    name: '米黄笺',
    glyph: '米',
    tint: [235, 217, 180],
    tintHex: '#EBD9B4',
    strength: 0.26,
    shift: [9, 3, -9],
    absorb: 0.6,
    wet: 0.62,
    desc: '暖米色底纸，会把罐色往赭暖方向带，干后明显偏黄；湿边收得快。',
  },
  {
    id: 'qing',
    name: '青灰纸',
    glyph: '青',
    tint: [216, 223, 220],
    tintHex: '#D8DFDC',
    strength: 0.24,
    shift: [-11, -2, 11],
    absorb: 0.7,
    wet: 0.8,
    desc: '冷青灰底纸，压暖提冷，深色块发灰；适合石青石绿，与赭色接色反差大。',
  },
];

// 颜料膏（湿色标称值）。混色按配比加权平均，干后再走干缩与底纸相互作用。
export const PIGMENTS = [
  { id: 'zhe', name: '赭石', hex: '#9C5A33', rgb: [156, 90, 51], note: '上一作者接色罐的主色' },
  { id: 'teng', name: '藤黄', hex: '#D8A23A', rgb: [216, 162, 58], note: '提暖、提亮' },
  { id: 'hua', name: '花青', hex: '#244C6E', rgb: [36, 76, 110], note: '压暖、压深、接冷' },
  { id: 'shiLv', name: '石绿', hex: '#3C7A57', rgb: [60, 122, 87], note: '山色组' },
  { id: 'zhu', name: '朱砂', hex: '#B5402F', rgb: [181, 64, 47], note: '重色、点睛' },
  { id: 'bai', name: '蛤白', hex: '#EFE7D6', rgb: [239, 231, 214], note: '减深、提粉' },
];

export const PIGMENT_MAP = Object.fromEntries(PIGMENTS.map((p) => [p.id, p]));
export const PAPER_MAP = Object.fromEntries(PAPERS.map((p) => [p.id, p]));

// 两席初始颜料匣；执行「轮换颜料与印纸」时两匣与两张纸整体对调。
export const PALETTE_GROUPS = [
  { id: 'GA', name: '山色匣', pigments: ['hua', 'shiLv', 'zhe'], glyph: '山' },
  { id: 'GB', name: '云土匣', pigments: ['teng', 'zhu', 'bai'], glyph: '云' },
];
export const PALETTE_MAP = Object.fromEntries(PALETTE_GROUPS.map((g) => [g.id, g]));

// 上一作者留在罐中的预调配方（开场对照件指定的 canonical 材料）。
export const DEFAULT_JAR_RECIPE = [
  { pigment: 'zhe', w: 0.45 },
  { pigment: 'teng', w: 0.3 },
  { pigment: 'hua', w: 0.25 },
];
export const JAR_RECIPE_NAME = '接壁赭·上一作者预调';

// 壁画八块：每席半壁各三块景块 + 一条中缝缝口。坐标为 0..1 的相对框，
// 渲染器按画布尺寸映射；缝口两条以中缝 x=0.5 为界。
export const BLOCKS = [
  { id: 'L1', seat: 'L', kind: 'scene', name: '左·远岑', box: [0.03, 0.1, 0.44, 0.34] },
  { id: 'L2', seat: 'L', kind: 'scene', name: '左·中坡', box: [0.03, 0.4, 0.44, 0.3] },
  { id: 'L3', seat: 'L', kind: 'scene', name: '左·近岸', box: [0.03, 0.72, 0.44, 0.25] },
  { id: 'SL', seat: 'L', kind: 'seam', name: '左缝口', box: [0.44, 0.06, 0.06, 0.88] },
  { id: 'R1', seat: 'R', kind: 'scene', name: '右·远岭', box: [0.53, 0.1, 0.44, 0.34] },
  { id: 'R2', seat: 'R', kind: 'scene', name: '右·中川', box: [0.53, 0.4, 0.44, 0.3] },
  { id: 'R3', seat: 'R', kind: 'scene', name: '右·近渚', box: [0.53, 0.72, 0.44, 0.25] },
  { id: 'SR', seat: 'R', kind: 'seam', name: '右缝口', box: [0.5, 0.06, 0.06, 0.88] },
];
export const BLOCK_MAP = Object.fromEntries(BLOCKS.map((b) => [b.id, b]));
export const SEAT_BLOCKS = { L: ['L1', 'L2', 'L3', 'SL'], R: ['R1', 'R2', 'R3', 'SR'] };

export const CONTRACTS = {
  seam: {
    id: 'seam',
    glyph: '缝',
    name: '契约甲 · 缝色相连',
    promise: '中缝两侧的接色须同出一罐、干湿相接：并置后两缝口颜色相连，且与罐底留样复测相合。',
    criteria: ['两缝口干后色差 ΔE ≤ 12', '两缝口与罐底样平均 ΔE ≤ 10', '左缝湿笔后 40 工秒内完成右缝湿接'],
    weightHint: '试印左半可保湿接时限；试右半则跨席送片耗时，必失左半湿接窗口。',
  },
  repro: {
    id: 'repro',
    glyph: '制',
    name: '契约乙 · 块色可重制',
    promise: '本席画片每一块颜色都封存配方（颜料配比 + 底纸），晾干后凭配方可逐块重制，复测色差达标。',
    criteria: ['本席 4 块全部封存配方', '重制色与真实画片采样 ΔE ≤ 8', '平均块色分 ≥ 70'],
    weightHint: '配方封存后若又重笔，须重新封存，否则复测以最后封存配方为准。',
  },
};

// 工序时钟（单位：工秒）。试印色片只有一块，目标不同，耗时不同——
// 这是「试右半会错过左半湿接时限」的结构性来源。
export const TIMING = {
  WET_WINDOW: 40,
  PAINT_BLOCK_COST: 3,
  RETOUCH_COST: 2,
  PROOF_LEFT_COST: 6,
  PROOF_RIGHT_COST: 34,
  SKIP_PROOF_COST: 0,
  HANDOFF_COST: 4,
  SWITCH_SEAT_COST: 1,
};

export const THRESHOLDS = {
  seamPassScore: 72,
  seamMaxPairDE: 12,
  reproPassScore: 70,
  reproMaxBlockDE: 8,
  reproMaxAvgDE: 6,
};

// 一件始终不参与选定的参照：旧壁残缝。它只在揭晓时作为对照现身，
// 不属于 PAPERS / PIGMENTS / 任何可选项，复演也不会把它选成材料。
export const UNUSED_REFERENCE = {
  id: 'ref-old-seam',
  name: '未选参照 ·《残壁旧缝》',
  status: '未参与选定',
  description: '取自旧壁画的一段中缝残片：两侧历经百年仍色相续接。它是公约的参照标本，不进入本次任何选料、试印与配方；揭晓后可与两张新画片并看，并允许开新局复演。',
  paletteNote: '残壁色：土赭 #9A6B45 / 旧青 #46607A / 墙粉 #D9CFB8 / 裂缝墨 #3A352C',
};

export const MAP_NODES = [
  { id: 'gate', x: 70, y: 430, name: '试映台大门', kind: 'gate', desc: '游戏界面试映台的入口，所有标图与试映从这里出发。' },
  { id: 'rally', x: 190, y: 330, name: '集合坪', kind: 'team', desc: '组队集合处：两席画师在此认领左右半壁。' },
  { id: 'roles', x: 330, y: 250, name: '分工巷', kind: 'team', desc: '原组队地图的分工节点：看半张壁画、各执一色。' },
  { id: 'exchange', x: 470, y: 300, name: '交换栈', kind: 'exchange', desc: '交换节点的旧栈房；传画公约中「开画后交换契约」沿用此栈的换约规矩。' },
  { id: 'mark', x: 430, y: 120, name: '标图阁', kind: 'mark', desc: '为组队标图准备对照件：交付者在此回看每局用过哪份材料。' },
  { id: 'workshop', x: 640, y: 180, name: '传画工坊', kind: 'workshop', badge: '新开', desc: '本次新增的工坊：双队传画的接色公约在此开演。两席轮换颜料印纸，一管共享色过手，一块试印色片定取舍。' },
  { id: 'archive', x: 760, y: 360, name: '对照件库', kind: 'archive', desc: '保存开场对照件、材料对照、结算记录与那件未参与选定的参照。' },
];

export const MAP_EDGES = [
  ['gate', 'rally'],
  ['rally', 'roles'],
  ['roles', 'exchange'],
  ['exchange', 'mark'],
  ['mark', 'workshop'],
  ['exchange', 'workshop'],
  ['workshop', 'archive'],
];
