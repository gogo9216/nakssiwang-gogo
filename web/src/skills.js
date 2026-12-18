// Angler skill tree: one skill point per level up, spent on three branches.
// Active skills go into up to 3 fight slots; passives add to the stats.
// Rods no longer carry their own skill: good rods raise skill levels (+all skills, +one skill),
// like item affixes; a bonus only counts for skills that are learned.

export const SKILL_MAX = 5; // levels you can learn per skill
export const SKILL_CAP = 10; // with rod bonuses
export const SLOT_MAX = 3;
export const SP_PER_LEVEL = 1;

export const BRANCHES = [
  { id: 'end', name: '인내', icon: '🛡️', color: '#7fc8ff', desc: '줄을 지키고 버티는 기술' },
  { id: 'pow', name: '힘', icon: '⚡', color: '#ffb44a', desc: '힘으로 끌어내는 기술' },
  { id: 'mys', name: '신비', icon: '🌀', color: '#c8a0ff', desc: '물고기를 다스리는 신비한 기술' },
];

// dur / cd: at skill level 1. pw: strength at level 1 (grows with level)
export const SKILLS = [
  // ---- 인내
  { id: 'hold', br: 'end', row: 1, lv: 2, type: 'active', name: '강철 버티기', icon: '🛡️', color: '#7fc8ff', dur: 4, cd: 18,
    desc: (L) => `${f1(dur('hold', L))}초 동안 줄이 절대 끊어지지 않고 장력이 30% 낮아진다` },
  { id: 'p_line', br: 'end', row: 2, lv: 4, req: 'hold', type: 'passive', name: '질긴 낚싯줄', icon: '🧵', color: '#9fd8ff', stat: 'dex', per: 3,
    desc: (L) => `손기술 +${L * 3} (줄 내구 +${(L * 7.5).toFixed(1)}%)` },
  { id: 'heal', br: 'end', row: 3, lv: 8, req: 'p_line', type: 'active', name: '줄 복원', icon: '🩹', color: '#8fffb0', dur: 0.8, cd: 14,
    desc: (L) => `쌓인 줄 손상을 모두 없애고 장력을 안전한 초록색으로 되돌린다` },
  { id: 'p_sense', br: 'end', row: 4, lv: 12, req: 'heal', type: 'passive', name: '고요한 감각', icon: '👁️', color: '#b0e8ff', stat: 'sen', per: 3,
    desc: (L) => `감각 +${L * 3} (입질 속도 +${L * 9}%)` },
  { id: 'phoenix', br: 'end', row: 5, lv: 22, req: 'p_sense', type: 'active', name: '불사조의 가호', icon: '🔥', color: '#ff8a3a', dur: 6, cd: 28,
    desc: (L) => `${f1(dur('phoenix', L))}초 동안 줄이 끊어지지 않고 장력이 저절로 초록색에 머물며 릴이 1.5배 빨라진다` },
  // ---- 힘
  { id: 'reel', br: 'pow', row: 1, lv: 2, type: 'active', name: '파워 릴링', icon: '⚡', color: '#ffe066', dur: 3, cd: 16,
    desc: (L) => `${f1(dur('reel', L))}초 동안 릴이 저절로 2.5배 빠르게 감기고 물고기 힘을 빼앗는다` },
  { id: 'p_reel', br: 'pow', row: 2, lv: 4, req: 'reel', type: 'passive', name: '단련된 팔', icon: '💪', color: '#ffc870', stat: 'str', per: 3,
    desc: (L) => `힘 +${L * 3} (낚싯대 힘·릴 속도 +${L * 9}%)` },
  { id: 'magnet', br: 'pow', row: 3, lv: 8, req: 'p_reel', type: 'active', name: '강제 회수', icon: '🧲', color: '#ff7a5a', dur: 0.6, cd: 9, pw: 5,
    desc: (L) => `줄을 한 번에 ${f1(pw('magnet', L))}m 끌어당긴다` },
  { id: 'dragon', br: 'pow', row: 4, lv: 14, req: 'magnet', type: 'active', name: '용의 일격', icon: '🐉', color: '#ff9a3a', dur: 2.5, cd: 24, pw: 0.35,
    desc: (L) => `물고기 체력 ${pct(pw('dragon', L))}를 단숨에 빼앗고 ${f1(8 * grow(L))}m 끌어당긴다. ${f1(dur('dragon', L))}초 동안 기절` },
  { id: 'king', br: 'pow', row: 5, lv: 30, req: 'dragon', type: 'active', name: '왕의 위엄', icon: '👑', color: '#ffe07a', dur: 2.5, cd: 30, pw: 0.5,
    desc: (L) => `물고기 체력 ${pct(pw('king', L))}를 빼앗고 ${f1(10 * grow(L))}m 끌어당긴 뒤 ${f1(dur('king', L))}초 동안 기절시킨다` },
  // ---- 신비
  { id: 'calm', br: 'mys', row: 1, lv: 2, type: 'active', name: '잔잔한 물결', icon: '🍃', color: '#9fe870', dur: 4.5, cd: 15,
    desc: (L) => `${f1(dur('calm', L))}초 동안 물고기가 차분해져 도망치지도, 옆으로 꺾지도 않는다` },
  { id: 'p_luck', br: 'mys', row: 2, lv: 5, req: 'calm', type: 'passive', name: '물고기의 축복', icon: '🍀', color: '#a0f0a0', stat: 'luk', per: 2,
    desc: (L) => `행운 +${L * 2} (희귀 어종 +${L * 10}%, 재료 확률↑)` },
  { id: 'tide', br: 'mys', row: 3, lv: 9, req: 'p_luck', type: 'active', name: '밀물 감기', icon: '🌊', color: '#4ab0ff', dur: 5, cd: 22,
    desc: (L) => `${f1(dur('tide', L))}초 동안 릴이 1.8배 빨라지고 물고기가 차고 나가는 줄이 절반으로 준다` },
  { id: 'freeze', br: 'mys', row: 4, lv: 15, req: 'tide', type: 'active', name: '빙결', icon: '❄️', color: '#aee8ff', dur: 3.5, cd: 18, pw: 0.12,
    desc: (L) => `물고기를 ${f1(dur('freeze', L))}초 동안 얼려 꼼짝 못 하게 하고 체력 ${pct(pw('freeze', L))}를 깎는다` },
  { id: 'thunder', br: 'mys', row: 5, lv: 24, req: 'freeze', type: 'active', name: '천둥 낙뢰', icon: '🌩️', color: '#c8a0ff', dur: 1.2, cd: 16, pw: 0.25,
    desc: (L) => `번개로 물고기 체력 ${pct(pw('thunder', L))}를 깎고 ${f1(dur('thunder', L))}초 기절시킨다` },
];

const byId = Object.fromEntries(SKILLS.map((s) => [s.id, s]));
export const skillById = (id) => byId[id];
const f1 = (v) => (Math.round(v * 10) / 10).toString();
const pct = (v) => Math.round(v * 100) + '%';
/** level scaling: longer, stronger and quicker to come back */
export const grow = (L) => 1 + 0.12 * (Math.max(1, L) - 1);
export const dur = (id, L) => byId[id].dur * (1 + 0.1 * (Math.max(1, L) - 1));
export const cd = (id, L) => byId[id].cd * Math.max(0.6, 1 - 0.045 * (Math.max(1, L) - 1));
export const pw = (id, L) => { const v = byId[id].pw * grow(L); return byId[id].pw < 1 ? Math.min(0.9, v) : v; };

/** rod bonus to one skill (bonus: { all, <skillId> }) */
export function rodBonus(rod, id) {
  const b = (rod && rod.bonus) || {};
  return (b.all || 0) + (b[id] || 0);
}
/** a rod's bonus as text, e.g. "모든 기술 +1 · 빙결 +2" */
export function rodBonusText(rod) {
  const b = (rod && rod.bonus) || {};
  const parts = [];
  if (b.all) parts.push(`모든 기술 +${b.all}`);
  for (const [k, v] of Object.entries(b)) if (k !== 'all' && byId[k]) parts.push(`${byId[k].icon} ${byId[k].name} +${v}`);
  return parts.join(' · ');
}
