// Satu-satunya fail yang kenal tiktok-live-connector (library tidak rasmi, PROMPT.md §10.1).
// Kalau library rosak / tukar ke TikFinity dsb., ganti fail ini sahaja: ia cuma perlu panggil emit(event).
// Format event keluar sama dengan src/server/EventRouter.luau.
import { TikTokLiveConnection, WebcastEvent, ControlEvent } from 'tiktok-live-connector';

const RETRY_ONLINE_MS = 15_000;
const RETRY_OFFLINE_MS = 30_000;

export function startTikTok({ username, signApiKey, emit, onStatus }) {
  const connection = new TikTokLiveConnection(username, {
    processInitialData: false, // jangan main semula event lama bila sambung
    enableExtendedGiftInfo: false,
    ...(signApiKey ? { signApiKey } : {}),
  });

  const userOf = (data) => data?.user?.displayId || data?.user?.nickname || null;
  // Nickname dihantar sekali: game guna bila penapis Roblox hash handle @.
  const nickOf = (data) => data?.user?.nickname || null;

  connection.on(WebcastEvent.LIKE, (data) => {
    const user = userOf(data);
    const count = Number(data?.count) || 0;
    if (count > 0) emit({ type: 'like', user, nick: nickOf(data), count });
  });

  connection.on(WebcastEvent.FOLLOW, (data) => {
    const user = userOf(data);
    if (user) emit({ type: 'follow', user, nick: nickOf(data) });
  });

  connection.on(WebcastEvent.SHARE, (data) => {
    const user = userOf(data);
    if (user) emit({ type: 'share', user, nick: nickOf(data) });
  });

  // Komen viewer: dalam game jadi peluru tulisan dari NPC viewer itu.
  connection.on(WebcastEvent.CHAT, (data) => {
    const user = userOf(data);
    const text = data?.content ?? data?.comment; // v2.5 guna `content`; `comment` versi lama
    if (user && text) emit({ type: 'comment', user, nick: nickOf(data), text });
  });

  connection.on(WebcastEvent.GIFT, (data) => {
    const user = userOf(data);
    const gift = data?.gift;
    // Gift streak (type 1) hantar event berulang semasa combo; ambil yang terakhir sahaja.
    if (gift?.type === 1 && !data?.repeatEnd) return;
    if (!user) return;
    // Nama gift sebenar untuk Config.Gifts.ByName dalam game (huruf kecil).
    console.log(`[gift] ${user}: "${gift?.name}" ${gift?.diamondCount} coin x${data?.repeatCount || 1}`);
    emit({
      type: 'gift',
      user,
      nick: nickOf(data),
      giftName: gift?.name || String(data?.giftId || ''),
      coins: Number(gift?.diamondCount) || 1,
      repeatCount: Number(data?.repeatCount) || 1,
    });
  });

  connection.on(WebcastEvent.ROOM_USER, (data) => {
    const count = Number(data?.total);
    if (Number.isFinite(count)) emit({ type: 'viewers', count });
  });

  let retryTimer = null;
  let stopped = false;
  const scheduleRetry = (ms) => {
    clearTimeout(retryTimer);
    if (stopped) return;
    retryTimer = setTimeout(connect, ms);
  };

  connection.on(ControlEvent.DISCONNECTED, () => {
    if (stopped) return;
    onStatus('disconnected');
    scheduleRetry(RETRY_ONLINE_MS);
  });
  connection.on(WebcastEvent.STREAM_END, () => {
    onStatus('stream-ended');
    scheduleRetry(RETRY_OFFLINE_MS);
  });
  connection.on(ControlEvent.ERROR, (err) => {
    const inner = err?.exception || err;
    console.error('[tiktok] ralat:', inner?.message || err?.info || err);
  });

  async function connect() {
    onStatus('connecting');
    try {
      const state = await connection.connect();
      onStatus('live');
      console.log(`[tiktok] bersambung ke @${username} (room ${state?.roomId ?? '?'})`);
    } catch (err) {
      // Ralat sebenar boleh dibalut: { info, exception: UserOfflineError }
      const inner = err?.exception || err;
      const offline = /offline|isn't online/i.test(`${inner?.name} ${inner?.message} ${err?.name} ${err?.message}`);
      onStatus(offline ? 'offline' : 'error');
      console.warn(`[tiktok] gagal sambung (${offline ? 'streamer belum live' : inner?.message || err}). Cuba lagi...`);
      scheduleRetry(offline ? RETRY_OFFLINE_MS : RETRY_ONLINE_MS);
    }
  }

  connect();
  return () => {
    stopped = true;
    clearTimeout(retryTimer);
    return connection.disconnect();
  };
}
