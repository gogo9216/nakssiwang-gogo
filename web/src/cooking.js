// Cooking: caught fish become dishes that give a lot of XP when eaten, or can be sold.
// Every species is grilled (구이), stewed (탕), eaten raw (회) or is not food (식용불가).

export const METHODS = {
  grill: { id: 'grill', name: '구이', icon: '🔥', tool: 'grill', ing: 'salt', xp: 4, sell: 1.5, dish: (n) => `${n} 구이`, color: '#ff9b4a' },
  stew: { id: 'stew', name: '탕', icon: '🍲', tool: 'pot', ing: 'spice', xp: 5, sell: 1.7, dish: (n) => `${n} 매운탕`, color: '#ff6a5a' },
  raw: { id: 'raw', name: '회', icon: '🔪', tool: 'knife', ing: 'sauce', xp: 6, sell: 2.0, dish: (n) => `${n} 회`, color: '#7fd6ff' },
};
export const METHOD_ORDER = ['grill', 'stew', 'raw'];

export const COOK_TOOLS = [
  { id: 'grill', name: '숯불 석쇠', icon: '🔥', price: 400, desc: '생선을 노릇노릇 구워요. 구이 요리에 필요해요.' },
  { id: 'pot', name: '무쇠 냄비', icon: '🍲', price: 800, desc: '얼큰한 매운탕을 끓여요. 탕 요리에 필요해요.' },
  { id: 'knife', name: '사시미 칼', icon: '🔪', price: 1500, desc: '싱싱한 회를 떠요. 회 요리에 필요해요.' },
];
export const COOK_INGS = [
  { id: 'salt', name: '굵은 소금', icon: '🧂', price: 60, pack: 5, desc: '구이 1번에 1개' },
  { id: 'spice', name: '매운탕 양념', icon: '🌶️', price: 100, pack: 5, desc: '무·고추장·대파 세트 · 탕 1번에 1개' },
  { id: 'sauce', name: '초장·와사비', icon: '🥢', price: 150, pack: 5, desc: '회 1번에 1개' },
];

// how each species is eaten (first = the best way); anything not listed is not food
const FOOD = {
  pale_chub: 'grill', bluegill: 'grill stew', crucian: 'stew grill', carp: 'stew', bass: 'grill stew',
  masu: 'grill raw', trout: 'raw grill', mandarin: 'stew raw', catfish: 'stew', snakehead: 'stew', eel: 'grill',
  salmon: 'raw grill', sturgeon: 'raw grill', minnow: 'stew grill', aucha: 'stew',
  mackerel: 'grill raw', rockfish: 'raw stew grill', blackbream: 'raw grill', seabass: 'raw grill', redbream: 'raw stew',
  flounder: 'raw stew', tuna: 'raw grill', smelt: 'raw grill', char: 'raw grill',
  steed: 'stew', moroko: 'grill', gengoro: 'stew', loach: 'stew', skygazer: 'grill', culter: 'grill', bagrid: 'stew',
  mirror_carp: 'raw stew', grass_carp: 'stew', swamp_eel: 'stew', silver_carp: 'stew', pike: 'grill',
  dark_chub: 'grill', gudgeon: 'grill stew', stone_gudgeon: 'stew', sleeper: 'stew', sweetfish: 'grill raw',
  barbel_chub: 'stew', brown_trout: 'grill raw', redfin: 'grill',
  horse_mackerel: 'raw grill', darkbanded_rf: 'grill raw', greenling: 'raw stew', halfbeak: 'raw', goby: 'raw grill',
  filefish: 'raw', mullet: 'raw', spanish_mackerel: 'grill raw', cutlass: 'grill stew', stone_flounder: 'stew raw',
  opaleye: 'raw', yellowtail: 'raw', beakfish: 'raw', grouper: 'raw stew', croaker: 'raw stew',
  amur_minnow: 'grill', perch: 'grill', whitefish: 'grill', lamprey: 'grill', burbot: 'stew', grayling: 'grill',
  lake_trout: 'grill raw', ice_goby: 'grill', char_dolly: 'raw grill',
};
// why the rest can't be eaten
const NOT_FOOD = {
  rose_bitterling: '작은 한국 고유종', maple_carp: '관상용 · 단풍 호수의 상징',
  koi: '관상용 비단잉어', lenok: '천연기념물 보호종', gold_mandarin: '천연기념물 보호종', bitterling: '작은 보호 어종',
  shiri: '한국 고유종 · 놓아주기', torrent_cat: '한국 고유종 · 독가시', freckled_cat: '한국 고유종 · 독가시',
  sculpin: '멸종위기 보호종', kumgang: '멸종위기 보호종', stickleback: '보호 어종', taimen: '멸종위기 보호종',
  cg_chub: '전설 물고기', yj_catfish: '전설 물고기', bs_bream: '전설 물고기', dg_snakehead: '전설 물고기',
};

/** cooking methods for a species ([] = not food) */
export function cookMethods(sp) {
  if (!sp || sp.special || sp.id.startsWith('h_')) return [];
  return (FOOD[sp.id] || '').split(' ').filter(Boolean);
}
export function notFoodWhy(sp) {
  if (sp.special) return '합성 특이종';
  if (sp.id.startsWith('h_')) return '차원의 물고기';
  return NOT_FOOD[sp.id] || '먹을 수 없어요';
}

/** XP for eating a dish: several times the catch XP */
export function dishXP(baseXP, m) { return Math.round(baseXP * METHODS[m].xp + 15); }
/** coins for selling a dish */
export function dishValue(fishValue, m) {
  const ing = COOK_INGS.find((i) => i.id === METHODS[m].ing);
  return Math.round(fishValue * METHODS[m].sell + (ing.price / ing.pack) * 2);
}

/** chips shown on the fish card */
export function cookTagsHTML(sp) {
  const ms = cookMethods(sp);
  if (!ms.length) return `<div class="cookTags"><span class="ck">🍴</span><em class="no">🚫 식용불가</em><small>${notFoodWhy(sp)}</small></div>`;
  return `<div class="cookTags"><span class="ck">🍴</span>${METHOD_ORDER.map((m) => {
    const M = METHODS[m];
    const on = ms.includes(m);
    return `<em class="${on ? 'on' : 'off'}${ms[0] === m ? ' best' : ''}" style="--mc:${M.color}">${M.icon} ${M.name}</em>`;
  }).join('')}</div>`;
}
