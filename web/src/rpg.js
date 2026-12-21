// Character level, experience and stat points.
// Catching fish gives XP; each level up gives stat points to spend on four stats.
// Some species only bite for anglers of a high enough level.

export const MAX_LEVEL = 60;
export const POINTS_PER_LEVEL = 3;
export const STAT_MAX = 50;

export const STATS = [
  { id: 'str', name: '힘', icon: '💪', desc: '낚싯대 힘·릴 감는 속도 +3% / 포인트', short: (n) => `낚싯대 힘·릴 속도 +${n * 3}%` },
  { id: 'dex', name: '손기술', icon: '🎯', desc: '줄이 버티는 장력 +2.5% / 포인트', short: (n) => `줄 내구 +${(n * 2.5).toFixed(1)}%` },
  { id: 'luk', name: '행운', icon: '🍀', desc: '희귀 이상 어종 확률 +5%, 큰 개체 확률↑ / 포인트', short: (n) => `희귀 어종 +${n * 5}% · 대물↑` },
  { id: 'sen', name: '감각', icon: '👁️', desc: '입질이 빨리 옴 +3%, 챔질 시간 +4% / 포인트', short: (n) => `입질 속도 +${n * 3}% · 챔질 여유 +${n * 4}%` },
];

/** XP needed to go from level L to L+1 (v9.8): quick at first (Lv.1→2 is one fish), then it grows
 * faster and faster, so the last levels take a long time (Lv.59→60 = 62,396) */
export function xpToNext(L) { return Math.round(10 * Math.pow(L, 1.3) * Math.pow(1.06, L)); }

const BASE_XP = [0, 12, 30, 80, 250, 500];
/** XP for a catch: rarity, size within the species' range, ancient and first-catch bonuses */
export function catchXP(sp, rec, isNew) {
  const sizeF = Math.max(0, Math.min(1, (rec.len - sp.len[0]) / (sp.len[1] - sp.len[0])));
  let xp = BASE_XP[sp.rarity] * (0.8 + sizeF * 0.6);
  if (rec.ancient) xp *= 2;
  if (isNew) xp *= 1.5;
  return Math.max(1, Math.round(xp));
}

/** minimum angler level a species bites for */
export function levelReq(sp) {
  if (sp.minLevel) return sp.minLevel;
  switch (sp.rarity) {
    case 1: return 1;
    case 2: return 2 + Math.round(sp.power * 3);
    case 3: return 6 + Math.round(sp.power * 5);
    case 4: return 15;
    default: return 20;
  }
}

/** fresh character */
export function defaultChar() {
  return { level: 1, xp: 0, points: 0, stats: { str: 0, dex: 0, luk: 0, sen: 0 } };
}

/** adds XP; returns the number of levels gained */
export function addXP(ch, xp) {
  let ups = 0;
  ch.xp += xp;
  while (ch.level < MAX_LEVEL && ch.xp >= xpToNext(ch.level)) {
    ch.xp -= xpToNext(ch.level);
    ch.level++;
    ch.points += POINTS_PER_LEVEL;
    ups++;
  }
  if (ch.level >= MAX_LEVEL) ch.xp = 0;
  return ups;
}
