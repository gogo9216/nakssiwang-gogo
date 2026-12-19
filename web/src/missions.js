// Beginner missions that walk a new angler through every part of the game.
// All are open at once and can be done in any order (the list order is only a suggestion);
// finishing one gives coins and XP.
// ev: the game event that counts; goal: how many; prog(save): progress read from the save (things done before count too).

export const MISSIONS = [
  { id: 'cast', icon: '🎣', title: '첫 캐스팅', desc: '던지기 버튼을 길게 눌렀다 떼서 찌를 던져요', ev: 'cast', goal: 1, coins: 100, xp: 10 },
  { id: 'catch1', icon: '🐟', title: '첫 물고기', desc: '진동이 오면 참았다가, 찌가 쑥 들어갈 때 챔질!', ev: 'catch', goal: 1, coins: 150, xp: 20,
    prog: (s) => Math.min(1, s.total || 0) },
  { id: 'sell', icon: '💰', title: '물고기 팔기', desc: '물고기 카드에서 [판매]를 눌러 코인을 벌어요', ev: 'sell', goal: 1, coins: 100, xp: 15 },
  { id: 'tank', icon: '🐠', title: '어항에 넣기', desc: '물고기를 낚으면 카드의 [어항에 넣기]를 눌러요', ev: 'tank', goal: 1, coins: 150, xp: 20 },
  { id: 'look', icon: '👀', title: '풍경 둘러보기', desc: '화면을 좌우로 드래그해서 주변 풍경을 감상해요', ev: 'look', goal: 1, coins: 50, xp: 10 },
  { id: 'bucket', icon: '🪣', title: '양동이 열기', desc: '발밑의 양동이를 눌러 잡은 물고기 기록을 봐요', ev: 'bucket', goal: 1, coins: 80, xp: 10 },
  { id: 'dex', icon: '📖', title: '도감 펼치기', desc: '오른쪽 위 📖 버튼으로 물고기 도감을 봐요', ev: 'dex', goal: 1, coins: 50, xp: 10 },
  { id: 'stat', icon: '📈', title: '스탯 올리기', desc: '왼쪽 위 Lv 칩을 눌러 스탯 포인트를 하나 찍어요', ev: 'stat', goal: 1, coins: 200, xp: 30,
    prog: (s) => (Object.values(s.char.stats).some((v) => v > 0) ? 1 : 0) },
  { id: 'bait', icon: '🪱', title: '새 미끼 쓰기', desc: '🛒 상점에서 지렁이 말고 다른 미끼를 사서 끼워요', ev: 'bait', goal: 1, coins: 200, xp: 25,
    prog: (s) => (s.bait !== 'worm' ? 1 : 0) },
  { id: 'spot', icon: '📍', title: '포인트 옮기기', desc: '📍 버튼에서 갈대 물가나 바위 곶으로 자리를 옮겨요', ev: 'spot', goal: 1, coins: 150, xp: 20 },
  { id: 'catch5', icon: '🧺', title: '물고기 5마리', desc: '물고기를 모두 5마리 낚아요', ev: 'catch', goal: 5, coins: 300, xp: 40,
    prog: (s) => Math.min(5, s.total || 0) },
  { id: 'skill', icon: '🌳', title: '기술 배우기', desc: 'Lv 칩 → 🌳 기술 트리에서 기술을 하나 익혀요', ev: 'skill', goal: 1, coins: 250, xp: 30,
    prog: (s) => (Object.values(s.skills || {}).some((v) => v > 0) ? 1 : 0) },
  { id: 'cooktool', icon: '🍳', title: '요리 도구 사기', desc: '🛒 상점의 🍳 요리 도구를 하나 사요 (숯불 석쇠 추천)', ev: 'cooktool', goal: 1, coins: 300, xp: 30,
    prog: (s) => (s.cookTools.length ? 1 : 0) },
  { id: 'eat', icon: '😋', title: '요리 먹기', desc: '재료를 사서 물고기를 요리하고 먹어요. 경험치가 쑥쑥!', ev: 'eat', goal: 1, coins: 400, xp: 60 },
  { id: 'mat', icon: '💎', title: '재료 건지기', desc: '찌가 스르르 잠길 때 건지면 특별한 재료가 나와요', ev: 'mat', goal: 1, coins: 400, xp: 50 },
  { id: 'rod', icon: '🎋', title: '새 낚싯대', desc: '🛒 상점에서 낚싯대를 사요. 좋은 낚싯대로 더 큰 물고기를!', ev: 'rod', goal: 1, coins: 500, xp: 60,
    prog: (s) => (s.owned.length > 1 ? 1 : 0) },
  { id: 'magic', icon: '✨', title: '마법 등급 물고기', desc: '이름이 파란색인 마법 등급 이상 물고기를 낚아요. 깊은 곳·새벽·저녁이 유리해요', ev: 'catch', goal: 1, coins: 500, xp: 70,
    when: (sp) => sp.rarity >= 2 },
  { id: 'profit', icon: '📈', title: '미끼 되팔아 수익', desc: '📈 미끼 시세에서 쌀 때 사 두고, 오른 뒤 되팔아 이익을 내요', ev: 'profit', goal: 1, coins: 500, xp: 60 },
  { id: 'firework', icon: '🎆', title: '밤하늘 불꽃놀이', desc: '🛒 상점에서 불꽃놀이 키트를 사서 밤에 쏘아 올려요', ev: 'firework', goal: 1, coins: 200, xp: 30 },
  { id: 'travel', icon: '🗺️', title: '새 낚시터로', desc: '🗺️ 지도에서 안개 계곡 같은 새 낚시터를 열고 가 봐요', ev: 'travel', goal: 1, coins: 1000, xp: 100 },
];
