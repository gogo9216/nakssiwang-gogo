// Materials: odd things that get snagged instead of a fish. Collect the full recipe and the
// vortex opens a hidden fishing spot for a few minutes where fish bite almost instantly.
export const MATERIALS = [
  { id: 'map', price: 40, name: '낡은 지도 조각', icon: '🗺️', color: '#e0c48a', w: 3, locs: ['lake', 'valley', 'sea', 'autumn', 'glacier'],
    desc: '물에 젖어도 번지지 않는 이상한 양피지. 어디에도 없는 호수가 그려져 있다.' },
  { id: 'pearl', price: 120, name: '별빛 진주', icon: '🦪', color: '#f4eaff', w: 2, locs: ['lake', 'sea'],
    desc: '밤이 아닌데도 은은하게 빛나는 진주. 호수와 바다의 조개에서만 나온다.' },
  { id: 'scale', price: 120, name: '무지개 비늘', icon: '🌈', color: '#8affd8', w: 2, locs: ['valley', 'glacier'],
    desc: '보는 각도마다 색이 바뀌는 커다란 비늘. 차가운 계곡과 빙하호에 가라앉아 있다.' },
  { id: 'core', price: 300, name: '소용돌이 핵', icon: '🌀', color: '#b080ff', w: 1, locs: ['lake', 'valley', 'sea', 'autumn', 'glacier'],
    desc: '손바닥 위에서 천천히 회전하는 보랏빛 구슬. 귀에 대면 물소리가 들린다.' },
];
export const PORTAL_RECIPE = { map: 3, pearl: 1, scale: 1, core: 1 };
export const PORTAL_SECONDS = 180;
export const matById = (id) => MATERIALS.find((m) => m.id === id);
/** chance that a bite turns out to be a material instead of a fish */
export const matChance = (luk = 0) => 0.13 + 0.004 * luk;
export function pickMaterial(locId) {
  const pool = MATERIALS.filter((m) => m.locs.includes(locId));
  let r = Math.random() * pool.reduce((s, m) => s + m.w, 0);
  for (const m of pool) { r -= m.w; if (r <= 0) return m; }
  return pool[0];
}
export function recipeReady(mats) {
  return Object.entries(PORTAL_RECIPE).every(([id, n]) => (mats[id] || 0) >= n);
}
