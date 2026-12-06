const GROUP_ORDER = ["ALL", "U21", "U19", "U17", "U15", "U13", "U11", "U9"];

const BUCKETS = [
  { id: "hktta-a", label: "乒總甲組" },
  { id: "hktta-b", label: "乒總乙組" },
  { id: "hktta-c", label: "乒總丙組" },
  { id: "hktta-d", label: "乒總丁組" },
  { id: "hktta-e", label: "乒總戊組" },
  { id: "hktta-past", label: "今期未上榜、過往有乒總紀錄" },
  { id: "lcsd-only", label: "只有參加過康文署比賽" },
  { id: "comp-only", label: "只有學界／公開賽／港運會紀錄" },
  { id: "badge-only", label: "只有恒生章別紀錄" },
  { id: "none", label: "完全沒有任何紀錄" },
];

const OPEN = Infinity;
const MAX_NAMES = 1000;
const SEARCH_LABEL = "查詢名單";

const AGE_BANDS = [
  { id: "65+", min: 65, max: OPEN, label: "65歲或以上" },
  { id: "55-64", min: 55, max: 64, label: "55-64歲" },
  { id: "45-54", min: 45, max: 54, label: "45-54歲" },
  { id: "35-44", min: 35, max: 44, label: "35-44歲" },
  { id: "25-34", min: 25, max: 34, label: "25-34歲" },
  { id: "19-24", min: 19, max: 24, label: "19-24歲" },
  { id: "16-18", min: 16, max: 18, label: "16-18歲" },
  { id: "14-15", min: 14, max: 15, label: "14-15歲" },
  { id: "12-13", min: 12, max: 13, label: "12-13歲" },
  { id: "10-11", min: 10, max: 11, label: "10-11歲" },
  { id: "u9", min: 0, max: 9, label: "9歲或以下" },
];
const AGE_ASC = [...AGE_BANDS].sort((a, b) => a.min - b.min || a.max - b.max);
const ADULT_AGE_FLOOR = 19;
const AGE_LAST_MIN_SAMPLES = 8;
const AGE_COVER_MASS = 0.75;
const AGE_MAX_SPAN = 18;
const AGE_MODE_SHARE = 0.4;
const AGE_BIMODAL_SHARE = 0.22;

const NAME_CHAR_FOLD = {
  鸣: "鳴",
  乐: "樂",
  启: "啟",
  国: "國",
  门: "門",
  马: "馬",
  龙: "龍",
  凤: "鳳",
  亚: "亞",
  么: "麼",
};

const HKTTA_AGE = {
  U9: "u9",
  U11: "10-11",
  U13: "12-13",
  U15: "14-15",
  U17: "16-18",
  U19: "16-18",
  U21: "19-24",
};

const HKTTA_AGE_RANGE = {
  U9: { min: 0, max: 9 },
  U11: { min: 10, max: 11 },
  U12: { min: 10, max: 12 },
  U13: { min: 12, max: 13 },
  U15: { min: 14, max: 15 },
  U17: { min: 16, max: 17 },
  U18: { min: 16, max: 18 },
  U19: { min: 18, max: 19 },
  U21: { min: 20, max: 21 },
};
const HKTTA_AGED_OUT_MIN = 22;

function ageRange(min, max, doubles = false) {
  return { min, max, doubles };
}

const LCSD_CORE = {
  MB: ageRange(45, 54),
  FB: ageRange(45, 54),
  MC: ageRange(35, 44),
  FC: ageRange(35, 44),
  MD: ageRange(25, 34),
  FD: ageRange(25, 34),
  ME: ageRange(19, 24),
  FE: ageRange(19, 24),
  MF: ageRange(16, 18),
  FF: ageRange(16, 18),
  MG: ageRange(14, 15),
  FG: ageRange(14, 15),
  MH: ageRange(12, 13),
  FH: ageRange(12, 13),
  MI: ageRange(10, 11),
  FI: ageRange(10, 11),
  MJ: ageRange(0, 9),
  FJ: ageRange(0, 9),
  MK: ageRange(35, OPEN, true),
  FK: ageRange(35, OPEN, true),
  ML: ageRange(19, 34, true),
  FL: ageRange(19, 34, true),
  MM: ageRange(0, 18, true),
  FM: ageRange(0, 18, true),
};

const LCSD_SCHEMES = {
  maa: {
    MAA: ageRange(65, OPEN),
    FAA: ageRange(65, OPEN),
    MA: ageRange(55, 64),
    FA: ageRange(55, 64),
    ...LCSD_CORE,
  },
  classic: {
    MA: ageRange(55, OPEN),
    FA: ageRange(55, OPEN),
    ...LCSD_CORE,
  },
  wts: {
    MAA: ageRange(65, OPEN),
    FAA: ageRange(65, OPEN),
    MS1: ageRange(55, OPEN),
    FS1: ageRange(55, OPEN),
    MS2: ageRange(45, 54),
    FS2: ageRange(45, 54),
    MS3: ageRange(35, 44),
    FS3: ageRange(35, 44),
    MA1: ageRange(25, 34),
    FA1: ageRange(25, 34),
    MA2: ageRange(19, 24),
    FA2: ageRange(19, 24),
    MY1: ageRange(16, 18),
    FY1: ageRange(16, 18),
    MY2: ageRange(14, 15),
    FY2: ageRange(14, 15),
    MY3: ageRange(12, 13),
    FY3: ageRange(12, 13),
    MY4: ageRange(10, 11),
    FY4: ageRange(10, 11),
    MY5: ageRange(0, 9),
    FY5: ageRange(0, 9),
    MDS: ageRange(35, OPEN, true),
    FDS: ageRange(35, OPEN, true),
    MDA: ageRange(19, 34, true),
    FDA: ageRange(19, 34, true),
    MDY: ageRange(0, 18, true),
    FDY: ageRange(0, 18, true),
  },
  eleven: {
    MA: ageRange(65, OPEN),
    FA: ageRange(65, OPEN),
    MB: ageRange(55, 64),
    FB: ageRange(55, 64),
    MC: ageRange(45, 54),
    FC: ageRange(45, 54),
    MD: ageRange(35, 44),
    FD: ageRange(35, 44),
    ME: ageRange(25, 34),
    FE: ageRange(25, 34),
    MF: ageRange(19, 24),
    FF: ageRange(19, 24),
    MG: ageRange(16, 18),
    FG: ageRange(16, 18),
    MH: ageRange(14, 15),
    FH: ageRange(14, 15),
    MI: ageRange(12, 13),
    FI: ageRange(12, 13),
    MJ: ageRange(10, 11),
    FJ: ageRange(10, 11),
    MK: ageRange(0, 9),
    FK: ageRange(0, 9),
  },
};

const MALE_CHARS = new Set(
  "軒熙賢亨程澄熹佑洋傑杰文生元鳴陞予培謙洛衡朗進柏逸卓銘景俊豪偉強明輝國德志成安平東永建家華龍斌宇浩天樂霆睿朗軒雄傑鋒鈞韜禮祺澤軒軒".split("")
);
const FEMALE_CHARS = new Set(
  "晴婷欣怡詩韻瑤琳慧敏靜芳麗美娟玲燕霞蓉君萍紅玉蘭鳳珍珠秀梅薇萱穎彤妮娜珊琪瑩璇蕾兒雯雪月心語恩雅琳瑩".split("")
);

const BADGE_FILTERS = [
  { id: "d2", label: "鑽章（二）" },
  { id: "d", label: "鑽章" },
  { id: "p", label: "白金章" },
  { id: "g", label: "金章" },
  { id: "s", label: "銀章" },
  { id: "b", label: "銅章" },
];

const FILTERS = [
  { group: "gender", id: "M", label: "男" },
  { group: "gender", id: "F", label: "女" },
  { group: "bucket", id: "hktta-a", label: "乒總甲組" },
  { group: "bucket", id: "hktta-b", label: "乒總乙組" },
  { group: "bucket", id: "hktta-c", label: "乒總丙組" },
  { group: "bucket", id: "hktta-d", label: "乒總丁組" },
  { group: "bucket", id: "hktta-e", label: "乒總戊組" },
  { group: "bucket", id: "hktta-past", label: "過往有乒總紀錄" },
  { group: "bucket", id: "lcsd-only", label: "只有康文署比賽" },
  { group: "bucket", id: "comp-only", label: "只有學界／公開賽／港運會" },
  { group: "bucket", id: "badge-only", label: "只有恒生章別" },
  { group: "extra", id: "has-lcsd", label: "有康文署紀錄" },
  { group: "extra", id: "has-comp", label: "有學界／公開賽／港運會" },
  { group: "extra", id: "has-badge", label: "有恒生章別紀錄" },
  { group: "extra", id: "has-hktta-past", label: "有過往乒總榜" },
  { group: "extra", id: "has-coach", label: "教練" },
  { group: "extra", id: "has-club", label: "球會" },
  { group: "extra", id: "has-school", label: "學校" },
  { group: "extra", id: "has-youtube", label: "有 YouTube 紀錄" },
  { group: "bucket", id: "none", label: "完全沒有任何紀錄" },
  ...BADGE_FILTERS.map((b) => ({ group: "badge", id: b.id, label: b.label })),
  ...AGE_BANDS.map((b) => ({ group: "age", id: b.id, label: b.label })),
  { group: "age", id: "none", label: "冇資料" },
];

const FILTER_GROUP_LABELS = {
  gender: "性別",
  bucket: "組別",
  extra: "其他",
  badge: "章別",
  age: "年齡",
};
const FILTER_GROUP_ORDER = ["gender", "bucket", "extra", "badge", "age"];

let snapshot = null;
let playerByName = new Map();
let sourceMeta = null;
let edgeLookup = false;
let lookupWarmed = false;
let lcsdIndex = { players: {} };
let badgeIndex = { players: {} };
let hkttaHistory = { players: {} };
let compIndex = { players: {} };
let lcsdDocCodes = new Map();
let lcsdAgeMaps = { maps: {} };
let lastResults = [];
let displayResults = [];
let nameStats = {
  gender: new Map(),
  givenAge: new Map(),
  lastAge: new Map(),
  bandN: new Map(),
};

function loadSettings() {
  try {
    return JSON.parse(localStorage.getItem("hktt-settings") || "{}");
  } catch {
    return {};
  }
}

function saveSettings(partial) {
  const next = { ...loadSettings(), ...partial };
  if ("theme" in partial) delete next.dark;
  localStorage.setItem("hktt-settings", JSON.stringify(next));
}

function guessGenderEnabled() {
  return document.getElementById("guess-gender")?.checked;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[ch]));
}

function normalizeName(name) {
  return String(name).replace(/\s+/g, "");
}

function parseNames(raw) {
  const seen = new Set();
  const names = [];
  for (const line of String(raw || "").split(/\r?\n/)) {
    let text = line.trim();
    if (!text) continue;
    text = text.replace(/^[\d０-９]+[\.．、\)）]\s*/, "");
    text = text.replace(/^[•\-]\s*/, "").trim();
    if (!text || text.startsWith("#")) continue;
    const key = normalizeName(text);
    if (!key || seen.has(key)) continue;
    seen.add(key);
    names.push(text);
  }
  return names;
}

function pageBase() {
  const url = new URL(location.href);
  url.hash = "";
  url.search = "";
  if (!url.pathname.endsWith("/") && !/\.html?$/i.test(url.pathname)) {
    url.pathname += "/";
  }
  return url;
}

function dataUrl(file) {
  const script = document.querySelector("script[src*='app.js']")?.src;
  const fromScript = script ? new URL("../data/", script) : new URL("data/", pageBase());
  return new URL(file, fromScript).href;
}

function apiUrl(path) {
  return new URL(path, pageBase()).href;
}

function applyMeta(meta) {
  sourceMeta = meta;
  lcsdDocCodes = new Map();
  for (const [url, codes] of Object.entries(meta.lcsdDocCodes || {})) {
    lcsdDocCodes.set(url, new Set(codes));
  }
  snapshot = {
    players: snapshot?.players || [],
    period: meta.period || snapshot?.period || "",
    updated: meta.updated || snapshot?.updated || "",
    totals: meta.totals || snapshot?.totals || {},
    prior: {
      period: meta.priorPeriod || snapshot?.prior?.period || "",
      all: snapshot?.prior?.all || {},
    },
  };
}

function applyLookupData(data) {
  if (data.totals) snapshot.totals = data.totals;
  if (data.period) snapshot.period = data.period;
  if (data.updated) snapshot.updated = data.updated;
  if (data.prior) {
    snapshot.prior = {
      period: data.prior.period || snapshot.prior?.period || "",
      all: { ...(snapshot.prior?.all || {}), ...(data.prior.all || {}) },
    };
  }
  lastResults = data.results || [];
}

function shareParams() {
  const hash = new URLSearchParams(String(location.hash || "").replace(/^#/, ""));
  const search = new URLSearchParams(location.search);
  return {
    s: search.get("s") || hash.get("s") || "",
    x: search.get("x") || hash.get("x") || "",
    n: search.get("n") || hash.get("n") || "",
    skipLog: search.get("log") === "0" || hash.get("log") === "0",
  };
}

function toBase64Url(bytes) {
  let bin = "";
  bytes.forEach((b) => {
    bin += String.fromCharCode(b);
  });
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(text) {
  const pad = "=".repeat((4 - (text.length % 4)) % 4);
  const bin = atob(String(text).replace(/-/g, "+").replace(/_/g, "/") + pad);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i += 1) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

function namesToBytes(names) {
  const text = names.join("\n");
  const bytes = new Uint8Array(text.length * 2);
  for (let i = 0; i < text.length; i += 1) {
    const code = text.charCodeAt(i);
    bytes[i * 2] = code >> 8;
    bytes[i * 2 + 1] = code & 255;
  }
  return bytes;
}

function bytesToNames(bytes) {
  let text = "";
  for (let i = 0; i + 1 < bytes.length; i += 2) {
    text += String.fromCharCode((bytes[i] << 8) | bytes[i + 1]);
  }
  return parseNames(text);
}

function alphabetPack(names) {
  const unique = [...new Set(names.join(""))];
  if (!unique.length || unique.length > 254) return null;
  const index = new Map(unique.map((ch, i) => [ch, i]));
  const bytes = [unique.length];
  for (const ch of unique) {
    const code = ch.charCodeAt(0);
    bytes.push(code >> 8, code & 255);
  }
  names.forEach((name, i) => {
    if (i) bytes.push(255);
    for (const ch of name) bytes.push(index.get(ch));
  });
  return Uint8Array.from(bytes);
}

function alphabetUnpack(bytes) {
  if (!bytes.length) return [];
  const count = bytes[0];
  let offset = 1;
  const alphabet = [];
  for (let i = 0; i < count; i += 1) {
    if (offset + 1 >= bytes.length) return [];
    alphabet.push(String.fromCharCode((bytes[offset] << 8) | bytes[offset + 1]));
    offset += 2;
  }
  const names = [];
  let current = "";
  for (; offset < bytes.length; offset += 1) {
    const value = bytes[offset];
    if (value === 255) {
      names.push(current);
      current = "";
      continue;
    }
    current += alphabet[value] || "";
  }
  if (current) names.push(current);
  return parseNames(names.join("\n"));
}

async function deflateRaw(bytes) {
  const stream = new Blob([bytes]).stream().pipeThrough(new CompressionStream("deflate-raw"));
  return new Uint8Array(await new Response(stream).arrayBuffer());
}

async function inflateRaw(bytes) {
  const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
  return new Uint8Array(await new Response(stream).arrayBuffer());
}

async function encodeSharePayload(names) {
  const candidates = ["1" + toBase64Url(namesToBytes(names))];
  const packed = alphabetPack(names);
  if (packed) candidates.push("3" + toBase64Url(packed));
  if (typeof CompressionStream === "function") {
    for (const [kind, bytes] of [["2", namesToBytes(names)], ["4", packed]]) {
      if (!bytes) continue;
      try {
        candidates.push(kind + toBase64Url(await deflateRaw(bytes)));
      } catch {
        // Skip this variant.
      }
    }
  }
  return candidates.reduce((best, token) => (token.length < best.length ? token : best));
}

async function decodeSharePayload(token) {
  if (!token) return [];
  try {
    const kind = token[0];
    const bytes = fromBase64Url(token.slice(1));
    if (kind === "3") return alphabetUnpack(bytes);
    if (kind === "4") return alphabetUnpack(await inflateRaw(bytes));
    const raw = kind === "2" ? await inflateRaw(bytes) : bytes;
    return bytesToNames(raw);
  } catch {
    return [];
  }
}

async function readSharedNames() {
  const { s, x, n } = shareParams();
  if (x) {
    try {
      const res = await fetch(apiUrl(`api/short/${encodeURIComponent(x)}`));
      if (res.ok) {
        const data = await res.json();
        if (data.s) return decodeSharePayload(data.s);
      }
    } catch {
      return [];
    }
    return [];
  }
  if (s) return decodeSharePayload(s);
  return parseNames(n.replace(/[,，]/g, "\n"));
}

function canUseWorkerApi() {
  return !/github\.io$/i.test(location.hostname);
}

async function shareUrlFor(names) {
  const url = pageBase();
  if (!names.length) return url;
  const token = await encodeSharePayload(names);
  if (canUseWorkerApi()) {
    try {
      const res = await fetch(apiUrl("api/short"), {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ s: token }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.id && data.stored === true) {
          url.searchParams.set("x", data.id);
          return url;
        }
        url._shortFail = data.reason || "not stored";
      } else {
        url._shortFail = `http ${res.status}`;
      }
    } catch (err) {
      url._shortFail = String(err);
    }
  }
  url.searchParams.set("s", token);
  return url;
}

async function syncShareUrl(names) {
  const url = await shareUrlFor(names);
  if (url.href !== location.href) history.replaceState(null, "", url);
  return url;
}

function setShareStatus(text) {
  const el = document.getElementById("share-status");
  if (el) el.textContent = text || "";
}

async function copyShareLink() {
  const names = parseNames(document.getElementById("names").value);
  if (!names.length) {
    setShareStatus("請先輸入球員名單。");
    return;
  }
  const url = await syncShareUrl(names);
  try {
    await navigator.clipboard.writeText(url.href);
    if (url.searchParams.has("x")) {
      setShareStatus("已複製短連結，對方打開就會自動查詢呢份名單。");
    } else if (url._shortFail === "missing LINKS kv") {
      setShareStatus("已複製長連結。短連結要喺 Cloudflare Worker 繫結 KV，變數名必須係 LINKS。");
    } else if (url._shortFail === "kv write failed") {
      setShareStatus("已複製長連結。今日短連結寫入額已滿，用返完整 ?s= 連結，功能一樣。");
    } else if (url._shortFail) {
      setShareStatus(`已複製長連結。短連結未生效（${url._shortFail}）。請用 hktt.henrylok.me 打開。`);
    } else {
      setShareStatus("已複製分享連結，對方打開就會自動查詢呢份名單。");
    }
  } catch {
    setShareStatus(url.href);
  }
}

function foldNameChar(ch) {
  return NAME_CHAR_FOLD[ch] || ch;
}

function givenNameChars(name) {
  const chars = Array.from(normalizeName(name)).map(foldNameChar);
  if (chars.length < 2) return [];
  return chars.slice(1);
}

function emptyNameStats() {
  return {
    gender: new Map(),
    givenAge: new Map(),
    lastAgeByGender: { M: new Map(), F: new Map() },
    bandN: new Map(),
    bandNByGender: { M: new Map(), F: new Map() },
  };
}

function mapTotal(map) {
  let n = 0;
  if (!map) return 0;
  for (const value of map.values()) n += Number(value) || 0;
  return n;
}

function readBandMap(raw) {
  const map = new Map();
  for (const [band, n] of Object.entries(raw || {})) map.set(band, Number(n) || 0);
  return map;
}

function readLastAgeGender(raw) {
  const map = new Map();
  for (const [ch, bands] of Object.entries(raw || {})) {
    map.set(foldNameChar(ch), readBandMap(bands));
  }
  return map;
}

function bumpCountMap(map, key) {
  map.set(key, (map.get(key) || 0) + 1);
}

function bumpGenderStat(ch, gender) {
  const row = nameStats.gender.get(ch) || { M: 0, F: 0 };
  row[gender] += 1;
  nameStats.gender.set(ch, row);
}

function bumpLastAgeGender(name, band, gender) {
  if (!band || (gender !== "M" && gender !== "F")) return;
  const last = givenNameChars(name).pop();
  if (!last) return;
  const table = nameStats.lastAgeByGender[gender];
  const row = table.get(last) || new Map();
  bumpCountMap(row, band);
  table.set(last, row);
  bumpCountMap(nameStats.bandNByGender[gender], band);
}

function bumpGivenAge(givenKey, band) {
  if (!givenKey || !band) return;
  const row = nameStats.givenAge.get(givenKey) || new Map();
  bumpCountMap(row, band);
  nameStats.givenAge.set(givenKey, row);
  bumpCountMap(nameStats.bandN, band);
}

function recordNameAge(name, band, gender) {
  bumpGivenAge(givenNameChars(name).join(""), band);
  bumpLastAgeGender(name, band, gender);
}

function applyNameStats(data) {
  nameStats = emptyNameStats();
  if (!data) return;
  for (const [ch, row] of Object.entries(data.gender || {})) {
    nameStats.gender.set(foldNameChar(ch), { M: Number(row.M) || 0, F: Number(row.F) || 0 });
  }
  for (const [given, bands] of Object.entries(data.givenAge || {})) {
    nameStats.givenAge.set(Array.from(given).map(foldNameChar).join(""), readBandMap(bands));
  }
  for (const [band, n] of Object.entries(data.bandN || {})) {
    nameStats.bandN.set(band, Number(n) || 0);
  }
  nameStats.lastAgeByGender = {
    M: readLastAgeGender(data.lastAgeByGender?.M),
    F: readLastAgeGender(data.lastAgeByGender?.F),
  };
  nameStats.bandNByGender = {
    M: readBandMap(data.bandNByGender?.M),
    F: readBandMap(data.bandNByGender?.F),
  };
}

async function loadNameStats() {
  try {
    const res = await fetch(dataUrl("name_stats.json"));
    if (!res.ok) return false;
    const data = await res.json();
    if (!data || typeof data !== "object") return false;
    applyNameStats(data);
    return true;
  } catch {
    return false;
  }
}

function buildNameStats() {
  nameStats = emptyNameStats();
  for (const player of snapshot.players || []) {
    const given = givenNameChars(player.name);
    if (player.gender === "M" || player.gender === "F") {
      given.forEach((ch) => bumpGenderStat(ch, player.gender));
    }
    recordNameAge(player.name, HKTTA_AGE[player.age?.youngestGroup] || "", player.gender);
  }
  for (const [name, recs] of Object.entries(lcsdIndex.players || {})) {
    const item = { query: name, matches: [], lcsd: recs };
    const given = givenNameChars(name);
    const gender = recordedGender(item);
    if (gender) given.forEach((ch) => bumpGenderStat(ch, gender));
    const key = normalizeName(name);
    const onHkttaYouth = (snapshot.players || []).some(
      (p) => normalizeName(p.name) === key && HKTTA_AGE[p.age?.youngestGroup]
    );
    if (onHkttaYouth) continue;
    const age = lcsdAgeFromItem(item);
    if (age.doubles) continue;
    recordNameAge(name, age.band || "", gender);
  }
}

function estimateGenderFromName(name) {
  const given = givenNameChars(name);
  if (!given.length) return "";
  let male = 0;
  let female = 0;
  given.forEach((ch, i) => {
    const weight = i === given.length - 1 ? 2 : 1;
    const row = nameStats.gender.get(ch);
    if (!row) return;
    male += weight * row.M;
    female += weight * row.F;
  });
  const total = male + female;
  if (total >= 1) {
    if (male !== female) return male > female ? "M" : "F";
  }
  for (let i = given.length - 1; i >= 0; i -= 1) {
    const ch = given[i];
    const isMale = MALE_CHARS.has(ch);
    const isFemale = FEMALE_CHARS.has(ch);
    if (isMale && !isFemale) return "M";
    if (isFemale && !isMale) return "F";
  }
  return "";
}

function filledField(player, key) {
  return Boolean(String(player?.[key] || "").trim());
}

function affiliationPrior(item) {
  const player = item.matches?.[0];
  if (!player) return "none";
  const school = filledField(player, "school");
  const club = filledField(player, "club");
  const coach = filledField(player, "coach");
  if (school && !club) return "youth";
  if ((club || coach) && !school) return "adult";
  return "none";
}

function badgeAgePrior(item) {
  const records = item.badges || [];
  if (!records.length) return "none";
  const best = bestBadge(records);
  if (best && badgeRank(badgeDisplayName(best)) >= badgeRank("金章")) return "older";
  return "none";
}

function hkttaAdultFloor(item) {
  if (!item.matches?.length) return 0;
  if (item.matches.some((p) => HKTTA_AGE[p.age?.youngestGroup])) return 0;
  return ADULT_AGE_FLOOR;
}

function ageSpanYears(min, max) {
  if (max === OPEN) return 80 - min;
  return max - min;
}

function formatAgeRange(min, max) {
  const same = AGE_BANDS.find((b) => b.min === min && b.max === max);
  if (same) return same.label;
  if (max === OPEN) return `${min}歲或以上`;
  if (min <= 0) return `${max}歲或以下`;
  if (min === max) return `約${min}歲`;
  return `${min}–${max}歲`;
}

function makeAgeGuess(min, max) {
  const ids = AGE_BANDS.filter((b) => b.max >= min && b.min <= max).map((b) => b.id);
  const filterIds = max === OPEN
    ? AGE_BANDS.filter((b) => min >= b.min && min <= b.max).map((b) => b.id)
    : ids;
  return {
    estimated: true,
    min,
    max,
    ids: filterIds,
    label: formatAgeRange(min, max),
  };
}

function adultFloorGuess() {
  return makeAgeGuess(ADULT_AGE_FLOOR, OPEN);
}

function reweightedNameScores(rawMap, popMap) {
  const scores = Object.fromEntries(AGE_BANDS.map((b) => [b.id, 0]));
  const pop = popMap || nameStats.bandN;
  let rawN = 0;
  for (const [band, count] of rawMap) {
    rawN += count;
    const size = pop.get(band) || 0;
    scores[band] = size > 0 ? count / size : 0;
  }
  return { scores, rawN };
}

function applyAgePriors(scores, item) {
  const next = { ...scores };
  const aff = affiliationPrior(item);
  if (aff === "youth") {
    for (const band of AGE_BANDS) if (band.min >= ADULT_AGE_FLOOR) next[band.id] *= 0.25;
  } else if (aff === "adult") {
    for (const band of AGE_BANDS) if (band.max < ADULT_AGE_FLOOR) next[band.id] *= 0.25;
  }
  if (badgeAgePrior(item) === "older") {
    for (const band of AGE_BANDS) if (band.max <= 13) next[band.id] *= 0.45;
  }
  const floor = hkttaAdultFloor(item);
  if (floor) {
    for (const band of AGE_BANDS) if (band.max < floor) next[band.id] = 0;
  }
  return next;
}

function scoreTotal(scores) {
  return AGE_ASC.reduce((sum, band) => sum + (scores[band.id] || 0), 0);
}

function isBimodalAge(scores, total) {
  if (total <= 0) return false;
  let youth = 0;
  let older = 0;
  for (const band of AGE_ASC) {
    const mass = scores[band.id] || 0;
    if (band.max < ADULT_AGE_FLOOR) youth += mass;
    else if (band.min >= 35) older += mass;
  }
  return youth / total >= AGE_BIMODAL_SHARE && older / total >= AGE_BIMODAL_SHARE;
}

function clipAgeGuess(min, max, floor) {
  const lo = floor ? Math.max(min, floor) : min;
  const hi = max;
  if (lo > (hi === OPEN ? 200 : hi)) return floor ? adultFloorGuess() : null;
  return makeAgeGuess(lo, hi);
}

function posteriorAgeGuess(scores, floor) {
  const total = scoreTotal(scores);
  if (total <= 0) return floor ? adultFloorGuess() : null;
  if (isBimodalAge(scores, total)) return floor ? adultFloorGuess() : null;

  let bestIdx = 0;
  AGE_ASC.forEach((band, idx) => {
    if ((scores[band.id] || 0) > (scores[AGE_ASC[bestIdx].id] || 0)) bestIdx = idx;
  });
  const best = AGE_ASC[bestIdx];
  const share = (scores[best.id] || 0) / total;
  if (share >= AGE_MODE_SHARE) {
    const neighbors = [AGE_ASC[bestIdx - 1], best, AGE_ASC[bestIdx + 1]].filter(Boolean);
    const mixYouth = neighbors.some((band) => band.max < ADULT_AGE_FLOOR && (scores[band.id] || 0) > 0);
    const mixOlder = neighbors.some((band) => band.min >= 35 && (scores[band.id] || 0) > 0);
    if (!(mixYouth && mixOlder)) return clipAgeGuess(best.min, best.max, floor);
  }

  const cover = coveringAgeRange(scores);
  if (cover && cover.span <= AGE_MAX_SPAN) return clipAgeGuess(cover.min, cover.max, floor);
  return floor ? adultFloorGuess() : null;
}

function estimateAge(item) {
  const floor = hkttaAdultFloor(item);
  const gender = inferGender(item).gender;
  if (gender !== "M" && gender !== "F") return floor ? adultFloorGuess() : null;
  const last = givenNameChars(item.query).pop();
  if (!last) return floor ? adultFloorGuess() : null;
  const rawMap = nameStats.lastAgeByGender[gender]?.get(last);
  if (!rawMap || mapTotal(rawMap) < AGE_LAST_MIN_SAMPLES) return floor ? adultFloorGuess() : null;
  const counted = reweightedNameScores(rawMap, nameStats.bandNByGender[gender]);
  const scores = applyAgePriors(counted.scores, item);
  const guessed = posteriorAgeGuess(scores, floor);
  if (guessed) return guessed;
  return floor ? adultFloorGuess() : null;
}

function coveringAgeRange(scores) {
  const total = AGE_ASC.reduce((sum, band) => sum + (scores[band.id] || 0), 0);
  if (total <= 0) return null;
  let best = null;
  for (let i = 0; i < AGE_ASC.length; i += 1) {
    let mass = 0;
    for (let j = i; j < AGE_ASC.length; j += 1) {
      mass += scores[AGE_ASC[j].id] || 0;
      if (mass / total < AGE_COVER_MASS) continue;
      const min = AGE_ASC[i].min;
      const max = AGE_ASC[j].max;
      const span = ageSpanYears(min, max);
      if (!best || span < best.span) best = { min, max, span };
      break;
    }
  }
  return best;
}

function overall(player) {
  return player.rankings.ALL || null;
}

function playerPoints(player) {
  return player.points ?? overall(player)?.points ?? 0;
}

function buildScoredRanks() {
  for (const gender of ["M", "F"]) {
    const list = snapshot.players.filter((p) => p.gender === gender && playerPoints(p) >= 1);
    list.sort((a, b) => (overall(a)?.rank || 9e9) - (overall(b)?.rank || 9e9));
    const total = list.length;
    list.forEach((player, idx) => {
      player.scoredRank = idx + 1;
      player.scoredTotal = total;
    });
  }
}

function priorAll(player) {
  return snapshot.prior?.all?.[`${player.gender}|${player.name}|${player.club || ""}|${player.school || ""}`] || null;
}

function rankMoveClass(now, prev) {
  if (typeof now !== "number" || typeof prev !== "number") return "";
  const diff = prev - now;
  if (diff > 0) return "delta-up";
  if (diff < 0) return "delta-down";
  return "delta-same";
}

function rankDeltaHtml(now, prev) {
  if (typeof now !== "number" || typeof prev !== "number") return "";
  const diff = prev - now;
  const cls = rankMoveClass(now, prev);
  const label = diff > 0 ? `↑${diff}` : diff < 0 ? `↓${Math.abs(diff)}` : "持平";
  return ` <span class="${cls}">${label}</span><span class="muted">（上期第 ${prev}）</span>`;
}

function pointsDeltaHtml(player) {
  const nowPts = player.points ?? overall(player)?.points;
  const prior = priorAll(player);
  if (!prior || typeof prior.points !== "number" || typeof nowPts !== "number") return "";
  const diff = nowPts - prior.points;
  const cls = diff > 0 ? "delta-up" : diff < 0 ? "delta-down" : "delta-same";
  const label = diff > 0 ? `+${diff}` : diff < 0 ? String(diff) : "持平";
  return ` <span class="${cls}">${label}</span><span class="muted">（上期 ${prior.points}）</span>`;
}

function formatPointsCell(player) {
  const pts = player.points ?? overall(player)?.points;
  return `<b>${pts == null ? "—" : pts}${pointsDeltaHtml(player)}</b>`;
}

function formatRankCell(player) {
  const all = overall(player);
  if (!all) return "<b>今期總榜未見</b>";
  const label = player.gender === "F" ? "女子" : "男子";
  const points = playerPoints(player);
  let note = "";
  if (points < 1) {
    note = `<span class="rank-note">0分，不計入有積分排名</span>`;
  } else if (player.scoredRank && player.scoredTotal) {
    const pct = Math.max(0, Math.round((1 - player.scoredRank / player.scoredTotal) * 1000) / 10);
    note = `<span class="rank-note">有積分第 ${player.scoredRank} / ${player.scoredTotal}（約高於 ${pct}%）</span>`;
  }
  return `<b>${label}官方第 ${all.rank}${rankDeltaHtml(all.rank, all.prev)}</b>${note}`;
}

function levelText(player) {
  const all = overall(player);
  const points = player.points ?? all?.points;
  if (points == null) return "有年齡榜紀錄，但積分未讀到。";
  if (points >= 800) return "全港頂尖註冊球員，公開賽常規種子前列。";
  if (points >= 400) return "高水平註冊球員，接近地區頂尖／公開賽常規種子區。";
  if (points >= 220) return "公開賽有穩定競爭力，屬地區前列。";
  if (points >= 120) return "有穩定乒總計分賽紀錄，屬註冊球員中上游。";
  if (points >= 70) return "持續參加計分賽，屬註冊球員中游。";
  if (points >= 40) return "已有公開計分賽積分，屬有系統參賽嘅註冊球員。";
  if (points >= 20) return "積分開始累積，仍屬初段上榜。";
  if (points >= 10) return "已上榜，但積分仍低，多數只打過少量計分賽。";
  return "積分極低或幾乎只得上榜分，程度要以實際對賽同地區賽補充判斷。";
}

function hkttaDivision(player) {
  const rank = overall(player)?.rank;
  if (!rank) return null;
  if (player.gender === "F") {
    if (rank <= 60) return "hktta-a";
    if (rank <= 180) return "hktta-b";
    if (rank <= 300) return "hktta-c";
    return "hktta-d";
  }
  if (rank <= 120) return "hktta-a";
  if (rank <= 360) return "hktta-b";
  if (rank <= 600) return "hktta-c";
  if (rank <= 840) return "hktta-d";
  return "hktta-e";
}

function divisionLabel(id) {
  return BUCKETS.find((b) => b.id === id)?.label || "";
}

function indexPlayers() {
  playerByName = new Map();
  for (const player of snapshot.players || []) {
    const key = player._nk || (player._nk = normalizeName(player.name));
    const list = playerByName.get(key);
    if (list) list.push(player);
    else playerByName.set(key, [player]);
  }
}

function findMatches(query) {
  return playerByName.get(normalizeName(query)) || [];
}

function findPossible(query) {
  const key = normalizeName(query);
  if (key.length < 2) return [];
  const hits = [];
  for (const player of snapshot.players || []) {
    const name = player._nk || (player._nk = normalizeName(player.name));
    if (name === key || !name.includes(key)) continue;
    hits.push(player);
    if (hits.length >= 8) break;
  }
  return hits;
}

function findLcsd(query) {
  const key = normalizeName(query);
  return lcsdIndex.players[key] || [];
}

function findBadges(query) {
  const key = normalizeName(query);
  return badgeIndex.players[key] || [];
}

function decodeHkttaPast(raw, currentPeriod) {
  if (!Array.isArray(raw)) return [];
  const period = currentPeriod || snapshot?.period || "";
  const rows = [];
  for (const item of raw) {
    if (item && !Array.isArray(item) && item.period) {
      if (item.period === period) continue;
      rows.push(item);
      continue;
    }
    if (!Array.isArray(item) || item.length < 3) continue;
    if (!item[0] || item[0] === period) continue;
    rows.push({
      period: item[0],
      gender: item[1] || "",
      group: item[2] || "ALL",
      rank: item[3] ?? null,
      points: item[4] ?? null,
    });
  }
  rows.sort((a, b) => String(b.period).localeCompare(String(a.period)));
  return rows;
}

function findHkttaPast(query) {
  const key = normalizeName(query);
  return decodeHkttaPast(hkttaHistory.players?.[key] || []);
}

function findComp(query) {
  const key = normalizeName(query);
  return compIndex.players?.[key] || [];
}

const PAST_GROUP = {
  ALL: "總榜",
  JR: "青少年",
  U9: "U9",
  U11: "U11",
  U12: "U12",
  U13: "U13",
  U15: "U15",
  U17: "U17",
  U18: "U18",
  U19: "U19",
  U21: "U21",
};

function pastHeadlineRows(rows) {
  const byKey = new Map();
  for (const row of rows) {
    const key = `${row.period}|${row.gender || ""}`;
    const current = byKey.get(key);
    const preferAll = row.group === "ALL";
    if (!current) {
      byKey.set(key, row);
      continue;
    }
    if (preferAll && current.group !== "ALL") byKey.set(key, row);
  }
  return [...byKey.values()].sort((a, b) => String(b.period).localeCompare(String(a.period)));
}

const PAST_RECENT_PERIODS = 5;
const LCSD_RECENT_YEARS = 3;

function pastBestRow(headline) {
  let best = null;
  for (const row of headline) {
    if (typeof row.rank !== "number") continue;
    if (!best || row.rank < best.rank) best = row;
  }
  return best;
}

function pastPrevRow(headline, row) {
  const idx = headline.indexOf(row);
  if (idx < 0) return null;
  return headline.slice(idx + 1).find((item) => !row.gender || !item.gender || item.gender === row.gender) || null;
}

function pastPeriodDeltaHtml(row, prev) {
  if (!prev) return "";
  const bits = [];
  if (typeof row.points === "number" && typeof prev.points === "number" && row.points !== prev.points) {
    const diff = row.points - prev.points;
    bits.push(diff > 0
      ? `<span class="delta-up">↑ ${diff}分</span>`
      : `<span class="delta-down">↓ ${Math.abs(diff)}分</span>`);
  }
  if (typeof row.rank === "number" && typeof prev.rank === "number" && row.rank !== prev.rank) {
    const diff = prev.rank - row.rank;
    bits.push(diff > 0
      ? `<span class="delta-up">↑ ${diff}名</span>`
      : `<span class="delta-down">↓ ${Math.abs(diff)}名</span>`);
  }
  return bits.length ? ` <span class="past-delta">(${bits.join(" · ")})</span>` : "";
}

function pastRowHtml(headline, row) {
  const prev = pastPrevRow(headline, row);
  const bits = [
    row.period,
    row.gender === "F" ? "女子" : row.gender === "M" ? "男子" : "",
    PAST_GROUP[row.group] || row.group,
    row.rank != null ? `第${row.rank}` : "",
    row.points != null ? `${row.points}分` : "",
  ].filter(Boolean);
  return `<li>${escapeHtml(bits.join(" · "))}${pastPeriodDeltaHtml(row, prev)}</li>`;
}

function renderHkttaPast(rows) {
  if (!rows.length) return "";
  const headline = pastHeadlineRows(rows);
  const best = pastBestRow(headline);
  const visible = headline.slice(0, PAST_RECENT_PERIODS);
  const older = headline.slice(PAST_RECENT_PERIODS);
  const periods = headline.map((row) => row.period).filter(Boolean);
  const span = periods.length > 1 ? `${periods[periods.length - 1]} 至 ${periods[0]}` : (periods[0] || "");
  const bestText = best ? ` · 總榜最好第${best.rank}` : "";
  const title = `乒總過往 ${span}（${headline.length} 期${bestText}）`.replace(/\s+/g, " ").trim();
  const olderHtml = older.length
    ? `<details class="lcsd-more"><summary>較早期數（${older.length} 期）</summary><ul>${older.map((row) => pastRowHtml(headline, row)).join("")}</ul></details>`
    : "";
  return `<div class="lcsd-box"><span>${escapeHtml(title)}</span><ul>${visible.map((row) => pastRowHtml(headline, row)).join("")}</ul>${olderHtml}</div>`;
}

function lcsdGenderFromGroup(rec) {
  const code = String(rec.group || "").toUpperCase();
  if (!code) return "";
  if (code[1] === "X" || code === "DN") return "";
  if (schemeForRecord(rec) === "wts" && code === "MF") return "";
  if (code.startsWith("M")) return "M";
  if (code.startsWith("F")) return "F";
  return "";
}

function recordedGender(item) {
  if (item.matches[0]?.gender) return item.matches[0].gender;
  const genders = new Set((item.lcsd || []).map(lcsdGenderFromGroup).filter(Boolean));
  if (genders.size === 1) return [...genders][0];
  const past = new Set((item.hkttaPast || []).map((row) => row.gender).filter((g) => g === "M" || g === "F"));
  if (past.size === 1) return [...past][0];
  const comp = new Set((item.comp || []).map((row) => row.gender).filter((g) => g === "M" || g === "F"));
  if (comp.size === 1) return [...comp][0];
  return "";
}

function inferGender(item) {
  const recorded = recordedGender(item);
  if (recorded) return { gender: recorded, estimated: false };
  if (!guessGenderEnabled()) return { gender: "", estimated: false };
  const guessed = estimateGenderFromName(item.query);
  return { gender: guessed, estimated: Boolean(guessed) };
}

function classify(item) {
  const ranked = item.matches.filter((p) => overall(p)?.rank);
  if (ranked.length) {
    ranked.sort((a, b) => (overall(a).rank || 9e9) - (overall(b).rank || 9e9));
    return hkttaDivision(ranked[0]);
  }
  if ((item.hkttaPast || []).length) return "hktta-past";
  if ((item.lcsd || []).length) return "lcsd-only";
  if ((item.comp || []).length) return "comp-only";
  if ((item.badges || []).length) return "badge-only";
  return "none";
}

function ageRank(id) {
  const idx = AGE_BANDS.findIndex((b) => b.id === id);
  return idx < 0 ? 99 : idx;
}

function recYear(rec) {
  const year = Number.parseInt(rec.year, 10);
  return Number.isFinite(year) ? year : 0;
}

function periodYear(period) {
  const match = String(period || "").match(/(20\d{2}|200[4-9])/);
  return match ? Number(match[1]) : 0;
}

function currentYear() {
  return new Date().getFullYear();
}

function indexLcsdDocCodes() {
  lcsdDocCodes = new Map();
  for (const recs of Object.values(lcsdIndex.players || {})) {
    for (const rec of recs) {
      const url = rec.url || `${rec.district}|${rec.year}`;
      if (!url) continue;
      const code = String(rec.group || "").toUpperCase();
      if (!code) continue;
      if (!lcsdDocCodes.has(url)) lcsdDocCodes.set(url, new Set());
      lcsdDocCodes.get(url).add(code);
    }
  }
}

function schemeFromCodes(codes) {
  const list = [...(codes || [])];
  if (list.some((c) => /^[MF](Y[1-5]|S[1-3]|DS|DA|DY)$/.test(c))) return "wts";
  const hasDoublesLadder = codes?.has("ML") || codes?.has("FL") || codes?.has("MM") || codes?.has("FM");
  const hasK = codes?.has("MK") || codes?.has("FK");
  if (hasK && !hasDoublesLadder) return "eleven";
  if (codes?.has("MAA") || codes?.has("FAA")) return "maa";
  return "classic";
}

function schemeForRecord(rec) {
  const url = rec.url || `${rec.district}|${rec.year}`;
  return schemeFromCodes(lcsdDocCodes.get(url));
}

function bandFromEstimatedAge(nowMin, nowMax) {
  const top = nowMax === OPEN ? nowMin : nowMax;
  const exact = AGE_BANDS.find((b) => nowMin >= b.min && top <= b.max);
  return exact?.id || "";
}

function isDoublesGroup(code, doublesFlag) {
  if (doublesFlag) return true;
  return /^[MF]([KLM]|D[SAYBC])$/.test(String(code || "").toUpperCase());
}

function fineBandContaining(min, max) {
  if (!Number.isFinite(min)) return null;
  const top = max === OPEN || max == null ? min : max;
  return AGE_BANDS.find((b) => min >= b.min && top <= b.max) || null;
}

function storedAgeInfo(rec) {
  const min = Number(rec.ageMin);
  if (!Number.isFinite(min)) return null;
  const maxRaw = rec.ageMax;
  const max = maxRaw == null || maxRaw === "" ? OPEN : Number(maxRaw);
  return {
    min,
    max: Number.isFinite(max) ? max : OPEN,
    doubles: Boolean(rec.doubles),
    code: String(rec.group || "").toUpperCase(),
  };
}

function ageMapGroups(rec) {
  const maps = lcsdAgeMaps.maps || {};
  const byUrl = rec.url && maps[rec.url]?.groups;
  if (byUrl) return byUrl;
  return maps[`${rec.district || ""}|${rec.year || ""}`]?.groups || null;
}

function mappedFromAgeMap(rec) {
  const groups = ageMapGroups(rec);
  if (!groups) return null;
  const code = String(rec.group || "").toUpperCase();
  const info = groups[code] || groups[code.replace(/\d+$/, "")];
  if (!info || !Number.isFinite(Number(info.ageMin))) return null;
  const maxRaw = info.ageMax;
  return {
    code,
    min: Number(info.ageMin),
    max: maxRaw == null || maxRaw === "" ? OPEN : Number(maxRaw),
    doubles: Boolean(info.doubles),
  };
}

function resolveLcsdGroup(raw, scheme) {
  const code = String(raw || "").toUpperCase();
  if (!code) return null;
  const table = LCSD_SCHEMES[scheme] || LCSD_SCHEMES.classic;
  if (table[code]) return { code, ...table[code] };
  const base = code.replace(/\d+$/, "");
  if (base !== code && table[base]) return { code: base, ...table[base] };
  return null;
}

function overlappingFineIds(min, max) {
  if (!Number.isFinite(min)) return [];
  const top = max === OPEN || max == null ? 200 : max;
  return AGE_BANDS.filter((b) => b.max >= min && b.min <= top).map((b) => b.id);
}

function ageRowSpan(row) {
  const top = row.nowMax === OPEN ? row.nowMin + 40 : row.nowMax;
  return top - row.nowMin;
}

function intersectAgeBounds(a, b) {
  if (!b) return a;
  if (!a) return { nowMin: b.nowMin, nowMax: b.nowMax };
  const nowMin = Math.max(a.nowMin, b.nowMin);
  const capA = a.nowMax === OPEN || a.nowMax == null ? Infinity : a.nowMax;
  const capB = b.nowMax === OPEN || b.nowMax == null ? Infinity : b.nowMax;
  const cap = Math.min(capA, capB);
  if (nowMin > cap) return null;
  return { nowMin, nowMax: cap === Infinity ? OPEN : cap };
}

function ageCiteRank(row) {
  if (row.source === "u-ladder") return 0;
  if (uGroupRange(row.code) || /^U\d+$/.test(String(row.code || ""))) {
    if (row.source === "hktta") return 1;
    if (row.source === "hktta-past") return 2;
    if (row.source === "comp") return 3;
  }
  if (row.source === "lcsd") return 4;
  if (row.code === "不在U21") return 5;
  if (row.source === "school") return 6;
  return 9;
}

function greedyIntersectAge(rows, hard = []) {
  const used = [];
  let acc = null;
  for (const row of hard) {
    const next = intersectAgeBounds(acc, row);
    if (!next) {
      if (!acc) {
        acc = { nowMin: row.nowMin, nowMax: row.nowMax };
        used.push(row);
      }
      continue;
    }
    acc = next;
    used.push(row);
  }
  const rest = [...rows].sort((a, b) => ageRowSpan(a) - ageRowSpan(b) || (b.year || 0) - (a.year || 0));
  for (const row of rest) {
    const next = intersectAgeBounds(acc, row);
    if (!next) continue;
    acc = next;
    used.push(row);
  }
  if (!acc) return null;
  const cite = [...used].sort((a, b) => ageCiteRank(a) - ageCiteRank(b) || ageRowSpan(a) - ageRowSpan(b) || (b.year || 0) - (a.year || 0))[0];
  return {
    ...cite,
    nowMin: acc.nowMin,
    nowMax: acc.nowMax,
    band: bandFromEstimatedAge(acc.nowMin, acc.nowMax),
  };
}

function mergeAgeRows(rows) {
  return greedyIntersectAge(rows);
}

function uGroupRange(group) {
  return HKTTA_AGE_RANGE[String(group || "").toUpperCase()] || null;
}

function parseUnderGroup(text) {
  const raw = String(text || "");
  const match = raw.match(/U-?\s*(9|11|12|13|15|17|18|19|21)\b/i)
    || raw.match(/UNDER\s*(9|11|12|13|15|17|18|19|21)\b/i)
    || raw.match(/\b(9|11|12|13|15|17|18|19|21)\s*歲/);
  if (match) return `U${match[1]}`;
  const direct = String(text || "").toUpperCase().trim();
  return uGroupRange(direct) ? direct : "";
}

function isCompDoubles(rec) {
  return /雙打|混雙|Double/i.test(`${rec?.group || ""} ${rec?.event || ""}`);
}

function publishedRankCaps(year) {
  const y = Number(year);
  if (y >= 2023) return [9, 11, 13, 15, 17, 19, 21];
  if (y === 2022) return [9, 13, 15, 19, 21];
  if (y === 2021) return [15, 21];
  return [];
}

function uCapNumber(group) {
  const parsed = parseUnderGroup(group);
  const match = String(parsed || group || "").toUpperCase().match(/^U(\d+)$/);
  return match ? Number(match[1]) : null;
}

function shiftAgeRow(min, max, year, code, source, period) {
  if (!year || !Number.isFinite(min)) return null;
  const delta = Math.max(0, currentYear() - year);
  const nowMin = min ? min + delta : 0;
  const nowMax = max === OPEN ? OPEN : max + delta;
  return {
    band: bandFromEstimatedAge(nowMin, nowMax),
    code,
    year,
    delta,
    doubles: false,
    nowMin,
    nowMax,
    source,
    period: period || "",
  };
}

function hkttaEventCapRow(group, year, source, period) {
  const n = uCapNumber(group);
  if (!n) return null;
  return shiftAgeRow(0, n, year, `U${n}`, source || "comp", period);
}

function hkttaRankingAgeRow(group, year, source, period) {
  const n = uCapNumber(group);
  if (!n) return null;
  const published = publishedRankCaps(year);
  const younger = Math.max(0, ...published.filter((cap) => cap < n));
  const min = younger ? younger + 1 : 0;
  return shiftAgeRow(min, n, year, `U${n}`, source || "hktta-past", period);
}

function hkttaAgedOutRow(year, source, period) {
  if (!year) return null;
  const delta = Math.max(0, currentYear() - year);
  const nowMin = HKTTA_AGED_OUT_MIN + delta;
  return {
    band: "",
    code: "不在U21",
    year,
    delta,
    doubles: false,
    nowMin,
    nowMax: OPEN,
    source,
    period: period || "",
  };
}

function hkttaAgeRow(item) {
  const player = (item.matches || []).find((p) => p.age?.youngestGroup || overall(p));
  if (!player) return null;
  const fromU = hkttaRankingAgeRow(player.age?.youngestGroup, currentYear(), "hktta");
  if (fromU) return fromU;
  if (!overall(player)) return null;
  return hkttaAgedOutRow(currentYear(), "hktta");
}

function periodHasUGroup(item, period) {
  return (item.hkttaPast || []).some((row) => (
    row.period === period && uGroupRange(row.group)
  ));
}

function noteYoungestU(map, year, group, via) {
  const n = uCapNumber(group);
  const y = Number(year);
  if (!y || !n) return;
  const cur = map.get(y);
  if (!cur || n < cur.n) map.set(y, { n, group: `U${n}`, via });
}

function youngestUByYear(item) {
  // Per calendar year keep the youngest U-band only (ignore playing up in doubles).
  const map = new Map();
  for (const rec of item.comp || []) {
    if (isCompDoubles(rec)) continue;
    const group = parseUnderGroup(rec.group) || parseUnderGroup(rec.event);
    noteYoungestU(map, recYear(rec) || periodYear(rec.event), group, "comp");
  }
  for (const row of item.hkttaPast || []) {
    noteYoungestU(map, periodYear(row.period), row.group, "rank");
  }
  const current = (item.matches || []).find((p) => p.age?.youngestGroup);
  if (current?.age?.youngestGroup) {
    noteYoungestU(map, currentYear(), current.age.youngestGroup, "rank");
  }
  return map;
}

function uLadderFloorRows(item) {
  const map = youngestUByYear(item);
  const years = [...map.keys()].sort((a, b) => a - b);
  const rows = [];
  for (let i = 0; i < years.length - 1; i += 1) {
    const y = years[i];
    const nxt = years[i + 1];
    if (nxt !== y + 1) continue;
    const n = map.get(y).n;
    const m = map.get(nxt).n;
    if (m <= n) continue;
    rows.push(shiftAgeRow(n + 1, OPEN, nxt, `U${n}→U${m}`, "u-ladder"));
  }
  return rows.filter(Boolean);
}

function hkttaPastYoungestAgeRows(item) {
  const byYear = new Map();
  for (const row of item.hkttaPast || []) {
    const year = periodYear(row.period);
    const n = uCapNumber(row.group);
    if (!year || !n) continue;
    const cur = byYear.get(year);
    if (!cur || n < cur.n) byYear.set(year, { n, group: `U${n}`, period: row.period });
  }
  return [...byYear.entries()]
    .map(([year, info]) => hkttaRankingAgeRow(info.group, year, "hktta-past", info.period))
    .filter(Boolean);
}

function hkttaPastAgedOutRow(row, item) {
  const group = String(row.group || "").toUpperCase();
  if (group && group !== "ALL") return null;
  if (periodHasUGroup(item, row.period)) return null;
  return hkttaAgedOutRow(periodYear(row.period), "hktta-past", row.period);
}

function compAgeRows(item) {
  const rows = [];
  for (const rec of item.comp || []) {
    if (isCompDoubles(rec)) continue;
    const group = parseUnderGroup(rec.group) || parseUnderGroup(rec.event);
    const year = recYear(rec) || periodYear(rec.event);
    const row = hkttaEventCapRow(group, year, "comp");
    if (row) rows.push(row);
  }
  return rows;
}

function mapLcsdRecord(rec) {
  const mapped = storedAgeInfo(rec) || mappedFromAgeMap(rec) || resolveLcsdGroup(rec.group, schemeForRecord(rec));
  if (!mapped) return null;
  const year = recYear(rec);
  const delta = year ? Math.max(0, currentYear() - year) : 0;
  const nowMin = mapped.min + delta;
  const nowMax = mapped.max === OPEN ? OPEN : mapped.max + delta;
  const band = bandFromEstimatedAge(nowMin, nowMax);
  if (!Number.isFinite(nowMin)) return null;
  return {
    band,
    code: mapped.code,
    year,
    delta,
    doubles: isDoublesGroup(mapped.code, mapped.doubles),
    nowMin,
    nowMax,
    source: "lcsd",
  };
}

function lcsdAgeRows(item) {
  const records = Array.isArray(item.lcsd) ? item.lcsd : [];
  const mapped = records.map(mapLcsdRecord).filter(Boolean);
  const singles = mapped.filter((row) => !row.doubles);
  return singles.length ? singles : mapped.filter((row) => row.doubles);
}

function lcsdAgeFromItem(item) {
  return mergeAgeRows(lcsdAgeRows(item)) || {
    band: "",
    code: "",
    year: 0,
    delta: 0,
    doubles: false,
  };
}

function evidenceAge(item) {
  const hard = [];
  const current = hkttaAgeRow(item);
  if (current) hard.push(current);
  const soft = [
    ...hkttaPastYoungestAgeRows(item),
    ...(item.hkttaPast || []).map((row) => hkttaPastAgedOutRow(row, item)).filter(Boolean),
    ...uLadderFloorRows(item),
    ...compAgeRows(item),
    ...lcsdAgeRows(item),
  ];
  return greedyIntersectAge(soft, hard);
}

function isRecordedAge(row) {
  if (!row || !Number.isFinite(row.nowMin)) return false;
  if (row.source === "floor" || row.source === "badge" || row.source === "school" || !row.code) return false;
  if (row.nowMax !== OPEN && Number.isFinite(row.nowMax)) return true;
  return row.source === "hktta" || row.source === "hktta-past" || row.source === "comp" || row.source === "u-ladder";
}

function recordedAgeBand(item) {
  const evidence = evidenceAge(item);
  if (isRecordedAge(evidence)) {
    const fine = fineBandContaining(evidence.nowMin, evidence.nowMax);
    return { id: fine?.id || evidence.band || "", estimated: false, lcsd: evidence };
  }
  return { id: "", estimated: false, lcsd: evidence };
}

function clipGuessedAge(guessed, evidence) {
  if (!guessed || !evidence || !Number.isFinite(evidence.nowMin)) return guessed;
  const min = Math.max(guessed.min, evidence.nowMin);
  const cap = evidence.nowMax === OPEN || evidence.nowMax == null ? guessed.max : Math.min(guessed.max === OPEN ? evidence.nowMax : guessed.max, evidence.nowMax);
  if (min > (cap === OPEN ? 200 : cap)) return makeAgeGuess(evidence.nowMin, evidence.nowMax);
  return makeAgeGuess(min, cap);
}

function resolvedAge(item) {
  const recorded = recordedAgeBand(item);
  const lcsd = recorded.lcsd;
  if (isRecordedAge(lcsd) || recorded.id) {
    const min = Number.isFinite(lcsd?.nowMin) ? lcsd.nowMin : AGE_BANDS.find((b) => b.id === recorded.id)?.min;
    const max = lcsd && "nowMax" in lcsd ? lcsd.nowMax : AGE_BANDS.find((b) => b.id === recorded.id)?.max;
    const fine = max === OPEN ? null : fineBandContaining(min, max);
    const ids = overlappingFineIds(min, max);
    return {
      estimated: false,
      id: fine?.id || recorded.id,
      ids: ids.length ? ids : recorded.id ? [recorded.id] : [],
      min,
      max,
      label: Number.isFinite(min) ? formatAgeRange(min, max) : recorded.id,
      lcsd,
    };
  }
  if (!guessGenderEnabled()) return null;
  const guessed = clipGuessedAge(estimateAge(item), lcsd);
  if (!guessed) return null;
  return { ...guessed, lcsd };
}

function ageBandIds(item) {
  const ids = resolvedAge(item)?.ids || [];
  return ids.length ? ids : ["none"];
}

function ageBadge(item) {
  const resolved = resolvedAge(item);
  if (!resolved?.label) return "";
  if (resolved.estimated) {
    return `<span class="badge warn">估計${escapeHtml(resolved.label)}</span>`;
  }
  const row = resolved.lcsd;
  if (row?.source === "lcsd" && row.code) {
    const bits = [row.code];
    if (row.period) bits.push(String(row.period));
    else if (row.year) bits.push(String(row.year));
    if (row.doubles) bits.push("雙打");
    if (row.delta) bits.push(`+${row.delta}年`);
    return `<span class="badge ok">${escapeHtml(`${resolved.label}（${bits.join(" · ")}）`)}</span>`;
  }
  return `<span class="badge ok">${escapeHtml(resolved.label)}</span>`;
}

function searchLinks(name) {
  const q = encodeURIComponent(name);
  return [
    { label: "乒總球員搜尋", kind: "hktta" },
    {
      label: "恒生章別考試",
      href: "https://hstta.hktta.org.hk/training_detail.php?id=10",
    },
    {
      label: "Google：康文署分齡",
      href: `https://www.google.com/search?q=${q}+site%3Alcsd.gov.hk+乒乓球+分齡`,
    },
    {
      label: "Google：乒總",
      href: `https://www.google.com/search?q=${q}+site%3Ahktta.org.hk+乒乓球`,
    },
    {
      label: "YouTube 搜尋片段",
      href: `https://www.youtube.com/results?search_query=${encodeURIComponent(`${name} 乒乓球`)}`,
    },
    {
      label: "乒總 YouTube",
      href: `https://www.youtube.com/@hktta/search?query=${q}`,
    },
  ];
}

let matchVideos = {};

function formatVideoClock(seconds) {
  const total = Number(seconds);
  if (!Number.isFinite(total) || total < 0) return "";
  const hours = Math.floor(total / 3600);
  const mins = Math.floor((total % 3600) / 60);
  const secs = total % 60;
  const pad = (n) => String(n).padStart(2, "0");
  return hours ? `${hours}:${pad(mins)}:${pad(secs)}` : `${pad(mins)}:${pad(secs)}`;
}

async function loadMatchVideos() {
  try {
    const res = await fetch(`${dataUrl("match_videos.json")}?v=20261206a`);
    if (!res.ok) return;
    const data = await res.json();
    const next = {};
    for (const [name, clips] of Object.entries(data.players || {})) {
      const key = normalizeName(name);
      if (key && Array.isArray(clips)) next[key] = clips;
    }
    matchVideos = next;
  } catch {
    // The card still links to a YouTube search when the index is missing.
  }
}

function videoLinkHtml(href, title) {
  const label = escapeHtml(title || href);
  return `<a href="${escapeHtml(href)}" target="_blank" rel="noreferrer"><span class="yt-mark" aria-hidden="true"></span><span>${label}</span></a>`;
}

function renderMatchVideos(name) {
  const clips = matchVideos[normalizeName(name)] || [];
  if (!clips.length) return "";
  const rows = clips.map((clip) => {
    const clock = formatVideoClock(clip.t);
    const start = Number.isFinite(Number(clip.t)) ? `&t=${Number(clip.t)}s` : "";
    const href = `https://www.youtube.com/watch?v=${encodeURIComponent(clip.id)}${start}`;
    const bits = [clip.title, clip.opp ? `對 ${clip.opp}` : "", clock].filter(Boolean);
    return `<li>${videoLinkHtml(href, bits.join(" · "))}</li>`;
  }).join("");
  return `<div class="lcsd-box match-videos"><span>比賽片段</span><ul>${rows}</ul></div>`;
}

const ageVideoCache = new Map();
const AGE_VIDEO_LOOKUP_CAP = 60;
let ageVideoSearchKey = "";
let ageVideoLookupNames = new Set();
let ageVideoQuotaHit = false;

function noteAgeVideoSearch(results) {
  const stamp = (results || []).map((item) => normalizeName(item.query)).join("\n");
  if (stamp === ageVideoSearchKey) return;
  ageVideoSearchKey = stamp;
  ageVideoLookupNames = new Set();
}

function ageVideoBoxAllowed(name, listMode) {
  if (ageVideoCache.has(name)) return true;
  if (ageVideoQuotaHit) return false;
  if (!listMode) return true;
  if (ageVideoLookupNames.has(name)) return true;
  if (ageVideoLookupNames.size >= AGE_VIDEO_LOOKUP_CAP) return false;
  ageVideoLookupNames.add(name);
  return true;
}

async function ageVideosFor(name) {
  const key = normalizeName(name);
  if ([...key].length < 2) return [];
  if (ageVideoCache.has(key)) return ageVideoCache.get(key);
  if (ageVideoQuotaHit) return null;
  // v=tt3 asks for an explicit ok flag, so a quota failure is not stored as no clips.
  const query = `name=${encodeURIComponent(key)}&v=tt3`;
  const urls = [`${apiUrl("api/age-videos")}?${query}`];
  if (!/hktt\.henrylok\.me$/i.test(location.hostname)) {
    urls.push(`https://hktt.henrylok.me/api/age-videos?${query}`);
  }
  for (const url of urls) {
    try {
      const res = await fetch(url);
      if (!res.ok) continue;
      const data = await res.json();
      if (data.quota) {
        ageVideoQuotaHit = true;
        return null;
      }
      if (!data.ok) return null;
      const videos = (Array.isArray(data.videos) ? data.videos : []).slice(0, 15).filter((video) => {
        return /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{6,}$/.test(String(video.url || ""));
      });
      ageVideoCache.set(key, videos);
      return videos;
    } catch {
      // Try the live host when the local preview has no worker.
    }
  }
  return null;
}

async function runAgeVideoPool(names) {
  const queue = [...names];
  const workers = Array.from({ length: Math.min(6, queue.length) }, async () => {
    while (queue.length && !ageVideoQuotaHit) {
      const name = queue.shift();
      await ageVideosFor(name);
    }
  });
  await Promise.all(workers);
}

function ageVideoListHtml(videos) {
  const items = videos.map((video) => `<li>${videoLinkHtml(video.url, video.title || video.url)}</li>`);
  const preview = items.slice(0, 3).join("");
  const rest = items.slice(3);
  const more = rest.length
    ? `<details class="lcsd-more"><summary>展開更多（${rest.length}）</summary><ul>${rest.join("")}</ul></details>`
    : "";
  return `<ul>${preview}</ul>${more}`;
}

function ageVideoBox(name) {
  return `<div class="lcsd-box match-videos age-videos hidden" data-age-video="${escapeHtml(name)}" hidden></div>`;
}

async function fillAgeVideos(root) {
  if (!root) return;
  const listMode = root.id === "results";
  if (listMode) noteAgeVideoSearch(lastResults);
  const boxes = [...root.querySelectorAll("[data-age-video]:not([data-age-filled])")];
  const chosen = [];
  for (const box of boxes) {
    const name = normalizeName(box.getAttribute("data-age-video") || "");
    if (!ageVideoBoxAllowed(name, listMode)) continue;
    box.dataset.ageFilled = "1";
    chosen.push(box);
  }
  const pending = [];
  for (const box of chosen) {
    const name = normalizeName(box.getAttribute("data-age-video") || "");
    if (!ageVideoCache.has(name) && !pending.includes(name)) pending.push(name);
  }
  await runAgeVideoPool(pending);
  for (const box of chosen) {
    if (!box.isConnected) continue;
    const videos = ageVideoCache.get(normalizeName(box.getAttribute("data-age-video") || ""));
    if (!videos?.length) continue;
    box.hidden = false;
    box.classList.remove("hidden");
    box.innerHTML = `<span>YouTube 片段</span>${ageVideoListHtml(videos)}`;
  }
  // Clips arrive after the first filter render. Show the chip only once someone has one.
  if (listMode && lastResults.length) buildFilters(lastResults);
}

function renderLinks(name) {
  return searchLinks(name)
    .map((l) =>
      l.kind === "hktta"
        ? `<button type="button" class="linkish" data-hktta="${escapeHtml(name)}">${l.label}</button>`
        : `<a href="${l.href}" target="_blank" rel="noreferrer">${l.label}</a>`
    )
    .join("");
}

function rankChips(player) {
  return GROUP_ORDER.filter((g) => player.rankings[g])
    .map((g) => {
      const row = player.rankings[g];
      const label = g === "ALL" ? "全港" : g;
      const now = row.rank;
      const prev = row.prev;
      let move = "";
      if (typeof now === "number" && typeof prev === "number") {
        const diff = prev - now;
        if (diff > 0) move = `<span class="delta-up"> ↑${diff}</span>`;
        else if (diff < 0) move = `<span class="delta-down"> ↓${Math.abs(diff)}</span>`;
      }
      return `<span class="rank-chip">${label} 第 ${row.rank}${move}${row.points != null ? ` · ${row.points}分` : ""}</span>`;
    })
    .join("");
}

function lcsdPlaceLabel(place) {
  const n = Number(place);
  if (n === 1) return "冠軍";
  if (n === 2) return "亞軍";
  if (n === 3) return "季軍";
  if (n === 4) return "殿軍";
  return "";
}

function lcsdPlaceTone(place) {
  const n = Number(place);
  if (n === 1) return "hs-g";
  if (n === 2) return "hs-s";
  if (n === 3) return "hs-b";
  if (n === 4) return "medal-4";
  return "";
}

function lcsdPlaceChip(place, group, url) {
  const label = lcsdPlaceLabel(place);
  if (!label) return "";
  const text = [group, label].filter(Boolean).join(" ");
  const body = escapeHtml(text);
  const cls = `badge ${lcsdPlaceTone(place)}`.trim();
  if (!url) return `<span class="${cls}">${body}</span>`;
  return `<a class="${cls}" href="${escapeHtml(url)}" target="_blank" rel="noreferrer">${body}</a>`;
}

function lcsdIsResult(rec) {
  return rec.kind === "result" || Boolean(rec.place);
}

function lcsdIsUnplaced(rec) {
  if (lcsdIsResult(rec)) return false;
  const year = recYear(rec);
  const now = Number(currentHktYear());
  return year > 0 && year < now;
}

function lcsdUnplacedChip() {
  return `<span class="badge miss">冇上榜</span>`;
}

function lcsdLangRank(url) {
  const text = String(url || "").toLowerCase();
  if (text.includes("/en/") || text.includes("_en_")) return 0;
  if (text.includes("/b5/") || text.includes("_b5_")) return 2;
  return 1;
}

function lcsdRowScore(rec) {
  const place = Number(rec.place);
  return (lcsdIsResult(rec) ? 100 : 0)
    + (rec.place ? 20 : 0)
    + (rec.group ? 8 : 0)
    + (rec.district ? 2 : 0)
    + lcsdLangRank(rec.url)
    + (Number.isFinite(place) ? Math.max(0, 5 - place) : 0);
}

function lcsdItemKey(rec) {
  // One row per district, year, and group. A result replaces the schedule of that same group.
  const group = String(rec.group || "").toUpperCase();
  return `${rec.district || ""}|${rec.year || ""}|${group}`;
}

function lcsdEventBounds(rec) {
  return storedAgeInfo(rec) || mappedFromAgeMap(rec) || resolveLcsdGroup(rec.group, schemeForRecord(rec));
}

function lcsdIsDoubles(rec) {
  const code = String(rec.group || "").toUpperCase().replace(/\d+$/, "");
  // MX / FX / OX are doubles brackets. The prospectus age map sometimes misses that flag.
  if (code.startsWith("O") || /^[MF]X/.test(code)) return true;
  if (typeof rec.doubles === "boolean") return rec.doubles;
  const bounds = mappedFromAgeMap(rec) || resolveLcsdGroup(rec.group, schemeForRecord(rec));
  if (bounds) return Boolean(bounds.doubles);
  return isDoublesGroup(code, false);
}

function lcsdStrokeLabel(rec) {
  const code = String(rec.group || "").toUpperCase();
  const stored = String(rec.stroke || "");
  // Winner lists and some scanned brackets spell 混合雙打 instead of a letter code.
  if (stored.includes("混合") || (!code && stored)) return stored;
  const event = String(rec.event || "");
  const mixed = code.startsWith("O") || /混合/.test(event);
  if (!code && !mixed) return "";
  if (mixed) return "混合雙打";
  const stroke = lcsdIsDoubles(rec) ? "雙打" : "單打";
  return code.startsWith("F") ? `女子${stroke}` : stroke;
}

function lcsdStrokeRank(rec) {
  const label = lcsdStrokeLabel(rec);
  if (label.endsWith("單打")) return 0;
  if (label.endsWith("雙打") && !label.includes("混合")) return 1;
  if (label.includes("混合")) return 2;
  return 3;
}

function lcsdAgeText(bounds) {
  if (!bounds || !Number.isFinite(Number(bounds.min))) return "";
  const min = Number(bounds.min);
  const max = bounds.max;
  const open = max == null || max === OPEN || !Number.isFinite(Number(max));
  if (min <= 0 && !open) return `${max}歲或以下`;
  if (open) return `${min}歲或以上`;
  return `${min}–${max}歲`;
}

function lcsdPrefer(prev, next) {
  const winner = lcsdRowScore(next) > lcsdRowScore(prev) ? next : prev;
  const other = winner === next ? prev : next;
  if (winner.ageMin != null || other.ageMin == null) return winner;
  return {
    ...winner,
    ageMin: other.ageMin,
    ageMax: other.ageMax,
    doubles: winner.doubles ?? other.doubles,
  };
}

function visibleLcsdRecords(records) {
  const byKey = new Map();
  for (const rec of records || []) {
    if (rec.kind === "prospectus") continue;
    const key = lcsdItemKey(rec);
    const prev = byKey.get(key);
    byKey.set(key, prev ? lcsdPrefer(prev, rec) : rec);
  }
  return [...byKey.values()].sort((a, b) => {
    const years = recYear(b) - recYear(a);
    if (years) return years;
    return String(a.district || "").localeCompare(String(b.district || ""), "zh-HK");
  });
}

function lcsdLoosePlace(recs) {
  // Some result PDFs name the place and leave the group blank.
  let best = null;
  for (const rec of recs) {
    if (String(rec.group || "").trim() || !rec.place) continue;
    if (!best || lcsdRowScore(rec) > lcsdRowScore(best)) best = rec;
  }
  return best;
}

function lcsdHasOwnEvent(rec) {
  return Boolean(rec && (rec.stroke || rec.ageMin != null));
}

function lcsdSameEvent(a, b) {
  if (lcsdStrokeLabel(a) !== lcsdStrokeLabel(b)) return false;
  const left = lcsdEventBounds(a);
  const right = lcsdEventBounds(b);
  if (!left || !right) return false;
  const maxOf = (bounds) => (bounds.max === OPEN || !Number.isFinite(Number(bounds.max)) ? null : Number(bounds.max));
  return Number(left.min) === Number(right.min) && maxOf(left) === maxOf(right);
}

function lcsdWithPlace(event, loose) {
  const merged = {
    ...event,
    place: loose.place,
    kind: "result",
    url: loose.url || event.url,
  };
  if (merged.ageMin == null && loose.ageMin != null) {
    merged.ageMin = loose.ageMin;
    merged.ageMax = loose.ageMax;
  }
  return merged;
}

function lcsdIsBareSchedule(rec) {
  // A fixture that never named a group. It only becomes the word 比賽.
  return !String(rec.group || "").trim() && rec.ageMin == null && !rec.stroke && !rec.place;
}

function lcsdBundleView(recs) {
  // Drop that fixture when the same district and year already has a real event.
  const rows = recs.some((rec) => !lcsdIsBareSchedule(rec))
    ? recs.filter((rec) => !lcsdIsBareSchedule(rec))
    : recs;
  const loose = lcsdLoosePlace(rows);
  const grouped = rows.filter((rec) => String(rec.group || "").trim());
  if (!loose) return { events: rows, headPlace: null };
  if (lcsdHasOwnEvent(loose)) {
    const open = grouped.filter((rec) => !rec.place && lcsdStrokeLabel(rec) === lcsdStrokeLabel(loose));
    const ageMatch = open.filter((rec) => lcsdSameEvent(rec, loose));
    const unlabeled = open.filter((rec) => !lcsdEventBounds(rec));
    // Same stroke and age, or the only schedule of that stroke has no age of its own.
    const match = ageMatch.length === 1 ? ageMatch : (ageMatch.length === 0 && unlabeled.length === 1 ? unlabeled : []);
    if (match.length === 1) {
      return {
        events: grouped.map((rec) => (rec === match[0] ? lcsdWithPlace(rec, loose) : rec)),
        headPlace: null,
      };
    }
    if (!grouped.length) return { events: [loose], headPlace: null };
    return { events: [...grouped, loose], headPlace: null };
  }
  // One event that year: the blank-group place belongs to it.
  if (grouped.length === 1 && !grouped[0].place) {
    return { events: [lcsdWithPlace(grouped[0], loose)], headPlace: null };
  }
  // Several events, and the result never named which one: keep the place on the year.
  if (grouped.length > 1) return { events: grouped, headPlace: loose };
  if (!grouped.length) return { events: [], headPlace: loose };
  return { events: grouped, headPlace: null };
}

function lcsdBundles(records) {
  const map = new Map();
  for (const rec of visibleLcsdRecords(records)) {
    const key = `${rec.district || ""}|${rec.year || ""}`;
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(rec);
  }
  const bundles = [...map.values()];
  for (const bundle of bundles) {
    bundle.sort((a, b) => {
      const rank = lcsdStrokeRank(a) - lcsdStrokeRank(b);
      if (rank) return rank;
      return (lcsdEventBounds(b)?.min || 0) - (lcsdEventBounds(a)?.min || 0);
    });
  }
  return bundles;
}

function latestLcsdResult(records) {
  const rows = (records || []).filter((r) => r.kind === "result" && r.place);
  if (!rows.length) return null;
  const maxYear = Math.max(...rows.map((r) => recYear(r)), 0);
  const latest = maxYear ? rows.filter((r) => recYear(r) === maxYear) : rows;
  latest.sort((a, b) => {
    const groupA = a.group ? 1 : 0;
    const groupB = b.group ? 1 : 0;
    if (groupB !== groupA) return groupB - groupA;
    return Number(a.place) - Number(b.place);
  });
  return latest[0];
}

function badgeId(label) {
  const text = String(label || "");
  if (text.includes("鑽章（二）") || text.includes("鑽章(二)")) return "d2";
  if (text.includes("鑽")) return "d";
  if (text.includes("白金")) return "p";
  if (text.includes("金")) return "g";
  if (text.includes("銀")) return "s";
  if (text.includes("銅")) return "b";
  return "";
}

function badgeRank(label) {
  if (label.includes("鑽章（二）") || label.includes("鑽章(二)")) return 6;
  if (label.includes("鑽")) return 5;
  if (label.includes("白金")) return 4;
  if (label.includes("金")) return 3;
  if (label.includes("銀")) return 2;
  if (label.includes("銅")) return 1;
  return 0;
}

function badgeCodeLetters(code) {
  return String(code || "").toUpperCase().replace(/[^A-Z]/g, "");
}

function formatBadgeCode(code) {
  const raw = String(code || "").toUpperCase().replace(/\s+/g, "");
  const match = raw.match(/^([A-Z]+)(\d+)$/);
  return match ? `${match[1]} ${match[2]}` : raw;
}

function badgeLevelFromCode(letters) {
  const first = letters[0];
  if (first === "B") return "銅章";
  if (first === "S") return "銀章";
  if (first === "G") return "金章";
  if (first === "P") return "白金章";
  if (first === "D") return "鑽章";
  return "";
}

function badgeLevelLabel(rec) {
  const text = String(rec.badge || "");
  if (text.includes("鑽章（二）") || text.includes("鑽章(二)")) return "鑽章（二）";
  const fromCode = badgeLevelFromCode(badgeCodeLetters(rec.code));
  if (fromCode) return fromCode;
  if (text.includes("鑽")) return "鑽章";
  if (text.includes("白金")) return "白金章";
  if (text.includes("金") || text.includes("金")) return "金章";
  if (text.includes("銀")) return "銀章";
  if (text.includes("銅")) return "銅章";
  return "";
}

function isChopBadge(rec) {
  return String(rec.badge || "").includes("削球");
}

function badgeDisplayName(rec) {
  const level = badgeLevelLabel(rec);
  if (!level) return "";
  return isChopBadge(rec) && !level.includes("削球") ? `削球${level}` : level;
}

function sittingPartsFromCode(rec) {
  const letters = badgeCodeLetters(rec.code);
  const extra = letters.slice(1);
  const parts = [];
  if (isChopBadge(rec)) parts.push("削球");
  const written = extra.includes("C") || extra.includes("W");
  const fitness = letters[0] !== "B" && extra.includes("B");
  // S in the code (PCS, PS) means this sitting includes the technical test.
  const tech = letters[0] === "B" || !extra || extra.includes("S") || (!written && !fitness);
  if (tech) parts.push("技術試");
  if (written) parts.push("筆試");
  if (fitness) parts.push("體能");
  if (!parts.includes("技術試") && !parts.includes("筆試") && !parts.includes("體能")) parts.push("技術試");
  return parts;
}

function sittingOutcome(rec) {
  if (rec.absent) return "缺席";
  if (rec.passed === true) return "合格";
  if (rec.passed === false) return "未合格";
  if (rec.waitResult) return "成績未公布";
  return "成績單未見編號";
}

function partWord(value, rec) {
  if (value === true) return "合格";
  if (value === false) return rec.absent ? "缺席" : "未合格";
  return "";
}

function badgeCodeMeaning(rec) {
  const letters = badgeCodeLetters(rec.code);
  if (!letters) return [];
  const bits = [];
  const level = badgeLevelFromCode(letters);
  if (level) bits.push(level);
  for (const part of sittingPartsFromCode(rec)) {
    if (!bits.includes(part)) bits.push(part);
  }
  return bits;
}

function carriedTechLabel(carry) {
  const match = String(carry || "").match(/^(\d{4})-(\d{2})$/);
  if (!match) return `技術試於${carry}考獲`;
  // Slip dates name the earlier sitting by year and month: 2017年12月.
  return `技術試於${match[1]}年${Number(match[2])}月考獲`;
}

function badgeOutcomeParts(rec) {
  const parts = sittingPartsFromCode(rec).filter((part) => part !== "削球");
  const hasTech = rec.tech === true || rec.tech === false;
  const hasWritten = rec.written === true || rec.written === false;
  const fallback = sittingOutcome(rec);
  // Result slips list two scores even when the candidate code is only "D2".
  // A written-only code stores that single score on tech, so do not relabel it.
  const showTech = Boolean(rec.carry) || (hasTech && (hasWritten || parts.includes("技術試")));
  const showWritten = hasWritten || parts.includes("筆試");
  const out = [];
  if (showTech) {
    // A carried technical pass names the earlier year and month on every later sitting.
    if (rec.carry) out.push(carriedTechLabel(rec.carry));
    else {
      const techWord = partWord(rec.tech, rec);
      if (techWord) out.push(`技術試 ${techWord}`);
      else if (fallback) out.push(`技術試 ${fallback}`);
    }
  }
  if (showWritten) {
    const writtenWord = partWord(rec.written, rec);
    if (writtenWord) out.push(`筆試 ${writtenWord}`);
    else if (fallback) out.push(`筆試 ${fallback}`);
  }
  if (parts.includes("體能") && fallback) out.push(`體能 ${fallback}`);
  if (out.length) return out;
  return fallback ? [fallback] : [];
}

function formatBadgeOutcome(rec) {
  return badgeOutcomeParts(rec).join(" · ");
}

function badgeOutcomeTone(text) {
  const t = String(text || "");
  if (/未合格|缺席|未見/.test(t)) return "miss";
  if (t.includes("合格") || t.includes("考獲")) return "ok";
  return "warn";
}

function badgeOutcomeChip(text, href, title) {
  const body = href ? badgeHref(href, text, title) : escapeHtml(text);
  return `<span class="badge ${badgeOutcomeTone(text)}">${body}</span>`;
}

function formatBadgeSitting(rec) {
  const bits = [rec.session];
  const codeText = formatBadgeCode(rec.code);
  if (codeText) {
    const meaning = badgeCodeMeaning(rec);
    bits.push(meaning.length ? `${codeText}（${meaning.join(" · ")}）` : codeText);
  } else if (isChopBadge(rec)) {
    bits.push("削球");
  }
  bits.push(formatBadgeOutcome(rec));
  return bits.filter(Boolean).join(" · ");
}

function badgeHref(href, text, title) {
  if (!text) return "";
  const body = escapeHtml(text);
  if (!href) return body;
  const titleAttr = title ? ` title="${escapeHtml(title)}"` : "";
  return `<a href="${href}" target="_blank" rel="noreferrer"${titleAttr}>${body}</a>`;
}

function renderBadgeSittingRow(rec) {
  const bits = [];
  if (rec.session) bits.push(escapeHtml(rec.session));
  const codeText = formatBadgeCode(rec.code);
  if (codeText) bits.push(badgeHref(rec.listUrl, codeText, "時間表考生編號"));
  else if (isChopBadge(rec)) bits.push(escapeHtml("削球"));
  const hasResult = rec.passed != null || rec.absent || rec.tech != null || rec.written != null;
  const resultHref = hasResult ? rec.url || rec.listUrl : "";
  const chips = badgeOutcomeParts(rec)
    .map((text) => badgeOutcomeChip(text, resultHref, hasResult ? "成績單" : ""))
    .join("");
  return `<li><span class="badge-sitting">${bits.filter(Boolean).join(" · ")}</span>${chips}</li>`;
}

function groupBadgeRecords(records) {
  const groups = new Map();
  for (const rec of records || []) {
    const label = badgeDisplayName(rec) || rec.badge || "章別";
    const key = `${isChopBadge(rec) ? "chop" : "std"}|${badgeRank(label)}|${label}`;
    if (!groups.has(key)) {
      groups.set(key, { label, rank: badgeRank(label), rows: [] });
    }
    groups.get(key).rows.push(rec);
  }
  for (const group of groups.values()) {
    // One block once the badge is awarded, including earlier sittings that missed a paper.
    group.awarded = group.rows.some((rec) => rec.passed === true);
    group.rows.sort((a, b) => String(b.session).localeCompare(String(a.session)));
  }
  return [...groups.values()].sort((a, b) => b.rank - a.rank || Number(b.awarded) - Number(a.awarded) || a.label.localeCompare(b.label, "zh-HK"));
}

function bestBadge(records) {
  const passed = records.filter((r) => r.passed);
  const pool = passed.length ? passed : records;
  return [...pool].sort((a, b) => {
    const rank = badgeRank(badgeDisplayName(b)) - badgeRank(badgeDisplayName(a));
    if (rank) return rank;
    return String(b.session).localeCompare(String(a.session));
  })[0] || null;
}

function bucketTone(id) {
  if (id === "hktta-a") return "tone-a";
  if (id === "hktta-b") return "tone-b";
  if (id === "hktta-c") return "tone-c";
  if (id === "hktta-d") return "tone-d";
  if (id === "hktta-e") return "tone-e";
  if (id === "hktta-past") return "ok";
  if (id === "none") return "miss";
  return "ok";
}

function badgeTone(id) {
  return id ? `hs-${id}` : "ok";
}

function itemBadgeId(item) {
  const best = bestBadge(item.badges || []);
  return best ? badgeId(badgeDisplayName(best)) : "";
}

function badgeChip(item) {
  const best = bestBadge(item.badges || []);
  if (!best) return "";
  const name = badgeDisplayName(best);
  const text = best.passed ? `恒生${name}` : `報考${name}`;
  return `<span class="badge ${badgeTone(badgeId(name))}">${escapeHtml(text)}</span>`;
}

function careerBestRank(item, player) {
  const ranks = [];
  const now = player ? overall(player)?.rank : null;
  if (typeof now === "number") ranks.push(now);
  for (const row of pastHeadlineRows(item.hkttaPast || [])) {
    if (row.group === "ALL" && typeof row.rank === "number") ranks.push(row.rank);
  }
  return ranks.length ? Math.min(...ranks) : null;
}

function careerBestPoints(item, player) {
  const points = [];
  const now = player ? player.points ?? overall(player)?.points : null;
  if (typeof now === "number") points.push(now);
  for (const row of pastHeadlineRows(item.hkttaPast || [])) {
    if (row.group === "ALL" && typeof row.points === "number") points.push(row.points);
  }
  return points.length ? Math.max(...points) : null;
}

function bestRankChip(item, player) {
  const best = careerBestRank(item, player);
  if (typeof best !== "number") return "";
  const points = careerBestPoints(item, player);
  const text = typeof points === "number" ? `最高排名 ${best} (${points}分)` : `最高排名 ${best}`;
  return `<span class="badge ok">${escapeHtml(text)}</span>`;
}

function identityChips(item, player, bucket) {
  const bucketText = divisionLabel(bucket);
  return [
    genderBadge(item),
    ageBadge(item),
    bucketText ? `<span class="badge ${bucketTone(bucket)}">${escapeHtml(bucketText)}</span>` : "",
    badgeChip(item),
    bestRankChip(item, player),
  ].join("");
}

function renderBadges(records) {
  if (!records.length) return "";
  const groups = groupBadgeRecords(records).map((group) => {
    const status = group.awarded ? "已考獲" : "未齊件";
    const tone = group.awarded ? "ok" : "miss";
    const rows = group.rows.map((rec) => renderBadgeSittingRow(rec)).join("");
    return `<div class="badge-group"><span>${escapeHtml(group.label)} <span class="badge ${tone}">${status}</span></span><ul>${rows}</ul></div>`;
  }).join("");
  return `<div class="lcsd-box"><span>恒生乒乓球學院公開章別考試</span>${groups}<p class="hint badge-code-note">考生編號由時間表編配；成績單用同一編號對人、唔寫中文名。撳編號開時間表，撳成績開成績單。首字母＝章別（G 金章、P 白金），後加字母＝今場考邊科（C／W 筆試、S 技術試、B 體能）。</p></div>`;
}

const COMP_SRC = {
  hkssf: "學界／菁英賽",
  open: "乒總公開賽",
  youth: "青少年錦標賽",
  hkgames: "全港運動會",
};

function compPlaceChip(rec) {
  if (rec.place) return lcsdPlaceChip(rec.place, rec.group);
  if (rec.src === "hkgames" && rec.district) {
    return `<span class="badge ok">${escapeHtml(rec.district)}代表</span>`;
  }
  return "";
}

function uYearRuns(item) {
  const map = youngestUByYear(item);
  const years = [...map.keys()].sort((a, b) => a - b);
  const runs = [];
  for (const y of years) {
    const group = map.get(y).group;
    const last = runs[runs.length - 1];
    if (last && last.group === group && last.end === y - 1) {
      last.end = y;
      continue;
    }
    runs.push({ start: y, end: y, group });
  }
  return runs;
}

function renderUYears(item) {
  const runs = uYearRuns(item);
  if (runs.length < 2) return "";
  const items = runs.map((run) => {
    const span = run.start === run.end ? String(run.start) : `${run.start}–${run.end}`;
    return `<li>${escapeHtml(`${span} · ${run.group}`)}</li>`;
  }).join("");
  return `<div class="lcsd-box"><span>年齡組別年份（每年取最細 U 組）</span><ul>${items}</ul></div>`;
}

function renderComp(records) {
  const rows = [...(records || [])].sort((a, b) => {
    const years = Number(b.year || 0) - Number(a.year || 0);
    if (years) return years;
    const placeA = Number(a.place) || 99;
    const placeB = Number(b.place) || 99;
    if (placeA !== placeB) return placeA - placeB;
    return String(a.event || "").localeCompare(String(b.event || ""), "zh-HK");
  });
  if (!rows.length) return "";
  const latest = rows.find((r) => r.place) || rows[0];
  const items = rows.map((r) => {
    const bits = [r.year, COMP_SRC[r.src] || r.src, r.event, r.group, r.school].filter(Boolean);
    return `<li><a href="${r.url}" target="_blank" rel="noreferrer">${escapeHtml(bits.join(" · "))}</a>${compPlaceChip(r)}</li>`;
  }).join("");
  const title = `學界／公開賽／港運會（${rows.length} 項）`;
  const titleChip = latest ? ` ${compPlaceChip(latest)}` : "";
  if (rows.length > 8) {
    return `<div class="lcsd-box"><details><summary>${escapeHtml(title)}${titleChip}</summary><ul>${items}</ul></details></div>`;
  }
  return `<div class="lcsd-box"><span>${escapeHtml(title)}${titleChip}</span><ul>${items}</ul></div>`;
}

function lcsdEventHtml(rec) {
  const stroke = lcsdStrokeLabel(rec);
  const age = lcsdAgeText(lcsdEventBounds(rec));
  const chip = lcsdIsResult(rec) && rec.place ? lcsdPlaceChip(rec.place) : "";
  const strokeHtml = stroke ? `<b class="lcsd-stroke">${escapeHtml(stroke)}</b>` : "";
  if (!age) {
    const label = strokeHtml || "比賽";
    return `<span class="lcsd-event"><a href="${rec.url}" target="_blank" rel="noreferrer">${label}</a>${chip}</span>`;
  }
  return `<span class="lcsd-event">${strokeHtml}<a href="${rec.url}" target="_blank" rel="noreferrer">${escapeHtml(age)}</a>${chip}</span>`;
}

function lcsdBundleHtml(recs) {
  const view = lcsdBundleView(recs);
  const head = [recs[0].district, recs[0].year].filter(Boolean).join(" · ");
  const headChip = view.headPlace ? lcsdPlaceChip(view.headPlace.place, "", view.headPlace.url) : "";
  // A blank-group place already covers the year, so the schedule must not also say 冇上榜.
  const yearCovered = Boolean(view.headPlace);
  const allUnplaced = !yearCovered && view.events.length > 0 && view.events.every((rec) => lcsdIsUnplaced(rec));
  const events = view.events.map((rec) => {
    const chip = !yearCovered && !allUnplaced && lcsdIsUnplaced(rec) ? lcsdUnplacedChip() : "";
    return lcsdEventHtml(rec) + chip;
  }).join("");
  const tail = allUnplaced ? lcsdUnplacedChip() : "";
  return `<li><span>${escapeHtml(head)}</span>${headChip}${events}${tail}</li>`;
}

function renderLcsd(records) {
  const bundles = lcsdBundles(records);
  if (!bundles.length) return "";
  let recent = bundles;
  let older = [];
  // Short lists stay open. Longer lists keep the recent years visible and fold the rest.
  if (bundles.length > 7) {
    const newest = Math.max(...bundles.map((recs) => recYear(recs[0])), 0);
    const floor = newest ? newest - (LCSD_RECENT_YEARS - 1) : 0;
    recent = [];
    older = [];
    for (const recs of bundles) {
      const year = recYear(recs[0]);
      if (!year || year >= floor) recent.push(recs);
      else older.push(recs);
    }
  }
  const latest = latestLcsdResult(bundles.flat());
  const titleChip = latest ? ` ${lcsdPlaceChip(latest.place, lcsdStrokeLabel(latest))}` : "";
  const title = `康文署地區分齡紀錄（${bundles.length} 項）`;
  const olderHtml = older.length
    ? `<details class="lcsd-more"><summary>較早紀錄（${older.length} 項）</summary><ul>${older.map((recs) => lcsdBundleHtml(recs)).join("")}</ul></details>`
    : "";
  return `<div class="lcsd-box"><span>${escapeHtml(title)}${titleChip}</span><ul>${recent.map((recs) => lcsdBundleHtml(recs)).join("")}</ul>${olderHtml}</div>`;
}

function genderBadge(item) {
  const info = inferGender(item);
  if (!info.gender) return "";
  const text = info.gender === "F"
    ? (info.estimated ? "估計女子" : "女子")
    : (info.estimated ? "估計男子" : "男子");
  return `<span class="badge ${info.gender === "F" ? "f" : "m"}">${text}</span>`;
}

function renderCard(item, totals, orderLabel) {
  const bucket = classify(item);
  const lcsdHtml = renderLcsd(item.lcsd);
  const badgeHtml = renderBadges(item.badges || []);
  const pastHtml = renderHkttaPast(item.hkttaPast || []);
  const uYearHtml = renderUYears(item);
  const compHtml = renderComp(item.comp || []);

  if (!item.matches.length) {
    const hasExtra = item.lcsd.length || (item.badges || []).length || (item.hkttaPast || []).length || (item.comp || []).length;
    const tone = hasExtra ? "lcsd" : "missing";
    const possible = item.possible || [];
    let miss = (item.hkttaPast || []).length
      ? "今期乒總公布榜未見精確姓名，但過往期數嘅排名榜有呢個名。"
      : item.lcsd.length
      ? "今期乒總公布榜未見精確姓名，但康文署分齡賽程／成績 PDF 有呢個名。"
      : (item.comp || []).length
        ? "今期乒總公布榜未見精確姓名，但學界／乒總公開賽／港運會成績 PDF 有呢個名。"
        : (item.badges || []).length
        ? "今期乒總公布榜未見精確姓名，但恒生公開章別考試時間表有呢個名。"
        : "今期乒總公布榜未見精確姓名。可能未註冊、一年無計分賽、或者只打過未公開／未收入嘅地區賽。";
    if (possible.length) {
      miss += ` 下面列出 ${possible.length} 個包含呢幾個字嘅相近姓名，方便核對係咪打錯字。`;
    }
    return `<article class="card ${tone}">
      <div class="card-top">
        <div>
          <h2>${escapeHtml(item.query)}</h2>
          ${identityChips(item, null, bucket)}
        </div>
        <div>${escapeHtml(orderLabel)}</div>
      </div>
      <p>${miss}</p>
      ${pastHtml}
      ${uYearHtml}
      ${compHtml}
      ${lcsdHtml}
      ${badgeHtml}
      ${renderMatchVideos(item.query)}
      ${ageVideoBox(item.query)}
      <div class="links">${renderLinks(item.query)}</div>
    </article>${renderPossibleCards(item)}`;
  }

  return item.matches
    .map((player, idx) => {
      const sameName = item.matches.length > 1 ? `<p>找到 ${item.matches.length} 個同名紀錄，呢張係第 ${idx + 1} 個。</p>` : "";
      return `<article class="card">
        <div class="card-top">
          <div>
            <h2><button type="button" class="name-link" data-hktta="${escapeHtml(player.name)}">${escapeHtml(player.name)}</button></h2>
            ${identityChips(item, player, bucket)}
          </div>
          <div>${escapeHtml(orderLabel)}</div>
        </div>
        ${sameName}
        <div class="grid">
          <div><span>乒總積分</span>${formatPointsCell(player)}</div>
          <div><span>全港排名</span>${formatRankCell(player)}</div>
          <div><span>教練／球會／學校</span><b>${escapeHtml([player.coach, player.club, player.school].filter(Boolean).join(" · ") || "榜上未列")}</b></div>
        </div>
        <p>${levelText(player)}</p>
        <div class="ranks">${rankChips(player)}</div>
        ${pastHtml}
        ${uYearHtml}
        ${compHtml}
        ${lcsdHtml}
        ${badgeHtml}
        ${renderMatchVideos(player.name)}
        ${ageVideoBox(player.name)}
        <div class="links">${renderLinks(player.name)}</div>
      </article>`;
    })
    .join("");
}

function renderPossibleCards(item) {
  const possible = item.possible || [];
  if (item.matches.length || !possible.length) return "";
  const cards = possible.map((player) => {
    const fake = { query: player.name, matches: [player], lcsd: [], badges: [] };
    const division = hkttaDivision(player) || "none";
    return `<article class="card possible">
      <div class="card-top">
        <div>
          <h2><button type="button" class="name-link" data-hktta="${escapeHtml(player.name)}">${escapeHtml(player.name)}</button></h2>
          <span class="badge miss">可能係其他人</span>
          ${genderBadge(fake)}
          <span class="badge ${bucketTone(division)}">${escapeHtml(divisionLabel(division))}</span>
        </div>
      </div>
      <p>乒總榜上有包含「${escapeHtml(item.query)}」嘅姓名，唔會計入上面名單統計。</p>
      <div class="grid">
        <div><span>乒總積分</span>${formatPointsCell(player)}</div>
        <div><span>全港排名</span>${formatRankCell(player)}</div>
      </div>
    </article>`;
  }).join("");
  const preview = possible.slice(0, 4).map((player) => escapeHtml(player.name)).join("、");
  const extra = possible.length > 4 ? ` 等${possible.length}個` : "";
  return `<details class="possible-fold" open>
    <summary>相近姓名：${preview}${extra}</summary>
    <p class="hint">乒總榜上有包含「${escapeHtml(item.query)}」嘅人，唔係完全相同，所以唔會計入上面名單統計。核對係咪打漏字或者用咗別名。</p>
    ${cards}
  </details>`;
}

function bestPoints(matches) {
  const values = matches.map((p) => p.points).filter((n) => typeof n === "number");
  return values.length ? Math.max(...values) : -1;
}

function bestRank(item) {
  const ranks = item.matches.map((p) => overall(p)?.rank).filter((n) => typeof n === "number");
  return ranks.length ? Math.min(...ranks) : 9e9;
}

function hasRecord(item) {
  return Boolean(item.matches.length || item.lcsd.length || (item.badges || []).length || (item.hkttaPast || []).length || (item.comp || []).length);
}

function placeSignal(item) {
  let best = 0;
  for (const rec of item.comp || []) {
    const place = Number(rec.place);
    if (!place) continue;
    const src = rec.src === "open" ? 400 : rec.src === "hkgames" ? 300 : 200;
    best = Math.max(best, src + Math.max(0, 5 - Math.min(place, 8)));
  }
  for (const rec of item.lcsd || []) {
    const place = Number(rec.place);
    if (!place) continue;
    best = Math.max(best, 100 + Math.max(0, 5 - Math.min(place, 4)));
  }
  return best;
}

function listRankTier(item) {
  if (item.matches.length) return 1;
  if ((item.hkttaPast || []).length) return 2;
  const badges = item.badges || [];
  if (badges.some((r) => r.passed)) return 3;
  if (badges.length) return 4;
  if (placeSignal(item)) return 5;
  if (item.lcsd.length || (item.comp || []).length) return 6;
  return 7;
}

function compareBadgeStrength(a, b) {
  const left = bestBadge(a) || { badge: "", session: "" };
  const right = bestBadge(b) || { badge: "", session: "" };
  const level = badgeRank(right.badge) - badgeRank(left.badge);
  if (level) return level;
  return String(right.session).localeCompare(String(left.session));
}

function bestPastRank(item) {
  const ranks = pastHeadlineRows(item.hkttaPast || [])
    .map((row) => row.rank)
    .filter((n) => typeof n === "number");
  return ranks.length ? Math.min(...ranks) : 9e9;
}

function compareByListRank(a, b) {
  const tierA = listRankTier(a);
  const tier = tierA - listRankTier(b);
  if (tier) return tier;
  if (tierA === 1) {
    const rankDiff = bestRank(a) - bestRank(b);
    if (rankDiff) return rankDiff;
    return bestPoints(b.matches) - bestPoints(a.matches);
  }
  if (tierA === 2) {
    return bestPastRank(a) - bestPastRank(b);
  }
  if (tierA === 3) {
    return compareBadgeStrength(
      (a.badges || []).filter((r) => r.passed),
      (b.badges || []).filter((r) => r.passed)
    );
  }
  if (tierA === 4) {
    return compareBadgeStrength(a.badges || [], b.badges || []);
  }
  if (tierA === 5) {
    return placeSignal(b) - placeSignal(a);
  }
  return 0;
}

function selectedFilters(group) {
  return [...document.querySelectorAll(`#filter-box input[data-group="${group}"]:checked`)].map((el) => el.value);
}

function hasHkttaField(item, key) {
  return (item.matches || []).some((p) => String(p[key] || "").trim());
}

function itemHasYoutube(item) {
  const names = [item.query, ...(item.matches || []).map((player) => player.name)];
  return names.some((name) => {
    const key = normalizeName(name);
    if (!key) return false;
    if ((matchVideos[key] || []).length) return true;
    return (ageVideoCache.get(key) || []).length > 0;
  });
}

function extraHas(item, id) {
  if (id === "has-lcsd") return Boolean(item.lcsd.length);
  if (id === "has-comp") return Boolean((item.comp || []).length);
  if (id === "has-badge") return Boolean((item.badges || []).length);
  if (id === "has-hktta-past") return Boolean((item.hkttaPast || []).length);
  if (id === "has-coach") return hasHkttaField(item, "coach");
  if (id === "has-club") return hasHkttaField(item, "club");
  if (id === "has-school") return hasHkttaField(item, "school");
  if (id === "has-youtube") return itemHasYoutube(item);
  return false;
}

function sortMode() {
  return document.querySelector("input[name='sort-mode']:checked")?.value || "list";
}

function passesFilter(item) {
  const genders = selectedFilters("gender");
  const buckets = selectedFilters("bucket");
  const ages = selectedFilters("age");
  const badges = selectedFilters("badge");
  const extras = selectedFilters("extra");
  const gender = inferGender(item).gender;
  if (genders.length && !genders.includes(gender)) return false;
  if (buckets.length && !buckets.includes(classify(item))) return false;
  if (ages.length && !ageBandIds(item).some((id) => ages.includes(id))) return false;
  if (badges.length && !badges.includes(itemBadgeId(item))) return false;
  if (extras.some((id) => !extraHas(item, id))) return false;
  return true;
}

function filterHasPeople(filter, results) {
  if (filter.group === "gender") {
    return results.some((item) => inferGender(item).gender === filter.id);
  }
  if (filter.group === "bucket") {
    return results.some((item) => classify(item) === filter.id);
  }
  if (filter.group === "age") {
    return results.some((item) => ageBandIds(item).includes(filter.id));
  }
  if (filter.group === "badge") {
    return results.some((item) => itemBadgeId(item) === filter.id);
  }
  if (filter.group === "extra") {
    return results.some((item) => extraHas(item, filter.id));
  }
  return true;
}

function filterPeopleCount(filter, results) {
  return results.filter((item) => {
    if (filter.group === "gender") return inferGender(item).gender === filter.id;
    if (filter.group === "bucket") return classify(item) === filter.id;
    if (filter.group === "age") return ageBandIds(item).includes(filter.id);
    if (filter.group === "badge") return itemBadgeId(item) === filter.id;
    if (filter.group === "extra") return extraHas(item, filter.id);
    return false;
  }).length;
}

function buildFilters(results) {
  const box = document.getElementById("filter-box");
  const selected = new Set(
    [...box.querySelectorAll("input:checked")].map((el) => `${el.dataset.group}:${el.value}`)
  );
  const visible = FILTERS.filter((f) => filterHasPeople(f, results));
  const groups = FILTER_GROUP_ORDER
    .map((group) => ({
      group,
      label: FILTER_GROUP_LABELS[group],
      items: visible.filter((f) => f.group === group),
    }))
    .filter((row) => row.items.length);

  const chips = groups
    .map((row) => {
      const options = row.items
        .map((f) => {
          const key = `${f.group}:${f.id}`;
          const checked = selected.has(key) ? " checked" : "";
          const count = filterPeopleCount(f, results);
          const tone = f.group === "bucket" ? ` ${bucketTone(f.id)}` : f.group === "badge" ? ` ${badgeTone(f.id)}` : "";
          const mark = selected.has(key) ? "✓ " : "";
          return `<label class="filter-chip${tone}"><input type="checkbox" data-group="${f.group}" value="${f.id}" data-label="${escapeHtml(f.label)}"${checked} /> <span>${mark}${escapeHtml(f.label)}<i>${count}</i></span></label>`;
        })
        .join("");
      const active = row.items.some((f) => selected.has(`${f.group}:${f.id}`));
      return `<div class="filter-group${active ? " is-active" : ""}"><span class="filter-group-label">${escapeHtml(row.label)}</span><div class="filter-chips">${options}</div></div>`;
    })
    .join("");

  const hasSelection = selected.size > 0;
  const clear = hasSelection
    ? `<button type="button" id="clear-filters" class="ghost filter-clear">清除篩選</button>`
    : "";
  box.innerHTML = `${clear}${chips}` || `<p class="hint">呢份名單暫時冇可篩選嘅組別。</p>`;
}

function stampDate(value) {
  const text = String(value || "").trim();
  if (!text) return "";
  const match = /^(\d{4}-\d{2}-\d{2})(?:[ T](\d{1,2}):(\d{2}))?/.exec(text);
  if (!match) return text.slice(0, 10);
  if (!match[2]) return match[1];
  const hour = match[2].padStart(2, "0");
  return `${match[1]} (${hour}:${match[3]})`;
}

function latestUpdated(...values) {
  const times = values.map((value) => String(value || "").trim()).filter(Boolean);
  if (!times.length) return "";
  return times.sort()[times.length - 1];
}

function deltaHtml(current, prev) {
  const now = Number(current);
  const was = Number(prev);
  if (!Number.isFinite(now) || !Number.isFinite(was)) return "";
  const diff = now - was;
  if (!diff) return "";
  const up = diff > 0;
  return `<span class="stat-delta ${up ? "up" : "down"}">${up ? "▲" : "▼"} ${Math.abs(diff)}</span>`;
}

function currentHktYear() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Hong_Kong",
    year: "numeric",
  }).formatToParts(new Date());
  return parts.find((part) => part.type === "year")?.value || String(new Date().getFullYear());
}

function badgeInYear(recs, year) {
  const prefix = String(year);
  return (recs || []).some((rec) => String(rec.session || "").startsWith(prefix));
}

function uniqueSourceNameCount() {
  if (sourceMeta && Number.isFinite(sourceMeta.unique)) return sourceMeta.unique;
  const keys = new Set();
  const year = currentHktYear();
  for (const player of snapshot.players || []) {
    const key = normalizeName(player.name);
    if (key) keys.add(key);
  }
  for (const name of Object.keys(lcsdIndex.players || {})) {
    const key = normalizeName(name);
    if (key) keys.add(key);
  }
  for (const [name, recs] of Object.entries(badgeIndex.players || {})) {
    const key = normalizeName(name);
    if (key && badgeInYear(recs, year)) keys.add(key);
  }
  return keys.size;
}

function currentYearBadgeCount() {
  const year = currentHktYear();
  let n = 0;
  for (const recs of Object.values(badgeIndex.players || {})) {
    if (badgeInYear(recs, year)) n += 1;
  }
  return n;
}

function formatPeriod(period) {
  const match = /^(\d{4})-(\d{1,2})$/.exec(String(period || ""));
  return match ? `${match[1]}年第${Number(match[2])}期` : String(period || "");
}

function periodLabel() {
  return formatPeriod(snapshot.period || "");
}

function renderDataMeta() {
  const meta = document.getElementById("data-meta");
  if (!meta) return;
  const hkttaCount = sourceMeta?.hktta ?? snapshot.players.length;
  const lcsdCount = sourceMeta?.lcsd ?? Object.keys(lcsdIndex.players || {}).length;
  const badgeCount = sourceMeta?.badges ?? currentYearBadgeCount();
  const uniqueCount = uniqueSourceNameCount();
  const hkttaAt = sourceMeta?.updated || snapshot.updated || "";
  const lcsdAt = sourceMeta?.lcsdUpdated || lcsdIndex.updated || "";
  const badgeAt = sourceMeta?.badgesUpdated || badgeIndex.updated || "";
  const hkttaPrev = sourceMeta?.hkttaPrev ?? snapshot.prevCount;
  const lcsdPrev = sourceMeta?.lcsdPrev ?? lcsdIndex.prevCount;
  const badgePrev = sourceMeta?.badgesPrev ?? badgeIndex.prevCount;
  const uniquePrev = sourceMeta?.uniquePrev ?? snapshot.uniquePrev;
  const period = periodLabel();
  const compAt = sourceMeta?.compUpdated || compIndex.updated || "";
  const stamp = stampDate(latestUpdated(hkttaAt, lcsdAt, badgeAt, compAt));
  meta.innerHTML = `
    <div class="data-meta-grid">
      <div class="stat"><span>乒總</span><div class="stat-num"><b>${hkttaCount}</b>${deltaHtml(hkttaCount, hkttaPrev)}</div>${period ? `<span class="stat-sub">${escapeHtml(period)}</span>` : ""}</div>
      <div class="stat"><span>康文署（已收錄地區賽）</span><div class="stat-num"><b>${lcsdCount}</b>${deltaHtml(lcsdCount, lcsdPrev)}</div></div>
      <div class="stat"><span>恒生章別（本年公開考試）</span><div class="stat-num"><b>${badgeCount}</b>${deltaHtml(badgeCount, badgePrev)}</div></div>
      <div class="stat"><span>不重複</span><div class="stat-num"><b>${uniqueCount}</b>${deltaHtml(uniqueCount, uniquePrev)}</div></div>
    </div>
    ${stamp ? `<p class="hint data-meta-updated">資料更新 ${escapeHtml(stamp)}</p>` : ""}
    <p class="hint">查詢會一併對照過往乒總榜、2016 年起嘅章別考試，以及學界／公開賽／港運會成績。</p>
  `;
}

function updateStats(results) {
  const found = results.filter((r) => r.matches.length);
  const men = results.filter((r) => inferGender(r).gender === "M").length;
  const women = results.filter((r) => inferGender(r).gender === "F").length;
  const unknown = results.length - men - women;
  const genderMain = `男 ${men}／女 ${women}`;
  const genderText = unknown
    ? `${genderMain}<span class="stat-sub">（未知 ${unknown}）</span>`
    : genderMain;

  const bucketCounts = Object.fromEntries(BUCKETS.map((b) => [b.id, 0]));
  for (const item of results) bucketCounts[classify(item)] += 1;
  document.getElementById("bucket-list").innerHTML = BUCKETS.filter((b) => bucketCounts[b.id] > 0)
    .map((b) => `<li><span class="badge ${bucketTone(b.id)}">${escapeHtml(b.label)}</span>（${bucketCounts[b.id]}）</li>`)
    .join("");

  const badgeCounts = Object.fromEntries(BADGE_FILTERS.map((b) => [b.id, 0]));
  for (const item of results) {
    const id = itemBadgeId(item);
    if (id) badgeCounts[id] += 1;
  }
  const badgeRows = BADGE_FILTERS.filter((b) => badgeCounts[b.id] > 0);
  const badgeBox = document.getElementById("badge-stats");
  if (!badgeRows.length) {
    badgeBox.classList.add("hidden");
  } else {
    badgeBox.classList.remove("hidden");
    document.getElementById("badge-list").innerHTML = badgeRows
      .map((b) => `<li><span class="badge ${badgeTone(b.id)}">${escapeHtml(b.label)}</span>（${badgeCounts[b.id]}）</li>`)
      .join("");
  }

  const ageCounts = Object.fromEntries(AGE_BANDS.map((b) => [b.id, 0]));
  ageCounts.none = 0;
  for (const item of results) {
    for (const id of ageBandIds(item)) ageCounts[id] = (ageCounts[id] || 0) + 1;
  }
  const ageRows = [
    ...AGE_BANDS.filter((b) => ageCounts[b.id] > 0).map((b) => `${escapeHtml(b.label)}（${ageCounts[b.id]}）`),
    ...(ageCounts.none ? [`冇資料（${ageCounts.none}）`] : []),
  ];
  document.getElementById("age-list").innerHTML = ageRows.map((row) => `<li>${row}</li>`).join("");

  const prior = snapshot.prior?.period ? `對照 ${formatPeriod(snapshot.prior.period)}` : "";
  document.getElementById("summary").classList.remove("hidden");
  document.getElementById("summary").innerHTML = `
    <div class="stat"><span>查詢人數</span><b>${results.length}</b></div>
    <div class="stat"><span>乒總上榜</span><b>${found.length}</b></div>
    <div class="stat"><span>男女比例</span><b>${genderText}</b></div>
    <div class="stat"><span>資料期數</span><b>${escapeHtml(periodLabel())}</b>${prior ? `<span class="stat-sub">${escapeHtml(prior)}</span>` : ""}</div>
  `;
}

function orderedResults() {
  const filtered = lastResults.filter(passesFilter);
  const mode = sortMode();
  const sorted = filtered.map((item) => ({ item, listIndex: lastResults.indexOf(item) }));
  if (mode === "rank") {
    sorted.sort((a, b) => compareByListRank(a.item, b.item));
  } else {
    sorted.sort((a, b) => a.listIndex - b.listIndex);
  }
  return sorted;
}

function renderResults() {
  if (!lastResults.length) return;
  buildFilters(lastResults);
  document.getElementById("breakdown").classList.remove("hidden");
  updateStats(lastResults);

  const sorted = orderedResults();
  displayResults = sorted.map(({ item }) => item);
  const mode = sortMode();

  const strengthOrder = [...lastResults]
    .sort(compareByListRank)
    .map((item, i) => [item.query, i + 1]);
  const strengthMap = new Map(strengthOrder);

  document.getElementById("results").innerHTML = sorted
    .map(({ item, listIndex }) => {
      const label = mode === "list"
        ? `貼上第 ${listIndex + 1}`
        : `實力梯級第 ${strengthMap.get(item.query)}`;
      return renderCard(item, snapshot.totals, label);
    })
    .join("") || `<p class="hint">呢組篩選冇符合嘅球員。</p>`;
  fillExportTable(displayResults);
  fillAgeVideos(document.getElementById("results"));
  const status = document.getElementById("filter-status");
  if (status) {
    const picked = [...document.querySelectorAll("#filter-box input:checked")].map((el) => el.getAttribute("data-label"));
    if (!picked.length) {
      status.textContent = `顯示全部 ${lastResults.length} 人`;
    } else {
      status.textContent = `已剔：${picked.join("、")} · 顯示 ${sorted.length}／${lastResults.length} 人`;
    }
  }
}

function openHkttaSearch(name) {
  document.getElementById("hktta-chi-name").value = name;
  document.getElementById("hktta-search").submit();
}

function setNamesEditorOpen(open, focus = false) {
  const editor = document.getElementById("names-editor");
  const compact = document.getElementById("names-compact");
  const searchBtn = document.getElementById("search-btn");
  const names = parseNames(document.getElementById("names").value);
  editor.classList.toggle("hidden", !open);
  compact.classList.toggle("hidden", open);
  searchBtn.classList.toggle("hidden", !open);
  document.getElementById("names-count").textContent = String(names.length);
  if (!open) closeSuggest();
  if (open && focus) document.getElementById("names").focus();
}

async function logSearch(names) {
  if (!canUseWorkerApi() || shareParams().skipLog || !names.length) return;
  try {
    await fetch(apiUrl("api/log"), {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ names }),
      keepalive: true,
    });
  } catch {
    // Logging must not block search.
  }
}

function setSearchStatus(text) {
  const el = document.getElementById("search-status");
  if (el) el.textContent = text || "";
}

function setSearchBusy(busy, firstWait = false) {
  const btn = document.getElementById("search-btn");
  if (!btn) return;
  btn.disabled = Boolean(busy);
  btn.textContent = busy ? "查緊…" : SEARCH_LABEL;
  const progress = document.getElementById("search-progress");
  if (progress) {
    progress.classList.toggle("hidden", !busy);
    progress.hidden = !busy;
  }
  if (busy && firstWait) {
    setSearchStatus("第一次查詢要載入資料，可能要等幾秒。");
  }
}

async function runSearch() {
  const parsed = parseNames(document.getElementById("names").value);
  if (!parsed.length) {
    lastResults = [];
    displayResults = [];
    setSearchStatus("");
    setNamesEditorOpen(true);
    document.getElementById("summary").classList.add("hidden");
    document.getElementById("breakdown").classList.add("hidden");
    document.getElementById("results").innerHTML = "";
    fillExportTable([]);
    syncShareUrl([]).catch(() => {});
    return;
  }
  const truncated = parsed.length > MAX_NAMES;
  const names = parsed.slice(0, MAX_NAMES);
  const firstWait = edgeLookup && !lookupWarmed;
  setSearchStatus(
    truncated
      ? `名單有 ${parsed.length} 人，每次最多查 ${MAX_NAMES} 個，已只查頭 ${MAX_NAMES} 個。`
      : firstWait
        ? "第一次查詢要載入資料，可能要等幾秒。"
        : "",
  );
  setSearchBusy(true, false);
  try {
    if (edgeLookup) {
      try {
        const res = await fetch(apiUrl("api/lookup"), {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ names, log: !shareParams().skipLog }),
        });
        if (!res.ok) throw new Error(res.statusText);
        applyLookupData(await res.json());
        lookupWarmed = true;
        setNamesEditorOpen(false);
        renderResults();
        syncShareUrl(names).catch(() => {});
        logSearch(names);
        return;
      } catch (err) {
        console.error(err);
        if (!snapshot.players?.length) {
          setSearchStatus("查詢服務暫時失敗。資料檔可能未更新，請稍後再試。");
          return;
        }
        edgeLookup = false;
      }
    }
    lastResults = names.map((query) => {
      const matches = findMatches(query);
      return {
        query,
        matches,
        possible: matches.length ? [] : findPossible(query),
        lcsd: findLcsd(query),
        badges: findBadges(query),
        hkttaPast: findHkttaPast(query),
        comp: findComp(query),
      };
    });
    setNamesEditorOpen(false);
    renderResults();
    syncShareUrl(names).catch(() => {});
    logSearch(names);
  } finally {
    setSearchBusy(false);
  }
}

function applyTheme(dark) {
  document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
}

function prefersDark() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function themePreference(saved = loadSettings()) {
  if (saved.theme === "light" || saved.theme === "dark" || saved.theme === "system") {
    return saved.theme;
  }
  if (Object.prototype.hasOwnProperty.call(saved, "dark")) {
    return saved.dark ? "dark" : "light";
  }
  return "system";
}

function applyThemePreference(pref) {
  if (pref === "dark") applyTheme(true);
  else if (pref === "light") applyTheme(false);
  else applyTheme(prefersDark());
}

function syncThemeRadios(pref) {
  document.querySelectorAll('input[name="theme"]').forEach((el) => {
    el.checked = el.value === pref;
  });
}

const EXPORT_HEADERS = ["姓名", "組別", "全港排名", "排名升跌", "積分", "積分升跌", "恒生章別"];

function exportBadgeLabel(item) {
  const best = bestBadge(item.badges || []);
  if (!best) return "";
  return best.passed ? badgeDisplayName(best) : `報考${badgeDisplayName(best)}`;
}

function exportMove(item) {
  const player = item.matches[0];
  if (!player) return { rank: "", points: "" };
  const all = overall(player);
  let rank = "";
  if (all && typeof all.rank === "number" && typeof all.prev === "number") {
    const diff = all.prev - all.rank;
    rank = diff > 0 ? `↑${diff}` : diff < 0 ? `↓${Math.abs(diff)}` : "持平";
  }
  const prior = priorAll(player);
  const nowPts = player.points ?? all?.points;
  let points = "";
  if (prior && typeof prior.points === "number" && typeof nowPts === "number") {
    const diff = nowPts - prior.points;
    points = diff > 0 ? `+${diff}` : diff < 0 ? String(diff) : "持平";
  }
  return { rank, points };
}

function exportRows(items) {
  return items.map((item) => {
    const rank = bestRank(item);
    const points = bestPoints(item.matches);
    const move = exportMove(item);
    return [
      item.query,
      divisionLabel(classify(item)),
      rank < 9e9 ? String(rank) : "",
      move.rank,
      points < 0 ? "" : String(points),
      move.points,
      exportBadgeLabel(item),
    ];
  });
}

function fillExportTable(items) {
  const table = document.getElementById("export-print");
  if (!table) return;
  const rows = exportRows(items);
  table.innerHTML = `<thead><tr>${EXPORT_HEADERS.map((h) => `<th>${escapeHtml(h)}</th>`).join("")}</tr></thead><tbody>${
    rows.map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell || "—")}</td>`).join("")}</tr>`).join("")
  }</tbody>`;
}

function setExportStatus(text) {
  const el = document.getElementById("export-status");
  if (el) el.textContent = text || "";
}

async function copyResultsTable() {
  const items = displayResults.length ? displayResults : orderedResults().map(({ item }) => item);
  if (!items.length) {
    setExportStatus("冇結果可以複製。");
    return;
  }
  const text = [EXPORT_HEADERS, ...exportRows(items)].map((row) => row.join("\t")).join("\n");
  try {
    await navigator.clipboard.writeText(text);
    setExportStatus("已複製表格，可貼去 Excel／試算表。");
  } catch {
    setExportStatus("複製失敗，請改用列印。");
  }
}

function printResultsTable() {
  const items = displayResults.length ? displayResults : orderedResults().map(({ item }) => item);
  if (!items.length) {
    setExportStatus("冇結果可以列印。");
    return;
  }
  fillExportTable(items);
  window.print();
}

function bootSettings() {
  const saved = loadSettings();
  const guessEl = document.getElementById("guess-gender");
  const pref = themePreference(saved);
  guessEl.checked = Boolean(saved.guessGender);
  const sort = saved.sortMode === "list" || saved.sortMode === "rank" ? saved.sortMode : "rank";
  document.querySelectorAll('input[name="sort-mode"]').forEach((el) => {
    el.checked = el.value === sort;
  });
  syncThemeRadios(pref);
  applyThemePreference(pref);

  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (event) => {
    if (themePreference() !== "system") return;
    applyTheme(event.matches);
  });

  document.getElementById("settings-btn").addEventListener("click", (event) => {
    event.stopPropagation();
    document.getElementById("settings-panel").classList.toggle("hidden");
  });
  document.addEventListener("click", (event) => {
    const box = document.querySelector(".settings");
    if (!box.contains(event.target)) {
      document.getElementById("settings-panel").classList.add("hidden");
    }
  });
  document.querySelectorAll('input[name="theme"]').forEach((el) => {
    el.addEventListener("change", () => {
      if (!el.checked) return;
      saveSettings({ theme: el.value });
      applyThemePreference(el.value);
    });
  });
  guessEl.addEventListener("change", () => {
    saveSettings({ guessGender: guessEl.checked });
    renderResults();
  });
}

async function loadPublishedMeta() {
  try {
    const res = await fetch(dataUrl("meta.json"), { headers: { Accept: "application/json" } });
    if (!res.ok) return false;
    const data = await res.json();
    if (!data || !Number.isFinite(data.hktta)) return false;
    applyMeta(data);
    return true;
  } catch {
    return false;
  }
}

async function loadEdgeMeta() {
  try {
    const res = await fetch(apiUrl("api/meta"), { headers: { Accept: "application/json" } });
    if (!res.ok) return false;
    const data = await res.json();
    if (!data || !Number.isFinite(data.hktta)) return false;
    applyMeta(data);
    return true;
  } catch {
    return false;
  }
}

async function detectEdgeLookup() {
  if (/github\.io$/i.test(location.hostname)) return false;
  try {
    const res = await fetch(apiUrl("api/lookup"), { method: "GET" });
    return res.status === 405 || res.ok;
  } catch {
    return false;
  }
}

async function bootLocal(shared) {
  const meta = document.getElementById("data-meta");
  try {
    const rankRes = await fetch(dataUrl("rankings.json"));
    if (!rankRes.ok) throw new Error(rankRes.statusText);
    snapshot = await rankRes.json();
    indexPlayers();
    buildScoredRanks();
    renderDataMeta();
  } catch (err) {
    meta.textContent = "排名資料載入失敗。請先執行 python scripts/fetch_rankings.py";
    console.error(err);
    return false;
  }
  bindUi();
  if (shared.length) await runSearch();
  try {
    const [lcsdRes, ageMapRes, badgeRes, histRes, compRes] = await Promise.all([
      fetch(dataUrl("lcsd.json")),
      fetch(dataUrl("lcsd_age_maps.json")),
      fetch(`${dataUrl("badges.json")}?v=20261118l`),
      fetch(dataUrl("hktta_history.json")),
      fetch(dataUrl("comp.json")),
      loadMatchVideos(),
    ]);
    if (lcsdRes.ok) lcsdIndex = await lcsdRes.json();
    if (ageMapRes.ok) lcsdAgeMaps = await ageMapRes.json();
    if (badgeRes.ok) badgeIndex = await badgeRes.json();
    if (histRes.ok) hkttaHistory = await histRes.json();
    if (compRes.ok) compIndex = await compRes.json();
    indexLcsdDocCodes();
    if (!(await loadNameStats())) buildNameStats();
    buildSuggestIndex();
    renderDataMeta();
    if (!document.getElementById("rank-board")?.hidden) renderRankBoard();
    if (rankDetailName) renderRankDetail(rankDetailName);
    if (lastResults.length) {
      lastResults = lastResults.map((item) => ({
        ...item,
        lcsd: findLcsd(item.query),
        badges: findBadges(item.query),
        hkttaPast: findHkttaPast(item.query),
        comp: findComp(item.query),
      }));
      renderResults();
    }
  } catch (err) {
    console.error(err);
  }
  return true;
}

async function boot() {
  bootSettings();
  loadSuggestCounts();
  const shared = await readSharedNames();
  if (shared.length) {
    document.getElementById("names").value = shared.join("\n");
    setNamesEditorOpen(false);
  }
  const [hasMeta, hasEdge] = await Promise.all([loadPublishedMeta(), detectEdgeLookup()]);
  edgeLookup = hasEdge;
  if (edgeLookup) {
    if (!hasMeta) await loadEdgeMeta();
    renderDataMeta();
    bindUi();
    loadRankBoard();
    const extras = Promise.all([
      fetch(dataUrl("lcsd_age_maps.json")).then((res) => (res.ok ? res.json() : null)).catch(() => null),
      loadNameStats(),
      loadMatchVideos(),
    ]);
    const searching = shared.length ? runSearch() : null;
    const [ageMaps] = await extras;
    if (ageMaps) lcsdAgeMaps = ageMaps;
    if (searching) await searching;
    if (lastResults.length) renderResults();
    return;
  }
  if (hasMeta) renderDataMeta();
  await bootLocal(shared);
}

const SUGGEST_SKIP = new Set([
  "冠軍", "亞軍", "季軍", "殿軍", "單打", "雙打", "混合", "男子", "女子",
  "不限", "歲或以上", "歲或以下", "時至晚上",
]);
let suggestIndex = [];
let suggestHktta = new Set();
let suggestCounts = new Map();
let suggestHits = [];
let suggestPick = 0;
let suggestRange = { start: 0, end: 0 };
let suggestComposing = false;
let suggestSkipPaste = false;

function cleanSuggestName(name) {
  const text = String(name || "").replace(/^\*\s*/, "").replace(/\s+/g, "");
  const chars = [...text];
  if (chars.length < 2 || chars.length > 5 || SUGGEST_SKIP.has(text)) return "";
  const han = chars.every((ch) => {
    const cp = ch.codePointAt(0);
    return (cp >= 0x3400 && cp <= 0x9fff) || (cp >= 0x20000 && cp <= 0x3ffff);
  });
  return han ? text : "";
}

function addSuggestName(bag, hktta, name, onHktta) {
  const text = cleanSuggestName(name);
  if (!text || bag.has(text)) return;
  bag.add(text);
  if (onHktta) hktta.add(text);
}

function buildSuggestIndex() {
  const bag = new Set();
  const hktta = new Set();
  for (const player of snapshot.players || []) addSuggestName(bag, hktta, player.name, true);
  for (const name of Object.keys(hkttaHistory.players || {})) addSuggestName(bag, hktta, name, true);
  for (const name of Object.keys(lcsdIndex.players || {})) addSuggestName(bag, hktta, name, false);
  for (const name of Object.keys(badgeIndex.players || {})) addSuggestName(bag, hktta, name, false);
  for (const name of Object.keys(compIndex.players || {})) addSuggestName(bag, hktta, name, false);
  suggestHktta = hktta;
  suggestIndex = [...bag];
}

async function loadSuggestCounts() {
  const urls = [apiUrl("api/name-hits")];
  if (!/hktt\.henrylok\.me$/i.test(location.hostname)) urls.push("https://hktt.henrylok.me/api/name-hits");
  for (const url of urls) {
    try {
      const res = await fetch(url);
      if (!res.ok) continue;
      const data = await res.json();
      const next = new Map();
      for (const [name, count] of Object.entries(data.counts || {})) {
        const key = normalizeName(name);
        const n = Number(count);
        if (!key || !n) continue;
        next.set(key, (next.get(key) || 0) + n);
      }
      suggestCounts = next;
      return;
    } catch {
      // Try the next log source.
    }
  }
}

function suggestFor(line) {
  const prefix = normalizeName(line);
  if ([...prefix].length < 1 || !suggestIndex.length) return [];
  const hits = [];
  for (const name of suggestIndex) {
    if (name.startsWith(prefix) && name !== prefix) hits.push(name);
  }
  hits.sort((a, b) => {
    const count = (suggestCounts.get(b) || 0) - (suggestCounts.get(a) || 0);
    if (count) return count;
    if (a.length !== b.length) return a.length - b.length;
    const rank = (suggestHktta.has(a) ? 0 : 1) - (suggestHktta.has(b) ? 0 : 1);
    if (rank) return rank;
    return a.localeCompare(b, "zh-HK");
  });
  return hits.slice(0, 8);
}

function closeSuggest() {
  const menu = document.getElementById("name-suggest");
  const box = document.getElementById("names");
  suggestHits = [];
  if (!menu) return;
  menu.innerHTML = "";
  menu.hidden = true;
  menu.classList.add("hidden");
  if (box) box.setAttribute("aria-expanded", "false");
}

function paintSuggestPick() {
  const menu = document.getElementById("name-suggest");
  if (!menu) return;
  [...menu.querySelectorAll("button")].forEach((btn, i) => {
    const on = i === suggestPick;
    btn.setAttribute("aria-selected", on ? "true" : "false");
  });
}

function lineAt(text, pos) {
  const start = text.lastIndexOf("\n", Math.max(0, pos - 1)) + 1;
  let end = text.indexOf("\n", pos);
  if (end < 0) end = text.length;
  return { start, end };
}

function refreshSuggest() {
  const box = document.getElementById("names");
  if (!box || suggestComposing) return;
  const text = box.value;
  const left = lineAt(text, box.selectionStart);
  const right = lineAt(text, box.selectionEnd);
  if (left.start !== right.start) {
    closeSuggest();
    return;
  }
  const hits = suggestFor(text.slice(left.start, left.end).trim());
  if (!hits.length) {
    closeSuggest();
    return;
  }
  suggestHits = hits;
  suggestPick = 0;
  suggestRange = left;
  const prefix = normalizeName(text.slice(left.start, left.end).trim());
  const prefixChars = [...prefix].length;
  const menu = document.getElementById("name-suggest");
  menu.innerHTML = hits.map((name, i) => {
    const chars = [...name];
    const head = escapeHtml(chars.slice(0, prefixChars).join(""));
    const tail = escapeHtml(chars.slice(prefixChars).join(""));
    return `<button type="button" role="option" data-i="${i}" aria-selected="${i === 0 ? "true" : "false"}"><b>${head}</b>${tail}</button>`;
  }).join("");
  menu.hidden = false;
  menu.classList.remove("hidden");
  box.setAttribute("aria-expanded", "true");
}

function applySuggest(name) {
  const box = document.getElementById("names");
  if (!box || !name) return;
  const text = box.value;
  const next = `${text.slice(0, suggestRange.start)}${name}${text.slice(suggestRange.end)}`;
  const caret = suggestRange.start + name.length;
  box.value = next;
  box.setSelectionRange(caret, caret);
  closeSuggest();
  box.focus();
}

function bindNameSuggest() {
  const box = document.getElementById("names");
  const menu = document.getElementById("name-suggest");
  if (!box || !menu || box.dataset.suggestBound) return;
  box.dataset.suggestBound = "1";
  box.addEventListener("compositionstart", () => {
    suggestComposing = true;
    closeSuggest();
  });
  box.addEventListener("compositionend", () => {
    suggestComposing = false;
    refreshSuggest();
  });
  box.addEventListener("paste", (event) => {
    const text = event.clipboardData?.getData("text") || "";
    if (/[\r\n]/.test(text)) suggestSkipPaste = true;
  });
  box.addEventListener("input", () => {
    if (suggestSkipPaste) {
      suggestSkipPaste = false;
      closeSuggest();
      return;
    }
    refreshSuggest();
  });
  box.addEventListener("keyup", (event) => {
    if (event.key === "ArrowUp" || event.key === "ArrowDown" || event.key === "ArrowLeft" || event.key === "ArrowRight") {
      if (menu.hidden) refreshSuggest();
    }
  });
  box.addEventListener("keydown", (event) => {
    if (event.isComposing || event.keyCode === 229) return;
    const open = !menu.hidden && suggestHits.length;
    if (event.key === "Escape") {
      if (open) {
        event.preventDefault();
        closeSuggest();
      }
      return;
    }
    if (!open) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      suggestPick = (suggestPick + step + suggestHits.length) % suggestHits.length;
      paintSuggestPick();
    } else if (event.key === "Enter") {
      event.preventDefault();
      applySuggest(suggestHits[suggestPick]);
    }
  });
  menu.addEventListener("mousedown", (event) => {
    const btn = event.target.closest("button");
    if (!btn) return;
    event.preventDefault();
    applySuggest(suggestHits[Number(btn.dataset.i)]);
  });
  document.addEventListener("mousedown", (event) => {
    if (event.target === box || menu.contains(event.target)) return;
    closeSuggest();
  });
}

const RANK_DIVISION = {
  "hktta-a": "甲組",
  "hktta-b": "乙組",
  "hktta-c": "丙組",
  "hktta-d": "丁組",
  "hktta-e": "戊組",
};
const RANK_ROW_H = 40;
let rankDetailName = "";
let rankNameTimer = 0;
let rankBuildTimer = 0;
let rankBoardRows = null;
let rankBoardState = "";
let rankPeople = null;
let rankPeopleStamp = "";
let rankShownRows = [];
let rankWindowKey = "";
let rankPainting = false;

function rankPoints(player, row) {
  if (typeof row?.points === "number") return row.points;
  if (typeof player.points === "number") return player.points;
  return null;
}

// Prospectus lines, clubs, and schools are stored under the same name keys as players.
const RANK_NOT_NAME = /歲|組別|冠軍|亞軍|季軍|殿軍|單打|雙打|混合|男子|女子|不限|時至|晚上|或以上|或以下|次數|比賽|學校|中心|教練|分區|姓名|球會|機構|乒乓|總會|康文|選手|球員|隊伍|備註|合計|局數|場數|輪空|種子|主辦|報名|上午|下午|時間|電話|章程|賽程|賽事|項目|年齡|性別|公開|青少年|參加|成績|編號|日期|地點|棄權|表格|規則|地址|填寫|分別|以下|以上|個人|注意|決賽|初賽|複賽|混雙|團體|中文|英文|附件|不適用|取消|香港|中國|代表|其他|日及|由各|文件|資料|活動|報到|抽籤|繳費|聲明|候補|先進|成年|申請|兒童|學生|公眾|系統|用戶|名額|羽毛球|網球|獎項|獎盃|希望之星|明日之星|小組|優勝|體育|大學|書院|小學|中學|幼稚園|會所|的|及|或|須|並|事務|分齡|賽會|聯會|運動會|全運|居住|人士/;

function rankPersonName(name) {
  const text = String(name || "").replace(/^\*\s*/, "").replace(/\s+/g, "");
  if (!text || RANK_NOT_NAME.test(text)) return "";
  if (text.endsWith("區") || (text.includes("區") && !text.startsWith("區"))) return "";
  if (/[署館街樓]$/.test(text)) return "";
  const chars = [...text];
  if (chars.length < 2) return "";
  const han = chars.every((ch) => {
    const cp = ch.codePointAt(0);
    return (cp >= 0x3400 && cp <= 0x9fff) || (cp >= 0x20000 && cp <= 0x3ffff);
  });
  if (han) return chars.length <= 5 ? text : "";
  return /^[A-Za-z][A-Za-z.'-]{1,40}$/.test(text) ? text : "";
}

function rankPerson(name) {
  const text = String(name || "").trim();
  if (!rankPersonName(text)) return null;
  const key = normalizeName(text);
  if (!key) return null;
  return { key, name: text };
}

function lcsdHasPlayerRecord(recs) {
  return (recs || []).some((rec) => rec && rec.kind && rec.kind !== "prospectus");
}

function rankEntryFromBoard(row) {
  const name = String(row?.n || "");
  const key = normalizeName(name);
  if (!key) return null;
  const rankings = {};
  for (const [group, triple] of Object.entries(row.r || {})) {
    if (!Array.isArray(triple) || typeof triple[0] !== "number") continue;
    rankings[group] = {
      rank: triple[0],
      prev: typeof triple[1] === "number" ? triple[1] : null,
      points: typeof triple[2] === "number" ? triple[2] : null,
    };
  }
  const org = Array.isArray(row.o) ? row.o : [];
  const player = Object.keys(rankings).length
    ? {
        name,
        gender: row.g || "",
        coach: org[0] || "",
        club: org[1] || "",
        school: org[2] || "",
        points: rankings.ALL?.points ?? null,
        rankings,
      }
    : null;
  return {
    key,
    name,
    gender: row.g || "",
    player,
    ageText: row.a || "",
    lcsdText: row.l || "",
    badgeText: row.b || "",
    past: row.p || {},
  };
}

// Public pages load this summary instead of the full ranking, LCSD, and badge archives.
async function loadRankBoard() {
  rankBoardState = "loading";
  try {
    const res = await fetch(`${dataUrl("rank_board.json")}?v=20261202y`);
    if (!res.ok) throw new Error(res.statusText);
    const data = await res.json();
    const people = [];
    const names = [];
    const hktta = new Set();
    for (const row of data.rows || []) {
      const entry = rankEntryFromBoard(row);
      if (!entry) continue;
      people.push(entry);
      names.push(entry.name);
      if (entry.player || Object.keys(entry.past).length) hktta.add(entry.name);
    }
    rankBoardRows = people;
    rankBoardState = "ready";
    if (!suggestIndex.length) {
      suggestIndex = names;
      suggestHktta = hktta;
    }
    if (!document.getElementById("rank-board")?.hidden) renderRankBoard();
  } catch (err) {
    rankBoardState = "error";
    console.error(err);
    if (!document.getElementById("rank-board")?.hidden) renderRankBoard();
  }
}

function rankDirectory() {
  if (edgeLookup && rankBoardRows) return rankBoardRows;
  const stamp = [
    snapshot?.players?.length || 0,
    Object.keys(lcsdIndex.players || {}).length,
    Object.keys(badgeIndex.players || {}).length,
    Object.keys(hkttaHistory.players || {}).length,
    Object.keys(compIndex.players || {}).length,
  ].join(":");
  if (rankPeople && rankPeopleStamp === stamp) return rankPeople;
  const byKey = new Map();
  const ensure = (name) => {
    const made = rankPerson(name);
    if (!made) return null;
    let entry = byKey.get(made.key);
    if (!entry) {
      entry = { key: made.key, name: made.name, player: null, gender: "" };
      byKey.set(made.key, entry);
    }
    return entry;
  };
  for (const player of snapshot.players || []) {
    const entry = ensure(player.name);
    if (!entry) continue;
    const next = overall(player)?.rank;
    const prev = entry.player ? overall(entry.player)?.rank : null;
    if (!entry.player || (typeof next === "number" && (typeof prev !== "number" || next < prev))) {
      entry.player = player;
      entry.name = player.name;
    }
    if (player.gender === "M" || player.gender === "F") entry.gender = player.gender;
  }
  for (const [name, recs] of Object.entries(lcsdIndex.players || {})) {
    if (!lcsdHasPlayerRecord(recs)) continue;
    const entry = ensure(name);
    if (!entry || entry.gender) continue;
    for (const rec of recs || []) {
      const group = String(rec.group || "");
      const event = String(rec.event || "");
      if (group.startsWith("F") || event.includes("女子")) entry.gender = "F";
      else if (group.startsWith("M") || event.includes("男子")) entry.gender = "M";
      if (entry.gender) break;
    }
  }
  for (const [name, raw] of Object.entries(hkttaHistory.players || {})) {
    const entry = ensure(name);
    if (!entry || entry.gender) continue;
    const first = Array.isArray(raw) ? raw[0] : null;
    const gender = Array.isArray(first) ? first[1] : first?.gender;
    if (gender === "M" || gender === "F") entry.gender = gender;
  }
  for (const name of Object.keys(badgeIndex.players || {})) ensure(name);
  for (const name of Object.keys(compIndex.players || {})) ensure(name);
  rankPeople = [...byKey.values()];
  rankPeopleStamp = stamp;
  return rankPeople;
}

function filteredRankRows() {
  const gender = document.getElementById("rank-gender")?.value || "";
  const group = document.getElementById("rank-group")?.value || "ALL";
  const division = document.getElementById("rank-division")?.value || "";
  const needle = normalizeName(document.getElementById("rank-name")?.value || "");
  const rows = [];
  for (const entry of rankDirectory()) {
    const player = entry.player;
    const ranking = player?.rankings?.[group];
    const row = ranking && typeof ranking.rank === "number" ? ranking : null;
    if (gender && entry.gender !== gender) continue;
    if (division && (!player || hkttaDivision(player) !== division)) continue;
    rows.push({ entry, row });
  }
  rows.sort((a, b) => {
    const ar = a.row?.rank;
    const br = b.row?.rank;
    const aRanked = typeof ar === "number";
    const bRanked = typeof br === "number";
    if (aRanked !== bRanked) return aRanked ? -1 : 1;
    if (aRanked && ar !== br) return ar - br;
    // Men and women each restart at 1, so an unfiltered list keeps the two number-1s together.
    if (aRanked && !gender && a.entry.gender !== b.entry.gender) return a.entry.gender === "M" ? -1 : 1;
    return a.entry.name.localeCompare(b.entry.name, "zh-HK");
  });
  const matched = needle ? rows.filter((item) => item.entry.key.includes(needle)) : rows;
  if (needle) {
    matched.sort((a, b) => (suggestCounts.get(b.entry.key) || 0) - (suggestCounts.get(a.entry.key) || 0));
  }
  if (needle || matched.length <= 100) return { rows: matched, limited: false };
  return { rows: matched.slice(0, 100), limited: true };
}

function closeRankDialog() {
  const dialog = document.getElementById("rank-dialog");
  const detail = document.getElementById("rank-detail");
  rankDetailName = "";
  if (detail) detail.innerHTML = "";
  if (dialog?.open) dialog.close();
}

async function renderRankDetail(name) {
  const dialog = document.getElementById("rank-dialog");
  const detail = document.getElementById("rank-detail");
  if (!dialog || !detail) return;
  if (!name) {
    closeRankDialog();
    return;
  }
  rankDetailName = name;
  if (edgeLookup) {
    detail.innerHTML = `<p class="muted">載入緊…</p>`;
    if (!dialog.open) dialog.showModal();
    try {
      const res = await fetch(apiUrl("api/lookup"), {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ names: [name] }),
      });
      if (!res.ok) throw new Error(res.statusText);
      const data = await res.json();
      if (rankDetailName !== name) return;
      if (!snapshot) snapshot = {};
      if (data.totals) snapshot.totals = data.totals;
      if (data.period) snapshot.period = data.period;
      if (data.updated) snapshot.updated = data.updated;
      const item = (data.results || [])[0] || {
        query: name,
        matches: [],
        possible: [],
        lcsd: [],
        badges: [],
        hkttaPast: [],
        comp: [],
      };
      detail.innerHTML = renderCard(item, snapshot.totals, "");
      fillAgeVideos(detail);
    } catch (err) {
      console.error(err);
      if (rankDetailName === name) detail.innerHTML = `<p>資料暫時載入唔到。</p>`;
    }
    return;
  }
  const matches = findMatches(name);
  const item = {
    query: name,
    matches,
    possible: matches.length ? [] : findPossible(name),
    lcsd: findLcsd(name),
    badges: findBadges(name),
    hkttaPast: findHkttaPast(name),
    comp: findComp(name),
  };
  detail.innerHTML = renderCard(item, snapshot.totals, "");
  fillAgeVideos(detail);
  if (!dialog.open) dialog.showModal();
}

function rankMoveText(row) {
  if (!row || typeof row.rank !== "number") return "";
  if (typeof row.prev !== "number") return "新上榜";
  const diff = row.prev - row.rank;
  if (diff > 0) return `↑${diff}`;
  if (diff < 0) return `↓${Math.abs(diff)}`;
  return "持平";
}

function rankPastNumber(name, group, past) {
  if (past) {
    if (typeof past[group] === "number") return past[group];
    if (typeof past.ALL === "number") return past.ALL;
    return null;
  }
  const rows = findHkttaPast(name).filter((row) => typeof row.rank === "number");
  const sameGroup = rows.filter((row) => row.group === group);
  const pool = sameGroup.length ? sameGroup : rows.filter((row) => row.group === "ALL");
  if (!pool.length) return null;
  pool.sort((a, b) => String(b.period).localeCompare(String(a.period)));
  return pool[0].rank;
}

function rankListText(item, genderFilter) {
  const entry = item.entry;
  const genderMark = entry.gender === "F" ? "女" : entry.gender === "M" ? "男" : "";
  const prefix = genderFilter ? "" : genderMark;
  if (item.row && typeof item.row.rank === "number") {
    return prefix ? `${prefix} ${item.row.rank}` : String(item.row.rank);
  }
  const group = document.getElementById("rank-group")?.value || "ALL";
  const past = rankPastNumber(entry.name, group, entry.past);
  if (typeof past === "number") {
    const text = `過往第 ${past}`;
    return prefix ? `${prefix} ${text}` : text;
  }
  return "未上榜";
}

function rankAgeText(entry) {
  if (typeof entry.ageText === "string") return entry.ageText;
  const item = {
    query: entry.name,
    matches: entry.player ? [entry.player] : findMatches(entry.name),
    lcsd: findLcsd(entry.name),
    hkttaPast: findHkttaPast(entry.name),
    comp: findComp(entry.name),
    badges: [],
  };
  const resolved = resolvedAge(item);
  if (!resolved || resolved.estimated || !resolved.label) return "";
  return resolved.label;
}

function rankBadgeText(name) {
  const best = bestBadge(findBadges(name));
  if (!best) return "";
  const label = badgeDisplayName(best);
  if (!label) return "";
  return best.passed ? label : `報考${label}`;
}

function rankLcsdText(name) {
  const records = visibleLcsdRecords(findLcsd(name));
  if (!records.length) return "";
  const latest = latestLcsdResult(records);
  if (latest) {
    return [latest.district, latest.year, lcsdPlaceLabel(latest.place)].filter(Boolean).join(" ");
  }
  const year = String(records[0].year || "");
  const districts = [];
  for (const rec of records) {
    if (String(rec.year || "") !== year) continue;
    const district = rec.district || "";
    if (district && !districts.includes(district)) districts.push(district);
  }
  return [districts.join("、"), year].filter(Boolean).join(" ");
}

function rankRowHtml(item, genderFilter) {
  const entry = item.entry;
  const row = item.row;
  const player = entry.player;
  const points = row ? rankPoints(player, row) : null;
  const division = player ? (RANK_DIVISION[hkttaDivision(player)] || "") : "";
  const rankText = rankListText(item, genderFilter);
  const lcsd = typeof entry.lcsdText === "string" ? entry.lcsdText : rankLcsdText(entry.name);
  const badge = typeof entry.badgeText === "string" ? entry.badgeText : rankBadgeText(entry.name);
  return `<tr>
    <td>${escapeHtml(rankText)}</td>
    <td><button type="button" class="rank-name" data-rank-name="${escapeHtml(entry.name)}">${escapeHtml(entry.name)}</button></td>
    <td>${points == null ? "" : points}</td>
    <td>${escapeHtml(division)}</td>
    <td>${escapeHtml(rankAgeText(entry))}</td>
    <td class="rank-org">${escapeHtml(player?.coach || "")}</td>
    <td class="rank-org">${escapeHtml(player?.club || "")}</td>
    <td class="rank-org">${escapeHtml(player?.school || "")}</td>
    <td class="${rankMoveClass(row?.rank, row?.prev)}">${escapeHtml(rankMoveText(row))}</td>
    <td class="rank-extra">${escapeHtml(lcsd)}</td>
    <td class="rank-extra">${escapeHtml(badge)}</td>
  </tr>`;
}

function paintRankWindow() {
  if (rankPainting) return;
  const body = document.getElementById("rank-rows");
  const wrap = document.querySelector(".rank-table-wrap");
  if (!body || !wrap) return;
  const total = rankShownRows.length;
  if (!total) {
    rankWindowKey = "";
    body.innerHTML = `<tr><td colspan="11">冇符合的球員。</td></tr>`;
    return;
  }
  const view = wrap.clientHeight || 640;
  const start = Math.max(0, Math.floor(wrap.scrollTop / RANK_ROW_H) - 8);
  const end = Math.min(total, Math.ceil((wrap.scrollTop + view) / RANK_ROW_H) + 8);
  const key = `${start}:${end}:${total}`;
  if (key === rankWindowKey) return;
  rankWindowKey = key;
  const genderFilter = document.getElementById("rank-gender")?.value || "";
  const html = [];
  const top = start * RANK_ROW_H;
  const bottom = (total - end) * RANK_ROW_H;
  if (top) html.push(`<tr class="rank-pad"><td colspan="11"><div style="height:${top}px"></div></td></tr>`);
  for (let i = start; i < end; i += 1) html.push(rankRowHtml(rankShownRows[i], genderFilter));
  if (bottom) html.push(`<tr class="rank-pad"><td colspan="11"><div style="height:${bottom}px"></div></td></tr>`);
  const saved = wrap.scrollTop;
  rankPainting = true;
  body.innerHTML = html.join("");
  if (wrap.scrollTop !== saved) wrap.scrollTop = saved;
  rankPainting = false;
}

function renderRankBoard() {
  const status = document.getElementById("rank-status");
  const body = document.getElementById("rank-rows");
  if (!status || !body) return;
  const hasSources = (snapshot?.players || []).length || Object.keys(lcsdIndex.players || {}).length;
  if (!hasSources && !(edgeLookup && rankBoardRows)) {
    status.textContent = rankBoardState === "error" ? "全部名單載入失敗。" : "全部名單載入緊。";
    body.innerHTML = "";
    return;
  }
  status.textContent = "整理緊名單…";
  clearTimeout(rankBuildTimer);
  rankBuildTimer = setTimeout(() => {
    const group = document.getElementById("rank-group")?.value || "ALL";
    const groupLabel = group === "ALL" ? "全港" : group;
    const filtered = filteredRankRows();
    rankShownRows = filtered.rows;
    const countLabel = filtered.limited ? "頭 100 人" : `共 ${rankShownRows.length} 人`;
    status.textContent = `${groupLabel}名次 · ${countLabel}`;
    const wrap = document.querySelector(".rank-table-wrap");
    if (wrap) wrap.scrollTop = 0;
    rankWindowKey = "";
    paintRankWindow();
  }, 0);
}

function showView(view) {
  const searchOn = view !== "rank";
  const search = document.getElementById("search-panel");
  const rank = document.getElementById("rank-board");
  if (search) {
    search.classList.toggle("hidden", !searchOn);
    search.hidden = !searchOn;
  }
  if (rank) {
    rank.classList.toggle("hidden", searchOn);
    rank.hidden = searchOn;
  }
  document.getElementById("tab-search")?.setAttribute("aria-selected", searchOn ? "true" : "false");
  document.getElementById("tab-rank")?.setAttribute("aria-selected", searchOn ? "false" : "true");
  for (const id of ["summary", "breakdown"]) {
    const el = document.getElementById(id);
    if (!el) continue;
    const show = searchOn && lastResults.length > 0;
    el.classList.toggle("hidden", !show);
  }
  const results = document.getElementById("results");
  if (results) results.classList.toggle("hidden", !searchOn);
  if (searchOn) closeRankDialog();
  if (!searchOn) renderRankBoard();
}

function resetRankPage() {
  closeRankDialog();
  renderRankBoard();
}

function bindRankSuggest() {
  const box = document.getElementById("rank-name");
  const menu = document.getElementById("rank-suggest");
  if (!box || !menu || box.dataset.suggestBound) return;
  box.dataset.suggestBound = "1";
  let hits = [];
  let pick = 0;
  let composing = false;
  const close = () => {
    hits = [];
    menu.innerHTML = "";
    menu.hidden = true;
    menu.classList.add("hidden");
    box.setAttribute("aria-expanded", "false");
  };
  const paint = () => {
    [...menu.querySelectorAll("button")].forEach((btn, i) => {
      btn.setAttribute("aria-selected", i === pick ? "true" : "false");
    });
  };
  const open = () => {
    if (composing) return;
    const prefix = normalizeName(box.value.trim());
    hits = suggestFor(box.value.trim());
    if (!hits.length) {
      close();
      return;
    }
    pick = 0;
    const prefixChars = [...prefix].length;
    menu.innerHTML = hits.map((name, i) => {
      const chars = [...name];
      const head = escapeHtml(chars.slice(0, prefixChars).join(""));
      const tail = escapeHtml(chars.slice(prefixChars).join(""));
      return `<button type="button" role="option" data-i="${i}" aria-selected="${i === 0 ? "true" : "false"}"><b>${head}</b>${tail}</button>`;
    }).join("");
    menu.hidden = false;
    menu.classList.remove("hidden");
    box.setAttribute("aria-expanded", "true");
  };
  const choose = (name) => {
    if (!name) return;
    box.value = name;
    close();
    box.dispatchEvent(new Event("input", { bubbles: true }));
    box.focus();
  };
  box.addEventListener("compositionstart", () => {
    composing = true;
    close();
  });
  box.addEventListener("compositionend", () => {
    composing = false;
    open();
  });
  box.addEventListener("input", open);
  box.addEventListener("keydown", (event) => {
    if (event.isComposing || event.keyCode === 229) return;
    const showing = !menu.hidden && hits.length;
    if (event.key === "Escape") {
      if (showing) {
        event.preventDefault();
        close();
      }
      return;
    }
    if (!showing) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      pick = (pick + step + hits.length) % hits.length;
      paint();
    } else if (event.key === "Enter") {
      event.preventDefault();
      choose(hits[pick]);
    }
  });
  menu.addEventListener("mousedown", (event) => {
    const btn = event.target.closest("button");
    if (!btn) return;
    event.preventDefault();
    choose(hits[Number(btn.dataset.i)]);
  });
  document.addEventListener("mousedown", (event) => {
    if (event.target === box || menu.contains(event.target)) return;
    close();
  });
}

function bindRankBoard() {
  document.getElementById("tab-search")?.addEventListener("click", () => showView("search"));
  document.getElementById("tab-rank")?.addEventListener("click", () => showView("rank"));
  for (const id of ["rank-gender", "rank-group", "rank-division"]) {
    document.getElementById(id)?.addEventListener("change", resetRankPage);
  }
  document.getElementById("rank-name")?.addEventListener("input", () => {
    clearTimeout(rankNameTimer);
    rankNameTimer = setTimeout(resetRankPage, 150);
  });
  document.querySelector(".rank-table-wrap")?.addEventListener("scroll", () => {
    paintRankWindow();
  }, { passive: true });
  document.getElementById("rank-rows")?.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-rank-name]");
    if (!btn) return;
    renderRankDetail(btn.getAttribute("data-rank-name"));
  });
  const dialog = document.getElementById("rank-dialog");
  dialog?.addEventListener("click", (event) => {
    if (event.target === dialog) closeRankDialog();
  });
  dialog?.addEventListener("close", () => {
    rankDetailName = "";
    const detail = document.getElementById("rank-detail");
    if (detail) detail.innerHTML = "";
  });
  document.getElementById("rank-detail")?.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-hktta]");
    if (!btn) return;
    openHkttaSearch(btn.getAttribute("data-hktta"));
  });
}

function bindUi() {
  bindNameSuggest();
  bindRankSuggest();
  bindRankBoard();
  document.getElementById("search-btn").addEventListener("click", runSearch);
  document.getElementById("edit-names-btn")?.addEventListener("click", () => setNamesEditorOpen(true, true));
  document.getElementById("share-btn")?.addEventListener("click", copyShareLink);
  document.getElementById("copy-table-btn")?.addEventListener("click", copyResultsTable);
  document.getElementById("print-btn")?.addEventListener("click", printResultsTable);
  document.getElementById("clear-btn").addEventListener("click", () => {
    document.getElementById("names").value = "";
    closeSuggest();
    lastResults = [];
    displayResults = [];
    setShareStatus("");
    setSearchStatus("");
    setExportStatus("");
    fillExportTable([]);
    syncShareUrl([]);
    setNamesEditorOpen(true, true);
    document.getElementById("summary").classList.add("hidden");
    document.getElementById("breakdown").classList.add("hidden");
    document.getElementById("results").innerHTML = "";
  });
  document.getElementById("breakdown").addEventListener("change", (event) => {
    if (event.target.matches("input[name='sort-mode']")) {
      saveSettings({ sortMode: event.target.value });
    }
    if (event.target.matches("input")) renderResults();
  });
  document.getElementById("breakdown").addEventListener("click", (event) => {
    if (event.target.id !== "clear-filters") return;
    document.querySelectorAll("#filter-box input:checked").forEach((el) => {
      el.checked = false;
    });
    renderResults();
  });
  document.getElementById("results").addEventListener("click", (event) => {
    const btn = event.target.closest("[data-hktta]");
    if (!btn) return;
    openHkttaSearch(btn.getAttribute("data-hktta"));
  });
}

boot();
