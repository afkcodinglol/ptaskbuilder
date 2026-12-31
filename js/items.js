/* ==========================================================================
   pTaskBuilder - shopping list data
   Quest items: "Items required" from each quest's OSRS Wiki details box (items the
   wiki marks as obtained during the quest are left out).
   Skilling supplies: per training method, XP earned per item used.
   ========================================================================== */
'use strict';

/* ID|Item:qty;Item:qty   (none = no items) */
const QUEST_ITEMS_RAW = `
COOKS_ASSISTANT|Bucket of milk:1;Pot of flour:1;Egg:1
DORICS_QUEST|Clay:6;Copper ore:4;Iron ore:2
DRUIDIC_RITUAL|Raw bear meat:1;Raw rat meat:1;Raw beef:1;Raw chicken:1
IMP_CATCHER|Black bead:1;Yellow bead:1;Red bead:1;White bead:1
DWARF_CANNON|Hammer:1
NATURAL_HISTORY_QUIZ|none
ROMEO_AND_JULIET|none
SEA_SLUG|Swamp paste:1
SHEEP_SHEARER|Ball of wool:20
THE_FEUD|Coins:503;Gloves:1
WITCHS_HOUSE|Cheese:1;Leather gloves:1
WITCHS_POTION|Burnt meat:1;Eye of newt:1;Onion:1
BLACK_KNIGHTS_FORTRESS|Cabbage:1;Iron chainbody:1;Bronze med helm:1
GERTRUDES_CAT|Bucket of milk:1;Coins:100;Raw sardine:1
HORROR_FROM_THE_DEEP|Fire rune:1;Air rune:1;Water rune:1;Earth rune:1;Sword or Longsword:1;Arrow:1;Molten glass:1;Tinderbox:1;Hammer:1;Steel nails:60;Plank:2;Swamp tar:1
ELEMENTAL_WORKSHOP_I|Pickaxe:1;Thread:1;Needle:1;Leather:1;Knife:1;Hammer:1;Coal:4
DEATH_PLATEAU|Coins:60;Bread:10;Cooked trout:10;Iron bar:1;Asgarnian ale:1
TROLL_STRONGHOLD|Climbing boots:1
X_MARKS_THE_SPOT|Spade:1
BARCRAWL|Coins:208
CLIENT_OF_KOUREND|Feather:1
THE_RESTLESS_GHOST|none
RUNE_MYSTERIES|none
VAMPYRE_SLAYER|Hammer:1
WATERFALL_QUEST|Air rune:6;Earth rune:6;Water rune:6;Rope:1
PLAGUE_CITY|Dwellberries:1;Rope:1;Spade:1;Bucket of water:4;Chocolate dust:1;Bucket of milk:1;Snape grass:1
BIOHAZARD|Gas mask:1
THE_KNIGHTS_SWORD|Redberry pie:1;Iron bar:2;Pickaxe:1
ERNEST_THE_CHICKEN|none
MONKS_FRIEND|Jug of water:1;Logs:1
FIGHT_ARENA|Coins:5
TREE_GNOME_VILLAGE|Logs:6
PRIEST_IN_PERIL|Rune essence:50
NATURE_SPIRIT|Silver sickle:1;Ghostspeak amulet:1
RFD_COOK|Eye of newt:1;Greenman's ale:1;Rotten tomato:1;Fruit blast:1;Ashes:1
RFD_DWARF|Bucket of milk:1;Pot of flour:1;Egg:1;Bowl of water:1;Coins:306;Gloves:1
FISHING_CONTEST|Spade:1;Coins:5;Fishing rod:1
A_PORCINE_OF_INTEREST|Rope:1
ANIMAL_MAGNETISM|Mithril axe:1;Iron bar:5;Ghostspeak amulet:1;Ecto-token:20;Hammer:1;Hard leather:1;Holy symbol:1;Polished buttons:1
MERLINS_CRYSTAL|Bread:1;Tinderbox:1
HOLY_GRAIL|Excalibur:1
DRAGON_SLAYER_I|Unfired bowl:1;Wizard's mind bomb:1;Lobster pot:1;Silk:1;Law rune:1;Air rune:1;Hammer:1;Steel nails:90;Plank:3;Coins:2000
LOST_CITY|Knife:1;Axe:1
WHAT_LIES_BELOW|Bowl:1;Chaos rune:15;Chaos talisman:1
THE_DIG_SITE|Pestle and mortar:1;Vial:1;Tinderbox:1;Cup of tea:1;Rope:2;Uncut opal:1
THE_GRAND_TREE|Coins:1000
GOBLIN_DIPLOMACY|Blue dye:1;Orange dye:1
RFD_GOBLINS|Bread:1;Orange slices:1;Blue dye:1;Spice:1;Fishing bait:1;Bucket of water:1;Charcoal:1
FAIRYTALE_I|Secateurs:1;Ghostspeak amulet:1;Dramen staff:1
BONE_VOYAGE|Vodka:2;Marrentill potion (unf):1
JUNGLE_POTION|none
THE_ASCENT_OF_ARCEUUS|none
SHILO_VILLAGE|Spade:1;Candle lantern or torch:1;Rope:1;Bronze wire:1;Chisel:1
ONE_SMALL_FAVOUR|Steel bar:4;Bronze bar:1;Iron bar:1;Guam leaf:2;Marrentill:1;Harralander:1;Hammer:1;Opal:2;Jade:2;Red topaz:2;Sapphire:2
MURDER_MYSTERY|Pot:1
KINGS_RANSOM|Granite:1;Black full helm:1;Black platebody:1;Black platelegs:1;Bronze med helm:1;Iron chainbody:1
THE_TOURIST_TRAP|Desert shirt:1;Desert robe:1;Desert boots:1;Hammer:1;Bronze bar:1;Feather:10;Shantay pass:1
TEMPLE_OF_IKOV|Yew bow or thrown weapon:1;Limpwurt root:20
DESERT_TREASURE_I|Shantay pass:10;Coins:650;Magic logs:12;Steel bar:6;Molten glass:6;Ashes:1;Charcoal:1;Blood rune:1;Bones:1;Silver bar:1;Garlic powder:1;Spice:1;Cake:1;Climbing boots:1;Facemask or Gas mask:1;Tinderbox:1;Lockpick:20
THE_FREMENNIK_TRIALS|Coins:5252;Tinderbox:1;Raw shark:1;Lyre:1
OBSERVATORY_QUEST|Plank:3;Bronze bar:1;Molten glass:1
DEMON_SLAYER|Bones:25;Coins:1
UNDERGROUND_PASS|Rope:1;Bow:1;Arrows:1;Spade:1
THE_GOLEM|Vial:1;Pestle and mortar:1;Papyrus:1;Soft clay:1
SHADOW_OF_THE_STORM|Black dye:1;Silver bar:1
GHOSTS_AHOY|Ecto-token:31;Coins:400;Ghostspeak amulet:1;Bucket of milk:1;Silk:1;Dye:3;Spade:1;Oak longbow:1;Knife:1;Needle:1;Thread:1;Bucket of slime:1;Nettle tea:1
MAKING_HISTORY|Spade:1;Sapphire amulet:1;Ghostspeak amulet:1
MOUNTAIN_DAUGHTER|Rope:1;Pickaxe:1;Axe:1;Plank:1;Staff or pole:1;Gloves:1
HAZEEL_CULT|none
CHILDREN_OF_THE_SUN|none
PRINCE_ALI_RESCUE|Soft clay:1;Ball of wool:3;Yellow dye:1;Redberries:1;Ashes:1;Pot of flour:1;Bronze bar:1;Pink skirt:1;Beer:3;Rope:1
ICTHLARINS_LITTLE_HELPER|Cat or kitten:1;Tinderbox:1;Willow logs:1;Bag of salt:1;Bucket of sap:1;Waterskin:1;Linen:1
ENTER_THE_ABYSS|none
TEMPLE_OF_THE_EYE|Bucket of water:1
CREATURE_OF_FENKENSTRAIN|Ghostspeak amulet:1;Silver bar:1;Bronze wire:3;Needle:1;Thread:5;Spade:1;Law rune:1
THE_DEPTHS_OF_DESPAIR|none
THE_QUEEN_OF_THIEVES|Stew:1
ENLIGHTENED_JOURNEY|Papyrus:3;Ball of wool:1;Potatoes(10):1;Empty sack:8;Unlit candle:1;Yellow dye:1;Red dye:1;Silk:10;Logs:10;Tinderbox:1;Willow branch:12
SHEEP_HERDER|Coins:100
BIG_CHOMPY_BIRD_HUNTING|Axe:1;Feather:100;Knife:1;Chisel:1
RFD_OGRE|Axe:1;Raw chompy:1;Iron spit:1;Tinderbox:1;Pickaxe:1;Ball of wool:1;Ogre bow:1;Ogre arrow:1
RFD_EVIL_DAVE|Cat or kitten:1;Stew:9
RFD_PIRATE|Raw cod:1;Pestle and mortar:1;Bread:1;Knife:1;Fishbowl:1;Needle:1;Bronze wire:3
RFD_GUIDE|Bucket of milk:1;Egg:1;Pot of flour:1;Cake tin:1
RFD_MONKEY|M'speak amulet:1;Karamjan monkey greegree:1;Gorilla greegree:1;Ninja monkey greegree:1;Zombie monkey greegree:1;Rope:1;Knife:1;Pestle and mortar:1
RFD_AMIK_VARZE|Bucket of milk:1;Pot of cream:1;Pot of cornflour:1;Vanilla pod:1;Dramen staff:1;Dramen branch:1;Pestle and mortar:1;Raw chicken:1
RFD_CULINAROMANCER|Ice gloves:1;Restore potion:1
SHIELD_OF_ARRAV|Coins:20
HEROES_QUEST|Smiths gloves (i):1;Harralander potion (unf):1;Pickaxe:1
TOWER_OF_LIFE|Hammer:1;Saw:1;Beer:1
CLOCK_TOWER|Jug of water:1
TRIBAL_TOTEM|none
WATCHTOWER|Coins:20;Gold bar:1;Tinderbox:1;Pickaxe:1;Dragon bones:1;Rope:1;Guam potion (unf):1
GETTING_AHEAD|Bear fur:1;Soft clay:1;Steel nails:6
PIRATES_TREASURE|Coins:60
SCORPION_CATCHER|none
THE_CORSAIR_CURSE|none
FAMILY_CREST|Shrimps:1;Salmon:1;Tuna:1;Bass:1;Swordfish:1;Pickaxe:1;Ruby:2;Ring mould:1;Necklace mould:1;Antipoison:1
THE_GARDEN_OF_DEATH|none
MONKEY_MADNESS_I|Gold bar:1;Ball of wool:1
THE_FORSAKEN_TOWER|none
HAUNTED_MINE|none
TALE_OF_THE_RIGHTEOUS|Pickaxe:1;Rope:1
SLEEPING_GIANTS|Oak logs:3;Wool:1;Steel nails:10;Hammer:1;Chisel:1;Bucket of water:1
TROLL_ROMANCE|Iron bar:1;Maple logs:1;Rope:1;Climbing boots:1;Wax:1
THE_LOST_TRIBE|Pickaxe:1
RECRUITMENT_DRIVE|none
A_KINGDOM_DIVIDED|Axe:1;Defence potion:1;Volcanic sulphur:1;Molten glass:1;Pickaxe:1;Chisel:1
DEATH_ON_THE_ISLE|none
WANTED|Coins:10000;Rune essence:20
TWILIGHTS_PROMISE|none
REGICIDE|Coal:9;Bow:1;Arrows:1;Rope:2;Spade:1;Pickaxe:1;Tinderbox:1;Strip of cloth:1;Pestle and mortar:1;Gloves:1
ROVING_ELVES|Spade:1;Rope:1
MOURNINGS_END_PART_I|Silk:2;Feather:1;Toad crunchies:1;Magic logs:1;Leather:1;Coal:9
MOURNINGS_END_PART_II|Mourner gear:1;Chisel:1;Death talisman:1;Rope:1
ETHICALLY_ACQUIRED_ANTIQUITIES|none
DADDYS_HOME|Plank:10;Bolt of cloth:5;Steel nails:16
LUNAR_DIPLOMACY|Tinderbox:1;Coins:1000;Pestle and mortar:1;Hammer:1;Needle:1;Thread:2;Axe:1;Pickaxe:1;Spade:1;Bullseye lantern:1;Elemental talisman (or air, water, earth and fire talismans):1;Dramen staff:1
DREAM_MENTOR|Seal of passage:1;Goutweed:1;Astral rune:2;Air rune:2;Cosmic rune:1;Tinderbox:1;Hammer:1;Pestle and mortar:1
IN_SEARCH_OF_THE_MYREQUE|Steel longsword:1;Steel sword:2;Steel mace:1;Steel warhammer:1;Steel dagger:1;Steel nails:225;Druid pouch:1;Mort myre fungus:1;Hammer:1;Plank:6;Coins:10
IN_AID_OF_THE_MYREQUE|Spade:1;Bucket:5;Pickaxe:1;Hammer:1;Plank:11;Steel nails:2;Swamp paste:1;Raw mackerel:10;Bronze axe:10;Tinderbox:4;Steel bar:2;Coal:1;Soft clay:1;Rope:1;Silver bar:1;Mithril bar:1;Sapphire:1;Cosmic rune:1;Water rune:1
THRONE_OF_MISCELLANIA|Iron bar:1;Gold ring:1;Coins:1875
ROYAL_TROUBLE|none
THE_HAND_IN_THE_SAND|Coins:150;Vial:1;White berries:1;Lantern lens:1;Earth rune:5
ZOGRE_FLESH_EATERS|none
RUM_DEAL|none
CABIN_FEVER|none
THE_EYES_OF_GLOUPHRIE|Bucket of sap:1;Mud rune:1;Maple logs:1;Oak logs:1;Hammer:1;Saw:1;Pestle and mortar:1
THE_SLUG_MENACE|Commorb:1;Swamp paste:1;Dead sea slug:1;Rune essence:5;Chisel:1;Elemental talisman (or air, water, earth and fire talismans):1;Mind talisman:1
BELOW_ICE_MOUNTAIN|Cooked meat:1;Bread:1;Knife:1;Beer:1
EADGARS_RUSE|Climbing boots:1;Vodka:1;Pineapple chunks:1;Logs:1;Grain:10;Raw chicken:5;Pestle and mortar:1;Ranarr potion (unf):1
GARDEN_OF_TRANQUILLITY|Ring of charos:1;Rake:1;Seed dibber:1;Spade:1;Secateurs:1;Watering can:1;Gardening trowel:1;Plant cure:2;Marigold seed:1;Cabbage seed:3;Onion seed:3;Hammer:1;Rune essence:1;Filled plant pot:1;Compost:2
A_SOULS_BANE|Rope:1
SHADOWS_OF_CUSTODIA|Willow longbow:4;Maple logs:4;Fishing rod:1;Hammer:1
MONKEY_MADNESS_II|Lemon:1;Grapes:1;Pestle and mortar:1;Logs:1;Hammer:1;Chisel:1;M'speak amulet:1;Monkey talisman:1;Ninja monkey greegree:1;Translation book:1
TAI_BWO_WANNAI_TRIO|Knife:1;Sliced banana:1;Small fishing net:1;Pestle and mortar:1;Logs:2;Iron spear:1;Agility potion(4):1;Jogre bones:1;Seaweed:1;Karamjan rum:1
BARBARIAN_TRAINING|Seed:1;Spade:1;Sapling:1;Axe:1;Bow:1;Oak logs:1;Tinderbox:1;Feather:1;Knife:1;Hammer:1;Metal bar:2;Logs:2;Attack potion:1;Roe:1
THE_FREMENNIK_ISLES|Raw tuna:1;Tin ore:1;Rope:9;Knife:1;Split log:8;Neitiznot shield:1;Yak-hide armour (top):1;Yak-hide armour (legs):1;Silly jester costume:1
PANDEMONIUM|Coins:30
PRYING_TIMES|Hammer:1;Steel bar:1;Redberry pie:1;Captain's log:1
CURRENT_AFFAIRS|Charcoal:1;Coins:50
MA1|Knife:1
MA2|God staves:3;Air rune:1;Fire rune:1;Blood rune:1;Knife:1
SONG_OF_THE_ELVES|Steel full helm:1;Steel platebody:1;Steel platelegs:1;Red dye:1;Purple dye:1;Mourner gear:1;Gas mask:1;Silk:1;Runite bar:1;Limestone brick:8;Tinderbox:1;Rope:1;Nature rune:1;Irit leaf:1;Adamant chainbody:1;Wine of zamorak:1;Cabbage:1;Black dagger:1;Cadantine seed:1;Seed dibber:1;Vial of water:1;Pestle and mortar:1;Hammer:1;Saw:1;Pickaxe:1;Axe:1;Spade:1
DARKNESS_OF_HALLOWVALE|Steel nails:8;Plank:2;Hammer:1;Knife:1;Air rune:1;Law rune:1
DEVIOUS_MINDS|Mithril 2h sword:1;Bow string:1;Large pouch:1
COLD_WAR|Oak plank:10;Steel nails:10;Hammer:1;Spade:1;Steel bar:1;Plank:1;Silk:1;Raw cod:1;Swamp tar:1;Feather:5;Mahogany plank:1;Leather:1;Cowbells:1
MY_ARMS_BIG_ADVENTURE|Bucket:1;Ugthanki dung:3;Supercompost:7;Spade:1;Rake:1;Seed dibber:1;Plant cure:1;Climbing boots:1
SWAN_SONG|Mist rune:10;Lava rune:10;Blood rune:5;Airtight pot:1;Iron bar:5;Logs:1
EAGLES_PEAK|Yellow dye:1;Swamp tar:1;Coins:50
AT_FIRST_LIGHT|Needle:1
ENAKHRAS_LAMENT|Chisel:1;Bread:1;Tinderbox:1;Lit candle:1;Logs:1;Oak logs:1;Willow logs:1;Maple logs:1;Pickaxe:1
SPIRITS_OF_THE_ELID|Needle:1;Thread:2;Law rune:1;Air rune:1;Knife:1;Rope:1
A_RUFF_SITUATION|Needle:1;Thread:1;Fur:1;Grain:1
CRAB_QUEST|none
RIBBITING_TALE|none
TEARS_OF_GUTHIX|Sapphire lantern:1;Sapphire:1;Tinderbox:1;Chisel:1;Pickaxe:1;Rope:1
RAG_AND_BONE_MAN_I|Coins:8;Pot:8
THE_IDES_OF_MILK|none
TROUBLED_TORTUGANS|none
FALLEN_FROM_GRACE|none
FAIRYTALE_II|Dramen staff:1;Vial of water:1;Pestle and mortar:1
MEAT_AND_GREET|none
A_TAIL_OF_TWO_CATS|Cat or kitten:1;Catspeak amulet:1;Death rune:5;Chocolate cake:1;Logs:1;Tinderbox:1;Bucket of milk:1;Shears:1;Potato seed:4;Rake:1;Seed dibber:1;Vial of water:1;Druid's robe top:1;Druid's robe:1
DEFENDER_OF_VARROCK|Pickaxe:1
MUDFOOTS_BIG_ADVENTURE|none
A_SHELL_OF_A_FRIEND|none
SKIPPY_AND_THE_MOGRES|Bucket of water:1;Nettle tea:1;Hangover cure:1
DEATH_TO_THE_DORGESHUUN|none
GRIM_TALES|Tarromin potion (unf):2;Seed dibber:1;Watering can:1;Axe:1
MAKING_FRIENDS_WITH_MY_ARM|Saw:1;Bolt of cloth:1;Mahogany plank:5;Cadava berries:1
LAIR_OF_TARN_RAZORLOR|none
`;

/* General gear some quests ask you to bring (not counted as items) */
const QUEST_GEAR = {
  TREE_GNOME_VILLAGE:'Combat gear and food', TALE_OF_THE_RIGHTEOUS:'A ranged weapon, a melee weapon and runes',
  A_KINGDOM_DIVIDED:'Normal spellbook and fire spell runes', TWILIGHTS_PROMISE:'Gear for two combat styles, or a poisoned weapon',
  ZOGRE_FLESH_EATERS:'Combat gear', LUNAR_DIPLOMACY:'Combat gear', DREAM_MENTOR:'Combat gear (no Prayer), food and 20 more food of three kinds (6, 7 and 7) for Cyrisus', FALLEN_FROM_GRACE:'Raft or skiff, combat gear and food',
  ENAKHRAS_LAMENT:'Runes for Fire Bolt, Wind Bolt and Crumble Undead (or stronger)', SPIRITS_OF_THE_ELID:'Crush, stab and slash weapons, a light source',
  MA1:'Runes or a powered staff', A_SOULS_BANE:'A weapon', THE_LOST_TRIBE:'A light source', WANTED:'A light source',
  MONKEY_MADNESS_II:'A light source', DRAGON_SLAYER_I:'Runes for water spells (Water Strike or stronger), food and rings of recoil', IN_AID_OF_THE_MYREQUE:"Efaritay's aid or silver weaponry, food",
  TAI_BWO_WANNAI_TRIO:'Ranged or magic gear, or a halberd',
  DEATH_TO_THE_DORGESHUUN:'A closed light source (lantern), a weapon and food', GRIM_TALES:'Ranged or magic gear and high healing food',
  MAKING_FRIENDS_WITH_MY_ARM:'Melee or ranged gear', LAIR_OF_TARN_RAZORLOR:'Combat gear and food'
};

/* Tools: needed once, not per quest */
const TOOL_ITEMS = new Set(["Chef's hat",'Hammer','Pickaxe','Spade','Chisel','Knife','Tinderbox','Saw','Needle','Pestle and mortar','Axe','Rake',
  'Seed dibber','Secateurs','Watering can','Gardening trowel','Shears','Ghostspeak amulet','Dramen staff','Climbing boots','Gas mask',
  'Ice gloves','Lobster pot','Small fishing net','Fishing rod','Fly fishing rod','Barbarian rod',"M'speak amulet",'Catspeak amulet',
  'Bullseye lantern','Ring mould','Holy mould','Amulet mould','Necklace mould','Cake tin','Iron spit','Glassblowing pipe','Bird snare','Butterfly net','Silver sickle',
  'Smiths gloves (i)','Mourner gear','Excalibur','Lyre','Candle lantern or torch','Sapphire lantern','Desert shirt','Desert robe','Desert boots',
  'Gloves','Leather gloves','Ring of charos','Lockpick','Fishbowl','Steel pickaxe','Steel axe','Staff of fire','Staff of air']);
/* Ironman tool upgrade bought before the first Mining / Woodcutting work */
const STEEL_TOOL = {MINING:'Steel pickaxe', WOODCUTTING:'Steel axe'};
const TOOL_PRICE = {'Steel pickaxe':500, 'Steel axe':200};
/* a steel axe or pickaxe needs 6 in its skill: below that the bot owns a tool it can't use, and an ACQUIRE
   for logs failed on a 3 Woodcutting account (the user, 2026-12-12), so a logs or ore gather below 6 trains
   the skill to 6 first */
const STEEL_LEVEL = 6;
/* Coin rewards from quests (OSRS Wiki), and the quick coin quests in the order they are used */
/* coin rewards (OSRS Wiki quest reward sections; Pirate's Treasure's casket holds 450) */
const COIN_REWARDS = {ERNEST_THE_CHICKEN:300, X_MARKS_THE_SPOT:200, DORICS_QUEST:180, SHEEP_SHEARER:60, PRINCE_ALI_RESCUE:700, SHEEP_HERDER:3100,
  HAZEEL_CULT:2000, THE_QUEEN_OF_THIEVES:2000, FIGHT_ARENA:1000, CLOCK_TOWER:500, MURDER_MYSTERY:2000, PIRATES_TREASURE:450,
  SHIELD_OF_ARRAV:600, A_PORCINE_OF_INTEREST:5000, RECRUITMENT_DRIVE:3000};
/* coin quests pulled in just for their reward: none. Coins come from Pandemonium and Sailing port tasks (Ernest
   the Chicken needs food first, and Sheep Herder got bot accounts banned) */
const COIN_QUESTS = [];
/* coins the bot wants banked before it starts a quest (it spends less: Sheep Herder's clothing is 100) */
const COINS_HELD = {SHEEP_HERDER:1250};
/* Approximate shop prices for what an ironman buys (ACQUIRE from NPC shops); items not listed are
   counted as free */
const SHOP_PRICE = {'Air rune':5, 'Water rune':5, 'Earth rune':5, 'Fire rune':5, 'Mind rune':3, 'Chaos rune':90, 'Death rune':180,
  'Nature rune':180, 'Cosmic rune':100, 'Blood rune':400, 'Feather':3, 'Rope':18, 'Silk':30, 'Shantay pass':5,
  'Desert shirt':40, 'Desert robe':40, 'Desert boots':20, 'Bronze med helm':24, 'Iron chainbody':210, 'Karamjan rum':30,
  /* general store tools (a 0-coin account buys these first): about their value */
  /* Cooks' Guild Pie Shop (12) and the chef's hat that gets in (Fancy Clothes Store, Varrock; Shayzien Styles: 2) */
  'Redberry pie':12, "Chef's hat":2,
  'Spade':5, 'Hammer':1, 'Chisel':1, 'Tinderbox':1, 'Needle':1, 'Shears':1,
  'Lobster pot':20, 'Saw':13, 'Knife':6, 'Rake':6, 'Seed dibber':6, 'Secateurs':5, 'Watering can':8, 'Gardening trowel':12,
  'Plant cure':25, 'Cake tin':10, 'Steel nails':2, 'Fishing rod':5, 'Small fishing net':5,
  /* molten glass: a bucket of sand and soda ash, 5 coins each at the charter ships; planks: the
     sawmill fee (OSRS Wiki), logs gathered */
  'Molten glass':10, 'Swamp paste':42, 'Plank':100, 'Raw shrimps':5, 'Raw herring':10,
  'Bread':12, 'Pot of flour':10, 'Cabbage':1, 'Onion':3, 'Lemon':2, 'Raw chicken':1, 'Raw beef':1, 'Stew':20, 'Papyrus':10,
  'Bag of salt':10, 'Empty sack':1, 'Seaweed':5, 'Soda ash':5, 'Compost':20, 'Raw cod':10, 'Raw sardine':10, 'Raw mackerel':15, 'Raw tuna':40,
  'Raw shark':170, 'Pink skirt':2, 'Fake beard':1, 'Kharidian headpiece':1, 'Bolt of cloth':650, 'Bronze axe':16, 'Steel longsword':500,
  'Steel mace':225, 'Steel warhammer':640, 'Steel dagger':125, 'Black dagger':240, 'Mithril 2h sword':2600, 'Black full helm':1372,
  'Black platebody':3840, 'Black platelegs':1920, 'Steel platebody':2000, 'Steel platelegs':1000, 'Cooked meat':4, 'Cup of tea':10,
  'Spice':230, 'Iron spear':91, 'Mithril axe':520, 'Steel full helm':715,
  /* hardcore armour (OSRS Wiki: Barbarian Village Helmet Shop, Horvik and Fortis Blacksmith, Louie) */
  'Mithril full helm':1430, 'Mithril platebody':5200, 'Mithril platelegs':2600, 'Adamant scimitar':2560, 'Staff of fire':1500, 'Staff of air':1500, 'Oak plank':250, 'Teak plank':500, 'Mahogany plank':1500,
  'Oak longbow':160, 'Willow longbow':320, 'Ring mould':5, 'Holy mould':5, 'Amulet mould':5, 'Sapphire':250, 'Raw bass':40};
/* Stealing valuables (Civitas illa Fortis, 50 Thieving, Children of the Sun) is the ironman coin
   method: 45 Thieving XP and 55 coins per valuable (OSRS Wiki), about 1.2 coins per XP on paper, but a bot
   account's Thieving 50 to 53 (about 35,000 XP) made about 31,000 coins (the user, 2026-12-09), so 0.85
   is used. The backend uses it for plain SKILL:THIEVING tasks on ironmen from 50. */
const GP_PER_THIEVING_XP = 0.85, STEAL_XP_HOUR = 62000;
/* the ironman list's first coins: Pandemonium costs 30, X Marks the Spot pays 200 with no levels or food, and
   Thieving to 5 (pickpocketing men: no items, coins or food) opens the bank before the first purchase */
const BANK_WHY = 'Bank first:';
const PANDEMONIUM_COINS = 30, OPENER_COIN_QUEST = 'QUEST:X_MARKS_THE_SPOT',
  BANK_OPENER_SKILL = 'THIEVING', BANK_OPENER_LEVEL = 5;
/* Sailing coins: the backend's cargo tasks (Sailing 17-34) pay a port coin bag on 4 tasks in 5, sized by the
   task's XP (tiny 800-1,200 coins under 400 XP up to medium 2,400-3,600 for 1,000-2,499 XP; OSRS Wiki). The
   wiki's bag sizes come to about 1.6 coins per Sailing XP; a bot account's Sailing 1 to 34 (paid from 17,
   about 17,800 XP) makes 15,000 to 20,000 coins (the user, 2026-12-09), so 1 is used (an earlier 4, from one
   Ardougne Easy list's leftover coins, planned 98,000 coins where the account had 11,000). Sea charting and
   Barracuda Trials pay none, and a plain Sailing task goes on to the trials at 34: past it only the :CARGO
   subtask (SKILL:SAILING:43:CARGO) keeps the bot on port tasks. The same rate is used there (an estimate). */
const GP_PER_SAILING_XP = 1, SAIL_GP_FROM = 17, SAIL_GP_TO = 34, SAIL_CARGO_TO = 70, SAIL_CARGO_ID = 'SUB_SAILING_CARGO';
function sailingCoins(S, L, mod){
  const from = Math.max(S.xp.SAILING, xpFor(SAIL_GP_FROM)), to = mod === 'CARGO' ? xpFor(L) : Math.min(xpFor(L), xpFor(SAIL_GP_TO));
  return to > from ? Math.round((to - from) * GP_PER_SAILING_XP) : 0;
}
/* Stealing valuables also drops blessed bone statuettes: 12/6,250 from the wardrobe, chest and jewellery
   case loot rolls, one roll per valuable (45 Thieving XP each), and a statuette breaks into 125 blessed
   bone shards (OSRS Wiki): 12/6,250 x 125 / 45 = about 0.0053 shards per Thieving XP, 3 to 4 statuettes
   an hour. Shards give 5 Prayer XP each with blessed wine (30+ Prayer, the Teomat): Thieving 50 to 60
   banks about 920 shards, about 4,600 Prayer XP (42 to 43). */
const SHARDS_PER_THIEVING_XP = 12 / 6250 * 125 / 45;
function valuablesShardsFor(S, target){
  if(!S.done.has('QUEST:CHILDREN_OF_THE_SUN')) return 0;
  const from = Math.max(S.xp.THIEVING, xpFor(50)), to = xpFor(Math.min(99, target));
  return to > from ? Math.floor((to - from) * SHARDS_PER_THIEVING_XP) : 0;
}
function valuablesShards(S, target){
  const n = valuablesShardsFor(S, target);
  if(!n) return 0;
  if(!S.items) S.items = {};
  S.items['blessed bone shards'] = (S.items['blessed bone shards'] || 0) + n;
  return n;
}
/* Food for combat quests, combat training and Sailing (the bot takes food to sea too): cakes. An ACQUIRE can't get
   them (the user, 2026-12-28): the bot steals and banks them while SKILL:THIEVING trains at the cake stall, from 5
   to 25 (fruit stalls after that, with Client of Kourend done). So an ironman trains Thieving to 25 right before
   the first task that eats, once a list, and nothing is gathered for food after it. 16 XP a steal, a cake 65% of
   the time (OSRS Wiki, Baker's stall): about 300 cakes from 5 to 25, no coins. A list that eats more says so on
   that task. Before that: ACQUIRE:Cake, and before that swordfish and lobsters from Brimhaven. */
const FOOD_PER_FIGHT = 5, CAKE_FROM = 5, CAKE_TOP = 25, CAKES_PER_THIEVING_XP = 0.65 / 16;
const FOOD_WHY = 'Food: ', FOOD_TASK = `SKILL:THIEVING:${CAKE_TOP}`;
/* hardcore ironman armour (hcGear): mithril, worn once the early quests reach these levels */
const HC_WHY = 'Hardcore safety: ';   /* the Defence task it adds: made again on every plan */
/* Imp Catcher's beads on an ironman: the gather keeps one of each, so two of each colour (about 90 imp kills
   at 5/128 a colour). At 13 Magic, Wind Strike hits up to 8 like Fire Strike and kills an imp in 2 or 3 casts, so
   300 mind runes, with the staff of air the other quest fights use (the user, 2026-12-28) */
const IMP_RUNES = 300;
const HC_DEFENCE = 20, HC_ARMOUR = ['Mithril full helm', 'Mithril platebody', 'Mithril platelegs'], HC_READY = {ATTACK:40, STRENGTH:30};
/* banked cakes */
const foodHave = items => (items || {}).cake || 0;
/* the cakes training Thieving to `target` banks */
function stealCakes(S, target){
  const got = Math.max(0, Math.min(xpFor(CAKE_TOP), xpFor(target)) - Math.max(xpFor(CAKE_FROM), S.xp.THIEVING)) * CAKES_PER_THIEVING_XP;
  if(!got) return;
  if(!S.items) S.items = {};
  S.items.cake = foodHave(S.items) + got;
}
function eatFood(S, n){ if(S.items && S.items.cake) S.items.cake = Math.max(0, S.items.cake - n); }
const COMBAT_REQ = new Set(['ATTACK', 'STRENGTH', 'DEFENCE', 'RANGED', 'HITPOINTS', 'CB', 'ATTSTR']);
/* quests with a fight that their requirements don't show, or that the bot won't start without food (Ernest
   the Chicken and Client of Kourend) */
const FIGHT_QUESTS = new Set(['ERNEST_THE_CHICKEN', 'CLIENT_OF_KOUREND', 'WITCHS_HOUSE', 'DEMON_SLAYER', 'VAMPYRE_SLAYER', 'DRAGON_SLAYER_I', 'MONKEY_MADNESS_I', 'MONKEY_MADNESS_II',
  'THE_GRAND_TREE', 'LOST_CITY', 'MERLINS_CRYSTAL', 'HOLY_GRAIL', 'HEROES_QUEST', 'FAMILY_CREST', 'DESERT_TREASURE_I', 'HORROR_FROM_THE_DEEP',
  'THE_FREMENNIK_TRIALS', 'REGICIDE', 'UNDERGROUND_PASS', 'HAUNTED_MINE', 'RFD_CULINAROMANCER', 'RFD_EVIL_DAVE', 'RFD_MONKEY', 'RFD_AMIK_VARZE',
  'SONG_OF_THE_ELVES', 'MOURNINGS_END_PART_I', 'ROVING_ELVES', 'SHILO_VILLAGE', 'KINGS_RANSOM', 'GRIM_TALES', 'FAIRYTALE_I', 'NATURE_SPIRIT',
  /* no fight a wiki lists, but the bot takes food for them (the user, 2026-12-09) */
  'HAZEEL_CULT', 'MURDER_MYSTERY', 'CLOCK_TOWER']);
/* quests whose combat requirement is only there to survive, with no fight to bring food for: Waterfall
   Quest is safe with the Hitpoints from Witch's House */
const NO_FOOD_QUESTS = new Set(['WATERFALL_QUEST']);
function fightsIn(e){
  if(!e || e.type !== 'QUEST' || NO_FOOD_QUESTS.has(e.id)) return false;
  if(FIGHT_QUESTS.has(e.id)) return true;
  if(/combat|food|weapon|melee|ranged|magic gear/i.test(QUEST_GEAR[e.id] || '')) return true;
  return [e.req, e.rec, e.ireq, e.irec].some(r => Object.keys(r || {}).some(k => COMBAT_REQ.has(k)));
}
/* Combat training at crabs (Attack, Strength, Defence, Ranged) eats food too: about 70 an hour (the
   user's safe figure for the bot, 2026-12). The hours come from the
   crab rates, so Attack 30 to 40 (about an hour) eats about 70. */
const COMBAT_FOOD_PER_HOUR = 70;
function combatHours(skill, xp0, xp1){
  let h = 0;
  for(const m of METHODS[skill] || []){
    const lo = Math.max(xp0, xpFor(m.from)), hi = Math.min(xp1, xpFor(m.to)), r = m.irate || m.rate;
    if(hi > lo && r) h += (hi - lo) / r;
  }
  return h;
}
/* Sailing eats food too now (the user, 2026-12-18): a guess of 10 an hour at sea until a run shows more */
const SAILING_FOOD_PER_HOUR = 10;
const eatsFood = skill => COMBAT_TRAIN.has(skill) || skill === 'SAILING';
const combatFoodFor = (skill, xp0, xp1) => eatsFood(skill) && xp1 > xp0 ? Math.ceil(combatHours(skill, xp0, xp1) * (skill === 'SAILING' ? SAILING_FOOD_PER_HOUR : COMBAT_FOOD_PER_HOUR)) : 0;
/* food a task eats from state S on */
function foodFor(p, S){
  if(p.kind === 'QUEST') return p.entry && !S.done.has(p.key) && fightsIn(p.entry) ? FOOD_PER_FIGHT : 0;
  if(p.kind !== 'SKILL' || !p.level || (p.mod && p.skill !== 'SAILING') || lvl(S, p.skill) >= p.level) return 0;
  return combatFoodFor(p.skill, S.xp[p.skill], xpFor(p.level));
}
/* Tasks that eat more than is banked while Thieving could still steal it (an ironman's cakes come before what
   eats them): what a reorder or a trim must not add */
function foodLate(s, o){
  if(o.mode !== 'iron' || !o.gatherReqs) return 0;
  let n = 0;
  for(let i = 0; i < s.rows.length && lvl(s.states[i], 'THIEVING') < CAKE_TOP; i++) if(foodHave(s.states[i].items) < foodFor(s.rows[i].p, s.states[i])) n++;
  return n;
}
const GP_WHY = 'Coins: ';
const UNLOCK_CHUNK_MIN = 30;
/* Sailing port tasks make the coins (the user, 2026-12-28: quicker than training Thieving to 50 before the first
   coin). Stealing valuables (Children of the Sun, Thieving 1 to 50: hours of work) is unlocked only for a plan
   that needs so many coins that it's quicker even with that training (thiefQuicker), and never under this many */
const GP_UNLOCK_MIN = 50000, OWN_QUESTS = " with the list's own quests";
const GP_SHORT_RE = / \(about [\d,]+ coins short by here[^)]*\)$/;
/* Coins from stealing valuables come in chunks of 30 to 60 minutes spread through the list (at most
   one per 90 minutes of other tasks) while the tasks coming up soon cost more than the bank holds, so the money is there before each purchase without one long Thieving block. A purchase that
   is still short gets just its shortfall right before it. */
const COIN_CHUNK_MIN = 30, COIN_CHUNK_MAX = 60, COIN_GAP_MIN = 90, COIN_AHEAD_TASKS = 40;   /* chunks earn for the costs of the next 40 tasks */
const THIEF_QUESTS = ['HAZEEL_CULT', 'PLAGUE_CITY', 'BIOHAZARD', 'THE_QUEEN_OF_THIEVES', 'TRIBAL_TOTEM'];   /* longest Thieving task on the way to 50 */
const COIN_WHY = 'Coin quest';
const COIN_WHY_OLD = 'Coins for steel tools';   /* lists saved before the label changed */
const isCoinWhy = w => (w || '').startsWith(COIN_WHY) || (w || '').startsWith(COIN_WHY_OLD);

const QUEST_ITEMS = {};
QUEST_ITEMS_RAW.trim().split('\n').forEach(line => {
  const [id, rest] = line.split('|');
  if(!rest || rest === 'none'){ QUEST_ITEMS[id] = []; return; }
  QUEST_ITEMS[id] = rest.split(';').map(part => {
    const i = part.lastIndexOf(':');
    return {name: part.slice(0, i).trim(), qty: parseInt(part.slice(i + 1), 10) || 1};
  });
});

/* What an ironman also brings to a quest, on top of the wiki's items (the user, 2026-12-28): Dragon Slayer I is
   fought with Water Strike and rings of recoil the bot makes itself, so everything for them is gathered.
   Four rings: the bot uses 3 a fight attempt, and one more stays so the making never triggers again (the user,
   2026-12-28: an experiment, change it here if the bot needs more). 300 casts: about 200 for
   Elvarg on her own at 9 Magic (about 12% of casts hit, 30% water weakness) and the rest for Melzar's Maze.
   use: what it's for, in the gather's reason; trip: bought together in one ACQUIRE right before the quest
   (every rune shop sells all three), never added to an earlier gather, which might not have the coins yet */
const RECOIL_RINGS = 4, WATER_CASTS = 300;
const IRON_EXTRA_ITEMS = {
  DRAGON_SLAYER_I:[
    {name:'Ring mould', qty:1, use:'rings of recoil'},
    {name:'Gold bar', qty:RECOIL_RINGS, use:'rings of recoil'},
    {name:'Sapphire', qty:RECOIL_RINGS, use:'rings of recoil'},
    {name:'Cosmic rune', qty:RECOIL_RINGS, use:'enchanting the rings of recoil'},
    {name:'Water rune', qty:WATER_CASTS + RECOIL_RINGS, use:'Water Strike and enchanting the rings', trip:true},
    {name:'Air rune', qty:WATER_CASTS, use:'Water Strike', trip:true},
    {name:'Mind rune', qty:WATER_CASTS, use:'Water Strike', trip:true}]
};
/* The bot fights about nine quests in ten with Magic (the user, 2026-12-28), so an ironman's quest fights get a
   staff of air (once: free air runes) and mind runes for Wind Strike, which hits as hard as the best strike spell
   the account's Magic level has (OSRS Wiki, since May 2024: up to 8 from 13 Magic). The Hitpoints of everything
   the quest makes you kill (OSRS Wiki); three times that for what has a lot of Magic defence (trolls, the Black
   Knight Titan, the Draugen), four times where strikes do a quarter of the damage (Slash Bash). A mind rune for
   each, in fifties, about twice what the casts should take, 500 at most.
   Left out, where Magic doesn't work or something else has to win the fight: Priest in Peril and The Slug Menace
   (immune), Recruitment Drive and Roving Elves (nothing may be brought in), Demon Slayer and Shadow of the Storm
   (Silverlight), Fairytale I (magic secateurs), Temple of Ikov (ice arrows), Spirits of the Elid and A Soul's Bane
   (melee weapons), the ogre bow birds and the underwater crabs. Dragon Slayer I has its own (Water Strike) */
const STRIKE_HP = Object.fromEntries(`
BIOHAZARD:19 SHIELD_OF_ARRAV:20 TAI_BWO_WANNAI_TRIO:20 MOURNINGS_END_PART_I:19 GHOSTS_AHOY:32 A_RUFF_SITUATION:33
MUDFOOTS_BIG_ADVENTURE:33 VAMPYRE_SLAYER:35 ELEMENTAL_WORKSHOP_I:35 A_PORCINE_OF_INTEREST:40 CREATURE_OF_FENKENSTRAIN:40
OBSERVATORY_QUEST:43 SCORPION_CATCHER:47 TALE_OF_THE_RIGHTEOUS:50 MOUNTAIN_DAUGHTER:50 CABIN_FEVER:52 THE_CORSAIR_CURSE:55
IN_SEARCH_OF_THE_MYREQUE:55 THE_IDES_OF_MILK:58 THE_DEPTHS_OF_DESPAIR:60 A_SHELL_OF_A_FRIEND:60 FAMILY_CREST:60 MERLINS_CRYSTAL:70
THE_TOURIST_TRAP:80 WANTED:82 GETTING_AHEAD:100 HAUNTED_MINE:100 ROYAL_TROUBLE:100 REGICIDE:110 WATCHTOWER:112 COLD_WAR:120
THE_FEUD:125 THE_ASCENT_OF_ARCEUUS:130 RUM_DEAL:130 DEATH_TO_THE_DORGESHUUN:130 HEROES_QUEST:134 NATURE_SPIRIT:135
WITCHS_HOUSE:144 LOST_CITY:145 RAG_AND_BONE_MAN_I:150 ONE_SMALL_FAVOUR:150 LUNAR_DIPLOMACY:150 THE_GRAND_TREE:157 GRIM_TALES:160
LAIR_OF_TARN_RAZORLOR:160 ICTHLARINS_LITTLE_HELPER:165 TREE_GNOME_VILLAGE:170 MONKEY_MADNESS_I:170 WHAT_LIES_BELOW:175
THE_FREMENNIK_TRIALS:180 FIGHT_ARENA:216 SHILO_VILLAGE:220 FAIRYTALE_II:224 HORROR_FROM_THE_DEEP:240 TWILIGHTS_PROMISE:300
SHADOWS_OF_CUSTODIA:300 RFD_MONKEY:300 RFD_AMIK_VARZE:310 IN_AID_OF_THE_MYREQUE:310 MEAT_AND_GREET:340 MA1:390 TROLL_ROMANCE:420
HOLY_GRAIL:426 ZOGRE_FLESH_EATERS:450 TROLL_STRONGHOLD:500 UNDERGROUND_PASS:500 DESERT_TREASURE_I:500 THE_FREMENNIK_ISLES:500
A_KINGDOM_DIVIDED:500 MY_ARMS_BIG_ADVENTURE:500 SWAN_SONG:500 DEFENDER_OF_VARROCK:500 TROUBLED_TORTUGANS:500 FALLEN_FROM_GRACE:500
RFD_CULINAROMANCER:500 DREAM_MENTOR:500 MAKING_FRIENDS_WITH_MY_ARM:500 MONKEY_MADNESS_II:500 SONG_OF_THE_ELVES:500`.trim().split(/\s+/).map(x => { const [id, hp] = x.split(':'); return [id, +hp]; }));
const STRIKE_STAFF = 'Staff of air', STRIKE_RUNE = 'Mind rune', STRIKE_BATCH = 500;   /* runes one gather buys for the quests ahead, at most */
/* runes those fights take on top. No staff gets onto Entrana (Lost City), but runes do; the Dagannoth Mother is only
   hurt by the element she shows (Horror from the Deep), Chronozon has to take all four blasts (Family Crest) */
const STRIKE_MORE = {
  LOST_CITY:[['Air rune', 150, 'Wind Strike (no staff may be brought to Entrana)']],
  HORROR_FROM_THE_DEEP:[['Water rune', 50, 'Water Strike on the Dagannoth Mother'], ['Earth rune', 100, 'Earth Strike on the Dagannoth Mother'], ['Fire rune', 150, 'Fire Strike on the Dagannoth Mother']],
  FAMILY_CREST:[['Death rune', 12, 'the four blast spells on Chronozon'], ['Water rune', 9, 'Water Blast on Chronozon'], ['Earth rune', 12, 'Earth Blast on Chronozon'], ['Fire rune', 15, 'Fire Blast on Chronozon']]
};
for(const [id, hp] of Object.entries(STRIKE_HP)) IRON_EXTRA_ITEMS[id] = (id === 'LOST_CITY' ? [] : [{name:STRIKE_STAFF, qty:1, use:'Wind Strike in quest fights (free air runes), bought once'}])
  .concat([{name:STRIKE_RUNE, qty:Math.ceil(hp / 50) * 50, use:'Wind Strike'}], (STRIKE_MORE[id] || []).map(([name, qty, use]) => ({name, qty, use})));
IRON_EXTRA_ITEMS.IMP_CATCHER = [{name:STRIKE_STAFF, qty:1, use:'Wind Strike in quest fights (free air runes), bought once'}, {name:STRIKE_RUNE, qty:IMP_RUNES, use:'Wind Strike on the imps'}];
/* whether a quest's fights are won with the staff (what an ironman needs the coins for it by) */
const usesStaff = e => !!e && e.type === 'QUEST' && (e.id in STRIKE_HP || e.id === 'IMP_CATCHER') && e.id !== 'LOST_CITY';
/* every quest's items on an ironman: the wiki's and the extras above, an item in both counted once */
const IRON_QUEST_ITEMS = Object.assign({}, QUEST_ITEMS);
for(const [id, extra] of Object.entries(IRON_EXTRA_ITEMS)){
  const base = QUEST_ITEMS[id] || [], also = new Set(extra.map(x => x.name));
  IRON_QUEST_ITEMS[id] = base.filter(it => !also.has(it.name)).concat(extra.map(x => {
    const b = base.find(it => it.name === x.name);
    return Object.assign({}, x, {qty:x.qty + (b ? b.qty : 0)});
  }));
}

/* Skilling supplies per training method, keyed "SKILL|method label".
   items: [name, XP per item, from level, to level] (level range optional)
   hourly: [name, amount per hour of training]
   tools: needed once */
const GLASS_XP = [[17.5, 1, 4], [19, 4, 12], [25, 12, 42], [42.5, 42, 46], [52.5, 46, 49], [55, 49, 87], [70, 87, 99]];
const SUPPLIES = {
  'PRAYER|Dragon bones at gilded altar': {items:[['Dragon bones', 252]]},
  'PRAYER|Blessed bone shards': {items:[['Blessed bone shards', 5], ['Jug of sunfire wine', 2000]]},
  /* ironman Prayer: a dragon bone breaks into 50 blessed bone shards, 250 XP with sunfire wine */
  'PRAYER|Dragon bones into blessed bone shards': {items:[['Dragon bones', 250]]},
  'MAGIC|Enchant sapphire jewellery': {items:[['Cosmic rune', 17.5], ['Water rune', 17.5], ['Sapphire ring', 17.5]]},
  'MAGIC|Enchant emerald jewellery': {items:[['Cosmic rune', 37], ['Air rune', 37 / 3], ['Emerald ring', 37]]},
  'MAGIC|Enchant topaz jewellery': {items:[['Cosmic rune', 59], ['Fire rune', 59 / 5], ['Topaz bracelet', 59]]},
  'MAGIC|Tele-alching': {items:[['Nature rune', 120.5], ['Law rune', 120.5], ['Fire rune', 120.5 / 5], ['Air rune', 120.5 / 5], ['Rune arrow (to alch)', 120.5]]},
  'HERBLORE|Attack potions': {items:[['Guam leaf', 25], ['Eye of newt', 25], ['Vial of water', 25]]},
  'HERBLORE|Energy potions': {items:[['Harralander', 67.5], ['Chocolate dust', 67.5], ['Vial of water', 67.5]]},
  'HERBLORE|Prayer potions': {items:[['Ranarr weed', 87.5], ['Snape grass', 87.5], ['Vial of water', 87.5]]},
  'HERBLORE|Super energy potions': {items:[['Avantoe', 117.5], ['Mort myre fungus', 117.5], ['Vial of water', 117.5]]},
  'HERBLORE|Super combat potions': {items:[['Torstol', 150], ['Super attack(4)', 150], ['Super strength(4)', 150], ['Super defence(4)', 150]]},
  'FISHING|Shrimps and anchovies': {tools:['Small fishing net']},
  'FISHING|Trout and salmon': {items:[['Feather', 60]], tools:['Fly fishing rod']},
  'FISHING|Barbarian fishing': {items:[['Feather', 65]], tools:['Barbarian rod']},
  'COOKING|Regular raw food': {items:[['Raw trout', 70, 15, 25], ['Raw shrimps', 30, 1, 15], ['Raw salmon', 90, 25, 99]]},
  'COOKING|Jugs of wine (GE)': {items:[['Grapes', 200], ['Jug of water', 200]]},
  'FIREMAKING|Normal logs': {items:[['Logs', 40]], tools:['Tinderbox']},
  'FIREMAKING|Oak logs': {items:[['Oak logs', 60]], tools:['Tinderbox']},
  'FIREMAKING|Willow logs': {items:[['Willow logs', 90]], tools:['Tinderbox']},
  'FIREMAKING|Maple and yew logs': {items:[['Maple logs', 135, 45, 60], ['Yew logs', 202.5, 60, 99]], tools:['Tinderbox']},
  'FIREMAKING|Wintertodt': {hourly:[['Food (Wintertodt)', 12]], tools:['Axe', 'Tinderbox', 'Hammer', 'Knife']},
  /* made: XP the gather itself gives per item (the backend makes molten glass at a furnace, 20 XP each) */
  /* glassblowing: the best item the level allows, XP a glass (beer glass, candle lantern, oil lamp, fishbowl,
     unpowered orb, lantern lens, light orb); making the glass gives 20 more */
  'CRAFTING|Glassblowing': {items:GLASS_XP.map(([x, a, b]) => ['Molten glass', x, a, b]), made:{'Molten glass':20}, tools:['Glassblowing pipe']},
  'CRAFTING|Cutting gems': {items:[['Uncut sapphire', 50, 20, 27], ['Uncut emerald', 67.5, 27, 34], ['Uncut ruby', 85, 34, 43], ['Uncut diamond', 107.5, 43, 99]], tools:['Chisel']},
  'FLETCHING|Headless arrows': {items:[['Arrow shaft', 1], ['Feather', 1]]},
  'FLETCHING|Stringing shortbows and longbows': {items:[['Longbow (u)', 10, 10, 20], ['Oak shortbow (u)', 16.5, 20, 25], ['Oak longbow (u)', 25, 25, 35],
    ['Willow shortbow (u)', 33.3, 35, 40], ['Willow longbow (u)', 41.5, 40, 50], ['Bow string', 30]]},
  'FLETCHING|Stringing maple, yew and magic bows': {items:[['Maple shortbow (u)', 50, 50, 55], ['Maple longbow (u)', 58.3, 55, 65], ['Yew shortbow (u)', 67.5, 65, 70],
    ['Yew longbow (u)', 75, 70, 80], ['Magic shortbow (u)', 83.3, 80, 85], ['Magic longbow (u)', 91.5, 85, 99], ['Bow string', 70]]},
  'RUNECRAFT|Air tiaras': {items:[['Tiara', 25], ['Air talisman', 25]]},
  'SMITHING|Anvil smithing (Varrock west)': {items:[['Bronze bar', 12.5, 1, 15], ['Iron bar', 25, 15, 30], ['Steel bar', 37.5, 30, 50],
    ['Mithril bar', 50, 50, 70], ['Adamantite bar', 62.5, 70, 85], ['Runite bar', 75, 85, 99]], tools:['Hammer'],
    /* the gather smelts the bars first (smelting XP), so fewer bars reach the level */
    made:{'Bronze bar':6.2, 'Iron bar':12.5, 'Steel bar':17.5, 'Mithril bar':30}},
  /* ironmen: the bars are gathered right before each task (GF_BARS), not counted here */
  "SMITHING|Giant's Foundry": {items:[['Metal bars (bronze, iron and steel)', 250]], tools:['Hammer']},
  'SMITHING|Steel bars (Blast Furnace)': {items:[['Iron ore', 17.5], ['Coal', 17.5]], hourly:[['Coins (coffer and foreman)', 72000]], tools:['Ice gloves', 'Coal bag']},
  'SMITHING|Gold bars (Blast Furnace)': {items:[['Gold ore', 56.2]], hourly:[['Coins (coffer and foreman)', 72000]], tools:['Goldsmith gauntlets', 'Ice gloves']},
  'CONSTRUCTION|Mahogany Homes': {items:[['Plank', 35, 1, 20], ['Oak plank', 72, 20, 50], ['Teak plank', 108, 50, 70], ['Mahogany plank', 168, 70, 99], ['Steel bar', 2000, 20, 99]], tools:['Hammer', 'Saw']},
  'FARMING|Bagged plants': {items:[['Bagged plant 1', 31.5]], tools:['Rake', 'Spade']},
  'FARMING|Farm runs': {items:[['Seeds and compost (farm runs)', 2500]], tools:['Rake', 'Spade', 'Seed dibber', 'Secateurs']},
  'HUNTER|Crimson swifts (Isle of Souls)': {tools:['Bird snare']},
  'HUNTER|Copper longtails (Isle of Souls)': {tools:['Bird snare']},
  'HUNTER|Ruby harvest and bird snaring (Piscatoris)': {tools:['Bird snare', 'Butterfly net', 'Butterfly jar']},
  'SLAYER|Slayer tasks (point boosting)': {hourly:[['Food and potions (slayer)', 15]]},
  'SLAYER|Slayer tasks': {hourly:[['Food and potions (slayer)', 15]]},
  'SLAYER|Slayer tasks (burst, cannon)': {hourly:[['Cannonballs', 600], ['Food and potions (slayer)', 10]]},
  'THIEVING|Blackjacking': {hourly:[['Jug of wine', 60]], tools:['Blackjack']}
};
/* Gear upgrades worth buying as the plan reaches them */
const TOOL_UPGRADES = {
  WOODCUTTING:[[1,'Bronze axe'],[6,'Steel axe'],[11,'Black axe'],[21,'Mithril axe'],[31,'Adamant axe'],[41,'Rune axe'],[61,'Dragon axe']],
  MINING:[[1,'Bronze pickaxe'],[6,'Steel pickaxe'],[11,'Black pickaxe'],[21,'Mithril pickaxe'],[31,'Adamant pickaxe'],[41,'Rune pickaxe'],[61,'Dragon pickaxe']]
};

/* Unstrung bows (OSRS Wiki, Fletching): [name, Fletching level, XP to fletch, the same again to string] */
const FLETCH_BOWS = [['Longbow (u)',10,10], ['Oak shortbow (u)',20,16.5], ['Oak longbow (u)',25,25], ['Willow shortbow (u)',35,33.3],
  ['Willow longbow (u)',40,41.5], ['Maple shortbow (u)',50,50], ['Maple longbow (u)',55,58.3], ['Yew shortbow (u)',65,67.5],
  ['Yew longbow (u)',70,75], ['Magic shortbow (u)',80,83.3], ['Magic longbow (u)',85,91.5]];
const FLETCH_BOW_IDS = new Set(FLETCH_BOWS.map(b => b[0].toLowerCase()));
/* Quest items the backend's ACQUIRE task can gather on an ironman, with what the account
   needs to gather them itself: [requirements, prerequisite quests]. Supported sources per the
   backend: NPC shops, mining ores and gems (gems need Shilo Village), anvil smithing and bars,
   chopping, molten glass, herbs and potions, jewellery, leather, fletching, cooking shop fish. */
const ACQUIRE_ITEMS = (() => {
  const m = {};
  const add = (names, req, pre) => names.split('|').forEach(n => m[n] = {req:parseKV(req || ''), pre:keyList(pre || '')});
  /* NPC shops */
  add('Hammer|Chisel|Knife|Spade|Pickaxe|Axe|Saw|Needle|Thread|Pestle and mortar|Tinderbox|Rake|Seed dibber|Secateurs|Watering can|Gardening trowel|Shears|Fishing rod|Small fishing net|Lobster pot|Cake tin|Steel pickaxe');
  /* the backend's steel axe gather only works once Ardougne Easy is done (the user, 2026-12-09) */
  add('Steel axe', '', 'DIARY:ARDOUGNE_EASY');
  add('Bucket|Pot|Bowl|Vial|Vial of water|Bucket of water|Jug of water|Rope|Feather|Fishing bait|Eye of newt|Cheese|Silk|Unlit candle|Plant cure');
  /* not law runes: the bot has no way to get them (NOT_BUYABLE) */
  add('Air rune|Water rune|Earth rune|Fire rune|Mind rune|Chaos rune|Death rune|Nature rune|Cosmic rune|Blood rune');
  /* Greenman's ale is left out: the backend's ACQUIRE can't buy it (RFD: Another Cook's Quest needs one,
     it stays on the shopping list) */
  add("Beer|Asgarnian ale|Wizard's mind bomb|Vodka|Karamjan rum");
  add('Shantay pass|Desert shirt|Desert robe|Desert boots|Bronze med helm|Iron chainbody');
  /* swamp paste: shops (Khazard General Store 42, Seb's Shipyard Supplies 39, charter ship traders 75) */
  add('Swamp paste');
  /* dragon bones: the bot kills blue dragons in Taverley Dungeon (the user, 2026-12-18): Dragon Slayer I and
     5 Agility (the pipe shortcut) */
  add('Dragon bones', 'AGI:5', 'DRAGON_SLAYER_I');
  /* strung bows: archery shops (Lowe's in Varrock, Brian's in Rimmington; OSRS Wiki): oak longbow 160,
     willow longbow 320, so no Fletching level or bow string is needed */
  add('Oak longbow|Willow longbow');
  /* other quest items NPC shops sell (OSRS Wiki shop tables; shops behind a late unlock left out) */
  /* soda ash: the bot cooks banked giant seaweed into it first, then buys the rest (the user, 2026-12-21) */
  add('Soda ash');
  add('Bread|Pot of flour|Cabbage|Onion|Lemon|Raw chicken|Stew|Papyrus|Bag of salt|Empty sack|Seaweed|Compost');
  /* Druidic Ritual's other meats (the user, 2026-12-29): beef from Wydin with the chicken (wydinTrip), rat and bear
     meat from a giant rat and a bear the backend kills (no coins, nothing to unlock). Where it kills them stays out of
     the task and item notes */
  add('Raw beef|Raw rat meat|Raw bear meat');
  add('Raw cod|Raw sardine|Raw mackerel|Raw tuna|Raw shark');   /* Frankie's Fishing Emporium */
  add('Pink skirt|Fake beard|Kharidian headpiece|Bolt of cloth');
  add('Bronze axe|Steel longsword|Steel mace|Steel warhammer|Steel dagger|Black dagger|Mithril 2h sword');
  add('Black full helm|Black platebody|Black platelegs|Steel platebody|Steel platelegs');
  add('Mithril full helm|Mithril platebody|Mithril platelegs');   /* hardcore ironman armour */
  add('Adamant scimitar', '', 'CHILDREN_OF_THE_SUN');   /* melee training (meleeGear): Fortis Blacksmith, Varlamore (the user, 2026-12-28) */
  /* Imp Catcher's beads: the backend's ACQUIRE gets them on an ironman only once Children of the Sun is done (the user, 2026-12-10) */
  add('Black bead|Yellow bead|Red bead|White bead', '', 'CHILDREN_OF_THE_SUN');
  /* dyes: the backend's ACQUIRE buys them on an ironman only once Children of the Sun is done (the user, 2026-12-12);
     before that the quest task makes them itself (Aggie in Draynor) */
  add('Red dye|Yellow dye|Blue dye|Orange dye', '', 'CHILDREN_OF_THE_SUN');
  add('Purple dye');   /* the backend's ACQUIRE buys it in Ardougne (the user, 2026-12-12) */
  /* rings of recoil (Dragon Slayer I): moulds from crafting shops, cut sapphires from gem shops (Al Kharid, Falador; OSRS Wiki) */
  /* and the moulds those same shops sell for an amulet and a holy symbol (Dommik's, Rommik's) */
  add('Ring mould|Holy mould|Amulet mould|Sapphire');
  add('Staff of air');   /* Zaff's Superior Staffs (Varrock): quest fights (STRIKE_HP) and the imps for those beads */
  add('Staff of fire');   /* Zaff's too */
  add('Cooked meat', '', 'PLAGUE_CITY');   /* West Ardougne general store */
  add('Cup of tea|Spice|Iron spear|Mithril axe|Steel full helm', '', 'CHILDREN_OF_THE_SUN');   /* Varlamore shops */
  add('Potato seed|Onion seed|Cabbage seed|Marigold seed');
  /* Mining */
  add('Clay|Copper ore|Tin ore', 'MIN:1');
  add('Iron ore', 'MIN:15');
  add('Silver ore', 'MIN:20');
  add('Coal', 'MIN:30');
  add('Gold ore', 'MIN:40');
  add('Mithril ore', 'MIN:55');
  add('Granite', 'MIN:45');
  add('Uncut opal', 'MIN:40', 'SHILO_VILLAGE');
  /* Smelting and anvil smithing */
  /* the ores are gathered first (MADE_FROM): the bot stops on a bar without them. Smithing 1 to 15 at the anvil
     runs on bronze bars */
  add('Bronze bar', 'MIN:1');
  add('Iron bar', 'SMI:15,MIN:15');
  add('Silver bar', 'SMI:20,MIN:20');
  add('Steel bar', 'SMI:30,MIN:30');
  add('Gold bar', 'SMI:40,MIN:40');
  add('Mithril bar', 'SMI:50,MIN:55');
  /* Steel nails are bought from the Varrock sawmill operator (5.28): no Mining or Smithing needed */
  add('Steel nails');
  /* Woodcutting */
  add('Logs', 'WC:1'); add('Oak logs', 'WC:15'); add('Willow logs', 'WC:30');
  add('Maple logs', 'WC:45'); add('Yew logs', 'WC:60'); add('Magic logs', 'WC:75'); add('Redwood logs', 'WC:90');
  /* Crafting */
  add('Molten glass');
  /* leather: not sold, and the backend crafts leather items but doesn't tan hides (NOT_BUYABLE) */
  add('Gold ring', 'CRA:5,SMI:40,MIN:40');
  /* (no holy symbols: the bot has no way to get one, NOT_BUYABLE) */
  add('Sapphire amulet', 'CRA:24,SMI:40,MIN:40');
  /* bow strings: the bot picks flax but can't spin it (NOT_BUYABLE) */
  /* Herblore (cleaning herbs and mixing) */
  /* (no unfinished potions: the bot has no way to make them, NOT_BUYABLE) */
  add('Guam leaf|Attack potion', 'HER:3', 'DRUIDIC_RITUAL');
  add('Marrentill|Antipoison', 'HER:5', 'DRUIDIC_RITUAL');
  add('Harralander', 'HER:21', 'DRUIDIC_RITUAL');
  add('Restore potion', 'HER:22', 'DRUIDIC_RITUAL');
  add('Defence potion', 'HER:30', 'DRUIDIC_RITUAL');
  add('Agility potion(4)', 'HER:34', 'DRUIDIC_RITUAL');
  /* Fletching */
  /* fletched from logs the backend chops (ironman Fletching below 20 Vale Totems). Not arrow shafts:
     SKILL:FLETCHING makes its own, and an ACQUIRE for them doesn't work (NOT_BUYABLE) */
  FLETCH_BOWS.forEach(([n, l]) => add(n, 'FLE:' + l));
  /* Cooking: the backend cooks raw fish only if it can buy them, and its fish shop (Frankie's Fishing
     Emporium, Port Piscarilius) has shrimps, tuna, bass and swordfish but no trout or salmon (Death
     Plateau's cooked trout stopped it): those two are left to the quest (NOT_BUYABLE) */
  add('Shrimps', 'COO:1'); add('Tuna', 'COO:30'); add('Bass', 'COO:43');
  /* swordfish and lobsters: bought cooked at the Shrimp and Parrot in Brimhaven, any Cooking level */
  add('Swordfish|Lobster');
  add('Raw shrimps|Raw herring|Raw bass');   /* Frankie's Fishing Emporium (raw cod, sardine and others are listed with the shop items) */
  /* redberry pie (The Knight's Sword, Prying Times): the bot buys it at the Pie Shop in the Cooks' Guild,
     which lets in 32 Cooking with a chef's hat worn (the user, 2026-12-09), so the hat is gathered first
     (with: items gathered once before this one) */
  add("Chef's hat");
  add('Redberry pie', 'COO:32');
  m['Redberry pie'].with = ["Chef's hat"];
  return m;
})();
/* Quest items the backend's ACQUIRE can't get (checked against its supported activities and the OSRS Wiki
   shop tables): it stops on them, so no gather is made (the quest task gets them itself), and an ACQUIRE
   for one already in a list is flagged. Backend item name (lowercase) -> why. */
const NOT_BUYABLE = {
  'trout':"raw trout isn't sold where the bot buys raw fish to cook, and cooked trout is only sold in the Warriors' Guild and Prifddinas",
  'salmon':"raw salmon isn't sold where the bot buys raw fish to cook",
  'leather':"no shop sells it and the bot doesn't tan hides",
  'hard leather':"no shop sells it and the bot doesn't tan hides",
  'bow string':"the bot can pick flax but can't spin it, and no shop it can reach sells bow strings",
  'arrow shaft':"an ACQUIRE for arrow shafts doesn't work: SKILL:FLETCHING makes its own from banked logs on the way to 10",
  'cake':`the bot steals its cakes while it trains Thieving from ${CAKE_FROM} to ${CAKE_TOP} (${FOOD_TASK})`,
  /* (the user, 2026-12-30) */
  'law rune':'the bot has no way to get law runes',
  'holy symbol':'the bot has no way to get a holy symbol',   /* (the user, 2026-12-31) */
  ...Object.fromEntries(['guam', 'marrentill', 'tarromin', 'harralander', 'ranarr'].map(h => [`${h} potion (unf)`, 'the bot has no way to make unfinished potions']))
};
/* Quest items an account already has from a quest it did first, or gets during the quest itself (OSRS Wiki item pages):
   they need no gather, so they aren't shown as missing one (noAcquire) */
const FROM_QUEST = {'Ghostspeak amulet':'THE_RESTLESS_GHOST', 'Dramen staff':'LOST_CITY', 'Excalibur':'MERLINS_CRYSTAL', 'Gas mask':'PLAGUE_CITY',
  'Facemask or Gas mask':'PLAGUE_CITY', 'Ring of charos':'CREATURE_OF_FENKENSTRAIN', 'Catspeak amulet':'ICTHLARINS_LITTLE_HELPER', 'Commorb':'WANTED',
  'Seal of passage':'LUNAR_DIPLOMACY', 'Mourner gear':'MOURNINGS_END_PART_I', "M'speak amulet":'MONKEY_MADNESS_I', 'Druid pouch':'NATURE_SPIRIT',
  'Translation book':'THE_GRAND_TREE', "Captain's log":'PANDEMONIUM', 'Silly jester costume':'THE_FREMENNIK_ISLES', 'Dead sea slug':'THE_SLUG_MENACE'};
/* A quest's items the planner has no way to get for an ironman, shown in red on the quest so the user can keep track
   of what works (the user, 2026-12-29): not one ACQUIRE gathers, not coins or cakes (Thieving steals those), and not
   from a quest that has to be done first. A gather that only waits for a level or a quest isn't one of them. */
const noAcquireCache = new Map();
function noAcquire(e){
  if(!e || e.type !== 'QUEST') return [];
  if(noAcquireCache.has(e.key)) return noAcquireCache.get(e.key);
  const done = new Set(), walk = k => { if(done.has(k)) return; done.add(k); ((DB[k] || {}).pre || []).forEach(walk); };
  walk(e.key);
  const out = (IRON_QUEST_ITEMS[e.id] || []).filter(it => {
    const id = acquireName(it.name).toLowerCase();
    if(it.name === 'Coins' || id === 'cake' || done.has('QUEST:' + FROM_QUEST[it.name])) return false;
    return !ACQUIRE_ITEMS[it.name] || !!NOT_BUYABLE[id];
  }).map(it => ({name:it.name, qty:it.qty, why:NOT_BUYABLE[acquireName(it.name).toLowerCase()] || ''}));
  noAcquireCache.set(e.key, out);
  return out;
}
/* The quest item lists use the wiki's wording; the backend needs the exact in-game item name.
   Generic tools become the bronze tool (skipped when a steel one is already owned), and potions
   become the 3-dose potion that Herblore makes. Checked against the full OSRS item list. */
const ACQUIRE_AS = {
  'Pickaxe':'Bronze pickaxe', 'Axe':'Bronze axe', 'Unlit candle':'Candle', 'Granite':'Granite (5kg)', 'Cooked trout':'Trout',
  'Attack potion':'Attack potion(3)', 'Antipoison':'Antipoison(3)', 'Restore potion':'Restore potion(3)',
  'Defence potion':'Defence potion(3)', 'Agility potion(4)':'Agility potion(3)',
  /* lists saved while gathers said Feathers (v1.76): the item is Feather */
  'Feathers':'Feather'
};
/* a generic tool counts as owned once this better version is */
const GENERIC_TOOL = {'Pickaxe':'Steel pickaxe', 'Axe':'Steel axe'};
const cleanName = name => name.replace(/['\u2019]/g, '').trim().replace(/\s+/g, ' ');
/* Backend item name format: exact item name, apostrophes dropped, spaces kept (Axeman's folly -> Axemans folly) */
function acquireName(name){ return cleanName(ACQUIRE_AS[name] || name); }
/* Lists saved before the item names were fixed: rewrite e.g. ACQUIRE:Pickaxe,1-1 to ACQUIRE:Bronze pickaxe,1-1 */
function fixAcquireRaw(raw){
  if(!/^ACQUIRE:/i.test(raw)) return raw;
  /* the food gather of lists made before v1.253: Thieving steals the cakes */
  if(/^ACQUIRE:Cake,[\d\s-]+$/i.test(raw.trim())) return FOOD_TASK;
  return raw.slice(0, 8) + raw.slice(8).split('&').map(part => {
    const i = part.indexOf(',');
    const n = (i < 0 ? part : part.slice(0, i)).trim();
    const old = Object.keys(ACQUIRE_AS).find(k => cleanName(k).toLowerCase() === n.toLowerCase());
    return old ? acquireName(old) + (i < 0 ? '' : part.slice(i)) : part;
  }).join('&');
}
/* Magic logs come from Wintertodt reward carts with only 50 Woodcutting (10-20 per logs roll),
   25 levels before an ironman could chop them. Ironmen take Wintertodt to 75 Firemaking (a quest
   cape requirement anyway), which should give enough reward rolls for the logs. */
ACQUIRE_ITEMS['Magic logs'].wt = {req:parseKV('WC:50,FM:75'), label:'Wintertodt to 75 Firemaking'};
function meetsReq(req, S){ for(const [s, v] of Object.entries(req)) if(lvl(S, s) < v) return false; return true; }
/* Use Wintertodt for this item instead of chopping? */
function viaWintertodt(name, S, o){
  const d = ACQUIRE_ITEMS[name];
  return !!(d && d.wt && !meetsReq(d.req, S));
}
/* Unlock quests a gather brings into the plan (Gather Quest Items on): a quest whose gatherable items need
   Children of the Sun first (dyes, Varlamore shop items) gets it planned ahead of it, so its gathers are made
   (the user, 2026-12-12). Planning only: a list without it isn't flagged, the quest gets those items itself. */
const GATHER_UNLOCKS = new Set(['QUEST:CHILDREN_OF_THE_SUN']);
const gatherPreCache = new Map();
function gatherPre(e){
  if(!e || e.type !== 'QUEST') return [];
  if(gatherPreCache.has(e.key)) return gatherPreCache.get(e.key);
  const out = [];
  for(const it of (IRON_QUEST_ITEMS[e.id] || [])){
    const d = ACQUIRE_ITEMS[it.name];
    if(d) for(const p of d.pre) if(GATHER_UNLOCKS.has(p) && p !== e.key && !out.includes(p)) out.push(p);
  }
  gatherPreCache.set(e.key, out);
  return out;
}
function canAcquire(name, S){
  const d = ACQUIRE_ITEMS[name];
  if(!d) return false;
  for(const [s, v] of Object.entries(d.req)) if(lvl(S, s) < v) return false;
  return d.pre.every(k => S.done.has(k));
}
/* What an ACQUIRE task can't gather yet at state S: [{item, needs}] (oak logs below 15 Woodcutting) */
function acquireBlocked(raw, S){
  const out = [];
  raw.slice(8).split('&').forEach(part => {
    const n = part.replace(/,.*$/, '').trim().toLowerCase();
    if(NOT_BUYABLE[n]){ out.push({item:part.replace(/,.*$/, '').trim(), never:NOT_BUYABLE[n]}); return; }
    const key = Object.keys(ACQUIRE_ITEMS).find(k => acquireName(k).toLowerCase() === n);
    if(!key) return;
    const d = ACQUIRE_ITEMS[key];
    const lv = Object.entries(d.req).filter(([sk, v]) => lvl(S, sk) < v).map(([sk, v]) => `${v} ${SKILL_LABEL(sk)}`);
    const q = d.pre.filter(k => !S.done.has(k)).map(k => DB[k] ? DB[k].name : k);
    if(lv.length || q.length) out.push({item:acquireName(key), needs:lv.concat(q).join(', ')});
  });
  return out;
}
const ACQUIRE_WHY = 'Gather for ';
const BIRDHOUSE_SEEDS = 'ACQUIRE:Potato seed,40-400&Hammerstone seed,40-400&Onion seed,40-400';
/* items per inventory when training uses them: the tool takes a slot (27 logs + tinderbox), cooking
   needs none, two-item recipes use half */
const INV_UNIT = {FIREMAKING:27, SMITHING:27, CRAFTING:27, MAGIC:27, COOKING:28, HERBLORE:14, FLETCHING:14};
/* XP an ironman earns gathering an item itself: [skill, XP each] */
const GATHER_XP = {
  'Logs':['WOODCUTTING',25], 'Oak logs':['WOODCUTTING',37.5], 'Willow logs':['WOODCUTTING',67.5], 'Maple logs':['WOODCUTTING',100],
  'Yew logs':['WOODCUTTING',175], 'Magic logs':['WOODCUTTING',250], 'Redwood logs':['WOODCUTTING',380],
  'Clay':['MINING',5], 'Copper ore':['MINING',17.5], 'Tin ore':['MINING',17.5], 'Iron ore':['MINING',35], 'Coal':['MINING',50],
  'Gold ore':['MINING',65], 'Granite':['MINING',50], 'Silver ore':['MINING',40], 'Mithril ore':['MINING',80],
  'Bronze bar':['SMITHING',6.2], 'Iron bar':['SMITHING',12.5], 'Silver bar':['SMITHING',13.7], 'Steel bar':['SMITHING',17.5],
  'Gold bar':['SMITHING',22.5], 'Mithril bar':['SMITHING',30],
  /* the backend makes molten glass from sand and soda ash at a furnace (it is sold in no shop), and
     glassblows items from banked molten glass */
  /* fletched by the backend's ACQUIRE: arrow shafts 5 XP a log (15 shafts), unstrung bows */
  'Arrow shaft':['FLETCHING',1 / 3], ...Object.fromEntries(FLETCH_BOWS.map(([n, , x]) => [n, ['FLETCHING', x]])),
  'Bow string':['CRAFTING',15],   /* flax spun on a spinning wheel */
  'Molten glass':['CRAFTING',20], 'Empty oil lamp':['CRAFTING',25], 'Empty fishbowl':['CRAFTING',42.5],
  'Unpowered orb':['CRAFTING',52.5], 'Lantern lens':['CRAFTING',55], 'Empty light orb':['CRAFTING',70],
  /* cooked fish: the backend buys the raw fish from a shop and cooks it (XP per fish that comes out cooked) */
  'Shrimps':['COOKING',30], 'Sardine':['COOKING',40], 'Herring':['COOKING',50], 'Mackerel':['COOKING',60], 'Cod':['COOKING',75],
  'Tuna':['COOKING',100], 'Bass':['COOKING',130]
};
/* What the bot makes an item from. It stops on an ACQUIRE for one whose materials aren't banked (a silver bar with no
   silver ore: the user, 2026-12-30), so each material gets its own gather first (materialsFirst): [material, how many
   each, 'half' (half of it is lost: iron smelts without a ring of forging, burnt fish) or 'tool' (kept, one does)].
   Only what the bot can gather is listed: an amulet also takes a ball of wool, and the potions a second
   ingredient. Molten glass isn't here: the bot buys its sand and soda ash as part of making it. */
const MADE_FROM = {
  'Bronze bar':[['Copper ore', 1], ['Tin ore', 1]], 'Iron bar':[['Iron ore', 2, 'half']], 'Silver bar':[['Silver ore', 1]],
  'Steel bar':[['Iron ore', 1], ['Coal', 2]], 'Gold bar':[['Gold ore', 1]], 'Mithril bar':[['Mithril ore', 1], ['Coal', 4]],
  'Gold ring':[['Ring mould', 1, 'tool'], ['Gold bar', 1]],
  'Sapphire amulet':[['Amulet mould', 1, 'tool'], ['Sapphire', 1], ['Gold bar', 1]],
  'Attack potion':[['Vial of water', 1], ['Guam leaf', 1], ['Eye of newt', 1]], 'Antipoison':[['Vial of water', 1], ['Marrentill', 1]],
  'Restore potion':[['Vial of water', 1], ['Harralander', 1]], 'Defence potion':[['Vial of water', 1]], 'Agility potion(4)':[['Vial of water', 1]],
  'Shrimps':[['Raw shrimps', 2, 'half']], 'Tuna':[['Raw tuna', 2, 'half']], 'Bass':[['Raw bass', 2, 'half']],
  ...Object.fromEntries(FLETCH_BOWS.map(([n]) => { const w = n.match(/^(Oak|Willow|Maple|Yew|Magic) /); return [n, [[w ? w[1] + ' logs' : 'Logs', 1]]]; }))
};
const MADE_BY_ID = Object.fromEntries(Object.entries(MADE_FROM).map(([n, m]) => [acquireName(n).toLowerCase(), {name:n, from:m}]));
/* the materials for n of an item (by its backend name): use, what it takes on average, and get, what is gathered (a
   few spare where half is lost, so one unlucky run doesn't stop the bot) */
function materialsFor(id, n){
  return ((MADE_BY_ID[id] || {}).from || []).map(([name, per, kind]) => ({name, id:acquireName(name).toLowerCase(), tool:kind === 'tool', half:kind === 'half',
    use:per * n, get:kind === 'tool' ? 1 : kind === 'half' ? per * n + Math.ceil(2 * Math.sqrt(per * n)) : per * n}));
}
/* minutes to mine an ore, and to smelt a bar (banking included) */
const ORE_MIN = {'copper ore':0.075, 'tin ore':0.075, 'iron ore':0.1, 'silver ore':0.15, 'gold ore':0.15, 'coal':0.125, 'mithril ore':0.45};
const SMELT_MIN = 0.05;
/* Giants' Foundry on an ironman: the crucible takes 28 bars of one metal or two (OSRS Wiki), and each task
   gets its bars gathered right before it (the bot mines and smelts them: one ACQUIRE), at most steel:
   iron and steel from 30 Smithing and 30 Mining (coal), else bronze and iron (15). The task names the alloy
   (MINIGAME:GF:50:IRON_STEEL; the backend forces it that way, like its STEEL_MITHRIL example), so it uses
   the gathered bars; without it an ironman's task picks from what the bank has.
   A bar can only go in at the level that smelts it, so a task that starts below 30 uses bronze and iron
   all the way. Before, nothing was gathered: the bot melted what metal the bank had (the iron chainbodies
   bought for Black Knights' Fortress, 2 bars each), whose ACQUIRE then bought them again, in a loop.
   XP a bar, cautious: about 2,400 a bronze and iron sword at the first moulds (the wiki's lowest tier),
   about 6,000 an iron and steel one (the wiki has 9,400 at 81 Smithing with the best moulds); 10% spare
   on top, in whole crucibles. Bars left over stay banked, so no gather drops below what it keeps. */
const GF_BARS = [[['Iron bar', 'Steel bar'], 215, 'IRON_STEEL'], [['Bronze bar', 'Iron bar'], 85, 'BRONZE_IRON']];
/* Quest gear the crucible takes, by the bars of its metal: an item counts as its bar cost less 1 (OSRS Wiki),
   so only 2+ bar items (chainbody 3, longsword and full helm 2, warhammer and platelegs 3, platebody 5); a
   bronze med helm, steel dagger or mace (1 bar) can't go in. Gear an ACQUIRE bought stays banked (the gather
   keeps its min, or buys it again), so a Foundry task after it might melt it into its alloy. */
const GF_MELT = {'Iron chainbody':'Iron bar', 'Steel longsword':'Steel bar', 'Steel warhammer':'Steel bar', 'Steel full helm':'Steel bar',
  'Steel platebody':'Steel bar', 'Steel platelegs':'Steel bar'};
/* Ironman: Giants' Foundry before the quest gear it could melt is bought. For each quest that first needs such
   gear while a Foundry task of that metal comes later, the quest (with the tasks up to there that need it,
   or its XP) moves to just after the last of those Foundry tasks, or else the Foundry task moves to just
   before the quest; a move is kept only when it leaves no more tasks unmet and the list at most 3% slower. Run on the list before its gathers are made, so each gather goes
   where its quest ends up. */
function foundryBeforeGear(list, start, o){
  const isGF = t => { const p = parseRaw(t.raw); return p.kind === 'ACTIVITY' && p.methodId === 'GF' && !!p.level; };
  if(!list.some(isGF)) return list;
  let cur = list, s0 = simulate(cur, start, o);
  /* up to 3% slower: keeping the gear out of the crucible is worth some time */
  /* and no task short of more than before (a total alone let Bone Voyage lose its Dig Site while
     something else was fixed) */
  const ok = cand => {
    const s1 = simulate(cand, start, o);
    if(s1.issues > s0.issues || s1.total > s0.total * 1.03 + 10) return false;
    const had = new Map(cur.map((t, i) => [t, s0.rows[i].issues.length]));
    if(cand.some((t, i) => s1.rows[i].issues.length > (had.get(t) || 0))) return false;
    cur = cand; s0 = s1; return true;
  };
  /* the bars a Foundry task at i uses: iron and steel from 30 Smithing and 30 Mining, else bronze and iron */
  const metals = i => { const st = s0.states[i]; return st && lvl(st, 'SMITHING') >= 30 && lvl(st, 'MINING') >= 30 ? ['Iron bar', 'Steel bar'] : ['Bronze bar', 'Iron bar']; };
  for(let guard = 0; guard < 40; guard++){
    let moved = false;
    const first = {};   /* gear item -> index of the first quest that needs it (not done before the list) */
    cur.forEach((t, i) => { const p = parseRaw(t.raw); if(p.kind !== 'QUEST' || !p.entry || start.done.has(p.key)) return;
      for(const it of IRON_QUEST_ITEMS[p.entry.id] || []) if(GF_MELT[it.name] && first[it.name] === undefined) first[it.name] = i; });
    for(const [name, q] of Object.entries(first)){
      const late = cur.map((t, i) => i).filter(i => i > q && isGF(cur[i]) && lvl(s0.states[i], 'SMITHING') < parseRaw(cur[i].raw).level && metals(i).includes(GF_MELT[name]));
      if(!late.length) continue;
      /* the quest goes with the tasks after it, up to the Foundry, that need it (Recruitment Drive needs Black
         Knights' Fortress) */
      const f = late[late.length - 1], keys = new Set(), go = new Set();
      /* a task that goes takes the quests after it that need it (Bone Voyage goes with its Dig Site) */
      const take = j0 => {
        go.add(j0); const k0 = parseRaw(cur[j0].raw).key; if(k0) keys.add(k0);
        for(let j = j0 + 1; j <= f; j++){
          if(go.has(j)) continue;
          const p = parseRaw(cur[j].raw), e = p.entry;
          if(e && p.key && [...(e.pre || []), ...(o.mode === 'iron' ? e.ipre || [] : [])].some(k => keys.has(k))){ go.add(j); keys.add(p.key); }
        }
      };
      take(q);
      /* and with the tasks in between that the move leaves unmet (The Dig Site wants Recruitment Drive's
         Herblore XP), as long as no Foundry task has to go too */
      const bad0 = new Set(cur.filter((t, i) => s0.rows[i].issues.length));
      let done = false;
      for(let tries = 0; tries < 12 && !done; tries++){
        const idx = [...go].sort((x, y) => x - y);
        const cand = cur.slice(0, q).concat(cur.slice(q, f + 1).filter((t, k) => !go.has(q + k)), idx.map(j => cur[j]), cur.slice(f + 1));
        if(ok(cand)){ done = true; break; }
        const s1 = simulate(cand, start, o);
        const add = cand.filter((t, i) => s1.rows[i].issues.length && !bad0.has(t)).map(t => cur.indexOf(t)).filter(j => j > q && j <= f && !go.has(j));
        if(!add.length || add.some(j => isGF(cur[j]))) break;
        add.forEach(take);
      }
      if(done){ moved = true; break; }
      if(late.length === 1 && ok(cur.slice(0, q).concat([cur[f]], cur.slice(q, f), cur.slice(f + 1)))){ moved = true; break; }
    }
    if(!moved) break;
  }
  return cur;
}
const GF_GEAR_RE = /( \| )?the bank holds [^|]* buys it again/g;
const GF_SMELT_XP = {'Bronze bar':6.2, 'Iron bar':12.5, 'Steel bar':17.5};
const gfBars = S => GF_BARS.find(([b]) => b.every(n => canAcquire(n, S))) || null;
/* the sim: a Foundry task uses banked bars for its XP, the best pair first */
function consumeGF(S, level){
  if(!S.items) return;
  let gain = xpFor(level) - S.xp.SMITHING;
  for(const [bars, per] of GF_BARS){
    if(gain <= 0) break;
    const ids = bars.map(n => n.toLowerCase());
    if(ids.some(id => !(S.items[id] > 0))) continue;
    const k = Math.min(Math.ceil(gain / per / ids.length - 1e-9), ...ids.map(id => S.items[id]));
    ids.forEach(id => S.items[id] -= k);
    gain -= k * ids.length * per;
  }
}
const isBar = id => !!MADE_BY_ID[id] && / bar$/.test(id);
/* Ironman Cooking 1 to 35 (then the Mess hall): raw fish bought at Frankie's Fishing Emporium (Port
   Piscarilius, OSRS Wiki) with ACQUIRE, then cooked with SKILL:COOKING:<level>:BANK (cooks the raw food in
   the bank, stops at the level): [raw name, XP, Cooking from, to, price, stop-burn level on a fire].
   The best fish the level allows: sardine, herring from 5, mackerel from 10, cod from 18 (75 XP for 10
   coins). Each stage buys enough for its level with a cautious burn rate plus 10% spare, so its cook never
   runs out (and restocks) before the level; spares are cooked by the next stage. Prices rise 1% of the
   base price per fish bought below the shop's stock (OSRS Wiki: sardine 500, herring 250, mackerel 250,
   cod 100 a world), so 470 cod (about 5 worlds) cost about 15 each, not 10: fishCost counts that.
   [raw name, XP, Cooking from, to, price, stop-burn level, stock a world] */
const COOK_FISH = [['Raw sardine', 40, 1, 5, 10, 38, 500], ['Raw herring', 50, 5, 10, 10, 41, 250], ['Raw mackerel', 60, 10, 18, 15, 45, 250], ['Raw cod', 75, 18, 35, 10, 51, 100]];
const COOK_FISH_IDS = new Set(COOK_FISH.map(f => f[0].toLowerCase()));
const COOK_TOP = 35;
/* raw fish bought on top of a band's estimate: a bank cook stopped short of 18 Cooking for want of mackerel
   (In Aid of the Myreque's raw mackerel was taken from the same bank), so 25 more (the user, 2026-12-10);
   it ran out once more, so 45 (the user, 2026-12-17) */
const COOK_FISH_EXTRA = {'Raw mackerel':45};
/* coins for n of a fish, each world's stock bought out from full (whole coins, the price floored) */
function fishCost(price, stock, n){
  let c = 0;
  for(let i = 0; i < n; i++) c += Math.floor(price * (1 + 0.01 * (i % stock)));
  return c;
}
/* coins banked before the fish buy, as a share of its estimated cost (the user, 2026-12-09: 1.3 to 1.4x is
   safe; an account ran out with 11,000 banked after charter ships, about 2,400 a trip, ate its coins, so
   the bot no longer charters) */
const FISH_COIN_SPARE = 1.35;
/* share of fish cooked (not burnt) at a level: about half at the fish's level, all at its stop-burn level */
const cookSuccess = (l, from, stop) => Math.max(0.45, Math.min(1, 0.45 + 0.55 * (l - from) / Math.max(1, stop - from)));
/* Ironman Crafting past 20: the best glass item to blow per level band [item, XP, from, to] (OSRS Wiki).
   Vials (33) are left out: quests gather vials too. */
const GLASS_TIERS = [['Empty oil lamp', 25, 20, 42], ['Empty fishbowl', 42.5, 42, 46], ['Unpowered orb', 52.5, 46, 49],
  ['Lantern lens', 55, 49, 87], ['Empty light orb', 70, 87, 99]];
const GLASS_IDS = new Set(GLASS_TIERS.map(g => g[0].toLowerCase()));
const GLASS_WHY = 'Crafting (glassblowing): ';
/* earlier builds' unstrung-longbow gathers for Fletching 10-20 (now logs and a Fletching task): dropped */
const UNSTRUNG_WHY = 'Fletching (unstrung bows): ';
/* minutes an ACQUIRE task takes, for the gathers that are training: about 1,500 molten glass made and
   1,750 items blown an hour */
function acquireMinutes(S, raw){
  let t = 0;
  raw.slice(8).split('&').forEach(part => {
    const m = part.match(/^(.*),\s*(\d+)\s*(?:-\s*(\d+))?$/);
    if(!m) return;
    const id = m[1].trim().toLowerCase(), min = parseInt(m[2], 10) || 0, max = Math.max(min, parseInt(m[3] || m[2], 10) || 0);
    const have = (S.items || {})[id] || 0;
    if(have >= min) return;
    if(id === 'molten glass') t += (max - have) / 1500 * 60;
    /* a bar's smelting, and mining whatever ore isn't banked yet */
    else if(isBar(id)) t += (max - have) * SMELT_MIN + materialsFor(id, max - have).reduce((a, x) => a + Math.max(0, x.use - ((S.items || {})[x.id] || 0)) * ORE_MIN[x.id], 0);
    else if(ORE_MIN[id]) t += (max - have) * ORE_MIN[id];
    else if(GLASS_IDS.has(id)) t += (max - have) / 1750 * 60;
    else if(COOK_FISH_IDS.has(id)) t += (max - have) / 2000 * 60;   /* buying (cooking is the Cooking task's time) */
    /* chopping the logs and fletching them: about 4,000 arrow shafts or 250 unstrung bows an hour */
    else if(id === 'arrow shaft') t += (max - have) / 4000 * 60;
    else if(FLETCH_BOW_IDS.has(id)) t += (max - have) / 250 * 60;
    else if(id === 'dragon bones') t += (max - have) / 40 * 60;   /* safespotting blue dragons: about 40 bones an hour (a guess) */
  });
  return t;
}
/* Motherlode Mine: every pay-dirt becomes one ore, rolled by Mining level from the best ore down
   (OSRS Wiki pay-dirt chart: [ore, level, low, high, bonus XP]); coal when every roll fails.
   Each pay-dirt gives 60 XP plus the ore's bonus XP. */
const MLM_ORES = [['Runite ore',85,-20,5,75], ['Adamantite ore',70,-90,50,45], ['Mithril ore',55,-19,90,30], ['Gold ore',40,-40,126,15]];
function mlmYield(l){
  const ores = {};
  let rest = 1, bonus = 0;
  for(const [n, req, lo, hi, bx] of MLM_ORES){
    if(l < req) continue;
    const p = Math.max(0, Math.min(1, (1 + Math.floor(lo * (99 - l) / 98 + hi * (l - 1) / 98 + 0.5)) / 256));
    const q = rest * p;
    ores[n] = q; bonus += q * bx; rest -= q;
  }
  ores.Coal = rest; bonus += rest * 15;
  return {ores, xp:60 + bonus};
}
/* Ores Motherlode Mine training to `target` puts in the bank */
function mlmOres(S, target){
  if(!S.items) S.items = {};
  const from = S.xp.MINING, to = xpFor(target), add = {};
  for(let l = lvlOf(from); l < target; l++){
    const gain = Math.min(to, XP[l + 1]) - Math.max(from, XP[l]);
    if(gain <= 0) continue;
    const y = mlmYield(l), dirt = gain / y.xp;
    for(const [n, f] of Object.entries(y.ores)) add[n] = (add[n] || 0) + dirt * f;
  }
  for(const [n, q] of Object.entries(add)){ const id = n.toLowerCase(); S.items[id] = (S.items[id] || 0) + Math.floor(q); }
}
/* Apply an ACQUIRE:Item,min-max(&...) task the way the backend runs it: it only triggers when the
   bank holds less than min, then gathers up to max. Stock is tracked so XP is only counted for what
   is actually gathered. */
function acquireXp(S, raw){
  if(!S.items) S.items = {};
  raw.slice(8).split('&').forEach(part => {
    const m = part.match(/^(.*),\s*(\d+)\s*(?:-\s*(\d+))?$/);
    if(!m) return;
    const id = m[1].trim().toLowerCase();
    const min = parseInt(m[2], 10) || 0, max = Math.max(min, parseInt(m[3] || m[2], 10) || 0);
    const have = S.items[id] || 0;
    if(have >= min) return;   /* enough banked: the task does nothing */
    S.items[id] = max;
    /* made from banked materials; a bar's ore that isn't banked is mined for it (lists from before each ore had its
       own gather) */
    for(const x of materialsFor(id, max - have)){
      if(x.tool) continue;
      const got = Math.min(S.items[x.id] || 0, x.get);
      if(got) S.items[x.id] -= got;
      if(isBar(id) && got < x.use) S.xp.MINING += (x.use - got) * GATHER_XP[x.name][1];
    }
    const name = Object.keys(GATHER_XP).find(k => acquireName(k).toLowerCase() === id);
    if(!name) return;
    const [s, x] = GATHER_XP[name];
    S.xp[s] += (max - have) * x;
    /* glassblown items use up banked molten glass */
    if(GLASS_IDS.has(id)) S.items['molten glass'] = Math.max(0, (S.items['molten glass'] || 0) - (max - have));
  });
}
/* Tools a quest hands out, kept afterwards: Pandemonium's hammer and saw come from crates at the Port Sarim
   shipyard during the quest (OSRS Wiki), so a 0-coin account buys nothing for it */
const QUEST_GIVES = {PANDEMONIUM:{'Hammer':1, 'Saw':1}};
/* A quest uses up its items (tools are kept) */
function consumeQuestItems(S, entry){
  if(!S.items) return;
  for(const [n, q] of Object.entries(QUEST_GIVES[entry.id] || {})){ const id = n.toLowerCase(); S.items[id] = Math.max(S.items[id] || 0, q); }
  for(const it of (IRON_QUEST_ITEMS[entry.id] || [])){
    if(it.name === 'Coins' || TOOL_ITEMS.has(it.name)) continue;
    const id = acquireName(it.name).toLowerCase();
    if(S.items[id]) S.items[id] = Math.max(0, S.items[id] - it.qty);
  }
  /* a quest that fights eats banked food */
  if(fightsIn(entry)) eatFood(S, FOOD_PER_FIGHT);
}
/* Training a skill that uses supplies uses up banked ones: gain / XP-each of them. Items worth the
   same XP each are used together (herb + secondary + vial); otherwise the best go first (willow logs
   before leftover oak logs), the way the bot picks them. */
let CONSUMES = null;
function consumesMap(){
  if(!CONSUMES){
    CONSUMES = {};
    const put = (sk, n, x) => { const m = CONSUMES[sk] = CONSUMES[sk] || {}; const id = acquireName(n).toLowerCase(); m[id] = Math.max(m[id] || 0, x); };
    for(const [k, def] of Object.entries(SUPPLIES)) (def.items || []).forEach(([n, per]) => put(k.split('|')[0], n, per));
    FM_LOGS.forEach(l => put('FIREMAKING', l[0], l[3]));
    put('FLETCHING', 'Logs', 10);   /* Fletching 10-20: longbows (u) from logs */
  }
  return CONSUMES;
}
function consumesItem(skill, id){ const m = consumesMap()[skill]; return !!(m && m[id]); }
function consumeTraining(S, skill, gain){
  if(!S.items || !(gain > 0)) return;
  /* combat training eats banked food (COMBAT_FOOD_PER_HOUR) */
  if(eatsFood(skill)) eatFood(S, combatFoodFor(skill, S.xp[skill], S.xp[skill] + gain));
  /* ironman Prayer uses up the banked blessed bone shards first (5 XP each): before, the shards were never
     used up, so 68,000 shards (about Prayer 59) looked like enough for :SHARDS tasks all the way to 85 */
  if(skill === 'PRAYER' && S.items['blessed bone shards'] > 0){
    const use = Math.min(S.items['blessed bone shards'], Math.ceil(gain / 5));
    S.items['blessed bone shards'] -= use;
    gain -= use * 5;
    if(gain <= 0) return;
  }
  /* ironman Herblore uses banked herbs: XP per herb by the potion made at each level */
  if(skill === 'HERBLORE' && S.items.herbs){
    let xp = S.xp.HERBLORE, left = gain;
    while(left > 0 && S.items.herbs > 0){
      const l = lvlOf(xp), m = METHODS.HERBLORE.find(x => x.stock && x.from <= l && l < x.to);
      if(!m) break;
      const step = Math.min(left, XP[Math.min(99, l + 1)] - xp || left);
      S.items.herbs = Math.max(0, S.items.herbs - step / m.stockPer);
      xp += step; left -= step;
    }
  }
  const m = Object.assign({}, consumesMap()[skill] || {});
  /* Crafting blows banked molten glass: the best glass item for each level, XP a glass by GLASS_XP */
  if(skill === 'CRAFTING' && S.items['molten glass'] > 0){
    let xp = S.xp.CRAFTING, left = gain;
    while(left > 0 && S.items['molten glass'] > 0){
      const l = lvlOf(xp), g = GLASS_XP.find(([, a, b]) => a <= l && l < b) || GLASS_XP[GLASS_XP.length - 1];
      const step = Math.min(left, (XP[Math.min(99, l + 1)] - xp) || left);
      S.items['molten glass'] = Math.max(0, S.items['molten glass'] - step / g[0]);
      xp += step; left -= step;
    }
    S.items['molten glass'] = Math.floor(S.items['molten glass'] + 1e-9);   /* whole glasses */
    gain = left;
    delete m['molten glass'];
  }
  /* an item is only used with the rest of its recipe in the bank (jugs of water make wine only with grapes) */
  for(const [k, def] of Object.entries(SUPPLIES)){
    if(k.split('|')[0] !== skill || (def.items || []).length < 2) continue;
    const ids = def.items.map(([n]) => acquireName(n).toLowerCase());
    if(ids.some(id => !(S.items[id] > 0))) ids.forEach(id => { if(m[id] && !Object.entries(SUPPLIES).some(([k2, d2]) => k2 !== k && k2.split('|')[0] === skill && (d2.items || []).length === 1 && acquireName(d2.items[0][0]).toLowerCase() === id)) delete m[id]; });
  }
  /* Firemaking burns the best banked logs each level allows: oak from 15 on, also when it starts below 15 (before,
     such a task burned normal logs all the way, the ones kept for later quests too) */
  if(skill === 'FIREMAKING'){
    let xp = S.xp.FIREMAKING;
    const end = xp + gain, used = {}, left$ = id => (S.items[id] || 0) - (used[id] || 0);
    while(xp < end){
      const l = lvlOf(xp), hi = Math.min(end, XP[Math.min(99, l + 1)] || end);
      let left = Math.max(1, hi - xp);
      for(const [n, fl, , x] of FM_LOGS.slice().reverse()){
        const id = n.toLowerCase();
        if(left <= 0) break;
        if(fl > l || left$(id) <= 0) continue;
        const k = Math.min(left$(id), left / x);
        used[id] = (used[id] || 0) + k; left -= k * x;
      }
      xp = hi;
    }
    for(const [id, u] of Object.entries(used)) S.items[id] = Math.max(0, S.items[id] - Math.ceil(u - 1e-9));
    return;
  }
  /* Fletching by level: headless arrows to 10 (a feather per XP, a log per 15 feathers, counted at the
     sizes gathered so nothing later relies on leftovers), longbows (u) from logs 10-20 (a log per 10 XP),
     stringing bows past 20 (the rest, below) */
  if(skill === 'FLETCHING'){
    const x0 = S.xp.FLETCHING, part = (a, b) => Math.max(0, Math.min(x0 + gain, b) - Math.max(x0, a));
    const use = (id, n) => { if(n > 0 && S.items[id]) S.items[id] = Math.max(0, S.items[id] - Math.ceil(n - 1e-9)); };
    const shafts = part(0, XP[10]), bows = part(XP[10], XP[20]);
    use('feather', shafts); use('logs', shafts / 15 + bows / 10);
    ['arrow shaft', 'feather', 'logs'].forEach(id => delete m[id]);
    gain = part(XP[20], Infinity);
  }
  /* anvil smithing uses each bar in its level band (bronze 1-15, iron 15-30...), the way the gathers size
     them: before, the bar tiers counted as one recipe (all of them banked or none used), so no bar was ever
     used up */
  if(skill === 'SMITHING'){
    const x0 = S.xp.SMITHING, tiers = SUPPLIES['SMITHING|Anvil smithing (Varrock west)'].items;
    tiers.forEach(([n]) => delete m[acquireName(n).toLowerCase()]);
    let used = 0;
    tiers.forEach(([, , a, b], ti) => {
      let xp = Math.max(0, Math.min(x0 + gain, XP[b] || Infinity) - Math.max(x0, XP[a]));
      /* the band's own bar, then lower bars still banked (bronze past 15 when no iron bars were smelted) */
      for(let j = ti; j >= 0 && xp > 0; j--){
        const id = acquireName(tiers[j][0]).toLowerCase(), per = tiers[j][1];
        if(!(S.items[id] > 0)) continue;
        const k = Math.min(S.items[id], Math.ceil(xp / per - 1e-9));
        S.items[id] -= k; xp -= k * per; used += k * per;
      }
    });
    gain = Math.max(0, gain - used);
  }
  /* gold bars give 56.2 XP only with goldsmith gauntlets (Family Crest) */
  if(skill === 'SMITHING' && m['gold ore'] && !S.done.has('QUEST:FAMILY_CREST')) m['gold ore'] = 22.5;
  const groups = new Map();
  Object.keys(S.items).filter(id => m[id] && S.items[id] > 0).forEach(id => { const x = m[id]; groups.set(x, (groups.get(x) || []).concat([id])); });
  let left = gain;
  for(const x of [...groups.keys()].sort((a, b) => b - a)){
    if(left <= 0) break;
    const ids = groups.get(x);
    const use = Math.min(Math.ceil(left / x), ...ids.map(id => S.items[id]));
    ids.forEach(id => { S.items[id] -= use; });
    left -= use * x;
  }
}
/* Firemaking logs: [name, Firemaking level, Woodcutting level, Firemaking XP each] */
const FM_LOGS = [['Logs',1,1,40], ['Oak logs',15,15,60], ['Willow logs',30,30,90], ['Maple logs',45,45,135], ['Yew logs',60,60,202.5], ['Magic logs',75,75,303.8]];
/* Vale Totems logs (OSRS Wiki, Vale Totems): [name, Fletching level, Woodcutting level, Fletching XP per log].
   A totem takes 5 logs of one kind (1 to build it, 4 bows to decorate it): oak 254.8 XP a totem, willow
   634.4, maple 1,007.2, yew 1,635.2, magic 3,103.6, redwood 3,787.2. The backend uses the best banked logs
   the level allows (then chops more), so ironmen gather them first. Normal logs can't be used. */
const VALE_LOGS = [['Oak logs',20,15,51], ['Willow logs',35,30,126.9], ['Maple logs',50,45,201.4], ['Yew logs',65,60,327], ['Magic logs',80,75,620.7], ['Redwood logs',90,90,757.4]];
const LOG_NAMES = new Set(FM_LOGS.concat(VALE_LOGS).map(l => l[0]));
/* the logs a training task burns or fletches: Firemaking (SKILL task) or Vale Totems */
const logTable = p => p.methodId === 'VALE' ? VALE_LOGS : p.kind === 'SKILL' && p.skill === 'FIREMAKING' ? FM_LOGS : null;
/* the log used at level l with Woodcutting wc: the best one both allow (Vale Totems below 20 Fletching: oak) */
function logAt(logs, l, wc){
  const ok = logs.filter(([, fl, wl]) => fl <= l && wl <= wc).pop();
  if(ok) return ok;
  return logs === VALE_LOGS && wc >= logs[0][2] ? logs[0] : null;
}
/* Vale Totems uses banked logs up, the best the Fletching level allows first */
function consumeVale(S, target){
  if(!S.items) return;
  let xp = S.xp.FLETCHING;
  const goal = xpFor(target), used = {};
  const left$ = id => (S.items[id] || 0) - (used[id] || 0);
  while(xp < goal){
    const l = lvlOf(xp), hi = Math.min(goal, XP[Math.min(99, l + 1)] || goal);
    let left = Math.max(1, hi - xp);
    const usable = VALE_LOGS.filter(([n, fl]) => (fl <= l || n === VALE_LOGS[0][0]) && left$(n.toLowerCase()) > 0).reverse();
    for(const [n, , , x] of usable){
      if(left <= 0) break;
      const id = n.toLowerCase(), use = Math.min(left$(id), left / x);
      used[id] = (used[id] || 0) + use; left -= use * x;
    }
    xp = hi;
  }
  for(const [id, u] of Object.entries(used)) S.items[id] = Math.max(0, S.items[id] - Math.ceil(u - 1e-9));
}
/* Supplies an ironman gathers for a plain SKILL training task: [{name, qty}].
   Firemaking uses the best log the account can both burn and chop at each point, crediting the
   Woodcutting XP from chopping as it goes. Other skills use the method's supplies that ACQUIRE can gather. */
function trainingSupplies(S, p, o, bridge, all){
  const T = cloneState(S);
  const startXp = T.xp[p.skill];
  if(xpFor(p.level) <= startXp) return [];
  const need = new Map(), madeXp = new Set();
  const add = (n, q) => need.set(n, (need.get(n) || 0) + q);
  const logs = logTable(p);
  /* ironman Prayer: blessed bone shards already banked (stealing valuables earlier in the list) are used
     first, 5 XP each, so they lower the dragon bones gathered */
  let shardXp = p.skill === 'PRAYER' ? ((T.items || {})['blessed bone shards'] || 0) * 5 : 0;
  for(let l = lvlOf(startXp); l < p.level; l++){
    const lo = Math.max(startXp, XP[l]), hi = XP[l + 1];
    if(hi <= lo) continue;
    let gain = hi - lo;
    if(shardXp > 0){ const u = Math.min(shardXp, gain); shardXp -= u; gain -= u; if(gain <= 0) continue; }
    const m = logs === VALE_LOGS ? null : bestMethod(p.skill, l, T, o, !!all, true);   /* costs (all): quest unlocks may be re-added later */
    if(logs !== VALE_LOGS && (!m || !m.gp)) continue;   /* gp-free methods need nothing gathered */
    if(p.skill === 'FLETCHING' && p.kind === 'SKILL'){
      /* below 10 the task cuts arrow shafts from banked logs and feathers them into headless arrows
         (SKILL:FLETCHING:10; an ACQUIRE for the shafts themselves doesn't work). It stops when the feathers
         run out (4 to 9 on one account, 7 logs still banked), so the feathers are sized at one per XP
         (the shafts' own XP left over as margin) and the logs at one per 15 feathers (15 shafts a log),
         chopped first with their Woodcutting XP; 10-20 the task fletches chopped logs into longbows (u), 10 XP a log (no bow
         strings); past 20 stringing: the best unstrung bow the level allows, fletched by ACQUIRE (its XP)
         and strung by the task (the same XP again), one bow string each */
      if(l < 10){ add('Feather', gain); add('Logs', gain / 15); T.xp.WOODCUTTING += gain / 15 * GATHER_XP.Logs[1]; }
      else if(l < 20){ add('Logs', gain / 10); T.xp.WOODCUTTING += gain / 10 * GATHER_XP.Logs[1]; }
      else { const b = FLETCH_BOWS.filter(([, fl]) => fl <= l).pop(), n = gain / (2 * b[2]); add(b[0], n); add('Bow string', n); madeXp.add(b[0]); }
      continue;
    }
    if(logs){
      /* logs: the best the level and Woodcutting allow, chopped as it goes (Woodcutting XP) */
      const log = logAt(logs, l, lvl(T, 'WOODCUTTING'));
      if(!log) continue;
      const q = gain / log[3];
      add(log[0], q);
      T.xp.WOODCUTTING += q * GATHER_XP[log[0]][1];
      continue;
    }
    const def = SUPPLIES[p.skill + '|' + m.label];
    if(!def) continue;
    (def.items || []).forEach(([n, per, a, b]) => {
      if(a !== undefined && !(l >= a && l < (b || 99))) return;
      /* a bar the gather can't smelt yet (iron bars below 15 Smithing): the best lower bar it can (bronze
         bars on to 20) */
      if(!all && def.made && a !== undefined && !canAcquire(n, T)){
        const lower = def.items.filter(x => x[2] !== undefined && x[2] < a && canAcquire(x[0], T)).pop();
        if(lower){ n = lower[0]; per = lower[1]; }
      }
      const made = (def.made || {})[n] || 0;
      if(made) madeXp.add(n);
      if(all || canAcquire(n, T)) add(n, gain / (per + made));
    });
  }
  /* Firemaking reaching a better log's level: if Woodcutting is still short of chopping it, chop a
     few extra of the current log so the next task can switch straight away (logs to 15 Woodcutting
     for oaks at 15, not normal logs up to 30). Only when more Firemaking training follows. */
  let br = null;
  if(logs && bridge){
    const wc = lvl(T, 'WOODCUTTING');
    const cur = logs.filter(([, fl, wl]) => fl < p.level && wl <= wc).pop();
    const next = logs.filter(([, fl]) => fl <= p.level).pop();
    if(cur && next && next !== cur && next[2] > wc && need.has(cur[0])){
      const extra = Math.ceil((xpFor(next[2]) - T.xp.WOODCUTTING) / GATHER_XP[cur[0]][1]);
      add(cur[0], extra);
      br = {name:cur[0], extra, wc:next[2], log:next[0]};
    }
  }
  return [...need.entries()].map(([name, q]) => ({name, qty:Math.ceil(q), made:madeXp.has(name), bridge:br && br.name === name ? br : null})).filter(x => x.qty > 0);
}
/* Skill levels an ironman still needs to gather this quest's items itself (ACQUIRE), e.g. 15 Mining
   for Doric's Quest's iron ore. Items behind an unfinished quest (gems need Shilo Village) are left
   to the quest. If the training would take longer than o.gatherMaxMin (default 5h), nothing is
   returned and the quest handles its own items. */
function gatherNeeds(e, S, o){
  if(!o.gatherReqs || !e || e.type !== 'QUEST' || S.done.has(e.key)) return [];
  const need = {}, item = {};
  let viaWt = false;
  for(const it of (IRON_QUEST_ITEMS[e.id] || [])){
    const d = ACQUIRE_ITEMS[it.name];
    if(!d || !d.pre.every(k => S.done.has(k))) continue;
    /* ironmen: herbs and potions come from herb runs, so a gather that needs Herblore never pulls
       Herblore training forward before the runs are going (Herblore is trained late on banked herbs) */
    if(o.mode === 'iron' && d.req.HERBLORE && !(S.bg && S.bg['REPEATING:HERB_RUNS'])) continue;
    const wt = viaWintertodt(it.name, S, o);
    let req = wt ? d.wt.req : d.req;
    /* Wintertodt route: get 50 Woodcutting first so every game after it can roll magic logs */
    if(wt && lvl(S, 'WOODCUTTING') < (d.wt.req.WOODCUTTING || 0)) req = {WOODCUTTING:d.wt.req.WOODCUTTING};
    for(const [s, v] of Object.entries(req)) if(lvl(S, s) < v && v > (need[s] || 0)){
      need[s] = v; item[s] = wt ? `${it.name} (${d.wt.label})` : it.name; if(wt) viaWt = true;
    }
  }
  if(o.defPure) delete need.DEFENCE;
  const skills = Object.keys(need);
  if(!skills.length) return [];
  let t = 0;
  for(const s of skills){ const m = reqTrainMinutes(S, s, need[s], o); if(!isFinite(m)) return []; t += m; }
  /* the Wintertodt route is wanted anyway (quest cape Firemaking), so it is not capped */
  if(!viaWt && t > (o.gatherMaxMin || 300)) return [];
  return skills.map(s => ({t:'skill', skill:s, need:need[s], have:lvl(S, s), gather:item[s]}));
}
/* Ironman: put an ACQUIRE task for each gatherable quest item right before its quest.
   min = max = the amount the quest needs, so the bot only gathers what is missing.
   Tools are gathered once. Runs again from scratch each time (earlier auto tasks are removed). */
function addAcquires(list, start, o){
  let birdSeeds = false;
  /* ironman glassblowing tasks go back to the Crafting task they were made from, and are made again */
  const seenGlass = new Set();
  /* rows this pass makes itself (coins, hardcore safety, food, a gather's level): dropped here and made again */
  const remade = w => [GP_WHY, UNSTRUNG_WHY, HC_WHY, FOOD_WHY, LEVEL_WHY].some(x => (w || '').startsWith(x));
  list = list.flatMap(t => {
    /* a quest of the list's own that was pulled forward for one of those stays in the list */
    if(t.own !== undefined){ const {own, ...rest} = t; return [remade(t.why) ? Object.assign(rest, {why:own}) : rest]; }
    if(!t.glass) return [t];
    if(seenGlass.has(t.glass.id)) return [];
    seenGlass.add(t.glass.id);
    return [{raw:t.glass.raw, why:t.glass.why}];
  });
  const bare = l => l.filter(t => !((t.raw.toUpperCase().startsWith('ACQUIRE:') || t.raw.toUpperCase().startsWith('MINIGAME:WINTERTODT:')) && (t.why || '').startsWith(ACQUIRE_WHY))
    && !remade(t.why));
  const base = bare(list);
  if(o.mode !== 'iron'){
    /* no gathers wanted: the Thieving for the cakes stays as plain training when a task after it needs the level
       (listMode: the account the list is for, when only its gathers are switched off) */
    if(!list.some(t => (t.why || '').startsWith(FOOD_WHY))) return base;
    const own = bare(list.map(t => (t.why || '').startsWith(FOOD_WHY) ? Object.assign({}, t, {why:`Thieving ${parseRaw(t.raw).level}, which later tasks need`}) : t));
    const as = Object.assign({}, o, {mode:o.listMode || o.mode}), unmet = l => simulate(l, start, as).issues;
    return unmet(own) < unmet(base) ? own : base;
  }
  base.splice(0, base.length, ...foundryBeforeGear(base, start, o));
  const S = cloneState(start);
  const out = [];
  /* the coin balance as each task went in (for mergeGather: a gather moved earlier must be affordable there) */
  const balAt = [];
  out.push = (...a) => { a.forEach(t => { balAt.push(coins); eats(parseRaw(t.raw)); }); return Array.prototype.push.apply(out, a); };
  const gotTool = new Set();
  const userAcq = new Set(base.filter(t => t.raw.toUpperCase().startsWith('ACQUIRE:')).map(t => t.raw.toUpperCase()));
  let wtWithWc = false;
  /* ironman plan that trains Cooking: 1-35 is done before any raw quest food is bought (see cookEarly) */
  const cookPlanned = o.mode === 'iron' && base.some(t => { const q = parseRaw(t.raw); return q.kind === 'SKILL' && q.skill === 'COOKING' && q.mod !== 'BANK' && q.level > lvl(start, 'COOKING'); });
  /* Cooking on bought fish always goes to 35, its top (the user, 2026-12-09): all the raw fish are bought
     in one ACQUIRE, so it never fires again for a later Cooking need (32 for the Cooks' Guild's redberry
     pie, 35 for others) */
  const cookTo = COOK_TOP;
  let cookEarlyDone = false;   /* Wintertodt already played at 50+ Woodcutting (reward carts can give magic logs) */
  /* ---- Coins and steel tools ----
     Steel tools are the best value upgrade for an ironman (usable at 6). Coins are tracked through the
     list: a fresh account starts with 25, the iron starter leaves plenty, quests pay their rewards.
     When a tool is due and coins are short, quick coin quests go first: Ernest the Chicken (300, Draynor)
     and X Marks the Spot (200, Lumbridge), then Sheep Herder (3,100; the bot wants 1,250 coins banked to start it).
     None are pulled in for coins any more (COIN_QUESTS): Pandemonium and Sailing port tasks make them. */
  let coins = o.startCoins === undefined ? 25 : o.startCoins;
  const coinKeys = new Set(base.filter(t => isCoinWhy(t.why)).map(t => parseRaw(t.raw).key));
  /* the same item for the next few quests in the list, so one gathering trip covers them; stops at
     training that would use the item up. Kept to the next LATER_QUESTS quests so an early account is
     not sent to buy or gather for the whole quest list at once. */
  const LATER_QUESTS = 10;
  const laterNeed = (name, from, most = Infinity) => {
    const id = acquireName(name).toLowerCase();
    const seenQ = new Set();
    let n = 0;
    for(let j = from; j < base.length; j++){
      const q = parseRaw(base[j].raw);
      if(q.kind === 'SKILL' && q.skill && consumesItem(q.skill, id) && !(q.skill === 'FLETCHING' && id === 'logs' && !(q.level > 10))) break;   /* Fletching to 10 uses no logs */
      if(q.methodId === 'VALE' && VALE_LOGS.some(l => l[0].toLowerCase() === id)) break;
      if(q.kind !== 'QUEST' || !q.entry || S.done.has(q.key) || seenQ.has(q.key)) continue;
      if(seenQ.size >= LATER_QUESTS) break;
      seenQ.add(q.key);
      for(const it of (IRON_QUEST_ITEMS[q.entry.id] || [])) if(it.name === name && !it.trip){ if(n + it.qty > most) return n; n += it.qty; }
    }
    return n;
  };
  let pos = 0;   /* index in base of the task being placed */
  const stock = name => (S.items || {})[acquireName(name).toLowerCase()] || 0;
  /* the minimum each gather keeps banked (its ACQUIRE fires again below it): quests and training only
     count on what is banked above it */
  const kept = {};
  const spare = name => stock(name) - (kept[acquireName(name).toLowerCase()] || 0);
  /* how many more of an item its gather gets for the quests ahead: mind runes a few quests at a time (a whole
     list's would cost more than the first gather has coins for) */
  const laterFor = it => laterNeed(it.name, pos + 1, it.name === STRIKE_RUNE ? Math.max(0, STRIKE_BATCH - it.qty) : Infinity);
  /* what gathering every item costs for a quest with ironman extras (IRON_EXTRA_ITEMS), 0 for a quest without
     any, and which of them (words) */
  const extraCost = id => {
    let cost = 0;
    const buys = new Set();
    for(const it of IRON_EXTRA_ITEMS[id] ? IRON_QUEST_ITEMS[id] : []){
      if(!canAcquire(it.name, S)) continue;
      const n = TOOL_ITEMS.has(it.name) ? (gotTool.has(it.name) || stock(it.name) ? 0 : 1) : spare(it.name) >= it.qty ? 0 : it.qty + 1 + (it.trip ? 0 : laterFor(it));
      if(!n) continue;
      cost += (SHOP_PRICE[it.name] || 0) * n;
      buys.add(it.name === STRIKE_STAFF ? 'a staff of air' : / rune$/.test(it.name) ? 'runes' : /recoil/.test(it.use || '') ? 'rings of recoil' : 'items');
    }
    const w = [...buys], first = ['rings of recoil', 'a staff of air', 'runes', 'items'].filter(x => w.includes(x));
    return {cost, words:first.length > 1 ? `${first.slice(0, -1).join(', ')} and ${first[first.length - 1]}` : first[0]};
  };
  /* a quest item the bot makes, after what it's made from (MADE_FROM): bought or made parts here, with their coins;
     ores and logs go in at the end (materialsFirst) */
  const withParts = (p, it) => {
    const id = acquireName(it.name).toLowerCase();
    if(!MADE_BY_ID[id] || isBar(id) || !canGet(p, it) || spare(it.name) >= it.qty) return [it];
    return materialsFor(id, it.qty + 1 + laterFor(it)).filter(x => !LOG_NAMES.has(x.name)).map(x => ({name:x.name, qty:x.get, sure:!canAcquire(it.name, S), use:`the ${it.name.toLowerCase().replace(/\(\d\)$/, '')}`})).concat([it]);
  };
  /* the levels a quest's gathers go by: what the finished list has there (o.sure, from questLevels), as the ores mined
     for bars add Mining XP only once they go in */
  const canGet = (p, it) => canAcquire(it.name, S) || !!(o.sure && ACQUIRE_ITEMS[it.name] && (it.sure || o.sure.has(`${p.key}|${it.name}`)) && ACQUIRE_ITEMS[it.name].pre.every(k => S.done.has(k)));
  const questGather = (p, prefix) => {
    const trip = [];
    for(const it of (IRON_QUEST_ITEMS[p.entry.id] || []).flatMap(it => withParts(p, it))){
      if(it.name === 'Coins') continue;
      if(it.trip){ if(canAcquire(it.name, S) && spare(it.name) < it.qty) trip.push(it); continue; }
      if(!canGet(p, it)){
        /* Magic logs below 75 Woodcutting: a Wintertodt session right before the quest */
        if(viaWintertodt(it.name, S, o) && !wtWithWc && lvl(S, 'WOODCUTTING') >= 50 && lvl(S, 'FIREMAKING') >= 50 && lvl(S, 'FIREMAKING') < 99){
          const cur = lvl(S, 'FIREMAKING');
          let target = cur + 1;
          while(target < 99 && trainMinutes(S, 'FIREMAKING', target, o, 'WT') < 50) target++;
          const raw = `MINIGAME:WINTERTODT:${target}`;
          out.push({raw, why:`${ACQUIRE_WHY}${p.entry.name}: ${it.qty} ${it.name} from Wintertodt rewards (needs 50 Woodcutting, drops are random)`});
          applyTask(S, parseRaw(raw));
          wtWithWc = true;
        }
        continue;
      }
      /* what the gather needs first (a chef's hat for the Cooks' Guild's redberry pie): gathered once */
      for(const w of (ACQUIRE_ITEMS[it.name].with || [])){
        if(gotTool.has(w) || (S.items && S.items[acquireName(w).toLowerCase()] > 0)) continue;
        const wr = `ACQUIRE:${acquireName(w)},1-1`;
        if(!userAcq.has(wr.toUpperCase())){
          const wp = SHOP_PRICE[w] || 0;
          if(wp > coins) earnCoins(wp, `${w.toLowerCase()} for ${p.entry.name}`);
          coins -= wp;
          pushGather(wr, `${ACQUIRE_WHY}${p.entry.name}: ${w.toLowerCase()} for the ${it.name.toLowerCase()} (worn to get in where it's bought)`, {name:w, tool:true});
        }
        gotTool.add(w);
      }
      const tool = TOOL_ITEMS.has(it.name);
      /* a tool already gathered, or one a quest handed out (Pandemonium's hammer and saw) */
      if(tool && (gotTool.has(it.name) || gotTool.has(GENERIC_TOOL[it.name]) || S.items && S.items[it.name.toLowerCase()] > 0)) continue;
      /* raw food for a quest: Cooking 1-35 (cooking the bank) comes first, so it never cooks this */
      if(/^Raw /.test(it.name)) cookEarly();
      const q = tool ? 1 : it.qty;
      if(!tool && spare(it.name) >= q) continue;   /* stocked by an earlier gather (above what it keeps) */
      const later = tool ? 0 : laterFor(it);
      /* min sits just above what is banked, so the task fires now and never again: max leaves exactly
         min in the bank once the quests have used theirs */
      const min = tool ? 1 : stock(it.name) + 1, max = tool ? 1 : min + q + later;
      const raw = `ACQUIRE:${acquireName(it.name)},${min}-${max}`;
      if(userAcq.has(raw.toUpperCase())){
        /* your own gather for it, still further down (a quest moved to the front: X Marks the Spot ahead of
           your spade): it comes up here, before the quest that needs it */
        const U = raw.toUpperCase();
        if(!out.some(x => x.raw.toUpperCase() === U)){
          const j = base.findIndex((x, k) => k > pos && x.raw.toUpperCase() === U && !out.includes(x));
          if(j >= 0){
            const [u] = base.splice(j, 1);
            coins -= (SHOP_PRICE[it.name] || 0) * (tool ? 1 : max - stock(it.name));
            out.push(u); applyTask(S, parseRaw(u.raw));
            if(tool) gotTool.add(it.name);
          }
        }
        continue;
      }
      const price = (SHOP_PRICE[it.name] || 0) * (tool ? 1 : max - stock(it.name));
      if(price > coins) earnCoins(price, `${it.name.toLowerCase()} for ${p.entry.name}`);
      coins -= price;
      /* raw food stays right before its quest (never in the gather-everything-first block, which comes
         before the Cooking that cooks the bank) */
      pushGather(raw, `${ACQUIRE_WHY}${p.entry.name}${tool ? (it.use ? `: ${it.use}` : '') : `: ${q} needed${it.use ? ` for ${it.use}` : ''}${later ? `, ${later} more for later quests` : ''}, ${min} kept so it does not trigger again`}`, /^Raw /.test(it.name) ? null : {name:it.name, tool});
      if(tool) gotTool.add(it.name);
    }
    if(!trip.length) return;
    const parts = trip.map(it => { const min = stock(it.name) + 1; return {it, min, max:min + it.qty}; });
    const raw = 'ACQUIRE:' + parts.map(x => `${acquireName(x.it.name)},${x.min}-${x.max}`).join('&');
    if(userAcq.has(raw.toUpperCase())) return;
    const price = parts.reduce((a, x) => a + (SHOP_PRICE[x.it.name] || 0) * x.it.qty, 0);
    if(price > coins) earnCoins(price, `runes for ${p.entry.name}`);
    coins -= price;
    pushGather(raw, `${ACQUIRE_WHY}${p.entry.name}: runes for ${trip[0].use}, ${WATER_CASTS} casts, bought in one trip (about ${price.toLocaleString()} coins)`);
  };
  /* Doing a quest: pay its coin costs, gather its items, collect its coin reward */
  const busy = new Set();   /* quests being placed right now: never started again from inside */
  /* Food: Thieving to 25 at the cake stall before the first task the banked cakes don't cover (one task, or more
     when it is longer than the Max task). Once Thieving is past the stall nothing is gathered for food */
  let foodTask = null, ate = 0, ranOut = '';
  const foodFirst = need => {
    if(foodHave(S.items) >= need) return;
    while(lvl(S, 'THIEVING') < CAKE_TOP){
      let b = lvl(S, 'THIEVING') + 1;
      while(b < CAKE_TOP && trainMinutes(S, 'THIEVING', b + 1, o) <= (o.capMin || 120)) b++;
      const raw = `SKILL:THIEVING:${b}`, pf = parseRaw(raw), m = taskMinutes(S, pf, o), had = foodHave(S.items);
      const t = {raw, why:''};
      out.push(t); applyTask(S, pf); placed(pf, m);
      t.why = `${FOOD_WHY}the bot steals and banks cakes on the way to Thieving ${b}, about ${Math.round(foodHave(S.items) - had)} (no coins), for the fights, combat training and Sailing after it`;
      foodTask = foodTask || t;
    }
  };
  /* what the list eats once the cakes are stolen, and the first task they don't cover (for the food task's note) */
  const eats = p => {
    const n = foodTask ? foodFor(p, S) : 0;
    ate += n;
    if(n > foodHave(S.items) && !ranOut && lvl(S, 'THIEVING') >= CAKE_TOP) ranOut = p.entry ? p.entry.name : `${SKILL_LABEL(p.skill)} ${p.level}`;
  };
  const gfGear = new Map();   /* out index of a Foundry task's gathers -> quest gear it might melt */
  /* Hardcore ironman safety (the user, 2026-12-10, after a hardcore ironman died in Twilight's Promise with
     1 Defence): once the early quests reach 40 Attack and 30 Strength, Defence to 20 and a mithril full
     helm, platebody and platelegs (about 9,200 coins; the bot wears the best gear it has). 5 Defence and
     steel first was a waste of coins (the user). Not on a pure (no Defence). */
  let hcBusy = false, hcDone = false;
  /* The adamant scimitar for an ironman's melee training: acquired once, right before the first Attack, Strength
     or Defence task with 30 Attack (to wield it) after Children of the Sun (its shop) */
  const wantsWeapon = (p, at) => weaponGather(o) && p.kind === 'SKILL' && MELEE_TRAIN.has(p.skill) && lvl(at, p.skill) < p.level && lvl(at, 'ATTACK') >= MELEE_WEAPON_ATTACK
    && !gotTool.has(MELEE_WEAPON) && !(stock(MELEE_WEAPON) > 0);
  const meleeGear = p => {
    if(!wantsWeapon(p, S) || !canAcquire(MELEE_WEAPON, S)) return;
    const price = SHOP_PRICE[MELEE_WEAPON];
    gotTool.add(MELEE_WEAPON);
    if(price > coins) earnCoins(price, `an adamant scimitar for combat training (${price.toLocaleString()} coins)`);
    pushGather(`ACQUIRE:${acquireName(MELEE_WEAPON)},1-1`, `${ACQUIRE_WHY}combat training: adamant scimitar (${price.toLocaleString()} coins, Fortis Blacksmith in Varlamore), the bot's weapon from here on`, {name:MELEE_WEAPON, tool:true});
    coins -= price;
  };
  const HC_KEY = 'mithril';
  const hcGear = () => {
    if(hcDone || hcBusy || o.mode !== 'iron' || !o.hardcore || o.defPure) return;
    if((o.lvMax || {}).DEFENCE && o.lvMax.DEFENCE < HC_DEFENCE) return;   /* a Defence goal under what the armour needs */
    if(Object.entries(HC_READY).some(([k, v]) => lvl(S, k) < v)) return;
    hcBusy = true; hcDone = true;
    try {
      /* the coins for every piece first, so the Defence task sits between any Sailing and the gathers */
      const need = HC_ARMOUR.filter(it => !gotTool.has(it) && !(stock(it) > 0) && canAcquire(it, S));
      const cost = need.reduce((a, it) => a + (SHOP_PRICE[it] || 0), 0);
      /* (and for the scimitar that Defence is trained with) */
      const sword = wantsWeapon(parseRaw(`SKILL:DEFENCE:${HC_DEFENCE}`), S) ? SHOP_PRICE[MELEE_WEAPON] : 0;
      const more = (o.earnAt || {})[HC_KEY] || 0;   /* (what the pass before ran short by here: earnShort) */
      if(cost + sword > coins || more) earnCoins((more ? Math.max(coins, cost + sword) : cost + sword) + more, `mithril armour for hardcore safety (${cost.toLocaleString()} coins${sword ? `, and ${sword.toLocaleString()} for an adamant scimitar` : ''})`);
      if(lvl(S, 'DEFENCE') < HC_DEFENCE){
        const raw = `SKILL:DEFENCE:${HC_DEFENCE}`, pd = parseRaw(raw), m = taskMinutes(S, pd, o);
        /* the scimitar's shop takes a quest: done first, wherever the list has it */
        if(wantsWeapon(pd, S) && !S.done.has(WEAPON_QUEST) && !busy.has(WEAPON_QUEST) && !o.noQuests){
          coinKeys.add(WEAPON_QUEST);
          doQuest({raw:WEAPON_QUEST, why:`${HC_WHY}unlocks the shop with the adamant scimitar (Fortis Blacksmith) for this training`}, parseRaw(WEAPON_QUEST));
        }
        foodFirst(foodFor(pd, S));
        meleeGear(pd);
        paySupplies(pd);
        out.push({raw, why:`${HC_WHY}${HC_DEFENCE} Defence to wear mithril armour (40 Attack and 30 Strength reached)`});
        applyTask(S, pd); placed(pd, m);
      }
      for(const it of need){
        const price = SHOP_PRICE[it] || 0;
        pushGather(`ACQUIRE:${acquireName(it)},1-1`, `${ACQUIRE_WHY}hardcore safety: ${it.toLowerCase()} (${price.toLocaleString()} coins), worn by the bot from here on`, {name:it, tool:true});
        gotTool.add(it);
        coins -= price;
      }
    } finally { hcBusy = false; }
  };
  /* o.earnAt: what the pass before ran short by, and at which task (later needs that joined one of its gathers cost
     more than the task itself): those coins are made right before it */
  const shortKey = p => p.kind === 'QUEST' ? p.key : p.skill && p.level ? `${p.skill}:${p.level}` : p.key || p.raw;
  const earnShort = (p, cost, name) => {
    const more = (o.earnAt || {})[shortKey(p)];
    if(more) earnCoins(Math.max(coins, cost) + more, `${name}, with what its gathers get for later tasks`);
  };
  const doQuest = (t, p) => {
    if(busy.has(p.key) || S.done.has(p.key)) return;
    if(remade(t.why)){ const mine = base.find(x => parseRaw(x.raw).key === p.key); if(mine) t = Object.assign({}, t, {own:mine.why || ''}); }
    busy.add(p.key);
    hcGear();
    const impFight = p.entry.id === 'IMP_CATCHER' && (IRON_QUEST_ITEMS[p.entry.id] || []).some(it => canAcquire(it.name, S));
    const fights = fightsIn(p.entry) || impFight;
    const cost = (IRON_QUEST_ITEMS[p.entry.id] || []).filter(it => it.name === 'Coins').reduce((a, it) => a + it.qty, 0)
      + (IRON_QUEST_ITEMS[p.entry.id] || []).filter(it => SHOP_PRICE[it.name] && !canAcquire(it.name, S)).reduce((a, it) => a + SHOP_PRICE[it.name] * it.qty, 0);
    const held = COINS_HELD[p.entry.id] || 0;
    earnShort(p, extraCost(p.entry.id).cost + cost, p.entry.name);
    if(held > coins) earnCoins(held, `${p.entry.name} (the bot wants ${held.toLocaleString()} coins banked)`);
    if(fights) foodFirst(FOOD_PER_FIGHT);
    /* the coins for a quest's ironman extras (staff of air, fight runes, rings of recoil) and the quest itself all
       at once, so no coin task lands between the gathers */
    const kit = extraCost(p.entry.id);
    if(kit.cost && kit.cost + cost > coins) earnCoins(kit.cost + cost, `${kit.words} for ${p.entry.name} (about ${(kit.cost + cost).toLocaleString()} coins${cost ? " with the quest's own cost" : ''})`);
    questGather(p);
    /* a quest that costs nothing never sends the plan off to make money (even if earlier costs left the
       balance below zero) */
    if(cost > 0 && cost > coins) earnCoins(cost, `${p.entry.name} (${cost.toLocaleString()} coins)`);
    out.push(t);
    applyTask(S, p);
    coins += (COIN_REWARDS[p.entry.id] || 0) - cost;
    busy.delete(p.key);
  };
  const valuablesOn = () => S.done.has('QUEST:CHILDREN_OF_THE_SUN') && lvl(S, 'THIEVING') >= 50;
  /* quests added here come after the lamps were assigned: give them the same defaults (fixed choice,
     otherwise Prayer on an ironman) */
  const lampFor = key => {
    const e = DB[key];
    if(!e || !e.lamps || !e.lamps.length) return key;
    const f = fixedLampSkill(e, o, S);
    return f ? lampRaw(e, f) : key;
  };
  let earning = false;
  const earnCoins = (need, reason) => {
    if(earning) return;
    earning = true;
    try { earnCoinsNow(need, reason); } finally { earning = false; }
  };
  const earnCoinsNow = (need, reason) => {
    if(coins >= need) return;
    for(const id of COIN_QUESTS){
      if(coins >= need) return;
      const key = 'QUEST:' + id;
      if(S.done.has(key) || busy.has(key) || o.defPure && pureBlocked(key, S)) continue;
      const cost = (IRON_QUEST_ITEMS[id] || []).filter(it => it.name === 'Coins').reduce((a, it) => a + it.qty, 0);
      /* coins it wants banked first (Sheep Herder's 1,250): Sailing port tasks make them before stealing
         valuables is unlocked */
      const held = Math.max(cost, COINS_HELD[id] || 0);
      if(coins < held && reason && !valuablesOn()) sailCoinTask(held, `${DB[key].name} (the bot wants ${held.toLocaleString()} coins banked)`);
      if(coins < held) continue;
      coinKeys.add(key);
      const raw = lampFor(key);
      doQuest({raw, why:`${COIN_WHY}: ${COIN_REWARDS[id].toLocaleString()} coin reward for ${reason || 'steel tools'}`}, parseRaw(raw));
    }
    /* before stealing valuables is unlocked: Sailing cargo tasks (17-34), if the account is in that range */
    if(coins < need && reason && !valuablesOn()) sailCoinTask(need, reason);
    /* then stealing valuables: just enough Thieving XP to cover the shortfall (+10%) */
    if(coins < need && reason) finishUnlock();
    if(coins >= need || !reason || !valuablesOn() || lvl(S, 'THIEVING') >= 99) return;
    /* just this shortfall (+10%), stretched to a normal chunk while the rest of the plan needs more */
    const xpFor$ = c => S.xp.THIEVING + c / GP_PER_THIEVING_XP;
    const lvAt = xp => { let L = lvlOf(xp); if(XP[L] < xp) L++; return Math.min(99, Math.max(lvl(S, 'THIEVING') + 1, L)); };
    let L = lvAt(xpFor$((need - coins) * 1.1));
    /* before the rogue outfit only what is needed right now (50 to 51 already pays about 8,500): the rest
       of the stealing waits for the outfit's faster rate */
    if(!rogueWanted() || !valuablesOn()){ const want = coinsAhead(pos) - coins; L = chunkEnd(L, want); }
    coinTask(L, reason);
  };
  /* coins the next COIN_AHEAD_TASKS tasks spend (quest costs and shop items) from task `from` on */
  const coinsAhead = from => base.slice(from, from + COIN_AHEAD_TASKS).reduce((a, t, k) => { const q = parseRaw(t.raw);
    return a + (q.kind === 'QUEST' && q.entry && !S.done.has(q.key) ? questCost(q.entry.id) : 0)
      + (q.kind === 'SKILL' && sim0.states[from + k] ? supplyCoins(sim0.states[from + k], q) : 0); }, 0);
  const gpAt = L => Math.round((xpFor(L) - Math.max(S.xp.THIEVING, XP[50])) * GP_PER_THIEVING_XP);
  /* stretch a chunk to at least COIN_CHUNK_MIN, then on while more is wanted, up to COIN_CHUNK_MAX */
  const chunkEnd = (L, want) => {
    const mins = l => trainMinutes(S, 'THIEVING', l, o);
    while(L < 99 && mins(L + 1) <= COIN_CHUNK_MAX && (mins(L) < COIN_CHUNK_MIN || gpAt(L) < want * 1.1)) L++;
    return L;
  };
  /* Sailing port (cargo) tasks for coins: just enough Sailing XP for the shortfall (+10%). Below 17 the same
     task charts the sea first (17 Sailing is about 11 minutes) and stops at 34; past 34 it's a :CARGO task,
     stretched to a normal chunk while the tasks ahead cost more. Pandemonium unlocks Sailing */
  let sailTop = SAIL_GP_TO;   /* (past 34 once the plan is known not to steal valuables, below) */
  const sailCoinTask = (need, reason) => {
    const cur = lvl(S, 'SAILING');
    if(cur >= sailTop || o.defPure && pureBlocked('QUEST:PANDEMONIUM', S)) return;
    if(!S.done.has('QUEST:PANDEMONIUM')){
      if(busy.has('QUEST:PANDEMONIUM') || !DB['QUEST:PANDEMONIUM']) return;
      coinKeys.add('QUEST:PANDEMONIUM');
      doQuest({raw:'QUEST:PANDEMONIUM', why:`${GP_WHY}Pandemonium unlocks Sailing, whose port tasks pay coins for ${reason}`}, parseRaw('QUEST:PANDEMONIUM'));
      if(!S.done.has('QUEST:PANDEMONIUM') || coins >= need) return;
    }
    const top = cur < SAIL_GP_FROM ? SAIL_GP_TO : sailTop, pays = l => sailingCoins(S, l, 'CARGO');
    let L = Math.max(cur, SAIL_GP_FROM) + 1;
    while(L < top && pays(L) < (need - coins) * 1.1) L++;
    if(L > SAIL_GP_TO){
      const want = coinsAhead(pos) - coins, mins = l => trainMinutes(S, 'SAILING', l, o, SAIL_CARGO_ID);
      while(L < top && pays(L) < want * 1.1 && mins(L + 1) <= COIN_CHUNK_MAX) L++;
    }
    const got = pays(L);
    if(!got) return;
    const raw = `SKILL:SAILING:${L}${L > SAIL_GP_TO ? ':CARGO' : ''}`;
    foodFirst(foodFor(parseRaw(raw), S));
    out.push({raw, why:`${GP_WHY}Sailing cargo tasks for ${reason} (port coin bags, about ${got.toLocaleString()} coins)`});
    applyTask(S, parseRaw(raw));
    coins += got;
    sinceCoin = 0;
    if(coins < need && L > cur && L < sailTop) sailCoinTask(need, reason);
  };
  let sinceCoin = 0;   /* minutes of other tasks since the last coin chunk */
  const coinTask = (L, reason) => {
    const raw = `SKILL:THIEVING:${L}`;
    const got = gpAt(L), sh = valuablesShardsFor(S, L);
    out.push({raw, why:`${GP_WHY}stealing valuables in Varlamore for ${reason} (about ${got.toLocaleString()} coins${sh ? `, plus about ${sh} blessed bone shards for Prayer` : ''})`});
    applyTask(S, parseRaw(raw));
    coins += got;
    sinceCoin = 0;
  };
  /* The rogue outfit (50 Agility, 50 Thieving) doubles the house keys, so stealing valuables earns about
     15% more an hour: right after the unlock, Agility goes to 50 in short chunks between tasks, then the
     outfit, and only then the ahead-of-time coin chunks (coins needed right away still come first) */
  const OUTFIT = 'MILESTONE:ROGUES_OUTFIT';
  let rogueOk = false;   /* set once the plan's coin needs are known (below) */
  const rogueWanted = () => rogueOk && !S.done.has(OUTFIT) && !!DB[OUTFIT];
  const rogueChunk = () => {
    if(!rogueWanted() || !valuablesOn() || earning) return false;
    const cur = lvl(S, 'AGILITY');
    /* "Quest past Canifis rooftop": Agility is trained only to 40 here; 40 to 50 (Canifis rooftop, a closely
       watched course) comes from quests, and the outfit waits until then */
    const top = o.skipCanifis ? 40 : 50;
    if(cur < 50 && cur >= top) return false;
    if(cur < 50){
      let b = cur + 1;
      while(b < top && trainMinutes(S, 'AGILITY', b + 1, o) <= UNLOCK_CHUNK_MIN) b++;
      const raw = `SKILL:AGILITY:${b}`;
      out.push({raw, why:`${GP_WHY}Agility ${b} toward 50 for the rogue outfit (double house keys: stealing valuables earns more)`});
      applyTask(S, parseRaw(raw));
      return true;
    }
    coinKeys.add(OUTFIT);
    out.push({raw:OUTFIT, why:`${GP_WHY}rogue outfit before stealing valuables for coins (double house keys)`});
    applyTask(S, parseRaw(OUTFIT));
    return true;
  };
  /* a short coin chunk between tasks, ahead of time, while the rest of the plan costs more than the bank */
  /* Big costs further ahead (planks for Construction): earn at a pace the chunks can keep up with.
     With at most COIN_CHUNK_MAX minutes of stealing per COIN_GAP_MIN of other tasks, a chunk is due
     now when some later point's costs could not be made in the plan time left before it. */
  const paceWant = () => {
    const rate = (() => { const m = bestMethod('THIEVING', lvl(S, 'THIEVING'), S, o); return m ? methRate(m, o) * GP_PER_THIEVING_XP / 60 : 0; })();
    if(!rate) return 0;
    const duty = COIN_CHUNK_MAX / (COIN_CHUNK_MAX + COIN_GAP_MIN);
    let cost = 0, time = 0, worst = 0;
    for(let j = pos + 1; j < base.length && j < pos + 400; j++){
      const q = parseRaw(base[j].raw), Sj = sim0.states[j];
      if(q.kind === 'QUEST' && q.entry && !S.done.has(q.key)) cost += questCost(q.entry.id);
      if(q.kind === 'SKILL' && Sj) cost += supplyCoins(Sj, q);
      const need = cost - coins;
      if(need > 0 && need > rate * duty * time * 0.8) worst = Math.max(worst, need);
      time += sim0.rows[j] ? sim0.rows[j].minutes || 0 : 0;
    }
    return worst;
  };
  const coinChunk = () => {
    if(rogueChunk()) return;
    if(earning || sinceCoin < COIN_GAP_MIN || !valuablesOn() || lvl(S, 'THIEVING') >= 99) return;
    const want = Math.max(coinsAhead(pos + 1) - coins, paceWant());
    if(want <= 0) return;
    let L = lvl(S, 'THIEVING') + 1;
    L = chunkEnd(L, want);
    coinTask(L, `the costs ahead (about ${want.toLocaleString()} coins still to make)`);
  };
  const placed = (p, mins) => { sinceCoin += mins; };
  /* Does the plan need more coins than the account has and the quests pay? Then stealing valuables
     is unlocked early (Children of the Sun, 50 Thieving), right after the starter / opening route. */
  const questCost = id => (IRON_QUEST_ITEMS[id] || []).reduce((a, it) => a + (it.name === 'Coins' ? it.qty : it.name === STRIKE_STAFF ? 0 : (SHOP_PRICE[it.name] || 0) * (TOOL_ITEMS.has(it.name) ? 1 : it.qty)), 0);
  let income = coins, spend = 0;
  const steelFor = new Set();
  const sim0 = simulate(base, start, o);
  base.forEach((t, bi) => {
    const p = parseRaw(t.raw);
    if(p.kind === 'SKILL' && p.skill && p.level) spend += supplyCoins(sim0.states[bi], p);
    if(p.kind === 'STARTER' && !start.done.has('IRON_STARTER_PART1')) income += 50000;
    if(p.kind === 'SKILL' && p.skill === 'SAILING' && p.level) income += sailingCoins(sim0.states[bi], p.level, p.mod);
    if(p.kind === 'QUEST' && p.entry && !start.done.has(p.key)){ income += COIN_REWARDS[p.entry.id] || 0; spend += questCost(p.entry.id); }
    if(p.skill && STEEL_TOOL[p.skill] && (p.kind === 'SKILL' || p.kind === 'ACTIVITY')) steelFor.add(p.skill);
  });
  steelFor.forEach(sk => spend += TOOL_PRICE[STEEL_TOOL[sk]]);
  if(base.some((t, bi) => wantsWeapon(parseRaw(t.raw), sim0.states[bi]))) spend += SHOP_PRICE[MELEE_WEAPON];
  /* (the staff of air is bought once, not for every quest that uses it) */
  if(!stock(STRIKE_STAFF) && base.some(t => { const q = parseRaw(t.raw); return usesStaff(q.entry) && !start.done.has(q.key); })) spend += SHOP_PRICE[STRIKE_STAFF];
  /* a hardcore ironman's mithril, once the list reaches the levels for it (hcGear) */
  if(o.mode === 'iron' && o.hardcore && !o.defPure && !((o.lvMax || {}).DEFENCE < HC_DEFENCE) && Object.entries(HC_READY).every(([k, v]) => lvl(sim0.end, k) >= v))
    HC_ARMOUR.forEach(it => { if(!stock(it)) spend += SHOP_PRICE[it] || 0; });
  /* coin quests not in the list yet can be pulled in before any thieving */
  const inBase = new Set(base.map(t => parseRaw(t.raw).key));
  COIN_QUESTS.forEach(id => { const k = 'QUEST:' + id; if(!start.done.has(k) && !inBase.has(k)) income += COIN_REWARDS[id] - questCost(id); });
  /* and Sailing port tasks up to 34 (about 18,000 coins from 17), before stealing valuables is worth unlocking */
  const sailListed = base.reduce((a, t, bi) => { const q = parseRaw(t.raw); return a + (q.kind === 'SKILL' && q.skill === 'SAILING' && q.level ? sailingCoins(sim0.states[bi], q.level, q.mod) : 0); }, 0);
  income += Math.max(0, sailingCoins(start, SAIL_GP_TO) - sailListed);
  const short = spend - income;
  /* the coins still short after Sailing 34: port tasks on from there (:CARGO), unless the Thieving from the cakes' 25
     to 50 (when the plan doesn't get there anyway), its unlock quests and then stealing valuables save an hour or
     more (from about 145,000 coins) */
  const thiefQuicker = () => {
    if(o.defPure && pureBlocked('QUEST:PANDEMONIUM', start)) return true;
    const T = cloneState(start), quests = ['CHILDREN_OF_THE_SUN', 'X_MARKS_THE_SPOT', 'CLIENT_OF_KOUREND'].map(id => 'QUEST:' + id);
    T.xp.THIEVING = Math.max(T.xp.THIEVING, xpFor(CAKE_TOP), lvl(sim0.end, 'THIEVING') >= 50 ? xpFor(50) : 0);
    let mins = quests.filter(k => !sim0.end.done.has(k)).reduce((n, k) => n + entryMinutes(DB[k], o), 0);
    quests.forEach(k => T.done.add(k));
    mins += trainMinutes(T, 'THIEVING', 50, o) + short / GP_PER_THIEVING_XP / STEAL_XP_HOUR * 60;
    return mins + 60 < short / GP_PER_SAILING_XP / methRate(METHOD_BY_ID[SAIL_CARGO_ID], o) * 60;
  };
  const needGp = short > GP_UNLOCK_MIN && thiefQuicker();
  if(!needGp) sailTop = SAIL_CARGO_TO;
  /* the outfit pays when the plan reaches 50 Agility anyway, or when it needs enough coins that the
     faster stealing (about 14% less time) makes up for half the Agility training */
  if(needGp && o.mode === 'iron'){
    /* (by the plan's requirements, not its Agility tasks: those can be dropped once the outfit's own
       Agility chunks cover them) */
    const agiFree = lvl(sim0.end, 'AGILITY') >= 50 || base.some(t => { const q = parseRaw(t.raw); const r = q.entry && mergedReqs(q.entry, o).AGILITY; return r && !r.rec && r.v >= 50; });
    const stealMins = short / (STEAL_XP_HOUR * GP_PER_THIEVING_XP) * 60;
    const agiMins = trainMinutes(start, 'AGILITY', 50, o);
    rogueOk = agiFree || (isFinite(agiMins) && stealMins * 0.14 >= agiMins * 0.5);
  }
  /* a pass that already chose the outfit keeps it (later passes drop the plan's own Agility tasks
     that its chunks made redundant) */
  if(o.mode === 'iron' && list.some(t => (t.why || '').startsWith(GP_WHY) && /rogue outfit/.test(t.why || ''))) rogueOk = true;
  let floorAt = 0;
  /* money comes first: right after the ironman starter / hardcore opener, before the combat route,
     whose quests already need food */
  base.forEach((t, i) => { if(t.hc || parseRaw(t.raw).kind === 'STARTER') floorAt = i + 1; });
  let unlocked = false;
  const unlockValuables = () => {
    unlocked = true;
    const why = `unlock stealing valuables early${o.ownQuests || ownQuests ? OWN_QUESTS : ''}: the plan needs about ${short.toLocaleString()} coins more than the account has and quests pay`;
    if(!S.done.has('QUEST:CHILDREN_OF_THE_SUN')){
      coinKeys.add('QUEST:CHILDREN_OF_THE_SUN');
      doQuest({raw:'QUEST:CHILDREN_OF_THE_SUN', why:`${GP_WHY}Children of the Sun, ${why}`}, parseRaw('QUEST:CHILDREN_OF_THE_SUN'));
    }
    /* fruit stalls (25+) need Client of Kourend; without it 25 to 50 is all cake stall */
    if(!S.done.has('QUEST:CLIENT_OF_KOUREND') && lvl(S, 'THIEVING') < 50){
      for(const id of ['X_MARKS_THE_SPOT', 'CLIENT_OF_KOUREND']){
        const k = 'QUEST:' + id;
        if(S.done.has(k)) continue;
        coinKeys.add(k);
        const raw = lampFor(k);
        doQuest({raw, why:`${GP_WHY}${DB[k].name}${id === 'CLIENT_OF_KOUREND' ? ' unlocks fruit stalls for Thieving 25 to 50' : ', needed for Client of Kourend'}`}, parseRaw(raw));
      }
    }
    unlockWhy = why;
    unlockChunk();
  };
  /* The Thieving to 50 comes in short chunks (about half an hour each, split at the cake stall (5) and
     fruit stalls (25)), one after each following task rather than all at once. Whatever is left is
     done right before coins from stealing valuables are first needed. */
  let unlockWhy = '';
  /* easy quests that give Thieving XP come before any Thieving training, as soon as the account can
     do them (Plague City only to open Biohazard) */
  /* (a Total Level Goal list has the quests it wants: its note says so, for when the planner makes the coins again) */
  const ownQuests = list.some(t => (t.why || '').startsWith(GP_WHY) && t.why.includes(OWN_QUESTS));
  const thiefQuests = () => {
    if(!o.questXp || ownQuests) return;
    for(const id of THIEF_QUESTS){
      const k = 'QUEST:' + id, e = DB[k];
      if(!e || S.done.has(k) || busy.has(k) || (o.defPure && pureBlocked(k, S))) continue;
      if(id === 'PLAGUE_CITY' && S.done.has('QUEST:BIOHAZARD')) continue;
      if(e.pre.some(q => !S.done.has(q)) || missingReqs(e, S, o).some(m => !m.rec)) continue;
      coinKeys.add(k);
      const raw = lampFor(k);
      doQuest({raw, why:`${GP_WHY}${e.name}: ${id === 'PLAGUE_CITY' ? 'opens Biohazard (Thieving XP)' : 'Thieving XP from a quest before training it'}`}, parseRaw(raw));
    }
  };
  const unlockChunk = () => {
    if(!unlockWhy || lvl(S, 'THIEVING') >= 50) return false;
    thiefQuests();
    if(lvl(S, 'THIEVING') >= 50) return false;
    const cur = lvl(S, 'THIEVING');
    /* stop where a Thieving quest opens up (Queen of Thieves 20, Tribal Totem 21), so it comes next */
    const opens = THIEF_QUESTS.map(id => DB['QUEST:' + id]).filter(e => e && !S.done.has(e.key)).map(e => e.req.THIEVING || 0);
    const stop = [5, 25, 50, ...opens].filter(m => m > cur).sort((a, b) => a - b)[0];
    let b = cur + 1;
    while(b < stop && trainMinutes(S, 'THIEVING', b + 1, o) <= UNLOCK_CHUNK_MIN) b++;
    const raw = `SKILL:THIEVING:${b}`;
    out.push({raw, why:`${GP_WHY}Thieving ${b} toward 50 for stealing valuables (${unlockWhy})`});
    applyTask(S, parseRaw(raw));
    return true;
  };
  /* Finishing the unlock all at once (coins are needed before it is done) would put the Thieving
     chunks back to back: a quest from later in the list goes between them when it is ready now, needs
     no coins and its items can be gathered (its later copy is then skipped) */
  const fillerQuest = () => {
    for(let j = pos + 1; j < base.length; j++){
      const t = base[j], q = parseRaw(t.raw);
      if(t.hc || q.kind !== 'QUEST' || !q.entry || S.done.has(q.key) || busy.has(q.key)) continue;
      const e = q.entry;
      if(questCost(e.id) > coins || e.pre.some(k => !S.done.has(k))) continue;
      if(missingReqs(e, S, o).some(m => !m.rec) || (o.defPure && pureBlocked(q.key, S))) continue;
      if((IRON_QUEST_ITEMS[e.id] || []).some(it => it.name !== 'Coins' && !canAcquire(it.name, S))) continue;
      coinKeys.add(q.key);
      doQuest({raw:t.raw, why:t.why}, q);
      return true;
    }
    return false;
  };
  const finishUnlock = () => { for(let g = 0; g < 40 && unlockChunk(); g++) if(lvl(S, 'THIEVING') < 50) fillerQuest(); };
  const ensureSteel = skill => {
    const tool = STEEL_TOOL[skill];
    /* not gatherable yet (the steel axe waits for Ardougne Easy): the bot keeps its current tool, and the
       next Woodcutting work after that asks again */
    if(!tool || gotTool.has(tool) || !canAcquire(tool, S)) return;
    gotTool.add(tool);
    if(userAcq.has(`ACQUIRE:${acquireName(tool).toUpperCase()},1-1`)) return;
    const price = TOOL_PRICE[tool];
    if(coins < price) earnCoins(price, tool.toLowerCase());
    if(coins < price) return;   /* no way to pay yet: the bot keeps its current tool */
    out.push({raw:`ACQUIRE:${acquireName(tool)},1-1`, why:`${ACQUIRE_WHY}${SKILL_LABEL(skill)}: ${tool.toLowerCase()} (${price} coins, the best value tool)`});
    coins -= price;
  };
  /* Mining or Woodcutting work coming up (training, Motherlode Mine, or gathering ores and logs) */
  const gatherSkillOf = raw => {
    const m = raw.slice(8).split('&')[0].match(/^(.*),\s*\d+(?:\s*-\s*(\d+))?$/);
    if(!m) return null;
    const name = Object.keys(GATHER_XP).find(k => acquireName(k).toLowerCase() === m[1].trim().toLowerCase());
    const sk = isBar(m[1].trim().toLowerCase()) ? 'MINING' : name && GATHER_XP[name][0];
    return sk && STEEL_TOOL[sk] ? sk : null;
  };
  /* One gather per item, always: a later need for an item an earlier single-item gather already gets is
     added to that gather's amount (the earliest one), never a second ACQUIRE task for the same item. The
     earlier task's minimum stays the only trigger. Training in between uses only what its levels need
     (Smithing to 20 smiths to 20, then stops), so the extra is still in the bank for the later need. A tool
     already gathered is not gathered again. Raw food is the one exception: a bank cook in between would
     cook all of it, so raw food after a bank cook gets its own gather. Mind runes are the other one: bought a few
     quests at a time, when there are coins for them (STRIKE_BATCH). Once a gather of several items has it too (Dragon
     Slayer I's runes, a Foundry's bars), the need goes in that one: more in the earlier gather would leave the later
     one's minimum already banked, so it would never start. */
  const mergeGather = (raw, why) => {
    const m = raw.match(/^ACQUIRE:([^,&]+),(\d+)-(\d+)$/i);
    if(!m) return false;
    const id = m[1].trim().toLowerCase();
    if(id === STRIKE_RUNE.toLowerCase()) return false;
    const wiki = Object.keys(SHOP_PRICE).find(k => acquireName(k).toLowerCase() === id);
    const tool = [...TOOL_ITEMS].some(k => acquireName(k).toLowerCase() === id);
    const have = +m[2] - 1, add = +m[3] - have;
    if(add <= 0) return false;
    const price = (wiki ? SHOP_PRICE[wiki] : 0) * add;
    const last = out.findLastIndex(t => (t.why || '').startsWith(ACQUIRE_WHY) && acqParts(t.raw).some(x => x.id === id));
    if(!tool && last >= 0 && acqParts(out[last].raw).length > 1 && out[last].raw !== BIRDHOUSE_SEEDS){
      out[last] = acqMore(out[last], id, add, why.startsWith(ACQUIRE_WHY) ? why.slice(ACQUIRE_WHY.length).split(':')[0] : 'a later task');
      for(let j = last; j < balAt.length; j++) balAt[j] -= price;
      applyTask(S, parseRaw(raw));
      return true;
    }
    for(let e = 0; e < out.length; e++){
      const em = out[e].raw.match(/^ACQUIRE:([^,&]+),(\d+)-(\d+)$/i);
      if(!em || em[1].trim().toLowerCase() !== id) continue;
      if(tool && add <= 1) return true;   /* (ten bronze axes for In Aid of the Myreque are more than the tool) */
      if(/^raw /.test(id) && out.slice(e + 1).some(t => /^SKILL:COOKING:\d+:BANK/i.test(t.raw))) continue;
      const what = why.startsWith(ACQUIRE_WHY) ? why.slice(ACQUIRE_WHY.length).split(':')[0] : 'a later task';
      out[e] = Object.assign({}, out[e], {raw:`ACQUIRE:${em[1]},${em[2]}-${+em[3] + add}`, why:`${out[e].why || ''}; +${add} for ${what} (one gather for every use)`});
      for(let j = e; j < balAt.length; j++) balAt[j] -= price;
      applyTask(S, parseRaw(raw));   /* the bank now holds what that later gather would have brought */
      return true;
    }
    return false;
  };
  const pushGather = (raw, why, qi) => {
    if(mergeGather(raw, why)) return;
    raw.slice(8).split('&').forEach(part => { const m = part.match(/^(.*),\s*(\d+)\s*-\s*\d+$/); if(m) kept[m[1].trim().toLowerCase()] = +m[2]; });
    const sk = gatherSkillOf(raw);
    if(sk && lvl(S, sk) < STEEL_LEVEL){
      const rw = `SKILL:${sk}:${STEEL_LEVEL}`, pw = parseRaw(rw), mw = taskMinutes(S, pw, o);
      out.push({raw:rw, why:`${SKILL_LABEL(sk)} ${STEEL_LEVEL} first: the bot's gather fails below that (a ${STEEL_TOOL[sk].toLowerCase()} needs ${STEEL_LEVEL})`});
      applyTask(S, pw); placed(pw, mw);
    }
    if(sk) ensureSteel(sk);
    out.push(qi ? {raw, why, qi} : {raw, why});
    applyTask(S, parseRaw(raw));
  };
  /* A new account has 25 coins in its bank (the user, 2026-12-09), too few for Pandemonium (30), the first
     coin source, and the bot only knows the bank once it has opened it: an ACQUIRE first stops the bot (no
     coins on it). So an ironman list opens with a short skill task that needs no items, coins or food
     (Thieving to 5, pickpocketing men, which the bot now does with no food or ring of wealth, waiting for
     Hitpoints to come back; it was Agility to 5 until the user switched it, 2026-12-17; quests, even Rune
     Mysteries, need food), which opens the bank and caches it; then the spade (5 coins at a general store)
     and X Marks the Spot (200 coins, no food: Hazeel Cult, Murder Mystery and Clock Tower all need food),
     then Pandemonium. The few coins the pickpocketing makes aren't counted. Either quest moves to the front if
     it's further down the list. An account with entered stats starts from 0 coins and can't. */
  const toFront = (key, why) => {
    const i = base.findIndex(t => parseRaw(t.raw).key === key);
    const t = i >= 0 ? base.splice(i, 1)[0] : {raw:lampFor(key)};
    const keep = (t.why || '').replace(/^(Coin quest|Bank first):[^|]*(\| )?/, '');
    t.why = why + (keep ? ' | ' + keep : '');
    const pk = parseRaw(t.raw), m0 = taskMinutes(S, pk, o);
    if(isCoinWhy(why)) coinKeys.add(key);
    doQuest(t, pk);
    placed(pk, m0);
  };
  if(!S.done.has('QUEST:PANDEMONIUM') && DB['QUEST:PANDEMONIUM'] && coins < PANDEMONIUM_COINS && !S.done.has(OPENER_COIN_QUEST)
     && DB[OPENER_COIN_QUEST] && (coins >= SHOP_PRICE.Spade || S.items.spade > 0) && !S.done.has('IRON_STARTER_PART1')
     && !(o.defPure && pureBlocked(OPENER_COIN_QUEST, S))){
    /* a rebuild finds the last build's opener in the list: placed again here, not twice */
    for(let i = base.length - 1; i >= 0; i--) if((base[i].why || '').startsWith(BANK_WHY)) base.splice(i, 1);
    if(o.coinsBanked && lvl(S, BANK_OPENER_SKILL) < BANK_OPENER_LEVEL){
      const raw = `SKILL:${BANK_OPENER_SKILL}:${BANK_OPENER_LEVEL}`, pk = parseRaw(raw), m0 = taskMinutes(S, pk, o);
      out.push({raw, why:`${BANK_WHY} a skill task that needs no items, coins or food opens the bank, so the bot knows the ${coins} coins a new account has banked (an ACQUIRE first stops it: no coins on it)`});
      applyTask(S, pk);
      placed(pk, m0);
    }
    toFront(OPENER_COIN_QUEST, `${COIN_WHY}: ${COIN_REWARDS.X_MARKS_THE_SPOT} coin reward; a new account has ${o.coinsBanked ? coins : 'no'} coins, and Pandemonium costs ${PANDEMONIUM_COINS} (X Marks the Spot needs no food, and its spade costs ${SHOP_PRICE.Spade})`);
  }
  for(let t of base){
    pos = base.indexOf(t);
    const p = parseRaw(t.raw);
    if(needGp && !unlocked && pos >= floorAt && p.kind !== 'STARTER' && !t.hc) unlockValuables();
    hcGear();   /* hardcore: Defence 20 and mithril as soon as 40 Attack and 30 Strength are reached */
    /* a coin quest pulled earlier: skip its later copy */
    if((p.kind === 'QUEST' || p.kind === 'MILESTONE') && coinKeys.has(p.key) && S.done.has(p.key)) continue;
    if(p.kind === 'STARTER' && !S.done.has('IRON_STARTER_PART1')) coins += 50000;
    if(p.kind === 'SKILL' && p.skill === 'SAILING' && p.level) coins += sailingCoins(S, p.level, p.mod);
    if(p.kind === 'SKILL' && p.skill === 'THIEVING' && p.level && valuablesOn() && lvl(S, 'THIEVING') < p.level)
      coins += Math.round((xpFor(p.level) - Math.max(S.xp.THIEVING, XP[50])) * GP_PER_THIEVING_XP);
    if(p.skill && p.level) earnShort(p, supplyCoins(S, p), `${SKILL_LABEL(p.skill)} ${p.level} supplies`);
    if(p.skill && p.level && STEEL_TOOL[p.skill] && (p.kind === 'SKILL' || p.kind === 'ACTIVITY') && lvl(S, p.skill) < p.level) ensureSteel(p.skill);
    if(p.methodId === 'WT' && lvl(S, 'WOODCUTTING') >= 50 && lvl(S, 'FIREMAKING') < (p.level || 0)) wtWithWc = true;
    if(p.kind === 'QUEST' && p.entry && !S.done.has(p.key)){ const m = taskMinutes(S, p, o); doQuest(t, p); placed(p, m); if(!unlockChunk()) coinChunk(); continue; }
    /* birdhouse seeds (hops and allotment seeds from shops) before the runs start */
    if(p.kind === 'ACTIVITY' && p.key === 'REPEATING:BIRDHOUSES' && !birdSeeds){
      birdSeeds = true;
      out.push({raw:BIRDHOUSE_SEEDS, why:`${ACQUIRE_WHY}birdhouse runs: seeds`});
    }
    /* ironman Crafting: a molten glass gather, then the Crafting task blows it (gatherSupplies) */
    /* ironman Cooking below 35: raw fish bought at Frankie's and cooked (ACQUIRE tasks), not a plain
       Cooking task; from 35 the Mess hall (its own :MESS tasks) */
    if(p.kind === 'SKILL' && p.skill === 'COOKING' && !p.mod && lvl(S, 'COOKING') < p.level){
      const glass = {id:'f' + pos + '_' + p.level, raw:t.raw, why:t.why || ''};
      if(lvl(S, 'COOKING') < cookTo){ cookEarlyDone = true; fishTasks(cookTo, glass); }
      if(p.level > COOK_TOP){ const pm = parseRaw(`SKILL:COOKING:${p.level}:MESS`); gatherSupplies(pm); out.push({raw:`SKILL:COOKING:${p.level}:MESS`, why:t.why, glass}); applyTask(S, pm); }
      if(!unlockChunk()) coinChunk();
      continue;
    }
    if(p.kind === 'SKILL') foodFirst(foodFor(p, S));
    meleeGear(p);
    /* Giants' Foundry names the alloy of the bars just gathered (MINIGAME:GF:50:IRON_STEEL) */
    const n0 = out.length, alloy = gatherSupplies(p);
    if(p.methodId === 'GF' && (t.why || '').includes('the bank holds')) t = Object.assign({}, t, {why:t.why.replace(GF_GEAR_RE, '')});
    if(alloy){
      const gear = gfGear.get(n0);
      t = Object.assign({}, t, {raw:`MINIGAME:GF:${p.level}:${alloy}`},
        gear ? {why:`${t.why || ''}${t.why ? ' | ' : ''}the bank holds ${gear.join(' and ').toLowerCase()} for quests, of this alloy's metals: if the bot melts it, its gather buys it again`} : {});
    }
    else if(p.methodId === 'GF' && o.mode === 'iron' && /^MINIGAME:GF:\d+:/.test(t.raw)) t = Object.assign({}, t, {raw:`MINIGAME:GF:${p.level}`});
    paySupplies(p);
    const m = taskMinutes(S, p, o);
    out.push(t);
    applyTask(S, p);
    if(p.kind === 'SKILL' && p.skill === 'THIEVING' && lvl(S, 'THIEVING') >= 50) sinceCoin = 0; else placed(p, m);
    if(!(t.why || '').startsWith(GP_WHY) && !unlockChunk()) coinChunk();
  }
  finishUnlock();
  oneOfEach();
  keepStocked(out, start, o, {pay:(i, c) => { for(let j = i; j < balAt.length; j++) balAt[j] -= c; }, coins:i => balAt[i], add:i => balAt.splice(i, 0, i ? balAt[i - 1] : coins), drop:i => balAt.splice(i, 1)});
  /* still short of coins: note it on the task where they run out */
  out.forEach((t, i) => { if(GP_SHORT_RE.test(t.why || '')) out[i] = Object.assign({}, t, {why:t.why.replace(GP_SHORT_RE, '')}); });
  const neg = unlocked ? -1 : balAt.findIndex(c => c < 0);
  if(neg >= 0){
    const most = -Math.min(...balAt.slice(neg));
    /* the list is made again (six times at most: each one can move the gathers) with those coins made before the task they run out at */
    /* (at a gather: the task it's for; otherwise the task ahead, whose own cost it was. The other of the two when
       the pass before made them there and it didn't help) */
    /* (1,000 more at least: about what a Sailing level pays) */
    const keyFrom = i => { const l = out.slice(Math.max(0, i)), at = l.find(t => !/^ACQUIRE:/i.test(t.raw) && !remade(t.why)); if(/hardcore safety/i.test((l[0] || {}).why || '')) return HC_KEY; return at ? shortKey(parseRaw(at.glass ? at.glass.raw : at.raw)) : ''; };
    const [i0, i1] = /^ACQUIRE:/i.test(out[neg].raw) ? [neg, neg - 1] : [neg - 1, neg], last = o.earnLast || {}, pass = o.earnPass || 0;
    const k = last.k === keyFrom(i0) && most >= last.most ? keyFrom(i1) : keyFrom(i0);
    if(o.mode === 'iron' && k && pass < 6 && lvl(S, 'SAILING') < sailTop){
      const was = o.earnAt || {};
      return addAcquires(list, start, Object.assign({}, o, {earnAt:Object.assign({}, was, {[k]:(was[k] || 0) + Math.max(most, 1000)}), earnPass:pass + 1, earnLast:{k, most}}));
    }
    const t0 = out[neg];
    out[neg] = Object.assign({}, t0, {why:`${(t0.why || '').replace(GP_SHORT_RE, '')} (about ${most.toLocaleString()} coins short by here, so the bot needs them from elsewhere)`});
  }
  /* a list that eats more cakes than Thieving steals, on the food task's note */
  if(foodTask && ranOut) foodTask.why += `. The list eats about ${ate.toLocaleString()} food in all: these run out around ${ranOut}, so have other food banked by then`;
  /* logs for Vale Totems chopped where their Woodcutting XP counts */
  return bankAfterSailing(wydinTrip(beadsBeforeImpCatcher(gatherLevels(materialsFirst(logsAsWoodcutting(out, start, o), start, o), start, o))), start, o);

  /* Last pass, whatever added the tasks: no quest, diary or milestone twice (the earliest stays), and one
     single-item ACQUIRE per item (later ones added to the earliest's amount; a repeated tool dropped; raw
     food after a bank cook kept apart) */
  function oneOfEach(){
    const seenKey = new Set(), first = new Map();
    for(let i = 0; i < out.length; i++){
      const t = out[i], p = parseRaw(t.raw);
      const drop = () => { out.splice(i, 1); balAt.splice(i, 1); i--; };
      if(p.entry && (p.kind === 'QUEST' || p.kind === 'DIARY' || p.kind === 'MILESTONE')){
        if(seenKey.has(p.key)){ drop(); continue; }
        seenKey.add(p.key);
        continue;
      }
      const m = t.raw.match(/^ACQUIRE:([^,&]+),(\d+)-(\d+)$/i);
      /* items in a gather of several (seeds for the birdhouse runs) count as gathered there too */
      if(!m){
        if(/^ACQUIRE:.*&/i.test(t.raw)) t.raw.slice(8).split('&').forEach(part => { const id = part.split(',')[0].trim().toLowerCase(); if(!first.has(id)) first.set(id, i); });
        continue;
      }
      const id = m[1].trim().toLowerCase();
      if(id === STRIKE_RUNE.toLowerCase()) continue;   /* (bought a few quests at a time) */
      const e = first.get(id);
      if(e === undefined || (/^raw /.test(id) && out.slice(e + 1, i).some(x => /^SKILL:COOKING:\d+:BANK/i.test(x.raw)))){ first.set(id, i); continue; }
      const tool = [...TOOL_ITEMS].some(k => acquireName(k).toLowerCase() === id);
      const add = +m[3] - (+m[2] - 1);
      /* your own gather joining an automatic one makes the joined task yours: automatic ones are made again
         on the next pass, and your amount would go with them (one of several items stays apart instead) */
      const auto = x => (x.why || '').startsWith(ACQUIRE_WHY), mine = !tool && add > 0 && !auto(t) && auto(out[e]);
      if(mine && out[e].raw.includes('&')) continue;
      if(!tool && add > 0){
        /* the earlier gather's part for this item gets the extra (one item of several, or the only one) */
        const raw = 'ACQUIRE:' + out[e].raw.slice(8).split('&').map(part => {
          const pm = part.match(/^([^,]+),(\d+)-(\d+)$/);
          return pm && pm[1].trim().toLowerCase() === id ? `${pm[1]},${pm[2]}-${+pm[3] + add}` : part;
        }).join('&');
        out[e] = Object.assign({}, out[e], {raw, why:mine
          ? `${t.why || `Your goal: ${m[1].trim()}`}; also for ${out[e].why.slice(ACQUIRE_WHY.length)} (one gather for every use)`
          : `${out[e].why || ''}; +${add} for a later task (one gather for every use)`});
      }
      drop();
    }
    /* Merged molten glass is all made at the first gather, and its Crafting XP (20 each) can take the
       account past a Crafting task that would have blown some of it (Crafting 20 on banked glass): that
       glass is then never blown and Crafting ends short. The first glassblowing gather blows it instead. */
    const gi = out.findIndex(t => /^ACQUIRE:Molten glass,\d+-\d+$/i.test(t.raw));
    if(gi < 0) return;
    /* (only lists still blowing glass through ACQUIRE tasks, from before the backend blew banked glass) */
    const bi = out.findIndex((t, i) => i > gi && (() => { const m = t.raw.match(/^ACQUIRE:([^,&]+),(\d+)-(\d+)$/i); return m && GLASS_IDS.has(m[1].trim().toLowerCase()); })());
    if(bi < 0) return;
    const keep = +out[gi].raw.match(/,(\d+)-/)[1] - 1;
    const left = Math.floor(((simulate(out, start, o).end.items || {})['molten glass'] || 0) - keep);
    if(left < 5) return;
    const grow = (j, n, note) => { const m = out[j].raw.match(/^ACQUIRE:([^,&]+),(\d+)-(\d+)$/i);
      out[j] = Object.assign({}, out[j], {raw:`ACQUIRE:${m[1]},${m[2]}-${+m[3] + n}`, why:`${out[j].why || ''}; ${note}`}); };
    grow(bi, left, `+${left} to blow the rest of the molten glass`);
    /* the blown glass earns less than that Crafting task would have: a Crafting level still short later gets
       just enough more glass made and blown at this first pair (45 XP a glass) */
    const sm = simulate(out, start, o);
    const k = sm.rows.findIndex((r, i) => i > bi && r.issues.some(x => x.t === 'skill' && x.skill === 'CRAFTING'));
    if(k < 0) return;
    const need = Math.max(...sm.rows[k].issues.filter(x => x.t === 'skill' && x.skill === 'CRAFTING').map(x => x.need));
    const n = Math.ceil((xpFor(need) - sm.states[k].xp.CRAFTING) / 45 * 1.05);
    if(n > 0){ grow(gi, n, `+${n} for Crafting ${need} later`); grow(bi, n, `+${n} for Crafting ${need} later`); }
  }
  /* Crafting `to` from glass: enough molten glass for every band (20 XP each when made), then one
     ACQUIRE per glass item, the amount its band needs (glass XP + blowing XP per item) */
  function glassTasks(to, glass){
    const cur = S.xp.CRAFTING, plan = [];
    for(const [name, x, a, b] of GLASS_TIERS){
      const lo = Math.max(cur, xpFor(a)), hi = Math.min(xpFor(to), xpFor(b));
      if(hi > lo) plan.push([name, Math.ceil((hi - lo) / (x + 20))]);
    }
    const push = (raw, why) => { const m = taskMinutes(S, parseRaw(raw), o); out.push({raw, why, glass}); applyTask(S, parseRaw(raw)); placed(null, m); };
    /* one glass-then-blow pair per band, split so no pair runs past the max task length */
    const maxQ = Math.max(100, Math.floor((o.capMin || 120) / 60 / (1 / 1500 + 1 / 1750)));
    for(const [name, all] of plan){
      for(let left = all; left > 0;){
        const q = Math.min(left, maxQ); left -= q;
        const price = q * SHOP_PRICE['Molten glass'];
        if(price > coins) earnCoins(price, `${q} molten glass for Crafting ${to} (sand and soda ash)`);
        coins -= price;
        const g0 = stock('Molten glass');
        push(`ACQUIRE:Molten glass,${g0 + 1}-${g0 + 1 + q}`, `${GLASS_WHY}Crafting ${to}: make ${q} molten glass for ${name.toLowerCase()} (sand and soda ash at a furnace, 20 XP each), ${g0 + 1} kept so it does not trigger again`);
        const h = stock(name);
        push(`ACQUIRE:${acquireName(name)},${h + 1}-${h + 1 + q}`, `${GLASS_WHY}Crafting ${to}: blow ${q} ${name.toLowerCase()}`);
      }
    }
    if(lvl(S, 'CRAFTING') < to) raise(S, 'CRAFTING', to);
  }
  /* coins a training task's bought supplies cost (planks for Mahogany Homes, molten glass) */
  function supplyCoins(S0, p){
    if(p.kind !== 'SKILL' || !p.skill || !p.level || lvl(S0, p.skill) >= p.level) return 0;
    if(p.skill === 'COOKING' && !p.mod && lvl(S0, 'COOKING') < COOK_TOP){
      let c = 0;
      for(const [name, x, a, b, price, stop, stockW] of COOK_FISH){
        const lo = Math.max(S0.xp.COOKING, xpFor(a)), hi = Math.min(xpFor(COOK_TOP), xpFor(b));   /* bought fish go to 35 */
        if(hi > lo) c += fishCost(price, stockW, Math.ceil(Math.ceil((hi - lo) / x) / ((cookSuccess(lvlOf(lo), a, stop) + cookSuccess(lvlOf(hi), a, stop)) / 2) * 1.1) + (COOK_FISH_EXTRA[name] || 0));
      }
      return c;
    }
    return trainingSupplies(S0, p, o, false, true).reduce((a, it) => a + (SHOP_PRICE[it.name] || 0) * it.qty, 0);
  }
  function paySupplies(p){
    const c = supplyCoins(S, p);
    if(!c) return;
    if(c > coins) earnCoins(c, `${SKILL_LABEL(p.skill)} ${p.level} supplies`);
    coins -= c;
  }
  /* SKILL:COOKING:<level>:BANK cooks every raw food in the bank, raw quest food included (its ACQUIRE would
     then buy it again, and the next bank cook cook it again). So on an ironman whose plan trains Cooking,
     all of 1-35 comes before the first raw food bought for a quest; above 35 is the Mess hall, which does
     not use the bank. */
  function cookEarly(){
    if(cookEarlyDone || o.mode !== 'iron' || !cookPlanned || lvl(S, 'COOKING') >= cookTo) return;
    cookEarlyDone = true;
    fishTasks(cookTo, {id:'cook_early', raw:`SKILL:COOKING:${cookTo}`, why:`Ironman Cooking to ${cookTo} on bought fish, before any raw food is bought for quests (cooking the bank would cook it)`});
  }
  /* Cooking `to` (35 at most) on bought fish: one cooked-fish ACQUIRE per band, enough cooked fish for its
     XP; coins for the raw fish bought (burnt ones included, prices rising as the stock goes down) */
  function fishTasks(to, glass){
    /* every fish in one trip to Frankie's (one ACQUIRE, items from the same shop joined with &), then one
       bank cook to the level: as Cooking rises it moves on to the next fish (herring at 5, mackerel at 10,
       cod at 18). Amounts per level band, with a cautious burn rate plus 10% spare. */
    const parts = [], words = [], left = {};
    let total = 0, cooked = 0;
    for(const [name, x, a, b, price, stop, stockW] of COOK_FISH){
      const lo = Math.max(S.xp.COOKING, xpFor(a)), hi = Math.min(xpFor(to), xpFor(b));
      if(hi <= lo) continue;
      const q = Math.ceil((hi - lo) / x);
      const ok = (cookSuccess(lvlOf(lo), a, stop) + cookSuccess(lvlOf(hi), a, stop)) / 2;
      const raw = Math.ceil(q / ok * 1.1) + (COOK_FISH_EXTRA[name] || 0), cost = fishCost(price, stockW, raw);
      const h = stock(name);
      parts.push(`${acquireName(name)},${h + 1}-${h + 1 + raw}`);
      words.push(`${raw} ${name.toLowerCase().replace('raw ', '')} (${a}+)`);
      left[name.toLowerCase()] = 0;   /* the bank cook goes lowest fish first and cooks everything, spares included */
      total += cost; cooked += q;
    }
    if(!parts.length) return;
    /* the coins are made first, if short of 1.35x the estimate */
    const want = Math.ceil(total * FISH_COIN_SPARE);
    if(want > coins) earnCoins(want, `raw fish for Cooking ${to} (about ${total.toLocaleString()} coins, ${want.toLocaleString()} banked first)`);
    coins -= total;
    const r = `ACQUIRE:${parts.join('&')}`;
    const m = taskMinutes(S, parseRaw(r), o);
    out.push({raw:r, why:`Cooking ${to}: buy every fish in one trip to Frankie's (Port Piscarilius): ${words.join(', ')}, about ${total.toLocaleString()} coins with burns, 10% spare and price rises (1% a fish, stock bought out each world); each kept 1 so it does not trigger again`, glass});
    applyTask(S, parseRaw(r)); placed(null, m);
    const ck = `SKILL:COOKING:${to}:BANK`, pk = parseRaw(ck), mk = taskMinutes(S, pk, o);
    out.push({raw:ck, why:`Cooking ${to}: cook all the banked fish in one go (about ${cooked} cooked)`, glass});
    applyTask(S, pk); placed(pk, mk);
    /* the bank cook cooks every raw food in the bank, lowest level first, until none is left */
    if(S.items){ for(const id of Object.keys(S.items)) if(/^raw /.test(id)) S.items[id] = 0; Object.assign(S.items, left); }
  }
  function gatherSupplies(p){
    /* Giants' Foundry: its bars, in one gather (GF_BARS) */
    if(p.methodId === 'GF'){
      const pick = o.mode === 'iron' && p.level && lvl(S, 'SMITHING') < p.level ? gfBars(S) : null;
      if(!pick) return;
      /* smelting the bars gives Smithing XP first (6.2 a bronze bar, 12.5 iron, 17.5 steel), so fewer are
         needed. Bars already banked aren't counted: this gather's min is the whole bank + 1, so the task
         has to leave that many (it fires again below it) */
      const [bars, per, alloy] = pick, unit = 28 / bars.length, smelt = bars.reduce((a, n) => a + (GF_SMELT_XP[n] || 0), 0);
      const each = Math.ceil((xpFor(p.level) - S.xp.SMITHING) * 1.1 / (bars.length * per + 1.1 * smelt) / unit) * unit;
      const parts = [], words = [];
      for(const n of bars){
        const q = each, min = stock(n) + 1;
        parts.push(`${acquireName(n)},${min}-${min + q}`);
        words.push(`${q} ${n.toLowerCase()}s`);
      }
      /* quest gear of these metals still banked (foundryBeforeGear couldn't put the Foundry first) */
      const gear = Object.keys(GF_MELT).filter(n => bars.includes(GF_MELT[n]) && stock(n) > 0);
      if(gear.length) gfGear.set(out.length, gear);
      if(parts.length) pushGather('ACQUIRE:' + parts.join('&'),
        `${ACQUIRE_WHY}Giants' Foundry ${p.level}: ${words.join(' and ')}, smelted from the ore gathered first (${unit} of each a sword, about ${per} XP a bar, 10% spare), for the ${alloy.toLowerCase().replace('_', ' and ')} alloy the task names`);
      return alloy;
    }
    /* ironman training that burns or uses supplies: gather them right before the task */
    const vale = p.methodId === 'VALE';
    if((p.kind === 'SKILL' || vale) && p.skill && p.level && lvl(S, p.skill) < p.level){
      /* Vale Totems needs oak logs at least (15 Woodcutting) */
      if(vale && lvl(S, 'WOODCUTTING') < VALE_LOGS[0][2]){
        const rw = `SKILL:WOODCUTTING:${VALE_LOGS[0][2]}`, pw = parseRaw(rw), mw = taskMinutes(S, pw, o);
        ensureSteel('WOODCUTTING');
        out.push({raw:rw, why:`Woodcutting ${VALE_LOGS[0][2]} to chop oak logs for Vale Totems`}); applyTask(S, pw); placed(pw, mw);
      }
      const label = vale ? `Vale Totems (Fletching ${p.level})` : `${SKILL_LABEL(p.skill)} ${p.level}`;
      const moreSame = base.slice(pos + 1).some(t => { const q = parseRaw(t.raw); return vale ? q.methodId === 'VALE' : q.kind === 'SKILL' && q.skill === p.skill; });
      for(const it of trainingSupplies(S, p, o, moreSame)){
        const have = stock(it.name);
        if(spare(it.name) >= it.qty) continue;   /* stocked by an earlier gather (above what it keeps) */
        /* One gather per goal level. The bot withdraws whole inventories (27 logs + tinderbox or knife),
           so the bank drops by full inventories: max = min + the amount to use rounded up to inventories
           (+ any extra chopped for Woodcutting), which leaves at least min banked once the goal level
           is reached, so the task never re-triggers. */
        let extra = it.bridge ? it.bridge.extra : 0;
        const use = it.qty - extra;
        /* a gather that gives XP itself (molten glass made at a furnace) is exact: rounding it up to
           inventories could reach the goal level on its own and leave the training task empty */
        const unit = it.made ? 1 : vale || LOG_NAMES.has(it.name) ? 27 : INV_UNIT[p.skill] || 27, inv = Math.ceil(use / unit);
        /* logs: the same trip also chops the logs later Firemaking and Vale Totems tasks will use (and
           quests in between), so neither has to gather again; chopping them counts toward the extra
           Woodcutting a better log needs */
        const later = LOG_NAMES.has(it.name) ? laterLogs(p, it.name, it.qty) : null;
        let more = 0;
        if(later && later.qty){ more = Math.max(later.qty, extra); extra = 0; }
        const min = have + 1, max = min + inv * unit + extra + more;
        pushGather(`ACQUIRE:${acquireName(it.name)},${min}-${max}`,
          `${ACQUIRE_WHY}${label}: ${use} to ${it.made ? 'make and use' : `use = ${inv} inventor${inv === 1 ? 'y' : 'ies'} of ${unit}`}`
          + (extra ? `, +${extra} so Woodcutting reaches ${it.bridge.wc} for ${it.bridge.log.toLowerCase()}` : '')
          + (more ? `, +${more} for ${later.what.join(', ')} later (one trip)` : '')
          + `, ${min} kept so it does not trigger again`);
      }
    }
  }
  /* The logs later tasks will use of the same kind: Firemaking and Vale Totems tasks after this one, until
     each moves on to a better log, plus quests in between that need it. Each training task's share is
     rounded up to whole inventories, so the bank never drops below this gather's minimum. */
  function laterLogs(p, name, own){
    const T = cloneState(S), wx = GATHER_XP[name][1];
    T.xp.WOODCUTTING += own * wx;
    applyTask(T, p);
    const open = {fm:true, vale:true, fl:true}, what = [];
    let qty = 0;
    for(const t of base.slice(pos + 1)){
      if(!open.fm && !open.vale && !open.fl) break;
      const q = parseRaw(t.raw);
      const kind = q.methodId === 'VALE' ? 'vale' : q.kind === 'SKILL' && q.skill === 'FIREMAKING' ? 'fm'
        : q.kind === 'SKILL' && q.skill === 'FLETCHING' ? 'fl' : null;   /* Fletching 10-20 fletches logs */
      if(kind && q.level > lvl(T, q.skill) && open[kind]){
        const sup = trainingSupplies(T, q, o, false);
        const mine = sup.find(x => x.name === name);
        if(mine){
          qty += Math.ceil(mine.qty / 27) * 27;
          T.xp.WOODCUTTING += mine.qty * wx;
          what.push(kind === 'vale' ? `Vale Totems to ${q.level}` : kind === 'fl' ? `Fletching to ${q.level}` : `Firemaking to ${q.level}`);
        }
        if(sup.some(x => x.name !== name)) open[kind] = false;   /* moved on to a better log */
      } else if(q.kind === 'QUEST' && q.entry && !T.done.has(q.key)){
        const n = (IRON_QUEST_ITEMS[q.entry.id] || []).filter(it => it.name === name).reduce((a, it) => a + it.qty, 0);
        if(n){ qty += n; what.push(q.entry.name); }
      }
      applyTask(T, q);
    }
    return {qty, what};
  }
}

/* The last planning steps, shared by the page and the tests: gathers (ironmen), dropping training that
   gathering XP already covers (chopping for Firemaking, mining for bars) with the gathers rebuilt after
   so none is left behind for a dropped task, the farm-run safety net, and the final lamp check. */
/* The rogue outfit doubles the house keys for stealing valuables: it goes in as soon as the account
   has its 50 Agility and 50 Thieving, not wherever it sat in the list */
function rogueOutfitEarly(list, start, o){
  const at = list.findIndex(t => parseRaw(t.raw).key === 'MILESTONE:ROGUES_OUTFIT');
  if(at < 0 || start.done.has('MILESTONE:ROGUES_OUTFIT')) return list;
  const s = simulate(list, start, o);
  for(let i = 0; i < at; i++){
    const S = s.states[i + 1];
    if(!S || lvl(S, 'AGILITY') < 50 || lvl(S, 'THIEVING') < 50) continue;
    const out = list.slice(), [t] = out.splice(at, 1);
    out.splice(i + 1, 0, t);
    return simulate(out, start, o).issues > s.issues ? list : out;
  }
  return list;
}
/* Logs gathered for Vale Totems or Firemaking give Woodcutting XP as they are chopped. A log gather placed
   where that XP is wasted or comes too late (10,000 redwoods for Vale Totems chopped once Woodcutting was
   already 99: 3.9M Woodcutting XP for nothing) moves earlier: to just before the first Woodcutting training
   it can stand in for, else to the first point Woodcutting allows those logs. The chopping becomes the
   training, and Woodcutting tasks it covers drop out (dropRedundant). Run at the end of addAcquires, so it
   holds whenever the gathers are made again. A move is kept only when it leaves fewer tasks unmet, or as
   many and a quicker list, and nothing in between uses those logs first. */
/* Imp Catcher's four beads are one gather, directly before the quest: the bot hands them in with the beads
   still in its inventory (the user, 2026-12-10) */
function beadsBeforeImpCatcher(list){
  const qi = list.findIndex(t => parseRaw(t.raw).key === 'QUEST:IMP_CATCHER');
  const isBead = t => /^ACQUIRE:(Black|Yellow|Red|White) bead,\d+-\d+$/i.test(t.raw.trim()) && (t.why || '').startsWith(ACQUIRE_WHY);
  if(qi < 0) return list;
  const beads = list.slice(0, qi).filter(isBead);
  if(beads.length < 2) return list;
  const one = {raw:'ACQUIRE:' + beads.map(t => t.raw.trim().slice(8)).join('&'), why:`${ACQUIRE_WHY}Imp Catcher: the four beads in one trip, handed in straight after`};
  const rest = list.filter(t => !beads.includes(t)), at = rest.findIndex(t => parseRaw(t.raw).key === 'QUEST:IMP_CATCHER');
  return rest.slice(0, at).concat([one], rest.slice(at));
}
/* Raw beef and raw chicken both come from Wydin's Food Store in Port Sarim: one gather for the two, so nothing
   can come between them (the user, 2026-12-29). It goes where the first of them was, unless a bank cook in
   between would cook what it bought. Your own gathers stay as they are. */
function wydinTrip(list){
  const at = item => list.findIndex(t => new RegExp(`^ACQUIRE:Raw ${item},\\d+-\\d+$`, 'i').test(t.raw.trim()) && (t.why || '').startsWith(ACQUIRE_WHY));
  const b = at('beef'), c = at('chicken'), i = Math.min(b, c), j = Math.max(b, c);
  if(i < 0 || list.slice(i + 1, j).some(t => /^SKILL:COOKING:\d+:BANK/i.test(t.raw))) return list;
  const what = k => list[k].why.slice(ACQUIRE_WHY.length).replace(/, \d+ kept so it does not trigger again/, '');
  /* (what each is for only when that differs: "1 needed" for the same quest says nothing new) */
  const quest = k => what(k).replace(/: \d+ needed.*$/, ''), more = quest(b) !== quest(c) || [b, c].some(k => !/: 1 needed$/.test(what(k)));
  const one = {raw:`ACQUIRE:${[b, c].map(k => list[k].raw.trim().slice(8)).join('&')}`,
    why:`${ACQUIRE_WHY}${quest(i)}: raw beef and raw chicken in one trip to Wydin's Food Store (Port Sarim)${more ? `. Beef for ${what(b)}; chicken for ${what(c)}` : ''}`};
  const out = list.slice();
  out.splice(j, 1);
  out[i] = one;
  return out;
}
/* The bot ends a Sailing task with a full inventory, and an ACQUIRE task right after doesn't bank first: it
   can run out of room (bought food) and crash. A quest or skill task starts with an inventory clean-up, so
   one always goes between Sailing and a gather: the Sailing (with the coin tasks and gathers that lead up to
   it: Pandemonium) moves up to just before the quest or skill task ahead of it, after that
   task's own gathers. Run at the end of addAcquires, and again last wherever tasks are dropped or moved after
   that (the tidy at the end of a plan and of Optimize, breakRuns, a new Max task, Fix here): one of those can
   take out just the task that was in between. A move is kept only when it leaves no more tasks unmet and the
   list about as quick. */
const BARE_SKILLS = new Set(['AGILITY', 'HUNTER', 'THIEVING', 'FISHING']);
/* how many gathers come straight after a Sailing: what a reorder must not add to */
const sailThenGather = list => list.reduce((n, t, i) => n + (i && /^ACQUIRE:/i.test(t.raw) && /^SKILL:SAIL/i.test(list[i - 1].raw) ? 1 : 0), 0);
function bankAfterSailing(list, start, o, second){
  const S_done = p => start.done.has(p.key);
  const isAcq = t => /^ACQUIRE:/i.test(t.raw.trim());
  const isSail = t => { const p = parseRaw(t.raw); return p.kind === 'SKILL' && p.skill === 'SAILING'; };
  const lead = t => isAcq(t) || parseRaw(t.raw).key === 'QUEST:PANDEMONIUM' || (t.why || '').startsWith(GP_WHY) || (t.why || '').startsWith(FOOD_WHY);   /* (the cakes a Sailing takes to sea) */
  let cur = list, s0 = null;
  if(!sailThenGather(list)) return list;
  /* (a list that ends on the goal you clicked keeps it last; a Total Level Goal list ends on any task) */
  const last = list[list.length - 1], endGoal = /^Goal: (?![\d,]+ total level)/.test(last.why || '') ? last : null;
  for(let i = 0; i < cur.length - 1; i++){
    if(!isSail(cur[i]) || !isAcq(cur[i + 1])) continue;
    s0 = s0 || simulate(cur, start, o);
    const ok = cand => { if(sailThenGather(cand) >= sailThenGather(cur)) return false; const s1 = simulate(cand, start, o); if(s1.issues > s0.issues || s1.total > s0.total * 1.01 + 5 || foodLate(s1, o) > foodLate(s0, o)) return false; cur = cand; s0 = s1; return true; };
    /* (Thieving that steals the cakes it takes to sea stays ahead of it as well) */
    const cakes = k => { const p = parseRaw(cur[k].raw); return p.kind === 'SKILL' && p.skill === 'THIEVING' && lvl(s0.states[k], 'THIEVING') < CAKE_TOP && !(cur[k].why || '').startsWith(BANK_WHY); };
    /* the nearest tasks ahead of it that can go behind it (a few are tried) */
    const ahead = [], behind = j => cur.slice(0, j).concat(cur.slice(j + 1, i + 1), [cur[j]], cur.slice(i + 1));
    for(let j = i - 1, tries = 0; j >= 0 && tries < 4; j--){
      /* (nothing goes between Imp Catcher and its beads) */
      if(lead(cur[j]) || cakes(j) || parseRaw(cur[j].raw).key === 'QUEST:IMP_CATCHER') continue;
      const T = cur[j];
      /* never the quest that paid for the coin tasks or the task that opened the bank (X Marks the Spot, Thieving 5) */
      if(parseRaw(T.raw).kind === 'STARTER' || T.hc && tries || isCoinWhy(T.why) || (T.why || '').startsWith(BANK_WHY)) break;
      tries++;
      if(!isSail(T)) ahead.push(j);
    }
    if(ahead.some(j => ok(behind(j)))) continue;
    /* nothing ahead of it to swap with (the list opens with the coin tasks): a later quest that needs no
       items, coins or food (the Natural History Quiz) moves in right after the Sailing: one of the next 30 tasks,
       or else the first one further down (Romeo & Juliet was 31 tasks away) */
    for(const reach of [30, cur.length]){
    for(let k = i + (reach === 30 ? 2 : 30); k < Math.min(cur.length, i + reach); k++){
      const t = cur[k], p = parseRaw(t.raw);
      if(t === endGoal || isAcq(cur[k - 1]) || p.kind !== 'QUEST' || !p.entry || S_done(p) || (IRON_QUEST_ITEMS[p.entry.id] || []).length || fightsIn(p.entry) || COINS_HELD[p.entry.id]) continue;
      if(ok(cur.slice(0, i + 1).concat([t], cur.slice(i + 1, k), cur.slice(k + 1)))) break;
    }
    if(!isAcq(cur[i + 1])) break;
    /* no such quest either (a list that only trains): the next training of a skill that needs nothing gathered */
    const seen = new Set();
    for(let k = i + 2; k < Math.min(cur.length, i + reach); k++){
      const t = cur[k], p = parseRaw(t.raw);
      if(!p.skill || seen.has(p.skill)) continue;
      seen.add(p.skill);
      if(t === endGoal || p.kind !== 'SKILL' || !BARE_SKILLS.has(p.skill) || isAcq(cur[k - 1]) || lead(t)) continue;
      if(ok(cur.slice(0, i + 1).concat([t], cur.slice(i + 1, k), cur.slice(k + 1)))) break;
    }
    if(!isAcq(cur[i + 1])) break;
    }
    /* still stuck: the task ahead of it is what keeps an earlier Sailing off a gather (The Restless Ghost, between
       coin tasks for a pickaxe and for fish). It goes behind this one when the earlier Sailing finds another */
    if(!second && isAcq(cur[i + 1])) ahead.some(j => { const c = behind(j); return sailThenGather(c) <= sailThenGather(cur) && ok(bankAfterSailing(c, start, o, true)); });
  }
  return cur;
}
function logsAsWoodcutting(list, start, o){
  const wcAt = {};
  FM_LOGS.concat(VALE_LOGS).forEach(([n, , w]) => { wcAt[n.toLowerCase()] = w; });
  if(!list.some(t => { const m = t.raw.match(/^ACQUIRE:([^,&]+),\d+-\d+$/i); return m && wcAt[m[1].trim().toLowerCase()] > 1; })) return list;
  let out = list.slice(), s = simulate(out, start, o);
  const lock = out.reduce((a, t, i) => t.hc || parseRaw(t.raw).kind === 'STARTER' ? i : a, -1);
  const tried = new Set();
  for(let guard = 0; guard < 20; guard++){
    let moved = false;
    for(let g = 0; g < out.length && !moved; g++){
      const m = out[g].raw.match(/^ACQUIRE:([^,&]+),(\d+)-(\d+)$/i);
      if(!m || tried.has(out[g])) continue;
      const id = m[1].trim().toLowerCase(), w = wcAt[id];
      if(!(w > 1)) continue;
      tried.add(out[g]);
      let train = -1, first = -1;
      for(let i = lock + 1; i < g; i++){
        if(lvl(s.states[i], 'WOODCUTTING') < w) continue;
        if(first < 0) first = i;
        const r = s.rows[i];
        if(levelTask(r.p) && r.p.skill === 'WOODCUTTING' && !r.redundant){ train = i; break; }
      }
      const stock = st => ((st && st.items) || {})[id] || 0;
      for(const at of [...new Set([train, first])].filter(x => x >= 0)){
        const next = out.slice(0, at).concat([out[g]], out.slice(at, g), out.slice(g + 1));
        const s2 = simulate(next, start, o);
        if(stock(s2.states[g + 1] || s2.end) + 0.5 < stock(s.states[g + 1] || s.end)) continue;
        if(!(s2.issues < s.issues || (s2.issues === s.issues && s2.total < s.total - 1))) continue;
        out = next; s = s2; moved = true;
        break;
      }
    }
    if(!moved) break;
  }
  return out;
}
/* Joining gathers can put log chopping (or mining) ahead of a training task that stops at its own level either way:
   that XP is then lost, and a later gather ends up a little short of the level it was planned at (Optimize had
   maple logs gathered at 44 Woodcutting, 2026-12-29). The training it's short of goes right before the gather: the
   list's own task for that level when it comes later, or else a new one. Woodcutting and Mining only: they train
   with nothing to gather first. Run at the end of addAcquires, so every rebuild comes out the same; kept only when it leaves
   fewer tasks unmet. */
const LEVEL_WHY = 'Gather level first: ';
const LEVEL_SKILLS = ['WOODCUTTING', 'MINING'];
function gatherLevels(list, start, o){
  let out = list, s = simulate(out, start, o);
  const auto = t => /^ACQUIRE:/i.test(t.raw) && (t.why || '').startsWith(ACQUIRE_WHY);
  for(let i = 0; i < out.length; i++){
    if(!auto(out[i]) || !s.rows[i].issues.length) continue;
    const S = cloneState(s.states[i]), add = [], from = new Set();
    for(const part of out[i].raw.slice(8).split('&')){
      const id = part.replace(/,.*$/, '').trim().toLowerCase();
      const key = Object.keys(ACQUIRE_ITEMS).find(k => acquireName(k).toLowerCase() === id);
      for(const sk of key ? LEVEL_SKILLS : []){
        const need = ACQUIRE_ITEMS[key].req[sk] || 0;
        if(lvl(S, sk) >= need) continue;
        const why = `${LEVEL_WHY}${SKILL_LABEL(sk)} ${need} for the ${id}`;
        const own = out.find((t, k) => k > i && !t.hc && !from.has(t) && t.raw.trim().toUpperCase() === `SKILL:${sk}:${need}`);
        if(own) from.add(own);
        while(lvl(S, sk) < need){
          let b = lvl(S, sk) + 1;
          while(b < need && trainMinutes(S, sk, b + 1, o) <= (o.capMin || 120)) b++;
          const raw = `SKILL:${sk}:${b}`;
          add.push(own && b === need ? Object.assign({}, own, {why, own:own.own !== undefined ? own.own : own.why || ''}) : {raw, why});
          applyTask(S, parseRaw(raw));
          if(lvl(S, sk) < b) break;   /* (can't be trained: left as it was) */
        }
      }
    }
    if(!add.length) continue;
    const next = out.slice(0, i).concat(add, out.slice(i).filter(t => !from.has(t))), s2 = simulate(next, start, o);
    if(s2.issues >= s.issues) continue;
    out = next; s = s2; i += add.length;
  }
  return out;
}
/* The parts of an ACQUIRE: [{id, min, max}] */
const acqParts = raw => /^ACQUIRE:/i.test(raw) ? raw.slice(8).split('&').map(x => x.match(/^(.*),\s*(\d+)\s*(?:-\s*(\d+))?$/)).filter(Boolean)
  .map(m => ({id:m[1].trim().toLowerCase(), min:+m[2], max:Math.max(+m[2], +(m[3] || m[2]))})) : [];
/* a gather with n more of one of its items (from: with a new minimum too) */
function acqMore(t, id, n, what, from){
  const raw = 'ACQUIRE:' + t.raw.slice(8).split('&').map(x => {
    const m = x.match(/^([^,]+),(\d+)(?:-(\d+))?$/);
    if(!m || m[1].trim().toLowerCase() !== id) return x;
    const min = from || +m[2];
    return `${m[1]},${min}-${+(m[3] || m[2]) + min - m[2] + n}`;
  }).join('&');
  return Object.assign({}, t, {raw}, n > 0 ? {why:`${t.why || ''}; +${n} for ${what} (one gather for every use)`} : {});
}
/* The last count of what is banked, over the whole list as it stands: a gather is sized when it goes in, and what joins
   an earlier one after that (or training that uses more in the end) changes what is banked at every task below. Then
   - a gather of several items whose minimum is already banked gets a minimum just above the bank, so it starts;
   - a quest short of an item gets it from the last gather of that item before it, and logs, bars, glass and bones that training
     would take below the gather's minimum too (the bot would go back and gather it all again): still one gather an item;
   - a quest item that could only be gathered later when the gathers were made comes up to its quest.
   book: the coins as each task starts (addAcquires); without it only what costs next to nothing is added. */
function keepStocked(out, start, o, book){
  const auto = t => (t.why || '').startsWith(ACQUIRE_WHY), tools = new Set([...TOOL_ITEMS].map(k => acquireName(k).toLowerCase()));
  const cheap = (id, n) => book || shopPrice(id) * n <= 60;
  const trains = id => / bar$|^(molten glass|dragon bones)$/.test(id) || [...LOG_NAMES].some(n => n.toLowerCase() === id);
  const tried = new Set();
  let changed = false;
  for(let g = 0; g < 60; g++){
    const S = cloneState(start), last = {};
    if(!S.items) S.items = {};
    let hit = null;
    for(let i = 0; i < out.length && !hit; i++){
      const p = parseRaw(out[i].raw), own = acqParts(out[i].raw);
      for(const x of own){
        const have = S.items[x.id] || 0;
        if(have >= x.min && auto(out[i]) && own.length > 1 && x.max > x.min && / (bar|rune)$/.test(x.id)){
          out[i] = acqMore(out[i], x.id, 0, '', have + 1); changed = true;
          last[x.id] = {i, min:have + 1};
        } else if(have < x.min) last[x.id] = auto(out[i]) ? {i, min:x.min} : null;
      }
      if(p.kind === 'QUEST' && p.entry && !S.done.has(p.key)) for(const it of IRON_QUEST_ITEMS[p.entry.id] || []){
        const id = acquireName(it.name).toLowerCase(), have = S.items[id] || 0, L = last[id];
        if(it.name === 'Coins' || TOOL_ITEMS.has(it.name) || have >= it.qty + (L ? L.min : 0) || NOT_BUYABLE[id] || !ACQUIRE_ITEMS[it.name] || tried.has(p.key + id)) continue;
        /* training that uses an item it has no gather for (fly fishing's feathers): the bot refills the earlier gather
           by itself, so only what one refill lacks is added */
        if(L && !trains(id) && have < L.min){
          const x = acqParts(out[L.i].raw).find(y => y.id === id), n = it.qty + L.min - x.max;
          tried.add(p.key + id);
          S.items[id] = Math.max(x.max, it.qty + L.min);
          if(n > 0 && cheap(id, n)) hit = {id, n, i, L, what:p.entry.name};
          if(hit) break;
          continue;
        }
        /* (an amulet's sapphire and mould cost coins: questLevels has the whole gather made again for it instead) */
        if(L ? !cheap(id, it.qty) : L === null || !canAcquire(it.name, S) || (it.trip && !book) || (MADE_FROM[it.name] || []).some(m => SHOP_PRICE[m[0]])) continue;
        tried.add(p.key + id);
        hit = {id, name:it.name, n:it.qty + (L ? L.min : 0) - have, i, L, have, what:p.entry.name, qty:it.qty};
        break;
      }
      if(hit) break;
      const S0 = p.skill && p.level && Object.keys(last).some(id => last[id] && trains(id)) ? cloneState(S) : null;
      applyTask(S, p);
      if(S0) for(const id of Object.keys(last)){
        const L = last[id];
        if(!L || !trains(id) || (S.items[id] || 0) >= L.min || tried.has(i + id)) continue;
        /* what the task takes with plenty banked */
        const T = cloneState(S0), lots = 1e6;
        T.items[id] = (T.items[id] || 0) + lots;
        applyTask(T, p);
        const n = Math.ceil(L.min - (T.items[id] - lots));
        tried.add(i + id);
        if(n <= 0 || !cheap(id, n)) continue;
        hit = {id, n, i, L, what:`${SKILL_LABEL(p.skill)} ${p.level}`};
        break;
      }
    }
    if(!hit) break;
    changed = true;
    const price = shopPrice(hit.id);
    if(hit.L){
      out[hit.L.i] = acqMore(out[hit.L.i], hit.id, hit.n, hit.what);
      if(book) book.pay(hit.L.i, price * hit.n);
      continue;
    }
    /* no gather of it above: its own further down comes up here (never two), or a new one */
    const j = out.findIndex((t, k) => k > hit.i && auto(t) && acqParts(t.raw).length === 1 && acqParts(t.raw)[0].id === hit.id && !/^raw /.test(hit.id));
    const more = j < 0 ? 0 : acqParts(out[j].raw)[0].max - acqParts(out[j].raw)[0].min, min = hit.have + 1;
    if(price && (!book ? price * (hit.qty + more) > 60 : book.coins(hit.i) < price * (hit.qty + more))) continue;
    const label = j < 0 ? '' : out[j].why.slice(ACQUIRE_WHY.length).split(':')[0];
    if(j >= 0){ out.splice(j, 1); if(book){ book.pay(j, -price * more); book.drop(j); } }
    out.splice(hit.i, 0, {raw:`ACQUIRE:${acquireName(hit.name)},${min}-${min + hit.qty + more}`, why:`${ACQUIRE_WHY}${hit.what}: ${hit.qty} needed, ${min} kept so it does not trigger again${more ? `; +${more} for ${label} (one gather for every use)` : ''}`});
    if(book){ book.add(hit.i); book.pay(hit.i, price * (hit.qty + more)); }
  }
  return changed;
}
/* Every material before what it's made into (the user, 2026-12-30: ACQUIRE:Silver bar with no silver ore banked stops
   the bot). Walks the finished list with what the bank holds: a gather of something the bot makes that is short of a
   material gets that material's own gather right before it, or an earlier gather of the same ore made bigger (one
   gather per item) unless training in between would use it up. Your own gathers get theirs too. */
const MADE_HOW = {SMITHING:'smelted into', CRAFTING:'crafted into', HERBLORE:'mixed into', COOKING:'cooked into', FLETCHING:'fletched into'};
function materialsFirst(list, start, o){
  const parts = raw => /^ACQUIRE:/i.test(raw) ? raw.slice(8).split('&').map(x => x.match(/^(.*),\s*(\d+)\s*(?:-\s*(\d+))?$/)).filter(Boolean)
    .map(m => ({id:m[1].trim().toLowerCase(), min:+m[2], max:Math.max(+m[2], +(m[3] || m[2]))})) : [];
  if(!list.some(t => parts(t.raw).some(x => MADE_BY_ID[x.id]))) return list;
  const auto = t => (t.why || '').startsWith(ACQUIRE_WHY);
  const build = join => {
    const S = cloneState(start), out = [], kept = {}, ores = new Set();
    if(!S.items) S.items = {};
    let joined = false;
    /* ore from gathers still banked: what Motherlode Mine banks on top is only an estimate. And the first such task for
       each ore, with the account as it starts it */
    const dug = {}, mlm = {}, owed = {};   /* owed: what has been used of that estimate */
    let at = 0;
    /* what the quests further down take of an item that no gather of their own brings: already banked for them */
    const reserved = id => {
      let n = 0, most = 0;
      for(let j = at + 1; j < list.length; j++){
        const p = parseRaw(list[j].raw);
        if(p.kind === 'QUEST' && p.entry && !S.done.has(p.key)){ for(const it of IRON_QUEST_ITEMS[p.entry.id] || []) if(acquireName(it.name).toLowerCase() === id && !TOOL_ITEMS.has(it.name)) n += it.qty; most = Math.max(most, n); }
        else for(const x of parts(list[j].raw)) if(x.id === id) n -= x.max - x.min;
      }
      return most;
    };
    /* training that takes ore or logs out of the bank (the anvil to 30 only takes bars) */
    const uses = (t, id) => { const p = parseRaw(t.raw); return p.methodId === 'VALE' ? VALE_LOGS.some(l => l[0].toLowerCase() === id) : p.kind === 'SKILL' && p.skill && consumesItem(p.skill, id) && !(p.skill === 'SMITHING' && p.level <= 30); };
    /* the earliest gather of just this that nothing uses up before here: it gets n more */
    const grow = (id, n, what) => {
      const e = join ? out.findIndex((x, i) => { const q = parts(x.raw); return auto(x) && q.length === 1 && q[0].id === id && !out.slice(i + 1).some(y => uses(y, id)); }) : -1;
      if(e < 0) return false;
      const q = parts(out[e].raw)[0], name = out[e].raw.slice(8).replace(/,.*$/, ''), have = S.items[id] || 0;
      out[e] = Object.assign({}, out[e], {raw:`ACQUIRE:${name},${q.min}-${q.max + n}`, why:`${out[e].why}; +${n} for ${what} (one gather for every use)`});
      applyTask(S, parseRaw(`ACQUIRE:${name},${have + 1}-${have + n}`));
      dug[id] = (dug[id] || 0) + n;
      return joined = true;
    };
    const settle = id => { dug[id] -= owed[id] || 0; owed[id] = 0; };
    const place = (t, fresh) => {
      /* a quest's own gather of an ore gathered further up by now: joined to that one, or else counted from what's
         banked (its old minimum is already there, so it would never start) */
      const own = parts(t.raw);
      if(!fresh && auto(t) && own.length === 1 && ores.has(own[0].id)){
        const {id, min, max} = own[0], have = S.items[id] || 0, name = t.raw.slice(8).replace(/,.*$/, '');
        if(grow(id, max - min, t.why.slice(ACQUIRE_WHY.length).split(':')[0])) return;
        t = Object.assign({}, t, {raw:`ACQUIRE:${name},${have + 1}-${have + 1 + max - min}`, why:t.why.replace(/\d+ kept so it/, `${have + 1} kept so it`)});
      }
      /* a quest's own ore that was a level short when its gathers were made, and isn't now (the ores above are Mining
         XP too: Elemental Workshop I's coal) */
      const pq = own.length ? null : parseRaw(t.raw);
      if(pq && pq.kind === 'QUEST' && pq.entry && !S.done.has(pq.key)) for(const it of IRON_QUEST_ITEMS[pq.entry.id] || []){
        const id = acquireName(it.name).toLowerCase(), have = S.items[id] || 0;
        if(!ORE_MIN[id] || have >= it.qty || !canAcquire(it.name, S)) continue;
        ores.add(id);
        if(!grow(id, it.qty, pq.entry.name)) place({raw:`ACQUIRE:${acquireName(it.name)},${have + 1}-${have + 1 + it.qty}`, why:`${ACQUIRE_WHY}${pq.entry.name}: ${it.qty} needed, ${have + 1} kept so it does not trigger again`}, true);
      }
      const need = new Map();
      for(const x of parts(t.raw)){
        const have = S.items[x.id] || 0;
        if(have >= x.min) continue;
        for(const m of materialsFor(x.id, x.max - have)){
          const n = need.get(m.id) || {name:m.name, tool:m.tool, get:0, half:false, into:[], how:''};
          n.get += m.get; n.half = n.half || m.half; n.into.push(MADE_BY_ID[x.id].name);
          n.how = MADE_HOW[Object.keys(MADE_HOW).find(k => k !== 'SMITHING' && ACQUIRE_ITEMS[MADE_BY_ID[x.id].name].req[k])] || MADE_HOW.SMITHING;
          need.set(m.id, n);
        }
      }
      for(const [id, n] of need){
        const have = S.items[id] || 0, raw$ = acquireName(n.name);
        const res = n.tool ? 0 : reserved(id), free = have - (kept[id] || 0) - res, sure = ORE_MIN[id] ? Math.max(0, (dug[id] || 0) - 1 - res) : free;
        /* (ore counted on from Motherlode Mine has to be half as much again) */
        if(n.tool ? have > 0 : free >= n.get * (sure < n.get ? 1.5 : 1)) continue;
        if(!(ACQUIRE_ITEMS[n.name] || {pre:['']}).pre.every(k => S.done.has(k))) continue;
        const what = [...new Set(n.into)].map(x => x.toLowerCase().replace(/\(\d\)$/, '') + (/(s|tuna|\(u\))$/i.test(x) || n.tool ? '' : 's')).join(' and ');
        const label = auto(t) ? t.why.slice(ACQUIRE_WHY.length).split(':')[0] : `your ${what}`;
        if(n.tool){ place({raw:`ACQUIRE:${raw$},1-1`, why:`${ACQUIRE_WHY}${label}: ${n.name.toLowerCase()}${auto(t) ? ` for the ${what}` : ''}`}); continue; }
        if(!MADE_BY_ID[id] && !SHOP_PRICE[n.name]){
          ores.add(id);
          const add = ORE_MIN[id] ? Math.ceil(n.get - sure + (owed[id] ? owed[id] + 1 : 0)) : n.get;
          if(grow(id, add, auto(t) ? `${label}'s ${what}` : label)){ settle(id); continue; }
          /* not enough from Motherlode Mine: gathered before it instead, while the bank has none and the amount is exact
             (after it, the minimum would be a guess: too low and the gather never starts, too high and it runs again) */
          const m = mlm[id];
          if(join && m && canAcquire(n.name, m.S) && !out.slice(m.i).some(y => uses(y, id))){
            const h = (m.S.items || {})[id] || 0;
            out.splice(m.i, 0, {raw:`ACQUIRE:${raw$},${h + 1}-${h + 1 + add}`, why:`${ACQUIRE_WHY}${label}: ${add} ${n.name.toLowerCase()} to be ${n.how} ${what} later, ${h + 1} kept so it does not trigger again`});
            Object.values(mlm).forEach(x => { if(x !== m && x.i >= m.i) x.i++; });
            m.i++;
            applyTask(S, parseRaw(`ACQUIRE:${raw$},${have + 1}-${have + add}`));
            dug[id] = (dug[id] || 0) + add + 1;
            settle(id);
            joined = true;
            continue;
          }
        }
        place({raw:`ACQUIRE:${raw$},${have + 1}-${have + 1 + n.get}`, why:`${ACQUIRE_WHY}${label}: ${n.get} ${n.name.toLowerCase()}${/ bar$/.test(id) && n.get > 1 ? 's' : ''} to be ${n.how} ${what} next${n.half ? ' (about half is lost, a few spare)' : ''}, ${have + 1} kept so it does not trigger again`}, true);
      }
      parts(t.raw).forEach(x => { if((S.items[x.id] || 0) < x.min) kept[x.id] = x.min; });
      const was = Object.keys(ORE_MIN).map(k => S.items[k] || 0);
      const p = parseRaw(t.raw), S0 = p.methodId === 'MLM' ? cloneState(S) : null;
      out.push(t);
      applyTask(S, p);
      Object.keys(ORE_MIN).forEach((k, i) => {
        const d = (S.items[k] || 0) - was[i];
        if(d < 0){ const mine = Math.min(dug[k] || 0, -d); dug[k] = (dug[k] || 0) - mine; if(mlm[k]) owed[k] = (owed[k] || 0) - d - mine; }
        else if(own.length) dug[k] = (dug[k] || 0) + d;
        else if(d > 0 && S0 && !mlm[k]) mlm[k] = {i:out.length - 1, S:S0};
      });
    };
    list.forEach((t, i) => { at = i; place(t); });
    return {out, joined};
  };
  const a = build(true);
  /* ore mined earlier can miss the level it was counted on for: then each bar's ore stays right before it */
  const next = a.joined && simulate(a.out, start, o).issues > simulate(list, start, o).issues ? build(false).out : a.out;
  return next.length === list.length && next.every((t, i) => t === list[i]) ? list : next;
}
/* The last look at a list's gathers, wherever tasks were dropped or moved after they were made: every material still
   there (a shorter Motherlode Mine task banks less coal), and no gather straight after a Sailing */
function checkGathers(list, start, o){
  let l = stockedList(list, start, o);
  /* a quest moved ahead of the runes bought for it: they cost coins, so the gathers and coin tasks are made again */
  const short = questShort(l, start, o);
  if(short && !o.sure){
    const next = stockedList(questLevels(addAcquires(l, start, o), start, o), start, o), a = simulate(l, start, o), b = simulate(next, start, o), red = s => s.rows.filter(r => r.redundant).length;
    if(questShort(next, start, o) < short && b.issues <= a.issues && red(b) <= red(a)) l = next;
  }
  return bankAfterSailing(materialsFirst(l, start, o), start, o);
}
/* how many quest items that can be gathered come up short in a list (what the bot refills by itself isn't counted:
   keepStocked) */
function questShort(list, start, o){
  const S = cloneState(start), last = {};
  if(!S.items) S.items = {};
  let n = 0;
  for(const t of list){
    const p = parseRaw(t.raw);
    for(const x of acqParts(t.raw)) if((S.items[x.id] || 0) < x.min) last[x.id] = x;
    if(p.kind === 'QUEST' && p.entry && !S.done.has(p.key)) for(const it of IRON_QUEST_ITEMS[p.entry.id] || []){
      const id = acquireName(it.name).toLowerCase(), have = S.items[id] || 0, L = last[id];
      if(it.name !== 'Coins' && !TOOL_ITEMS.has(it.name) && have < it.qty && !NOT_BUYABLE[id] && canAcquire(it.name, S) && (!L || / rune$/.test(id) || !(have < L.min && L.max >= it.qty))) n++;
    }
    applyTask(S, p);
  }
  return n;
}
/* The coins left in the bank after what each task of a list costs, your own gathers too (addAcquires only pays for the
   ones it makes itself): to see that joining gathers doesn't ask for coins the account doesn't have yet */
function coinsAlong(list, start, o){
  const S = cloneState(start), out = [];
  if(!S.items) S.items = {};
  let coins = o.startCoins === undefined ? 25 : o.startCoins;
  for(const t of list){
    const p = parseRaw(t.raw), quest = p.kind === 'QUEST' && p.entry && !S.done.has(p.key);
    let got = p.kind === 'STARTER' ? 50000 : quest ? COIN_REWARDS[p.entry.id] || 0 : 0;
    if(p.kind === 'SKILL' && p.level && lvl(S, p.skill) < p.level){
      if(p.skill === 'SAILING') got += sailingCoins(S, p.level, p.mod);
      else if(p.skill === 'THIEVING' && lvl(S, 'THIEVING') >= 50 && S.done.has('QUEST:CHILDREN_OF_THE_SUN')) got += Math.round((xpFor(p.level) - S.xp.THIEVING) * GP_PER_THIEVING_XP);
      if(p.skill !== 'COOKING') coins -= trainingSupplies(S, p, o, false, true).reduce((a, it) => a + (SHOP_PRICE[it.name] || 0) * it.qty, 0);
    }
    for(const x of acqParts(t.raw)) if((S.items[x.id] || 0) < x.min) coins -= shopPrice(x.id) * (x.max - (S.items[x.id] || 0));
    if(quest) coins -= (IRON_QUEST_ITEMS[p.entry.id] || []).reduce((a, it) => a + (it.name === 'Coins' ? it.qty : 0), 0);
    out.push(coins);
    coins += got;
    applyTask(S, p);
  }
  return out;
}
const shopPrice = id => { const k = Object.keys(SHOP_PRICE).find(n => acquireName(n).toLowerCase() === id); return k ? SHOP_PRICE[k] : 0; };
/* One list put after another as it is, with one gather per item over both (the user, 2026-12-30): each gather from `at`
   on, and any the planner made, goes into the item's gather above it (the newest one when that gets several items, as
   addAcquires does), by what it would add to the bank where it stands. A second tool just goes. Mind runes, raw food a
   bank cook in between would use up and gathers of several items stay their own task, starting just above the bank.
   - one the bot would skip, its minimum still banked from the list above, was made without knowing that list: it
     counts for what the tasks after it use;
   - left: the quests of the second list that the first one has already; what they needed isn't gathered twice;
   - an ironman's coins: a bigger first gather costs them earlier, so Sailing port tasks come forward to pay for it. If
     they can't, that item keeps its second gather;
   - a level that came from a doubled gather's XP is trained above the first task that needs it;
   - no new gather right after a Sailing (wet: how many the two lists had).
   Returns {list, joined}, the number of gathers that went into another. */
function joinGathers(all, start, o, {at = Infinity, left = [], wet = sailThenGather(all.slice(0, at)) + sailThenGather(all.slice(at)), keep = new Set()} = {}){
  const list = all.slice(), from = all.map((t, i) => i), iron = o.mode === 'iron', acq = t => /^ACQUIRE:/i.test(t.raw);
  const tools = new Set([...TOOL_ITEMS].map(k => acquireName(k).toLowerCase())), spare = {}, cost = {};
  for(const t of left){ const p = parseRaw(t.raw); if(p.kind === 'QUEST' && p.entry) for(const it of IRON_QUEST_ITEMS[p.entry.id] || []){ const id = acquireName(it.name).toLowerCase(); spare[id] = (spare[id] || 0) + it.qty; } }
  let joined = 0, end = at;
  for(let i = 1; i < list.length; i++){
    const t = list[i], parts = acqParts(t.raw), made = (t.why || '').startsWith(ACQUIRE_WHY);
    if(!parts.length || !made && i < end) continue;
    const S = simulate(list.slice(0, i), start, o).end, bank = id => (S.items || {})[id] || 0;
    /* what the tasks from here on use of it */
    const uses = id => { const T = cloneState(S), lots = 1e6; if(!T.items) T.items = {}; T.items[id] = bank(id) + lots; list.slice(i + 1).forEach(x => applyTask(T, parseRaw(x.raw))); return Math.ceil(bank(id) + lots - T.items[id]); };
    const idle = id => spare[id] > 0 && uses(id) <= bank(id);   /* only a quest left out needed it */
    const has = id => k => k < i && acqParts(list[k].raw).some(x => x.id === id), above = id => list.map((x, k) => k).filter(has(id));
    const x = parts[0], ups = parts.length > 1 ? [] : above(x.id), last = ups[ups.length - 1];
    const j = !ups.length ? -1 : acqParts(list[last].raw).length > 1 && list[last].raw !== BIRDHOUSE_SEEDS ? last : ups.find(k => acqParts(list[k].raw).length === 1);
    const own = parts.length > 1 || x.id === STRIKE_RUNE.toLowerCase() || keep.has(x.id) || j === undefined || j < 0
      || /^raw /.test(x.id) && list.slice(j, i).some(l => /^SKILL:COOKING:\d+:BANK/i.test(l.raw));
    if(own){
      if(i < end) continue;
      const need = parts.map(y => bank(y.id) < y.min ? idle(y.id) ? 0 : null : uses(y.id) - bank(y.id));
      /* everything in it is banked, for all there is left to do */
      if(need.every((n, k) => n !== null && n <= 0 && above(parts[k].id).length)){ list.splice(i, 1); from.splice(i--, 1); joined++; continue; }
      parts.forEach((y, k) => { if(need[k] > 0 && y.max > y.min) list[i] = acqMore(list[i], y.id, Math.min(0, need[k] - (y.max - y.min)), '', bank(y.id) + 1); });
      continue;
    }
    const min = acqParts(list[j].raw).find(y => y.id === x.id).min, extra = Math.min(spare[x.id] || 0, x.max - x.min);
    const add = tools.has(x.id) && x.max <= 1 || bank(x.id) < x.min && idle(x.id) ? 0 : bank(x.id) < x.min ? x.max - bank(x.id) - extra : Math.min(x.max - x.min, uses(x.id) + min - bank(x.id));
    if(extra) spare[x.id] -= extra;
    if(add > 0){ list[j] = acqMore(list[j], x.id, add, made ? t.why.slice(ACQUIRE_WHY.length).split(':')[0] : 'later tasks'); cost[x.id] = {j, coins:((cost[x.id] || {}).coins || 0) + shopPrice(x.id) * add}; }
    list.splice(i, 1); from.splice(i--, 1);
    if(i + 1 < end) end--;
    joined++;
  }
  if(joined && iron){
    const was = coinsAlong(all, start, o);
    for(let g = 0; g < 6; g++){
      const now = coinsAlong(list, start, o), floor = k => Math.min(0, from[k] === undefined ? 0 : was[from[k]]), i = now.findIndex((c, k) => c < floor(k) - 1);
      if(i < 0) break;
      let need = 0;
      for(let k = i; k < now.length && now[k] < floor(k); k++) need = Math.max(need, floor(k) - now[k]);
      /* ahead of the quest or skill task before the gathers (never right before a gather) */
      let k = i;
      while(k > 0 && acq(list[k]) && acq(list[k - 1])) k--;
      if(acq(list[k]) && k > 0) k--;
      const S = simulate(list.slice(0, k), start, o).end, cur = lvl(S, 'SAILING');
      let L = Math.max(cur, SAIL_GP_FROM) + 1;
      while(L < SAIL_CARGO_TO && sailingCoins(S, L, 'CARGO') < need * 1.1) L++;
      const t = {raw:`SKILL:SAILING:${L}${L > SAIL_GP_TO ? ':CARGO' : ''}`, why:`${GP_WHY}Sailing cargo tasks for what is gathered next (port coin bags, about ${sailingCoins(S, L, 'CARGO').toLocaleString()} coins)`};
      /* (the coin tasks below that stop at those levels have nothing left to do) */
      const next = list.slice(0, k).concat([t], list.slice(k)), gone = new Set(list.slice(k).filter(x => { const p = parseRaw(x.raw); return p.kind === 'SKILL' && p.skill === 'SAILING' && p.level <= L; }));
      if(S.done.has('QUEST:PANDEMONIUM') && L > cur && sailingCoins(S, L, 'CARGO') >= need && foodLate(simulate(next, start, o), o) <= foodLate(simulate(list, start, o), o)){
        from.splice(k, 0, undefined);
        for(let q = next.length - 1; q >= 0; q--) if(gone.has(next[q])){ next.splice(q, 1); from.splice(q, 1); }
        list.splice(0, list.length, ...next);
        continue;
      }
      const dear = Object.keys(cost).filter(id => cost[id].j <= i && cost[id].coins > 0).sort((a, b) => cost[b].coins - cost[a].coins)[0];
      if(!dear) break;
      return joinGathers(all, start, o, {at, left, wet, keep:new Set([...keep, dear])});
    }
  }
  let l = joined && repairLevels(list, start, o, simulate(all, start, o).issues, x => x) || list;
  if(iron && sailThenGather(l) > wet) l = bankAfterSailing(l, start, o);
  return {list:l, joined};
}
function stockedList(list, start, o){
  const next = list.slice();
  return keepStocked(next, start, o) && simulate(next, start, o).issues <= simulate(list, start, o).issues ? next : list;
}
/* A quest whose items are a Mining or Woodcutting level short in the finished list (the gathers' own XP moved, or a
   training they covered was dropped) gets that level right before it, and its gathers after that. From task `from` on */
function questLevels(list, start, o, from){
  const tried = new Set(), sure = new Set(o.sure || []);
  let out = list, s = simulate(out, start, o);
  /* and one whose level is there in the finished list, but wasn't yet when its gathers were made, has them made again */
  const ready = () => s.rows.flatMap((r, k) => k < (from || 0) || r.p.kind !== 'QUEST' || !r.p.entry || (s.states[k].done || new Set()).has(r.p.key) ? [] : (IRON_QUEST_ITEMS[r.p.entry.id] || [])
    .filter(it => it.name !== 'Coins' && !it.trip && !TOOL_ITEMS.has(it.name) && !NOT_BUYABLE[acquireName(it.name).toLowerCase()] && !sure.has(`${r.p.key}|${it.name}`) && canAcquire(it.name, s.states[k])
      && ((s.states[k].items || {})[acquireName(it.name).toLowerCase()] || 0) < it.qty && !out.slice(0, k).some(t => acqParts(t.raw).some(x => x.id === acquireName(it.name).toLowerCase())))
    .map(it => `${r.p.key}|${it.name}`));
  const remake = () => {
    const more = ready();
    if(!more.length) return;
    more.forEach(k => sure.add(k));
    const next = addAcquires(out, start, Object.assign({}, o, {sure})), n2 = simulate(next, start, o);
    if(n2.issues <= s.issues){ out = next; s = n2; }
  };
  remake();
  for(let g = 0; g < 6; g++){
    let need = [];
    const i = s.rows.findIndex((r, k) => {
      if(k < (from || 0) || r.p.kind !== 'QUEST' || !r.p.entry || tried.has(r.p.key)) return false;
      need = gatherNeeds(r.p.entry, s.states[k], o);
      return need.length && need.every(n => LEVEL_SKILLS.includes(n.skill));
    });
    if(i < 0) break;
    const e = s.rows[i].p.entry, S = cloneState(s.states[i]), add = [];
    tried.add(s.rows[i].p.key);
    for(const n of need) while(lvl(S, n.skill) < n.need){
      let b = lvl(S, n.skill) + 1;
      while(b < n.need && trainMinutes(S, n.skill, b + 1, o) <= (o.capMin || 120)) b++;
      add.push({raw:`SKILL:${n.skill}:${b}`, why:`Gather ${n.gather} for ${e.name}: needs ${n.need} ${SKILL_LABEL(n.skill)}`});
      applyTask(S, parseRaw(`SKILL:${n.skill}:${b}`));
      if(lvl(S, n.skill) < b) break;
    }
    const next = addAcquires(out.slice(0, i).concat(add, out.slice(i)), start, Object.assign({}, o, {sure})), n2 = simulate(next, start, o);
    if(n2.issues > s.issues) continue;
    out = next; s = n2;
  }
  remake();
  return out;
}
function finishPlan(list, start, o, acquire){
  list = rogueOutfitEarly(list, start, o);
  if(acquire){
    list = addAcquires(list, start, o);
    for(let g = 0; g < 4; g++){
      const s2 = simulate(list, start, o);
      const keep = list.filter((t, i) => !(levelTask(s2.rows[i].p) && s2.rows[i].redundant && t.why));
      if(keep.length === list.length) break;
      list = addAcquires(keep, start, o);
    }
  }
  list = tidyTraining(fixFarmWaits(list, start, o), start, o);
  return assignOpenLamps(acquire ? checkGathers(list, start, o) : list, start, o);
}
