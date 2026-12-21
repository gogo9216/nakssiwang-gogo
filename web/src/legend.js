// Legendary fish that only bite when the player is really standing in a particular place in Korea.
// The phone's GPS (FishingNative.startLocation, or the browser's geolocation) tells where the player is;
// within a spot's radius its fish joins the catch table of the matching in-game location.

/** coordinates are approximate centres of each area; r is the radius in km. A wide area (a coast,
 *  a long stream) has several points (pts): within r of any of them counts */
export const LEGENDS = [
  { id: 'soyang', name: '춘천 소양호', lat: 37.946, lon: 127.819, r: 2, pts: [{ n: '소양강댐', lat: 37.945, lon: 127.815 }, { n: '청평사 선착장', lat: 37.9855, lon: 127.81 }], fish: 'koi', loc: 'lake',
    story: '댐 아래 가장 깊은 물속에 황금빛 비늘이 번뜩인다는 전설이 있다.' },
  { id: 'baekcheon', name: '봉화 백천계곡', lat: 36.959, lon: 128.948, r: 2, fish: 'lenok', loc: 'valley',
    story: '천연기념물 열목어가 사는 가장 남쪽의 차가운 계곡.' },
  { id: 'namdaecheon', name: '양양 남대천', lat: 38.071, lon: 128.628, r: 2, pts: [{ n: '남대천 연어생태공원', lat: 38.071, lon: 128.622 }, { n: '남대천 하구', lat: 38.0753, lon: 128.634 }], fish: 'salmon', loc: 'sea',
    story: '가을이면 태어난 강을 찾아 연어 떼가 거슬러 오른다.' },
  { id: 'seogwipo', name: '제주 서귀포 앞바다', lat: 33.239, lon: 126.561, r: 2, pts: [{ n: '서귀포항', lat: 33.2393, lon: 126.5645 }, { n: '법환포구', lat: 33.2359, lon: 126.5155 }, { n: '중문 색달해변', lat: 33.2446, lon: 126.4115 }, { n: '쇠소깍', lat: 33.2522, lon: 126.6236 }], fish: 'tuna', loc: 'sea',
    story: '쿠로시오 난류를 타고 거대한 참다랑어가 지나간다.' },
  { id: 'hwacheon', name: '화천 얼음벌판', lat: 38.106, lon: 127.708, r: 2, fish: 'sturgeon', loc: 'glacier',
    story: '꽁꽁 언 강 아래, 1억 년을 살아온 갑옷 물고기가 잠들어 있다.' },
  { id: 'cheonggye', name: '서울 청계천', lat: 37.5695, lon: 127.005, r: 2, pts: [{ n: '청계광장', lat: 37.5693, lon: 126.9781 }, { n: '동대문 오간수교', lat: 37.5695, lon: 127.0085 }, { n: '고산자교', lat: 37.5713, lon: 127.0347 }], fish: 'cg_chub', loc: 'valley',
    story: '빌딩 숲 아래 되살아난 물길, 달 밝은 밤이면 은빛 왕피라미가 징검다리 사이를 스친다.' },
  { id: 'yangjae', name: '서울 양재천', lat: 37.4805, lon: 127.048, r: 2, pts: [{ n: '양재시민의숲', lat: 37.4702, lon: 127.0362 }, { n: '영동1교', lat: 37.4815, lon: 127.048 }, { n: '탄천 합류부', lat: 37.4925, lon: 127.0745 }], fish: 'yj_catfish', loc: 'lake',
    story: '버드나무 늘어진 둔치 아래, 수십 년 묵은 대왕메기가 산다는 소문이 돈다.' },
  { id: 'busan', name: '부산 바다 (해운대·광안리·오륙도)', lat: 35.135, lon: 129.105, r: 2, pts: [{ n: '해운대 해수욕장', lat: 35.1588, lon: 129.1603 }, { n: '광안리 해수욕장', lat: 35.1532, lon: 129.1186 }, { n: '오륙도', lat: 35.099, lon: 129.125 }], fish: 'bs_bream', loc: 'sea',
    story: '오륙도 물살 아래 용궁 문지기라 불리는 금빛 참돔이 산다. 광안대교 불빛이 켜지면 수면 가까이 오른다.' },
  { id: 'daegu', name: '대구 수성못·신천', lat: 35.845, lon: 128.605, r: 2, pts: [{ n: '수성못', lat: 35.8278, lon: 128.6178 }, { n: '신천 대봉교', lat: 35.856, lon: 128.603 }, { n: '신천 경대교', lat: 35.888, lon: 128.605 }], fish: 'dg_snakehead', loc: 'lake',
    story: '한여름 분지의 열기에도 수성못 깊은 곳은 서늘하다. 그 어둠 속에 흑룡이라 불리는 가물치가 산다.' },
];
export const LEGEND_FISH = new Set(LEGENDS.map((l) => l.fish));

/** great-circle distance in km */
export function distKm(a, b) {
  const R = 6371, rad = Math.PI / 180;
  const dLat = (b.lat - a.lat) * rad, dLon = (b.lon - a.lon) * rad;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.min(1, Math.sqrt(h)));
}
/** the nearest of an area's points to me: { d (km), pt } */
export function legendDist(me, L) {
  if (!L.pts) return { d: distKm(me, L), pt: L };
  let best = null;
  for (const p of L.pts) { const d = distKm(me, p); if (!best || d < best.d) best = { d, pt: p }; }
  return best;
}
/** compass word from a to b */
export function bearingWord(a, b) {
  const rad = Math.PI / 180;
  const y = Math.sin((b.lon - a.lon) * rad) * Math.cos(b.lat * rad);
  const x = Math.cos(a.lat * rad) * Math.sin(b.lat * rad) - Math.sin(a.lat * rad) * Math.cos(b.lat * rad) * Math.cos((b.lon - a.lon) * rad);
  const deg = (Math.atan2(y, x) / rad + 360) % 360;
  return ['북', '북동', '동', '남동', '남', '남서', '서', '북서'][Math.round(deg / 45) % 8];
}

// simplified outline of South Korea (lon, lat), Jeju and Ulleungdo, for the stylised map
const MAINLAND = [
  [126.62, 37.78], [126.9, 37.95], [127.1, 38.06], [127.4, 38.3], [127.8, 38.32], [128.1, 38.33], [128.36, 38.61],
  [128.47, 38.38], [128.6, 38.2], [128.66, 38.06], [128.9, 37.8], [129.1, 37.5], [129.2, 37.35], [129.42, 36.98],
  [129.4, 36.5], [129.45, 36.05], [129.57, 36.08], [129.47, 35.8], [129.4, 35.5], [129.25, 35.3], [129.12, 35.12],
  [128.95, 35.05], [128.65, 34.85], [128.4, 34.82], [128.05, 34.88], [127.9, 34.75], [127.7, 34.72], [127.5, 34.6],
  [127.35, 34.48], [127.1, 34.5], [126.95, 34.45], [126.72, 34.33], [126.53, 34.3], [126.4, 34.55], [126.35, 34.78],
  [126.42, 35.05], [126.4, 35.25], [126.5, 35.55], [126.62, 35.95], [126.55, 36.12], [126.5, 36.35], [126.35, 36.5],
  [126.15, 36.7], [126.35, 36.9], [126.6, 36.95], [126.85, 37.0], [126.7, 37.2], [126.6, 37.45], [126.55, 37.62],
];
const VIEW = { lon0: 125.7, lon1: 131.2, lat0: 32.9, lat1: 38.8 };

/** SVG of the map with the legend spots and (optionally) the player; w is the drawing width.
 *  z is the zoom the map will be shown at: pins and lines keep their size on screen, and from about
 *  8x up each place is labelled. Returns the SVG; its full extent is w x mapHeight(w). */
export function mapHeight(w = 300) {
  const k = Math.cos(36 * Math.PI / 180), sx = w / ((VIEW.lon1 - VIEW.lon0) * k);
  return (VIEW.lat1 - VIEW.lat0) * sx;
}
/** map units of a point (lon, lat) for a drawing w wide */
export function mapXY(lon, lat, w = 300) {
  const k = Math.cos(36 * Math.PI / 180), sx = w / ((VIEW.lon1 - VIEW.lon0) * k);
  return [(lon - VIEW.lon0) * k * sx, (VIEW.lat1 - lat) * sx];
}
export function koreaMapSVG(me, active, w = 300, z = 1) {
  const k = Math.cos(36 * Math.PI / 180);
  const sx = w / ((VIEW.lon1 - VIEW.lon0) * k);
  const h = (VIEW.lat1 - VIEW.lat0) * sx;
  const P = (lon, lat) => [((lon - VIEW.lon0) * k * sx).toFixed(3), ((VIEW.lat1 - lat) * sx).toFixed(3)];
  const u = (v) => (v / z).toFixed(3); // a size in screen-ish units, whatever the zoom
  const path = MAINLAND.map(([lo, la], i) => (i ? 'L' : 'M') + P(lo, la).join(',')).join('') + 'Z';
  const [jx, jy] = P(126.55, 33.38);
  const [ux, uy] = P(130.87, 37.5);
  const [dx, dy] = P(131.87, 37.24);
  const NS = 'vector-effect="non-scaling-stroke"';
  let out = `<svg viewBox="0 0 ${w} ${h.toFixed(0)}" class="kmap" xmlns="http://www.w3.org/2000/svg">
    <defs><radialGradient id="sea" cx="50%" cy="45%"><stop offset="0" stop-color="#1b4d6e"/><stop offset="1" stop-color="#0b2236"/></radialGradient></defs>
    <rect x="-${w}" y="-${h.toFixed(0)}" width="${w * 3}" height="${(h * 3).toFixed(0)}" fill="#0b2236"/>
    <rect width="${w}" height="${h.toFixed(0)}" fill="url(#sea)"/>
    <path d="${path}" fill="#3d5b3a" stroke="#a9c79a" stroke-width="1.2" stroke-linejoin="round" ${NS}/>
    <ellipse cx="${jx}" cy="${jy}" rx="${(0.36 * k * sx).toFixed(1)}" ry="${(0.17 * sx).toFixed(1)}" fill="#3d5b3a" stroke="#a9c79a" stroke-width="1.2" ${NS}/>
    <circle cx="${ux}" cy="${uy}" r="2.5" fill="#3d5b3a" stroke="#a9c79a" ${NS}/><circle cx="${dx}" cy="${dy}" r="1.4" fill="#a9c79a"/>`;
  const label = (x, y, t, big) => z >= 8 ? `<text x="${x}" y="${(+y - 7 / z).toFixed(3)}" font-size="${u(big ? 13 : 11.5)}" fill="${big ? '#ffd25a' : '#ffe8c0'}" text-anchor="middle" stroke="#0b2236" stroke-width="3" paint-order="stroke" ${NS}>${t}</text>` : '';
  for (const L of LEGENDS) {
    const on = active && active.id === L.id;
    const pts = L.pts || [L];
    out += `<g class="lgPin${on ? ' on' : ''}">`;
    // every point's own radius (the area counts within r km of any of them)
    for (const q of pts) { const [x, y] = P(q.lon, q.lat); out += `<circle cx="${x}" cy="${y}" r="${(L.r / 111 * sx).toFixed(3)}" fill="rgba(255,138,30,.18)" stroke="rgba(255,170,60,.7)" stroke-dasharray="3 3" ${NS}/>`; }
    if (z < 8 || !L.pts) {
      const [x, y] = P(L.lon, L.lat);
      out += `<circle cx="${x}" cy="${y}" r="${u(4.5)}" fill="#ff8a1e" stroke="#fff" stroke-width="1.5" ${NS}/>`;
      out += label(x, y, L.name, true);
    } else {
      for (const q of pts) { const [x, y] = P(q.lon, q.lat); out += `<circle cx="${x}" cy="${y}" r="${u(4)}" fill="#ff8a1e" stroke="#fff" stroke-width="1.5" ${NS}/>` + label(x, y, q.n, false); }
    }
    out += '</g>';
  }
  if (me) {
    const inside = me.lon > VIEW.lon0 && me.lon < VIEW.lon1 && me.lat > VIEW.lat0 && me.lat < VIEW.lat1;
    const [x, y] = P(Math.min(VIEW.lon1 - 0.05, Math.max(VIEW.lon0 + 0.05, me.lon)), Math.min(VIEW.lat1 - 0.05, Math.max(VIEW.lat0 + 0.05, me.lat)));
    out += `<g class="mePin"><circle cx="${x}" cy="${y}" r="${u(10)}" fill="rgba(80,180,255,.25)"><animate attributeName="r" values="${u(6)};${u(13)};${u(6)}" dur="2s" repeatCount="indefinite"/></circle>
      <circle cx="${x}" cy="${y}" r="${u(5)}" fill="${inside ? '#4fb4ff' : '#888'}" stroke="#fff" stroke-width="2" ${NS}/></g>`;
  }
  return out + '</svg>';
}
