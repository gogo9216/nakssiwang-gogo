// Baits: bought in packs at the shop (the worm is free and endless), swapped from the bait button.
// Each bait changes which species bite (weight factor), how big they run and how quickly the first nibble comes.

const HERB = new Set(['crucian', 'carp', 'gengoro', 'mirror_carp', 'grass_carp', 'koi', 'silver_carp', 'steed', 'bitterling', 'moroko', 'gudgeon', 'stone_gudgeon']);
const INSECT = new Set(['masu', 'trout', 'lenok', 'char', 'brown_trout', 'char_dolly', 'grayling', 'taimen', 'lake_trout', 'whitefish', 'sweetfish', 'kumgang', 'shiri', 'dark_chub', 'pale_chub', 'minnow', 'amur_minnow', 'cg_chub', 'skygazer', 'bluegill', 'stickleback']);
const PRED = new Set(['pike', 'catfish', 'snakehead', 'eel', 'salmon', 'trout', 'masu', 'lenok', 'char', 'taimen', 'lake_trout', 'brown_trout', 'tuna', 'yellowtail', 'spanish_mackerel', 'cutlass', 'culter', 'skygazer', 'burbot', 'yj_catfish', 'dg_snakehead', 'bs_bream', 'bass', 'mandarin', 'gold_mandarin', 'seabass', 'grouper', 'croaker', 'char_dolly', 'perch', 'rockfish', 'darkbanded_rf', 'aucha', 'snakehead', 'swamp_eel', 'sturgeon', 'flounder', 'bagrid']);
const BOTTOM = new Set(['catfish', 'yj_catfish', 'eel', 'swamp_eel', 'bagrid', 'burbot', 'sturgeon', 'loach', 'torrent_cat', 'freckled_cat', 'lamprey']);

const isSea = (sp) => sp.locs.includes('sea');
const isPred = (sp) => PRED.has(sp.id);
const isSmall = (sp) => sp.len[1] <= 25;

export const BAITS = [
  {
    id: 'worm', name: '지렁이', icon: '🪱', price: 0, pack: Infinity, color: '#c0706a',
    desc: '기본 미끼. 무엇이든 조금씩 문다. 무료·무제한.', good: '모든 어종',
    factor: () => 1, size: 1, speed: 1,
  },
  {
    id: 'paste', name: '어분 떡밥', icon: '🍙', price: 300, pack: 20, color: '#b08a50',
    desc: '물에 풀리며 냄새로 고기를 모은다. 입질이 빠르다.', good: '붕어·잉어 등 잡식성, 작은 물고기',
    factor: (sp) => (HERB.has(sp.id) ? 3 : 1) * (isSmall(sp) ? 1.4 : 1) * (isPred(sp) ? 0.35 : 1) * (isSea(sp) ? 0.5 : 1),
    size: 1, speed: 0.7,
  },
  {
    id: 'corn', name: '옥수수', icon: '🌽', price: 350, pack: 25, color: '#f0c840',
    desc: '단단해서 잔챙이가 못 뜯어먹는다. 큰 잉어과를 노릴 때.', good: '잉어·향어·초어 같은 큰 잉어과',
    factor: (sp) => (HERB.has(sp.id) ? (sp.len[1] >= 40 ? 5 : 0.5) : 0.3),
    size: 1.25, speed: 1.1,
  },
  {
    id: 'krill', name: '크릴새우', icon: '🦐', price: 500, pack: 25, color: '#f08a7a',
    desc: '바다낚시의 기본 미끼. 갯바위 고기들이 환장한다.', good: '돔·볼락·전갱이 등 바다 물고기',
    factor: (sp) => (isSea(sp) ? (isPred(sp) ? 1.5 : 2.4) : 0.5),
    size: 1, speed: 0.8,
  },
  {
    id: 'fly', name: '날도래 플라이', icon: '🪰', price: 700, pack: 20, color: '#8a6a3a',
    desc: '물에 떨어진 벌레를 흉내 낸 깃털 미끼.', good: '송어·산천어·은어 등 계곡·냉수성 어종',
    factor: (sp) => (INSECT.has(sp.id) ? 3 : isSea(sp) ? 0.2 : 0.35),
    size: 1.05, speed: 1,
  },
  {
    id: 'live', name: '살아있는 미꾸라지', icon: '🐟', price: 1200, pack: 12, color: '#8a7a4a',
    desc: '꿈틀대는 생미끼. 포식자들의 사냥 본능을 깨운다.', good: '메기·가물치·쏘가리·강꼬치 등 포식자 대물',
    factor: (sp) => (isPred(sp) ? 4 : 0.25) * (sp.len[1] >= 70 ? 1.3 : 1) * (isSmall(sp) ? 0.3 : 1),
    size: 1.3, speed: 1.15,
  },
  {
    id: 'squid', name: '오징어 살', icon: '🦑', price: 1200, pack: 15, color: '#f4ece0',
    desc: '질겨서 오래 버티는 바다 미끼. 바닥 대물과 밤낚시에 강하다.', good: '갈치·민어·붉바리·광어, 민물에서는 메기·장어',
    factor: (sp) => (isSea(sp) ? (isPred(sp) ? 2.6 : 0.8) : BOTTOM.has(sp.id) ? 1.8 : 0.3),
    size: 1.2, speed: 1,
  },
  {
    id: 'spoon', name: '스푼 루어', icon: '🥄', price: 6000, pack: 0, color: '#d8dce0',
    desc: '반짝이며 흔들리는 금속 루어. 한 번 사면 계속 쓴다.', good: '배스·농어·삼치·연어 등 빠른 포식자',
    factor: (sp) => (isPred(sp) ? 4 * (BOTTOM.has(sp.id) ? 0.4 : 1) : 0.08),
    size: 1.15, speed: 1.15, reusable: true,
  },
  {
    id: 'golden', name: '황금 미끼', icon: '✨', price: 8000, pack: 5, color: '#ffd24a',
    desc: '전설의 낚시꾼이 쓰던 비밀 배합. 귀한 물고기만 골라 부른다.', good: '희귀·전설 등급',
    factor: (sp) => (sp.rarity >= 3 ? 3 : 0.6),
    size: 1.25, speed: 0.9,
  },
];

export function baitById(id) { return BAITS.find((b) => b.id === id) || BAITS[0]; }

/** the bait (other than the plain worm and golden bait) a species likes most */
export function favoriteBait(sp) {
  let best = null, bw = 1.2;
  for (const b of BAITS) {
    if (b.id === 'worm' || b.id === 'golden') continue;
    const w = b.factor(sp);
    if (w > bw) { bw = w; best = b; }
  }
  return best;
}
