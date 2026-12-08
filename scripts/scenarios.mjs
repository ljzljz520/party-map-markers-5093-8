// 脚本化复演场景：与浏览器 UI 走同一套引擎操作，用于自检与生成对照件记录。
// golden：试左半 + 校正 + 全配方封存 + 交换契约 → 双契约达成。
// contrast：试右半（失湿接窗口）+ 不校正 + 右席封存 → 缝色承诺未达、重制承诺达成。
import {
  createRun, startSetup, rotateMaterials, sealJar, startPainting,
  exchangeContracts, paintBlock, paintRightSeam, retouchSeam,
  sealBlockRecipe, useProofSwatch, handoffToRight, dryPaintings, settle,
  compensateRecipe, materialManifest,
} from '../js/covenant/engine.js';

const L_SCENE_GB = [
  [{ pigment: 'teng', w: 0.55 }, { pigment: 'zhu', w: 0.3 }, { pigment: 'bai', w: 0.15 }],
  [{ pigment: 'teng', w: 0.2 }, { pigment: 'zhu', w: 0.55 }, { pigment: 'bai', w: 0.25 }],
  [{ pigment: 'teng', w: 0.15 }, { pigment: 'zhu', w: 0.25 }, { pigment: 'bai', w: 0.6 }],
];
const R_SCENE_GA = [
  [{ pigment: 'hua', w: 0.55 }, { pigment: 'shiLv', w: 0.3 }, { pigment: 'zhe', w: 0.15 }],
  [{ pigment: 'hua', w: 0.2 }, { pigment: 'shiLv', w: 0.55 }, { pigment: 'zhe', w: 0.25 }],
  [{ pigment: 'hua', w: 0.15 }, { pigment: 'shiLv', w: 0.25 }, { pigment: 'zhe', w: 0.6 }],
];

export function runGolden() {
  const run = createRun({ id: 'golden-proof-left' });
  startSetup(run);
  rotateMaterials(run); // 默认 L=宣白/山色匣、R=米黄/云土匣 → 轮换后 L=米黄/云土、R=宣白/山色
  sealJar(run);
  startPainting(run);
  exchangeContracts(run); // 换约：L 担块色可重制，R 担缝色相连

  // 左席三块景（轮换后的云土匣配色），逐块封存
  ['L1', 'L2', 'L3'].forEach((id, i) => {
    paintBlock(run, id, L_SCENE_GB[i]);
    sealBlockRecipe(run, id);
  });

  // 左缝底笔用罐原配方，湿接时钟启动
  paintBlock(run, 'SL', run.jar.recipe);

  // 唯一色片试左半（省时，湿接可保）
  useProofSwatch(run, 'L');

  // 凭试印/纸性求解校正配方，湿笔回校左缝并封存
  const corrL = compensateRecipe(run.jar.recipe, run.paperChoice.L, run.jar.bottomSample);
  retouchSeam(run, 'L', corrL.recipe);
  sealBlockRecipe(run, 'SL');

  // 交罐换席
  handoffToRight(run);

  // 右席三块景（轮换后的山色匣），逐块封存
  ['R1', 'R2', 'R3'].forEach((id, i) => {
    paintBlock(run, id, R_SCENE_GA[i]);
    sealBlockRecipe(run, id);
  });

  // 右缝：对右纸（宣白）智能校正后落笔，窗口内湿接
  const corrR = compensateRecipe(run.jar.recipe, run.paperChoice.R, run.jar.bottomSample);
  paintRightSeam(run, corrR.recipe);
  sealBlockRecipe(run, 'SR');

  dryPaintings(run);
  const result = settle(run);
  return { run, result, manifest: materialManifest(run, result), corrL, corrR };
}

export function runContrast() {
  const run = createRun({ id: 'contrast-proof-right-missed' });
  startSetup(run);
  rotateMaterials(run);
  sealJar(run);
  startPainting(run); // 不交换契约：L=缝色相连，R=块色可重制

  // 左景三块（未封存——左席承担缝约，重制不是它的承诺）
  paintBlock(run, 'L1', [{ pigment: 'teng', w: 1 }]);
  paintBlock(run, 'L2', [{ pigment: 'zhu', w: 1 }]);
  paintBlock(run, 'L3', [{ pigment: 'bai', w: 1 }]);

  // 左缝原罐色起笔
  paintBlock(run, 'SL', run.jar.recipe);

  // 唯一色片试右半：跨席耗时 34 工秒，越过湿接窗口
  useProofSwatch(run, 'R');

  handoffToRight(run);

  // 右景三块并封存（右席的块色可重制承诺可以达成）
  paintBlock(run, 'R1', R_SCENE_GA[0]); sealBlockRecipe(run, 'R1');
  paintBlock(run, 'R2', R_SCENE_GA[1]); sealBlockRecipe(run, 'R2');
  paintBlock(run, 'R3', R_SCENE_GA[2]); sealBlockRecipe(run, 'R3');

  // 右缝不校正、原罐色落笔 → 湿接已失，干接硬边，纸色差异放大
  paintRightSeam(run, run.jar.recipe);
  sealBlockRecipe(run, 'SR');

  dryPaintings(run);
  const result = settle(run);
  return { run, result, manifest: materialManifest(run, result) };
}

// 一个最小的「试印路径预判」场景，供自检断言时限分支。
export function runProofTimingProbe(target) {
  const run = createRun({ id: `probe-${target}` });
  startSetup(run);
  rotateMaterials(run);
  sealJar(run);
  startPainting(run);
  paintBlock(run, 'L1', [{ pigment: 'hua', w: 1 }]);
  paintBlock(run, 'SL', run.jar.recipe);
  return run;
}
