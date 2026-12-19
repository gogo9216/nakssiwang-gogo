import { cookTagsHTML } from './cooking.js';
// Diablo-style random "affixes" rolled on every catch, and the item-tooltip renderer.
import { levelReq } from './rpg.js';
import { RARITY, RODS } from './fishdata.js';
import { locationById } from './locations.js';
import { LEGEND_FISH } from './legend.js';

/** legendary fish can only be caught on location (GPS), so they are worth a fortune */
export const LEGEND_PREMIUM = 10; // on top of SELL_MULT (5): legends keep their old ×50 price

const AFFIXES = [
  { id: 'value', w: 10, range: [10, 30], text: (v) => `판매 가치 <em>+${v}%</em>`, mult: (v) => 1 + v / 100 },
  { id: 'shine', w: 8, range: [5, 25], text: (v) => `비늘 광택 <em>+${v}%</em>`, mult: (v) => 1 + v / 100 },
  { id: 'fresh', w: 8, range: [5, 20], text: (v) => `선도 <em>+${v}%</em>`, mult: (v) => 1 + v / 100 },
  { id: 'fat', w: 6, range: [5, 30], text: (v) => `지방 함량 <em>+${v}%</em>`, mult: (v) => 1 + v / 200 },
  { id: 'fight', w: 8, range: [40, 100], text: (v) => `투지 <em>${v}</em>`, mult: (v) => 1 + (v - 40) / 400 },
  { id: 'age', w: 7, range: [2, 25], text: (v) => `추정 나이 <em>${v}년</em>`, mult: (v) => 1 + v / 200 },
  { id: 'speed', w: 6, range: [8, 24], text: (v) => `헤엄 속도 <em>+${v}%</em>`, mult: () => 1.05 },
  { id: 'roe', w: 3, range: null, text: () => '알을 밴 개체 <em>(가치 +25%)</em>', mult: () => 1.25 },
  { id: 'scar', w: 5, range: [5, 15], bad: true, text: (v) => `지느러미 손상 <em>-${v}%</em>`, mult: (v) => 1 - v / 100 },
];
const AFFIX_COUNT = [0, 1, 2, 3, 3, 4];
export const RARITY_MULT = [0, 1, 1.6, 2.5, 4, 7];

const rint = (a, b) => Math.round(a + Math.random() * (b - a));

export function rollAffixes(sp) {
  const ancient = Math.random() < (sp.rarity >= 3 ? 0.05 : 0.025);
  const n = AFFIX_COUNT[sp.rarity];
  const pool = AFFIXES.slice();
  const out = [];
  for (let i = 0; i < n && pool.length; i++) {
    let total = pool.reduce((s, a) => s + a.w, 0);
    let r = Math.random() * total;
    let k = 0;
    for (; k < pool.length - 1; k++) { r -= pool[k].w; if (r <= 0) break; }
    const a = pool.splice(k, 1)[0];
    const greater = !a.bad && a.range && (ancient || Math.random() < 0.1);
    const v = a.range ? (greater ? Math.round(a.range[1] * 1.5) : rint(a.range[0], a.range[1])) : 0;
    out.push({ id: a.id, v, g: !!greater });
  }
  return { affixes: out, ancient };
}

function affixDef(id) { return AFFIXES.find((a) => a.id === id); }

/** market rate on top of the base table prices: early catches must pay for the first gear quickly.
 *  The vortex pond bites very fast, so its own fish get less of the raise. */
export const SELL_MULT = 5;
function sellMult(sp) { return sp.locs && sp.locs.length === 1 && sp.locs[0] === 'hidden' ? 3 : SELL_MULT; }

/** Computes sell value, size percentile and "fish power" for a caught fish record. */
export function appraise(rec, sp) {
  const sizeF = Math.min(1, Math.max(0, (rec.len - sp.len[0]) / (sp.len[1] - sp.len[0])));
  let value = sp.price * (0.7 + 1.3 * sizeF) * RARITY_MULT[sp.rarity] * sellMult(sp);
  for (const a of rec.affixes) { const d = affixDef(a.id); if (d) value *= d.mult(a.v); }
  if (rec.ancient) value *= 2;
  if (LEGEND_FISH.has(sp.id)) value *= LEGEND_PREMIUM;
  const u = Math.pow(sizeF, 1 / 1.7);
  const top = Math.max(1, Math.round((1 - u) * 100));
  const power = Math.min(999, Math.round(100 + sp.rarity * 120 + sizeF * 200 + (rec.ancient ? 100 : 0)));
  return { value: Math.max(1, Math.round(value)), top, power, sizeF };
}

export function fmtWeight(g) { return g >= 1000 ? (g / 1000).toFixed(2) + ' kg' : Math.round(g) + ' g'; }

function hourText(h) {
  const hh = Math.floor(h), mm = Math.floor((h - hh) * 60);
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
}

/** Returns the HTML of a Diablo-style item tooltip for a caught fish. */
export function tooltipHTML(rec, sp, opts = {}) {
  const r = RARITY[sp.rarity];
  const ap = appraise(rec, sp);
  const loc = locationById(rec.loc);
  const kind = sp.special ? '합성 특이종' : loc.water === 'sea' ? '바다 물고기' : '민물고기';
  const w = sp.k * rec.len ** 3;
  const powerDots = '◆'.repeat(Math.min(5, Math.max(1, Math.round(sp.power * 1.6)))).padEnd(5, '◇');
  const lines = rec.affixes.map((a) => {
    const d = affixDef(a.id);
    if (!d) return '';
    const range = d.range && !a.g ? ` <span class="rng">[${d.range[0]} - ${d.range[1]}]</span>` : '';
    return `<li class="${d.bad ? 'bad' : ''} ${a.g ? 'greater' : ''}"><i>${a.g ? '✪' : '◆'}</i>${d.text(a.v)}${range}</li>`;
  }).join('');
  const aspect = sp.aspect
    ? `<div class="aspect ${sp.rarity === 5 ? 'unique' : ''}"><i>✦</i> ${sp.aspect.replace(/^([^:]+):/, '<b>$1</b>:')}</div>` : '';
  const badge = opts.badge ? `<div class="badge">${opts.badge}</div>` : '';
  // card face: GPS legends keep the dark legendary card, rare (or ancient) fish get gold, the rest silver
  const tier = sp.special ? 'tier-special' : LEGEND_FISH.has(sp.id) ? 'tier-legend' : (sp.rarity >= 3 || rec.ancient) ? 'tier-gold' : 'tier-silver';
  const pic = opts.img ? `<div class="pic"><img src="${opts.img}" alt=""><span>${rec.len.toFixed(0)}cm</span></div>` : '';
  return `<div class="d4 ${tier} ${rec.ancient ? 'ancient' : ''} ${pic ? 'hasPic' : ''}" style="--rc:${r.color}">
    <div class="hdr">
      <div class="hdTxt">
        ${badge}
        <div class="nm">${rec.ancient ? '<span class="anc">고대의</span> ' : ''}${sp.name}</div>
        <div class="ty">${rec.ancient ? '고대 ' : ''}${r.name} ${kind}</div>
        <div class="ip"><b>${ap.power}</b> 물고기 파워</div>
        ${cookTagsHTML(sp)}
      </div>
      ${pic}
    </div>
    <div class="bd">
      <div class="big">${rec.len.toFixed(1)}<span> cm</span></div>
      <div class="bigsub">길이 · 상위 ${ap.top}% 크기</div>
      <ul class="base">
        <li><i>◆</i>무게 <em>${fmtWeight(w)}</em></li>
        <li><i>◆</i>힘 <em class="dots">${powerDots}</em></li>
        <li><i>◆</i>서식지 <em>${loc.name}</em></li>
      </ul>
      ${lines ? `<div class="sep"></div><ul class="aff">${lines}</ul>` : ''}
      ${aspect}
      <div class="sep"></div>
      <div class="flavor">“${sp.desc}”</div>
      <div class="ft">
        ${sp.minRod > 0 ? `<div class="req">필요 장비: ${['', '중급', '상급', '최상급'][sp.minRod]} 이상 낚싯대 <span style="opacity:.6">(${RODS.filter((r) => r.tier === sp.minRod).map((r) => r.name).join(', ')} 등)</span></div>` : ''}
        ${levelReq(sp) > 1 ? `<div class="req">필요 레벨: Lv.${levelReq(sp)}</div>` : ''}
        ${LEGEND_FISH.has(sp.id) ? `<div class="row legendPrem"><span>📍 전설 프리미엄</span><span class="gold">×${LEGEND_PREMIUM * SELL_MULT}</span></div>` : ''}
        <div class="row"><span>판매 가치</span><span class="gold">${ap.value.toLocaleString()} <b class="coin"></b></span></div>
        <div class="row dim"><span>${sp.en}</span><span>${rec.hour !== undefined ? hourText(rec.hour) : ''}</span></div>
      </div>
      ${opts.footer || ''}
    </div>
  </div>`;
}
