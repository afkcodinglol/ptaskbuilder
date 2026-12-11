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

`:table` is Jagex's `m=` table name, such as `hiscore_oldschool` or `hiscore_oldschool_hardcore_mains` (`T.jagex` in `index.html`). Names are checked against OSRS name rules
before anything is sent upstream.

## Changing it

Edit `worker.js`, then run `npx wrangler deploy` again. To allow another browser origin (for example a
local dev server), set `EXTRA_ORIGINS` in `wrangler.toml`.

## Next step

Once deployed, give the planner the Worker URL (the frontend hook isn't wired yet). It replaces the
`api.wiseoldman.net` and `r.jina.ai` calls in `index.html`'s hiscores lookup.
