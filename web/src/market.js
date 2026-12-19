// Bait market: every bait (but the free worm) has a price that changes six times a day
// (every 4 hours: 0, 4, 8, 12, 16, 20 o'clock), like a stock.
// Prices are a deterministic mean-reverting random walk with rare shortage/glut shocks, so every
// player sees the same chart for the same date and the history never changes.

import { BAITS } from './bait.js';

export const SELL_RATE = 0.9; // selling back pays 90% of today's price (the shop's cut)
const EPOCH = Date.UTC(2026, 0, 1) / 864e5;
export const TICKS_PER_DAY = 6, TICK_H = 24 / TICKS_PER_DAY;
// volatility per day; each 4-hour tick moves by about vol / sqrt(6) and pulls back toward the base price
const VOL = { paste: 0.08, corn: 0.07, krill: 0.1, fly: 0.12, live: 0.14, squid: 0.11, golden: 0.13 };
const TICK_VOL = 1.15 / Math.sqrt(TICKS_PER_DAY), REVERT = Math.pow(0.86, 1 / TICKS_PER_DAY);
const DOW = ['일', '월', '화', '수', '목', '금', '토'];

// small deterministic hash → [0, 1)
function rnd(a, b, c = 0) {
  let h = (a * 374761393 + b * 668265263 + c * 2147483647) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}
const gauss = (a, b) => { const u = Math.max(1e-9, rnd(a, b, 1)), v = rnd(a, b, 2); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };

export const TRADE_BAITS = BAITS.filter((b) => b.id !== 'worm');
const seedOf = (b) => [...b.id].reduce((a, c) => a * 31 + c.charCodeAt(0), 7) % 100000;

// per bait: log-price multipliers and the event that moved it (if any), cached and grown on demand
const cache = new Map();
function series(b, upTo) {
  let s = cache.get(b.id);
  if (!s) { s = { x: [], ev: [] }; cache.set(b.id, s); }
  const seed = seedOf(b), vol = VOL[b.id] || (b.reusable ? 0.07 : 0.1);
  for (let d = s.x.length; d <= upTo; d++) {
    const prev = d ? s.x[d - 1] : 0;
    let x = prev * REVERT + gauss(seed, d) * vol * TICK_VOL;
    let ev = 0;
    const r = rnd(seed, d, 3);
    if (r < 0.006) { x += 0.45 + rnd(seed, d, 4) * 0.35; ev = 1; } // shortage: price jumps
    else if (r < 0.012) { x -= 0.4 + rnd(seed, d, 4) * 0.3; ev = -1; } // glut: price drops
    x += Math.sin((d / TICKS_PER_DAY + seed) * 2 * Math.PI / 7) * 0.004 + Math.sin((d % TICKS_PER_DAY) / TICKS_PER_DAY * 2 * Math.PI) * 0.01; // weekly and daily rhythm
    x = Math.max(-1.05, Math.min(1.05, x));
    s.x.push(x); s.ev.push(ev);
  }
  return s;
}

/** day number of a date (local calendar day) */
export function dayIndex(date = new Date()) {
  return Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 864e5 - EPOCH);
}
/** market tick of a date: six per local day */
export function tickIndex(date = new Date()) { return dayIndex(date) * TICKS_PER_DAY + Math.floor(date.getHours() / TICK_H); }
/** ms until the next price change */
export function msToNextTick(date = new Date()) {
  const n = new Date(date); n.setMinutes(0, 0, 0); n.setHours((Math.floor(date.getHours() / TICK_H) + 1) * TICK_H);
  return n - date;
}
const tickDay = (t) => Math.floor(t / TICKS_PER_DAY);
export const tickHour = (t) => (((t % TICKS_PER_DAY) + TICKS_PER_DAY) % TICKS_PER_DAY) * TICK_H;
export function dayLabel(d, withDow = true) {
  const t = new Date((d + EPOCH) * 864e5);
  return `${t.getUTCMonth() + 1}/${t.getUTCDate()}${withDow ? ` (${DOW[t.getUTCDay()]})` : ''}`;
}
/** '12/19 (토) 16시' style label of a tick; short = time only when it's not midnight */
export function tickLabel(t, mode = 'full') {
  const d = tickDay(t), h = tickHour(t);
  if (mode === 'short') return h === 0 ? dayLabel(d, false) : `${h}시`;
  return `${dayLabel(d, mode === 'full')} ${h}시`;
}

/** market price of one lot (a pack, or one lure) at tick d */
export function priceOn(b, d) {
  if (!b.price) return 0;
  return Math.max(1, Math.round(b.price * Math.exp(series(b, d).x[d])));
}
/** price of a single bait (one piece of a pack) */
export const unitOn = (b, d) => priceOn(b, d) / (b.reusable ? 1 : b.pack);
/** what selling back n pieces pays today */
export const sellValue = (b, d, n) => Math.max(0, Math.floor(unitOn(b, d) * n * SELL_RATE));
export function eventOn(b, d) { return series(b, d).ev[d]; }
export function history(b, d, days) {
  const out = [];
  for (let k = d - days + 1; k <= d; k++) out.push({ d: k, p: priceOn(b, k), ev: eventOn(b, k) });
  return out;
}
export function changePct(b, d) {
  const a = priceOn(b, d - 1), c = priceOn(b, d);
  return ((c - a) / a) * 100;
}

/** this tick's market rumor: a hint about one bait's next price (right 3 times out of 4) */
export function rumor(d) {
  const list = TRADE_BAITS;
  const b = list[Math.floor(rnd(9173, d, 5) * list.length)];
  const up = priceOn(b, d + 1) >= priceOn(b, d);
  const truthful = rnd(9173, d, 6) < 0.75;
  const saysUp = truthful ? up : !up;
  const who = ['낚시점 사장님', '단골 꾼 김씨', '선착장 매점 아주머니', '미끼 도매상', '옆자리 노인'][Math.floor(rnd(9173, d, 7) * 5)];
  return { b, saysUp, who };
}
