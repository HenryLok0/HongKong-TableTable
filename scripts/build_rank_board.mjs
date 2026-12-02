// Builds data/rank_board.json from the same card rules as assets/app.js.
// The public site loads this file instead of the full ranking archives.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const appSrc = fs
  .readFileSync(path.join(root, "assets", "app.js"), "utf8")
  .replace(/\nboot\(\);\s*$/, "\n");

const document = {
  getElementById() {
    return null;
  },
  querySelector() {
    return null;
  },
  documentElement: { setAttribute() {} },
};
const windowStub = {
  matchMedia() {
    return { matches: false };
  },
};
const localStorageStub = {
  getItem() {
    return null;
  },
  setItem() {},
};

const api = new Function(
  "document",
  "window",
  "localStorage",
  "navigator",
  "fetch",
  "location",
  `${appSrc}
function newestPastRanks(name) {
  const rows = findHkttaPast(name).filter((row) => typeof row.rank === "number");
  const newest = {};
  for (const row of rows) {
    const group = row.group || "ALL";
    const prev = newest[group];
    if (!prev || String(row.period) > String(prev.period)) newest[group] = row;
  }
  const past = {};
  for (const [group, row] of Object.entries(newest)) past[group] = row.rank;
  return past;
}
function buildRows() {
  indexPlayers();
  buildScoredRanks();
  indexLcsdDocCodes();
  const rows = [];
  for (const entry of rankDirectory()) {
    const player = entry.player;
    const ranks = {};
    if (player) {
      for (const group of GROUP_ORDER) {
        const row = player.rankings?.[group];
        if (!row || typeof row.rank !== "number") continue;
        const points = typeof row.points === "number" ? row.points : player.points;
        ranks[group] = [row.rank, typeof row.prev === "number" ? row.prev : null, typeof points === "number" ? points : null];
      }
    }
    const org = [player?.coach || "", player?.club || "", player?.school || ""];
    const past = newestPastRanks(entry.name);
    const item = { n: entry.name };
    if (entry.gender === "M" || entry.gender === "F") item.g = entry.gender;
    if (Object.keys(ranks).length) item.r = ranks;
    if (org.some(Boolean)) item.o = org;
    const age = rankAgeText(entry);
    const lcsd = rankLcsdText(entry.name);
    const badge = rankBadgeText(entry.name);
    if (age) item.a = age;
    if (lcsd) item.l = lcsd;
    if (badge) item.b = badge;
    if (Object.keys(past).length) item.p = past;
    rows.push(item);
  }
  return rows;
}
return function load(data) {
  snapshot = data.rankings;
  lcsdIndex = data.lcsd;
  lcsdAgeMaps = data.ageMaps;
  badgeIndex = data.badges;
  hkttaHistory = data.history;
  compIndex = data.comp;
  return buildRows();
};
`,
)(document, windowStub, localStorageStub, {}, () => Promise.reject(new Error("unused")), {});

function readJson(name) {
  return JSON.parse(fs.readFileSync(path.join(root, "data", name), "utf8"));
}

const rows = api({
  rankings: readJson("rankings.json"),
  lcsd: readJson("lcsd.json"),
  ageMaps: readJson("lcsd_age_maps.json"),
  badges: readJson("badges.json"),
  history: readJson("hktta_history.json"),
  comp: readJson("comp.json"),
});
const body = JSON.stringify({ v: 1, rows });
const out = path.join(root, "data", "rank_board.json");
fs.writeFileSync(out, body);
const sample = ["陳顥樺", "陳劭藍", "駱俊亨", "陸煜煒"];
for (const name of sample) {
  console.log(name, JSON.stringify(rows.find((row) => row.n === name) || null));
}
console.log(`rows ${rows.length} bytes ${body.length}`);
