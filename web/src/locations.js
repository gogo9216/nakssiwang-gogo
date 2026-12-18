// Fishing spots. Each one changes the terrain basin, colours, vegetation, water, weather and fish pool.
export const LOCATIONS = [
  {
    id: 'lake', name: '고요한 호수', icon: '🏞️', price: 0, water: 'fresh',
    desc: '연잎과 갈대가 우거진 평화로운 호수. 붕어·잉어부터 전설의 황금 비단잉어까지.',
    card: 'linear-gradient(160deg,#2f6f4a,#1c4a6a 60%,#0e2a3a)',
    basin: { cx: 0, cz: -52, rx: 72, rz: 52, depth: 6.8, shoreRise: 16, mtn: 70, mtnStart: 0.45, noise: 0.16 },
    palette: { deep: '#22301e', mud: '#3d3a26', sand: '#b9a57a', grass: '#4f7a32', grass2: '#7a8c3a', rock: '#77726a', snow: '#eef2f6', snowLine: 38 },
    trees: { count: 900, pine: 0.62, autumn: 0.12, snowy: false },
    reeds: true, lilies: true, pier: 'wood',
    waterTint: null, calm: 1, fog: [60, 760],
    extras: [],
  },
  {
    id: 'valley', name: '안개 계곡', icon: '🏔️', price: 200, water: 'fresh',
    desc: '폭포가 쏟아지는 깊은 협곡의 에메랄드빛 소(沼). 산천어와 귀한 열목어가 산다.',
    card: 'linear-gradient(160deg,#4a6a5a,#1f6a62 55%,#0c2a2a)',
    basin: { cx: 0, cz: -72, rx: 30, rz: 70, depth: 5.5, shoreRise: 30, mtn: 120, mtnStart: 0.22, noise: 0.1, cliff: true },
    palette: { deep: '#18281e', mud: '#3a3a30', sand: '#8a8478', grass: '#3f6a2c', grass2: '#56702e', rock: '#6a6862', snow: '#eef2f6', snowLine: 60 },
    trees: { count: 1100, pine: 0.85, autumn: 0.05, snowy: false },
    reeds: false, lilies: false, pier: 'wood',
    waterTint: { deep: '#0b3a36', shal: '#2f8a76' }, calm: 0.55, fog: [40, 560],
    extras: ['rocks', 'waterfall'],
  },
  {
    id: 'sea', name: '푸른 바다 방파제', icon: '🌊', price: 600, water: 'sea',
    desc: '수평선이 펼쳐진 방파제. 고등어·우럭부터 바다의 탄환 참다랑어까지 노릴 수 있다.',
    card: 'linear-gradient(160deg,#4aa0d0,#1a5a9a 55%,#0a2448)',
    basin: { cx: 0, cz: -520, rx: 520, rz: 520, depth: 14, shoreRise: 90, mtn: 400, mtnStart: 0.12, noise: 0.006 },
    palette: { deep: '#1e2a2a', mud: '#5a5440', sand: '#d2c29a', grass: '#5a7a38', grass2: '#7a8a40', rock: '#7a7670', snow: '#eef2f6', snowLine: 60 },
    trees: { count: 260, pine: 0.75, autumn: 0.0, snowy: false },
    reeds: false, lilies: false, pier: 'concrete',
    waterTint: { deep: '#0a3a6e', shal: '#1d7aa0' }, calm: 1.7, fog: [140, 950], waterSize: 1500,
    extras: ['tetrapods', 'lighthouse', 'birds'],
  },
  {
    id: 'glacier', name: '설산 빙하호', icon: '❄️', price: 1500, water: 'fresh',
    desc: '눈 덮인 봉우리에 둘러싸인 얼음 호수. 빙어와 곤들매기, 그리고 고대의 철갑상어가 잠들어 있다.',
    card: 'linear-gradient(160deg,#c8dcec,#4a8aa8 55%,#12304a)',
    basin: { cx: 0, cz: -50, rx: 62, rz: 48, depth: 7.5, shoreRise: 20, mtn: 110, mtnStart: 0.3, noise: 0.14 },
    palette: { deep: '#1a2a30', mud: '#3a4a50', sand: '#a4aeb4', grass: '#e6edf3', grass2: '#c9d6e0', rock: '#6d7880', snow: '#f4f8fb', snowLine: 6 },
    trees: { count: 650, pine: 1, autumn: 0, snowy: true },
    reeds: false, lilies: false, pier: 'snowwood',
    waterTint: { deep: '#0a3550', shal: '#3a90a8' }, calm: 0.45, fog: [60, 700], skyTint: '#d0e0f0',
    extras: ['ice', 'snow', 'rocks'],
  },
];

export function locationById(id) {
  return LOCATIONS.find((l) => l.id === id) || LOCATIONS[0];
}
