# ptaskbuilder proxy

A Cloudflare Worker that the planner calls instead of third-party relays. It forwards only to
Wise Old Man and Jagex's hiscores, with a 60-second edge cache, and answers CORS for the GitHub Pages site.

## Free hosting

Cloudflare Workers' free plan: no credit card, 100,000 requests a day, runs on Cloudflare's edge.

## Deploy (one time)

1. Create a free account at https://dash.cloudflare.com/sign-up.
2. Install Node.js (LTS) if you don't have it, then in a terminal:

```powershell
cd C:\Users\Devon\Downloads\Tasker\proxy
npx wrangler login
npx wrangler deploy
```

3. Wrangler prints a URL such as `https://ptaskbuilder-proxy.<your-subdomain>.workers.dev`.
   Check it: open `<that URL>/health` and you should see `{"ok":true}`.

## Routes

| Route | Forwards to |
| --- | --- |
| `GET /wom/:name` | Wise Old Man `players/:name` |
| `POST /wom/:name/update` | Wise Old Man refresh of `:name` |
| `GET /hs/:table/:name` | `secure.runescape.com/m=:table/index_lite.json?player=:name` |
| `GET /wikisync/:name[/:world]` | RuneLite Wiki sync profile at `sync.runescape.wiki/runelite/player/:name/:world` (default `STANDARD`) |
| `/community/...` | Community Profiles: shared task lists, stored in Workers KV (below) |

`:table` is Jagex's `m=` table name, such as `hiscore_oldschool` or `hiscore_oldschool_hardcore_mains` (`T.jagex` in `index.html`). Names are checked against OSRS name rules
before anything is sent upstream.

## Community Profiles

`community.js` stores the task lists people share in a Workers KV namespace (binding `COMMUNITY`).

| Route | What it does |
| --- | --- |
| `GET /community` | The approved lists |
| `GET /community/quota` | How many new lists this address can still send in the 24-hour window |
| `POST /community/submit` | A new list `{name, desc, author, mode, kind, gp, tasks}` (`kind`: `build` or `goldfarm`; `gp`: a goldfarm's optional GP per hour, 1,000 to 20,000,000, or 100,000,000 on Hardcore Worlds; goldfarms are `main` or `hcw`), live right away for an address's first 3 lists, waiting for review after that. Returns its id and a private edit key |
| `POST /community/status` | Your lists `{items:[{id, token}]}`: live, waiting, or not approved |
| `POST /community/:id/update` | A new version of your list (needs its edit key), waiting for review |
| `POST /community/:id/rate` | Your star rating of a live list `{stars}`: 1 to 5 in half stars, one per address (again changes it), not your own list. The list's entry in `GET /community` has `rSum` and `rN` |
| `GET /community/pending` | Admin: the lists waiting for review |
| `POST /community/:id/approve`, `/reject`, `/remove` | Admin |

Admin routes need the `X-Admin-Key` header to match the `ADMIN_KEY` secret.

Racism filter: a list whose name, author, description or tasks has a racial slur or hate slogan is refused (`hateful()` in `community.js`; leetspeak and spaced-out spellings are caught, and short words only match whole words). Refusals don't use quota.

Review: each address's first 3 new lists go live without review (counted forever, in `a:<ipHash>`); later new lists and every update wait for the admin.

Spam limits: 3 new lists per address every 24 hours (addresses are stored only as salted hashes); updates are
unlimited, but each list holds one waiting update at most (a newer one replaces it); Cloudflare's rate limiter
allows each address 60 reads and 6 writes a minute; at most 300 lists can wait for review at once.

Set it up once:

```powershell
npx wrangler kv namespace create COMMUNITY
```

Put the id it prints in `wrangler.toml` (`[[kv_namespaces]]`), then pick your admin key (you type it in the
planner to review lists) and deploy:

```powershell
npx wrangler secret put ADMIN_KEY
```

```powershell
npx wrangler deploy
```

To try it locally: `npx wrangler dev --var ADMIN_KEY:test --var EXTRA_ORIGINS:http://localhost:8765`.

## Changing it

Edit `worker.js`, then run `npx wrangler deploy` again. To allow another browser origin (for example a
local dev server), set `EXTRA_ORIGINS` in `wrangler.toml`.

## Next step

Once deployed, give the planner the Worker URL (the frontend hook isn't wired yet). It replaces the
`api.wiseoldman.net` and `r.jina.ai` calls in `index.html`'s hiscores lookup.
