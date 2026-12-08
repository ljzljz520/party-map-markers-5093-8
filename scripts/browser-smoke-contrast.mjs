// 对照分支浏览器 E2E：UI 走「试右半 → 错过湿接 → 不换约」路径，
// 验证失败判定卡、干接硬边与真实像素结算（左席缝约未达成、右席重制约达成）。
// 运行：npm run smoke:contrast（独立服务端口 8124，证据写 test-shots/contrast-*）。
import { spawn } from 'node:child_process';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SHOTS = path.join(ROOT, 'test-shots');
fs.mkdirSync(SHOTS, { recursive: true });
const PORT = 8124;
const BASE = `http://127.0.0.1:${PORT}`;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const server = spawn(process.execPath, [path.join(__dirname, 'serve.mjs'), String(PORT)], {
  cwd: ROOT, stdio: ['ignore', 'pipe', 'pipe'],
});
server.stdout.on('data', (d) => process.stdout.write(`[serve] ${d}`));
server.stderr.on('data', (d) => process.stderr.write(`[serve] ${d}`));

const libDirs = [];
if (process.env.CHROME_LIB_PATH) libDirs.push(...process.env.CHROME_LIB_PATH.split(':'));
for (const p of ['/tmp/chrome-deps/root/usr/lib/aarch64-linux-gnu', '/tmp/chrome-deps/root/lib/aarch64-linux-gnu']) {
  if (fs.existsSync(p) && !libDirs.includes(p)) libDirs.push(p);
}
const env = { ...process.env, LD_LIBRARY_PATH: libDirs.join(':') + (process.env.LD_LIBRARY_PATH ? ':' + process.env.LD_LIBRARY_PATH : '') };

const errors = [];
let browser, page;
const result = { ok: false };

try {
  for (let i = 0; i < 60; i++) {
    try { if ((await fetch(BASE + '/')).ok) break; } catch { /* wait */ }
    await sleep(300);
  }
  browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu'], env });
  page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
  page.on('console', (m) => { if (m.type() === 'error') errors.push('console.error: ' + m.text()); });
  page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));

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
  const shot = async (name) => {
    await page.evaluate(() => window.scrollTo(0, 0)).catch(() => {});
    await sleep(500);
    await page.screenshot({ path: path.join(SHOTS, name), fullPage: true });
  };

  await page.goto(BASE + '/', { waitUntil: 'networkidle', timeout: 30000 });
  await page.locator('.nav-btn[data-view="workshop"]').click();
  await page.waitForSelector('.opening-beat', { timeout: 8000 });
  await page.getByRole('button', { name: /开画准备 · 进入备料立约/ }).click();
  await page.waitForSelector('.rotation-tray', { timeout: 8000 });
  await page.getByRole('button', { name: /轮换颜料与印纸/ }).click();
  await sleep(200);
  await page.getByRole('button', { name: /封罐 · 留下罐底色样/ }).click();
  await page.waitForSelector('.tag.green', { timeout: 5000 });
  await page.getByRole('button', { name: /开画 · 进入两席作画/ }).click();
  await page.waitForSelector('[data-test="swap-contract"]', { timeout: 8000 });

  // 不交换契约：L=缝色相连（将失败），R=块色可重制（将达成）
  for (const id of ['L1', 'L2', 'L3']) await paintBlock(id, { seal: true });
  await paintBlock('SL');
  await page.waitForSelector('[data-test="proof-stage"]', { timeout: 5000 });
  const proofRTiming = await page.locator('[data-test="proof-R"]').innerText();
  console.log('试右卡片文案:', proofRTiming.replace(/\n/g, ' | '));
  await clickTest('proof-R');
  await page.waitForSelector('[data-test="handoff"]', { timeout: 5000 });
  await clickTest('handoff');
  await page.waitForSelector('[data-test="seat-tab-R"].active', { timeout: 5000 });

  for (const id of ['R1', 'R2', 'R3']) await paintBlock(id, { seal: true });
  await clickTest('block-SR');
  await clickTest('apply-paint'); // 不做智能校正，原罐配方
  await clickTest('seal-block');
  const progress = await page.locator('[data-test="progress-paint"]').textContent();
  console.log('落笔进度:', progress.trim());
  if (progress.trim() !== '8/8') throw new Error('未完成八块: ' + progress);

  await clickTest('dry');
  await page.waitForSelector('[data-test="reveal-stage"]', { timeout: 8000 });
  await page.waitForSelector('[data-test="verdict-L"]', { timeout: 25000 });
  await page.waitForFunction(() => {
    const el = document.querySelector('[data-test="settle-headline"] h1');
    return el && /复测结算/.test(el.textContent || '');
  }, { timeout: 15000 });
  await sleep(1200);
  await shot('contrast-reveal.png');

  const textL = await page.locator('[data-test="verdict-L"]').innerText();
  const textR = await page.locator('[data-test="verdict-R"]').innerText();
  console.log('左判定卡:\n' + textL.replace(/\n/g, '\n  '));
  console.log('右判定卡:\n' + textR.replace(/\n/g, '\n  '));
  const lFail = /未达成/.test(textL) && /缝色相连/.test(textL);
  const rPass = /承诺达成/.test(textR) && /块色可重制/.test(textR);
  const refVisible = await page.locator('[data-test="unused-reference"] svg').count();
  const report = await page.locator('[data-test="settle-report"]').innerText();
  const missed = /错过|干接|missed|硬边/.test(report);
  console.log('分支断言: L缝约未达成 =', lFail, '; R重制约达成 =', rPass, '; 参照现身 =', !!refVisible, '; 失接文案 =', missed);
  if (!lFail || !rPass || !refVisible || !missed) throw new Error('对照分支结算渲染不符合预期');

  result.ok = true;
  result.lFail = lFail; result.rPass = rPass; result.refVisible = !!refVisible; result.missedCopy = missed;
  result.errors = errors;
  result.at = new Date().toISOString();
  fs.writeFileSync(path.join(SHOTS, 'contrast-result.json'), JSON.stringify(result, null, 2));
  console.log('对照分支浏览器探针通过');
} catch (e) {
  console.error('对照探针失败:', e.message);
  result = { ok: false, error: e.message, errors, at: new Date().toISOString() };
  fs.writeFileSync(path.join(SHOTS, 'contrast-result.json'), JSON.stringify(result, null, 2));
  if (page) await page.screenshot({ path: path.join(SHOTS, 'contrast-error.png'), fullPage: false }).catch(() => {});
  process.exitCode = 1;
} finally {
  if (browser) await browser.close().catch(() => {});
  server.kill('SIGTERM');
  await sleep(300);
  if (!server.killed) server.kill('SIGKILL');
  if (errors.length) {
    console.log('控制台错误:', errors.length);
    errors.forEach((e) => console.log('  !', e));
    if (errors.some((e) => e.startsWith('pageerror:'))) process.exitCode = 1;
  }
}
