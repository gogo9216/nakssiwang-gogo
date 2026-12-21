// Weather: clear, cloudy, overcast, fog, rain, thunderstorm and snow.
// The weather changes every 10 minutes of real time, picked at random with odds that depend on the
// place (snow on the glacier, sea fog and storms at the sea...). The pick is a hash of the time slot,
// so it stays the same when the game is reopened within a slot, and it tends to linger.

export const WX_SLOT_MS = 10 * 60 * 1000;

// cloud: overcast amount, rain/snow: precipitation, fog: mist, bite: bite-wait multiplier (lower = faster)
export const WEATHERS = {
  clear: { id: 'clear', icon: '☀️', night: '🌙', name: '맑음', cloud: 0, rain: 0, snow: 0, fog: 0, bite: 1, tip: '' },
  cloudy: { id: 'cloudy', icon: '⛅', night: '☁️', name: '구름 조금', cloud: 0.4, rain: 0, snow: 0, fog: 0, bite: 0.95, tip: '입질 조금 ↑' },
  overcast: { id: 'overcast', icon: '☁️', name: '흐림', cloud: 0.85, rain: 0, snow: 0, fog: 0.15, bite: 0.85, tip: '흐린 날은 물고기가 경계를 풀어요 · 입질 ↑' },
  fog: { id: 'fog', icon: '🌫️', name: '안개', cloud: 0.6, rain: 0, snow: 0, fog: 1, bite: 0.9, rare: 1.25, tip: '안개 속에서 희귀한 물고기가 나와요 · 희귀 ↑' },
  rain: { id: 'rain', icon: '🌧️', name: '비', cloud: 1, rain: 0.65, snow: 0, fog: 0.3, bite: 0.72, tip: '비 오는 날은 입질이 좋아요 · 입질 ↑↑' },
  storm: { id: 'storm', icon: '⛈️', name: '뇌우', cloud: 1, rain: 1, snow: 0, fog: 0.45, bite: 0.62, size: 1.12, storm: true, tip: '폭풍 속 대물 출몰! · 입질 ↑↑ · 대물 ↑' },
  snow: { id: 'snow', icon: '🌨️', name: '눈', cloud: 0.9, rain: 0, snow: 1, fog: 0.35, bite: 1.2, rare: 1.15, tip: '추워서 입질은 느리지만 귀한 물고기가 나와요 · 희귀 ↑' },
};

const ODDS = {
  lake: { clear: 30, cloudy: 24, overcast: 15, fog: 8, rain: 14, storm: 4, snow: 5 },
  valley: { clear: 22, cloudy: 20, overcast: 15, fog: 18, rain: 15, storm: 4, snow: 6 },
  sea: { clear: 30, cloudy: 24, overcast: 12, fog: 10, rain: 13, storm: 9, snow: 2 },
  autumn: { clear: 36, cloudy: 26, overcast: 12, fog: 12, rain: 11, storm: 2, snow: 1 },
  glacier: { clear: 24, cloudy: 15, overcast: 16, fog: 8, rain: 1, storm: 0, snow: 36 },
};

function rnd(a, b, c) {
  let h = (a * 374761393 + b * 668265263 + c * 2147483647) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}
const locSeed = (id) => [...id].reduce((a, c) => a * 31 + c.charCodeAt(0), 11) % 99991;

export const wxSlot = (ms = Date.now()) => Math.floor(ms / WX_SLOT_MS);

/** the weather at a place in a 10-minute slot (about 40% of the time it carries over from the slot before) */
export function weatherAt(locId, slot, depth = 0) {
  const odds = ODDS[locId];
  if (!odds) return WEATHERS.clear; // the vortex pond has no weather
  const s = locSeed(locId);
  if (depth < 6 && rnd(s, slot, 1) < 0.4) return weatherAt(locId, slot - 1, depth + 1);
  let r = rnd(s, slot, 2) * Object.values(odds).reduce((a, b) => a + b, 0);
  for (const [id, w] of Object.entries(odds)) { if ((r -= w) < 0) return WEATHERS[id]; }
  return WEATHERS.clear;
}
