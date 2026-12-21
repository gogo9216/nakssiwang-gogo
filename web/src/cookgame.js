// Cooking minigame: the player cooks the dish instead of it appearing at once.
//   구이 (grill) — tap 뒤집기 when the side turns golden, twice (side 1, side 2)
//   탕 (stew)    — hold the fire button to keep the broth inside the simmer zone for 7 s
//   회 (raw)     — the knife swings across the fillet; tap to slice on each guide line (5 slices)
// The score (0..1) becomes a grade that scales the dish's XP and price.

export const GRADES = [
  { id: 'S', min: 0.9, name: '명품', stars: '🌟🌟🌟', xp: 1.6, val: 1.5, color: '#ffd84a' },
  { id: 'A', min: 0.72, name: '훌륭해요', stars: '⭐⭐⭐', xp: 1.3, val: 1.25, color: '#9ff07a' },
  { id: 'B', min: 0.5, name: '좋아요', stars: '⭐⭐', xp: 1, val: 1, color: '#7fd6ff' },
  { id: 'C', min: 0.28, name: '그럭저럭', stars: '⭐', xp: 0.8, val: 0.85, color: '#d6d6d6' },
  { id: 'D', min: -1, name: '실패', stars: '💥', xp: 0, val: 0, color: '#ff7a6a' }, // ruined: no dish
];
export const gradeOf = (score) => GRADES.find((g) => score >= g.min);
export const gradeById = (id) => GRADES.find((g) => g.id === id) || GRADES[2];
/** a word in front of the dish name for the best and the worst grades */
export function gradePrefix(q, m) {
  if (q === 'S') return '명품 ';
  if (q === 'D') return { grill: '까맣게 탄 ', stew: '밍밍한 ', raw: '삐뚤빼뚤 ' }[m] || '';
  return '';
}

const CSS = `
#cookGame { position: fixed; inset: 0; z-index: 70; display: none; color: #fff; text-align: center; touch-action: none; user-select: none; -webkit-user-select: none;
  background: radial-gradient(circle at 50% 40%, rgba(60,34,18,.94), rgba(10,6,4,.97) 70%); font-family: inherit; }
#cookGame.show { display: block; }
#cookGame .cgHead { position: absolute; top: max(10px, env(safe-area-inset-top)); left: 0; right: 0; font-size: 18px; font-weight: 800; letter-spacing: .02em; }
#cookGame .cgHead small { display: block; font-size: 12px; font-weight: 500; opacity: .75; margin-top: 2px; }
#cookGame .cgStage { position: absolute; left: 50%; top: 46%; transform: translate(-50%, -50%); width: min(560px, 88vw); height: min(230px, 46vh); }
#cookGame .cgBar { position: absolute; left: 50%; bottom: max(84px, calc(env(safe-area-inset-bottom) + 84px)); transform: translateX(-50%); width: min(460px, 76vw); height: 18px; border-radius: 10px; border: 2px solid rgba(255,255,255,.55); overflow: visible; }
#cookGame .cgBar .zone { position: absolute; top: -2px; bottom: -2px; border: 2px solid #fff; border-radius: 6px; box-shadow: 0 0 12px rgba(255,230,120,.9); }
#cookGame .cgBar .needle { position: absolute; top: -9px; width: 4px; height: 32px; margin-left: -2px; border-radius: 2px; background: #fff; box-shadow: 0 0 8px #000; }
#cookGame .cgBtn { position: absolute; left: 50%; bottom: max(18px, env(safe-area-inset-bottom)); transform: translateX(-50%); min-width: 200px; padding: 12px 26px; border-radius: 30px; font-size: 18px; font-weight: 800; color: #fff; border: 0;
  background: linear-gradient(180deg, color-mix(in srgb, var(--mc) 90%, #fff), var(--mc)); box-shadow: 0 4px 0 rgba(0,0,0,.45), 0 0 22px color-mix(in srgb, var(--mc) 60%, transparent); }
#cookGame .cgBtn:active, #cookGame .cgBtn.down { transform: translateX(-50%) translateY(3px); box-shadow: 0 1px 0 rgba(0,0,0,.45); filter: brightness(1.15); }
#cookGame .cgCancel { position: absolute; right: max(12px, env(safe-area-inset-right)); top: max(10px, env(safe-area-inset-top)); background: rgba(255,255,255,.14); color: #fff; border: 1px solid rgba(255,255,255,.3); border-radius: 18px; padding: 6px 14px; font-size: 13px; }
#cookGame .cgIntro { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; background: rgba(0,0,0,.55); z-index: 3; }
#cookGame .cgIntro .big { font-size: 46px; }
#cookGame .cgIntro p { margin: 0 16px; font-size: 15px; line-height: 1.5; max-width: 440px; }
#cookGame .cgIntro .go { position: static; transform: none; margin-top: 8px; }
#cookGame .cgIntro .go:active { transform: translateY(3px); }
#cookGame .cgPop { position: absolute; left: 50%; top: 22%; transform: translate(-50%, 0); font-size: 26px; font-weight: 900; text-shadow: 0 2px 6px #000; pointer-events: none; animation: cgPop .8s ease-out forwards; white-space: nowrap; }
@keyframes cgPop { 0% { opacity: 0; transform: translate(-50%, 10px) scale(.6); } 18% { opacity: 1; transform: translate(-50%, 0) scale(1.15); } 70% { opacity: 1; transform: translate(-50%, -6px) scale(1); } 100% { opacity: 0; transform: translate(-50%, -18px) scale(1); } }
#cookGame .cgMeter { position: absolute; top: max(56px, calc(env(safe-area-inset-top) + 56px)); left: 50%; transform: translateX(-50%); font-size: 13px; opacity: .85; }
#cookGame .cgDots { letter-spacing: 4px; font-size: 15px; }
/* grill */
#cookGame .grate { position: absolute; inset: 14% 4% 6% 4%; border-radius: 14px; background:
  repeating-linear-gradient(90deg, transparent 0 22px, #2a2a2a 22px 28px), radial-gradient(ellipse at 50% 85%, #ff7a1a, #a32a08 45%, #2a0c04 80%);
  box-shadow: inset 0 0 30px #000, 0 10px 30px rgba(0,0,0,.6); }
#cookGame .grate::after { content: ''; position: absolute; inset: 0; border-radius: 14px; background: radial-gradient(ellipse at 50% 100%, rgba(255,160,40,.5), transparent 60%); animation: cgEmber 1.3s ease-in-out infinite alternate; }
@keyframes cgEmber { from { opacity: .45; } to { opacity: 1; } }
#cookGame .gfish { position: absolute; left: 50%; top: 50%; width: 74%; transform: translate(-50%, -50%); transition: transform .35s; z-index: 1; }
#cookGame .gfish.flip { transform: translate(-50%, -50%) scaleY(-1); }
#cookGame .smoke { position: absolute; bottom: 30%; width: 34px; height: 34px; border-radius: 50%; background: rgba(230,230,230,.35); filter: blur(6px); animation: cgSmoke 1.6s linear infinite; z-index: 2; }
@keyframes cgSmoke { from { transform: translateY(0) scale(.6); opacity: .0; } 20% { opacity: var(--o, .5); } to { transform: translateY(-150px) scale(2.2); opacity: 0; } }
/* stew */
#cookGame .pot { position: absolute; left: 50%; top: 52%; transform: translate(-50%, -50%); width: min(300px, 60vw); height: min(150px, 30vh); border-radius: 0 0 50% 50% / 0 0 60% 60%; background: linear-gradient(180deg, #555, #222); box-shadow: 0 10px 30px #000; }
#cookGame .pot .broth { position: absolute; left: 6%; right: 6%; top: 6%; height: 26%; border-radius: 50%; background: radial-gradient(ellipse at 50% 40%, #ff7b3a, #b8280e 70%); overflow: hidden; }
#cookGame .pot .broth i { position: absolute; width: 12px; height: 12px; border-radius: 50%; border: 2px solid rgba(255,220,180,.8); animation: cgBub var(--t, 1s) ease-in infinite; animation-delay: var(--d); left: var(--x); top: var(--y); opacity: 0; }
@keyframes cgBub { 0% { transform: scale(.2); opacity: 0; } 50% { opacity: 1; } 100% { transform: scale(1.2); opacity: 0; } }
#cookGame .flame { position: absolute; left: 50%; bottom: -6%; transform: translateX(-50%); font-size: 40px; transition: transform .15s, filter .15s; filter: drop-shadow(0 0 10px #ff6a00); }
#cookGame .therm { position: absolute; right: 2%; top: 4%; bottom: 4%; width: 22px; border-radius: 12px; border: 2px solid rgba(255,255,255,.6);
  background: linear-gradient(0deg, #3a6bff, #39d0ff 30%, #ffd84a 55%, #ff7a1a 75%, #ff1a1a); }
#cookGame .therm .zone { position: absolute; left: -6px; right: -6px; border: 2px solid #fff; border-radius: 6px; box-shadow: 0 0 10px rgba(255,255,255,.8); transition: none; }
#cookGame .therm .lvl { position: absolute; left: -10px; right: -10px; height: 4px; background: #fff; box-shadow: 0 0 6px #000; border-radius: 2px; }
#cookGame .steam { position: absolute; left: 50%; top: 16%; width: 160px; transform: translateX(-50%); }
/* raw */
#cookGame .board { position: absolute; inset: 8% 2%; border-radius: 16px; background: repeating-linear-gradient(95deg, #c99a62 0 18px, #bd8c55 18px 31px); box-shadow: 0 10px 30px rgba(0,0,0,.6); }
#cookGame .fillet { position: absolute; left: 8%; right: 8%; top: 24%; bottom: 24%; border-radius: 46% 14% 14% 46% / 50% 30% 30% 50%;
  background: repeating-linear-gradient(115deg, #ff9d86 0 10px, #ffc2b2 10px 13px); box-shadow: inset 0 -8px 16px rgba(160,40,30,.35); overflow: hidden; }
#cookGame .fillet.white { background: repeating-linear-gradient(115deg, #f3ece2 0 10px, #fffaf2 10px 13px); }
#cookGame .guide { position: absolute; top: 18%; bottom: 18%; width: 0; border-left: 3px dashed rgba(255,255,255,.45); }
#cookGame .guide.now { border-left-color: #fff; filter: drop-shadow(0 0 6px #fff); }
#cookGame .guide.done { border-left: 0; }
#cookGame .cut { position: absolute; top: 20%; bottom: 20%; width: 3px; margin-left: -1px; background: rgba(110,20,10,.75); box-shadow: 1px 0 0 rgba(255,255,255,.6); }
#cookGame .knife { position: absolute; top: 0; bottom: 0; width: 0; }
#cookGame .knife::before { content: ''; position: absolute; top: 12%; bottom: 12%; left: -1px; width: 2px; background: rgba(255,255,255,.95); box-shadow: 0 0 8px #fff; }
#cookGame .knife b { position: absolute; top: -6px; left: -18px; font-size: 32px; transform: rotate(-90deg); }
/* result */
#cookGame .cgRes { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; background: rgba(0,0,0,.55); z-index: 4; animation: cgIn .35s ease-out; }
@keyframes cgIn { from { opacity: 0; transform: scale(1.08); } to { opacity: 1; transform: scale(1); } }
#cookGame .cgRes .st { font-size: 34px; }
#cookGame .cgRes .gr { font-size: 38px; font-weight: 900; text-shadow: 0 0 18px currentColor; }
#cookGame .cgRes .sc { font-size: 14px; opacity: .85; }
#cookGame .cgRes .mul { font-size: 15px; margin-top: 2px; }
#cookGame .cgRes .ok { position: static; transform: none; margin-top: 12px; }
#cookGame .cgRes .ok:active { transform: translateY(3px); }
`;

const INFO = {
  grill: { title: '🔥 생선 구이', how: '생선이 <b style="color:#ffd84a">노릇노릇한 황금색 구간</b>에 들어왔을 때 <b>뒤집기</b>를 누르세요.<br>한 면씩 두 번 — 너무 빠르면 덜 익고, 늦으면 타요!', btn: '🍳 뒤집기' },
  stew: { title: '🍲 매운탕 끓이기', how: '<b>불 키우기</b> 버튼을 누르고 있으면 온도가 오르고, 떼면 내려가요.<br>온도를 <b style="color:#fff">하얀 테두리 구간</b> 안에 7초 동안 유지하세요. 구간은 조금씩 움직여요!', btn: '🔥 불 키우기 (누르고 있기)' },
  raw: { title: '🔪 회 뜨기', how: '칼이 좌우로 움직여요. <b>빛나는 점선</b> 위에 칼이 왔을 때 <b>썰기</b>를 누르세요.<br>5점을 썰어요 — 갈수록 칼이 빨라져요!', btn: '🔪 썰기' },
};

let styled = false;
function ensureCss() {
  if (styled) return;
  styled = true;
  const s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s);
}

/**
 * Plays the minigame for one dish. Resolves with the score (0..1), or null if the player cancels
 * before starting. opts: { m, color, img, fishName, sound, haptics, white (white-fleshed fish) }
 */
export function playCookGame(opts) {
  ensureCss();
  let root = document.getElementById('cookGame');
  if (!root) { root = document.createElement('div'); root.id = 'cookGame'; document.body.appendChild(root); }
  const { m, sound, haptics } = opts;
  const info = INFO[m];
  root.style.setProperty('--mc', opts.color || '#ff9b4a');
  root.innerHTML = `<div class="cgHead">${info.title}<small>${opts.fishName}</small></div><div class="cgMeter"></div><div class="cgStage"></div>
    <button class="cgBtn" style="visibility:hidden">${info.btn}</button>
    <div class="cgIntro"><div class="big">${info.title.split(' ')[0]}</div><p>${info.how}</p><p style="font-size:12px;opacity:.75">잘할수록 요리의 경험치와 판매가가 올라가요 (최대 ×1.6) · 실패하면 요리를 망쳐요!</p>
      <button class="cgBtn go">시작!</button></div>
    <button class="cgCancel">취소</button>`;
  root.classList.add('show');
  const $ = (s) => root.querySelector(s);
  const stage = $('.cgStage'), btn = $('.cgBtn'), meter = $('.cgMeter');
  const pop = (text, color) => {
    const p = document.createElement('div'); p.className = 'cgPop'; p.textContent = text; p.style.color = color || '#fff';
    root.appendChild(p); setTimeout(() => p.remove(), 820);
  };
  const judge = (s) => s >= 0.9 ? ['완벽해요!', '#ffd84a'] : s >= 0.7 ? ['좋아요!', '#9ff07a'] : s >= 0.4 ? ['괜찮아요', '#7fd6ff'] : ['아쉬워요…', '#ff9a8a'];
  const buzz = (s) => haptics && haptics.pattern(s >= 0.7 ? [[30, 200], [50, 0], [30, 200]] : [[90, 120]]);

  return new Promise((resolve) => {
    let raf = 0, done = false;
    const finish = (score) => {
      if (done) return; done = true;
      score = Math.max(0, Math.min(1, score));
      cancelAnimationFrame(raf);
      btn.style.visibility = 'hidden';
      const g = gradeOf(score);
      if (sound) { if (g.id === 'D') sound.fail && sound.fail(); else [523.25, 659.25, 783.99, 1046.5].slice(0, g.id === 'S' ? 4 : g.id === 'A' ? 3 : 2).forEach((f, i) => sound.tone(f, i * 0.09, 0.35, 'triangle', 0.08)); }
      if (haptics) haptics.pattern(g.id === 'S' ? [[60, 255], [50, 0], [60, 255], [50, 0], [160, 255]] : [[80, 160]]);
      const res = document.createElement('div'); res.className = 'cgRes';
      res.innerHTML = `<div class="st">${g.stars}</div><div class="gr" style="color:${g.color}">${g.name}</div>
        <div class="sc">솜씨 ${Math.round(score * 100)}점</div>
        ${g.id === 'D' ? `<div class="mul" style="color:${g.color}">요리를 망쳤어요… 먹을 수도 팔 수도 없어요</div>
        <button class="cgBtn ok">😢 확인</button>` : `<div class="mul">경험치 <b style="color:${g.color}">×${g.xp}</b> · 판매가 <b style="color:${g.color}">×${g.val}</b></div>
        <button class="cgBtn ok">🍽️ 완성!</button>`}`;
      root.appendChild(res);
      res.querySelector('.ok').onclick = () => { root.classList.remove('show'); root.innerHTML = ''; resolve(score); };
    };
    $('.cgCancel').onclick = () => { if (done) return; done = true; cancelAnimationFrame(raf); root.classList.remove('show'); root.innerHTML = ''; resolve(null); };
    $('.go').onclick = () => {
      $('.cgIntro').remove(); $('.cgCancel').remove(); // once started, the dish has to be finished
      btn.style.visibility = 'visible';
      if (sound) sound.cook(m);
      ({ grill, stew, raw })[m]();
    };

    // ------------------------------------------------ 구이: two timed flips
    function grill() {
      stage.innerHTML = `<div class="grate"></div><img class="gfish" src="${opts.img}" alt="">${[0, 1, 2, 3].map((i) => `<i class="smoke" style="left:${22 + i * 17}%;animation-delay:${i * 0.4}s"></i>`).join('')}`;
      const bar = document.createElement('div'); bar.className = 'cgBar';
      bar.style.background = 'linear-gradient(90deg, #ffc7b5, #f6d7a0 35%, #e8a43a 55%, #c97a22 70%, #6b3510 85%, #111)';
      const Z0 = 0.55, Z1 = 0.72, ZC = (Z0 + Z1) / 2;
      bar.innerHTML = `<div class="zone" style="left:${Z0 * 100}%;width:${(Z1 - Z0) * 100}%"></div><div class="needle"></div>`;
      root.appendChild(bar);
      const needle = bar.querySelector('.needle'), fish = stage.querySelector('.gfish'), smokes = stage.querySelectorAll('.smoke');
      const scores = [];
      let side = 0, d = 0, t0 = performance.now(), last = t0, wait = 0, sizzle = 0;
      const speed = () => (side === 0 ? 0.36 : 0.48) * (0.6 + 0.8 * d); // slow at first, faster as it browns
      meter.innerHTML = '<span class="cgDots">⚪⚪</span>';
      const dots = () => { meter.innerHTML = `<span class="cgDots">${scores.map((s) => s >= 0.7 ? '🟢' : s >= 0.4 ? '🟡' : '🔴').join('')}${'⚪'.repeat(2 - scores.length)}</span>`; };
      const look = () => {
        const k = Math.min(1, d);
        fish.style.filter = `sepia(${Math.min(1, k * 1.4)}) saturate(${1 + k}) brightness(${1.05 - Math.max(0, k - 0.55) * 1.6})`;
        smokes.forEach((s) => s.style.setProperty('--o', (0.15 + k * 0.7).toFixed(2)));
        needle.style.left = (k * 100) + '%';
      };
      const tap = () => {
        if (done || wait > 0 || scores.length >= 2) return;
        const s = Math.max(0, 1 - Math.abs(d - ZC) / 0.3);
        scores.push(d >= 1 ? 0 : s);
        const [w, c] = d >= 1 ? ['타버렸어요!', '#ff7a6a'] : d < Z0 - 0.15 ? ['덜 익었어요', '#ffb0a0'] : judge(s);
        pop(w, c); buzz(s); dots();
        if (sound) sound.click(0.2, 900);
        if (scores.length >= 2) { look(); setTimeout(() => finish(scores.reduce((a, b) => a + b, 0) / 2), 650); return; }
        side = 1; d = 0; wait = 0.55;
        fish.classList.toggle('flip');
      };
      btn.onpointerdown = (e) => { e.preventDefault(); tap(); };
      const loop = (now) => {
        const dt = Math.min(0.1, (now - last) / 1000); last = now;
        if (wait > 0) wait -= dt;
        else if (scores.length < 2) {
          d += speed() * dt;
          if (d >= 1.0) { d = 1; tap(); } // left on too long: burnt, flip anyway
          sizzle -= dt; if (sizzle <= 0 && sound) { sound.cook('grill'); sizzle = 1.1; }
        }
        look();
        if (!done) raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    }

    // ------------------------------------------------ 탕: hold to keep the heat in the zone
    function stew() {
      const bubbles = Array.from({ length: 12 }, (_, i) => `<i style="--x:${8 + Math.random() * 80}%;--y:${10 + Math.random() * 70}%;--d:${(Math.random()).toFixed(2)}s"></i>`).join('');
      stage.innerHTML = `<div class="pot"><div class="broth">${bubbles}</div><div class="flame">🔥</div></div>
        <div class="therm"><div class="zone"></div><div class="lvl"></div></div>`;
      const zoneEl = stage.querySelector('.therm .zone'), lvl = stage.querySelector('.therm .lvl'), flame = stage.querySelector('.flame');
      const broth = stage.querySelector('.broth'), bubs = broth.querySelectorAll('i');
      const DUR = 7, ZW = 0.2;
      let temp = 0.3, heat = false, el = 0, inside = 0, last = performance.now(), bub = 0, warn = 0;
      const down = (e) => { e.preventDefault(); heat = true; btn.classList.add('down'); };
      const up = () => { heat = false; btn.classList.remove('down'); };
      btn.onpointerdown = down; btn.onpointerup = up; btn.onpointercancel = up; btn.onpointerleave = up;
      // holding anywhere on the screen also works
      root.onpointerdown = (e) => { if (e.target === root || stage.contains(e.target)) down(e); };
      root.onpointerup = up;
      const loop = (now) => {
        const dt = Math.min(0.1, (now - last) / 1000); last = now;
        el += dt;
        temp += (heat ? 0.42 : -0.3) * dt;
        temp = Math.max(0, Math.min(1, temp));
        const zc = 0.6 + Math.sin(el * 0.9) * 0.12 + Math.sin(el * 2.3 + 1) * 0.04; // the simmer zone drifts
        const z0 = zc - ZW / 2, z1 = zc + ZW / 2;
        const ok = temp >= z0 && temp <= z1;
        if (ok) inside += dt;
        zoneEl.style.bottom = (z0 * 100) + '%'; zoneEl.style.height = (ZW * 100) + '%';
        zoneEl.style.boxShadow = ok ? '0 0 16px #9ff07a' : '0 0 10px rgba(255,255,255,.8)';
        zoneEl.style.borderColor = ok ? '#9ff07a' : '#fff';
        lvl.style.bottom = `calc(${temp * 100}% - 2px)`;
        flame.style.transform = `translateX(-50%) scale(${heat ? 1.35 : 0.8})`;
        broth.style.filter = `brightness(${0.75 + temp * 0.5})`;
        bubs.forEach((b) => b.style.setProperty('--t', (1.6 - temp * 1.2).toFixed(2) + 's'));
        bub -= dt; if (bub <= 0 && temp > 0.45 && sound) { sound.cook('stew'); bub = 1.5 - temp; }
        warn -= dt;
        if (!ok && warn <= 0 && el > 0.8) { pop(temp > z1 ? '넘쳐요! 불 줄여요' : '식어요! 불 키워요', temp > z1 ? '#ff9a8a' : '#9fd8ff'); warn = 1.6; haptics && haptics.buzz(40, 90); }
        const frac = inside / Math.max(el, 0.001);
        meter.innerHTML = `⏱ ${Math.max(0, DUR - el).toFixed(1)}초 · 적정 온도 ${Math.round(frac * 100)}%`;
        if (el >= DUR) { root.onpointerdown = null; root.onpointerup = null; up(); finish(Math.min(1, (inside / DUR) * 1.12)); return; }
        if (!done) raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    }

    // ------------------------------------------------ 회: five timed slices
    function raw() {
      const N = 5, G = Array.from({ length: N }, (_, i) => 0.2 + i * 0.15);
      stage.innerHTML = `<div class="board"><div class="fillet${opts.white ? ' white' : ''}">${G.map((x, i) => `<i class="guide${i === 0 ? ' now' : ''}" style="left:${(x - 0.08) / 0.84 * 100}%"></i>`).join('')}</div><div class="knife"><b>🔪</b></div></div>`;
      const fillet = stage.querySelector('.fillet'), knife = stage.querySelector('.knife'), guides = fillet.querySelectorAll('.guide');
      const scores = [];
      let x = 0, dir = 1, last = performance.now();
      meter.innerHTML = `<span class="cgDots">${'⚪'.repeat(N)}</span>`;
      const tap = () => {
        if (done || scores.length >= N) return;
        const i = scores.length, s = Math.max(0, 1 - Math.abs(x - G[i]) / 0.09);
        scores.push(s);
        const c = document.createElement('i'); c.className = 'cut'; c.style.left = ((x - 0.08) / 0.84 * 100) + '%'; fillet.appendChild(c);
        guides[i].classList.remove('now'); guides[i].classList.add('done');
        if (guides[i + 1]) guides[i + 1].classList.add('now');
        const [w, col] = judge(s); pop(w, col); buzz(s);
        if (sound) sound.tone(2400 + s * 800, 0, 0.05, 'square', 0.05);
        meter.innerHTML = `<span class="cgDots">${scores.map((v) => v >= 0.7 ? '🟢' : v >= 0.4 ? '🟡' : '🔴').join('')}${'⚪'.repeat(N - scores.length)}</span>`;
        if (scores.length >= N) setTimeout(() => finish(scores.reduce((a, b) => a + b, 0) / N), 600);
      };
      btn.onpointerdown = (e) => { e.preventDefault(); tap(); };
      const loop = (now) => {
        const dt = Math.min(0.1, (now - last) / 1000); last = now;
        const v = 0.55 + scores.length * 0.14; // faster with every slice
        x += dir * v * dt;
        if (x > 1) { x = 1; dir = -1; } else if (x < 0) { x = 0; dir = 1; }
        knife.style.left = (x * 100) + '%';
        if (!done) raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    }
  });
}
