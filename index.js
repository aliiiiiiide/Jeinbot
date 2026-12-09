const BUILD = "W1-CLOUDFLARE";

const MAIN_ADMIN = 1960639288;
const ADMIN_IDS = [MAIN_ADMIN];

const ST_PRIMARY = "primary";
const ST_SUCCESS = "success";
const ST_DANGER = "danger";
const ST_NEUTRAL = "neutral"; // بی‌رنگ

const TXT_RULES = "🇮🇷 لطفاً با توجه به شرایط، از ارسال هرگونه پیام مغایر با قوانین جمهوری اسلامی ایران خودداری کنید.";

const BTN_RGETLINK = "🔗 دریافت لینک ناشناس من";
const BTN_RABOUT = "🚀 درباره ما";
const BTN_RNICK = "✏️ تغییر نام نمایشی";
const BTN_RSETTINGS = "⚙️ تنظیمات";
const BTN_BACK = "⬅️ بازگشت";
const LEGACY_BTNS = { "دریافت لینک ناشناس من": BTN_RGETLINK, "درباره ما": BTN_RABOUT, "تغییر نام نمایشی": BTN_RNICK, "تنظیمات": BTN_RSETTINGS };

const WELCOME = "👋 به ربات پیام ناشناس خوش آمدید!\n\n👤 نام نمایشی شما: {nick}\n\n" + TXT_RULES + "\n\n🔗 برای دریافت لینک ناشناس خودتان دستور زیر را بزنید:\n\n/getmylink";

const JOIN_REQUIRED = "⛔ اول عضو کانال شو، بعد استفاده کن!\n\n📢 کانال: {channel}\n\n۱) دکمهٔ «📢 ورود به کانال» را بزن و عضو شو\n۲) برگرد و «✅ بررسی عضویت» را بزن\n\n🔒 تا عضو نشوی هیچ دکمه‌ای کار نمی‌کند.";

const GATE_MSG = "⛔ اول عضو کانال شو، بعد استفاده کن!\n\n📢 کانال: {channel}\n\n۱) دکمهٔ «📢 ورود به کانال» را بزن و عضو شو\n۲) برگرد و «✅ بررسی عضویت» را بزن\n\n🔒 تا عضو نشوی هیچ دکمه‌ای کار نمی‌کند.";

const LINK_TEXT = "🔗 لینک ناشناس شما:\n\n{link}\n\n📩 این لینک را برای هر کسی بفرستید تا بتواند به‌صورت ناشناس با شما صحبت کند.\n\n" + TXT_RULES;

const JOIN_OK = "✅ عضویت شما تایید شد!";
const JOIN_FAIL = "❌ هنوز عضو نشدی! اول عضو شو بعد استفاده کن.";

const ABOUT = "🚀 درباره ما\n\nربات چت ناشناس، بستری امن و بدون هویت برای گفت‌وگوی دوستانه است.\nهیچ‌کدام از طرفین گفتگو نام، آیدی یا مشخصات دیگری را نمی‌بینند.\n\n🔒 حریم خصوصی: ما اطلاعات شخصی شما را در اختیار کسی قرار نمی‌دهیم.\n🚫 توهین، تهدید، تبلیغات و ارسال محتوای غیرقانونی ممنوع است و موجب مسدودی می‌شود.\n\n🤝 امیدواریم لحظات خوبی داشته باشید.";

const CHANNEL_PROMPT = "📣 برای اتصال کانال، یک پیام از کانال مورد نظر را به اینجا فوروارد کنید.\n📚 ربات حتماً باید در کانال مورد نظر ادمین باشد.\nدر قسمت مدیران کانال اسم ربات را سرچ کنید.";

const CHANNEL_OK = "✅ کانال شما با موفقیت متصل شد!";
const CHANNEL_ERR = "❌ کانال شناسایی نشد. لطفاً یک پیام از کانال (که ربات در آن ادمین است) فوروارد کنید.";

const SETTINGS_TITLE = "⚙️ تنظیمات ناشناس";

const JOIN_PANEL_TITLE = "⚙️ تنظیم جوین اجباری\n\n۱) ربات را در کانال ادمین کنید\n۲) روی «📢 کانال» بزنید و یوزرنیم یا آیدی عددی بفرستید\n۳) «🔍 وضعیت» باید بگوید: معتبر ✅\n\n💡 برای تست، با اکانت دیگری /start بزنید.";

const TEXT_DEFAULTS = {
  welcome: WELCOME,
  link: LINK_TEXT,
  about: ABOUT,
  channel_prompt: CHANNEL_PROMPT,
  ask_message: "شما در حال ارسال پیام ناشناس به {name} هستید 🕵️‍♂️\n✍️ هر چه می‌خواهد دل تنگت بگو:\n\n🇮🇷 لطفاً با توجه به شرایط، از ارسال هرگونه پیام مغایر با قوانین جمهوری اسلامی ایران خودداری کنید.\n🚨 در صورت گزارش، امکان پیگیری و معرفی به مراجع ذی‌صلاح قانونی وجود دارد.",
};

const TEXT_LABELS = {
  welcome: "👋 متن خوش‌آمد",
  link: "🔗 متن لینک ناشناس",
  about: "🚀 متن درباره ما",
  channel_prompt: "📣 متن راهنمای اتصال کانال",
  ask_message: "📩 متن درخواست ارسال پیام",
};

const KIND_FA = { text: "متن", photo: "عکس", video: "ویدیو", voice: "ویس", audio: "صدا", document: "فایل", animation: "گیف", sticker: "استیکر", video_note: "ویدیو پیام", location: "موقعیت", contact: "مخاطب" };

const LINK_MIN = 3, LINK_MAX = 32;
const RESERVED_TOKENS = new Set(["start", "admin", "panel", "help", "getmylink", "search", "end", "next", "cancel", "reset", "join", "off", "test", "version"]);

const STATE_TTL = 600;

function now() { return Math.floor(Date.now() / 1000); }

function toInt(x, d = 0) {
  const m = String(x == null ? "" : x).replace(/[^0-9]/g, "");
  return m ? parseInt(m, 10) : d;
}

function apiRoot(env) {
  return (env.API_ROOT || "https://tapi.bale.ai").replace(/\/+$/, "");
}

async function api(env, method, params = {}) {
  const url = apiRoot(env) + "/bot" + env.BOT_TOKEN + "/" + method;
  let last = { ok: false };
  for (let i = 0; i < 2; i++) {
    try {
      const r = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(params) });
      let data;
      try { data = await r.json(); } catch (e) { last = { ok: false, description: "HTTP " + r.status }; continue; }
      if (data && data.ok) return data;
      last = data || { ok: false };
      const desc = String(last.description || "").toLowerCase();
      if (desc.includes("too many requests") || last.error_code === 429) {
        const w = ((last.parameters || {}).retry_after || 2);
        await new Promise((res) => setTimeout(res, Math.min(w, 5) * 1000));
        continue;
      }
      return last;
    } catch (e) {
      last = { ok: false, description: String(e) };
      await new Promise((res) => setTimeout(res, 300));
    }
  }
  return last;
}

function ik(rows) { return { inline_keyboard: rows }; }
function normStyle(st) { return !st || st === ST_NEUTRAL || st === "none" || st === "default" ? null : st; }
function btn(text, data, style) { const b = { text, callback_data: data }; const st = normStyle(style); if (st) b.style = st; return b; }
function kbtn(text, style) { const b = { text }; const st = normStyle(style); if (st) b.style = st; return b; }
function urlbtn(text, url, style) { const b = { text, url }; if (style) b.style = style; return b; }
function safeBtn(t) { return String(t || "").slice(0, 60); }


/* ---------------- ساخت خودکار جدول‌ها (بدون نیاز به schema.sql) ---------------- */
const SCHEMA_SQL = `CREATE TABLE IF NOT EXISTS users (
  uid INTEGER PRIMARY KEY,
  nickname TEXT,
  username TEXT,
  first_name TEXT,
  last_name TEXT,
  joined_at INTEGER,
  notif INTEGER DEFAULT 1,
  visible INTEGER DEFAULT 1,
  banned INTEGER DEFAULT 0,
  last_seen INTEGER
);
CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT);
CREATE TABLE IF NOT EXISTS stats (key TEXT PRIMARY KEY, value INTEGER DEFAULT 0);
CREATE TABLE IF NOT EXISTS admins (uid INTEGER PRIMARY KEY);
CREATE TABLE IF NOT EXISTS links (token TEXT PRIMARY KEY, uid INTEGER NOT NULL, created_at INTEGER);
CREATE TABLE IF NOT EXISTS user_channels (uid INTEGER PRIMARY KEY, chat_id TEXT, title TEXT, username TEXT, connected_at INTEGER);
CREATE TABLE IF NOT EXISTS pending_msg (id INTEGER PRIMARY KEY AUTOINCREMENT, sender INTEGER NOT NULL, target INTEGER NOT NULL, kind TEXT, payload TEXT, created_at INTEGER);
CREATE TABLE IF NOT EXISTS bans (uid INTEGER PRIMARY KEY, banned_at INTEGER, by_uid INTEGER);
CREATE TABLE IF NOT EXISTS reports (id INTEGER PRIMARY KEY AUTOINCREMENT, reporter INTEGER NOT NULL, reported INTEGER NOT NULL, pid INTEGER, created_at INTEGER, handled INTEGER DEFAULT 0, content TEXT);
CREATE TABLE IF NOT EXISTS broadcasts (id INTEGER PRIMARY KEY AUTOINCREMENT, payload TEXT, mode TEXT, sent INTEGER DEFAULT 0, failed INTEGER DEFAULT 0, created_at INTEGER);
CREATE TABLE IF NOT EXISTS pmsg_buttons (id INTEGER PRIMARY KEY AUTOINCREMENT, label TEXT NOT NULL, act TEXT NOT NULL, value TEXT, pos INTEGER DEFAULT 0, active INTEGER DEFAULT 1);
CREATE TABLE IF NOT EXISTS custom_buttons (id INTEGER PRIMARY KEY AUTOINCREMENT, label TEXT NOT NULL, kind TEXT DEFAULT 'text', value TEXT NOT NULL, pos INTEGER DEFAULT 0, active INTEGER DEFAULT 1, style TEXT DEFAULT 'primary');
CREATE TABLE IF NOT EXISTS ustate (uid INTEGER PRIMARY KEY, state TEXT, data TEXT, ts INTEGER);
`;

let _schemaReady = false;
let _schemaErr = "";
async function ensureSchema(env) {
  if (_schemaReady) return _schemaErr;
  _schemaErr = "";
  if (!env.DB) { _schemaErr = "NO_DB_BINDING"; return _schemaErr; }
  const stmts = SCHEMA_SQL.split(";").map((x) => x.trim()).filter(Boolean);
  for (const stmt of stmts) {
    try {
      await env.DB.prepare(stmt).run();
    } catch (e) {
      console.error("SCHEMA-ERR", String((e && e.message) || e), "|", stmt.slice(0, 60));
      _schemaErr = String((e && e.message) || e).slice(0, 160);
    }
  }
  // ستون‌های افزودنی (اگر از قبل باشند خطا می‌دهد و نادیده گرفته می‌شود)
  for (const alter of [
    "ALTER TABLE users ADD COLUMN blocked INTEGER DEFAULT 0",
    "ALTER TABLE pending_msg ADD COLUMN msg_ids TEXT",
  ]) {
    try { await env.DB.prepare(alter).run(); } catch (e) {}
  }
  if (!_schemaErr) _schemaReady = true;
  try { await ensureDefaults(env); } catch (e) { if (!_schemaErr) _schemaErr = String((e && e.message) || e).slice(0, 160); }
  return _schemaErr;
}

let _defaultsReady = false;
async function ensureDefaults(env) {
  if (_defaultsReady) return;
  try {
    await run(env, "INSERT OR IGNORE INTO admins(uid) VALUES (?)", MAIN_ADMIN);
    await run(env, "INSERT OR IGNORE INTO stats(key,value) VALUES ('messages',0)");
    await run(env, "INSERT OR IGNORE INTO stats(key,value) VALUES ('links',0)");
    await run(env, "INSERT OR IGNORE INTO stats(key,value) VALUES ('chats',0)");
    const jc = await getSetting(env, "join_channel");
    if (jc === null) await setSetting(env, "join_channel", "");
    const je = await getSetting(env, "join_enabled");
    if (je === null) await setSetting(env, "join_enabled", "0");
    _defaultsReady = true;
  } catch (e) {}
}

/* ---------------- دیتابیس ---------------- */
async function q(env, sql, ...args) {
  const r = await env.DB.prepare(sql).bind(...args).all();
  return (r && r.results) || [];
}
async function one(env, sql, ...args) {
  return await env.DB.prepare(sql).bind(...args).first();
}
async function run(env, sql, ...args) {
  return await env.DB.prepare(sql).bind(...args).run();
}

/* کش تنظیمات — هر پیام قبلاً ۲ تا ۴ کوئری تکراری می‌زد */
const _setCache = new Map();
const SET_TTL = 45000;
function invalidateSettings(key) {
  if (key) _setCache.delete(key);
  else _setCache.clear();
}
async function getSetting(env, key, def = null) {
  const hit = _setCache.get(key);
  if (hit && Date.now() - hit.ts < SET_TTL) return hit.v === null ? def : hit.v;
  const r = await one(env, "SELECT value FROM settings WHERE key=?", key);
  const v = r ? r.value : null;
  _setCache.set(key, { v, ts: Date.now() });
  return v === null ? def : v;
}
async function getSettings(env, keys) {
  const out = {};
  const miss = [];
  const t = Date.now();
  for (const k of keys) {
    const hit = _setCache.get(k);
    if (hit && t - hit.ts < SET_TTL) out[k] = hit.v;
    else miss.push(k);
  }
  if (miss.length) {
    const ph = miss.map(() => "?").join(",");
    const rows = await q(env, "SELECT key,value FROM settings WHERE key IN (" + ph + ")", ...miss);
    const got = {};
    for (const r of rows) got[r.key] = r.value;
    for (const k of miss) {
      const v = got[k] === undefined ? null : got[k];
      _setCache.set(k, { v, ts: t });
      out[k] = v;
    }
  }
  return out;
}
async function setSetting(env, key, value) {
  await run(env, "INSERT INTO settings(key,value) VALUES (?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value", key, String(value));
  _setCache.set(key, { v: String(value), ts: Date.now() });
}
let currentCtx = null;
async function bump(env, key, n = 1) {
  await run(env, "INSERT INTO stats(key,value) VALUES (?,?) ON CONFLICT(key) DO UPDATE SET value=value+?", key, n, n);
}
function bumpLater(env, key, n = 1) {
  const p = bump(env, key, n).catch((e) => console.error("BUMP-ERR", String((e && e.message) || e)));
  if (currentCtx) currentCtx.waitUntil(p);
  return p;
}
async function stat(env, key) {
  const r = await one(env, "SELECT value FROM stats WHERE key=?", key);
  return r ? r.value : 0;
}

async function t(env, key, kw = {}) {
  const custom = await getSetting(env, "txt_" + key);
  let val = custom || TEXT_DEFAULTS[key] || "";
  for (const k of Object.keys(kw)) val = val.split("{" + k + "}").join(String(kw[k]));
  return val;
}

/* ---------------- کاربر ---------------- */
function cleanName(first, username, uid, last) {
  let nm = [first || "", last || ""].map((s) => String(s).trim()).filter(Boolean).join(" ");
  if (!nm && username) nm = "@" + String(username).replace(/^@/, "");
  if (!nm) nm = "کاربر ناشناس";
  return nm.replace(/\n/g, " ").slice(0, 32);
}

/* کش کاربر — از یک کوئری اضافه در هر پیام جلوگیری می‌کند */
const _userCache = new Map();
const USER_TTL = 120000;
function invalidateUser(uid) { _userCache.delete(uid); }

function isDefaultNick(nm) {
  return !nm || String(nm).trim() === "" || nm === "setup" || nm === "کاربر ناشناس";
}

async function ensureUser(env, uid, username, first, last) {
  const auto = cleanName(first, username, uid, last);
  const ts = now();
  const hit = _userCache.get(uid);
  if (hit && Date.now() - hit.ts < USER_TTL) {
    const keep = hit.nickname;
    await run(env,
      "INSERT INTO users(uid,nickname,username,first_name,last_name,joined_at,last_seen) VALUES (?,?,?,?,?,?,?) " +
      "ON CONFLICT(uid) DO UPDATE SET username=excluded.username, first_name=excluded.first_name, last_name=excluded.last_name, last_seen=excluded.last_seen",
      uid, isDefaultNick(keep) ? auto : keep, username || null, first || null, last || null, ts, ts);
    if (isDefaultNick(keep)) _userCache.set(uid, { nickname: auto, ts: Date.now() });
    return;
  }
  const prev = await one(env, "SELECT nickname FROM users WHERE uid=?", uid);
  const needNick = !prev || isDefaultNick(prev.nickname);
  const finalNick = needNick ? auto : prev.nickname;
  await run(env,
    "INSERT INTO users(uid,nickname,username,first_name,last_name,joined_at,last_seen) VALUES (?,?,?,?,?,?,?) " +
    "ON CONFLICT(uid) DO UPDATE SET username=excluded.username, first_name=excluded.first_name, last_name=excluded.last_name, last_seen=excluded.last_seen" +
    (needNick ? ", nickname=excluded.nickname" : ""),
    uid, finalNick, username || null, first || null, last || null, ts, ts);
  _userCache.set(uid, { nickname: finalNick, ts: Date.now() });
}

async function getUser(env, uid) { return await one(env, "SELECT * FROM users WHERE uid=?", uid); }

async function nickname(env, uid) {
  const hit = _userCache.get(uid);
  if (hit && Date.now() - hit.ts < USER_TTL && !isDefaultNick(hit.nickname)) return String(hit.nickname).trim();
  const u = await getUser(env, uid);
  if (!u) return "کاربر ناشناس";
  const nm = String(u.nickname || "").trim();
  if (nm && !isDefaultNick(nm)) { _userCache.set(uid, { nickname: nm, ts: Date.now() }); return nm; }
  const fallback = cleanName(u.first_name, u.username, uid, u.last_name);
  _userCache.set(uid, { nickname: fallback, ts: Date.now() });
  return fallback;
}

async function setNickname(env, uid, nick) {
  await run(env, "UPDATE users SET nickname=? WHERE uid=?", nick, uid);
  _userCache.set(uid, { nickname: nick, ts: Date.now() });
}

const _banCache = new Map();
function invalidateBan(uid) { _banCache.delete(uid); }
async function isBanned(env, uid) {
  const hit = _banCache.get(uid);
  if (hit && Date.now() - hit.ts < 60000) return hit.v;
  const b = await one(env, "SELECT 1 AS x FROM bans WHERE uid=?", uid);
  let v = !!b;
  if (!v) {
    const u = await getUser(env, uid);
    v = !!(u && u.banned);
  }
  _banCache.set(uid, { v, ts: Date.now() });
  return v;
}
async function banUser(env, uid, by) {
  await run(env, "INSERT OR REPLACE INTO bans(uid,banned_at,by_uid) VALUES (?,?,?)", uid, now(), by || null);
  await run(env, "UPDATE users SET banned=1 WHERE uid=?", uid);
  invalidateBan(uid); invalidateUser(uid);
}
async function unbanUser(env, uid) {
  invalidateBan(uid); invalidateUser(uid);
  await run(env, "DELETE FROM bans WHERE uid=?", uid);
  await run(env, "UPDATE users SET banned=0 WHERE uid=?", uid);
}
async function bannedList(env) {
  return await q(env, "SELECT b.uid, u.nickname FROM bans b LEFT JOIN users u ON u.uid=b.uid ORDER BY b.banned_at DESC");
}

const adminCache = new Map();
async function isAdmin(env, uid) {
  if (ADMIN_IDS.includes(uid)) return true;
  const hit = adminCache.get(uid);
  if (hit && Date.now() - hit.ts < 600000) return hit.v;
  const r = await one(env, "SELECT 1 AS x FROM admins WHERE uid=?", uid);
  const v = !!r;
  adminCache.set(uid, { v, ts: Date.now() });
  return v;
}
async function adminIds(env) { return (await q(env, "SELECT uid FROM admins ORDER BY uid")).map((r) => r.uid); }

async function countUsers(env) { const r = await one(env, "SELECT COUNT(*) AS c FROM users"); return r ? r.c : 0; }
async function allUids(env) {
  let rows = [];
  try {
    rows = await q(env, "SELECT uid FROM users WHERE COALESCE(banned,0)=0 AND COALESCE(blocked,0)=0 AND uid NOT IN (SELECT uid FROM bans)");
  } catch (e) {
    rows = await q(env, "SELECT uid FROM users WHERE COALESCE(banned,0)=0 AND uid NOT IN (SELECT uid FROM bans)");
  }
  return rows.map((r) => r.uid);
}
async function markBlocked(env, uid) {
  try { await run(env, "UPDATE users SET blocked=1 WHERE uid=?", uid); } catch (e) {}
}
function isBlockedErr(r) {
  const d = String((r && r.description) || "").toLowerCase();
  const c = (r && r.error_code) || 0;
  return c === 403 || c === 400 && /chat not found|user not found/.test(d) || /blocked|deactivated|not found|not a member/.test(d);
}

/* ---------------- وضعیت ---------------- */
async function setState(env, uid, state, data = {}) {
  await run(env, "INSERT INTO ustate(uid,state,data,ts) VALUES (?,?,?,?) ON CONFLICT(uid) DO UPDATE SET state=excluded.state, data=excluded.data, ts=excluded.ts", uid, state, JSON.stringify(data), now());
}
async function getState(env, uid) {
  const r = await one(env, "SELECT state,data,ts FROM ustate WHERE uid=?", uid);
  if (!r) return null;
  if (now() - r.ts > STATE_TTL) { await clearState(env, uid); return null; }
  let d = {};
  try { d = JSON.parse(r.data || "{}"); } catch (e) { d = {}; }
  return { state: r.state, ...d };
}
async function clearState(env, uid) { await run(env, "DELETE FROM ustate WHERE uid=?", uid); }

/* ---------------- لینک‌ها ---------------- */
function newToken(n = 20) {
  const a = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let s = "";
  const buf = new Uint8Array(n);
  crypto.getRandomValues(buf);
  for (let i = 0; i < n; i++) s += a[buf[i] % a.length];
  return s;
}

async function botUsername(env) {
  const c = await getSetting(env, "bot_username");
  if (c) return c;
  if (env.BOT_USERNAME) return env.BOT_USERNAME;
  await botId(env);
  return (await getSetting(env, "bot_username")) || "";
}

async function myLink(env, uid) {
  const r = await one(env, "SELECT token FROM links WHERE uid=? ORDER BY created_at DESC LIMIT 1", uid);
  let token = r ? r.token : null;
  if (!token) token = await newLink(env, uid);
  const un = await botUsername(env);
  return "https://ble.ir/" + un + "?start=" + token;
}

async function newLink(env, uid) {
  const token = newToken();
  await run(env, "INSERT OR REPLACE INTO links(token,uid,created_at) VALUES (?,?,?)", token, uid, now());
  return token;
}

function cleanToken(raw) {
  let s = String(raw || "").trim();
  if (/start=/i.test(s)) { s = s.split(/start=/i).pop(); s = s.split("&")[0]; }
  else if (/^(ble\.ir|t\.me)\//i.test(s)) s = s.split("/").slice(1).join("/");
  s = s.split("?")[0];
  s = s.replace(/\s+/g, "");
  s = s.replace(/^[@/]+/, "").replace(/[^A-Za-z0-9]/g, "");
  return s;
}

async function tokenTaken(env, token, uid) {
  const r = await one(env, "SELECT uid FROM links WHERE token=? AND uid<>?", token, uid);
  return !!r;
}

async function setCustomLink(env, uid, token) {
  await run(env, "DELETE FROM links WHERE uid=?", uid);
  await run(env, "INSERT OR REPLACE INTO links(token,uid,created_at) VALUES (?,?,?)", token, uid, now());
  return token;
}

async function validateCustomLink(env, uid, raw) {
  const token = cleanToken(raw);
  if (!token) return [false, "❌ کد نامعتبر است. فقط حروف انگلیسی و عدد بفرستید (مثل: ali2026)"];
  if (!/^[A-Za-z0-9]+$/.test(token)) return [false, "❌ فقط حروف انگلیسی و عدد مجاز است."];
  if (token.length < LINK_MIN) return [false, "❌ کد باید حداقل " + LINK_MIN + " کاراکتر باشد."];
  if (token.length > LINK_MAX) return [false, "❌ کد نباید بیشتر از " + LINK_MAX + " کاراکتر باشد."];
  if (RESERVED_TOKENS.has(token.toLowerCase())) return [false, "❌ این کد رزرو شده است. کد دیگری انتخاب کنید."];
  if (await tokenTaken(env, token, uid)) return [false, "❌ این کد قبلاً توسط شخص دیگری گرفته شده. کد دیگری بنویسید."];
  return [true, token];
}

async function resolveToken(env, token) {
  const r = await one(env, "SELECT uid FROM links WHERE token=?", token);
  return r ? r.uid : null;
}

/* ---------------- پیام‌ها در انتظار ---------------- */
async function pendingAdd(env, sender, target, kind, payload) {
  const r = await env.DB.prepare("INSERT INTO pending_msg(sender,target,kind,payload,created_at) VALUES (?,?,?,?,?)").bind(sender, target, kind, JSON.stringify(payload), now()).run();
  return (r && r.meta && r.meta.last_row_id) || 0;
}
async function pendingGet(env, pid) { return await one(env, "SELECT * FROM pending_msg WHERE id=?", pid); }
function previewOf(row) {
  if (!row) return "";
  if (row.kind === "text") {
    try { return String(JSON.parse(row.payload || "{}").text || "").slice(0, 120); } catch (e) { return "پیام"; }
  }
  return "[" + (KIND_FA[row.kind] || row.kind) + "]";
}

async function reportAdd(env, reporter, reported, pid, content) {
  const r = await env.DB.prepare("INSERT INTO reports(reporter,reported,pid,created_at,content) VALUES (?,?,?,?,?)").bind(reporter, reported, pid, now(), content || "").run();
  return (r && r.meta && r.meta.last_row_id) || 0;
}
async function reportCount(env) { const r = await one(env, "SELECT COUNT(*) AS c FROM reports WHERE handled=0"); return r ? r.c : 0; }

function describePayload(kind, payload, limit = 700) {
  let body;
  if (kind === "text") body = payload.text || "";
  else if (kind === "location") body = "📍 موقعیت مکانی";
  else if (kind === "contact") body = "📞 " + (payload.phone_number || "");
  else { body = "[" + (KIND_FA[kind] || kind) + "]"; if (payload.caption) body += " " + payload.caption; }
  body = String(body || "").trim();
  return body.length > limit ? body.slice(0, limit) + "…" : body;
}

/* ---------------- ارسال همگانی سریع و مقاوم ---------------- */
async function sendOne(env, u, mode, kind, payload, src_chat, src_mid) {
  let r = { ok: false };
  if (mode === "forward" && src_chat && src_mid) {
    r = await api(env, "forwardMessage", { chat_id: u, from_chat_id: src_chat, message_id: src_mid });
  }
  if (!r.ok) r = await api(env, "copyMessage", { chat_id: u, from_chat_id: src_chat, message_id: src_mid });
  if (!r.ok) r = await sendAny(env, u, kind, payload, "");
  return r;
}

async function runBroadcast(env, job) {
  const { uids, mode, kind, payload, src_chat, src_mid, chatId, messageId } = job;
  const CONC = 15;
  const blockedList = [];
  let sent = 0, failed = 0, done = 0;
  const total = uids.length;

  for (let i = 0; i < total; i += CONC) {
    const slice = uids.slice(i, i + CONC);
    const results = await Promise.all(slice.map((u) => sendOne(env, u, mode, kind, payload, src_chat, src_mid).then((r) => ({ u, r })).catch(() => ({ u, r: { ok: false } }))));
    const blockedBatch = [];
    for (const { u, r } of results) {
      if (r && r.ok) sent++;
      else {
        failed++;
        if (isBlockedErr(r)) { blockedBatch.push(u); blockedList.push(u); }
      }
    }
    done += slice.length;
    if (blockedBatch.length) {
      Promise.all(blockedBatch.map((u) => markBlocked(env, u))).catch(() => {});
    }
    /* گزارش پیشرفت هر ۱۰۰ نفر */
    if (done % 100 < CONC && done < total) {
      try {
        await edit(env, chatId, messageId, "🚀 در حال ارسال...\n\n👥 " + done + " / " + total + "\n✅ موفق: " + sent + "\n❌ ناموفق: " + failed, null);
      } catch (e) {}
    }
    /* مکث کوتاه برای رعایت محدودیت بله */
    if (i + CONC < total) await new Promise((r) => setTimeout(r, 120));
  }

  try {
    await run(env, "INSERT INTO broadcasts(payload,mode,sent,failed,created_at) VALUES (?,?,?,?,?)", JSON.stringify({ kind }), mode, sent, failed, now());
  } catch (e) {}

  let report = "✅ ارسال همگانی تمام شد\n\n👥 کل گیرندگان: " + total + "\n📤 روش: " + (mode === "forward" ? "فوروارد" : "کپی") + "\n\n✅ موفق: " + sent + "\n❌ ناموفق: " + failed;
  if (blockedList.length) {
    report += "\n\n🚫 ربات را مسدود کرده‌اند: " + blockedList.length + "\n(از این به بعد برای این افراد پیام نمی‌رود)";
    const tail = blockedList.slice(-15).join("\n");
    report += "\n\n" + tail + (blockedList.length > 15 ? "\n..." : "");
  }
  try {
    await edit(env, chatId, messageId, report, await adminKeyboard(env));
  } catch (e) {
    await send(env, chatId, report, await adminKeyboard(env));
  }
}

/* ---------------- کیبوردها ---------------- */
const _menuCache = { at: 0, rows: null, banners: null };
function invalidateMenu() { _menuCache.at = 0; }

async function mainMenu(env, nickLabel) {
  const nickTxt = nickLabel ? "✏️ " + String(nickLabel).slice(0, 20) : BTN_RNICK;
  const rows = [
    [kbtn(BTN_RGETLINK, ST_SUCCESS), kbtn(BTN_RABOUT, ST_PRIMARY)],
    [kbtn(nickTxt, ST_PRIMARY), kbtn(BTN_RSETTINGS, ST_PRIMARY)],
  ];
  let custom;
  if (_menuCache.at && Date.now() - _menuCache.at < 15000) {
    custom = _menuCache.rows;
  } else {
    custom = await q(env, "SELECT * FROM custom_buttons WHERE active=1 ORDER BY pos ASC, id ASC");
    _menuCache.at = Date.now(); _menuCache.rows = custom;
  }
  for (let i = 0; i < custom.length; i += 2) {
    rows.push(custom.slice(i, i + 2).map((r) => kbtn(r.label, r.style || ST_PRIMARY)));
  }
  return { keyboard: rows, resize_keyboard: true };
}

function chatMenu() {
  return { keyboard: [[kbtn("⛔ پایان چت", ST_DANGER)], [kbtn(BTN_RGETLINK, ST_SUCCESS)]], resize_keyboard: true };
}

function joinKeyboard(env, link) {
  if (!link) return ik([[btn("بررسی عضویت ✅", "join:check", ST_SUCCESS)]]);
  return ik([[urlbtn("📢 ورود به کانال", link, ST_PRIMARY)], [btn("بررسی عضویت ✅", "join:check", ST_SUCCESS)]]);
}

async function settingsKeyboard(env, uid) {
  const u = await getUser(env, uid);
  const vis = u.visible ? "نمایش داده شود" : "مخفی";
  return ik([
    [btn("📍 تغییر لینک", "set:relink", ST_PRIMARY)],
    [btn("📣 اتصال کانال", "set:channel", ST_PRIMARY)],
    [btn("👤 نام نمایشی در چت: " + vis, "set:visible", ST_PRIMARY)],
    [btn("🔔 اعلان‌ها: " + (u.notif ? "روشن" : "خاموش"), "set:notif", ST_PRIMARY)],
    [btn("🗑 پاک کردن اطلاعات من", "set:wipe", ST_DANGER)],
    [btn("⬅️ بازگشت به منو", "main", ST_DANGER)],
  ]);
}

async function adminKeyboard(env) {
  const ch = (await getSetting(env, "join_channel", "")) || "";
  const en = (await joinEnabled(env)) ? "🟢 فعال" : "🔴 غیرفعال";
  const photo = (await getSetting(env, "welcome_photo")) ? "✅ تنظیم شده" : "❌ تنظیم نشده";
  const banned = await bannedList(env);
  return ik([
    [btn("📊 آمار ربات", "adm:stat", ST_PRIMARY)],
    [btn("⚙️ تنظیم جوین اجباری (" + en + ")", "adm:join", ST_PRIMARY)],
    [btn("🖼 عکس خوش‌آمد: " + photo, "adm:photo", ST_PRIMARY)],
    [btn("👋 پیش‌نمایش پیام خوش‌آمد", "adm:preview", ST_PRIMARY)],
    [btn("📨 ارسال پیام همگانی", "adm:bc", ST_PRIMARY)],
    [btn("👥 مدیریت ادمین‌ها", "adm:admins", ST_PRIMARY)],
    [btn("➕ افزودن دکمه به منو", "adm:btn", ST_SUCCESS)],
    [btn("🔘 دکمه‌های پیام ناشناس", "adm:pbtn", ST_PRIMARY)],
    [btn("🧩 مدیریت دکمه‌های منو", "adm:btns", ST_PRIMARY)],
    [btn("📝 تنظیم متن‌های ربات", "adm:texts", ST_PRIMARY)],
    [btn("🚫 مدیریت مسدودها (" + banned.length + ")", "adm:bans", ST_DANGER)],
  ]);
}

async function adminsKeyboard(env) {
  const rows = (await q(env, "SELECT uid FROM admins ORDER BY uid")).map((r) => [btn("👤 " + r.uid, "adm:del:" + r.uid, ST_DANGER)]);
  rows.push([btn("➕ افزودن ادمین", "adm:add", ST_SUCCESS)]);
  rows.push([btn(BTN_BACK + " به پنل", "adm:panel", ST_PRIMARY)]);
  return ik(rows);
}

async function textsKeyboard(env) {
  const rows = [];
  for (const k of Object.keys(TEXT_LABELS)) {
    const edited = (await getSetting(env, "txt_" + k)) ? "✏️" : "▪️";
    rows.push([btn(edited + " " + TEXT_LABELS[k], "adm:txt:" + k, ST_PRIMARY)]);
  }
  rows.push([btn("♻️ بازگردانی همه به حالت اولیه", "adm:txt_reset", ST_DANGER)]);
  rows.push([btn(BTN_BACK + " به پنل", "adm:panel", ST_DANGER)]);
  return ik(rows);
}

const PMSG_ACT_FA = {
  reply: "✍️ پاسخ دادن",
  seen: "👁 دیدن پیام",
  react: "😃 ری‌اکشن",
  ban: "🚫 پلاک / مسدود",
  unban: "✅ رفع محدودیت",
  report: "🚨 گزارش به مدیر",
};

async function pmsgAdminRows(env) {
  let rows = [];
  try { rows = await q(env, "SELECT * FROM pmsg_buttons ORDER BY pos ASC, id ASC"); } catch (e) { rows = []; }
  return rows;
}

async function pmsgAdminKeyboard(env) {
  let rows = await pmsgAdminRows(env);
  const out = [];
  if (!rows.length) {
    out.push([btn("⚙️ استفاده از دکمه‌های پیش‌فرض (۴ دکمه)", "adm:pbtnreset", ST_SUCCESS)]);
  } else {
    for (const r of rows) {
      out.push([btn("🗑 " + String(r.label).slice(0, 22) + " — " + (PMSG_ACT_FA[r.act] || r.act), "adm:pbdel:" + r.id, ST_DANGER)]);
    }
  }
  out.push([btn("➕ افزودن دکمه", "adm:pbtnadd", ST_SUCCESS)]);
  out.push([btn("♻️ بازگردانی پیش‌فرض", "adm:pbtnreset", ST_PRIMARY)]);
  out.push([btn(BTN_BACK + " به پنل", "adm:panel", ST_PRIMARY)]);
  return ik(out);
}

async function bansKeyboard(env) {
  const rows = [
    [btn("🚫 مسدود کردن کاربر (با آیدی عددی)", "adm:ban_add", ST_DANGER)],
    [btn("✅ رفع محدودیت کاربر (با آیدی عددی)", "adm:unban_add", ST_SUCCESS)],
  ];
  const banned = await bannedList(env);
  if (banned.length) {
    rows.push([btn("────────── لیست مسدودها ──────────", "adm:bans", ST_PRIMARY)]);
    for (const r of banned.slice(0, 30)) rows.push([btn("✅ " + r.uid + " — " + (r.nickname || "-"), "adm:unban:" + r.uid, ST_SUCCESS)]);
  } else {
    rows.push([btn("📭 هیچ کاربر مسدودی نیست", "adm:bans", ST_PRIMARY)]);
  }
  rows.push([btn(BTN_BACK + " به پنل", "adm:panel", ST_DANGER)]);
  return ik(rows);
}

async function joinPanelKeyboard(env) {
  const list = await joinChannels(env);
  const on = (await getSetting(env, "join_enabled", "0")) === "1";
  let ok = true, why = "";
  if (on && list.length) { const v = await validateJoinChannel(env, false); ok = v.ok; why = v.reason; }
  const status = !list.length ? "—" : (ok ? "معتبر ✅" : (String(why).includes("no such") ? "کانال پیدا نشد ❌" : "ربات ادمین نیست ❌"));
  const rows = [
    [btn((on ? "🟢 روشن" : "🔴 خاموش") + " — جوین اجباری", "adm:ch_toggle", on ? ST_SUCCESS : ST_DANGER)],
  ];
  if (list.length) {
    rows.push([btn("📢 کانال‌های اجباری (" + list.length + "):", "adm:ch", ST_PRIMARY)]);
    list.forEach((c, i) => {
      rows.push([btn("🗑 " + String(c.title || c.ch).slice(0, 24), "adm:chdel:" + i, ST_DANGER)]);
    });
  } else {
    rows.push([btn("📢 کانالی تنظیم نشده — افزودن", "adm:ch", ST_PRIMARY)]);
  }
  rows.push([btn("➕ افزودن کانال", "adm:ch", ST_SUCCESS)]);
  rows.push([btn("🔍 وضعیت: " + status, "adm:ch_test", ok ? ST_SUCCESS : ST_DANGER)]);
  rows.push([btn("📊 تست عضویت من", "adm:ch_me", ST_PRIMARY)]);
  if (list.length) rows.push([btn("🗑 حذف همه و خاموش کردن", "adm:ch_clear", ST_DANGER)]);
  rows.push([btn(BTN_BACK + " به پنل", "adm:panel", ST_DANGER)]);
  return ik(rows);
}

async function channelKeyboard(env, uid) {
  const row = await one(env, "SELECT * FROM user_channels WHERE uid=?", uid);
  const rows = [];
  if (row) {
    rows.push([btn("✅ کانال متصل: " + (row.title || row.chat_id), "set:channel", ST_SUCCESS)]);
    rows.push([btn("❌ قطع اتصال کانال", "set:unchannel", ST_DANGER)]);
  }
  rows.push([btn("📣 اتصال کانال جدید", "set:channel_new", ST_PRIMARY)]);
  rows.push([btn("⬅️ بازگشت", "set:menu", ST_DANGER)]);
  return ik(rows);
}

async function customButtonsKeyboard(env) {
  const rows = await q(env, "SELECT * FROM custom_buttons ORDER BY pos ASC, id ASC");
  const out = [];
  for (const r of rows) {
    const mark = r.active ? "✅" : "🚫";
    const icon = r.kind === "url" ? "🔗" : "💬";
    out.push([btn(safeBtn(mark + " " + icon + " " + r.label), "adm:bdel:" + r.id, ST_DANGER), btn("🗑", "adm:bdel:" + r.id, ST_DANGER)]);
    out.push([btn("✏️ تغییر متن", "adm:bedit:" + r.id, ST_PRIMARY), btn("🔁 روشن/خاموش", "adm:btog:" + r.id, ST_PRIMARY)]);
  }
  out.push([btn("➕ افزودن دکمه جدید", "adm:btn", ST_SUCCESS)]);
  out.push([btn(BTN_BACK + " به پنل", "adm:panel", ST_PRIMARY)]);
  return ik(out);
}

/* ---------------- جوین اجباری ---------------- */
const memberCache = new Map();
const cfgCache = { at: 0, ok: false, reason: "" };

function cacheGet(uid) {
  const hit = memberCache.get(uid);
  if (!hit) return null;
  const ttl = hit.v ? 5000 : 45000;
  if (Date.now() - hit.ts < ttl) return hit.v;
  memberCache.delete(uid);
  return null;
}
function cacheSet(uid, v) {
  memberCache.set(uid, { v: !!v, ts: Date.now() });
  if (memberCache.size > 5000) {
    const cut = Date.now() - 600000;
    for (const [k, val] of memberCache) if (val.ts < cut) memberCache.delete(k);
  }
}

const _joinCache = { at: 0, v: false };
function invalidateJoin() { _joinCache.at = 0; invalidateSettings("join_enabled"); invalidateSettings("join_channel"); }
async function joinEnabled(env) {
  if (_joinCache.at && Date.now() - _joinCache.at < 60000) return _joinCache.v;
  const cfg = await getSettings(env, ["join_enabled", "join_channel", "join_channels"]);
  let has = !!String(cfg.join_channel || "").trim();
  if (!has && cfg.join_channels) {
    try { has = (JSON.parse(cfg.join_channels) || []).length > 0; } catch (e) { has = false; }
  }
  const v = cfg.join_enabled === "1" && has;
  _joinCache.at = Date.now(); _joinCache.v = v;
  return v;
}

async function botId(env) {
  const c = toInt(await getSetting(env, "bot_id"), 0);
  if (c) return c;
  const me = await api(env, "getMe");
  const id = (me && me.result && me.result.id) || 0;
  if (id) await setSetting(env, "bot_id", String(id));
  const un = (me && me.result && me.result.username) || "";
  if (un) await setSetting(env, "bot_username", un);
  return id;
}

async function validateJoinChannel(env, force = false) {
  const ch = String((await getSetting(env, "join_channel", "")) || "").trim();
  if (!ch) return { ok: false, reason: "not set" };
  if (!force && cfgCache.at && Date.now() - cfgCache.at < 60000) return { ok: cfgCache.ok, reason: cfgCache.reason };
  const res = { at: 0, ok: false, reason: "" };
  const bid = await botId(env);
  const mem = await api(env, "getChatMember", { chat_id: ch, user_id: bid });
  const d = String(mem.description || "").toLowerCase();
  let ok = false, reason = "";
  if (mem.ok) {
    const st = (mem.result && mem.result.status) || "";
    ok = st === "creator" || st === "administrator";
    if (!ok) reason = "bot not admin";
  } else if (d.includes("permission_denied") || d.includes("forbidden")) {
    reason = "bot not admin";
  } else if (d.includes("no such")) {
    reason = "no such group or user";
  } else {
    reason = "unknown";
  }
  cfgCache.at = Date.now(); cfgCache.ok = ok; cfgCache.reason = reason;
  return { ok, reason };
}

async function joinChannels(env) {
  let list = [];
  try {
    const raw = await getSetting(env, "join_channels", "");
    if (raw) list = JSON.parse(raw) || [];
  } catch (e) { list = []; }
  if (!list.length) {
    const single = String((await getSetting(env, "join_channel", "")) || "").trim();
    if (single) list = [{ ch: single, title: single }];
  }
  return list;
}
async function setJoinChannels(env, list) {
  await setSetting(env, "join_channels", JSON.stringify(list || []));
  await setSetting(env, "join_channel", (list && list[0] && list[0].ch) || "");
  invalidateJoin();
  _joinCache.at = Date.now(); _joinCache.v = !!(list && list.length) && (await getSetting(env, "join_enabled", "0")) === "1";
}
async function memberOf(env, ch, uid) {
  const r = await api(env, "getChatMember", { chat_id: ch, user_id: uid });
  const d = String(r.description || "").toLowerCase();
  if (r.ok) {
    const st = (r.result && r.result.status) || "";
    return st === "creator" || st === "administrator" || st === "member";
  }
  if (d.includes("permission_denied") || d.includes("forbidden")) return null;
  if (/no such group or user|user not found|participant|not found|not a member|no such user|member not found/.test(d)) return false;
  return null;
}

async function hasAccess(env, uid) {
  const list = await joinChannels(env);
  if (!list.length) return true;
  const results = await Promise.all(list.map((c) => memberOf(env, c.ch, uid).catch(() => null)));
  if (results.some((v) => v === true)) return true;
  if (results.some((v) => v === null)) return null; // خطای بررسی → نامشخص
  return false;
}

async function hasAccessLegacyUNUSED(env, uid) {
  const ch = String((await getSetting(env, "join_channel", "")) || "").trim();
  const r = await api(env, "getChatMember", { chat_id: ch, user_id: uid });
  const d = String(r.description || "").toLowerCase();
  if (r.ok) {
    const st = (r.result && r.result.status) || "";
    return st === "creator" || st === "administrator" || st === "member";
  }
  if (d.includes("permission_denied") || d.includes("forbidden")) return null;
  if (/no such group or user|user not found|participant|not found|not a member|no such user|member not found/.test(d)) return false;
  return null;
}

async function isMember(env, uid) {
  if (!(await joinEnabled(env))) return true;
  const c = cacheGet(uid);
  if (c !== null) return c;
  let v = await hasAccess(env, uid);
  if (v === null) v = false;
  cacheSet(uid, v);
  return v;
}

async function channelLink(env) {
  const ch = String((await getSetting(env, "join_channel", "")) || "").trim();
  if (!ch) return null;
  if (ch.startsWith("@")) return "https://ble.ir/" + ch.slice(1);
  const cached = await getSetting(env, "join_invite_" + ch);
  if (cached) return cached;
  const r = await api(env, "exportChatInviteLink", { chat_id: ch });
  if (r.ok && typeof r.result === "string" && r.result.startsWith("http")) {
    await setSetting(env, "join_invite_" + ch, r.result);
    return r.result;
  }
  const info = await api(env, "getChat", { chat_id: ch });
  if (info.ok && info.result && info.result.username) {
    const l = "https://ble.ir/" + info.result.username;
    await setSetting(env, "join_invite_" + ch, l);
    return l;
  }
  return null;
}

async function sendJoinGate(env, chatId, uid, first = false) {
  const list = await joinChannels(env);
  const names = list.map((c) => c.title || c.ch).join(" , ");
  const txt = (first ? JOIN_REQUIRED : GATE_MSG).split("{channel}").join(names || "—");
  const kb = await joinKeyboardMulti(env, list);
  await send(env, chatId, txt, kb);
}

async function channelLinkOf(env, ch) {
  const c = String(ch || "").trim();
  if (!c) return "";
  if (/^https?:\/\//i.test(c)) return c;
  if (/^-?\d+$/.test(c)) {
    try {
      const r = await api(env, "getChat", { chat_id: c });
      if (r.ok && r.result) {
        if (r.result.invite_link) return r.result.invite_link;
        if (r.result.username) return "https://ble.ir/" + r.result.username;
      }
    } catch (e) {}
    return "";
  }
  return "https://ble.ir/" + String(c).replace(/^@/, "");
}

async function joinKeyboardMulti(env, list) {
  const rows = [];
  for (const c of list) {
    const link = await channelLinkOf(env, c.ch);
    const label = "📢 " + (c.title || c.ch);
    if (link) rows.push([urlbtn(label.slice(0, 30), link, ST_PRIMARY)]);
  }
  rows.push([btn("بررسی عضویت ✅", "join:check", ST_SUCCESS)]);
  return ik(rows);
}

async function requireJoin(env, chatId, uid) {
  if (!(await joinEnabled(env))) return true;
  if (await isAdmin(env, uid)) return true;
  if (await isMember(env, uid)) return true;
  await sendJoinGate(env, chatId, uid, true);
  return false;
}

/* ---------------- ارسال ---------------- */
async function send(env, chatId, text, keyboard, parseMode) {
  if (!chatId || !text) return { ok: false };
  const p = { chat_id: chatId, text };
  if (keyboard) p.reply_markup = keyboard;
  if (parseMode) p.parse_mode = parseMode;
  return await api(env, "sendMessage", p);
}

async function edit(env, chatId, messageId, text, keyboard) {
  if (!chatId || !messageId || !text) return { ok: false };
  const p = { chat_id: chatId, message_id: messageId, text };
  if (keyboard) p.reply_markup = keyboard;
  return await api(env, "editMessageText", p);
}

/* پاسخ به کلیک دکمه: زودتر و در پس‌زمینه فرستاده می‌شود تا دکمه فوراً «خاموش» شود */
function answerFast(env, id) {
  if (!id) return null;
  const pr = api(env, "answerCallbackQuery", { callback_query_id: id }).catch(() => {});
  if (currentCtx) currentCtx.waitUntil(pr);
  return pr;
}
async function answerCb(env, id, text, alert) {
  const p = { callback_query_id: id };
  if (text) { p.text = text; p.show_alert = !!alert; }
  return await api(env, "answerCallbackQuery", p);
}

async function sendAny(env, chatId, kind, payload, prefix = "") {
  if (!chatId || !kind || !payload) return { ok: false };
  const cap = (prefix + (payload.caption || "")).trim() || undefined;
  try {
    if (kind === "text") return await api(env, "sendMessage", { chat_id: chatId, text: prefix + (payload.text || "") });
    if (kind === "photo") return await api(env, "sendPhoto", { chat_id: chatId, photo: payload.file_id, caption: cap });
    if (kind === "video") return await api(env, "sendVideo", { chat_id: chatId, video: payload.file_id, caption: cap });
    if (kind === "voice") return await api(env, "sendVoice", { chat_id: chatId, voice: payload.file_id, caption: cap });
    if (kind === "audio") return await api(env, "sendAudio", { chat_id: chatId, audio: payload.file_id, caption: cap });
    if (kind === "document") return await api(env, "sendDocument", { chat_id: chatId, document: payload.file_id, caption: cap });
    if (kind === "animation") return await api(env, "sendAnimation", { chat_id: chatId, animation: payload.file_id, caption: cap });
    if (kind === "sticker") return await api(env, "sendSticker", { chat_id: chatId, sticker: payload.file_id });
    if (kind === "video_note") return await api(env, "sendVideoNote", { chat_id: chatId, video_note: payload.file_id });
    if (kind === "location") return await api(env, "sendLocation", { chat_id: chatId, latitude: payload.latitude, longitude: payload.longitude });
    if (kind === "contact") return await api(env, "sendMessage", { chat_id: chatId, text: cap || ("📞 " + (payload.phone_number || "")) });
  } catch (e) { /* ignore */ }
  return { ok: false };
}

function extract(msg) {
  for (const kind of ["text", "photo", "video", "voice", "audio", "document", "animation", "sticker", "video_note"]) {
    if (msg[kind] !== undefined && msg[kind] !== null) {
      if (kind === "text") return ["text", { text: msg.text }];
      if (kind === "video_note") return [kind, { file_id: msg[kind].file_id }];
      if (kind === "sticker") return [kind, { file_id: msg[kind].file_id }];
      const fid = kind === "photo" ? msg[kind][msg[kind].length - 1].file_id : msg[kind].file_id;
      return [kind, { file_id: fid, caption: msg.caption || "" }];
    }
  }
  if (msg.location) return ["location", { latitude: msg.location.latitude, longitude: msg.location.longitude }];
  if (msg.contact) return ["contact", { phone_number: msg.contact.phone_number || "", first_name: msg.contact.first_name || "" }];
  return [null, null];
}

async function sendWelcome(env, chatId, uid) {
  const [cfg, nick, kb] = await Promise.all([
    getSettings(env, ["welcome_photo", "txt_welcome"]),
    nickname(env, uid),
    mainMenu(env),
  ]);
  const photo = cfg.welcome_photo;
  const customTxt = cfg.txt_welcome;
  let text = customTxt || TEXT_DEFAULTS.welcome || "";
  text = text.split("{nick}").join(String(nick)).split("{name}").join(String(nick));
  if (photo) {
    const r = await api(env, "sendPhoto", { chat_id: chatId, photo, caption: text, reply_markup: kb });
    if (r.ok) return r;
  }
  return await send(env, chatId, text, kb);
}

/* دکمه‌های پیش‌ساختهٔ پیام ناشناس */
const PMSG_DEFAULTS = [
  { label: "✍️ پاسخ", act: "reply", style: ST_SUCCESS },
  { label: "👁 دیدن پیام", act: "seen", style: ST_PRIMARY },
  { label: "😃 ری‌اکشن", act: "react", style: ST_SUCCESS },
  { label: "🚫 پلاک / گزارش", act: "ban", style: ST_DANGER },
];
const PMSG_ACTS = ["reply", "seen", "react", "ban", "unban", "report"];

const _pbtnCache = { at: 0, rows: null };
function invalidatePmsg() { _pbtnCache.at = 0; }

async function pmsgButtonRows(env) {
  if (_pbtnCache.at && Date.now() - _pbtnCache.at < 20000) return _pbtnCache.rows;
  let rows = [];
  try {
    rows = await q(env, "SELECT * FROM pmsg_buttons WHERE COALESCE(active,1)=1 ORDER BY pos ASC, id ASC");
  } catch (e) { rows = []; }
  if (!rows.length) {
    rows = PMSG_DEFAULTS.map((d, i) => ({ id: "d" + i, label: d.label, act: d.act, value: null, pos: i }));
  }
  _pbtnCache.at = Date.now(); _pbtnCache.rows = rows;
  return rows;
}

async function pmsgButtons(env, pid) {
  const rows = await pmsgButtonRows(env);
  const out = [];
  for (let i = 0; i < rows.length; i += 2) {
    out.push(rows.slice(i, i + 2).map((r) => btn(r.label, "pmsg:" + r.act + ":" + pid, r.style || null)));
  }
  return ik(out);
}

/* ---------------- هندلر پیام ---------------- */
function isPrivate(msgLike) {
  const ch = (msgLike && msgLike.chat) || {};
  return ch.type === "private";
}

async function handleStart(env, uid, chatId, payload) {
  await ensureUser(env, uid);
  if (!(await requireJoin(env, chatId, uid))) return;
  let owner = null;
  if (payload && !payload.startsWith("ref_")) {
    owner = await resolveToken(env, payload);
    if (owner === null) {
      await send(env, chatId, "🔗 این لینک معتبر نیست یا توسط صاحبش تغییر کرده است.", await mainMenu(env));
      return;
    }
  }
  if (owner !== null) {
    if (owner === uid) {
      await send(env, chatId, "🙂 نمی‌توانید با خودتان چت کنید!\n\nلینک خود را برای دوستانتان بفرستید.", await mainMenu(env));
      return;
    }
    if (await isBanned(env, owner)) { await send(env, chatId, "🚫 این لینک غیرفعال است.", await mainMenu(env)); return; }
    if (await isBanned(env, uid)) { await send(env, chatId, "🚫 شما مسدود شده‌اید و نمی‌توانید پیام بفرستید.", await mainMenu(env)); return; }
    await setState(env, uid, "msg_to", { target: owner });
    const nm = await nickname(env, owner);
    await send(env, chatId, await t(env, "ask_message", { name: nm }));
    return;
  }
  await sendWelcome(env, chatId, uid);
}

async function handleMessage(env, msg) {
  if (!isPrivate(msg)) return;
  const chatId = msg.chat.id;
  const from = msg.from || {};
  const uid = from.id;
  const text = String(msg.text || "").trim();

  /* همهٔ خواندن‌های اولیه همزمان — قبلاً پشت‌سرهم بود */
  const [, banned, stRaw, isAdm] = await Promise.all([
    ensureUser(env, uid, from.username, from.first_name, from.last_name || (msg.chat && msg.chat.last_name)),
    isBanned(env, uid),
    getState(env, uid),
    isAdmin(env, uid),
  ]);

  if (banned && !isAdm) {
    await send(env, chatId, "🚫 دسترسی شما به ربات مسدود شده است.");
    return;
  }

  let st = stRaw;
  const ADMIN_STATES = ["msg_to", "reply_to", "adm_bc", "adm_txt"];
  if (text.startsWith("/") && st && !ADMIN_STATES.includes(st.state)) { await clearState(env, uid); st = null; }
  let nickLogged = null;

  /* ---- حالت‌های ادمین ---- */
  if (st && st.state && st.state.startsWith("adm_")) {
    if (!isAdm) { await clearState(env, uid); st = null; }
    else if (st.state === "adm_ch") {
      let ch = String(text || "").trim().replace("https://ble.ir/", "@").replace("https://t.me/", "@").replace("ble.ir/", "@");
      if (ch && !ch.startsWith("@") && !/^-?\d+$/.test(ch)) ch = "@" + ch;
      if (!ch || !(ch.startsWith("@") || /^-?\d+$/.test(ch))) { await send(env, chatId, "❌ مقدار نامعتبر. مثال: @mychannel یا -1001234567890"); return; }
      const list = await joinChannels(env);
      if (list.some((c) => String(c.ch) === ch)) {
        await clearState(env, uid);
        await send(env, chatId, "ℹ️ این کانال از قبل در لیست است.", await joinPanelKeyboard(env));
        return;
      }
      let title = ch;
      try {
        const g = await api(env, "getChat", { chat_id: ch });
        if (g.ok && g.result) title = g.result.title || g.result.username || ch;
      } catch (e) {}
      list.push({ ch, title });
      await setJoinChannels(env, list);
      await setSetting(env, "join_enabled", "1");
      await clearState(env, uid);
      memberCache.clear(); cfgCache.at = 0; invalidateJoin();
      const r = await api(env, "getChatMember", { chat_id: ch, user_id: await botId(env) });
      const isAdmin = r.ok && r.result && (r.result.status === "administrator" || r.result.status === "creator");
      if (isAdmin) {
        await send(env, chatId, "✅ کانال اضافه شد (" + list.length + " کانال در لیست):\n\n📢 " + title + "\n\nربات ادمین است ✔️", await joinPanelKeyboard(env));
      } else {
        await send(env, chatId, "⚠️ کانال ذخیره شد اما تایید نشد:\n\n📢 " + title + "\n\nربات را در این کانال ادمین کنید، وگرنه اعضا قفل می‌شوند.", await joinPanelKeyboard(env));
      }
      return;
    } else if (st.state === "adm_bc") {
      if (text === "/cancel" || text === "لغو") { await clearState(env, uid); await send(env, chatId, "لغو شد.", await adminKeyboard(env)); return; }
      const [kind, payload] = extract(msg);
      if (!kind) { await send(env, chatId, "⚠️ این نوع پیام برای همگانی پشتیبانی نمی‌شود. متن، عکس، ویدیو، ویس یا فایل بفرستید."); return; }
      await setState(env, uid, "adm_bc_mode", { kind, payload, src_chat: msg.chat.id, src_mid: msg.message_id });
      const total = await countUsers(env);
      await send(env, chatId, "📨 پیام همگانی آماده است.\n\n👥 تعداد کاربران: " + total + "\n\nروش ارسال را انتخاب کنید:", ik([
        [btn("🔁 ارسال فور", "bc:forward", ST_PRIMARY)],
        [btn("📤 ارسال کپی", "bc:copy", ST_SUCCESS)],
        [btn("👁 پیش‌نمایش برای من", "bc:preview", ST_PRIMARY)],
        [btn("❌ لغو", "bc:cancel", ST_DANGER)],
      ]));
      return;
    } else if (st.state === "adm_ban_uid" || st.state === "adm_unban_uid") {
      await clearState(env, uid);
      if (text === "/cancel" || text === "لغو") { await send(env, chatId, "لغو شد.", await adminKeyboard(env)); return; }
      const digits = String(text).replace(/[^0-9]/g, "");
      if (!digits) { await send(env, chatId, "❌ آیدی عددی معتبر نیست. یک عدد بفرستید یا /cancel"); return; }
      const target = toInt(digits);
      if (ADMIN_IDS.includes(target) || (await isAdmin(env, target))) { await send(env, chatId, "⛔ نمی‌توانید ادمین را مسدود کنید!", await adminKeyboard(env)); return; }
      if (st.state === "adm_ban_uid") {
        await banUser(env, target, uid);
        await send(env, chatId, "🚫 کاربر " + target + " مسدود شد.\n\n👤 نام: " + (await nickname(env, target)), await adminKeyboard(env));
      } else {
        await unbanUser(env, target);
        await send(env, chatId, "✅ محدودیت کاربر " + target + " برداشته شد.\n\n👤 نام: " + (await nickname(env, target)), await adminKeyboard(env));
      }
      return;
    } else if (st.state === "adm_txt") {
      const key = st.key;
      await clearState(env, uid);
      if (text === "/cancel" || text === "لغو") { await send(env, chatId, "لغو شد.", await adminKeyboard(env)); return; }
      if (text === "/reset") {
        await setSetting(env, "txt_" + key, "");
        await send(env, chatId, "♻️ «" + (TEXT_LABELS[key] || key) + "» به حالت اولیه برگشت.", await adminKeyboard(env));
        return;
      }
      await setSetting(env, "txt_" + key, text);
      await send(env, chatId, "✅ «" + (TEXT_LABELS[key] || key) + "» ذخیره شد.\n\n─ پیش‌نمایش ─\n" + text, await adminKeyboard(env));
      return;
    } else if (st.state === "adm_photo") {
      await clearState(env, uid);
      if (msg.photo) {
        const fid = msg.photo[msg.photo.length - 1].file_id;
        await setSetting(env, "welcome_photo", fid);
        await send(env, chatId, "✅ عکس پیام خوش‌آمد تنظیم شد.\n\n🗑 برای حذف آن: پنل → «عکس خوش‌آمد» → «حذف عکس خوش‌آمد»", await adminKeyboard(env));
      } else if (text === "/cancel" || text === "لغو") {
        await send(env, chatId, "لغو شد.", await adminKeyboard(env));
      } else {
        await send(env, chatId, "❌ لطفاً یک عکس بفرستید یا /cancel بزنید.");
      }
      return;
    } else if (st.state === "adm_pbtn_label") {
      await clearState(env, uid);
      if (text === "/cancel" || text === "لغو") { await send(env, chatId, "لغو شد.", await adminKeyboard(env)); return; }
      const label = String(text || "").trim();
      if (!label || label.length > 40) {
        await setState(env, uid, "adm_pbtn_label");
        await send(env, chatId, "❌ متن باید بین ۱ تا ۴۰ کاراکتر باشد. دوباره بفرستید یا /cancel");
        return;
      }
      await setState(env, uid, "adm_pbtn_act", { label });
      const rows = [];
      for (let i = 0; i < PMSG_ACTS.length; i += 2) {
        rows.push(PMSG_ACTS.slice(i, i + 2).map((a) => btn(PMSG_ACT_FA[a] || a, "pbtnact:" + a, ST_PRIMARY)));
      }
      rows.push([btn(BTN_BACK + " لغو", "adm:panel", ST_DANGER)]);
      await send(env, chatId, "🏷 دکمه: " + label + "\n\n⚙️ این دکمه چه کاری انجام دهد؟", ik(rows));
      return;
    } else if (st.state === "adm_btn_label") {
      await clearState(env, uid);
      if (text === "/cancel" || text === "لغو") { await send(env, chatId, "لغو شد.", await adminKeyboard(env)); return; }
      const label = String(text || "").trim();
      if (!label || label.length > 40) {
        await setState(env, uid, "adm_btn_label");
        await send(env, chatId, "❌ متن دکمه باید بین ۱ تا ۴۰ کاراکتر باشد. دوباره بفرستید یا /cancel");
        return;
      }
      const fixed = [BTN_RABOUT, BTN_RGETLINK, BTN_RSETTINGS, BTN_RNICK, BTN_BACK, "⛔ پایان چت", ...Object.keys(LEGACY_BTNS)];
      if (fixed.includes(label)) {
        await setState(env, uid, "adm_btn_label");
        await send(env, chatId, "❌ این متن قبلاً جزو دکمه‌های ثابت ربات است. متن دیگری بفرستید.");
        return;
      }
      const dup = await one(env, "SELECT id FROM custom_buttons WHERE label=? AND active=1", label);
      if (dup) {
        await setState(env, uid, "adm_btn_label");
        await send(env, chatId, "❌ دکمه‌ای با این متن از قبل وجود دارد.");
        return;
      }
      await setState(env, uid, "adm_btn_style", { label });
      await send(env, chatId, "🏷 متن دکمه: " + label + "\n\n🎨 رنگ دکمه را انتخاب کنید:", ik([
        [btn("🟢 سبز (success)", "btns:success", ST_SUCCESS)],
        [btn("🔵 فیروزه‌ای (primary)", "btns:primary", ST_PRIMARY)],
        [btn("🔴 قرمز (danger)", "btns:danger", ST_DANGER)],
        [btn("⚪ بی‌رنگ (neutral)", "btns:neutral", ST_NEUTRAL)],
        [btn(BTN_BACK + " لغو", "adm:panel", ST_DANGER)],
      ]));
      return;
    } else if (st.state === "adm_btn_edit") {
      await clearState(env, uid);
      if (text === "/cancel" || text === "لغو") { await send(env, chatId, "لغو شد.", await adminKeyboard(env)); return; }
      const bid = st.data;
      const row = bid ? await one(env, "SELECT * FROM custom_buttons WHERE id=?", bid) : null;
      if (!row) { await send(env, chatId, "❌ دکمه پیدا نشد. دوباره از پنل امتحان کنید.", await adminKeyboard(env)); return; }
      const label = String(text || "").trim();
      if (!label || label.length > 40) {
        await setState(env, uid, "adm_btn_edit", { data: bid });
        await send(env, chatId, "❌ متن باید بین ۱ تا ۴۰ کاراکتر باشد. دوباره بفرستید یا /cancel");
        return;
      }
      await run(env, "UPDATE custom_buttons SET label=? WHERE id=?", label, bid);
      invalidateMenu();
      await send(env, chatId, "✅ متن دکمه به «" + label + "» تغییر کرد.", ik([
        [btn("🧩 دکمه‌های منو", "adm:btns", ST_PRIMARY)],
        [btn(BTN_BACK + " به پنل", "adm:panel", ST_PRIMARY)],
      ]));
      return;
    } else if (st.state === "adm_btn_value") {
      await clearState(env, uid);
      if (text === "/cancel" || text === "لغو") { await send(env, chatId, "لغو شد.", await adminKeyboard(env)); return; }
      if (!st.label) { await send(env, chatId, "❌ عملیات منقضی شد. دوباره از پنل شروع کنید.", await adminKeyboard(env)); return; }
      const kind = st.kind || "text";
      const style = st.style || ST_PRIMARY;
      let value = String(text || "").trim();
      if (kind === "url") {
        if (!/^(https?:\/\/|ble\.ir|t\.me)/.test(value)) {
          await setState(env, uid, "adm_btn_value", { label: st.label, kind, style });
          await send(env, chatId, "❌ لینک باید با http:// یا https:// شروع شود. دوباره بفرستید یا /cancel");
          return;
        }
        if (!value.startsWith("http")) value = "https://" + value;
      }
      const posRow = await one(env, "SELECT COALESCE(MAX(pos),0)+1 AS p FROM custom_buttons");
      await run(env, "INSERT INTO custom_buttons(label,kind,value,pos,style) VALUES (?,?,?,?,?)", st.label, kind, value, posRow ? posRow.p : 1, style);
      invalidateMenu();
      const styleFa = { success: "🟢 سبز", primary: "🔵 فیروزه‌ای", danger: "🔴 قرمز", neutral: "⚪ بی‌رنگ", none: "⚪ بی‌رنگ" }[style] || "⚪ بی‌رنگ";
      await send(env, chatId, "✅ دکمه با موفقیت به منوی اصلی اضافه شد!\n\n🏷 متن دکمه: " + st.label + "\nنوع: " + (kind === "url" ? "🔗 لینک" : "💬 پیام متنی") + "\n🎨 رنگ: " + styleFa + "\n\n👇 منوی جدید شما:", await mainMenu(env));
      await send(env, chatId, "🛠 پنل مدیریت", await adminKeyboard(env));
      return;
    } else if (st.state === "adm_add") {
      await clearState(env, uid);
      if (/^\d+$/.test(text)) {
        await run(env, "INSERT OR IGNORE INTO admins(uid) VALUES (?)", toInt(text));
        adminCache.clear();
        await send(env, chatId, "✅ ادمین " + text + " اضافه شد.", await adminKeyboard(env));
      } else {
        await send(env, chatId, "❌ آیدی عددی معتبر بفرستید.", await adminKeyboard(env));
      }
      return;
    }
  }

  /* ---- حالت‌های پیام ناشناس / گزارش ---- */
  if (st && st.state === "seen_send") {
      await clearState(env, uid);
      if (text === "/cancel" || text === "لغو") { await send(env, chatId, "لغو شد.", await mainMenu(env)); return; }
      const [kind, payload] = extract(msg);
      const row = st.pid ? await pendingGet(env, st.pid) : null;
      if (!kind) { await send(env, chatId, "⚠️ این نوع پیام پشتیبانی نمی‌شود."); return; }
      await bumpLater(env, "messages");
      let who = "مخاطب";
      try {
        const u = await getUser(env, uid);
        if (u && u.visible) who = await nickname(env, uid);
      } catch (e) {}
      const head = "👁 " + who + " پیام شما را دید.\n\n📝 «" + previewOf(row) + "»\n\n💬 " + who + ":\n";
      if (kind === "text") await send(env, st.sender, head + (payload.text || ""));
      else await sendAny(env, st.sender, kind, payload, head);
      await send(env, st.sender, "👇 برای پاسخ یا مسدود کردن:", await pmsgButtons(env, st.pid));
      await send(env, chatId, "✅ ارسال شد.\n\n👁 فرستنده فهمید که پیامش دیده شد و پیام شما را گرفت.", await mainMenu(env));
      return;
  } else if (st && st.state === "rep_reply") {
      await clearState(env, uid);
      if (text === "/cancel" || text === "لغو") { await send(env, chatId, "لغو شد.", await adminKeyboard(env)); return; }
      await send(env, st.to, "📩 پاسخ مدیر ربات به گزارش شما:\n\n" + String(text || "").slice(0, 2000), await mainMenu(env));
      if (st.rid) await run(env, "UPDATE reports SET handled=1 WHERE id=?", st.rid);
      await send(env, chatId, "✅ پاسخ برای گزارش‌دهنده ارسال شد.", await adminKeyboard(env));
      return;
  } else if (st && st.state === "pmsg_react") {
      await clearState(env, uid);
      if (text === "/cancel" || text === "لغو") { await send(env, chatId, "لغو شد.", await mainMenu(env)); return; }
      const emoji = String(text || "").trim().slice(0, 8);
      const pid = st.pid;
      let who = "مخاطب";
      try {
        const u = await getUser(env, st.ctype || uid);
        if (u && u.visible) who = await nickname(env, st.ctype || uid);
      } catch (e) {}
      const row = pid ? await pendingGet(env, pid) : null;
      if (st.sender) await send(env, st.sender, "😃 " + who + " به پیام شما ری‌اکشن داد: " + emoji + "\n\n📝 «" + previewOf(row) + "»", await mainMenu(env));
      await send(env, chatId, "✅ ری‌اکشن شما ثبت شد: " + emoji + "\n\nبه فرستنده اطلاع داده شد.", await mainMenu(env));
      return;
  }

  /* ---- تغییر لینک سفارشی ---- */
  if (st && st.state === "relink") {
    if (["/cancel", "لغو", BTN_BACK].includes(text)) { await clearState(env, uid); await send(env, chatId, "لغو شد.", await mainMenu(env)); return; }
    const rawIn = text;
    const [ok, res] = await validateCustomLink(env, uid, text);
    if (!ok) {
      await setState(env, uid, "relink");
      await send(env, chatId, res + "\n\nدوباره بفرستید یا /cancel", ik([[btn("🎲 کد تصادفی", "set:relink_random", ST_PRIMARY)]]));
      return;
    }
    await clearState(env, uid);
    await setCustomLink(env, uid, res);
    let note = "";
    if (cleanToken(rawIn) !== String(rawIn).trim()) note = "ℹ️ کد شما پاک‌سازی شد و به «" + res + "» تبدیل شد (فقط حروف و عدد مجاز است).\n\n";
    await send(env, chatId, "✅ لینک شما ساخته شد!\n\n" + note + await t(env, "link", { link: await myLink(env, uid) }), await mainMenu(env));
    return;
  }

  /* ---- پاسخ به پیام ناشناس ---- */
  if (st && st.state === "reply_to") {
    const sender = st.sender, pid = st.pid;
    if (text === "/cancel" || text === "لغو") { await clearState(env, uid); await send(env, chatId, "لغو شد.", await mainMenu(env)); return; }
    const [kind, payload] = extract(msg);
    if (!kind) { await send(env, chatId, "⚠️ این نوع پیام پشتیبانی نمی‌شود."); return; }
    await clearState(env, uid);
    await bump(env, "messages");
    const u = await getUser(env, uid);
    const showName = !!(u && u.visible);
    const nm = await nickname(env, uid);
    const head = showName ? "📬 پاسخ ناشناس از " + nm + ":\n\n" : "📬 پاسخ ناشناس:\n\n";
    if (kind === "text") await send(env, sender, head + (payload.text || ""));
    else await sendAny(env, sender, kind, payload, head);
    await send(env, sender, "👇 برای پاسخ یا مسدود کردن:", await pmsgButtons(env, pid));
    await send(env, chatId, "✅ پاسخ شما ارسال شد.\n\nمی‌توانید پاسخ‌های بعدی را از همان دکمه‌ها بفرستید.", await mainMenu(env));
    return;
  }

  /* ---- پیام برای صاحب لینک ---- */
  if (st && st.state === "msg_to") {
    const target = st.target;
    if (!target) { await clearState(env, uid); await send(env, chatId, "❌ عملیات منقضی شد. لینک را دوباره باز کنید."); return; }
    if (text.startsWith("/")) { await clearState(env, uid); await send(env, chatId, "لغو شد.", await mainMenu(env)); return; }
    const [kind, payload] = extract(msg);
    if (!kind) { await send(env, chatId, "⚠️ این نوع پیام پشتیبانی نمی‌شود. متن، عکس، ویدیو، ویس یا فایل بفرستید."); return; }
    const pid = await pendingAdd(env, uid, target, kind, payload);
    await clearState(env, uid);
    await bump(env, "messages");
    const u = await getUser(env, uid);
    const showName = !!(u && u.visible);
    const nm = await nickname(env, uid);
    const head = showName ? "📨 پیام ناشناس جدید از " + nm + ":\n\n" : "📨 پیام ناشناس جدید:\n\n";
    if (kind === "text") await send(env, target, head + (payload.text || ""));
    else await sendAny(env, target, kind, payload, head);
    await send(env, target, "👇 برای پاسخ یا مسدود کردن، از دکمه‌های زیر استفاده کنید:", await pmsgButtons(env, pid));
    await send(env, chatId, "✅ پیام شما ارسال شد.\n\nاگر طرف مقابل پاسخ دهد، پاسخش برای شما فرستاده می‌شود.", await mainMenu(env));
    return;
  }

  /* ---- اتصال کانال ---- */
  if (st && st.state === "channel") {
    await clearState(env, uid);
    if ([BTN_RABOUT, BTN_RGETLINK, BTN_RNICK, BTN_RSETTINGS, BTN_BACK, "⬅️ بازگشت", "/cancel", "لغو"].includes(text)) {
      await send(env, chatId, "لغو شد.", await mainMenu(env));
      return;
    }
    let fwd = null;
    if (msg.forward_from_chat && typeof msg.forward_from_chat === "object") fwd = msg.forward_from_chat;
    if (!fwd && msg.forward_origin && typeof msg.forward_origin === "object") {
      const fo = msg.forward_origin;
      fwd = fo.chat || fo.sender_chat || fo.from || null;
      if (fwd && typeof fwd !== "object") fwd = null;
    }
    if (!fwd && msg.sender_chat && typeof msg.sender_chat === "object") fwd = msg.sender_chat;
    if (!fwd && msg.chat && ["channel", "supergroup", "group"].includes(msg.chat.type)) fwd = msg.chat;
    if (!fwd && text) {
      let cand = text.split(/\s+/)[0].replace("https://ble.ir/", "@").replace("https://t.me/", "@");
      if (cand && !cand.startsWith("@") && !/^-?\d+$/.test(cand)) cand = "@" + cand;
      if (cand.startsWith("@") || /^-?\d+$/.test(cand)) {
        const info = await api(env, "getChat", { chat_id: cand });
        if (info.ok) {
          const r = info.result || {};
          fwd = { id: r.id || cand, title: r.title || cand, username: r.username };
        } else {
          fwd = { id: cand, title: cand };
        }
      }
    }
    if (!fwd) {
      await send(env, chatId, "❌ کانال شناسایی نشد!\n\n📣 دو راه دارید:\n\n1️⃣ یک پیام از کانال را برای همین ربات فوروارد کنید\n2️⃣ یا فقط یوزرنیم کانال را بنویسید: @mychannel\n\n📚 یادتان نرود: اول ربات @" + (await botUsername(env)) + " را در کانال ادمین کنید.", ik([
        [btn("🔁 تلاش دوباره", "set:channel_new", ST_PRIMARY)],
        [btn("⬅️ بازگشت", "set:menu", ST_DANGER)],
      ]));
      return;
    }
    const fchatId = fwd.id;
    const ftype = fwd.type || "channel";
    const title = fwd.title || String(fchatId);
    if (ftype === "private") { await send(env, chatId, "❌ این یک چت خصوصی است، نه کانال."); return; }
    const mem = await api(env, "getChatMember", { chat_id: fchatId, user_id: await botId(env) });
    const stt = (mem.ok && mem.result && mem.result.status) || "";
    if (!(mem.ok && (stt === "creator" || stt === "administrator"))) {
      const d = String(mem.description || "").toLowerCase();
      let why;
      if (d.includes("permission_denied") || d.includes("forbidden")) why = "ربات در این کانال ادمین نیست";
      else if (d.includes("no such")) why = "کانال پیدا نشد یا ربات دسترسی ندارد";
      else why = "خطای بله: " + (mem.description || "نامشخص");
      await send(env, chatId, "❌ اتصال انجام نشد — " + why + "\n\n📣 کانال: " + title + "\n\n📚 مراحل:\n1️⃣ کانال را باز کنید → تنظیمات → مدیران\n2️⃣ نام @" + (await botUsername(env)) + " را جستجو و «ادمین» کنید\n3️⃣ دسترسی «ارسال پیام» و «حذف پیام» را بدهید\n4️⃣ دکمهٔ زیر را بزنید و دوباره تلاش کنید\n\n🆔 آیدی کانال: " + fchatId, ik([
        [btn("🔁 تلاش دوباره", "set:channel_new", ST_PRIMARY)],
        [btn("⬅️ بازگشت", "set:menu", ST_DANGER)],
      ]));
      return;
    }
    await run(env, "INSERT OR REPLACE INTO user_channels(uid,chat_id,title,username,connected_at) VALUES (?,?,?,?,?)", uid, String(fchatId), fwd.title || "", fwd.username || "", now());
    await send(env, chatId, CHANNEL_OK + "\n\n📣 " + (fwd.title || fchatId) + "\n🆔 " + fchatId, await channelKeyboard(env, uid));
    return;
  }

  /* ---- تغییر نام ---- */
  if (st && st.state === "nick") {
    await clearState(env, uid);
    if (["/cancel", "لغو", BTN_BACK].includes(text)) { await send(env, chatId, "لغو شد.", await mainMenu(env)); return; }
    if (!text || text.length > 32 || text.includes("\n")) {
      await setState(env, uid, "nick");
      await send(env, chatId, "❌ نام نمایشی باید بین ۱ تا ۳۲ کاراکتر و در یک خط باشد.\nدوباره تلاش کنید یا /cancel بزنید.");
      return;
    }
    await setNickname(env, uid, text);
    nickLogged = text;
    await send(env, chatId, "✅ نام نمایشی شما به «" + text + "» تغییر کرد.", await mainMenu(env, nickLogged));
    return;
  }

  /* ---- قفل جوین اجباری ---- */
  if ((await joinEnabled(env)) && !isAdm && !/^\/(version|test|id|joinoff)/.test(text)) {
    if (!(await isMember(env, uid))) { await sendJoinGate(env, chatId, uid, false); return; }
  }

  /* ---- دستورها ---- */
  if (text.startsWith("/start")) {
    const parts = text.split(/\s+/);
    await handleStart(env, uid, chatId, parts.length > 1 ? parts[1] : null);
    return;
  }
  if (text.startsWith("/test")) {
    await send(env, chatId, "🧪 تست — دکمهٔ شیشه‌ای", ik([[btn("دکمه تست ✅", "main", ST_SUCCESS)]]));
    await send(env, chatId, "🧪 تست — کیبورد پایین", await mainMenu(env));
    return;
  }
  if (text.startsWith("/version")) {
    const un = await botUsername(env);
    await send(env, chatId, "🏷 نسخه: " + BUILD + "\n🤖 ربات: @" + un + "\n📢 جوین اجباری: " + ((await joinEnabled(env)) ? "فعال" : "غیرفعال") + "\n☁️ میزبانی: Cloudflare Workers", await mainMenu(env));
    return;
  }
  if (text.startsWith("/id") || text.startsWith("/myid")) {
    await send(env, chatId, "🆔 آیدی عددی شما:\n" + uid + "\n\n👤 نام نمایشی: " + (await nickname(env, uid)) + "\n🔗 لینک: " + (await myLink(env, uid)), await mainMenu(env));
    return;
  }
  if (text.startsWith("/joinoff")) {
    if (!isAdm) { await send(env, chatId, "⛔ دسترسی ندارید.", await mainMenu(env)); return; }
    await setSetting(env, "join_enabled", "0");
    memberCache.clear(); invalidateJoin();
    await send(env, chatId, "✅ جوین اجباری غیرفعال شد.", await adminKeyboard(env));
    return;
  }
  if (text.startsWith("/joininfo") || text.startsWith("/whois")) {
    if (!isAdm) { await send(env, chatId, "⛔ دسترسی ندارید.", await mainMenu(env)); return; }
    const parts = text.split(/\s+/);
    const target = parts.length > 1 ? toInt(parts[1]) : uid;
    const ch = (await getSetting(env, "join_channel", "")) || "تنظیم نشده";
    memberCache.delete(target);
    const gate = await isMember(env, target);
    await send(env, chatId, "🔍 وضعیت عضویت\n\n📢 کانال: " + ch + "\n👤 کاربر: " + target + "\n✅ قابل عبور؟ " + (gate ? "بله" : "خیر (قفل)"), null);
    return;
  }
  if (text.startsWith("/setlink")) {
    const parts = text.split(/\s+/);
    if (parts.length < 2) {
      await setState(env, uid, "relink");
      const cur = (await myLink(env, uid)).split("start=").pop();
      await send(env, chatId, "📍 کد دلخواه لینک را بفرستید (فقط حروف انگلیسی و عدد):\n\n🔗 کد فعلی: " + cur + "\n\nبرای انصراف: /cancel");
      return;
    }
    const [ok, res] = await validateCustomLink(env, uid, parts[1]);
    if (!ok) { await send(env, chatId, res, await mainMenu(env)); return; }
    await setCustomLink(env, uid, res);
    await send(env, chatId, "✅ لینک شما ساخته شد!\n\n" + await t(env, "link", { link: await myLink(env, uid) }), await mainMenu(env));
    return;
  }
  if (text.startsWith("/mylink") || text.startsWith("/getmylink")) {
    if (!(await requireJoin(env, chatId, uid))) return;
    bumpLater(env, "links");
    await send(env, chatId, await t(env, "link", { link: await myLink(env, uid) }), await mainMenu(env));
    return;
  }
  if (text.startsWith("/stat")) {
    if (!isAdm) { await send(env, chatId, "⛔ این دستور مخصوص مدیر است.", await mainMenu(env)); return; }
    await send(env, chatId, "کل پیام ها: " + (await stat(env, "messages")).toLocaleString("en-US") + "\nکل کاربران: " + (await countUsers(env)).toLocaleString("en-US"));
    return;
  }
  if (text.startsWith("/admin") || text.startsWith("/panel")) {
    if (!isAdm) { await send(env, chatId, "⛔ دسترسی ندارید.", await mainMenu(env)); return; }
    await send(env, chatId, "🛠 پنل مدیریت", await adminKeyboard(env));
    return;
  }
  if (text.startsWith("/search") || text.startsWith("/end") || text === "/help") {
    return; // حذف شده — دستوری ارسال نمی‌شود
  }

  /* ---- دکمه‌های منو ---- */
  let txt = text;
  if (LEGACY_BTNS[txt]) txt = LEGACY_BTNS[txt];
  if (txt.startsWith("✏️ ")) txt = BTN_RNICK;
  if (txt === BTN_RGETLINK) {
    if (!(await requireJoin(env, chatId, uid))) return;
    bumpLater(env, "links");
    await send(env, chatId, await t(env, "link", { link: await myLink(env, uid) }), await mainMenu(env));
    return;
  }
  if (txt === BTN_RABOUT) { await send(env, chatId, await t(env, "about"), await mainMenu(env)); return; }
  if (txt === BTN_RNICK) {
    await send(env, chatId, "لطفاً نام نمایشی جدید خود را وارد کنید:\n\n👤 نام نمایشی فعلی: " + (await nickname(env, uid)));
    await setState(env, uid, "nick");
    return;
  }
  if (txt === BTN_RSETTINGS) {
    await send(env, chatId, SETTINGS_TITLE, await settingsKeyboard(env, uid));
    return;
  }

  /* ---- دکمه‌های سفارشی ---- */
  const cbRow = await one(env, "SELECT * FROM custom_buttons WHERE label=? AND active=1 LIMIT 1", txt);
  if (cbRow) {
    if (cbRow.kind === "url") {
      await send(env, chatId, cbRow.label, ik([[urlbtn("🔗 باز کردن لینک", cbRow.value, ST_SUCCESS)]]));
    } else {
      await send(env, chatId, cbRow.value);
    }
    return;
  }
  /* پیام آزاد بدون گفتگو → ساکت */
}

/* ---------------- هندلر کالبک ---------------- */
async function reportToAdmins(env, uid, row, pid, reason = "report") {
  const reporter = uid;
  let reported;
  if (uid === row.sender) reported = row.target;
  else if (uid === row.target) reported = row.sender;
  else { await answerCb(env, "", "⛔ شما به این پیام دسترسی ندارید.", true); return 0; }
  let content = "";
  try { content = describePayload(row.kind, JSON.parse(row.payload || "{}")); } catch (e) { content = ""; }
  const rid = await reportAdd(env, reporter, reported, pid, content);
  const repName = await nickname(env, reporter);
  const badName = await nickname(env, reported);
  let txtAdm = (reason === "ban" ? "🚫 درخواست پلاک / مسدودسازی" : "🚨 گزارش جدید") + "\n\n";
  txtAdm += "👤 گزارش‌دهنده: " + repName + "\n🆔 " + reporter + "\n\n";
  txtAdm += "👤 گزارش‌شده (متهم): " + badName + "\n🆔 " + reported + "\n\n";
  txtAdm += "📩 شماره پیام: " + pid + "\n🕒 زمان: " + new Date().toISOString().slice(0, 16).replace("T", " ");
  if (content) txtAdm += "\n\n📝 متن پیام گزارش‌شده:\n«" + content + "»";
  txtAdm += "\n\n⚖️ تصمیم شما؟";
  const kb = ik([
    [btn("✅ تأیید — کاربر مسدود شود", "rep:ban:" + reported + ":" + rid, ST_DANGER)],
    [btn("❌ رد گزارش (کاربر بماند)", "rep:ignore:" + rid, ST_SUCCESS)],
    [btn("✍️ پاسخ به گزارش‌دهنده", "rep:reply:" + reporter + ":" + rid, ST_PRIMARY)],
  ]);
  const targets = Array.from(new Set([...(await adminIds(env)), ...ADMIN_IDS]));
  if (row.kind !== "text") {
    let payload = {};
    try { payload = JSON.parse(row.payload || "{}"); } catch (e) { payload = {}; }
    for (const a of targets) await sendAny(env, a, row.kind, payload, "🚨 پیام گزارش‌شده:\n\n");
  }
  for (const a of targets) await send(env, a, txtAdm, kb);
  return rid;
}

async function handleCallback(env, cb) {
  const msg = cb.message || {};
  if (!isPrivate(msg)) return;
  const uid = cb.from.id;
  const chatId = msg.chat.id;
  const messageId = msg.message_id;
  const data = String(cb.data || "").trim();
  if (!data) { await answerCb(env, cb.id); return; }
  /* دکمه را فوراً از حالت لود خارج کن */
  answerFast(env, cb.id);
  const [, isAdm] = await Promise.all([
    ensureUser(env, uid, cb.from.username, cb.from.first_name, cb.from.last_name),
    isAdmin(env, uid),
  ]);

  if (data === "join:check") {
    memberCache.delete(uid);
    if (await isMember(env, uid)) {
      await answerCb(env, cb.id, "✅ عضویت تایید شد", false);
      await api(env, "deleteMessage", { chat_id: chatId, message_id: messageId });
      await sendWelcome(env, chatId, uid);
    } else {
      await answerCb(env, cb.id, JOIN_FAIL, true);
    }
    return;
  }

  /* ⛔ قفل سراسری */
  if ((await joinEnabled(env)) && !isAdm) {
    if (!(await isMember(env, uid))) {
      await answerCb(env, cb.id, JOIN_FAIL, true);
      await sendJoinGate(env, chatId, uid, false);
      return;
    }
  }

  if (data === "main") {
    await answerCb(env, cb.id);
    await edit(env, chatId, messageId, "🏠 منوی اصلی", null);
    await send(env, chatId, "🏠 منوی اصلی", await mainMenu(env));
    return;
  }

  /* ---- همگانی ---- */
  if (data.startsWith("bc:")) {
    if (!isAdm) { await answerCb(env, cb.id, "⛔ دسترسی ندارید", true); return; }
    const act = data.split(":")[1];
    const st = (await getState(env, uid)) || {};
    if (act === "cancel") {
      await clearState(env, uid);
      await answerCb(env, cb.id, "لغو شد");
      await edit(env, chatId, messageId, "📨 ارسال همگانی لغو شد.", await adminKeyboard(env));
      return;
    }
    if (st.state !== "adm_bc_mode" || !st.kind) {
      await answerCb(env, cb.id, "❌ عملیات منقضی شد، دوباره پیام را بفرستید.", true);
      return;
    }
    const { kind, payload, src_chat, src_mid } = st;
    if (act === "preview") {
      await answerCb(env, cb.id, "👁 پیش‌نمایش ارسال شد");
      await sendAny(env, uid, kind, payload, "");
      return;
    }
    await clearState(env, uid);
    const mode = act === "forward" ? "forward" : "copy";
    const uids = await allUids(env);
    await answerCb(env, cb.id, "🚀 ارسال به " + uids.length + " کاربر شروع شد...");
    await edit(env, chatId, messageId, "🚀 ارسال همگانی شروع شد\n\n👥 گیرندگان: " + uids.length + "\n📤 روش: " + (mode === "forward" ? "فوروارد" : "کپی") + "\n\n⏳ گزارش نهایی پس از پایان ارسال می‌آید...", null);
    const job = runBroadcast(env, { uids, mode, kind, payload, src_chat, src_mid, chatId, messageId });
    if (currentCtx) currentCtx.waitUntil(job); else await job;
    return;
  }

  /* ---- دکمه‌های گزارش ---- */
  if (data.startsWith("rep:")) {
    if (!isAdm) { await answerCb(env, cb.id, "⛔ دسترسی ندارید", true); return; }
    const p = data.split(":");
    const act = p[1];
    const target = toInt(p[2]);
    if (act === "ban") {
      const rid = toInt(p[3]);
      if (!isAdm) { await answerCb(env, cb.id, "⛔ فقط مدیر می‌تواند تأیید کند", true); return; }
      await banUser(env, target, uid);
      if (rid) await run(env, "UPDATE reports SET handled=1 WHERE id=?", rid);
      await answerCb(env, cb.id, "🚫 کاربر مسدود شد", true);
      let nm = String(target);
      try { nm = await nickname(env, target); } catch (e) {}
      await edit(env, chatId, messageId, "✅ گزارش تأیید شد.\n\n🚫 کاربر «" + nm + "» (\u200f" + target + ") مسدود شد.\n\nاز این به بعد نمی‌تواند پیام بفرستد.", ik([
        [btn("✅ رفع محدودیت", "rep:unban:" + target, ST_PRIMARY)],
        [btn("🔙 پنل مدیریت", "adm:panel", ST_PRIMARY)],
      ]));
      return;
    }
    if (act === "reply") {
      await setState(env, uid, "rep_reply", { to: target, rid: toInt(p[3]) });
      await answerCb(env, cb.id);
      await edit(env, chatId, messageId, "✍️ متن پاسخ به گزارش‌دهنده را بنویسید:\n\n(برای کاربر " + target + " ارسال می‌شود)\nبرای لغو: /cancel", ik([[btn("↩️ بازگشت", "adm:panel", ST_PRIMARY)]]));
      return;
    }
    if (act === "unban") {
      await unbanUser(env, target);
      await answerCb(env, cb.id, "✅ محدودیت " + target + " برداشته شد", false);
      await edit(env, chatId, messageId, "✅ محدودیت کاربر " + target + " برداشته شد.", ik([[btn("🚫 مسدود کردن", "rep:ban:" + target, ST_DANGER)]]));
      return;
    }
    if (act === "ignore") {
      await run(env, "UPDATE reports SET handled=1 WHERE id=?", target);
      await answerCb(env, cb.id, "❌ گزارش رد شد");
      await edit(env, chatId, messageId, "❌ گزارش رد شد. کاربر مسدود نمی‌شود.", ik([
        [btn("🔙 پنل مدیریت", "adm:panel", ST_PRIMARY)],
      ]));
      return;
    }
    return;
  }

  /* ---- پیام ناشناس ---- */
  if (data.startsWith("pmsg:")) {
    const p = data.split(":");
    const act = p[1];
    const pid = toInt(p[2]);
    const row = await pendingGet(env, pid);
    if (!row) { await answerCb(env, cb.id, "❌ این پیام منقضی شده است.", true); return; }

    if (act === "ban") {
      /* پلاک = گزارش به ادمین؛ مسدودسازی فقط با تأیید ادمین */
      await clearState(env, uid);
      await answerCb(env, cb.id, "🚨 برای مدیر ارسال شد", true);
      await reportToAdmins(env, uid, row, pid, "ban");
      await edit(env, chatId, messageId, "🚨 گزارش برای مدیر ربات ارسال شد.\n\n⏳ تا تأیید مدیر، فرستنده مسدود نمی‌شود.\n\n👇 می‌توانی همین حالا جواب بدهی یا پیام را ببندی:", ik([
        [btn("✍️ پاسخ به این پیام", "pmsg:reply:" + pid, ST_SUCCESS)],
        [btn("👁 دیدن پیام", "pmsg:seen:" + pid, ST_PRIMARY), btn("😃 ری‌اکشن", "pmsg:react:" + pid, ST_SUCCESS)],
        [btn("🔙 دکمه‌ها", "pmsg:back:" + pid, ST_PRIMARY)],
      ]));
      return;
    }
    if (act === "unban") {
      await unbanUser(env, row.sender);
      await answerCb(env, cb.id, "✅ محدودیت برداشته شد", false);
      await edit(env, chatId, messageId, "✅ محدودیت این کاربر برداشته شد.", ik([[btn("🚫 مسدود", "pmsg:ban:" + pid, ST_DANGER)]]));
      return;
    }
    if (act === "seen") {
      await answerCb(env, cb.id);
      await edit(env, chatId, messageId, "👁 دیدن پیام\n\nمی‌خواهی به فرستنده بگویی پیامش را دیدی؟\n\n📝 «" + previewOf(row) + "»", ik([
        [btn("👁 بله، بگو دیدم", "pmsg:seen_yes:" + pid, ST_SUCCESS)],
        [btn("✍️ بله + یک پیام هم بفرست", "pmsg:seen_msg:" + pid, ST_PRIMARY)],
        [btn("↩️ بازگشت", "pmsg:back:" + pid, ST_PRIMARY)],
      ]));
      return;
    }
    if (act === "seen_yes") {
      try { await api(env, "deleteMessage", { chat_id: chatId, message_id: messageId }); } catch (e) {}
      await answerCb(env, cb.id, "👁 اطلاع داده شد", false);
      let who = "مخاطب";
      try {
        const u = await getUser(env, row.target);
        if (u && u.visible) who = await nickname(env, row.target);
      } catch (e) {}
      await send(env, row.sender, "👁 " + who + " پیام شما را دید.\n\n📝 «" + previewOf(row) + "»", await mainMenu(env, null));
      return;
    }
    if (act === "seen_msg") {
      await setState(env, uid, "seen_send", { pid, sender: row.sender });
      await answerCb(env, cb.id);
      await edit(env, chatId, messageId, "✍️ متنی که می‌خواهی برای فرستنده برود را بنویس:\n\n(به‌همراه «دیده شد» ارسال می‌شود)\n\nبرای لغو: /cancel", ik([
        [btn("↩️ بازگشت", "pmsg:back:" + pid, ST_PRIMARY)],
      ]));
      return;
    }
    if (act === "back") {
      await clearState(env, uid);
      await answerCb(env, cb.id);
      await edit(env, chatId, messageId, "👇 برای پاسخ یا مسدود کردن، از دکمه‌های زیر استفاده کنید:", await pmsgButtons(env, pid));
      return;
    }
    if (act === "react") {
      await setState(env, uid, "pmsg_react", { pid, sender: row.sender, mid: messageId, cid: chatId });
      await answerCb(env, cb.id);
      await edit(env, chatId, messageId, "😃 ری‌اکشن\n\nری‌اکشن خودت را بفرست (هر ایموجی یا متن کوتاه):\n\nمثلاً 😃 ❤️ 👍 🔥\n\nبرای لغو: /cancel", ik([
        [btn("↩️ بازگشت", "pmsg:back:" + pid, ST_PRIMARY)],
      ]));
      return;
    }
    if (act === "react_do") {
      const emoji = p[3] || "😃";
      await clearState(env, uid);
      let who = "مخاطب";
      try {
        const u = await getUser(env, row.target);
        if (u && u.visible) who = await nickname(env, row.target);
      } catch (e) {}
      await send(env, row.sender, "😃 " + who + " به پیام شما ری‌اکشن داد: " + emoji + "\n\n📝 «" + previewOf(row) + "»", await mainMenu(env, null));
      try { await edit(env, chatId, messageId, "😃 ری‌اکشن شما ثبت شد: " + emoji + "\n\n✅ به فرستنده اطلاع داده شد.", null); } catch (e) {}
      await answerCb(env, cb.id, "ثبت شد " + emoji, false);
      return;
    }
    if (act === "reply") {
      await setState(env, uid, "reply_to", { pid, sender: row.sender });
      await answerCb(env, cb.id);
      await edit(env, chatId, messageId, "✍️ پاسخ خود را برای این کاربر بنویسید.\n\nمی‌توانید متن، عکس، ویس یا فایل بفرستید.\nبرای لغو: /cancel", ik([[btn("⬅️ لغو", "pmsg:cancel", ST_DANGER)]]));
      return;
    }
    if (act === "report") {
      await reportToAdmins(env, uid, row, pid);
      await answerCb(env, cb.id, "🚨 گزارش شما برای مدیر ارسال شد. متشکریم!", true);
      try { await send(env, row.sender, "🚨 پیام شما «" + previewOf(row) + "» توسط مخاطب گزارش شد.\nدر صورت گزارش، امکان پیگیری و معرفی به مراجع ذی‌صلاح قانونی وجود دارد."); } catch (e) {}
      await edit(env, chatId, messageId, "🚨 گزارش شما ثبت شد و برای مدیر ربات ارسال شد.\nدر صورت گزارش، امکان پیگیری و معرفی به مراجع ذی‌صلاح قانونی وجود دارد.", ik([
        [btn("🚫 مسدود", "pmsg:ban:" + pid, ST_DANGER), btn("✅ رفع محدودیت", "pmsg:unban:" + pid, ST_PRIMARY)],
      ]));
      return;
    }
    if (act === "cancel") {
      await clearState(env, uid);
      await answerCb(env, cb.id, "لغو شد");
      await edit(env, chatId, messageId, "لغو شد.", null);
      return;
    }
    return;
  }

  /* ---- انتخاب کارکرد دکمهٔ پیام ---- */
  if (data.startsWith("pbtnact:")) {
    if (!isAdm) { await answerCb(env, cb.id, "⛔ دسترسی ندارید", true); return; }
    const actName = data.split(":")[1];
    const st = (await getState(env, uid)) || {};
    if (st.state !== "adm_pbtn_act" || !st.label) { await answerCb(env, cb.id, "❌ عملیات منقضی شد", true); return; }
    const pos = await one(env, "SELECT COALESCE(MAX(pos),0)+1 AS p FROM pmsg_buttons");
    await run(env, "INSERT INTO pmsg_buttons(label,act,value,pos,active) VALUES (?,?,?,?,1)", st.label, actName, null, pos ? pos.p : 1);
    await clearState(env, uid);
    invalidatePmsg();
    await answerCb(env, cb.id, "✅ اضافه شد");
    await edit(env, chatId, messageId, "✅ دکمهٔ «" + st.label + "» اضافه شد.\n\nکارکرد: " + (PMSG_ACT_FA[actName] || actName), await pmsgAdminKeyboard(env));
    return;
  }

  /* ---- رنگ دکمه سفارشی ---- */
  if (data.startsWith("btns:")) {
    if (!isAdm) { await answerCb(env, cb.id, "⛔ دسترسی ندارید", true); return; }
    const sel = data.split(":")[1];
    const st = (await getState(env, uid)) || {};
    if (st.state !== "adm_btn_style" || !st.label) { await answerCb(env, cb.id, "❌ عملیات منقضی شد، دوباره شروع کنید", true); return; }
    await setState(env, uid, "adm_btn_kind", { label: st.label, style: sel });
    await answerCb(env, cb.id);
    await edit(env, chatId, messageId, "🏷 دکمه: " + st.label + "\n🎨 رنگ: " + sel + "\n\nنوع دکمه را انتخاب کنید:", ik([
      [btn("💬 پیام متنی", "btnk:text", ST_PRIMARY)],
      [btn("🔗 لینک", "btnk:url", ST_PRIMARY)],
      [btn(BTN_BACK + " لغو", "adm:panel", ST_DANGER)],
    ]));
    return;
  }

  /* ---- نوع دکمه سفارشی ---- */
  if (data.startsWith("btnk:")) {
    if (!isAdm) { await answerCb(env, cb.id, "⛔ دسترسی ندارید", true); return; }
    const kind = data.split(":")[1];
    const st = (await getState(env, uid)) || {};
    if (st.state !== "adm_btn_kind" || !st.label) { await answerCb(env, cb.id, "❌ عملیات منقضی شد، دوباره شروع کنید", true); return; }
    await setState(env, uid, "adm_btn_value", { label: st.label, kind, style: st.style || ST_PRIMARY });
    await answerCb(env, cb.id);
    const m = kind === "url"
      ? "🔗 لینک مقصد را بفرستید:\n\nمثال: https://ble.ir/mychannel\n\nبرای لغو: /cancel"
      : "💬 متنی که با زدن این دکمه برای کاربر ارسال می‌شود را بفرستید:\n\nمثال: 🚀 برای تبلیغات به @myadmin پیام دهید\n\nبرای لغو: /cancel";
    await edit(env, chatId, messageId, "🏷 دکمه: " + st.label + "\n\n" + m, null);
    return;
  }

  /* ---- تنظیمات ---- */
  if (data.startsWith("set:")) {
    const what = data.split(":")[1];
    if (what === "menu") {
      await answerCb(env, cb.id);
      await edit(env, chatId, messageId, SETTINGS_TITLE, await settingsKeyboard(env, uid));
      return;
    }
    if (what === "relink") {
      await setState(env, uid, "relink");
      await answerCb(env, cb.id);
      const cur = (await myLink(env, uid)).split("start=").pop();
      await edit(env, chatId, messageId, "📍 تغییر لینک\n\nیک «کد» دلخواه برای لینک خود بنویسید یا بفرستید:\n✅ فقط حروف انگلیسی و عدد (a-z, A-Z, 0-9)\n✅ حداقل ۳ و حداکثر ۳۲ کاراکتر\n✅ نباید قبلاً توسط کس دیگری گرفته شده باشد\n\n🔗 کد فعلی شما: " + cur + "\n\nبرای انصراف: /cancel", ik([
        [btn("🎲 کد تصادفی", "set:relink_random", ST_PRIMARY)],
        [btn("⬅️ بازگشت", "set:menu", ST_DANGER)],
      ]));
      return;
    }
    if (what === "relink_random") {
      await setCustomLink(env, uid, newToken(10));
      await answerCb(env, cb.id, "🎲 کد تصادفی ساخته شد");
      await edit(env, chatId, messageId, "📍 لینک شما تغییر کرد!\n🔗 لینک قبلی باطل شد.\n\n" + await t(env, "link", { link: await myLink(env, uid) }), await settingsKeyboard(env, uid));
      return;
    }
    if (what === "channel") {
      const row = await one(env, "SELECT * FROM user_channels WHERE uid=?", uid);
      if (row) {
        await answerCb(env, cb.id);
        await edit(env, chatId, messageId, "📣 کانال متصل شما:\n\n🏷 " + (row.title || "-") + "\n🆔 " + row.chat_id + "\n\nبرای اتصال کانال دیگر، اول اتصال فعلی را قطع کنید.", await channelKeyboard(env, uid));
        return;
      }
      await setState(env, uid, "channel");
      await answerCb(env, cb.id);
      await edit(env, chatId, messageId, await t(env, "channel_prompt"), ik([[btn("⬅️ بازگشت", "set:menu", ST_DANGER)]]));
      return;
    }
    if (what === "channel_new") {
      await setState(env, uid, "channel");
      await answerCb(env, cb.id);
      await edit(env, chatId, messageId, await t(env, "channel_prompt"), ik([[btn("⬅️ بازگشت", "set:menu", ST_DANGER)]]));
      return;
    }
    if (what === "unchannel") {
      await run(env, "DELETE FROM user_channels WHERE uid=?", uid);
      await answerCb(env, cb.id, "✅ اتصال کانال قطع شد");
      await edit(env, chatId, messageId, "📣 اتصال کانال قطع شد.", await channelKeyboard(env, uid));
      return;
    }
    if (what === "notif") {
      const u = await getUser(env, uid);
      await run(env, "UPDATE users SET notif=? WHERE uid=?", u.notif ? 0 : 1, uid);
      await answerCb(env, cb.id, "تغییر کرد");
      await edit(env, chatId, messageId, "⚙️ تنظیمات", await settingsKeyboard(env, uid));
      return;
    }
    if (what === "visible") {
      const u = await getUser(env, uid);
      await run(env, "UPDATE users SET visible=? WHERE uid=?", u.visible ? 0 : 1, uid);
      await answerCb(env, cb.id, "تغییر کرد");
      await edit(env, chatId, messageId, "⚙️ تنظیمات", await settingsKeyboard(env, uid));
      return;
    }
    if (what === "wipe") {
      await run(env, "UPDATE users SET nickname=NULL WHERE uid=?", uid);
      await answerCb(env, cb.id, "🗑 اطلاعات شما پاک شد", true);
      await edit(env, chatId, messageId, "🗑 اطلاعات شما پاک شد.", null);
      return;
    }
    return;
  }

  /* ---- پنل ادمین ---- */
  if (data.startsWith("adm:")) {
    if (!isAdm) { await answerCb(env, cb.id, "⛔ دسترسی ندارید", true); return; }
    const part = data.split(":");
    const act = part[1];
    if (act === "panel") { await answerCb(env, cb.id); await edit(env, chatId, messageId, "🛠 پنل مدیریت", await adminKeyboard(env)); return; }
    if (act === "stat") {
      await answerCb(env, cb.id);
      const d = new Date().toISOString().slice(0, 16).replace("T", " ");
      await edit(env, chatId, messageId, "📊 آمار ربات\n\n👥 کل کاربران: " + (await countUsers(env)) + "\n💬 کل پیام ها: " + (await stat(env, "messages")) + "\n🔗 لینک‌های ساخته‌شده: " + (await stat(env, "links")) + "\n🕒 آخرین بروزرسانی: " + d, await adminKeyboard(env));
      return;
    }
    if (act === "join") { await answerCb(env, cb.id); await edit(env, chatId, messageId, JOIN_PANEL_TITLE, await joinPanelKeyboard(env)); return; }
    if (act === "ch_me") {
      const ok = await isMember(env, uid);
      const list = await joinChannels(env);
      const parts = [];
      for (const c of list) {
        const m = await memberOf(env, c.ch, uid).catch(() => null);
        parts.push((m ? "✅" : "❌") + " " + (c.title || c.ch));
      }
      await answerCb(env, cb.id);
      await edit(env, chatId, messageId, "📊 وضعیت عضویت شما\n\n" + (parts.length ? parts.join("\n") : "📢 کانالی تنظیم نشده") + "\n\n🚪 مجاز به استفاده: " + (ok ? "بله" : "خیر") + "\n\n💡 ادمین‌ها همیشه مجازند.", await joinPanelKeyboard(env));
      return;
    }
    if (act === "chdel") {
      const idx = toInt(part[2]);
      const list = await joinChannels(env);
      const removed = list[idx];
      list.splice(idx, 1);
      await setJoinChannels(env, list);
      memberCache.clear(); cfgCache.at = 0; invalidateJoin();
      await answerCb(env, cb.id, "🗑 حذف شد");
      await edit(env, chatId, messageId, (removed ? "🗑 کانال «" + (removed.title || removed.ch) + "» از لیست حذف شد.\n\n" : "") + "📢 کانال‌های اجباری: " + list.length, await joinPanelKeyboard(env));
      return;
    }
    if (act === "ch") {
      await setState(env, uid, "adm_ch");
      await answerCb(env, cb.id);
      await edit(env, chatId, messageId, "📢 (اختیاری) کانال جوین اجباری را بفرستید.\n\nمی‌توانید یوزرنیم (@mychannel) یا آیدی عددی (-1001234567890) بفرستید.\nبرای لغو: /cancel", null);
      return;
    }
    if (act === "ch_test") {
      cfgCache.at = 0;
      const v = await validateJoinChannel(env, true);
      const ch = (await getSetting(env, "join_channel", "")) || "تنظیم نشده";
      let m;
      if (v.ok) m = "✅ کانال معتبر است.\n\n📢 " + ch + "\nربات ادمین کانال است و بررسی عضویت کار می‌کند.";
      else m = "❌ کانال معتبر نیست (" + v.reason + ")\n\n📢 " + ch + "\n\n۱) وجود کانال و درست بودن یوزرنیم/آیدی را چک کنید\n۲) ربات را در کانال ادمین کنید\n۳) دوباره کانال را از پنل تنظیم کنید";
      await answerCb(env, cb.id);
      await edit(env, chatId, messageId, m, await joinPanelKeyboard(env));
      return;
    }
    if (act === "ch_clear") {
      await setJoinChannels(env, []);
      await setSetting(env, "join_channel", "");
      await setSetting(env, "join_enabled", "0");
      memberCache.clear(); cfgCache.at = 0; invalidateJoin();
      await answerCb(env, cb.id, "🗑 کانال حذف و جوین اجباری غیرفعال شد");
      await edit(env, chatId, messageId, JOIN_PANEL_TITLE, await joinPanelKeyboard(env));
      return;
    }
    if (act === "ch_toggle") {
      const cur = (await getSetting(env, "join_enabled", "0")) === "1";
      await setSetting(env, "join_enabled", cur ? "0" : "1");
      memberCache.clear(); cfgCache.at = 0; invalidateJoin();
      await answerCb(env, cb.id, "تغییر کرد");
      await edit(env, chatId, messageId, JOIN_PANEL_TITLE, await joinPanelKeyboard(env));
      return;
    }
    if (act === "photo") {
      const cur = await getSetting(env, "welcome_photo");
      await setState(env, uid, "adm_photo");
      await answerCb(env, cb.id);
      if (cur) {
        await edit(env, chatId, messageId, "🖼 عکس خوش‌آمد تنظیم شده است.\n\nمی‌توانید عکس جدید بفرستید (جایگزین می‌شود) یا حذفش کنید:\n\n🗑 حذف = پیام خوش‌آمد فقط متنی می‌شود.\n\nبرای ثبت عکس جدید، همین حالا یک عکس بفرستید.\nبرای لغو: /cancel", ik([
          [btn("🗑 حذف عکس خوش‌آمد", "adm:photodel", ST_DANGER)],
          [btn("👋 پیش‌نمایش", "adm:preview", ST_PRIMARY), btn(BTN_BACK + " به پنل", "adm:panel", ST_PRIMARY)],
        ]));
      } else {
        await edit(env, chatId, messageId, "🖼 عکس پیام خوش‌آمد را بفرستید (یک عکس).\nبرای لغو: /cancel", null);
      }
      return;
    }
    if (act === "photodel" || act === "photodel_yes") {
      await answerCb(env, cb.id);
      if (act === "photodel") {
        await edit(env, chatId, messageId, "🗑 حذف عکس خوش‌آمد\n\nمطمئنید؟ پیام خوش‌آمد از این به بعد بدون عکس ارسال می‌شود.", ik([
          [btn("✅ بله، حذف کن", "adm:photodel_yes", ST_DANGER)],
          [btn("↩️ انصراف", "adm:photo", ST_PRIMARY)],
        ]));
        return;
      }
      await run(env, "DELETE FROM settings WHERE key='welcome_photo'");
      await clearState(env, uid);
      await edit(env, chatId, messageId, "🗑 عکس خوش‌آمد حذف شد.\n\nپیام خوش‌آمد از این به بعد فقط متنی است.\n\n🖼 برای تنظیم عکس جدید، از پنل دوباره روی «عکس خوش‌آمد» بزنید.", ik([
        [btn("🖼 عکس خوش‌آمد", "adm:photo", ST_PRIMARY)],
        [btn(BTN_BACK + " به پنل", "adm:panel", ST_PRIMARY)],
      ]));
      return;
    }
    if (act === "preview") { await answerCb(env, cb.id); await sendWelcome(env, chatId, uid); return; }
    if (act === "bc") {
      await setState(env, uid, "adm_bc");
      await answerCb(env, cb.id);
      await edit(env, chatId, messageId, "📨 متن پیام همگانی را بفرستید.\nبرای لغو: /cancel", null);
      return;
    }
    if (act === "texts") {
      await answerCb(env, cb.id);
      await edit(env, chatId, messageId, "📝 تنظیم متن‌های ربات\n\nروی هر متن بزنید تا ویرایشش کنید. (✏️ = تغییر یافته)\nدر متن‌ها می‌توانید از {name} و {nick} استفاده کنید.", await textsKeyboard(env));
      return;
    }
    if (act === "txt_reset") {
      for (const k of Object.keys(TEXT_LABELS)) await setSetting(env, "txt_" + k, "");
      await answerCb(env, cb.id, "♻️ همه متن‌ها به حالت اولیه برگشتند");
      await edit(env, chatId, messageId, "📝 تنظیم متن‌های ربات", await textsKeyboard(env));
      return;
    }
    if (act === "txt") {
      const key = part[2];
      await setState(env, uid, "adm_txt", { key });
      await answerCb(env, cb.id);
      const cur = (await getSetting(env, "txt_" + key)) || TEXT_DEFAULTS[key] || "";
      await edit(env, chatId, messageId, "✏️ ویرایش «" + (TEXT_LABELS[key] || key) + "»\n\nمتن جدید را بفرستید.\nبرای برگشت به متن پیش‌فرض: /reset\nبرای لغو: /cancel\n\n─ متن فعلی ─\n" + cur, null);
      return;
    }
    if (act === "bans") {
      await answerCb(env, cb.id);
      await edit(env, chatId, messageId, "🚫 مدیریت مسدودها\n\n👥 تعداد مسدودها: " + (await bannedList(env)).length + "\n🚨 گزارش‌های جدید: " + (await reportCount(env)) + "\n\nبا آیدی عددی مسدود/رفع کنید یا از لیست پایین بزنید:", await bansKeyboard(env));
      return;
    }
    if (act === "ban_add") {
      await setState(env, uid, "adm_ban_uid");
      await answerCb(env, cb.id);
      await edit(env, chatId, messageId, "🚫 آیدی عددی کاربری که می‌خواهید مسدود شود را بفرستید:\n\nمثال: 123456789\nبرای لغو: /cancel", null);
      return;
    }
    if (act === "unban_add") {
      await setState(env, uid, "adm_unban_uid");
      await answerCb(env, cb.id);
      await edit(env, chatId, messageId, "✅ آیدی عددی کاربری که می‌خواهید رفع محدودیت شود را بفرستید:\n\nمثال: 123456789\nبرای لغو: /cancel", null);
      return;
    }
    if (act === "unban") {
      const target = toInt(part[2]);
      await unbanUser(env, target);
      await answerCb(env, cb.id, "✅ محدودیت " + target + " برداشته شد");
      await edit(env, chatId, messageId, "🚫 مدیریت مسدودها", await bansKeyboard(env));
      return;
    }
    if (act === "pbtn") {
      await answerCb(env, cb.id);
      await edit(env, chatId, messageId, "🔘 دکمه‌های زیر پیام ناشناس\n\nاین دکمه‌ها زیر هر پیام ناشناس برای مخاطب نمایش داده می‌شوند.\nهر تعداد بخواهی می‌توانی اضافه یا حذف کنی.\n\n⚠️ اگر لیست خالی باشد، ۴ دکمهٔ پیش‌فرض استفاده می‌شود.", await pmsgAdminKeyboard(env));
      return;
    }
    if (act === "pbtnadd") {
      await setState(env, uid, "adm_pbtn_label");
      await answerCb(env, cb.id);
      await edit(env, chatId, messageId, "➕ متن دکمهٔ جدید را بفرستید.\n\nمثال: 👁 دیدن پیام\n\nبرای لغو: /cancel", null);
      return;
    }
    if (act === "pbdel") {
      const bid = toInt(part[2]);
      await run(env, "DELETE FROM pmsg_buttons WHERE id=?", bid);
      invalidatePmsg();
      await answerCb(env, cb.id, "🗑 حذف شد");
      await edit(env, chatId, messageId, "🔘 دکمه‌های پیام ناشناس", await pmsgAdminKeyboard(env));
      return;
    }
    if (act === "pbtnreset") {
      await run(env, "DELETE FROM pmsg_buttons");
      invalidatePmsg();
      await answerCb(env, cb.id, "♻️ پیش‌فرض شد");
      await edit(env, chatId, messageId, "♻️ دکمه‌ها به حالت پیش‌فرض (۴ دکمه) برگشتند.", await pmsgAdminKeyboard(env));
      return;
    }
    if (act === "btn") {
      await setState(env, uid, "adm_btn_label");
      await answerCb(env, cb.id);
      await edit(env, chatId, messageId, "➕ افزودن دکمه به منوی اصلی\n\n۱️⃣ متن دکمه را بفرستید (مثلاً: 📢 کانال ما)\n\nبرای لغو: /cancel", null);
      return;
    }
    if (act === "btns") {
      await answerCb(env, cb.id);
      await edit(env, chatId, messageId, "🧩 دکمه‌های منو\n\nبرای حذف یا ویرایش یک دکمه از دکمه‌های زیر استفاده کنید:\n(✅ فعال — 🚫 غیرفعال)", await customButtonsKeyboard(env));
      return;
    }
    if (act === "bdel") {
      const bid = toInt(part[2]);
      const row = await one(env, "SELECT * FROM custom_buttons WHERE id=?", bid);
      if (!row) {
        await answerCb(env, cb.id, "❌ این دکمه پیدا نشد", true);
        await edit(env, chatId, messageId, "🧩 دکمه‌های منو", await customButtonsKeyboard(env));
        return;
      }
      await answerCb(env, cb.id, "🗑 «" + row.label + "» حذف شود؟");
      await edit(env, chatId, messageId, "🗑 حذف دکمه\n\nمتن: " + row.label + "\nنوع: " + (row.kind === "url" ? "لینک" : "متن") + "\n\nمطمئنید؟ این دکمه برای همیشه پاک می‌شود.", ik([
        [btn("✅ بله، حذف کن", "adm:bdelyes:" + bid, ST_DANGER)],
        [btn("↩️ انصراف", "adm:btns", ST_PRIMARY)],
      ]));
      return;
    }
    if (act === "bdelyes") {
      const bid = toInt(part[2]);
      const row = await one(env, "SELECT * FROM custom_buttons WHERE id=?", bid);
      await run(env, "DELETE FROM custom_buttons WHERE id=?", bid);
      invalidateMenu();
      await answerCb(env, cb.id, "🗑 حذف شد");
      await edit(env, chatId, messageId, (row ? "🗑 دکمهٔ «" + row.label + "» حذف شد.\n\n" : "🗑 حذف شد.\n\n") + "🧩 دکمه‌های منو", await customButtonsKeyboard(env));
      return;
    }
    if (act === "btog") {
      const bid = toInt(part[2]);
      await run(env, "UPDATE custom_buttons SET active=1-active WHERE id=?", bid);
      invalidateMenu();
      await answerCb(env, cb.id, "🔁 تغییر کرد");
      await edit(env, chatId, messageId, "🧩 دکمه‌های منو", await customButtonsKeyboard(env));
      return;
    }
    if (act === "bedit") {
      const bid = toInt(part[2]);
      await setState(env, uid, "adm_btn_edit", { data: bid });
      await answerCb(env, cb.id);
      await edit(env, chatId, messageId, "✏️ متن جدید دکمه را بفرستید:\n\nبرای لغو: /cancel", null);
      return;
    }
    if (act === "admins") { await answerCb(env, cb.id); await edit(env, chatId, messageId, "👥 ادمین‌ها (برای حذف کلیک کنید)", await adminsKeyboard(env)); return; }
    if (act === "add") {
      await setState(env, uid, "adm_add");
      await answerCb(env, cb.id);
      await edit(env, chatId, messageId, "👤 آیدی عددی ادمین جدید را بفرستید.", null);
      return;
    }
    if (act === "del") {
      const target = toInt(part[2]);
      if (target === MAIN_ADMIN) { await answerCb(env, cb.id, "⛔ ادمین اصلی قابل حذف نیست", true); return; }
      await run(env, "DELETE FROM admins WHERE uid=?", target);
      adminCache.clear();
      await answerCb(env, cb.id, "حذف شد");
      await edit(env, chatId, messageId, "👥 ادمین‌ها", await adminsKeyboard(env));
      return;
    }
    return;
  }

  await answerCb(env, cb.id);
}

/* ---------------- نقطه ورود ---------------- */
async function handleUpdate(env, upd) {
  try {
    if (upd.message) return await handleMessage(env, upd.message);
    if (upd.edited_message) return;
    if (upd.callback_query) return await handleCallback(env, upd.callback_query);
  } catch (e) {
    console.error("UPDATE-ERR", (e && e.stack) || String(e));
    try {
      const cid = (upd.message && upd.message.chat && upd.message.chat.id) || (upd.callback_query && upd.callback_query.message && upd.callback_query.message.chat && upd.callback_query.message.chat.id);
      if (cid) await send(env, cid, "⚠️ خطای موقت. دوباره تلاش کنید.");
    } catch (e2) {}
  }
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (request.method !== "GET" || url.pathname !== "/") {
      ctx.waitUntil(ensureSchema(env).catch((e) => console.error("SCHEMA-ERR", (e && e.stack) || String(e))));
    }
    const secret = env.WEBHOOK_SECRET || "";

    if (request.method === "GET" && (url.pathname === "/" || url.pathname === "/health")) {
      return new Response("JEINBOT " + BUILD + " | Cloudflare Workers ✅", { headers: { "content-type": "text/plain; charset=utf-8" } });
    }

    if (request.method === "POST") {
      if (secret && url.pathname !== "/webhook/" + secret) return new Response("forbidden", { status: 403 });
      await ensureSchema(env);
      let upd;
      try { upd = await request.json(); } catch (e) { return new Response("bad request", { status: 400 }); }
      ctx.waitUntil((async () => {
        try { await setSetting(env, "last_update_at", String(now())); } catch (e) {}
      })());
      currentCtx = ctx;
      ctx.waitUntil(handleUpdate(env, upd).catch((e) => console.error("HANDLER-ERR", (e && e.stack) || String(e))));
      return new Response("ok");
    }

    if (request.method === "GET" && url.pathname === "/setup") {
      const steps = [];
      const hook = url.origin + "/webhook/" + (secret || "nosecret");
      let un = "", me = null, r = null;
      try {
        const se = await ensureSchema(env);
        steps.push(se ? "db=ERR " + se : "db=ok");
        if (!se && env.DB) {
          try {
            const t = await env.DB.prepare("SELECT count(*) AS n FROM sqlite_master WHERE type='table'").first();
            steps.push("tables=" + ((t && t.n) || 0));
          } catch (e) { steps.push("tables=ERR " + String((e && e.message) || e).slice(0, 80)); }
        }
      } catch (e) {
        steps.push("db=ERR " + String((e && e.message) || e));
      }
      if (!env.BOT_TOKEN) {
        steps.push("token=MISSING (Secret با نام BOT_TOKEN را اضافه کن)");
      } else {
        steps.push("token=set(" + String(env.BOT_TOKEN).length + " chars)");
        me = await api(env, "getMe", {});
        if (!me || !me.ok) {
          steps.push("getMe=ERR " + JSON.stringify((me && (me.description || me)) || {}).slice(0, 200));
        } else {
          un = (me.result && me.result.username) || "";
          const id = (me.result && me.result.id) || 0;
          steps.push("getMe=ok bot=@" + un + " id=" + id);
          try {
            if (un) await setSetting(env, "bot_username", un);
            if (id) await setSetting(env, "bot_id", String(id));
            const cmds = { commands: [
              { command: "start", description: "شروع" },
              { command: "getmylink", description: "دریافت لینک ناشناس من" },
            ] };
            const cm = await api(env, "setMyCommands", cmds);
            steps.push("setMyCommands=" + JSON.stringify(cm).slice(0, 160));
          } catch (e) {
            steps.push("saveBot=ERR " + String((e && e.message) || e));
          }
          try { await api(env, "deleteWebhook", {}); } catch (e) {}
          r = await api(env, "setWebhook", { url: hook });
          steps.push("setWebhook=" + JSON.stringify(r).slice(0, 300));
        }
      }
      const out = "SETUP\n" + steps.join("\n") + "\nwebhook=" + hook + "\nresult=" + JSON.stringify(r);
      return new Response(out, { headers: { "content-type": "text/plain; charset=utf-8" } });
    }

    if (request.method === "GET" && url.pathname === "/debug") {
      const out = [];
      let info = null;
      try { info = await api(env, "getWebhookInfo", {}); } catch (e) { info = { ok: false, description: String((e && e.message) || e) }; }
      out.push("DEBUG");
      out.push("worker=" + url.origin);
      out.push("secret_env_set=" + (secret ? "yes(" + secret.length + ")" : "NO"));
      out.push("path_expected=/webhook/" + (secret || "?"));
      if (info && info.ok && info.result) {
        const r = info.result;
        out.push("webhook_url=" + (r.url || "(empty)"));
        out.push("pending_updates=" + (r.pending_update_count === undefined ? "?" : r.pending_update_count));
        out.push("last_error_date=" + (r.last_error_date || "none"));
        out.push("last_error_message=" + (r.last_error_message || "none"));
      } else {
        out.push("getWebhookInfo_ERR=" + JSON.stringify(info).slice(0, 300));
      }
      try {
        out.push("last_update_at=" + ((await getSetting(env, "last_update_at")) || "هیچ‌وقت"));
        const n = await one(env, "SELECT COUNT(*) AS c FROM users");
        out.push("users=" + ((n && n.c) || 0));
      } catch (e) {
        out.push("db_ERR=" + String((e && e.message) || e));
      }
      out.push("now=" + now());
      return new Response(out.join("\n"), { headers: { "content-type": "text/plain; charset=utf-8" } });
    }

    if (request.method === "GET" && url.pathname === "/unsetup") {
      const r = await api(env, "deleteWebhook", {});
      return new Response("UNSETUP " + JSON.stringify(r), { headers: { "content-type": "text/plain; charset=utf-8" } });
    }

    return new Response("not found", { status: 404 });
  },

  /* کرون هر ۵ دقیقه: Worker بیدار می‌ماند تا Cold Start نگیرد */
  async scheduled(event, env, ctx) {
    ctx.waitUntil((async () => {
      try {
        await ensureSchema(env);
        await one(env, "SELECT 1 AS x");
      } catch (e) {
        console.error("CRON-ERR", String((e && e.message) || e));
      }
    })());
  },
};
