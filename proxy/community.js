// Community Profiles: task lists people submit, which show in the planner once the admin approves them.
//
// Storage (KV namespace bound as COMMUNITY):
//   approved     -> JSON array of the live profiles {id, name, desc, author, mode, tasks, updated}
//   p:<id>       -> {tokenHash, created, live: fields | null, rejected: bool}   (one per submitted list)
//   q:<id>       -> {id, fields, isUpdate, submitted}                          (waiting for review: at most one per list)
//   n:<ipHash>   -> [timestamps] of new lists from one address in the last 24 hours
//   a:<ipHash>   -> how many of one address's new lists went live without review (kept, so it's "first 3 ever")
//   r:<id>:<ipHash> -> one address's star rating of a live list (1 to 5, in half stars); the list's entry in
//                   `approved` keeps the total (rSum) and the count (rN), so reading the lists stays one read
//
// Review: each address's first AUTO_APPROVE new lists go live right away; later new lists, and every update
// to a list, wait for the admin.
//
// Spam limits:
//   - NEW_PER_DAY new lists per address in any 24 hours (rolling window). Addresses are stored only as salted hashes.
//   - Updates to your own list (it needs the private edit key the submit returned) are unlimited, but a list
//     holds one waiting update at most: a newer one replaces it, so they can't pile up.
//   - Every community request goes through Cloudflare's rate limiter per address (READ_LIMIT, WRITE_LIMIT),
//     so nobody can flood the Worker or its storage. MAX_QUEUE caps how many lists can wait for review at once.
//
// Admin routes need the X-Admin-Key header to match the ADMIN_KEY secret (npx wrangler secret put ADMIN_KEY).

const NEW_PER_DAY = 3;
const AUTO_APPROVE = 3;
const DAY = 24 * 60 * 60 * 1000;
const MAX_QUEUE = 300;
const LIMITS = { name: 60, desc: 500, author: 30, tasks: 60000, lines: 1500, body: 100000 };
export const MODES = ['iron', 'hcim', 'main', 'hcw', 'main+pure'];
// What a list is for: an account build, or a goldfarm (its own section in the planner). Older lists: build.
export const KINDS = ['build', 'goldfarm'];
// A goldfarm's GP per hour (optional): whole thousands from 1k to 20M (the best methods make about 18M an hour)
// Goldfarms are Main or Hardcore Worlds accounts; Hardcore Worlds goldfarms can make up to 100M an hour
const GOLD_MODES = ['main', 'hcw'];
const GP_MIN = 1e3, gpMax = mode => mode === 'hcw' ? 100e6 : 20e6;

const enc = new TextEncoder();
async function sha256(s) {
  const buf = await crypto.subtle.digest('SHA-256', enc.encode(s));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
}
// constant-time compare of two hex digests of the same length
function sameHex(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}
const clientIp = request => request.headers.get('CF-Connecting-IP') || '0.0.0.0';
const ipHash = (request, env) => sha256(`${env.IP_SALT || 'ptaskbuilder-community'}|${clientIp(request)}`);

// Strip control characters (keep newlines), trim, and cut to a length.
function clean(v, max, multiline) {
  if (v == null) return '';
  let s = String(v).replace(/\r\n?/g, '\n');
  s = multiline ? s.replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, '') : s.replace(/[\u0000-\u001F\u007F]/g, ' ');
  s = s.trim();
  return s.length > max ? s.slice(0, max) : s;
}

// The fields of a submission, checked. Returns {fields} or {error}.
// Racism filter: list names, author names, descriptions and tasks with racial slurs or hate slogans are
// refused. The text is lowercased and leetspeak mapped (3 -> e, 1 -> i, @ -> a...), then checked two ways:
// HATE_ANY anywhere once everything but letters is gone (catches "n i g g" and "n.1.g.g"), and HATE_WORD as
// whole words only, since those are inside ordinary words (raccoon, spicy, Montenegro). The words are kept
// base64-encoded so they don't sit in the code as plain text.
const HATE_ANY = JSON.parse(atob('WyJuK2krZ3syLH0oPzplfGF8dXxpfHopIiwgImNoaW5nY2hvbmciLCAid2V0YmFjayIsICJqaWdhYm9vIiwgInBvcmNobW9ua2V5IiwgImp1bmdsZWJ1bm4iLCAidG93ZWxoZWFkIiwgInJhZ2hlYWQiLCAiemlwcGVyaGVhZCIsICJzcGVhcmNodWNrZXIiLCAiaGVpbGhpdGxlciIsICJzaWVnaGVpbCIsICJ3aGl0ZXBvd2VyIiwgImdhc3RoZWpld3MiLCAiaGl0bGVyZGlkbm90aGluZ3dyb25nIiwgInNhbmRuaWciLCAibmlnbm9nIiwgImdvbGxpd29nIiwgImtrayJd')).map(x => new RegExp(x));
const HATE_WORD = new Set(JSON.parse(atob('WyJraWtlIiwgInNwaWMiLCAic3BpY2siLCAiY2hpbmsiLCAiZ29vayIsICJjb29uIiwgInBha2kiLCAiZGFya2llIiwgImRhcmt5IiwgIm5lZ3JvIiwgIm5lZ3JvZSIsICJiZWFuZXIiLCAid29wIiwgImRhZ28iLCAicmVkc2tpbiIsICJzYW1ibyIsICJqYXAiLCAiY2hpbmFtYW4iLCAiaW5qdW4iLCAibmlnZ2EiLCAibmlnYSIsICJuaWdlciJd')));
const LEET = { '0': 'o', '1': 'i', '3': 'e', '4': 'a', '5': 's', '7': 't', '8': 'b', '9': 'g', '@': 'a', '$': 's', '!': 'i', '|': 'i', '€': 'e' };
export function hateful(text) {
  const t = String(text || '').toLowerCase();
  if (/\b14\s*[\/\\.\-]?\s*88\b/.test(t)) return true;
  const mapped = t.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[0-9@$!|€]/g, c => LEET[c] || c);
  const letters = mapped.replace(/[^a-z]/g, '');
  if (HATE_ANY.some(r => r.test(letters))) return true;
  return mapped.split(/[^a-z]+/).some(w => w && (HATE_WORD.has(w) || (w.endsWith('s') && HATE_WORD.has(w.slice(0, -1)))));
}

function readFields(body) {
  if (!body || typeof body !== 'object') return { error: 'Send the list as JSON' };
  const name = clean(body.name, LIMITS.name).replace(/\s+/g, ' ');
  if (!name) return { error: 'Give the list a name' };
  const desc = clean(body.desc, LIMITS.desc, true);
  const author = clean(body.author, LIMITS.author).replace(/\s+/g, ' ') || 'Anonymous';
  const kind = KINDS.includes(body.kind) ? body.kind : 'build';
  // goldfarms are Main accounts (the planner locks Account Type to Main for them)
  const mode = kind === 'goldfarm' ? (GOLD_MODES.includes(body.mode) ? body.mode : 'main') : MODES.includes(body.mode) ? body.mode : null;
  let gp = null;
  if (kind === 'goldfarm' && body.gp != null && body.gp !== '') {
    const n = Number(body.gp);
    const max = gpMax(mode), cap = `${max / 1e6}M`;
    if (Number.isInteger(n) && n > max) return { error: `GP per hour: nice try, that's not even possible (${cap} an hour at most${mode === 'hcw' ? ' on Hardcore Worlds' : ''})` };
    if (!Number.isInteger(n) || n < GP_MIN || n % 1000) return { error: `GP per hour has to be from 1k to ${cap}` };
    gp = n;
  }
  if (!mode) return { error: 'Pick an account type' };
  const raw = typeof body.tasks === 'string' ? body.tasks : '';
  if (raw.length > LIMITS.tasks) return { error: `The task list is too long (at most ${LIMITS.tasks.toLocaleString()} characters)` };
  const lines = clean(raw, LIMITS.tasks, true).split('\n').map(l => l.trim()).filter(Boolean);
  if (!lines.length) return { error: 'The task list is empty' };
  if (lines.length > LIMITS.lines) return { error: `The task list is too long (at most ${LIMITS.lines} tasks)` };
  for (const [what, v] of [['The list name', name], ['Your name', author], ['The description', desc], ['The task list', lines.join('\n')]]) {
    if (hateful(v)) return { error: `${what} has a word that isn't allowed. Keep it respectful: no racism.` };
  }
  return { fields: { name, desc, author, mode, kind, gp, tasks: lines.join('\n') } };
}

async function readJson(request) {
  const len = +(request.headers.get('Content-Length') || 0);
  if (len > LIMITS.body) return { tooBig: true };
  const text = await request.text();
  if (text.length > LIMITS.body) return { tooBig: true };
  try { return { body: JSON.parse(text) }; } catch (e) { return { body: null }; }
}

// Cloudflare's rate limiter, per address. Missing binding (an old deploy): allowed.
async function allowed(limiter, key) {
  if (!limiter) return true;
  try { const { success } = await limiter.limit({ key }); return success; } catch (e) { return true; }
}

async function isAdmin(request, env) {
  const key = request.headers.get('X-Admin-Key') || '';
  if (!env.ADMIN_KEY || !key) return false;
  return sameHex(await sha256(key), await sha256(env.ADMIN_KEY));
}

const getJson = async (kv, key, fallback) => (await kv.get(key, 'json')) ?? fallback;
const pub = (id, f, updated) => ({ id, name: f.name, desc: f.desc, author: f.author, mode: f.mode, kind: f.kind || 'build', gp: f.gp ?? null, tasks: f.tasks, updated });

async function queueSize(kv) {
  let n = 0, cursor;
  do {
    const r = await kv.list({ prefix: 'q:', cursor });
    n += r.keys.length;
    cursor = r.list_complete ? null : r.cursor;
  } while (cursor && n <= MAX_QUEUE);
  return n;
}

async function setApproved(kv, id, entry) {
  const all = await getJson(kv, 'approved', []), old = all.find(p => p.id === id);
  const list = all.filter(p => p.id !== id);
  // an approved update keeps the list's star ratings
  if (entry && old && old.rN) { entry.rSum = old.rSum; entry.rN = old.rN; }
  if (entry) list.unshift(entry);
  await kv.put('approved', JSON.stringify(list));
}

// Handles /community routes. Returns a Response, or null when the path isn't one of them.
export async function community(request, env, parts, json) {
  if (parts[0] !== 'community') return null;
  const kv = env.COMMUNITY;
  if (!kv) return json({ error: 'Community profiles are not set up on the server yet' }, 503);
  const method = request.method;
  const who = await ipHash(request, env);
  const write = method === 'POST';
  // the status check only reads, and the admin (with the right key) isn't limited; a wrong key is
  const reads = !write || parts[1] === 'status';
  const admin = request.headers.has('X-Admin-Key') && (await isAdmin(request, env));
  if (!admin && !(await allowed(reads ? env.READ_LIMIT : env.WRITE_LIMIT, who))) {
    return json({ error: 'Too many requests: wait a minute and try again' }, 429, { 'Retry-After': '60' });
  }
  const now = Date.now();
  const recent = async () => (await getJson(kv, 'n:' + who, [])).filter(t => now - t < DAY);
  const quota = async () => {
    const r = await recent();
    return { remaining: Math.max(0, NEW_PER_DAY - r.length), limit: NEW_PER_DAY, resetsAt: r.length >= NEW_PER_DAY ? Math.min(...r) + DAY : null,
      autoLeft: Math.max(0, AUTO_APPROVE - (await autoUsed())), autoLimit: AUTO_APPROVE };
  };
  const autoUsed = async () => +(await kv.get('a:' + who)) || 0;

  // GET /community: the approved profiles
  if (parts.length === 1 && method === 'GET') {
    return json({ profiles: await getJson(kv, 'approved', []) }, 200);
  }

  // GET /community/quota: how many new lists this address can still send today
  if (parts.length === 2 && parts[1] === 'quota' && method === 'GET') {
    return json(await quota(), 200);
  }

  // POST /community/submit {name, desc, author, mode, kind, gp, tasks}: a new list. Live right away for an
  // address's first AUTO_APPROVE lists, waiting for review after that.
  if (parts.length === 2 && parts[1] === 'submit' && write) {
    const r = await recent();
    if (r.length >= NEW_PER_DAY) {
      return json({ error: `You've sent ${NEW_PER_DAY} new lists in the last 24 hours. You can still update the lists you sent.`, remaining: 0, resetsAt: Math.min(...r) + DAY }, 429);
    }
    const { body, tooBig } = await readJson(request);
    if (tooBig) return json({ error: 'The submission is too big' }, 413);
    const { fields, error } = readFields(body);
    if (error) return json({ error }, 400);
    const used = await autoUsed(), live = used < AUTO_APPROVE;
    if (!live && (await queueSize(kv)) >= MAX_QUEUE) return json({ error: 'Too many lists are waiting for review right now. Try again later.' }, 503);
    const id = crypto.randomUUID().replace(/-/g, '').slice(0, 12);
    const token = crypto.randomUUID().replace(/-/g, '') + crypto.randomUUID().replace(/-/g, '');
    r.push(now);
    await kv.put('n:' + who, JSON.stringify(r), { expirationTtl: 86400 + 60 });
    // by: who sent it (a salted hash), so they can't rate their own list
    await kv.put('p:' + id, JSON.stringify({ tokenHash: await sha256(token), created: now, live: live ? fields : null, rejected: false, by: who }));
    if (live) {
      await kv.put('a:' + who, String(used + 1));
      await setApproved(kv, id, pub(id, fields, now));
    } else {
      await kv.put('q:' + id, JSON.stringify({ id, fields, isUpdate: false, submitted: now }));
    }
    return json({ id, token, status: live ? 'live' : 'pending', remaining: NEW_PER_DAY - r.length,
      autoLeft: live ? AUTO_APPROVE - used - 1 : 0, autoLimit: AUTO_APPROVE }, 201);
  }

  // POST /community/status {items:[{id, token}]}: your own lists, with what's live and what's waiting
  if (parts.length === 2 && parts[1] === 'status' && write) {
    const { body, tooBig } = await readJson(request);
    if (tooBig || !body || !Array.isArray(body.items)) return json({ error: 'bad request' }, 400);
    const out = [];
    for (const it of body.items.slice(0, 30)) {
      if (!it || typeof it.id !== 'string' || typeof it.token !== 'string') continue;
      const p = await getJson(kv, 'p:' + it.id, null);
      if (!p || !sameHex(await sha256(it.token), p.tokenHash)) { out.push({ id: it.id, status: 'gone' }); continue; }
      const q = await getJson(kv, 'q:' + it.id, null);
      const status = q ? (p.live ? 'update' : 'pending') : p.live ? 'live' : p.rejected ? 'rejected' : 'gone';
      out.push({ id: it.id, status, live: p.live, waiting: q ? q.fields : null });
    }
    return json({ items: out, ...(await quota()) }, 200);
  }

  // POST /community/:id/rate {stars}: your star rating of a live list, 1 to 5 in half stars. One per address
  // per list: rating it again changes your rating. Not your own list.
  if (parts.length === 3 && parts[2] === 'rate' && write) {
    const id = parts[1];
    const { body, tooBig } = await readJson(request);
    const stars = Number(body && body.stars);
    if (tooBig || !Number.isFinite(stars) || stars < 1 || stars > 5 || (stars * 2) % 1) return json({ error: 'A rating is 1 to 5 stars, in half stars' }, 400);
    const list = await getJson(kv, 'approved', []), e = list.find(x => x.id === id);
    if (!e) return json({ error: "That list isn't in Community Profiles" }, 404);
    const p = await getJson(kv, 'p:' + id, null);
    if (p && p.by === who) return json({ error: "You can't rate your own list" }, 403);
    const key = 'r:' + id + ':' + who, old = +(await kv.get(key)) || 0;
    e.rSum = (e.rSum || 0) - old + stars;
    e.rN = (e.rN || 0) + (old ? 0 : 1);
    await kv.put(key, String(stars));
    await kv.put('approved', JSON.stringify(list));
    return json({ id, stars, rSum: e.rSum, rN: e.rN }, 200);
  }

  // POST /community/:id/update {token, name, desc, author, mode, tasks}: a new version of your list, for review.
  // Unlimited, but one waiting update per list (a newer one replaces it).
  if (parts.length === 3 && parts[2] === 'update' && write) {
    const id = parts[1];
    const p = await getJson(kv, 'p:' + id, null);
    const { body, tooBig } = await readJson(request);
    if (tooBig) return json({ error: 'The submission is too big' }, 413);
    if (!p || !body || typeof body.token !== 'string' || !sameHex(await sha256(body.token), p.tokenHash)) {
      return json({ error: "That list wasn't found, or this browser can't edit it" }, 403);
    }
    const { fields, error } = readFields(body);
    if (error) return json({ error }, 400);
    const waiting = await kv.get('q:' + id);
    if (!waiting && (await queueSize(kv)) >= MAX_QUEUE) return json({ error: 'Too many lists are waiting for review right now. Try again later.' }, 503);
    await kv.put('q:' + id, JSON.stringify({ id, fields, isUpdate: !!p.live, submitted: now }));
    return json({ id, status: p.live ? 'update' : 'pending' }, 200);
  }

  // Admin: GET /community/pending, POST /community/:id/approve | reject | remove
  const adminRoute = (parts.length === 2 && parts[1] === 'pending' && method === 'GET') ||
    (parts.length === 3 && ['approve', 'reject', 'remove'].includes(parts[2]) && write);
  if (!adminRoute) return json({ error: 'not found' }, 404);
  if (!admin) return json({ error: 'Wrong admin key' }, 401);

  if (parts[1] === 'pending') {
    const keys = [];
    let cursor;
    do {
      const r = await kv.list({ prefix: 'q:', cursor });
      keys.push(...r.keys.map(k => k.name));
      cursor = r.list_complete ? null : r.cursor;
    } while (cursor && keys.length < MAX_QUEUE + 50);
    const items = (await Promise.all(keys.map(k => getJson(kv, k, null)))).filter(Boolean);
    items.sort((a, b) => a.submitted - b.submitted);
    return json({ items }, 200);
  }

  const id = parts[1];
  const action = parts[2];
  const p = await getJson(kv, 'p:' + id, null);
  if (action === 'approve') {
    const q = await getJson(kv, 'q:' + id, null);
    if (!p || !q) return json({ error: 'Nothing waiting for that list' }, 404);
    p.live = q.fields;
    p.rejected = false;
    await kv.put('p:' + id, JSON.stringify(p));
    await kv.delete('q:' + id);
    await setApproved(kv, id, pub(id, q.fields, now));
    return json({ ok: true }, 200);
  }
  if (action === 'reject') {
    await kv.delete('q:' + id);
    if (p && !p.live) { p.rejected = true; await kv.put('p:' + id, JSON.stringify(p)); }
    return json({ ok: true }, 200);
  }
  // remove: takes an approved list down (and anything waiting for it, and its ratings)
  await setApproved(kv, id, null);
  await kv.delete('q:' + id);
  if (p) await kv.delete('p:' + id);
  let cursor;
  do {
    const r = await kv.list({ prefix: 'r:' + id + ':', cursor });
    await Promise.all(r.keys.map(k => kv.delete(k.name)));
    cursor = r.list_complete ? null : r.cursor;
  } while (cursor);
  return json({ ok: true }, 200);
}
