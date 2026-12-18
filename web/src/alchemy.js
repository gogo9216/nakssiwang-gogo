// Synthesis: recipe scrolls are snagged like materials. A known recipe plus a few caught fish
// (taken from the aquarium tanks) and materials creates a special creature that cannot be fished.
export const RECIPES = [
  { id: 'angel', name: '천사 날개 붕어 레시피', icon: '📜', result: 'sp_angel', color: '#fff2c0',
    fish: ['crucian', 'bluegill', 'mackerel'], mats: { pearl: 1, scale: 1 },
    desc: '"하늘을 날고 싶었던 붕어에게 바다와 호수의 친구를 붙여 주어라." 깃털 날개를 가진 물고기를 만드는 법.' },
  { id: 'unicorn', name: '일각 송어 레시피', icon: '📜', result: 'sp_unicorn', color: '#a8f0ff',
    fish: ['trout', 'masu', 'h_rainbow'], mats: { scale: 2, map: 1 },
    desc: '"계곡의 송어 둘과 소용돌이의 무지개를 하나로." 이마에 수정 뿔이 돋은 송어를 만드는 법.' },
  { id: 'mermaid', name: '인어 생성 레시피', icon: '📜', result: 'sp_mermaid', color: '#ff9ad8',
    fish: ['carp', 'blackbream', 'h_goldcarp'], mats: { pearl: 2, core: 1 },
    desc: '"호수의 잉어, 바다의 감성돔, 차원의 황금붕어에 진주의 빛을 담으면…" 전설 속 인어를 깨우는 금단의 비법.' },
];
export const recipeById = (id) => RECIPES.find((r) => r.id === id);
/** chance that a snag is a recipe scroll the angler does not know yet */
export const RECIPE_CHANCE = 0.18;
