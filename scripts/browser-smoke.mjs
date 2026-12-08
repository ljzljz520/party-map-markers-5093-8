// 浏览器端到端冒烟：启动静态服务 → Playwright 驱动完整金局 → 断言结算 → 截图。
// 运行：npm run smoke
// 可选环境变量：
//   BASE_URL=http://127.0.0.1:8123  使用外部已启动的服务（本脚本不再拉起 serve）
//   CHROME_LIB_PATH=/path/to/libdir  额外的 Chromium 运行库搜索路径（冒号分隔）
import { spawn } from 'node:child_process';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SHOTS = path.join(ROOT, 'test-shots');
fs.mkdirSync(SHOTS, { recursive: true });
const PORT = Number(process.env.PORT || 8123);
const BASE = process.env.BASE_URL || `http://127.0.0.1:${PORT}`;
const OWN_SERVER = !process.env.BASE_URL;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let server = null;
if (OWN_SERVER) {
  server = spawn(process.execPath, [path.join(__dirname, 'serve.mjs'), String(PORT)], {
    cwd: ROOT,
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  server.stdout.on('data', (d) => process.stdout.write(`[serve] ${d}`));
  server.stderr.on('data', (d) => process.stderr.write(`[serve] ${d}`));
  server.on('exit', (code) => console.log(`[serve] 进程退出 code=${code}`));
}

async function waitServer() {
  for (let i = 0; i < 60; i++) {
    try {
      const r = await fetch(BASE + '/');
      if (r.ok) return;
    } catch { /* 服务尚未起来 */ }
    await sleep(300);
  }
  throw new Error('server did not start: ' + BASE);
}

function buildLaunchEnv() {
  const env = { ...process.env };
  const libDirs = [];
  if (env.CHROME_LIB_PATH) libDirs.push(...env.CHROME_LIB_PATH.split(':'));
  for (const p of [
    '/tmp/chrome-deps/root/usr/lib/aarch64-linux-gnu',
    '/tmp/chrome-deps/root/lib/aarch64-linux-gnu',
  ]) {
    if (fs.existsSync(p) && !libDirs.includes(p)) libDirs.push(p);
  }
  if (libDirs.length) {
    env.LD_LIBRARY_PATH = libDirs.join(':') + (env.LD_LIBRARY_PATH ? ':' + env.LD_LIBRARY_PATH : '');
    console.log('   LD_LIBRARY_PATH =', env.LD_LIBRARY_PATH);
  }
  return env;
}

const errors = [];
let browser = null;
let page = null;
let result = { ok: false };

try {
  await waitServer();
  console.log('0) 启动 Chromium（headless）');
  browser = await chromium.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu'],
    env: buildLaunchEnv(),
  });
  page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
  page.on('console', (m) => { if (m.type() === 'error') errors.push('console.error: ' + m.text()); });
  page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));

  const shot = async (name, full = true) => {
    await page.evaluate(() => window.scrollTo(0, 0)).catch(() => {});
    await sleep(500); // 等 view-in / cw-stage 入场动画结束，避免截到半透明首帧
    await page.screenshot({ path: path.join(SHOTS, name), fullPage: full });
    console.log('  shot', name);
  };
  const clickTest = async (testid, timeout = 8000) => {
    const loc = page.locator(`[data-test="${testid}"]`).first();
    await loc.waitFor({ state: 'visible', timeout });
    await loc.click();
    await sleep(120);
  };
  const paintBlock = async (id, { seal = false } = {}) => {
    await clickTest(`block-${id}`);
    await clickTest('apply-paint');
    if (seal) await clickTest('seal-block');
    await sleep(80);
  };

  console.log('1) 组队地图');
  await page.goto(BASE + '/', { waitUntil: 'networkidle', timeout: 30000 });
  await page.waitForSelector('.map-svg .map-node.workshop', { timeout: 8000 });
  await shot('01-map.png');
  const mapNodes = await page.locator('.map-svg .map-node').count();
  console.log('   地图节点数:', mapNodes);
  if (mapNodes < 6) throw new Error('地图节点缺失');

  console.log('2) 进入传画工坊 · 开场对照件');
  await page.locator('.nav-btn[data-view="workshop"]').click();
  await page.waitForSelector('.opening-beat', { timeout: 8000 });
  await shot('02-opening.png');
  await page.getByRole('button', { name: '编辑开场对照件' }).click();
  await page.waitForSelector('#opening-md-editor:not(.hidden)');
  const editor = page.locator('#opening-md-editor');
  await editor.fill((await editor.inputValue()) + '\n<!-- 冒烟测试编辑标记 -->');
  await page.getByRole('button', { name: '留存到本局' }).click();
  await sleep(300);

  console.log('3) 备料：轮换 + 封罐 + 开画');
  await page.getByRole('button', { name: /开画准备 · 进入备料立约/ }).click();
  await page.waitForSelector('.rotation-tray', { timeout: 8000 });
  await shot('03-setup.png');
  await page.getByRole('button', { name: /轮换颜料与印纸/ }).click();
  await sleep(200);
  await page.getByRole('button', { name: /封罐 · 留下罐底色样/ }).click();
  await page.waitForSelector('.tag.green', { timeout: 5000 });
  await page.getByRole('button', { name: /开画 · 进入两席作画/ }).click();
  await page.waitForSelector('[data-test="swap-contract"]', { timeout: 8000 });

  console.log('4) 交换契约（左担重制、右担缝约）');
  await clickTest('swap-contract');
  await sleep(200);

  console.log('5) 左席三块景 + 封存');
  for (const id of ['L1', 'L2', 'L3']) await paintBlock(id, { seal: true });

  console.log('6) 左缝起笔 → 试左半色片');
  await paintBlock('SL');
  await page.waitForSelector('[data-test="proof-stage"]', { timeout: 5000 });
  await sleep(300);
  const deskMetrics = await page.evaluate(() => {
    const c = document.querySelector('[data-test="sheet-canvas-L"]');
    if (!c) return null;
    const r = c.getBoundingClientRect();
    return { clientW: c.clientWidth, clientH: c.clientHeight, attrW: c.width, attrH: c.height, rectW: Math.round(r.width), rectH: Math.round(r.height), ratio: Number((c.clientHeight / c.clientWidth).toFixed(3)) };
  });
  console.log('    画案画布尺寸:', JSON.stringify(deskMetrics));
  if (!deskMetrics || deskMetrics.ratio < 0.8 || deskMetrics.ratio > 1.0) throw new Error('画案画布幅面比例异常: ' + JSON.stringify(deskMetrics));
  await shot('04-proof-stage.png');
  await clickTest('proof-L');
  await page.waitForSelector('[data-test="handoff"]', { timeout: 5000 });

  console.log('7) 左缝校正回校 + 封存');
  await clickTest('block-SL');
  await clickTest('mix-auto-correct');
  await clickTest('apply-paint');
  await clickTest('seal-block');

  console.log('8) 交罐换席');
  await clickTest('handoff');
  await page.waitForSelector('[data-test="seat-tab-R"].active', { timeout: 5000 });

  console.log('9) 右席三块景 + 封存');
  for (const id of ['R1', 'R2', 'R3']) await paintBlock(id, { seal: true });

  console.log('10) 右缝智能校正 + 湿接落笔 + 封存');
  await clickTest('block-SR');
  await clickTest('mix-auto-correct');
  await clickTest('apply-paint');
  await clickTest('seal-block');
  await shot('05-paint-finished.png');

  const progress = await page.locator('[data-test="progress-paint"]').textContent();
  console.log('    落笔进度:', progress);
  if (progress.trim() !== '8/8') throw new Error('未完成八块: ' + progress);

  console.log('11) 晾干 → 并置 → 像素复测结算');
  await clickTest('dry');
  await page.waitForSelector('[data-test="reveal-stage"]', { timeout: 8000 });
  await page.waitForSelector('[data-test="verdict-L"]', { timeout: 25000 });
  await page.waitForFunction(() => {
    const el = document.querySelector('[data-test="settle-headline"] h1');
    return el && /复测结算/.test(el.textContent || '');
  }, { timeout: 15000 });
  await sleep(1000); // 等 canvas 采样与报告渲染稳定
  const revealMetrics = await page.evaluate(() => {
    const out = { scrollW: document.documentElement.scrollWidth, innerW: window.innerWidth, sheets: {} };
    for (const t of ['juxta-L', 'juxta-R']) {
      const c = document.querySelector(`[data-test="${t}"]`);
      if (c) out.sheets[t] = { clientW: c.clientWidth, clientH: c.clientHeight, attrW: c.width, attrH: c.height, ratio: Number((c.clientHeight / c.clientWidth).toFixed(3)) };
    }
    return out;
  });
  console.log('    并置画布/页宽:', JSON.stringify(revealMetrics));
  for (const s of Object.values(revealMetrics.sheets)) {
    if (s.ratio < 0.8 || s.ratio > 1.0) throw new Error('并置画片幅面比例异常: ' + JSON.stringify(s));
  }
  await shot('06-reveal.png');

  const textL = await page.locator('[data-test="verdict-L"]').innerText();
  const textR = await page.locator('[data-test="verdict-R"]').innerText();
  console.log('    左判定卡:\n' + textL.replace(/\n/g, '\n      '));
  console.log('    右判定卡:\n' + textR.replace(/\n/g, '\n      '));
  const passL = /承诺达成/.test(textL);
  const passR = /承诺达成/.test(textR);
  if (!passL || !passR) throw new Error(`金局浏览器结算未双达成 L=${passL} R=${passR}`);

  const refVisible = await page.locator('[data-test="unused-reference"] svg').count();
  if (!refVisible) throw new Error('未参与选定的参照未在揭晓屏出现');
  const seamTable = await page.locator('[data-test="jar-retest"]').innerText();
  const reportText = await page.locator('[data-test="settle-report"]').innerText();
  fs.writeFileSync(path.join(SHOTS, 'reveal-report.txt'),
    `=== 罐底复测区 ===\n${seamTable}\n\n=== 结算报告 ===\n${reportText}\n`, 'utf8');
  console.log('    罐底复测区文本:', seamTable.replace(/\n/g, ' | ').slice(0, 260));

  console.log('12) 复演');
  await clickTest('replay');
  await page.waitForSelector('.opening-beat', { timeout: 8000 });
  await shot('07-replay.png');

  console.log('13) 对照件库');
  await page.locator('.nav-btn[data-view="artifacts"]').click();
  await page.waitForSelector('.art-item', { timeout: 8000 });
  await shot('08-artifacts.png');
  await page.locator('.art-item', { hasText: '未参与选定的参照' }).click();
  await page.waitForSelector('.art-ref-frame svg', { timeout: 5000 });
  await shot('09-unused-reference.png');
  const artCount = await page.locator('.art-item').count();
  if (artCount < 8) throw new Error('对照件条目不足: ' + artCount);

  console.log('14) 深链 #/artifacts/golden-record');
  await page.goto(BASE + '/#/artifacts/golden-record', { waitUntil: 'networkidle', timeout: 30000 });
  await page.waitForSelector('.art-json', { timeout: 8000 });
  const jsonLen = (await page.locator('.art-json').innerText()).length;
  if (jsonLen < 1000) throw new Error('金局记录 JSON 未嵌入展示');
  await shot('10-deep-link-golden.png');
  const deepLinkLayout = await page.evaluate(() => {
    const pre = document.querySelector('.art-json');
    return {
      scrollW: document.documentElement.scrollWidth,
      innerW: window.innerWidth,
      preClientW: pre ? pre.clientWidth : null,
      preScrollW: pre ? pre.scrollWidth : null,
    };
  });
  console.log('    深链 JSON 布局:', JSON.stringify(deepLinkLayout));
  if (deepLinkLayout.scrollW > deepLinkLayout.innerW + 2) throw new Error('对照件 JSON 页存在横向溢出: ' + JSON.stringify(deepLinkLayout));
  const toastInfo = await page.evaluate(() => [...document.querySelectorAll('#toast-wrap .toast')]
    .map((t) => ({ text: (t.textContent || '').slice(0, 30), opacity: getComputedStyle(t).opacity })));
  await sleep(4200); // 观察遗留 toast 是否按 3.2s 生命周期自行移除
  const toastCountAfterWait = await page.locator('#toast-wrap .toast').count();
  const toastCount = await page.locator('#toast-wrap .toast').count();

  result = {
    ok: true, passL, passR, refVisible: !!refVisible, artCount, jsonLen,
    deskMetrics, revealMetrics, deepLinkLayout, toastInfo, toastCount, toastCountAfterWait,
    errors, at: new Date().toISOString(),
  };
  fs.writeFileSync(path.join(SHOTS, 'smoke-result.json'), JSON.stringify(result, null, 2));
  console.log('\n浏览器冒烟全部通过；截图在 test-shots/');
} catch (e) {
  console.error('\n冒烟失败:', e.message);
  result = { ok: false, error: e.message, errors, at: new Date().toISOString() };
  fs.writeFileSync(path.join(SHOTS, 'smoke-result.json'), JSON.stringify(result, null, 2));
  if (page) await page.screenshot({ path: path.join(SHOTS, '99-error.png'), fullPage: false }).catch(() => {});
  process.exitCode = 1;
} finally {
  if (browser) await browser.close().catch(() => {});
  if (server) {
    server.kill('SIGTERM');
    await sleep(300);
    if (!server.killed) server.kill('SIGKILL');
  }
  if (errors.length) {
    console.log('浏览器控制台错误 (' + errors.length + '):');
    errors.forEach((e) => console.log('  !', e));
    fs.writeFileSync(path.join(SHOTS, 'console-errors.txt'), errors.join('\n'), 'utf8');
    if (errors.some((e) => e.startsWith('pageerror:'))) process.exitCode = 1;
  }
}
