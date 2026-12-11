// ptaskbuilder proxy: a small Cloudflare Worker that the planner calls instead of
// third-party relays. It only forwards to the fixed upstreams below, so it can't be
// used as an open proxy.
//
// Routes:
//   GET  /health                      -> {ok: true}
//   GET  /wom/:name                   -> Wise Old Man player (cached 60s at the edge)
//   POST /wom/:name/update            -> ask Wise Old Man to refresh the player from the hiscores
//   GET  /hs/:table/:name             -> Jagex hiscores index_lite.json (table = Jagex's m= value, e.g. hiscore_oldschool_hardcore_mains)
//   GET  /wikisync/:name              -> RuneLite WikiSync player profile for STANDARD world
//   GET  /wikisync/:name/:world       -> RuneLite WikiSync player profile for specified world type
//   /community...                     -> Community Profiles (see community.js)
//
// Every response is JSON-ish passthrough with CORS for the allowed origins.

import { community } from './community.js';

const UPSTREAM = {
  wom: 'https://api.wiseoldman.net/v2',
  jagex: 'https://secure.runescape.com',
  wikisync: 'https://sync.runescape.wiki/runelite',
};

// Pages allowed to call the proxy from a browser. Add your local dev origin if you need it.
const ALLOWED_ORIGINS = [
  'https://afkcodinglol.github.io',
  'http://localhost:5500',
  'http://127.0.0.1:5500',
  'http://localhost:3000',
];

// OSRS display names: 1 to 12 characters, letters, digits, spaces, hyphens, underscores.
const NAME_RE = /^[A-Za-z0-9 _-]{1,12}$/;
// Jagex hiscore tables, e.g. hiscore_oldschool, hiscore_oldschool_ironman, hiscore_oldschool_hardcore_mains
const MODE_RE = /^hiscore_oldschool(_[a-z_]+)?$/;

// Identify ourselves without any personal details.
const UA = 'PureQuestsFilter';

function corsHeaders(request, env) {
  const origin = request.headers.get('Origin') || '';
  const allowed = [...ALLOWED_ORIGINS, ...(env.EXTRA_ORIGINS ? env.EXTRA_ORIGINS.split(',') : [])];
  const headers = {
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, X-Admin-Key',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin',
  };
  if (allowed.includes(origin)) headers['Access-Control-Allow-Origin'] = origin;
  return headers;
}

function json(body, status, request, env, extra = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...corsHeaders(request, env),
      ...extra,
    },
  });
}

async function forward(url, init, cacheTtl, request, env) {
  let upstream;
  try {
    upstream = await fetch(url, {
      ...init,
      headers: { 'User-Agent': UA, Accept: 'application/json', ...(init.headers || {}) },
      cf: { cacheTtl, cacheEverything: cacheTtl > 0 && (init.method || 'GET') === 'GET' },
    });
  } catch (e) {
    return json({ error: 'upstream unreachable' }, 502, request, env);
  }
  const text = await upstream.text();
  return new Response(text, {
    status: upstream.status,
    headers: {
      'Content-Type': upstream.headers.get('Content-Type') || 'application/json; charset=utf-8',
      'Cache-Control': cacheTtl > 0 ? `public, max-age=${cacheTtl}` : 'no-store',
      ...corsHeaders(request, env),
    },
  });
}

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(request, env) });
    }

    const url = new URL(request.url);
    const parts = url.pathname.split('/').filter(Boolean).map(decodeURIComponent);

    if (parts[0] === 'health' && parts.length === 1) {
      return json({ ok: true }, 200, request, env);
    }

    if (parts[0] === 'wom' && parts[1]) {
      const name = parts[1];
      if (!NAME_RE.test(name)) return json({ error: 'bad name' }, 400, request, env);
      const enc = encodeURIComponent(name);

      if (parts.length === 2 && request.method === 'GET') {
        return forward(`${UPSTREAM.wom}/players/${enc}`, { method: 'GET' }, 60, request, env);
      }
      if (parts.length === 3 && parts[2] === 'update' && request.method === 'POST') {
        return forward(`${UPSTREAM.wom}/players/${enc}`, { method: 'POST' }, 0, request, env);
      }
    }

    if (parts[0] === 'hs' && parts.length === 3 && request.method === 'GET') {
      const [, mode, name] = parts;
      if (!MODE_RE.test(mode)) return json({ error: 'bad mode' }, 400, request, env);
      if (!NAME_RE.test(name)) return json({ error: 'bad name' }, 400, request, env);
      const src = `${UPSTREAM.jagex}/m=${mode}/index_lite.json?player=${encodeURIComponent(name)}&_=${Date.now()}`;
      return forward(src, { method: 'GET' }, 60, request, env);
    }

    if (parts[0] === 'wikisync' && (parts.length === 2 || parts.length === 3) && request.method === 'GET') {
      const name = parts[1];
      if (!NAME_RE.test(name)) return json({ error: 'bad name' }, 400, request, env);
      const enc = encodeURIComponent(name);
      const worldType = parts[2] ? encodeURIComponent(parts[2].toUpperCase()) : 'STANDARD';
      return forward(`${UPSTREAM.wikisync}/player/${enc}/${worldType}`, { method: 'GET' }, 60, request, env);
    }

    const comm = await community(request, env, parts, (body, status, extra) => json(body, status, request, env, extra));
    if (comm) return comm;

    return json({ error: 'not found' }, 404, request, env);
  },
};