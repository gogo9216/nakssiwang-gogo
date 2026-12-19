// How each kind of fish moves in the aquarium. A style sets speed, how sharply it turns, how hard
// and fast the tail beats, which part of the water column it keeps to, and its habits:
//   cruiser : open-water swimmers (tuna, salmon, trout) circle the tank in long steady laps
//   darter  : small shoaling fish dart and glide, flick around, and follow one of their own kind
//   hover   : deep-bodied fish (crucian, bluegill, bream) drift slowly, stop and hang in the water
//   grazer  : carp and koi cruise low and stop nose-down to root in the sand
//   lurker  : ambush predators (bass, mandarin fish, rockfish) wait motionless, then dash
//   bottom  : catfish and burbot creep along the substrate and rest on it
//   hopper  : gobies, sculpins, gudgeons sit on the sand and hop in short bursts
//   flat    : flounders lie flat on the sand, then ripple off low to a new spot
//   eel     : eels, loaches, lampreys wind slowly near the bottom in long body waves
//   mermaid : slow graceful strokes, rising and diving in wide arcs
//   glide   : the winged crucian floats and bobs high in the water

export const STYLES = {
  cruiser: { speed: [0.5, 0.75], turn: 1.1, amp: 0.035, beat: 10, y: [0.3, 0.85], loop: true, label: '쉬지 않고 수조를 크게 도는 회유형' },
  darter: { speed: [0.3, 0.45], turn: 4, amp: 0.06, beat: 15, y: [0.35, 0.95], burst: true, school: true, restP: 0.1, rest: [0.4, 1.2], label: '재빠르게 쏘다니며 무리 짓는 떼형' },
  hover: { speed: [0.1, 0.18], turn: 0.9, amp: 0.03, beat: 5, y: [0.2, 0.8], restP: 0.6, rest: [1.5, 4.5], bob: 0.035, label: '천천히 떠다니다 멈춰 서는 유영형' },
  grazer: { speed: [0.16, 0.26], turn: 0.8, amp: 0.045, beat: 5.5, y: [0.03, 0.55], restP: 0.55, rest: [2, 4.5], noseDown: 0.42, floorRest: 0.5, label: '바닥을 뒤지며 느긋하게 다니는 섭식형' },
  lurker: { speed: [0.12, 0.2], turn: 1.3, amp: 0.025, beat: 6, y: [0.1, 0.5], restP: 0.85, rest: [3, 8], dash: 3.4, label: '가만히 숨어 있다 갑자기 튀어 나가는 매복형' },
  bottom: { speed: [0.12, 0.2], turn: 0.7, amp: 0.05, beat: 4.5, y: [0, 0.08], restP: 0.5, rest: [2.5, 6], floorRest: 1, label: '바닥을 기듯 다니며 쉬는 저서형' },
  hopper: { speed: [0.3, 0.4], turn: 3, amp: 0.05, beat: 13, y: [0, 0.03], restP: 1, rest: [1.5, 5], hop: true, floorRest: 1, label: '바닥에 앉아 있다 톡톡 뛰는 바닥 점프형' },
  flat: { speed: [0.16, 0.22], turn: 1, amp: 0.05, beat: 3, y: [0, 0.02], restP: 1, rest: [4, 9], hop: true, floorRest: 1, still: true, label: '모래에 납작 엎드려 있다 물결치듯 미끄러지는 형' },
  eel: { speed: [0.1, 0.16], turn: 0.6, amp: 0.13, beat: 3.5, y: [0, 0.22], restP: 0.3, rest: [3, 6], wiggle: 0.7, floorRest: 1, label: '바닥 가까이 몸을 길게 굽이치는 장어형' },
  mermaid: { speed: [0.2, 0.3], turn: 0.7, amp: 0.08, beat: 3, y: [0.2, 0.9], restP: 0.15, rest: [2, 3.5], arc: 0.25, label: '크게 오르내리며 우아하게 헤엄치는 형' },
  glide: { speed: [0.14, 0.2], turn: 0.8, amp: 0.025, beat: 4, y: [0.45, 0.92], restP: 0.4, rest: [2, 4], bob: 0.07, label: '날개로 둥실 떠다니는 형' },
};

const BY_ID = {
  cruiser: ['tuna', 'yellowtail', 'spanish_mackerel', 'mackerel', 'horse_mackerel', 'salmon', 'seabass', 'mullet', 'culter', 'skygazer', 'sweetfish', 'lake_trout', 'trout', 'masu', 'brown_trout', 'char_dolly', 'char', 'whitefish', 'grayling', 'lenok', 'taimen', 'sturgeon', 'redfin', 'sp_unicorn'],
  darter: ['pale_chub', 'cg_chub', 'dark_chub', 'kumgang', 'amur_minnow', 'minnow', 'shiri', 'bitterling', 'moroko', 'halfbeak', 'stickleback', 'smelt', 'h_rainbow', 'barbel_chub'],
  hover: ['crucian', 'gengoro', 'bluegill', 'filefish', 'blackbream', 'redbream', 'bs_bream', 'opaleye', 'beakfish', 'croaker', 'h_goldcarp'],
  grazer: ['carp', 'koi', 'mirror_carp', 'grass_carp', 'silver_carp', 'steed', 'h_vortexkoi'],
  lurker: ['bass', 'mandarin', 'gold_mandarin', 'aucha', 'snakehead', 'dg_snakehead', 'pike', 'grouper', 'rockfish', 'darkbanded_rf', 'greenling', 'perch'],
  bottom: ['catfish', 'yj_catfish', 'bagrid', 'torrent_cat', 'freckled_cat', 'burbot'],
  hopper: ['gudgeon', 'stone_gudgeon', 'sleeper', 'sculpin', 'goby', 'ice_goby'],
  flat: ['flounder', 'stone_flounder'],
  eel: ['eel', 'swamp_eel', 'lamprey', 'loach', 'cutlass'],
  mermaid: ['sp_mermaid'],
  glide: ['sp_angel'],
};
const LOOKUP = {};
for (const [k, ids] of Object.entries(BY_ID)) for (const id of ids) LOOKUP[id] = k;

/** the swim style name for a species (explicit list, else guessed from body shape and speed) */
export function swimStyleOf(sp) {
  if (LOOKUP[sp.id]) return LOOKUP[sp.id];
  const s = sp.shape || {};
  if (s.tail === 'none' || (sp.swimEel || 0) > 0.7) return 'eel';
  if (s.flat) return 'flat';
  if (s.flatHead) return 'bottom';
  if ((sp.speed || 1) >= 1.25 && s.tail === 'fork') return (sp.len && sp.len[1] < 25) ? 'darter' : 'cruiser';
  if ((s.h || 0.2) > 0.3) return 'hover';
  return (sp.wary || 0) > 0.6 ? 'lurker' : 'hover';
}
