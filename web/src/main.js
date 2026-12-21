import * as THREE from 'three';
import { World, CAMERA_POS, terrainHeight, lakeE, QUALITY, softCircleTexture } from './world.js';
import { LOCATIONS, HIDDEN_LOC, SPECIAL_LOC, locationById } from './locations.js';
import { RECIPES, recipeById, RECIPE_CHANCE } from './alchemy.js';
import { MATERIALS, PORTAL_RECIPE, PORTAL_SECONDS, matById, matChance, pickMaterial, recipeReady } from './materials.js';
import { rollAffixes, appraise, tooltipHTML, fmtWeight } from './affixes.js';
import { Aquarium } from './aquarium.js';
import { SPECIES, RODS, RARITY, isActiveHour, rodTier } from './fishdata.js';
import { createFish, disposeFish } from './fishmodel.js';
import { Rod, Bobber, Effects } from './rod.js';
import { Input } from './input.js';
import { Haptics } from './haptics.js';
import { Avatar } from './avatar.js';
import { DECOR, decorById } from './decor.js';
import { PLANTS, SHOP_PLANTS } from './plants.js';
import { LEGENDS, LEGEND_FISH, distKm, legendDist, bearingWord, koreaMapSVG, mapHeight, mapXY } from './legend.js';
import { LegendFX } from './legendfx.js';
import { BAITS, baitById, favoriteBait } from './bait.js';
import { BaitRig, BaitCloseup } from './baitmodel.js';
import { STATS, STAT_MAX, MAX_LEVEL, xpToNext, catchXP, levelReq, defaultChar, addXP } from './rpg.js';
import { Sound } from './audio.js';
import { SimReveal } from './simfx.js';
import { MISSIONS } from './missions.js';
import { Fireworks } from './fireworks.js';
import { WEATHERS, weatherAt, wxSlot, WX_SLOT_MS } from './weather.js';
import { TRADE_BAITS, SELL_RATE, TICKS_PER_DAY, tickIndex, tickLabel, msToNextTick, priceOn, sellValue, eventOn, history, changePct, rumor } from './market.js';
import { METHODS, METHOD_ORDER, COOK_TOOLS, COOK_INGS, cookMethods, notFoodWhy, dishXP, dishValue } from './cooking.js';
import { SeaChart } from './nav.js';
import { playCookGame, gradeOf, gradeById, gradePrefix, GRADES } from './cookgame.js';
import { findPath, nearestWalkable } from './yachtpath.js';
import { OUTFITS, outfitById, dress, outfitSwatch } from './outfits.js';
import { ALBUM_MAX, albumAdd, albumPut, albumDel, albumGet, albumCount, albumList, thumbOfCanvas, blobOfCanvas, blobToB64 } from './album.js';
import { yachtFloor, inShower, atLadder, atLanding, atWheel, LADDER, FLY_Y, HELM, buildWake, yachtDeckY, YACHT_STATIONS, SEATS, DECK as YACHT_DECK } from './yacht.js';

const $ = (id) => document.getElementById(id);
const rand = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const lerp = (a, b, t) => a + (b - a) * t;
const V3 = () => new THREE.Vector3();
const HOUR_SECONDS = 45; // real seconds per in-game hour (dev manual time only)
// The world's clock follows the phone's local time. Dev builds can switch to a manual clock.
function realHour() { const d = new Date(); return d.getHours() + d.getMinutes() / 60 + d.getSeconds() / 3600; }

// ===================================================================== save
const SAVE_KEY = 'nakssiwang-gogo-v1';
// test build: plenty of coins to try out the shop (existing saves get the bonus once)
/* global __DEV__, __VERSION__ */
// build flavour: the dev build has test coins, dev buttons and a "dev build" mark; the release build has none
const DEV = __DEV__; // set by build.sh
const VERSION = __VERSION__;
const TEST_COINS = DEV ? 200000 : 0;
const START_COINS = DEV ? TEST_COINS : 300;
function defaultSave() {
  return {
    coins: START_COINS, rod: 0, owned: [0], log: {}, hour: 6.2, total: 0,
    loc: 'lake', unlocked: ['lake'], tanks: [[]], tankIdx: 0, spot: {}, spotsOwned: [], walkPos: {}, decorOwned: [], tankDecor: [[]],
    bait: 'worm', baits: {}, char: defaultChar(), mats: {}, hidden: null, hiddenVisits: 0, recipes: [], cookTools: [], cookIng: {}, dishes: [],
    settings: { vib: true, vibStrength: 1, sound: true, sensors: true, sens: 1, quality: 'medium', saver: true },
  };
}
function loadSave() {
  try {
    const s = JSON.parse(localStorage.getItem(SAVE_KEY));
    if (s) {
      const d = defaultSave();
      return { ...d, ...s, settings: { ...d.settings, ...(s.settings || {}) } };
    }
  } catch (e) { /* ignore */ }
  return { ...defaultSave(), testBonus: 1 };
}
const save = loadSave();
// older saves had one tank of up to 12 fish: it becomes tank 1 (fish over the new limit are kept)
if (Array.isArray(save.tank)) { if (!save.tanks || !save.tanks.some((t) => t.length)) save.tanks = [save.tank]; delete save.tank; }
if (!Array.isArray(save.tanks) || !save.tanks.length) save.tanks = [[]];
if (!(save.tankIdx < save.tanks.length)) save.tankIdx = 0;
// save.tank is the tank shown in the aquarium (not stored, the tanks are)
Object.defineProperty(save, 'tank', { get: () => save.tanks[save.tankIdx], enumerable: false, configurable: true });
// every tank is decorated on its own; older saves had one shared list, which goes to tank 1
if (Array.isArray(save.decorOn)) { if (!save.tankDecor || !save.tankDecor.some((d) => d.length)) save.tankDecor = [save.decorOn]; delete save.decorOn; }
if (!Array.isArray(save.tankDecor)) save.tankDecor = [[]];
while (save.tankDecor.length < save.tanks.length) save.tankDecor.push([]);
// save.decorOn: decorations of the tank on show (not stored, tankDecor is)
// cooking (v5.9): tools, ingredients, finished dishes
if (!Array.isArray(save.cookTools)) save.cookTools = [];
if (!save.cookIng || typeof save.cookIng !== 'object') save.cookIng = {};
if (!save.fw || typeof save.fw !== 'object') save.fw = { one: 0, show: 0 }; // fireworks kits
if (typeof save.fwAngle !== 'number') save.fwAngle = 35; // launch elevation the angler chose (degrees)
if (!Array.isArray(save.dishes)) save.dishes = [];
// clothes (v8.9)
if (!Array.isArray(save.outfits)) save.outfits = ['basic'];
if (!save.outfits.includes('basic')) save.outfits.unshift('basic');
if (!save.outfits.includes(save.outfit)) save.outfit = 'basic';
// beginner missions: all open at once (v6.2); v6.1 kept one at a time in save.mission = { i, n }
if (!save.missions || typeof save.missions !== 'object') {
  save.missions = {};
  if (save.mission) MISSIONS.forEach((m, k) => { if (k < save.mission.i) save.missions[m.id] = { n: m.goal, done: true }; else if (k === save.mission.i && save.mission.n) save.missions[m.id] = { n: save.mission.n }; });
  delete save.mission;
}
// bait market (v6.3): coins paid for the baits now held, per bait (for average cost and profit)
if (!save.baitCost || typeof save.baitCost !== 'object') {
  save.baitCost = {};
  for (const b of BAITS) if (b.price && save.baits[b.id] > 0) save.baitCost[b.id] = Math.round(save.baits[b.id] * (b.reusable ? b.price : b.price / b.pack));
}
if (!Array.isArray(save.catchLog)) save.catchLog = []; // every catch, newest last (shown in the bucket)
if (!Array.isArray(save.tankPlantsOff)) save.tankPlantsOff = [];
if (!Array.isArray(save.plantsOwned)) save.plantsOwned = [];
while (save.tankPlantsOff.length < save.tanks.length) save.tankPlantsOff.push([]);
Object.defineProperty(save, 'plantsOff', { get: () => save.tankPlantsOff[save.tankIdx] || [], set: (v) => { save.tankPlantsOff[save.tankIdx] = v; }, enumerable: false, configurable: true });
Object.defineProperty(save, 'decorOn', { get: () => save.tankDecor[save.tankIdx], set: (v) => { save.tankDecor[save.tankIdx] = v; }, enumerable: false, configurable: true });
// character (RPG): level, XP, stat points
if (!save.char || !save.char.stats) {
  // saves from before levels existed: earn the XP of the fish already caught
  save.char = defaultChar();
  let xp = 0;
  for (const [id, lg] of Object.entries(save.log || {})) {
    const sp = SPECIES.find((x) => x.id === id);
    if (!sp || !lg.n) continue;
    const mid = { len: (sp.len[0] + sp.len[1]) / 2 };
    xp += catchXP(sp, mid, true) + catchXP(sp, mid, false) * (lg.n - 1);
  }
  if (xp) addXP(save.char, xp);
}
// a new XP curve (v9.8): XP already past this level's new need levels up now
if (save.char.xp >= xpToNext(save.char.level)) addXP(save.char, 0);
// the skill tree is gone (v9.8): skill points, spent or not, come back as stat points
if (save.char.sp != null || save.skills || save.slots) {
  save.char.points += (save.char.sp || 0) + Object.values(save.skills || {}).reduce((a, b) => a + (+b || 0), 0);
  delete save.char.sp; delete save.skills; delete save.slots;
}
/** stat points spent by the player */
const STB = (id) => save.char.stats[id] || 0;
/** permanent stat bonus from eating legend-fish dishes (not refunded by a stat reset) */
const STX = (id) => (save.char.bonus && save.char.bonus[id]) || 0;
const ST = (id) => STB(id) + STX(id);
// each legend fish strengthens one stat when eaten; the better the dish, the bigger the gain
const LEGEND_STAT = { koi: 'luk', lenok: 'sen', salmon: 'str', tuna: 'str', sturgeon: 'dex', cg_chub: 'sen', yj_catfish: 'dex', bs_bream: 'luk', dg_snakehead: 'str' };
const LEGEND_STAT_GAIN = { S: 3, A: 2, B: 2, C: 1 };
const LEGEND_BONUS_MAX = 20; // per stat
/** the stat gain a legend dish gives: { id, n } (n = 0 once the stat's bonus is full), or null */
function dishStat(d) {
  const id = LEGEND_STAT[d.id];
  if (!id) return null;
  return { id, n: Math.max(0, Math.min(LEGEND_STAT_GAIN[d.q] || 2, LEGEND_BONUS_MAX - STX(id))) };
}
const statOf = (id) => STATS.find((x) => x.id === id);
const lockedFor = (sp) => save.char.level < levelReq(sp);
/** the rod with the angler's strength and technique applied */
function effRod() {
  const r = RODS[save.rod];
  return { ...r, power: r.power * (1 + 0.03 * ST('str')), reel: r.reel * (1 + 0.03 * ST('str')), tolerance: r.tolerance * (1 + 0.025 * ST('dex')) };
}
const tankTotal = () => save.tanks.reduce((n, t) => n + t.length, 0);
/** tank to put a new catch in: the one on show if it has room, else the first with room */
function tankWithRoom() {
  if (save.tank.length < TANK_CAP) return save.tankIdx;
  const i = save.tanks.findIndex((t) => t.length < TANK_CAP);
  return i;
}
// GPS state for the legend areas (see the GPS legends section)
const geo = { pos: null, acc: 0, status: 'idle', here: null, announced: null };
if (DEV && !save.testBonus) { save.testBonus = 1; save.coins += TEST_COINS; }
document.body.classList.add(DEV ? 'devBuild' : 'releaseBuild');
{
  // title line: species counts come from the data, so they stay right as species are added
  const fishable = SPECIES.filter((sp) => !sp.special).length, made = SPECIES.length - fishable;
  const el = document.getElementById('titleSub');
  if (el) el.textContent = `호수·계곡·바다·단풍 호수·빙하호를 누비며 ${fishable}종의 물고기를 모두 낚아보세요!${made ? ` (합성 특이종 ${made}종 별도)` : ''}`;
}
// app version in the settings panel
$('appInfo').innerHTML = `<span>ℹ️ 앱 버전</span><span><b>v${VERSION}</b> <small>${DEV ? '개발 확인용 빌드' : '배포용'}</small></span>`;
{
  // dev build mark: on the title screen, and a small ribbon in the corner that stays
  const ver = VERSION ? `v${VERSION}` : '';
  const t = document.getElementById('title');
  const m = document.createElement('div');
  if (DEV) {
    m.id = 'devMark';
    m.innerHTML = `🛠 개발 확인용 빌드 <b>${ver}-dev</b><small>테스트 코인 · 개발용 버튼 포함 · 배포용이 아니에요</small>`;
    const r = document.createElement('div');
    r.id = 'devRibbon'; r.textContent = `DEV ${ver}`;
    document.body.appendChild(r);
  } else { m.id = 'verMark'; m.textContent = ver; }
  if (t) t.appendChild(m);
}
/** bait on the hook now; a bait that ran out falls back to the endless worm */
function curBait() { return baitById(save.bait); }
/** most pieces of one bait that can be held (v6.6) */
const BAIT_MAX = 5000;
// saves from before the cap keep at most the cap (and the matching share of what they paid)
for (const b of BAITS) {
  const n = save.baits[b.id] || 0;
  if (n > BAIT_MAX) { if (save.baitCost && save.baitCost[b.id]) save.baitCost[b.id] *= BAIT_MAX / n; save.baits[b.id] = BAIT_MAX; }
}
function baitLeft(b) { return b.pack === Infinity || b.reusable ? Infinity : (save.baits[b.id] || 0); }
function baitOwned(b) { return b.id === 'worm' || (b.reusable ? save.baits[b.id] > 0 : (save.baits[b.id] || 0) > 0); }
let wiping = false;
function persist() {
  if (wiping) return;
  save.hour = world.hour;
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (e) { /* ignore */ }
}

// ================================================================ renderer
const canvas = $('scene');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
const sim = new SimReveal(); // arrival effect: the new place is drawn as a wireframe simulation, then textured
const QNAME = QUALITY[save.settings.quality] ? save.settings.quality : 'medium';
const Q = QUALITY[QNAME];
/** drawing resolution: the aquarium (soft, hazy water) is drawn at fewer pixels than the world */
function applyPixelRatio() {
  const base = Math.min(window.devicePixelRatio || 1, Q.pixelRatio);
  const k = typeof G !== 'undefined' && G.panel === 'panelAqua' ? (save.settings.saver ? 0.7 : 0.85) : 1;
  const r = Math.max(0.6, base * k);
  if (Math.abs(renderer.getPixelRatio() - r) > 0.001) renderer.setPixelRatio(r);
}
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, Q.pixelRatio));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.95;
renderer.shadowMap.enabled = Q.shadows;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.shadowMap.autoUpdate = false; // redrawn on a budget in frame() (most casters barely move)
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(60, 1, 0.05, 1200);
camera.rotation.order = 'YXZ';

function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.fov = w / h < 1.2 ? 75 : 60;
  camera.updateProjectionMatrix();
}
window.addEventListener('resize', () => { resize(); if (typeof aquarium !== 'undefined') aquarium.resize(window.innerWidth, window.innerHeight); });
resize();

// aquariums: each holds TANK_CAP fish; more tanks are bought in the shop
const TANK_CAP = 8;
const TANK_PRICES = [0, 5000, 15000, 40000, 100000]; // price of the n-th tank (5 at most)
// the hidden spot only exists while its vortex is open (also after the app was closed)
if (save.hidden && !(save.hidden.until > Date.now())) { if (save.loc === 'hidden') save.loc = save.hidden.from || 'lake'; save.hidden = null; }
if (save.loc === 'hidden' && !save.hidden) save.loc = 'lake';
const inHidden = () => save.loc === 'hidden';
const portalLeft = () => (save.hidden ? Math.max(0, (save.hidden.until - Date.now()) / 1000) : 0);
let world = new World(scene, locationById(save.loc), renderer, QNAME);
setTimeout(() => refreshWeather(true), 0);
// current fishing point inside the location; game logic works in the angler's own frame
let SPOT = null;
const wrapA = (a) => Math.atan2(Math.sin(a), Math.cos(a));
/** world-space direction of an angle measured from the angler's forward (+ = right) */
function spotDir(rel) { const a = rel - SPOT.yaw; return [Math.sin(a), -Math.cos(a)]; }
// the bucket and the gear box go with the angler: on the pier they stand in their places, in a boat
// or on an ice floe they ride along on its floor, elsewhere they are set down on either side of the angler
function placeProps() {
  const items = [[world.bucket, 0.78, 0.2, -0.6], [world.gearBox, -0.85, 0.3, 0.35]]; // [prop, right, back, turn]
  const at = SPOT && SPOT.base ? SPOT.base : null;
  const home = !SPOT || (SPOT.def.kind === 'pier' && !SPOT.free) || (SPOT.free && Math.hypot(CAMERA_POS.x - HOME_XZ.x, CAMERA_POS.z - HOME_XZ.z) < 2.2);
  for (const [o, right, back, turn] of items) {
    if (!o) continue;
    const H = o.userData.home || (o.userData.home = { parent: o.parent, pos: o.position.clone(), rot: o.rotation.y });
    if (home || !at) { H.parent.add(o); o.position.copy(H.pos); o.rotation.set(0, H.rot, 0); continue; }
    const kind = SPOT.def.kind;
    if (kind === 'yacht' && world.yachtSpot) {
      world.yachtSpot.prop.add(o);
      if (o === world.bucket) o.position.set(1.55, YACHT_DECK, 7.75);
      else o.position.set(1.62, YACHT_DECK, 5.6);
      o.rotation.set(0, o === world.bucket ? 0.5 : Math.PI / 2, 0);
      continue;
    }
    if (kind === 'boat' && SPOT.prop) {
      // boat frame: the angler sits at the stern (local +z); props go on the floor between the thwarts
      SPOT.prop.add(o);
      if (o === world.bucket) o.position.set(0.26, -0.36, 0.22);
      else o.position.set(-0.05, -0.37, -0.78);
      o.rotation.set(0, o === world.bucket ? 0.4 : Math.PI / 2, 0);
      continue;
    }
    if (kind === 'ice' && SPOT.prop) {
      SPOT.prop.add(o);
      o.position.set(right, 0.25, back);
      o.rotation.set(0, turn, 0);
      continue;
    }
    // ground beside the angler, in the angler's own frame (facing yaw)
    const y = SPOT.yaw, fx = -Math.sin(y), fz = -Math.cos(y), rx = Math.cos(y), rz = -Math.sin(y);
    const x = at.x + rx * right - fx * back, z = at.z + rz * right - fz * back;
    let g = SPOT.free ? walkGround(x, z) : null;
    if (g == null) g = kind === 'rock' ? SPOT.ground : Math.max(terrainHeight(x, z), SPOT.ground - 0.4);
    world.scene.add(o);
    o.position.set(x, g, z);
    o.rotation.set(0, y + turn, 0);
  }
}
const HOME_XZ = { x: CAMERA_POS.x, z: CAMERA_POS.z };
// ----------------------------------------------------------- the yacht (bought in the shop)
const YACHT_PRICE = 1000000;
const ownsYacht = () => !!save.yacht;
const onYacht = () => !!SPOT && SPOT.def.kind === 'yacht';
/** world (x, z) -> the yacht's own frame [x, z] (bow at -z, stern at +z) */
function yachtLocal(x, z) {
  const s = world.yachtSpot, c = s.yachtCenter, y = s.yaw;
  const dx = x - c.x, dz = z - c.z;
  return [-(dx * Math.cos(y) - dz * Math.sin(y)), -(dx * Math.sin(y) + dz * Math.cos(y))];
}
function yachtWorld(lx, lz) {
  const s = world.yachtSpot, c = s.yachtCenter, y = s.yaw;
  const fx = -Math.sin(y), fz = -Math.cos(y), rx = Math.cos(y), rz = -Math.sin(y);
  return [c.x + fx * lz - rx * lx, c.z + fz * lz - rz * lx];
}
/** a fishing point on the yacht: stern, bow or either side deck */
function yachtStation(st) {
  const s = world.yachtSpot;
  const [x, z] = yachtWorld(st.x, st.z);
  const g = yachtDeckY(st.z);
  return { def: s.def, pos: new THREE.Vector3(x, g + EYE, z), yaw: wrapA(s.yaw + st.face), ground: g, base: new THREE.Vector3(x, g, z), yachtCenter: s.yachtCenter, station: st.id };
}
function syncYacht() {
  if (world.yachtSpot) world.yachtSpot.prop.visible = ownsYacht();
  document.body.classList.toggle('onYacht', onYacht());
  $('btnWalk').textContent = onYacht() ? '🚶 요트 둘러보기' : '🚶 둘러보기';
}
// ----------------------------------------------------------- the yacht's bed: lie down and sleep
const RESTED_MS = 15 * 60 * 1000;
const RESTED_XP = 1.3;
const rested = () => save.rested > Date.now();
const bed = { from: null, sleeping: false };
/** standing in the bedroom, close enough to the bed to lie down */
function nearBed() {
  if (!onYacht() || !world.yachtSpot) return false;
  if (walk.level !== 0) return false;
  const [lx, lz] = yachtLocal(CAMERA_POS.x, CAMERA_POS.z);
  return lz > -4.2 && lz < -0.75 && Math.abs(lx) < 1.6;
}
function lieDown() {
  if (G.state !== 'walk' || !nearBed()) return;
  foldLook();
  bed.from = { x: CAMERA_POS.x, z: CAMERA_POS.z, yaw: SPOT.yaw, ground: SPOT.ground };
  for (const k in walk.keys) walk.keys[k] = 0;
  walk.speed = 0;
  // head on the pillows, propped up a little, looking down the bed toward the salon door
  const [x, z] = yachtWorld(0.32, -3.45);
  CAMERA_POS.set(x, YACHT_DECK + 0.86, z);
  SPOT.yaw = world.yachtSpot.yaw;
  look.tYaw = look.yaw = 0; look.tPitch = look.pitch = 0;
  setState('bed');
  sound.plop(0.4);
  Haptics.pattern([[18, 60]]);
}
function getUp() {
  if (G.state !== 'bed' || bed.sleeping) return;
  const f = bed.from;
  if (f) { CAMERA_POS.set(f.x, f.ground + EYE, f.z); SPOT.yaw = f.yaw; SPOT.ground = f.ground; }
  look.tYaw = look.yaw = 0; look.tPitch = look.pitch = 0;
  setState('walk');
  Haptics.tick();
}
// ----------------------------------------------------------- sofas and sunbeds on the yacht
const seat = { cur: null, from: null };
/** the seat the angler is standing by, if any (the nearest one in reach) */
function nearSeat() {
  if (G.state !== 'walk' || !onYacht() || !world.yachtSpot || shower.on) return null;
  const [lx, lz] = yachtLocal(CAMERA_POS.x, CAMERA_POS.z);
  let best = null, bd = 1e9;
  for (const S of SEATS) {
    if ((S.lvl || 0) !== walk.level) continue; // the flybridge sofa is not reachable from the salon below it
    const d = Math.hypot(lx - S.x, lz - S.z);
    if (d < S.r && d < bd) { bd = d; best = S; }
  }
  return best;
}
/** the heading of a local direction, in the camera's yaw convention */
const seatYaw = (S) => world.yachtSpot.yaw + Math.atan2(S.dir[0], S.dir[1]);
function sitDown() {
  const S = nearSeat();
  if (!S) return;
  seat.cur = S;
  seat.from = { x: CAMERA_POS.x, z: CAMERA_POS.z, yaw: SPOT.yaw, ground: SPOT.ground };
  clearPath();
  for (const k in walk.keys) walk.keys[k] = 0;
  walk.speed = 0;
  walk.face = seatYaw(S); // (lying: the feet's way, so the "front" camera stands at the feet looking up the body)
  // the camera swings round to look at the angler from the front
  look.tYaw = look.yaw + wrapA(wrapA(walk.face + Math.PI) - (SPOT.yaw + look.yaw));
  look.tPitch = S.kind === 'lie' ? -0.35 : -0.08;
  tp.zoom = S.kind === 'lie' ? 2.6 : 2.2;
  // turn round, bend the knees and lower onto the cushion (lying: sit, then lie back)
  if (S.kind === 'lie') avatar.startBlend(1.3, 0.25, false); else avatar.startBlend(0.9, 0.35);
  setState('seat');
  sound.plop(0.3);
  Haptics.pattern([[14, 40]]);
}
function standUp() {
  if (G.state !== 'seat') return;
  const f = seat.from;
  if (f) { CAMERA_POS.set(f.x, f.ground + EYE, f.z); SPOT.ground = f.ground; }
  // lean forward, push up from the seat and straighten up
  if (seat.cur && seat.cur.kind === 'lie') avatar.startBlend(1.1, 0.5, false); else avatar.startBlend(0.8, 0.5);
  seat.cur = null;
  setState('walk');
  Haptics.tick();
}

// ----------------------------------------------------------- the yacht's shower
const FRESH_MS = 15 * 60 * 1000;
const FRESH_BITE = 0.8;
const fresh = () => save.fresh > Date.now();
const shower = { on: false };
function atShower() {
  if (G.state !== 'walk' || !onYacht() || !world.yachtSpot || walk.level !== 0) return false;
  const [lx, lz] = yachtLocal(CAMERA_POS.x, CAMERA_POS.z);
  return inShower(lx, lz);
}
function takeShower() {
  if (!atShower() || shower.on) return;
  shower.on = true;
  for (const k in walk.keys) walk.keys[k] = 0;
  walk.speed = 0;
  world.yachtSpot.prop.userData.shower(true);
  document.body.classList.add('showering');
  look.tPitch = 0.6; // look up into the rain head
  sound.shower(6);
  Haptics.pattern([[12, 40], [12, 40], [12, 40], [12, 40], [12, 0]]);
  setTimeout(() => { look.tPitch = -0.05; }, 2600);
  setTimeout(() => {
    world.yachtSpot?.prop.userData.shower(false);
    document.body.classList.remove('showering');
    shower.on = false;
    save.fresh = Date.now() + FRESH_MS;
    persist();
    toast(`🚿 상쾌해졌어요! ${FRESH_MS / 60000}분 동안 입질이 더 빨리 와요`, 3, 'good');
  }, 6000);
}
function sleepNow() {
  if (G.state !== 'bed' || bed.sleeping) return;
  bed.sleeping = true;
  document.body.classList.add('cine', 'sleeping');
  $('sleepFx').classList.add('show');
  Haptics.pattern([[20, 300], [20, 0]]);
  const manual = !useRealTime();
  setTimeout(() => {
    // the dev build with manual time wakes up the next morning; real time cannot be skipped
    if (manual) { save.hour = 7; world.setHour(7); }
    save.rested = Date.now() + RESTED_MS;
    persist();
  }, 2600);
  setTimeout(() => {
    $('sleepFx').classList.remove('show');
    document.body.classList.remove('cine', 'sleeping');
    bed.sleeping = false;
    Haptics.pattern([[30, 120], [30, 0]]);
    toast(`☀️ 개운하게 일어났어요! ${RESTED_MS / 60000}분 동안 낚은 물고기 경험치 ×${RESTED_XP}`, 3.2, 'good');
  }, 5200);
}
// ----------------------------------------------------------- driving the yacht from its flybridge
const drive = { thr: 0, v: 0, rud: 0, cam: new THREE.Vector3(), bumpT: 0 };
const KNOT = 1.944;
/** up on the flybridge, at the wheel */
const atHelm = () => G.state === 'walk' && onYacht() && !!world.yachtSpot && walk.level === 1 && atWheel(...yachtLocal(CAMERA_POS.x, CAMERA_POS.z));
/** at the foot of the ladder (deck) or at its head (flybridge): 'up' / 'down' / null */
/** within reach of the foot (up) or the head (down) of the ladder on the current level */
function nearAccess(dir) {
  if (!onYacht() || !world.yachtSpot || walk.level !== (dir === 'up' ? 0 : 1)) return false;
  const [lx, lz] = yachtLocal(CAMERA_POS.x, CAMERA_POS.z), a = dir === 'up' ? LADDER.foot : LADDER.land;
  return ladderHere() === dir || Math.hypot(lx - a[0], lz - a[1]) < 1.0;
}
function ladderHere() {
  if (G.state !== 'walk' || !onYacht() || !world.yachtSpot || shower.on) return null;
  const [lx, lz] = yachtLocal(CAMERA_POS.x, CAMERA_POS.z);
  if (walk.level === 0) return atLadder(lx, lz) ? 'up' : null;
  return atLanding(lx, lz) ? 'down' : null;
}
/** the yacht was left wherever it was last anchored */
function restoreYacht() {
  const ys = world.yachtSpot;
  if (!ys || ys.restored) return;
  ys.restored = true;
  const p = save.yachtPos;
  if (p && Number.isFinite(p.x) && Number.isFinite(p.z)) { ys.yachtCenter.x = p.x; ys.yachtCenter.z = p.z; ys.yaw = p.yaw || ys.yaw; }
}
const _hv = new THREE.Vector3();
const _dk = new THREE.Vector3();
/** how far the deck under (x, z) is lifted right now by the yacht's heave, pitch and roll */
function yachtDeckLift(x, z) {
  const ys = world.yachtSpot;
  const [lx, lz] = yachtLocal(x, z);
  const f = yachtFloor(lx, lz, walk.level) ?? (walk.level ? FLY_Y : YACHT_DECK);
  ys.prop.updateMatrixWorld();
  return ys.prop.localToWorld(_dk.set(lx, f, lz)).y - f;
}
/** on the yacht the angler rides the deck where they stand: at the bow and stern it rises and falls
 *  far more than at the middle as the hull pitches, so their feet stay on the planks */
function shipBob(bob) {
  if (!onYacht() || !world.yachtSpot || !world.yachtSpot.prop || G.state === 'drive') return bob;
  return { y: yachtDeckLift(CAMERA_POS.x, CAMERA_POS.z), roll: bob.roll, pitch: bob.pitch };
}
function helmPoint(a) { return world.yachtSpot.prop.localToWorld(_hv.set(a[0], a[1], a[2])).clone(); }
function startDrive() {
  if (!atHelm()) return;
  for (const k in walk.keys) walk.keys[k] = 0;
  drive.thr = 0; drive.v = 0; drive.rud = 0;
  drive.cam.copy(camera.position);
  if (!world.yachtWake) { world.yachtWake = buildWake(); world.scene.add(world.yachtWake); }
  setState('drive');
  sound.engine(0.08);
  Haptics.pattern([[40, 80], [60, 0]]);
  toast('🛥️ 시동을 걸었어요! ▲ 스로틀을 올려 출발 · ◀▶ 키를 돌려요', 2.6, 'good');
}
function stopDrive() {
  if (G.state !== 'drive') return;
  const ys = world.yachtSpot;
  drive.v = 0; drive.thr = 0; drive.rud = 0;
  stopAuto(); closeNavMap();
  ys.tiltX = ys.tiltZ = 0;
  sound.engine(0);
  if (world.yachtWake) world.yachtWake.material.opacity = 0;
  save.yachtPos = { x: ys.yachtCenter.x, z: ys.yachtCenter.z, yaw: ys.yaw };
  save.yachtStation = 'stern';
  walk.level = 0;
  SPOT = yachtStation(YACHT_STATIONS[0]);
  CAMERA_POS.copy(SPOT.pos);
  look.tYaw = look.yaw = 0; look.tPitch = look.pitch = 0;
  placeProps();
  for (const f of ambient) { scene.remove(f.group); disposeFish(f); }
  ambient.length = 0;
  for (let i = 0; i < 7; i++) addAmbient();
  setState('ready');
  persist();
  updateHud(true);
  Haptics.pattern([[30, 60], [30, 0]]);
  sound.splash(1.2);
  toast('⚓ 닻을 내렸어요 · 여기서 바로 낚시할 수 있어요', 2.6, 'good');
}
// ----------------------------------------------------------- the flybridge ladder (v9.4)
// The angler climbs the ladder hand over hand: feet on the rungs, hands on the two rails, facing the
// ladder; at the top they step through the gap in the rail onto the flybridge (and the other way down).
const climb = { dir: 'up', u: 0, T: 4.2, face: 0, phase: 0, legs: 0, amt: 0, cph: 0, then: null, foot: [0, 0, 0], from: null };
const RUNG = 0.4; // the ladder's rung spacing: the body rises one rung per step
const rungZ = (h) => LADDER.b[1] + (LADDER.t[1] - LADDER.b[1]) * (h - LADDER.b[0]) / (LADDER.t[0] - LADDER.b[0]);
const CLIMB_A = 0.12, CLIMB_B = 0.84; // the parts of the climb spent stepping onto / off the ladder
/** where the feet are at u (0 = at the foot of the ladder on deck, 1 = on the flybridge landing): [x, y, z, onRungs] */
function climbFeet(u) {
  const back = (h) => rungZ(h) + 0.3; // the body hangs a little behind the rungs
  // stepping on starts (and stepping off ends) where the angler actually stood, not exactly on the mark
  const f0 = climb.dir === 'up' && climb.from ? climb.from : LADDER.foot, f1 = climb.dir === 'down' && climb.from ? climb.from : LADDER.land;
  if (u < CLIMB_A) { const k = u / CLIMB_A; return [f0[0] + (LADDER.x - f0[0]) * k, YACHT_DECK, f0[1] + (back(YACHT_DECK) - f0[1]) * k, 0]; }
  if (u > CLIMB_B) { const k = (u - CLIMB_B) / (1 - CLIMB_B); return [LADDER.x + (f1[0] - LADDER.x) * k, FLY_Y, back(FLY_Y) + (f1[1] - back(FLY_Y)) * k, 0]; }
  const k = (u - CLIMB_A) / (CLIMB_B - CLIMB_A), e = k * k * (3 - 2 * k) * 0.3 + k * 0.7;
  const h = YACHT_DECK + (FLY_Y - YACHT_DECK) * e;
  return [LADDER.x, h, back(h), 1];
}
function startClimb(dir, then) {
  if (G.state !== 'walk' || !world.yachtSpot) return;
  foldLook();
  for (const k in walk.keys) walk.keys[k] = 0;
  walk.speed = 0;
  climb.dir = dir; climb.u = dir === 'up' ? 0 : 1; climb.then = then; climb.phase = 0; climb.legs = 0; climb.amt = 0;
  climb.from = yachtLocal(CAMERA_POS.x, CAMERA_POS.z);
  // facing the ladder (toward the bow) both ways: down it the angler backs down the rungs
  const [ax, az] = yachtWorld(LADDER.x, 0), [bx, bz] = yachtWorld(LADDER.x, -1);
  climb.face = Math.atan2(-(bx - ax), -(bz - az));
  walk.face = climb.face;
  look.tPitch = dir === 'up' ? 0.12 : -0.25;
  tp.zoom = Math.max(tp.zoom, 2.6);
  setState('climb');
  sound.step('wood');
  Haptics.tick();
}
function updateClimb(dt) {
  const up = climb.dir === 'up';
  climb.u = clamp(climb.u + (up ? 1 : -1) * dt / climb.T, 0, 1);
  const [x, y, z, onR] = climbFeet(climb.u);
  // the legs step up the rungs (and in place while stepping on and off)
  climb.legs += ((onR ? 0.7 : 0.45) - climb.legs) * Math.min(1, dt * 6);
  // on the rungs the limbs follow the height, one rung per step (so climbing down plays it backwards);
  // stepping on and off the ladder is an ordinary step in place
  climb.amt += ((onR ? 1 : 0) - climb.amt) * Math.min(1, dt * 7);
  if (onR) {
    const before = climb.cph;
    climb.cph = (y - YACHT_DECK) / RUNG * Math.PI;
    if (Math.floor(before / Math.PI) !== Math.floor(climb.cph / Math.PI)) sound.step('stone');
  } else {
    const before = climb.phase;
    climb.phase += dt * 4;
    if (Math.floor(before / Math.PI) !== Math.floor(climb.phase / Math.PI)) sound.step('wood');
  }
  climb.foot = [x, y, z];
  const [wx, wz] = yachtWorld(x, z);
  CAMERA_POS.set(wx, y + EYE, wz);
  SPOT.ground = y;
  SPOT.pos.copy(CAMERA_POS);
  SPOT.base.set(wx, y, wz);
  // the camera swings round behind the climber unless the player is dragging it
  if (!look.drag) SPOT.yaw = wrapA(SPOT.yaw + wrapA(climb.face - SPOT.yaw) * Math.min(1, dt * 2.2));
  foldLook();
  if (climb.u === (up ? 1 : 0)) {
    walk.level = up ? 1 : 0;
    walk.face = climb.face;
    look.tPitch = -0.06;
    setState('walk');
    Haptics.tick();
    if (up && !save.flyTip) { save.flyTip = true; persist(); toast('⛵ 2층 플라이브리지에 올라왔어요! 앞쪽 조타석에서 운전할 수 있어요', 2.6, 'good'); }
    const th = climb.then;
    climb.then = null;
    if (th && th.goal) walkTo(th.goal, th.lvl);
  }
}
/** the climber's hands on the two rails, reaching up in turn (local points -> world) */
function climbGrips() {
  const [, y, , ] = climb.foot;
  const onR = climb.u > CLIMB_A * 0.5 && climb.u < CLIMB_B + (1 - CLIMB_B) * 0.4;
  if (!onR) return [null, null];
  // hand over hand: a hand holds the rail while the body rises past it (so it slides down from
  // above the head to the chest), then lets go and reaches up again, coming off the rail on the way;
  // the hands take turns, each reaching while the leg on the other side steps up
  const top = LADDER.t[0] - 0.02, HOLD = 0.55;
  const hand = (p, s) => {
    const f = ((p / (2 * Math.PI)) % 1 + 1) % 1;
    let off, lift = 0;
    if (f < HOLD) off = 0.24 - 0.44 * (f / HOLD);
    else { const k = (f - HOLD) / (1 - HOLD); off = -0.2 + 0.44 * k * k * (3 - 2 * k); lift = Math.sin(k * Math.PI); }
    const h = Math.min(top, y + 1.32 + off);
    return helmPoint([LADDER.x + s * (0.25 - 0.06 * lift), h, rungZ(h) + 0.1 * lift]);
  };
  return [hand(climb.cph + Math.PI * 0.15, 1), hand(climb.cph + Math.PI * 1.15, -1)];
}
/** deep, open water only: not the shore, the breakwater, or the rowboat */
function yachtCanBe(x, z) {
  if (terrainHeight(x, z) > -2.6) return false;
  if (Math.abs(x) < 9 && z > -24) return false;
  for (const sp of world.spots) if (sp.def.kind === 'boat' && sp.boatCenter && (x - sp.boatCenter.x) ** 2 + (z - sp.boatCenter.z) ** 2 < 49) return false;
  return true;
}
function updateDrive(dt) {
  const K = walk.keys, ys = world.yachtSpot, c = ys.yachtCenter;
  // any touch on the controls takes the helm back from the autopilot
  if (nav.auto && (K.f || K.b || K.l || K.r || K.tl || K.tr)) stopAuto('🕹️ 수동 조종으로 바꿨어요');
  let steer;
  if (nav.auto) {
    const ap = autopilot(c, ys.yaw);
    drive.thr += (ap.thr - drive.thr) * Math.min(1, dt * 0.8);
    steer = ap.steer;
  } else {
    drive.thr = clamp(drive.thr + (K.f - K.b) * dt * 0.45, -0.3, 1);
    if (!K.f && !K.b && Math.abs(drive.thr) < 0.04) drive.thr = 0;
    steer = clamp((K.r + K.tr) - (K.l + K.tl), -1, 1);
  }
  drive.rud += (steer - drive.rud) * Math.min(1, dt * 2.5);
  drive.v += clamp(drive.thr * 12 - drive.v, -2.2 * dt, 1.4 * dt);
  const turnK = clamp(Math.abs(drive.v) / 4, 0, 1) * (drive.v < 0 ? -1 : 1);
  ys.yaw = wrapA(ys.yaw - drive.rud * 0.24 * turnK * dt);
  const bx = Math.sin(ys.yaw), bz = Math.cos(ys.yaw); // bow direction (the yacht's local -z)
  const nx = c.x + bx * drive.v * dt, nz = c.z + bz * drive.v * dt;
  const ahead = drive.v >= 0 ? 10 : -9.5;
  if (yachtCanBe(nx + bx * ahead, nz + bz * ahead) && yachtCanBe(nx, nz)) { c.x = nx; c.z = nz; }
  else if (Math.abs(drive.v) > 0.4) {
    drive.v *= -0.25; drive.thr = 0;
    if (nav.auto) stopAuto('⚠️ 길이 막혀서 자율 주행을 멈췄어요');
    if (performance.now() - drive.bumpT > 1500) {
      drive.bumpT = performance.now();
      sound.splash(1.4); Haptics.pattern([[80, 60], [40, 0]]); cam.shake = 0.8;
      toast('⚠️ 너무 얕거나 막혔어요 · 방향을 돌리세요', 2, 'warn');
    }
  } else drive.v = 0;
  const sp = Math.abs(drive.v) / 12;
  ys.tiltX += ((drive.v > 0 ? sp * 0.05 : 0) - ys.tiltX) * Math.min(1, dt * 1.5); // bow lifts at speed
  ys.tiltZ += (drive.rud * sp * 0.07 - ys.tiltZ) * Math.min(1, dt * 1.5);         // heels into the turn
  const u = ys.prop.userData;
  if (u.wheel) u.wheel.rotation.z = -drive.rud * 2.2;
  sound.engine(0.08 + Math.abs(drive.thr) * 0.92);
  // foam wake from the stern, longer and brighter with speed
  const w = world.yachtWake;
  if (w) {
    const sx = c.x - bx * 8.8, sz = c.z - bz * 8.8;
    w.position.set(sx, 0.16, sz);
    w.rotation.y = ys.yaw + Math.PI;
    w.scale.set(5 + sp * 9, 1, 12 + sp * 55);
    w.material.opacity = Math.min(0.9, sp * 1.6);
  }
  const kn = Math.abs(drive.v) * KNOT;
  $('driveSpeed').textContent = `${kn.toFixed(0)}`;
  $('driveThr').style.width = `${Math.abs(drive.thr) * 100}%`;
  $('driveThr').classList.toggle('rev', drive.thr < 0);
  $('driveThrTxt').textContent = drive.thr < 0 ? `후진 ${Math.round(-drive.thr * 100)}%` : `${Math.round(drive.thr * 100)}%`;
  nav.mmT -= dt;
  if (nav.mmT <= 0) { nav.mmT = 0.1; drawMiniMap(); }
}

// ------------------------------------------------------------ sea chart, minimap, autopilot
// While driving, a round minimap shows the sea round the yacht; tapping it opens the whole chart,
// and tapping the chart plans a route round the islands and shallows and sails it on autopilot.
const nav = { chart: null, chartLoc: null, auto: null, mmT: 0 };
function seaChart() {
  if (nav.chart && nav.chartLoc === save.loc) return nav.chart;
  const b = locationById(save.loc).basin || { cx: 0, cz: -520, rx: 520, rz: 520 };
  const half = Math.max(b.rx, b.rz) + 40;
  const ext = { x0: b.cx - half, x1: b.cx + half, z0: b.cz - half, z1: b.cz + half };
  const lm = [];
  if (world.lighthouse) lm.push({ x: world.lighthouse.position.x, z: world.lighthouse.position.z, icon: '🗼', size: 13 });
  lm.push({ x: 0, z: 6, icon: '⚓', size: 12 });
  nav.chart = new SeaChart(ext, terrainHeight, yachtCanBe, { landmarks: lm });
  nav.chartLoc = save.loc;
  return nav.chart;
}
/** where the autopilot steers this frame: toward the next waypoint, slowing to stop at the goal */
function autopilot(c, yaw) {
  const A = nav.auto;
  let wp = A.pts[A.i];
  let d = Math.hypot(wp[0] - c.x, wp[1] - c.z);
  const last = A.i === A.pts.length - 1;
  if (!last && d < 28) { A.i++; wp = A.pts[A.i]; d = Math.hypot(wp[0] - c.x, wp[1] - c.z); }
  const goalD = Math.hypot(A.goal[0] - c.x, A.goal[1] - c.z);
  if (last && d < 14) { arriveAuto(); return { thr: 0, steer: 0 }; }
  const want = Math.atan2(wp[0] - c.x, wp[1] - c.z);
  const err = wrapA(want - yaw);
  const steer = clamp(-err * 2.2, -1, 1);
  // ease off to turn tight, and to glide in to the goal
  let thr = clamp(goalD / 90, 0.22, 1);
  if (Math.abs(err) > 0.7) thr = Math.min(thr, 0.35);
  $('autoDist').textContent = Math.round(goalD);
  return { thr, steer };
}
function startAuto(tx, tz) {
  const ch = seaChart(), c = world.yachtSpot.yachtCenter;
  const r = ch.route(c.x, c.z, tx, tz);
  if (!r) { toast('🚫 그곳까지 갈 수 있는 뱃길이 없어요 · 다른 곳을 골라 보세요', 2.4, 'warn'); return false; }
  for (const k in walk.keys) walk.keys[k] = 0;
  nav.auto = { pts: r.pts, i: 0, goal: r.goal };
  $('autoChip').classList.add('on');
  const dist = Math.round(Math.hypot(r.goal[0] - c.x, r.goal[1] - c.z));
  toast(`🧭 자율 주행을 시작해요 · ${dist}m${r.pts.length > 1 ? ` · 경유 ${r.pts.length - 1}곳` : ''}`, 2.2, 'good');
  Haptics.pattern([[30, 120], [60, 0], [30, 120]]);
  drawMiniMap();
  return true;
}
function stopAuto(msg) {
  if (!nav.auto) return;
  nav.auto = null;
  $('autoChip').classList.remove('on');
  if (msg) toast(msg, 1.8, 'tip');
}
function arriveAuto() {
  nav.auto = null;
  $('autoChip').classList.remove('on');
  drive.thr = 0;
  sound.coin && sound.coin(); Haptics.pattern([[60, 160], [80, 0], [60, 160]]);
  toast('🏁 목적지에 도착했어요! · ⚓ 정박하면 여기서 낚시할 수 있어요', 2.6, 'good');
}
/** draws the route and the yacht over a chart canvas scaled by k (chart px -> canvas px) */
function drawNavOverlay(g, ch, k, ox, oy) {
  const c = world.yachtSpot.yachtCenter, ys = world.yachtSpot;
  const P = (x, z) => { const [px, py] = ch.toPx(x, z); return [px * k + ox, py * k + oy]; };
  if (nav.auto) {
    g.strokeStyle = 'rgba(255,230,120,.95)'; g.lineWidth = Math.max(2, k * 1.4); g.setLineDash([6, 5]);
    g.beginPath(); g.moveTo(...P(c.x, c.z));
    for (let i = nav.auto.i; i < nav.auto.pts.length; i++) g.lineTo(...P(...nav.auto.pts[i]));
    g.stroke(); g.setLineDash([]);
    const [gx, gy] = P(...nav.auto.goal);
    g.font = `${Math.round(14 + k * 2)}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'bottom';
    g.fillText('🚩', gx + 4, gy + 3);
  }
  // the yacht: an arrow pointing where the bow is
  const [yx, yy] = P(c.x, c.z);
  const a = Math.atan2(Math.sin(ys.yaw), Math.cos(ys.yaw)); // bow (x, z) = (sin, cos)
  g.save(); g.translate(yx, yy); g.rotate(Math.PI - a);
  const s = Math.max(7, k * 3.2);
  g.fillStyle = '#fff'; g.strokeStyle = '#d0533f'; g.lineWidth = 2;
  g.beginPath(); g.moveTo(0, -s * 1.3); g.lineTo(s * 0.8, s); g.lineTo(0, s * 0.45); g.lineTo(-s * 0.8, s); g.closePath();
  g.fill(); g.stroke(); g.restore();
}
function drawMiniMap() {
  if (G.state !== 'drive' || !world.yachtSpot) return;
  const cv = $('miniMapCv'), g = cv.getContext('2d'), ch = seaChart(), c = world.yachtSpot.yachtCenter;
  const R = 170; // metres shown either side of the yacht
  const k = cv.width / (2 * R / ((ch.ext.x1 - ch.ext.x0) / ch.W)); // canvas px per chart px
  const [px, py] = ch.toPx(c.x, c.z);
  g.fillStyle = '#0e2e56'; g.fillRect(0, 0, cv.width, cv.height);
  g.imageSmoothingEnabled = true;
  const ox = cv.width / 2 - px * k, oy = cv.height / 2 - py * k;
  g.drawImage(ch.canvas, ox, oy, ch.W * k, ch.H * k);
  drawNavOverlay(g, ch, k, ox, oy);
}
function openNavMap() {
  const ch = seaChart(), cv = $('navMapCv');
  const S = 560 * Math.min(2, devicePixelRatio || 1);
  cv.width = cv.height = S;
  const g = cv.getContext('2d');
  const draw = () => {
    if (!$('navMap').classList.contains('show')) return;
    g.drawImage(ch.canvas, 0, 0, S, S);
    drawNavOverlay(g, ch, S / ch.W, 0, 0);
    nav.mapRaf = setTimeout(draw, 250);
  };
  $('navMap').classList.add('show');
  draw();
}
function closeNavMap() { $('navMap').classList.remove('show'); clearTimeout(nav.mapRaf); }
const _dcT = new THREE.Vector3(), _dcP = new THREE.Vector3();
/** chase camera behind and above the yacht; dragging orbits it */
function driveCam(dt, bob) {
  if (G.state !== 'drive' || !world.yachtSpot) return;
  const ys = world.yachtSpot, c = ys.yachtCenter;
  const a = ys.yaw + look.yaw;
  const bx = Math.sin(a), bz = Math.cos(a);
  const sp = Math.abs(drive.v) / 12;
  const back = 23 + sp * 6, up = clamp(7.5 - look.pitch * 12, 2.5, 22);
  _dcP.set(c.x - bx * back, bob.y + up, c.z - bz * back);
  drive.cam.lerp(_dcP, Math.min(1, dt * 2.2));
  camera.position.copy(drive.cam);
  _dcT.set(c.x + Math.sin(ys.yaw) * 6, bob.y + 2.6, c.z + Math.cos(ys.yaw) * 6);
  camera.lookAt(_dcT);
}
function applySpot(id) {
  restoreYacht();
  walk.level = 0;
  if (id === 'yacht' && !(ownsYacht() && world.yachtSpot)) id = 'pier';
  const wp = save.walkPos && save.walkPos[save.loc];
  if (WALK_ENABLED && id === 'free' && wp && walkGround(wp.x, wp.z) !== null) {
    SPOT = freeSpot(wp.x, wp.z, wp.yaw);
    CAMERA_POS.set(wp.x, SPOT.ground + EYE, wp.z);
    save.spot[save.loc] = 'free';
  } else if (id === 'yacht') {
    SPOT = yachtStation(YACHT_STATIONS.find((t) => t.id === save.yachtStation) || YACHT_STATIONS[0]);
    CAMERA_POS.copy(SPOT.pos);
    save.spot[save.loc] = 'yacht';
  } else {
    SPOT = world.spotById(id === 'free' ? 'pier' : id);
    CAMERA_POS.copy(SPOT.pos);
    save.spot[save.loc] = SPOT.def.id;
  }
  look.tYaw = look.yaw = 0; look.tPitch = look.pitch = 0;
  cam.yaw = cam.tYaw = 0;
  placeProps();
  syncYacht();
}
// ----------------------------------------------------------- walking (first person)
// The angler can leave the fixed points and walk along the banks and the pier. Wherever they stop
// becomes a 'free' fishing point; near a named point they get that point's bonus.
const EYE = 1.65;
const FREE_DEF = { id: 'free', kind: 'walk', name: '자유 포인트', icon: '🚶', bonus: {} };
/** ground height the angler can stand on at (x, z), or null for water / off limits */
function walkGround(x, z) {
  if (onYacht()) { const [lx, lz] = yachtLocal(x, z); return yachtFloor(lx, lz, walk.level); }
  const kind = locationById(save.loc).pier;
  if (kind === 'concrete') { if (Math.abs(x) < 1.2 && z > -10 && z < 14) return 0.62; }
  else if (Math.abs(x) < 1.2 && z > -8.1 && z < 6.1) return 0.62;
  for (const s of world.spots) {
    if (s.def.kind === 'rock' && (x - s.base.x) ** 2 + (z - s.base.z) ** 2 < 1.35 * 1.35) return s.ground;
  }
  const h = terrainHeight(x, z);
  if (h < -0.55) return null;         // deeper than the knees
  if (lakeE(x, z) > 1.55) return null; // the foot of the mountains
  return h;
}
function surfaceAt(x, z) {
  if (onYacht()) return 'wood';
  const L = locationById(save.loc);
  if (walkGround(x, z) === 0.62 && Math.abs(x) < 1.3) return L.pier === 'concrete' ? 'stone' : 'wood';
  if (terrainHeight(x, z) < 0.02) return 'water';
  for (const s of world.spots) if (s.def.kind === 'rock' && (x - s.base.x) ** 2 + (z - s.base.z) ** 2 < 2) return 'stone';
  return save.loc === 'glacier' ? 'snow' : 'earth';
}
/** named fishing point the angler is standing at (gives its bonus), or the generic free point */
function namedSpotAt(x, z) {
  for (const s of world.spots) {
    if (s.def.kind === 'boat' || s.def.kind === 'ice') continue;
    const c = s.def.kind === 'pier' ? s.pos : s.base;
    const r = s.def.kind === 'pier' ? 3.2 : s.def.kind === 'rock' ? 1.8 : 4.5;
    if ((x - c.x) ** 2 + (z - c.z) ** 2 < r * r) return s.def;
  }
  return FREE_DEF;
}
function freeSpot(x, z, yaw) {
  const ground = walkGround(x, z) ?? 0;
  return { def: namedSpotAt(x, z), pos: new THREE.Vector3(x, ground + EYE, z), yaw, ground, base: new THREE.Vector3(x, ground, z), free: true };
}
const walk = { keys: { f: 0, b: 0, l: 0, r: 0, tl: 0, tr: 0, run: 0 }, speed: 0, phase: 0, holdT: 0, defT: 0,
  path: null, pathI: 0, face: null, stuckT: 0, mark: null, markA: 0,
  level: 0,   // on the yacht: 0 the main deck, 1 the flybridge
  then: null, // after this path: climb the ladder { dir, goal, lvl } and walk on
};
// ------------------------------------------------- tap to walk (on the yacht)
// Touch a spot on the deck and the angler walks there by themself, round walls and furniture.
const tapRay = new THREE.Raycaster();
const tapMark = new THREE.Group();
{
  const mm = new THREE.MeshBasicMaterial({ color: 0xffe7a0, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide });
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.17, 0.22, 40).rotateX(-Math.PI / 2), mm);
  const dot = new THREE.Mesh(new THREE.CircleGeometry(0.05, 20).rotateX(-Math.PI / 2), mm);
  tapMark.add(ring, dot);
  tapMark.userData.mat = mm;
  tapMark.renderOrder = 4;
  tapMark.visible = false;
}
const seen = (o) => { for (; o; o = o.parent) if (!o.visible) return false; return true; };
function clearPath() { walk.path = null; walk.stuckT = 0; walk.goal = null; walk.then = null; }
// local walking frame: deck coordinates on the yacht, plain world x/z on land
const toLocal = (x, z) => onYacht() ? yachtLocal(x, z) : [x, z];
const toWorld = (x, z) => onYacht() ? yachtWorld(x, z) : [x, z];
/** ground the angler could stand on, or the water surface / bed, under (x, z) on land */
function landSurface(x, z) { const g = walkGround(x, z); return g ?? Math.max(terrainHeight(x, z), 0); }
/** land tap: march along the ray to where it meets the ground, the pier or the water */
function tapLand() {
  const o = tapRay.ray.origin, d = tapRay.ray.direction;
  let prevT = 0;
  for (let t = 0.4; t < 70; t += t < 12 ? 0.15 : 0.4) {
    const x = o.x + d.x * t, y = o.y + d.y * t, z = o.z + d.z * t;
    if (y <= landSurface(x, z)) {
      // refine between the last two samples
      let a = prevT, b = t;
      for (let i = 0; i < 8; i++) { const m = (a + b) / 2; if (o.y + d.y * m <= landSurface(o.x + d.x * m, o.z + d.z * m)) b = m; else a = m; }
      return [o.x + d.x * b, o.z + d.z * b];
    }
    prevT = t;
  }
  return null;
}
/** nearest point the angler can stand on, searching rings round (x, z) on land */
function nearestLand(x, z, R) {
  if (walkGround(x, z) !== null) return [x, z];
  for (let r = 0.4; r <= R; r += 0.4) {
    let best = null, bd = 1e9;
    for (let i = 0; i < 16; i++) {
      const a = i / 16 * Math.PI * 2, px = x + Math.cos(a) * r, pz = z + Math.sin(a) * r;
      if (walkGround(px, pz) === null) continue;
      const dd = (px - CAMERA_POS.x) ** 2 + (pz - CAMERA_POS.z) ** 2;
      if (dd < bd) { bd = dd; best = [px, pz]; }
    }
    if (best) return best;
  }
  return null;
}
function tapMove(e) {
  if (shower.on) return false;
  if (G.state !== 'walk' && G.state !== 'ready') return false;
  if (!onYacht()) {
    if (G.state === 'ready' || (SPOT.def.kind === 'boat' || SPOT.def.kind === 'ice')) return false; // on land, taps walk only in tour mode
    const r = canvas.getBoundingClientRect();
    tapRay.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1), camera);
    const p = tapLand();
    const goal = p && nearestLand(p[0], p[1], 3);
    if (!goal) { toast('거기는 갈 수 없어요', 1.2, 'bad'); return true; }
    return walkTo(goal);
  }
  if (!world.yachtSpot) return false;
  const r = canvas.getBoundingClientRect();
  tapRay.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1), camera);
  tapRay.far = 80;
  const hit = tapRay.intersectObject(world.yachtSpot.prop, true).find((h) => h.object.isMesh && !h.object.isPoints && seen(h.object) && h.object.material && h.object.material.opacity !== 0);
  if (!hit) return false;
  const prop = world.yachtSpot.prop;
  const lp = prop.worldToLocal(hit.point.clone()), lx = lp.x, lz = lp.z;
  // which level was touched: anything at the height of the hardtop or above it (its edge, the
  // rails, the radar arch, the helm, the flybridge floor, and the hardtop seen from below out in the
  // cockpit) means the flybridge; from inside the cabin (ceiling, tops of the walls) it stays on the deck
  const cl = prop.worldToLocal(camera.position.clone());
  const inCabin = Math.abs(cl.x) < 1.6 && cl.z > -4.2 && cl.z < 3.6 && cl.y < FLY_Y - 0.2;
  const tl = lp.y > yachtDeckY(lz) + 2.0 && !inCabin ? 1 : 0;
  const goal = nearestWalkable(lx, lz, 1.6, tl);
  if (!goal) { toast('거기는 갈 수 없어요', 1.2, 'bad'); return true; }
  if (G.state === 'ready') startWalk();
  if (G.state !== 'walk') return false;
  if (tl === walk.level) return walkTo(goal);
  // the other level: walk to the ladder, climb it, then walk on to the spot
  const dir = tl > walk.level ? 'up' : 'down';
  if (ladderHere() === dir) { clearPath(); startClimb(dir, { goal, lvl: tl }); return true; }
  const ok = walkTo(walk.level === 0 ? LADDER.foot : LADDER.land, walk.level, { goal, lvl: tl });
  if (walk.path) walk.then = { dir, goal, lvl: tl };
  return ok;
}
/** walk on the yacht to the local deck point goal = [x, z] */
function walkTo(goal, lvl = walk.level, markAt = null) {
  const [sx, sz] = toLocal(CAMERA_POS.x, CAMERA_POS.z);
  // on land the angler heads straight for the spot and slides round trees and rocks on the way
  const path = onYacht() ? findPath(sx, sz, goal[0], goal[1], lvl) : [goal];
  if (!path) { toast('거기는 갈 수 없어요', 1.2, 'bad'); return true; }
  walk.path = path; walk.pathI = 0; walk.stuckT = 0; walk.goal = goal; walk.replans = 0; walk.best = 1e9; walk.noProg = 0; walk.then = null;
  if (walk.face === null) walk.face = SPOT.yaw;
  // the ring marks where the angler is finally going (up or down the ladder too)
  const mg = markAt ? markAt.goal : goal, ml = markAt ? markAt.lvl : lvl;
  walk.mark = { lx: mg[0], lz: mg[1], y: onYacht() ? (yachtFloor(mg[0], mg[1], ml) ?? YACHT_DECK) : (walkGround(mg[0], mg[1]) ?? 0), t: 0 };
  walk.markA = 1;
  if (!tapMark.parent) scene.add(tapMark);
  Haptics.tick();
  return true;
}
function updateTapMark(dt) {
  const m = walk.mark, show = m && G.state === 'walk';
  walk.markA = show ? (walk.path ? Math.min(1, walk.markA + dt * 6) : Math.max(0, walk.markA - dt * 2.5)) : 0;
  tapMark.visible = walk.markA > 0.01;
  if (!tapMark.visible) return;
  m.t += dt;
  const [x, z] = toWorld(m.lx, m.lz);
  tapMark.position.set(x, m.y + 0.035 + (onYacht() ? yachtDeckLift(x, z) : 0), z);
  tapMark.scale.setScalar(1 + 0.18 * Math.sin(m.t * 6) * (walk.path ? 1 : 0) + (1 - walk.markA) * 0.6);
  tapMark.userData.mat.opacity = 0.85 * walk.markA;
}
function waterAhead(yaw) {
  for (let d = 7; d < 48; d += 0.8) {
    const x = CAMERA_POS.x + Math.sin(-yaw) * d, z = CAMERA_POS.z - Math.cos(yaw) * d;
    if (terrainHeight(x, z) < -0.8) return true;
  }
  return false;
}
// walking around freely is switched off: the angler moves only between the fixed fishing points
const WALK_ENABLED = true;
function startWalk() {
  if (G.state !== 'ready') return;
  if (onYacht()) {
    // on the yacht the angler may walk anywhere on board: cabin, bedroom, bow sunpads, the flybridge
    walk.speed = 0;
    walk.level = 0;
    clearPath(); walk.face = SPOT.yaw;
    setState('walk');
    Haptics.tick();
    return;
  }
  if (!WALK_ENABLED) return;
  if (SPOT.def.kind === 'boat' || SPOT.def.kind === 'ice') { toast('여기서는 걸을 수 없어요 · 📍로 물가로 돌아가세요', 2, 'bad'); return; }
  if (!SPOT.free) SPOT = freeSpot(CAMERA_POS.x, CAMERA_POS.z, SPOT.yaw);
  walk.speed = 0;
  foldLook();
  clearPath(); walk.face = SPOT.yaw;
  tp.zoom = 2.6;
  setState('walk');
  Haptics.tick();
}
function stopWalk() {
  if (G.state !== 'walk') return;
  clearPath(); walk.face = null;
  foldLook();
  if (onYacht()) {
    // fish from the nearest station: stern, bow or a side deck
    const [lx, lz] = yachtLocal(CAMERA_POS.x, CAMERA_POS.z);
    let best = YACHT_STATIONS[0], bd = 1e9;
    for (const st of YACHT_STATIONS) { const d = (st.x - lx) ** 2 + (st.z - lz) ** 2; if (d < bd) { bd = d; best = st; } }
    SPOT = yachtStation(best);
    CAMERA_POS.copy(SPOT.pos);
    walk.level = 0;
    look.tYaw = look.yaw = 0; look.tPitch = look.pitch = 0;
    save.yachtStation = best.id;
    placeProps();
    persist();
    for (const k in walk.keys) walk.keys[k] = 0;
    setState('ready');
    updateHud(true);
    toast(`🛥️ 요트 ${best.name}에서 낚시 시작`, 1.6);
    return;
  }
  // fish the way the angler faces; if that's dry land, turn to the nearest water
  let fy = walk.face ?? SPOT.yaw;
  if (!waterAhead(fy)) {
    let best = null;
    for (let i = 1; i <= 12 && best === null; i++) for (const s of [1, -1]) { const a = wrapA(fy + s * i * Math.PI / 12); if (waterAhead(a)) { best = a; break; } }
    if (best === null) { toast('근처에 물이 없어요 · 물가로 가서 다시 눌러 주세요', 2, 'bad'); return; }
    fy = best;
  }
  clearPath(); walk.face = null;
  SPOT.yaw = fy;
  look.tYaw = look.yaw = 0; look.tPitch = look.pitch = 0;
  const d = namedSpotAt(CAMERA_POS.x, CAMERA_POS.z);
  SPOT.def = d;
  save.walkPos[save.loc] = { x: CAMERA_POS.x, z: CAMERA_POS.z, yaw: SPOT.yaw };
  save.spot[save.loc] = 'free';
  SPOT.base = new THREE.Vector3(CAMERA_POS.x, SPOT.ground, CAMERA_POS.z);
  placeProps();
  persist();
  for (const k in walk.keys) walk.keys[k] = 0;
  setState('ready');
  updateHud(true);
  toast(`${d.icon} ${d.name}에서 낚시 시작`, 1.6);
}
// in walk mode the view direction is the body direction: fold the free-look yaw into the heading
function foldLook() {
  const d = look.yaw;
  SPOT.yaw = wrapA(SPOT.yaw + d);
  look.yaw -= d; look.tYaw -= d;
}
let bumpT = 0;
function bump() {
  if (performance.now() - bumpT < 600) return;
  bumpT = performance.now();
  Haptics.tick();
  sound.step('earth');
}
function updateWalk(dt) {
  const K = walk.keys;
  if (shower.on) { for (const k in K) K[k] = 0; clearPath(); } // stand still under the water
  const turn = (K.tr - K.tl);
  if (turn) look.tYaw -= turn * 1.3 * dt;
  foldLook();
  const fwd = K.f - K.b, side = K.r - K.l;
  const keyMove = fwd || side;
  if (keyMove) { clearPath(); walk.face = null; } // the keys take over (keyboard)
  // following a tapped path: head for the next corner, easing to a stop at the end
  let pathOn = false, remain = 0, turnK = 1;
  if (walk.path) {
    const [lx, lz] = toLocal(CAMERA_POS.x, CAMERA_POS.z);
    const P = walk.path;
    while (walk.pathI < P.length && Math.hypot(P[walk.pathI][0] - lx, P[walk.pathI][1] - lz) < (walk.pathI < P.length - 1 ? 0.15 : 0.07)) walk.pathI++;
    if (walk.pathI >= P.length) {
      const th = walk.then;
      clearPath();
      if (th && nearAccess(th.dir)) startClimb(th.dir, th);
    }
    else {
      const wp = P[walk.pathI];
      remain = Math.hypot(wp[0] - lx, wp[1] - lz);
      for (let i = walk.pathI + 1; i < P.length; i++) remain += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]);
      const [wx, wz] = toWorld(wp[0], wp[1]);
      const want = Math.atan2(-(wx - CAMERA_POS.x), -(wz - CAMERA_POS.z));
      const d = wrapA(want - walk.face);
      // a person turns their body toward where they are going, slowing for sharp turns
      walk.face = wrapA(walk.face + d * Math.min(1, dt * 7));
      turnK = clamp(1.15 - Math.abs(d) * 0.9, 0.2, 1);
      pathOn = true;
      // the camera swings round behind them as they go (unless the player is dragging it)
      if (!look.drag) { SPOT.yaw = wrapA(SPOT.yaw + wrapA(walk.face - SPOT.yaw) * Math.min(1, dt * 1.1) * Math.min(1, walk.speed / 1.4)); }
    }
  }
  const moving = keyMove || pathOn;
  walk.holdT = keyMove ? walk.holdT + dt : 0;
  const run = K.run || walk.holdT > 2.2 || (pathOn && walk.runPath); // keep holding to break into a jog
  let target = moving ? (run ? 3.4 : 1.6) : 0;
  if (pathOn) {
    if (remain > 6) walk.runPath = true; else if (remain < 2.2) walk.runPath = false;
    target = Math.min(walk.runPath ? 3.0 : 1.5, 0.25 + Math.sqrt(remain) * 1.6) * turnK;
  } else walk.runPath = false;
  walk.speed += (target - walk.speed) * Math.min(1, dt * (moving ? 4 : 8));
  if (walk.speed > 0.02 && (moving || walk.lastW)) {
    const yaw = SPOT.yaw;
    if (pathOn) walk.lastW = [-Math.sin(walk.face), -Math.cos(walk.face)];
    else if (keyMove) {
      // forward is -z rotated by yaw (three.js camera convention), right is +x rotated
      const fx = -Math.sin(yaw), fz = -Math.cos(yaw), rx = Math.cos(yaw), rz = -Math.sin(yaw);
      const n = Math.hypot(fwd, side);
      walk.lastW = [(fx * fwd + rx * side) / n, (fz * fwd + rz * side) / n];
    }
    const wade = !onYacht() && terrainHeight(CAMERA_POS.x, CAMERA_POS.z) < -0.05 ? 0.6 : 1; // water drags at the legs
    let step = walk.speed * dt * wade;
    if (pathOn) step = Math.min(step, remain + 0.01); // never overshoot the spot
    const dx = walk.lastW[0] * step, dz = walk.lastW[1] * step;
    const g0 = walkGround(CAMERA_POS.x, CAMERA_POS.z) ?? SPOT.ground;
    const ok = (x, z) => {
      const g = walkGround(x, z);
      if (g === null) return false;
      const rise = g - g0, len = Math.hypot(x - CAMERA_POS.x, z - CAMERA_POS.z) || 1e-4;
      return rise < 0.9 || rise / len < 1.1 || Math.abs(rise) < 0.08; // up a step or gentle slope only
    };
    const tryMove = (x, z) => {
      // trees and boulders push the angler aside, so they slide around trunks instead of passing through
      const [rx, rz, hit] = world.resolveCollision(x, z, 0.42);
      if (!ok(rx, rz)) return false;
      if (hit) bump();
      if (hit && Math.hypot(rx - CAMERA_POS.x, rz - CAMERA_POS.z) < step * 0.15) return false;
      CAMERA_POS.x = rx; CAMERA_POS.z = rz;
      return true;
    };
    // slide along shores and pier edges instead of sticking to them
    const moved = tryMove(CAMERA_POS.x + dx, CAMERA_POS.z + dz) || tryMove(CAMERA_POS.x + dx, CAMERA_POS.z) || tryMove(CAMERA_POS.x, CAMERA_POS.z + dz);
    if (!moved) walk.speed *= 0.5;
    // caught on a corner or not getting any closer: plan again from where the angler now stands
    // (a few times), so they step round the obstacle instead of treading on the spot
    if (pathOn) {
      walk.stuckT = moved ? Math.max(0, walk.stuckT - dt) : walk.stuckT + dt;
      if (remain < walk.best - 0.03) { walk.best = remain; walk.noProg = 0; } else walk.noProg += dt;
      if (walk.stuckT > 0.25 || walk.noProg > 0.6) {
        const [lx, lz] = toLocal(CAMERA_POS.x, CAMERA_POS.z);
        const np = onYacht() && walk.replans++ < 5 && walk.goal ? findPath(lx, lz, walk.goal[0], walk.goal[1], walk.level) : null;
        if (np) { walk.path = np; walk.pathI = 0; walk.stuckT = 0; walk.noProg = 0; walk.best = 1e9; }
        else {
          // caught on the corner by the ladder: close enough, so just take hold of it and climb
          const th = walk.then;
          clearPath();
          if (th && nearAccess(th.dir)) startClimb(th.dir, th);
        }
      }
    }
    const before = walk.phase;
    walk.phase += step * 4.4;
    if (Math.floor(before / Math.PI) !== Math.floor(walk.phase / Math.PI) && walk.speed > 0.6) sound.step(surfaceAt(CAMERA_POS.x, CAMERA_POS.z));
  } else if (!moving) walk.lastW = null;
  updateTapMark(dt);
  const ground = walkGround(CAMERA_POS.x, CAMERA_POS.z) ?? SPOT.ground;
  SPOT.ground += (ground - SPOT.ground) * Math.min(1, dt * 10);
  const bobAmp = Math.min(1, walk.speed / 1.6) * (walk.speed > 2 ? 0.05 : 0.032);
  CAMERA_POS.y = SPOT.ground + EYE + Math.abs(Math.sin(walk.phase)) * bobAmp - bobAmp * 0.5;
  SPOT.pos.copy(CAMERA_POS);
  SPOT.base.set(CAMERA_POS.x, SPOT.ground, CAMERA_POS.z);
  document.body.classList.toggle('nearBed', nearBed());
  const ns = nearSeat();
  document.body.classList.toggle('nearSeat', !!ns);
  document.body.classList.toggle('nearSunbed', !!ns && ns.kind === 'lie');
  document.body.classList.toggle('atShower', atShower());
  document.body.classList.toggle('atHelm', atHelm());
  const lad = ladderHere();
  document.body.classList.toggle('ladderUp', lad === 'up');
  document.body.classList.toggle('ladderDown', lad === 'down');
  walk.defT -= dt;
  if (walk.defT <= 0 && !onYacht()) {
    walk.defT = 0.3;
    const d = namedSpotAt(CAMERA_POS.x, CAMERA_POS.z);
    if (d !== SPOT.def) { SPOT.def = d; updateHud(true); }
  }
}

// soft fill light from the viewer so fish facing the camera are never pitch black
const fill = new THREE.DirectionalLight(0xffffff, 0.5);
scene.add(fill, fill.target);
world.setHour(useRealTime() ? realHour() : save.hour);
const rod = new Rod(scene);
const avatar = new Avatar(scene);
if (save.outfit !== 'basic') setTimeout(() => dress(avatar, outfitById(save.outfit)), 1500); // dyed once the start-up rush is over
const bobber = new Bobber(scene);
// hook and bait under the bobber, seen while the line is out of the water
const baitRig = new BaitRig(scene, () => createFish(SPECIES.find((s) => s.id === 'loach'), 8));
const baitClose = new BaitCloseup(() => createFish(SPECIES.find((s) => s.id === 'loach'), 8));
const fx = new Effects(scene);
const lfx = new LegendFX(scene);
const fwx = new Fireworks(scene);
fwx.onLaunch = () => sound.fwLaunch();
fwx.onBurst = (d, kind) => {
  // light travels at once, the bang arrives later
  setTimeout(() => { sound.fwBoom(d, kind); if (d < 140) Haptics.pattern([[30, 160], [40, 0], [18, 90]]); }, Math.min(600, d / 340 * 1000));
};
const input = new Input();
const sound = new Sound();

function applySettings() {
  const s = save.settings;
  Haptics.enabled = s.vib;
  Haptics.strength = s.vibStrength;
  sound.setEnabled(s.sound);
  sound.simStyle = 'teleport'; // travel sound: the transport beam
  input.useSensors = s.sensors;
  input.sensitivity = s.sens;
  // the phone's motion sensors only run while motion controls are on
  try { if (window.FishingNative && window.FishingNative.setSensorsActive) window.FishingNative.setSensorsActive(!!s.sensors); } catch (e) { /* older app */ }
  document.body.classList.toggle('saver', !!s.saver);
  rod.setStyle(RODS[save.rod]);
}
applySettings();

// ================================================================== camera
const cam = { yaw: 0, pitch: -0.1, tYaw: 0, tPitch: -0.1, shake: 0 };
// free look: the player can drag the screen to look around the scenery while nothing urgent happens
const look = { yaw: 0, pitch: 0, tYaw: 0, tPitch: 0, drag: null, lastTap: 0 };
const LOOK_FREE = new Set(['ready', 'walk', 'bed', 'seat', 'climb', 'drive', 'waiting', 'approach', 'retrieve']);
const baseQuat = new THREE.Quaternion();
// ------------------------------------------------- third-person view while walking around the yacht
// The camera follows behind the angler's shoulder (like an open-world game); dragging orbits it and
// the angler walks where the camera looks. It is pulled in when a wall or the roof is in the way.
const tp = { blend: 0, dist: 2.6, zoom: 2.4, head: new THREE.Vector3(), cols: null, colsOf: null };
const tpView = () => G.state === 'walk' || ((G.state === 'seat' || G.state === 'climb') && onYacht());
const tpRay = new THREE.Raycaster();
function tpColliders() {
  const y = world.yachtSpot && world.yachtSpot.prop;
  if (!y) return [];
  if (tp.colsOf !== y) {
    tp.colsOf = y;
    tp.cols = [];
    y.traverse((o) => {
      if (!o.isMesh || o.isPoints || !o.geometry) return;
      if (o.geometry.type === 'TubeGeometry' || o.geometry.type === 'CircleGeometry') return; // rails, lights
      if (!o.geometry.boundingSphere) o.geometry.computeBoundingSphere();
      if (o.geometry.boundingSphere.radius < 0.25) return; // bottles, flowers and other small things
      tp.cols.push(o);
    });
  }
  return tp.cols;
}
const _tpA = new THREE.Vector3(), _tpB = new THREE.Vector3(), _tpD = new THREE.Vector3();
function thirdPerson(dt, bob) {
  const want = tpView() ? 1 : 0;
  // leaving: cut straight back to the angler's eyes (easing back would fly the camera through the head)
  tp.blend = want ? tp.blend + (1 - tp.blend) * Math.min(1, dt * 4) : 0;
  if (tp.blend < 0.001) { tp.blend = 0; return; }
  // the angler's head (what the first-person eye would be)
  tp.head.set(CAMERA_POS.x, CAMERA_POS.y + bob.y, CAMERA_POS.z);
  const yaw = camera.rotation.y;
  const pitch = clamp(camera.rotation.x - 0.08, -1.0, 0.45);
  const fx = -Math.sin(yaw) * Math.cos(pitch), fy = Math.sin(pitch), fz = -Math.cos(yaw) * Math.cos(pitch);
  const rx = Math.cos(yaw), rz = -Math.sin(yaw);
  // pivot just above and right of the head, camera behind it along the view direction
  const side = 0.3 * clamp((tp.zoom - 1.2) / 1.2, 0, 1);
  _tpA.set(tp.head.x + rx * side, tp.head.y + 0.08 - 0.12 * (1 - side / 0.3), tp.head.z + rz * side);
  _tpD.set(-fx, -fy, -fz).normalize();
  let d = tp.zoom;
  tpRay.set(_tpA, _tpD);
  tpRay.far = d + 0.3;
  const hit = tpRay.intersectObjects(tpColliders(), false)[0];
  if (hit) d = Math.max(0.35, hit.distance - 0.22);
  if (!onYacht()) {
    // on land: hills, banks and the water surface stop the camera
    for (let s = 0.3; s < d; s += 0.2) {
      const x = _tpA.x + _tpD.x * s, y = _tpA.y + _tpD.y * s, z = _tpA.z + _tpD.z * s;
      if (y < Math.max(terrainHeight(x, z), 0.05) + 0.25) { d = Math.max(0.35, s - 0.25); break; }
    }
  }
  // pull in at once, ease back out
  tp.dist = d < tp.dist ? d : tp.dist + (d - tp.dist) * Math.min(1, dt * 2.5);
  _tpB.copy(_tpA).addScaledVector(_tpD, tp.dist);
  const k = tp.blend;
  camera.position.lerp(_tpB, k);
  camera.rotation.set(camera.rotation.x + (pitch - camera.rotation.x) * k, yaw, camera.rotation.z * (1 - k));
}
const _eul = new THREE.Euler(0, 0, 0, 'YXZ');
function updateCamera(dt, t) {
  cam.yaw += (cam.tYaw - cam.yaw) * Math.min(1, dt * 2.2);
  cam.pitch += (cam.tPitch - cam.pitch) * Math.min(1, dt * 2.2);
  cam.shake = Math.max(0, cam.shake - dt * 2);
  const sx = Math.sin(t * 0.6) * 0.008 + (Math.random() - 0.5) * cam.shake * 0.02;
  const sy = Math.sin(t * 0.83) * 0.01 + (Math.random() - 0.5) * cam.shake * 0.02;
  const bob = shipBob(world.spotBob(SPOT));
  // peering down at the water the angler leans forward over it, the eye moving out and down a little
  const lean = tpView() || G.state === 'bed' ? 0 : clamp(-(cam.pitch + look.pitch) - 0.45, 0, 0.7);
  const lyaw = SPOT.yaw + cam.yaw + look.yaw;
  camera.position.set(CAMERA_POS.x + sx - Math.sin(lyaw) * lean * 0.6, CAMERA_POS.y + sy + bob.y - lean * 0.24, CAMERA_POS.z - Math.cos(lyaw) * lean * 0.6);
  G.lean = lean;
  document.body.classList.toggle('peer', lean > 0.25 && LOOK_FREE.has(G.state));
  // anything that needs the player's attention brings the view back to the water in front
  if (!LOOK_FREE.has(G.state) && !look.drag) { look.tYaw = 0; look.tPitch = 0; }
  const k = Math.min(1, dt * (look.drag ? 14 : LOOK_FREE.has(G.state) ? 6 : 3.5));
  look.yaw += (look.tYaw - look.yaw) * k;
  look.pitch += (look.tPitch - look.pitch) * k;
  _eul.set(cam.pitch + sy * 0.2 + bob.pitch * 0.6, SPOT.yaw + cam.yaw + sx * 0.2, bob.roll * 0.6);
  baseQuat.setFromEuler(_eul);
  camera.rotation.set(clamp(cam.pitch + look.pitch + sy * 0.2 + bob.pitch * 0.6, -1.45, 1.2), SPOT.yaw + cam.yaw + look.yaw + sx * 0.2, bob.roll * 0.6);
  thirdPerson(dt, bob);
  driveCam(dt, bob);
  camera.updateMatrixWorld();
  $('btnRecenter').classList.toggle('show', LOOK_FREE.has(G.state) && G.state !== 'walk' && G.state !== 'drive' && (Math.abs(look.tYaw) > 0.25 || Math.abs(look.tPitch) > 0.2));
  fill.position.copy(camera.position).add(V3().set(0.6, 1.2, 0.8).applyQuaternion(camera.quaternion));
  fill.target.position.copy(camera.position).add(V3().set(0, 0, -3).applyQuaternion(camera.quaternion));
  const show = G.state === 'landing' || G.state === 'legendLanding' || G.state === 'showcase';
  fill.intensity += ((show ? 2.2 : 0.45 + world.night * 0.3) - fill.intensity) * Math.min(1, dt * 3);
}

// ============================================================ ambient fish
function pickLakePoint(minDepth = -1.8) {
  for (let i = 0; i < 60; i++) {
    const [dx, dz] = spotDir((Math.random() - 0.5) * 1.8);
    const d = 8 + Math.random() * 75;
    const x = CAMERA_POS.x + dx * d, z = CAMERA_POS.z + dz * d;
    if (terrainHeight(x, z) < minDepth) return new THREE.Vector3(x, 0, z);
  }
  const [dx, dz] = spotDir(0);
  return new THREE.Vector3(CAMERA_POS.x + dx * 30, 0, CAMERA_POS.z + dz * 30);
}
function weightedPick(items, wf) {
  let total = 0;
  const ws = items.map((it) => { const w = wf(it); total += w; return w; });
  let r = Math.random() * total;
  for (let i = 0; i < items.length; i++) { r -= ws[i]; if (r <= 0) return items[i]; }
  return items[items.length - 1];
}
function randomLength(sp, bias = 1.7) {
  return sp.len[0] + (sp.len[1] - sp.len[0]) * Math.pow(Math.random(), bias);
}

function localSpecies() { return inHidden() ? SPECIES.filter((s) => !LEGEND_FISH.has(s.id) && !s.special) : SPECIES.filter((s) => s.locs.includes(save.loc)); }
const ambient = [];
function addAmbient() {
  const sp = weightedPick(localSpecies(), (s) => (LEGEND_FISH.has(s.id) && !(legendHere() && legendHere().fish === s.id) ? 0 : 1) * Math.pow(RARITY[s.rarity].weight, 0.75) * (isActiveHour(s, world.hour) ? 1 : 0.3));
  const f = createFish(sp, randomLength(sp));
  const p = pickLakePoint(-2.2);
  f.group.position.set(p.x, sp.shape.flat ? -2 : rand(-1.4, -0.6), p.z);
  f.data = { target: pickLakePoint(-2.2), speed: rand(0.35, 0.9) * (0.6 + sp.speed * 0.4), heading: Math.random() * 6.28, depth: f.group.position.y };
  scene.add(f.group);
  ambient.push(f);
}
applySpot(save.spot[save.loc] || 'pier');
for (let i = 0; i < 7; i++) addAmbient();
let ambientSwapT = 30;

function steerFish(f, target, speed, dt, turnRate = 1.4) {
  const p = f.group.position;
  const dx = target.x - p.x, dz = target.z - p.z;
  const desired = Math.atan2(-dz, dx);
  let diff = desired - f.data.heading;
  while (diff > Math.PI) diff -= Math.PI * 2;
  while (diff < -Math.PI) diff += Math.PI * 2;
  const turn = clamp(diff, -turnRate * dt, turnRate * dt);
  f.data.heading += turn;
  p.x += Math.cos(f.data.heading) * speed * dt;
  p.z -= Math.sin(f.data.heading) * speed * dt;
  f.group.rotation.y = f.data.heading;
  f.uniforms.uBend.value += (clamp(-diff * 0.25, -0.12, 0.12) - f.uniforms.uBend.value) * Math.min(1, dt * 3);
  return Math.hypot(dx, dz);
}
function animateSwim(f, dt, speed, amp = 0.06) {
  const freq = 5 + speed * 9 / Math.max(0.3, f.lenM);
  f.uniforms.uFreq.value = 1;
  f.uniforms.uTime.value += dt * Math.min(freq, 18);
  f.uniforms.uAmp.value += (amp - f.uniforms.uAmp.value) * Math.min(1, dt * 4);
}

function updateAmbient(dt) {
  for (const f of ambient) {
    const d = steerFish(f, f.data.target, f.data.speed, dt, 0.9);
    if (d < 2) f.data.target = pickLakePoint(-2.2);
    const p = f.group.position;
    const floor = terrainHeight(p.x, p.z) + 0.35;
    p.y += (Math.min(-0.45, Math.max(f.data.depth, floor)) - p.y) * Math.min(1, dt);
    animateSwim(f, dt, f.data.speed, 0.05);
  }
  ambientSwapT -= dt;
  if (ambientSwapT < 0) {
    ambientSwapT = rand(25, 45);
    const old = ambient.shift();
    scene.remove(old.group);
    disposeFish(old);
    addAmbient();
  }
}

// ========================================================== fleeing fish
const fleeing = [];
function fleeFish(f) {
  if (!f) return;
  f.data = f.data || {};
  f.data.fleeT = 0;
  fleeing.push(f);
}
function updateFleeing(dt) {
  for (let i = fleeing.length - 1; i >= 0; i--) {
    const f = fleeing[i];
    f.data.fleeT += dt;
    const h = f.group.rotation.y;
    f.group.position.x += Math.cos(h) * 3 * dt;
    f.group.position.z -= Math.sin(h) * 3 * dt;
    f.group.position.y -= 0.8 * dt;
    f.inner.rotation.z = Math.max(f.inner.rotation.z - dt * 2, -0.4);
    animateSwim(f, dt, 3, 0.12);
    if (f.data.fleeT > 2.5) {
      scene.remove(f.group);
      disposeFish(f);
      fleeing.splice(i, 1);
    }
  }
}

// ================================================================== game
const G = {
  state: 'title',
  t: 0,
  aim: 0,
  power: 0,
  target: V3(),
  castDist: 0,
  zone: 'near',
  bobberPos: V3(),
  bobberDip: 0,
  bobberDipTarget: 0,
  flightStart: V3(),
  flightDur: 1,
  released: false,
  waitT: 0,
  fish: null,
  nibbles: 0,
  nibbleT: 0,
  nibbled: false,
  dryT: 0, dryNext: 70, dryKey: '', nudgeTO: 0,
  biteWindow: 1,
  hookTiming: 'good',
  rodElev: 0.75,
  rodElevT: 0.75,
  reelHeld: false,
  fight: null,
  landing: null,
  catchInfo: null,
  retrieveStart: V3(),
  panel: null,
};
window.__game = G;

function setState(s) {
  // fight-only overlays must not outlive the fight
  if (s !== 'fight') $('dirHint').classList.remove('show');
  G.state = s;
  G.t = 0;
  document.body.dataset.state = s;
  if (photo.on && !PHOTO_OK.has(s)) exitPhoto(); // a bite (or anything urgent) brings the interface back
  updateActionButton();
  if (!['ready', 'walk'].includes(s)) { $('baitDrawer')?.classList.remove('show'); $('invDrawer')?.classList.remove('show'); }
  if (s === 'ready' && G.baitOut) {
    const b = G.baitOut; G.baitOut = null;
    setTimeout(() => toast(`${b.icon} ${b.name}을(를) 다 썼어요 · 🪱 지렁이로 바꿨어요 (🛒 상점에서 다시 살 수 있어요)`, 3, 'warn'), 900);
  }
}

function zoneOf(d) { return d < 18 ? 'near' : d < 32 ? 'mid' : 'far'; }
const ZONE_NAME = { near: '가까운 물가', mid: '호수 중간', far: '먼 깊은 곳' };

// ---------------------------------------------------------------- prompts
let toastTimer = 0;
function toast(msg, dur = 2.2, cls = '') {
  const el = $('toast');
  el.textContent = msg;
  el.className = 'show ' + cls;
  toastTimer = dur;
}
function prompt(msg) { $('prompt').innerHTML = msg; }

function sensorsOn() { return input.sensorsAvailable() && input.hasGyro; }

// ------------------------------------------------------------- casting
function startCharging() {
  setState('charging');
  G.power = 0;
}
function doCast(power) {
  missionEv('cast');
  power = clamp(power, 0.08, 1);
  G.aim = clamp(input.steer * 0.45, -0.5, 0.5);
  let d = 7 + power * 41;
  const cx = CAMERA_POS.x, cz = CAMERA_POS.z;
  for (; d > 5; d -= 0.8) {
    const [ax, az] = spotDir(G.aim);
    const x = cx + ax * d, z = cz + az * d;
    if (terrainHeight(x, z) < -0.8) { G.target.set(x, 0, z); break; }
  }
  G.castDist = d;
  G.zone = zoneOf(d);
  const shift = (SPOT.def.bonus && SPOT.def.bonus.zoneShift) || 0;
  const Z = ['near', 'mid', 'far'];
  G.fishZone = Z[clamp(Z.indexOf(G.zone) + shift, 0, 2)];
  G.released = false;
  G.flightDur = 0.55 + d * 0.02;
  setState('casting');
  Haptics.cast();
  sound.whoosh();
  input.clearSwings();
}

// a legend fish has its own chance per bite, the same in every legend area: about 1 in 25 when cast to
// its distance in its hours, less otherwise; bait, rod, weather, spot and luck nudge it a little
const LEGEND_BASE = 0.04, LEGEND_MAX = 0.08;
function legendChance(sp) {
  let p = LEGEND_BASE;
  if (sp.zone !== (G.fishZone || G.zone)) p *= 0.55;
  if (!isActiveHour(sp, world.hour)) p *= 0.5;
  p *= Math.sqrt(clamp(curBait().factor(sp), 0.5, 2));
  if (rodTier(save.rod) < sp.minRod) p *= 0.85;
  const B = SPOT.def.bonus || {};
  if (B.rare) p *= Math.sqrt(B.rare);
  if (G.wx && G.wx.rare) p *= Math.sqrt(G.wx.rare);
  p *= 1 + 0.02 * ST('luk');
  return Math.min(LEGEND_MAX, p);
}
/** the legend fish that can bite right here (GPS area + its fishing place + level), or null */
function legendFishHere() {
  const L = legendHere();
  if (!L || inHidden()) return null;
  const sp = SPECIES.find((x) => x.id === L.fish);
  return sp && sp.locs.includes(save.loc) && !lockedFor(sp) ? sp : null;
}
function pickSpecies() {
  const hour = world.hour;
  const lsp = legendFishHere();
  if (lsp && Math.random() < legendChance(lsp)) return lsp;
  return weightedPick(localSpecies(), (sp) => {
    let w = RARITY[sp.rarity].weight;
    const HID = inHidden(); // the vortex pond: every water's fish, any hour, any depth
    w *= HID || isActiveHour(sp, hour) ? 1 : 0.1;
    w *= HID ? 1 : sp.zone === (G.fishZone || G.zone) ? 1.9 : 0.65;
    if (HID) { if (sp.locs.includes('hidden')) w *= 6; if (sp.rarity >= 2) w *= 2.2; }
    const B = SPOT.def.bonus || {};
    if (B.rare && sp.rarity >= 3) w *= B.rare;
    if (G.wx && G.wx.rare && sp.rarity >= 3) w *= G.wx.rare; // fog and snow bring rarer fish
    // legendary fish only bite where the player really is (GPS)
    if (LEGEND_FISH.has(sp.id)) return 0; // (rolled for above, at a fixed chance)
    if (rodTier(save.rod) < sp.minRod) w *= 0.45;
    w *= curBait().factor(sp);
    if (lockedFor(sp)) return 0; // too high level for this angler
    if (sp.rarity >= 3) w *= 1 + 0.05 * ST('luk');
    return w;
  });
}

// ---------------------------------------------------------------- bite pacing
// Waits are irregular (mostly 9-22 s, sometimes quick, sometimes long). Every spot also has a mood
// (some are just quiet for a while) and fishing pressure: each fish caught there makes the rest
// warier, recovering over a few minutes. Moving to another point is the cure for a dead spot.
const spotHeat = new Map();
function spotKey() {
  if (SPOT.free && SPOT.def.id === 'free') return save.loc + ':free:' + Math.round(SPOT.base.x / 6) + ',' + Math.round(SPOT.base.z / 6);
  return save.loc + ':' + SPOT.def.id;
}
function spotHeatNow() {
  const k = spotKey(), now = performance.now() / 1000;
  let h = spotHeat.get(k);
  if (!h || now - h.born > 900) { h = { born: now, mood: 0.55 + Math.random() * 0.8, pressure: h ? h.pressure : 0, t: now }; spotHeat.set(k, h); }
  h.pressure = Math.max(0, h.pressure - (now - h.t) / 180);
  h.t = now;
  return h;
}
function biteWait() {
  if (inHidden()) return rand(0.2, 0.7);
  const r = Math.random();
  let w = r < 0.22 ? rand(3, 7) : r < 0.8 ? rand(7, 17) : rand(17, 36);
  const h = spotHeatNow();
  w *= (1 + 0.3 * h.pressure) / h.mood;
  return w * curBait().speed * ((G.wx && G.wx.bite) || 1) * (fresh() ? FRESH_BITE : 1) / (1 + 0.03 * ST('sen'));
}
/** time without a bite at this spot; past a minute or so the game suggests moving */
function trackDry(dt) {
  if (inHidden()) { G.dryT = 0; return; }
  const k = spotKey();
  if (k !== G.dryKey) { G.dryKey = k; G.dryT = 0; G.dryNext = 70; }
  if (G.panel || !['waiting', 'approach', 'nibble'].includes(G.state)) return;
  G.dryT += dt;
  if (G.dryT < G.dryNext) return;
  G.dryNext = G.dryT + 90;
  const quiet = spotHeatNow().mood < 0.85;
  toast(quiet ? '🌫️ 오늘은 이 자리 물고기가 영 예민하네요…\n📍 다른 포인트로 자리를 옮겨 보세요'
    : '🎣 입질이 뜸하네요…\n📍 다른 포인트로 자리를 옮겨 보세요', 4.5, 'tip');
  const b = $('btnSpot');
  b.classList.remove('nudge'); void b.offsetWidth; b.classList.add('nudge');
  clearTimeout(G.nudgeTO); G.nudgeTO = setTimeout(() => b.classList.remove('nudge'), 8000);
}

function spawnBiter() {
  let sp = pickSpecies();
  if (pickSpeciesOverride) { sp = pickSpeciesOverride; pickSpeciesOverride = null; }
  const B = SPOT.def.bonus || {};
  const bt = curBait();
  const len = randomLength(sp, 1.7 / ((B.size || 1) * ((G.wx && G.wx.size) || 1) * (bt.factor(sp) >= 1 ? bt.size : 1) * (1 + 0.012 * ST('luk'))));
  const f = createFish(sp, len);
  let start = null;
  for (let i = 0; i < 12; i++) {
    const a = Math.random() * Math.PI * 2;
    const R = inHidden() ? 2.5 : 7;
    const x = G.target.x + Math.cos(a) * R, z = G.target.z + Math.sin(a) * R;
    if (terrainHeight(x, z) < -1.4) { start = new THREE.Vector3(x, -1.4, z); break; }
  }
  if (!start) { const [ax, az] = spotDir(G.aim); start = new THREE.Vector3(G.target.x + ax * 5, -1.2, G.target.z + az * 5); }
  f.group.position.copy(start);
  f.data = { heading: Math.atan2(-(G.target.z - start.z), G.target.x - start.x), speed: 0.9 };
  f.group.rotation.y = f.data.heading;
  scene.add(f.group);
  G.fish = f;
  setState('approach');
}

function biterMouthTarget(f) {
  // position the fish so that its head is just under the bobber
  const h = f.data.heading;
  return new THREE.Vector3(G.target.x - Math.cos(h) * f.lenM * 0.5, -0.35 - f.lenM * 0.1, G.target.z + Math.sin(h) * f.lenM * 0.5);
}

/** the strike: early in the window is clean, late in it the fish may already be spitting the hook */
function trySetHook(strength) {
  const u = G.t / G.biteWindow;
  if (!inHidden() && u > 0.55 && Math.random() < (u - 0.55) * 1.3) { fail('한 박자 늦었다… 바늘이 빠졌다'); return; }
  G.hookTiming = inHidden() || u < 0.4 ? 'perfect' : u < 0.7 ? 'good' : 'late';
  hookSet(strength);
}

function hookSet(strength) {
  const f = G.fish;
  const sp = f.sp;
  const sizeF = (f.lengthCm - sp.len[0]) / (sp.len[1] - sp.len[0]);
  const dx = G.target.x - CAMERA_POS.x, dz = G.target.z - CAMERA_POS.z;
  G.fight = {
    dist: Math.hypot(dx, dz),
    ang: wrapA(Math.atan2(dx, -dz) + SPOT.yaw),
    stamina: 1,
    tension: 0.45,
    lateral: 0, lateralT: 0,
    runAway: 1, runT: 1,
    burst: 0,
    modeT: 0.4,
    snapT: 0, slackT: 0,
    jumpT: -1, jumpDur: 1, jumpH: 0.8,
    pump: 0,
    sizeF,
    depth: -0.4,
    dragAcc: 0, reelAcc: 0,
    wake: 0,
    maxDist: 0,
  };
  G.fight.maxDist = G.fight.dist + 25;
  if (inHidden()) G.fight.stamina = 0.35; // vortex fish come in already half tired
  else if (G.hookTiming === 'perfect') G.fight.stamina = 0.9; // a clean strike tires the fish a little
  else if (G.hookTiming === 'late') G.fight.tension = 0.6; // barely hooked: the line starts tight
  Haptics.hookSet();
  sound.splash(0.8);
  fx.splash(G.bobberPos, 0.8, 50);
  cam.shake = 0.6;
  setState('fight');
  const r = RARITY[sp.rarity];
  toast(G.hookTiming === 'perfect' ? '완벽한 챔질!' : G.hookTiming === 'late' ? '겨우 걸었다!' : '걸렸다!', 1.4, G.hookTiming === 'late' ? '' : 'good');
  G.hookTiming = 'good';
  $('fishHint').textContent = sp.rarity >= 4 ? '엄청난 힘이다…! 대물이다!' : sp.rarity >= 3 ? '묵직한 손맛! 범상치 않다' : '무언가 걸렸다!';
  $('fishHint').style.color = sp.rarity >= 4 ? r.color : '';
}

function fail(msg, retrieve = true) {
  toast(msg, 2.6, 'bad');
  sound.fail();
  if (G.fish) { fleeFish(G.fish); G.fish = null; }
  G.fight = null;
  if (retrieve) startRetrieve(); else setState('ready');
}

function startRetrieve() {
  G.retrieveStart.copy(G.bobberPos);
  setState('retrieve');
}

// ---------------------------------------------------------------- catch
function fishWeightG(sp, len) { return sp.k * len * len * len; }

function startLanding() {
  const f = G.fish;
  const sp = f.sp;
  const len = f.lengthCm;
  const w = fishWeightG(sp, len);
  const { affixes, ancient } = rollAffixes(sp);
  const rec = { id: sp.id, len, affixes, ancient, loc: save.loc, hour: world.hour, t: Date.now() };
  const ap = appraise(rec, sp);
  const prev = save.log[sp.id];
  const isNew = !prev;
  const isRecord = !!prev && len > prev.maxLen;
  save.log[sp.id] = {
    n: (prev ? prev.n : 0) + 1,
    maxLen: Math.max(prev ? prev.maxLen : 0, len),
    maxW: Math.max(prev ? prev.maxW : 0, w),
    best: !prev || isRecord || !prev.best ? rec : prev.best,
  };
  save.total++;
  save.catchLog.push({ ...rec, fate: 'new' });
  if (save.catchLog.length > BUCKET_MAX) save.catchLog.splice(0, save.catchLog.length - BUCKET_MAX);
  if (!inHidden()) spotHeatNow().pressure += 1;
  if (inHidden() && save.hidden) save.hidden.caught = (save.hidden.caught || 0) + 1;
  const xp = Math.round(catchXP(sp, rec, isNew) * (rested() ? RESTED_XP : 1));
  const lvBefore = save.char.level;
  const ups = addXP(save.char, xp);
  persist();
  missionEv('catch', sp);
  G.catchInfo = { sp, rec, value: ap.value, isNew, isRecord, xp, ups, lvBefore, rested: rested() };

  const start = f.group.position.clone();
  const startQ = f.group.quaternion.clone();
  G.landing = { start, startQ, startScale: f.group.scale.x };
  if (LEGEND_FISH.has(sp.id)) { startLegendLanding(start, rec); return; }
  fx.splash(start, 1.2, 70);
  sound.splash(1.4);
  Haptics.catch();
  setState('landing');
}

// ------------------------------------------------- legendary catch cinematic
// slow-motion leap through a pillar of golden light, letterbox bars, a big title, then the card
const LEG = { LEAP: 2.8, TO_SHOW: 4.0, CARD: 4.7 };
function startLegendLanding(start, rec) {
  const L = legendHere();
  const place = L ? L.name : locationById(save.loc).name;
  rec.legendPlace = place;
  save.legendCaught = save.legendCaught || {};
  if (!save.legendCaught[rec.id]) save.legendCaught[rec.id] = { t: rec.t, place, len: rec.len };
  persist();
  G.legend = { apex: null, titled: false, drop: 0, place };
  G.timeScale = 0.25;
  lfx.start(start);
  lfx.set(1, 110);
  fx.splash(start, 2.6, 160);
  fx.ripple(start, 6, 2.6); fx.ripple(start, 10, 3.4);
  cam.shake = 1.4;
  sound.legend();
  Haptics.pattern([[90, 255], [40, 0], [500, 140], [120, 0], [260, 220]]);
  const sp = G.fish.sp;
  $('legendTitle').innerHTML = `<div class="ltRays"></div><div class="ltSmall">⚜ LEGENDARY CATCH ⚜</div>
    <div class="ltBig">전설 포획</div><div class="ltName" style="color:${RARITY[sp.rarity].color}">${sp.name}</div>
    <div class="ltSub">${rec.len.toFixed(1)}cm · ${place} · ${new Date(rec.t).toLocaleDateString('ko-KR')}</div>`;
  document.body.classList.add('cine');
  $('cineFlash').classList.remove('go'); void $('cineFlash').offsetWidth; $('cineFlash').classList.add('go');
  setState('legendLanding');
}
function updateLegendLanding(dt) {
  const f = G.fish, L = G.landing, E = G.legend;
  const t = G.t;
  if (t < LEG.LEAP) {
    // the leap, in slow motion
    const u = t / LEG.LEAP;
    const rise = 1 - (1 - u) * (1 - u);
    const toCam = V3().copy(camera.position).sub(L.start).setY(0).normalize();
    f.group.position.copy(L.start).addScaledVector(toCam, rise * 2.2);
    f.group.position.y = L.start.y + rise * 3.6;
    const spin = new THREE.Quaternion().setFromAxisAngle(V3().set(0, 1, 0), u * 2.4);
    const tilt = new THREE.Quaternion().setFromAxisAngle(V3().set(0, 0, 1), Math.sin(u * Math.PI) * 0.6);
    f.group.quaternion.copy(L.startQ).premultiply(spin).multiply(tilt);
    f.group.scale.setScalar(L.startScale * (1 + rise * 0.25));
    animateSwim(f, dt * 0.35, 3, 0.22);
    E.drop -= dt;
    if (E.drop <= 0 && u < 0.85) { E.drop = 0.07; fx.splash(f.group.position, 0.25, 5); }
    // the camera follows the fish up
    const dx = f.group.position.x - camera.position.x, dz = f.group.position.z - camera.position.z;
    cam.tYaw = wrapA(Math.atan2(-dx, -dz) - SPOT.yaw);
    cam.tPitch = clamp(Math.atan2(f.group.position.y - camera.position.y, Math.hypot(dx, dz)), -0.3, 0.55);
    E.apex = { pos: f.group.position.clone(), quat: f.group.quaternion.clone(), scale: f.group.scale.x };
  } else {
    if (!E.titled) {
      E.titled = true;
      G.timeScale = 1;
      lfx.set(0.55, 35);
      $('legendTitle').classList.add('show');
      sound.legendTitle();
      Haptics.pattern([[70, 255], [50, 0], [70, 255], [50, 0], [220, 255]]);
      cam.shake = 0.5;
    }
    // glide from the top of the leap into the hands
    const u = clamp((t - LEG.LEAP) / (LEG.TO_SHOW - LEG.LEAP), 0, 1);
    const e = u * u * (3 - 2 * u);
    cam.tYaw = cam.tYaw * (1 - e);
    cam.tPitch = lerp(cam.tPitch, -0.08, e);
    const sc = showcaseTransform({});
    f.group.position.lerpVectors(E.apex.pos, sc.pos, e);
    f.group.quaternion.slerpQuaternions(E.apex.quat, sc.quat, e);
    f.group.scale.setScalar(lerp(E.apex.scale, sc.scale, e));
    f.inner.rotation.x = lerp(f.restRotX, f.showRotX, e);
    animateSwim(f, dt, 2.5, 0.12);
    if (t >= LEG.CARD) {
      $('legendTitle').classList.remove('show');
      $('legendTitle').classList.add('away');
      document.body.classList.remove('cine');
      lfx.set(0, 0);
      lfx.aura = f.group;
      lfx.spawnRate = 45;
      setState('showcase');
      showCard();
      setTimeout(() => $('legendTitle').classList.remove('away'), 900);
    }
  }
  G.rodElevT = 0.6;
  prompt('');
}
function skipLegend() { if (G.state === 'legendLanding' && G.t < LEG.LEAP - 0.05) G.t = LEG.LEAP - 0.05; }

function showcaseTransform(out) {
  const right = V3().set(1, 0, 0).applyQuaternion(camera.quaternion);
  const up = V3().set(0, 1, 0).applyQuaternion(camera.quaternion);
  const fwd = V3().set(0, 0, -1).applyQuaternion(camera.quaternion);
  out.pos = V3().copy(camera.position).addScaledVector(fwd, 1.45).addScaledVector(right, 0.42).addScaledVector(up, 0.06);
  const m = new THREE.Matrix4().makeBasis(V3().copy(right).negate(), up, fwd);
  out.quat = new THREE.Quaternion().setFromRotationMatrix(m);
  out.scale = clamp(0.75 + G.fish.lenM * 0.45, 0.85, 1.45);
  return out;
}

function showCard() {
  const c = G.catchInfo;
  const legendary = !!c.rec.legendPlace;
  const badge = legendary ? `📍 전설 포획 · ${c.rec.legendPlace}` : c.rec.ancient ? '⚜ 고대 개체 발견!' : c.isNew ? '🆕 새로운 어종!' : c.isRecord ? '🏆 최고 기록 갱신!' : '';
  $('card').classList.toggle('legendCard', legendary);
  const ti = tankWithRoom();
  const full = ti < 0;
  const nextPrice = TANK_PRICES[save.tanks.length];
  $('card').innerHTML = tooltipHTML(c.rec, c.sp, { badge, img: thumbOf(c.sp) }) + `<div class="xpStrip">✨ 경험치 <b>+${c.xp}</b>${c.rested ? ' 😴×' + RESTED_XP : ''}${c.ups ? ` · <em>레벨 업! Lv.${save.char.level}</em>` : ` · Lv.${save.char.level} (${Math.round((save.char.xp / xpToNext(save.char.level)) * 100)}%)`}</div>` + `<div class="d4btns">
      <button id="cardSell" class="d4btn gold">판매 <b>+${c.value.toLocaleString()}</b></button>
      <button id="cardKeep" class="d4btn" ${full && !(nextPrice && save.coins >= nextPrice) ? 'disabled' : ''}>${full ? (nextPrice ? `🐠 어항 가득 · 새 어항 사서 넣기 <small>💰 ${nextPrice.toLocaleString()}</small>` : '🐠 어항이 모두 가득 찼어요') : `🐠 어항${save.tanks.length > 1 ? ' ' + (ti + 1) : ''}에 넣기 <small>${save.tanks[ti].length}/${TANK_CAP}</small>`}</button>
          ${cookMethods(c.sp).length ? '<button id="cardCook" class="d4btn cook">🍳 요리</button>' : ''}
    </div>`;
  const logged = save.catchLog.findLast((e) => e.t === c.rec.t && e.id === c.rec.id);
  $('cardSell').onclick = () => {
    if (logged) { logged.fate = 'sold'; logged.value = c.value; }
    missionEv('sell');
    save.coins += c.value;
    persist();
    sound.coin();
    toast(`+${c.value.toLocaleString()} 코인`, 1.4, 'good');
    finishShowcase();
  };
  $('cardKeep').onclick = () => {
    let ti = tankWithRoom();
    if (ti < 0) { buyTank(); ti = tankWithRoom(); }
    if (ti < 0) return;
    save.tanks[ti].push(c.rec);
    if (logged) { logged.fate = 'tank'; logged.tank = ti + 1; }
    missionEv('tank');
    setTimeout(warmAquarium, 4000);
    persist();
    sound.plop(1);
    toast(`어항${save.tanks.length > 1 ? ' ' + (ti + 1) : ''}에 넣었어요 (${save.tanks[ti].length}/${TANK_CAP})${save.tanks[ti].length >= TANK_CAP ? ' · 가득 찼어요' : ''}`, 1.8, 'good');
    finishShowcase();
  };
  if ($('cardCook')) $('cardCook').onclick = () => {
    // the buttons row turns into the cooking choices (with a way back)
    const row = $('card').querySelector('.d4btns');
    const main = [...row.children];
    const back = document.createElement('button');
    back.className = 'd4btn back'; back.textContent = '↩';
    back.onclick = () => row.replaceChildren(...main);
    row.replaceChildren(back, cookButtons(c.sp, c.rec, (dish) => {
      if (logged) { logged.fate = 'cooked'; logged.dish = dish.m; }
      persist();
      toast(`${METHODS[dish.m].icon} ${dishName(dish)} 완성! · ${gradeById(dish.q).stars} ${gradeById(dish.q).name}`, 1.8, 'good');
      row.innerHTML = `<button id="cdEat" class="d4btn eat">😋 먹기 <b>+${dish.xp.toLocaleString()}</b> <small>XP${(() => { const g = dishStat(dish); return g && g.n ? ` · ${statOf(g.id).icon}${statOf(g.id).name} +${g.n}` : ''; })()}</small></button>
        <button id="cdSell" class="d4btn gold">판매 <b>+${dish.v.toLocaleString()}</b></button>
        <button id="cdKeep" class="d4btn">🍽️ 보관</button>`;
      $('cdEat').onclick = () => {
          // one level-up popup after the eating show (catch + dish levels together)
          const ups = eatDish(dish, true) + (c.ups || 0);
          c.ups = 0; finishShowcase();
          if (ups) setTimeout(() => showLevelUp(ups), EAT_MS - 200);
        };
      $('cdSell').onclick = () => { sellDish(dish); finishShowcase(); };
      $('cdKeep').onclick = () => { toast(`🍽️ ${dishName(dish)}을(를) 보관했어요 · 🍳 버튼에서 먹거나 팔 수 있어요`, 2.2, 'good'); finishShowcase(); };
    }, (m) => {
      // ruined: the fish is gone, nothing to eat or sell
      if (logged) { logged.fate = 'ruined'; logged.dish = m; }
      persist();
      row.innerHTML = `<button id="cdRuined" class="d4btn">💥 요리 실패 · 확인</button>`;
      $('cdRuined').onclick = () => finishShowcase();
    }));
  };
  $('card').classList.add('show');
  sound.fanfare(c.sp.rarity + (c.rec.ancient ? 2 : 0));
  if (c.sp.rarity >= 4 || c.rec.ancient) Haptics.pattern([[80, 255], [60, 0], [80, 255], [60, 0], [300, 255]]);
  updateHud(true);
}

function finishShowcase() {
  const ups = G.catchInfo && G.catchInfo.ups;
  setTimeout(refreshBucketFish, 50);
  if (!save.bucketHinted && world.bucket) { save.bucketHinted = true; persist(); setTimeout(() => toast('🪣 발밑의 양동이를 누르면\n지금까지 잡은 물고기 목록을 볼 수 있어요', 3.2, 'tip'), ups ? 2600 : 600); }
  $('card').classList.remove('show');
  if (ups) setTimeout(() => showLevelUp(ups), 300);
  lfx.stop();
  if (G.fish) { scene.remove(G.fish.group); disposeFish(G.fish); G.fish = null; }
  G.catchInfo = null;
  setState('ready');
  updateHud(true);
}

// ============================================================ game update
const tmpV = V3();
function update(dt) {
  G.t += dt;
  updateBucketFish(dt);
  const swing = input.popSwing();
  const sens = sensorsOn();

  switch (G.state) {
    case 'title':
      cam.tYaw = Math.sin(world.time * 0.07) * 0.35;
      cam.tPitch = -0.05;
      break;

    case 'ready': {
      cam.tYaw = -input.steer * 0.25;
      cam.tPitch = -0.1;
      G.rodElevT = 0.8 + input.raise * 0.2;
      prompt(sens ? '📱 폰을 <b>뒤로 젖혔다가 앞으로 휘둘러</b> 캐스팅!<br><small>세게 휘두를수록 멀리 · 좌우로 기울여 방향 조절</small>'
        : '🎣 <b>던지기</b> 버튼을 길게 눌러 힘을 모았다가 떼세요<br><small>화면을 드래그하면 주변 풍경을 둘러볼 수 있어요</small>');
      if (swing > 0 && G.t > 0.4) {
        doCast(clamp((swing - 3) / 9, 0.12, 1));
      }
      break;
    }

    case 'drive': {
      cam.tYaw = 0; cam.tPitch = 0;
      updateDrive(dt);
      prompt(`🛥️ <b>▲▼</b> 스로틀 · <b>◀▶</b> 키 · 드래그로 카메라<br><small>마음에 드는 곳에서 <b>⚓ 정박</b>하면 거기서 낚시해요</small>`);
      break;
    }

    case 'bed': {
      cam.tYaw = 0;
      cam.tPitch = 0.12;
      if (!bed.sleeping) prompt(`🛏️ 침대에 누웠어요 · 드래그로 둘러보기<br><small><b>😴 잠자기</b>로 푹 자고 나면 ${RESTED_MS / 60000}분 동안 경험치 ×${RESTED_XP}${rested() ? ' · 지금 개운한 상태예요' : ''} · <b>🚶 일어나기</b>로 다시 걸어요</small>`);
      break;
    }

    case 'climb': {
      cam.tYaw = 0;
      updateClimb(dt);
      prompt(climb.dir === 'up' ? '🪜 사다리를 올라가요…' : '🪜 사다리를 내려가요…');
      break;
    }

    case 'seat': {
      cam.tYaw = 0;
      cam.tPitch = -0.06;
      const S = seat.cur;
      if (S) prompt(S.kind === 'lie'
        ? `☀️ 선베드에 누웠어요 · 파도 소리를 들으며 쉬어 보세요<br><small>드래그로 카메라 돌리기 · 두 손가락으로 확대 · <b>🚶 일어나기</b>로 다시 걸어요</small>`
        : `🛋️ ${S.name}에 앉았어요 · 드래그로 카메라 돌리기<br><small><b>🙂 얼굴 보기</b>로 내 얼굴 · <b>🚶 일어나기</b>로 다시 걸어요</small>`);
      break;
    }

    case 'walk': {
      cam.tYaw = 0;
      cam.tPitch = -0.06;
      G.rodElevT = 0.55;
      updateWalk(dt);
      if (shower.on) prompt(`🚿 쏴아아… 따뜻한 물줄기가 쏟아져요`);
      else if (atHelm()) prompt(`🛥️ 플라이브리지 조타석이에요 · <b>🛥️ 운전하기</b>를 눌러 직접 요트를 몰아 보세요<br><small>먼바다 어디든 가서 정박하고 낚시할 수 있어요 · 선장석에 앉을 수도 있어요</small>`);
      else if (ladderHere() === 'up') prompt(`🪜 2층 플라이브리지로 올라가는 사다리예요 · <b>🪜 2층으로 올라가기</b><br><small>위에는 조타석과 소파가 있고 바다가 탁 트여 보여요</small>`);
      else if (ladderHere() === 'down') prompt(`🪜 사다리예요 · <b>🪜 1층으로 내려가기</b>를 누르면 선미로 내려가요<br><small>아래층을 바로 터치해도 사다리로 내려가서 걸어가요</small>`);
      else if (atShower()) prompt(`🚿 샤워실이에요 · <b>🚿 샤워하기</b>를 눌러 보세요<br><small>씻고 나면 ${FRESH_MS / 60000}분 동안 입질이 더 빨리 와요</small>`);
      else if (nearSeat()) prompt(nearSeat().kind === 'lie'
        ? `☀️ 선베드예요 · <b>☀️ 선베드에 눕기</b>를 눌러 햇볕을 쬐어 보세요`
        : `🛋️ ${nearSeat().name}예요 · <b>🪑 앉기</b>를 눌러 앉아 보세요`);
      else if (nearBed()) prompt(`🛏️ 침대 옆이에요 · <b>🛏️ 침대에 눕기</b>를 눌러 누워 보세요<br><small>누워서 <b>😴 잠자기</b>를 하면 개운해져서 한동안 경험치가 더 올라요</small>`);
      else if (onYacht() && walk.level === 1) prompt(`⛵ 2층 플라이브리지예요 · 탁 트인 바다를 둘러보세요 · <b>터치</b>로 걸어요<br><small>아래층을 터치하면 사다리로 내려가서 걸어가요 · 앞쪽 조타석에서 운전 · 소파와 선장석에 앉을 수 있어요</small>`);
      else if (onYacht()) prompt(`👆 가고 싶은 곳을 <b>터치</b>하면 걸어가요 · 드래그로 카메라 돌리기 · 두 손가락으로 확대<br><small>2층(지붕 위)을 터치하면 사다리로 올라가요 · <b>🙂 얼굴 보기</b>로 내 얼굴 · <b>여기서 낚시</b>를 누르면 가장 가까운 낚시 자리로</small>`);
      else prompt(`👆 가고 싶은 곳을 <b>터치</b>하면 걸어가요 · 드래그로 카메라 돌리기 · 두 손가락으로 확대<br><small>멀리 누르면 뛰어가요 · <b>🙂 얼굴 보기</b>로 내 얼굴 · 마음에 드는 물가에서 <b>여기서 낚시</b></small>`);
      break;
    }

    case 'charging': {
      G.power = 0.5 - 0.5 * Math.cos(G.t * Math.PI * 1.4);
      $('powerFill').style.width = (G.power * 100).toFixed(0) + '%';
      G.rodElevT = 0.8 + G.power * 0.5;
      cam.tYaw = -input.steer * 0.25;
      prompt('손을 떼면 던집니다!');
      break;
    }

    case 'casting': {
      const t = G.t;
      if (t < 0.16) G.rodElevT = 1.35;
      else if (t < 0.38) G.rodElevT = 0.25;
      else G.rodElevT = 0.55;
      cam.tYaw = -G.aim * 0.6;
      if (!G.released && t > 0.28) {
        G.released = true;
        G.flightStart.copy(rod.tip);
        G.flightT0 = t;
      }
      if (G.released) {
        const u = clamp((t - G.flightT0) / G.flightDur, 0, 1);
        G.bobberPos.lerpVectors(G.flightStart, G.target, u);
        G.bobberPos.y = lerp(G.flightStart.y, 0, u) + Math.sin(Math.PI * u) * (1.5 + G.castDist * 0.16);
        if (u >= 1) {
          G.bobberPos.copy(G.target);
          fx.splash(G.target, 0.5, 30);
          sound.splash(0.5);
          Haptics.land();
          G.waitT = biteWait();
          G.bobberDip = 0;
          setState('waiting');
          toast(`${G.castDist.toFixed(1)}m · ${ZONE_NAME[G.zone]} · ${curBait().icon} ${curBait().name}`, 1.6);
        }
      }
      break;
    }

    case 'waiting':
    case 'approach':
    case 'nibble': {
      cam.tYaw = -G.aim * 0.6;
      cam.tPitch = -0.12;
      G.rodElevT = 0.55 + input.raise * 0.15;
      if (G.state === 'waiting') {
        prompt('찌를 지켜보세요… 🎐<br><small>입질(진동)이 오면 참았다가, 찌가 쑥 들어갈 때 챔질! · 드래그로 풍경 감상</small>');
        G.waitT -= dt;
        if (G.waitT <= 0) { if (!inHidden() && !pickSpeciesOverride && (G.forceSnag || Math.random() < matChance(ST('luk')))) startSnag(); else spawnBiter(); }
      } else if (G.state === 'approach') {
        const f = G.fish;
        const tgt = biterMouthTarget(f);
        const d = steerFish(f, tgt, Math.max(0.25, Math.min(1.0, G.fish.data.speed * 0.8)) * (inHidden() ? 2.5 : 1), dt, inHidden() ? 4 : 1.8);
        f.group.position.y += (tgt.y - f.group.position.y) * Math.min(1, dt * 0.8);
        animateSwim(f, dt, 0.6, 0.05);
        if (d < 0.35 || G.t > 9) {
          G.nibbles = inHidden() ? 0 : [1, 2, 2, 3, 3, 4, 5][Math.floor(Math.random() * 7)];
          G.nibbleT = inHidden() ? 0.15 : rand(0.4, 1.8);
          G.nibbled = false;
          setState('nibble');
        }
      } else {
        const f = G.fish;
        animateSwim(f, dt, 0.3, 0.035);
        G.nibbleT -= dt;
        if (G.nibbleT <= 0) {
          if (G.nibbles > 0 && !inHidden() && G.nibbled && Math.random() < 0.1 + 0.18 * f.sp.wary) {
            // it lost interest: the bobber goes still and the wait starts over
            fleeFish(f); G.fish = null; G.nibbled = false;
            G.waitT = biteWait() * 0.7;
            G.bobberDip = 0;
            setState('waiting');
            toast('…입질이 끊겼다. 물고기가 흥미를 잃었나 봐요', 2);
          } else if (G.nibbles > 0) {
            G.nibbles--;
            G.nibbled = true;
            // some taps pull the bobber down hard and look (and feel) almost like the real bite
            const deep = !inHidden() && Math.random() < 0.25;
            G.bobberDip = deep ? -0.22 : -0.07;
            Haptics.nibble();
            if (deep) setTimeout(() => Haptics.nibble(), 110);
            sound.plop(deep ? 0.4 : 0.25);
            fx.ripple(G.bobberPos, deep ? 0.85 : 0.6, 0.9);
            G.nibbleT = Math.random() < 0.25 ? rand(1.8, 3.4) : rand(0.45, 1.5); // irregular taps
            // little dart towards the bait
            f.group.position.x += Math.cos(f.data.heading) * 0.06;
            f.group.position.z -= Math.sin(f.data.heading) * 0.06;
          } else {
            // a short window, shorter for wary and rare fish (the sensor swing gets no extra time: it is quicker than a tap)
            G.biteWindow = inHidden() ? 1.4 : Math.max(0.5, (0.4 + 0.5 * (1 - f.sp.wary) + (sens ? 0 : 0.25)) * (1 - 0.05 * f.sp.rarity) * (1 + 0.04 * ST('sen')));
            Haptics.bite();
            sound.splash(0.35);
            fx.ripple(G.bobberPos, 1.0, 1.2);
            useBait();
            G.nibbled = false; G.dryT = 0; G.dryNext = 70;
            setState('bite');
          }
        }
        prompt('톡… 톡… 입질이 온다! <b>아직 기다리세요</b>');
      }
      if (swing > 0 && (G.state === 'nibble' || G.state === 'approach')) {
        fail('너무 성급했어요! 물고기가 놀라 도망갔다', false);
        G.waitT = rand(3, 6);
        setState('waiting');
      }
      break;
    }

    case 'bite': {
      prompt(sens ? '⚡ 지금! <b>폰을 위로 확 채세요!</b>' : '⚡ 지금! <b>챔질!</b> 버튼을 누르세요');
      const f = G.fish;
      animateSwim(f, dt, 1.4, 0.09);
      f.group.position.y += (-0.7 - f.group.position.y) * Math.min(1, dt * 3);
      if (swing > 0) { trySetHook(swing); break; }
      if (G.t > G.biteWindow) fail('미끼만 먹고 도망갔다… 타이밍을 노리세요');
      break;
    }

    case 'fight': updateFight(dt, swing); break;

    case 'snag': {
      prompt('찌가 스르르… 잠긴다. 물고기는 아닌데? <b>챔질!</b>');
      if (swing > 0) { startHaul(); break; }
      if (G.t > 3.2) fail('걸려 있던 무언가가 빠져나갔다…');
      break;
    }
    case 'haul': {
      const u = clamp(G.t / 1.5, 0, 1);
      const e = u * u * (3 - 2 * u);
      const hang = V3().copy(rod.tip).add(tmpV.set(0, -0.55, 0));
      G.bobberPos.lerpVectors(G.retrieveStart, hang, e);
      G.bobberPos.y += Math.sin(Math.PI * e) * 1.2;
      G.rodElevT = 0.95;
      if (Math.random() < dt * 18) sound.click(0.05);
      prompt('무언가를 끌어올리는 중…');
      if (u >= 1) { setState('matShow'); showMatCard(); }
      break;
    }
    case 'matShow':
      G.bobberPos.copy(rod.tip).add(tmpV.set(0, -0.55, 0));
      G.rodElevT = 0.95;
      prompt('');
      break;

    case 'landing': {
      const f = G.fish, L = G.landing;
      const u = clamp(G.t / 1.3, 0, 1);
      const e = u * u * (3 - 2 * u);
      const sc = showcaseTransform({});
      f.group.position.lerpVectors(L.start, sc.pos, e);
      f.group.position.y += Math.sin(Math.PI * e) * 0.8;
      f.group.quaternion.slerpQuaternions(L.startQ, sc.quat, e);
      f.group.scale.setScalar(lerp(L.startScale, sc.scale, e));
      f.inner.rotation.z = 0;
      f.inner.rotation.x = lerp(f.restRotX, f.showRotX, e);
      animateSwim(f, dt, 2.5, 0.12);
      cam.tYaw = 0; cam.tPitch = -0.08;
      G.rodElevT = 0.6;
      if (u >= 1) { setState('showcase'); showCard(); }
      break;
    }

    case 'legendLanding':
      updateLegendLanding(dt);
      break;

    case 'showcase': {
      const f = G.fish;
      const sc = showcaseTransform({});
      f.group.position.copy(sc.pos);
      f.group.position.y += Math.sin(G.t * 1.5) * 0.02;
      const wob = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.sin(G.t * 0.6) * 0.5);
      f.group.quaternion.copy(wob.multiply(sc.quat));
      f.group.scale.setScalar(sc.scale);
      f.inner.rotation.x = f.showRotX;
      // occasional flop
      const flop = Math.max(0, Math.sin(G.t * 2.3)) > 0.97 ? 0.16 : 0.04;
      animateSwim(f, dt, 2.0, flop);
      G.rodElevT = 0.6;
      prompt('');
      break;
    }

    case 'retrieve': {
      const u = clamp(G.t / 0.9, 0, 1);
      const hang = V3().copy(rod.tip).add(tmpV.set(0, -0.55, 0));
      G.bobberPos.lerpVectors(G.retrieveStart, hang, u);
      G.bobberPos.y += Math.sin(Math.PI * u) * 0.8;
      G.rodElevT = 0.95;
      if (G.t > 0.15 && G.t < 0.8 && Math.random() < dt * 25) sound.click(0.06);
      if (u >= 1) setState('ready');
      break;
    }
    default: break;
  }

  if (G.state !== 'fight') Haptics._lastRumble = Haptics._lastRumble || 0;
}

// =========================================================== fight model
function chooseFightMode(F, sp) {
  const r = Math.random();
  const tired = 1 - F.stamina;
  if (r < 0.18 + tired * 0.35) {
    F.runT = 0.1; F.lateralT = 0; F.modeT = rand(1.0, 2.0);
    F.mode = 'rest';
  } else if (r < 0.5) {
    F.runT = 1; F.lateralT = (Math.random() < 0.5 ? -1 : 1) * rand(0.2, 0.6); F.modeT = rand(1.2, 2.4);
    F.mode = 'run';
  } else if (r < 0.85) {
    F.runT = 0.45; F.lateralT = Math.random() < 0.5 ? -1 : 1; F.modeT = rand(1.4, 2.6);
    F.mode = 'side';
  } else {
    F.runT = 1; F.lateralT = (Math.random() - 0.5) * 1.2; F.modeT = rand(0.7, 1.1);
    F.burst = F.modeT; F.mode = 'burst';
    Haptics.pattern([[110, 255], [40, 0], [160, 255]]);
    cam.shake = 0.8;
    sound.drag(1);
  }
  if (sp.jump && F.jumpT < 0 && F.dist > 7 && Math.random() < sp.jump) {
    F.jumpT = 0;
    F.jumpDur = 0.9 + F.sizeF * 0.3;
    F.jumpH = 0.5 + F.sizeF * 0.7;
    F.jumpReeled = false;
  }
}

function updateFight(dt, swing) {
  const F = G.fight;
  const f = G.fish;
  const sp = f.sp;
  const rd = effRod();

  F.modeT -= dt;
  if (F.modeT <= 0) chooseFightMode(F, sp);
  F.burst = Math.max(0, F.burst - dt);
  F.lateral += (F.lateralT - F.lateral) * Math.min(1, dt * 2.2);
  F.runAway += (F.runT - F.runAway) * Math.min(1, dt * 2.5);

  const steer = input.steer;
  const raise = input.raise;
  const reeling = G.reelHeld;

  let pull = sp.power * (0.6 + 0.6 * F.sizeF) * (0.3 + 0.7 * F.stamina) * (F.burst > 0 ? 1.7 : 1) / rd.power;
  const counter = clamp(-F.lateral * steer, -1, 1); // + = tilting against the fish = good

  if (swing > 0 && F.jumpT < 0) {
    // rod pumping: gain line but spike tension
    F.pump = 0.32;
    F.dist = Math.max(0, F.dist - (0.8 + rd.power * 0.35));
    F.stamina -= 0.035 / sp.stamina;
    Haptics.pattern([[50, 220], [30, 0], [30, 120]]);
    sound.click(0.1, 1600);
    toast('펌핑!', 0.6, 'good');
  }
  F.pump = Math.max(0, F.pump - dt * 0.9);

  const steerMul = 1 - 0.38 * counter;
  let target = pull * 0.55 * (0.55 + 0.6 * F.runAway) * steerMul + (reeling ? 0.26 + 0.22 * pull : -0.14) - 0.06 * raise + F.pump;
  target = clamp(target, 0, 1.45);
  F.tension += (target - F.tension) * Math.min(1, dt * (target > F.tension ? 4 : 2.2));

  // line in/out
  let lineOut = pull * sp.speed * 1.5 * F.runAway * (reeling ? 0.3 : 1) * dt;
  if (F.tension > 0.95) lineOut += (F.tension - 0.95) * 4 * dt; // drag slips
  let lineIn = reeling ? rd.reel * (1 - Math.min(0.85, pull * 0.55 * F.runAway)) * dt : 0;
  if (inHidden()) { lineIn *= 2; lineOut *= 0.6; } // the vortex current pulls fish towards the angler
  F.dist = clamp(F.dist + lineOut - lineIn, 0, 75);
  F.ang += F.lateral * 0.2 * sp.speed * dt * (1 - 0.6 * Math.max(counter, 0));
  if (counter > 0) F.ang -= Math.sign(F.ang) * 0.04 * counter * dt;
  F.ang = clamp(F.ang, -0.8, 0.8);

  // keep the fish in the water
  const [fdx, fdz] = spotDir(F.ang);
  const fx_ = CAMERA_POS.x + fdx * F.dist, fz = CAMERA_POS.z + fdz * F.dist;
  if (terrainHeight(fx_, fz) > -0.4 && F.dist > 4) { F.ang *= 0.98; F.lateralT = -Math.sign(F.ang) * 0.5; }

  F.stamina -= dt * (0.022 + 0.05 * F.tension + 0.05 * Math.max(counter, 0) + 0.02 * Math.max(raise, 0)) / sp.stamina;
  F.stamina = Math.max(0, F.stamina);

  // jump
  let jumpY = 0;
  if (F.jumpT >= 0) {
    if (F.jumpT === 0) {
      fx.splash(f.group.position, 1.0, 60);
      sound.splash(1.1);
      Haptics.jump();
      toast('점프! 릴을 멈추세요!', 1.0, 'warn');
    }
    F.jumpT += dt;
    const u = F.jumpT / F.jumpDur;
    jumpY = Math.sin(Math.PI * Math.min(u, 1)) * F.jumpH;
    if (reeling && u > 0.15 && u < 0.85) F.jumpReeled = true;
    if (u >= 1) {
      F.jumpT = -1;
      fx.splash(f.group.position, 0.9, 50);
      sound.splash(0.9);
      if (F.jumpReeled && Math.random() < 0.45) { fail('바늘이 털렸다! 점프 때는 릴을 멈춰야 해요'); return; }
    }
  }

  // lose conditions
  if (F.tension > 1.0) F.snapT += dt; else F.snapT = Math.max(0, F.snapT - dt * 0.6);
  if (F.snapT > rd.tolerance) {
    Haptics.snap();
    sound.snap();
    cam.shake = 1;
    fail(rodTier(save.rod) < sp.minRod ? '줄이 끊어졌다! 더 튼튼한 낚싯대가 필요해요' : '줄이 끊어졌다! 장력을 조절하세요');
    return;
  }
  if (F.tension < 0.1) F.slackT += dt; else F.slackT = Math.max(0, F.slackT - dt);
  if (F.slackT > 2.8) { fail('줄이 느슨해져 물고기가 빠져나갔다'); return; }
  if (F.dist > F.maxDist + 15) { fail('줄이 다 풀려버렸다…'); return; }

  // land
  if (F.dist < 3.0) { startLanding(); return; }

  // fish transform
  F.depth += ((F.mode === 'rest' ? -0.25 : -0.45 - F.runAway * 0.25) - F.depth) * Math.min(1, dt * 1.5);
  const pos = f.group.position;
  const [adx, adz] = spotDir(F.ang);
  const nx = CAMERA_POS.x + adx * F.dist;
  const nz = CAMERA_POS.z + adz * F.dist;
  const moveX = nx - pos.x, moveZ = nz - pos.z;
  pos.x = nx; pos.z = nz;
  pos.y = (jumpY > 0 ? jumpY : F.depth);
  // heading: mostly away from the angler, biased sideways
  const awayX = adx, awayZ = adz;
  const sideX = -adz, sideZ = adx;
  const hx = awayX * (0.4 + F.runAway) + sideX * F.lateral * 1.2 + moveX * 2;
  const hz = awayZ * (0.4 + F.runAway) + sideZ * F.lateral * 1.2 + moveZ * 2;
  const desired = Math.atan2(-hz, hx);
  let diff = desired - f.group.rotation.y;
  while (diff > Math.PI) diff -= Math.PI * 2;
  while (diff < -Math.PI) diff += Math.PI * 2;
  f.group.rotation.y += diff * Math.min(1, dt * 4);
  f.uniforms.uBend.value = clamp(-diff * 0.2, -0.15, 0.15);
  f.inner.rotation.z = F.jumpT >= 0 ? lerp(0.7, -0.7, F.jumpT / F.jumpDur) : 0;
  animateSwim(f, dt, 1 + F.runAway * 2 + (F.burst > 0 ? 2 : 0), 0.07 + F.runAway * 0.04 + (F.burst > 0 ? 0.04 : 0));

  F.wake -= dt;
  if (F.wake < 0 && jumpY <= 0) {
    F.wake = 0.35;
    fx.ripple(pos, 0.6 + f.lenM, 1.2);
    if (F.runAway > 0.7 && Math.random() < 0.3) fx.splash(pos, 0.3, 8);
  }

  // bobber skims near the fish
  G.bobberPos.set(pos.x - awayX * 0.5, 0, pos.z - awayZ * 0.5);

  // camera & rod
  cam.tYaw = -F.ang * 0.65;
  cam.tPitch = -0.12;
  G.rodElevT = 0.7 + raise * 0.35 - F.tension * 0.12;

  // haptics + sound
  Haptics.rumble(clamp(F.tension, 0, 1) * 0.9 + (F.burst > 0 ? 0.1 : 0), performance.now());
  F.dragAcc += lineOut * 6;
  if (F.dragAcc > 1) { F.dragAcc = 0; sound.drag(F.tension); }
  if (reeling) {
    F.reelAcc += dt * 14;
    if (F.reelAcc > 1) { F.reelAcc = 0; sound.click(0.05, 2600); }
    rod.crankAngle += dt * 14;
  }

  // HUD
  const tp = clamp(F.tension / 1.1, 0, 1);
  $('tensionFill').style.height = (tp * 100).toFixed(1) + '%';
  $('tensionFill').style.background = F.tension > 1 ? '#ff2b2b' : F.tension > 0.78 ? '#ffb020' : F.tension < 0.15 ? '#7fb8ff' : '#4cd964';
  $('tensionWrap').classList.toggle('danger', F.tension > 1);
  $('tensionWrap').classList.toggle('slack', F.tension < 0.12);
  $('staminaFill').style.width = (F.stamina * 100).toFixed(1) + '%';
  $('distText').textContent = F.dist.toFixed(1) + ' m';
  const dirEl = $('dirHint');
  if (Math.abs(F.lateral) > 0.45 && F.jumpT < 0) {
    const left = F.lateral < 0;
    dirEl.innerHTML = left ? '<span class="arrow">◀</span> 왼쪽으로 도망! <b>폰을 오른쪽으로 기울이세요 ▶</b>' : '<b>◀ 폰을 왼쪽으로 기울이세요</b> 오른쪽으로 도망! <span class="arrow">▶</span>';
    dirEl.classList.add('show');
    dirEl.classList.toggle('good', counter > 0.25);
  } else {
    dirEl.classList.remove('show');
  }
  $('steerThumb').style.left = (50 + steer * 45).toFixed(1) + '%';
  if (F.tension > 1) prompt('<span class="warnText">⚠ 줄이 끊어지려 해요! 릴을 멈추세요!</span>');
  else if (F.tension < 0.15) prompt('줄이 느슨해요! <b>릴을 감으세요</b>');
  else if (F.mode === 'rest') prompt('물고기가 지쳤다! <b>지금 감아요!</b>');
  else prompt(sensorsOn() ? '릴을 감고 · 반대로 기울이고 · <b>폰을 위로 채서 펌핑</b>' : '릴 버튼을 눌러 감으세요 · 장력을 초록색으로 유지');
}

// ============================================================ rod & line
const rodState = { elev: 0.8, yaw: 0 };
function updateRodAndLine(dt) {
  rodState.elev += (G.rodElevT - rodState.elev) * Math.min(1, dt * (G.state === 'casting' ? 14 : 5));
  const q = G.state === 'walk' ? camera.quaternion : baseQuat;
  const right = V3().set(1, 0, 0).applyQuaternion(q);
  const up = V3().set(0, 1, 0).applyQuaternion(q);
  const fwd = V3().set(0, 0, -1).applyQuaternion(q);
  const base = V3().copy(camera.position).addScaledVector(right, 0.34).addScaledVector(up, -0.38).addScaledVector(fwd, 0.4);
  rodState.base = base;
  let yawT = 0.04;
  if (G.state === 'fight') yawT += -input.steer * 0.25;
  if (G.state === 'showcase' || G.state === 'landing' || G.state === 'legendLanding') yawT = 0.55;
  rodState.yaw += (yawT - rodState.yaw) * Math.min(1, dt * 5);
  const dir = V3().copy(fwd).multiplyScalar(Math.cos(rodState.elev)).addScaledVector(up, Math.sin(rodState.elev)).addScaledVector(right, rodState.yaw).normalize();

  // line end & bobber
  let end;
  let tension = 0.1;
  let bend = 0.03;
  const st = G.state;
  if (st === 'ready' || st === 'walk' || st === 'charging' || st === 'title' || st === 'matShow' || (st === 'casting' && !G.released)) {
    G.bobberPos.copy(rod.tip).add(tmpV.set(0, -0.55, 0));
    end = G.bobberPos;
  } else if (st === 'fight' || st === 'landing' || st === 'legendLanding' || st === 'showcase') {
    end = G.fish.group.localToWorld(V3().set(0.5, 0, 0));
    tension = st === 'fight' ? G.fight.tension : 0.9;
    bend = st === 'fight' ? 0.12 + clamp(G.fight.tension, 0, 1.2) * 0.5 : 0.25;
  } else {
    end = G.bobberPos;
    if (st === 'bite') { bend = 0.15; tension = 0.6; }
    if (st === 'haul') { bend = 0.22; tension = 0.6; }
  }

  // bobber floating on the water
  if (['waiting', 'approach', 'nibble', 'bite', 'fight', 'snag'].includes(st)) {
    G.bobberDip += ((st === 'bite' ? -0.4 : st === 'snag' ? -0.22 : 0) - G.bobberDip) * Math.min(1, dt * (st === 'bite' ? 10 : st === 'snag' ? 1.2 : 6));
    const wy = world.waterHeight(G.bobberPos.x, G.bobberPos.z);
    G.bobberPos.y = wy - 0.03 + G.bobberDip + Math.sin(world.time * 2.1) * 0.006;
    if (st === 'bite') {
      G.bobberPos.x += Math.sin(G.t * 9) * 0.002;
    }
  }
  bobber.group.visible = st !== 'title' && st !== 'landing' && st !== 'legendLanding' && st !== 'showcase';
  if (matObj) {
    matObj.position.copy(G.bobberPos).add(tmpV.set(0, -0.22, 0));
    matObj.rotation.y += dt * 2.2;
    matObj.children[1].material.opacity = 0.7 + Math.sin(world.time * 5) * 0.25;
  }
  bobber.group.position.copy(G.bobberPos);
  const dCam = G.bobberPos.distanceTo(camera.position);
  bobber.group.scale.setScalar(1 + Math.max(0, dCam - 3) * 0.15);
  bobber.group.rotation.z = Math.sin(world.time * 1.7) * 0.08;
  bobber.tipMat.emissiveIntensity = 0.5 + world.night * 2.5;
  baitRig.setBait(save.bait);
  baitRig.update(V3().copy(G.bobberPos).add(tmpV.set(0, -0.06 * bobber.group.scale.x, 0)), dt,
    ['ready', 'walk', 'charging', 'casting', 'retrieve'].includes(st) && bobber.group.visible && !(st === 'casting' && G.bobberPos.y < 0.05));

  const bendTarget = end;
  const stowed = st === 'walk' || st === 'climb' || st === 'bed' || st === 'seat' || st === 'drive'; // the rod stays in the holder while touring the yacht
  if (stowed) { bobber.group.visible = false; baitRig.update(G.bobberPos, 0, false); }
  const rodVisible = st !== 'showcase' && !stowed;
  rod.blank.visible = rod.handle.visible = rod.reel.visible = rodVisible;
  rod.update(base, dir, new THREE.Vector3(0, 1, 0), bendTarget, bend);
  rod.updateLine(st === 'fight' || st === 'landing' || st === 'legendLanding' ? end : G.bobberPos, tension, st !== 'title' && st !== 'showcase' && !stowed);
  updateAvatar(dt, dir, rodVisible);
}

// the angler's body, seen only in the water's reflection and as a shadow
const _eulA = new THREE.Euler(0, 0, 0, 'YXZ');
const _seatQ = new THREE.Quaternion();
function updateAvatar(dt, rodDir, rodVisible) {
  const seated = SPOT.def.kind === 'boat';
  const bob = shipBob(world.spotBob(SPOT));
  _eulA.setFromQuaternion(baseQuat);
  if (G.state === 'bed' && world.yachtSpot) {
    // really lying in bed: hips on the duvet, propped on the pillows; the eye is wherever the head is,
    // so looking down the bed the angler sees their own chest, hands and legs
    const ys = world.yachtSpot;
    const [ax, az] = yachtWorld(0.32, -2.9);
    avatar.update(dt, { lying: true, anchor: V3().set(ax, YACHT_DECK + 0.66 + bob.y, az), yaw: ys.yaw, raise: 0.55,
      lookYaw: cam.yaw + look.yaw, lookPitch: camera.rotation.x, eyesClosed: bed.sleeping });
    const e = avatar.eyeWorld;
    CAMERA_POS.set(e.x, e.y - bob.y, e.z);
    avatar.root.visible = true;
    world.followShadow(ax, az);
    return;
  }
  if (G.state === 'seat' && world.yachtSpot && seat.cur) {
    // sitting on a sofa or lying on a sunbed, seen from outside; the camera orbits round the head
    const S = seat.cur, ys = world.yachtSpot;
    const [ax, az] = yachtWorld(S.x, S.z);
    G.camRel = wrapA(Math.atan2(-(camera.position.x - CAMERA_POS.x), -(camera.position.z - CAMERA_POS.z)) - walk.face);
    document.body.classList.toggle('facing', S.kind === 'sit' && Math.abs(G.camRel) < 1.2);
    const anchor = V3().set(ax, S.y + bob.y, az);
    if (S.kind === 'lie') {
      ys.prop.updateMatrixWorld();
      avatar.update(dt, { lying: true, anchor: ys.prop.localToWorld(V3().set(S.x, S.y, S.z)), yaw: seatYaw(S), raise: S.raise, freeHead: true, camRel: null,
        baseQ: ys.prop.getWorldQuaternion(_seatQ), baseYaw: ys.prop.rotation.y });
    } else {
      // the seat as it really is right now: carried by the hull's heave, pitch and roll (the deck lift
      // under the eye is not the lift under the cushion, and a level body sank into a tilted seat)
      ys.prop.updateMatrixWorld();
      const real = ys.prop.localToWorld(V3().set(S.x, S.y, S.z));
      avatar.update(dt, { sitting: true, anchor: real, floorY: real.y - (S.y - (S.lvl ? FLY_Y : YACHT_DECK)), yaw: seatYaw(S), recline: S.recline, freeHead: true, camRel: G.camRel,
        baseQ: ys.prop.getWorldQuaternion(_seatQ), baseYaw: ys.prop.rotation.y });
    }
    const e = avatar.eyeWorld;
    CAMERA_POS.set(e.x, e.y - bob.y, e.z);
    SPOT.pos.copy(CAMERA_POS);
    avatar.root.visible = true;
    world.followShadow(ax, az);
    return;
  }
  if (G.state === 'drive' && world.yachtSpot) {
    const ys = world.yachtSpot;
    const eye = helmPoint(HELM.eye);
    avatar.update(dt, { eye, yaw: ys.yaw + Math.PI, headYaw: drive.rud * 0.25, headPitch: -0.08, lean: 0, eyeH: EYE, seated: false,
      walkPhase: 0, walking: 0, roll: ys.prop.rotation.z, pitch: ys.prop.rotation.x, grip: helmPoint(HELM.wheelR), grip2: helmPoint(HELM.wheelL) });
    avatar.root.visible = true;
    world.followShadow(eye.x, eye.z);
    return;
  }
  if (G.state === 'climb' && world.yachtSpot) {
    const [g1, g2] = climbGrips();
    avatar.update(dt, { eye: tp.blend > 0 ? tp.head : camera.position, yaw: climb.face, headYaw: 0, headPitch: climb.dir === 'up' ? 0.25 : -0.35,
      lean: 0, eyeH: EYE, seated: false, walkPhase: climb.phase, walking: climb.legs * (1 - climb.amt), climbAmt: climb.amt, climbPhase: climb.cph, smoothTurn: false, freeHead: false, camRel: null,
      roll: bob.roll * 0.6, pitch: bob.pitch * 0.6, grip: g1, grip2: g2 });
    avatar.root.visible = true;
    world.followShadow(CAMERA_POS.x, CAMERA_POS.z);
    return;
  }
  G.camRel = tp.blend > 0.5 ? wrapA(Math.atan2(-(camera.position.x - CAMERA_POS.x), -(camera.position.z - CAMERA_POS.z)) - (walk.face ?? _eulA.y)) : null;
  document.body.classList.toggle('facing', G.camRel !== null && Math.abs(G.camRel) < 1.2); // hints off the face
  avatar.update(dt, {
    eye: tp.blend > 0 ? tp.head : camera.position,
    yaw: G.state === 'walk' && walk.face !== null ? walk.face : _eulA.y,
    headYaw: tp.blend > 0.5 ? 0 : wrapA(camera.rotation.y - _eulA.y),
    headPitch: tp.blend > 0.5 ? 0 : camera.rotation.x + (G.lean || 0) * 1.0,
    lean: G.lean || 0,
    eyeH: seated ? 1.05 : EYE,
    seated,
    walkPhase: walk.phase,
    walking: G.state === 'walk' ? walk.speed / 1.6 : 0,
    smoothTurn: tp.blend > 0.5, // seen from behind, the body turns like a person instead of snapping
    freeHead: tp.blend > 0.5,   // seen from outside: the angler looks about by themself
    camRel: G.camRel,
    roll: bob.roll * 0.6, pitch: bob.pitch * 0.6,
    grip: rodVisible ? V3().copy(rodState.base).addScaledVector(rodDir, 0.1) : null,
    grip2: rodVisible && G.state !== 'walk' ? V3().copy(rodState.base).addScaledVector(rodDir, 0.42) : null,
  });
  avatar.root.visible = true;
  world.followShadow(camera.position.x + Math.sin(-_eulA.y) * 12, camera.position.z - Math.cos(_eulA.y) * 12);
}

// ================================================================== HUD
const sensorDot = $('sensorDot');
let hudT = 0;
function hourLabel(h) {
  if (h >= 4.5 && h < 7) return '새벽';
  if (h >= 7 && h < 11) return '아침';
  if (h >= 11 && h < 16) return '낮';
  if (h >= 16 && h < 19.5) return '저녁';
  return '밤';
}
function updateHud(force) {
  hudT -= 1;
  if (!force && hudT > 0) return;
  hudT = 10;
  const h = world.hour;
  const hh = Math.floor(h), mm = Math.floor((h - hh) * 60);
  $('clock').textContent = `${G.wx ? wxIcon(G.wx) + ' ' : ''}${hourLabel(h)} ${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
  $('coins').textContent = save.coins.toLocaleString();
  $('rodName').textContent = RODS[save.rod].name;
  updateLvChip();
  const L = locationById(save.loc);
  $('locName').textContent = `${L.icon} ${L.name} · ${SPOT.def.icon} ${SPOT.def.name}`;
  $('tankBadge').textContent = tankTotal() ? tankTotal() : '';
  const on = sensorsOn();
  sensorDot.classList.toggle('on', on);
  sensorDot.title = on ? '모션 센서 사용 중' : '센서 없음 - 터치 조작';
  document.body.classList.toggle('touchMode', !on);
}

function updateActionButton() {
  const b = $('actionBtn');
  const st = G.state;
  b.className = '';
  let label = '';
  if (st === 'ready') label = '던지기';
  else if (st === 'walk') { label = '여기서<br>낚시'; b.className = 'walk'; }
  else if (st === 'bed') { label = '😴<br>잠자기'; b.className = 'walk'; }
  else if (st === 'drive') { label = '⚓<br>정박'; b.className = 'walk'; }
  else if (st === 'charging') label = '놓기!';
  else if (st === 'waiting' || st === 'approach' || st === 'nibble') label = '회수';
  else if (st === 'bite' || st === 'snag') { label = '챔질!'; b.className = 'hot'; }
  else if (st === 'fight') { label = '릴 감기'; b.className = 'reel'; }
  else b.className = 'hidden';
  b.innerHTML = label;
}

// ================================================================ controls
const actionBtn = $('actionBtn');
actionBtn.addEventListener('pointerdown', (e) => {
  e.preventDefault();
  actionBtn.setPointerCapture(e.pointerId);
  const st = G.state;
  if (st === 'ready') startCharging();
  else if (st === 'walk') stopWalk();
  else if (st === 'bed') sleepNow();
  else if (st === 'drive') stopDrive();
  else if (st === 'waiting' || st === 'approach' || st === 'nibble') {
    if (st !== 'waiting') { fail('물고기가 놀라 도망갔다'); return; }
    startRetrieve();
  } else if (st === 'bite') trySetHook(5);
  else if (st === 'snag') startHaul();
  else if (st === 'fight') G.reelHeld = true;
});
const releaseAction = () => {
  if (G.state === 'charging') doCast(G.power);
  G.reelHeld = false;
};
actionBtn.addEventListener('pointerup', releaseAction);
actionBtn.addEventListener('pointercancel', releaseAction);
const WALK_KEYS = { KeyW: 'f', ArrowUp: 'f', KeyS: 'b', ArrowDown: 'b', KeyA: 'l', KeyD: 'r', ArrowLeft: 'tl', KeyQ: 'tl', ArrowRight: 'tr', KeyE: 'tr', ShiftLeft: 'run', ShiftRight: 'run' };
window.addEventListener('keydown', (e) => {
  if (e.code === 'KeyR' || e.code === 'Enter') G.reelHeld = true;
  const k = WALK_KEYS[e.code];
  if (k && G.panel === null) {
    if (G.state === 'ready' && k !== 'run') startWalk(); // any movement key starts walking
    if (G.state === 'walk' || G.state === 'drive') { walk.keys[k] = 1; e.preventDefault(); }
  }
  if (e.code === 'KeyF' && G.state === 'walk') stopWalk();
});
window.addEventListener('keyup', (e) => {
  if (e.code === 'KeyR' || e.code === 'Enter') G.reelHeld = false;
  const k = WALK_KEYS[e.code];
  if (k) walk.keys[k] = 0;
});
$('btnWalk').addEventListener('click', () => startWalk());
$('btnShower').addEventListener('click', () => takeShower());
// swing the camera round to the angler's face (and back behind them)
function faceView() {
  if (!tpView() || walk.face === null) return;
  const front = wrapA(walk.face + Math.PI);
  const inFront = Math.abs(wrapA(SPOT.yaw + look.yaw - front)) < 1.2;
  const to = inFront ? walk.face : front;
  look.tYaw = look.yaw + wrapA(to - (SPOT.yaw + look.yaw));
  look.tPitch = inFront ? 0 : -0.05;
  if (!inFront) tp.zoom = Math.min(tp.zoom, 1.6);
  else tp.zoom = 2.4;
  Haptics.tick();
}
$('btnFace').addEventListener('click', faceView);
// ---------------------------------------------------------------- photo mode (v9.0)
// 📷 hides the whole interface so the scene can be framed (drag to look round, pinch to zoom in third
// person, 🤳 swings round to the angler's face); the shutter grabs one frame drawn at a higher
// resolution, runs it through the chosen filter, stamps the place and time, and saves it to the
// phone's gallery (Pictures/낚시왕고고)
const PHOTO_OK = new Set(['ready', 'walk', 'seat', 'climb', 'bed', 'drive', 'waiting']);
const PHOTO_FILTERS = [
  { id: 'none', name: '원본', css: '' },
  { id: 'clear', name: '맑게', css: 'saturate(1.25) contrast(1.08) brightness(1.03)' },
  { id: 'warm', name: '따뜻하게', css: 'sepia(.38) saturate(1.4) hue-rotate(-10deg) brightness(1.05)' },
  { id: 'cool', name: '시원하게', css: 'saturate(1.1) hue-rotate(12deg) brightness(1.03) contrast(1.04)' },
  { id: 'film', name: '필름', css: 'sepia(.32) contrast(.92) saturate(.85) brightness(1.06)', vig: 0.55, grain: true },
  { id: 'mono', name: '흑백', css: 'grayscale(1) contrast(1.15)', vig: 0.35 },
];
const photo = { on: false, req: false, busy: false, filter: 'none', stamp: true, n: 0, uri: null, hideT: 0 };
function photoFilter() { return PHOTO_FILTERS.find((f) => f.id === photo.filter) || PHOTO_FILTERS[0]; }
function enterPhoto() {
  if (photo.on || !PHOTO_OK.has(G.state) || G.panel) return;
  photo.on = true;
  photo.filter = save.photoFilter || 'none';
  photo.stamp = save.photoStamp !== false;
  document.body.classList.add('photo');
  renderPhotoUI();
  $('photoHint').classList.add('show');
  clearTimeout(photo.hintT);
  photo.hintT = setTimeout(() => $('photoHint').classList.remove('show'), 3200);
  Haptics.tick();
}
function exitPhoto() {
  if (!photo.on) return;
  photo.on = false;
  document.body.classList.remove('photo');
  $('scene').style.filter = '';
  $('photoShot').classList.remove('show');
}
function renderPhotoUI() {
  const f = photoFilter();
  $('scene').style.filter = f.css;
  $('photoVig').style.opacity = f.vig ? f.vig : 0;
  const row = $('photoFilters');
  row.innerHTML = '';
  for (const pf of PHOTO_FILTERS) {
    const b = document.createElement('button');
    b.className = 'glass' + (pf.id === photo.filter ? ' on' : '');
    b.textContent = pf.name;
    b.onclick = () => { photo.filter = pf.id; save.photoFilter = pf.id; persist(); sound.click(); renderPhotoUI(); };
    row.appendChild(b);
  }
  $('photoStamp').textContent = photo.stamp ? '🏷️ 날짜 도장 켬' : '🏷️ 날짜 도장 끔';
  $('photoStamp').classList.toggle('on', photo.stamp);
  // a selfie needs the third-person camera: from the fishing spot it first steps out into a tour
  const selfieOk = tpView() || (G.state === 'ready' && SPOT.def.kind !== 'boat' && SPOT.def.kind !== 'ice');
  $('photoSelfie').style.display = selfieOk ? '' : 'none';
}
function photoSelfie() {
  if (!tpView()) {
    if (G.state !== 'ready') return;
    startWalk();
    if (G.state !== 'walk') return;
    tp.blend = 0;
  }
  faceView();
  renderPhotoUI();
}
function shutter() {
  if (!photo.on || photo.busy) return;
  photo.busy = true;
  // draw the next frame at (up to) twice the screen's pixel density, then grab it
  const hi = Math.min(2, Math.max(1, window.devicePixelRatio || 1) * 1.5);
  if (renderer.getPixelRatio() < hi) renderer.setPixelRatio(hi);
  photo.req = true;
  sound.shutter();
  Haptics.tick();
  const fl = $('photoFlash');
  fl.classList.remove('go'); void fl.offsetWidth; fl.classList.add('go');
}
/** called right after the world is drawn, while the frame is still in the drawing buffer */
function takePhotoNow() {
  photo.req = false;
  const src = renderer.domElement;
  const k = Math.min(1, 2560 / Math.max(src.width, src.height));
  const W = Math.round(src.width * k), H = Math.round(src.height * k);
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const g = c.getContext('2d');
  const f = photoFilter();
  g.filter = f.css || 'none';
  g.drawImage(src, 0, 0, W, H);
  g.filter = 'none';
  applyPixelRatio(); // back to the normal drawing resolution
  if (f.vig) {
    const v = g.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.35, W / 2, H / 2, Math.hypot(W, H) * 0.55);
    v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, `rgba(0,0,0,${f.vig})`);
    g.fillStyle = v; g.fillRect(0, 0, W, H);
  }
  if (f.grain) {
    const nc = document.createElement('canvas'); nc.width = nc.height = 256;
    const ng = nc.getContext('2d'), id = ng.createImageData(256, 256);
    for (let i = 0; i < id.data.length; i += 4) { const v = Math.random() * 255; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 22; }
    ng.putImageData(id, 0, 0);
    g.fillStyle = g.createPattern(nc, 'repeat'); g.fillRect(0, 0, W, H);
  }
  if (photo.stamp) {
    const L = locationById(save.loc), d = new Date(), h = world.hour;
    const hh = Math.floor(h), mm = Math.floor((h - hh) * 60);
    const line2 = `${L.icon} ${L.name} · ${SPOT.def.name}`;
    const line3 = `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}  ${hourLabel(h)} ${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
    const s = H / 400;
    g.textAlign = 'right'; g.textBaseline = 'alphabetic';
    g.shadowColor = 'rgba(0,0,0,.65)'; g.shadowBlur = 6 * s; g.shadowOffsetY = 1.5 * s;
    const x = W - 16 * s;
    g.fillStyle = '#ffd77a'; g.font = `800 ${17 * s}px "Noto Sans KR", system-ui, sans-serif`;
    g.fillText('🎣 낚시왕고고', x, H - 50 * s);
    g.fillStyle = '#fff'; g.font = `600 ${12 * s}px "Noto Sans KR", system-ui, sans-serif`;
    g.fillText(line2, x, H - 32 * s);
    g.fillStyle = 'rgba(255,255,255,.85)'; g.font = `500 ${11 * s}px "Noto Sans KR", system-ui, sans-serif`;
    g.fillText(line3, x, H - 16 * s);
  }
  const url = c.toDataURL('image/jpeg', 0.92);
  const d = new Date();
  const name = `nakssiwang_${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}_${String(d.getHours()).padStart(2, '0')}${String(d.getMinutes()).padStart(2, '0')}${String(d.getSeconds()).padStart(2, '0')}.jpg`;
  photo.last = { url, name };
  photo.lastId = null;
  savePhoto(url, name);
  photo.saving = keepInAlbum(c, name, photo.uri);
}
function savePhoto(url, name) {
  const N = window.FishingNative;
  let msg = '📁 사진첩에 저장했어요', uri = null, ok = true;
  if (N && N.savePhoto) {
    const r = String(N.savePhoto(url.slice(url.indexOf(',') + 1), name));
    if (r === 'perm') { msg = '📁 저장 권한을 허락하면 바로 저장해요'; ok = false; photo.pending = { url, name }; }
    else if (r.startsWith('ok')) { uri = r.length > 3 ? r.slice(3) : null; }
    else { msg = '😢 저장하지 못했어요'; ok = false; }
  } else {
    // a browser: download the file
    const a = document.createElement('a');
    a.href = url; a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    msg = '📥 사진을 내려받았어요';
  }
  photo.uri = uri;
  if (ok) { save.photos = (save.photos || 0) + 1; persist(); }
  showPhotoShot(url, msg, !!uri);
  photo.busy = false;
}
window.onNativeStorage = (granted) => {
  const p = photo.pending;
  photo.pending = null;
  if (granted && p) savePhoto(p.url, p.name);
  else if (!granted) toast('📁 저장 권한이 없어서 사진을 저장하지 못했어요', 2.4, 'bad');
};
function showPhotoShot(url, msg, canShare) {
  const box = $('photoShot');
  $('photoShotImg').src = url;
  $('photoShotMsg').textContent = msg;
  $('photoShare').style.display = canShare ? '' : 'none';
  $('photoShotDir').style.display = window.FishingNative ? '' : 'none';
  box.classList.remove('show'); void box.offsetWidth; box.classList.add('show');
  clearTimeout(photo.hideT);
  photo.hideT = setTimeout(() => box.classList.remove('show'), 4500);
}
// ---------------------------------------------------------------- photo album (v9.1)
// every shot is also kept in the game (IndexedDB): a grid by day, and a full-screen viewer with
// swipe, share, save to the phone's gallery again, and delete
const album = { list: [], i: -1, url: null, delAsk: false };
function photoMeta() {
  const L = locationById(save.loc), h = world.hour, hh = Math.floor(h), mm = Math.floor((h - hh) * 60);
  return { loc: `${L.icon} ${L.name}`, spot: SPOT.def.name, when: `${hourLabel(h)} ${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`, filter: photoFilter().name };
}
async function keepInAlbum(c, name, uri) {
  try {
    const n = await albumCount();
    if (n >= ALBUM_MAX) { toast(`🖼️ 앨범이 가득 찼어요 (${ALBUM_MAX}장) · 오래된 사진을 지워 주세요`, 2.6, 'warn'); return; }
    const blob = await blobOfCanvas(c);
    const id = await albumAdd({ t: Date.now(), blob, thumb: thumbOfCanvas(c), w: c.width, h: c.height, name, uri: uri || null, ...photoMeta() });
    photo.lastId = id;
  } catch (e) { /* no IndexedDB: the gallery copy is still there */ }
}
const dayOf = (t) => { const d = new Date(t); return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`; };
function openAlbum(id) {
  exitPhoto();
  $('invDrawer').classList.remove('show');
  openPanel('panelAlbum');
  renderAlbum().then(() => { if (id != null) { const i = id === 'newest' ? 0 : album.list.findIndex((r) => r.id === id); if (i >= 0) viewPhoto(i); } });
}
async function renderAlbum() {
  const grid = $('albumGrid');
  try { album.list = await albumList(); } catch (e) { album.list = []; }
  $('albumCount').textContent = album.list.length ? `${album.list.length}장` : '';
  grid.innerHTML = '';
  if (!album.list.length) {
    grid.innerHTML = `<div class="albumEmpty">📷<b>아직 찍은 사진이 없어요</b><small>낚시하다가 오른쪽 위 📷 버튼으로 풍경이나 셀카를 찍어 보세요.<br>찍은 사진은 여기와 휴대폰 사진첩에 함께 남아요.</small></div>`;
    return;
  }
  let day = null, wrap = null;
  album.list.forEach((r, i) => {
    const d = dayOf(r.t);
    if (d !== day) {
      day = d;
      const h = document.createElement('div');
      h.className = 'albumDay';
      h.textContent = d;
      grid.appendChild(h);
      wrap = document.createElement('div');
      wrap.className = 'albumRow';
      grid.appendChild(wrap);
    }
    const b = document.createElement('button');
    b.className = 'albumTile';
    b.innerHTML = `<img src="${r.thumb}" alt="" loading="lazy"><span>${r.loc.split(' ')[0]} ${r.when.split(' ')[1] || ''}</span>`;
    b.onclick = () => viewPhoto(i);
    wrap.appendChild(b);
  });
}
async function viewPhoto(i) {
  if (i < 0 || i >= album.list.length) return;
  album.i = i;
  album.delAsk = false;
  $('albumDel').textContent = '🗑️ 삭제';
  const r = album.list[i];
  $('albumView').classList.add('show');
  $('albumImg').src = r.thumb; // the thumbnail at once, the full photo as soon as it is read
  const d = new Date(r.t);
  $('albumCap').innerHTML = `<b>${r.loc} · ${r.spot}</b><small>${dayOf(r.t)} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')} 촬영 · 게임 속 ${r.when}${r.filter && r.filter !== '원본' ? ` · ${r.filter} 필터` : ''}</small>`;
  $('albumPos').textContent = `${i + 1} / ${album.list.length}`;
  $('albumPrev').disabled = i === 0;
  $('albumNext').disabled = i === album.list.length - 1;
  $('albumShare').style.display = window.FishingNative || (navigator.canShare && navigator.share) ? '' : 'none';
  $('albumSave').textContent = window.FishingNative ? '💾 사진첩에 저장' : '💾 내려받기';
  const full = await albumGet(r.id);
  if (album.i !== i || !full || !full.blob) return;
  if (album.url) URL.revokeObjectURL(album.url);
  album.url = URL.createObjectURL(full.blob);
  $('albumImg').src = album.url;
}
function closeViewer() {
  $('albumView').classList.remove('show');
  album.i = -1;
  if (album.url) { URL.revokeObjectURL(album.url); album.url = null; }
}
/** saves the shown photo to the phone's gallery again (or downloads it) -> its content uri, if any */
async function albumToGallery(quiet) {
  const r = album.list[album.i];
  if (!r) return null;
  const full = await albumGet(r.id);
  if (!full) return null;
  const b64 = await blobToB64(full.blob);
  const N = window.FishingNative;
  if (!N || !N.savePhoto) {
    const a = document.createElement('a');
    a.href = b64; a.download = r.name || 'nakssiwang.jpg';
    document.body.appendChild(a); a.click(); a.remove();
    if (!quiet) toast('📥 사진을 내려받았어요', 1.6, 'good');
    return null;
  }
  const res = String(N.savePhoto(b64.slice(b64.indexOf(',') + 1), (r.name || 'nakssiwang.jpg').replace('.jpg', `_${Date.now() % 100000}.jpg`)));
  if (res === 'perm') { toast('📁 저장 권한을 허락한 뒤 다시 눌러 주세요', 2.2, 'warn'); return null; }
  if (!res.startsWith('ok')) { toast('😢 저장하지 못했어요', 1.8, 'bad'); return null; }
  const uri = res.length > 3 ? res.slice(3) : null;
  if (uri) { full.uri = uri; r.uri = uri; albumPut(full).catch(() => {}); }
  if (!quiet) toast('📁 사진첩(Pictures/낚시왕고고)에 저장했어요', 2, 'good');
  return uri;
}
async function albumShare() {
  const r = album.list[album.i];
  if (!r) return;
  const N = window.FishingNative;
  if (N && N.sharePhoto) {
    const uri = r.uri || await albumToGallery(true);
    if (uri) N.sharePhoto(uri);
    else toast('이 휴대폰에서는 공유할 수 없어요 · 사진첩에서 공유해 주세요', 2.2, 'warn');
    return;
  }
  const full = await albumGet(r.id);
  const f = new File([full.blob], r.name || 'nakssiwang.jpg', { type: 'image/jpeg' });
  if (navigator.canShare && navigator.canShare({ files: [f] })) navigator.share({ files: [f], title: '낚시왕고고' }).catch(() => {});
}
async function albumDelete() {
  const r = album.list[album.i];
  if (!r) return;
  if (!album.delAsk) { album.delAsk = true; $('albumDel').textContent = '정말 삭제?'; Haptics.tick(); return; }
  await albumDel(r.id);
  sound.click();
  const i = album.i;
  closeViewer();
  await renderAlbum();
  toast('🗑️ 앨범에서 지웠어요 · 휴대폰 사진첩의 사진은 그대로예요', 2.2);
  if (album.list.length) viewPhoto(Math.min(i, album.list.length - 1));
}
$('albumPrev').addEventListener('click', () => viewPhoto(album.i - 1));
$('albumNext').addEventListener('click', () => viewPhoto(album.i + 1));
$('albumBack').addEventListener('click', closeViewer);
$('albumSave').addEventListener('click', () => albumToGallery(false));
$('albumShare').addEventListener('click', albumShare);
$('albumDel').addEventListener('click', albumDelete);
{
  // swipe left / right between photos
  let sx = null;
  $('albumImg').addEventListener('pointerdown', (e) => { sx = e.clientX; });
  $('albumImg').addEventListener('pointerup', (e) => {
    if (sx === null) return;
    const dx = e.clientX - sx; sx = null;
    if (Math.abs(dx) > 50) viewPhoto(album.i + (dx < 0 ? 1 : -1));
  });
}
$('photoAlbum').addEventListener('click', () => openAlbum());
$('photoShotImg').addEventListener('click', async () => { await photo.saving; openAlbum(photo.lastId ?? 'newest'); });
$('btnPhoto').addEventListener('click', enterPhoto);
$('photoClose').addEventListener('click', () => { exitPhoto(); sound.click(); });
$('photoShutter').addEventListener('click', shutter);
$('photoSelfie').addEventListener('click', () => { photoSelfie(); sound.click(); });
$('photoStamp').addEventListener('click', () => { photo.stamp = !photo.stamp; save.photoStamp = photo.stamp; persist(); sound.click(); renderPhotoUI(); });
$('photoShare').addEventListener('click', () => { if (photo.uri && window.FishingNative && FishingNative.sharePhoto) FishingNative.sharePhoto(photo.uri); });
$('btnSeat').addEventListener('click', () => { if (G.state === 'seat') standUp(); else sitDown(); });
canvas.addEventListener('wheel', (e) => { if (tpView()) { tp.zoom = clamp(tp.zoom * (e.deltaY > 0 ? 1.1 : 0.9), 0.9, 4.5); e.preventDefault(); } }, { passive: false });
$('btnHelm').addEventListener('click', () => startDrive());
$('miniMap').addEventListener('click', () => openNavMap());
$('navClose').addEventListener('click', () => closeNavMap());
$('navMap').addEventListener('click', (e) => { if (e.target === $('navMap')) closeNavMap(); });
$('autoStop').addEventListener('click', () => { stopAuto('⏹ 자율 주행을 멈췄어요'); drive.thr = 0; });
$('navMapCv').addEventListener('pointerdown', (e) => {
  const cv = $('navMapCv'), r = cv.getBoundingClientRect(), ch = seaChart();
  const [x, z] = ch.toWorld((e.clientX - r.left) / r.width * ch.W, (e.clientY - r.top) / r.height * ch.H);
  if (startAuto(x, z)) setTimeout(closeNavMap, 450);
});
$('btnLadder').addEventListener('click', () => { const d = ladderHere(); if (d) { clearPath(); startClimb(d, null); } });
$('btnBed').addEventListener('click', () => { if (G.state === 'bed') getUp(); else lieDown(); });
for (const b of document.querySelectorAll('#walkPad [data-k]')) {
  const k = b.dataset.k;
  const on = (e) => { e.preventDefault(); b.setPointerCapture(e.pointerId); walk.keys[k] = 1; b.classList.add('on'); Haptics.tick(); };
  const off = () => { walk.keys[k] = 0; b.classList.remove('on'); };
  b.addEventListener('pointerdown', on);
  b.addEventListener('pointerup', off);
  b.addEventListener('pointercancel', off);
  b.addEventListener('lostpointercapture', off);
}

// ------------------------------------------------------------------ the bucket: list of everything caught
const BUCKET_MAX = 300;
const bucketRay = new THREE.Raycaster();
const bucketUI = { range: 'today' };
function tapBucket(e) {
  if (G.panel !== null) return false;
  if (tapProp(e, world.bucket, 0.18)) { Haptics.tick(); sound.plop(0.6); openPanel('panelBucket'); return true; }
  if (tapProp(e, world.gearBox, 0.15)) { openGearBox(); return true; }
  return false;
}
function tapProp(e, b, lift) {
  if (!b) return false;
  const r = canvas.getBoundingClientRect();
  const ndc = new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  bucketRay.setFromCamera(ndc, camera);
  let hit = bucketRay.intersectObject(b, true).length > 0;
  if (!hit) {
    // small target on a phone: also accept a tap close to it on screen
    const c = V3().setFromMatrixPosition(b.matrixWorld); c.y += lift;
    const toB = V3().copy(c).sub(camera.position);
    if (toB.dot(new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion)) > 0 && toB.length() < 6) {
      c.project(camera);
      hit = Math.hypot((c.x - ndc.x) * r.width / 2, (c.y - ndc.y) * r.height / 2) < 46;
    }
  }
  return hit;
}
const dayKey = (t) => { const d = new Date(t); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
function dayLabel(t) {
  const k = dayKey(t), now = Date.now();
  if (k === dayKey(now)) return '오늘';
  if (k === dayKey(now - 864e5)) return '어제';
  return new Date(t).toLocaleDateString('ko-KR', { month: 'long', day: 'numeric', weekday: 'short' });
}
function fishThumb(sp) {
  if (!thumbs[sp.id]) thumbStep(sp);
  return thumbs[sp.id] || PLACEHOLDER;
}
function renderBucket() {
  const all = save.catchLog;
  const today = all.filter((e) => dayKey(e.t) === dayKey(Date.now()));
  const list = (bucketUI.range === 'today' ? today : all).slice().reverse();
  const spOf = (e) => SPECIES.find((x) => x.id === e.id);
  const sumW = list.reduce((a, e) => a + fishWeightG(spOf(e), e.len), 0);
  const earned = list.reduce((a, e) => a + (e.fate === 'sold' ? e.value || 0 : 0), 0);
  const big = list.reduce((m, e) => (!m || fishWeightG(spOf(e), e.len) > fishWeightG(spOf(m), m.len) ? e : m), null);
  const kinds = new Set(list.map((e) => e.id)).size;
  $('bucketSum').innerHTML = `<div class="bkStat"><b>${list.length}</b><small>마리</small></div>
    <div class="bkStat"><b>${kinds}</b><small>종</small></div>
    <div class="bkStat"><b>${fmtWeight(sumW)}</b><small>총 무게</small></div>
    <div class="bkStat"><b>${earned.toLocaleString()}</b><small>판매 수익</small></div>
    <div class="bkStat wide"><b style="color:${big ? RARITY[spOf(big).rarity].color : 'inherit'}">${big ? `${spOf(big).name} ${big.len.toFixed(1)}cm` : '—'}</b><small>최대어</small></div>`;
  for (const b of document.querySelectorAll('#bucketTabs button')) b.classList.toggle('on', b.dataset.r === bucketUI.range);
  $('bucketTabs').querySelector('[data-r="today"]').textContent = `오늘 ${today.length}`;
  $('bucketTabs').querySelector('[data-r="all"]').textContent = `전체 ${all.length}`;
  const d = $('bucketList');
  d.innerHTML = '';
  if (!list.length) {
    d.innerHTML = `<div class="bkEmpty">🪣 ${bucketUI.range === 'today' ? '오늘은 아직 잡은 물고기가 없어요.<br>찌를 던져 첫 손맛을 느껴보세요!' : '아직 잡은 물고기가 없어요.'}</div>`;
    return;
  }
  let lastDay = null;
  for (const e of list) {
    const sp = spOf(e);
    if (!sp) continue;
    const day = dayLabel(e.t);
    if (day !== lastDay) {
      lastDay = day;
      const n = list.filter((x) => dayLabel(x.t) === day).length;
      const h = document.createElement('div'); h.className = 'invSec'; h.textContent = `${day} · ${n}마리`; d.appendChild(h);
    }
    const r = RARITY[sp.rarity];
    const loc = e.loc ? locationById(e.loc) : null;
    const time = new Date(e.t).toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' });
    const fate = e.fate === 'sold' ? `<em class="bkFate sold">💰 판매 +${(e.value || 0).toLocaleString()}</em>`
      : e.fate === 'tank' ? `<em class="bkFate tank">🐠 어항${e.tank ? ' ' + e.tank : ''}</em>`
      : e.fate === 'ruined' ? '<em class="bkFate">💥 요리 실패</em>'
      : e.fate === 'cooked' ? `<em class="bkFate cooked">${METHODS[e.dish] ? METHODS[e.dish].icon + ' ' + METHODS[e.dish].name : '🍳 요리'}</em>` : '<em class="bkFate">🪣 보관</em>';
    const el = document.createElement('button');
    el.className = 'baitItem invFish bkRow' + (sp.special ? ' special' : '');
    el.style.setProperty('--rc', r.color);
    el.innerHTML = `<span class="fishPic"><img src="${fishThumb(sp)}" alt=""></span>
      <span class="bn"><b style="color:${r.color}">${sp.name}${e.ancient ? ' ⚜' : ''}${e.legendPlace ? ' 📍' : ''}</b>
      <small>${e.len.toFixed(1)}cm · ${fmtWeight(fishWeightG(sp, e.len))} · ${r.name}</small>
      <small class="bkWhere">${loc ? `${loc.icon} ${loc.name}` : ''} · ${time}</small></span>${fate}`;
    el.onclick = () => showTooltipModal(tooltipHTML(e, sp, { img: thumbOf(sp), badge: `🪣 ${day} ${time} · ${loc ? loc.name : ''}` }));
    d.appendChild(el);
  }
}
for (const b of document.querySelectorAll('#bucketTabs button')) b.addEventListener('click', () => { bucketUI.range = b.dataset.r; renderBucket(); sound.click(0.06, 1600); });

// today's last few catches, shown alive in the bucket (small fish curled up, a big one with its tail out)
const bucketFish = [];
const BUCKET_POSES = [
  { y: 0.165, bend: 0.6, max: 0.25, tilt: 0 },
  { y: 0.185, bend: -0.5, max: 0.24, tilt: 0.05 },
  { y: 0.2, bend: 0.2, max: 0.4, tilt: -1.05 }, // head down in the water, tail over the rim
  { y: 0.215, bend: -0.6, max: 0.22, tilt: 0.12 },
];
function refreshBucketFish() {
  for (const f of bucketFish.splice(0)) { f.group.parent?.remove(f.group); disposeFish(f); }
  const b = world.bucket;
  bucketRing = null;
  if (!b) return;
  addBucketRing();
  updateBucketTagText();
  const today = dayKey(Date.now());
  const recent = save.catchLog.filter((e) => dayKey(e.t) === today).slice(-BUCKET_POSES.length);
  recent.forEach((e, i) => {
    const sp = SPECIES.find((x) => x.id === e.id);
    if (!sp || sp.special) return;
    const P = BUCKET_POSES[i];
    const f = createFish(sp, e.len);
    const L = Math.min(f.lenM, P.max);
    f.group.scale.setScalar(L);
    f.group.rotation.order = 'YZX';
    f.group.rotation.set(0, i * 2.1 + e.t % 7, P.tilt);
    f.inner.rotation.x = f.restRotX;
    f.group.position.set(0, P.y + (P.tilt < -0.5 ? L * 0.28 : 0), 0);
    f.uniforms.uBend.value = P.tilt < -0.5 ? P.bend : P.bend * Math.min(1, L / 0.2);
    f.uniforms.uTintOn.value = 0;
    f.uniforms.uAmp.value = 0.02;
    f.uniforms.uFreq.value = 5;
    f.flick = 1 + Math.random() * 4;
    f.group.traverse((o) => { if (o.isMesh) o.castShadow = false; });
    b.add(f.group);
    bucketFish.push(f);
  });
}
// ---- making the bucket look tappable: a floating tag above it
let bucketRing = null, gearRing = null;
function addBucketRing() {
  // (the glowing rings on the deck are gone: the floating tags above say they can be tapped)
  bucketRing = gearRing = null;
}
const bucketTag = $('bucketTag');
bucketTag.addEventListener('click', () => { if (G.panel === null) { Haptics.tick(); sound.plop(0.6); openPanel('panelBucket'); } });
const gearTag = $('gearTag');
gearTag.addEventListener('click', () => openGearBox());
const tagV = new THREE.Vector3();
function placeTag(el, obj, lift) {
  let show = !!obj && G.panel === null && LOOK_FREE.has(G.state) && !sim.active && G.state !== 'title';
  if (onYacht() && (walk.level === 1 || G.state === 'climb')) show = false; // the props are down in the cockpit, out of reach
  if (show) {
    obj.getWorldPosition(tagV); tagV.y += lift;
    const dist = tagV.distanceTo(camera.position);
    tagV.project(camera);
    // only when the prop is clearly on screen, away from the HUD along the edges
    show = dist < 12 && tagV.z < 1 && Math.abs(tagV.x) < 0.62 && tagV.y < 0.7 && tagV.y > -0.45;
    if (show) {
      const x = (tagV.x + 1) / 2 * window.innerWidth, y = (1 - tagV.y) / 2 * window.innerHeight;
      const k = Math.max(0.75, Math.min(1.1, 3 / dist));
      el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -100%) scale(${k.toFixed(2)})`;
    }
  }
  el.classList.toggle('on', show);
}
function placeBucketTag() {
  placeTag(bucketTag, world.bucket, 0.52);
  placeTag(gearTag, world.gearBox, 0.5);
}
function updateBucketTagText() {
  const today = dayKey(Date.now());
  const n = save.catchLog.filter((e) => dayKey(e.t) === today).length;
  $('bucketTagN').textContent = n ? String(n) : '';
  $('bucketTagHint').textContent = save.bucketOpened ? '' : '탭!';
  $('gearTagHint').textContent = save.gearOpened ? '' : '탭!';
}
// they lie mostly still, breathing, and now and then one gives a flick of the tail
function updateBucketFish(dt) {
  if (bucketRing) bucketRing.material.opacity = 0.45 + 0.35 * Math.sin(G.t * 2.6);
  if (gearRing) gearRing.material.opacity = 0.45 + 0.35 * Math.sin(G.t * 2.6 + 1.6);
  for (const f of bucketFish) {
    f.flick -= dt;
    if (f.flick < 0) { f.flick = 2 + Math.random() * 7; f.kick = 0.7; }
    f.kick = Math.max(0, (f.kick || 0) - dt);
    const u = f.uniforms;
    u.uAmp.value = 0.015 + f.kick * 0.22;
    u.uFreq.value = 4 + f.kick * 14;
    u.uTime.value += dt * (0.6 + f.kick * 3);
  }
}
refreshBucketFish();

// ------------------------------------------------------------------ gear box: rods, baits and materials at a glance
function openGearBox() {
  if (G.panel !== null) return;
  Haptics.tick();
  sound.click(0.1, 900); sound.click(0.06, 1400);
  openPanel('panelGear');
  if (!save.gearOpened) { save.gearOpened = true; persist(); updateBucketTagText(); }
}
function renderGearBox() {
  const d = $('gearList');
  d.innerHTML = '';
  const swapOK = canSwapBait();
  const r = RODS[save.rod], b = curBait();
  const head = document.createElement('div');
  head.className = 'gbNow';
  head.innerHTML = `<div class="gbCur"><span class="invSw" style="background:${r.color};${r.glow ? `box-shadow:0 0 8px ${r.glow}` : ''}"></span><span><small>장착한 낚싯대</small><b>${r.name} <em class="tierTag t${r.tier}">${TIER_NAME[r.tier]}</em></b></span></div>
    <div class="gbCur"><span class="bi">${b.icon}</span><span><small>끼운 미끼</small><b>${b.name}${baitLeft(b) === Infinity ? '' : ` · ${baitLeft(b)}개`}</b></span></div>
    ${swapOK ? '' : '<div class="gbWarn">찌를 거둔 뒤에 장비를 바꿀 수 있어요</div>'}`;
  d.appendChild(head);
  const sec = (t) => { const h = document.createElement('div'); h.className = 'invSec'; h.textContent = t; d.appendChild(h); };
  // rods: owned ones to equip, the rest dimmed as a collection to aim for
  const owned = RODS.filter((x) => save.owned.includes(x.id));
  sec(`🎣 낚싯대 ${owned.length} / ${RODS.length}`);
  const grid = document.createElement('div'); grid.className = 'gbGrid'; d.appendChild(grid);
  for (const x of RODS) {
    const have = save.owned.includes(x.id), on = save.rod === x.id;
    const el = document.createElement('button');
    el.className = 'gbItem' + (on ? ' on' : '') + (have ? '' : ' locked');
    el.innerHTML = `<span class="gbRod" style="background:${x.color};${x.glow && have ? `box-shadow:0 0 10px ${x.glow}` : ''}"></span>
      <b>${have ? x.name : '???'}</b><em class="tierTag t${x.tier}">${TIER_NAME[x.tier]}</em>
      <small>${have ? `힘 ${x.power.toFixed(1)} · 릴 ${x.reel.toFixed(1)}` : `🛒 ${x.price ? x.price.toLocaleString() : ''}`}</small>
      <span class="gbMark">${on ? '장착 중' : have ? '장착' : '🔒'}</span>`;
    el.onclick = () => {
      if (!have) { toast('🛒 상점에서 살 수 있어요', 1.4); return; }
      if (on) return;
      equipRod(x.id); renderGearBox();
    };
    grid.appendChild(el);
  }
  sec('🪱 미끼');
  const bg = document.createElement('div'); bg.className = 'gbGrid'; d.appendChild(bg);
  for (const x of BAITS) {
    const have = baitOwned(x), on = save.bait === x.id, left = baitLeft(x);
    const el = document.createElement('button');
    el.className = 'gbItem bait' + (on ? ' on' : '') + (have ? '' : ' locked');
    el.innerHTML = `<span class="gbIcon">${x.icon}</span><b>${x.name}</b>
      <small>${have ? (left === Infinity ? (x.reusable ? '영구' : '무제한') : `${left}개`) : '없음'} · ${x.good}</small>
      <span class="gbMark">${on ? '사용 중' : have ? '끼우기' : '🔒'}</span>`;
    el.onclick = () => {
      if (!have) { toast('🛒 상점에서 살 수 있어요', 1.4); return; }
      setBait(x.id); renderGearBox();
    };
    bg.appendChild(el);
  }
  const mats = MATERIALS.filter((m) => (save.mats[m.id] || 0) > 0);
  if (mats.length) {
    sec('💎 재료');
    const mg = document.createElement('div'); mg.className = 'gbGrid'; d.appendChild(mg);
    for (const m of mats) {
      const el = document.createElement('button');
      el.className = 'gbItem mat';
      el.style.setProperty('--mc', m.color);
      el.innerHTML = `<span class="gbIcon">${m.icon}</span><b>${m.name}</b><small>× ${save.mats[m.id]}</small>`;
      el.onclick = () => toast(`${m.icon} ${m.name}\n${m.desc}`, 3, 'tip');
      mg.appendChild(el);
    }
  }
  if (FW_KITS.some((k) => save.fw[k.id] > 0)) {
    sec('🎆 불꽃놀이');
    const fg = document.createElement('div'); fg.className = 'gbGrid'; d.appendChild(fg);
    for (const k of FW_KITS) {
      const n = save.fw[k.id] || 0;
      if (!n) continue;
      const el = document.createElement('button');
      el.className = 'gbItem';
      el.innerHTML = `<span class="gbIcon">${k.icon}</span><b>${k.name}</b><small>× ${n}${k.id === 'one' ? '발' : '개'}</small><span class="gbMark">${fwNight() ? '쏘기' : '🌙 밤에만'}</span>`;
      el.onclick = () => {
        if (!fwNight()) { toast('🌙 불꽃놀이는 밤(저녁 8시~새벽 5시)에만 쏠 수 있어요', 2); return; }
        closePanel(); fireFireworks(k.id);
      };
      fg.appendChild(el);
    }
  }
  const go = document.createElement('div'); go.className = 'gbLinks';
  go.innerHTML = '<button id="gbShop">🛒 상점</button><button id="gbMk">📈 미끼 시세</button><button id="gbInv">🎒 인벤토리 · 판매</button>';
  d.appendChild(go);
  $('gbShop').onclick = () => openPanel('panelShop');
  $('gbMk').onclick = () => openPanel('panelMarket');
  $('gbInv').onclick = () => { closePanel(); toggleInventory(); };
}

// drag the 3D view to look around
function recenterLook() { look.tYaw = 0; look.tPitch = 0; }
// two fingers on the screen: pinch to bring the third-person camera in or out
const pinch = { pts: new Map(), d0: 0, z0: 0 };
const pinchDist = () => { const [a, b] = [...pinch.pts.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };
canvas.addEventListener('pointerdown', (e) => {
  pinch.pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (pinch.pts.size === 2 && tpView()) { pinch.d0 = pinchDist(); pinch.z0 = tp.zoom; look.drag = null; return; }
}, true);
canvas.addEventListener('pointermove', (e) => {
  if (!pinch.pts.has(e.pointerId)) return;
  pinch.pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (pinch.pts.size === 2 && tpView() && pinch.d0 > 0) { tp.zoom = clamp(pinch.z0 * pinch.d0 / Math.max(20, pinchDist()), 0.9, 4.5); look.drag = null; }
}, true);
const pinchEnd = (e) => { pinch.pts.delete(e.pointerId); if (pinch.pts.size < 2) pinch.d0 = 0; };
canvas.addEventListener('pointerup', pinchEnd, true);
canvas.addEventListener('pointercancel', pinchEnd, true);
canvas.addEventListener('pointerdown', (e) => {
  if (G.state === 'legendLanding') { skipLegend(); return; }
  if (pinch.pts.size > 1) return;
  if (G.panel !== null || !LOOK_FREE.has(G.state)) return;
  const now = performance.now();
  if (now - look.lastTap < 300 && !onYacht() && !tpView()) { recenterLook(); look.lastTap = 0; return; } // double tap: look back at the water
  look.lastTap = now;
  look.drag = { id: e.pointerId, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, t0: now };
  canvas.setPointerCapture(e.pointerId);
});
canvas.addEventListener('pointermove', (e) => {
  const d = look.drag;
  if (!d || d.id !== e.pointerId) return;
  const radPerPx = (camera.fov * Math.PI / 180) / window.innerHeight;
  look.tYaw = clamp(look.tYaw + (e.clientX - d.x) * radPerPx * 1.1, -2.5, 2.5);
  look.tPitch = clamp(look.tPitch + (e.clientY - d.y) * radPerPx * 1.1, -1.3, 0.85);
  d.x = e.clientX; d.y = e.clientY;
  if (Math.abs(look.tYaw) > 0.7) missionEv('look');
});
const endLook = (e) => { if (look.drag && look.drag.id === e.pointerId) look.drag = null; };
canvas.addEventListener('pointerup', (e) => {
  const d = look.drag;
  // a short tap without dragging: did it land on the bucket?
  if (d && d.id === e.pointerId && Math.hypot(e.clientX - d.x0, e.clientY - d.y0) < 10 && performance.now() - d.t0 < 450 && (tapBucket(e) || tapMove(e))) { look.lastTap = 0; }
  endLook(e);
});
canvas.addEventListener('pointercancel', endLook);
$('btnRecenter').addEventListener('click', () => { recenterLook(); Haptics.tick(); });

// touch tilt pad (when no motion sensors)
const tiltPad = $('tiltPad');
function tiltFromEvent(e) {
  const r = tiltPad.getBoundingClientRect();
  input.pointerSteer = clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1, 1);
}
tiltPad.addEventListener('pointerdown', (e) => { tiltPad.setPointerCapture(e.pointerId); input.pointerSteerActive = true; tiltFromEvent(e); });
tiltPad.addEventListener('pointermove', (e) => { if (input.pointerSteerActive) tiltFromEvent(e); });
const endTilt = () => { input.pointerSteerActive = false; };
tiltPad.addEventListener('pointerup', endTilt);
tiltPad.addEventListener('pointercancel', endTilt);



// ------------------------------------------------------------------ title
$('startBtn').addEventListener('click', async () => {
  sound.setScene(save.loc);
  sound.setHour(world.hour);
  sound.init();
  applySettings();
  await input.enableBrowserMotion();
  try {
    if (!window.FishingNative && document.documentElement.requestFullscreen && matchMedia('(pointer: coarse)').matches) {
      await document.documentElement.requestFullscreen();
      if (screen.orientation && screen.orientation.lock) await screen.orientation.lock('landscape').catch(() => {});
    }
  } catch (e) { /* ignore */ }
  $('title').classList.add('hide');
  startGPS();
  setTimeout(() => {
    input.calibrate();
    setState('ready');
    Haptics.buzz(40, 120);
  }, 300);
  // prepare the travel effect ahead of time (its shaders, the reverb) so the first trip starts at once
  setTimeout(() => { sim.warm(renderer); sound.warm(); }, 2500);
  updateMissionChip(); checkMission(); mkWatch();
  if (!Object.keys(save.missions).length && !save.missionIntro) {
    save.missionIntro = true; persist();
    setTimeout(() => toast('📜 처음이라면 왼쪽 위 미션을 해 보세요!\n순서는 자유 · 끝낼 때마다 코인과 경험치를 드려요', 3.6, 'tip'), 1400);
  }
});

// ----------------------------------------------------------------- panels
function openPanel(id) {
  closePanel();
  G.panel = id;
  $(id).classList.add('show');
  if (id === 'panelDex') { renderDex(); missionEv('dex'); }
  if (id === 'panelShop') renderShop();
  if (id === 'panelSettings') { closeResetAsk(); renderSettings(); }
  if (id === 'panelMap') renderMap();
  if (id === 'panelLegend') renderLegend();
  if (id === 'panelSpot') renderSpots();
  if (id === 'panelChar') renderChar();
  if (id === 'panelLab') renderLab();
  if (id === 'panelCook') renderCook();
  if (id === 'panelMission') renderMissions();
  if (id === 'panelMarket') renderMarket();
  if (id === 'panelGear') renderGearBox();
  if (id === 'panelAlbum') renderAlbum();
  if (id === 'panelBucket') { renderBucket(); missionEv('bucket'); if (!save.bucketOpened) { save.bucketOpened = true; persist(); updateBucketTagText(); } }
  sound.click(0.08, 1800);
}
function closePanel() {
  if (!G.panel) return;
  setTimeout(checkMission, 0);
  $(G.panel).classList.remove('show');
  if (G.panel === 'panelAlbum') closeViewer();
  const wasAqua = G.panel === 'panelAqua';
  G.panel = null;
  document.body.classList.remove('aquaOpen');
  if (wasAqua) { applyPixelRatio(); sound.setBgMuted(false); sound.setAqua(false); }
}
$('btnDex').addEventListener('click', () => openPanel('panelDex'));
$('btnShop').addEventListener('click', () => openPanel('panelShop'));
$('btnCook').addEventListener('click', () => openPanel('panelCook'));

// ================================================================ character (RPG)
function updateLvChip() {
  const ch = save.char;
  $('lvNum').textContent = ch.level;
  const need = xpToNext(ch.level);
  $('xpFill').style.width = (ch.level >= MAX_LEVEL ? 100 : Math.min(100, (ch.xp / need) * 100)) + '%';
  const pts = ch.points;
  $('lvChip').classList.toggle('hasPts', pts > 0);
  $('lvPts').textContent = pts > 0 ? `+${pts}` : '';
}
$('lvChip').addEventListener('click', () => openPanel('panelChar'));
function renderChar() { renderStats(''); }
function renderStats(tabs) {
  const ch = save.char;
  const need = xpToNext(ch.level);
  const pct = ch.level >= MAX_LEVEL ? 100 : Math.min(100, (ch.xp / need) * 100);
  const unlockNext = SPECIES.filter((sp) => levelReq(sp) > ch.level).sort((a, b) => levelReq(a) - levelReq(b));
  const nextLv = unlockNext.length ? levelReq(unlockNext[0]) : null;
  const soon = unlockNext.filter((sp) => levelReq(sp) === nextLv);
  let html = tabs + `<div class="chTop">
      <div class="chLv"><small>낚시꾼 레벨</small><b>Lv.${ch.level}</b></div>
      <div class="chXp"><div class="chXpBar"><i style="width:${pct}%"></i></div>
        <small>${ch.level >= MAX_LEVEL ? '최고 레벨!' : `경험치 ${ch.xp.toLocaleString()} / ${need.toLocaleString()} · 다음 레벨까지 ${(need - ch.xp).toLocaleString()}`}</small></div>
      <div class="chPts ${ch.points ? 'on' : ''}"><small>남은 스탯 포인트</small><b>${ch.points}</b></div>
    </div>
    <div class="chStats">`;
  for (const st of STATS) {
    const v = ST(st.id);
    html += `<div class="chStat"><div class="si1">${st.icon}</div>
      <div class="si2"><b>${st.name}</b> <span class="sv">${v}</span>${STX(st.id) ? `<span class="svx">👑 전설 +${STX(st.id)}</span>` : ''}<small>${st.desc}</small><small class="eff">지금: ${st.short(v)}</small></div>
      <button class="plus" data-st="${st.id}" ${ch.points > 0 && STB(st.id) < STAT_MAX ? '' : 'disabled'}>＋</button></div>`;
  }
  html += `</div>`;
  if (soon.length) html += `<div class="chNext">🔒 <b>Lv.${nextLv}</b>이 되면 새로 낚을 수 있어요: ${soon.map((sp) => save.log[sp.id] ? sp.name : '???').join(', ')} <small>(레벨 제한 어종 ${unlockNext.length}종 남음)</small></div>`;
  const spent = STATS.reduce((n, st) => n + STB(st.id), 0);
  html += `<div class="chFoot"><button id="chReset" class="mini" ${spent ? '' : 'disabled'}>스탯 초기화 (💰 3,000)</button>
    <span class="grow"></span><button id="chDevUp" class="devBtn">🛠 개발용: 레벨 +1</button><button id="chDevUp5" class="devBtn">🛠 +5</button></div>`;
  $('charBody').innerHTML = html;
  $('charBody').querySelectorAll('.plus').forEach((b) => b.onclick = () => {
    const id = b.dataset.st;
    if (save.char.points <= 0 || STB(id) >= STAT_MAX) return;
    save.char.points--; save.char.stats[id] = STB(id) + 1;
    persist(); sound.click(); Haptics.tick(); renderChar(); updateLvChip();
  });
  $('chReset').onclick = () => {
    if (save.coins < 3000) { toast('코인이 부족해요', 1.6, 'bad'); return; }
    save.coins -= 3000;
    save.char.points += spent;
    for (const st of STATS) save.char.stats[st.id] = 0;
    persist(); sound.coin(); renderChar(); updateHud(true);
    toast(`스탯 포인트 ${spent}점을 돌려받았어요`, 1.8, 'good');
  };
  const devUp = (n) => {
    let ups = 0;
    for (let i = 0; i < n; i++) ups += addXP(save.char, xpToNext(save.char.level) - save.char.xp);
    persist(); renderChar(); updateLvChip();
    if (ups) toast(`🛠 Lv.${save.char.level} (스탯 포인트 +${ups * 3})`, 1.6);
  };
  $('chDevUp').onclick = () => devUp(1);
  $('chDevUp5').onclick = () => devUp(5);
}
function showLevelUp(ups) {
  const ch = save.char;
  const fresh = SPECIES.filter((sp) => { const r = levelReq(sp); return r > ch.level - ups && r <= ch.level; });
  $('lvUpLevel').textContent = `Lv.${ch.level}`;
  $('lvUpSub').innerHTML = `스탯 포인트 <b>+${ups * 3}</b>${fresh.length ? `<br>새로 낚을 수 있는 어종 <b>${fresh.length}</b>종이 생겼어요!` : ''}`;
  $('lvUp').classList.add('show');
  sound.fanfare(4);
  Haptics.pattern([[60, 200], [50, 0], [60, 230], [50, 0], [220, 255]]);
  updateLvChip();
}
$('lvUpGo').addEventListener('click', () => { $('lvUp').classList.remove('show'); openPanel('panelChar'); });

$('lvUpOk').addEventListener('click', () => $('lvUp').classList.remove('show'));

// ================================================================ bait
function canSwapBait() { return ['ready', 'walk', 'title'].includes(G.state); }
function setBait(id) {
  if (save.bait === id) return;
  if (!canSwapBait()) { toast('찌를 거둔 뒤에 미끼를 바꿀 수 있어요', 1.8, 'warn'); return; }
  save.bait = id;
  persist(); sound.click(); Haptics.tick && Haptics.tick();
  const b = curBait();
  toast(`${b.icon} ${b.name}(으)로 바꿨어요 · ${b.good}`, 2);
  updateBaitBtn(); renderBaitDrawer();
  if (G.panel === 'panelShop') renderShop();
}
/** one bait is eaten every time a fish takes it */
function useBait() {
  const b = curBait();
  if (b.id === 'worm' || b.reusable) return;
  const had = save.baits[b.id] || 0;
  if (had > 0 && save.baitCost[b.id]) save.baitCost[b.id] *= (had - 1) / had;
  save.baits[b.id] = Math.max(0, had - 1);
  if (!save.baits[b.id]) { save.bait = 'worm'; G.baitOut = b; save.baitCost[b.id] = 0; }
  updateBaitBtn();
}
function updateBaitBtn() {
  const b = curBait();
  $('baitIcon').textContent = b.icon;
  $('baitName').textContent = b.name;
  const left = baitLeft(b);
  $('baitCount').textContent = left === Infinity ? '' : left;
}
function renderBaitDrawer() {
  const d = $('baitList');
  d.innerHTML = '';
  for (const b of BAITS) {
    if (!baitOwned(b)) continue;
    const left = baitLeft(b);
    const el = document.createElement('button');
    el.className = 'baitItem' + (save.bait === b.id ? ' on' : '');
    el.innerHTML = `<span class="bi">${b.icon}</span><span class="bn"><b>${b.name}</b><small>${left === Infinity ? (b.reusable ? '영구' : '무제한') : left + '개'} · ${b.good}</small></span>`;
    el.onclick = () => { setBait(b.id); $('baitDrawer').classList.remove('show'); };
    d.appendChild(el);
  }
  const more = document.createElement('button');
  more.className = 'baitItem shopLink';
  more.innerHTML = '<span class="bi">🛒</span><span class="bn"><b>상점에서 미끼 사기</b><small>떡밥·옥수수·크릴·플라이·생미끼·루어…</small></span>';
  const mk = document.createElement('button');
  mk.className = 'baitItem shopLink';
  mk.innerHTML = `<span class="bi">📈</span><span class="bn"><b>오늘의 미끼 시세</b><small>${mkSummaryText()}</small></span>`;
  mk.onclick = () => { $('baitDrawer').classList.remove('show'); openPanel('panelMarket'); };
  d.appendChild(mk);
  more.onclick = () => { $('baitDrawer').classList.remove('show'); openPanel('panelShop'); setTimeout(() => $('shopBaitHead')?.scrollIntoView({ block: 'start' }), 50); };
  d.appendChild(more);
}
$('baitBtn').addEventListener('click', (e) => {
  e.stopPropagation();
  const dr = $('baitDrawer');
  if (dr.classList.contains('show')) { dr.classList.remove('show'); return; }
  if (!canSwapBait()) { toast('찌를 거둔 뒤에 미끼를 바꿀 수 있어요', 1.8, 'warn'); return; }
  $('invDrawer').classList.remove('show');
  renderBaitDrawer();
  dr.classList.add('show');
  sound.click();
});
document.addEventListener('pointerdown', (e) => { const dr = $('baitDrawer'); if (dr.classList.contains('show') && !dr.contains(e.target) && e.target.id !== 'baitBtn' && !$('baitBtn').contains(e.target)) dr.classList.remove('show'); });
updateBaitBtn();

// ================================================================ inventory (owned rods + baits, quick swap)
const TIER_NAME = ['입문', '중급', '상급', '최상급'];
function equipRod(id) {
  if (save.rod === id || !save.owned.includes(id)) return;
  if (!canSwapBait()) { toast('찌를 거둔 뒤에 낚싯대를 바꿀 수 있어요', 1.8, 'warn'); return; }
  save.rod = id;
  applySettings(); persist(); updateHud(true); updateInvBtn();
  sound.click(); Haptics.tick && Haptics.tick();
  const r = RODS[id];
  toast(`🎣 ${r.name} 장착`, 2);
  if ($('invDrawer').classList.contains('show')) renderInventory();
  if (G.panel === 'panelShop') renderShop();
}
// ---------------------------------------------------------------- clothes (v8.9)
function wearOutfit(id) {
  if (save.outfit === id || !save.outfits.includes(id)) return;
  const o = outfitById(id);
  save.outfit = id;
  persist();
  dress(avatar, o);
  sound.click(); Haptics.tick();
  const tour = G.state === 'walk' || G.state === 'seat';
  toast(`${o.icon} ${o.name}(으)로 갈아입었어요${tour ? '' : ' · 🚶 둘러보기로 확인'}`, 2.4, 'good');
  if ($('invDrawer').classList.contains('show')) renderInventory();
  if (G.panel === 'panelShop') renderShop();
}
function shopOutfitSection(list) {
  const h = document.createElement('h3');
  h.className = 'shopHead'; h.id = 'shopOutfitHead';
  h.innerHTML = `👕 옷 (${OUTFITS.length}벌) <small style="font-weight:400;opacity:.7;font-size:12px">· 산 옷은 🎒 인벤토리에서 갈아입어요</small>`;
  list.appendChild(h);
  for (const o of OUTFITS) {
    const owned = save.outfits.includes(o.id), on = save.outfit === o.id;
    const lvOk = save.char.level >= (o.lv || 1);
    const el = document.createElement('div');
    el.className = 'shopItem decorItem outfitItem' + (on ? ' equipped' : '');
    el.innerHTML = `<div class="outfitSw" style="${outfitSwatch(o)}"><span>${o.icon}</span></div>
      <div class="si"><b>${o.name}</b>${o.lv ? ` <small class="tag ${lvOk ? '' : 'lvLock'}">${lvOk ? '' : '🔒 '}Lv.${o.lv}</small>` : ''}<br><small>${o.desc}</small></div>`;
    const btn = document.createElement('button');
    if (on) { btn.textContent = '입는 중'; btn.disabled = true; }
    else if (owned) { btn.textContent = '갈아입기'; btn.onclick = () => wearOutfit(o.id); }
    else {
      btn.textContent = lvOk ? `💰 ${o.price.toLocaleString()}` : `🔒 Lv.${o.lv} 필요`;
      btn.disabled = !lvOk || save.coins < o.price;
      btn.onclick = () => {
        if (save.coins < o.price || !lvOk) return;
        save.coins -= o.price; save.outfits.push(o.id);
        updateHud(true); sound.coin(); Haptics.catch();
        wearOutfit(o.id);
        renderShop();
      };
    }
    el.appendChild(btn);
    list.appendChild(el);
  }
}
function updateInvBtn() {
  const r = RODS[save.rod];
  $('invRodSw').style.background = r.color;
  $('invRodSw').style.boxShadow = r.glow ? `0 0 8px ${r.glow}` : '';
  $('invCount').textContent = save.owned.length > 1 ? save.owned.length : '';
  $('dishBadge').textContent = save.dishes.length || '';
}
function renderInventory() {
  const d = $('invList');
  d.innerHTML = '';
  const hd = (t) => { const h = document.createElement('div'); h.className = 'invSec'; h.textContent = t; d.appendChild(h); };
  const rods = RODS.filter((r) => save.owned.includes(r.id)).sort((a, b) => (b.tier - a.tier) || (b.power - a.power));
  hd(`🎣 낚싯대 ${rods.length}/${RODS.length}`);
  for (const r of rods) {
    const el = document.createElement('button');
    el.className = 'baitItem invRod' + (save.rod === r.id ? ' on' : '');
    el.innerHTML = `<span class="invSw" style="background:${r.color};${r.glow ? `box-shadow:0 0 8px ${r.glow}` : ''}"></span>
      <span class="bn"><b>${r.name} <em class="tierTag t${r.tier}">${TIER_NAME[r.tier]}</em></b>
      <small>힘 ${r.power.toFixed(1)} · 릴 ${r.reel.toFixed(1)} · 내구 ${r.tolerance.toFixed(2)}</small></span>
      <span class="eqMark">${save.rod === r.id ? '장착 중' : '장착'}</span>`;
    el.onclick = () => equipRod(r.id);
    const sp = rodSellPrice(r);
    d.appendChild(invLine(el, [sellButton(r.id === 0 ? '기본 장비' : save.rod === r.id ? '장착 중' : `판매<small>+${sp.toLocaleString()}</small>`, r.id === 0 || save.rod === r.id, true, () => {
      save.owned = save.owned.filter((x) => x !== r.id); sellDone(sp, `🎣 ${r.name}`);
    })]));
  }
  const outs = OUTFITS.filter((o) => save.outfits.includes(o.id));
  hd(`👕 옷 ${outs.length}/${OUTFITS.length}`);
  for (const o of outs) {
    const el = document.createElement('button');
    el.className = 'baitItem invOutfit' + (save.outfit === o.id ? ' on' : '');
    el.innerHTML = `<span class="outfitSw" style="${outfitSwatch(o)}"><span>${o.icon}</span></span>
      <span class="bn"><b>${o.name}</b><small>${o.desc.split(' · ')[0]}</small></span>
      <span class="eqMark">${save.outfit === o.id ? '입는 중' : '입기'}</span>`;
    el.onclick = () => wearOutfit(o.id);
    const sp = Math.floor(o.price * 0.4);
    d.appendChild(invLine(el, [sellButton(o.id === 'basic' ? '기본 옷' : save.outfit === o.id ? '입는 중' : `판매<small>+${sp.toLocaleString()}</small>`, o.id === 'basic' || save.outfit === o.id, true, () => {
      save.outfits = save.outfits.filter((x) => x !== o.id); sellDone(sp, `👕 ${o.name}`);
    })]));
  }
  {
    const al = document.createElement('button');
    al.className = 'baitItem labLink albumLink';
    al.innerHTML = `<span class="bi">🖼️</span><span class="bn"><b>사진 앨범</b><small>찍은 사진 ${save.photos || 0}장 · 눌러서 보기</small></span>`;
    al.onclick = () => openAlbum();
    d.appendChild(al);
  }
  hd('🪱 미끼');
  {
    const mk = document.createElement('button');
    mk.className = 'baitItem labLink mkLink';
    mk.innerHTML = `<span class="bi">📈</span><span class="bn"><b>미끼 시세 — 싸게 사서 비싸게 팔기</b><small>${mkSummaryText()}</small></span>`;
    mk.onclick = () => { $('invDrawer').classList.remove('show'); openPanel('panelMarket'); };
    d.appendChild(mk);
  }
  for (const b of BAITS) {
    if (!baitOwned(b)) continue;
    const left = baitLeft(b);
    const el = document.createElement('button');
    el.className = 'baitItem' + (save.bait === b.id ? ' on' : '');
    el.innerHTML = `<span class="bi">${b.icon}</span><span class="bn"><b>${b.name}</b><small>${left === Infinity ? (b.reusable ? '영구' : '무제한') : left + '개'} · ${b.good}</small></span>`;
    el.onclick = () => { setBait(b.id); renderInventory(); };
    if (b.id === 'worm') { d.appendChild(el); continue; }
    const n = save.baits[b.id] || 0;
    const v = sellValue(b, mkTick(), n);
    d.appendChild(invLine(el, [sellButton(`${b.reusable ? (n > 1 ? `${n}개 판매` : '판매') : `${n}개 판매`}<small>+${v.toLocaleString()} · 시세</small>`, false, true, () => {
      const got = mkSellPieces(b, n);
      updateBaitBtn(); sellDone(got, `${b.icon} ${b.name}${b.reusable ? '' : ` ${n}개`}`);
    })]));
  }
  // fish kept in the tanks: sell one by one, or a whole tank at once
  const total = tankTotal();
  hd(`🐠 어항 물고기 ${total}마리`);
  if (!total) {
    const e = document.createElement('div');
    e.className = 'invEmpty';
    e.textContent = '어항이 비어 있어요. 잡은 물고기를 어항에 넣으면 여기서 팔 수 있어요.';
    d.appendChild(e);
  }
  save.tanks.forEach((tank, ti) => {
    if (!tank.length) return;
    const sum = tank.reduce((a, rec) => a + appraise(rec, SPECIES.find((x) => x.id === rec.id)).value, 0);
    const th = document.createElement('div');
    th.className = 'invTankHead';
    th.innerHTML = `<span>어항 ${ti + 1} <small>${tank.length}/${TANK_CAP}</small></span>`;
    th.appendChild(sellButton(`모두 판매 +${sum.toLocaleString()}`, false, true, () => {
      const n = tank.length;
      save.tanks[ti] = [];
      setTimeout(warmAquarium, 1500);
      sellDone(sum, `🐠 어항 ${ti + 1}의 물고기 ${n}마리`);
    }));
    d.appendChild(th);
    // most valuable first
    const rows = tank.map((rec, i) => { const sp = SPECIES.find((x) => x.id === rec.id); return { rec, i, sp, v: appraise(rec, sp).value }; }).sort((a, b) => b.v - a.v);
    for (const { rec, sp, v } of rows) {
      const r = RARITY[sp.rarity];
      const el = document.createElement('button');
      el.className = 'baitItem invFish' + (sp.special ? ' special' : '');
      el.innerHTML = `<span class="fishPic"><img src="${thumbs[sp.id] || thumbOf(sp)}" alt=""></span><span class="bn"><b style="color:${r.color}">${sp.name}${rec.ancient ? ' ⚜' : ''}</b><small>${rec.len.toFixed(1)}cm · ${fmtWeight(fishWeightG(sp, rec.len))} · ${sp.special ? '합성 특이종' : r.name}</small></span>`;
      el.onclick = () => { const k = save.tanks[ti].indexOf(rec); if (k >= 0) { save.tankIdx = ti; showTankFish(k); } };
      // rare fish ask for a second tap
      d.appendChild(invLine(el, [sellButton(`판매<small>+${v.toLocaleString()}</small>`, false, sp.rarity >= 4 || rec.ancient || !!sp.special, () => {
        const k = save.tanks[ti].indexOf(rec);
        if (k < 0) return;
        save.tanks[ti].splice(k, 1);
        setTimeout(warmAquarium, 1500);
        sellDone(v, `🐠 ${sp.name} ${rec.len.toFixed(0)}cm`);
        missionEv('sell');
      })]));
    }
  });
  hd('🌀 재료');
  for (const m of MATERIALS) {
    const have = save.mats[m.id] || 0;
    if (!have) continue;
    const el = document.createElement('div');
    el.className = 'baitItem matItem';
    el.innerHTML = `<span class="bi">${m.icon}</span><span class="bn"><b style="color:${m.color}">${m.name} ×${have}</b><small>${m.desc}</small></span>`;
    const col = document.createElement('div');
    col.className = 'sellCol';
    col.append(sellButton(`1개<small>+${m.price}</small>`, false, false, () => { save.mats[m.id]--; sellDone(m.price, `${m.icon} ${m.name}`); }));
    if (have > 1) col.append(sellButton(`모두<small>+${(m.price * have).toLocaleString()}</small>`, false, true, () => { save.mats[m.id] = 0; sellDone(m.price * have, `${m.icon} ${m.name} ${have}개`); }));
    d.appendChild(invLine(el, [col]));
  }
  if (FW_KITS.some((k) => save.fw[k.id] > 0)) {
    hd('🎆 불꽃놀이');
    for (const k of FW_KITS) {
      const n = save.fw[k.id] || 0;
      if (!n) continue;
      const el = document.createElement('div');
      el.className = 'baitItem fwItem';
      el.innerHTML = `<span class="bi">${k.icon}</span><span class="bn"><b>${k.name} ×${n}${k.id === 'one' ? '발' : '개'}</b><small>${fwNight() ? '지금 밤이에요 — 쏘아 올릴 수 있어요!' : '밤(저녁 8시~새벽 5시)에 쏠 수 있어요'}</small></span>`;
      const b = sellButton(fwNight() ? '🎆 쏘기' : '🌙 밤에만', !fwNight() || !['ready', 'walk'].includes(G.state), false, () => {
        $('invDrawer').classList.remove('show'); fireFireworks(k.id);
      });
      d.appendChild(invLine(el, [b]));
    }
  }
  if (save.dishes.length) {
    hd(`🍽️ 요리 ${save.dishes.length}`);
    for (const x of [...save.dishes].reverse()) d.appendChild(dishRow(x, { inv: true }));
  }
  {
    const ck = document.createElement('button');
    ck.className = 'baitItem labLink cookLink';
    ck.innerHTML = `<span class="bi">🍳</span><span class="bn"><b>요리 — 물고기로 요리하기</b><small>도구 ${save.cookTools.length}/${COOK_TOOLS.length} · ${COOK_INGS.map((i) => `${i.icon}${save.cookIng[i.id] || 0}`).join(' ')} · 먹으면 경험치 대폭 상승</small></span>`;
    ck.onclick = () => { $('invDrawer').classList.remove('show'); openPanel('panelCook'); };
    d.appendChild(ck);
  }
  d.appendChild(recipeBox(true));
  const lab = document.createElement('button');
  lab.className = 'baitItem labLink';
  const can = RECIPES.filter((r) => save.recipes.includes(r.id) && craftable(r)).length;
  lab.innerHTML = `<span class="bi">🧪</span><span class="bn"><b>합성 — 특이종 만들기${can ? ` <em class="labCan">${can}개 가능!</em>` : ''}</b><small>레시피 ${save.recipes.length}/${RECIPES.length} · 잡은 물고기 + 재료로 인어 같은 특이종을 만들어요</small></span>`;
  lab.onclick = () => { $('invDrawer').classList.remove('show'); openPanel('panelLab'); };
  d.appendChild(lab);
  const more = document.createElement('button');
  more.className = 'baitItem shopLink';
  const next = RODS.filter((r) => !save.owned.includes(r.id)).sort((a, b) => a.lv - b.lv)[0];
  more.innerHTML = `<span class="bi">🛒</span><span class="bn"><b>상점에서 더 보기</b><small>${next ? `다음 낚싯대: ${next.name} (Lv.${next.lv} · 💰${next.price.toLocaleString()})` : '모든 낚싯대를 모았어요!'}</small></span>`;
  more.onclick = () => { $('invDrawer').classList.remove('show'); openPanel('panelShop'); setTimeout(() => $('shopRodHead')?.scrollIntoView({ block: 'start' }), 50); };
  d.appendChild(more);
}
// ---- selling items from the inventory (rods, baits, materials); big sales ask for a second tap
const rodSellPrice = (r) => Math.floor(r.price * 0.5);
function invLine(item, extras) {
  const row = document.createElement('div');
  row.className = 'invLine';
  row.append(item, ...extras);
  return row;
}
function sellButton(html, disabled, confirm, act) {
  const b = document.createElement('button');
  b.className = 'sellBtn';
  b.innerHTML = html;
  b.disabled = disabled;
  b.onclick = (e) => {
    e.stopPropagation();
    if (confirm && !b.classList.contains('confirm')) {
      b.classList.add('confirm');
      b.innerHTML = '정말<small>판매할까요?</small>';
      setTimeout(() => { if (b.isConnected && b.classList.contains('confirm')) { b.classList.remove('confirm'); b.innerHTML = html; } }, 4000);
      return;
    }
    act();
  };
  return b;
}
function sellDone(coins, what) {
  save.coins += coins;
  persist();
  sound.coin();
  Haptics.tick && Haptics.tick();
  toast(`${what} 판매 · 💰 +${coins.toLocaleString()}`, 1.8, 'good');
  updateHud(true); updateInvBtn();
  renderInventory();
  if (G.panel === 'panelAqua') refreshAqua();
}
function toggleInventory() {
  const dr = $('invDrawer');
  if (dr.classList.contains('show')) { dr.classList.remove('show'); return; }
  if (!canSwapBait()) { toast('찌를 거둔 뒤에 장비를 바꿀 수 있어요', 1.8, 'warn'); return; }
  $('baitDrawer').classList.remove('show');
  renderInventory();
  dr.classList.add('show');
  sound.click();
}
$('invBtn').addEventListener('click', (e) => { e.stopPropagation(); toggleInventory(); });
$('rodChip').addEventListener('click', (e) => { e.stopPropagation(); toggleInventory(); });
window.addEventListener('keydown', (e) => { if ((e.key === 'i' || e.key === 'I') && canSwapBait() && !G.panel) toggleInventory(); });
document.addEventListener('pointerdown', (e) => { const dr = $('invDrawer'); if (dr.classList.contains('show') && !dr.contains(e.target) && !$('invBtn').contains(e.target) && !$('rodChip').contains(e.target)) dr.classList.remove('show'); });
updateInvBtn();

// ============================================ materials & the hidden vortex pond
let matObj = null, closingPortal = false;
function makeMatModel(m) {
  const g = new THREE.Group();
  const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.08, 1), new THREE.MeshStandardMaterial({ color: m.color, emissive: m.color, emissiveIntensity: 1.1, roughness: 0.2, metalness: 0.3, flatShading: true }));
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: softCircleTexture(), color: m.color, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  glow.scale.setScalar(0.55);
  g.add(core, glow);
  return g;
}
function dropMatObj() {
  if (!matObj) return;
  scene.remove(matObj);
  matObj.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); });
  matObj = null;
}
function startSnag() {
  G.forceSnag = false;
  G.mat = pickMaterial(save.loc);
  // sometimes it is a recipe scroll the angler has not found yet
  const unknown = RECIPES.filter((r) => !save.recipes.includes(r.id));
  if (unknown.length && (G.forceRecipe || Math.random() < RECIPE_CHANCE)) G.mat = { ...unknown[Math.floor(Math.random() * unknown.length)], isRecipe: true };
  G.forceRecipe = false;
  G.bobberDip = 0;
  setState('snag');
  Haptics.pattern([[400, 90], [80, 0], [300, 70]]);
  sound.plop(0.4);
  fx.ripple(G.bobberPos, 0.8, 1.6);
}
function startHaul() {
  G.retrieveStart.copy(G.bobberPos);
  dropMatObj();
  matObj = makeMatModel(G.mat);
  scene.add(matObj);
  fx.splash(G.bobberPos, 0.6, 40);
  sound.splash(0.5);
  Haptics.hookSet();
  setState('haul');
}
/** recipe progress: needed materials with counts, and the open / re-enter button */
function recipeBox(inInv) {
  const box = document.createElement('div');
  box.className = 'recipe';
  const ready = recipeReady(save.mats);
  const open = portalLeft() > 0;
  box.innerHTML = `<div class="rcTitle">🌀 차원의 소용돌이 <small>${open ? `열려 있음 · ${fmtLeft(portalLeft())} 남음` : `재료를 모으면 히든 낚시터가 ${PORTAL_SECONDS / 60}분 동안 열려요`}</small></div>
    <div class="rcRow">${Object.entries(PORTAL_RECIPE).map(([id, n]) => {
      const m = matById(id), have = save.mats[id] || 0;
      return `<span class="rcMat ${have >= n ? 'ok' : ''}" title="${m.desc}" style="--mc:${m.color}"><i>${m.icon}</i><b>${m.name}</b><em>${Math.min(have, 99)}/${n}</em></span>`;
    }).join('')}</div>
    <div class="rcHint">${MATERIALS.map((m) => `${m.icon} ${m.locs.length >= 4 ? '모든 곳' : m.locs.map((l) => locationById(l).name).join('·')}`).join(' · ')} — 찌가 <b>스르르 잠기면</b> 재료가 걸린 거예요</div>`;
  const row = document.createElement('div');
  row.className = 'rcBtns';
  const b = document.createElement('button');
  b.className = 'rcGo';
  if (open && !inHidden()) { b.textContent = `🌀 다시 들어가기 (${fmtLeft(portalLeft())})`; b.onclick = () => { $('invDrawer').classList.remove('show'); enterPortal(); }; }
  else if (open) { b.textContent = '🌀 지금 여기 있어요'; b.disabled = true; }
  else { b.textContent = ready ? '🌀 소용돌이 열기!' : '🔒 재료 부족'; b.disabled = !ready; b.onclick = () => { $('invDrawer').classList.remove('show'); hideMatCard(); openPortal(); }; }
  if (ready && !open) b.classList.add('ready');
  row.appendChild(b);
  if (inInv) {
    const dev = document.createElement('button');
    dev.className = 'devBtn';
    dev.textContent = '🛠 개발용: 재료 채우기';
    dev.onclick = () => { for (const [id, n] of Object.entries(PORTAL_RECIPE)) save.mats[id] = Math.max(save.mats[id] || 0, n); persist(); renderInventory(); };
    row.appendChild(dev);
    const devR = document.createElement('button');
    devR.className = 'devBtn';
    devR.textContent = `🛠 개발용: 레시피 모두 받기 (${save.recipes.length}/${RECIPES.length})`;
    devR.onclick = () => { devGiveRecipes(); renderInventory(); };
    row.appendChild(devR);
  }
  box.appendChild(row);
  return box;
}
const fmtLeft = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
function showMatCard() {
  const m = G.mat;
  if (m.isRecipe) { showRecipeCard(m); return; }
  save.mats[m.id] = (save.mats[m.id] || 0) + 1;
  persist();
  missionEv('mat');
  const el = $('matCard');
  el.innerHTML = `<div class="mcTop">✨ 재료 획득!</div><div class="mcIcon" style="--mc:${m.color}">${m.icon}</div>
    <div class="mcName" style="color:${m.color}">${m.name}</div><div class="mcDesc">${m.desc}</div><div class="mcHave">보유 ${save.mats[m.id]}개</div>`;
  el.appendChild(recipeBox(false));
  const ok = document.createElement('button');
  ok.className = 'mcOk';
  ok.textContent = '확인';
  ok.onclick = () => hideMatCard();
  el.appendChild(ok);
  el.classList.add('show');
  sound.coin();
  Haptics.pattern([[60, 150], [60, 0], [120, 200]]);
  if (recipeReady(save.mats) && !portalLeft()) setTimeout(() => toast('🌀 재료가 모두 모였어요! 소용돌이를 열 수 있어요', 2.6, 'good'), 400);
}
function hideMatCard() {
  if (!$('matCard').classList.contains('show')) return;
  $('matCard').classList.remove('show');
  dropMatObj();
  if (G.state === 'matShow') setState('ready');
}
function openPortal() {
  if (!recipeReady(save.mats)) { toast('재료가 부족해요', 1.6, 'warn'); return; }
  if (!['ready', 'walk', 'title'].includes(G.state)) { toast('찌를 거둔 뒤에 열 수 있어요', 1.8, 'warn'); return; }
  for (const [id, n] of Object.entries(PORTAL_RECIPE)) save.mats[id] -= n;
  save.hidden = { until: Date.now() + PORTAL_SECONDS * 1000, from: save.loc, caught: 0 };
  save.hiddenVisits = (save.hiddenVisits || 0) + 1;
  persist();
  sound.legendTitle();
  Haptics.pattern([[80, 120], [40, 0], [120, 180], [40, 0], [300, 255]]);
  travel('hidden', '🌀 차원의 소용돌이가 열린다…', true);
}
function enterPortal() {
  if (!(portalLeft() > 0)) return;
  travel('hidden', '🌀 소용돌이 속으로…', true);
}
function updatePortal() {
  const chip = $('portalChip');
  if (!save.hidden) { chip.className = ''; return; }
  const left = portalLeft();
  if (left <= 0) {
    if (!inHidden()) { save.hidden = null; persist(); chip.className = ''; toast('🌀 차원의 소용돌이가 닫혔어요', 2.4); return; }
    if (['ready', 'walk', 'waiting', 'title'].includes(G.state) && !G.panel && !closingPortal) closePortalNow();
    else chip.innerHTML = '⏳ 소용돌이가 닫히는 중… <b>마지막 한 마리!</b>';
    chip.className = 'show warn';
    return;
  }
  chip.className = 'show' + (left < 30 ? ' warn' : '') + (inHidden() ? '' : ' away');
  chip.innerHTML = inHidden() ? `🌀 <b>${fmtLeft(left)}</b> · ${save.hidden.caught || 0}마리` : `🌀 소용돌이 <b>${fmtLeft(left)}</b> · 다시 들어가기`;
}
function closePortalNow() {
  closingPortal = true;
  const from = save.hidden.from || 'lake', n = save.hidden.caught || 0;
  save.hidden = null;
  dropMatObj();
  travel(from, '🌀 소용돌이가 닫힌다…', true, `🌀 소용돌이가 닫혔어요 · 이번에 ${n}마리를 낚았어요!`);
  setTimeout(() => { closingPortal = false; }, 2400);
}
$('portalChip').addEventListener('click', () => { if (!inHidden() && portalLeft() > 0) enterPortal(); });
function hiddenMapItem() {
  const H = HIDDEN_LOC;
  const el = document.createElement('div');
  const open = portalLeft() > 0;
  const known = save.hiddenVisits > 0;
  const sps = SPECIES.filter((s) => s.locs.includes('hidden'));
  el.className = 'mapItem hiddenItem' + (inHidden() ? ' here' : '') + (open ? '' : ' locked');
  el.style.background = H.card;
  el.innerHTML = `<div class="mi">${known ? H.icon : '❔'}</div>
    <div class="mt"><b>${known ? H.name : '??? 히든 낚시터'}</b>${inHidden() ? ' <span class="tag">현재 위치</span>' : open ? ` <span class="tag">열림 · ${fmtLeft(portalLeft())}</span>` : ''}<br>
    <small>${known ? H.desc : '지도에 없는 낚시터. 물속에서 건진 신비한 재료를 모으면 길이 열린다는 소문이 있다…'}</small>
    <div class="mf">🐟 전용 어종 ${sps.filter((s) => save.log[s.id]).length} / ${sps.length} · 모든 장소의 물고기 · ⚡ 던지자마자 입질</div></div>`;
  el.querySelector('.mt').appendChild(recipeBox(false));
  el.querySelector('.rcBtns').remove();
  const btn = document.createElement('button');
  if (inHidden()) { btn.textContent = '낚시 중'; btn.disabled = true; }
  else if (open) { btn.textContent = '🌀 들어가기'; btn.onclick = enterPortal; }
  else { btn.textContent = recipeReady(save.mats) ? '🌀 열기' : '🔒'; btn.disabled = !recipeReady(save.mats); btn.onclick = openPortal; }
  el.appendChild(btn);
  return el;
}

// ============================================================ synthesis lab
/** the smallest fish of a species kept in any tank: [tank, index] */
function findTankFish(id) {
  let best = null;
  save.tanks.forEach((t, ti) => t.forEach((r, i) => { if (r.id === id && (!best || r.len < save.tanks[best[0]][best[1]].len)) best = [ti, i]; }));
  return best;
}
const spName = (id) => (SPECIES.find((s) => s.id === id) || {}).name || id;
function craftable(r) {
  return r.fish.every((id) => findTankFish(id)) && Object.entries(r.mats).every(([id, n]) => (save.mats[id] || 0) >= n);
}
function labReqHTML(r) {
  const fish = r.fish.map((id) => { const ok = !!findTankFish(id); const known = !!save.log[id]; return `<span class="rcMat ${ok ? 'ok' : ''}" style="--mc:#6fd0ff"><i>🐟</i><b>${spName(id)}</b><em>${ok ? '✓' : known ? '어항에 없음' : '미발견'}</em></span>`; }).join('');
  const mats = Object.entries(r.mats).map(([id, n]) => { const m = matById(id), have = save.mats[id] || 0; return `<span class="rcMat ${have >= n ? 'ok' : ''}" style="--mc:${m.color}"><i>${m.icon}</i><b>${m.name}</b><em>${Math.min(have, 99)}/${n}</em></span>`; }).join('');
  return `<div class="rcRow">${fish}</div><div class="rcRow">${mats}</div>`;
}
function showRecipeCard(r) {
  if (!save.recipes.includes(r.id)) save.recipes.push(r.id);
  persist();
  const sp = SPECIES.find((s) => s.id === r.result);
  const el = $('matCard');
  el.innerHTML = `<div class="mcTop">📜 레시피 습득!</div><div class="mcIcon" style="--mc:${r.color}">📜</div>
    <div class="mcName" style="color:${r.color}">${r.name}</div><div class="mcDesc">${r.desc}</div>
    <div class="recipe"><div class="rcTitle">🧪 ${sp.name} 만들기 <small>어항에 있는 물고기 3종 + 재료 (합성하면 사라져요)</small></div>${labReqHTML(r)}</div>`;
  const row = document.createElement('div');
  row.className = 'mcRow';
  const go = document.createElement('button');
  go.className = 'mcOk mcLab';
  go.textContent = '🧪 합성 보러 가기';
  go.onclick = () => { hideMatCard(); openPanel('panelLab'); };
  const ok = document.createElement('button');
  ok.className = 'mcOk';
  ok.textContent = '확인';
  ok.onclick = () => hideMatCard();
  row.append(go, ok);
  el.appendChild(row);
  el.classList.add('show');
  sound.legendTitle();
  Haptics.pattern([[60, 150], [60, 0], [60, 200], [60, 0], [200, 255]]);
}

// ============================================================ cooking
// Fish from the tanks (or a fresh catch) become dishes: eat them for a lot of XP, or sell them.
const DISH_MAX = 40;
const spOf = (id) => SPECIES.find((x) => x.id === id);
const toolOf = (m) => COOK_TOOLS.find((t) => t.id === METHODS[m].tool);
const ingOf = (m) => COOK_INGS.find((i) => i.id === METHODS[m].ing);
/** why a method can't be used now ('' = it can) */
function cookBlock(m) {
  if (!save.cookTools.includes(METHODS[m].tool)) { const t = toolOf(m); return `${t.icon} ${t.name} 필요`; }
  if (!(save.cookIng[METHODS[m].ing] > 0)) { const i = ingOf(m); return `${i.icon} ${i.name} 없음`; }
  if (save.dishes.length >= DISH_MAX) return '요리가 너무 많아요';
  return '';
}
const cookGameOn = () => { const el = document.getElementById('cookGame'); return !!el && el.classList.contains('show'); };
const dishName = (d) => gradePrefix(d.q, d.m) + METHODS[d.m].dish(spOf(d.id).name);
/** stars for a dish's cooking grade ('' for dishes made before the minigame) */
const dishStars = (d) => d.q ? `<span class="dishQ" style="color:${gradeById(d.q).color}">${gradeById(d.q).stars}</span>` : '';
// red-fleshed fish show a salmon-pink fillet in the 회 minigame, the rest a white one
const RED_FLESH = ['salmon', 'tuna', 'trout', 'masu', 'char', 'char_dolly', 'lake_trout', 'brown_trout', 'yellowtail', 'spanish_mackerel', 'mackerel', 'horse_mackerel', 'sturgeon'];
/** the finished dish: its XP and price scale with how well the minigame went (score 0..1) */
function cookFish(rec, sp, m, score = 0.6) {
  save.cookIng[METHODS[m].ing]--;
  const q = gradeOf(score);
  save.cookGrades = save.cookGrades || {};
  save.cookGrades[q.id] = (save.cookGrades[q.id] || 0) + 1;
  // a failed dish is ruined: burnt to charcoal, bland, or hacked apart; it can't be eaten or sold
  // (the fish and the ingredient are used up)
  if (q.id === 'D') { save.ruinedN = (save.ruinedN || 0) + 1; return null; }
  const d = { id: sp.id, len: rec.len, m, t: Date.now(), anc: !!rec.ancient, q: q.id,
    xp: Math.round(dishXP(catchXP(sp, rec, false), m) * q.xp), v: Math.round(dishValue(appraise(rec, sp).value, m) * q.val) };
  // a legend dish is a feast: about one whole level of XP (80% of this level's need x the grade:
  // S ~1.3 levels, B ~0.8), never less than a normal dish of the fish (and still big at Lv.60)
  if (LEGEND_STAT[sp.id]) d.xp = Math.max(d.xp, Math.round(xpToNext(Math.min(save.char.level, MAX_LEVEL - 1)) * 0.8 * q.xp));
  save.dishes.push(d);
  save.cookedN = (save.cookedN || 0) + 1;
  return d;
}
// eating a dish: the plate pops in with rays, steam and sparkles, the XP counts up and flies to the level chip
const EAT_MS = 3000;
function dishArt(d) {
  const sp = spOf(d.id), img = thumbs[sp.id] || thumbOf(sp);
  if (d.m === 'raw') {
    const slices = Array.from({ length: 9 }, (_, i) => `<i class="sl" style="--a:${-64 + i * 16}deg;--d:${i * 0.04}s"></i>`).join('');
    return `<div class="efPlate raw">${slices}<i class="wasabi"></i><i class="leaf"></i></div>`;
  }
  if (d.m === 'stew') {
    const bub = Array.from({ length: 7 }, (_, i) => `<i class="bb" style="--x:${12 + Math.random() * 76}%;--y:${22 + Math.random() * 56}%;--d:${(Math.random() * 1.2).toFixed(2)}s"></i>`).join('');
    return `<div class="efPlate stew"><div class="broth"><img src="${img}" alt="">${bub}<i class="scal a"></i><i class="scal b"></i><i class="chili"></i></div></div>`;
  }
  return `<div class="efPlate grill"><img src="${img}" alt=""><i class="marks" style="--fish:url('${img}')"></i><i class="lemon"></i></div>`;
}
function eatFx(d) {
  const el = $('eatFx'), M = METHODS[d.m];
  clearTimeout(eatFx.t); cancelAnimationFrame(eatFx.raf);
  const sparks = Array.from({ length: 26 }, () => {
    const a = Math.random() * Math.PI * 2, r = 110 + Math.random() * 190;
    const ch = ['✨', '⭐', '💫', '✦', '•', '•'][Math.floor(Math.random() * 6)];
    return `<i class="sp" style="--x:${(Math.cos(a) * r).toFixed(0)}px;--y:${(Math.sin(a) * r * 0.75).toFixed(0)}px;--s:${(0.6 + Math.random() * 0.9).toFixed(2)};--d:${(0.25 + Math.random() * 0.35).toFixed(2)}s">${ch}</i>`;
  }).join('');
  const steam = Array.from({ length: 4 }, (_, i) => `<i class="st" style="--x:${-48 + i * 32}px;--d:${(i * 0.22).toFixed(2)}s"></i>`).join('');
  const word = '냠냠!'.split('').map((c, i) => `<span style="--d:${(0.55 + i * 0.09).toFixed(2)}s">${c}</span>`).join('');
  el.style.setProperty('--mc', M.color);
  el.className = '';
  el.innerHTML = `<div class="efGlow"></div><div class="efRays"></div>
    <div class="efStage">${steam}${dishArt(d)}${sparks}</div>
    <div class="efWord">${word}</div>
    <div class="efName">${M.icon} ${dishName(d)}${d.anc ? ' ⚜' : ''}</div>
    <div class="efXp">✨ 경험치 +<b id="efXpN">0</b></div>${d.gain ? `<div class="efStat">${d.gain.n ? `👑 ${statOf(d.gain.id).icon} ${statOf(d.gain.id).name} +${d.gain.n} <small>영구</small>` : `👑 ${statOf(d.gain.id).name} 전설 보너스는 이미 최대예요`}</div>` : ''}`;
  void el.offsetWidth;
  el.classList.add('show');
  // the XP number counts up
  const t0 = performance.now() + 700, dur = 900;
  const tick = (now) => {
    const k = clamp((now - t0) / dur, 0, 1);
    const n = $('efXpN'); if (n) n.textContent = Math.round(d.xp * (1 - Math.pow(1 - k, 3))).toLocaleString();
    if (k < 1) eatFx.raf = requestAnimationFrame(tick);
  };
  eatFx.raf = requestAnimationFrame(tick);
  // XP orbs fly to the level chip
  setTimeout(() => {
    const chip = $('lvChip').getBoundingClientRect();
    const tx = chip.left + chip.width / 2, ty = chip.top + chip.height / 2;
    const n = clamp(Math.round(6 + d.xp / 40), 6, 16);
    for (let i = 0; i < n; i++) {
      const o = document.createElement('i');
      o.className = 'xpOrb';
      const sx = innerWidth / 2 + (Math.random() - 0.5) * 160, sy = innerHeight * 0.62 + (Math.random() - 0.5) * 40;
      o.style.left = sx + 'px'; o.style.top = sy + 'px';
      o.style.setProperty('--dx', (tx - sx) + 'px'); o.style.setProperty('--dy', (ty - sy) + 'px');
      o.style.setProperty('--cx', ((Math.random() - 0.5) * 220) + 'px');
      o.style.animationDelay = (i * 0.045) + 's';
      document.body.appendChild(o);
      setTimeout(() => o.remove(), 1400 + i * 45);
    }
    setTimeout(() => {
      updateHud(true); updateLvChip();
      const c = $('lvChip'); c.classList.remove('xpHit'); void c.offsetWidth; c.classList.add('xpHit');
      sound.xpGain && sound.xpGain();
    }, 750 + n * 45);
  }, 1650);
  eatFx.t = setTimeout(() => { el.className = ''; el.innerHTML = ''; }, EAT_MS);
}
function eatDish(d, quiet) {
  const k = save.dishes.indexOf(d);
  if (k < 0) return;
  save.dishes.splice(k, 1);
  const ups = addXP(save.char, d.xp);
  const gain = dishStat(d);
  if (gain && gain.n) { save.char.bonus = save.char.bonus || {}; save.char.bonus[gain.id] = STX(gain.id) + gain.n; }
  d.gain = gain;
  save.eatenN = (save.eatenN || 0) + 1;
  missionEv('eat');
  persist(); updateInvBtn();
  sound.eat(); Haptics.pattern([[40, 120], [90, 0], [40, 120], [160, 0], [120, 200]]);
  eatFx(d);
  if (G.panel === 'panelCook') renderCook();
  if (ups && !quiet) setTimeout(() => { closePanel(); showLevelUp(ups); }, EAT_MS - 200);
  return ups;
}
function sellDish(d) {
  const k = save.dishes.indexOf(d);
  if (k < 0) return;
  save.dishes.splice(k, 1);
  save.coins += d.v;
  persist(); updateHud(true); updateInvBtn();
  sound.coin(); Haptics.tick && Haptics.tick();
  toast(`${METHODS[d.m].icon} ${dishName(d)} 판매 · 💰 +${d.v.toLocaleString()}`, 1.8, 'good');
  if (G.panel === 'panelCook') renderCook();
}
function dishRow(d, opts = {}) {
  const sp = spOf(d.id), M = METHODS[d.m];
  const el = document.createElement('div');
  el.className = 'dishRow';
  el.style.setProperty('--mc', M.color);
  el.innerHTML = `<span class="dishPic"><img src="${thumbs[sp.id] || thumbOf(sp)}" alt=""><i>${M.icon}</i></span>
    <span class="bn"><b>${dishName(d)}${d.anc ? ' ⚜' : ''}</b><small>${dishStars(d)} ${d.len.toFixed(0)}cm ${sp.name} · ${M.name}</small></span>`;
  const col = document.createElement('div'); col.className = 'dishBtns';
  const eat = document.createElement('button'); eat.className = 'eatBtn';
  const g = dishStat(d);
  eat.innerHTML = `😋 먹기<small>경험치 +${d.xp.toLocaleString()}${g && g.n ? ` · ${statOf(g.id).icon}+${g.n}` : ''}</small>`;
  eat.onclick = () => eatDish(d);
  col.append(eat, sellButton(`판매<small>+${d.v.toLocaleString()}</small>`, false, false, () => { sellDish(d); if (opts.inv) renderInventory(); }));
  el.appendChild(col);
  return el;
}
/** buttons to cook one fish: one per method it allows */
function cookButtons(sp, rec, onCooked, onRuined) {
  const box = document.createElement('div'); box.className = 'cookBtns';
  const ms = cookMethods(sp);
  if (!ms.length) { box.innerHTML = `<em class="noFood">🚫 식용불가 · ${notFoodWhy(sp)}</em>`; return box; }
  for (const m of ms) {
    const M = METHODS[m], why = cookBlock(m);
    const b = document.createElement('button');
    b.className = 'cookBtn' + (why ? ' blocked' : '');
    b.style.setProperty('--mc', M.color);
    b.innerHTML = `${M.icon} ${M.name}<small>${why || `경험치 최대 +${Math.round(dishXP(catchXP(sp, rec, false), m) * GRADES[0].xp).toLocaleString()}`}</small>`;
    b.onclick = () => {
      if (why) { toast(`${why}\n🛒 상점의 🍳 요리 도구·재료에서 살 수 있어요`, 2.2, 'tip'); return; }
      if (cookButtons.busy) return;
      cookButtons.busy = true;
      // the player cooks it: the minigame's score sets the dish's grade
      playCookGame({ m, color: M.color, img: thumbs[sp.id] || thumbOf(sp), fishName: `${sp.name} ${rec.len.toFixed(0)}cm`, white: !RED_FLESH.includes(sp.id), sound, haptics: Haptics })
        .then((score) => {
          cookButtons.busy = false;
          if (score == null || cookBlock(m)) return; // cancelled (or the ingredient ran out meanwhile)
          const dish = cookFish(rec, sp, m, score);
          if (dish) onCooked(dish);
          else {
            sound.fail && sound.fail();
            toast(`💥 ${{ grill: '까맣게 타 버렸어요', stew: '맛이 없어서 버렸어요', raw: '회가 엉망이 됐어요' }[m]}…\n먹을 수도 팔 수도 없어요`, 2.4, 'tip');
            onRuined && onRuined(m);
          }
        });
    };
    box.appendChild(b);
  }
  return box;
}
function renderCook() {
  const d = $('cookList');
  d.innerHTML = '';
  // kitchen: tools and ingredients
  const kit = document.createElement('div'); kit.className = 'cookKit';
  kit.innerHTML = COOK_TOOLS.map((t) => `<span class="${save.cookTools.includes(t.id) ? 'on' : 'off'}">${t.icon} ${t.name}${save.cookTools.includes(t.id) ? '' : ' 🔒'}</span>`).join('') +
    COOK_INGS.map((i) => `<span class="${save.cookIng[i.id] > 0 ? 'on' : 'off'}">${i.icon} ${i.name} ×${save.cookIng[i.id] || 0}</span>`).join('') +
    '<button id="cookShop">🛒 도구·재료 사기</button>';
  d.appendChild(kit);
  kit.querySelector('#cookShop').onclick = () => { openPanel('panelShop'); setTimeout(() => $('shopCookHead')?.scrollIntoView({ block: 'start' }), 50); };
  const sec = (t) => { const h = document.createElement('div'); h.className = 'invSec'; h.innerHTML = t; d.appendChild(h); };
  // finished dishes
  sec(`🍽️ 완성된 요리 ${save.dishes.length}${save.dishes.length > 1 ? ` <small>· 모두 먹으면 경험치 +${save.dishes.reduce((a, x) => a + x.xp, 0).toLocaleString()}</small>` : ''}`);
  if (!save.dishes.length) {
    const e = document.createElement('div'); e.className = 'invEmpty';
    e.textContent = '아직 만든 요리가 없어요. 아래 어항 물고기로 요리하거나, 물고기를 낚았을 때 카드에서 바로 🍳 요리할 수 있어요.';
    d.appendChild(e);
  }
  for (const x of [...save.dishes].reverse()) d.appendChild(dishRow(x));
  // fish in the tanks
  const rows = [];
  save.tanks.forEach((tank, ti) => tank.forEach((rec) => { const sp = spOf(rec.id); if (sp) rows.push({ rec, sp, ti }); }));
  const edible = rows.filter((r) => cookMethods(r.sp).length);
  sec(`🐟 어항 물고기로 요리 ${edible.length}마리${rows.length > edible.length ? ` <small>· 식용불가 ${rows.length - edible.length}마리 제외</small>` : ''}`);
  if (!edible.length) {
    const e = document.createElement('div'); e.className = 'invEmpty';
    e.textContent = rows.length ? '어항에 먹을 수 있는 물고기가 없어요.' : '어항이 비어 있어요. 잡은 물고기를 어항에 넣어 두면 여기서 요리할 수 있어요.';
    d.appendChild(e);
  }
  for (const { rec, sp, ti } of edible.sort((a, b) => b.sp.rarity - a.sp.rarity || b.rec.len - a.rec.len)) {
    const el = document.createElement('div'); el.className = 'cookFish';
    el.innerHTML = `<span class="fishPic"><img src="${thumbs[sp.id] || thumbOf(sp)}" alt=""></span><span class="bn"><b style="color:${RARITY[sp.rarity].color}">${sp.name}${rec.ancient ? ' ⚜' : ''}</b><small>${rec.len.toFixed(1)}cm · 어항 ${ti + 1}</small></span>`;
    el.appendChild(cookButtons(sp, rec, (dish) => {
      const k = save.tanks[ti].indexOf(rec);
      if (k >= 0) save.tanks[ti].splice(k, 1);
      setTimeout(warmAquarium, 1500);
      persist(); renderCook(); updateInvBtn();
      toast(`${METHODS[dish.m].icon} ${dishName(dish)} 완성! · ${gradeById(dish.q).stars} ${gradeById(dish.q).name}`, 2, 'good');
    }, () => {
      const k = save.tanks[ti].indexOf(rec);
      if (k >= 0) save.tanks[ti].splice(k, 1);
      setTimeout(warmAquarium, 1500);
      persist(); renderCook(); updateInvBtn();
    }));
    d.appendChild(el);
  }
  const tip = document.createElement('div'); tip.className = 'labTip';
  tip.innerHTML = `💡 요리를 먹으면 물고기를 낚을 때보다 <b>경험치를 4~6배</b> 얻어요 (🔥구이 ×4 · 🍲탕 ×5 · 🔪회 ×6). 팔면 생선보다 비싸게 팔려요.<br>👨‍🍳 요리는 직접 해요! 솜씨에 따라 <b>🌟명품 ×1.6</b> · ⭐⭐⭐ ×1.3 · ⭐⭐ ×1 · ⭐ ×0.8 · 로 경험치와 판매가가 달라져요. <b>💥 실패하면 요리를 망쳐서</b> 먹을 수도 팔 수도 없어요 (물고기와 재료는 사라져요). 물고기 카드에 어떤 요리가 되는지 표시돼요.`;
  d.appendChild(tip);
  const dev = document.createElement('div'); dev.className = 'labDev';
  dev.innerHTML = '<button class="devBtn" id="cookDev">🛠 개발용: 요리 도구·재료 받기</button>';
  d.appendChild(dev);
  dev.querySelector('#cookDev').onclick = () => {
    save.cookTools = COOK_TOOLS.map((t) => t.id);
    for (const i of COOK_INGS) save.cookIng[i.id] = Math.max(save.cookIng[i.id] || 0, 20);
    persist(); renderCook(); toast('🛠 요리 도구와 재료를 받았어요', 1.6);
  };
}
// ---------------------------------------------------------------- fireworks (v6.9)
const FW_KITS = [
  { id: 'one', icon: '🎆', name: '불꽃 한 발 세트', pack: 5, price: 300, desc: '한 번에 한 발씩, 5발 들어 있어요. 국화·버들·고리·점멸 등 모양이 랜덤으로 터져요.' },
  { id: 'show', icon: '🎇', name: '불꽃놀이 쇼 키트', pack: 1, price: 1500, desc: '10발 연속 발사 뒤에 하트와 대형 피날레까지 이어지는 15초짜리 쇼예요.' },
];
const fwNight = () => world.night >= 0.5;
function shopFireworksSection(list) {
  const h = document.createElement('h3');
  h.className = 'shopHead';
  h.innerHTML = '🎆 불꽃놀이 <small style="font-weight:400;opacity:.7;font-size:12px">· 밤(저녁 8시~새벽 5시)에 화면 왼쪽의 🎆 버튼으로 쏘아 올려요</small>';
  list.appendChild(h);
  for (const k of FW_KITS) {
    const el = document.createElement('div');
    el.className = 'shopItem decorItem';
    el.innerHTML = `<div class="decorIcon">${k.icon}</div><div class="si"><b>${k.name}</b> <small class="tag">보유 ${save.fw[k.id] || 0}${k.id === 'one' ? '발' : '개'}</small><br><small>${k.desc}</small></div>`;
    const btn = document.createElement('button');
    btn.textContent = `💰 ${k.price.toLocaleString()}${k.pack > 1 ? ` · ${k.pack}발` : ''}`;
    btn.disabled = save.coins < k.price;
    btn.onclick = () => {
      if (save.coins < k.price) return;
      save.coins -= k.price; save.fw[k.id] = (save.fw[k.id] || 0) + k.pack;
      persist(); renderShop(); updateHud(true); sound.coin(); Haptics.catch();
      toast(`${k.icon} ${k.name}를 샀어요 · ${fwNight() ? '지금 바로 쏠 수 있어요!' : '밤이 되면 화면 왼쪽에 🎆 버튼이 나타나요'}`, 2.4, 'good');
    };
    el.appendChild(btn);
    list.appendChild(el);
  }
}
let fwShown = '';
function updateFireworksBtn() {
  const can = fwNight() && ['ready', 'waiting', 'walk'].includes(G.state) && G.panel === null;
  const one = save.fw.one || 0, show = save.fw.show || 0;
  const key = can ? `${one}:${show}` : '';
  if (key === fwShown) return;
  fwShown = key;
  const box = $('fwBox');
  box.classList.toggle('on', can && one + show > 0);
  $('fwOne').style.display = one ? '' : 'none';
  $('fwShow').style.display = show ? '' : 'none';
  $('fwOneN').textContent = one;
  $('fwShowN').textContent = show;
}
function fireFireworks(kind) {
  if (!fwNight()) { toast('🎆 불꽃놀이는 밤에만 쏠 수 있어요', 1.6, 'bad'); return; }
  if (!(save.fw[kind] > 0)) return;
  if (kind === 'show' && fwx.queue.length) { toast('🎇 쇼가 아직 진행 중이에요', 1.4); return; }
  save.fw[kind]--;
  fwLookUp();
  if (kind === 'show') { fwx.show(camera, save.fwAngle); toast('🎇 불꽃놀이 쇼 시작!', 2, 'good'); }
  else fwx.launch(camera, undefined, save.fwAngle);
  persist();
  fwShown = null;
  missionEv('firework');
}
/** tilt the view so the bursts at the chosen angle are in sight (low angles keep the reflections in view too) */
function fwLookUp() {
  if (!LOOK_FREE.has(G.state) || look.drag) return;
  const want = Math.max(0.11, THREE.MathUtils.degToRad(save.fwAngle) - 0.3);
  look.tPitch = clamp(want - cam.pitch, 0, 0.95);
}
const FW_ANG = [20, 75];
function setFwAngle(a) {
  save.fwAngle = clamp(Math.round(a / 5) * 5, FW_ANG[0], FW_ANG[1]);
  $('fwAng').textContent = `${save.fwAngle}°`;
  $('fwUp').disabled = save.fwAngle >= FW_ANG[1];
  $('fwDn').disabled = save.fwAngle <= FW_ANG[0];
  persist();
}
setFwAngle(save.fwAngle);
for (const [id, dv] of [['fwUp', 5], ['fwDn', -5]]) {
  $(id).addEventListener('click', () => {
    setFwAngle(save.fwAngle + dv);
    fwLookUp();
    // show the new aim once the view has turned
    setTimeout(() => fwx.preview(camera, save.fwAngle), 350);
    sound.click(0.08, dv > 0 ? 2600 : 2000);
  });
}
$('fwOne').addEventListener('click', () => fireFireworks('one'));
$('fwShow').addEventListener('click', () => fireFireworks('show'));

function shopCookSection(list) {
  const h = document.createElement('h3');
  h.className = 'shopHead'; h.id = 'shopCookHead';
  h.innerHTML = '🍳 요리 도구 <small style="font-weight:400;opacity:.7;font-size:12px">· 잡은 물고기로 요리해서 먹으면 경험치가 크게 올라요</small>';
  list.appendChild(h);
  for (const t of COOK_TOOLS) {
    const owned = save.cookTools.includes(t.id);
    const el = document.createElement('div');
    el.className = 'shopItem decorItem' + (owned ? ' equipped' : '');
    el.innerHTML = `<div class="decorIcon">${t.icon}</div><div class="si"><b>${t.name}</b>${owned ? ' <small class="tag">보유</small>' : ''}<br><small>${t.desc}</small></div>`;
    const btn = document.createElement('button');
    if (owned) { btn.textContent = '🍳 요리하기'; btn.onclick = () => openPanel('panelCook'); }
    else {
      btn.textContent = `💰 ${t.price.toLocaleString()}`;
      btn.disabled = save.coins < t.price;
      btn.onclick = () => {
        if (save.coins < t.price) return;
        save.coins -= t.price; save.cookTools.push(t.id);
        persist(); renderShop(); updateHud(true); sound.coin(); Haptics.catch();
        toast(`${t.icon} ${t.name}을(를) 샀어요 · 🍳 버튼에서 요리할 수 있어요`, 2.2, 'good');
      };
    }
    el.appendChild(btn);
    list.appendChild(el);
  }
  const h2 = document.createElement('h3');
  h2.className = 'shopHead';
  h2.textContent = '🧂 요리 재료';
  list.appendChild(h2);
  for (const i of COOK_INGS) {
    const el = document.createElement('div');
    el.className = 'shopItem decorItem';
    el.innerHTML = `<div class="decorIcon">${i.icon}</div><div class="si"><b>${i.name}</b> <small class="tag">보유 ${save.cookIng[i.id] || 0}개</small><br><small>${i.desc}</small></div>`;
    const btn = document.createElement('button');
    btn.textContent = `💰 ${i.price.toLocaleString()} · ${i.pack}개`;
    btn.disabled = save.coins < i.price;
    btn.onclick = () => {
      if (save.coins < i.price) return;
      save.coins -= i.price; save.cookIng[i.id] = (save.cookIng[i.id] || 0) + i.pack;
      persist(); renderShop(); updateHud(true); sound.coin(); Haptics.catch();
      toast(`${i.icon} ${i.name} ${i.pack}개를 샀어요`, 1.6, 'good');
    };
    el.appendChild(btn);
    list.appendChild(el);
  }
}

// ============================================================ weather
// The weather changes every 10 minutes (weather.js); it greys the sky, rains, snows or fogs (world.js)
// and changes how the fish bite.
const wxNow = () => {
  if (inHidden()) return WEATHERS.clear;
  if (DEV && save.wxForce && WEATHERS[save.wxForce]) return WEATHERS[save.wxForce];
  return weatherAt(save.loc, wxSlot() + (DEV ? (save.wxShift || 0) : 0));
};
const wxIcon = (w) => (w.night && world.night > 0.5 ? w.night : w.icon);
function refreshWeather(instant) {
  const w = wxNow(), prev = G.wx;
  world.onThunder = () => { sound.thunder(); if (G.state !== 'fight') Haptics.pattern([[30, 60], [80, 0], [260, 140]]); };
  sound.setWeather && sound.setWeather(w);
  if (prev && prev.id === w.id) return;
  G.wx = w;
  world.setWeather(w, instant);
  updateHud(true);
  if (instant || !prev) return;
  const say = () => toast(`${w.icon} 날씨가 바뀌었어요 · ${w.name}${w.tip ? `\n${w.tip}` : ''}`, 3, 'tip');
  whenCalm(say);
}
function weatherInfo() {
  const w = G.wx || wxNow();
  const left = WX_SLOT_MS - (Date.now() % WX_SLOT_MS);
  const nx = inHidden() ? null : weatherAt(save.loc, wxSlot() + (DEV ? (save.wxShift || 0) : 0) + 1);
  toast(`${wxIcon(w)} 지금 날씨: ${w.name}${w.tip ? ` · ${w.tip}` : ''}\n${nx ? `${Math.ceil(left / 60000)}분 뒤 예보: ${nx.icon} ${nx.name}` : '소용돌이 연못엔 날씨가 없어요'}`, 3.4, 'tip');
}
$('clock').parentElement.style.cursor = 'pointer';
$('clock').parentElement.addEventListener('click', weatherInfo);
setInterval(() => { if (G.state !== 'title') refreshWeather(false); }, 15000);

// ============================================================ beginner missions
// A guided chain of small goals; each one pays coins and XP and opens the next.
const msState = (m) => save.missions[m.id] || (save.missions[m.id] = { n: 0 });
const msDone = (m) => !!(save.missions[m.id] && save.missions[m.id].done);
const msLeft = () => MISSIONS.filter((m) => !msDone(m));
/** the mission shown on the chip: the one picked in the list, else the first one not done */
function curMission() {
  const pin = MISSIONS.find((m) => m.id === save.msPin && !msDone(m));
  return pin || msLeft()[0];
}
/** every open mission listening to this event counts it (missions can be done in any order) */
function missionEv(ev, data) {
  let hit = false;
  for (const m of MISSIONS) {
    if (msDone(m) || m.ev !== ev || (m.when && !m.when(data))) continue;
    msState(m).n++; hit = true;
  }
  if (hit) checkMission();
}
/** runs fn once nothing is in the way (fish card, fight, cut-scene) */
function whenCalm(fn) {
  if (['ready', 'waiting', 'walk'].includes(G.state) && !G.panel && !fwx.busy && !$('lvUp').classList.contains('show') && !$('card').classList.contains('show')) fn();
  else setTimeout(() => whenCalm(fn), 500);
}
let msCheerQ = Promise.resolve();
/** finishing a mission pays at once; the celebrations play one after another at a calm moment */
function checkMission() {
  let changed = false;
  for (const m of MISSIONS) {
    if (msDone(m)) continue;
    const st = msState(m), before = st.n;
    if (m.prog) st.n = Math.max(st.n, m.prog(save));
    if (st.n !== before) changed = true;
    if (st.n < m.goal) continue;
    st.n = m.goal; st.done = true; changed = true;
    save.coins += m.coins;
    const ups = addXP(save.char, m.xp);
    updateHud(true); updateLvChip();
    const last = !msLeft().length;
    msCheerQ = msCheerQ.then(() => new Promise((res) => whenCalm(() => {
      sound.fanfare(2); setTimeout(() => sound.coin(), 350); setTimeout(() => sound.xpGain && sound.xpGain(), 520);
      Haptics.pattern([[40, 160], [50, 0], [40, 200], [50, 0], [120, 255]]);
      missionRewardFx(m);
      updateMissionChip(true);
      setTimeout(() => {
        const next = curMission();
        if (last) toast('🎓 뉴비 미션을 모두 마쳤어요!\n이제 진짜 낚시왕을 향해 💪', 3.6, 'good');
        else if (next) toast(`📜 ${msLeft().length}개 남았어요 · 다음 추천: ${next.icon} ${next.title}\n${next.desc}`, 3, 'tip');
        if (ups) whenCalm(() => showLevelUp(ups));
        setTimeout(res, ups ? 2500 : 1200);
      }, 1700);
    })));
  }
  if (changed) { persist(); updateMissionChip(); if (G.panel === 'panelMission') renderMissions(); }
}
function missionRewardFx(m) {
  const chip = $('missionChip').getBoundingClientRect();
  const el = document.createElement('div');
  el.className = 'msReward';
  el.innerHTML = `<b>✅ ${m.icon} ${m.title} 성공!</b><span>💰 +${m.coins.toLocaleString()}</span><span>✨ 경험치 +${m.xp}</span>`;
  el.style.left = (chip.left + 10) + 'px'; el.style.top = (chip.bottom + 6) + 'px';
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 1900);
}
function updateMissionChip(pop) {
  const el = $('missionChip'), m = curMission();
  if (!m) { el.classList.add('gone'); return; }
  el.classList.remove('gone');
  const n = msState(m).n;
  $('msIcon').textContent = m.icon;
  $('msStep').textContent = `미션 ${MISSIONS.length - msLeft().length}/${MISSIONS.length} 완료 · 💰${m.coins.toLocaleString()} ✨${m.xp}`;
  $('msTitle').textContent = m.title + (m.goal > 1 ? ` (${n}/${m.goal})` : '');
  $('msDesc').textContent = m.desc;
  $('msBar').style.width = (n / m.goal * 100).toFixed(0) + '%';
  if (pop) { el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); }
}
$('missionChip').addEventListener('click', () => openPanel('panelMission'));
function renderMissions() {
  const d = $('missionList');
  d.innerHTML = '';
  const left = msLeft(), doneN = MISSIONS.length - left.length;
  const rest = left.reduce((a, m) => [a[0] + m.coins, a[1] + m.xp], [0, 0]);
  const cur = curMission();
  const head = document.createElement('div');
  head.className = 'msHead';
  head.innerHTML = `<div class="msHT"><b>${doneN} / ${MISSIONS.length} 완료</b><small>${left.length ? `남은 보상 💰 ${rest[0].toLocaleString()} · ✨ ${rest[1]}` : '🎓 뉴비 졸업!'}</small></div><div class="msHBar"><i style="width:${(doneN / MISSIONS.length * 100).toFixed(0)}%"></i></div>
    <div class="msTip">순서는 자유예요. 아무 미션이나 먼저 해도 돼요 · 미션을 누르면 왼쪽 위 칩에 띄워 둬요 📌</div>`;
  d.appendChild(head);
  // open missions first (in the suggested order), finished ones after
  const order = [...left, ...MISSIONS.filter(msDone)];
  for (const m of order) {
    const done = msDone(m), n = msState(m).n, on = m === cur;
    const el = document.createElement('div');
    el.className = 'msRow ' + (done ? 'done' : on ? 'cur' : 'open');
    el.innerHTML = `<span class="msNo">${done ? '✓' : on ? '📌' : MISSIONS.indexOf(m) + 1}</span><span class="msI">${m.icon}</span>
      <span class="bn"><b>${m.title}${!done && m.goal > 1 ? ` <em>${n}/${m.goal}</em>` : ''}</b><small>${m.desc}</small>${!done && m.goal > 1 ? `<i class="msMini"><i style="width:${(n / m.goal * 100).toFixed(0)}%"></i></i>` : ''}</span>
      <span class="msRw">💰 ${m.coins.toLocaleString()}<br>✨ ${m.xp}</span>`;
    if (!done) el.onclick = () => { save.msPin = m.id; persist(); updateMissionChip(true); renderMissions(); sound.click(); };
    d.appendChild(el);
  }
  const dev = document.createElement('div'); dev.className = 'labDev';
  dev.innerHTML = '<button class="devBtn" id="msDevDone">🛠 개발용: 📌 미션 완료</button><button class="devBtn" id="msDevReset">🛠 개발용: 미션 처음부터</button>';
  d.appendChild(dev);
  dev.querySelector('#msDevDone').onclick = () => { const m = curMission(); if (!m) return; msState(m).n = m.goal; checkMission(); renderMissions(); };
  dev.querySelector('#msDevReset').onclick = () => { save.missions = {}; save.msPin = null; persist(); updateMissionChip(); renderMissions(); };
}

// ============================================================ bait market
// Bait prices change every day (market.js). Buy low, use or sell back high: selling pays 90% of today's price.
// prices change every 4 hours (a "tick"); the dev build can move the market clock with save.tickShift
const mkTick = () => tickIndex() + (DEV ? (save.tickShift || 0) : 0);
let mkSel = 'krill', mkRange = 7;
const MK_RANGES = [[1, '1일'], [7, '7일'], [30, '30일']];
const fmtWait = (ms) => { const m = Math.ceil(ms / 60000); return m >= 60 ? `${Math.floor(m / 60)}시간 ${m % 60}분` : `${m}분`; };
const mkHeld = (b) => save.baits[b.id] || 0;
const mkLot = (b) => (b.reusable ? 1 : b.pack);
/** how many more lots (packs) fit under the cap */
const mkRoom = (b) => Math.max(0, Math.floor((BAIT_MAX - mkHeld(b)) / mkLot(b)));
function mkBuyLots(b, lots) {
  if (lots > mkRoom(b)) { toast(`${b.icon} ${b.name}은(는) 최대 ${BAIT_MAX.toLocaleString()}개까지 가질 수 있어요`, 2, 'bad'); return false; }
  const cost = priceOn(b, mkTick()) * lots;
  if (save.coins < cost) return false;
  save.coins -= cost;
  save.baits[b.id] = mkHeld(b) + mkLot(b) * lots;
  save.baitCost[b.id] = (save.baitCost[b.id] || 0) + cost;
  return true;
}
/** sells n pieces back at today's price; returns the coins (not yet added) */
function mkSellPieces(b, n) {
  const held = mkHeld(b);
  n = Math.min(n, held);
  if (n <= 0) return 0;
  const v = sellValue(b, mkTick(), n);
  const basis = (save.baitCost[b.id] || 0) * (n / held);
  save.baitCost[b.id] = Math.max(0, (save.baitCost[b.id] || 0) - basis);
  save.baits[b.id] = held - n;
  if (!save.baits[b.id]) { save.baitCost[b.id] = 0; if (save.bait === b.id) save.bait = 'worm'; }
  save.mkProfit = (save.mkProfit || 0) + (v - basis);
  if (v - basis > 0) setTimeout(() => missionEv('profit'), 0);
  return v;
}
function mkSummaryText() {
  const d = mkTick();
  const movers = TRADE_BAITS.map((b) => ({ b, c: changePct(b, d) })).sort((a, b) => Math.abs(b.c) - Math.abs(a.c));
  const m = movers[0];
  return `${tickLabel(d)} · 가장 크게 움직인 ${m.b.icon}${m.b.name} ${m.c >= 0 ? '▲' : '▼'}${Math.abs(m.c).toFixed(1)}%`;
}
function sparkSVG(h, w = 90, ht = 28) {
  const ps = h.map((x) => x.p), lo = Math.min(...ps), hi = Math.max(...ps), r = hi - lo || 1;
  const pts = ps.map((p, i) => `${(i / (ps.length - 1) * w).toFixed(1)},${(ht - 2 - (p - lo) / r * (ht - 4)).toFixed(1)}`).join(' ');
  const up = ps[ps.length - 1] >= ps[0];
  return `<svg class="spark" viewBox="0 0 ${w} ${ht}" width="${w}" height="${ht}"><polyline points="${pts}" fill="none" stroke="${up ? '#ff6a5a' : '#5aa8ff'}" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
}
function chartSVG(b, h, avgLot) {
  const W = 640, H = 190, L = 46, R = 12, T = 14, B = 24;
  if (h.length < 2) return '';
  const ps = h.map((x) => x.p);
  let lo = Math.min(...ps), hi = Math.max(...ps);
  if (avgLot) { lo = Math.min(lo, avgLot); hi = Math.max(hi, avgLot); }
  const pad = (hi - lo) * 0.12 || hi * 0.1; lo -= pad; hi += pad;
  const X = (i) => L + (i / (h.length - 1)) * (W - L - R), Y = (p) => T + (1 - (p - lo) / (hi - lo)) * (H - T - B);
  const line = ps.map((p, i) => `${X(i).toFixed(1)},${Y(p).toFixed(1)}`).join(' ');
  const up = ps[ps.length - 1] >= ps[0];
  const col = up ? '#ff6a5a' : '#5aa8ff';
  let g = '';
  for (let k = 0; k <= 3; k++) { const p = lo + (hi - lo) * k / 3; g += `<line x1="${L}" x2="${W - R}" y1="${Y(p)}" y2="${Y(p)}" class="gl"/><text x="${L - 6}" y="${Y(p) + 4}" class="ax" text-anchor="end">${Math.round(p).toLocaleString()}</text>`; }
  // x labels: hours on a short chart, dates (at midnight) on a long one
  const days = h.length / TICKS_PER_DAY, every = days <= 1.5 ? 1 : days <= 8 ? TICKS_PER_DAY : TICKS_PER_DAY * 6;
  h.forEach((x, i) => { if (x.d % every === 0 && i > 0 && i < h.length - 1) g += `<line x1="${X(i)}" x2="${X(i)}" y1="${T}" y2="${H - B}" class="gl"/><text x="${X(i)}" y="${H - 6}" class="ax" text-anchor="middle">${tickLabel(x.d, 'short')}</text>`; });
  const evs = h.map((x, i) => (x.ev ? `<text x="${X(i)}" y="${Y(x.p) + (x.ev > 0 ? -8 : 16)}" text-anchor="middle" class="evm">${x.ev > 0 ? '🔥' : '🧊'}</text>` : '')).join('');
  const iHi = ps.indexOf(Math.max(...ps)), iLo = ps.indexOf(Math.min(...ps));
  const last = h.length - 1;
  return `<svg class="mkChart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">
    <defs><linearGradient id="mkFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${col}" stop-opacity=".35"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></linearGradient></defs>
    ${g}
    <polygon points="${X(0)},${H - B} ${line} ${X(last)},${H - B}" fill="url(#mkFill)"/>
    <polyline points="${line}" fill="none" stroke="${col}" stroke-width="2.4" stroke-linejoin="round"/>
    ${avgLot ? `<line x1="${L}" x2="${W - R}" y1="${Y(avgLot)}" y2="${Y(avgLot)}" class="avg"/><text x="${W - R - 4}" y="${Y(avgLot) - 5}" class="avgT" text-anchor="end">내 평균 ${Math.round(avgLot).toLocaleString()}</text>` : ''}
    ${evs}
    <text x="${X(iHi)}" y="${Y(ps[iHi]) - 6}" class="hl" text-anchor="middle">최고 ${ps[iHi].toLocaleString()}</text>
    <text x="${X(iLo)}" y="${Y(ps[iLo]) + 15}" class="hl" text-anchor="middle">최저 ${ps[iLo].toLocaleString()}</text>
    <circle cx="${X(last)}" cy="${Y(ps[last])}" r="5" fill="${col}" stroke="#fff" stroke-width="2"/>
  </svg>`;
}
function renderMarket() {
  const d = mkTick(), body = $('marketBody');
  const sel = TRADE_BAITS.find((b) => b.id === mkSel) || TRADE_BAITS[0];
  // portfolio
  let val = 0, cost = 0;
  for (const b of TRADE_BAITS) { const n = mkHeld(b); if (n) { val += sellValue(b, d, n); cost += save.baitCost[b.id] || 0; } }
  const pl = val - cost;
  const rm = rumor(d);
  const h = history(sel, d, mkRange * TICKS_PER_DAY + 1);
  const held = mkHeld(sel), lot = mkLot(sel);
  const avgLot = held ? (save.baitCost[sel.id] || 0) / held * lot : 0;
  const pr = priceOn(sel, d), ch = changePct(sel, d), ev = eventOn(sel, d);
  const sv = sellValue(sel, d, held), basis = save.baitCost[sel.id] || 0;
  const room = mkRoom(sel);
  body.innerHTML = `
    <div class="mkTop">
      <div class="mkDate">🕓 ${tickLabel(d)} 시세 <small>4시간마다 바뀌어요 (0·4·8·12·16·20시) · 다음 변동까지 <b id="mkWait">${fmtWait(msToNextTick())}</b></small></div>
      <div class="mkPf">보유 미끼 평가액 <b>💰 ${val.toLocaleString()}</b> <em class="${pl >= 0 ? 'up' : 'dn'}">${pl >= 0 ? '+' : ''}${Math.round(pl).toLocaleString()}</em><small>누적 실현 손익 ${(save.mkProfit || 0) >= 0 ? '+' : ''}${Math.round(save.mkProfit || 0).toLocaleString()}</small></div>
    </div>
    <div class="mkRumor">🗞️ ${rm.who}: “다음 시세에 ${rm.b.icon} <b>${rm.b.name}</b> 값이 <b class="${rm.saysUp ? 'up' : 'dn'}">${rm.saysUp ? '오를' : '내릴'}</b> 것 같던데…” <small>(소문은 가끔 틀려요)</small></div>
    <div class="mkMain">
      <div class="mkSel">
        <div class="mkSelHd"><span class="mkBig">${sel.icon}</span><div><b>${sel.name}</b><small>${sel.reusable ? '루어 1개' : `${sel.pack}개 1팩`} 기준</small></div>
          <div class="mkPrice"><b>${pr.toLocaleString()}</b><em class="${ch >= 0 ? 'up' : 'dn'}">${ch >= 0 ? '▲' : '▼'} ${Math.abs(ch).toFixed(1)}%</em>${ev ? `<span class="mkEv ${ev > 0 ? 'up' : 'dn'}">${ev > 0 ? '🔥 품귀!' : '🧊 풍어 · 재고 넘침'}</span>` : ''}</div></div>
        <div class="mkRange">${MK_RANGES.map(([r, t]) => `<button data-r="${r}" class="${r === mkRange ? 'on' : ''}">${t}</button>`).join('')}<small class="mkVs">▲▼ 직전 시세 대비</small></div>
        ${chartSVG(sel, h, avgLot)}
        <div class="mkHold">${held ? `보유 <b>${held.toLocaleString()}개</b> <small class="mkCap ${room < 1 ? 'full' : ''}">/ ${BAIT_MAX.toLocaleString()}</small> (${(held / lot).toFixed(held % lot ? 1 : 0)}${sel.reusable ? '개' : '팩'}) · 평균 단가 ${Math.round(avgLot).toLocaleString()} · 지금 팔면 <b>💰 ${sv.toLocaleString()}</b> <em class="${sv - basis >= 0 ? 'up' : 'dn'}">${sv - basis >= 0 ? '+' : ''}${Math.round(sv - basis).toLocaleString()}</em>` : '보유하고 있지 않아요'}</div>
        <div class="mkBtns">
          ${room < 1 ? `<button class="mkBuy" disabled>최대 보유<small>${BAIT_MAX.toLocaleString()}개</small></button>` : `<button class="mkBuy" data-n="1" ${save.coins < pr ? 'disabled' : ''}>사기 ${sel.reusable ? '1개' : '1팩'}<small>💰 ${pr.toLocaleString()}</small></button>`}
          ${room > 1 ? `<button class="mkBuy" data-n="${Math.min(5, room)}" ${save.coins < pr * Math.min(5, room) ? 'disabled' : ''}>사기 ×${Math.min(5, room)}<small>💰 ${(pr * Math.min(5, room)).toLocaleString()}</small></button>` : ''}
          <button class="mkSell" data-n="${lot}" ${held ? '' : 'disabled'}>팔기 ${sel.reusable ? '1개' : '1팩'}<small>+${sellValue(sel, d, Math.min(lot, held)).toLocaleString()}</small></button>
          <button class="mkSell" data-n="${held}" ${held ? '' : 'disabled'}>모두 팔기<small>+${sv.toLocaleString()}</small></button>
        </div>
        <div class="mkNote">사는 값은 오늘 시세, 되파는 값은 시세의 ${Math.round(SELL_RATE * 100)}%예요. 쌀 때 사 두고 🔥품귀 때 팔면 이득!</div>
      </div>
      <div class="mkList">${TRADE_BAITS.map((b) => {
        const c = changePct(b, d), n = mkHeld(b), e = eventOn(b, d);
        return `<button class="mkRow ${b.id === sel.id ? 'on' : ''}" data-id="${b.id}"><span class="mkI">${b.icon}</span><span class="mkN"><b>${b.name}</b><small>${n ? `보유 ${n}개` : '&nbsp;'}${e ? (e > 0 ? ' 🔥' : ' 🧊') : ''}</small></span>${sparkSVG(history(b, d, TICKS_PER_DAY * 2 + 1))}<span class="mkP"><b>${priceOn(b, d).toLocaleString()}</b><em class="${c >= 0 ? 'up' : 'dn'}">${c >= 0 ? '▲' : '▼'}${Math.abs(c).toFixed(1)}%</em></span></button>`;
      }).join('')}</div>
    </div>
    <div class="labDev"><button class="devBtn" id="mkPrev">🛠 개발용: ◀ 4시간 전</button><button class="devBtn" id="mkNext">🛠 개발용: 4시간 넘기기 ▶</button><button class="devBtn" id="mkDay">🛠 하루 넘기기 ▶▶</button><button class="devBtn" id="mkToday">🛠 지금으로</button></div>`;
  body.querySelectorAll('.mkRow').forEach((el) => el.onclick = () => { mkSel = el.dataset.id; sound.click(); renderMarket(); });
  body.querySelectorAll('.mkRange button').forEach((el) => el.onclick = () => { mkRange = +el.dataset.r; renderMarket(); });
  body.querySelectorAll('.mkBuy[data-n]').forEach((el) => el.onclick = () => {
    const n = +el.dataset.n;
    if (!mkBuyLots(sel, n)) return;
    persist(); updateHud(true); updateBaitBtn(); sound.coin(); Haptics.tick && Haptics.tick();
    toast(`${sel.icon} ${sel.name} ${sel.reusable ? `${n}개` : `${n}팩 (${n * sel.pack}개)`} 샀어요 · 💰 -${(pr * n).toLocaleString()}`, 1.8, 'good');
    renderMarket();
  });
  body.querySelectorAll('.mkSell').forEach((el) => el.onclick = () => {
    const n = +el.dataset.n, basis0 = (save.baitCost[sel.id] || 0) * Math.min(n, mkHeld(sel)) / Math.max(1, mkHeld(sel));
    const v = mkSellPieces(sel, n);
    if (!v) return;
    save.coins += v;
    persist(); updateHud(true); updateBaitBtn(); sound.coin(); Haptics.tick && Haptics.tick();
    const pf = v - basis0;
    toast(`${sel.icon} ${sel.name} ${n}개 판매 · 💰 +${v.toLocaleString()}\n${pf >= 0 ? `📈 수익 +${Math.round(pf).toLocaleString()}` : `📉 손실 ${Math.round(pf).toLocaleString()}`}`, 2.2, pf >= 0 ? 'good' : 'bad');
    renderMarket();
  });
  const shift = (k) => { save.tickShift = k === 0 ? 0 : (save.tickShift || 0) + k; persist(); mkWatch(); renderMarket(); };
  $('mkPrev').onclick = () => shift(-1);
  $('mkNext').onclick = () => shift(1);
  $('mkDay').onclick = () => shift(TICKS_PER_DAY);
  $('mkToday').onclick = () => shift(0);
}
/** the prices moved (a new 4-hour tick): tell the player, at start and while playing */
function mkWatch() {
  const d = mkTick();
  if (save.mkSeen === d) return;
  const first = save.mkSeen == null;
  save.mkSeen = d; persist();
  if (G.panel === 'panelMarket') renderMarket();
  if (G.panel === 'panelShop') renderShop();
  if (first) return;
  const top = TRADE_BAITS.map((b) => ({ b, c: changePct(b, d), e: eventOn(b, d) })).sort((a, b) => Math.abs(b.c) - Math.abs(a.c))[0];
  const say = () => toast(`📈 ${tickLabel(d, 'time')} 미끼 시세가 바뀌었어요\n${top.b.icon} ${top.b.name} ${top.c >= 0 ? '▲' : '▼'}${Math.abs(top.c).toFixed(1)}%${top.e ? (top.e > 0 ? ' 🔥품귀' : ' 🧊풍어') : ''} · 🛒 상점 → 📈 시세`, 3.4, 'tip');
  setTimeout(() => whenCalm(say), 5200);
}
// check the clock now and then (and keep the countdown on the market screen ticking)
setInterval(() => {
  if (G.state === 'title') return;
  mkWatch();
  const w = document.getElementById('mkWait');
  if (w) w.textContent = fmtWait(msToNextTick());
}, 20000);

function renderLab() {
  const list = $('labList');
  list.innerHTML = '';
  for (const r of RECIPES) {
    const sp = SPECIES.find((s) => s.id === r.result);
    const known = save.recipes.includes(r.id);
    const made = save.log[sp.id];
    const el = document.createElement('div');
    el.className = 'labItem' + (known ? '' : ' unknown');
    el.style.setProperty('--rc', RARITY[sp.rarity].color);
    if (!known) {
      el.innerHTML = `<div class="labPic"><span>❔</span></div><div class="labTxt"><b>??? 레시피</b><br><small>찌가 스르르 잠길 때 건지는 <b>📜 레시피 두루마리</b>를 찾으면 만드는 법을 알 수 있어요.</small></div>`;
      list.appendChild(el);
      continue;
    }
    el.innerHTML = `<div class="labPic"><img src="${thumbOf(sp)}" alt="">${made ? `<em>${made.n}마리 만듦</em>` : ''}</div>
      <div class="labTxt"><b style="color:${RARITY[sp.rarity].color}">${sp.name}</b> <small class="lvTag">${RARITY[sp.rarity].name}</small><br><small>${r.desc}</small>${labReqHTML(r)}</div>`;
    const b = document.createElement('button');
    const ok = craftable(r);
    b.className = 'labGo' + (ok ? ' ready' : '');
    b.innerHTML = ok ? '🧪 합성!' : '재료 부족';
    b.disabled = !ok;
    b.onclick = () => craft(r);
    el.appendChild(b);
    list.appendChild(el);
  }
  const dev = document.createElement('div');
  dev.className = 'labDev';
  dev.innerHTML = `<button class="devBtn" id="labDevR">🛠 개발용: 레시피 모두 받기 (${save.recipes.length}/${RECIPES.length})</button><button class="devBtn" id="labDevM">🛠 개발용: 합성 재료 채우기</button>`;
  list.appendChild(dev);
  dev.querySelector('#labDevR').onclick = () => { devGiveRecipes(); renderLab(); };
  dev.querySelector('#labDevM').onclick = () => {
    for (const r of RECIPES) for (const [id, n] of Object.entries(r.mats)) save.mats[id] = Math.max(save.mats[id] || 0, n);
    persist(); renderLab(); toast('🛠 합성에 필요한 재료를 채웠어요 (물고기는 어항에 넣어 두세요)', 2.4);
  };
  const tip = document.createElement('div');
  tip.className = 'labTip';
  tip.innerHTML = '💡 필요한 물고기는 <b>🐠 어항</b>에 넣어 둔 것에서 가져가요 (가장 작은 개체부터). 재료는 찌가 스르르 잠길 때 건질 수 있어요.';
  list.appendChild(tip);
}
function devGiveRecipes() {
  const before = save.recipes.length;
  for (const r of RECIPES) if (!save.recipes.includes(r.id)) save.recipes.push(r.id);
  persist();
  toast(before < RECIPES.length ? `🛠 📜 레시피 ${RECIPES.length - before}개를 받았어요 · 🧪 합성 실험실에서 확인하세요` : '📜 레시피를 이미 모두 가지고 있어요', 2.4);
}
function craft(r) {
  if (!craftable(r)) return;
  const sp = SPECIES.find((s) => s.id === r.result);
  // use up the fish (smallest of each species) and the materials
  for (const id of r.fish) { const [ti, i] = findTankFish(id); save.tanks[ti].splice(i, 1); }
  for (const [id, n] of Object.entries(r.mats)) save.mats[id] -= n;
  const len = randomLength(sp, 1.2);
  const { affixes, ancient } = rollAffixes(sp);
  const rec = { id: sp.id, len, affixes, ancient, loc: 'special', hour: world.hour, t: Date.now(), crafted: true };
  const prev = save.log[sp.id];
  save.log[sp.id] = { n: (prev ? prev.n : 0) + 1, maxLen: Math.max(prev ? prev.maxLen : 0, len), maxW: Math.max(prev ? prev.maxW : 0, fishWeightG(sp, len)), best: !prev || len > prev.maxLen ? rec : prev.best };
  const xp = catchXP(sp, rec, !prev);
  const ups = addXP(save.char, xp);
  persist();
  closePanel();
  // a short synthesis flash, then the creature's card
  const fade = $('fade');
  $('fadeText').textContent = `🧪 ${r.fish.map(spName).join(' + ')} …`;
  fade.classList.add('portal', 'lab', 'show');
  sound.legendTitle();
  Haptics.pattern([[60, 120], [40, 0], [60, 160], [40, 0], [60, 200], [40, 0], [300, 255]]);
  setTimeout(() => { $('fadeText').textContent = `✨ ${sp.name} 탄생!`; sound.fanfare(sp.rarity + 1); }, 1300);
  setTimeout(() => {
    fade.classList.remove('show', 'lab');
    const ap = appraise(rec, sp);
    const ti = tankWithRoom();
    showTooltipModal(tooltipHTML(rec, sp, { badge: `🧪 합성 성공! ${!prev ? '· 🆕 새로운 특이종' : ''}`, img: thumbOf(sp) }) +
      `<div class="xpStrip">✨ 경험치 <b>+${xp}</b>${ups ? ` · <em>레벨 업! Lv.${save.char.level}</em>` : ''}</div>`, `<div class="d4btns">
      <button class="d4btn" id="labKeep" ${ti < 0 ? 'disabled' : ''}>🐠 ${ti < 0 ? '어항이 가득 찼어요' : `어항${save.tanks.length > 1 ? ' ' + (ti + 1) : ''}에 넣기`}</button>
      <button class="d4btn gold" id="labSell">판매 <b>+${ap.value.toLocaleString()}</b></button></div>`);
    $('labKeep').onclick = () => { const t = tankWithRoom(); if (t < 0) return; save.tanks[t].push(rec); persist(); sound.plop(1); hideTooltipModal(); setTimeout(warmAquarium, 2000); toast(`🐠 ${sp.name}을(를) 어항${save.tanks.length > 1 ? ' ' + (t + 1) : ''}에 넣었어요`, 2, 'good'); if (ups) showLevelUp(ups); };
    $('labSell').onclick = () => { save.coins += ap.value; persist(); sound.coin(); hideTooltipModal(); updateHud(true); if (ups) showLevelUp(ups); };
    updateHud(true);
  }, 2600);
}
$('btnSettings').addEventListener('click', () => openPanel('panelSettings'));
$('btnMap').addEventListener('click', () => openPanel('panelMap'));

// ================================================================= GPS legends
// where the player really is: from the phone's GPS, or a forced position for development
function myPos() { return save.devLoc ? { lat: save.devLoc.lat, lon: save.devLoc.lon } : geo.pos; }
/** the legend area the player is standing in, if any */
function legendHere() { return geo.here; }
function startGPS() {
  if (geo.status === 'on' || geo.status === 'asking') return;
  geo.status = 'asking';
  if (window.FishingNative && window.FishingNative.startLocation) {
    window.FishingNative.startLocation();
  } else if (navigator.geolocation) {
    navigator.geolocation.watchPosition(
      (p) => window.onNativeLocation(p.coords.latitude, p.coords.longitude, p.coords.accuracy),
      (e) => window.onNativeLocationStatus(e.code === 1 ? 'denied' : 'off'),
      { enableHighAccuracy: true, maximumAge: 30000, timeout: 30000 });
  } else geo.status = 'unavailable';
}
window.onNativeLocationStatus = (st) => { geo.status = st; if (G.panel === 'panelLegend') renderLegend(); };
window.onNativeLocation = (lat, lon, acc) => {
  geo.pos = { lat, lon }; geo.acc = acc; geo.status = 'on';
  checkLegend();
};
function checkLegend() {
  const me = myPos();
  let here = null;
  if (me) for (const L of LEGENDS) if (legendDist(me, L).d <= L.r) { here = L; break; }
  geo.here = here;
  const chip = $('legendChip');
  chip.classList.toggle('show', !!here);
  if (here) chip.textContent = `📍 ${here.name}${save.devLoc ? ' 🛠' : ''}`;
  if (here && geo.announced !== here.id) {
    geo.announced = here.id;
    announceLegend(here);
  } else if (!here) geo.announced = null;
  if (G.panel === 'panelLegend') renderLegend();
}
function announceLegend(L) {
  const sp = SPECIES.find((x) => x.id === L.fish);
  const loc = locationById(L.loc);
  const known = !!save.log[sp.id];
  const el = $('legendBanner');
  el.innerHTML = `<div class="lbT">📍 전설의 땅에 들어왔어요</div>
    <div class="lbN">${L.name}</div>
    <div class="lbS">이곳에서는 <b style="color:${RARITY[sp.rarity].color}">${known ? sp.name : '전설의 물고기'}</b>(${RARITY[sp.rarity].name})를 낚을 수 있어요!<br>
    <small>${L.story}</small><br>${save.loc === L.loc ? `<b>지금 여기 ${loc.icon} ${loc.name}에서 바로 노려보세요</b>` : `<b>🗺️ ${loc.icon} ${loc.name}(으)로 가서 낚시하세요</b>`}</div>
    <button id="lbOk" class="d4btn gold">좋아요</button>`;
  el.classList.add('show');
  $('lbOk').onclick = () => el.classList.remove('show');
  setTimeout(() => el.classList.remove('show'), 12000);
  Haptics.pattern([[60, 180], [80, 0], [60, 180], [80, 0], [160, 255]]);
  sound.fanfare(5);
}
// the legend map zooms (pinch, wheel, ＋/－) and pans (drag): the view is a window onto the map
const LGW = 300, LG_ZMAX = 60;
const lgView = { z: 1, cx: LGW / 2, cy: null, ptrs: new Map(), pinch: null };
function drawLegendMap() {
  const box = $('legendMap'), H = mapHeight(LGW), V = lgView;
  if (V.cy == null) V.cy = H / 2;
  V.z = clamp(V.z, 1, LG_ZMAX);
  const vw = LGW / V.z, vh = H / V.z;
  V.cx = clamp(V.cx, vw / 2 - LGW * 0.1, LGW * 1.1 - vw / 2); V.cy = clamp(V.cy, vh / 2 - H * 0.1, H * 1.1 - vh / 2);
  if (V.z <= 1.001) { V.cx = LGW / 2; V.cy = H / 2; }
  box.innerHTML = koreaMapSVG(myPos(), geo.here, LGW, V.z) +
    `<div class="lgZoom"><button data-z="in">＋</button><button data-z="out">－</button><button data-z="me" title="내 위치">📍</button><button data-z="reset" title="전체 보기">⟲</button></div>` +
    (V.z > 1.01 ? `<div class="lgZoomTxt">×${V.z < 10 ? V.z.toFixed(1) : Math.round(V.z)}</div>` : '<div class="lgZoomTxt">두 손가락으로 확대 · 드래그로 이동</div>');
  box.querySelector('svg').setAttribute('viewBox', `${(V.cx - vw / 2).toFixed(3)} ${(V.cy - vh / 2).toFixed(3)} ${vw.toFixed(3)} ${vh.toFixed(3)}`);
}
/** zoom by f keeping the map point under screen point (px, py) where it is */
function lgZoomAt(f, px, py) {
  const svg = $('legendMap').querySelector('svg');
  if (!svg) return;
  const r = svg.getBoundingClientRect(), H = mapHeight(LGW), V = lgView;
  const vw = LGW / V.z, vh = H / V.z;
  const fx = px == null ? 0.5 : (px - r.left) / r.width, fy = py == null ? 0.5 : (py - r.top) / r.height;
  const mx = V.cx - vw / 2 + fx * vw, my = V.cy - vh / 2 + fy * vh;
  const nz = clamp(V.z * f, 1, LG_ZMAX), nvw = LGW / nz, nvh = H / nz;
  V.z = nz; V.cx = mx - fx * nvw + nvw / 2; V.cy = my - fy * nvh + nvh / 2;
  drawLegendMap();
}
{
  const box = $('legendMap');
  box.addEventListener('wheel', (e) => { e.preventDefault(); lgZoomAt(Math.exp(-e.deltaY * 0.0015), e.clientX, e.clientY); }, { passive: false });
  box.addEventListener('click', (e) => {
    const b = e.target.closest('.lgZoom button');
    if (!b) return;
    const k = b.dataset.z, V = lgView;
    if (k === 'in') lgZoomAt(2);
    else if (k === 'out') lgZoomAt(0.5);
    else if (k === 'reset') { V.z = 1; drawLegendMap(); }
    else if (k === 'me') {
      const me = myPos();
      if (!me) { toast('📍 아직 내 위치를 몰라요', 1.6, 'warn'); return; }
      [V.cx, V.cy] = mapXY(me.lon, me.lat, LGW); V.z = Math.max(V.z, 24); drawLegendMap();
    }
  });
  box.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.lgZoom')) return;
    lgView.ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    box.setPointerCapture(e.pointerId);
    if (lgView.ptrs.size === 2) { const [a, b] = [...lgView.ptrs.values()]; lgView.pinch = Math.hypot(a.x - b.x, a.y - b.y); }
  });
  box.addEventListener('pointermove', (e) => {
    const V = lgView, p = V.ptrs.get(e.pointerId);
    if (!p) return;
    const svg = box.querySelector('svg'), r = svg.getBoundingClientRect();
    if (V.ptrs.size === 1) {
      const k = (LGW / V.z) / r.width;
      V.cx -= (e.clientX - p.x) * k; V.cy -= (e.clientY - p.y) * k;
      p.x = e.clientX; p.y = e.clientY;
      drawLegendMap();
    } else if (V.ptrs.size === 2) {
      p.x = e.clientX; p.y = e.clientY;
      const [a, b] = [...V.ptrs.values()], d = Math.hypot(a.x - b.x, a.y - b.y);
      if (V.pinch) lgZoomAt(d / V.pinch, (a.x + b.x) / 2, (a.y + b.y) / 2);
      V.pinch = d;
    }
  });
  const up = (e) => { lgView.ptrs.delete(e.pointerId); lgView.pinch = null; };
  box.addEventListener('pointerup', up); box.addEventListener('pointercancel', up);
}
function renderLegend() {
  const me = myPos();
  drawLegendMap();
  const st = save.devLoc ? `🛠 개발용 강제 위치 사용 중 (${save.devLoc.name})`
    : geo.status === 'on' ? `🛰️ GPS 연결됨 · 정확도 약 ${Math.round(geo.acc)}m`
    : geo.status === 'denied' ? '⚠ 위치 권한이 거부됐어요. 휴대폰 설정 > 앱 > 낚시왕고고 > 권한에서 위치를 허용해 주세요'
    : geo.status === 'off' ? '⚠ 휴대폰의 위치(GPS)가 꺼져 있어요'
    : geo.status === 'unavailable' ? '⚠ 이 기기에서는 위치를 알 수 없어요'
    : '🛰️ 위치를 찾는 중…';
  $('legendStatus').innerHTML = st + (geo.status !== 'on' && !save.devLoc ? ' <button id="lgRetry" class="mini">다시 시도</button>' : '');
  const rb = $('lgRetry');
  if (rb) rb.onclick = () => { geo.status = 'idle'; startGPS(); renderLegend(); };
  const list = $('legendList');
  list.innerHTML = '';
  const meNow = myPos();
  const order = meNow ? [...LEGENDS].sort((a, b) => legendDist(meNow, a).d - legendDist(meNow, b).d) : LEGENDS; // nearest first
  for (const L of order) {
    const sp = SPECIES.find((x) => x.id === L.fish);
    const loc = locationById(L.loc);
    const near = me ? legendDist(me, L) : null, d = near ? near.d : null;
    const inside = geo.here && geo.here.id === L.id;
    const known = !!save.log[sp.id];
    const el = document.createElement('div');
    el.className = 'lgItem' + (inside ? ' inside' : '');
    el.innerHTML = `<div class="lgName">${inside ? '✅ ' : ''}${L.name}</div>
      <div class="lgFish" style="color:${RARITY[sp.rarity].color}">${known ? sp.name : '???'} · ${RARITY[sp.rarity].name} · ${loc.icon} ${loc.name} · <span class="lvTag ${lockedFor(sp) ? 'locked' : ''}">${lockedFor(sp) ? '🔒' : '✔'} Lv.${levelReq(sp)}</span></div>
      <div class="lgEat">🍽 요리해 먹으면 경험치 약 1레벨분 + ${statOf(LEGEND_STAT[sp.id]).icon} ${statOf(LEGEND_STAT[sp.id]).name} 영구 +1~3 <small>(전설 보너스 ${STX(LEGEND_STAT[sp.id])}/${LEGEND_BONUS_MAX})</small></div>
      ${save.legendCaught && save.legendCaught[L.fish] ? `<div class="lgCaught">🏆 포획 완료 · ${new Date(save.legendCaught[L.fish].t).toLocaleDateString('ko-KR')} · ${save.legendCaught[L.fish].len.toFixed(1)}cm</div>` : ''}
      <div class="lgDist">${inside ? `<b>지금 이 지역 안에 있어요!</b>${(() => { const sp2 = legendFishHere(); if (!sp2) return save.loc !== L.loc ? ` · ${locationById(L.loc).icon} ${locationById(L.loc).name}에서 낚을 수 있어요` : ''; const c = legendChance(sp2); return ` · 지금 조건이면 입질 약 <b>${Math.round(1 / c)}번에 1번</b>`; })()}` : d === null ? '거리 알 수 없음' : `${near.pt.n ? near.pt.n + '까지 ' : ''}${d < 10 ? d.toFixed(1) : Math.round(d).toLocaleString()}km · ${bearingWord(me, near.pt)}쪽 (${L.pts ? `${L.pts.map((q) => q.n).join('·')} 각각 ` : ''}반경 ${L.r}km 안에서 출현)`}</div>`;
    const b = document.createElement('button');
    b.className = 'devBtn';
    b.textContent = '🛠 여기로 강제 이동';
    b.onclick = () => {
      const q = L.pts ? L.pts[0] : L;
      save.devLoc = { lat: q.lat, lon: q.lon, name: L.name };
      persist(); geo.announced = null; checkLegend(); renderLegend();
    };
    el.appendChild(b);
    list.appendChild(el);
  }
  const reset = $('devReal');
  reset.style.display = save.devLoc ? '' : 'none';
}
$('devReal').addEventListener('click', () => { delete save.devLoc; persist(); geo.announced = null; checkLegend(); renderLegend(); startGPS(); });
$('btnLegend').addEventListener('click', () => { startGPS(); openPanel('panelLegend'); });
$('legendChip').addEventListener('click', () => openPanel('panelLegend'));
$('btnAqua').addEventListener('click', () => openAquarium());
document.querySelectorAll('.panel .close').forEach((b) => b.addEventListener('click', closePanel));
window.onAndroidBack = () => {
  // cooking minigame: back cancels it before it starts, and is ignored while cooking
  const cg = document.getElementById('cookGame');
  if (cg && cg.classList.contains('show')) { cg.querySelector('.cgCancel')?.click(); return true; }
  if (photo.on) { exitPhoto(); return true; }
  if (album.i >= 0) { closeViewer(); return true; }
  if ($('ttModal').classList.contains('show')) { hideTooltipModal(); return true; }
  if ($('navMap').classList.contains('show')) { closeNavMap(); return true; }
  if (G.panel) { closePanel(); return true; }
  if (G.state === 'showcase') { finishShowcase(); return true; }
  return false;
};
window.onNativePause = () => { sound.suspend(); Haptics.stop(); persist(); };
window.onNativeResume = () => { if (save.settings.sound) sound.resume(); };
document.addEventListener('visibilitychange', () => { if (document.hidden) { persist(); Haptics.stop(); } });

// fish thumbnails: drawn a few at a time in the background and kept in local storage, so the
// encyclopedia opens at once (it used to draw every species in one go on first open)
const THUMB_KEY = 'nakssiwang-thumbs-v2-' + SPECIES.length;
const thumbs = (() => { try { return JSON.parse(localStorage.getItem(THUMB_KEY)) || {}; } catch (e) { return {}; } })();
const thumbGen = { r: null, s: null, cm: null, c: null, t: 0, failed: false };
function thumbsMissing() { return SPECIES.filter((sp) => !thumbs[sp.id]); }
function thumbStep(only) {
  const todo = only ? [only] : thumbsMissing();
  if (!todo.length || thumbGen.failed) return false;
  const T = thumbGen;
  if (!T.r) {
    T.c = document.createElement('canvas');
    T.c.width = 240; T.c.height = 120;
    try {
      T.r = new THREE.WebGLRenderer({ canvas: T.c, alpha: true, antialias: true, preserveDrawingBuffer: true });
    } catch (e) { T.failed = true; return false; }
    T.r.toneMapping = THREE.ACESFilmicToneMapping;
    T.r.setClearColor(0x000000, 0);
    T.s = new THREE.Scene();
    T.s.add(new THREE.HemisphereLight(0xffffff, 0x445566, 1.4));
    const dl = new THREE.DirectionalLight(0xffffff, 2.2);
    dl.position.set(0.4, 1, 1);
    T.s.add(dl);
    T.cm = new THREE.PerspectiveCamera(30, 2, 0.1, 10);
    T.cm.position.set(0, 0.05, 2.1);
    T.cm.lookAt(0, 0, 0);
  }
  const sp = todo[0];
  const f = createFish(sp, 100);
  f.group.scale.setScalar(1.05);
  f.group.rotation.y = Math.PI; // head to the left
  f.group.rotation.x = 0.12;
  f.inner.rotation.x = f.showRotX;
  f.uniforms.uAmp.value = 0.03;
  T.s.add(f.group);
  T.r.render(T.s, T.cm);
  thumbs[sp.id] = T.c.toDataURL('image/webp', 0.85);
  T.s.remove(f.group);
  disposeFish(f);
  const img = document.querySelector(`#dexGrid img[data-sp="${sp.id}"]`);
  if (img) img.src = thumbs[sp.id];
  if (!thumbsMissing().length) {
    try { localStorage.setItem(THUMB_KEY, JSON.stringify(thumbs)); } catch (e) { /* storage full: they are drawn again next time */ }
    T.r.dispose(); T.r.forceContextLoss(); T.r = null;
  }
  return true;
}
/** picture of a species for the info cards: a larger render framed tightly around the fish (kept for the session) */
const cardPics = {};
function thumbOf(sp) {
  if (cardPics[sp.id]) return cardPics[sp.id];
  try {
    const c = document.createElement('canvas');
    c.width = 800; c.height = 428;
    const r = new THREE.WebGLRenderer({ canvas: c, alpha: true, antialias: true, preserveDrawingBuffer: true });
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.setClearColor(0x000000, 0);
    const s = new THREE.Scene();
    s.add(new THREE.HemisphereLight(0xffffff, 0x445566, 1.4));
    const dl = new THREE.DirectionalLight(0xffffff, 2.2);
    dl.position.set(0.4, 1, 1);
    s.add(dl);
    const f = createFish(sp, 100);
    f.group.rotation.y = Math.PI; // head to the left
    f.group.rotation.x = 0.12;
    f.inner.rotation.x = f.showRotX;
    f.uniforms.uAmp.value = 0.03;
    s.add(f.group);
    f.group.updateMatrixWorld(true);
    // fit the camera to the fish so it fills the frame
    const box = new THREE.Box3().setFromObject(f.group);
    const ctr = box.getCenter(new THREE.Vector3()), size = box.getSize(new THREE.Vector3());
    const cm = new THREE.PerspectiveCamera(30, c.width / c.height, 0.01, 50);
    const t = Math.tan(THREE.MathUtils.degToRad(15));
    const dist = Math.max(size.x / (2 * t * cm.aspect), size.y / (2 * t)) / 0.9 + size.z / 2;
    cm.position.set(ctr.x, ctr.y + dist * 0.03, ctr.z + dist);
    cm.lookAt(ctr);
    r.render(s, cm);
    cardPics[sp.id] = c.toDataURL('image/webp', 0.9);
    s.remove(f.group);
    disposeFish(f);
    r.dispose(); r.forceContextLoss();
  } catch (e) { return thumbs[sp.id] || ''; }
  return cardPics[sp.id];
}
/** called every frame: draw one thumbnail now and then while nothing demanding is going on */
function updateThumbs(dt) {
  if (thumbGen.failed || !thumbsMissing().length) return;
  thumbGen.t -= dt;
  const busy = ['fight', 'bite', 'charging', 'casting', 'landing', 'legendLanding'].includes(G.state) || G.panel === 'panelAqua';
  if (thumbGen.t > 0 || busy) return;
  thumbStep();
  thumbGen.t = G.panel === 'panelDex' ? 0 : 0.35; // faster while the encyclopedia is open
}

const PLACEHOLDER = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 120"><path d="M40 60 Q90 22 150 50 L190 30 L182 60 L190 90 L150 70 Q90 98 40 60Z" fill="rgba(255,255,255,.18)"/></svg>');
function renderDex() {
  const grid = $('dexGrid');
  grid.innerHTML = '';
  const caught = SPECIES.filter((s) => save.log[s.id]).length;
  // how many of each species live in the tanks right now, and in which tanks
  const tankN = {}, tankAt = {};
  save.tanks.forEach((t, ti) => t.forEach((r) => { tankN[r.id] = (tankN[r.id] || 0) + 1; (tankAt[r.id] = tankAt[r.id] || new Set()).add(ti + 1); }));
  const inTankSp = Object.keys(tankN).length;
  $('dexCount').textContent = `${caught} / ${SPECIES.length}`;
  const legend = document.createElement('div');
  legend.className = 'dexLegend';
  legend.innerHTML = `<span class="lg tank">🐠 어항에 있음 <b>${inTankSp}종</b></span><span class="lg got">✔ 잡아 봄 <b>${caught}종</b></span><span class="lg none">◌ 아직 못 잡음 <b>${SPECIES.length - caught}종</b></span>`;
  grid.appendChild(legend);
  for (const loc of [...LOCATIONS, HIDDEN_LOC, SPECIAL_LOC]) {
    const list = SPECIES.filter((s) => s.locs[0] === loc.id || (s.locs.includes(loc.id) && !LOCATIONS.some((l) => l.id === s.locs[0])));
    const all = SPECIES.filter((s) => s.locs.includes(loc.id));
    const h = document.createElement('div');
    h.className = 'dexHead';
    h.innerHTML = `${loc.icon} ${loc.name} <small>${all.filter((s) => save.log[s.id]).length} / ${all.length} · 🐠 ${all.filter((s) => tankN[s.id]).length}</small>`;
    grid.appendChild(h);
    for (const sp of list) {
      const log = save.log[sp.id];
      const nT = tankN[sp.id] || 0;
      const r = RARITY[sp.rarity];
      const el = document.createElement('div');
      el.className = 'dexItem' + (nT ? ' inTank' : log ? ' got' : ' unknown') + (sp.special && !nT ? ' special' : '');
      el.style.setProperty('--rc', r.color);
      el.innerHTML = `<span class="dexMark">${nT ? `🐠 ×${nT}` : log ? '✔' : '◌'}</span><img data-sp="${sp.id}" src="${thumbs[sp.id] || PLACEHOLDER}" alt="">
        <div class="dn" style="color:${r.color}">${sp.name}</div>
        <div class="ds" style="color:${r.color}">${r.name}</div>
        <div class="dl">${nT ? `어항 ${[...tankAt[sp.id]].join('·')}에 ${nT}마리 · ` : ''}${log ? `최대 ${log.maxLen.toFixed(1)}cm · ${log.n}마리` : '아직 못 잡음'}</div>
        ${levelReq(sp) > 1 ? `<div class="lvReq ${lockedFor(sp) ? 'locked' : ''}">${lockedFor(sp) ? '🔒' : '✔'} Lv.${levelReq(sp)}</div>` : ''}`;
      el.addEventListener('click', () => {
        const hours = sp.hours.map(([a, b]) => `${a}~${b}시`).join(', ');
        const where = sp.locs.map((l) => locationById(l).name).join(', ');
        const lg = LEGENDS.find((l) => l.fish === sp.id);
        const rcp = RECIPES.find((x) => x.result === sp.id);
        const how = sp.special ? `🧪 ${rcp ? rcp.fish.map(spName).join(' + ') + ' + 재료' : '합성'}로 만든다${rcp && !save.recipes.includes(rcp.id) ? ' (📜 레시피 필요)' : ''}`
          : `${where} · ${ZONE_NAME[sp.zone]} · ${hours}${favoriteBait(sp) ? ` · 좋아하는 미끼 ${favoriteBait(sp).icon} ${favoriteBait(sp).name}` : ''}`;
        const status = nT ? `<b class="stTank">🐠 지금 어항 ${[...tankAt[sp.id]].join('·')}에 ${nT}마리 있어요</b>` : log ? '<b class="stGot">✔ 잡아 봤지만 지금 어항에는 없어요</b>' : '<b class="stNone">◌ 아직 못 잡았어요</b>';
        const extra = `${lg ? `<br>📍 실제 <b>${lg.name}</b> 근처에 가야만 나타난다. (🧭 전설 지도)` : ''}${sp.locs.includes('hidden') ? '<br>🌀 차원의 소용돌이 연못(히든 낚시터)에서만 나온다.' : ''}${lockedFor(sp) && !sp.special ? `<br>🔒 <b>Lv.${levelReq(sp)}</b> 이상이 되어야 입질한다. (지금 Lv.${save.char.level})` : ''}`;
        const footer = `<div class="d4note">${status}<br>${how}${log ? ` · 총 ${log.n}마리` : ''}${extra}</div>`;
        // never caught: show the species with an average-sized specimen
        const rec = log && log.best ? log.best : { id: sp.id, len: (sp.len[0] + sp.len[1]) / 2, affixes: [], ancient: false, loc: sp.locs[0], hour: 12, t: 0 };
        showTooltipModal(tooltipHTML(rec, sp, { img: thumbOf(sp), badge: log && log.best ? '🏆 최고 기록' : log ? '✔ 잡은 기록' : '📖 도감 정보 · 아직 못 잡음', footer }));
      });
      grid.appendChild(el);
    }
  }
  $('dexDetail').innerHTML = `<small>총 ${save.total}마리를 낚았어요. 물고기를 누르면 자세한 정보를 볼 수 있어요.</small>`;
}

function showTooltipModal(html, buttons) {
  const m = $('ttModal');
  m.innerHTML = `<div class="ttWrap">${html}${buttons || ''}</div>`;
  m.classList.add('show');
  m.onclick = (e) => { if (e.target === m) hideTooltipModal(); };
}
function hideTooltipModal() { $('ttModal').classList.remove('show'); }

// ---------------------------------------------------------------- map / travel
function renderMap() {
  const list = $('mapList');
  list.innerHTML = '';
  $('mapCoins').textContent = save.coins.toLocaleString();
  for (const loc of LOCATIONS) {
    const sps = SPECIES.filter((s) => s.locs.includes(loc.id));
    const got = sps.filter((s) => save.log[s.id]).length;
    const unlocked = save.unlocked.includes(loc.id);
    const here = save.loc === loc.id;
    const el = document.createElement('div');
    el.className = 'mapItem' + (here ? ' here' : '') + (unlocked ? '' : ' locked');
    el.style.background = loc.card;
    const best = sps.reduce((a, s) => (s.rarity > a.rarity ? s : a), sps[0]);
    el.innerHTML = `<div class="mi">${loc.icon}</div>
      <div class="mt"><b>${loc.name}</b>${here ? ' <span class="tag">현재 위치</span>' : ''}<br><small>${loc.desc}</small>
      <div class="mf">🐟 ${got} / ${sps.length}종 · 대표 어종: <span style="color:${RARITY[best.rarity].color}">${save.log[best.id] ? best.name : '???'}</span></div></div>`;
    const btn = document.createElement('button');
    if (here) { btn.textContent = '낚시 중'; btn.disabled = true; }
    else if (unlocked) { btn.textContent = '이동'; btn.onclick = () => travel(loc.id); }
    else {
      btn.textContent = `🔓 ${loc.price.toLocaleString()}`;
      btn.disabled = save.coins < loc.price;
      btn.onclick = () => {
        if (save.coins < loc.price) return;
        save.coins -= loc.price;
        save.unlocked.push(loc.id);
        persist();
        sound.coin();
        travel(loc.id);
      };
    }
    el.appendChild(btn);
    list.appendChild(el);
  }
  list.appendChild(hiddenMapItem());
}

// ------------------------------------------------------------ fishing points
const BONUS_TEXT = (b = {}) => [
  b.zoneShift > 0 ? '🌊 깊은 물 어종 ↑' : b.zoneShift < 0 ? '🌿 얕은 물 어종 ↑' : '',
  b.rare ? `✨ 희귀 어종 ×${b.rare}` : '',
  b.size ? `📏 대물 확률 ↑` : '',
].filter(Boolean).join(' · ') || '기본 포인트';
function spotOwned(def) { return def.kind === 'yacht' ? ownsYacht() : !def.price || save.spotsOwned.includes(save.loc + ':' + def.id); }
function renderSpots() {
  const L = locationById(save.loc);
  $('spotTitle').textContent = `${L.icon} ${L.name}`;
  $('spotCoins').textContent = save.coins.toLocaleString();
  const list = $('spotList');
  list.innerHTML = '';
  for (const s of world.spots) {
    const d = s.def;
    const here = SPOT.def.id === d.id;
    const owned = spotOwned(d);
    const el = document.createElement('div');
    el.className = 'mapItem spotItem' + (here ? ' here' : '') + (owned ? '' : ' locked');
    el.style.background = L.card;
    el.innerHTML = `<div class="mi">${d.icon}</div>
      <div class="mt"><b>${d.name}</b>${here ? ' <span class="tag">여기서 낚시 중</span>' : ''}<br><small>${d.desc || ''}</small>
      <div class="mf">${BONUS_TEXT(d.bonus)}</div></div>`;
    const btn = document.createElement('button');
    if (here) { btn.textContent = '현재'; btn.disabled = true; }
    else if (owned) { btn.textContent = d.kind === 'yacht' ? '⚓ 승선' : '이동'; btn.onclick = () => { if (d.kind === 'yacht') save.yachtStation = 'stern'; moveSpot(d.id); }; }
    else if (d.kind === 'yacht') { btn.textContent = '🛒 상점'; btn.onclick = () => openShopAt('shopYachtHead'); }
    else {
      btn.textContent = `${d.kind === 'boat' ? '🚣 대여' : '🔓'} ${d.price.toLocaleString()}`;
      btn.disabled = save.coins < d.price;
      btn.onclick = () => {
        if (save.coins < d.price) return;
        save.coins -= d.price;
        save.spotsOwned.push(save.loc + ':' + d.id);
        sound.coin();
        moveSpot(d.id);
      };
    }
    el.appendChild(btn);
    list.appendChild(el);
  }
  // with a yacht the open sea is one tap away from anywhere
  if (ownsYacht() && save.loc !== 'sea' && save.loc !== 'hidden') {
    const el = document.createElement('div');
    el.className = 'mapItem spotItem yachtGo';
    el.innerHTML = `<div class="mi">🛥️</div><div class="mt"><b>로열 오션 요트 타고 출항</b><br><small>내 요트를 타고 푸른 바다 먼바다 한가운데로 나가요.</small><div class="mf">${BONUS_TEXT(locationById('sea').spots.find((x) => x.kind === 'yacht').bonus)}</div></div>`;
    const btn = document.createElement('button');
    btn.textContent = '⚓ 출항';
    btn.onclick = () => goYacht();
    el.appendChild(btn);
    list.appendChild(el);
  }
}
function openShopAt(head) {
  openPanel('panelShop');
  setTimeout(() => $(head)?.scrollIntoView({ block: 'start' }), 50);
}
/** take the yacht out: from another place travel to the sea and board it at the stern */
function goYacht() {
  if (!ownsYacht()) return;
  save.yachtStation = 'stern';
  if (save.loc === 'sea') { if (onYacht()) { closePanel(); return; } moveSpot('yacht'); return; }
  save.spot.sea = 'yacht';
  travel('sea', null, false, '🛥️ 로열 오션 요트 출항! 먼바다 한가운데예요 · 🚶 요트 둘러보기로 선실·침실·선베드 구경', 'yacht');
}
function shopYachtSection(list) {
  const h = document.createElement('h3');
  h.className = 'shopHead'; h.id = 'shopYachtHead';
  h.textContent = '🛥️ 요트';
  list.appendChild(h);
  const el = document.createElement('div');
  el.className = 'shopItem yachtItem';
  const own = ownsYacht();
  el.innerHTML = `<div class="yachtArt">🛥️</div><div class="si"><b>로열 오션 18 요트</b> ${own ? '<small class="tag">보유 중</small>' : '<small class="tag lux">LUXURY</small>'}<br>
    <small>18m 럭셔리 모터 요트. 티크 갑판 · 마스터 침실(더블 침대) · 가죽 소파 살롱 · 대리석 갤리 · 뱃머리 선베드 · 샴페인이 준비된 선미 콕핏.</small>
    <div class="yachtFeat">🌊 먼바다 낚시 (깊은 물 · 희귀 ×1.45 · 대물 ↑) · 🚶 1인칭으로 요트 구석구석 둘러보기 · 🗺️ 어디서든 📍에서 바로 출항</div></div>`;
  const col = document.createElement('div');
  col.className = 'yachtBtns';
  const btn = document.createElement('button');
  if (own) {
    btn.textContent = '⚓ 요트로 가기';
    btn.disabled = !['ready', 'walk', 'title', 'waiting'].includes(G.state) || save.loc === 'hidden';
    btn.onclick = () => goYacht();
  } else {
    btn.textContent = `💰 ${YACHT_PRICE.toLocaleString()}`;
    btn.disabled = save.coins < YACHT_PRICE;
    btn.onclick = () => buyYacht(false);
  }
  col.appendChild(btn);
  if (DEV && !own) {
    const d = document.createElement('button');
    d.className = 'devBtn';
    d.textContent = '🧪 개발용 지급';
    d.onclick = () => buyYacht(true);
    col.appendChild(d);
  }
  el.appendChild(col);
  list.appendChild(el);
}
function buyYacht(free) {
  if (ownsYacht() || (!free && save.coins < YACHT_PRICE)) return;
  if (!free) save.coins -= YACHT_PRICE;
  save.yacht = true;
  persist();
  syncYacht();
  renderShop(); updateHud(true);
  sound.coin(); Haptics.catch();
  toast('🛥️ 로열 오션 18 요트를 샀어요! ⚓ 요트로 가기로 출항하세요', 3, 'good');
}
/** the "simulation" arrival: wireframe grid, scan sweep to textures, its own sound and haptics */
// leaving: the current place recedes into the grid (no black screen); the new place is then built behind
// the held grid frame and drawn back in. The sound covers both halves.
const DEPART_MS = 280;
function departFx() {
  // let the closed panel disappear on screen first, then start the (GPU-heavy) effect
  sim.pending = true;
  requestAnimationFrame(() => setTimeout(() => {
    sim.pending = false;
    sim.startOut(DEPART_MS / 1000 - 0.05);
    sound.simArrive(3.4 + DEPART_MS / 1000);
    Haptics.pattern([[10, 60], [120, 0], [10, 60], [2100, 0], [10, 50], [1500, 0], [60, 110]]);
  }, 0));
}
/** compile the new place's shaders and upload its textures while the held frame is shown */
async function warmScene() {
  try {
    const seen = new Set();
    scene.traverse((o) => {
      const ms = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : [];
      for (const m of ms) for (const k in m) { const v = m[k]; if (v && v.isTexture && !seen.has(v)) { seen.add(v); renderer.initTexture(v); } }
    });
    // never wait for ever: three's readiness poll dies (and never resolves) if a material changes meanwhile
    if (renderer.compileAsync) await Promise.race([renderer.compileAsync(scene, camera).catch(() => {}), new Promise((r) => setTimeout(r, 1500))]);
  } catch (e) { /* drawn (and compiled) on first use instead */ }
}
function arriveFx(withSound) {
  sim.start();
  if (!withSound) return;
  sound.simArrive(3.4);
  Haptics.pattern([[10, 60], [120, 0], [10, 60], [1500, 0], [10, 50], [1500, 0], [60, 110]]);
}
function moveSpot(id) {
  if (!['ready', 'walk', 'title', 'waiting'].includes(G.state)) { toast('지금은 이동할 수 없어요', 1.4, 'bad'); return; }
  if ((sim.active && sim.out) || sim.pending) return;
  closePanel();
  const s = world.spotById(id);
  departFx();
  sim.whenHeld().then(async () => {
   try {
    if (G.fish) { fleeFish(G.fish); G.fish = null; }
    applySpot(id);
    for (const f of ambient) { scene.remove(f.group); disposeFish(f); }
    ambient.length = 0;
    for (let i = 0; i < 7; i++) addAmbient();
    setState('ready');
    persist();
    updateHud(true);
    await warmScene();
   } catch (e) { console.error(e); }
    arriveFx(false); // always: otherwise the held mesh frame would stay on screen
    toast(s.def.kind === 'yacht' ? '🛥️ 요트에 올랐어요 · 🚶 요트 둘러보기로 선실·침실·선베드를 구경해 보세요' : `${s.def.icon} ${s.def.name}${s.def.kind === 'boat' ? ' · 노 저어 도착' : ''}`, s.def.kind === 'yacht' ? 3 : 2);
    missionEv('spot');
  });
}
$('btnSpot').addEventListener('click', () => openPanel('panelSpot'));
$('locChip').addEventListener('click', () => openPanel('panelSpot'));

function travel(id, text, portal, arriveMsg, spotId) {
  if (!['ready', 'walk', 'title', 'waiting'].includes(G.state)) { toast('지금은 이동할 수 없어요', 1.4, 'bad'); return; }
  if ((sim.active && sim.out) || sim.pending) return;
  closePanel();
  const fade = $('fade');
  const loc = locationById(id);
  // the portal keeps its own swirling fade; ordinary trips recede into the grid instead of going black
  if (portal) {
    $('fadeText').textContent = text || `${loc.icon} ${loc.name}`;
    fade.classList.add('portal', 'show');
  } else departFx();
  const ready = portal ? new Promise((r) => setTimeout(r, 1300)) : sim.whenHeld();
  ready.then(async () => {
   try {
    const hour = world.hour;
    fwx.clear();
    world.dispose();
    save.loc = id;
    world = new World(scene, loc, renderer, QNAME);
    G.wx = null; refreshWeather(true);
    world.setHour(hour);
    sound.setScene(id);
    // arriving from the map lands on the shore: the yacht or a boat is boarded from there with 📍
    // (it used to drop the angler back onto whatever vessel they last left the place from)
    // (an explicit spotId, like the yacht's ⚓ 출항, goes straight there)
    const last = save.spot[id] || 'pier', lastDef = (loc.spots || []).find((d) => d.id === last);
    applySpot(spotId || (last === 'yacht' || (lastDef && lastDef.kind === 'boat') ? 'pier' : last));
    window.__debug.world = world;
    refreshBucketFish();
    for (const f of ambient) { scene.remove(f.group); disposeFish(f); }
    ambient.length = 0;
    for (let i = 0; i < 7; i++) addAmbient();
    if (G.fish) { fleeFish(G.fish); G.fish = null; }
    setState('ready');
    persist();
    updateHud(true);
    await warmScene();
   } catch (e) { console.error(e); }
    arriveFx(!!portal); // always: otherwise the held mesh frame would stay on screen
    setTimeout(() => {
      fade.classList.remove('show', 'portal');
      if (arriveMsg) toast(arriveMsg, 3.6, 'good');
      else if (id === 'hidden') toast(`🌀 ${loc.name} · ${Math.ceil(portalLeft() / 60)}분 안에 최대한 많이! 던지자마자 물어요`, 3.2, 'good');
      else toast(`📍 ${loc.name}`, 2);
      if (id !== 'hidden') missionEv('travel');
    }, portal ? 500 : 0);
  });
}

// ------------------------------------------------------------------ aquarium
const aquarium = new Aquarium(QNAME);
let aquaDrag = null;
function openAquarium() {
  closePanel();
  G.panel = 'panelAqua';
  $('panelAqua').classList.add('show');
  document.body.classList.add('aquaOpen');
  sound.setBgMuted(true); // the aquarium is a quiet room: no birds, waves, rain or engine
  sound.setAqua(true);    // only its own gentle water and bubbles
  applyPixelRatio();
  aquarium.setFish(save.tank.map((r) => ({ sp: SPECIES.find((s) => s.id === r.id), len: r.len })));
  aquarium.setDecor(save.decorOn); aquarium.setPlants(save.plantsOff, save.tankIdx, save.plantsOwned);
  aquarium.resize(window.innerWidth, window.innerHeight);
  renderAquaList();
  renderDecorBar();
  updateZoomUI();
  sound.plop(0.6);
  // if the tank was never drawn yet, show the panel first and draw on the frame after, so the tap answers at once
  if (!aquarium.warmed) { $('aquaLoading').classList.add('show'); aquaDefer = 2; }
}
let aquaDefer = 0;
// compile the aquarium's shaders in the background while the player is fishing
let aquaWarm = { state: 'idle', key: '' };
function warmAquarium() {
  if (aquaWarm.state === 'busy' || G.panel === 'panelAqua') return;
  aquarium.setFish(save.tank.map((r) => ({ sp: SPECIES.find((s) => s.id === r.id), len: r.len })));
  aquarium.setDecor(save.decorOn); aquarium.setPlants(save.plantsOff, save.tankIdx, save.plantsOwned);
  const key = aquarium.fishKey + '#' + aquarium.decorKey;
  if (aquaWarm.key === key && aquaWarm.state === 'done') return;
  aquaWarm.state = 'busy';
  aquarium.resize(window.innerWidth, window.innerHeight);
  aquarium.precompile(renderer).then(() => { aquaWarm.state = 'draw'; aquaWarm.key = key; });
}
// decoration drawer inside the aquarium: switch owned items on and off
function renderDecorBar() {
  const bar = $('decorList');
  bar.innerHTML = '';
  const head = (html) => { const h = document.createElement('div'); h.className = 'decorEmpty'; h.innerHTML = html; bar.appendChild(h); };
  // plants: every tank has them all; pick which ones grow in this tank
  const plants = [...PLANTS, ...SHOP_PLANTS.filter((p) => save.plantsOwned.includes(p.id))];
  const nOn = plants.filter((p) => !save.plantsOff.includes(p.id)).length;
  head(`<b>어항 ${save.tankIdx + 1}</b> 꾸미기 · 어항마다 따로 배치돼요<br>🌱 <b>수초</b> <small>(${nOn}/${plants.length})</small>`);
  for (const pl of plants) {
    const on = !save.plantsOff.includes(pl.id);
    const b = document.createElement('button');
    b.className = 'decorChip plantChip' + (on ? ' on' : '');
    b.innerHTML = `<span>${pl.icon}</span>${pl.name}`;
    b.onclick = () => {
      save.plantsOff = on ? [...save.plantsOff, pl.id] : save.plantsOff.filter((x) => x !== pl.id);
      aquarium.setPlants(save.plantsOff, save.tankIdx, save.plantsOwned);
      persist(); renderDecorBar(); sound.plop(0.4); Haptics.tick();
    };
    bar.appendChild(b);
  }
  const owned = DECOR.filter((d) => save.decorOwned.includes(d.id));
  if (!owned.length) { head('🛒 상점의 <b>어항 꾸미기</b>에서 용품을 사면 여기서 배치할 수 있어요'); return; }
  head('🏺 <b>장식</b>');
  for (const d of owned) {
    const on = save.decorOn.includes(d.id);
    const b = document.createElement('button');
    b.className = 'decorChip' + (on ? ' on' : '');
    b.innerHTML = `<span>${d.icon}</span>${d.name}`;
    b.onclick = () => {
      save.decorOn = on ? save.decorOn.filter((x) => x !== d.id) : [...save.decorOn, d.id];
      aquarium.setDecor(save.decorOn); aquarium.setPlants(save.plantsOff, save.tankIdx, save.plantsOwned);
      persist(); renderDecorBar(); sound.plop(0.5); Haptics.tick();
    };
    bar.appendChild(b);
  }
}
$('btnDecor').addEventListener('click', () => { $('decorDrawer').classList.toggle('show'); renderDecorBar(); });

function renderAquaList() {
  $('aquaCount').textContent = ''; // counts are on the tank tabs
  const tabs = $('aquaTabs');
  tabs.innerHTML = '';
  save.tanks.forEach((t, i) => {
    const b = document.createElement('button');
    b.className = 'aquaTab' + (i === save.tankIdx ? ' on' : '') + (t.length >= TANK_CAP ? ' full' : '');
    b.innerHTML = `어항 ${i + 1} <small>${t.length}/${TANK_CAP}</small>`;
    b.onclick = () => { if (i === save.tankIdx) return; save.tankIdx = i; persist(); sound.plop(0.5); refreshAqua(); };
    tabs.appendChild(b);
  });
  if (save.tanks.length < TANK_PRICES.length) {
    const b = document.createElement('button');
    b.className = 'aquaTab add';
    b.innerHTML = `＋ 어항 추가 <small>💰 ${TANK_PRICES[save.tanks.length].toLocaleString()}</small>`;
    b.onclick = () => buyTank();
    tabs.appendChild(b);
  }
  const list = $('aquaList');
  list.innerHTML = save.tank.length ? '' : '<div class="aquaEmpty">아직 어항이 비어 있어요. 물고기를 잡으면 "어항에 넣기"를 눌러보세요!</div>';
  save.tank.forEach((rec, i) => {
    const sp = SPECIES.find((s) => s.id === rec.id);
    const b = document.createElement('button');
    b.className = 'aquaChip';
    b.style.setProperty('--rc', RARITY[sp.rarity].color);
    b.innerHTML = `${rec.ancient ? '⚜ ' : ''}${sp.name} <small>${rec.len.toFixed(0)}cm</small>`;
    b.onclick = () => showTankFish(i);
    list.appendChild(b);
  });
}
function showTankFish(i) {
  const rec = save.tank[i];
  if (!rec) return;
  const sp = SPECIES.find((s) => s.id === rec.id);
  const ap = appraise(rec, sp);
  showTooltipModal(tooltipHTML(rec, sp, { img: thumbOf(sp) }), `<div class="d4btns">
    <button class="d4btn gold" id="tankSell">판매 <b>+${ap.value.toLocaleString()}</b></button>
    <button class="d4btn" id="tankRelease">🌊 방생하기</button></div>`);
  $('tankSell').onclick = () => { save.tank.splice(i, 1); save.coins += ap.value; persist(); sound.coin(); hideTooltipModal(); refreshAqua(); updateHud(true); };
  $('tankRelease').onclick = () => { save.tank.splice(i, 1); persist(); sound.splash(0.5); hideTooltipModal(); refreshAqua(); toast(`${sp.name}을(를) 놓아주었어요`, 1.6); };
}
function buyTank() {
  const n = save.tanks.length;
  if (n >= TANK_PRICES.length) return;
  const price = TANK_PRICES[n];
  if (save.coins < price) { toast(`코인이 부족해요 (💰 ${price.toLocaleString()} 필요)`, 1.8, 'bad'); return; }
  save.coins -= price;
  save.tanks.push([]);
  save.tankDecor.push([]);
  save.tankPlantsOff.push([]);
  if (G.panel === 'panelAqua') save.tankIdx = n;
  persist(); sound.coin(); Haptics.catch(); updateHud(true);
  toast(`🐠 어항 ${n + 1}을(를) 샀어요! 물고기 ${TANK_CAP}마리를 더 키울 수 있어요`, 2.2, 'good');
  if (G.panel === 'panelAqua') refreshAqua();
  if (G.panel === 'panelShop') renderShop();
}
function refreshAqua() {
  aquarium.setFish(save.tank.map((r) => ({ sp: SPECIES.find((s) => s.id === r.id), len: r.len })));
  aquarium.setDecor(save.decorOn); aquarium.setPlants(save.plantsOff, save.tankIdx, save.plantsOwned);
  renderAquaList();
  renderDecorBar();
}
const aquaView = $('aquaView');
// one finger: look around the tank · two fingers: pinch to zoom onto a spot, drag to pan
const aquaPtrs = new Map();
let aquaPinch = null;
const ndc = (x, y) => [(x / window.innerWidth) * 2 - 1, -(y / window.innerHeight) * 2 + 1];
function pinchInfo() {
  const [a, b] = [...aquaPtrs.values()];
  return { d: Math.hypot(a.x - b.x, a.y - b.y), cx: (a.x + b.x) / 2, cy: (a.y + b.y) / 2 };
}
function updateZoomUI() { $('aquaZoomVal').textContent = '×' + aquarium.zoomLevel.toFixed(1); }
aquaView.addEventListener('pointerdown', (e) => {
  aquaView.setPointerCapture(e.pointerId);
  aquaPtrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (aquaPtrs.size === 2) { aquaPinch = pinchInfo(); aquaDrag = null; }
  else if (aquaPtrs.size === 1) aquaDrag = { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, t: performance.now() };
});
aquaView.addEventListener('pointermove', (e) => {
  const pt = aquaPtrs.get(e.pointerId);
  if (!pt) return;
  pt.x = e.clientX; pt.y = e.clientY;
  if (aquaPinch && aquaPtrs.size >= 2) {
    const now = pinchInfo();
    const [nx, ny] = ndc(now.cx, now.cy);
    aquarium.zoom(aquaPinch.d / Math.max(20, now.d) - 1, nx, ny);
    aquarium.pan(now.cx - aquaPinch.cx, now.cy - aquaPinch.cy, window.innerHeight);
    aquaPinch = now;
    updateZoomUI();
    return;
  }
  if (!aquaDrag) return;
  aquarium.rotate((e.clientX - aquaDrag.x) / Math.sqrt(aquarium.zoomLevel), (e.clientY - aquaDrag.y) / Math.sqrt(aquarium.zoomLevel));
  aquaDrag.x = e.clientX; aquaDrag.y = e.clientY;
});
const aquaUp = (e) => {
  if (aquaDrag && aquaPtrs.size === 1 && Math.hypot(e.clientX - aquaDrag.sx, e.clientY - aquaDrag.sy) < 8) {
    const idx = aquarium.pick(...ndc(e.clientX, e.clientY));
    if (idx >= 0) showTankFish(idx);
  }
  aquaPtrs.delete(e.pointerId);
  if (aquaPtrs.size < 2) aquaPinch = null;
  if (aquaPtrs.size === 0) aquaDrag = null;
  else if (aquaPtrs.size === 1) { const p = [...aquaPtrs.values()][0]; aquaDrag = { x: p.x, y: p.y, sx: -999, sy: -999 }; } // keep looking, no tap
};
aquaView.addEventListener('pointerup', aquaUp);
aquaView.addEventListener('pointercancel', aquaUp);
aquaView.addEventListener('wheel', (e) => { aquarium.zoom(e.deltaY * 0.001, ...ndc(e.clientX, e.clientY)); updateZoomUI(); e.preventDefault(); }, { passive: false });
aquaView.addEventListener('dblclick', (e) => {
  // double tap: jump in on that spot, or back out when already close
  if (aquarium.zoomLevel > 2.2) aquarium.resetView(); else aquarium.zoom(-0.5, ...ndc(e.clientX, e.clientY));
  updateZoomUI();
});
$('aquaZoomIn').addEventListener('click', () => { aquarium.zoom(-0.25); updateZoomUI(); });
$('aquaZoomOut').addEventListener('click', () => { aquarium.zoom(0.3); updateZoomUI(); });
$('aquaZoomReset').addEventListener('click', () => { aquarium.resetView(); updateZoomUI(); });

function renderShop() {
  const list = $('shopList');
  list.innerHTML = '';
  $('shopCoins').textContent = save.coins.toLocaleString();
  shopYachtSection(list);
  const rh = document.createElement('h3');
  rh.className = 'shopHead'; rh.id = 'shopRodHead';
  rh.textContent = `🎣 낚싯대 (${RODS.length}종)`;
  list.appendChild(rh);
  for (const r of [...RODS].sort((a, b) => (a.lv - b.lv) || (a.price - b.price))) {
    const owned = save.owned.includes(r.id);
    const lvOk = save.char.level >= (r.lv || 1);
    const eq = save.rod === r.id;
    const el = document.createElement('div');
    el.className = 'shopItem' + (eq ? ' equipped' : '');
    el.innerHTML = `<div class="rodSwatch" style="background:${r.color};${r.glow ? `box-shadow:0 0 10px ${r.glow}` : ''}"></div>
      <div class="si"><b>${r.name}</b> <small class="tag ${lvOk ? '' : 'lvLock'}">${lvOk ? '' : '🔒 '}Lv.${r.lv || 1}</small> <small class="tag tierTag">${['입문', '중급', '상급', '최상급'][r.tier]}</small><br><small>${r.desc}</small><br>
      <small>힘 ${'■'.repeat(Math.round(r.power * 1.4))} · 릴 속도 ${r.reel.toFixed(1)} · 내구 ${'■'.repeat(Math.round(r.tolerance * 5))}</small></div>`;
    const btn = document.createElement('button');
    if (eq) { btn.textContent = '장착 중'; btn.disabled = true; }
    else if (owned) { btn.textContent = '장착'; btn.onclick = () => equipRod(r.id); }
    else {
      btn.textContent = lvOk ? `💰 ${r.price.toLocaleString()}` : `🔒 Lv.${r.lv} 필요`;
      btn.disabled = !lvOk || save.coins < r.price;
      btn.onclick = () => {
        if (save.coins < r.price || !lvOk) return;
        save.coins -= r.price; save.owned.push(r.id); save.rod = r.id;
        applySettings(); persist(); renderShop(); updateHud(true); updateInvBtn(); sound.coin(); Haptics.catch();
        toast(`🎒 ${r.name}을(를) 인벤토리에 넣었어요 · 🎒 버튼으로 언제든 바꿀 수 있어요`, 2.6);
      };
    }
    el.appendChild(btn);
    list.appendChild(el);
  }
  const hb = document.createElement('h3');
  hb.className = 'shopHead'; hb.id = 'shopBaitHead';
  hb.innerHTML = `🪱 미끼 <small style="font-weight:400;opacity:.7;font-size:12px">· 가격은 매일 바뀌어요</small> <button class="mkOpen" id="shopMk">📈 시세 · 되팔기</button>`;
  list.appendChild(hb);
  hb.querySelector('#shopMk').onclick = () => openPanel('panelMarket');
  for (const b of BAITS) {
    const eq = save.bait === b.id;
    const left = baitLeft(b);
    const el = document.createElement('div');
    el.className = 'shopItem decorItem' + (eq ? ' equipped' : '');
    el.innerHTML = `<div class="decorIcon">${b.icon}</div>
      <div class="si"><b>${b.name}</b> <small class="tag">${b.id === 'worm' ? '무제한' : b.reusable ? (baitOwned(b) ? '보유' : '영구') : `보유 ${left.toLocaleString()} / ${BAIT_MAX.toLocaleString()}개`}</small><br><small>${b.desc}</small><br><small class="good">잘 무는 어종: ${b.good}</small></div>`;
    const box = document.createElement('div');
    box.className = 'btnCol';
    if (b.price && !(b.reusable && baitOwned(b))) {
      const buy = document.createElement('button');
      const pr = priceOn(b, mkTick()), ch = changePct(b, mkTick()), full = mkRoom(b) < 1;
      buy.innerHTML = full ? `최대 보유<small class="mkCh">${BAIT_MAX.toLocaleString()}개</small>` : `💰 ${pr.toLocaleString()}${b.reusable ? '' : ` · ${b.pack}개`}<small class="mkCh ${ch >= 0 ? 'up' : 'dn'}">${ch >= 0 ? '▲' : '▼'}${Math.abs(ch).toFixed(1)}%</small>`;
      buy.disabled = full || save.coins < pr;
      buy.onclick = () => {
        if (save.coins < pr) return;
        if (!mkBuyLots(b, 1)) return;
        if (canSwapBait()) save.bait = b.id;
        persist(); renderShop(); updateHud(true); updateBaitBtn(); sound.coin(); Haptics.catch();
        toast(`${b.icon} ${b.name}${b.reusable ? '' : ` ${b.pack}개`}를 샀어요${save.bait === b.id ? ' · 바로 끼웠어요' : ''}`, 2, 'good');
      };
      box.appendChild(buy);
    }
    if (baitOwned(b)) {
      const use = document.createElement('button');
      use.textContent = eq ? '사용 중' : '끼우기';
      use.disabled = eq;
      use.onclick = () => setBait(b.id);
      box.appendChild(use);
    }
    el.appendChild(box);
    list.appendChild(el);
  }
  shopOutfitSection(list);
  shopCookSection(list);
  shopFireworksSection(list);
  const h = document.createElement('h3');
  h.className = 'shopHead';
  h.textContent = '🐠 어항';
  list.appendChild(h);
  {
    const n = save.tanks.length, maxed = n >= TANK_PRICES.length;
    const el = document.createElement('div');
    el.className = 'shopItem decorItem';
    el.innerHTML = `<div class="decorIcon">🐠</div>
      <div class="si"><b>어항 추가</b> <small class="tag">보유 ${n}개</small><br><small>어항 하나에 물고기 ${TANK_CAP}마리까지 넣을 수 있어요. 어항 화면 위쪽 탭으로 바꿔 볼 수 있어요. (최대 ${TANK_PRICES.length}개)</small></div>`;
    const btn = document.createElement('button');
    btn.textContent = maxed ? '최대 보유' : `💰 ${TANK_PRICES[n].toLocaleString()}`;
    btn.disabled = maxed || save.coins < TANK_PRICES[n];
    btn.onclick = () => buyTank();
    el.appendChild(btn);
    list.appendChild(el);
  }
  const h2 = document.createElement('h3');
  h2.className = 'shopHead';
  h2.textContent = '🎨 어항 꾸미기';
  list.appendChild(h2);
  if (save.tanks.length > 1) {
    // which tank the decorations below go into (each tank is decorated on its own)
    const pick = document.createElement('div');
    pick.className = 'tankPick';
    pick.innerHTML = '<span>꾸밀 어항:</span>';
    save.tanks.forEach((t, i) => {
      const b = document.createElement('button');
      b.className = 'aquaTab' + (i === save.tankIdx ? ' on' : '');
      b.innerHTML = `어항 ${i + 1} <small>${save.tankDecor[i].length}개 배치</small>`;
      b.onclick = () => { save.tankIdx = i; persist(); sound.click(); renderShop(); setTimeout(warmAquarium, 300); };
      pick.appendChild(b);
    });
    list.appendChild(pick);
  }
  for (const d of DECOR) {
    const owned = save.decorOwned.includes(d.id);
    const el = document.createElement('div');
    el.className = 'shopItem decorItem' + (owned ? ' equipped' : '');
    el.innerHTML = `<div class="decorIcon">${d.icon}</div>
      <div class="si"><b>${d.name}</b>${d.theme ? ' <small class="tag">테마</small>' : ''}<br><small>${d.desc}</small></div>`;
    const btn = document.createElement('button');
    if (owned) {
      const on = save.decorOn.includes(d.id);
      const tn = save.tanks.length > 1 ? ` ${save.tankIdx + 1}` : '';
      btn.textContent = on ? `어항${tn}에 배치됨` : `어항${tn}에 놓기`;
      btn.onclick = () => {
        save.decorOn = on ? save.decorOn.filter((x) => x !== d.id) : [...save.decorOn, d.id];
        persist(); renderShop(); sound.click(); setTimeout(warmAquarium, 300);
      };
    } else {
      btn.textContent = `💰 ${d.price.toLocaleString()}`;
      btn.disabled = save.coins < d.price;
      btn.onclick = () => {
        if (save.coins < d.price) return;
        save.coins -= d.price;
        save.decorOwned.push(d.id);
        save.decorOn.push(d.id); // bought items go straight into the tank
        persist(); renderShop(); updateHud(true); sound.coin(); Haptics.catch();
        toast(`${d.icon} ${d.name}을(를) 어항${save.tanks.length > 1 ? ' ' + (save.tankIdx + 1) : ''}에 놓았어요 · 🐠 어항에서 확인하세요`, 2.2, 'good');
        setTimeout(warmAquarium, 300);
      };
    }
    el.appendChild(btn);
    list.appendChild(el);
  }
  const ph = document.createElement('h3');
  ph.className = 'shopHead';
  ph.innerHTML = '🌱 수초 <small style="font-weight:400;opacity:.7;font-size:12px">· 산 어항에 바로 심겨요. 다른 어항은 🎨 꾸미기에서 켜세요</small>';
  list.appendChild(ph);
  const tn = save.tanks.length > 1 ? ` ${save.tankIdx + 1}` : '';
  for (const pl of SHOP_PLANTS) {
    const owned = save.plantsOwned.includes(pl.id);
    const el = document.createElement('div');
    el.className = 'shopItem decorItem' + (owned ? ' equipped' : '');
    el.innerHTML = `<div class="decorIcon">${pl.icon}</div><div class="si"><b>${pl.name}</b> <small class="tag">수초</small><br><small>${pl.desc}</small></div>`;
    const btn = document.createElement('button');
    if (owned) {
      const on = !save.plantsOff.includes(pl.id);
      btn.textContent = on ? `어항${tn}에 심음` : `어항${tn}에 심기`;
      btn.onclick = () => {
        save.plantsOff = on ? [...save.plantsOff, pl.id] : save.plantsOff.filter((x) => x !== pl.id);
        persist(); renderShop(); sound.click(); setTimeout(warmAquarium, 300);
      };
    } else {
      btn.textContent = `💰 ${pl.price.toLocaleString()}`;
      btn.disabled = save.coins < pl.price;
      btn.onclick = () => {
        if (save.coins < pl.price) return;
        save.coins -= pl.price;
        save.plantsOwned.push(pl.id);
        // planted in the tank being decorated; in the other tanks it starts switched off
        save.tankPlantsOff.forEach((off, i) => { if (i !== save.tankIdx && !off.includes(pl.id)) off.push(pl.id); });
        persist(); renderShop(); updateHud(true); sound.coin(); Haptics.catch();
        toast(`${pl.icon} ${pl.name}을(를) 어항${tn}에 심었어요 · 🐠 어항에서 확인하세요`, 2.2, 'good');
        setTimeout(warmAquarium, 300);
      };
    }
    el.appendChild(btn);
    list.appendChild(el);
  }
}

function useRealTime() { return !DEV || save.settings.timeMode !== 'manual'; }
function renderSettings() {
  const s = save.settings;
  $('setWeather').value = save.wxForce || '';
  $('setRealTime').checked = useRealTime();
  $('setHour').value = world.hour;
  $('setHour').disabled = useRealTime();
  $('setHourVal').textContent = useRealTime() ? '실제 시간' : $('clock').textContent;
  $('setVib').checked = s.vib;
  $('setVibStr').value = s.vibStrength;
  $('setSound').checked = s.sound;
  $('setSensors').checked = s.sensors;
  $('setSaver').checked = !!s.saver;
  $('setSens').value = s.sens;
  $('setQuality').value = QNAME;
  const on = sensorsOn();
  $('sensorStatus').textContent = !s.sensors ? '📴 모션 센서 꺼짐 · 터치 조작 사용 (센서 전원도 꺼져 배터리를 아껴요)' : on ? `✅ 모션 센서 감지됨 (${input.mode === 'native' ? '안드로이드 네이티브' : '브라우저'})` : '⚠ 모션 센서를 찾을 수 없어 터치 조작을 사용합니다';
}
$('setVib').addEventListener('change', (e) => { save.settings.vib = e.target.checked; applySettings(); persist(); if (e.target.checked) Haptics.bite(); });
$('setVibStr').addEventListener('input', (e) => { save.settings.vibStrength = +e.target.value; applySettings(); });
$('setVibStr').addEventListener('change', () => { persist(); Haptics.buzz(120, 255); });
$('setSound').addEventListener('change', (e) => { save.settings.sound = e.target.checked; applySettings(); persist(); });
$('setSensors').addEventListener('change', (e) => { save.settings.sensors = e.target.checked; applySettings(); persist(); renderSettings(); });
$('setSaver').addEventListener('change', (e) => { save.settings.saver = e.target.checked; applySettings(); applyPixelRatio(); persist(); toast(e.target.checked ? '🔋 배터리 절약: 30fps' : '⚡ 부드럽게: 최대 60fps', 1.6); });
$('setSens').addEventListener('input', (e) => { save.settings.sens = +e.target.value; applySettings(); persist(); });
$('setQuality').addEventListener('change', (e) => {
  save.settings.quality = e.target.value;
  persist();
  location.reload();
});
$('btnCalib').addEventListener('click', () => { input.calibrate(); toast('현재 자세를 기준으로 보정했어요', 1.6, 'good'); Haptics.tick(); });
$('setWeather').innerHTML = '<option value="">자동 (10분마다 랜덤)</option>' + Object.values(WEATHERS).map((w) => `<option value="${w.id}">${w.icon} ${w.name}</option>`).join('');
$('setWeather').addEventListener('change', (e) => { save.wxForce = e.target.value || null; persist(); refreshWeather(false); });
$('setRealTime').addEventListener('change', (e) => {
  save.settings.timeMode = e.target.checked ? 'real' : 'manual';
  if (e.target.checked) world.setHour(realHour());
  persist(); updateHud(true); renderSettings();
});
$('setHour').addEventListener('input', (e) => {
  if (useRealTime()) return;
  world.setHour(+e.target.value);
  updateHud(true);
  $('setHourVal').textContent = $('clock').textContent;
});
$('setHour').addEventListener('change', () => persist());
$('btnRest').addEventListener('click', () => {
  if (useRealTime()) save.settings.timeMode = 'manual';
  world.setHour(world.hour + 3);
  persist();
  updateHud(true);
  toast(`3시간 휴식… ${hourLabel(world.hour)}이 되었어요`, 2);
  closePanel();
});
$('btnTestVib').addEventListener('click', () => Haptics.bite());
// full reset: an in-app confirmation (no browser dialog), the real button unlocks after 3 seconds
let resetTimer = 0;
function closeResetAsk() { clearInterval(resetTimer); $('resetZone').classList.remove('ask'); }
$('btnReset').addEventListener('click', () => {
  const yes = $('btnResetYes');
  let n = 3;
  yes.disabled = true; yes.textContent = `정말 초기화 (${n})`;
  $('resetZone').classList.add('ask');
  requestAnimationFrame(() => $('resetConfirm').scrollIntoView({ block: 'nearest', behavior: 'smooth' }));
  Haptics.tick();
  clearInterval(resetTimer);
  resetTimer = setInterval(() => {
    n--;
    if (n > 0) { yes.textContent = `정말 초기화 (${n})`; return; }
    clearInterval(resetTimer);
    yes.disabled = false; yes.textContent = '정말 초기화';
  }, 1000);
});
$('btnResetNo').addEventListener('click', closeResetAsk);
$('btnResetYes').addEventListener('click', () => {
  if ($('btnResetYes').disabled) return;
  wiping = true; // nothing may write the old save back while the page reloads
  try {
    const keys = [];
    for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.startsWith('nakssiwang')) keys.push(k); }
    keys.forEach((k) => localStorage.removeItem(k));
    sessionStorage.clear();
    if (window.indexedDB) indexedDB.deleteDatabase('nakssiwang-album');
  } catch (e) { /* ignore */ }
  Haptics.stop();
  location.reload();
});

// ============================================================ main loop
let last = performance.now();
let saveT = 0;
let clockT = 0;
let sndHourT = 0;
// ---- power: frame budget
// Battery saver (default on): 30 fps everywhere. Otherwise 60 fps at most (phones with 90/120 Hz
// screens would otherwise draw twice as often for no visible gain), 30 fps while just waiting.
let shadowN = 0, panelDrawn = false;
// the bait button shows a still picture of the current bait, redrawn only when the bait (or the button size) changes
let baitShotKey = '';
function updateBaitShot() {
  const el = $('baitView');
  const rc = el.getBoundingClientRect();
  if (rc.width < 4 || rc.height < 4) return; // hidden right now
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const key = save.bait + ':' + Math.round(rc.width) + 'x' + Math.round(rc.height) + '@' + dpr;
  if (key === baitShotKey) return;
  baitShotKey = key;
  const cv = baitClose.snapshot(renderer, save.bait, rc.width * dpr, rc.height * dpr);
  el.replaceChildren(cv);
}
function targetFps() {
  // the aquarium is a slow, calm view: 30 fps is plenty (24 with the battery saver)
  if (G.panel === 'panelAqua') return save.settings.saver ? 24 : 30;
  if (sim.active) return 60;
  if (save.settings.saver) return 30;
  return ['fight', 'charging', 'casting', 'walk', 'drive', 'legendLanding', 'bite', 'retrieve'].includes(G.state) ? 60 : 30;
}
function frame(now) {
  requestAnimationFrame(frame);
  if (document.hidden) { last = now; return; }
  if (now - last < 1000 / targetFps() - 3) return; // skip this vsync, nothing is drawn
  const rdt = Math.min(0.05, (now - last) / 1000);
  last = now;
  // slow motion during the legendary leap (the cinematic itself runs on real time)
  G.timeScale = G.timeScale ?? 1;
  const dt = rdt * G.timeScale;
  if (SPOT) trackDry(rdt);
  input.update(dt);
  const paused = G.panel !== null;
  let hourAdv = G.state === 'title' || paused ? 0 : dt / HOUR_SECONDS;
  if (useRealTime()) {
    hourAdv = 0;
    clockT -= rdt;
    if (clockT <= 0) { clockT = 2; world.setHour(realHour()); }
  }
  world.update(dt, hourAdv);
  world.updateWeatherFx(camera, renderer.domElement.height);
  if ((sndHourT -= rdt) <= 0) { sndHourT = 5; sound.setHour(world.hour); }
  if (!paused) update(G.state === 'legendLanding' ? rdt : dt);
  updateCamera(rdt, world.time);
  updateAmbient(dt);
  updateFleeing(dt);
  updateRodAndLine(dt);
  updateThumbs(dt);
  fx.update(dt, world);
  lfx.update(dt, camera.position);
  if (fwx.busy) fwx.update(rdt, renderer.domElement.height, camera.fov, camera);
  updateFireworksBtn();
  if (toastTimer > 0) { toastTimer -= dt; if (toastTimer <= 0) $('toast').classList.remove('show'); } // keeps its style class while it fades out
  updateHud(false);
  updatePortal();
  saveT += dt;
  if (saveT > 20) { saveT = 0; persist(); }
  if (G.panel === 'panelAqua') {
    aquarium.update(dt);
    if (aquaDefer > 0) aquaDefer--;
    else {
      // only the fish's shadows move: refresh the shadow map every other frame
      if (++shadowN >= 2 || !aquarium.shadowed) { shadowN = 0; renderer.shadowMap.needsUpdate = true; aquarium.shadowed = true; }
      aquarium.render(renderer);
      $('aquaLoading').classList.remove('show');
    }
  } else {
    // one invisible draw of the (pre-compiled) tank uploads its textures; the world frame below overwrites it
    if (aquaWarm.state === 'draw' && !['fight', 'bite', 'charging', 'casting'].includes(G.state)) {
      renderer.shadowMap.needsUpdate = true;
      aquarium.render(renderer);
      aquaWarm.state = 'done';
      panelDrawn = false;
    }
    // a full-screen panel (shop, inventory, dex...) covers the world: keep its last frame instead of redrawing it
    const covered = (G.panel !== null && G.state !== 'title') || cookGameOn();
    placeBucketTag();
    if (!covered || !panelDrawn) {
      // shadows: every frame in fast action, otherwise every 3rd frame (trees and terrain never move)
      if (!save.settings.saver && ['fight', 'casting', 'walk', 'drive'].includes(G.state)) renderer.shadowMap.needsUpdate = true;
      else if (++shadowN >= 3 || panelDrawn !== covered) { shadowN = 0; renderer.shadowMap.needsUpdate = true; }
      if (sim.holding) sim.render(renderer, scene, camera);
      else {
        hookMirror();
        world.prerender(renderer, camera, (on) => { avatar.setReflect(on); if (fwx.n) fwx.points.visible = fwx.refl.visible = !on; });
        avatar.setReflect(G.state === 'drive' || G.state === 'bed' || (tp.blend > 0 && camera.position.distanceTo(tp.head) > 0.7), G.state === 'bed'); // third person: the body is seen for real; in bed the body but not the head
        if (!(sim.active && !covered && sim.render(renderer, scene, camera))) renderer.render(scene, camera);
        if (photo.req) takePhotoNow();
      }
      panelDrawn = covered;
    }
    updateBaitShot();
  }
  watchFps(dt);
}

// the bathroom mirror on the yacht: re-rendered only while the camera is close in front of it, and it
// shows the angler in full (head and all) even when the camera is too close for the body to be drawn
let mirrorOf = null;
const _mirP = new THREE.Vector3();
function hookMirror() {
  const y = world.yachtSpot && world.yachtSpot.prop;
  if (!y || mirrorOf === y) return;
  mirrorOf = y;
  y.traverse((o) => {
    if (!o.userData.isMirror) return;
    let saved = null;
    o.userData.live = (cam) => G.state !== 'drive' && onYacht() && o.getWorldPosition(_mirP).distanceTo(cam.position) < 3.2;
    o.userData.before = () => { saved = avatar.reflectState.slice(); avatar.setReflect(true, false); };
    o.userData.after = () => { if (saved) avatar.setReflect(...saved); };
  });
}

// drop the graphics quality one step if the phone cannot keep up
let fpsT = 0, fpsN = 0, slowStreak = 0;
function watchFps(dt) {
  if (G.panel !== null || document.hidden) return;
  fpsT += dt; fpsN++;
  if (fpsT < 4) return;
  const fps = fpsN / fpsT;
  fpsT = 0; fpsN = 0;
  slowStreak = fps < targetFps() * 0.8 ? slowStreak + 1 : 0;
  if (slowStreak >= 2 && ['title', 'ready', 'walk', 'waiting'].includes(G.state) && QNAME !== 'low' && !save.settings.qualityLocked && !window.__debug.noAutoQuality) {
    save.settings.quality = QNAME === 'high' ? 'medium' : 'low';
    save.settings.qualityLocked = true; // only once, so the player's later choice sticks
    persist();
    location.reload();
  }
}
setState('title');
updateHud(true);
if (save.devLoc) setTimeout(checkLegend, 1500);
requestAnimationFrame(frame);
// the loading screen stays until the shaders are compiled and the first frames are drawn, so the
// title screen answers at once instead of freezing under the first-frame work
(async () => {
  const bs = window.bootStage || (() => {});
  bs('그래픽 준비 중…', 80);
  await new Promise((r) => setTimeout(r, 30));
  await warmScene();
  bs('거의 다 됐어요…', 94);
  // let a few real frames go by (the first ones upload buffers and shadow maps)
  await new Promise((r) => { let n = 0; const f = () => (++n >= 4 ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); });
  bs('준비 완료!', 100);
  setTimeout(() => {
    const el = $('bootLoad');
    if (!el) return;
    el.classList.add('done');
    clearInterval(window.__bootTips);
    setTimeout(() => el.remove(), 600);
  }, 450);
  setTimeout(warmAquarium, 2500);
})();

// debugging / automated testing hooks
let pickSpeciesOverride = null;
window.__debug = {
  toast,
  driveSim: (sec) => { const out = []; for (let t = 0; t < sec && G.state === 'drive'; t += 0.05) { updateDrive(0.05); if (Math.round(t * 20) % 40 === 0) { const c = world.yachtSpot.yachtCenter; out.push([c.x | 0, c.z | 0, +drive.v.toFixed(1), nav.auto ? nav.auto.i : -1]); } } return out; },
  tp, drive, nav, updateClimb: (dt) => updateClimb(dt), startAuto: (x, z) => startAuto(x, z), seaChart: () => seaChart(), startDrive: () => startDrive(), stopDrive: () => stopDrive(),
  yacht: () => buyYacht(true), goYacht: () => goYacht(), takeShower: () => takeShower(), shower, lieDown: () => lieDown(), getUp: () => getUp(), sleepNow: () => sleepNow(), bed,
  yachtLocal: (x, z) => yachtLocal(x, z), yachtWorld: (x, z) => yachtWorld(x, z), CAMERA_POS,
  setWeather: (id) => { save.wxForce = id || null; refreshWeather(false); }, wx: () => G.wx,
  missionEv: (e, d) => missionEv(e, d),
  renderCook: () => renderCook(),
  curBait, useBait, setBait, setState: (s) => setState(s),
  look,
  moveSpot: (id) => moveSpot(id),
  get spot() { return SPOT; },
  walk, startWalk, stopWalk, walkGround, walkTo, climb, startClimb, ladderHere, tapRay, sitDown, standUp, seat, nearSeat,
  terrainHeight, teleport: (x, z) => { CAMERA_POS.x = x; CAMERA_POS.z = z; },
  avatar, renderer, scene, camera, sound, sim, photo, album, openAlbum, viewPhoto, renderAlbum, wearOutfit, dress: (id) => dress(avatar, outfitById(id)),
  colliders: () => [...world.colGrid.values()].flat(),
  G, input, world, save,
  pacing: () => ({ waits: Array.from({ length: 4000 }, biteWait), heat: spotHeatNow(), key: spotKey() }),
  cast: (p = 0.6) => doCast(p),
  swing: (v = 8) => input.swingQueue.push(v),
  reel: (on) => { G.reelHeld = on; },
  bite: () => { if (G.state === 'waiting') G.waitT = 0; },
  hook: () => { if (G.fish && ['approach', 'nibble', 'bite'].includes(G.state)) hookSet(1); },
  recipe: () => { G.forceSnag = true; G.forceRecipe = true; if (G.state === 'waiting') G.waitT = 0; },
  craft: (id) => craft(recipeById(id)),
  snag: () => { G.forceSnag = true; if (G.state === 'waiting') G.waitT = 0; },
  giveMats: () => { for (const [id, n] of Object.entries(PORTAL_RECIPE)) save.mats[id] = Math.max(save.mats[id] || 0, n); persist(); },
  openPortal: () => openPortal(),
  portalLeft: (sec) => { if (save.hidden && sec != null) save.hidden.until = Date.now() + sec * 1000; return portalLeft(); },
  hideMatCard: () => hideMatCard(),
  setHour: (h) => world.setHour(h),
  start: () => $('startBtn').click(),
  catchNow: (id, len) => {
    const sp = SPECIES.find((s) => s.id === id);
    if (G.fish) { scene.remove(G.fish.group); disposeFish(G.fish); }
    G.fish = createFish(sp, len || (sp.len[0] + sp.len[1]) / 2);
    G.fish.group.position.set(0, -0.4, -12);
    scene.add(G.fish.group);
    startLanding();
  },
  travel: (id) => { if (!save.unlocked.includes(id)) save.unlocked.push(id); travel(id); },
  aqua: () => openAquarium(),
  allSpecies: () => SPECIES, allRods: () => RODS, cookFish, eatDish, openPanel, ST,
  legendChance: () => { const sp = legendFishHere(); return sp ? legendChance(sp) : 0; },
  legend: () => openPanel('panelLegend'), checkLegend, geo, pickSpecies: () => pickSpecies(), fwx, fireFireworks,
  aquarium,
  forceSpecies: (id) => { const sp = SPECIES.find((s) => s.id === id); pickSpeciesOverride = sp; },
};
