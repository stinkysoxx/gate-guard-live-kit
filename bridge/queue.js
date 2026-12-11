// Gilir event untuk Roblox: like & viewer digabung setiap flush (FLUSH_MS dalam index.js), event lain ikut turutan.
// Diasingkan dari index.js supaya boleh diuji (queue.test.js).
const TYPES = new Set(['like', 'viewers', 'follow', 'share', 'gift', 'comment']);
const cleanUser = (u) => (typeof u === 'string' ? u.replace(/[\u0000-\u001f]/g, '').slice(0, 32) : null);

export function createQueue({ keep = 5000, maxNicks = 20000 } = {}) {
  let seq = 0;
  let events = [];
  const pendingLikes = new Map(); // user -> jumlah like dalam tetingkap flush
  const nicks = new Map(); // user -> nickname TikTok terakhir; dikosongkan bila melebihi maxNicks (nick dihantar semula pada event seterusnya)
  let anonLikes = 0;
  let pendingViewers = null;
  let pendingOther = [];

  function push(e) {
    seq += 1;
    events.push({ id: seq, ...e });
    if (events.length > keep) events = events.slice(-keep);
  }

  function emit(e) {
    if (!e || !TYPES.has(e.type)) return;
    const user = cleanUser(e.user);
    const nick = cleanUser(e.nick);
    if (user && nick) {
      if (nicks.size >= maxNicks && !nicks.has(user)) nicks.clear();
      nicks.set(user, nick);
    }
    if (e.type === 'like') {
      const n = Math.max(0, Math.floor(Number(e.count) || 0));
      if (!n) return;
      if (user) pendingLikes.set(user, (pendingLikes.get(user) || 0) + n);
      else anonLikes += n;
    } else if (e.type === 'viewers') {
      pendingViewers = Math.max(0, Math.floor(Number(e.count) || 0));
    } else if (user) {
      const out = { type: e.type, user, nick: nicks.get(user) };
      if (e.type === 'gift') {
        out.giftName = String(e.giftName || '').slice(0, 40);
        out.coins = Math.max(1, Math.floor(Number(e.coins) || 1));
        out.repeatCount = Math.max(1, Math.floor(Number(e.repeatCount) || 1));
      }
      if (e.type === 'comment') {
        out.text = String(e.text || '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, 60);
        if (!out.text) return;
      }
      pendingOther.push(out);
    }
  }

  function flush() {
    for (const e of pendingOther) push(e);
    pendingOther = [];
    for (const [user, count] of pendingLikes) push({ type: 'like', user, nick: nicks.get(user), count });
    pendingLikes.clear();
    if (anonLikes) push({ type: 'like', count: anonLikes });
    anonLikes = 0;
    if (pendingViewers !== null) push({ type: 'viewers', count: pendingViewers });
    pendingViewers = null;
  }

  // Event dengan id > since, paling banyak max.
  const since = (n, max) => events.filter((e) => e.id > n).slice(0, max);

  return { emit, flush, since, seq: () => seq };
}
