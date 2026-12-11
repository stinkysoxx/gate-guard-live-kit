// Bridge TikTok LIVE -> Roblox (PROMPT.md §10). Roblox server poll GET /events setiap ~1 saat.
//   node index.js                 baca config.json, sambung ke TikTok LIVE
//   node index.js nama_tiktok     sama, tapi guna nama ini
//   node index.js --sim           tiada TikTok: hantar event palsu untuk uji
//   node index.js --tunnel        juga buka tunnel Cloudflare (link awam untuk game yang dah publish)
// Endpoint (semua kecuali /health perlu header x-bridge-token):
//   GET  /health                  status ringkas
//   GET  /events?since=N          event dengan id > N
//   POST /simulate                badan JSON: satu event atau senarai event (untuk uji manual)
//   POST /config                  {"tiktokUsername": "nama"}: tukar akaun TikTok (dihantar dari panel ⚙ dalam game)
import http from 'node:http';
import { spawn } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createQueue } from './queue.js';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const CONFIG_PATH = path.join(DIR, 'config.json');
const FLUSH_MS = 500; // gabung like & viewer setiap 0.5 saat (PROMPT.md §10.1, §11)
const KEEP_EVENTS = 5000;
const MAX_PER_POLL = 500;
const MAX_BODY = 64 * 1024;

// ---------------------------------------------------------------- Config
function loadConfig() {
  let cfg = {};
  if (fs.existsSync(CONFIG_PATH)) {
    cfg = JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf8'));
  }
  // robloxApiKey/universeId/robloxUserId: pilihan, untuk hantar link tunnel terus ke game (lihat setup-key.js)
  const defaults = { tiktokUsername: '', token: '', host: '127.0.0.1', port: 8787, signApiKey: '', robloxApiKey: '', universeId: '', robloxUserId: '' };
  cfg = { ...defaults, ...cfg };
  if (!cfg.token) {
    cfg.token = crypto.randomBytes(24).toString('hex');
    fs.writeFileSync(CONFIG_PATH, JSON.stringify(cfg, null, 2) + '\n');
    console.log(`[bridge] config.json dicipta dengan token baru. Isi token dalam game (butang ⚙).`);
  }
  return cfg;
}

const args = process.argv.slice(2);
const SIM = args.includes('--sim');
const TUNNEL = args.includes('--tunnel');
const cfg = loadConfig();
let username = (args.find((a) => !a.startsWith('--')) || cfg.tiktokUsername || '').replace(/^@/, '');
const validUsername = (u) => typeof u === 'string' && /^@?[A-Za-z0-9._]{2,32}$/.test(u);

// ---------------------------------------------------------------- Queue event
const bootId = crypto.randomBytes(6).toString('hex'); // Roblox reset `since` bila bridge restart
let status = SIM ? 'sim' : 'starting';
const queue = createQueue({ keep: KEEP_EVENTS });
const emit = queue.emit;
setInterval(queue.flush, FLUSH_MS);

// ---------------------------------------------------------------- HTTP
const tokenBuf = Buffer.from(cfg.token);
function authorized(req) {
  const given = Buffer.from(String(req.headers['x-bridge-token'] || ''));
  return given.length === tokenBuf.length && crypto.timingSafeEqual(given, tokenBuf);
}

function send(res, code, body) {
  res.writeHead(code, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(body));
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://bridge');
  if (req.method === 'GET' && url.pathname === '/health') {
    return send(res, 200, { ok: true, status, username: username || null, seq: queue.seq() });
  }
  if (!authorized(req)) return send(res, 401, { error: 'token salah' });

  if (req.method === 'GET' && url.pathname === '/events') {
    const since = Number(url.searchParams.get('since')) || 0;
    const fresh = queue.since(since, MAX_PER_POLL);
    return send(res, 200, { bootId, status, username: username || null, seq: fresh.length ? fresh[fresh.length - 1].id : Math.max(since, 0), latest: queue.seq(), events: fresh });
  }

  if (req.method === 'POST' && (url.pathname === '/simulate' || url.pathname === '/config')) {
    let body = '';
    req.on('data', (c) => {
      body += c;
      if (body.length > MAX_BODY) req.destroy();
    });
    req.on('end', () => {
      let data;
      try {
        data = JSON.parse(body);
      } catch {
        return send(res, 400, { error: 'JSON tak sah' });
      }
      if (url.pathname === '/config') {
        if (!validUsername(data?.tiktokUsername)) return send(res, 400, { error: 'nama TikTok tak sah' });
        setUsername(data.tiktokUsername.replace(/^@/, ''));
        return send(res, 200, { ok: true, username, status });
      }
      const list = Array.isArray(data) ? data : [data];
      list.forEach(emit);
      send(res, 200, { ok: true, queued: list.length });
    });
    return;
  }
  send(res, 404, { error: 'tiada' });
});

server.listen(cfg.port, cfg.host, () => {
  console.log(`[bridge] dengar di http://${cfg.host}:${cfg.port}  (boot ${bootId})`);
  if (TUNNEL) return startTunnel();
  console.log('[bridge] Dalam game, tekan ⚙ dan isi:');
  console.log(`           Link bridge : http://${cfg.host === '0.0.0.0' ? '127.0.0.1' : cfg.host}:${cfg.port}`);
  console.log(`           Token       : ${cfg.token}`);
});

// ---------------------------------------------------------------- Hantar link ke game (Open Cloud)
// Tulis link ke DataStore game (GateGuardSettings / bridgeurl_<userId>). Server game baca entri ini bila
// link lama gagal, jadi streamer tak perlu tampal. Perlu API key dengan skop universe-datastores.objects
// create + update. Return true jika berjaya.
async function publishLink(link) {
  if (!cfg.robloxApiKey || !cfg.universeId || !cfg.robloxUserId) return false;
  const url = `https://apis.roblox.com/cloud/v2/universes/${encodeURIComponent(cfg.universeId)}/data-stores/GateGuardSettings/entries/bridgeurl_${encodeURIComponent(cfg.robloxUserId)}?allowMissing=true`;
  try {
    const res = await fetch(url, {
      method: 'PATCH',
      headers: { 'x-api-key': cfg.robloxApiKey, 'content-type': 'application/json' },
      body: JSON.stringify({ value: { url: link, at: Date.now() } }),
    });
    if (res.ok) return true;
    const why = (await res.text().catch(() => '')).slice(0, 200);
    console.warn(`[auto] gagal hantar link ke game (HTTP ${res.status}: ${why}). Semak API key, atau tampal link manual.`);
  } catch (err) {
    console.warn(`[auto] gagal hantar link ke game (${err.message}). Tampal link manual.`);
  }
  return false;
}

// ---------------------------------------------------------------- Tunnel Cloudflare (--tunnel)
// Game yang dah publish tak boleh capai 127.0.0.1: cloudflared beri link https awam (berubah setiap kali).
function startTunnel() {
  const child = spawn('cloudflared', ['tunnel', '--no-autoupdate', '--url', `http://127.0.0.1:${cfg.port}`]);
  let shown = false;
  const scan = (chunk) => {
    const link = !shown && String(chunk).match(/https:\/\/[a-z0-9-]+\.trycloudflare\.com/);
    if (!link) return;
    shown = true;
    if (process.platform === 'win32') {
      const clip = spawn('clip');
      clip.stdin.end(link[0]);
    }
    publishLink(link[0]).then((auto) => {
      console.log('\n==================== SEDIA ====================');
      if (auto) {
        console.log('Link baru dah dihantar ke game secara automatik.');
        console.log('Tak perlu tampal apa-apa. Masuk game dan tunggu ikon antena.');
        console.log(`  (link: ${link[0]})`);
      } else {
        console.log('Dalam game, tekan ⚙ dan isi:');
        console.log(`  Link bridge : ${link[0]}   (dah disalin, tekan Ctrl+V)`);
        console.log(`  Token       : ${cfg.token}`);
      }
      console.log('===============================================\n');
    });
  };
  child.stdout.on('data', scan);
  child.stderr.on('data', scan); // cloudflared tulis log (termasuk link) ke stderr
  child.on('error', (err) => {
    if (err.code === 'ENOENT') {
      console.error('[tunnel] cloudflared belum dipasang. Pasang sekali dengan:');
      console.error('           winget install --id Cloudflare.cloudflared');
      console.error('         Kemudian tutup dan buka semula tetingkap ini.');
    } else console.error('[tunnel] ralat:', err.message);
  });
  child.on('exit', (code) => {
    if (code !== null) console.error(`[tunnel] cloudflared berhenti (kod ${code}). Jalankan semula npm run live.`);
  });
  const stop = () => {
    child.kill();
    process.exit();
  };
  process.on('SIGINT', stop);
  process.on('SIGTERM', stop);
}

// ---------------------------------------------------------------- Sumber event
if (SIM) {
  console.log('[bridge] mod simulasi: event palsu setiap 0.7 saat');
  const names = Array.from({ length: 30 }, (_, i) => `sim_${i + 1}`);
  const pick = () => names[Math.floor(Math.random() * names.length)];
  let viewers = 50;
  setInterval(() => {
    const r = Math.random();
    if (r < 0.7) emit({ type: 'like', user: pick(), count: 1 + Math.floor(Math.random() * 15) });
    else if (r < 0.8) emit({ type: 'follow', user: pick() });
    else if (r < 0.88) emit({ type: 'share', user: pick() });
    else if (r < 0.92) emit({ type: 'comment', user: pick(), text: ['hai abang!', 'jaga pintu!', 'serang!!', 'comelnya', 'GG 🔥'][Math.floor(Math.random() * 5)] });
    else if (r < 0.95) emit({ type: 'gift', user: pick(), giftName: 'SimGift', coins: [1, 5, 30][Math.floor(Math.random() * 3)], repeatCount: 1 });
    viewers = Math.max(0, viewers + Math.floor(Math.random() * 41) - 15);
    emit({ type: 'viewers', count: viewers });
  }, 700);
}

// Sambung (atau tukar) akaun TikTok. Dipanggil semasa mula dan dari POST /config.
let stopTikTok = null;
async function setUsername(name) {
  if (SIM || (name === username && stopTikTok)) return;
  username = name;
  cfg.tiktokUsername = name;
  fs.writeFileSync(CONFIG_PATH, JSON.stringify(cfg, null, 2) + '\n');
  if (stopTikTok) await Promise.resolve(stopTikTok()).catch(() => {});
  const { startTikTok } = await import('./tiktok.js');
  let current = true;
  const stop = startTikTok({
    username: name,
    signApiKey: cfg.signApiKey || undefined,
    emit,
    onStatus: (s) => {
      if (current) status = s;
    },
  });
  stopTikTok = () => {
    current = false;
    return stop();
  };
  console.log(`[bridge] akaun TikTok: @${name}`);
}

if (!SIM) {
  if (username) setUsername(username);
  else {
    status = 'no-username';
    console.warn('[bridge] tiada nama TikTok lagi. Isi dalam game (butang ⚙), atau jalankan: node index.js nama_tiktok');
  }
}
