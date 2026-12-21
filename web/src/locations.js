// Fishing spots. Each one changes the terrain basin, colours, vegetation, water, weather and fish pool.
export const LOCATIONS = [
  {
    id: 'lake', name: '고요한 호수', icon: '🏞️', price: 0, water: 'fresh',
    desc: '연잎과 갈대가 우거진 평화로운 호수. 붕어·잉어부터 전설의 황금 비단잉어까지.',
    card: 'linear-gradient(160deg,#2f6f4a,#1c4a6a 60%,#0e2a3a)',
    basin: { cx: 0, cz: -52, rx: 72, rz: 52, depth: 6.8, shoreRise: 16, mtn: 70, mtnStart: 0.45, noise: 0.16 },
    palette: { deep: '#22301e', mud: '#3d3a26', sand: '#b9a57a', grass: '#4f7a32', grass2: '#7a8c3a', rock: '#77726a', snow: '#eef2f6', snowLine: 78, treeLine: 60, rockSteep: [0.34, 0.62] },
    trees: { count: 900, pine: 0.62, autumn: 0.12, snowy: false },
    reeds: true, lilies: true, pier: 'wood',
    waterTint: null, calm: 1, fog: [60, 760],
    spots: [
      { id: 'pier', kind: 'pier', name: '나무 잔교', icon: '🪵', desc: '호수 남쪽의 낚시 잔교. 이것저것 고르게 낚인다.' },
      { id: 'reeds', kind: 'shore', name: '갈대 물가', icon: '🌾', ang: Math.PI / 2 + 1.05, desc: '갈대와 연잎 사이의 얕은 물가. 피라미·붕어 같은 얕은 물 어종이 잘 문다.', bonus: { zoneShift: -1 } },
      { id: 'rock', kind: 'rock', name: '동쪽 바위 곶', icon: '🪨', ang: 0.3, desc: '호수로 튀어나온 바위 끝. 발밑부터 깊어서 배스·메기가 숨어 있다.', bonus: { zoneShift: 1, rare: 1.15 } },
      { id: 'boat', kind: 'boat', name: '호수 한가운데 보트', icon: '🚣', ang: Math.PI / 2, e: 0.32, price: 400, desc: '노를 저어 호수 중심으로. 깊은 곳의 큰 물고기를 노린다.', bonus: { zoneShift: 1, size: 1.35, rare: 1.25 } },
    ],
    extras: [],
  },
  {
    id: 'valley', name: '안개 계곡', icon: '🏔️', price: 500, water: 'fresh',
    desc: '폭포가 쏟아지는 깊은 협곡의 에메랄드빛 소(沼). 산천어와 귀한 열목어가 산다.',
    card: 'linear-gradient(160deg,#4a6a5a,#1f6a62 55%,#0c2a2a)',
    basin: { cx: 0, cz: -72, rx: 30, rz: 70, depth: 5.5, shoreRise: 30, mtn: 120, mtnStart: 0.22, noise: 0.1, cliff: true },
    palette: { deep: '#18281e', mud: '#3a3a30', sand: '#8a8478', grass: '#3f6a2c', grass2: '#56702e', rock: '#6a6862', snow: '#eef2f6', snowLine: 60 },
    trees: { count: 1100, pine: 0.85, autumn: 0.05, snowy: false },
    reeds: false, lilies: false, pier: 'wood',
    waterTint: { deep: '#0b3a36', shal: '#2f8a76' }, calm: 0.55, fog: [40, 560],
    spots: [
      { id: 'pier', kind: 'pier', name: '계곡 입구 잔교', icon: '🪵', desc: '계곡 남쪽 끝의 작은 잔교.' },
      { id: 'rock', kind: 'rock', name: '절벽 아래 너럭바위', icon: '🪨', ang: 0.15, desc: '협곡 벽 아래 평평한 바위. 맞은편 물살 속에 산천어가 노닌다.', bonus: { zoneShift: 1, rare: 1.1 } },
      { id: 'falls', kind: 'rock', name: '폭포 소(沼)', icon: '💦', ang: Math.PI + 0.75, turn: -0.35, desc: '폭포가 떨어지는 깊은 소. 귀한 열목어가 숨어 있다.', bonus: { zoneShift: 1, rare: 1.35, size: 1.15 } },
    ],
    extras: ['rocks', 'waterfall'],
  },
  {
    id: 'sea', name: '푸른 바다 방파제', icon: '🌊', price: 1500, water: 'sea',
    desc: '수평선이 펼쳐진 방파제. 고등어·우럭부터 바다의 탄환 참다랑어까지 노릴 수 있다.',
    card: 'linear-gradient(160deg,#4aa0d0,#1a5a9a 55%,#0a2448)',
    basin: { cx: 0, cz: -520, rx: 520, rz: 520, depth: 14, shoreRise: 90, mtn: 400, mtnStart: 0.12, noise: 0.006,
      // islands out in the bay, to sail round on the yacht (x, z, radius, peak height, trees, noise seed)
      islands: [
        { x: -265, z: -335, r: 64, h: 30, trees: 45, s: 1.3 },
        { x: 230, z: -575, r: 92, h: 44, trees: 70, s: 4.1 },
        { x: -150, z: -770, r: 46, h: 15, trees: 30, s: 7.7 },
        { x: 70, z: -410, r: 17, h: 24, trees: 0, s: 2.2, rock: true },   // a rocky stack
        { x: 245, z: -855, r: 50, h: 32, trees: 30, s: 5.5 },
      ] },
    palette: { deep: '#1e2a2a', mud: '#5a5440', sand: '#d2c29a', grass: '#5a7a38', grass2: '#7a8a40', rock: '#7a7670', snow: '#eef2f6', snowLine: 60 },
    trees: { count: 260, pine: 0.75, autumn: 0.0, snowy: false, ring: 280 },
    reeds: false, lilies: false, pier: 'concrete',
    waterTint: { deep: '#0a3a6e', shal: '#1d7aa0' }, calm: 1.7, fog: [140, 950], waterSize: 1500,
    spots: [
      { id: 'pier', kind: 'pier', name: '방파제 끝', icon: '🧱', desc: '테트라포드가 쌓인 방파제 끝.' },
      { id: 'rock', kind: 'rock', name: '갯바위', icon: '🪨', ang: Math.PI / 2 + 0.14, desc: '파도가 부서지는 갯바위. 우럭·감성돔 같은 바위 어종이 잘 낚인다.', bonus: { rare: 1.2 } },
      { id: 'boat', kind: 'boat', name: '먼바다 낚싯배', icon: '🚤', ang: Math.PI / 2, e: 0.88, price: 1200, desc: '배를 타고 먼바다로. 참돔·다랑어 같은 대물을 노린다.', bonus: { zoneShift: 1, size: 1.4, rare: 1.35 } },
      { id: 'yacht', kind: 'yacht', name: '로열 오션 요트', icon: '🛥️', ang: Math.PI / 2 - 0.09, e: 0.72, yacht: true, desc: '나만의 18m 럭셔리 요트. 먼바다 한가운데서 선미·뱃머리·양현 어디서든 낚시하고, 선실과 침실, 선베드를 1인칭으로 둘러볼 수 있다.', bonus: { zoneShift: 1, size: 1.5, rare: 1.45 } },
    ],
    extras: ['tetrapods', 'lighthouse', 'birds'],
  },
  {
    id: 'autumn', name: '단풍 호수', icon: '🍁', price: 2500, water: 'fresh',
    desc: '단풍나무·은행나무·자작나무가 불타는 가을 산자락의 호수. 낙엽이 떠다니는 물가에서 붕어·끄리를 낚고, 붉은 단풍잉어를 찾아보자.',
    card: 'linear-gradient(160deg,#e0782a,#a8321e 50%,#3a1e12)',
    basin: { cx: 0, cz: -55, rx: 68, rz: 50, depth: 6.6, shoreRise: 20, mtn: 92, mtnStart: 0.36, noise: 0.15 },
    palette: { deep: '#2a2418', mud: '#4a3a24', sand: '#b89a6a', grass: '#8a7a34', grass2: '#a8602a', forest: '#8a2a14', rock: '#7a6e62', snow: '#eef2f6', snowLine: 96, treeLine: 66, rockSteep: [0.3, 0.6] },
    trees: { count: 950, mix: { maple: 0.32, ginkgo: 0.16, birch: 0.16, oak: 0.14, pine: 0.22 }, snowy: false },
    reeds: true, reedTint: 'silver', lilies: false, pier: 'wood',
    waterTint: { deep: '#1c3436', shal: '#4a7262' }, calm: 0.8, fog: [60, 720],
    spots: [
      { id: 'pier', kind: 'pier', name: '낙엽 잔교', icon: '🪵', desc: '낙엽이 수북이 쌓인 나무 잔교. 이것저것 고르게 낚인다.' },
      { id: 'reeds', kind: 'shore', name: '억새 물가', icon: '🌾', ang: Math.PI / 2 + 0.95, desc: '은빛 억새가 흔들리는 얕은 물가. 붕어와 피라미가 잘 문다.', bonus: { zoneShift: -1 } },
      { id: 'rock', kind: 'rock', name: '단풍 바위 곶', icon: '🍁', ang: 0.35, desc: '단풍나무 아래 튀어나온 바위. 발밑이 깊어 쏘가리와 메기가 숨어 있다.', bonus: { zoneShift: 1, rare: 1.2 } },
      { id: 'boat', kind: 'boat', name: '호수 가운데 보트', icon: '🚣', ang: Math.PI / 2, e: 0.32, price: 500, desc: '단풍에 둘러싸인 호수 한가운데. 깊은 곳의 큰 물고기를 노린다.', bonus: { zoneShift: 1, size: 1.35, rare: 1.25 } },
    ],
    extras: ['rocks', 'leaffall'],
  },
  {
    id: 'glacier', name: '설산 빙하호', icon: '❄️', price: 4000, water: 'fresh',
    desc: '눈 덮인 봉우리에 둘러싸인 얼음 호수. 빙어와 곤들매기, 그리고 고대의 철갑상어가 잠들어 있다.',
    card: 'linear-gradient(160deg,#c8dcec,#4a8aa8 55%,#12304a)',
    basin: { cx: 0, cz: -50, rx: 62, rz: 48, depth: 7.5, shoreRise: 20, mtn: 110, mtnStart: 0.3, noise: 0.14 },
    palette: { deep: '#1a2a30', mud: '#3a4a50', sand: '#a4aeb4', grass: '#e6edf3', grass2: '#c9d6e0', rock: '#6d7880', snow: '#f4f8fb', snowLine: 6 },
    trees: { count: 650, pine: 1, autumn: 0, snowy: true },
    reeds: false, lilies: false, pier: 'snowwood',
    waterTint: { deep: '#0a3550', shal: '#3a90a8' }, calm: 0.45, fog: [60, 700], skyTint: '#d0e0f0',
    spots: [
      { id: 'pier', kind: 'pier', name: '눈 덮인 잔교', icon: '🪵', desc: '호숫가의 눈 덮인 잔교.' },
      { id: 'ice', kind: 'ice', name: '얼음 위', icon: '🧊', ang: Math.PI / 2 - 0.9, e: 0.74, price: 600, desc: '호수에 뜬 두꺼운 얼음판 위. 빙어 떼가 몰려든다.', bonus: { rare: 1.15, zoneShift: 1 } },
      { id: 'rock', kind: 'rock', name: '서쪽 빙퇴석', icon: '🪨', ang: Math.PI + 0.2, desc: '빙하가 남긴 바위 더미. 차가운 깊은 물의 곤들매기를 노린다.', bonus: { zoneShift: 1, size: 1.2 } },
    ],
    extras: ['ice', 'snow', 'rocks'],
  },
];

// The hidden spot: not on the map. It opens for a few minutes when the material recipe is used.
export const HIDDEN_LOC = {
  id: 'hidden', name: '차원의 소용돌이 연못', icon: '🌀', price: 0, water: 'fresh', hidden: true,
  desc: '지도 조각에 그려진, 세상 어디에도 없는 연못. 모든 물의 물고기가 몰려들어 던지자마자 문다. 소용돌이는 잠깐만 열린다.',
  card: 'linear-gradient(160deg,#7a3ac0,#3a1a7a 55%,#120a30)',
  basin: { cx: 0, cz: -48, rx: 60, rz: 46, depth: 7, shoreRise: 18, mtn: 90, mtnStart: 0.35, noise: 0.15 },
  palette: { deep: '#1a1030', mud: '#3a2a4a', sand: '#c8b0d8', grass: '#3a6a5a', grass2: '#6a5a9a', rock: '#5a4a7a', snow: '#f0e8ff', snowLine: 46 },
  trees: { count: 700, pine: 0.35, autumn: 0.55, snowy: false },
  reeds: true, lilies: true, pier: 'wood',
  waterTint: { deep: '#2a0f5a', shal: '#7a3ab0' }, calm: 0.7, fog: [50, 620], skyTint: '#e8c0ff',
  spots: [
    { id: 'pier', kind: 'pier', name: '소용돌이 잔교', icon: '🌀', desc: '빛나는 수정 사이로 뻗은 잔교.' },
  ],
  extras: ['rocks', 'crystals', 'motes'],
};

// where synthesized creatures "come from" (dex group, card habitat line)
export const SPECIAL_LOC = { id: 'special', name: '합성 실험실', icon: '🧪', desc: '레시피와 물고기, 재료로 만들어 낸 특이종.' };

export function locationById(id) {
  if (id === 'hidden') return HIDDEN_LOC;
  if (id === 'special') return SPECIAL_LOC;
  return LOCATIONS.find((l) => l.id === id) || LOCATIONS[0];
}
