// Run with Node 24 after npm ci. Set CHROME_BIN or FFMPEG_BIN when those tools
// are not in their usual locations. Pass one or more scene slugs to re-render a subset.
import { spawn, execFile } from 'node:child_process';
import { createHash } from 'node:crypto';
import { setTimeout as sleep } from 'node:timers/promises';
import { mkdtemp, mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

const run = promisify(execFile);
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const output = join(root, 'public/motion');
const chromeBin = process.env.CHROME_BIN || (process.platform === 'darwin'
  ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' : 'chromium');
const ffmpeg = process.env.FFMPEG_BIN || 'ffmpeg';
const width = 840;
const height = 396;
const fps = 20;

// Choose a still that shows the distinctive action of each scene.
const groups = [
  { file: 'research-system-scenes', component: 'ResearchSystemScene', scenes: [
    ['repolaunch', .76], ['ara', .75], ['refinejepa', .77],
  ] },
  { file: 'coding-agent-scenes', component: 'CodingAgentScene', scenes: [
    ['chainswe', .81], ['swe-edit', .55], ['swe-edit-project', .48, { kind: 'swe-edit', variant: 'project' }],
  ] },
  { file: 'other-publication-scenes', component: 'OtherPublicationScene', scenes: [
    ['oracle-swe', .68], ['lita', .17], ['cocot', .68], ['slot-filling', .77],
  ] },
];
const requested = process.argv.slice(2);
const allNames = groups.flatMap(group => group.scenes.map(scene => scene[0]));
for (const name of requested) {
  if (!allNames.includes(name)) throw Error(`Unknown scene "${name}". Choices: ${allNames.join(', ')}`);
}

async function renderSceneDocuments() {
  const vite = await createServer({ root, configFile: false, appType: 'custom', logLevel: 'error',
    server: { middlewareMode: true, watch: null }, optimizeDeps: { noDiscovery: true } });
  const jobs = [];
  try {
    for (const group of groups) {
      const module = await vite.ssrLoadModule(`/components/${group.file}.tsx`);
      const css = await readFile(join(root, 'components', group.file + '.css'), 'utf8');
      for (const [slug, posterTime, props = { kind: slug }] of group.scenes) {
        if (requested.length && !requested.includes(slug)) continue;
        const svg = renderToStaticMarkup(createElement(module[group.component], props));
        const html = `<!doctype html><meta charset="utf-8"><style>
          html,body { margin:0; width:100%; height:100%; overflow:hidden; background:white;
            font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif }
          ${css}</style>${svg}`;
        jobs.push({ slug, posterTime, html });
      }
    }
    return jobs;
  } finally { await vite.close(); }
}

async function startChrome(profile) {
  const chrome = spawn(chromeBin, ['--headless', '--no-first-run', '--disable-extensions',
    '--disable-background-networking', '--disable-backgrounding-occluded-windows',
    '--disable-renderer-backgrounding', '--disable-background-timer-throttling',
    '--hide-scrollbars', '--remote-debugging-port=0', `--user-data-dir=${profile}`, 'about:blank'],
    { stdio: 'ignore' });
  let startError;
  chrome.on('error', error => { startError = error; });
  for (let attempt = 0; attempt < 200; attempt++) {
    if (startError) throw startError;
    if (chrome.exitCode !== null) throw Error(`Chrome exited with code ${chrome.exitCode}`);
    try {
      const [port] = (await readFile(join(profile, 'DevToolsActivePort'), 'utf8')).split('\n');
      return { chrome, base: `http://127.0.0.1:${port}` };
    } catch (error) { if (error.code !== 'ENOENT') throw error; }
    await sleep(75);
  }
  chrome.kill();
  throw Error('Chrome did not open its debugging port.');
}

async function openTab(base) {
  const response = await fetch(base + '/json/new?about:blank', { method: 'PUT' });
  if (!response.ok) throw Error(`Chrome could not create a tab (${response.status})`);
  const { id, webSocketDebuggerUrl } = await response.json();
  const ws = new WebSocket(webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    ws.addEventListener('open', resolve, { once: true });
    ws.addEventListener('error', reject, { once: true });
  });
  const pending = new Map();
  let next = 0;
  ws.addEventListener('message', ({ data }) => {
    const { id, result, error } = JSON.parse(data);
    const callback = pending.get(id);
    if (!callback) return;
    pending.delete(id);
    if (error) callback.reject(Error(error.message));
    else callback.resolve(result);
  });
  ws.addEventListener('close', () => {
    for (const callback of pending.values()) callback.reject(Error('Chrome disconnected'));
    pending.clear();
  });
  function send(method, params = {}) {
    return new Promise((resolve, reject) => {
      const id = ++next;
      pending.set(id, { resolve, reject });
      ws.send(JSON.stringify({ id, method, params }));
    });
  }
  async function evaluate(expression) {
    const value = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    if (value.exceptionDetails) throw Error(value.exceptionDetails.exception?.description || value.exceptionDetails.text);
    return value.result.value;
  }
  await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }] });
  return { send, evaluate, close: async () => { ws.close(); await fetch(base + '/json/close/' + id); } };
}

async function encodeScene(tab, temp, { slug, posterTime, html }) {
  const frames = join(temp, slug);
  await mkdir(frames);
  const tree = await tab.send('Page.getFrameTree');
  await tab.send('Page.setDocumentContent', { frameId: tree.frameTree.frame.id, html });
  // CSS animation delays intentionally offset individual stages. Seek into the
  // second cycle so those delays are already active at the first loop boundary.
  const period = await tab.evaluate(`(async () => {
    await document.fonts.ready;
    getComputedStyle(document.querySelector('svg')).display;
    const animations = document.getAnimations();
    if (!animations.length) throw Error('No CSS animations');
    animations.forEach(animation => animation.pause());
    await Promise.all(animations.map(animation => animation.ready));
    const durations = new Set(animations.map(animation => animation.effect.getTiming().duration));
    if (durations.size !== 1) throw Error('Expected a shared loop duration');
    window.sceneAnimations = animations;
    return [...durations][0];
  })()`);
  const count = Math.round(period * fps / 1000);
  console.log(`Rendering ${slug} · ${count} frames · ${period / 1000} s`);
  const filename = frame => join(frames, `${String(frame).padStart(4, '0')}.png`);
  const capturedFrames = new Set();
  for (let frame = 0; frame < count; frame++) {
    const time = period + period * frame / count;
    await tab.evaluate(`window.sceneAnimations.forEach(a => { a.currentTime = ${time} }); document.documentElement.getBoundingClientRect(); true`);
    const image = await tab.send('Page.captureScreenshot', { format: 'png', fromSurface: true, optimizeForSpeed: true });
    const png = Buffer.from(image.data, 'base64');
    capturedFrames.add(createHash('sha256').update(png).digest('hex'));
    await writeFile(filename(frame), png);
  }
  if (capturedFrames.size < 4) throw Error(slug + ' has no visible motion in Chrome');
  const video = join(frames, 'loop.mp4');
  const poster = join(frames, 'poster.webp');
  const ffArgs = ['-nostdin', '-loglevel', 'error', '-y'];
  await run(ffmpeg, [...ffArgs, '-framerate', String(fps), '-i', join(frames, '%04d.png'), '-an',
    '-c:v', 'libx264', '-preset', 'slow', '-crf', '18', '-threads', '2',
    '-pix_fmt', 'yuv420p', '-movflags', '+faststart', video]);
  await run(ffmpeg, [...ffArgs, '-i', filename(Math.round(posterTime * (count - 1))),
    '-frames:v', '1', '-c:v', 'libwebp', '-quality', '92', poster]);
  const { stdout } = await run(ffmpeg, ['-v', 'error', '-i', video, '-f', 'framemd5', '-']);
  const checksums = stdout.split('\n').filter(row => /^\s*0,/.test(row)).map(row => row.split(',').pop().trim());
  if (checksums.length !== count || new Set(checksums).size < 4) throw Error(slug + ' failed decoded motion verification');
  await rename(video, join(output, slug + '.mp4'));
  await rename(poster, join(output, slug + '.webp'));
  await rm(frames, { recursive: true });
  console.log(`Verified ${slug} · ${new Set(checksums).size} distinct decoded frames`);
}

const jobs = await renderSceneDocuments();
await mkdir(output, { recursive: true });
const temp = await mkdtemp(join(tmpdir(), 'motion-previews-'));
let browser;
try {
  browser = await startChrome(join(temp, 'chrome'));
  const workers = Array.from({ length: Math.min(3, jobs.length) }, async () => {
    const tab = await openTab(browser.base);
    try {
      let job;
      while ((job = jobs.shift())) await encodeScene(tab, temp, job);
    } finally { await tab.close(); }
  });
  const outcomes = await Promise.allSettled(workers);
  const failure = outcomes.find(outcome => outcome.status === 'rejected');
  if (failure) throw failure.reason;
} finally {
  if (browser) {
    const closed = new Promise(resolve => browser.chrome.once('close', resolve));
    browser.chrome.kill();
    await closed;
  }
  await rm(temp, { recursive: true, force: true });
}
