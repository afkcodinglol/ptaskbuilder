# ACQUIREs that don't work

Only what was tested or reported on the real bot goes here. Quest items that show red in the app
but aren't on this list haven't been tested yet.

| Item | What happens instead | Reported |
| --- | --- | --- |
| Holy symbol | No gather: Animal Magnetism shows it in red | 2026-12-31 |
| Law rune | No gather: quests that need it show it in red | 2026-12-30 |
| Unfinished potions, all of them: `Guam potion (unf)`, `Marrentill potion (unf)`, `Tarromin potion (unf)`, `Harralander potion (unf)`, `Ranarr potion (unf)` | No gather: quests that need one show it in red | 2026-12-30 |
| Bear fur (no fur method) | No gather: Getting Ahead shows it in red | 2026-12-29 |
| Cake | `SKILL:THIEVING:25` steals and banks them | 2026-12-28 |
| Arrow shaft | `SKILL:FLETCHING:10` cuts its own from banked logs | 2026-12-05 |

## Works, but only written the right way

| Rule | Example | Reported |
| --- | --- | --- |
| Materials have to be banked before the item made from them, or the bot stops | `ACQUIRE:Silver ore,1-3` before `ACQUIRE:Silver bar,1-2` | 2026-12-30 |
| A large amount with the same min and max doesn't run | `1-1545`, not `1545-1545` | 2026-12-04 |
