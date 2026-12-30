// 픽셀 목장 엔진. 그림, 색, 움직임은 받은 코드 그대로다.
// 이 앱은 모듈을 쓰지 않으므로 export 대신 window에 올린다. 바꾼 곳은 이 감싼 줄뿐이다.
(() => {
// pixelFarm.js — Zero-dependency Townlet-style Pixel Farm Canvas Engine for chuksan-app

const VW = 184;
const VH = 135;
const GROUND_Y = 109;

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
      skyBands: ['#6E7DAB', '#C2847A', '#E8A87C', '#F8D49A'],
      hillFar: '#7E8E72',
      hillNear: '#628B54',
      grassTop: '#6BA04E',
      grassBody: '#55873F',
      soil: '#7B5438',
      isNight: false,
      isSunset: true,
      sunColor: '#FFE082',
      sunX: 142,
      sunY: 42,
      cloudColor: '#FCE3C2',
    };
  }
  if (done >= Math.ceil(target * 0.3)) {
    return {
      label: '순항 중 · 햇살 좋은 낮 목장',
      icon: '☀️',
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
    skyBands: ['#B8D8E8', '#D1E5EE', '#E8EFEA', '#F6F1E3'],
    hillFar: '#A3BF9E',
    hillNear: '#85B076',
    grassTop: '#7DB55B',
    grassBody: '#669B4A',
    soil: '#8C6546',
    isNight: false,
    isSunset: false,
    sunColor: '#FFF0A8',
    sunX: 36,
    sunY: 28,
    cloudColor: '#FFFFFF',
  };
}

function drawSprite(ctx, grid, x, y, flip = false) {
  const h = grid.length;
  const w = grid[0].length;
  const ix = Math.round(x);
  const iy = Math.round(y);
  for (let r = 0; r < h; r++) {
    const row = grid[r];
    for (let c = 0; c < w; c++) {
      const col = PALETTE[row[c]];
      if (!col) continue;
      ctx.fillStyle = col;
      ctx.fillRect(ix + (flip ? w - 1 - c : c), iy + r, 1, 1);
    }
  }
}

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
    { x: 18, y: 18, w: 22, speed: 2.6 },
    { x: 88, y: 12, w: 28, speed: 1.9 },
    { x: 145, y: 24, w: 18, speed: 3.1 },
  ];
  const stars = Array.from({ length: 24 }, (_, i) => ({
    x: ((i * 23 + 7) % (VW - 8)) + 4,
    y: ((i * 17 + 5) % 48) + 4,
    phase: i * 0.9,
  }));
  const particles = [];
  const fallingDrops = [];
  let animals = [];
  let rafId = null;
  let lastTime = 0;
  let smokeAccum = 0;

  function syncAnimals() {
    const s = state.subjects;
    const desired = [];
    if (s.breeding >= 30) desired.push({ key: 'hanwoo-1', type: 'hanwoo', subject: 'breeding', homeX: 44 });
    if (s.breeding >= 70) desired.push({ key: 'hanwoo-2', type: 'hanwoo', subject: 'breeding', homeX: 66 });
    if (s.large >= 65)    desired.push({ key: 'holstein-1', type: 'holstein', subject: 'large', homeX: 98 });
    if (s.repro >= 20)    desired.push({ key: 'calf-1', type: 'calf', subject: 'repro', homeX: 55 });
    if (s.repro >= 55)    desired.push({ key: 'piglet-1', type: 'piglet', subject: 'repro', homeX: 126 });
    if (s.repro >= 80) {
      desired.push({ key: 'chick-1', type: 'chick', subject: 'repro', homeX: 138 });
      desired.push({ key: 'chick-2', type: 'chick', subject: 'repro', homeX: 145 });
    }
    if (s.small >= 20)    desired.push({ key: 'hen-1', type: 'hen', subject: 'small', homeX: 132 });
    if (s.small >= 65)    desired.push({ key: 'pig-1', type: 'pig', subject: 'small', homeX: 118 });
    if (s.small >= 85)    desired.push({ key: 'hen-2', type: 'hen', subject: 'small', homeX: 148 });

    const existing = new Map(animals.map(a => [a.key, a]));
    animals = desired.map((d, idx) => {
      if (existing.has(d.key)) return existing.get(d.key);
      const speedBase = d.type === 'chick' || d.type === 'hen' ? 7.5 : d.type === 'pig' || d.type === 'piglet' ? 6.2 : 4.8;
      return {
        ...d,
        x: d.homeX + ((idx % 3) - 1) * 8,
        yOffset: (idx % 3) * 3,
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

  function drawTree(x, y, isNight) {
    ctx.fillStyle = '#6E472B';
    ctx.fillRect(x + 4, y - 8, 3, 8);
    ctx.fillStyle = isNight ? '#244A2D' : '#3B7334';
    ctx.fillRect(x + 1, y - 16, 9, 9);
    ctx.fillRect(x, y - 14, 11, 5);
    ctx.fillStyle = isNight ? '#35663C' : '#5B9A4A';
    ctx.fillRect(x + 2, y - 18, 7, 6);
    ctx.fillStyle = isNight ? '#4A7D4E' : '#82BD63';
    ctx.fillRect(x + 3, y - 17, 3, 2);
  }

  function drawCampfire(x, y, t) {
    ctx.fillStyle = '#5E381E';
    ctx.fillRect(x, y - 2, 7, 2);
    ctx.fillStyle = '#3E2414';
    ctx.fillRect(x + 1, y - 1, 5, 1);
    const f = Math.floor(t * 7) % 2;
    ctx.fillStyle = '#E87B35';
    ctx.fillRect(x + 2, y - 5 - f, 3, 3 + f);
    ctx.fillStyle = '#FFE98A';
    ctx.fillRect(x + 3, y - 4, 1, 2);
  }

  function renderFrame(t) {
    const theme = getSkyMeta(state.todayDone, state.todayTarget);
    const s = state.subjects;

    ctx.clearRect(0, 0, VW, VH);

    const bandH = Math.ceil(GROUND_Y / theme.skyBands.length);
    theme.skyBands.forEach((col, i) => {
      ctx.fillStyle = col;
      ctx.fillRect(0, i * bandH, VW, bandH + 1);
    });

    if (theme.isNight) {
      stars.forEach(st => {
        ctx.fillStyle = Math.sin(t * 2.5 + st.phase) > 0.2 ? '#FFF8D6' : '#8FA6C4';
        ctx.fillRect(st.x, st.y, 1, 1);
      });
      ctx.fillStyle = theme.sunColor;
      ctx.fillRect(theme.sunX, theme.sunY, 8, 8);
      ctx.fillRect(theme.sunX + 1, theme.sunY - 1, 6, 10);
      ctx.fillRect(theme.sunX - 1, theme.sunY + 1, 10, 6);
      ctx.fillStyle = theme.skyBands[0];
      ctx.fillRect(theme.sunX + 3, theme.sunY, 6, 6);
    } else {
      ctx.fillStyle = theme.sunColor;
      ctx.fillRect(theme.sunX, theme.sunY, 9, 9);
      ctx.fillRect(theme.sunX + 1, theme.sunY - 1, 7, 11);
      ctx.fillRect(theme.sunX - 1, theme.sunY + 1, 11, 7);
    }

    ctx.fillStyle = theme.cloudColor;
    clouds.forEach(cl => {
      const cx = Math.round(cl.x);
      ctx.fillRect(cx, cl.y + 2, cl.w, 4);
      ctx.fillRect(cx + 3, cl.y, cl.w - 6, 3);
      ctx.fillRect(cx + 6, cl.y - 1, Math.max(4, cl.w - 14), 2);
    });

    ctx.fillStyle = theme.hillFar;
    for (let x = 0; x < VW; x++) {
      const h = Math.round(14 + Math.sin(x * 0.045) * 6 + Math.cos(x * 0.022) * 5);
      ctx.fillRect(x, GROUND_Y - h, 1, h);
    }
    ctx.fillStyle = theme.hillNear;
    for (let x = 0; x < VW; x++) {
      const h = Math.round(8 + Math.sin(x * 0.065 + 1.8) * 4);
      ctx.fillRect(x, GROUND_Y - h, 1, h);
    }

    ctx.fillStyle = theme.grassTop;
    ctx.fillRect(0, GROUND_Y, VW, 5);
    ctx.fillStyle = theme.grassBody;
    ctx.fillRect(0, GROUND_Y + 5, VW, 15);
    ctx.fillStyle = theme.soil;
    ctx.fillRect(0, GROUND_Y + 20, VW, VH - (GROUND_Y + 20));

    const sway = Math.sin(t * 2.2) > 0 ? 1 : 0;
    ctx.fillStyle = theme.isNight ? '#568B50' : '#96CC68';
    for (let x = 8; x < VW - 6; x += 14) {
      const gy = GROUND_Y + 2 + ((x * 7) % 10);
      ctx.fillRect(x, gy, 1, 2);
      ctx.fillRect(x + 2, gy - 1, 1, 2);
      ctx.fillRect(x + 1 + sway, gy - 2, 1, 1);
    }

    drawTree(6, GROUND_Y + 1, theme.isNight);
    drawTree(164, GROUND_Y + 1, theme.isNight);
    if (s.large < 45 || theme.isNight) drawCampfire(22, GROUND_Y + 4, t);

    if (s.feed >= 20) {
      const hx = 148, hy = GROUND_Y + 1;
      ctx.fillStyle = '#C7824E'; ctx.fillRect(hx, hy - 5, 9, 5);
      ctx.fillStyle = '#E8B954'; ctx.fillRect(hx + 1, hy - 5, 7, 4);
      ctx.fillStyle = '#9E5B32'; ctx.fillRect(hx + 3, hy - 5, 1, 5); ctx.fillRect(hx + 6, hy - 5, 1, 5);
    }
    if (s.feed >= 50) {
      const sx = 132, sy = GROUND_Y + 1;
      ctx.fillStyle = '#D8D4C8'; ctx.fillRect(sx, sy - 24, 12, 24);
      ctx.fillStyle = '#FFFFFF'; ctx.fillRect(sx + 2, sy - 24, 3, 24);
      ctx.fillStyle = '#993226'; ctx.fillRect(sx, sy - 27, 12, 3); ctx.fillRect(sx + 2, sy - 29, 8, 2);
      ctx.fillStyle = '#8F8A7E'; ctx.fillRect(sx, sy - 16, 12, 1); ctx.fillRect(sx, sy - 8, 12, 1);
    }
    if (s.feed >= 80) {
      const wx = 156, wy = GROUND_Y + 1;
      ctx.fillStyle = '#8F8A7E';
      ctx.fillRect(wx, wy - 24, 2, 24);
      ctx.fillRect(wx - 2, wy - 6, 6, 1);
      ctx.fillRect(wx - 1, wy - 14, 4, 1);
      const angle = t * 1.4;
      const cx = wx + 1, cy = wy - 24;
      ctx.fillStyle = '#F7F5EE';
      for (let b = 0; b < 4; b++) {
        const a = angle + (b * Math.PI) / 2;
        for (let r = 1; r <= 7; r++) {
          ctx.fillRect(Math.round(cx + Math.cos(a) * r), Math.round(cy + Math.sin(a) * r), 1, 1);
        }
      }
      ctx.fillStyle = '#C84B3B'; ctx.fillRect(cx, cy, 1, 1);
    }

    if (s.large >= 15) {
      const fy = GROUND_Y + 1;
      ctx.fillStyle = '#7A401E';
      for (let fx = 34; fx <= 116; fx += 10) ctx.fillRect(fx, fy - 6, 2, 6);
      ctx.fillStyle = '#9E5B32';
      ctx.fillRect(34, fy - 5, 84, 1);
      ctx.fillRect(34, fy - 2, 84, 1);
    }
    if (s.large >= 45) {
      const bx = 74, by = GROUND_Y + 1;
      const isBig = s.large >= 75;
      const bw = isBig ? 34 : 26;
      const bh = isBig ? 20 : 16;
      ctx.fillStyle = '#C84B3B'; ctx.fillRect(bx, by - bh, bw, bh);
      ctx.fillStyle = '#7A271D';
      ctx.fillRect(bx - 2, by - bh - 3, bw + 4, 3);
      ctx.fillRect(bx + 2, by - bh - 6, bw - 4, 3);
      ctx.fillRect(bx + 6, by - bh - 8, bw - 12, 2);
      ctx.fillStyle = '#FFF8E7'; ctx.fillRect(bx + Math.floor(bw / 2) - 5, by - 11, 10, 11);
      ctx.fillStyle = '#993226'; ctx.fillRect(bx + Math.floor(bw / 2) - 4, by - 10, 8, 10);
      ctx.fillStyle = (theme.isNight || theme.isSunset) ? '#FFE98A' : '#3E2E26';
      ctx.fillRect(bx + Math.floor(bw / 2) - 2, by - bh + 2, 4, 4);
      if (theme.isNight) {
        ctx.fillStyle = 'rgba(255, 233, 138, 0.25)';
        ctx.fillRect(bx + Math.floor(bw / 2) - 4, by - bh, 8, 8);
      }
      if (isBig) {
        ctx.fillStyle = '#5E5B54'; ctx.fillRect(bx - 11, by - 4, 9, 4);
        ctx.fillStyle = '#9FC5E8'; ctx.fillRect(bx - 10, by - 4, 7, 2);
      }
    }
    if (s.small >= 45) {
      const cx = 114, cy = GROUND_Y + 1;
      ctx.fillStyle = '#D9B382'; ctx.fillRect(cx, cy - 11, 14, 11);
      ctx.fillStyle = '#9E5B32'; ctx.fillRect(cx - 1, cy - 13, 16, 2); ctx.fillRect(cx + 2, cy - 15, 10, 2);
      ctx.fillStyle = theme.isNight ? '#FFE98A' : '#4E301B'; ctx.fillRect(cx + 5, cy - 6, 4, 6);
    }
    if (s.breeding >= 15) {
      const px = 34, py = GROUND_Y + 2;
      ctx.fillStyle = '#6E472B'; ctx.fillRect(px + 4, py - 10, 2, 10);
      ctx.fillStyle = '#D9B382'; ctx.fillRect(px, py - 14, 10, 5);
      ctx.fillStyle = '#197A42'; ctx.fillRect(px + 2, py - 12, 6, 1);
    }

    [...animals].sort((a, b) => a.yOffset - b.yOffset).forEach(a => {
      const sp = a.frame === 0 ? SPRITES[a.type + '1'] : SPRITES[a.type + '2'];
      const h = sp.length;
      const w = sp[0].length;
      const drawY = GROUND_Y + 4 + a.yOffset - h - Math.round(a.hop);
      ctx.fillStyle = 'rgba(20, 40, 22, 0.22)';
      ctx.fillRect(Math.round(a.x) + 1, GROUND_Y + 4 + a.yOffset - 1, w - 2, 2);
      if (state.highlightedSubject === a.subject && state.highlightTimer > 0) {
        ctx.fillStyle = 'rgba(255, 233, 138, 0.55)';
        ctx.fillRect(Math.round(a.x) - 1, drawY - 1, w + 2, h + 2);
      }
      drawSprite(ctx, sp, a.x, drawY, a.dir > 0);
    });

    fallingDrops.forEach(d => drawSprite(ctx, SPRITES.sparkle, d.x - 2, d.y - 2, false));
    particles.forEach(p => {
      if (p.kind === 'heart') drawSprite(ctx, SPRITES.heart, p.x - 3, p.y - 3, false);
      else if (p.kind === 'sparkle') drawSprite(ctx, SPRITES.sparkle, p.x - 2, p.y - 2, false);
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
      if (cl.x > VW + 10) cl.x = -cl.w - 6;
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

    animals.forEach(a => {
      a.timer -= dt;
      if (a.timer <= 0) {
        if (a.state === 'walk') {
          a.state = 'idle';
          a.timer = 1.4 + Math.random() * 2.4;
        } else {
          a.state = 'walk';
          a.timer = 1.6 + Math.random() * 3.0;
          if (Math.random() < 0.45) a.dir *= -1;
        }
      }
      if (a.state === 'walk') {
        a.x += a.dir * a.speed * dt;
        if (a.x < 14) { a.x = 14; a.dir = 1; }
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
