// Nota bene local server — serves the app and saves everything into ./data
//   data/state.json        all projects, messages, to-dos, cards, events, docs
//   data/files/<project>/  uploaded files & images (real files you can open)
//   data/docs/<project>/   a .md copy of every doc (kept in sync automatically)
//   data/backups/          one dated copy of state.json per day (last 30 kept)
// No dependencies. Only listens on 127.0.0.1, so nothing is reachable from other machines.
const http = require('http'), fs = require('fs'), fsp = fs.promises, path = require('path'), { spawn } = require('child_process');

const PORT = Number(process.env.TRAILHEAD_PORT) || 4141;
const ROOT = __dirname;
const DATA = process.env.TRAILHEAD_DATA || path.join(ROOT, 'data');
const FILES = path.join(DATA, 'files'), DOCS = path.join(DATA, 'docs'), BACKUPS = path.join(DATA, 'backups');
const STATE = path.join(DATA, 'state.json');
const NO_OPEN = process.argv.includes('--no-open') || !!process.env.TRAILHEAD_NO_OPEN;
const URL_BASE = `http://localhost:${PORT}/`;
for (const d of [DATA, FILES, DOCS, BACKUPS]) fs.mkdirSync(d, { recursive: true });

const log = (...a) => { const line = `[${new Date().toISOString()}] ${a.join(' ')}\n`; process.stdout.write(line); fs.appendFile(path.join(DATA, 'server.log'), line, () => {}); };
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.bmp': 'image/bmp',
  '.pdf': 'application/pdf', '.txt': 'text/plain; charset=utf-8', '.md': 'text/plain; charset=utf-8', '.csv': 'text/plain; charset=utf-8',
  '.mp4': 'video/mp4', '.webm': 'video/webm', '.mp3': 'audio/mpeg', '.wav': 'audio/wav' };
const safe = s => String(s || '').replace(/[<>:"/\\|?*\x00-\x1f]/g, '_').replace(/[. ]+$/, '').trim().slice(0, 120) || 'untitled';
const err = (code, msg) => Object.assign(new Error(msg), { code });
function inside(base, rel){
  const full = path.resolve(base, String(rel || ''));
  if (!full.startsWith(path.resolve(base) + path.sep)) throw err(400, 'bad path');
  return full;
}
function uniqueName(dir, name){
  const ext = path.extname(name), base = name.slice(0, name.length - ext.length);
  let n = 1, cand = name;
  while (fs.existsSync(path.join(dir, cand))) cand = `${base} (${++n})${ext}`;
  return cand;
}
function readBody(req, limit){
  return new Promise((res, rej) => {
    const chunks = []; let size = 0;
    req.on('data', c => { size += c.length; if (size > limit) { rej(err(413, 'too large')); req.destroy(); } else chunks.push(c); });
    req.on('end', () => res(Buffer.concat(chunks))); req.on('error', rej);
  });
}
async function writeAtomic(file, data){ const tmp = file + '.tmp'; await fsp.writeFile(tmp, data); await fsp.rename(tmp, file); }

/* state + daily backups */
let lastBackupDay = '';
async function saveState(buf){
  const state = JSON.parse(buf.toString('utf8'));
  if (!state || !Array.isArray(state.projects)) throw err(400, 'invalid state');
  const day = new Date().toISOString().slice(0, 10);
  if (day !== lastBackupDay && fs.existsSync(STATE)) {           // keep yesterday's version before the first save of a new day
    lastBackupDay = day;
    const b = path.join(BACKUPS, `state-${day}.json`);
    if (!fs.existsSync(b)) await fsp.copyFile(STATE, b);
    const all = (await fsp.readdir(BACKUPS)).filter(f => f.startsWith('state-')).sort();
    for (const f of all.slice(0, Math.max(0, all.length - 30))) await fsp.unlink(path.join(BACKUPS, f));
  }
  await writeAtomic(STATE, buf);
  docsQueue = docsQueue.then(() => syncDocs(state)).catch(e => log('docs sync failed:', e.message));
}

/* mirror every doc to data/docs/<project>/<title>.md */
let docsQueue = Promise.resolve();
async function syncDocs(state){
  const want = new Map();
  for (const p of state.projects) {
    const dir = safe(p.name), used = new Set();
    const vaultItems = p.tools ? p.tools.filter(t => t.type === 'vault').flatMap(t => t.items || []) : (p.vault || []);
    for (const d of vaultItems.filter(v => v.type === 'doc')) {
      const name = safe(d.name); let cand = name + '.md', n = 1;
      while (used.has(cand.toLowerCase())) cand = `${name} (${++n}).md`;
      used.add(cand.toLowerCase());
      want.set(path.join(dir, cand).toLowerCase(), { rel: path.join(dir, cand), text: `# ${d.name}\n\n${d.body || ''}\n` });
    }
  }
  for (const { rel, text } of want.values()) {
    const full = path.join(DOCS, rel);
    await fsp.mkdir(path.dirname(full), { recursive: true });
    let old = null; try { old = await fsp.readFile(full, 'utf8'); } catch {}
    if (old !== text) await fsp.writeFile(full, text);
  }
  for (const pd of await fsp.readdir(DOCS, { withFileTypes: true })) {
    if (!pd.isDirectory()) continue;
    const dir = path.join(DOCS, pd.name);
    for (const f of await fsp.readdir(dir)) if (f.endsWith('.md') && !want.has(path.join(pd.name, f).toLowerCase())) await fsp.unlink(path.join(dir, f));
    if (!(await fsp.readdir(dir)).length) await fsp.rmdir(dir);
  }
}

function openInExplorer(dir){ spawn('explorer.exe', [dir], { detached: true, stdio: 'ignore' }).unref(); }
function openUI(){
  if (NO_OPEN) return;
  const edge = ['C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe', 'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe'].find(f => fs.existsSync(f));
  const child = edge
    ? spawn(edge, ['--app=' + URL_BASE], { detached: true, stdio: 'ignore' })                 // app-style window, no tabs/address bar
    : spawn('cmd.exe', ['/c', 'start', '', URL_BASE], { detached: true, stdio: 'ignore', windowsHide: true });
  child.unref();
}

const send = (res, code, body, type = 'application/json') => { res.writeHead(code, { 'Content-Type': type, 'Cache-Control': 'no-store' }); res.end(typeof body === 'string' || Buffer.isBuffer(body) ? body : JSON.stringify(body)); };

const server = http.createServer(async (req, res) => {
  try {
    const u = new URL(req.url, URL_BASE), q = u.searchParams;
    // Only answer requests addressed to this machine, and require a custom header on writes,
    // so other websites open in your browser can't read or change your data.
    if (!/^(localhost|127\.0\.0\.1)(:\d+)?$/.test(req.headers.host || '')) return send(res, 403, { error: 'forbidden' });
    if (req.method !== 'GET' && req.headers['x-trailhead'] !== '1') return send(res, 403, { error: 'forbidden' });

    if (req.method === 'GET' && (u.pathname === '/' || u.pathname === '/index.html')) return send(res, 200, await fsp.readFile(path.join(ROOT, 'index.html')), MIME['.html']);
    if (req.method === 'GET' && u.pathname === '/favicon.ico' && fs.existsSync(path.join(ROOT, 'nota-bene.ico'))) return send(res, 200, await fsp.readFile(path.join(ROOT, 'nota-bene.ico')), MIME['.ico']);
    if (req.method === 'GET' && u.pathname === '/logo.png' && fs.existsSync(path.join(ROOT, 'logo.png'))) return send(res, 200, await fsp.readFile(path.join(ROOT, 'logo.png')), MIME['.png']);
    if (req.method === 'GET' && /^\/fonts\/[\w-]+\.woff2$/.test(u.pathname) && fs.existsSync(path.join(ROOT, u.pathname))) {
      res.writeHead(200, { 'Content-Type': 'font/woff2', 'Cache-Control': 'max-age=604800' }); return res.end(await fsp.readFile(path.join(ROOT, u.pathname)));
    }
    if (u.pathname === '/api/ping') return send(res, 200, { app: 'notabene', data: DATA });

    if (u.pathname === '/api/state') {
      if (req.method === 'GET') return fs.existsSync(STATE) ? send(res, 200, await fsp.readFile(STATE)) : send(res, 204, '');
      if (req.method === 'PUT' || req.method === 'POST') { await saveState(await readBody(req, 200 * 1024 * 1024)); return send(res, 200, { ok: true }); }
    }
    if (u.pathname === '/api/file') {
      if (req.method === 'PUT') {
        const dir = path.join(FILES, safe(q.get('project')));
        await fsp.mkdir(dir, { recursive: true });
        const name = uniqueName(dir, safe(q.get('name')));
        await fsp.writeFile(path.join(dir, name), await readBody(req, 2 * 1024 * 1024 * 1024));
        log('saved file', path.join(path.basename(dir), name));
        return send(res, 200, { path: path.basename(dir) + '/' + name });
      }
      const full = inside(FILES, q.get('path'));
      if (req.method === 'DELETE') { await fsp.unlink(full).catch(e => { if (e.code !== 'ENOENT') throw e; }); return send(res, 200, { ok: true }); }
      if (req.method === 'GET') {
        if (!fs.existsSync(full)) return send(res, 404, { error: 'missing' });
        const st = await fsp.stat(full);
        res.writeHead(200, { 'Content-Type': MIME[path.extname(full).toLowerCase()] || 'application/octet-stream', 'Content-Length': st.size, 'Cache-Control': 'no-cache' });
        return fs.createReadStream(full).pipe(res);
      }
    }
    if (u.pathname === '/api/open-folder' && req.method === 'POST') {
      const which = q.get('which'), proj = q.get('project');
      let dir = which === 'docs' ? DOCS : which === 'files' ? FILES : DATA;
      if (proj && which !== 'data') { const pd = path.join(dir, safe(proj)); if (fs.existsSync(pd)) dir = pd; }
      openInExplorer(dir); return send(res, 200, { ok: true });
    }
    send(res, 404, { error: 'not found' });
  } catch (e) {
    log('error', req.method, req.url, e.message);
    send(res, typeof e.code === 'number' ? e.code : 500, { error: e.message });
  }
});

server.on('error', e => {
  if (e.code === 'EADDRINUSE') { openUI(); process.exit(0); }   // already running: just open another window
  log('server error:', e.message); process.exit(1);
});
server.listen(PORT, '127.0.0.1', () => { log(`Nota bene running at ${URL_BASE} — data in ${DATA}`); openUI(); });
