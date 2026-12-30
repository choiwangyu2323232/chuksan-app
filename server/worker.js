// 축산기사 공부 앱의 기록 서버. 폰과 컴퓨터가 보낸 기록을 하나로 합쳐 돌려준다.
// 저장소는 D1 하나(이름 DB), 코드 한 개에 한 줄. 표는 처음 쓸 때 스스로 만든다.
const APPS = ['https://choiwangyu2323232.github.io'];
const MAX_BODY = 400000;   // 한 번에 받는 글자 수. 모든 문제와 카드를 다 풀어도 10만 자쯤이다
const MAX_ITEMS = 3000;    // 문제, 카드 각각
const MAX_BOOKS = 50;      // 코드 수. 모르는 사람이 줄을 끝없이 만들지 못하게 한다
const TRIES = 12;

const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
const isMap = o => !!o && typeof o === 'object' && !Array.isArray(o);
const num = (v, lo, hi) => typeof v === 'number' && Number.isFinite(v) && v >= lo && v <= hi;

// 헷갈리는 글자는 같은 글자로 본다. 줄표와 빈칸은 버린다
function cleanCode(v) {
  if (typeof v !== 'string' || v.length > 80) return null;
  const c = v.toUpperCase().replace(/[^0-9A-Z]/g, '').replace(/O/g, '0').replace(/[IL]/g, '1');
  return /^[0-9A-HJKMNP-TV-Z]{20}$/.test(c) ? c : null;
}

// 기록 한 줄: ok 맞음, t 답한 때, b 단계, d 다시 물을 때, x 틀린 수, c 지움
function cleanRec(r, now) {
  if (!isMap(r) || !num(r.t, 1, 1e14)) return null;
  // 시계가 앞서 간 기기의 답이 며칠씩 다른 답을 이기지 못하게 한다
  const late = r.t > now + 300000, o = { t: late ? now : r.t };
  if (r.c) { o.c = 1; return [o, late]; }
  if (typeof r.ok !== 'boolean') return null;
  o.ok = r.ok;
  if (num(r.b, 0, 9)) o.b = r.b;
  if (num(r.d, 0, 1e14)) o.d = r.d;
  if (num(r.x, 0, 99999)) o.x = r.x;
  return [o, late];
}
const same = (a, b) => a.ok === b.ok && a.b === b.b && a.d === b.d && a.x === b.x && !!a.c === !!b.c;
// 늦게 답한 쪽이 이긴다. 같은 때면 지운 것, 다시 물을 때가 늦은 것 차례다(판 끝에 고쳐 맞힌 답은 d만 바뀐다)
function wins(n, o) {
  if (n.t !== o.t) return n.t > o.t;
  if (!!n.c !== !!o.c) return !!n.c;
  if ((n.d || 0) !== (o.d || 0)) return (n.d || 0) > (o.d || 0);
  return (n.x || 0) > (o.x || 0);
}

// 보내온 기록을 book에 합친다. 달라진 줄에는 이번 번호(rev)를 적는다
function merge(book, add, rev, now) {
  let changed = 0, bad = 0;
  for (const kind of ['done', 'card']) {
    const map = book[kind], more = add[kind];
    for (const id of Object.keys(more)) {
      const got = /^[0-9a-z][\w.-]{0,23}$/i.test(id) ? cleanRec(more[id], now) : null;
      if (!got) { bad++; continue; }
      const [n, late] = got, o = has(map, id) ? map[id] : null;
      if (o && (!wins(n, o) || (late && same(n, o)))) continue;
      if (!o && Object.keys(map).length >= MAX_ITEMS) { bad++; continue; }
      n.r = rev; map[id] = n; changed++;
    }
  }
  const days = new Set(book.days);
  for (const d of add.days) if (typeof d === 'string' && /^20\d\d-\d{1,2}-\d{1,2}$/.test(d) && !days.has(d) && days.size < 4000) { days.add(d); changed++; }
  book.days = [...days];
  return { changed, bad };
}

function reply(book, rev, since) {
  const pick = map => Object.fromEntries(Object.entries(map).filter(([, v]) => v.r > since).map(([k, { r, ...v }]) => [k, v]));
  return { rev, done: pick(book.done), card: pick(book.card), days: book.days };
}

async function readBody(req) {
  if (+(req.headers.get('content-length') || 0) > MAX_BODY) return null;
  if (!req.body) return '';
  const rd = req.body.getReader(), td = new TextDecoder();
  let s = '', size = 0;
  for (;;) {
    const { done, value } = await rd.read();
    if (done) return s + td.decode();
    size += value.length;
    if (size > MAX_BODY) { await rd.cancel(); return null; }
    s += td.decode(value, { stream: true });
  }
}

const TABLE = 'CREATE TABLE IF NOT EXISTS book (id TEXT PRIMARY KEY, rev INTEGER NOT NULL, data TEXT NOT NULL, made INTEGER NOT NULL, seen INTEGER NOT NULL)';
async function load(db, id) {
  const q = () => db.prepare('SELECT rev, data FROM book WHERE id = ?').bind(id).first();
  try { return await q(); } catch (e) {
    if (!/no such table/i.test(String(e))) throw e;
    await db.prepare(TABLE).run();
    return q();
  }
}

class Refuse extends Error { constructor(status, error) { super(error); this.status = status; this.error = error; } }

async function sync(req, env) {
  const text = await readBody(req);
  if (text === null) throw new Refuse(413, 'big');
  let q; try { q = JSON.parse(text); } catch (e) { throw new Refuse(400, 'shape'); }
  if (!isMap(q)) throw new Refuse(400, 'shape');
  const code = cleanCode(q.code);
  if (!code) throw new Refuse(400, 'code');
  // 저장소에는 코드를 그대로 두지 않고 되돌릴 수 없는 값으로 바꿔 둔다
  const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('chuksan:' + code));
  const id = [...new Uint8Array(hash)].map(b => b.toString(16).padStart(2, '0')).join('');
  if (!env.DB) throw new Refuse(503, 'store');

  if (q.peek) {
    const row = await load(env.DB, id);
    if (!row) return { found: false };
    const b = JSON.parse(row.data), live = m => Object.values(m).filter(r => !r.c);
    const all = live(b.done).concat(live(b.card));
    return { found: true, done: live(b.done).length, card: live(b.card).length, days: b.days.length, last: all.reduce((m, r) => Math.max(m, r.t), 0) };
  }

  const src = q.book === undefined ? {} : q.book;
  if (!isMap(src)) throw new Refuse(400, 'shape');
  const add = { done: src.done ?? {}, card: src.card ?? {}, days: src.days ?? [] };
  if (!isMap(add.done) || !isMap(add.card) || !Array.isArray(add.days)) throw new Refuse(400, 'shape');
  if (Object.keys(add.done).length > MAX_ITEMS || Object.keys(add.card).length > MAX_ITEMS || add.days.length > 4000) throw new Refuse(413, 'big');
  const since = Number.isSafeInteger(q.since) && q.since > 0 ? q.since : 0;

  // 두 기기가 동시에 보내면 번호가 어긋난다. 그때는 새로 읽어 다시 합치므로 어느 쪽도 사라지지 않는다
  for (let i = 0; i < TRIES; i++) {
    const row = await load(env.DB, id), now = Date.now();
    const book = row ? JSON.parse(row.data) : { done: {}, card: {}, days: [] };
    const old = row ? row.rev : 0, rev = old + 1, { changed, bad } = merge(book, add, rev, now);
    const out = r => ({ ...reply(book, r, since > old ? 0 : since), ...(since > old ? { all: true } : {}), ...(bad ? { bad } : {}) });
    if (row && !changed) return out(old);
    const data = JSON.stringify(book);
    let r;
    if (row) r = await env.DB.prepare('UPDATE book SET rev = ?, data = ?, seen = ? WHERE id = ? AND rev = ?').bind(rev, data, now, id, old).run();
    else r = await env.DB.prepare('INSERT INTO book (id, rev, data, made, seen) SELECT ?1, ?2, ?3, ?4, ?4 WHERE (SELECT COUNT(*) FROM book) < ?5 ON CONFLICT(id) DO NOTHING').bind(id, rev, data, now, MAX_BOOKS).run();
    if (r.meta.changes) return out(rev);
    if (!row && !(await load(env.DB, id))) throw new Refuse(507, 'full');
    await new Promise(f => setTimeout(f, 10 + Math.random() * 40 * (i + 1)));
  }
  throw new Refuse(503, 'busy');
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url), from = req.headers.get('origin');
    const head = { 'cache-control': 'no-store', vary: 'origin' };
    if (APPS.includes(from)) head['access-control-allow-origin'] = from;
    const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { ...head, 'content-type': 'application/json; charset=utf-8' } });
    if (url.pathname === '/api/sync') {
      if (from && !APPS.includes(from)) return json({ error: 'origin' }, 403);
      if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: { ...head, 'access-control-allow-methods': 'POST', 'access-control-allow-headers': 'content-type', 'access-control-max-age': '7200' } });
      if (req.method !== 'POST') return json({ error: 'method' }, 405);
      try { return json(await sync(req, env)); } catch (e) {
        if (e instanceof Refuse) return json({ error: e.error }, e.status);
        console.error(e);
        return json({ error: 'store' }, 503);
      }
    }
    if (url.pathname === '/' && req.method === 'GET') {
      // 주소를 열어 보면 다 됐는지 알 수 있다
      let ok = false;
      try { await load(env.DB, '-'); ok = true; } catch (e) { console.error(e); }
      return new Response(ok ? '기록 서버가 켜져 있습니다. 저장소도 이어져 있습니다.' : '서버는 켜져 있지만 저장소(DB)가 이어져 있지 않습니다.', { status: ok ? 200 : 503, headers: { ...head, 'content-type': 'text/plain; charset=utf-8' } });
    }
    return new Response('없는 주소입니다.', { status: 404, headers: { ...head, 'content-type': 'text/plain; charset=utf-8' } });
  },
};
