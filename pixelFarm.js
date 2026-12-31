// 픽셀 목장 엔진. 동물 그림과 자라는 기준, 겉에서 부르는 함수는 처음 받은 코드 그대로고 풍경은 새로 그렸다.
// 이 앱은 모듈을 쓰지 않으므로 export 대신 window에 올린다.
(() => {
// pixelFarm.js — Zero-dependency Townlet-style Pixel Farm Canvas Engine for chuksan-app

const VW = 184;
const VH = 135;
const GROUND_Y = 101;
const SOIL_Y = 126;

const PALETTE = {
  '.': null,
  'k': '#2B2420',
  'w': '#FFFFFF',
  'c': '#FFF8E7',
  'g': '#D8D4C8',
  'd': '#8F8A7E',
  's': '#5E5B54',
  'b': '#9E5B32',
  'B': '#7A401E',
  'h': '#C7824E',
  'H': '#E8B954',
  'y': '#F7D859',
  'Y': '#FFE98A',
  'o': '#E87B35',
  'r': '#C84B3B',
  'R': '#993226',
  'p': '#F4A6A6',
  'P': '#D97B7B',
  'm': '#5B9A4A',
  'M': '#3B7334',
  'l': '#82BD63',
  't': '#6E472B',
  'T': '#4E301B',
  'u': '#9FC5E8',
  'e': '#E64545',
};

const SPRITES = {
  hanwoo1: [
    '..k..k........',
    '.kbbbbk.......',
    'kbbkbbkkkkk...',
    'kbbbbbbbbbbk..',
    '.khhbbbbbbbbk.',
    '..kbbbbbbbbbbk',
    '..kbbbbbbbbk.k',
    '..kbbk..kbbk..',
    '..kBk....kBk..',
    '..kk......kk..',
  ],
  hanwoo2: [
    '..k..k........',
    '.kbbbbk.......',
    'kbbkbbkkkkk...',
    'kbbbbbbbbbbk..',
    '.khhbbbbbbbbk.',
    '..kbbbbbbbbbbk',
    '..kbbbbbbbbk.k',
    '...kbbkkbbk...',
    '...kBk..kBk...',
    '...kk....kk...',
  ],
  holstein1: [
    '..k..k........',
    '.kwwwwk.......',
    'kwwkwwkkkkk...',
    'kwwwkkwwwkk...',
    '.kppwwkkwwwk..',
    '..kwwwwwwkkwk.',
    '..kwwwwwwwwk.k',
    '..kwwk..kwwk..',
    '..kkk....kkk..',
    '..kk......kk..',
  ],
  holstein2: [
    '..k..k........',
    '.kwwwwk.......',
    'kwwkwwkkkkk...',
    'kwwwkkwwwkk...',
    '.kppwwkkwwwk..',
    '..kwwwwwwkkwk.',
    '..kwwwwwwwwk.k',
    '...kwwkkwwk...',
    '...kkk..kkk...',
    '...kk....kk...',
  ],
  calf1: [
    '.khhk.....',
    'khkhkkkk..',
    'khhhhhhhk.',
    '.khhhhhhhk',
    '..khk..khk',
    '..kBk..kBk',
    '..kk....kk',
  ],
  calf2: [
    '.khhk.....',
    'khkhkkkk..',
    'khhhhhhhk.',
    '.khhhhhhhk',
    '...khkkhk.',
    '...kBkkBk.',
    '...kk..kk.',
  ],
  pig1: [
    '..kk.......',
    '.kppkkkk...',
    'kPkpppppk..',
    'kppppppppk.',
    '.kppppppkP.',
    '..kpk..kpk.',
    '..kk....kk.',
  ],
  pig2: [
    '..kk.......',
    '.kppkkkk...',
    'kPkpppppk..',
    'kppppppppk.',
    '.kppppppkP.',
    '...kpkkpk..',
    '...kk..kk..',
  ],
  piglet1: [
    '.kppkk..',
    'kPkpppk.',
    '.kppppkP',
    '..kp.kp.',
    '..k...k.',
  ],
  piglet2: [
    '.kppkk..',
    'kPkpppk.',
    '.kppppkP',
    '...kpk..',
    '...k.k..',
  ],
  hen1: [
    '..rr....',
    '.kwwk...',
    'okwkwwk.',
    '.kwwwwkk',
    '..kwwwk.',
    '...o.o..',
    '..oo.oo.',
  ],
  hen2: [
    '..rr....',
    '.kwwk...',
    'okwkwwk.',
    '.kwwwwkk',
    '..kwwwk.',
    '...oo...',
    '...oo...',
  ],
  chick1: [
    '.kyk.',
    'okykk',
    '.kyyk',
    '..oo.',
    '..o..',
  ],
  chick2: [
    '.kyk.',
    'okykk',
    '.kyyk',
    '..o..',
    '..oo.',
  ],
  heart: [
    '.ee.ee.',
    'eeeeeee',
    'eeeeeee',
    '.eeeee.',
    '..eee..',
    '...e...',
  ],
  sparkle: [
    '..Y..',
    '.YwY.',
    'YwwwY',
    '.YwY.',
    '..Y..',
  ],
};

function getSkyMeta(done, target = 15) {
  if (done >= target) {
    return {
      label: '오늘 몫 완료! · 별밤과 축사 등불이 켜졌어요',
      icon: '🌙',
      look: 'night',
      skyBands: ['#1B2845', '#274060', '#3E5C76', '#6D597A'],
      hillFar: '#2A4346',
      hillNear: '#2E523A',
      grassTop: '#3E6E3C',
      grassBody: '#335B33',
      soil: '#523B2B',
      isNight: true,
      isSunset: false,
      sunColor: '#FFF3B0',
      sunX: 150,
      sunY: 22,
      cloudColor: '#566C85',
    };
  }
  if (done >= Math.ceil(target * 0.65)) {
    return {
      label: '마지막 한 판! · 노을이 물드는 목장',
      icon: '🌇',
      look: 'sunset',
      skyBands: ['#6E7DAB', '#C2847A', '#E8A87C', '#F8D49A'],
      hillFar: '#7E8E72',
      hillNear: '#628B54',
      grassTop: '#6BA04E',
      grassBody: '#55873F',
      soil: '#7B5438',
      isNight: false,
      isSunset: true,
      sunColor: '#FFE082',
      sunX: 140,
      sunY: 56,
      cloudColor: '#FCE3C2',
    };
  }
  if (done >= Math.ceil(target * 0.3)) {
    return {
      label: '순항 중 · 햇살 좋은 낮 목장',
      icon: '☀️',
      look: 'noon',
      skyBands: ['#88C4E8', '#A9D6F0', '#CBE8F6', '#E5F4FA'],
      hillFar: '#94BA8F',
      hillNear: '#74A964',
      grassTop: '#76B852',
      grassBody: '#5E9C42',
      soil: '#8A6040',
      isNight: false,
      isSunset: false,
      sunColor: '#FFE875',
      sunX: 148,
      sunY: 20,
      cloudColor: '#FFFFFF',
    };
  }
  return {
    label: '아침 목장 · 첫 판을 시작해 보세요',
    icon: '🌤️',
      look: 'morning',
    skyBands: ['#B8D8E8', '#D1E5EE', '#E8EFEA', '#F6F1E3'],
    hillFar: '#A3BF9E',
    hillNear: '#85B076',
    grassTop: '#7DB55B',
    grassBody: '#669B4A',
    soil: '#8C6546',
    isNight: false,
    isSunset: false,
    sunColor: '#FFF0A8',
    sunX: 40,
    sunY: 44,
    cloudColor: '#FFFFFF',
  };
}

/* ── 풍경 그림 ── 움직이지 않는 것은 미리 한 번만 그려 두고, 프레임마다 도장처럼 찍는다 */
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const dith = (x, y) => (BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16;
const hash = (x, y = 0) => { const v = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return v - Math.floor(v); };
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const mixes = new Map();
const mix = (a, b, p) => {
  const k = a + b + p;
  if (!mixes.has(k)) { const A = rgb(a), B = rgb(b); mixes.set(k, '#' + A.map((v, i) => Math.round(v + (B[i] - v) * p).toString(16).padStart(2, '0')).join('')); }
  return mixes.get(k);
};

const times = (a, b) => {
  const k = a + b;
  if (!mixes.has(k)) { const A = rgb(a), B = rgb(b); mixes.set(k, '#' + A.map((v, i) => Math.round(v * B[i] / 255).toString(16).padStart(2, '0')).join('')); }
  return mixes.get(k);
};

// 시각마다 다른 색. light는 건물·나무·동물에 곱하는 그 시각의 빛, sun은 해가 있는 쪽(-1 왼쪽, 1 오른쪽)
const LOOK = {
  morning: {
    sky: ['#8FBEDF', '#ABD0E6', '#C9E0E6', '#E9EBDC', '#FBE6C3', '#FFD9AE'],
    cloud: ['#FFFFFF', '#FBF1E6', '#DCD8DE'], thin: '#F3EDE4',
    r1: ['#C3D3DA', '#AEC3CE'], r2: ['#9DBFB2', '#86AC9F', '#75998F'], hill: ['#A3CB82', '#8DBA72', '#77A565', '#648F5B'],
    grass: ['#9CCB6B', '#83B957', '#6DA549', '#598F40'], soil: ['#A27850', '#87603F', '#694830'],
    path: ['#E3CB9C', '#CFB283', '#B0926A'], light: '#FFF2DF', sun: -1, long: 14, shade: 0.20,
  },
  noon: {
    sky: ['#5FAEE3', '#7DC0EA', '#9BD0F0', '#B9DFF5', '#D3ECF8', '#E8F5F8'],
    cloud: ['#FFFFFF', '#EEF6FB', '#C5DCEB'], thin: '#DFF0F9',
    r1: ['#AFCBDD', '#98B9D0'], r2: ['#7FB49A', '#68A088', '#578C79'], hill: ['#9CD071', '#82BD5F', '#6CA853', '#56904A'],
    grass: ['#92CC5C', '#78B84A', '#62A33E', '#4E8C36'], soil: ['#9C7048', '#805738', '#61402A'],
    path: ['#E8CF9A', '#D4B680', '#B39465'], light: '#FFFFFF', sun: 1, long: 3, shade: 0.26,
  },
  sunset: {
    sky: ['#5C6AA0', '#8A749F', '#BF7F8C', '#E5927A', '#F6B374', '#FFD88C'],
    cloud: ['#FFE0B0', '#F2A98C', '#A9748E'], thin: '#F7B98F',
    r1: ['#C08C93', '#A67B8D'], r2: ['#A87A70', '#87615F', '#6A4C55'], hill: ['#BFAE62', '#94985A', '#768550', '#5F7148'],
    grass: ['#B9B658', '#8FA04A', '#6F8B42', '#58753B'], soil: ['#94633F', '#784C32', '#593726'],
    path: ['#EDC088', '#D19F6E', '#A97B57'], light: '#FFCDA6', sun: 1, long: 20, shade: 0.27,
  },
  night: {
    sky: ['#141D38', '#1B2947', '#243859', '#30496A', '#445A78', '#66617F'],
    cloud: ['#7286A3', '#53678A', '#3A4C6C'], thin: '#3F5677',
    r1: ['#374C69', '#2B3D59'], r2: ['#2C4A55', '#24404B', '#1D3541'], hill: ['#3E6A52', '#335B49', '#2A4C40', '#224037'],
    grass: ['#477A4A', '#39683F', '#2F5837', '#264A30'], soil: ['#5A4336', '#473329', '#33241E'],
    path: ['#8C8272', '#746A60', '#59524E'], light: '#7485AC', sun: 1, long: 5, shade: 0.30,
  },
};

const FAR = [], MID = [], NEAR = [];
for (let x = 0; x < VW; x++) {
  const tri = (c, w, h) => Math.max(0, h * (1 - Math.abs(x - c) / w));
  FAR.push(Math.round(20 + Math.max(tri(26, 40, 17), tri(66, 34, 11), tri(112, 38, 19), tri(134, 30, 13), tri(172, 36, 16)) + Math.sin(x * 0.55) * 0.9 + Math.sin(x * 0.23) * 1.2));
  MID.push(Math.round(21 + Math.sin(x * 0.041 + 0.7) * 4.5 + Math.sin(x * 0.093 + 2) * 2.5));
  NEAR.push(Math.round(12.5 + Math.sin(x * 0.036 - 0.5) * 4.5 + Math.sin(x * 0.081 + 1) * 1.3));
}

function painter(ctx, look) {
  const T = c => times(c, look.light);
  const raw = (c, x, y, w = 1, h = 1) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
  return { T, raw, box: (c, x, y, w, h) => raw(T(c), x, y, w, h) };
}

function paintSky(ctx, look, theme) {
  const { raw } = painter(ctx, look);
  // 여섯 색 사이를 네 단으로 더 나누고, 단이 만나는 곳만 점묘로 섞는다
  const steps = (look.sky.length - 1) * 4;
  const at = i => { const p = Math.min(steps, i) / 4, k = Math.min(look.sky.length - 2, Math.floor(p)); return mix(look.sky[k], look.sky[k + 1], +(p - k).toFixed(2)); };
  const end = GROUND_Y - 14;
  for (let y = 0; y < GROUND_Y; y++) {
    const p = Math.min(1, y / end) * steps, k = Math.floor(p), f = p - k;
    raw(at(k), 0, y, VW, 1);
    if (f > 0.6) for (let x = 0; x < VW; x++) if (dith(x, y) < (f - 0.6) / 0.4) raw(at(k + 1), x, y);
  }
  // 해·달과 둘레의 빛
  const cx = theme.sunX + 4, cy = theme.sunY + 4, night = theme.isNight;
  const halo = night ? [[15, 0.05], [10, 0.09]] : theme.isSunset ? [[44, 0.10], [30, 0.13], [19, 0.18], [11, 0.28]] : [[24, 0.12], [16, 0.18], [10, 0.28]];
  halo.forEach(([r, a]) => {
    ctx.fillStyle = night ? `rgba(200,215,255,${a})` : theme.isSunset ? `rgba(255,${r > 25 ? 150 : 196},${r > 25 ? 120 : 110},${a})` : `rgba(255,252,236,${a})`;
    for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) {
      const d = Math.hypot(x, y) / r;
      if (d < 0.82 || (d < 1 && dith(cx + x, cy + y) > (d - 0.82) / 0.18)) if (cy + y < GROUND_Y) ctx.fillRect(cx + x, cy + y, 1, 1);
    }
  });
  const R = theme.isSunset ? 7.4 : 5.6;
  for (let y = -8; y <= 8; y++) for (let x = -8; x <= 8; x++) {
    const d = Math.hypot(x, y);
    if (d > R) continue;
    if (night) {
      if (Math.hypot(x + 2.6, y + 1.8) < 5) continue;
      raw(Math.hypot(x + 1.6, y + 1) < 5 ? '#E3D49A' : '#FFF3B0', cx + x, cy + y);
    } else raw(d < R - 2.4 ? mix(theme.sunColor, '#FFFFFF', 0.55) : d < R - 1 ? mix(theme.sunColor, '#FFFFFF', 0.2) : theme.sunColor, cx + x, cy + y);
  }
  if (night) {
    // 은하수: 비스듬한 띠를 따라 아주 옅은 점
    for (let i = 0; i < 190; i++) {
      const u = hash(i, 1), v = (hash(i, 2) + hash(i, 3) + hash(i, 4)) / 3 - 0.5;
      const x = Math.round(u * 150 - 6), y = Math.round(58 - u * 62 + v * 34);
      if (y > 0 && y < 66) raw(hash(i, 5) > 0.86 ? '#8FA3C6' : '#33486B', x, y);
    }
  } else {
    // 높은 곳의 얇은 구름
    [[8, 40, 34], [30, 43, 22], [92, 35, 40], [120, 38, 26], [60, 54, 30], [150, 52, 30]].forEach(([x, y, w]) => {
      ctx.globalAlpha = 0.55; raw(look.thin, x, y, w, 1); raw(look.thin, x + 5, y - 1, w - 14, 1); ctx.globalAlpha = 1;
    });
  }
}

// 뭉게구름: 둥근 덩어리를 겹쳐 윗면은 밝게, 밑면은 그늘지게
const PUFFS = {
  big: { w: 40, h: 17, lastX: 3, c: [[8, 12, 5], [15, 8, 7], [24, 7, 6], [31, 11, 5], [20, 12, 6]] },
  wide: { w: 44, h: 15, lastX: 4, c: [[7, 10, 4], [14, 8, 5], [22, 6, 5.4], [30, 9, 4.4], [37, 11, 3]] },
  mid: { w: 28, h: 12, lastX: 3, c: [[6, 8, 4], [12, 5, 4], [18, 6, 4], [22, 8, 3]] },
  low: { w: 24, h: 9, lastX: 4, c: [[4, 6, 1.6], [8, 4, 2.4], [13, 4, 3], [17, 5, 2], [20, 6, 1.4]] },
};
function paintCloud(ctx, look, kind) {
  const { raw } = painter(ctx, look), P = PUFFS[kind];
  const inside = (x, y) => { const base = P.h - 2 - (Math.sin(x * 0.42 + P.w) > 0.35 ? 1 : 0); return y <= base && (P.c.some(([a, b, r]) => Math.hypot(x - a, y - b) <= r + 0.4) || (y > base - (P.h < 10 ? 1 : 3) && x >= P.c[0][0] - (base - y) && x <= P.c[P.lastX][0] + (base - y))); }, base = P.h - 2;
  for (let y = 0; y < P.h; y++) for (let x = 0; x < P.w; x++) {
    if (!inside(x, y)) continue;
    const top = !inside(x, y - 2) || !inside(x + look.sun, y - 2), low = y > base - P.h * 0.30 + (dith(x, y) - 0.5) * 2.4 || (!inside(x - look.sun, y + 2) && y > P.h * 0.45);
    raw(low ? look.cloud[2] : top ? look.cloud[0] : look.cloud[1], x, y);
  }
}

function paintHills(ctx, look) {
  const { raw, T } = painter(ctx, look), G = GROUND_Y, lit = look.sun;
  // 먼 산: 해를 보는 비탈은 밝고 반대쪽은 어둡다
  for (let x = 0; x < VW; x++) {
    const h = FAR[x], slope = (FAR[Math.min(VW - 1, x + 4)] - FAR[Math.max(0, x - 4)]) * -lit;
    for (let y = 0; y < h; y++) {
      const fold = Math.sin(x * 0.30 + y * 0.42 * lit) + Math.sin(x * 0.13 - y * 0.2) * 0.8 + slope * 0.32;
      raw(fold > (dith(x, y) - 0.5) * 0.8 ? look.r1[0] : look.r1[1], x, G - h + y);
    }
    // 산허리 안개
    for (let y = 0; y < 9; y++) if (y > 5) raw(mix(look.r1[0], look.sky[4], 0.45), x, G - 27 + y);
  }
  // 가운데 산: 나무 꼭대기가 줄지어 겹친 숲
  for (let x = 0; x < VW; x++) for (let y = 0; y < MID[x]; y++) {
    const v = Math.sin(x * 0.19 + y * 0.5) + Math.sin(x * 0.083 - y * 0.34 + 1) * 1.2 + (y > MID[x] * 0.55 ? 0.9 : 0);
    raw(look.r2[v + (dith(x, y) - 0.5) * 0.5 > 0.75 ? 2 : 1], x, G - MID[x] + y);
  }
  for (let row = 0; row < 2; row++) for (let i = -1; i < VW / 4 + 1; i++) {
    const x = i * 4 + (row % 2) * 2 + Math.round(hash(i, row) * 1.6), h = MID[Math.max(0, Math.min(VW - 1, x))] - row * 4;
    if (h < 0) continue;
    const y = G - h - 3 + Math.round(hash(i, row + 9)), tall = 4 + Math.round(hash(i, row + 5));
    for (let k = 0; k < tall; k++) {
      const half = Math.floor((k + 1) / 2);
      raw(look.r2[k > 2 ? 2 : 1], x - half, y + k, half * 2 + 1, 1);
      raw(look.r2[0], x + (lit > 0 ? 0 : -Math.min(half, 1)), y + k, half ? 2 : 1, 1);
    }
  }
  // 가까운 언덕: 목초지, 밭이랑, 산울타리
  for (let x = 0; x < VW; x++) {
    const h = NEAR[x];
    for (let y = 0; y < h; y++) {
      const p = y / 13 + (dith(x, G - h + y) - 0.5) * 0.5;
      raw(look.hill[y === 0 ? 0 : p < 0.25 ? 0 : p < 0.62 ? 1 : 2], x, G - h + y);
    }
  }
  const on = (x, d) => G - NEAR[Math.max(0, Math.min(VW - 1, Math.round(x)))] + d;
  [[28, 46, 5], [64, 84, 4], [144, 166, 2]].forEach(([a, b, d], n) => {
    for (let x = a; x < b; x++) for (let k = 0; k < 6; k++) if ((x + k * (n % 2 ? 1 : -1) + 99) % 3 === 0) raw(n === 1 ? mix(look.hill[0], look.path[1], 0.55) : look.hill[3], x, on(x, d) + k);
    for (let x = a - 1; x < b + 1; x += 2) { raw(look.hill[3], x, on(x, d) - 1, 2, 2); raw(look.hill[2], x, on(x, d) - 2); }
  });
  // 언덕을 넘는 오솔길
  for (let k = 0; k < 12; k++) { const x = Math.round(54 + Math.sin(k * 0.55) * 4 + k * 0.5); raw(look.path[k % 3 ? 1 : 0], x, on(x, 0) + k, 1 + (k > 5), 1); }
  // 외딴 나무
  [[30, 7], [70, 5], [101, 3], [128, 4], [152, 5]].forEach(([x, d]) => {
    const y = on(x, d); const leaf = mix(look.hill[3], look.r2[2], 0.6); raw(T('#5A3820'), x, y - 1, 1, 2); raw(look.hill[3], x + (lit > 0 ? -3 : 1), y + 1, 3, 1); raw(leaf, x - 2, y - 5, 5, 3); raw(leaf, x - 1, y - 6, 3, 1); raw(leaf, x - 1, y - 2, 3, 1); raw(look.hill[2], x - 1, y - 5, 3, 2); raw(look.hill[1], lit > 0 ? x : x - 1, y - 5, 2, 1);
  });
  // 건넛마을 집 세 채. 밤이면 창이 켜진다
  VILLAGE.forEach(([x, wall, roof]) => {
    const y = on(x + 2, 4);
    raw(T(wall), x, y - 3, 5, 3); raw(T(mix(wall, '#6E472B', 0.35)), lit > 0 ? x : x + 4, y - 3, 1, 3);
    raw(T(roof), x - 1, y - 4, 7, 1); raw(T(roof), x, y - 5, 5, 1); raw(T(mix(roof, '#FFFFFF', 0.25)), x + 1, y - 5, 3, 1);
    raw(look.isNight || look === LOOK.night ? '#FFDF7E' : T('#5B4636'), x + 2, y - 2, 1, 1);
  });
}
const VILLAGE = [[50, '#F0E4CC', '#B5553C'], [58, '#E7D3B0', '#8A5A3A'], [25, '#F0E4CC', '#5E7C93']];

const onRoad = (x, y, s) => { const u = (y - GROUND_Y) / (SOIL_Y - GROUND_Y); return Math.abs(x - pathX(u)) < (5 + u * 11) * (s.large >= 45 ? 1 : 0.5) / 2 + 2; };
function paintGround(ctx, look, s) {
  const { raw, T } = painter(ctx, look), G = GROUND_Y, end = SOIL_Y;
  for (let y = G; y < end; y++) for (let x = 0; x < VW; x++) {
    const p = (y - G) / (end - G) * 3 + Math.sin(x * 0.11 + y * 0.6) * 0.32 + Math.sin(x * 0.047 - y * 0.3) * 0.3;
    const k = Math.max(0, Math.min(3, Math.floor(p + dith(x, y) * 0.7)));
    raw(look.grass[k], x, y);
  }
  // 문 앞에서 앞마당으로 굽어 내려오는 길. 처음에는 풀 사이 오솔길이고, 축사가 서면 넓어진다
  const wide = s.large >= 45 ? 1 : 0.5;
  for (let y = G + 1; y < end; y++) {
    const u = (y - G) / (end - G), c = pathX(u), w = (5 + u * 11) * wide;
    for (let x = Math.floor(c - w / 2 - 1); x <= c + w / 2 + 1; x++) {
      const e = Math.abs(x - c) / (w / 2), n = hash(x, y);
      if (e > 1 + (n - 0.5) * 0.35) continue;
      raw(e > 0.78 ? look.path[2] : n > 0.93 ? look.path[2] : n < 0.10 ? look.path[0] : look.path[1], x, y);
    }
  }
  const road = (x, y) => onRoad(x, y, s);
  // 풀 무더기: 가까울수록 크고 진하다
  for (let i = 0; i < 58; i++) {
    const x = Math.floor(hash(i, 11) * VW), y = G + 2 + Math.floor(Math.pow(hash(i, 12), 0.8) * (end - G - 4));
    if (road(x, y)) continue;
    const near = y > G + 13, c = look.grass[Math.max(0, Math.min(3, Math.floor((y - G) / (end - G) * 3 + 0.4) + (hash(i, 13) > 0.4 ? 1 : -1)))];
    raw(c, x, y - 1, 1, 2); raw(c, x + 2, y - 1, 1, 2);
    if (near) { raw(c, x + 1, y - 2, 1, 3); raw(c, x - 1, y); }
  }
  // 토끼풀과 들꽃은 몇 군데 모여 핀다
  FLOWERS.forEach(([cx, cy, n, col, heart], f) => {
    for (let i = 0; i < n; i++) {
      const x = Math.round(cx + (hash(i, f + 20) - 0.5) * n * 2.4), y = Math.round(G + cy + (hash(i, f + 30) - 0.5) * 5);
      if (y >= end - 1 || y < G + 2 || road(x, y)) continue;
      raw(look.grass[3], x, y + 1); raw(T(col), x, y);
      if (i % 3 === 0) { raw(T(col), x - 1, y); raw(T(col), x + 1, y); raw(T(col), x, y - 1); raw(T(heart), x, y); }
    }
  });
  // 돌
  [[29, 22, 3], [108, 22, 4], [175, 13, 3]].forEach(([x, d, w]) => {
    raw(T('#6F6C66'), x, G + d, w, 2); raw(T('#A8A498'), x, G + d - 1, w - 1, 1); raw(T('#C9C5B8'), x + (look.sun > 0 ? 1 : 0), G + d - 1, 1, 1); raw(look.grass[3], x - 1, G + d + 2, w + 2, 1);
  });
  // 땅속: 풀뿌리, 흙층, 박힌 돌
  for (let y = end; y < VH; y++) for (let x = 0; x < VW; x++) {
    const d = y - end + Math.sin(x * 0.16) * 0.9 + (dith(x, y) - 0.5) * 1.4;
    raw(look.soil[d < 2.4 ? 0 : d < 5.6 ? 1 : 2], x, y);
  }
  for (let x = 0; x < VW; x++) {
    const n = hash(x, 77), l = n > 0.8 ? 3 : n > 0.35 ? 2 : 1;
    raw(look.grass[3], x, end, 1, l); if (n > 0.6) raw(look.grass[2], x, end, 1, 1);
  }
  for (let i = 0; i < 26; i++) {
    const x = Math.floor(hash(i, 41) * VW), y = end + 3 + Math.floor(hash(i, 42) * 5), w = 1 + Math.floor(hash(i, 43) * 3);
    raw(hash(i, 44) > 0.5 ? look.soil[2] : mix(look.soil[0], '#D8CDB8', 0.3), x, y, w, 1); if (w > 2) raw(mix(look.soil[0], '#EDE3CF', 0.4), x, y - 1, w - 1, 1);
  }
}
const pathX = u => 89 - Math.sin(u * 2.5) * 13 + u * 2;
const FLOWERS = [[10, 20, 7, '#FFFFFF', '#F7D859'], [46, 23, 5, '#F7D859', '#E87B35'], [122, 23, 6, '#F4A6C0', '#FFF8E7'], [176, 20, 7, '#FFFFFF', '#F7D859'], [180, 9, 4, '#F7D859', '#E87B35'], [4, 9, 3, '#F4A6C0', '#FFF8E7']];

// 땅에 드리운 그림자. 해 반대쪽으로 눕고, 아침과 노을에는 길다
function shadow(ctx, look, x, y, w, tall = 1) {
  const long = Math.round(look.long * tall), dir = -look.sun;
  ctx.fillStyle = `rgba(16,30,34,${look.shade})`;
  for (let k = 0; k < 4; k++) {
    const slide = Math.round(long * k / 4) * dir, cut = k === 3 ? 2 : 0;
    ctx.fillRect(x + (dir < 0 ? slide : 0) + cut, y + k, w + Math.abs(slide) - cut * 2, 1);
  }
}

function blobTree(ctx, look, x, y, size, seed, fruit) {
  const { box, raw, T } = painter(ctx, look), lit = look.sun;
  shadow(ctx, look, x - size, y - 1, size * 2 + 1, 1);
  const th = Math.round(size * 1.3);
  box('#5A3820', x - 1, y - th, 4, th); box('#7D5233', lit > 0 ? x + 1 : x, y - th, 1, th); box('#432815', lit > 0 ? x - 1 : x + 2, y - th, 1, th);
  box('#5A3820', x - 2, y - 1, 6, 1); box('#432815', x - 3, y, 2, 1); box('#5A3820', x + 4, y, 1, 1);
  const cy = y - th - size * 0.55, balls = [[0, 0, 1], [-0.72, 0.28, 0.66], [0.78, 0.25, 0.68], [-0.35, -0.5, 0.72], [0.42, -0.48, 0.7]].map(([a, b, r]) => [x + 1 + a * size, cy + b * size, r * size]);
  const inside = (a, b) => balls.some(([p, q, r]) => Math.hypot(a - p, (b - q) * 1.12) <= r);
  for (let b = Math.floor(cy - size * 1.6); b <= cy + size * 1.3; b++) for (let a = x - size * 2; a <= x + size * 2 + 2; a++) {
    if (!inside(a, b)) continue;
    let v = 0;
    balls.forEach(([p, q, r]) => { const d = Math.hypot(a - p, b - q); if (d <= r) v = Math.max(v, 1 - Math.hypot(a - p - lit * r * 0.35, b - q + r * 0.45) / (r * 1.45)); });
    // 잎 뭉치: 두세 칸씩 묶인 얼룩이라 낱알이 아니라 잎으로 보인다
    v += (hash(a >> 1, (b >> 1) + seed) - 0.5) * 0.30 + (hash(a, b + seed) - 0.5) * 0.16 - (b - cy) / size * 0.18 - 0.06;
    if (!inside(a, b + 1) || !inside(a - lit, b + 1)) v = 0;
    raw(T(v > 0.66 ? '#A9DA78' : v > 0.44 ? '#7ABB5A' : v > 0.20 ? '#529447' : '#336D35'), a, b);
  }
  if (fruit) [[-0.8, 0.35], [0.1, 0.5], [0.95, 0.2], [-0.2, -0.3], [0.5, -0.55], [-0.62, -0.42]].forEach(([a, b]) => { const p = Math.round(x + 1 + a * size), q = Math.round(cy + b * size); box('#B5342B', p, q, 2, 2); box('#F0705A', p + (lit > 0), q, 1, 1); });
}
function bush(ctx, look, x, y, w, berry) {
  const { box } = painter(ctx, look);
  shadow(ctx, look, x, y - 1, w, 0.4);
  box('#336D35', x, y - 3, w, 3); box('#336D35', x + 1, y - 5, w - 3, 2); box('#336D35', x + w - 3, y - 4, 2, 1); box('#529447', x + 1, y - 4, w - 2, 2); 
  for (let i = 1; i < w - 1; i++) if (hash(i, x) > 0.45) box('#7ABB5A', x + i, y - 5 + Math.floor(hash(i, x + 1) * 3), 1, 1);
  if (berry) for (let i = 1; i < w - 1; i += 3) box(berry, x + i, y - 3 + (i % 2), 1, 1);
}

function paintProps(ctx, look, s) {
  const { box, raw, T } = painter(ctx, look), y0 = GROUND_Y + 1, lit = look.sun, night = look === LOOK.night, dusk = night || look === LOOK.sunset;
  const dark = (x, w) => (lit > 0 ? x : x + w - 1), bright = (x, w) => (lit > 0 ? x + w - 1 : x);
  const glass = night ? '#FFE07A' : dusk ? '#FFD069' : null;

  blobTree(ctx, look, 9, y0 + 2, 9, 3, true);
  blobTree(ctx, look, 175, y0 + 1, 7, 8, false);
  if (s.large >= 45 && !night) bush(ctx, look, 18, y0 + 2, 9, '#E0607A');
  bush(ctx, look, 176, y0 + 3, 9);

  // 축사가 서기 전에는 그 자리에 천막이 있다
  if (s.large < 45) {
    const x = 80, y = y0 + 1;
    shadow(ctx, look, x - 1, y - 1, 18, 0.6);
    for (let k = 0; k < 11; k++) {
      const a = x + 8 - Math.round(k * 0.75), w = Math.round(k * 0.75) * 2 + 1;
      box(k === 0 ? '#FFF8E7' : '#E9D9B4', a, y - 11 + k, w, 1); box('#C9B283', lit > 0 ? a : a + Math.ceil(w / 2), y - 11 + k, Math.floor(w / 2), 1);
      if (k > 3) { const o = Math.round((k - 3) * 0.4); raw(night ? '#F5B95B' : T('#5E4632'), x + 8 - o, y - 11 + k, o * 2 + 1, 1); }
    }
    box('#6E472B', x + 8, y - 13, 1, 2); box('#C84B3B', x + 9, y - 13, 3, 2); box('#8D7B5A', x - 2, y - 1, 2, 1); box('#8D7B5A', x + 17, y - 1, 2, 1);
  }
  if (s.large < 45 || night) {
    // 모닥불 자리: 둘러 놓은 돌과 통나무 의자
    for (let b = -3; b <= 3; b++) for (let c = -10; c <= 10; c++) if (Math.hypot(c / 10, b / 3) + (hash(c, b) - 0.5) * 0.3 < 1) raw(look.path[hash(c, b + 9) > 0.7 ? 1 : 2], 25 + c, y0 + 4 + b);
    [[20, 4], [21, 5], [28, 5], [29, 4]].forEach(([x, d]) => { box('#8F8D86', x, y0 + d - 2, 2, 2); box('#C2BEB2', x, y0 + d - 2, 1, 1); });
    box('#6E472B', 33, y0 + 4, 8, 3); box('#96683F', 33, y0 + 4, 8, 1); box('#D9B382', 33, y0 + 5, 1, 1); box('#4E301B', 34, y0 + 7, 6, 1);
  }

  if (s.large >= 15) {
    ctx.fillStyle = `rgba(16,30,34,${look.shade * 0.8})`; 
    // 천막이 서 있는 동안에는 울타리가 천막 앞에서 끝난다
    const end = s.large < 45 ? 74 : 116; ctx.fillRect(34 - lit * 2, y0, end - 32, 1); 
    for (let x = 34; x <= end; x += 10) { box('#8A5230', x, y0 - 7, 2, 7); box('#C08552', bright(x, 2), y0 - 7, 1, 6); box('#E0AC74', x, y0 - 8, 2, 1); box('#5F3519', x, y0 - 1, 2, 1); }
    [5, 2].forEach(d => { for (let x = 36; x < end; x++) if ((x - 34) % 10 > 1) { box('#B97846', x, y0 - d - 1, 1, 1); box((x * 7) % 11 === 0 ? '#5F3519' : '#8A5230', x, y0 - d, 1, 1); } });
    for (let x = 35; x < end + 2; x += 5) box(hash(x) > 0.5 ? '#7ABB5A' : '#529447', x, y0 - 2, 1, 2);
  }

  if (s.feed >= 50) {
    const x = 132, w = 12, y = y0;
    shadow(ctx, look, x, y - 1, w, 1.2);
    ['#A29D91', '#BDB8AB', '#D3CFC3', '#E6E3D9', '#F3F1EA', '#FBFAF6', '#F3F1EA', '#E4E1D7', '#D3CFC3', '#C3BEB1', '#B0AB9E', '#98938A'].forEach((c, i) => box(c, lit > 0 ? x + w - 1 - ((i + 9) % 12) : x + ((i + 9) % 12), y - 24, 1, 24));
    for (let d = 4; d < 24; d += 5) { for (let i = 0; i < w; i++) box(i % 3 ? '#96918A' : '#7D786F', x + i, y - d, 1, 1); }
    box('#76726A', x + 3, y - 23, 1, 22); box('#76726A', x + 5, y - 23, 1, 22); for (let d = 2; d < 23; d += 2) box('#8F8A7E', x + 4, y - d, 1, 1);
    [[2, 8], [1, 10], [0, 12], [-1, 14]].forEach(([a, b], i) => { box('#A8392B', x + 6 - b / 2, y - 28 + i, b, 1); box(i === 3 ? '#7E241A' : '#D2604B', lit > 0 ? x + 6 : x + 6 - b / 2 + 1, y - 28 + i, b / 2 - 1, 1); });
    box('#6B665E', x + 5, y - 30, 2, 2); box('#8D7F6C', x - 1, y - 1, w + 2, 1);
  }
  if (s.feed >= 80) {
    const x = 158, y = y0; shadow(ctx, look, x - 3, y - 1, 8, 1);
    for (let k = 0; k < 24; k++) { const o = Math.round(k * 0.15); box('#77736A', x - o, y - 24 + k, 1, 1); box('#B4AFA2', x + 1 + o, y - 24 + k, 1, 1); if (k % 5 === 4) box('#918C80', x - o, y - 24 + k, o * 2 + 2, 1); else if (o) box('#A19C90', x - o + 1 + (k % Math.max(1, o * 2)), y - 24 + k, 1, 1); }
    box('#C84B3B', x + 3, y - 25, 4, 1); box('#C84B3B', x + 6, y - 27, 2, 4); box('#6E6A62', x - 1, y - 25, 4, 2);
  }
  if (s.feed >= 20) {
    const bale = (x, y) => { box('#D7A23F', x, y - 5, 9, 5); box('#F2CB6A', x, y - 5, 9, 1); box('#B07A2C', x, y - 1, 9, 1); box('#B07A2C', dark(x, 9), y - 5, 1, 5); for (let i = 0; i < 12; i++) box(i % 2 ? '#F2CB6A' : '#BE8A33', x + Math.floor(hash(i, x) * 9), y - 4 + Math.floor(hash(i, x + 3) * 3), 1, 1); box('#8E4F2A', x + 2, y - 5, 1, 5); box('#8E4F2A', x + 6, y - 5, 1, 5); };
    shadow(ctx, look, 145, y0, 11, 0.5); bale(145, y0 + 1);
    if (s.feed >= 50) bale(146, y0 - 4);
    [[143, 2], [155, 2], [149, 3]].forEach(([x, d]) => box('#E8B954', x, y0 + d, 2, 1));
  }

  if (s.large >= 45) {
    const big = s.large >= 75, x = 74, y = y0, w = big ? 34 : 26, h = big ? 20 : 16, c = x + Math.floor(w / 2);
    shadow(ctx, look, x - 1, y - 1, w + 2, 1.3);
    // 널빤지 벽
    for (let i = 0; i < w; i++) { box(i % 4 === 3 ? '#A73A2D' : i % 4 === 0 ? '#D65B49' : '#C84B3B', x + i, y - h, 1, h); if (i % 4 === 1) { box('#B84335', x + i, y - h + Math.floor(hash(i, 5) * h), 1, 2); } }
    box('#9B3327', dark(x, w), y - h, 1, h); box('#9B3327', lit > 0 ? x + 1 : x + w - 2, y - h, 1, h);
    box('#7E241A', x, y - h, w, 2);
    box('#8E8A80', x, y - 2, w, 2); for (let i = 0; i < w; i += 4) { box('#B8B3A6', x + i, y - 2, 3, 1); box('#6D6A62', x + i + 3, y - 2, 1, 2); }
    box('#FFF8E7', x, y - h + 2, 1, h - 4); box('#FFF8E7', x + w - 1, y - h + 2, 1, h - 4); box('#D9CDB2', dark(x, w), y - h + 2, 1, h - 4);
    // 기와를 얹은 꺾인 지붕
    const rows = [[6, 1], [5, 1], [3, 1], [2, 1], [1, 1], [0, 1], [-1, 1], [-2, 1]];
    rows.forEach(([o], r) => {
      const ry = y - h - 8 + r; box(r % 2 ? '#7A271D' : '#96352A', x + o, ry, w - o * 2, 1);
      for (let i = x + o; i < x + w - o; i++) if ((i + (r >> 1) * 2) % 4 === 0) box(r % 2 ? '#5C190F' : '#7A271D', i, ry, 1, 1);
      box('#B8503F', bright(x + o, w - o * 2), ry, 1, 1); box('#5C190F', dark(x + o, w - o * 2), ry, 1, 1);
    });
    box('#C26552', x + 6, y - h - 8, w - 12, 1); box('#F3E6CB', x - 2, y - h, w + 4, 1);
    // 큰 문: 흰 틀과 X자 널
    box('#FFF8E7', c - 6, y - 11, 12, 11); box('#D9CDB2', c - 6, y - 11, 12, 1); box('#A73A2D', c - 5, y - 10, 10, 10); box('#7E241A', c - 5, y - 10, 10, 1);
    for (let k = 0; k < 9; k++) { box('#F3E6CB', c - 5 + k + (k > 4 ? 1 : 0), y - 9 + k, 1, 1); box('#F3E6CB', c + 4 - k - (k > 4 ? 1 : 0), y - 9 + k, 1, 1); }
    box('#5C190F', c, y - 10, 1, 10);
    // 다락문: 낮에는 건초가 보이고 밤에는 불이 켜진다
    box('#FFF8E7', c - 3, y - h + 1, 6, 6); raw(glass || T('#3E2E26'), c - 2, y - h + 2, 4, 4);
    if (!glass) { box('#E8B954', c - 2, y - h + 5, 4, 1); box('#F2CB6A', c - 1, y - h + 4, 2, 1); } else box('#FFF8E7', c, y - h + 2, 1, 4);
    if (big) {
      [x + 3, x + w - 8].forEach(q => { box('#FFF8E7', q - 1, y - 12, 7, 6); raw(glass || T('#6E93A8'), q, y - 11, 5, 4); if (!glass) box('#B7D6E2', q + 1, y - 11, 2, 1); box('#FFF8E7', q + 2, y - 11, 1, 4); box('#D9CDB2', q - 1, y - 7, 7, 1); });
      // 지붕 위 환기탑과 수탉 바람개비
      box('#FFF8E7', c - 3, y - h - 12, 6, 4); box('#8D8474', c - 2, y - h - 11, 4, 1); box('#8D8474', c - 2, y - h - 9, 4, 1); box('#7A271D', c - 4, y - h - 13, 8, 1); box('#96352A', c - 2, y - h - 14, 4, 1);
      box('#4B463E', c, y - h - 18, 1, 4); box('#4B463E', c - 2, y - h - 18, 4, 1); box('#E8B954', c - 1, y - h - 20, 2, 2); box('#C84B3B', c - 1, y - h - 21, 1, 1); box('#E8B954', c + 1, y - h - 20, 2, 1);
      // 물통
      shadow(ctx, look, x - 12, y - 1, 10, 0.4); box('#7D5233', x - 12, y - 4, 10, 4); box('#A7774C', x - 12, y - 4, 10, 1); box('#5A3820', x - 9, y - 3, 1, 3); box('#5A3820', x - 5, y - 3, 1, 3); box('#6FA9D6', x - 11, y - 4, 8, 1);
    } else { box('#7D5233', x + w, y - 5, 4, 5); box('#A7774C', x + w, y - 5, 4, 1); box('#4E4A43', x + w, y - 3, 4, 1); }
    // 문가 등
    box('#3F3A34', c + 7, y - 11, 1, 2); raw(dusk ? '#FFE07A' : T('#D8D4C8'), c + 7, y - 9, 1, 2);
  }
  if (s.small >= 45) {
    const x = 114, y = y0, w = 14;
    shadow(ctx, look, x, y - 1, w, 0.8);
    for (let k = 0; k < 11; k++) { box(k % 3 === 2 ? '#B78D5B' : k % 3 ? '#D9B382' : '#E6C596', x, y - 11 + k, w, 1); box('#A57C4D', x + Math.floor(hash(k, 9) * w), y - 11 + k, 2, 1); }
    box('#A57C4D', dark(x, w), y - 11, 1, 11); box('#8A6238', x, y - 11, w, 1); box('#7D5233', x + 1, y - 1, 2, 2); box('#7D5233', x + w - 3, y - 1, 2, 2);
    [[5, 5], [3, 9], [1, 13], [0, 15], [-1, 17]].forEach(([a, b], r) => { box(r % 2 ? '#9E5B32' : '#B87141', x - 1 + a, y - 16 + r, b, 1); for (let i = r % 2; i < b; i += 3) box('#7D4322', x - 1 + a + i, y - 16 + r, 1, 1); box('#D8945D', bright(x - 1 + a, b), y - 16 + r, 1, 1); });
    box('#7D5233', x + 4, y - 7, 6, 7); raw(glass || T('#4E301B'), x + 5, y - 6, 4, 6); box('#C7824E', x + 5, y - 1, 4, 1); box('#C7824E', x + 5, y, 5, 1); box('#9E5B32', x + 5, y + 1, 6, 1);
    raw(glass || T('#4E301B'), x + 11, y - 8, 2, 2); raw(glass || T('#4E301B'), x + 1, y - 8, 2, 2);
  }
  if (s.small < 45) {
    const y = y0 + 3;
    // 널 더미는 건초와 사일로가 설 자리라 그 전까지만 둔다
    if (s.feed < 20) shadow(ctx, look, 137, y - 1, 10, 0.4), [[0, '#C99E67'], [1, '#A57C4D'], [2, '#D9B382']].forEach(([k, c]) => { box(c, 137 + k, y - 2 - k * 2, 10 - k, 1); box('#7D5233', 137 + k, y - 1 - k * 2, 10 - k, 1); });
    [111, 131].forEach(q => { box('#96683F', q, y - 7, 1, 8); box('#D9B382', q, y - 8, 1, 1); box('#5A3820', q + 1, y - 6, 1, 7); });
    for (let q = 113; q < 131; q++) { const d = Math.round(Math.sin((q - 112) / 19 * Math.PI) * 2); box('#F3E6CB', q, y - 6 + d, 1, 1); if (q % 5 === 0) box('#C84B3B', q, y - 5 + d, 2, 2); }
  }
  if (s.breeding >= 15) {
    const x = 34, y = y0 + 1; shadow(ctx, look, x + 3, y - 1, 4, 0.5);
    box('#5A3820', x + 4, y - 10, 2, 10); box('#96683F', bright(x + 4, 2), y - 10, 1, 10);
    box('#7D5233', x - 1, y - 16, 12, 7); box('#E6C596', x, y - 15, 10, 5); box('#C99E67', x, y - 11, 10, 1); box('#197A42', x + 4, y - 14, 4, 1); box('#197A42', x + 4, y - 12, 3, 1);
    box('#9E5B32', x + 1, y - 14, 2, 2); box('#4E301B', x + 1, y - 13, 1, 1); box('#7D5233', x + 1, y - 17, 1, 1); box('#7D5233', x + 8, y - 17, 1, 1);
  }
}

// 밤과 노을의 불빛: 등불과 창이 둘레 땅을 비춘다
function paintGlow(ctx, look, s) {
  if (look !== LOOK.night) return;
  const y = GROUND_Y + 1, ring = (cx, cy, rx, ry, a) => {
    ctx.fillStyle = `rgba(255,196,92,${a})`;
    for (let b = -ry; b <= ry; b++) for (let c = -rx; c <= rx; c++) { const d = Math.hypot(c / rx, b / ry); if (d < 0.7 || (d < 1 && dith(cx + c, cy + b) > (d - 0.7) / 0.3)) ctx.fillRect(cx + c, cy + b, 1, 1); }
  };
  if (s.large >= 45) {
    const w = s.large >= 75 ? 34 : 26, h = s.large >= 75 ? 20 : 16, c = 74 + w / 2;
    ring(c + 2, y + 5, 24, 7, 0.13); ring(c + 3, y + 3, 14, 4, 0.20); ring(c, y - 6, 13, 7, 0.09); ring(c + 7, y - 7, 5, 5, 0.20); ring(c, y - h + 4, 9, 6, 0.12); ring(c, y - h + 4, 5, 4, 0.12);
  } else { ring(88, y + 2, 15, 5, 0.20); ring(88, y - 4, 9, 7, 0.16); }
  if (s.small >= 45) { ring(121, y + 3, 13, 4, 0.22); ring(121, y - 4, 8, 7, 0.14); }
}

// 모닥불이 땅에 던지는 빛. 두 크기를 번갈아 써서 일렁이게 한다
function paintFire(ctx, grow) {
  [[25 + grow, 9, 0.10], [17 + grow, 6, 0.13], [10 + grow, 4, 0.17]].forEach(([rx, ry, a]) => {
    ctx.fillStyle = `rgba(255,164,70,${a})`;
    for (let y = -ry; y <= ry; y++) for (let x = -rx; x <= rx; x++) { const d = Math.hypot(x / rx, y / ry); if (d < 0.66 || (d < 1 && dith(x + 40, y + 40) > (d - 0.66) / 0.34)) ctx.fillRect(28 + x, 10 + y, 1, 1); }
  });
}

// 맨 앞에 걸치는 풀과 꽃. 동물보다 앞이라 깊이가 생긴다
function paintFront(ctx, look) {
  const { raw, T } = painter(ctx, look), y = SOIL_Y + 1;
  for (let i = 0; i < 46; i++) {
    const left = i < 24, x = left ? Math.floor(Math.pow(hash(i, 61), 1.5) * 44) : VW - 1 - Math.floor(Math.pow(hash(i, 61), 1.5) * 40), h = 3 + Math.floor(hash(i, 62) * 5 * (1 - (left ? x : VW - x) / 60));
    raw(look.grass[hash(i, 63) > 0.6 ? 2 : 3], x, y - h, 1, h); if (hash(i, 64) > 0.5) raw(look.grass[1], x + (i % 2 ? 1 : -1), y - h - 1, 1, 2);
  }
  [[6, 8, '#F4A6C0'], [13, 6, '#FFFFFF'], [27, 5, '#F7D859'], [170, 7, '#B9A5E8'], [178, 9, '#F7D859'], [159, 5, '#FFFFFF']].forEach(([x, h, c]) => {
    raw(look.grass[2], x, y - h, 1, h); raw(T(c), x - 1, y - h - 1, 3, 1); raw(T(c), x, y - h - 2, 1, 3); raw(T('#E8954A'), x, y - h - 1);
  });
}

let drawn = { key: '', sheets: null };

function mountPixelFarm(canvas, initialConfig = {}) {
  const ctx = canvas.getContext('2d');
  canvas.width = VW;
  canvas.height = VH;
  ctx.imageSmoothingEnabled = false;

  const state = {
    todayDone: initialConfig.todayDone ?? 0,
    todayTarget: initialConfig.todayTarget ?? 15,
    subjects: {
      breeding: 0,
      repro: 0,
      large: 0,
      small: 0,
      feed: 0,
      ...(initialConfig.subjects || {}),
    },
    highlightedSubject: null,
    highlightTimer: 0,
  };

  const clouds = [
    { x: 104, y: 36, kind: 'low', speed: 0.9 },
    { x: 40, y: 32, kind: 'low', speed: 1.1 },
    { x: 70, y: 13, kind: 'mid', speed: 1.9 },
    { x: 14, y: 6, kind: 'big', speed: 2.6 },
    { x: 98, y: 1, kind: 'wide', speed: 2.3 },
  ].map(c => ({ ...c, w: PUFFS[c.kind].w }));
  const stars = Array.from({ length: 46 }, (_, i) => ({
    x: Math.floor(hash(i, 71) * (VW - 4)) + 2,
    y: Math.floor(Math.pow(hash(i, 72), 1.3) * 62) + 2,
    phase: hash(i, 73) * 6.28,
    big: i % 9 === 0,
  }));
  const particles = [];
  const fallingDrops = [];
  let animals = [];
  let rafId = null;
  let lastTime = 0;
  let smokeAccum = 0;

  // 모닥불이 있을 때 뒷줄 동물은 불과 통나무 자리로 들어가지 않는다
  const edgeX = a => (a.yOffset < 10 && (state.subjects.large < 45 || getSkyMeta(state.todayDone, state.todayTarget).isNight) ? 43 : 14);
  // 서는 줄. 가까운 줄일수록 앞이라, 같은 자리에 와도 덩어리로 뭉치지 않는다
  const LANE = { 'hanwoo-1': 5, 'hanwoo-2': 13, 'holstein-1': 10, 'calf-1': 16, 'piglet-1': 13, 'chick-1': 17, 'chick-2': 16, 'hen-1': 9, 'pig-1': 14, 'hen-2': 4 };
  function syncAnimals() {
    const s = state.subjects;
    const desired = [];
    if (s.breeding >= 30) desired.push({ key: 'hanwoo-1', type: 'hanwoo', subject: 'breeding', homeX: 44 });
    if (s.breeding >= 70) desired.push({ key: 'hanwoo-2', type: 'hanwoo', subject: 'breeding', homeX: 66 });
    if (s.large >= 65)    desired.push({ key: 'holstein-1', type: 'holstein', subject: 'large', homeX: 98 });
    if (s.repro >= 20)    desired.push({ key: 'calf-1', type: 'calf', subject: 'repro', homeX: 55 });
    if (s.repro >= 55)    desired.push({ key: 'piglet-1', type: 'piglet', subject: 'repro', homeX: 116 });
    if (s.repro >= 80) {
      desired.push({ key: 'chick-1', type: 'chick', subject: 'repro', homeX: 134 });
      desired.push({ key: 'chick-2', type: 'chick', subject: 'repro', homeX: 156 });
    }
    if (s.small >= 20)    desired.push({ key: 'hen-1', type: 'hen', subject: 'small', homeX: 132 });
    if (s.small >= 65)    desired.push({ key: 'pig-1', type: 'pig', subject: 'small', homeX: 96 });
    if (s.small >= 85)    desired.push({ key: 'hen-2', type: 'hen', subject: 'small', homeX: 156 });

    const existing = new Map(animals.map(a => [a.key, a]));
    animals = desired.map((d, idx) => {
      if (existing.has(d.key)) return existing.get(d.key);
      const speedBase = d.type === 'chick' || d.type === 'hen' ? 7.5 : d.type === 'pig' || d.type === 'piglet' ? 6.2 : 4.8;
      return {
        ...d,
        x: Math.max(edgeX({ yOffset: LANE[d.key] }), d.homeX + ((idx % 3) - 1) * 8),
        yOffset: LANE[d.key],
        dir: idx % 2 === 0 ? 1 : -1,
        speed: speedBase + (idx % 3) * 0.6,
        state: 'walk',
        timer: 1.5 + ((idx * 0.7) % 3),
        frameTimer: 0,
        frame: 0,
        hop: 0,
        hopV: 0,
      };
    });
  }

  // 미리 그려 둔 판. 시각이나 자란 정도가 바뀔 때만 다시 그린다
  const sheet = (w, h, draw) => {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    draw(c.getContext('2d'));
    return c;
  };
  let sheets = null, sheetKey = '';
  // 동물 윤곽은 검정 대신 제 몸의 짙은 색으로. 모양은 그대로다
  const EDGE = { hanwoo: '#43241A', calf: '#4F2C1A', holstein: '#2D2B36', pig: '#6E3344', piglet: '#6E3344', hen: '#4A3E4C', chick: '#A8701F' };
  const sprites = new Map();
  function prepare(theme, look) {
    const s = state.subjects;
    const key = [theme.look, s.large >= 15, s.large >= 45, s.large >= 75, s.feed >= 20, s.feed >= 50, s.feed >= 80, s.small >= 45, s.breeding >= 15].join();
    if (key === sheetKey) return;
    if (sheetKey.split(',')[0] !== theme.look) sprites.clear();
    sheetKey = key;
    if (drawn.key === key) { sheets = drawn.sheets; return; }
    sheets = {
      sky: sheet(VW, GROUND_Y, c => paintSky(c, look, theme)),
      hills: sheet(VW, GROUND_Y, c => paintHills(c, look)),
      land: sheet(VW, VH, c => { paintGround(c, look, s); paintProps(c, look, s); paintGlow(c, look, s); }),
      front: sheet(VW, VH, c => paintFront(c, look)),
      fire: theme.isNight ? [0, 2].map(g => sheet(57, 21, c => paintFire(c, g))) : null,
      cloud: Object.fromEntries(Object.keys(PUFFS).map(k => [k, sheet(PUFFS[k].w, PUFFS[k].h, c => paintCloud(c, look, k))])),
    };
    drawn = { key, sheets };
  }
  // 동물도 한 번 그려 둔 도장을 찍는다. 밤과 노을에는 그 시각의 빛이 옅게 밴다
  function stamp(name, x, y, flip, look, lie = 0) {
    const k = name + (flip ? '<' : '>');
    if (!sprites.has(k)) {
      const g = SPRITES[name], w = g[0].length, kind = name.slice(0, -1), edge = EDGE[kind], at = (r, i) => (g[r] && g[r][i] && g[r][i] !== '.' ? g[r][i] : '');
      sprites.set(k, sheet(w, g.length, c => g.forEach((row, r) => [...row].forEach((ch, i) => {
        let col = PALETTE[ch];
        if (!col) return;
        if (edge) {
          // 얼룩과 눈은 몸 안쪽의 검정이라 그대로 두고, 바깥과 맞닿은 줄만 바꾼다
          const rim = ch === 'k' && (kind === 'chick' ? r !== 1 || i !== 1 : [[r - 1, i], [r + 1, i], [r, i - 1], [r, i + 1]].some(([y, x]) => !at(y, x)));
          if (rim) col = edge;
          else if (ch !== 'k' && 'bwhpy'.includes(ch)) {
            if (at(r - 1, i) === 'k' && !at(r - 2, i)) col = mix(col, '#FFF1C9', 0.30);
            else if (r === g.length - 4 || r === g.length - 5 && g.length > 8) col = mix(col, edge, 0.20);
          }
          if (look) col = times(col, mix('#FFFFFF', look.light, 0.5));
          // 밤에는 등과 머리 윗선에 달빛이 얹힌다
          if (look === LOOK.night && rim && !at(r - 1, i) && r < g.length - 3) col = mix(col, '#8AA3D6', kind === 'chick' ? 0.35 : 0.8);
        }
        c.fillStyle = col;
        c.fillRect(flip ? w - 1 - i : i, r, 1, 1);
      }))));
    }
    const p = sprites.get(k);
    if (lie) ctx.drawImage(p, 0, 0, p.width, p.height - lie, Math.round(x), Math.round(y) + lie, p.width, p.height - lie);
    else ctx.drawImage(p, Math.round(x), Math.round(y));
  }

  function drawCampfire(x, y, t) {
    ctx.fillStyle = '#5E381E';
    ctx.fillRect(x, y - 2, 7, 2);
    ctx.fillStyle = '#3E2414';
    ctx.fillRect(x + 1, y - 1, 5, 1);
    const f = Math.floor(t * 7) % 3, g = f === 1 ? 1 : 0;
    ctx.fillStyle = '#C84B3B';
    ctx.fillRect(x + 1, y - 4, 5, 2);
    ctx.fillStyle = '#E87B35';
    ctx.fillRect(x + 2, y - 6 - g, 3, 4 + g);
    ctx.fillRect(x + (f === 2 ? 2 : 4), y - 8, 1, 2);
    ctx.fillStyle = '#FFC65A';
    ctx.fillRect(x + 2 + g, y - 4, 2, 2);
    ctx.fillStyle = '#FFF0B0';
    ctx.fillRect(x + 3, y - 3 - g, 1, 1 + g);
  }

  const dot = (c, x, y, w = 1, h = 1) => { ctx.fillStyle = c; ctx.fillRect(Math.round(x), Math.round(y), w, h); };

  // 하늘에서 벌어지는 일: 별과 별똥별, 새
  function skyLife(t, theme) {
    if (theme.isNight) {
      stars.forEach(st => {
        const v = Math.sin(t * 1.7 + st.phase);
        dot(v > 0.1 ? '#FFF8D6' : '#8FA6C4', st.x, st.y);
        if (st.big && v > 0.55) { ctx.globalAlpha = 0.5; dot('#CFE0FF', st.x - 1, st.y, 3, 1); dot('#CFE0FF', st.x, st.y - 1, 1, 3); ctx.globalAlpha = 1; }
      });
      const n = Math.floor(t / 9), p = (t % 9) / 0.7;
      if (p < 1) for (let k = 0; k < 9; k++) {
        ctx.globalAlpha = (1 - k / 9) * (1 - p * 0.6);
        dot('#FFFFFF', 40 + hash(n, 1) * 90 + p * 44 - k * 1.6, 8 + hash(n, 2) * 16 + p * 18 - k * 0.65);
      }
      ctx.globalAlpha = 1;
    }
  }
  function birds(t, theme) {
    if (theme.isNight) return;
    const flock = theme.isSunset ? [[0, 0], [6, 3], [6, -3], [12, 6], [12, -6], [18, 9]] : [[0, 0], [9, 4], [15, -2]];
    const lap = theme.isSunset ? 34 : 26, p = (t % lap) / lap, x0 = VW + 20 - p * (VW + 80), y0 = (theme.isSunset ? 34 : 44) + Math.sin(t * 0.5) * 3;
    const col = theme.isSunset ? '#4A3B55' : '#5B7186';
    flock.forEach(([a, b], i) => {
      const x = x0 + a, y = y0 + b, up = Math.sin(t * 7 + i * 1.3) > 0;
      dot(col, x, y); dot(col, x - 1, y + (up ? -1 : 0)); dot(col, x + 1, y + (up ? -1 : 0)); if (up) { dot(col, x - 2, y - 1); dot(col, x + 2, y - 1); }
    });
  }
  // 언덕에서 벌어지는 일: 구름 그림자, 마을 굴뚝 연기, 아침 안개, 멀리 있는 양
  function hillLife(t, theme, look) {
    if (!theme.isNight) clouds.forEach(cl => {
      if (cl.kind !== 'big') return;
      ctx.fillStyle = 'rgba(24,52,60,0.13)';
      for (let i = 0; i < cl.w; i++) {
        const x = Math.round(cl.x) + i - 10, d = Math.round(Math.sin(i / cl.w * Math.PI) * 5);
        if (x >= 0 && x < VW && d) ctx.fillRect(x, GROUND_Y - NEAR[x] - 7, 1, d);
      }
    });
    VILLAGE.forEach(([x], n) => {
      if (n === 1) return;
      const y = GROUND_Y - NEAR[x + 2] - 3;
      for (let k = 0; k < 4; k++) {
        const p = (t * 0.16 + k / 4 + n * 0.1) % 1;
        ctx.globalAlpha = (1 - p) * (theme.isNight ? 0.32 : 0.62);
        dot('#FFFFFF', x + 4 + p * 5 + Math.sin(p * 6 + n), y - p * 13, p > 0.4 ? 2 : 1, p > 0.4 ? 2 : 1);
      }
      ctx.globalAlpha = 1;
    });
    if (!theme.isNight) [...(state.subjects.large < 45 ? [[66, 0], [76, 2], [40, 4]] : []), ...(state.subjects.small < 45 ? [[121, 1]] : [])].forEach(([x, ph]) => {
      const a = x + Math.round(Math.sin(t * 0.18 + ph) * 3), y = GROUND_Y - NEAR[a] + 3;
      const c = mix(times('#FBF7EC', look.light), look.hill[1], 0.12), d = Math.cos(t * 0.18 + ph) > 0;
      dot(c, a, y - 1, 3, 1); dot(mix(c, look.hill[3], 0.25), a, y, 3, 1); dot('#4A423A', d ? a + 3 : a - 1, y - 1); dot('#6A6258', a, y + 1); dot('#6A6258', a + 2, y + 1);
    });
    if (theme.look === 'morning') for (let i = 0; i < 4; i++) {
      const x = ((i * 58 + t * (1.4 + i * 0.3)) % (VW + 70)) - 70;
      ctx.globalAlpha = 0.44; dot('#FFFDF4', x, GROUND_Y - 13 + i * 3, 62, 2); dot('#FFFDF4', x + 9, GROUND_Y - 14 + i * 3, 38, 1); dot('#FFFDF4', x + 14, GROUND_Y - 11 + i * 3, 40, 1); ctx.globalAlpha = 1;
    }
  }
  // 바람: 물결이 왼쪽에서 오른쪽으로 지나가며 풀끝과 나뭇잎을 흔든다
  function wind(t, look, theme) {
    for (let i = 0; i < 30; i++) {
      const x = Math.floor(hash(i, 81) * (VW - 6)) + 3, y = GROUND_Y + 4 + Math.floor(hash(i, 82) * 20), w = Math.sin(t * 1.9 - x * 0.055 + y * 0.05);
      if (onRoad(x, y, state.subjects)) continue;
      const b = w > 0.45 ? 1 : w < -0.75 ? -1 : 0;
      dot(look.grass[3], x, y - 1, 1, 2); dot(look.grass[0], x + b, y - 3, 1, 2);
    }
    [[9, 78, 14], [173, 84, 11]].forEach(([cx, cy, r], n) => {
      for (let i = 0; i < 9; i++) {
        const a = hash(i, 90 + n) * 6.28, d = Math.sqrt(hash(i, 92 + n)) * r * 0.8;
        if (Math.sin(t * 2.3 + i * 1.7 + n) > 0.35) dot(times('#B4E084', look.light), cx + Math.cos(a) * d, cy + Math.sin(a) * d * 0.7);
      }
    });
  }
  // 풀밭에서 벌어지는 일: 낮에는 나비, 아침에는 이슬, 밤에는 반딧불이와 부엉이
  function fieldLife(t, theme, look) {
    if (theme.isNight) {
      for (let i = 0; i < 13; i++) {
        const v = Math.sin(t * 1.6 + i * 2.1);
        if (v < 0) continue;
        const x = hash(i, 101) * VW + Math.sin(t * 0.5 + i) * 7, y = GROUND_Y - 7 + hash(i, 102) * 28 + Math.sin(t * 0.8 + i * 1.9) * 3;
        if (v > 0.5) { ctx.globalAlpha = 0.22; dot('#E6FF8A', x - 1, y - 1, 3, 3); ctx.globalAlpha = 1; }
        dot(v > 0.5 ? '#F4FFA8' : '#A9C95F', x, y);
      }
      // 나무 위 부엉이는 가끔 눈을 감는다
      dot('#54422F', 13, 78, 5, 5); dot('#54422F', 14, 83, 3, 1); dot('#54422F', 13, 77); dot('#54422F', 17, 77); dot('#8D7050', 14, 81, 3, 2); dot('#C98A3C', 15, 80);
      if (t % 4.3 > 0.18) { dot('#FFE07A', 14, 79); dot('#FFE07A', 16, 79); }
      return;
    }
    if (theme.look === 'morning') for (let i = 0; i < 12; i++) {
      const x = Math.floor(hash(i, 111) * VW), y = GROUND_Y + 4 + Math.floor(hash(i, 112) * 19), v = Math.sin(t * 1.5 + i * 1.8);
      if (v > 0.6) { dot('#FFFFFF', x, y); if (v > 0.92) { ctx.globalAlpha = 0.6; dot('#FFFFFF', x - 1, y, 3, 1); dot('#FFFFFF', x, y - 1, 1, 3); ctx.globalAlpha = 1; } }
    }
  }
  // 나비 두 마리. 동물 뒤로 지나간다
  function butterflies(t, theme) {
    if (theme.isNight || theme.isSunset) return;
    [['#FFF3D6', 40, 0], ['#E3ECFF', 146, 2.4]].forEach(([c, cx, ph]) => {
      const x = cx + Math.sin(t * 0.42 + ph) * 15, y = GROUND_Y + 10 + Math.sin(t * 1.3 + ph) * 4 + Math.sin(t * 3.1) * 1.2, open = Math.sin(t * 11 + ph) > 0;
      dot('#3A322B', x, y); dot(c, x - 1, y - 1, 1, open ? 1 : 2); dot(c, x + 1, y - 1, 1, open ? 1 : 2);
    });
  }

  function renderFrame(t) {
    const theme = getSkyMeta(state.todayDone, state.todayTarget), look = LOOK[theme.look], s = state.subjects;
    prepare(theme, look);
    ctx.drawImage(sheets.sky, 0, 0);
    skyLife(t, theme);
    clouds.forEach(cl => ctx.drawImage(sheets.cloud[cl.kind], Math.round(cl.x), cl.y));
    birds(t, theme);
    ctx.drawImage(sheets.hills, 0, 0);
    hillLife(t, theme, look);
    ctx.drawImage(sheets.land, 0, 0);
    wind(t, look, theme);

    if (s.large < 45 || theme.isNight) { if (theme.isNight) ctx.drawImage(sheets.fire[Math.sin(t * 9) + Math.sin(t * 13.7) > 0.3 ? 1 : 0], -3, GROUND_Y - 6); drawCampfire(22, GROUND_Y + 5, t); }
    if (s.feed >= 80) {
      const cx = 159, cy = GROUND_Y - 23;
      for (let b = 0; b < 4; b++) {
        const a = t * 1.1 + (b * Math.PI) / 2, c = Math.cos(a), n = Math.sin(a);
        // 반 칸씩 겹쳐 찍어 비스듬할 때 날개에 구멍이 나지 않게 한다
        for (let r = 1; r <= 9; r += 0.5) for (let q = 0; q <= (r > 2 ? (r > 4 ? 2 : 1) : 0); q += 0.5) dot(times(q < 0.5 ? '#B9B4A6' : q > 1.5 ? '#DDD8CB' : '#F7F5EE', look.light), cx + c * r - n * q, cy + n * r + c * q);
      }
      dot('#C84B3B', cx, cy);
    }
    if (s.large >= 75) { const p = Math.floor(t * 1.6) % 7; dot(theme.isNight ? '#8FA6C4' : '#E4F3FB', 63 + p, GROUND_Y - 3, 2, 1); }

    butterflies(t, theme);
    [...animals].sort((a, b) => a.yOffset - b.yOffset).forEach(a => {
      const name = a.type + (a.frame === 0 ? '1' : '2'), h = SPRITES[name].length, w = SPRITES[name][0].length;
      const drawY = GROUND_Y + 4 + a.yOffset - h - Math.round(a.hop);
      ctx.fillStyle = `rgba(16,34,26,${look.shade})`;
      const far = Math.round(look.long / 3), left = look.sun > 0;
      ctx.fillRect(Math.round(a.x) + 1 - (left ? 1 : 0), GROUND_Y + 3 + a.yOffset, w, 1);
      ctx.fillRect(Math.round(a.x) + 1 - (left ? far : 0), GROUND_Y + 4 + a.yOffset, w - 1 + far, 1);
      if (state.highlightedSubject === a.subject && state.highlightTimer > 0) {
        ctx.fillStyle = 'rgba(255, 233, 138, 0.55)';
        ctx.fillRect(Math.round(a.x) - 1, drawY - 1, w + 2, h + 2);
      }
      // 밤에 멈춘 동물은 다리를 접고 엎드려 잔다. 건드리면 일어난다
      const asleep = theme.isNight && a.state === 'idle' && a.hop <= 0;
      stamp(name, a.x, drawY, a.dir > 0, look, asleep ? 2 : 0);
      if (asleep && a.homeX % 4 === 0) {
        const p = (t * 0.35 + a.homeX * 0.13) % 1, x = Math.round(a.x + (a.dir > 0 ? w - 1 : -2) + p * 3), y = Math.round(drawY - 4 - p * 7);
        ctx.globalAlpha = 0.75 * (1 - p); dot('#B9CCF2', x, y, 3, 1); dot('#B9CCF2', x + 1, y + 1); dot('#B9CCF2', x, y + 2, 3, 1); ctx.globalAlpha = 1;
      }
    });
    fieldLife(t, theme, look);
    ctx.drawImage(sheets.front, 0, 0);

    fallingDrops.forEach(d => stamp('sparkle', d.x - 2, d.y - 2, false));
    particles.forEach(p => {
      if (p.kind === 'heart') stamp('heart', p.x - 3, p.y - 3, false);
      else if (p.kind === 'sparkle') stamp('sparkle', p.x - 2, p.y - 2, false);
      else {
        ctx.fillStyle = p.color;
        ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size || 1, p.size || 1);
      }
    });
  }

  function tick(now) {
    const dt = Math.min(0.05, (now - lastTime) / 1000 || 0.016);
    lastTime = now;
    const t = now / 1000;

    clouds.forEach(cl => {
      cl.x += cl.speed * dt;
      if (cl.x > VW + 4) cl.x = -cl.w - 4;
    });

    smokeAccum += dt;
    const theme = getSkyMeta(state.todayDone, state.todayTarget);
    if (smokeAccum > 0.55 && (state.subjects.large < 45 || theme.isNight)) {
      smokeAccum = 0;
      particles.push({
        kind: 'smoke',
        x: 24 + (Math.random() - 0.5) * 2,
        y: GROUND_Y - 2,
        vx: 1.5 + Math.random(),
        vy: -6 - Math.random() * 2,
        life: 1.4,
        color: theme.isNight ? 'rgba(220,230,245,0.45)' : 'rgba(255,255,255,0.65)',
        size: 2,
      });
    }

    if (state.highlightTimer > 0) state.highlightTimer = Math.max(0, state.highlightTimer - dt);

    // 가까운 줄에서 몸이 겹치면 서로 비켜 선다
    animals.forEach((a, i) => animals.slice(i + 1).forEach(b => {
      const wa = SPRITES[a.type + '1'][0].length, wb = SPRITES[b.type + '1'][0].length, gap = (a.x + wa / 2) - (b.x + wb / 2);
      if (Math.abs(a.yOffset - b.yOffset) > 7 || Math.abs(gap) > (wa + wb) / 2 + 1) return;
      const push = (gap < 0 ? -1 : 1) * 5 * dt;
      a.x = Math.max(edgeX(a), Math.min(VW - 26, a.x + push)); b.x = Math.max(edgeX(b), Math.min(VW - 26, b.x - push));
    }));

    animals.forEach(a => {
      a.timer -= dt;
      if (a.timer <= 0) {
        if (a.state === 'walk') {
          a.state = 'idle';
          a.timer = theme.isNight ? 5 + Math.random() * 6 : 1.4 + Math.random() * 2.4;
        } else {
          a.state = 'walk';
          a.timer = 1.6 + Math.random() * 3.0;
          if (Math.random() < 0.45) a.dir *= -1;
        }
      }
      if (a.state === 'walk') {
        a.x += a.dir * a.speed * dt;
        if (a.x < edgeX(a)) a.dir = 1;
        if (a.x > VW - 26) { a.x = VW - 26; a.dir = -1; }
        a.frameTimer += dt;
        if (a.frameTimer > 0.28) {
          a.frameTimer = 0;
          a.frame = a.frame === 0 ? 1 : 0;
        }
      } else {
        a.frame = 0;
      }
      if (a.hop > 0 || a.hopV !== 0) {
        a.hop += a.hopV * dt;
        a.hopV -= 58 * dt;
        if (a.hop <= 0) { a.hop = 0; a.hopV = 0; }
      }
    });

    for (let i = fallingDrops.length - 1; i >= 0; i--) {
      const d = fallingDrops[i];
      d.y += d.vy * dt;
      d.vy += 45 * dt;
      if (d.y >= GROUND_Y + 2) {
        for (let k = 0; k < 6; k++) {
          particles.push({
            kind: k === 0 ? 'heart' : 'sparkle',
            x: d.x,
            y: GROUND_Y,
            vx: (Math.random() - 0.5) * 28,
            vy: -14 - Math.random() * 14,
            life: 0.9 + Math.random() * 0.4,
          });
        }
        animals.forEach(a => {
          if (Math.abs(a.x - d.x) < 48) a.hopV = 22 + Math.random() * 8;
        });
        fallingDrops.splice(i, 1);
      }
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;
      if (p.life <= 0) particles.splice(i, 1);
    }

    renderFrame(t);
    rafId = requestAnimationFrame(tick);
  }

  function handleTap(e) {
    const rect = canvas.getBoundingClientRect();
    const vx = ((e.clientX - rect.left) / rect.width) * VW;
    const vy = ((e.clientY - rect.top) / rect.height) * VH;
    particles.push({ kind: 'heart', x: vx, y: Math.min(vy, GROUND_Y - 2), vx: 0, vy: -12, life: 1.0 });
    animals.forEach(a => {
      if (Math.abs(a.x - vx) < 35) a.hopV = 24;
    });
  }

  canvas.addEventListener('click', handleTap);
  syncAnimals();
  rafId = requestAnimationFrame(tick);

  return {
    update(next = {}) {
      if (typeof next.todayDone === 'number') state.todayDone = next.todayDone;
      if (typeof next.todayTarget === 'number') state.todayTarget = next.todayTarget;
      if (next.subjects) state.subjects = { ...state.subjects, ...next.subjects };
      syncAnimals();
    },
    triggerDrop() {
      fallingDrops.push({ x: 36 + Math.random() * (VW - 72), y: 6, vy: 28 });
    },
    highlightSubject(subjectId) {
      state.highlightedSubject = subjectId;
      state.highlightTimer = 2.0;
      animals.forEach(a => { if (a.subject === subjectId) a.hopV = 22; });
    },
    destroy() {
      if (rafId) cancelAnimationFrame(rafId);
      canvas.removeEventListener('click', handleTap);
    },
  };
}
window.getSkyMeta = getSkyMeta;
window.mountPixelFarm = mountPixelFarm;
})();
