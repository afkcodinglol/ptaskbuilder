# pTaskBuilder

A visual task-list planner for Old School RuneScape account builders that read a `TASK:ARGS` list format
(`QUEST:...`, `SKILL:...:LEVEL`, `MINIGAME:...`, `DIARY:...`, `ACQUIRE:...` and so on). Pick goals, and it
builds an ordered, requirement-checked task list you can export straight into the bot.

It is a single HTML file: no install, no server, nothing leaves your browser.

## Using it

Use it online at **https://afkcodinglol.github.io/ptaskbuilder/**, or run it offline:

1. Download `index.html` (from the latest release or this repository) and open it in any modern browser.
2. Pick an account type: Ironman, Hardcore ironman, Main, HC Worlds (a
   [Hardcore Worlds](https://oldschool.runescape.wiki/w/Hardcore_Worlds) main with one life) or Pure (a main
   account with no Defence).
3. To plan for an account you already have, type its levels into the top box of each skill in Stats (Enter or
   Tab moves to the next skill). That adds no tasks: the list is planned from those levels. The bottom number
   is the level at the end of the list; Reset goes back to a fresh account. Or look the account up: above Stats,
   pick its type (Normal, Ironman, Hardcore, Ultimate, HC Worlds), type the name and press Enter (clicking a type with a
   name typed searches too), like RuneLite's hiscores panel. Its hiscores levels fill in Stats and the account
   type switches to match (Normal is Main, Ultimate is planned as an Ironman). A 1 Defence pure is found as
   Normal and set to Pure by itself (0 Defence XP with combat trained); Pure is a main account here, so an
   ironman with 1 Defence stays an Ironman. The type is checked: an account that isn't an ironman isn't
   found as one. The
   official hiscores can't be read by a web page on another site, so the lookup goes through
   [Wise Old Man](https://wiseoldman.net), which reads the same hiscores (and starts tracking the account
   there). It updates from the hiscores each time; an account updated in the last minute uses that copy, and
   if the update fails, Wise Old Man's last copy is used and its age shown. Skills that aren't ranked on the
   hiscores are listed so you can set them by hand. **HC Worlds** looks up a
   [Hardcore Worlds](https://oldschool.runescape.wiki/w/Hardcore_Worlds) character (one life, but a main
   account that trades) and sets the HC Worlds account type. Those have their own hiscores table, which Wise Old Man doesn't
   read (it would give the name's normal-world stats), so this reads Jagex's table directly through
   [Jina Reader](https://jina.ai/reader) (r.jina.ai), which passes the page on to any site. A failed lookup
   links Jagex's page for the name.
   Under Stats, **Every skill to** has Base 50s, Base 60s, Base 70s and Max cape (99 in every skill, Sailing
   included). Max cape does everything the account can: every quest, diary and milestone not done yet (no
   partner quests with partner off, no imp-bead quests on ironmen, no deep Wilderness on hardcore) and every
   repeating task, as well as the 99s. Each plans every skill to that level from the end of the list, and shows how many skills the
   list already gets there. The skills train side by side rather than one after another, after the quests
   whose XP saves the most training toward all of them. Ironman Farming is left to the farm runs while
   everything else trains, and Herblore goes last so the runs bank herbs first. The repeating tasks
   (birdhouses, Kingdom, Hespori, Tears of Guthix and so on) are started first only when that makes the
   whole plan faster: their unlocks cost time that only a long plan earns back (in testing, Max cape yes,
   Base 70s no). Pures leave Defence at 1 and can't plan a Max cape. With Autofill off, each button adds one
   training task per skill. Slayer comes before combat training in these plans, since it trains combat too
   (see Slayer trains combat below).
   **Total Level Goal**, under those, opens a window that makes a random list for a total level you type.
   Randomize makes another one, and the list, its end stats and its time are shown before anything is added.
   Copy List and Export List take the list as text without adding it to yours.
   Added to a list that already has tasks, the two keep one gather per item between them: an ironman's gathers and coin
   tasks are made again over the whole list (`tlJoin`), so more rope is more of your first rope gather. The levels the
   doubled gathers' XP gave are trained at the end instead, so your list still ends on the total the window showed.
   Account Type (Ironman, Hardcore, Main, HC Worlds, Pure) and Acquire Items (the ACQUIRE tasks of ironmen and HC Worlds, with
   the coins and food for them) start on what your planner is set to; changing them there plans that list only
   and leaves the planner's own settings alone. A picked type holds until you change the planner's. Adding a list made for another type
   to an empty planner switches the planner to that type (Undo goes back); with tasks in it, the planner stays
   as it is and the window says so. Main and Pure buy their items, so Acquire Items is
   off for them. A list for HC Worlds added to an empty planner also sets its Gather Quest Items to match.
   Under it, Quest Points and each combat stat (Attack, Strength, Defence, Ranged, Magic, Prayer) are optional
   goals. Quests are picked until the quest points are reached, and never go more than 5 past them unless your
   included tasks need more (with Questing off they are only a limit). Each stat with a goal is trained to it,
   and the rest of the training, Slayer too, and lamps don't take it past; stats left empty are free. Quests that
   would take a stat past its goal are left out unless you included them (an ironman's dragon bones need Dragon
   Slayer I, so about 35 Defence). A pure's Defence box is off. The total level comes first: a warning says when a goal is missed or passed, and by how
   much, and the end stats show that stat in red.
   An ironman's gathers, coin tasks and food are counted while the list is picked, and made again whenever it is
   trimmed to the goal, so none is left for a task that went. Any Cooking on an ironman is all of 1 to 35 on
   bought fish, with the Sailing that pays for them (about 90 levels on a new account, food included), so
   small goals leave Cooking out unless you included it. The first quest fight counts the Sailing that pays for
   its staff of air and mind runes the same way.
   The list there works like the main one: drag cards, type a position, click to edit, right-click to insert,
   change lamps, delete, Fix here, and Undo (its own steps). Training Style picks what the list is made for:
   All-Rounder levels up as many different skills as it can, Fast Track (the default) reaches the goal in the
   least time. Its switches are its own and leave Planner Settings alone. With both on,
   skills that are slow from where your list ends (Slayer always; usually Agility and Thieving, and Prayer and
   early Magic on an ironman) are only trained for a quest that needs them, an ironman's coins, or a goal the
   other skills can't reach, which a warning says; the window names them. Fast Track on an
   ironman treats Ranged, Farming, Smithing and Crafting the same way, whatever the switches say. With Skilling off it only uses quests; when those can't reach the
   goal, the least training that opens more quests goes in, and a warning says so. With Questing off, quests
   go in only when training can't get there without them, or when an ironman needs one for coins, also with a
   warning. Included Tasks is what every list has to have: Add Tasks opens the library's quests, skills,
   diaries, milestones, repeating tasks and minigames, a click includes one (another click or its X takes it
   out), and the list is planned around them with everything they need. They stay in when you randomize, also
   with Questing or Skilling off; a warning says when they alone go past the goal or one can't be done. Add
   puts the tasks after the ones already in your list, which stay as they are.
4. Click goals in the library (Quests, Skills, Diaries, Milestones, Repeating, Minigames). A skill opens a
   window of cards: the goal level, and one method (Default, where the bot picks by level, or one of the bot's
   subtasks, such as blackjacking or the Mess hall). Hovering a skill shows its methods, XP rates and the one in use now. Hunter also offers Hunter Rumours and a hunter farm on any
   of twelve creatures, which trains on that creature alone to the goal (`HUNTER_FARM:RED_CHINCHOMPA:85`), after
   its quests (Eagles' Peak for box traps). Acquire Item (in Other) opens a window of item rows: the item (every item the
   bot can gather is suggested, with its sprite, how the bot gets it and the levels or quests it needs), and
   Min and Max: the task starts when you have fewer than Min and gathers until Max. Add more rows for items
   from the same source; they join with `&` into one task. Two cards above the rows open sprite pickers with a search box:
   Quest Items (every item the supported quests need that the bot can gather, added as 1 to its total for
   every quest, a tool once) and Skilling Materials (logs, ores, bars, bows, herbs and potions, fish, runes,
   seeds and supplies, by group with their levels). Clicking a sprite adds or removes its row. The Skills tab adds training
   (planned with your settings: Autofill, questing and the rest).
5. Run **Optimize**, then **Export** and paste the list into your account builder.

Your list and settings are saved in the browser's local storage.

The layout follows the window size. Wide windows show Library, Task plan and Stats side by side. In a
narrower window (a half-screen window, a laptop) the page scrolls instead. Library and Task plan each get
about a screen of height, and Stats goes full width underneath. Very narrow windows stack all three panels.

The whole page is styled like the game's interface: stone windows and panels, stone buttons, dark input
slots with yellow text, orange and yellow Verdana. Buttons sink slightly when pressed. The page makes no sounds.

## Features

- **Goal planning**: clicking a goal (for example Recipe for Disaster) adds every prerequisite quest and skill
  level in a working order, following the OSRS Wiki optimal quest guide (ironman or main order).
- **Requirement checking**: every task is simulated in order; unmet requirements are flagged with a "Fix here"
  button and the task number where each requirement is reached.
- **Quest XP first**: quests that give XP in the skills you are short on are done instead of training, valued
  across every skill they help with (Waterfall Quest for Attack and Strength before Demon Slayer, for example).
  XP lamps from quests and achievement diaries are assigned to a skill automatically; click the lamp on a card
  to pick the skill yourself (Optimize keeps your pick and re-applies the rules to the rest). Every quest and
  diary card shows the XP it gives and the levels it takes you from and to.
- **Recommended Prayer is required on hardcore accounts**: a quest that recommends 43 Prayer (Protect from
  Melee) waits until a hardcore account has it (other accounts follow the quest's own requirements); Prayer lamps and quest Prayer XP get there first (on ironmen, quests in the plan that give
  Prayer XP or lamps, such as One Small Favour after Holy Grail, are pulled forward before any Prayer training),
  so very little Prayer is trained.
- **Hunter Rumours**: every account trains Hunter with Hunter Rumours (`MINIGAME:RUMOURS:<level>`) from 46
  (the Hunter Guild's requirement) for its good ban rate: it is always the pick there, never swapped for
  Falconry for variety.
- **Skill subtasks**: adding a skill from the library's Skills tab offers its subtasks (the backend's suffix
  after the level), or Default (the bot picks the method by level): Sailing `:CHARTING`, `:CARGO`, `:TRIALS`,
  `:TEMPOR`, `:JUBBLY`, `:GWENITH`; Cooking `:MESS`, `:COOK`, `:BANK`; Prayer `:SHARDS`; Thieving `:BJ`, `:VARLAMORE`;
  Slayer `:BOOST`; Strength `:NO_HP`. The training then uses that method only (below its level, the default
  gets there first), with its quests planned first (The Feud for blackjacking). A subtask task without its
  quest or level shows as unmet.
- **Library hover card**: hovering a quest or diary shows how many requirements are missing, then each
  missing level with your level next to the one needed (recommended levels apart), the quests needed
  (missing first, in red; done in green) and the levels already met as small chips. The library rows have
  no browser tooltips of their own, so nothing covers the card. Scrolling with the mouse still changes the card to
  whatever is under the mouse, and closes it once nothing is.
  Presets and profiles (For pures, the Wilderness diaries, goldfarm profiles) get the same card: every
  level the plan has to reach (their own and what their quests and unfinished prerequisites need), the
  quests and milestones they add (Mithril gloves shows its RFD pick), how many prerequisite quests come
  with them, their repeating tasks, and on a pure, anything that would give Defence XP.
  The cards are OSRS stone windows that pop open at the cursor (a gold sheen across the title, rows sliding
  in); every other hover hint in the app is the game's pale yellow tooltip. With reduced motion turned on
  (Windows "Show animations" off) they just fade in.
- **Pures and recommended Defence**: only a required Defence level keeps a quest off a pure. A recommended
  one is skipped, so Song of the Elves (60 Defence recommended for the Fragment of Seren) is planned at 1
  Defence.
- **Methods card**: hovering a skill (the library's Skills tab, or the skill grid under Stats) shows its
  training methods for the account type: level range, method and XP per hour (Now marks the one the plan
  uses at the current level; gp, Option for minigame-style alternatives; what a locked method needs), then
  its subtasks with their suffix. Every method and subtask shows on every account type: one only the other
  type uses is tagged Main or Ironman, and the subtask picker lists them all either way.
- **Difficulty order**: the library's Order dropdown has Difficulty, easiest first, with a heading for each
  (Novice, Intermediate, Experienced, Master, Grandmaster, then Miniquests).
- **Task plan controls**: the list's own controls sit in two rows under the Task plan title: Max Task Time,
  Settings, Background and Lamp priority, with Shuffle and Optimize at the end; then Undo, Redo and Clear,
  with Import, Export and Shopping list at the end. The toolbar above keeps the account type; Autofill Skilling/Questing is the first
  row of Planner settings.
- **Background**: the Background button (in the Task plan header, beside Settings) opens a window of OSRS login
  screen backgrounds as cards (from the OSRS Wiki's login screen gallery, None first). The chosen one sits behind
  the page, and the panels turn to light frosted glass so the art still shows. Animated (on by default, a
  switch in the window) pans the picture side to side and back (25 seconds each way, about a pixel a frame so it glides). While it pans, the panels drop the frosted-glass blur and turn a little darker: redrawing the blur every frame made the pan stutter. The choice is saved.
- **Community Profiles** (the long button under the Library tabs): task lists other players shared, as OSRS
  cards in two sections, Account Profiles and Goldfarm Profiles (a submitted list picks its Profile Type;
  a goldfarm can add its GP per hour, 1k to 20M or 100M on Hardcore Worlds, shown as an OSRS coin stack).
  The front sums up the account a list ends with (combat stats, combat level, total level, quest points,
  achievement diaries, task count and time), worked out from a fresh account of its type. Click a card to flip
  it: the back has the task list and a Copy button. Rate a list with the stars on its front: 1 to 5
  stars in half stars, one rating per person (rating again changes it), not your own list. Submit a list sends one with a name, an optional
  description and an author name (or Anonymous). Each address's first 3 lists go live right away; after that, new lists show once they're approved. Names, author names, descriptions and tasks with racial slurs or hate slogans are refused (leetspeak and spaced-out spellings too). Each address can send 3 new lists
  every 24 hours. Updates to your own lists are unlimited (the edit key is shown once, right after sending: copy
  it and keep it, and Restore A List pastes it into another browser or computer) and go through
  review too. The admin signs in with the Admin link at the bottom of the window to approve, reject or remove
  lists. The lists are stored on the proxy Worker (see `proxy/README.md`).
- **Planner settings icons**: each switch has an OSRS sprite (skill icons for Alternate training, a quest
  point > Strength for Quest XP before training, Burst of Strength for the combat route, the Farming icon,
  a grimy ranarr for farm runs, white berries for gathering, the Slayer icon, a phoenix crossbow for partner
  quests).
- **Lamp priority**: the Lamp priority button opens a window styled like an OSRS interface, with two tabs:
  Skill order (the two lists below) and Quest lamps (every quest and diary that gives lamps, as cards). Skills
  are added, and a quest's lamps sent to one skill, from a picker laid out like the game's Skills tab that shows
  only the skills that lamp allows. The early lamps are set on purpose by default: Client of Kourend on Magic
  (1 to 9 Magic for Witch's House), X Marks the Spot and Ernest the Chicken on Hunter (with the Natural
  History Quiz, the 12 Hunter for The Ascent of Arceuus), and The Tourist Trap on Agility (good players pick
  it: 1 to 26 Agility). Their cards say why, and changing one shows a warning card first (Keep it, or use
  the new skill anyway). In a quest's picker, clicking the chosen skill again sends the quest back to the
  skill order. Rows are reordered by dragging them (the list moves live) or with the arrows; once every
  combat skill is in the Combat lamps list its Add skill button goes away. The "until" boxes have no spinner arrows: type
  a level or scroll the mouse wheel over one. A newly added skill starts at until 1 (no lamps until it is
  raised); 99 means no limit. It sets which skills XP lamps are redeemed on, in
  order, each with an optional "until" level (empty at first: you pick your own; no combat skills, never
  Slayer). Until at least one skill is in it the button glows green and no task can be added (library,
  goals, Insert and Import open the window instead); a saved list still on the old default (Prayer until 43,
  Herblore, Sailing) is emptied once so it gets set up too. Beside it is a Combat lamp priority beside it for lamps limited to combat skills (default: Prayer until 43,
  Ranged, Magic, Strength, Attack, Defence, Hitpoints; pures skip Defence), and a Quest lamps list where any quest or diary that gives lamps can be set to one skill (lamps limited
  to a few skills, like The Tourist Trap's, show just those; defaults: Tourist Trap on Agility, Client of Kourend
  on Magic, Shadow of the Storm on Ranged). The order applies to every lamp on every account (mains too); saving
  updates your list right away: each lamp moves to the skill the new priority gives it, training a lamp no
  longer covers is added and training a lamp now covers is dropped (Undo puts the old list back). Lamps you
  picked with a card's lamp button are never changed.
- **Ironman combat route**: instead of training early combat on crabs, fresh ironmen do X Marks the Spot,
  Client of Kourend, Witch's House, Waterfall Quest, Tree Gnome Village and Fight Arena in that order
  (9 Magic, 30 Strength, 40 Attack) whenever the plan needs combat stats, and otherwise when it is no slower.
- **Adamant scimitar before combat training**: with Gather Quest Items on, an ironman acquires an adamant
  scimitar (`ACQUIRE:Adamant scimitar,1-1`, 2,560 coins at Fortis Blacksmith in Varlamore) right before its
  first Attack, Strength or Defence training at crabs. Children of the Sun unlocks the shop, so it is planned
  first. Only once the scimitar can be wielded (30 Attack, which the combat route reaches). Spreading the
  training and Shuffle never move melee training ahead of that quest. Mains buy their weapons, so nothing
  changes there.
- **Goal levels after questing**: quests are the XP boost toward a goal level, never the other way round. A
  goal-level training task ("Goal: ..." or "Your goal: ...") goes after every quest in the list that gives XP (or
  a lamp) in its skill, so the training only tops up what the quests leave (and goes if the quests get there on
  their own), unless a later task needs the level sooner. Spreading the training never moves training ahead of
  a quest that gives XP in its skill, and Shuffle never adds such a case.
- **Slayer trains combat**: a Slayer task gives combat XP as well, like the backend's Slayer task does: about
  4 XP per Slayer XP in the style used (2 for Magic) and 1.33 Hitpoints XP (Slayer XP is the monsters'
  Hitpoints, so one Slayer XP is about one damage). Planner settings has the plugin's Slayer skiller settings
  to match: the main style (the one your style priorities favour) and each skill limit, the level Slayer
  never trains past (-1 never trains it; defaults 99, Defence 1 like the plugin). Melee XP goes to the lowest
  of Attack, Strength and Defence under its limit; once the main style's skills are at their limits the
  other styles get it. Pures never get Defence. When a plan has Slayer and combat goals, Slayer goes first and
  combat training only covers what's left: Max cape from a finished ironman quest list drops from about
  6,400h to about 5,600h with the defaults (Attack and Strength need no training at all). Each Slayer task card
  has a reminder with the limits and style the plan assumes, so the plugin can be set to match; clicking it
  opens Planner settings.
- **Planning overlay**: while a plan or Optimize is being worked out, the task plan shows an animated OSRS-style
  panel ("Planning Animal Magnetism"): skill icons circling a quest icon, XP drops floating up, an inventory
  filling with quest items and the red "Loading - please wait." bar.
- **Early levels from quests**: Fishing below 24 starts with Sea Slug; Slayer below 20 comes from Natural History
  Quiz, A Porcine of Interest and RFD: Freeing the Mountain Dwarf; Thieving below 50 from Hazeel Cult, Biohazard,
  The Queen of Thieves and Tribal Totem; Herblore below 30 from Druidic Ritual, Jungle Potion, Recruitment Drive,
  The Dig Site and A Shell of a Friend; Smithing below 40 from The Knight's Sword, Sleeping
  Giants, Elemental Workshop I and Prince Ali Rescue (smithing is costly on an ironman); Ranged below 30 from Shadow of the Storm's 10,000 XP lamp (after
  the melee stats its boss fight needs: 40 Attack and 30 Strength on ironmen). Each of these quests goes in only
  when it costs no more than 1.25 times the training its XP replaces, counting the quests before it and every
  level they need by the XP table: Sea Slug's 30 Firemaking (13,000 XP) is never planned to skip 10 Fishing
  (1,154 XP), nor RFD: Freeing the Mountain Dwarf's three quests for 1,000 Slayer XP. A skill that can't be trained
  at all yet always takes its route quest (Recruitment Drive's Herblore for The Dig Site's 10 before an ironman
  has herbs). On ironmen, once Prayer is 43, Herblore is brought to 30 before the first
  30+ lamp so those lamps go on Herblore.
- **Farming quest route** (a setting, on by default for ironmen, any account can turn it on): Farming below
  34 comes from quests instead of bagged plants:
  Fairytale I, RFD: Another Cook's Quest and Freeing the Goblin Generals, The Garden of Death and Garden of
  Tranquillity (Farming 33 from level 1), with their prerequisite quests.
- **Farm runs**: repeating tasks (herb, tree and birdhouse runs) earn XP in the background between the other
  tasks, and the plan counts it. With the Farm runs setting on (default for ironmen, any account can turn it on),
  the runs start as soon as the account can do them: ironmen switch on compost, herb and tree runs once they
  have Bone Voyage and 22 Farming, after Wintertodt for seeds (bagged plants are never used on ironmen);
  mains start herb and tree runs at 15 Farming. When a quest needs more
  Farming than the runs have earned, the list does more Wintertodt while they catch up. Birdhouse runs on an
  ironman get their seeds gathered first. With it off, mains do bagged plants to 36 Farming, then herb and tree runs up to
  the level the plan needs (bought saplings: fruit trees and hardwood trees too, so they earn faster); any wait
  left over is filled with useful gathering training, never Wintertodt.
- **Training in chunks**: skill training is split at tool, gear and method milestones and sized to the Max Task Time
  time (set in minutes, 15 to 320). Max Task Time is a preference, not a hard limit: a chunk ends at the level closest to it (at most a fifth
  over) instead of leaving a short piece, and same-skill chunks left back to back become one (also at most a
  fifth over). That join runs once more at the very end of every plan, Autofill fill and Optimize, after the
  ironman gathers are made (an ironman's Cooking from 35 only becomes Mess hall tasks then: Cooking 57 to 70
  came out one level a task). A training task of under 5 minutes is left out at the end when a later task
  of its skill covers it and nothing becomes unmet (one a quest needs right there stays, like Cooking 41 for
  RFD: Skrach Uglogwee). A single level that takes longer than Max Task Time (high Thieving, Wintertodt) stays one task. Max Task Time holds for a run
  of one skill too: training tasks of the same skill back to back (coin Thieving included) count as one
  stretch, and where it would pass the Max Task Time the nearest later task that can safely go there (another
  skill's training first, then quests) moves in between, as long as nothing becomes unmet and the list
  stays about as fast. Changing Max Task Time updates the list at once: every training task longer than the
  new Max Task Time is split into pieces that fit, the other skills are woven between them (with Alternate
  training skills on), runs are broken up, and gathers are made again; Undo puts the old list back. The same skill is never trained twice in a row when something else can go between. Training rotates
  through at least three skills in a mixed order (never A B A B while a third skill can come forward).
- **Balanced lists**: quests are spread over the whole list instead of all done as soon as they can be. The
  share of quests placed is kept level with the share of training time placed, so long grinds start early and
  mix with quests all the way through, and the rotation leans toward the skills the next quest needs (no long
  stretch of two or three skills at the end). Training only comes forward where it trains at about the same
  rate; on an ironman the balance starts once the farm runs are going, and Herblore keeps its place (herbs
  come from the herb runs). This can cost a little time (up to about 6%); Optimize makes the list quicker.
- **Sailing early**: Sailing helps a new account (boat travel, coins from cargo tasks), so when a list has
  Sailing training, Pandemonium and that training go as early as they can, even before the farm runs start
  (a quest or two other skills between Sailing tasks, never ahead of a starter or of a quest that gives the
  Sailing XP first). If that leaves a task short or makes the list much slower (an ironman's herbs for
  Herblore come from the runs), Sailing goes right after the runs start instead, then back to the normal order.
- **Autofill off (single tasks)**: requirements are taken as met (you know your account): no missing
  requirements, blocked cards, Fix here buttons, unmet count or pop ups about them, and the library shows Add
  instead of missing counts. Each quest card shows what it gives: quest points (Quest point sprite, with the
  running total down the list) and XP per skill (skill sprite, with the level it takes the account from and
  to). Levels are tallied from the levels set in Stats (a fresh account if none are set), so Stats shows the
  ending levels; the top bar shows the total quest XP instead of unmet. All supported quests still works:
  every quest not already done goes in as single tasks, in the guide's order, with each quest's
  prerequisites ahead of it, and every repeating task right after what it needs (no training is added). With Autofill on, quest cards show their quest points
  the same way.
- **Pop ups don't stack**: a warning flashes its border red once. The same message again (clicking the same
  thing over and over) doesn't add a second card: the one showing flashes red again and stays up longer.
- **No duplicate tasks**: a task already in the list isn't added again (adding it says so), and the same quest,
  diary or milestone counts once whatever skill its lamps go on, and so does a repeating task (herb runs,
  compost runs) whatever level it runs to. Skill training is a duplicate only at the same level (Firemaking 27
  then 30 is two tasks). Importing a list removes duplicates and keeps the earliest copy of each (appending
  leaves out tasks the list already has), and so do Optimize and turning Autofill on. ACQUIRE tasks are exempt:
  the same gather can come before several quests. Import's Append joins them instead (`joinGathers` in js/items.js):
  a pasted gather of an item you already gather goes into the first one, sized for what the tasks after it use, so
  the quests don't come up short and nothing is gathered for a quest that was left out. If the bigger first gather
  would cost an ironman coins it doesn't have yet, a Sailing port task comes in ahead of it; when Sailing can't be
  done by then, that item keeps its second gather. Mind runes and raw food a bank cook would use up keep theirs too.
  The rest of what you paste stays as it is, except a level the doubled gathers' XP gave, which is trained again, and
  a gather that would come right after a Sailing. Replace List loads the text exactly as pasted. Optimize and Autofill never fill in the training they add
  themselves, and keep training only when the task it was for ends up short of fewer levels and none of its
  own tasks is short of a quest. On ironmen the gathers can move tasks (a quest goes after the Giants' Foundry
  that would melt its gear, taking the quests that need it along: Bone Voyage goes with its Dig Site), so the
  fill and gathers run again until no level is missing (three rounds at most); a move that leaves any task
  short of more than before is not made.
- **Undo and Redo**: every change to the list is a step (adding, deleting, moving, shuffling, optimizing,
  clearing, importing, switching account type, saving the lamp priority). Undo (Ctrl+Z) and Redo (Ctrl+Y or
  Ctrl+Shift+Z) walk the steps both ways; undoing an account switch also brings back the old account type
  and its ironman settings. A new change after an undo starts over from there. The steps are kept in the
  browser between visits (up to 500; each task is stored once, and the oldest steps make way if the browser
  runs out of room, never the list itself). The buttons dim when there is nothing to step to, and their
  tooltips say how many steps there are.
- **Quests woven into training**: any quest whose requirements are met can come forward between training
  tasks, spread through the training rather than bunched up, and a quest goes between whenever the rotation
  would otherwise fall back to two skills. Quests that give no XP the rest of the plan needs are held back to
  break up the training later on.
- **RFD: Freeing Sir Amik Varze**: 60 Ranged is required: the bot kills the black dragon in the Evil
  Chicken's lair (for its token) with Ranged, so the plan trains Ranged to 60 first.
- **Song of the Elves**: the Fragment of Seren setup is required: Magic 80, Prayer 43, Defence 60 and Desert
  Treasure I for Ancient Magicks (with the 60 Ranged from Mourning's End Part I). The wiki's combat 95 is left out:
  no melee stats are needed.
- **Ironman settings follow the account**: switching to Ironman, Hardcore or HC Worlds turns the ironman settings on
  (combat quest route, farming quest route, farm runs, gather quest items); switching
  to Main or turning Pure on turns them off. In between, each can be turned off in Planner settings. A neon
  green light sweeps across the Settings button whenever the account type changes.
- **Ironman support**: gp-free methods (Arceuus Library, mess hall, Wintertodt), Motherlode Mine from 30 Mining
  (the coal, gold and mithril ore it banks counts toward later gathering, and Smithing smelts the banked gold
  ore into gold bars at the Blast Furnace as far as it goes), coin quests for steel tools, and
  `ACQUIRE` tasks that gather quest items and training supplies right before they are needed. Gathers are sized
  in whole inventories so the bank never drops below the trigger amount, and the skills needed to gather an item
  are trained first. One gather per item, always: a later need for an item an earlier gather already gets is
  added to that earlier gather's amount, never a second ACQUIRE task for the same item (training in between
  uses only what its levels need, so the extra stays banked; a tool is gathered once). The one exception is
  raw food after a bank cook, which would cook it. An item that is one of several in a gather (seeds for the
  birdhouse runs) counts as gathered there too. Adding goals to a list makes its gathers again over the whole
  list; a gather's own XP can be what meets a requirement (molten glass made at the furnace took Crafting to The
  Golem's 20), so when the new gathers leave a task short on a level, that level is planned again just above it
  (as Fix here does), and if that can't be done the list keeps the gathers it had. No quest, diary or milestone
  appears twice either. Training
  that nothing needs any more by the time it comes (Hunter levels the birdhouse runs already passed, Woodcutting
  covered by logs chopped for Vale Totems) is left out, except each skill's last task (the goal), the first
  task of each minigame and every cook of banked food. A plan put in the middle of a list gets the whole
  list's gathers and coin tasks made again, so it never brings its own second copies.
  Ironman Crafting is a molten glass gather followed by `SKILL:CRAFTING`, which blows the banked glass (the
  backend crafts from what an ironman owns): the best glass item for each level, beer glass to light orb. Items the bot's ACQUIRE can't get (cooked trout and salmon, whose raw fish isn't in its fish
  shop; leather, which it doesn't tan; bow strings, as it picks flax but can't spin it; cakes, which it steals while training Thieving; law runes, holy symbols and unfinished potions) get no gather (the quest gets them itself), and an ACQUIRE for one is flagged.
- **Quests never come up short**: once a list is made, what's banked is counted again from the first task to the
  last (`keepStocked` in js/items.js), as training and later needs change what each gather was sized for. A quest that
  would run short gets more from the last gather of that item above it, never a second gather. A need that comes after a
  gather of several items (Dragon Slayer I's runes, a Foundry's bars) goes in that one, and its minimum always sits
  just above the bank, so it starts. Logs, bars, molten glass and dragon bones that training uses up are counted too, so
  the bank never drops below a gather's minimum and sets it off again. A quest whose item could only be gathered after
  other gathers' XP has its gathers made again at the level it really has. Firemaking burns the best banked logs each
  level allows (oak from 15). Left as they are: feathers that fly fishing uses up, as the bot refills them itself.
- **Materials before what they're made into**: the bot stops on `ACQUIRE:Silver bar` with no silver ore banked, so on
  ironmen everything the bot makes comes after a gather of what it's made from (`MADE_FROM` in js/items.js): ores
  before bars, a mould, sapphire and gold bar before a sapphire amulet, vials, herbs and eyes of newt before potions, raw fish
  before cooked, logs before unstrung bows. `ACQUIRE:Silver ore,1-3`, then `ACQUIRE:Silver bar,1-2`. It is still
  one gather per item: ore for several bars is one trip, before the first of them. About half the iron smelts
  fail and some fish burn, so those get about twice as many and a few spare. Motherlode Mine's coal, gold and
  mithril ore counts, but only with half as much again banked, as what it gives is random. The shopping list
  has the materials too, ahead of what they make. This is checked again after everything that moves tasks
  (`materialsFirst`), and so is the Mining or Woodcutting level each quest's own items need (`questLevels`).
- **Quest past Canifis rooftop** (part of Quest XP before training in Planner settings, on by default): Canifis rooftop (40 to 50 Agility) is a
  closely watched course and the plugin's Agility task picks the course itself, so 40 to 50 comes from
  quests instead: before any training there, every quest that gives Agility XP (or The Tourist Trap's lamp
  on Agility) and needs no more Agility than the account has is done, with the levels and earlier quests it
  needs (up to 12 hours each, cheapest per Agility XP first): Cold War, Troll Romance, The Fremennik Trials,
  Icthlarin's Little Helper, Darkness of Hallowvale and the like. Only what quests can't reach (usually the
  last level) is trained there. Off, a quest is done only when it costs at most 4 times the training it saves.
  Any Agility task that trains at Canifis rooftop shows a ban-rate warning.
- **Never Sailing straight into a gather**: the bot ends a Sailing task with a full inventory and an ACQUIRE
  task doesn't bank first, so it could run out of room (food it just bought) and crash. A quest or
  skill task starts with an inventory clean-up, so one always goes between them: the Sailing, with the coin
  tasks that lead up to it, moves up to just before the quest or skill task ahead of it (kept when the list
  stays valid and about as quick; never ahead of the Thieving that steals its cakes). If nothing ahead of it can
  go there, a later quest that needs no items, coins or food, or a later Agility, Hunter, Thieving or Fishing task,
  comes up instead. Checked again after every step that drops or moves tasks: a new plan, Optimize, a new Max Task
  Time, a Lamp Priority change, Fix here and adding a Total Level Goal list. The Shuffle button never makes a new one.
- **Never a gather below its level**: joining small log or ore gathers into an earlier one can put their XP ahead of a
  training task that stops at its own level anyway, so a later gather ended up short (Optimize had maple logs at 44
  Woodcutting). The missing Woodcutting or Mining level is now trained right before that gather, with your own task
  for that level if the list has one later (it moves up, never a second one).
- **Ironman coins**: a new account (no Stats entered) has 25 coins in its bank; one with entered or
  looked-up Stats starts from 0 coins (the hiscores have levels, not the bank: those used to count as a
  million coins, so the first swordfish were bought with coins the account didn't have). The bot only knows
  the bank once it has opened it, and an `ACQUIRE` first stops it (no coins on it), so a new account's list
  opens with **Thieving to 5** (`SKILL:THIEVING:5`, pickpocketing men: a skill task, which banks before it starts,
  and needs no items, coins or food, since the bot waits for its Hitpoints to come back; quests, even Rune Mysteries, need food), which opens the bank, then
  the spade (5 coins at a general store), **X Marks the Spot** (200 coins, no food), and Pandemonium (30
  coins). Hazeel Cult, Murder Mystery and Clock Tower all need food, which the account can't
  buy yet; the last three now count as quests the bot takes food for. A later pass (no `ACQUIRE` right after
  Sailing) never moves the opener or X Marks the Spot, and a rebuild never adds the opener twice. An account with entered Stats has no coins for the spade and opens
  with Pandemonium, its first task short of coins saying by how much. In Pandemonium its hammer and saw are picked up from crates at the Port Sarim shipyard during the quest
  (OSRS Wiki), so they're no longer bought for it, and later quests that need a hammer or saw use those.
  Sailing port tasks then pay for the first purchases (general store tools now have prices), with a quest
  in between (the inventory clean-up after Sailing). Coins are tracked through the list (quest costs, approximate shop prices, steel tools
  (the steel axe only after Ardougne Easy, the one way the bot's gather for it works; before that the bot keeps its axe; a logs or ore gather below 6 Woodcutting or Mining trains to 6 first, since the bot's gather fails below that),
  and coin rewards). The coins come from Pandemonium and Sailing port tasks only (no coin quests: Sheep Herder got bot
  accounts banned and Ernest the Chicken needs food itself). **Food is cakes the bot steals while it trains Thieving**:
  its `ACQUIRE` can't get cakes, but `SKILL:THIEVING` trains at the cake stall from 5 to 25 and banks them (fruit stalls
  after that, with Client of Kourend done). So a list has one `SKILL:THIEVING:25` right before the first task that eats
  (a quest that fights, combat training at crabs, or Sailing), about 300 cakes and no coins (16 XP a steal, a cake 65%
  of the time, OSRS Wiki), and nothing is gathered for food after it, or at all once Thieving is 25. A new ironman list
  opens Thieving 5, the spade, X Marks the Spot, Pandemonium, Thieving 25, then Sailing. A quest that fights eats about
  5, combat training at crabs (`SKILL:ATTACK`, `STRENGTH`, `DEFENCE`, `RANGED`) about 70 an hour and Sailing about 10 an
  hour (a guess): a list that eats more than the cakes says on that task how much and where they run out (60 Attack,
  Strength and Defence eat about 1,600). Reordering never moves something that eats ahead of it, Max Task splits it,
  and with Gather Quest Items off it goes, unless a later task needs the Thieving level. Lists saved with the old
  `ACQUIRE:Cake` gather load with the Thieving task in its place. Sailing counts too: the backend's cargo tasks (Sailing
  17 to 34) pay port coin bags, about 1 coin per Sailing XP (about 18,000 coins from 17 to 34; a bot account makes 15,000
  to 20,000 from Sailing 1 to 34); stealing valuables pays about 0.85 coins per Thieving XP (a bot account made
  about 31,000 from Thieving 50 to 53); sea charting
  and Barracuda Trials pay none. Coin quests go first, then Sailing cargo tasks for the shortfall while stealing
  valuables isn't unlocked yet (Pandemonium first if Sailing isn't unlocked; below 17 the task charts the sea up to
  17 first, about 11 minutes), just enough before each quest that needs the coins. **Port tasks go on past 34**: a
  plain Sailing task switches to Barracuda Trials there, so coin tasks past it are `SKILL:SAILING:<level>:CARGO` (the
  same pay per XP is assumed, an estimate). That is quicker than training Thieving to 50 before the first coin, so
  Thieving is trained for coins only when the plan needs so many that it saves at least an hour, training included
  (about 145,000 coins past Sailing 34; Base 50s and up). Then money comes before anything else: stealing valuables in Varlamore is unlocked right after the starter
  (Children of the Sun, 50 Thieving in short chunks), then one batch of it covers the coins for
  the quests ahead. Where a gather that also covers later tasks would cost more than the account has, the coins are
  made before it; if they still run out somewhere, that task gets a note with how many coins are short. When the plan needs a lot of coins (or reaches 50 Agility anyway), Agility goes to 50
  in short chunks right after the unlock and the rogue outfit comes next: its double house keys make
  stealing valuables about 15% faster, so the coin chunks wait for it (coins needed right away first).
  With Quest XP before training on (it covers Canifis rooftop), those chunks stop at 40 and the outfit waits for quests to reach 50. Stealing valuables also drops blessed bone statuettes (12/6,250 per valuable, 125
  shards each: Thieving 50 to 60 banks about 920 shards, 4,600 Prayer XP). Ironman Prayer from 30 is now a
  `SKILL:PRAYER:<level>:SHARDS` task on dragon bones, safespotted from blue dragons in Taverley Dungeon (`ACQUIRE:Dragon bones`, about 40 an
  hour, a guess) and made into shards by the Prayer task (50 shards, 250 XP a bone). That needs Dragon Slayer
  I (5 Magic for water spells; the bot uses Prayer if the account has it, but doesn't need it; ironmen also need
  5 Thieving to steal cakes, and 7 Magic, 20 Crafting, 40 Mining and 40 Smithing to make rings of recoil),
  Children of the Sun and 5 Agility, which the planner always pulls in first. Shards already banked from stealing valuables earlier in the list (5 XP
  each) only lower the dragon bones gathered; stealing valuables is never added for shards (43 Prayer would
  take about 75 Thieving). Quest points for a quest (Dragon Slayer I's 32) come from the
  quests that give the most points per minute (Romeo & Juliet, Merlin's Crystal, Druidic Ritual...). Bought supplies
  count toward coins too: molten glass (sand and soda ash, 10 coins), sawmill planks for quests and
  Mahogany Homes (100 / 250 / 500 / 1,500), and big costs are earned ahead at a pace of 60 minutes
  of stealing per 90 minutes of other tasks.
- **Ironman Herblore**: herbs come from herb runs, so Herblore only trains as far as the herbs banked
  so far go, and it is trained late (after the runs have banked herbs). A plan that needs Herblore
  past what quests give sets the herb runs up early; quests that need more Herblore than the banked
  herbs reach wait while other goals are done, and any wait left is filled with useful gp-free
  training (Wintertodt, Agility, Woodcutting, Fishing, Mining, Hunter).
- **Ironman opener and Kharedst's memoirs**: an ironman or hardcore plan opens with X Marks the Spot,
  Client of Kourend (Kharedst's memoirs; its lamps take Magic to 9) and the Natural History
  Quiz (1,000 Hunter XP toward 12 Hunter for The Ascent of Arceuus; the earliest lamps cover the rest. No Sheep
  Herder: it got bot accounts banned, so it's never picked for coins, quest points, XP or unlocks, only done when a
  goal needs it, like Mourning's End Part I), Witch's House, Waterfall Quest (with the combat route on: 30 Attack and Strength before any
  combat training) and The Forsaken Tower (a memoirs page worth 20 teleport charges), with no combat
  training (24 Hitpoints from Witch's House).
  The other page quests (The Queen of Thieves, The Depths of Despair, Tale of the Righteous, The Ascent
  of Arceuus) are woven in as the book runs down: the bot spends about one charge a task travelling (a list
  ran dry 24 tasks after The Forsaken Tower, in Prince Ali Rescue), so another page goes in every 16 tasks
  (4 charges to spare), at the first task where it needs no training. A page is never worth training
  for, so one out of reach is left out. With the ironman starter in the list (it does
  these quests) the opener is left out. Without the opener (the starter in the list) The Ascent of Arceuus
  still gets its 12 Hunter from quests, not training: early quests that give Hunter XP, the Natural History
  Quiz, then the earliest lamps if still short (never Client of Kourend's, which stay on Magic).
- **Hardcore ironman and Hardcore Worlds**: deep Wilderness quests (Mage Arena I and II, level 53-56
  Wilderness with player-killers) are never planned on their own. Adding one yourself (from the library, a goal
  preset or Insert) shows a warning card first: Add task plans it anyway (Mage Arena II brings Mage Arena I
  with it), Nevermind adds nothing. HC Worlds is a main account with one life, planned
  with the hardcore rules here and no ironman opener.
- **HC Worlds gathers its items**: Gather Quest Items is on by default there, and the account is then planned like a
  hardcore ironman: ACQUIRE tasks, cakes, the coins for them (Pandemonium, then Sailing), the staff of air and mind
  runes, and ironman training methods. With it off, the account buys its items and is planned like Main. An HC Worlds
  list saved before this stays as it was until you turn the setting on, clear the list, or add a Total Level Goal list.
- **Hardcore ironman armour**: once the early quests reach 40 Attack and 30 Strength, a hardcore ironman
  trains Defence to 20 and gathers a mithril full helm, platebody and platelegs (about 9,200 coins: Barbarian
  Village Helmet Shop 1,430, Horvik 5,200, Louie 2,600; coins first, so the Defence task sits between any Sailing
  and the gathers). The bot wears the best gear it has. A hardcore ironman with 1 Defence died in Twilight's
  Promise. Not on a pure.
- **Dyes on ironmen**: the backend's ACQUIRE buys red, yellow, blue and orange dye only once Children of the
  Sun is done, so dye gathers (Goblin Diplomacy, Prince Ali Rescue, Eagles' Peak, RFD Goblins, Enlightened Journey)
  start after it. With Gather Quest Items on, the planner puts Children of the Sun ahead of any quest whose
  gathers need it (dyes, and Varlamore shop items: spice, cup of tea, iron spear, mithril axe), so the gathers
  are made; a list without it isn't flagged, as the quest task makes its own dyes at Aggie's. An ACQUIRE for a
  dye before Children of the Sun is flagged. Purple dye (Song of the Elves) is bought in Ardougne, with no unlock.
- **Druidic Ritual's meats on ironmen**: all four are gathered right before the quest. The bot kills a bear and a
  giant rat (`ACQUIRE:Raw bear meat,1-2`, then `ACQUIRE:Raw rat meat,1-2`, one after the other), and buys
  the beef and the chicken from Wydin's Food Store in Port Sarim in one task that nothing can split
  (`ACQUIRE:Raw beef,1-2&Raw chicken,1-2`, with the chickens later quests need).
- **No acquire method, in red**: on Ironman and Hardcore, a quest's task card and its hover card in the library list
  in red the items the quest needs that the bot has no way to acquire (Getting Ahead's bear fur, Priest in Peril's 50
  rune essence), in the Total Level Goal window too when its account type is one of those. Left out: coins, cakes
  (Thieving steals them), items from a quest that has to be done first (the ghostspeak amulet, the dramen staff) and
  gathers that only wait for a level or a quest.
- **Quest fights on ironmen**: the bot fights about nine quests in ten with Magic, so with Gather Quest Items on, an
  ironman gets a staff of air (once, 1,500 coins, Zaff's in Varrock) before its first quest fight and mind runes
  (3 coins each) for Wind Strike before each batch of fights, with the coins made first (Pandemonium, then Sailing).
  The amounts are an estimate from the OSRS Wiki's Hitpoints: a mind rune per Hitpoint, rounded up to the next 50,
  three times that against a lot of Magic defence, 500 a quest at most; one gather covers the fights among the next
  ten quests, up to 500. Lost City gets air runes instead of the staff (no staffs on Entrana); Horror from the Deep and Family Crest get
  the runes for their other spells too. Left out are fights Magic can't win or that need something else: Priest in
  Peril and The Slug Menace (immune), Recruitment Drive and Roving Elves (nothing may be brought), Demon Slayer and
  Shadow of the Storm (Silverlight), Fairytale I, Temple of Ikov, Spirits of the Elid, A Soul's Bane, and the ogre bow birds. The table is
  `STRIKE_HP` in js/items.js.
- **Imp Catcher on ironmen**: the beads are an ACQUIRE, which the backend can only do once Children of the Sun
  is done, so the quest and its bead gather wait for it. The four beads are one gather, directly before the
  quest, so the bot hands them in while they're still in its inventory. The bot kills imps for them with Wind
  Strike (13 Magic, which the planner reaches first; it hits up to 8 there), so the staff of air above and 300 mind
  runes are gathered first, with food, and the coins for them are made beforehand: two of each bead is about 90 kills.
- **Dragon Slayer I on ironmen**: the bot fights with Water Strike and rings of recoil it makes itself, so with
  Gather Quest Items on, everything for them is gathered right before the quest: a ring mould, gold bars (mined
  and smelted), cut sapphires (gem shops), cosmic runes, and the water, air and mind runes for 300 casts in one
  trip. That makes four rings: the bot uses three a fight attempt, and the fourth keeps it from triggering again. One of
  each material stays banked too, so no gather fires twice. The coins (about
  5,700, plus the quest's 2,000) are earned first. The amounts are `RECOIL_RINGS` and `WATER_CASTS` in js/items.js. The mould and
  sapphires are now gathered for the other quests that need them too (Family Crest, Tears of Guthix...).
- **Recommended stats**: hardcore ironmen and HC Worlds accounts always train quests' recommended levels (65 Fishing for Tai Bwo
  Wannai Trio, 70 Ranged for Monkey Madness II), so the bot goes into the fights prepared. Other accounts
  show them as warnings. Some quests have a level only hardcores need: Haunted Mine waits for 62 Magic (the
  Treus Dayth fight is brutal without good damage); other accounts still do it at 39.
- **Ironman Cooking**: a plan that trains Cooking at all takes it to 35 on raw fish bought at Frankie's Fishing Emporium (Port Piscarilius), so the fish are bought once and never again for a later Cooking need, the
  best fish the level allows: sardine, herring from 5, mackerel from 10, cod from 18 to 35. All of it is
  bought in one trip (one `ACQUIRE` with the fish joined by `&`), then cooked in one go with
  `SKILL:COOKING:35:BANK`, which cooks the lowest-level fish first and moves on as Cooking rises until
  every raw fish is cooked. Each fish is sized for its
  level band with a cautious burn rate plus 10% spare (and 25 more mackerel: a bank cook once stopped short of 18). The coin budget counts the burnt fish and the shop's 1% price rise per
  fish below its stock (cod has 100 a world, so 470 cod cost about 15 each), and 1.35x that estimate (about 12,100)
  is banked before the buy, coin tasks first if short (Sailing port tasks, or stealing valuables once unlocked). Charter ship
  fares (about 2,400 a trip) aren't counted: the bot doesn't charter; from 35 Cooking is the Mess hall. Cooking the bank cooks every raw food in it, so 1-35 comes
  before the first raw food bought for a quest (raw chicken, sardine, cod), and raw quest food is never
  moved into the gather-everything-first block.
- **Redberry pie** (The Knight's Sword, Prying Times): ironmen buy it at the Pie Shop in the Cooks' Guild
  (12 coins), which lets in 32 Cooking with a chef's hat worn. So the quest waits for 32 Cooking (Cooking to
  35 on bought fish), and the chef's hat (2 coins: Fancy Clothes Store in Varrock, Shayzien Styles) is
  gathered once, right before the pie.
- **Ironman Smithing bars**: the ores are gathered first, then an `ACQUIRE` smelts the bars, so the ore gathers count
  the Mining XP (bronze: a tin and a copper ore, 35 XP a bar; iron about 2 ores a bar, as half the
  smelts fail; steel an iron ore and 2 coal) and the bar gather the smelting XP (6.2 a bronze bar), with the mining
  and smelting time. Smithing training needs fewer bars for that: Smithing 1 to 15 takes about 130 bronze bars (smelting alone
  reaches about 8 Smithing and 20 Mining). Ironman anvil Smithing is one task per bar tier (bronze to 15, then
  the next tier), never merged across one, so each gather smelts the bar its level allows; from 15 the planner
  usually picks Giant's Foundry. Smithing uses each bar in its level band, so the bars are counted as used up.
- **Ironman Giants' Foundry bars**: each `MINIGAME:GF` task gets its bars gathered right before it, in one
  ACQUIRE the bot smelts from the ore gathered first (`ACQUIRE:Iron bar,19-173&Steel bar,1-155`), at most steel: iron and steel from
  30 Smithing and 30 Mining, else bronze and iron (a task that starts below 30 uses bronze and iron throughout,
  since a bar only goes in at the level that smelts it). The task names that alloy, `MINIGAME:GF:50:IRON_STEEL` or
  `MINIGAME:GF:40:BRONZE_IRON` (the backend forces an alloy named in the task; without one an ironman's task
  picks from what the bank has). The crucible takes 28 bars of one or two
  metals (OSRS Wiki), so the bars come in whole swords' worth (14 of each), sized at a cautious 85 XP a bronze or
  iron bar and 215 an iron or steel one, less the smelting XP, plus 10% spare. Bars already banked aren't counted,
  so the task never takes the bank below the gather's minimum (it would gather again). Before, nothing was gathered:
  the bot melted the metal it found in the bank, the 2 iron chainbodies bought for Black Knights' Fortress (2 bars
  each, never a full crucible), and their ACQUIRE bought them again, in a loop.
- **Giants' Foundry before melt-able quest gear**: gear an ACQUIRE buys stays banked (its gather keeps the
  min, or buys it again), and the crucible takes metal gear of 2+ bars (an item counts as its bar cost less 1, OSRS
  Wiki): the iron chainbody (Black Knights' Fortress, King's Ransom) and steel longsword, warhammer, full helm,
  platebody and platelegs. A bronze med helm, steel dagger or mace (1 bar) can't go in. So on an ironman, a quest
  that first needs such gear moves after the last Foundry task of that metal (iron is in both alloys, steel in
  iron and steel), taking along the tasks up to there that need it or its XP (Recruitment Drive needs Black
  Knights' Fortress, The Dig Site its Herblore XP), or the Foundry task moves before the quest; a move is kept
  only when nothing more is unmet and the list is at most 3% slower. Where neither works, the Foundry task's note
  says which gear the bank holds.
- **Quest XP that opens up partway**: skill training stops at each level where a quest that gives that skill's
  XP opens up; that quest and every other quest the account can already do that gives the skill's XP are done,
  then training goes on (Smithing to 15, then Sleeping Giants' 6,000 Smithing XP, for The Tourist Trap's 20,
  instead of training past it and doing the quest afterwards). This is on with "Quest XP before training" and
  doesn't weigh time: a quest that needs other quests or other skills first is only added when the plan needs
  it anyway, or when its route is cheaper than the training it replaces. Not for Slayer, nor for an ironman's
  Sailing: its port tasks are trained for their coins, so Prying Times (800 Sailing XP, for a steel bar and a
  redberry pie) isn't added for its XP.
- **No time estimates**: the task list, stats, library and toasts don't show estimated times (they were often
  off). Optimize still weighs them inside: it compares lists by their estimated time, quests and training
  together.
- **Ironman Fletching to 20**: Vale Totems needs 20 Fletching, so ironmen train to 20 with the bot's
  `SKILL:FLETCHING`: `SKILL:FLETCHING:10` cuts arrow shafts from normal logs and feathers them into headless
  arrows. It stops when the feathers run out, so they are gathered at one per XP (about 1,150 from 1 to 10,
  the shafts' own XP left as margin) with a log per 15 feathers (about 77), both in the same gathers as the
  quests' feathers and logs; an `ACQUIRE` for the shafts themselves doesn't work and is flagged. Then
  `SKILL:FLETCHING:20` fletches longbows (u) from normal logs chopped first (10 XP a log, so no bow
  strings or flax are needed). The same log trip also chops the normal logs for Firemaking. An imported
  Vale Totems task below 20 trains to 20 this way first. Strung bows that quests need (the oak longbow for
  Ghosts Ahoy, willow longbows) are bought from an archery shop (Lowe's in Varrock: 160 and 320 coins),
  so they need no Fletching level.
- **Ironman logs (Firemaking and Fletching)**: from 20, Fletching is Vale Totems on logs the account chops
  first (`ACQUIRE` right before each task): the best log the Fletching and Woodcutting levels allow (oak
  from 20, willow 35, maple 50, yew 65, magic 80, redwood 90), sized from the XP each log gives there (5
  logs a totem). Firemaking burns the best log it can chop. One trip chops the logs for every later Firemaking and
  Vale Totems task that uses the same log (and the quests in between), so they don't gather again, and
  each share is rounded up to whole inventories, so no task takes the bank below a gather's kept minimum and
  sets it off again. Quests and training only count on logs banked above that minimum. Chopping those logs
  is Woodcutting training too: a log gather whose Woodcutting XP would come too late or go to waste (redwoods
  for Vale Totems chopped once Woodcutting is already 99) moves earlier, to the Woodcutting training it can
  replace or the first point Woodcutting allows the log, and the Woodcutting tasks it covers drop out.
- **Melee quests**: the bot does most quest fights with magic. Quests whose fight is melee only (Holy
  Grail with Excalibur: 40 Attack and 40 Strength; Shadow of the Storm with Silverlight: 40 Attack and
  30 Strength) need those levels first.
- **Pure**: an account type of its own (a main with no Defence), picked like the others: never trains Defence,
  never puts a lamp on it, and skips quests that give Defence XP.
  With Pure on, nothing that isn't for pures can go on the list: library clicks, inserts, edits and
  imports that train Defence, give or need Defence XP, or fight on the Defence style are refused (an
  import leaves those lines out and says how many).
- **Account views**: Main, Ironman, Hardcore, HC Worlds and Pure are views of the same list.
  Switching sets aside what the new view can't use (ACQUIRE tasks on a main,
  Defence tasks on a pure, the tasks the ironman opener replaces) and adds what it needs, and remembers
  both. Switching back restores the list exactly as it was; tasks you added or removed in between are
  kept. The views form a tree with Ironman in the middle, so Hardcore to Main goes through Ironman, and HC
  Worlds hangs off Main.
- **The goal you click comes last**: a milestone, quest or diary clicked in the library ends the tasks it
  added, with the gathers made for it right before it, and Shuffle keeps it there. It stays earlier only when
  moving it would leave something unmet or make the list noticeably longer, or when it is one of the quests an
  ironman list opens with.
- **Optimize, Shuffle and variety**: for now, Optimize only adds the skill levels your list is missing. Your
  tasks stay as they are, in your order. Each task short on levels gets its training just above it: a quest's
  requirements for your account type, so ironman-only levels on ironmen and recommended levels on hardcore
  accounts. Nothing is removed or moved, quests aren't added for XP, and on an ironman with Acquire on the
  gathers are made again. Turning Autofill on does the same to a list built with it off (Undo puts it back). Its summary shows tasks, quests, training XP and unmet requirements before and after; shuffle
  reorders slightly without breaking requirements or adding training. Shuffle leaves ACQUIRE tasks alone:
  each stays exactly where it is (nothing moves across it) and they aren't made again. New autofills still
  move big shop buys (an ironman's ACQUIRE of 50 or more of an item an NPC shop sells: feathers, raw fish,
  molten glass) to a random place 3 to 20 tasks away that keeps the list valid, so accounts running copies
  of one list reach the shop at different times. Variety is always on: every autofill picks
  between near-equal plans (within 4% of the fastest) at random, so two people building the same account get
  different lists.
- **Fixed planner rules**: Wintertodt always trains Firemaking from 50, and quests are done for their XP when
  they save at least 30% of the training time they replace (quest-first).
- **Agility before Canifis**: the Canifis rooftop (40-49 Agility) is a closely watched course, so before any
  training there every quest that gives Agility XP and can be done right away (The Grand Tree, Death on the
  Isle, The Depths of Despair, Recruitment Drive and others) is done first. Shuffle never moves one of them
  after Canifis training.
- **Two ironman starters**: on Ironman and Hardcore the Quests tab starts with two Ironman starter (part 1)
  options. **Custom** (glowing green tag, on top) is pTaskBuilder's own: it is planned as ordinary tasks: its 34 early quests (Children of the Sun, X Marks the Spot, Client
  of Kourend, Plague City, Waterfall Quest, The Feud and the rest) and the levels it ends on (40 Attack, 30
  Strength, 48 Woodcutting, 50 Firemaking, 40 Cooking, 42 Fishing, 54 Thieving and others). Every piece can be
  moved, shuffled and optimized, and the time is the real time of those quests and that training (about 29
  hours on its own). Neither is added on its own: pick one from the Quests tab. **High Ban Risk** (red tag) is the
  original single IRON_STARTER_PART1 task (about 10 hours, the bot runs the whole route), flagged because its
  Firemaking to 50 is a well-known bot pattern.
- **Shopping list**: every item the list needs (quest items and training supplies) as one ACQUIRE task,
  each item as 1-amount (the backend gathers up to the amount when the bank has none; amount-amount doesn't
  run). Copy copies that
  task. Items ACQUIRE can't gather are listed under "Get these yourself" and left out of the copy. The coins
  the list needs (quest coin costs and shop prices) show the way the game shows a stack: the coin stack sprite
  for the amount, in the game's own small font (RuneScape Plain 11 from RuneStar/fonts, CC0, embedded in the
  page), yellow up to 99,999, white K from 100K, green M from 10M. Tools have their own window (Tools
  button): they're gathered once and kept, so copying them (their own ACQUIRE task) is optional. Tools are
  grouped by where they're bought (farming tools, then skilling tools, desert clothing, quest equipment), and
  the tools' ACQUIRE task lists them in that order, so one trip to a shop gets everything it sells.
- **Library tabs**: Quests (with Recipe for Disaster and all supported quests at the top; all supported quests
  also sets up every repeating task: farm runs, birdhouses, Hespori, Tears of Guthix and the Kingdom), Skills,
  Diaries (ending with the Wilderness Easy, Medium and Hard Diary presets: the backend can't run the Wilderness
  Diary itself, so these plan the levels and supported quests it needs, from the OSRS Wiki: Easy, Enter the
  Abyss with 15 Agility, 21 Magic and 15 Mining; Medium, 60 Strength (the God Wars Dungeon takes 60 Agility or Strength, and Strength has the better ban
  rate) and 52 Agility for the course lap, 55 Mining,
  50 Smithing, 60 Magic, 61 Woodcutting and 50 Slayer; Hard, Death Plateau, Troll Stronghold and Mage Arena I
  too, with 64 Agility, 75 Smithing, 53 Fishing, 25 Herblore, 66 Magic, 67 Hunter and 68 Slayer. Between a
  Rock... (partial) and the boss kills are left to you, and a hardcore ironman never gets Mage Arena I), Milestones (dragon defender, Piety, Rogues' outfit and the like, then unlocks such as Barrows
  gloves, Mithril gloves, Ancient Magicks and Prifddinas) and Repeating (farming and birdhouse runs, Kingdom
  of Miscellania and other repeatable tasks; one already in your task list shows Added, with how
  many times when it is in more than once), Minigames (Wintertodt, Motherlode Mine, Giant's Foundry, Arceuus Library, Hunter Rumours, Vale Totems, Mage
  Training Arena and Pest Control). Every minigame opens an OSRS window of cards, each with its sprite and
  name, switched on and off; every card that's on adds its own task, planned together, and shows the task it
  writes. Level cards have their level box (the Arceuus Library has one for Magic and one for Runecraft,
  `:RC`); Motherlode Mine and Giant's Foundry add a card per reward (coal bag, gem bag, the prospector set or
  its pieces; the double ammo mould, the smiths outfit pieces, the colossal blade); Mage Training Arena has a
  card for each of its options (green log, efficient, infinity robes, each piece); a set and its own pieces
  turn each other off. Pest Control has its target points and a row of five combat styles (one picked, added
  to the task). Hunter Rumours has a Hunter level card, a Rumours Done card (`COUNT:50`) and hunter farm cards:
  twelve creatures from the OSRS Wiki (ruby harvest, sapphire glacialis, swamp lizard, spotted and dashing
  kebbits, orange, red and black salamanders, grey, red and black chinchompas, herbiboar), each with its Hunter
  level (green when the account has it), method, quests (Eagles' Peak for box traps, Bone Voyage and 31
  Herblore for herbiboar) and a Wilderness warning, and a Stop at Hunter box (`HUNTER_FARM:RED_CHINCHOMPA:85`).
  The hunter farm in Repeating opens the same creature cards. The bot's docs only name the chinchompas: the
  other creature ids follow the same pattern (the name in capitals). and three profile tabs, whole task lists for one kind of account:
  Goldfarm Profiles (below), Pure Profiles and Main Profiles (none yet: a preset joins one with `profile:'pure'`
  or `profile:'main'`). The tabs sit in three rows (Quests, Skills, Diaries; Milestones, Repeating, Minigames; the three
  profile tabs), each with an OSRS Wiki sprite: the quest tab icon, the stats icon, the Achievement Diaries
  icon, a dragon defender, a grimy ranarr weed, the minigame map icon, a coin pouch, a dragon scimitar and a helm of Neitiznot.
  Clicking a goldfarm profile turns Autofill Skilling/Questing on (it plans the quests and training).
  Every goldfarm profile also brings each skill to at least 10 and the account to at least 500 total level
  (`GOLD_STEALTH`), so it doesn't look like a bot: the cheapest level ups first, quests added where they save
  time. It counts from where the profile's own plan ends, from the account's levels at the end of the list
  (a hiscores lookup included): an account that already has the levels gets no extra goals, and trial plans
  keep the extra goals down so quest XP doesn't push the total far past 500 (a profile whose own goals pass
  500, like the Zeah Blood Runecrafter, gets only the 10s).
  **Fairy Ring Runecrafter**: Fairytale I, then the fairy ring unlock task (`MILESTONE:FAIRY_RINGS`), Temple of the Eye, then Runecraft to 79 at
  Guardians of the Rift (a reliable goal for the full Raiments of the Eye; forced, also on ironmen, who
  otherwise train at the Arceuus Library) and 56 Crafting, which the colossal pouch needs (stitched from the four other pouches with the abyssal needle). The bot buys
  the Raiments of the Eye with the points. **Abyss
  Runecrafter**: Enter the Abyss, 40 Defence (rune armour), 60 Hitpoints, and Guardians of the Rift to 79
  Runecraft: nature runes at the Abyss open at 44, and 79 is a reliable goal for the full Raiments of the
  Eye (up to 60% more runes). **Zeah Blood Runecrafter**: 38 Mining and 38 Crafting for dense essence, 73 Agility for the
  shortcut (the OSRS Wiki's blood rune money makers highly recommend it), and
  Guardians of the Rift to 79 Runecraft (the Arceuus blood altar at 77, the full Raiments of the Eye at 79) (Kourend favour is gone, so nothing
  else). **Grey, Red and
  Black Chinchompa Hunter**: Eagles' Peak (box traps), 53, 63 or 73 Hunter, then a farm of that chinchompa
  (HUNTER_FARM), always last; a hunter farm on a chinchompa needs its Hunter level and Eagles' Peak, so it is
  never moved ahead of them; the black chinchompa farm (Wilderness) is planned on hardcore ironmen too.
  **Zulrah**: 80 Ranged and 80 Magic, ending with 45 Prayer (trained last, after the other levels), nothing else of its own (the levels in every skill and 500 total come
  with every goldfarm profile).
  **Master Farmer Thief** (the [OSRS Wiki's master farmer guide](https://oldschool.runescape.wiki/w/Money_making_guide/Pickpocketing_master_farmers)):
  clicking it opens its own options window first, every option a card with its sprite (like Motherlode Mine's), remembered for next time and separate from Planner Settings:
  Shadow Veil (A Kingdom Divided, no stuns on a failed pickpocket), Rogues' Outfit (double seeds), Training
  Style (Quest + Skill or Skill Only: Quest XP Before Training for this profile alone), the Thieving goal (99
  by default, for the Thieving cape: no failed pickpockets; 38 is the least), and Farming training (rarer
  herb seeds; 85 by default) with its method: herb and tree runs, herb runs or tree runs (each stops at the
  goal; farm runs give XP in the background, so the list can end below it while they keep going), or Planner
  Picks (a Farming goal like the Skills tab's). Farm runs the plan needs anyway stay (ironman Herblore for A
  Kingdom Divided comes from the herb runs). The bot has no master farmer task, so the list ends at the
  Thieving goal.
  **Blast Furnace**: the coal bag from Motherlode Mine first, 50 Mining, then Smithing to 41 on gold bars at
  the Blast Furnace (forced, after the 50 Mining), where the bot gets the ice gloves itself. Mithril gloves (worn at 1 Defence, the pure's gloves)
  need 5 RFD subquests, Another Cook's Quest counting as the first: the planner tries every set of freeing
  subquests that gets there from the end of the list and adds the quickest (pures never get one that gives or
  needs Defence XP, so not the Lumbridge Guide or Sir Amik Varze). Buy the gloves from the chest (1,950 coins).
  Mithril gloves heads the Milestones tab's For pures section, the gear and levels pures get from quests with
  no Defence XP: pure starter levels (Waterfall Quest, Fight Arena, Tree Gnome Village, Witch's House),
  climbing boots, the Lost City dragon dagger and longsword, the dragon scimitar, Iban's staff, a god book
  (Horror from the Deep), god spells and cape (Mage Arena I) and the ogre bow. On a pure, the dragon and rune
  defenders (worn at 60 and 40 Defence) and goals that need Defence XP show Not for pures.
- **Sprites**: every task and library entry shows an OSRS Wiki sprite: an item from each quest, each
  diary's reward, the milestone or activity's item (Pest Control: a void helm, Wintertodt: a bruma torch),
  and for ACQUIRE tasks the item being gathered. Skill tasks keep the skill icon.
- **Library sorting and filters**: the quest list sorts A to Z, Z to A, by the wiki's Optimal or Optimal
  Ironman order, by release date (shown on each quest) or by quest points. The XP filter opens a skill picker (the lamp window's stone tablet,
  with the number of quests left for each skill) and shows only quests that give XP in that skill (quest
  rewards, and lamps that can go on it), or in any combat skill. The Order dropdown sorts the filtered list
  too, with two more orders while it's on: fewest missing requirements and most XP.

## Building from source

The app is written as separate files and inlined into one HTML file:

```
src.html        layout, styles and dialogs
js/data.js      skills, quests, diaries, milestones, training methods and XP rates
js/engine.js    state simulation, requirement checks and the planner
js/items.js     quest items, training supplies and ACQUIRE task generation
js/ui.js        the interface
js/totalgoal.js Total Level Goal: the random list planner and its window
js/community.js Community Profiles (shared task lists, stored on the proxy Worker)
build.py        inlines the scripts into index.html (the whole app in one file)
```

After changing anything, rebuild with Python 3:

```
python build.py
```

Then reload `index.html`. Commit the rebuilt file along with your changes so the download stays current.

The version shown next to the title (top left) is `v1.N`, where N counts the commits since the `v1.0.0`
release tag, including the commit the build goes into, so every pushed update goes up by one. The build
date and time is shown under the title.

## Contributing

Issues and pull requests are welcome, especially corrections to quest requirements, XP rewards, item lists
and training rates. Please keep the interface free of emojis.

## Data sources and disclaimer

Quest requirements, XP rewards, item lists and the optimal quest order are compiled from the
[Old School RuneScape Wiki](https://oldschool.runescape.wiki/), whose content is available under
[CC BY-NC-SA 3.0](https://creativecommons.org/licenses/by-nc-sa/3.0/).

This is an unofficial fan project. It is not affiliated with or endorsed by Jagex or by the authors of any
account builder plugin. Old School RuneScape and RuneScape are trademarks of Jagex Ltd. Using third-party
automation may break the game's rules; you are responsible for how you use this tool.

## License

The code is released under the [MIT License](LICENSE).
