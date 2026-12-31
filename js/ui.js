/* ==========================================================================
   pTaskBuilder - interface
   ========================================================================== */
'use strict';

const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const ICON = {
  grip:'<svg viewBox="0 0 16 16" width="14" height="14"><g fill="currentColor"><circle cx="5" cy="3" r="1.3"/><circle cx="11" cy="3" r="1.3"/><circle cx="5" cy="8" r="1.3"/><circle cx="11" cy="8" r="1.3"/><circle cx="5" cy="13" r="1.3"/><circle cx="11" cy="13" r="1.3"/></g></svg>',
  x:'<svg viewBox="0 0 16 16" width="13" height="13"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  target:'<svg viewBox="0 0 16 16" width="12" height="12"><circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="8" cy="8" r="2.4" fill="currentColor"/></svg>',
  clock:'<svg viewBox="0 0 16 16" width="12" height="12"><circle cx="8" cy="8" r="6.2" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M8 4.5V8l2.5 1.6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
  warn:'<svg viewBox="0 0 16 16" width="12" height="12"><path d="M8 1.8l6.6 11.7H1.4z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M8 6v3.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle cx="8" cy="11.6" r=".9" fill="currentColor"/></svg>',
  undo:'<svg viewBox="0 0 16 16" width="14" height="14"><path d="M5 3L2 6l3 3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M2.5 6H10a4 4 0 010 8H6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  up:'<svg viewBox="0 0 16 16" width="14" height="14"><path d="M8 13V3M4 7l4-4 4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  down:'<svg viewBox="0 0 16 16" width="14" height="14"><path d="M8 3v10M4 9l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  edit:'<svg viewBox="0 0 16 16" width="14" height="14"><path d="M3 13l1-3.5L10.5 3 13 5.5 6.5 12z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>',
  trash:'<svg viewBox="0 0 16 16" width="14" height="14"><path d="M3 4.5h10M6.5 4.5V3h3v1.5M4.5 4.5l.7 8.5h5.6l.7-8.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  bolt:'<svg viewBox="0 0 16 16" width="14" height="14"><path d="M9 1.5L3.5 9H8l-1 5.5L12.5 7H8z" fill="currentColor"/></svg>',
  gear:'<svg viewBox="0 0 16 16" width="14" height="14"><path d="M6.9 1.5h2.2l.3 1.7 1.2.5 1.4-1 1.6 1.6-1 1.4.5 1.2 1.7.3v2.2l-1.7.3-.5 1.2 1 1.4-1.6 1.6-1.4-1-1.2.5-.3 1.7H6.9l-.3-1.7-1.2-.5-1.4 1-1.6-1.6 1-1.4-.5-1.2-1.7-.3V6.9l1.7-.3.5-1.2-1-1.4 1.6-1.6 1.4 1 1.2-.5z" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/><circle cx="8" cy="8" r="2.1" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>',
  imp:'<svg viewBox="0 0 16 16" width="14" height="14"><path d="M8 2v8M4.5 6.5L8 10l3.5-3.5M2.5 13.5h11" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  exp:'<svg viewBox="0 0 16 16" width="14" height="14"><path d="M8 10V2M4.5 5.5L8 2l3.5 3.5M2.5 13.5h11" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  shuffle:'<svg viewBox="0 0 16 16" width="14" height="14"><path d="M2 4.5h2.5c3 0 4 7 7 7H14M2 11.5h2.5c1.2 0 2-1.1 2.7-2.4M9 6.4c.7-1.1 1.5-1.9 2.5-1.9H14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M12 2.5l2 2-2 2M12 9.5l2 2-2 2" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  dice:'<svg viewBox="0 0 16 16" width="14" height="14"><rect x="2" y="2" width="12" height="12" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="5.5" cy="5.5" r="1.1" fill="currentColor"/><circle cx="10.5" cy="10.5" r="1.1" fill="currentColor"/><circle cx="8" cy="8" r="1.1" fill="currentColor"/></svg>',
  logo:'<img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAsCAIAAACYDW0sAAAF4UlEQVR4AexWXUhVWRTe+9xfveLVq3nNkLKyCSrTkJGwJqmkrIgQm8yGEfF30hxRNMUxNfAP1BD8YUBD1BEJJPRFEEZ9GHwR7EFHFH/eFGJUnJkcU++9Z75zzvV67rm/jkO9tFlnn33WWnt/e6291tqHIZ+pfQH+ZI7/4mqxqz0IlYm/+TE4cn5wyM6Zq42EhVhJCCXmBkieQy0cs+DgL6zjcBKMi46J0QUGKggBYQdQjYmN1Rzx99zfDHj/hRjnkyIiIqampnLy842UmghJSEwcHBzMyMgw8c5wPte51BmwgZDV1dWxsbHR0VFvrfZldXVnZ6darc7OzvbU6eADgTwIURMCfzhby2YXzpRxkL29vZmZmbdv315cXCwpKVGpVFjh6NGjzS0ticnJ3z55Ev/oUVx8fNS1a9ojR2SUQoxZ0HFJDoFhh0ylys3Nhaurq6t1Op14rcTERFjf09PT19fX398Pr8zPz//c0REQHAzTZWJVB2P7wIgdmUbT//ZtQ0NDUFCQg7lWbK1Wm5KSMjExceXGDTkhICuxzQdjw+EC2EDYxlev4uLiKHXTc+Zl9Hr9wMBAzK1bALaztFmLe9mRygn11etDQ0N/c69NTk6yLMstxj8ajQZHEBwaqnaacnaANf5+RqMxKysLB1xaWvrNXktLS3v48GF8fPy9e/e6u7t/2WsYI+x5UHPn7+/f0dFhUigQKGaWzUsK7OXldYVv29vbsbGxCCJYAzp37tzx48cjIyMNBgP21NLS0tbWhm01NTUVFRVtbGxIVo6Ojv4u+Xvq2GgpcFhY2NzcHCL5xIkTBQUFjx8/vn//vlKpxIawlfHx8aKiooqKCrlcDq/cvXt3eHgY2QU3SIAZhikuLma8NIhTiUj4lAJPjI8vzM/DmciTgIAAHx+frq4uZDCsh8vLysqwHGoIJm9tbaG8CJmNT1s6deoU9s2S/eMX60iBlYReuXq1vr4e8SnoIU9g4ku+5eXlCUz0cMz6+vqZM2cwdkQ5OTm7lNqNMitguMWgVAACnnS0lsCHn2tra69fvx4cHCxw7PYXLlwIi4iwwtjT22ei3BgJm5qWhtjak9p/7+zswOcjIyN1dXU4S/tKPJdSmpSUhNuF8p/ibh9YRWhQSEhVVZVYbDuenZ198OABzIVjzp8/b6sg4dy5c4eVy5QSLiFmYAiMDG1sbEQ02ehwDJPJND09nZqaGn7x4q9DQ2qW9fX15QSunpMnT4acPi2zySszsIyQr6OjEcx215mZmUF8Rl661P36NQtHEyxDcczEjYawv3z5Mu5viS4HjIcSiqXLy8tREMQaKB3Nzc1RUVGDb94Yd3d3CdnhxYgGb29vfui6QzHBjSnRAyh3k+wQ1tPTE3fRysqKWAP3cd6zZ4YPHz4Sgv8CQYT0MDFMSEiI8OmyDw8P32YYnKZYkwM2EtxIdG1trbW1taamxiJGmhY/fw4YoFqYGFDC+uv1Z8+exdgdwhY9NRrGWpX7BDDWwpWSkJCA9FhYWMCpLC0todD/sby8ZV16KDefokaijnJDNx6EIS51fuK+NgeML5zc7+/eIYNhNEJsc3NToVDgvGWE+8eDgoU8CFX7aFHGLRyXA2QzLhhJ5TQD4/xAuBx+zM5GLUxPT0e1W1te+WhtLv7udhimtq4O3nOJJ1ZAZbUPDCXUF9gNtyMK8vPyhgYHkQNgQiQQ+CylP70ow7YEjvt9YGAgnCfWN1tsYWFfgJeZTJbMEUQqQliZ7EVlJVIOrhOY7vd+fn7IQLG+FFiQbQuvvV5FqIFhqmpqcPPv8Q72RnzBl2Iw8dj+WtAA/fD0aWFhIWLevpIrLu5W+FIc2FjTxSQcrcZPV1lZ6ULPqdjDwwNIIIuWeGxhWg2wzRs3b8JXVtwDfuCnBa4GWea5BkZgHzt2DD86/xyiIR5hAOgAwEiD9vb2rw7X8McoRgW8a4u3Cbv7199ry8uHoT/fvwfwwVwNbZTrLZY9JKEwwFALubbYovr/Dj4b8L8AAAD//5EjmxcAAAAGSURBVAMAP0Wfd1DDvvgAAAAASUVORK5CYII=" alt="pTaskBuilder" class="logo-img">'
};

const iconUrl = s => `https://oldschool.runescape.wiki/images/${s === 'RUNECRAFT' ? 'Runecraft' : SKILL_LABEL(s)}_icon.png`;
const QP_ICON = 'https://oldschool.runescape.wiki/images/Quest_point_icon.png';
const CB_ICON = 'https://oldschool.runescape.wiki/images/Combat_icon.png';
const LAMP_PICK = '(your pick)';
const LAMP_ICON = 'https://oldschool.runescape.wiki/images/Lamp.png';
/* ---- Task sprites (TASK_SPRITES and ITEM_SPRITES, in sprites.js) ---- */
const spriteUrl = n => 'https://oldschool.runescape.wiki/images/' + encodeURI(n) + '.png';
const ITEM_SPRITE_LC = Object.fromEntries(Object.entries(ITEM_SPRITES).map(([k, v]) => [k.toLowerCase(), v]));
/* sprite for a task key (raw: for ACQUIRE tasks, whose sprite is the first item gathered); quests
   without one get the quest icon */
function spriteSrc(key, raw){
  if(key === 'ACQUIRE'){
    if(!raw || raw.length <= 8) return spriteUrl(TASK_SPRITES.ACQUIRE);
    const name = raw.slice(8).split('&')[0].replace(/,.*$/, '').replace(/_/g, ' ').trim();
    return spriteUrl(ITEM_SPRITE_LC[name.toLowerCase()] || name.replace(/ /g, '_'));
  }
  if(TASK_SPRITES[key]) return spriteUrl(TASK_SPRITES[key]);
  return /^QUEST:/.test(key || '') ? QP_ICON : null;
}
const spriteTag = (src, cls) => src ? `<img src="${src}" class="${cls} task-sprite" alt="" onerror="this.remove()">` : '';
function skillImg(s, cls){ return `<img src="${iconUrl(s)}" class="${cls || 'sk-xs'}" alt="${SKILL_LABEL(s)}" title="${SKILL_LABEL(s)}" onerror="this.replaceWith(document.createTextNode('${SKILL_LABEL(s)}'))">`; }
function fmtTime(min){
  if(!isFinite(min)) return '?';
  min = Math.round(min);
  if(min < 60) return `${min}m`;
  const h = Math.floor(min / 60), m = min % 60;
  return m ? `${h}h ${m}m` : `${h}h`;
}

/* ---------------- State ---------------- */
const STORE_KEY = 'osrs_account_builder_v2';
const HIST_KEY = 'osrs_account_builder_history';
/* The Lamp XP priority starts empty (the user, 2026-12-10): the user picks at least one skill before any task
   can be added (the Lamp priority button glows green until then). The combat lamp order and the per-quest
   choices keep their defaults. */
function startLampCfg(){ return Object.assign(JSON.parse(JSON.stringify(DEFAULT_LAMP_CFG)), {order:[]}); }
const pureLampCfg = () => JSON.parse(JSON.stringify(PURE_LAMP_CFG));
/* the Lamp priority's defaults for the account type showing (Reset): a pure's, or everyone else's */
const lampDefault = () => settings.defPure ? pureLampCfg() : startLampCfg();
/* everyone but pures: Prayer lamps to 43, Defence lamps with no limit */
function mainCombatFix(cfg){
  (cfg.combat || []).forEach(x => { if(x.s === 'PRAYER') x.until = 43; if(x.s === 'DEFENCE') delete x.until; });
  return cfg;
}
const DEFAULTS = {mode:'iron', autofill:true, variety:2, capMin:120, questXp:true, enforceRec:true, partner:true,
  defPure:false, wintertodt:true, startMode:'fresh', startLevels:{}, startDone:[], goals:{}, includeQuests:true,
  genMode:'replace', skillTab:'projected', libTab:'quests', libSort:'optimal_iron', libSortV2:true, spread:true, questPref:'questfirst', acquire:true, hardcore:false, gatherFirst:false, farmRuns:true, sound:true,
  lampCfg:startLampCfg(), lampCfgOther:null, lampV2:true, lampV3:true, lampV4:true, lampV5:true, lampV6:true, bg:'', bgAnim:true,
  /* Slayer combat XP, matched to the plugin's Slayer skiller settings (skill limits: -1 never trains it;
     the plugin caps Defence at 1 unless changed) */
  slayerCombat:true, slayerStyle:'MELEE', slayerLim:{ATTACK:99, STRENGTH:99, DEFENCE:1, RANGED:99, MAGIC:99}};

let settings = Object.assign({}, DEFAULTS);
/* Max Task Time is minutes, 15 to 320 (whole minutes) */
const CAP_MIN = 15, CAP_MAX = 320;
const capClamp = v => { v = Math.round(+v); return Number.isFinite(v) && v > 0 ? Math.min(CAP_MAX, Math.max(CAP_MIN, v)) : DEFAULTS.capMin; };
let tasks = [];
let views = {list:[]};   /* see Views below */
let sim = null;
let highlightIdx = -1;

function load(){
  try{
    const raw = localStorage.getItem(STORE_KEY);
    if(raw){
      const d = JSON.parse(raw);
      settings = Object.assign({}, DEFAULTS, d.settings || {});
      settings.capMin = capClamp(settings.capMin);
      /* one time: the library's Optimal button followed the account type; now Optimal and Optimal Ironman
         are separate sorts, and the Combat XP filter can be one skill ('ALL' = every combat skill) */
      if(!(d.settings || {}).libSortV2){ if(settings.libSort === 'optimal' && settings.mode !== 'main') settings.libSort = 'optimal_iron'; settings.libSortV2 = true; }
      if(settings.libCombat === true) settings.libCombat = 'ALL';
      /* library tabs renamed: Goals went into Quests and Milestones, Activities became Repeating */
      settings.libTab = {goals:'quests', activities:'repeating'}[settings.libTab] || settings.libTab;
      /* one time: lamp defaults added after the setting was saved (Shadow of the Storm on Ranged) */
      if(settings.lampCfg && settings.lampCfg.quests && !settings.lampV2){
        if(!('SHADOW_OF_THE_STORM' in settings.lampCfg.quests)) settings.lampCfg.quests.SHADOW_OF_THE_STORM = 'RANGED';
        settings.lampV2 = true;
      }
      /* one time: Hitpoints joined the combat lamp list's default */
      if(settings.lampCfg && Array.isArray(settings.lampCfg.combat) && !settings.lampV3){
        if(!settings.lampCfg.combat.some(x => x.s === 'HITPOINTS')) settings.lampCfg.combat.push({s:'HITPOINTS'});
        settings.lampV3 = true;
      }
      /* one time: a Lamp XP priority still on the old default (Prayer until 43, Herblore, Sailing) was never
         set up by the user: it is emptied, so they pick their own */
      if(!(d.settings || {}).lampV4){
        const o = settings.lampCfg && settings.lampCfg.order;
        if(Array.isArray(o) && JSON.stringify(o) === JSON.stringify(DEFAULT_LAMP_CFG.order)) settings.lampCfg.order = [];
        settings.lampV4 = true;
      }
      /* one time: the early Magic and Hunter lamps (Client of Kourend; X Marks the Spot, Ernest the Chicken)
         are set in the window as the defaults, unless the user already picked a skill for them */
      if(!(d.settings || {}).lampV5){
        const q = settings.lampCfg && settings.lampCfg.quests;
        if(q) for(const [k, [sk]] of Object.entries(LAMP_STRATEGY)) if(!q[k]) q[k] = sk;
        settings.lampV5 = true;
      }
      /* one time: pures get their own Lamp priority (the pure defaults); everyone else's keeps its Lamp XP list
         with Prayer lamps to 43 and Defence lamps with no limit */
      if(!(d.settings || {}).lampV6){
        const mine = mainCombatFix(JSON.parse(JSON.stringify(settings.lampCfg || startLampCfg())));
        if(settings.defPure){ settings.lampCfg = pureLampCfg(); settings.lampCfgOther = mine; }
        else { settings.lampCfg = mine; settings.lampCfgOther = pureLampCfg(); }
        settings.lampV6 = true;
      }
      tasks = Array.isArray(d.tasks) ? d.tasks.filter(t => t && t.raw) : [];
      tasks.forEach(t => { const raw = fixAcquireRaw(t.raw); if(raw === FOOD_TASK && raw !== t.raw) t.why = `${FOOD_WHY}the bot steals and banks cakes on the way to Thieving ${CAKE_TOP} (no coins)`; t.raw = raw; });
      if(d.views && Array.isArray(d.views.list)) views = d.views;
      hcwGathers();
      return;
    }
  }catch(e){}
  /* a first visit starts with an empty list */
  tasks = [];
}
/* The Total Level Goal window can plan for another account type (or without gathers): while it's open the settings
   are lent to it, and the Planner's own wait here. They are the ones saved */
let settingsAside = null;
let saveTimer = null;
function save(){
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    const data = JSON.stringify({settings:settingsAside ? Object.assign({}, settings, settingsAside) : settings, tasks, views});
    /* the list comes first: if the browser is out of room, the stored undo steps make way for it */
    try{ localStorage.setItem(STORE_KEY, data); }
    catch(e){ try{ localStorage.removeItem(UNDO_KEY); localStorage.setItem(STORE_KEY, data); }catch(e2){} }
  }, 150);
}
function history(){ try{ return JSON.parse(localStorage.getItem(HIST_KEY) || '[]'); }catch(e){ return []; } }
function pushHistory(seq){
  const h = history(); h.unshift(seq.slice(0, 500));
  try{ localStorage.setItem(HIST_KEY, JSON.stringify(h.slice(0, 15))); }catch(e){}
}
/* ---------------- Undo and redo ----------------
   Every change to the list is a step: the list, the account type (with its ironman settings), the view
   records and the lamp priority as they were before it. Undo and Redo walk the steps both ways; a new change
   after an undo starts over from there (the steps that could be redone go). The steps are kept in this
   browser between visits: each distinct task is stored once and a step is a list of references to them, so
   hundreds of steps fit (the oldest go first if the browser runs out of room). */
const UNDO_KEY = 'osrs_account_builder_undo';
const UNDO_MAX = 500, UNDO_CHARS = 2000000;
let undoStack = [], redoStack = [];
let undoPool = [], undoIdx = new Map();
function intern(s){
  let i = undoIdx.get(s);
  if(i === undefined){ i = undoPool.length; undoPool.push(s); undoIdx.set(s, i); }
  return i;
}
function snapshot(){
  const iron = {};
  IRON_SETTINGS.forEach(k => iron[k] = settings[k]);
  return {t:tasks.map(t => intern(JSON.stringify(t))), v:intern(JSON.stringify(views)),
    s:intern(JSON.stringify({view:viewKey(), iron, lamp:settings.lampCfg, lampO:settings.lampCfgOther}))};
}
function restoreSnap(sn){
  tasks = sn.t.map(i => JSON.parse(undoPool[i]));
  views = JSON.parse(undoPool[sn.v]);
  const st = JSON.parse(undoPool[sn.s]);
  setView(st.view);
  Object.assign(settings, st.iron);
  if(st.lamp) settings.lampCfg = st.lamp;
  if(st.lampO !== undefined) settings.lampCfgOther = st.lampO;
}
/* only the stored strings the steps still use, numbered again */
function packUndo(){
  const keep = new Map(), pool = [];
  const ref = i => { let j = keep.get(i); if(j === undefined){ j = pool.length; pool.push(undoPool[i]); keep.set(i, j); } return j; };
  const pack = sn => ({t:sn.t.map(ref), v:ref(sn.v), s:ref(sn.s)});
  undoStack = undoStack.map(pack);
  redoStack = redoStack.map(pack);
  undoPool = pool;
  undoIdx = new Map(pool.map((s, i) => [s, i]));
}
let undoTimer = null;
function saveUndo(){
  clearTimeout(undoTimer);
  undoTimer = setTimeout(() => {
    for(;;){
      packUndo();
      const data = JSON.stringify({pool:undoPool, u:undoStack, r:redoStack});
      if(data.length <= UNDO_CHARS || undoStack.length + redoStack.length <= 1){
        try{ localStorage.setItem(UNDO_KEY, data); return; }catch(e){ if(undoStack.length + redoStack.length <= 1) return; }
      }
      /* too big: the oldest steps go first (then the furthest redo steps) */
      if(undoStack.length) undoStack.splice(0, Math.max(1, Math.ceil(undoStack.length / 5)));
      else redoStack.splice(0, Math.max(1, Math.ceil(redoStack.length / 5)));
    }
  }, 400);
}
function loadUndo(){
  try{
    const d = JSON.parse(localStorage.getItem(UNDO_KEY) || 'null');
    if(!d || !Array.isArray(d.pool) || !Array.isArray(d.u) || !Array.isArray(d.r)) return;
    const ok = sn => sn && Array.isArray(sn.t) && [sn.v, sn.s, ...sn.t].every(i => Number.isInteger(i) && i >= 0 && i < d.pool.length);
    if(![...d.u, ...d.r].every(ok)) return;
    undoPool = d.pool; undoIdx = new Map(undoPool.map((s, i) => [s, i]));
    undoStack = d.u; redoStack = d.r;
  }catch(e){}
}
function pushUndo(){
  undoStack.push(snapshot());
  if(undoStack.length > UNDO_MAX) undoStack.shift();
  redoStack = [];
  saveUndo();
}
const VIEW_NAME = {iron:'Ironman', hcim:'Hardcore ironman', main:'Main', hcw:'Hardcore Worlds', 'main+pure':'Pure'};
function stepUndo(from, to, word){
  if(!from.length){ toast(`Nothing to ${word.toLowerCase()}`); return; }
  const was = viewKey();
  to.push(snapshot());
  if(to.length > UNDO_MAX) to.shift();
  restoreSnap(from.pop());
  renderAll();
  saveUndo();
  const left = from.length, name = viewKey() !== was ? ` (back on ${VIEW_NAME[viewKey()] || viewKey()})` : '';
  toast(`${word === 'Undo' ? 'Undone' : 'Redone'}${name}. ${left ? `${left} more step${left === 1 ? '' : 's'} to ${word.toLowerCase()}` : `Nothing more to ${word.toLowerCase()}`}`);
}
function undo(){ stepUndo(undoStack, redoStack, 'Undo'); }
function redo(){ stepUndo(redoStack, undoStack, 'Redo'); }

/* Variety is always on (high): every autofill picks a random seed and keeps the plan least like this
   browser's recent ones while staying within 4% of the fastest, so two people building the same account
   get different lists. Shuffle changes up a list that is already there. */
const VARIETY = 3;
function opts(extra){
  setSlayerCfg({on:!!settings.slayerCombat, style:settings.slayerStyle || 'MELEE', lim:Object.assign({}, DEFAULTS.slayerLim, settings.slayerLim), defPure:!!settings.defPure});
  return Object.assign({mode:planMode(), variety:VARIETY, capMin:settings.capMin, minChunk:12,
    /* one-life accounts (hardcore ironmen, Hardcore Worlds) always train recommended stats (the bot goes
       into fights prepared) and stay out of the deep Wilderness */
    /* Quest past Canifis rooftop is part of Quest XP before training (the user, 2026-12-10) */
    questXp:settings.questXp, skipCanifis:!!settings.questXp, enforceRec:recOn(), partner:settings.partner, defPure:settings.defPure, hardcore:oneLife(),
    questUnlock:true, questFactor:0.3,
    gatherReqs:gathering(), gatherMaxMin:300, combatRoute:!!settings.questXp, farmRoute:!!settings.questXp, farmRuns:!!settings.farmRuns, lampCfg:settings.lampCfg,
    /* a new account has 25 coins in its bank (the user, 2026-12-09), which the bot sees once a quest has
       opened the bank (coinsBanked: the list opens with one). An account with entered or looked-up stats
       has an unknown bank (the hiscores have levels only), so it starts from 0 coins:
       coins are made (Pandemonium, which hands out its own hammer and saw, then Sailing port tasks, later
       stealing valuables) before food and shop items are bought: nothing that needs food or bought items. Entered or looked-up stats used to count as a million banked, so an
       account with stats bought its first swordfish with coins it didn't have */
    startCoins:settings.startMode === 'custom' ? 0 : 25, coinsBanked:settings.startMode !== 'custom'}, extra || {});
}
function recOn(){ return oneLife(); }
function startState(){ return newState(settings.startMode === 'custom' ? settings.startLevels : null, settings.startDone); }

/* Pure accounts: why a task can't go on the list ('' when it can). S: the account at that point. */
function pureReason(raw, S){
  const p = parseRaw(raw);
  if(p.kind === 'STARTER') return '';
  if(p.kind === 'SKILL' && p.skill === 'DEFENCE') return 'trains Defence';
  if(p.entry && p.key !== 'ACQUIRE'){ const b = pureBlocked(p.key, S); if(b) return b === p.key ? (p.entry.wearDef ? `is worn at ${p.entry.wearDef} Defence` : 'gives Defence XP or needs Defence') : `needs ${DB[b].name}, which gives Defence XP`; }
  if(p.lampSkill === 'DEFENCE') return 'puts lamp XP on Defence';
  if(/:(DEFENCE|DEF)\s*$/i.test(raw) && p.kind !== 'SKILL' && p.key !== 'ACQUIRE') return 'uses the Defence combat style';
  return '';
}
const pureToast = (name, why) => toast(`${name} ${why}: not added on a pure`, 'warn');

/* ---------------- Views ----------------
   Main, Ironman and Hardcore, each with or without Pure, are views of the same list. Switching takes
   out what the new view can't use (ACQUIRE tasks on a main, Imp Catcher on an ironman, Defence tasks on
   a pure, the tasks the hardcore opener replaces) and puts in what it needs (ACQUIRE tasks, the opener).
   The views form a tree with Ironman at the root (Main and Hardcore hang off it, each view's Pure off
   that view), and a switch walks the tree one step at a time. Each step is recorded: the list before it,
   and the tasks taken out (with the tasks around them) and put in. Stepping back undoes the record:
   exactly (the old list) when nothing changed since, otherwise by taking out what it put in and putting
   back what it took out, in the same places, so edits made in between are kept. Every task carries a
   uid for this. A new list (import, generate, clear) starts the records over. */
let uidN = 0;
function ensureUids(list){
  const seen = new Set();
  list.forEach(t => { if(!t.uid || seen.has(t.uid)) t.uid = Date.now().toString(36) + '.' + (uidN++).toString(36); seen.add(t.uid); });
}
function resetViews(){ views = {list:[]}; }
const modeName = () => isHardcore() ? 'hcim' : isHcw() ? 'hcw' : settings.mode;
const viewKey = () => modeName() + (settings.defPure ? '+pure' : '');
/* These come on when switching to Ironman, Hardcore or HC Worlds (which gathers its own items too, unless that's
   switched off: the user, 2026-12-28) and go off when switching to Main or turning Pure on; in between they stay
   as set in Planner settings */
const IRON_SETTINGS = ['farmRuns', 'acquire'];
function ironDefaults(key){
  if(key === viewKey()) return;
  /* a neon sweep across the settings button: its settings just changed */
  const b = $('#settingsBtn');
  b.classList.remove('shine'); void b.offsetWidth; b.classList.add('shine');
  const on = !key.endsWith('+pure') && key !== 'main';
  IRON_SETTINGS.forEach(k => settings[k] = on);
  if(key === 'hcw') settings.hcwAcq = true;
  /* pures keep their own Lamp priority: switching to or from Pure swaps the two */
  const toPure = key.endsWith('+pure');
  if(toPure !== !!settings.defPure){
    const other = settings.lampCfgOther;
    settings.lampCfgOther = settings.lampCfg;
    settings.lampCfg = other || (toPure ? pureLampCfg() : startLampCfg());
  }
}
function setView(k){ const [m, p] = k.split('+'); settings.mode = m === 'hcim' ? 'iron' : m === 'hcw' ? 'main' : m;
  settings.hardcore = m === 'hcim'; settings.hcw = m === 'hcw'; settings.defPure = p === 'pure'; }
const viewParent = k => k.endsWith('+pure') ? k.slice(0, -5) : k === 'iron' ? null : k === 'hcw' ? 'main' : 'iron';
function viewRoute(a, b){
  const up = k => { const l = [k]; while((k = viewParent(k))) l.push(k); return l; };
  const A = up(a), B = up(b), top = A.find(k => B.includes(k));
  return A.slice(0, A.indexOf(top) + 1).concat(B.slice(0, B.indexOf(top)).reverse());
}
/* fingerprint of a list (uids, tasks, notes, opener flags): tells whether it changed since a step */
function listSig(list){
  let h = 2166136261;
  const s = list.map(t => (t.uid || '') + '\u0001' + t.raw + (t.hc ? '\u0002' : '') + '\u0001' + (t.why || '')).join('\n');
  for(let i = 0; i < s.length; i++){ h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return (h >>> 0).toString(36) + ':' + list.length;
}
/* the current view's own rules, applied to the whole list */
function normalizeView(){
  const iron = planMode() === 'iron', S0 = startState();
  tasks = tasks.flatMap(t => {
    const p = parseRaw(t.raw);
    if(!iron && p.key === 'ACQUIRE') return [];
    if(iron && p.entry && p.entry.noIron) return [];
    if(settings.defPure){
      /* a lamp on Defence goes back to an open lamp (a new task, so switching back restores the old one) */
      if(p.lampSkill === 'DEFENCE' && p.entry && !pureBlocked(p.key, S0)){ const parts = t.raw.split(':'); parts.splice(2, 1); return [{raw:parts.join(':'), why:t.why}]; }
      if(pureReason(t.raw, S0)) return [];
    }
    return [t];
  });
  const prev = tasks;
  tasks = addAcquires(tasks, S0, opts(iron && settings.acquire ? {} : {mode:'main', listMode:planMode()}));
  /* ACQUIRE tasks are made again each time: one that is the same as before keeps its uid (it is the same task) */
  const kept = new Set(tasks), pool = new Map(), key = t => t.raw + '|' + (t.why || '');
  prev.forEach(t => { if(t.uid && !kept.has(t)){ if(!pool.has(key(t))) pool.set(key(t), []); pool.get(key(t)).push(t.uid); } });
  const prevSet = new Set(prev);
  tasks.forEach(t => { if(!prevSet.has(t)){ const q = pool.get(key(t)); t.uid = q && q.length ? q.shift() : undefined; } });
}
function recordView(from, to, before){
  ensureUids(tasks);
  const now = new Map(tasks.map(t => [t.uid, t])), was = new Set(before.map(t => t.uid));
  const removed = [];
  before.forEach((t, i) => { if(!now.has(t.uid)) removed.push({t, i,
    prev:before.slice(Math.max(0, i - 8), i).map(x => x.uid).reverse(), next:before.slice(i + 1, i + 9).map(x => x.uid)}); });
  const added = tasks.filter(t => !was.has(t.uid)).map(t => t.uid);
  /* opener tasks that became normal tasks (leaving Hardcore) */
  const flags = before.filter(t => t.hc && now.has(t.uid) && !now.get(t.uid).hc).map(t => t.uid);
  /* a sample of the tasks that stayed (not ACQUIRE tasks, which other views take out): if most are gone
     later, the list was replaced and the records no longer apply */
  const keep = before.filter(t => now.has(t.uid) && !/^ACQUIRE:/i.test(t.raw)).slice(0, 60).map(t => t.uid);
  views.list.push({from, to, before, sig:listSig(tasks), removed, added, flags, keep});
  if(views.list.length > 16) views.list.shift();
}
function unwindRecord(rec){
  const added = new Set(rec.added);
  tasks = tasks.filter(t => !added.has(t.uid));
  rec.flags.forEach(u => { const t = tasks.find(x => x.uid === u); if(t) t.hc = true; });
  rec.removed.forEach(r => {
    if(tasks.some(t => t.uid === r.t.uid)) return;
    const at = (() => {
      for(const u of r.prev){ const i = tasks.findIndex(t => t.uid === u); if(i >= 0) return i + 1; }
      for(const u of r.next){ const i = tasks.findIndex(t => t.uid === u); if(i >= 0) return i; }
      return Math.min(r.i, tasks.length);
    })();
    tasks.splice(at, 0, JSON.parse(JSON.stringify(r.t)));
  });
}
/* one step along the tree, from view `from` to the next view `to` */
function viewStep(from, to){
  const st = views.list, top = st[st.length - 1];
  const fromList = JSON.parse(JSON.stringify(tasks));
  if(top && top.from === to && top.to === from){
    /* stepping back: exactly the old list if nothing changed since, otherwise undo the step's changes */
    st.pop();
    if(listSig(tasks) === top.sig){ tasks = JSON.parse(JSON.stringify(top.before)); setView(to); return; }
    unwindRecord(top);
    ensureUids(tasks);
  }
  setView(to);
  /* the view's own rules (after undoing a step they also pick up edits made since) */
  if(openerOn()) openerInto();
  else tasks.forEach(t => delete t.hc);
  normalizeView();
  recordView(from, to, fromList);
}
/* switch to view `target` (a viewKey). Returns {restored, out, in} for the toast, or null if no change. */
function goView(target, pushed){
  const from = viewKey();
  if(from === target){ renderAll(); return null; }
  ensureUids(tasks);
  if(!pushed) pushUndo();
  const st = views.list;
  /* records made in another view or on a different list (replaced since) are dropped */
  if(st.length && st[st.length - 1].to !== from) st.length = 0;
  const ids = new Set(tasks.map(t => t.uid));
  st.forEach(r => r.removed.forEach(x => ids.add(x.t.uid)));   /* set aside by a view */
  for(let k = st.length - 1; k >= 0; k--){
    const r = st[k];
    if(r.keep.length && r.keep.filter(u => ids.has(u)).length < r.keep.length / 2){ st.splice(0, k + 1); break; }
  }
  const start = tasks.slice(), was = new Set(start.map(t => t.uid));
  const sawBefore = st.some(r => r.from === target);
  const route = viewRoute(from, target);
  for(let i = 1; i < route.length; i++) viewStep(route[i - 1], route[i]);
  const now = new Set(tasks.map(t => t.uid));
  const res = {restored:sawBefore, out:start.filter(t => !now.has(t.uid)).length, in:tasks.filter(t => !was.has(t.uid)).length};
  renderAll();
  return res;
}

/* ---------------- Toasts ---------------- */
/* A warning flashes its border red once (a success, kind 'ok', green). The same message again doesn't stack
   a second card: the one showing flashes again (each repeat replays the flash) and stays up for the full
   time again. */
function flashToast(el){ el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash'); }
function toast(msg, kind, ms){
  const life = ms || 3200;
  const hide = el => {
    clearTimeout(el._out); clearTimeout(el._rm);
    el._out = setTimeout(() => el.classList.add('out'), life);
    el._rm = setTimeout(() => el.remove(), life + 400);
  };
  const same = [...$('#toasts').children].find(el => el._msg === msg && !el.classList.contains('out'));
  if(same){ flashToast(same); hide(same); return; }
  const el = document.createElement('div');
  el.className = 'toast' + (kind ? ' ' + kind : '');
  el.textContent = msg;
  el._msg = msg;
  $('#toasts').appendChild(el);
  if(kind === 'warn' || kind === 'ok') flashToast(el);
  hide(el);
}

/* ---------------- Formatting ---------------- */
function typeBadge(p){
  switch(p.kind){
    case 'QUEST': return p.entry && p.entry.mini ? {label:'MINIQUEST', cls:'b-quest'} : {label:'QUEST', cls:'b-quest'};
    case 'DIARY': return {label:'DIARY', cls:'b-diary'};
    case 'MILESTONE': return {label:'MILESTONE', cls:'b-mile'};
    case 'SKILL': return {label:'SKILL', cls:'b-skill'};
    case 'STARTER': return {label:'STARTER', cls:'b-mile'};
    case 'ACTIVITY': {
      const g = p.key.split(':')[0];
      if(g === 'REPEATING') return {label:'REPEATING', cls:'b-rep'};
      if(g === 'MINIGAME') return {label:'MINIGAME', cls:'b-mini'};
      return {label:g.replace('_', ' '), cls:'b-task'};
    }
    case 'HEADER': return {label:'HEADER', cls:'b-head'};
    default: return {label:'TASK', cls:'b-task'};
  }
}
function prettify(s){ return s.replace(/_/g, ' ').toLowerCase().replace(/\b\w/g, c => c.toUpperCase()); }
function titleText(p){
  if(p.entry && p.kind !== 'ACTIVITY') return p.entry.name;
  if(p.kind === 'SKILL') return p.skill ? `${SKILL_LABEL(p.skill)} ${p.level || ''}` : p.raw;
  if(p.kind === 'ACTIVITY' && p.key === 'ACQUIRE'){
    /* ACQUIRE:Item,min-max(&Item,min-max) -> Gather 10 x Item, or Gather 2-6 x Item (if under 2, up to 6) */
    return 'Gather ' + p.raw.slice(8).split('&').map(part => {
      const m = part.match(/^(.*),\s*(\d+)\s*-\s*(\d+)$/) || part.match(/^(.*),\s*(\d+)$/);
      return m ? `${m[3] && m[3] !== m[2] ? m[2] + '-' + m[3] : m[2]} x ${m[1].trim().replace(/_/g, ' ')}` : part.replace(/_/g, ' ');
    }).join(', ');
  }
  if(p.kind === 'ACTIVITY'){
    const rest = p.raw.slice(p.key.length).replace(/^:/, '');
    return p.entry.name + (rest ? ' ' + rest.replace(/:/g, ' ') : '');
  }
  if(p.kind === 'QUEST' || p.kind === 'DIARY' || p.kind === 'MILESTONE') return prettify(p.id || p.raw);
  return p.raw;
}
function titleHtml(p){
  if(p.kind === 'SKILL' && p.skill) return `<span class="skill-title">${skillImg(p.skill, 'sk-lg')}<span>${SKILL_LABEL(p.skill)}</span><span class="lv">Level ${p.level || '?'}</span></span>`;
  const sprite = spriteTag(spriteSrc(p.key, p.raw), 'sk-lg');
  if(p.kind === 'ACTIVITY' && p.skill && p.level) return `<span class="skill-title">${sprite || skillImg(p.skill, 'sk-lg')}<span>${esc(p.entry.name)}</span><span class="lv">Level ${p.level}</span></span>`;
  return sprite ? `<span class="skill-title">${sprite}<span>${esc(titleText(p))}</span></span>` : esc(titleText(p));
}
function missText(m){
  switch(m.t){
    case 'skill': return `${m.need} ${SKILL_LABEL(m.skill)}`;
    case 'qp': return `${m.need} QP`;
    case 'cb': return `Combat ${m.need}`;
    case 'sum': return `Attack + Strength ${m.need}`;
    case 'pre': return DB[m.key] ? DB[m.key].name : m.key;
    case 'any': return `${m.n - m.have} more kudos quests`;
    case 'text': return m.text;
  }
  return '';
}
/* A task list on screen: the main plan, and the Total Level Goal window's own list (totalgoal.js). The cards,
   dragging, the edit, insert and lamp windows, Fix here and the right-click menu all work on the list they are
   given, so both behave the same. `onList` is the one those windows were last opened for. */
const MAIN_LIST = {
  main:true, board:'#board', scroller:'#boardScroll',
  get tasks(){ return tasks; }, set tasks(v){ tasks = v; },
  get sim(){ return sim; },
  start:() => startState(),
  undo:() => pushUndo(),
  render:() => renderAll(),
  get highlight(){ return highlightIdx; }, set highlight(v){ highlightIdx = v; }
};
let onList = MAIN_LIST;
/* First task index (at or after i) whose end state satisfies the missing requirement, or -1 */
function reachedAt(m, i, L = MAIN_LIST){
  const ok = S => {
    if(m.t === 'skill') return lvl(S, m.skill) >= m.need;
    if(m.t === 'qp') return S.qp >= m.need;
    if(m.t === 'cb') return combatLevel(S) >= m.need;
    if(m.t === 'sum') return lvl(S, 'ATTACK') + lvl(S, 'STRENGTH') >= m.need;
    if(m.t === 'pre') return S.done.has(m.key);
    return false;
  };
  for(let j = i; j < L.tasks.length; j++) if(ok(L.sim.states[j + 1] || L.sim.end)) return j;
  return -1;
}
function whereNote(m, i, L){
  if(i === undefined || m.t === 'text' || m.t === 'any') return '';
  const j = reachedAt(m, i, L);
  return j >= 0 ? `reached after #${j + 1}` : 'not reached anywhere in this list';
}
function missHtml(m, i, L){
  const w = whereNote(m, i, L);
  const tail = (have) => `<span class="have">(${[have, w].filter(Boolean).join(', ')})</span>`;
  if(m.t === 'skill') return `${skillImg(m.skill)}<b>${m.need} ${SKILL_LABEL(m.skill)}</b>${tail('have ' + m.have)}`;
  if(m.t === 'qp') return `<img src="${QP_ICON}" class="sk-xs" alt="QP" onerror="this.remove()"><b>${m.need} QP</b>${tail('have ' + m.have)}`;
  if(m.t === 'cb') return `<img src="${CB_ICON}" class="sk-xs" alt="Combat" onerror="this.remove()"><b>Combat ${m.need}</b>${tail('have ' + m.have)}`;
  if(m.t === 'sum') return `<b>Attack + Strength ${m.need}</b>${tail('have ' + m.have)}`;
  if(m.t === 'pre') return `<b>${esc(missText(m))}</b>${w ? `<span class="have">(${w})</span>` : ''}`;
  return esc(missText(m));
}
/* Requirement chips for an entry at a given state */
function reqChips(e, S, max, over){
  if(!e) return '';
  const o = opts(Object.assign({showRec:true}, over));
  const m = mergedReqs(e, o);
  const chips = [];
  for(const [k, {v, rec}] of Object.entries(m)){
    let ok, label;
    if(k === 'QP'){ ok = S.qp >= v; label = `<img src="${QP_ICON}" class="sk-xs" alt="QP" onerror="this.remove()">${v} QP`; }
    else if(k === 'CB'){ ok = combatLevel(S) >= v; label = `<img src="${CB_ICON}" class="sk-xs" alt="Combat" onerror="this.remove()">${v}`; }
    else if(k === 'ATTSTR'){ ok = lvl(S,'ATTACK') + lvl(S,'STRENGTH') >= v; label = `Att + Str ${v}`; }
    else if(SKILLS.includes(k)){ ok = lvl(S, k) >= v; label = `${skillImg(k)}${v}`; }
    else continue;
    chips.push(`<span class="chip ${ok ? 'ok' : (rec ? 'warn' : 'bad')}" title="${rec ? 'Recommended' : 'Required'}">${label}</span>`);
  }
  for(const p of e.pre){
    const ok = S.done.has(p);
    if(!ok) chips.push(`<span class="chip bad">${esc(DB[p] ? DB[p].name : p)}</span>`);
  }
  if(e.any){ const [n, list] = e.any; const have = list.filter(k => S.done.has(k)).length; if(have < n) chips.push(`<span class="chip bad">${n - have} kudos quests</span>`); }
  if(max && chips.length > max) return chips.slice(0, max).join('') + `<span class="chip">+${chips.length - max}</span>`;
  return chips.join('');
}

/* The library hover card's requirements: what is still missing as a list (your level next to the one
   needed), then what is already met as small chips, then the quests (missing in red, done in green) */
function reqCard(e, S){
  const o = opts({showRec:true, mode:'main'}), miss = [], rec = [], met = [];
  for(const [k, {v, rec:r}] of Object.entries(mergedReqs(e, o))){
    let have, icon, name;
    if(k === 'QP'){ have = S.qp; icon = `<img src="${QP_ICON}" class="sk-xs" alt="">`; name = 'Quest points'; }
    else if(k === 'CB'){ have = combatLevel(S); icon = `<img src="${CB_ICON}" class="sk-xs" alt="">`; name = 'Combat level'; }
    else if(k === 'ATTSTR'){ have = lvl(S, 'ATTACK') + lvl(S, 'STRENGTH'); icon = ''; name = 'Attack + Strength'; }
    else if(SKILLS.includes(k)){ have = lvl(S, k); icon = skillImg(k); name = SKILL_LABEL(k); }
    else continue;
    const x = {have, v, icon, name};
    (have >= v ? met : r ? rec : miss).push(x);
  }
  const row = (x, cls) => `<div class="rq-row ${cls}">${x.icon}<span class="rq-name">${esc(x.name)}</span><span class="rq-lv"><b>${x.have}</b> / ${x.v}</span></div>`;
  const quests = e.pre.map(k => ({k, ok:S.done.has(k)})).sort((a, b) => a.ok - b.ok);
  const qMiss = quests.filter(q => !q.ok).length;
  let any = '';
  if(e.any){ const [n, list] = e.any; const have = list.filter(k => S.done.has(k)).length; if(have < n) any = `<div class="rq-row bad"><span class="rq-name">Kudos quests</span><span class="rq-lv"><b>${have}</b> / ${n}</span></div>`; }
  /* ironman-only requirements: their own section led by the ironman helm; on an ironman they count as missing */
  const iron = e.type === 'QUEST' || (e.ireq && Object.keys(e.ireq).length) || (e.ipre || []).length ? ironReqs(e, S) : [];
  const ironMiss = planMode() === 'iron' ? iron.filter(x => !x.ok).length : 0;
  const nMiss = miss.length + qMiss + (any ? 1 : 0) + ironMiss;
  return `<div class="rq-sum ${nMiss ? 'bad' : 'ok'}">${nMiss ? `${nMiss} missing` : 'Every requirement met'}</div>
    ${miss.length || any ? `<div class="rq-head">Missing levels</div><div class="rq-grid">${miss.map(x => row(x, 'bad')).join('')}${any}</div>` : ''}
    ${rec.length ? `<div class="rq-head">Recommended</div><div class="rq-grid">${rec.map(x => row(x, 'warn')).join('')}</div>` : ''}
    ${quests.length ? `<div class="rq-head">Quests${qMiss ? ` (${qMiss} missing)` : ''}</div><div class="rq-chips">${quests.map(q => `<span class="chip ${q.ok ? 'ok' : 'bad'}">${q.ok ? '&#10003; ' : ''}${esc(DB[q.k] ? DB[q.k].name : q.k)}</span>`).join('')}</div>` : ''}
    ${iron.length ? `<div class="rq-head rq-iron">${ironHelm()}Ironman${settings.mode === 'iron' ? '' : ` <span>(${gathering() ? 'this account gathers its items too' : 'not this account'})</span>`}</div><div class="rq-chips">${iron.map(x => x.html).join('')}</div>` : ''}
    ${settings.mode === 'iron' && noAcquire(e).length ? `<div class="rq-head">No Acquire Method</div><div class="no-acq">${noAcqText(e)}</div>` : ''}
    ${met.length ? `<div class="rq-head">Met</div><div class="rq-chips">${met.map(x => `<span class="chip ok">${x.icon}${x.v}</span>`).join('')}</div>` : ''}`;
}

/* The hover card for a preset or profile (For pures, Wilderness diaries, goldfarm profiles): every level the
   plan has to reach (its own levels and what its quests and their unfinished prerequisites need), the quests
   and milestones it adds, its repeating tasks; a pure is told what would give Defence XP */
function presetCard(p){
  const S = sim.end, o = opts();
  /* the RFD presets (Mithril gloves) pick their subquests when clicked: the card shows that same pick */
  const rfd = p.rfdPick ? rfdSubquests(p.rfdPick) : null;
  const all = rfd ? (rfd.keys || []) : p.all ? allQuestKeys() : (p.targets || []);
  /* a pure skips what would give or need Defence XP: those quests are left out of the levels and counts */
  const blocked = settings.defPure ? all.filter(k => pureBlocked(k, S)) : [];
  const keys = p.all ? all.filter(k => !blocked.includes(k)) : all;
  const chain = new Set(), walk = k => { if(chain.has(k) || !DB[k] || S.done.has(k)) return; chain.add(k); DB[k].pre.forEach(walk); };
  keys.forEach(walk);
  const req = {};
  const put = (k, v) => { if(v > (req[k] || 0)) req[k] = v; };
  chain.forEach(k => Object.entries(mergedReqs(DB[k], o)).forEach(([s, {v, rec}]) => { if(!rec) put(s, v); }));
  (p.skills || []).concat(p.end || []).forEach(([s, l]) => { if(!(settings.defPure && s === 'DEFENCE')) put(s, l); });
  /* a big preset (All supported quests) shows counts, not every quest */
  const big = keys.length > 12, left = keys.filter(k => DB[k] && !S.done.has(k));
  const e = {req, pre:big ? [] : keys.filter(k => DB[k]), ireq:{}, rec:{}, irec:{}, hreq:{}, recReq:[], any:null};
  const extraQ = [...chain].filter(k => !keys.includes(k) && DB[k].type === 'QUEST').length;
  const acts = p.extra ? p.extra.split('|').map(raw => (DB[parseRaw(raw).key] || {}).name || raw) : [];
  const dpure = [...new Set(blocked.map(k => pureBlocked(k, S)))];
  if(settings.defPure) delete req.DEFENCE;
  return `${p.sub ? `<div class="pc-sub">${esc(p.sub)}</div>` : ''}
    ${big ? `<div class="pc-count"><b>${left.length}</b> quests left<span>${keys.length - left.length} done</span></div>` : ''}${reqCard(e, S)}
    ${extraQ ? `<div class="pc-note">Plus ${extraQ} prerequisite quest${extraQ === 1 ? '' : 's'}</div>` : ''}
    ${acts.length ? `<div class="rq-head">Then</div><div class="rq-chips">${acts.map(a => `<span class="chip">${esc(a)}</span>`).join('')}</div>` : ''}
    ${p.profile === true ? `<div class="pc-note">Plus at least ${GOLD_STEALTH.floor} in every skill and ${GOLD_STEALTH.total} total level</div>` : ''}
    ${!dpure.length ? '' : big ? `<div class="pc-bad">On a pure, ${blocked.length} quests that give or need Defence XP are skipped</div>`
      : `<div class="pc-bad">Not for pures: ${esc(dpure.map(k => DB[k].name).join(', '))} gives Defence XP</div>`}`;
}

/* ---------------- Board ---------------- */
function renderBoard(){
  const board = $('#board');
  const q = $('#boardSearch').value.trim().toLowerCase();
  $('#boardClear').style.display = q ? 'block' : 'none';
  if(!tasks.length){
    board.innerHTML = `<div class="empty-state"><div class="es-title">No tasks yet</div>
      <div>Pick a goal, quest or diary from the library. With <b>Autofill</b> on, prerequisites, quest points and goal-based training are planned for you.</div>
      <div class="es-sub">Or set skill goals in the panel on the right and press Generate.</div></div>`;
    return;
  }
  drawCards(MAIN_LIST, q);
}
/* one list's cards, then its highlighted task scrolled into view; q hides the cards that don't match */
function drawCards(L, q = ''){
  const board = $(L.board);
  board.innerHTML = L.tasks.map((t, i) => taskCard(L, t, i, q)).join('');
  if(L.highlight >= 0){
    const el = board.querySelector(`.card[data-i="${L.highlight}"]`);
    if(el && !isVisible(el, board)) el.scrollIntoView({block:L.main ? 'center' : 'nearest'});
    L.highlight = -1;
  }
}
function taskCard(L, t, i, q){
  const sim = L.sim, n = L.tasks.length;
  const row = sim.rows[i], p = row.p, S = sim.states[i];
  const b = typeBadge(p);
  const cls = ['card'];
  const manual = !!L.main && manualMode();
  if(row.dup) cls.push('card-duplicate');
  if(row.issues.length && !manual) cls.push('blocked');
  else if(row.redundant) cls.push('redundant');
  if(i === L.highlight) cls.push('card-highlight');
  const hay = (t.raw + ' ' + titleText(p) + ' ' + (t.why || '') + ' ' + taskSkills(p)).toLowerCase();
  if(q && !hay.includes(q)) cls.push('hidden');
  const why = t.why ? t.why.split(' | ') : [];
  const chips = (p.entry && !row.redundant && p.kind !== 'STARTER' && !manual) ? reqChips(p.entry, S, 9) : '';
  const fixable = (p.entry && p.kind !== 'STARTER') || (p.skill && p.level);
  const issues = row.issues.length && !manual ? `<div class="issue-line">${ICON.warn}<span>Missing at this position:</span>${row.issues.map(m => `<span class="miss">${missHtml(m, i, L)}</span>`).join('')}${fixable ? `<button class="fix-btn" title="Plan the missing quests and training directly above this task">Fix here</button>` : ''}</div>` : '';
  const warns = row.warns.length && !manual ? `<div class="warn-line">${ICON.warn}<span>Recommended:</span>${row.warns.map(m => `<span class="miss">${missHtml(m, i, L)}</span>`).join('')}${!row.issues.length && fixable && recOn() ? `<button class="fix-btn warn" title="Plan the recommended stats directly above this task">Fix here</button>` : ''}</div>` : '';
  const ban = p.entry && p.entry.ban && !row.redundant ? `<div class="ban-line">${ICON.warn}<span><b>High ban risk:</b> ${esc(p.entry.ban)}</span></div>` : '';
  const noAcq = p.kind === 'QUEST' && !row.redundant && settings.mode === 'iron' && noAcquire(p.entry).length
    ? `<div class="no-acq" title="Items this quest needs that the bot has no way to acquire on an ironman">No acquire method: ${noAcqText(p.entry)}</div>` : '';
  const red = row.redundant ? `<div class="muted-line">${esc(row.redundant)}</div>` : '';
  const slay = L.main && p.kind === 'SKILL' && p.skill === 'SLAYER' && !row.redundant ? slayReminder() : '';
  const note = p.entry && p.entry.note && !row.redundant && p.kind !== 'ACTIVITY' && p.kind !== 'STARTER' ? `<span class="note">${esc(p.entry.note)}</span>` : '';
  const xpl = !row.redundant && /^(QUEST|DIARY|MILESTONE|STARTER)$/.test(p.kind) ? xpLine(p, S, sim.states[i + 1] || sim.end) : '';
  const lampBtn = !row.redundant && p.entry && p.entry.lamps && p.entry.lamps.length && (p.kind === 'QUEST' || p.kind === 'DIARY')
    ? `<button class="lamp-btn${p.lampSkill ? ' set' : ''}" title="${p.lampSkill ? `Lamps on ${SKILL_LABEL(p.lampSkill)}: click to change` : 'Choose a skill for the lamps'}"><img src="${LAMP_ICON}" alt="Lamp" onerror="this.replaceWith(document.createTextNode('Lamp'))">${p.lampSkill ? `<span class="lamp-sk">${skillImg(p.lampSkill, 'sk-xs')}</span>` : ''}</button>` : '';
  return `<div class="${cls.join(' ')}" draggable="true" data-i="${i}">
    <div class="card-left">
      <span class="drag-handle" title="Drag to reorder">${ICON.grip}</span>
      <input type="number" class="order-box" min="1" max="${n}" value="${i + 1}" title="Type a position and press Enter">
      <span class="badge ${b.cls}">${b.label}</span>
      ${row.dup ? '<span class="badge b-dup">DUPLICATE</span>' : ''}${p.entry && p.entry.ban ? '<span class="badge b-ban" title="High ban risk">BAN RISK</span>' : ''}
      <div class="card-content">
        <div class="card-title-row"><span class="card-title">${titleHtml(p)}</span>${lampBtn}<span class="card-raw">${esc(t.raw)}</span></div>
        ${why.length ? `<div class="why-line">${ICON.target}<span>${esc(why[0])}</span>${why[1] ? `<span class="method">${esc(why[1])}</span>` : ''}</div>` : ''}
        ${xpl}
        ${chips || note ? `<div class="card-meta">${chips}${note}</div>` : ''}
        ${noAcq}${ban}${issues}${warns}${red}${slay}
      </div>
    </div>
    <div class="card-right">
      <button class="delete-btn" title="Remove this task">${ICON.x}</button>
    </div>
  </div>`;
}
/* Slayer task cards: a reminder to match the plugin's Slayer skiller settings to Planner settings (the plan
   counts Slayer's combat XP with them); clicking it opens Planner settings */
function slayReminder(){
  if(!settings.slayerCombat) return '';
  const lim = Object.assign({}, DEFAULTS.slayerLim, settings.slayerLim);
  const v = s => (s === 'DEFENCE' && settings.defPure) ? 1 : lim[s];
  const style = {MELEE:'Melee', RANGED:'Ranged', MAGIC:'Magic'}[settings.slayerStyle] || 'Melee';
  return `<button type="button" class="slay-line" title="The plan counts the combat XP from Slayer with these settings: set the plugin's Slayer skiller settings to match, or change them here (opens Planner settings)">${ICON.gear}<span><b>Plugin check:</b> Slayer skill limits Att ${v('ATTACK')}, Str ${v('STRENGTH')}, Def ${v('DEFENCE')}, Rng ${v('RANGED')}, Mag ${v('MAGIC')}; ${style} first</span></button>`;
}
/* ---------------- Lamp skill picker ----------------
   Skills in the order of the in-game skills tab. A skill the lamp can't go on at that point in
   the plan (not allowed, or below the lamp's minimum level) is greyed out. */
const LAMP_GRID = ['ATTACK','STRENGTH','RANGED','MAGIC','DEFENCE','SAILING','HITPOINTS','PRAYER','AGILITY','HERBLORE','THIEVING','CRAFTING',
  'RUNECRAFT','SLAYER','FARMING','MINING','SMITHING','FISHING','COOKING','FIREMAKING','WOODCUTTING','FLETCHING','CONSTRUCTION','HUNTER'];
let lampState = null;
function openLamp(i, L = MAIN_LIST){
  onList = L;
  const sim = L.sim, p = sim.rows[i].p, e = p.entry, S = sim.states[i];
  const after = cloneState(S); applyTask(after, parseRaw(e.raw));   /* quest XP first, then the lamps */
  lampState = {i, sel:p.lampSkill || null, busy:false};
  const total = e.lamps.reduce((a, l) => a + l.xp * l.n, 0);
  $('#lampTitle').textContent = e.name;
  $('#lampSub').textContent = e.lamp || `${total.toLocaleString()} XP`;
  $('#lampGrid').innerHTML = LAMP_GRID.map(s => {
    const g = lampGain(e, s, after);
    const l0 = lvl(after, s), l1 = lvlOf(after.xp[s] + g);
    return `<button class="lamp-tile${g ? '' : ' off'}${s === lampState.sel ? ' sel' : ''}" data-s="${s}" data-g="${g}" data-l0="${l0}" data-l1="${l1}"${g ? '' : ' disabled'}
      title="${SKILL_LABEL(s)}${g ? `: +${g.toLocaleString()} XP` : ': not allowed for this lamp here'}">${skillImg(s, 'lamp-ic')}<span class="lamp-lv">${l0}</span></button>`;
  }).join('');
  lampPreview();
  const m = $('#lampModal');
  m.classList.remove('lamp-fade', 'lamp-done');
  openModal('#lampModal');
}
function lampPreview(){
  const t = lampState.sel && $(`#lampGrid .lamp-tile[data-s="${lampState.sel}"]`);
  $('#lampConfirm').disabled = !t;
  $('#lampPreview').innerHTML = t
    ? `${skillImg(lampState.sel, 'sk-xs')}<b>${SKILL_LABEL(lampState.sel)}</b><span class="xp-amt">+${(+t.dataset.g).toLocaleString()} XP</span>`
      + (t.dataset.l1 !== t.dataset.l0 ? `<span class="xp-lv"><span class="from">${t.dataset.l0}</span>${ARROW}<span class="to">${t.dataset.l1}</span></span>` : `<span class="xp-lv"><span class="same">level ${t.dataset.l0}</span></span>`)
    : '<span class="lamp-hint">Choose the skill you wish to advance</span>';
}
function bindLamp(){
  $('#lampGrid').addEventListener('click', e => {
    const t = e.target.closest('.lamp-tile'); if(!t || t.disabled || lampState.busy) return;
    lampState.sel = t.dataset.s;
    $$('#lampGrid .lamp-tile').forEach(x => x.classList.toggle('sel', x === t));
    lampPreview();
  });
  $('#lampConfirm').addEventListener('click', () => {
    if(!lampState || !lampState.sel || lampState.busy) return;
    lampState.busy = true;
    const {i, sel} = lampState;
    const L = onList, tasks = L.tasks, e = L.sim.rows[i].p.entry;
    L.undo();
    tasks[i] = Object.assign({}, tasks[i], {raw:lampRaw(e, sel),
      why:(tasks[i].why ? tasks[i].why.split(' | ')[0] : 'Quest') + ` | Lamps on ${SKILL_LABEL(sel)} ${LAMP_PICK}`});
    const m = $('#lampModal');
    m.classList.add('lamp-done');
    L.render();
    /* the fade starts right away; the green Confirm glow shows while it fades */
    void m.offsetWidth;   /* commit the current opacity so the fade transitions from it */
    m.classList.add('lamp-fade');
    setTimeout(() => { closeModal('#lampModal'); m.classList.remove('lamp-fade', 'lamp-done'); lampState = null; }, 1300);
  });
  $('#lampModal').addEventListener('click', e => { if(e.target.id === 'lampModal' && lampState && !lampState.busy) closeModal('#lampModal'); });
}

/* Skills a task involves, for the plan search ("crafting" finds every Crafting task): what it trains
   or gives XP in (lamps and background runs included), what it requires, and the skill used to gather
   an ACQUIRE item (molten glass, gold rings, logs...) */
function taskSkills(p){
  const out = new Set();
  if(p.skill) out.add(p.skill);
  if(p.lampSkill) out.add(p.lampSkill);
  const e = p.entry;
  if(e) [e.xp, e.req, e.ireq, e.rec, e.irec].forEach(o => Object.keys(o || {}).forEach(k => { if(SKILLS.includes(k)) out.add(k); }));
  if(p.kind === 'STARTER') Object.keys(STARTER.levels).forEach(s => out.add(s));
  if(p.key && BG_RATES[p.key]) out.add(BG_RATES[p.key].skill);
  if(p.key === 'ACQUIRE') p.raw.slice(8).split('&').forEach(part => {
    const n = part.replace(/,.*$/, '').trim().toLowerCase();
    for(const [k, v] of Object.entries(ACQUIRE_ITEMS)) if(acquireName(k).toLowerCase() === n) Object.keys(v.req).forEach(s => { if(SKILLS.includes(s)) out.add(s); });
    const g = Object.keys(GATHER_XP).find(k => acquireName(k).toLowerCase() === n);
    if(g) out.add(GATHER_XP[g][0]);
    if(typeof isBar === 'function' && isBar(n)) out.add('MINING');
  });
  return [...out].map(s => SKILL_LABEL(s)).join(' ');
}

/* ---------------- Background ----------------
   An OSRS login screen (from the wiki's login screen gallery) behind the page, with the panels as frosted
   glass over it. Animated: one slow side-to-side pan (transform only, so it stays smooth under the blur). */
const WIKI_IMG = 'https://oldschool.runescape.wiki/images/';
const BACKGROUNDS = [
  ['default', 'Default', 'Default_login_screen_mobile.png'],
  ['sailing', 'Sailing', 'Login_background_mobile_(Sailing).png'],
  ['finaldawn', 'Varlamore: The Final Dawn', 'Login_background_mobile_(Varlamore_The_Final_Dawn).png'],
  ['yama', 'Yama', 'Login_background_mobile_(Yama).png'],
  ['risingdark', 'Varlamore: The Rising Darkness', 'Login_background_mobile_(Varlamore_The_Rising_Darkness).png'],
  ['wgs', 'While Guthix Sleeps', 'Login_background_mobile_(While_Guthix_Sleeps).png'],
  ['varlamore', 'Varlamore', 'Login_background_mobile_(Varlamore).png'],
  ['dt2', 'Desert Treasure II', 'Login_background_mobile_(Desert_Treasure_II_-_The_Fallen_Empire).png'],
  ['toa', 'Tombs of Amascut', 'Login_background_mobile_(Tombs_of_Amascut).png'],
  ['nex', 'Nex', 'Login_background_mobile_(Nex).png'],
  ['akd', 'A Kingdom Divided', 'A_Kingdom_Divided_login_screen_mobile.png'],
  ['sotf', 'Sins of the Father', 'Sins_of_the_Father_login_screen_mobile.png'],
  ['sote', 'Song of the Elves', 'Song_of_the_Elves_login_screen_mobile.png'],
  ['kebos', 'Kebos Lowlands', 'Kebos_Lowlands_login_screen_mobile.png'],
  ['echoes', 'Raging Echoes League', 'Login_background_mobile_(Leagues_V_Raging_Echoes).png'],
  ['bloodmoon', 'The Blood Moon Rises', 'Login_background_(The_Blood_Moon_Rises).png'],
  ['fractured', 'The Fractured Archive', 'Login_background_(The_Fractured_Archive).png'],
  ['dragonwilds', 'A Ruff Situation', 'Login_background_(Dragonwilds).png'],
  ['inferno', 'The Inferno', 'Login_background_(The_Inferno).png'],
  ['cox', 'Chambers of Xeric', 'Login_background_(Chambers_of_Xeric).png'],
  ['tob', 'Theatre of Blood', 'Login_background_(Theatre_of_Blood).png'],
  ['ds2', 'Dragon Slayer II', 'Login_background_(Dragon_Slayer_II).png'],
  ['fossil', 'Fossil Island', 'Login_background_(Fossil_Island).png'],
  ['mm2', 'Monkey Madness II', 'Login_background_(Monkey_Madness_II).png'],
  ['halloween', 'Halloween', 'Halloween_login_screen_mobile.png'],
  ['christmas', 'Christmas', 'Christmas_login_screen_mobile.png']];
const bgFile = f => WIKI_IMG + encodeURIComponent(f).replace(/\(/g, '%28').replace(/\)/g, '%29');
const bgThumb = f => `${WIKI_IMG}thumb/${encodeURIComponent(f)}/320px-${encodeURIComponent(f)}`;
function applyBackground(){
  const b = BACKGROUNDS.find(x => x[0] === settings.bg);
  document.body.classList.toggle('has-bg', !!b);
  document.body.classList.toggle('bg-anim', !!b && settings.bgAnim !== false);
  if(b) document.body.style.setProperty('--bg-url', `url("${bgFile(b[2])}")`); else document.body.style.removeProperty('--bg-url');
}
function renderBackgrounds(){
  const cur = settings.bg || '';
  $('#bgGrid').innerHTML = `<button class="bgw-card${cur ? '' : ' on'}" data-bg=""><span class="bgw-none">No background</span><span class="bgw-name">None</span></button>` +
    BACKGROUNDS.map(([id, name, f]) => `<button class="bgw-card${cur === id ? ' on' : ''}" data-bg="${id}" title="${esc(name)}">
      <img class="bgw-thumb" loading="lazy" src="${bgThumb(f)}" alt="" onerror="if(!this.dataset.full){this.dataset.full=1;this.src='${bgFile(f)}'}"><span class="bgw-name">${esc(name)}</span></button>`).join('');
  $('#bgAnim').checked = settings.bgAnim !== false;
}
function bindBackground(){
  $('#bgBtn').addEventListener('click', () => { renderBackgrounds(); openModal('#bgModal'); });
  $('#bgGrid').addEventListener('click', e => {
    const c = e.target.closest('.bgw-card'); if(!c) return;
    settings.bg = c.dataset.bg; applyBackground(); renderBackgrounds(); save();
  });
  $('#bgAnim').addEventListener('change', e => { settings.bgAnim = e.target.checked; applyBackground(); save(); });
  $('#bgModal').addEventListener('click', e => { if(e.target.id === 'bgModal') closeModal('#bgModal'); });
  applyBackground();
}
/* ---------------- Lamp priority window ----------------
   An OSRS-styled window with two tabs. Skill order: the Lamp XP and Combat lamp lists (drag or arrows, an
   optional "until" level each, skills added from the picker). Quest lamps: every quest and diary that gives
   lamps, as cards; a card opens the picker with the skills its lamps allow, or sends it back to the skill
   order. Saving re-checks every lamp the planner chose in the list (lamps picked by hand stay). */
let lpDraft = null, lpDrag = -1, lpDragList = '', lpBusy = false, lpTab = 'order', lpPickCb = null;
const LP_COMBAT = ['ATTACK', 'STRENGTH', 'DEFENCE', 'RANGED', 'MAGIC', 'HITPOINTS', 'PRAYER'];
/* the game's Skills tab, row by row (the picker uses its layout) */
const OSRS_SKILL_TAB = ['ATTACK', 'HITPOINTS', 'MINING', 'STRENGTH', 'AGILITY', 'SMITHING', 'DEFENCE', 'HERBLORE', 'FISHING',
  'RANGED', 'THIEVING', 'COOKING', 'PRAYER', 'CRAFTING', 'FIREMAKING', 'MAGIC', 'FLETCHING', 'WOODCUTTING',
  'RUNECRAFT', 'SLAYER', 'FARMING', 'CONSTRUCTION', 'HUNTER', 'SAILING'];
const LP_LISTS = [
  {key:'order', list:'#lpList', name:'Non Combat Lamp Priority', pool:() => LAMP_GRID.filter(sk => !LAMP_COMBAT_ONLY.includes(sk)), empty:'Add at least one priority before building your list'},
  {key:'combat', list:'#lpCombat', name:'Combat lamps', pool:() => LAMP_GRID.filter(sk => LP_COMBAT.includes(sk)), empty:'No skills: combat lamps are left for you to pick by hand'}];
const DIARY_ICON = 'https://oldschool.runescape.wiki/images/Achievement_Diaries_icon.png';
const lampEntriesAll = () => Object.values(DB).filter(e => (e.type === 'QUEST' || e.type === 'DIARY') && (e.lamps || []).length);
function openLampPrio(){
  lpDraft = JSON.parse(JSON.stringify(lampCfg({lampCfg:settings.lampCfg})));
  lpDraft.quests = lpDraft.quests || {};
  lpDraft.combat = lpDraft.combat || DEFAULT_LAMP_CFG.combat.map(x => Object.assign({}, x));
  lpBusy = false;
  const m = $('#lampPrioModal');
  m.classList.remove('lamp-fade', 'lamp-done');
  closeLampPick();
  lpSetTab(lampReady() ? lpTab : 'order');
  renderLampPrio();
  openModal('#lampPrioModal');
}
function lpSetTab(t){
  lpTab = t;
  $$('#lpWin .osw-tab').forEach(b => b.classList.toggle('on', b.dataset.tab === t));
  $$('#lpWin .osw-page').forEach(p => { p.hidden = p.dataset.page !== t; });
}
const LP_ARROW = d => `<svg viewBox="0 0 12 12"><path d="${d}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
function renderLampPrio(){
  const d = lpDraft;
  for(const L of LP_LISTS){
    const arr = d[L.key];
    $(L.list).innerHTML = arr.length ? arr.map((x, i) => `
    <div class="lp-row${L.key === lpDragList && i === lpDrag ? ' lifted' : ''}" data-i="${i}" data-l="${L.key}">
      <span class="lp-rank">${i + 1}</span>${skillImg(x.s, 'lp-ic')}<span class="lp-name">${SKILL_LABEL(x.s)}</span>
      <label class="lp-until" title="Stop putting lamps here once the skill reaches this level (99: never stop)">until
        <input type="number" min="1" max="99" value="${x.until || 99}" data-i="${i}" data-l="${L.key}"></label>
      <span class="lp-btns">
        <button class="lp-mv" data-mv="-1" data-i="${i}" data-l="${L.key}" title="Move up"${i ? '' : ' disabled'}>${LP_ARROW('M2 8l4-4 4 4')}</button>
        <button class="lp-mv" data-mv="1" data-i="${i}" data-l="${L.key}" title="Move down"${i < arr.length - 1 ? '' : ' disabled'}>${LP_ARROW('M2 4l4 4 4-4')}</button>
        <button class="lp-rm" data-i="${i}" data-l="${L.key}" title="Remove">${LP_ARROW('M3 3l6 6M9 3l-6 6')}</button>
      </span>
    </div>`).join('') : `<div class="lp-empty">${L.empty}</div>`;
    const left = L.pool().filter(sk => !arr.some(x => x.s === sk)), add = $(`#lpWin .osw-add[data-add="${L.key}"]`);
    add.hidden = !left.length;
  }
  /* quest lamps: every quest and diary that gives lamps, the ones set to a skill first */
  const q = ($('#lpQuestFilter').value || '').trim().toLowerCase();
  const all = lampEntriesAll();
  const xpText = e => e.lamps.map(l => `${l.n > 1 ? l.n + ' × ' : ''}${l.xp.toLocaleString()} XP`).join(' + ');
  const cards = all.map(e => ({e, min:Math.max(...e.lamps.map(l => l.min || 0))}))
    .sort((a, b) => (!!d.quests[b.e.id] - !!d.quests[a.e.id]) || a.e.name.localeCompare(b.e.name))
    .filter(x => !q || x.e.name.toLowerCase().includes(q) || SKILL_LABEL(d.quests[x.e.id] || '').toLowerCase().includes(q));
  $('#lpQuests').innerHTML = cards.map(({e, min}) => {
    const cur = d.quests[e.id] || '', why = LAMP_STRATEGY[e.id];
    const tip = why && cur === why[0] ? `${e.name}: ${why[1]}` : `${e.name}: choose the skill for its lamps`;
    return `<button class="osw-q${cur ? ' set' : ''}" data-q="${e.id}" title="${esc(tip)}">
      <img class="osw-qi" src="${e.type === 'DIARY' ? DIARY_ICON : QP_ICON}" alt="" onerror="this.style.visibility='hidden'">
      <span class="osw-qn"><b>${esc(e.name)}</b><span>${why && cur === why[0] ? `<i class="osw-qtag">!</i>${why[2]}` : xpText(e) + (min > 1 ? `, skill ${min}+` : '')}</span></span>
      <span class="osw-qs">${cur ? skillImg(cur, 'osw-qsk') : `<img src="${LAMP_ICON}" class="osw-qsk" alt="">`}<small>${cur ? SKILL_LABEL(cur) : 'Skill order'}</small></span>

    </button>`;
  }).join('') || '<div class="lp-empty">No quest matches</div>';
  const nSet = Object.keys(d.quests).length;
  $('#lpQuestCount').textContent = `(${all.length}${nSet ? `, ${nSet} set` : ''})`;
  const words = arr => arr.map(x => SKILL_LABEL(x.s) + (x.until ? ` until ${x.until}` : '')).join(', then ');
  $('#lpSummary').textContent = d.order.length ? `Lamps: ${words(d.order)}.` + (d.combat.length ? ` Combat lamps: ${words(d.combat)}.` : '')
    : 'Add at least one Non Combat Lamp Priority skill to start adding tasks.';
}
/* the skill picker: the skills a lamp allows, in the Skills tab's layout (the skill order first for a quest) */
function openLampPick(title, skills, cur, withOrder, cb){
  $('#lpPickTitle').innerHTML = title;
  const tiles = OSRS_SKILL_TAB.filter(s => skills.includes(s)).map(s =>
    `<button class="osw-sk${cur === s ? ' on' : ''}" data-s="${s}" title="${cur === s ? 'Chosen: click again to follow the skill order' : SKILL_LABEL(s)}">${skillImg(s, 'osw-skic')}<span>${SKILL_LABEL(s)}</span></button>`);
  if(withOrder) tiles.unshift(`<button class="osw-sk osw-sk-order${cur ? '' : ' on'}" data-s=""><img src="${LAMP_ICON}" class="osw-skic" alt=""><span>Follow the skill order</span></button>`);
  $('#lpPickGrid').innerHTML = tiles.join('');
  lpPickCb = cb;
  $('#lpPick').hidden = false;
}
function closeLampPick(){ $('#lpPick').hidden = true; lpPickCb = null; }
/* changing an early lamp that was set on purpose: say why it is set like that first */
function lampWarn(name, [sk, why], to, ok){
  $('#lpWarnTitle').innerHTML = `${skillImg(sk, 'osw-skic')}<span><b>${esc(name)}</b> is set to <b>${SKILL_LABEL(sk)}</b></span>`;
  $('#lpWarnText').textContent = why;
  $('#lpWarnOk').textContent = to ? `Use ${SKILL_LABEL(to)} anyway` : 'Follow the skill order anyway';
  $('#lpWarnOk').onclick = () => { $('#lpWarn').hidden = true; ok(); };
  $('#lpWarn').hidden = false;
}
function bindLampPrio(){
  $$('#lpWin .osw-tab').forEach(b => b.addEventListener('click', () => lpSetTab(b.dataset.tab)));
  for(const L of LP_LISTS){
    const list = $(L.list);
    list.addEventListener('click', e => {
      const mv = e.target.closest('.lp-mv'), rm = e.target.closest('.lp-rm');
      if(mv && !mv.disabled){ const i = +mv.dataset.i, j = i + +mv.dataset.mv; const o = lpDraft[L.key]; [o[i], o[j]] = [o[j], o[i]]; renderLampPrio(); }
      if(rm){ lpDraft[L.key].splice(+rm.dataset.i, 1); renderLampPrio(); }
    });
    list.addEventListener('change', e => {
      const inp = e.target.closest('.lp-until input'); if(!inp) return;
      const v = parseInt(inp.value, 10), x = lpDraft[L.key][+inp.dataset.i];
      /* 1 to 98 is a stop level; 99 is no limit (stored as none); anything else keeps the old value */
      if(v >= 1 && v <= 98) x.until = v; else if(v === 99) delete x.until;
      renderLampPrio();
    });
    /* drag a row to reorder: the list reorders live under the pointer (no drag ghost) */
    list.addEventListener('pointerdown', e => {
      const r = e.target.closest('.lp-row');
      if(!r || e.button !== 0 || e.target.closest('button, input, label')) return;
      e.preventDefault();
      lpDrag = +r.dataset.i; lpDragList = L.key; renderLampPrio();
      const move = ev => {
        const el = document.elementFromPoint(ev.clientX, ev.clientY), t = el && el.closest(L.list + ' .lp-row');
        if(!t) return;
        const to = +t.dataset.i;
        if(to === lpDrag) return;
        const o = lpDraft[L.key]; const [it] = o.splice(lpDrag, 1); o.splice(to, 0, it);
        lpDrag = to; renderLampPrio();
      };
      const up = () => { document.removeEventListener('pointermove', move); document.removeEventListener('pointerup', up); lpDrag = -1; lpDragList = ''; renderLampPrio(); };
      document.addEventListener('pointermove', move); document.addEventListener('pointerup', up);
    });
    $(`#lpWin .osw-add[data-add="${L.key}"]`).addEventListener('click', () => {
      const left = L.pool().filter(sk => !lpDraft[L.key].some(x => x.s === sk));
      openLampPick(`Add a skill to <b>${L.name}</b>`, left, null, false, s => { lpDraft[L.key].push({s, until:1}); renderLampPrio(); });
    });
  }
  $('#lpQuests').addEventListener('click', e => {
    const b = e.target.closest('.osw-q'); if(!b) return;
    const ent = lampEntriesAll().find(x => x.id === b.dataset.q); if(!ent) return;
    const skills = ent.lamps[0].skills || LAMP_GRID;
    const was = lpDraft.quests[ent.id] || '';
    openLampPick(`Choose the stat for <b>${esc(ent.name)}</b>`, skills, was, false, pick => {
      const s = pick === was ? '' : pick;   /* the chosen skill clicked again: back to the skill order */
      const set = () => { if(s) lpDraft.quests[ent.id] = s; else delete lpDraft.quests[ent.id]; renderLampPrio(); };
      const why = LAMP_STRATEGY[ent.id];
      if(why && s !== why[0] && lpDraft.quests[ent.id] === why[0]) lampWarn(ent.name, why, s, set); else set();
    });
  });
  $('#lpPickGrid').addEventListener('click', e => { const b = e.target.closest('.osw-sk'); if(!b) return; const cb = lpPickCb; closeLampPick(); if(cb) cb(b.dataset.s); });
  $('#lpPickCancel').addEventListener('click', closeLampPick);
  $('#lpWarnNo').addEventListener('click', () => { $('#lpWarn').hidden = true; });
  /* the "until" boxes: the mouse wheel steps the level (there are no spinner arrows) */
  for(const L of LP_LISTS) $(L.list).addEventListener('wheel', e => {
    const inp = e.target.closest('.lp-until input'); if(!inp) return;
    e.preventDefault();
    const v = Math.min(99, Math.max(1, (parseInt(inp.value, 10) || 1) + (e.deltaY < 0 ? 1 : -1)));
    inp.value = v; inp.dispatchEvent(new Event('change', {bubbles:true}));
  }, {passive:false});
  $('#lpPick').addEventListener('click', e => { if(e.target.id === 'lpPick') closeLampPick(); });
  $('#lpQuestFilter').addEventListener('input', renderLampPrio);
  $('#lpReset').addEventListener('click', () => { lpDraft = lampDefault(); renderLampPrio(); });
  $('#lpSave').addEventListener('click', () => {
    if(lpBusy) return;
    lpBusy = true;
    pushUndo();
    settings.lampCfg = JSON.parse(JSON.stringify(lpDraft));
    save();
    /* move every lamp the planner chose to the new priority (picked ones stay) and fit the training around it */
    const lampsOf = list => list.map(t => parseRaw(t.raw)).filter(p => (p.kind === 'QUEST' || p.kind === 'DIARY') && p.lampSkill).map(p => p.key + ':' + p.lampSkill);
    const beforeLamps = new Set(lampsOf(tasks)), beforeN = tasks.length, beforeT = tasks.length ? sim.total : 0;
    if(tasks.length){
      const lamped = relampList(tasks, startState(), opts()), next = gathering() ? checkGathers(lamped, startState(), opts()) : lamped;
      if(next !== tasks) tasks = next;
    }
    const changed = lampsOf(tasks).filter(k => !beforeLamps.has(k)).length;
    renderAll();
    const dt = tasks.length ? sim.total - beforeT : 0, dn = tasks.length - beforeN;
    const m = $('#lampPrioModal');
    m.classList.add('lamp-done');
    void m.offsetWidth;
    m.classList.add('lamp-fade');
    setTimeout(() => { closeModal('#lampPrioModal'); m.classList.remove('lamp-fade', 'lamp-done'); lpBusy = false; }, 1300);
    const extra = dn ? `${Math.abs(dn)} training task${Math.abs(dn) === 1 ? '' : 's'} ${dn > 0 ? 'added' : 'removed'}` : '';
    lampGlow();
    toast(!lampReady() ? 'Lamp priority saved: pick at least one Non Combat Lamp Priority skill to start adding tasks' : changed ? `List updated: ${changed} lamp${changed === 1 ? '' : 's'} moved${extra ? ' (' + extra + ')' : ''}. Undo (Ctrl+Z) puts the old list back.` : 'Lamp priority saved (no lamps in your list change)');
  });
  $('#lampPrioModal').addEventListener('click', e => { if(e.target.id === 'lampPrioModal' && !lpBusy && $('#lpPick').hidden) closeModal('#lampPrioModal'); });
  $('#lampPrioBtn').addEventListener('click', openLampPrio);
}

/* XP a task gives, per skill: sprite, amount and the level it takes the account from and to */
const ARROW = '<svg class="xp-arrow" viewBox="0 0 18 10" aria-hidden="true"><path d="M1 5h13M10.5 1.5 14.5 5l-4 3.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function xpLine(p, before, after){
  const gains = SKILLS.map(s => ({s, x:after.xp[s] - before.xp[s]})).filter(g => g.x >= 1).sort((a, b) => b.x - a.x);
  const dq = after.qp - before.qp;
  if(!gains.length && dq <= 0) return '';
  const lampFor = p.lampSkill && p.entry ? lampGain(p.entry, p.lampSkill, before) : 0;
  /* quest points first: what the quest gives and the running total down the list */
  const qp = dq > 0 ? `<span class="xp-pill up qp-pill" title="${esc(`Quest points: +${dq}, ${before.qp} to ${after.qp} in total`)}"><span class="xp-ic"><img src="${QP_ICON}" class="sk-xs" alt="Quest points" onerror="this.remove()"></span>`
    + `<span class="xp-amt">+${dq} QP</span><span class="xp-lv"><span class="from">${before.qp}</span>${ARROW}<span class="to">${after.qp}</span></span></span>` : '';
  return `<div class="xp-line">${qp}${gains.map(({s, x}) => {
    const l0 = lvl(before, s), l1 = lvl(after, s), up = l1 > l0;
    const lamp = s === p.lampSkill && lampFor > 0;
    const tip = `${SKILL_LABEL(s)}: +${Math.round(x).toLocaleString()} XP${lamp ? ` (${Math.round(lampFor).toLocaleString()} from lamps)` : ''}, level ${l0}${up ? ` to ${l1}` : ''}`;
    return `<span class="xp-pill${up ? ' up' : ''}" title="${esc(tip)}"><span class="xp-ic">${skillImg(s, 'sk-xs')}</span>`
      + `<span class="xp-amt">+${fmtXp(x)}</span>${lamp ? '<span class="xp-tag">lamp</span>' : ''}`
      + `<span class="xp-lv">${up ? `<span class="from">${l0}</span>${ARROW}<span class="to">${l1}</span>` : `<span class="same">${l0}</span>`}</span></span>`;
  }).join('')}</div>`;
}
/* XP the list's quests, diaries and milestones give (lamps included) */
function questXpTotal(){
  let t = 0;
  sim.rows.forEach((r, i) => {
    if(r.redundant || !/^(QUEST|DIARY|MILESTONE)$/.test(r.p.kind)) return;
    const a = sim.states[i], b = sim.states[i + 1] || sim.end;
    SKILLS.forEach(s => t += Math.max(0, b.xp[s] - a.xp[s]));
  });
  return t;
}
function fmtXp(x){ x = Math.round(x); return x >= 100000 ? Math.round(x / 1000) + 'k' : x.toLocaleString(); }
function isVisible(el, cont){ const r = el.getBoundingClientRect(), c = cont.getBoundingClientRect(); return r.top >= c.top && r.bottom <= c.bottom; }

function renderStats(){
  const S = sim.end;
  const quests = tasks.filter((t, i) => sim.rows[i].p.kind === 'QUEST' && !sim.rows[i].redundant).length;
  $('#topStats').innerHTML = `
    <div class="stat"><span class="sv">${tasks.length}</span><span class="sl">tasks</span></div>
    <div class="stat"><span class="sv">${quests}</span><span class="sl">quests</span></div>
    <div class="stat"><span class="sv">${S.qp}</span><span class="sl">quest points</span></div>
    ${manualMode() ? `<div class="stat" title="XP from the quests, diaries and milestones in the list"><span class="sv">${fmtXp(questXpTotal())}</span><span class="sl">quest XP</span></div>`
      : `<div class="stat ${sim.issues ? 'bad' : 'good'}"><span class="sv">${sim.issues}</span><span class="sl">unmet</span></div>`}`;
}

/* ---------------- Skill window ---------------- */
/* Stats: each skill shows the account's level now (top, a box: type your own levels to plan the list
   from your account; adds no tasks) and the level at the end of the list (bottom, green when the list
   raises it) */
const startLvl = s => s === 'HITPOINTS' ? 10 : 1;   /* a fresh account */
function renderSkills(){
  const end = sim.end, st = startState();
  let html = '', total = 0;
  SKILLS.forEach(s => {
    const pl = lvl(end, s), sl = lvl(st, s);
    total += pl;
    html += `<div class="sk${pl > sl ? ' up' : ''}" data-skill="${s}">
      <img src="${iconUrl(s)}" alt="${SKILL_LABEL(s)}" onerror="this.style.visibility='hidden'">
      <div class="sk-nums"><span class="sk-top"><input class="sk-input" data-skill="${s}" type="number" min="${startLvl(s)}" max="99" value="${sl}" aria-label="Your ${SKILL_LABEL(s)} level now"></span><span class="sk-slash"></span><span class="sk-bot" title="Level at the end of the list">${pl}</span></div></div>`;
  });
  $('#skillGrid').innerHTML = html;
  $('#skillFoot').innerHTML = `<span>Total level: ${total}</span><span>Combat ${combatLevel(end)}</span><span>QP ${end.qp}</span>`;
  renderBaseGoals();
}
/* a level typed into a skill's top box: the list starts from it (no tasks added) */
function setStartLevel(s, v){
  const min = startLvl(s);
  if(isNaN(v)) return false;
  v = Math.max(min, Math.min(99, v));
  const lv = Object.assign({}, settings.startMode === 'custom' ? settings.startLevels : {});
  if((lv[s] || min) === v) return false;
  if(v === min) delete lv[s]; else lv[s] = v;
  settings.startLevels = lv;
  settings.startMode = Object.keys(lv).length ? 'custom' : 'fresh';
  renderAll();
  return true;
}

/* ---------------- Hiscores lookup ---------------- */
/* Looking up an account sets the Stats from its hiscores levels, like RuneLite's hiscores panel: pick the
   account type, type the name, Enter (or click a type with a name typed). The official hiscores can't be
   read from another site, so this goes through Wise Old Man, whose API reads the same hiscores and allows
   it: a POST updates the account from the hiscores now (and has Wise Old Man track it), and when that
   fails (rate limited, hiscores down, name changed) a GET gives Wise Old Man's last copy, with its age.
   The type also sets the planner's account type (Normal is Main, Ultimate is planned as an Ironman), and is
   checked against the type Wise Old Man has for the account. A 1 Defence pure needs no button of its own:
   a normal account with 0 Defence XP and combat trained (Wise Old Man's build def1 or hp10) is set to Pure.
   Pure is a main account here, so an ironman with 1 Defence stays an Ironman (with a note). HC Worlds
   (Hardcore Worlds, one life) reads Jagex's own table instead (jagexLookup) and sets the Hardcore Worlds type. */
/* Lookups go through the ptaskbuilder proxy (proxy/worker.js), which forwards to Wise Old Man and Jagex's hiscores */
const PROXY = 'https://ptaskbuilder-proxy.lethalshotz2.workers.dev';
const HS_TYPES = [
  {key:'main', name:'Normal', view:'main', icon:'Infernal_cape'},
  {key:'iron', name:'Ironman', view:'iron', icon:'Ironman_chat_badge', ok:t => ['ironman', 'hardcore', 'ultimate'].includes(t)},
  {key:'hcim', name:'Hardcore', view:'hcim', icon:'Hardcore_ironman_chat_badge', ok:t => t === 'hardcore'},
  {key:'uim', name:'Ultimate', view:'iron', icon:'Ultimate_ironman_chat_badge', ok:t => t === 'ultimate'},
  {key:'hcw', name:'HC Worlds', full:'Hardcore Worlds', view:'hcw', icon:'Hardcore_Worlds_icon', jagex:'hiscore_oldschool_hardcore_mains'}];
const WOM_TYPE = {regular:'a normal account', ironman:'an Ironman', hardcore:'a Hardcore ironman', ultimate:'an Ultimate ironman'};
const hsType = () => HS_TYPES.find(t => t.key === settings.hsType)
  || HS_TYPES.find(t => t.key === (settings.defPure ? 'main' : modeName())) || HS_TYPES[0];
const ago = iso => { const m = Math.max(0, Math.round((Date.now() - Date.parse(iso)) / 60000));
  return m < 2 ? 'just now' : m < 90 ? `${m} min ago` : m < 36 * 60 ? `${Math.round(m / 60)} hours ago` : `${Math.round(m / 1440)} days ago`; };
function hsMsg(html, cls){ const el = $('#hsMsg'); el.className = 'hs-msg' + (cls ? ' ' + cls : ''); el.innerHTML = html; }
function renderHs(){
  const cur = hsType().key;
  /* WikiSync only has Standard worlds, so it's off for Hardcore Worlds (hiscores lookups still work there) */
  const wiki = $('#hsWikiGo'), hcw = cur === 'hcw';
  wiki.disabled = hcw;
  wiki.textContent = hcw ? 'Disabled for HC Worlds' : 'Quests from WikiSync';
  wiki.title = hcw ? 'WikiSync only covers Standard worlds, so it has no Hardcore Worlds data' : 'Sets the levels and the quests the account has finished from its RuneLite Wiki sync, so the list skips the finished quests';
  $('#hsTypes').innerHTML = HS_TYPES.map(t => `<button type="button" data-hs="${t.key}" class="${t.key === cur ? 'active' : ''}" aria-pressed="${t.key === cur}"
    title="${t.full || t.name} hiscores"><img src="${spriteUrl(t.icon)}" alt="" onerror="this.style.visibility='hidden'">${t.name}</button>`).join('');
}
/* Hardcore Worlds characters are main accounts (they trade) on their own hiscores table, which Wise Old Man
   doesn't read (it gives the name's normal-world stats), and Jagex's index_lite.json has no CORS header. So
   it's read through the proxy, which forwards it to Jagex's hiscores (the time in the URL keeps it from serving a cached copy, and the proxy adds the CORS header). A name not on the table ends at Jagex's 404 page; any other
   reply that isn't the hiscores is tried once more. */
const jagexPage = (T, name) => `https://secure.runescape.com/m=${T.jagex}/hiscorepersonal?user1=${encodeURIComponent(name)}`;
async function jagexLookup(name, T, retry = 1){
  const src = `${PROXY}/hs/${T.jagex}/${encodeURIComponent(name)}`;
  const ac = new AbortController(), tm = setTimeout(() => ac.abort(), 25000);
  let r, txt;
  try{ r = await fetch(src, {signal:ac.signal}); txt = await r.text(); }
  catch(e){ return {fail: e.name === 'AbortError' ? 'the hiscores took too long' : 'the hiscores could not be reached'}; }
  finally{ clearTimeout(tm); }
  if(/error404|returned error 404|^Title: Error - RuneScape|Page not found/m.test(txt)) return {notFound:true};
  let j = null;
  try{ const a = txt.indexOf('{'), b = txt.lastIndexOf('}'); if(a >= 0 && b > a) j = JSON.parse(txt.slice(a, b + 1)); }catch(e){}
  if((!j || !Array.isArray(j.skills)) && retry && r.status !== 429) return jagexLookup(name, T, retry - 1);
  if(!j || !Array.isArray(j.skills))
    return {fail: r.status === 429 ? 'too many lookups right now' : r.ok ? 'the hiscores sent an unexpected reply' : `error ${r.status}`};
  /* the same shape as Wise Old Man's skills: an unranked skill (rank -1) has -1 XP */
  const snap = {};
  j.skills.forEach(x => { snap[x.name.toLowerCase().replace(/^runecraft$/, 'runecrafting')] = {level:x.level, experience:x.rank < 0 ? -1 : x.xp}; });
  return {d:{displayName:j.name || name}, snap};
}
/* Wise Old Man through the proxy. The proxy's address is shared, so Wise Old Man can rate limit it (429); then the
   same request goes straight from the user's own address, which Wise Old Man limits separately */
async function womFetch(rel, tail, opts){
  const r = await fetch(`${PROXY}/wom/${rel}${tail}`, opts);
  if(r.status !== 429) return r;
  return fetch(`https://api.wiseoldman.net/v2/players/${rel}${tail}`, opts);
}
let hsBusy = false;
async function hsLookup(){
  if(hsBusy) return;
  const name = $('#hsName').value.trim().replace(/\s+/g, ' ');
  if(!name){ $('#hsName').focus(); return; }
  if(!/^[A-Za-z0-9 _-]{1,12}$/.test(name)){ hsMsg('An account name is 1 to 12 letters, numbers, spaces, - or _', 'err'); return; }
  const T = hsType(), rel = encodeURIComponent(name);
  hsBusy = true; $('#hsGo').disabled = true;
  hsMsg(`Looking up <b>${esc(name)}</b> on the ${T.full || T.name} hiscores`, 'busy');
  if(T.jagex){
    const res = await jagexLookup(name, T);
    hsBusy = false; $('#hsGo').disabled = false;
    const page = `<a href="${jagexPage(T, name)}" target="_blank" rel="noopener">Jagex's page</a>`;
    if(res.notFound){ hsMsg(`<b>${esc(name)}</b> isn't on the ${T.full} hiscores. Check the name.`, 'err'); return; }
    if(!res.snap){ hsMsg(`Couldn't look up <b>${esc(name)}</b>: ${esc(res.fail)}. Try again in a minute, or set the levels from ${page} by hand.`, 'err'); return; }
    hsApply(T, name, res.d, res.snap, 'Hiscores checked just now.');
    return;
  }
  /* an account updated in the last minute can't be updated again (PLAYER_IS_RATE_LIMITED): its copy is
     that recent, so it's used as is; one not on the hiscores isn't read from an old copy */
  let d = null, fail = '', fresh = true, recent = false;
  try{
    const ac = new AbortController(), tm = setTimeout(() => ac.abort(), 20000);
    const r = await womFetch(rel, '/update', {method:'POST', signal:ac.signal});
    clearTimeout(tm);
    if(r.ok) d = await r.json();
    else{
      const j = await r.json().catch(() => ({}));
      if(j.code === 'PLAYER_IS_RATE_LIMITED') recent = true;
      else if(j.code === 'HISCORES_USERNAME_NOT_FOUND'){ hsBusy = false; $('#hsGo').disabled = false;
        hsMsg(`<b>${esc(name)}</b> isn't on the hiscores. Check the name (an account shows up once it has a ranked skill).`, 'err'); return; }
      else fail = r.status === 429 ? 'too many lookups right now' : (j.message || `error ${r.status}`);
    }
  }catch(e){ fail = e.name === 'AbortError' ? 'the hiscores took too long' : 'Wise Old Man could not be reached'; }
  if(!d){
    try{ const r = await womFetch(rel, '', {}); if(r.ok){ d = await r.json(); fresh = recent; } }catch(e){}
  }
  hsBusy = false; $('#hsGo').disabled = false;
  const snap = d && d.latestSnapshot && d.latestSnapshot.data && d.latestSnapshot.data.skills;
  if(!snap){ hsMsg(`Couldn't look up <b>${esc(name)}</b>: ${esc(fail || 'not on the hiscores')}`, 'err'); return; }
  if(T.ok && !T.ok(d.type)){
    hsMsg(`<b>${esc(d.displayName || name)}</b> isn't on the ${T.name} hiscores (Wise Old Man has ${WOM_TYPE[d.type] || 'its type as unknown'}). Pick another type.`, 'err'); return; }
  hsApply(T, name, d, snap, fresh ? `Hiscores checked ${recent ? ago(d.latestSnapshot.createdAt || d.updatedAt) : 'just now'}.`
    : `Wise Old Man's copy from ${ago(d.latestSnapshot.createdAt || d.updatedAt)} (update failed: ${esc(fail)}).`);
}
/* WikiSync: RuneLite's Wiki sync plugin data, through the proxy (standard worlds). Sets the levels like a
   hiscores lookup, and the quests the account has finished (state 2; 0 not started, 1 started), which the
   list then skips as already completed. Quests are kept until Reset or the next WikiSync lookup. */
const wikiNorm = s => s.toLowerCase().replace(/[^a-z0-9]/g, '');
async function wikiSyncLookup(){
  if(hsBusy) return;
  const name = $('#hsName').value.trim().replace(/\s+/g, ' ');
  if(!name){ $('#hsName').focus(); return; }
  if(!/^[A-Za-z0-9 _-]{1,12}$/.test(name)){ hsMsg('An account name is 1 to 12 letters, numbers, spaces, - or _', 'err'); return; }
  const T = hsType();
  hsBusy = true; $('#hsGo').disabled = true; $('#hsWikiGo').disabled = true;
  hsMsg(`Looking up <b>${esc(name)}</b> on the wiki sync`, 'busy');
  let j = null, fail = '', noData = false;
  try{
    const ac = new AbortController(), tm = setTimeout(() => ac.abort(), 25000);
    const r = await fetch(`${PROXY}/wikisync/${encodeURIComponent(name)}`, {signal:ac.signal});
    clearTimeout(tm);
    j = await r.json().catch(() => null);
    if(r.status === 400 && j && j.code === 'NO_USER_DATA') noData = true;
    else if(!r.ok || !j || !j.quests || !j.levels){ j = null; fail = r.status === 429 ? 'too many lookups right now' : `error ${r.status}`; }
  }catch(e){ j = null; fail = e.name === 'AbortError' ? 'the wiki sync took too long' : 'the wiki sync could not be reached'; }
  hsBusy = false; $('#hsGo').disabled = false; $('#hsWikiGo').disabled = hsType().key === 'hcw';
  if(noData){ hsMsg(`<b>${esc(name)}</b> has no wiki sync data.`, 'err'); return; }
  if(!j){ hsMsg(`Couldn't look up <b>${esc(name)}</b>: ${esc(fail)}`, 'err'); return; }
  const byName = {};
  Object.values(DB).forEach(e => { if(e.type === 'QUEST') byName[wikiNorm(e.name)] = e.id; });
  const done = [];
  let unknown = 0;
  Object.entries(j.quests).forEach(([n, v]) => {
    if(v !== 2 || n === '.') return;
    const id = byName[wikiNorm(n)];
    if(id) done.push(id); else unknown++;
  });
  /* WikiSync levels have no XP: null keeps them ranked, and leaves the 1 Defence pure check to the build */
  const snap = {};
  Object.entries(j.levels).forEach(([k, l]) => { snap[k.toLowerCase().replace(/^runecraft$/, 'runecrafting')] = {level:l, experience:null}; });
  hsApply(T, name, {displayName:j.username || name}, snap, 'Wiki sync checked just now.');
  settings.startDone = done;
  renderAll(); save();
  $('#hsMsg').innerHTML += ` ${done.length} finished quests are marked done${unknown ? ` (${unknown} aren't in the planner)` : ''}.`;
}
/* Sets the Stats (and the account type) from a lookup's skills, Wise Old Man's or Jagex's */
function hsApply(T, name, d, snap, when){
  const who = esc(d.displayName || name);
  const lv = {}, unranked = [];
  SKILLS.forEach(s => {
    const x = snap[s === 'RUNECRAFT' ? 'runecrafting' : s.toLowerCase()];
    if(!x || x.experience < 0){ unranked.push(SKILL_LABEL(s)); return; }
    const l = Math.max(startLvl(s), Math.min(99, x.level || 1));
    if(l > startLvl(s)) lv[s] = l;
  });
  /* 1 Defence pure: 0 Defence XP (an unranked Defence, -1, could be anything) with combat trained past a
     level 3 skiller */
  const dx = snap.defence && snap.defence.experience;
  const def1 = ['def1', 'hp10'].includes(d.build) || (dx === 0 && !/lvl3/.test(d.build || '') && combatLevel(newState(lv)) > 3);
  settings.startLevels = lv;
  settings.startMode = Object.keys(lv).length ? 'custom' : 'fresh';
  const view = def1 && T.key === 'main' ? 'main+pure' : T.view;
  const kind = view === 'main+pure' ? 'Pure (1 Defence)' : T.full || T.name;
  const ironPure = !def1 || T.key === 'main' ? '' : T.key === 'hcw' ? ' Defence is 1, but Pure here has no one-life rules, so this is planned as Hardcore Worlds (Defence may be trained).'
    : ' Defence is 1, but Pure here is for main accounts, so this is planned as an Ironman (Defence may be trained).';
  if(view !== viewKey()){ pushUndo(); ironDefaults(view); goView(view, true); } else renderAll();
  const total = SKILLS.reduce((a, s) => a + (lv[s] || startLvl(s)), 0);
  hsMsg(`<b>${who}</b>, ${kind}: total level ${total.toLocaleString()}. ` + when
    + (unranked.length ? ` Not ranked, so check these by hand: ${unranked.join(', ')}.` : '') + ironPure, '');
  toast(`Stats set from ${d.displayName || name}'s hiscores`, 'ok');
}

/* ---------------- Library ---------------- */
function entryStatus(e, S){
  if(S.done.has(e.key) && e.type !== 'ACTIVITY') return {cls:'done', text:'Done'};
  if(e.noIron && settings.mode === 'iron') return {cls:'pure', text:'Not for ironmen', title:'Imp beads only drop from imps'};
  if(settings.defPure){ const b = pureBlocked(e.key, S); if(b) return {cls:'pure', text:'Not for pures', title: e.wearDef && b === e.key ? `Worn at ${e.wearDef} Defence` : b === e.key ? 'Gives Defence XP or needs Defence' : `Needs ${DB[b].name}, which gives Defence XP`}; }
  /* Autofill off: the user knows the account; no missing requirements are shown anywhere */
  if(manualMode()) return {cls:'ready', text:'Add', title:'Autofill is off: added as a single task (requirements are up to you)'};
  const m = missingReqs(e, S, opts());
  if(!m.length) return {cls:'ready', text:'Ready'};
  return {cls:'locked', text:`${m.length} missing`, title:m.map(missText).join(', ')};
}
/* Autofill off (single tasks): requirements are taken as met. Cards show only what a task gives (quest points,
   XP with the level it takes the account to), tallied down the list from the levels set in Stats. */
const manualMode = () => !settings.autofill;
function reqSummary(e){
  const parts = [];
  Object.entries(mergedReqs(e, opts({showRec:true}))).forEach(([k, {v}]) => {
    if(SKILLS.includes(k)) parts.push(`<span class="ls">${skillImg(k)}${v}</span>`);
    else if(k === 'QP') parts.push(`<span class="ls">${v} QP</span>`);
    else if(k === 'CB') parts.push(`<span class="ls">Cb ${v}</span>`);
    else if(k === 'ATTSTR') parts.push(`<span class="ls">Att+Str ${v}</span>`);
  });
  return parts.slice(0, 7).join('') + (parts.length > 7 ? `<span class="ls">+${parts.length - 7}</span>` : '');
}
/* ---- Combat XP quest filter ---- */
const COMBAT_XP_SKILLS = ['ATTACK','STRENGTH','DEFENCE','HITPOINTS','RANGED','MAGIC','PRAYER'];
/* XP a quest gives for the library's XP filter. sk 'ALL': combat XP (fixed rewards, plus lamps that can
   only go on combat skills). One skill: that skill's XP, plus lamps limited to a few skills that include it. */
function combatXpOf(e, sk){
  const one = sk && sk !== 'ALL' ? sk : null, skills = one ? [one] : COMBAT_XP_SKILLS;
  const fixed = {};
  skills.forEach(s => { if(e.xp[s]) fixed[s] = e.xp[s]; });
  let lamp = 0;
  (e.lamps || []).forEach(l => { if(l.skills && (one ? l.skills.includes(one) : l.skills.every(s => COMBAT_XP_SKILLS.includes(s)))) lamp += l.xp * l.n; });
  const lampText = !lamp && (one ? new RegExp(SKILL_LABEL(one) + (COMBAT_XP_SKILLS.includes(one) ? '|combat' : ''), 'i') : /combat/i).test(e.lamp || '');
  const total = Object.values(fixed).reduce((a, b) => a + b, 0) + lamp;
  return {fixed, lamp, lampText, total, any: total > 0 || lampText};
}
/* Every prerequisite quest in the chain, recursively */
function prereqChain(k, acc){
  acc = acc || new Set();
  const e = DB[k];
  if(!e) return acc;
  e.pre.forEach(p => { if(!acc.has(p)){ acc.add(p); prereqChain(p, acc); } });
  return acc;
}
/* Requirements still missing at state S: each unmet skill / QP / combat level, plus every
   prerequisite quest in the chain that is not done yet */
function missingCount(e, S){
  let n = missingReqs(e, S, opts()).filter(m => m.t !== 'pre').length;
  prereqChain(e.key).forEach(p => { if(!S.done.has(p)) n++; });
  return n;
}
function totalReqCount(e){
  return Object.keys(mergedReqs(e, opts())).length + prereqChain(e.key).size;
}

function libItems(){
  const tab = settings.libTab;
  const mode = settings.mode;
  const preset = i => ({id:'preset:' + i, name:PRESETS[i].name, sub:PRESETS[i].sub, preset:PRESETS[i]});
  if(tab === 'milestones'){
    /* milestones, then pure staples (gear and levels with no Defence XP), then unlock goals (quests that
       open something up); goals that are a milestone or set up a repeating task are listed there instead */
    const idx = PRESETS.map((p, i) => i);
    const pure = idx.filter(i => PRESETS[i].pure);
    const unlocks = idx.filter(i => { const p = PRESETS[i];
      return !p.pure && !p.all && !p.profile && !p.extra && !(p.skills || []).length && !(p.targets || []).some(k => k.startsWith('MILESTONE:')); });
    return [{header:'Milestones'}].concat(Object.values(DB).filter(e => e.type === 'MILESTONE').map(e => ({id:e.key, name:e.name, entry:e})),
      [{header:'For pures'}], pure.map(preset), [{header:'Unlocks'}], unlocks.map(preset));
  }
  /* profiles: whole task lists for one kind of account. Goldfarm profiles are profile:true; pure and main
     profiles are profile:'pure' and profile:'main' (none yet) */
  const kind = {profiles:true, pureprofiles:'pure', mainprofiles:'main'}[tab];
  if(kind) return PRESETS.map((p, i) => i).filter(i => PRESETS[i].profile === kind).map(preset);
  if(tab === 'repeating'){
    const acts = Object.values(DB).filter(e => e.type === 'ACTIVITY' && !e.alias), item = e => ({id:e.key, name:e.name, entry:e});
    return [{header:'Runs and Kingdom'}].concat(acts.filter(e => e.group === 'Repeating').map(item),
      [{header:'Other'}], acts.filter(e => e.group === 'Other').map(item));
  }
  /* minigames have their own tab (the minigame map icon) */
  if(tab === 'minigames') return Object.values(DB).filter(e => e.type === 'ACTIVITY' && e.group === 'Minigames' && !e.alias).map(e => ({id:e.key, name:e.name, entry:e}));
  if(tab === 'quests' && settings.libCombat){
    const S = sim.end, sk = settings.libCombat;
    const items = sortQuests(Object.values(DB).filter(e => e.type === 'QUEST' && !S.done.has(e.key) && combatXpOf(e, sk).any && !(settings.defPure && pureBlocked(e.key, S)) && !(e.noIron && settings.mode === 'iron'))
      .map(e => ({e, miss:missingCount(e, S), tot:totalReqCount(e), xp:combatXpOf(e, sk).total})))
      .map(x => ({id:x.e.key, name:x.e.name, entry:x.e, combat:true, miss:x.miss}));
    return diffHeads(items);
  }
  if(tab === 'quests'){
    const list = sortQuests(Object.values(DB).filter(e => e.type === 'QUEST').map(e => ({e}))).map(x => x.e);
    const rfd = {id:'preset:rfd', name:'Recipe for Disaster (full quest)', sub:'All subquests, ends with Barrows gloves', preset:PRESETS[0], feature:true};
    const all = Object.assign(preset(PRESETS.findIndex(p => p.all)), {feature:true});
    /* ironman views: the two starters on top, ours first (normal tasks), then the original single task */
    const starters = mode === 'iron' ? [
      {id:'starter:custom', name:'Ironman starter (part 1)', starter:'custom'},
      {id:'IRON_STARTER_PART1', name:'Ironman starter (part 1)', starter:'ban'}] : [];
    return starters.concat([all, rfd], diffHeads(list.map(e => ({id:e.key, name:e.name, entry:e}))));
  }
  /* the diaries, then the Wilderness Diary presets (its levels and quests: the diary itself isn't supported) */
  if(tab === 'diaries') return Object.values(DB).filter(e => e.type === 'DIARY').map(e => ({id:e.key, name:e.name, entry:e}))
    .concat([{header:'Wilderness (levels and quests only)'}], PRESETS.map((p, i) => i).filter(i => PRESETS[i].wildDiary).map(preset));
  return SKILLS.map(s => ({id:'skill:' + s, name:SKILL_LABEL(s), skill:s}));
}
/* The library's quest order (the Order dropdown). Items are {e, miss, tot, xp}; the last two sorts only
   apply with the Combat XP filter on (fewest missing requirements, most XP). */
const QUEST_SORTS_COMBAT = ['missing', 'cxp'];
/* quest difficulty (the DB's len letter), easiest first; miniquests last */
const QUEST_DIFF = {n:[0, 'Novice'], i:[1, 'Intermediate'], e:[2, 'Experienced'], m:[3, 'Master'], g:[4, 'Grandmaster'], s:[5, 'Miniquests']};
const diffOf = e => QUEST_DIFF[e.len] || [6, 'Other'];
/* the Difficulty order: a heading above each difficulty */
const diffHeads = items => settings.libSort !== 'difficulty' ? items : items.reduce((out, it) => {
  const d = it.entry && diffOf(it.entry)[1];
  if(d && d !== out.last){ out.list.push({header:d}); out.last = d; }
  out.list.push(it); return out;
}, {list:[], last:null}).list;
function sortQuests(items){
  const by = settings.libSort, name = (a, b) => a.e.name.localeCompare(b.e.name);
  const rel = x => QUEST_RELEASE[x.e.key.split(':')[1]] || '9999';
  const cmp = {
    az: name, za: (a, b) => -name(a, b),
    optimal: (a, b) => guideIdx(a.e.key, 'main') - guideIdx(b.e.key, 'main') || name(a, b),
    optimal_iron: (a, b) => guideIdx(a.e.key, 'iron') - guideIdx(b.e.key, 'iron') || name(a, b),
    release: (a, b) => rel(a).localeCompare(rel(b)) || name(a, b),
    difficulty: (a, b) => diffOf(a.e)[0] - diffOf(b.e)[0] || name(a, b),
    qp_asc: (a, b) => (a.e.qp || 0) - (b.e.qp || 0) || name(a, b),
    qp_desc: (a, b) => (b.e.qp || 0) - (a.e.qp || 0) || name(a, b),
    missing: (a, b) => a.miss - b.miss || a.tot - b.tot || b.xp - a.xp || name(a, b),
    cxp: (a, b) => b.xp - a.xp || a.miss - b.miss || name(a, b)}[by];
  return cmp ? items.sort(cmp) : items.sort(name);
}
/* the Combat XP button and its menu: all combat skills or one, each with its sprite */
const STATS_ICON = 'https://oldschool.runescape.wiki/images/Stats_icon.png';
function combatLabel(sk){
  if(!sk) return `<img src="${STATS_ICON}" alt="">XP filter`;
  if(sk === 'ALL') return `<img src="${CB_ICON}" alt="">Combat XP`;
  return `<img src="${iconUrl(sk)}" alt="">${SKILL_LABEL(sk)} XP`;
}
/* ---- XP filter picker: the lamp window's stone tablet, one tile per skill with the number of quests
   left that give XP in it; pick one (or all combat skills, or no filter) and Confirm ---- */
let xpfSel = null, xpfBusy = false;
function xpfCount(sk){
  const S = sim.end;
  return Object.values(DB).filter(e => e.type === 'QUEST' && !S.done.has(e.key) && combatXpOf(e, sk).any
    && !(settings.defPure && pureBlocked(e.key, S)) && !(e.noIron && settings.mode === 'iron')).length;
}
function openXpFilter(){
  xpfSel = settings.libCombat || '';
  xpfBusy = false;
  $('#xpfGrid').innerHTML = LAMP_GRID.map(s => {
    const n = xpfCount(s);
    return `<button class="lamp-tile${n ? '' : ' off'}${s === xpfSel ? ' sel' : ''}" data-s="${s}" data-n="${n}"${n ? '' : ' disabled'}
      title="${SKILL_LABEL(s)}: ${n} quest${n === 1 ? '' : 's'}">${skillImg(s, 'lamp-ic')}<span class="lamp-lv">${n}</span></button>`;
  }).join('');
  const nAll = xpfCount('ALL');
  $('#xpfOpts').innerHTML = `<button class="xpf-opt${xpfSel === 'ALL' ? ' sel' : ''}" data-s="ALL" data-n="${nAll}"><img src="${CB_ICON}" alt="">All combat skills</button>`
    + `<button class="xpf-opt${xpfSel === '' ? ' sel' : ''}" data-s="">No filter</button>`;
  xpfPreview();
  const m = $('#xpfModal');
  m.classList.remove('lamp-fade', 'lamp-done');
  openModal('#xpfModal');
}
function xpfPreview(){
  const t = $(`#xpfModal [data-s="${xpfSel}"]`);
  $('#xpfConfirm').disabled = !t;
  const n = t && +t.dataset.n;
  $('#xpfPreview').innerHTML = xpfSel === '' ? '<span class="lamp-hint">Every quest, in the order you picked</span>'
    : xpfSel === 'ALL' ? `<img src="${CB_ICON}" class="sk-xs" alt=""><b>All combat skills</b><span class="xp-amt">${n} quests</span>`
    : `${skillImg(xpfSel, 'sk-xs')}<b>${SKILL_LABEL(xpfSel)}</b><span class="xp-amt">${n} quest${n === 1 ? '' : 's'}</span>`;
}
/* the library numbers quests when the order means something to follow (the guides, fewest missing, most XP) */
const numbered = () => ['optimal', 'optimal_iron', 'missing', 'cxp'].includes(settings.libSort);
const fmtRelease = d => { const [y, m, day] = d.split('-').map(Number); return `${day} ${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][m - 1]} ${y}`; };
function renderLibrary(){
  $$('#libTabs button').forEach(b => b.classList.toggle('active', b.dataset.tab === settings.libTab));
  $('#libSortWrap').style.display = settings.libTab === 'quests' ? 'flex' : 'none';
  /* the two filter-only sorts (fewest missing requirements, most XP) are offered only while the XP filter is on */
  [...$('#libSort').options].forEach(op => { op.hidden = !!op.dataset.combat && !settings.libCombat; });
  if(!settings.libCombat && QUEST_SORTS_COMBAT.includes(settings.libSort)) settings.libSort = settings.libSortPrev || 'optimal_iron';
  $('#libSort').value = settings.libSort;
  $('#libCombat').classList.toggle('active', !!settings.libCombat);
  $('#libCombat').innerHTML = combatLabel(settings.libCombat);
  const q = $('#libSearch').value.trim().toLowerCase(), html = libRows(libItems(), q);
  const kinds = {pureprofiles:'pure', mainprofiles:'main'};
  $('#libList').innerHTML = html || `<div class="lib-empty">${kinds[settings.libTab] && !q ? `No ${kinds[settings.libTab]} profiles yet.` : 'Nothing matches that search.'}</div>`;
  /* the hover card shows everything: no browser tooltips (skill icon names) popping up over it */
  $$('#libList .lib-item:not(.st-card) [title]').forEach(el => el.removeAttribute('title'));
}
/* the rows of library items that match a search; picked: ids shown as included (Total Level Goal's Add Tasks) */
function libRows(items, q, picked){
  const S = sim.end, o = opts();
  let html = '', head = '';
  let idx = 0;
  /* repeating tasks, minigames and other activities already in the list: how many times each is in it */
  const inList = new Map();
  tasks.forEach(t => { const k = parseRaw(t.raw).key; if(k) inList.set(k, (inList.get(k) || 0) + 1); });
  for(const it of items){
    /* a group heading is shown only above items that pass the search */
    if(it.header){ head = `<div class="lib-head">${esc(it.header)}</div>`; continue; }
    let sub = it.sub || '', status = null, left = '';
    if(it.entry){
      const e = it.entry;
      status = entryStatus(e, S);
      const bits = [];
      if(e.type === 'QUEST'){ if(e.qp) bits.push(`${e.qp} QP`);
        if(settings.libSort === 'release'){ const r = QUEST_RELEASE[e.key.split(':')[1]]; if(r) bits.push(fmtRelease(r)); } }
      if(e.ban) bits.push('<span class="lib-ban">High ban risk: do 50 Firemaking yourself first</span>');
      if(e.type === 'ACTIVITY' && e.note) bits.push(esc(e.note));
      if(e.approx) bits.push('approx. reqs');
      sub = `<span class="lib-bits">${bits.join(' | ')}</span>${reqSummary(e)}`;
      if(it.combat){
        const c = combatXpOf(e, settings.libCombat);
        const parts = Object.entries(c.fixed).map(([s, x]) => `<span class="ls cxp">${skillImg(s)}${Math.round(x).toLocaleString()}</span>`);
        if(c.lamp) parts.push(`<span class="ls cxp">${Math.round(c.lamp).toLocaleString()} lamp</span>`);
        if(c.lampText) parts.push(`<span class="ls cxp">${esc(e.lamp)}</span>`);
        sub = `<span class="lib-xp">${parts.join('')}</span>` + sub;
        status = manualMode() ? status : it.miss ? {cls:'locked', text:`${it.miss} missing`, title:status.title || ''} : {cls:'ready', text:'Ready'};
        if(numbered()){ idx++; left = `<span class="lib-idx">${idx}</span>`; }
      } else if(e.type === 'QUEST' && numbered()){ idx++; left = `<span class="lib-idx">${idx}</span>`; }
      left += spriteTag(spriteSrc(e.key), 'lib-skill-icon');
      const n = e.type === 'ACTIVITY' && !picked ? inList.get(e.key) || 0 : 0;
      if(n) status = {cls:'done', text: n > 1 ? `Added &times;${n}` : 'Added', title:`Already in your task list${n > 1 ? ` ${n} times` : ''}; click to add it again`};
    } else if(it.preset){
      const p = it.preset;
      left = spriteTag(p.icon ? spriteUrl(p.icon) : p.all ? QP_ICON : spriteSrc((p.targets || []).slice(-1)[0] || (p.extra || '').split('|')[0].split(':').slice(0, 2).join(':')), 'lib-skill-icon');
      const targets = p.all ? allQuestKeys() : (p.targets || []);
      const pskills = (p.skills || []).concat(p.end || []);
      const done = p.rfdPick ? RFD_SUBS.filter(k => S.done.has(k)).length >= p.rfdPick
        : (targets.length || pskills.length) && targets.every(k => S.done.has(k)) && pskills.every(([s, l]) => lvl(S, s) >= l)
          /* a profile is done once its extra tasks (the chinchompa farm, the coal bag) are in the list too */
          && (!p.profile || !p.extra || p.extra.split('|').every(r => inList.has(parseRaw(r).key)));
      /* a preset with levels shows them, like a quest's requirements */
      if(pskills.length) sub = `<span class="lib-bits">${esc(p.sub || '')}</span>` + pskills.map(([s, l]) => `<span class="ls">${skillImg(s)}${l}</span>`).join('');
      const noPure = settings.defPure && !p.all && targets.length && targets.every(k => pureBlocked(k, S));
      status = done ? {cls:'done', text:'Done'} : noPure ? {cls:'pure', text:'Not for pures', title:'Gives or needs Defence XP'} : {cls:'goal', text:'Goal'};
    } else if(it.skill){
      const s = it.skill, l = lvl(S, s);
      const m = bestMethod(s, l, S, o);
      left = `<img src="${iconUrl(s)}" class="lib-skill-icon" alt="" onerror="this.style.visibility='hidden'">`;
      sub = s === 'HITPOINTS' ? 'Trained through Attack and Strength' : (m ? `${esc(methLabel(m, o))}, about ${Math.round(methRate(m, o) / 1000)}k XP/h` : 'Needs a quest unlock first');
      status = s === 'DEFENCE' && settings.defPure ? {cls:'pure', text:'Not for pures', title:'Defence stays at 1 on a pure'} : {cls:'lvl', text:`Lv ${l}`};
    }
    if(picked && picked.has(it.id)) status = {cls:'done', text:'Included'};
    const hay = (it.name + ' ' + (it.sub || '') + ' ' + (it.entry ? it.entry.key : '') + (it.starter ? ' starter iron custom ban' : '')).toLowerCase();
    if(q && !hay.includes(q)) continue;
    html += head; head = '';
    /* the two starters: a card of their own (name and tag on top, the description full width below) */
    if(it.starter){
      const c = it.starter === 'custom';
      html += `<div class="lib-item st-card ${c ? 'st-custom' : 'st-ban'}" data-id="${esc(it.id)}" title="${c ? 'Planned task by task: quests and training you can move, shuffle and optimize' : 'One fixed task: the bot runs the whole route'}">
        <div class="st-top">${spriteTag(spriteSrc('IRON_STARTER_PART1'), 'lib-skill-icon')}<span class="st-name">Iron Starter <em>Part 1</em></span><span class="status ${c ? 'custom' : 'ban'}">${c ? 'Custom' : 'High Ban Risk'}</span></div>
        <div class="st-desc">${c ? '34 quests and their levels as <b>normal tasks</b>: move, shuffle and optimize them.' : 'One <b>fixed 10h task</b>. Do 50 Firemaking yourself first.'}</div>
      </div>`;
      continue;
    }
    html += `<div class="lib-item${it.feature ? ' feature' : ''}${it.starterCustom ? ' custom' : ''}${picked && picked.has(it.id) ? ' picked' : ''}" data-id="${esc(it.id)}">
      ${left}
      <div class="lib-main"><div class="lib-name">${esc(it.name)}</div><div class="lib-sub">${sub}</div></div>
      ${status ? `<span class="status ${status.cls}">${status.text}</span>` : ''}
    </div>`;
  }
  return html;
}
function allQuestKeys(){ return Object.values(DB).filter(e => e.type === 'QUEST' && (settings.partner || !e.partner) && !(e.noIron && settings.mode === 'iron')).map(e => e.key); }

/* ---------------- Render all ---------------- */
/* no Lamp XP skill picked yet: tasks can't be added, and the Lamp priority button glows green */
function lampReady(){ const c = settings.lampCfg; return !!(c && Array.isArray(c.order) && c.order.length); }
function needLamps(){
  if(lampReady()) return false;
  toast('Set up your Lamp priority first: pick at least one skill for XP lamps', 'warn');
  openLampPrio();
  return true;
}
function lampGlow(){
  const b = $('#lampPrioBtn'); if(!b) return;
  b.classList.toggle('lp-glow', !lampReady());
  b.title = lampReady() ? 'Which skills XP lamps are redeemed on, in order' : 'Set up your Lamp priority: pick at least one skill before adding tasks';
}
function renderAll(){
  lampGlow();
  /* lamps on a skill too low to redeem them come off (the lamp stays in the inventory) */
  const live = stripDeadLamps(tasks, startState(), opts());
  if(live !== tasks) tasks.splice(0, tasks.length, ...live);
  sim = simulate(tasks, startState(), opts());
  renderBoard();
  renderStats();
  renderSkills();
  renderLibrary();
  renderToolbar();
  save();
}
function renderToolbar(){
  /* Undo and Redo: dimmed when there is nothing to step to; the tooltip says how many steps there are */
  const u = undoStack.length, r = redoStack.length;
  $('#undoBtn').classList.toggle('dim', !u);
  $('#redoBtn').classList.toggle('dim', !r);
  $('#undoBtn').title = `Undo (Ctrl+Z): ${u ? `${u} step${u === 1 ? '' : 's'} back` : 'nothing to undo'}`;
  $('#redoBtn').title = `Redo (Ctrl+Y): ${r ? `${r} step${r === 1 ? '' : 's'} forward` : 'nothing to redo'}`;
  $('#autofillToggle').checked = settings.autofill;
  $('#pureBtn').classList.toggle('active', !!settings.defPure);
  $('#pureBtn').setAttribute('aria-pressed', String(!!settings.defPure));
  /* Pure is an account type of its own (a main with no Defence): the other three are only lit without it */
  $$('#modeSeg button[data-mode]').forEach(b => b.classList.toggle('active', !settings.defPure && b.dataset.mode === modeName()));
  $('#capSel').value = String(settings.capMin);
}

/* ---------------- Planning actions ---------------- */
/* Skills of the training tasks just before position `pos` (most recent last), for spacing */
function recentSkills(pos, L = MAIN_LIST){
  const out = [];
  for(let k = Math.max(0, pos - 12); k < pos && k < L.tasks.length; k++){ const p = L.sim.rows[k].p; out.push(p.skill && p.level ? p.skill : null); }
  return out;
}
/* ---- Ironman opener ----
   Ironman and Hardcore plans start with Kharedst's memoirs and Witch's House's Hitpoints (24) before
   anything else (Waterfall Quest after Witch's House when the combat route is on: 30 Attack and
   Strength from quest XP), with no combat training: X Marks the Spot, Client of Kourend (the memoirs; its lamps take Magic to 9), Sheep
   Herder and the Natural History Quiz (1,000 Hunter XP each: 12 Hunter for The Ascent of Arceuus, a
   memoirs page, with no Hunter training or lamps; every other lamp follows the lamp settings), Witch's
   House (6,325 Hitpoints XP: 24 Hitpoints), then The Forsaken Tower (a memoirs page, 20 teleport
   charges). The other pages are woven in later (weaveMemoir).
   With the ironman starter in the list (it does these quests) only Hardcore keeps 9 Magic and Witch's
   House in front of it. Opener tasks are flagged (hc) and always stay at the front of the list. */
const isHardcore = () => settings.mode === 'iron' && !!settings.hardcore;
/* Hardcore Worlds: a main account with one life (no ironman opener), kept apart from settings.hardcore so a saved Main never turns into one. With Hardcore ironman
   it gets the one-life rules: recommended levels trained, no deep Wilderness. */
const isHcw = () => settings.mode === 'main' && !!settings.hcw && !settings.defPure;
/* The rules a list is planned by. A Hardcore Worlds account that gathers its own items (Gather Quest Items, on by
   default there: the user, 2026-12-28) is planned as an ironman, coins, food and training supplies included; with it
   off it buys them, like a Main */
const planMode = () => isHcw() && settings.acquire ? 'iron' : settings.mode;
const gathering = () => planMode() === 'iron' && !!settings.acquire;
/* an HC Worlds planner from before it gathered (hcwAcq not set): on from its first empty list */
function hcwGathers(){
  if(!isHcw() || settings.hcwAcq || tasks.length) return;
  IRON_SETTINGS.forEach(k => settings[k] = true);
  settings.hcwAcq = true;
}
const oneLife = () => isHardcore() || isHcw();
const openerOn = () => settings.mode === 'iron';
const hasStarterTask = () => tasks.some(t => parseRaw(t.raw).kind === 'STARTER');
function emitOpener(P, starter = false, route = false){
  const from = P.out.length, W = 'Opener: ';
  if(!starter){
    P.achieve([{key:'QUEST:X_MARKS_THE_SPOT', why:W + 'needed for Client of Kourend'}]);
    P.achieve([{key:'QUEST:CLIENT_OF_KOUREND', why:W + "Kharedst's memoirs (Kourend teleports); lamps take Magic to 9"}]);
    P.achieve([{key:'QUEST:NATURAL_HISTORY_QUIZ', why:W + '1,000 Hunter XP: Hunter 12 for The Ascent of Arceuus, no Hunter training'}]);
  }
  if(!starter || isHardcore()){
    P.addSkill('MAGIC', 9, W + "9 Magic for Witch's House");
    P.achieve([{key:'QUEST:WITCHS_HOUSE', why:W + "Witch's House (6,325 Hitpoints XP)"}]);
  }
  /* Ironman combat route on: Waterfall Quest (30 Attack and Strength from quest XP) right after Witch's
     House, so the early melee levels are never ground out */
  if(!starter && route) P.achieve([{key:'QUEST:WATERFALL_QUEST', why:W + 'Waterfall Quest: 30 Attack and Strength before any combat training (combat route)'}]);
  if(!starter){
    P.achieve([{key:'QUEST:THE_FORSAKEN_TOWER', why:W + "Kharedst's memoirs page: 20 teleport charges"}]);
  }
  for(let i = from; i < P.out.length; i++) P.out[i].hc = true;
}
/* index of the last opener task (everything up to it is the opener), or -1 */
function openerEnd(list){ for(let i = list.length - 1; i >= 0; i--) if(list[i].hc) return i; return -1; }
/* Goal levels come after questing: quests are the XP boost toward a goal, never the other way round. Each
   goal-level training task (yours, "Goal: ..." or "Your goal: ...") that comes before a quest giving XP (or a
   lamp) in its skill moves to just after the last such quest, so the training only tops up what the quests
   leave. Kept only when nothing becomes unmet (a later task that needs the level keeps it in front); when the
   quests reach the level on their own, the training task goes. */
function goalsAfterQuestXp(list, start, o){
  const isGoal = t => /^(Goal|Your goal)/.test(t.why || '');
  const feeds = (p, sk) => !!(p.entry && /^(QUEST|DIARY|MILESTONE)$/.test(p.kind) && ((p.entry.xp || {})[sk] || p.lampSkill === sk));
  for(let pass = 0; pass < 40; pass++){
    const s = simulate(list, start, o);
    let moved = false;
    for(let i = 0; i < list.length && !moved; i++){
      const p = s.rows[i].p;
      if(!isGoal(list[i]) || !levelTask(p) || !p.skill || s.rows[i].redundant) continue;
      let j = -1;
      for(let k = i + 1; k < list.length; k++) if(!s.rows[k].redundant && feeds(s.rows[k].p, p.skill)) j = k;
      if(j < 0) continue;
      const next = list.slice(0, i).concat(list.slice(i + 1, j + 1), [list[i]], list.slice(j + 1));
      const s2 = simulate(next, start, o);
      if(s2.issues > s.issues) continue;
      /* the quests got there on their own: the training is dropped */
      list = s2.rows[j].redundant && !s.rows[i].redundant ? next.filter((t, k) => k !== j) : next;
      moved = true;
    }
    if(!moved) break;
  }
  return list;
}
/* over: planning options for this one list (a Total Level Goal's Questing and Skilling) */
function spread(list, start, recent, over){
  const opts = () => window.opts(over);
  list = assignLamps(list, start, opts());
  if(settings.spread){
    const h = openerEnd(list);
    if(h >= 0){
      /* the opener stays in front; only the rest is reordered */
      const head = list.slice(0, h + 1);
      const mid = simulate(head, start, opts()).end;
      list = head.concat(spreadTraining(list.slice(h + 1), mid, opts(), []));
    } else list = spreadTraining(list, start, opts(), recent);
  }
  list = goalsAfterQuestXp(list, start, opts());
  list = finishPlan(list, start, opts(), settings.acquire);
  /* ironmen: the memoirs pages go in as the book runs down (weaveMemoir), timed on the finished list
     (gathers and coin tasks included); its gathers and coin tasks are then made again, which moves
     things, so it is checked again */
  for(let g = 0; g < 4 && !(over && over.noQuests); g++){
    const w = weaveMemoir(list, start, opts());
    if(w === list) break;
    list = finishPlan(w, start, opts(), settings.acquire);
  }
  /* no run of one skill (coin Thieving included) past the Max task */
  list = breakRuns(list, start, opts());
  if(gathering()) list = questLevels(list, start, opts());
  /* training that nothing needs any more (birdhouse Hunter XP, logs chopped with their XP) out */
  list = dropRedundant(list, start, opts());
  return gathering() ? checkGathers(list, start, opts()) : list;
}
/* Max task changed: the list follows it at once. Training tasks longer than the new Max task are split
   (splitLong), the other skills are woven between the pieces (Alternate training skills on; the opener
   stays in front), pieces of one skill left back to back are joined again up to the Max task, and the
   ironman gathers are made again. Undo puts the old list back. */
function applyCap(){
  if(!tasks.length) return;
  const start = startState(), o = opts();
  let list = splitLong(tasks, start, o);
  const n = list.splitCount || 0;
  list = list.slice();
  /* finished like a new plan (gathers and coin tasks made again, training made unneeded removed); the
     weave is kept only when it leaves nothing more unmet than the plain split */
  const fin = l => finishPlan(l, start, o, gathering());
  const issues = l => simulate(l, start, o).issues;
  if(n){
  const plain = fin(list);
  list = plain;
  if(settings.spread){
    const h = openerEnd(list), head = list.slice(0, h + 1);
    const woven = fin(head.concat(spreadTraining(list.slice(h + 1), simulate(head, start, o).end, o, [])));
    if(issues(woven) <= issues(plain)) list = woven;
  }
  /* finishing can join or leave a task past the Max task again: split what is left (no new weave) */
  for(let g = 0; g < 3; g++){
    const again = splitLong(list, start, o);
    if(!again.splitCount) break;
    const f = fin(again.slice());
    if(issues(f) > issues(list)) break;
    list = f;
  }
  }
  /* runs of one skill back to back are broken up too (breakRuns) */
  list = breakRuns(list, start, o);
  if(gathering()) list = checkGathers(questLevels(list, start, o), start, o);
  if(list.length === tasks.length && list.every((t, i) => t === tasks[i])){ renderAll(); return; }
  pushUndo();
  tasks = list;
  highlightIdx = -1;
  renderAll();
  toast(`Max Task Time ${fmtTime(settings.capMin)}: ${n ? `${n} long training task${n === 1 ? '' : 's'} split, and ` : ''}other tasks woven between runs of one skill. Undo (Ctrl+Z) puts the old list back.`, '', 5000);
}
/* Add or remove the ironman ACQUIRE tasks on the current list. was: the settings before the switch, for Undo */
function refreshAcquires(on, was){
  const before = tasks.length;
  const next = on ? addAcquires(tasks, startState(), opts()) : addAcquires(tasks, startState(), opts({mode:'main', listMode:planMode()}));
  if(next.length === before) return 0;
  const now = Object.fromEntries(IRON_SETTINGS.map(k => [k, settings[k]]));
  Object.assign(settings, was || {});
  pushUndo();
  Object.assign(settings, now);
  tasks = next;
  renderAll();
  return next.length - before;
}
/* The ironman starter as ordinary tasks: its quests and the levels it ends on, planned like any other
   goal (requirements first, training woven between quests), so every piece can be moved, shuffled and
   optimized. The single IRON_STARTER_PART1 task still works in imported lists. Hitpoints comes from the
   combat training. */
function starterGoals(){
  return {
    targets: STARTER.quests.filter(id => DB['QUEST:' + id]).map(id => ({key:'QUEST:' + id, why:'Ironman starter quest'})),
    skills: Object.entries(STARTER.levels).filter(([s]) => s !== 'HITPOINTS').map(([s, l]) => ({skill:s, level:l, why:`Ironman starter: ${l} ${SKILL_LABEL(s)}`}))
  };
}
/* Repeating tasks set up along with a big goal start as soon as the account can do them, not after it:
   a run the plan already started isn't set up twice, and each one moves up to the first task where its
   quests, levels and (ironmen) its supplies are in place. Moving a run earlier only adds background XP
   sooner, so nothing later loses a requirement. */
function startRepeatsEarly(list, acts, start){
  const keys = new Set(acts.filter(a => a.early).map(a => a.key)), seen = new Set(), o = opts();
  list = list.filter(t => { const k = parseRaw(t.raw).key; if(!keys.has(k)) return true; if(seen.has(k)) return false; seen.add(k); return true; });
  /* every repeating task, and a profile's own early ones (the Master Farmer Thief's farm runs) */
  const ownWhy = new Set(acts.filter(a => a.early).map(a => a.why)), moves = t => t.why === REP_WHY || (keys.has(parseRaw(t.raw).key) && ownWhy.has(t.why));
  const move = list.filter(moves), rest = list.filter(t => !moves(t));
  const {states, end} = simulate(rest, start, o);
  states.push(end);
  const ok = (e, S) => !missingReqs(e, S, o).length && !(o.mode === 'iron' && (e.ipre || []).some(k => !S.done.has(k)));
  move.map((t, n) => { const e = DB[parseRaw(t.raw).key], i = states.findIndex(S => ok(e, S)); return [i < 0 ? rest.length : i, n, t]; })
    .sort((a, b) => b[0] - a[0] || b[1] - a[1]).forEach(([i, , t]) => rest.splice(i, 0, t));
  return rest;
}
/* targets: [{key, raw?, why}] for quests/diaries/milestones;
   skills: [{skill, level, why}]; acts: [{key, raw, why}] for activities.
   together: the skills are trained side by side by one job runner (not one skill after another), after
   the quests whose XP saves the most training toward all of them, with the acts set up first (Base levels,
   Max cape) */
function planBuild({start, targets = [], skills = [], acts = [], together = false, useOpener = false, actsFirst = false, allowWild = false}){
  return rng => withCombatRoute(route => {
    const o = opts({rng, allowWild}), P = createPlanner(start, o);
    if(useOpener) emitOpener(P, false, route);
    if(route) P.combatRoute();
    if(targets.length) P.achieve(targets);
    if(together){
      acts.forEach(a => { P.S.done.delete(a.key); P.addActivity(a.key, a.raw, a.why); });
      const goalMap = {};
      skills.forEach(s => goalMap[s.skill] = s.level);
      if(settings.questXp) P.achieve(pickXpQuests(P, goalMap, o));
      P.trainMany(skills.map(s => s.skill === 'HITPOINTS' ? {special:'hp', target:s.level, why:s.why}
        : {skill:s.skill, target:s.level, why:s.why, bgOk:true}));
      return P;
    }
    const addActs = () => acts.forEach(a => { P.S.done.delete(a.key); P.addActivity(a.key, a.raw, a.why); });
    if(actsFirst) addActs();
    /* a skill with a forced method (a profile's Guardians of the Rift) trains with it alone */
    skills.forEach(s => s.forced ? P.trainMany([{skill:s.skill, target:s.level, why:s.why, forced:s.forced}]) : P.addSkill(s.skill, s.level, s.why));
    if(!actsFirst) addActs();
    return P;
  }, opts());
}
/* Duplicates (dupSig): a list keeps the earliest of each (adding never puts a second copy in; an import drops
   the later copies) */
const taskSig = dupSig;
function dedupeList(list){
  const seen = new Set();
  return list.filter(t => { const k = taskSig(t.raw); if(k === null) return true; if(seen.has(k)) return false; seen.add(k); return true; });
}
/* Planning can take a few seconds (every candidate plan is simulated, then spread and gathered): an
   animated OSRS scene over the task plan says what is going on: skill icons circling a quest icon, XP
   drops floating up, an inventory filling with quest items and the old red "Loading - please wait." bar.
   It is built once at startup so its wiki sprites are loaded before any plan runs; it is painted before
   the planner starts (shown at once: a delayed fade-in would not run while the planner holds the page),
   and every animation is transform or opacity only, which keep running on the compositor meanwhile. */
const PL_SKILLS = ['ATTACK', 'STRENGTH', 'MAGIC', 'RANGED', 'PRAYER', 'WOODCUTTING', 'FISHING', 'CRAFTING', 'AGILITY', 'THIEVING'];
const PL_ITEMS = ['Spade', 'Feather', 'Rope', 'Logs', 'Bronze_pickaxe', 'Steel_axe', 'Bucket_of_water', 'Coins_10000'];
const PL_DROPS = [['WOODCUTTING', '+25'], ['ATTACK', '+3,000'], ['PRAYER', '+1,406'], ['FISHING', '+1,154'], ['MAGIC', '+325']];
function planningOverlay(){
  const host = $('#board').closest('.panel');
  let ov = host.querySelector('.planning');
  if(ov) return ov;
  ov = document.createElement('div');
  ov.className = 'planning';
  ov.setAttribute('role', 'status');
  const n = PL_SKILLS.length;
  const orbit = PL_SKILLS.map((sk, i) => `<span class="pl-orb" style="--a:${(360 / n * i).toFixed(1)}deg"><img src="${iconUrl(sk)}" alt=""></span>`).join('');
  const inv = PL_ITEMS.map((it, i) => `<span class="pl-slot"><img src="${spriteUrl(it)}" alt="" style="--d:${(i * 0.32).toFixed(2)}s"></span>`).join('');
  const drops = PL_DROPS.map(([sk, xp], i) => `<span class="pl-drop" style="--d:${(i * 0.7).toFixed(1)}s"><img src="${iconUrl(sk)}" alt="">${xp}</span>`).join('');
  ov.innerHTML = `<div class="pl-frame">
    <div class="pl-head"><span class="pl-title"></span></div>
    <div class="pl-scene">
      <div class="pl-ring"><div class="pl-spin">${orbit}</div><img class="pl-qp" src="${QP_ICON}" alt=""></div>
      <div class="pl-drops">${drops}</div>
    </div>
    <div class="pl-inv">${inv}</div>
    <div class="pl-load"><b></b><span>Loading - please wait.</span></div>
    <div class="pl-sub">Checking requirements, quests, training methods and gathers. Long plans can take a few seconds.</div>
  </div>`;
  host.appendChild(ov);
  return ov;
}
function withPlanning(title, fn){
  const ov = planningOverlay();
  ov.querySelector('.pl-title').textContent = title;
  ov.classList.add('on');
  /* after the overlay is painted (two frames), or after 150 ms: a hidden tab paints no frames */
  let ran = false;
  const go = () => { if(ran) return; ran = true;
    try { fn(); } finally { ov.classList.remove('on'); if(typeof renderBaseGoals === 'function') renderBaseGoals(); } };
  requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(go, 0)));
  setTimeout(go, 150);
}
/* over: settings used for this one plan only, put back after it (the Master Farmer Thief's own Quest + Skill
   or Skill Only, which leaves the Planner Settings as they are) */
function withSettings(over, fn){
  if(!over) return fn();
  const was = {};
  Object.keys(over).forEach(k => { was[k] = settings[k]; settings[k] = over[k]; });
  try { return fn(); } finally { Object.assign(settings, was); }
}
/* a window that takes what the library adds instead of the list (Add Tasks in Total Level Goal), or null */
let pickTo = null;
function planAndInsert(args){ if(pickTo){ pickTo(args); return; } if(needLamps()) return; withPlanning(`Planning ${args.label || 'your tasks'}`, () => withSettings(args.over, () => planAndInsertNow(args))); }
/* onLibClick's own planAndInsert adds its allowWild through this (the name is taken there) */
const planAndInsertQueued = args => planAndInsert(args);
/* One-life accounts (hardcore ironmen, Hardcore Worlds): a deep-Wilderness quest (Mage Arena I and II, and
   the Mage Arena I that Mage Arena II needs) is never planned on its own, but the user can still add it: a
   warning card with Add task and Nevermind. Returns true when the card is shown (the caller waits for it). */
function deepWildIn(keys){
  if(!oneLife()) return [];
  const out = [], seen = new Set();
  const walk = k => { const e = DB[k]; if(!e || seen.has(k) || sim.end.done.has(k)) return; seen.add(k); (e.pre || []).forEach(walk); if(e.wild === 'deep') out.push(k); };
  keys.forEach(walk);
  return out;
}
let dangerCb = null;
function dangerCard(keys, label, onAdd){
  const deep = deepWildIn(keys);
  if(!deep.length) return false;
  const who = isHcw() ? 'a Hardcore Worlds account' : 'a hardcore ironman';
  $('#dangerTitle').textContent = `${label}: dangerous on ${who}`;
  $('#dangerText').innerHTML = deep.map(k => `<div><b>${esc(DB[k].name)}</b>: ${esc(DB[k].note || 'deep Wilderness')}</div>`).join('')
    + `<div>A death there costs ${who} its one life. The planner never adds ${deep.length === 1 ? 'this quest' : 'these quests'} on its own.</div>`;
  dangerCb = () => { closeModal('#dangerModal'); dangerCb = null; onAdd(); };
  openModal('#dangerModal');
  return true;
}
/* The goal you clicked is the last task of what it added (the user, 2026-12-28: the Anti-dragon shield loaded its
   quests, but the list didn't end on it). The planner puts it last, but later steps can leave tasks after it: the
   rogue outfit moves up to where its levels are met, the ironman combat route's quests stay behind it, and the
   shuffle moves it a few places. The latest goal in list[from..to) moves to the end of that range with its own
   gathers; it stays put only if that leaves a task unmet or clearly slows the list. A goal that is part of the
   ironman opener keeps its place there. */
function goalToEnd(list, isGoal, from, to){
  let g = -1;
  for(let i = from; i < to; i++) if(isGoal(parseRaw(list[i].raw)) && !list[i].hc) g = i;
  if(g < 0 || g === to - 1) return list;
  let b = g;
  const own = `${ACQUIRE_WHY}${titleText(parseRaw(list[g].raw))}`;
  while(b > from && /^ACQUIRE:/i.test(list[b - 1].raw.trim()) && (list[b - 1].why || '').startsWith(own)) b--;
  const next = list.slice(0, b).concat(list.slice(g + 1, to), list.slice(b, g + 1), list.slice(to));
  const S0 = startState(), o = opts(), was = simulate(list, S0, o), now = simulate(next, S0, o);
  const red = s => s.rows.filter(r => r.redundant).length;
  return now.issues > was.issues || red(now) > red(was) || now.total > was.total * 1.05 + 10 ? list : next;
}
function planAndInsertNow({targets = [], skills = [], acts = [], label, at = null, together = false, actsFirst = false, actsLast = false, allowWild = false, lastSkills = [], retarget = null}){
  const atEnd = at === null || at >= tasks.length;
  let pos = atEnd ? tasks.length : at;
  const start = atEnd ? sim.end : sim.states[pos];
  let newTasks, mins = 0;
  if(!settings.autofill){
    newTasks = targets.map(t => ({raw:t.raw || DB[t.key].raw, why:''}));
    /* Hitpoints has no backend task: it is trained through combat with Autofill on */
    const sk = skills.filter(s => s.skill !== 'HITPOINTS').map(s => ({raw:`SKILL:${RAW_SKILL(s.skill)}:${s.level}`, why:''})), ac = acts.map(a => ({raw:a.raw, why:''}));
    newTasks = newTasks.concat(actsFirst ? ac.concat(sk) : sk.concat(ac));
  } else {
    const useOpener = atEnd && !tasks.length && openerOn();
    const build = planBuild({start, targets, skills, acts, together, useOpener, actsFirst, allowWild});
    const P = bestPlan(build, VARIETY, history());
    newTasks = spread(P.out, start, recentSkills(pos));
    if(acts.some(a => a.early)) newTasks = startRepeatsEarly(newTasks, acts, start);
    if(settings.defPure && P.skipped && P.skipped.size){ const names = [...P.skipped.keys()].map(k => DB[k].name); setTimeout(() => toast(`Pure: skipped ${names.length} quest${names.length === 1 ? '' : 's'} that give or need Defence XP: ${names.slice(0, 4).join(', ')}${names.length > 4 ? ' and more' : ''}`, 'warn'), 50); }
    mins = P.minutes;
    if(newTasks.length > 3) pushHistory(newTasks.map(t => t.raw));
  }
  /* retarget: a task key's raw in this plan: the Master Farmer Thief's farm runs stop at its Farming goal,
     also when the planner added them itself (Farm Runs, at 99) */
  if(retarget) newTasks = newTasks.map(t => { const r = retarget[parseRaw(t.raw).key]; return r ? Object.assign({}, t, {raw:r}) : t; });
  /* Pure: nothing that trains Defence, gives or needs Defence XP, or fights on Defence goes in */
  let pureOut = 0;
  if(settings.defPure){ const n = newTasks.length; newTasks = newTasks.filter(t => !pureReason(t.raw, start)); pureOut = n - newTasks.length; }
  if(!newTasks.length){ toast(pureOut ? `${label}: not for pures (gives or needs Defence XP)` : `${label}: already complete at that point in the plan`, pureOut ? 'warn' : ''); return; }
  /* no second copies: a new task already in the list earlier is left out (one inserted above an existing
     copy replaces it, the earliest copy is kept) */
  const merged = tasks.slice(), below = new Set(tasks.slice(pos));   /* below: what an insert in the middle goes above */
  merged.splice(pos, 0, ...newTasks);
  const kept = dedupeList(merged), keptSet = new Set(kept);
  const dupOut = newTasks.filter(t => !keptSet.has(t)).length;
  newTasks = newTasks.filter(t => keptSet.has(t));
  if(!newTasks.length){ toast(`${label}: already in the list`); return; }
  pushUndo();
  tasks = kept;
  /* ironman gathers and coin tasks made again over the whole list: a plan put in the middle of a list
     otherwise kept its own gathers (a second Feather gather, runes gathered after the quest that used them)
     and its own coin quests (Ernest the Chicken twice) */
  /* ...unless that leaves something unmet: a gather's own XP can be what meets a requirement (an ironman's
     molten glass gather, made at the furnace, took Crafting to The Golem's 20 and its Crafting 20 training was
     dropped as no longer needed; made again, the glass went after The Golem). The missing level is planned
     again just above the task (repairLevels); if that can't be done, the list keeps the gathers it had. */
  if(settings.autofill && gathering()){
    const S0 = startState(), o = opts();
    const rebuilt = repairLevels(dropRedundant(addAcquires(tasks, S0, o), S0, o), S0, o, simulate(tasks, S0, o).issues);
    if(rebuilt) tasks = rebuilt;
  }
  { const ns = new Set(newTasks); pos = Math.max(0, tasks.findIndex(t => ns.has(t))); }
  /* every generated list is also shuffled a little (safe moves only), so the same build never comes out
     the same twice */
  if(settings.autofill && newTasks.length > 5) tasks = reorderRandomly(tasks, {from:pos, to:pos + newTasks.length, frac:0.3, ms:1500}).list;
  /* a profile's closing levels (Zulrah's 45 Prayer) go after the rest of what was added: as much of that
     training as can move without leaving something unmet (a quest that needs some Prayer keeps the levels
     it needs ahead of it), so the list ends on it */
  if(lastSkills.length){
    const end = pos + newTasks.length, part = tasks.slice(pos, end);
    const mine = part.filter(t => { const q = parseRaw(t.raw); return q.kind === 'SKILL' && lastSkills.includes(q.skill); });
    const unmet = list => simulate(list, startState(), opts()).rows.filter(r => r.issues.length).length, base = unmet(tasks);
    for(let k = 0; k < mine.length; k++){
      const tail = new Set(mine.slice(k));
      const moved = tasks.slice(0, pos).concat(part.filter(t => !tail.has(t)), mine.slice(k), tasks.slice(end));
      if(unmet(moved) <= base){ tasks = moved; break; }
    }
  }
  /* a profile's closing tasks (the chinchompa farm, which runs on and on) stay at the end of what was added */
  if(actsLast){
    const keys = new Set(acts.filter(a => !a.early).map(a => a.key)), end = pos + newTasks.length, part = tasks.slice(pos, end);
    const last = t => keys.has(parseRaw(t.raw).key);
    tasks = tasks.slice(0, pos).concat(part.filter(t => !last(t)), part.filter(last), tasks.slice(end));
  }
  /* a forced method's training waits for the other levels it needs (gold bars at the Blast Furnace after
     50 Mining): a plain SKILL task carries no requirement the shuffle could see */
  skills.filter(s => s.forced && METHOD_BY_ID[s.forced]).forEach(s => {
    const fm = METHOD_BY_ID[s.forced], need = Object.keys(fm.req).filter(k => k !== s.skill);
    if(!need.length) return;
    const end = pos + newTasks.length, part = tasks.slice(pos, end), sk = t => parseRaw(t.raw).skill;
    let j = -1;
    part.forEach((t, i) => { if(need.includes(sk(t))) j = i; });
    const moved = part.filter((t, i) => i < j && sk(t) === s.skill && parseRaw(t.raw).level > fm.from);
    if(!moved.length) return;
    const rest = part.filter(t => !moved.includes(t));
    rest.splice(rest.indexOf(part[j]) + 1, 0, ...moved);
    tasks = tasks.slice(0, pos).concat(rest, tasks.slice(end));
  });
  /* the goal itself goes last (goalToEnd); profiles and Base levels close on their own levels and tasks above */
  if(settings.autofill && !together && !actsFirst && !actsLast && !lastSkills.length){
    const keys = new Set(targets.map(t => t.key).concat(acts.filter(a => !a.early).map(a => a.key))), lv = new Map(skills.map(s => [s.skill, s.level]));
    const stop = below.size ? tasks.findIndex((t, i) => i > pos && below.has(t)) : -1;
    if(!below.size || stop > 0) tasks = goalToEnd(tasks, p => p.key ? keys.has(p.key) : !!p.skill && lv.get(p.skill) === p.level, pos, stop > 0 ? stop : tasks.length);
  }
  if(settings.autofill && gathering()) tasks = checkGathers(questLevels(tasks, startState(), opts(), pos), startState(), opts());
  highlightIdx = pos;
  renderAll();
  const earlier = settings.autofill ? sim.rows.slice(0, pos).filter(r => r.issues.length).length : 0;
  toast((settings.autofill
    ? `${label}: added ${newTasks.length} task${newTasks.length === 1 ? '' : 's'}`
 : `${label}: added`) + (dupOut ? `; ${dupOut} already in the list` : '') + (pureOut ? `; ${pureOut} Defence task${pureOut === 1 ? '' : 's'} left out (Pure)` : '') + (earlier ? `. ${earlier} earlier task${earlier === 1 ? ' is' : 's are'} still blocked: use Fix here on ${earlier === 1 ? 'it' : 'them'} or Optimize` : ''),
    earlier ? 'warn' : '');
}

/* ---------------- Base levels and Max cape ----------------
   Under the Stats: every skill to 50, 60 or 70, or 99 (Max cape), from the end of the list. The skills train
   side by side (planBuild's together), after the quests whose XP saves the most training toward all of
   them; ironman Farming is left to the farm runs while everything else trains, and Herblore goes last so
   the runs bank herbs first. The repeating tasks (birdhouses, Kingdom, Hespori, Tears of Guthix...) are
   started first only when that makes the whole plan faster: their unlocks cost time that only a long plan
   earns back. Pures leave Defence at 1 (no Max cape). */
const BASE_GOALS = [{n:50, name:'Base 50s', icon:'Stats_icon'}, {n:60, name:'Base 60s', icon:'Stats_icon'},
  {n:70, name:'Base 70s', icon:'Stats_icon'}, {n:99, name:'Max cape', icon:'Max_cape', max:true}];
const baseSkillList = () => SKILLS.filter(s => !(settings.defPure && s === 'DEFENCE'));
function renderBaseGoals(){
  const end = sim.end, list = baseSkillList();
  $('#baseGoals').innerHTML = BASE_GOALS.map((g, i) => {
    const have = list.filter(s => lvl(end, s) >= g.n).length, done = have === list.length;
    const nope = g.max && settings.defPure;
    const sub = nope ? 'Not for pures' : done ? 'Done' : `${have}/${list.length} skills`;
    const tip = nope ? 'A Max cape needs 99 Defence' : g.max ? 'Everything: every skill to 99, every quest, diary and milestone, and every repeating task, from the end of the list.'
      : `Every skill to ${g.n}${settings.defPure ? ' (Defence stays 1)' : ''}, from the end of the list. `
      + 'The skills train side by side, with the quests that save the most training first; repeating tasks start early when that is faster.';
    return `<button type="button" class="bg-btn${g.max ? ' max' : ''}${done ? ' done' : ''}${nope ? ' nope' : ''}" data-base="${i}" title="${esc(tip)}">
      <img src="${spriteUrl(g.icon)}" alt="" onerror="this.style.visibility='hidden'"><span><b>${g.name}</b><small>${sub}</small></span></button>`;
  }).join('') + (typeof tlButton === 'function' ? tlButton() : '');   /* Total Level Goal (totalgoal.js, loaded after this file) */
}
/* Max cape: everything the account can do, not just the 99s: every quest, diary and milestone not done yet
   (no partner quests with "partner" off, no imp-bead quests on ironmen, no deep Wilderness on hardcore),
   and every repeating task */
function maxCapeTargets(start){
  const ok = e => !start.done.has(e.key) && (settings.partner || !e.partner) && !(e.noIron && settings.mode === 'iron')
    && !(oneLife() && e.wild === 'deep');
  const pick = type => Object.values(DB).filter(e => e.type === type && ok(e)).map(e => e.key);
  return {quests:pick('QUEST'), diaries:pick('DIARY'), miles:pick('MILESTONE')};
}
/* Goldfarm stealth levels for a profile (GOLD_STEALTH): from the account's levels at the end of the list
   and the profile's own goals, every skill to the floor, then the cheapest level ups (XP an hour of the
   method the plan would use) until the total level is reached. Hitpoints comes from the combat training
   (a third of its XP); a pure's Defence stays at 1. Returns extra skill goals [{skill, level}] */
function stealthSkills(p, start, want = GOLD_STEALTH.total){
  const o = opts(), lv = {}, goal = {};
  SKILLS.forEach(s => lv[s] = lvl(start, s));
  (p.skills || []).concat(p.end || []).forEach(([s, l]) => { goal[s] = l; lv[s] = Math.max(lv[s], l); });
  const hp = () => {
    let xp = start.xp.HITPOINTS;
    COMBAT_TRAIN.forEach(s => { if(s !== 'HITPOINTS' && lv[s] > lvl(start, s)) xp += Math.max(0, xpFor(lv[s]) - start.xp[s]) / 3; });
    return Math.max(lvl(start, 'HITPOINTS'), goal.HITPOINTS || 0, lvlOf(xp));
  };
  const can = s => s !== 'HITPOINTS' && !(settings.defPure && s === 'DEFENCE');
  SKILLS.filter(can).forEach(s => { lv[s] = Math.max(lv[s], GOLD_STEALTH.floor); });
  const total = () => SKILLS.reduce((n, s) => n + (s === 'HITPOINTS' ? hp() : lv[s]), 0);
  const cost = s => {
    if(lv[s] >= 99) return Infinity;
    const m = bestMethod(s, lv[s], start, o), r = m && methRate(m, o);
    return r ? (xpFor(lv[s] + 1) - xpFor(lv[s])) / r : Infinity;
  };
  for(let guard = 0; total() < want && guard < 600; guard++){
    let best = null, bc = Infinity;
    SKILLS.filter(can).forEach(s => { const c = cost(s); if(c < bc){ bc = c; best = s; } });
    if(!best) break;
    lv[best]++;
  }
  return SKILLS.filter(can).filter(s => lv[s] > lvl(start, s) && lv[s] > (goal[s] || 0)).map(s => ({skill:s, level:lv[s]}));
}
function planBase(g){
  if(needLamps()) return;
  if(g.max && settings.defPure){ toast('A Max cape needs 99 Defence: not for pures', 'warn'); return; }
  const start = sim.end, need = baseSkillList().filter(s => lvl(start, s) < g.n);
  const mx = g.max ? maxCapeTargets(start) : null;
  const all = mx ? mx.quests.concat(mx.diaries, mx.miles) : [];
  const reps = g.max ? repeatingActs() : [];
  if(!need.length && !all.length && !reps.length){ toast(`${g.name}: every skill is already ${g.n} at the end of the list${g.max ? ', with every quest, diary, milestone and repeating task' : ''}`); return; }
  const why = `Goal: ${g.name}${g.max ? ' (every skill to 99)' : ''}`;
  const skills = need.map(s => ({skill:s, level:g.n, why}));
  if(g.max){
    const targets = all.map(k => ({key:k, why:`Goal: ${g.name} (everything: ${DB[k].type === 'QUEST' ? 'every quest' : DB[k].type === 'DIARY' ? 'every diary' : 'every milestone'})`}));
    const label = `${g.name} (${mx.quests.length} quests, ${mx.diaries.length} diaries, ${mx.miles.length} milestones, ${reps.length} repeating)`;
    planAndInsert({targets, skills, acts:reps, label, together:settings.autofill});
    return;
  }
  if(!settings.autofill){ planAndInsert({skills, label:g.name}); return; }
  /* repeating tasks first, or not: one plan each way (same seed), the one that reaches every level
     with nothing unmet in less time wins */
  const acts = repeatingActs();
  let use = [];
  if(acts.length){
    const score = a => {
      const P = planBuild({start, skills, acts:a, together:true})(mulberry32(1));
      const S = simulate(P.out.map(t => ({raw:t.raw, why:t.why})), start, opts());
      const ok = need.every(s => lvl(S.end, s) >= g.n) && !S.rows.some(r => r.issues.length);
      return ok ? S.total : Infinity;
    };
    if(score(acts) < score([])) use = acts;
  }
  planAndInsert({skills, acts:use, label:g.name, together:true});
}

/* "All supported quests" also sets up every repeating task (farm runs, birdhouses, Hespori, Tears of Guthix,
   the Kingdom) that isn't already in the list, with its default setting. Compost runs first: herb and tree
   runs use the super compost */
const REP_WHY = 'Goal: every repeating task';
function repeatingActs(){
  const inList = new Set(tasks.map(t => parseRaw(t.raw).key));
  return Object.values(DB).filter(e => e.type === 'ACTIVITY' && e.group === 'Repeating' && !inList.has(e.key))
    .sort((a, b) => (b.key === 'REPEATING:COMPOST_RUNS') - (a.key === 'REPEATING:COMPOST_RUNS'))
    .map(e => ({key:e.key, raw:e.defaultParam ? `${e.key}:${e.defaultParam}` : e.key, why:REP_WHY, early:true}))
    .filter(a => !(settings.defPure && pureReason(a.raw, sim.end)));
}
/* RFD glove tiers: the chest's gloves unlock by how many subquests are done (Another Cook's Quest is the
   first). rfdSubquests(n) picks the quickest freeing subquests that bring the count to n at the end of the
   list: every combination is planned from there and the fewest minutes wins. Pures skip any that give or
   need Defence XP. */
const RFD_SUBS = ['RFD_COOK', 'RFD_DWARF', 'RFD_GOBLINS', 'RFD_PIRATE', 'RFD_EVIL_DAVE', 'RFD_OGRE', 'RFD_GUIDE', 'RFD_MONKEY', 'RFD_AMIK_VARZE'].map(k => 'QUEST:' + k);
function rfdSubquests(n){
  const S = sim.end, have = RFD_SUBS.filter(k => S.done.has(k)).length;
  const cook = S.done.has(RFD_SUBS[0]) ? [] : [RFD_SUBS[0]];
  const need = n - have - cook.length;
  if(need + cook.length <= 0) return {done:true};
  const pool = RFD_SUBS.slice(1).filter(k => !S.done.has(k) && !(settings.defPure && pureBlocked(k, S)));
  if(pool.length < need) return {short:true};
  const combos = [], pick = (i, cur) => { if(cur.length === need){ combos.push(cur.slice()); return; }
    for(let j = i; j < pool.length; j++){ cur.push(pool[j]); pick(j + 1, cur); cur.pop(); } };
  pick(0, []);
  const cost = c => { const P = createPlanner(S, opts({rng:() => 0.5})); P.achieve(cook.concat(c).map(k => ({key:k, why:''}))); return P.minutes; };
  const best = combos.map(c => [cost(c), c]).sort((a, b) => a[0] - b[0])[0][1];
  const mode = planMode() === 'main' ? 'main' : 'iron';
  return {keys:cook.concat(best.sort((a, b) => guideIdx(a, mode) - guideIdx(b, mode)))};
}
/* ---------------- Master Farmer Thief options ----------------
   Clicking the profile opens an OSRS window with its own options (remembered in settings.mfCfg, apart from
   the Planner Settings): shadow veil (A Kingdom Divided), the rogue outfit, Quest + Skill or Skill Only (Quest
   XP Before Training for this profile alone), the Thieving goal, and Farming training with its method and
   goal. mfProfile turns the choices into the profile the library click plans */
function mfProfile(base, c){
  const targets = [], skills = [['THIEVING', c.thieving]], early = [], retarget = {};
  if(c.rogue) targets.push('MILESTONE:ROGUES_OUTFIT');
  if(c.veil) targets.push('QUEST:A_KINGDOM_DIVIDED');
  if(c.farm){
    const m = MF_FARM_METHODS.find(x => x.id === c.farmMethod) || MF_FARM_METHODS[0];
    if(m.acts){
      m.acts.forEach(k => early.push(`${k}:${c.farming}`));
      /* only the method's runs stop at the goal: a run the planner adds for its own use stays (ironman Herblore
         for A Kingdom Divided needs the herb runs' herbs) */
      m.acts.forEach(k => retarget[k] = `${k}:${c.farming}`);
    }
    else skills.push(['FARMING', c.farming]);
  }
  const bits = [`${c.thieving} Thieving`, c.rogue && 'rogue outfit', c.veil && 'shadow veil', c.farm && `${c.farming} Farming`, c.quests ? 'Quest + Skill' : 'Skill Only'].filter(Boolean);
  return Object.assign({}, base, {name:`${base.name} (${bits.join(', ')})`, targets, skills, early, retarget:c.farm ? retarget : null});
}
let mfCb = null, mfOnGo = null;
function mfOptions(onGo){
  mfOnGo = onGo;
  const c = Object.assign({}, MF_OPTS, settings.mfCfg || {});
  /* the reward cards' look (.rw-card): grp makes a group where one card is on (Training Style, the Farming
     method); fixed is always on (the Thieving goal); a level box sits inside its card */
  const card = ({id, name, d, sprites, on, grp, fixed, box, cls = ''}) => `<div role="button" tabindex="0" class="rw-card${on ? ' on' : ''}${fixed ? ' rw-fixed' : ''} ${cls}" data-id="${id}"${grp ? ` data-grp="${grp}"` : ''}>
    ${fixed ? '' : '<span class="rw-sw"></span>'}<span class="rw-ic${sprites.length > 2 ? ' rw-many' : ''}">${sprites.map(n => `<img src="${spriteUrl(n)}" alt="" onerror="this.style.visibility='hidden'">`).join('')}</span>
    <b>${esc(name)}</b>${d ? `<span class="rw-d">${esc(d)}</span>` : ''}${box ? `<input type="number" class="rw-lvlbox" id="${box[0]}" min="${box[2]}" max="99" value="${box[1]}">` : ''}</div>`;
  const head = (t, half) => `<div class="rw-head${half ? ' rw-half' : ''}">${t}</div>`;
  /* Features and Training Style share a row, two cards each */
  $('#mfBody').innerHTML = head('Features', 1) + head('Training Style <span>this profile only</span>', 1)
    + card({id:'veil', name:'Shadow Veil', d:'A Kingdom Divided: no stuns on a failed pickpocket', sprites:['Shadow_Veil'], on:c.veil})
    + card({id:'rogue', name:"Rogues' Outfit", d:'Double seeds (50 Agility, 50 Thieving)', sprites:['Rogue_mask', 'Rogue_top', 'Rogue_trousers', 'Rogue_boots'], on:c.rogue})
    + card({id:'q1', name:'Quest + Skill', d:'Quests that give the XP first', sprites:['Quest_point_icon', 'Stats_icon'], on:c.quests, grp:'quests'})
    + card({id:'q0', name:'Skill Only', d:'Training, no quests for XP', sprites:['Stats_icon'], on:!c.quests, grp:'quests'})
    + head('Goals')
    + card({id:'thieving', name:'Thieving Goal', d:'99 for the cape: no failed pickpockets. 38 is the least', sprites:['Thieving_cape(t)'], on:true, fixed:true, box:['mf_thieving', c.thieving, 38], cls:'rw-2'})
    + card({id:'farm', name:'Farming Training', d:'More rare herb seeds: 85 is about 53k gp/h more than 71', sprites:['Farming_cape(t)'], on:c.farm, box:['mf_farming', c.farming, 2], cls:'rw-2'})
    + head('Farming Method')
    + MF_FARM_METHODS.map(m => card({id:'m_' + m.id, name:m.label, d:m.desc, sprites:m.sprites || [], on:m.id === c.farmMethod, grp:'method', cls:'rw-meth'})).join('');
  const get = id => $(`#mfBody .rw-card[data-id="${id}"]`);
  const farmOn = () => $$('#mfBody .rw-meth').forEach(x => x.classList.toggle('rw-off', !get('farm').classList.contains('on')));
  $('#mfBody').onclick = ev => {
    if(ev.target.closest('.rw-lvlbox')) return;
    const b = ev.target.closest('.rw-card'); if(!b || b.classList.contains('rw-fixed')) return;
    if(b.dataset.grp) $$(`#mfBody .rw-card[data-grp="${b.dataset.grp}"]`).forEach(x => x.classList.toggle('on', x === b));
    else b.classList.toggle('on');
    farmOn();
  };
  $('#mfBody').onkeydown = ev => { if((ev.key === 'Enter' || ev.key === ' ') && ev.target.classList.contains('rw-card')){ ev.preventDefault(); ev.target.click(); } };
  /* typing a Farming goal turns Farming on */
  $('#mf_farming').oninput = () => { get('farm').classList.add('on'); farmOn(); };
  farmOn();
  mfCb = () => {
    const num = (sel, min) => Math.max(min, Math.min(99, parseInt($(sel).value, 10) || min));
    const on = id => get(id).classList.contains('on');
    const meth = $('#mfBody .rw-meth.on');
    const cfg = {veil:on('veil'), rogue:on('rogue'), quests:on('q1'), thieving:num('#mf_thieving', 38), farm:on('farm'),
      farmMethod:meth ? meth.dataset.id.slice(2) : MF_OPTS.farmMethod, farming:num('#mf_farming', 2)};
    settings.mfCfg = cfg; save();
    closeModal('#mfModal');
    onGo(cfg);
  };
  openModal('#mfModal');
}
function onLibClick(id, wildOk = false, mfCfg = null){
  if(needLamps()) return;
  /* the Master Farmer Thief's options (mfCfg): its Quest + Skill or Skill Only choice is used for this plan
     only, the trial plans below included */
  /* (Farming off adds no Farming goal; the Planner Settings' Farm Runs still apply: ironman Herblore, A Kingdom
     Divided's 50, comes from the herb runs) */
  const over = mfCfg ? {questXp:mfCfg.quests} : null;
  const planAndInsert = a => planAndInsertQueued(Object.assign({allowWild:wildOk, over}, a));
  if(over) return withSettings(over, () => onLibClickNow(id, wildOk, mfCfg, planAndInsert));
  return onLibClickNow(id, wildOk, mfCfg, planAndInsert);
}
function onLibClickNow(id, wildOk, mfCfg, planAndInsert){
  if(id === 'starter:custom'){ planAndInsert(Object.assign(starterGoals(), {label:'Ironman starter (Custom)'})); return; }
  if(id.startsWith('preset:')){
    let p = id === 'preset:rfd' ? PRESETS[0] : PRESETS[+id.split(':')[1]];
    /* the Master Farmer Thief opens its options window first; its choices make the profile */
    if(p.mf && !mfCfg){ mfOptions(cfg => onLibClick(id, wildOk, cfg)); return; }
    if(p.mf) p = mfProfile(p, mfCfg);
    /* goldfarm profiles are planned with Autofill Skilling/Questing on (their quests, the training and the
       stealth levels in every skill): clicking one turns it on (it stays on; your list isn't changed) */
    if(p.profile === true && !settings.autofill){
      settings.autofill = true; $('#autofillToggle').checked = true; save();
      toast('Autofill Skilling/Questing turned on: goldfarm profiles load with their quests and training');
    }
    if(p.rfdPick){
      const r = rfdSubquests(p.rfdPick);
      if(r.done){ toast(`${p.name}: already unlocked (${p.rfdPick} RFD subquests done at the end of the list)`); return; }
      if(r.short){ toast(`${p.name}: not enough RFD subquests left that a pure can do`, 'warn'); return; }
      planAndInsert({targets:r.keys.map(k => ({key:k, why:`Goal: ${p.name} (${p.rfdPick} RFD subquests)`})), label:`${p.name} (${r.keys.map(k => DB[k].name.replace(/^RFD: (Freeing )?/, '')).join(', ')})`});
      return;
    }
    /* one-life accounts: a preset with a deep-Wilderness quest (Mage Arena I) asks first */
    if(!wildOk && !p.all && dangerCard(p.targets || [], p.name, () => onLibClick(id, true, mfCfg))) return;
    const targets = (p.all ? allQuestKeys() : (p.targets || [])).map(k => ({key:k, why:`Goal: ${p.name}`}));
    const skills = (p.skills || []).map(([s, l]) => ({skill:s, level:l, why:`Goal: ${p.name}`, forced:(p.methods || {})[s]}));
    /* a profile's closing levels (end: Zulrah's 45 Prayer) are trained last, after the stealth levels */
    const endSkills = (p.end || []).map(([s, l]) => ({skill:s, level:l, why:`Goal: ${p.name}`}));
    const acts = (p.all ? repeatingActs() : p.extra ? p.extra.split('|').map(raw => ({key:parseRaw(raw).key, raw, why:`Goal: ${p.name}`})) : []);
    /* the Master Farmer Thief's farm runs start as soon as the account can, not last. With Farm Runs on the
       planner adds them itself (retarget sets their goal): a second copy of each threw the order off */
    if(!settings.farmRuns) (p.early || []).forEach(raw => acts.push({key:parseRaw(raw).key, raw, why:`Goal: ${p.name} (Farming for rarer seeds)`, early:true}));
    /* goldfarm profiles: some levels in every skill and 500 total level, counted from where the profile's own plan ends (its quests, the ironman opener and any quest XP it
       adds). Quests the planner adds for their XP raise skills past the goals, so trial plans lower the
       goals until the plan ends near the total level, not past it */
    if(p.profile && settings.autofill){
      const useOpener = !tasks.length && openerOn(), why = `Goal: ${p.name} (levels in every skill, ${GOLD_STEALTH.total} total level)`;
      const endOf = sk => { const P = planBuild({start:sim.end, targets, skills:sk, acts, useOpener, actsFirst:!!p.actsFirst})(mulberry32(1));
        return simulate(P.out.map(t => ({raw:t.raw, why:t.why})), sim.end, opts()).end; };
      const totalOf = S => SKILLS.reduce((n, s) => n + lvl(S, s), 0);
      const S1 = endOf(skills.concat(endSkills)), goal = GOLD_STEALTH.total;
      let want = goal, best = null;
      for(let k = 0; k < 4; k++){
        const extra = stealthSkills(p, S1, want).map(x => ({skill:x.skill, level:x.level, why}));
        const got = totalOf(endOf(skills.concat(extra, endSkills)));
        if(got >= goal && (!best || got < best.got)) best = {extra, got};
        if(got >= goal && got <= goal + 15) break;
        want += goal - got;
      }
      skills.push(...(best ? best.extra : stealthSkills(p, S1).map(x => ({skill:x.skill, level:x.level, why}))));
    }
    skills.push(...endSkills);
    /* Autofill off: every quest not already done goes in as single tasks, in the guide's order with each
       quest's prerequisites always ahead of it (requirements are still up to the user) */
    if(!settings.autofill && p.all){
      const mode = planMode() === 'main' ? 'main' : 'iron';
      const todo = targets.filter(t => !sim.end.done.has(t.key))
        .filter(t => !(settings.defPure && pureReason(DB[t.key].raw, sim.end)))
        .sort((x, y) => guideIdx(x.key, mode) - guideIdx(y.key, mode) || DB[x.key].name.localeCompare(DB[y.key].name));
      const want = new Set(todo.map(t => t.key)), placed = new Set(), out = [];
      const put = t => { if(placed.has(t.key)) return; placed.add(t.key);
        DB[t.key].pre.forEach(k => { if(want.has(k)) put(todo.find(x => x.key === k)); }); out.push(t); };
      todo.forEach(put);
      /* each repeating task goes right after the last of its prerequisites in the new list (its quests, and
         compost runs for herb and tree runs), or at the top when it needs nothing from the list */
      const rows = out.map(t => ({key:t.key, raw:DB[t.key].raw}));
      acts.forEach(a => {
        const e = DB[a.key], need = new Set(e.pre.concat(e.ipre || []));
        let at = 0;
        rows.forEach((r, i) => { if(need.has(r.key)) at = i + 1; });
        rows.splice(at, 0, {key:a.key, raw:a.raw});
      });
      if(!rows.length){ toast(`${p.name}: every quest and repeating task is already in the list`); return; }
      planAndInsert({targets:rows, label:`${p.name} (${out.length} quests, ${acts.length} repeating)`});
      return;
    }
    if(settings.defPure && targets.length && !p.all){
      const blocked = targets.map(t => [t.key, pureBlocked(t.key, sim.end)]).filter(([, b]) => b);
      if(blocked.length === targets.length){
        const [k, b] = blocked[0];
        toast(b === k ? `${p.name}: ${DB[k].name} gives Defence XP, not possible on a pure`
          : `${p.name}: needs ${DB[b].name}, which gives Defence XP, not possible on a pure`, 'warn');
        return;
      }
    }
    if(settings.defPure && !settings.autofill){
      const ok = t => !pureReason(t.raw || DB[t.key].raw, sim.end);
      planAndInsert({targets:targets.filter(ok), skills:skills.filter(s => s.skill !== 'DEFENCE'), acts:acts.filter(ok), label:p.name, actsFirst:!!p.actsFirst});
      return;
    }
    planAndInsert({targets, skills, acts, label:p.name, actsFirst:!!p.actsFirst, actsLast:!!p.profile && !p.actsFirst, lastSkills:endSkills.map(x => x.skill), retarget:p.retarget || null});
    return;
  }
  if(id.startsWith('skill:')){
    const s = id.split(':')[1];
    if(s === 'DEFENCE' && settings.defPure){ toast('Defence stays at 1 on a pure: not added', 'warn'); return; }
    openSkill(s);
    return;
  }
  const e = DB[id];
  if(!e) return;
  if(e.type === 'ACTIVITY'){
    /* the fixed (High Ban Risk) starter is one backend task: it goes in as is, never autofilled, at the top
       of the list (it runs on a fresh account, before anything else) */
    if(e.key === 'IRON_STARTER_PART1'){
      if(tasks.some(t => parseRaw(t.raw).kind === 'STARTER')){ toast('The ironman starter is already in the list'); return; }
      pushUndo(); tasks.unshift({raw:'IRON_STARTER_PART1', why:''}); highlightIdx = 0; renderAll();
      toast(`${e.name}: added as one task at the top of the list`); return; }
    if(!e.param){ planAndInsert({acts:[{key:e.key, raw:e.key, why:`Goal: ${e.name}`}], label:e.name}); return; }
    if(e.key === 'ACQUIRE'){ openAcquire(); return; }
    /* every minigame, and the hunter farm, open the card window */
    if(e.group === 'Minigames' || e.creatures){ openRewards(e); return; }
    openParam({title:e.name, desc:e.note || '', kind:e.param, value:e.defaultParam, options:e.options,
      onOk: v => {
        const raw = `${e.key}:${v}`;
        planAndInsert({acts:[{key:e.key, raw, why:`Goal: ${e.name} ${v}`}], label:e.name});
      }});
    return;
  }
  if(sim.end.done.has(e.key)){ toast(`${e.name} is already in the plan`); return; }
  if(e.noIron && settings.mode === 'iron'){ toast(`${e.name} is not possible on an ironman: imp beads only drop from imps`, 'warn'); return; }
  if(settings.defPure){ const why = pureReason(e.raw || e.key, sim.end); if(why){ pureToast(e.name, why); return; } }
  if(!wildOk && dangerCard([e.key], e.name, () => onLibClick(id, true))) return;
  planAndInsert({targets:[{key:e.key, why:`Goal: ${e.name}`}], label:e.name});
}

/* A list with more unmet tasks than `base` (gathers made again): each task short only on skill levels gets
   them planned just above it (as Fix here does), its gathers then made again (make). Returns the list once it is back
   to `base` or fewer unmet tasks, or null. */
function repairLevels(list, S0, o, base, make = l => addAcquires(l, S0, o)){
  for(let g = 0; g < 6; g++){
    const s = simulate(list, S0, o);
    if(s.issues <= base) return list;
    const i = s.rows.findIndex(r => r.issues.length && r.issues.every(m => m.t === 'skill'));
    if(i < 0) return null;
    const r = s.rows[i], name = r.p.entry ? r.p.entry.name : titleText(r.p);
    const P = createPlanner(s.states[i], opts({variety:0}));
    r.issues.forEach(m => P.addSkill(m.skill, m.need, `${name} needs ${m.need} ${SKILL_LABEL(m.skill)}`));
    if(!P.out.length) return null;
    list = make(list.slice(0, i).concat(P.out, list.slice(i)));
  }
  return simulate(list, S0, o).issues <= base ? list : null;
}
/* Plan whatever a blocked task is missing, directly above it, from the account state at that position */
function fixRow(i, L = MAIN_LIST){
  let tasks = L.tasks;
  const sim = L.sim, t = tasks[i], p = sim.rows[i].p, S = sim.states[i];
  let replace = false;
  const P = createPlanner(S, opts({variety:0}));
  if(p.entry && (p.kind === 'QUEST' || p.kind === 'DIARY' || p.kind === 'MILESTONE')){
    P.achieve([{key:p.key, raw:t.raw, why:t.why}]);
    for(let k = P.out.length - 1; k >= 0; k--) if(P.out[k].raw === t.raw){ P.out.splice(k, 1); break; }
  } else if(p.kind === 'ACTIVITY'){
    P.S.done.delete(p.key); P.addActivity(p.key, t.raw, t.why); replace = true;
  } else if(p.skill && p.level){
    P.addSkill(p.skill, p.level, t.why || `Goal: ${p.level} ${SKILL_LABEL(p.skill)}`); replace = true;
  } else return;
  if(!P.out.length){ toast('Nothing could be planned for this task'); return; }
  P.out = spread(P.out, S, recentSkills(i, L));
  L.undo();
  tasks = tasks.slice();
  const wasRedundant = new Set(tasks.filter((x, k) => sim.rows[k].redundant));
  if(replace) tasks.splice(i, 1, ...P.out); else tasks.splice(i, 0, ...P.out);
  /* Later tasks that the fix made redundant (repeated quests, training already reached) are removed */
  const end = i + P.out.length;
  const fresh = simulate(tasks, L.start(), opts());
  tasks = tasks.filter((x, k) => {
    if(k < end || wasRedundant.has(x)) return true;
    const r = fresh.rows[k];
    if(!r.redundant) return true;
    return !(r.p.kind === 'QUEST' || r.p.kind === 'DIARY' || r.p.kind === 'MILESTONE' || r.p.kind === 'SKILL');
  });
  tasks = dedupeList(tasks);
  if(gathering()) tasks = materialsFirst(tasks, L.start(), opts());
  if(gathering() && sailThenGather(tasks) > sailThenGather(L.tasks)) tasks = bankAfterSailing(tasks, L.start(), opts());
  L.tasks = tasks;
  L.highlight = i;
  L.render();
  const left = L.sim.rows[i + P.out.length - (replace ? 1 : 0)];
  toast(`Planned ${P.out.length} task${P.out.length === 1 ? '' : 's'} above #${i + 1}${left && left.issues.length ? '; some requirements still need attention' : ''}`);
}

/* Quests whose XP (including lamps) toward the goal skills saves enough of the training time they,
   their prerequisites and any extra training they need cost (o.questFactor of it; Optimize passes 1: a
   quest only when its XP is worth more than what training gets in the same time). Greedy: best value
   first, then re-evaluated with that XP credited, so overlapping rewards are not double counted.
   `credit`: quests the plan does anyway (your goals): their XP and prerequisites count as done first, so a
   quest is valued only by the training that is left, and a prerequisite already in the plan costs nothing. */
function pickXpQuests(P, goalMap, o, {factor, credit = []} = {}){
  if(o.defPure){ goalMap = Object.assign({}, goalMap); delete goalMap.DEFENCE; }
  const T = cloneState(P.S);
  const picks = [];
  const chosen = new Set();
  const minFactor = factor !== undefined ? factor : o.questFactor === undefined ? 0.5 : o.questFactor;
  credit.forEach(g => {
    for(const k of P.closure(g.key, '', new Map()).keys()){
      if(T.done.has(k) || !DB[k]) continue;
      T.done.add(k);
      for(const [s, x] of Object.entries(DB[k].xp)) T.xp[s] += x;
      const ls = k === g.key && g.raw ? parseRaw(g.raw).lampSkill : null;
      if(ls) T.xp[ls] += lampGain(DB[k], ls, T);
    }
  });
  const goalOf = s => Math.max(goalMap[s] || 0, lvl(T, s));
  for(let round = 0; round < 60; round++){
    let best = null;
    for(const e of Object.values(DB)){
      if(e.type !== 'QUEST' || T.done.has(e.key) || chosen.has(e.key) || P.excluded(e.key, true)) continue;
      let saved = 0, lampSkill = null;
      const gains = [];
      /* XP in a skill the quest itself needs at the goal level or more is no help reaching it
         (Sleeping Giants needs 15 Smithing: no use toward a 15 Smithing goal) */
      const reqs = mergedReqs(e, o);
      const useless = s => reqs[s] && !reqs[s].rec && reqs[s].v >= (goalMap[s] || 0);
      for(const [s, x] of Object.entries(e.xp)){
        if(useless(s)) continue;
        const need = Math.max(0, xpFor(goalMap[s] || 0) - T.xp[s]);
        if(!need) continue;
        const use = Math.min(x, need);
        saved += xpMinutes(T, s, use, o);
        gains.push(`+${Math.round(use).toLocaleString()} ${SKILL_LABEL(s)}`);
      }
      if(e.lamps && e.lamps.length){
        let bl = null;
        for(const s of Object.keys(goalMap)){
          if(useless(s)) continue;
          const lx = lampGainFor(e, s, T, o);
          if(!lx) continue;
          const use = Math.min(lx, Math.max(0, xpFor(goalMap[s]) - T.xp[s] - (e.xp[s] || 0)));
          if(use <= 0) continue;
          const sv = xpMinutes(T, s, use, o);
          if(!bl || sv > bl.sv) bl = {s, sv, use};
        }
        if(bl){ saved += bl.sv; lampSkill = bl.s; gains.push(`+${Math.round(bl.use).toLocaleString()} ${SKILL_LABEL(bl.s)} from lamps`); }
      }
      if(!saved) continue;
      const c = P.closure(e.key, '', new Map());
      let cost = 0, ok = true;
      const needMax = {};
      for(const k of c.keys()){
        if(P.excluded(k, true)){ ok = false; break; }
        if(T.done.has(k) || chosen.has(k)) continue;
        cost += entryMinutes(DB[k], o);
        for(const [s, {v}] of Object.entries(mergedReqs(DB[k], o))) if(SKILLS.includes(s)) needMax[s] = Math.max(needMax[s] || 0, v);
      }
      if(!ok) continue;
      /* training beyond what the goals already require counts against the quest */
      for(const [s, v] of Object.entries(needMax)){
        const g = goalOf(s);
        if(v > g){
          /* the closure's own quests give XP first (Druidic Ritual for Herblore and so on) */
          const C = cloneState(T); for(const k of c.keys()) if(!C.done.has(k)) applyTask(C, parseRaw(DB[k].raw));
          const t = reqTrainMinutes(C, s, v, o) - (g > lvl(C, s) ? reqTrainMinutes(C, s, g, o) : 0);
          if(!isFinite(t)){ ok = false; break; }
          cost += Math.max(0, t) * REQ_TRAIN_WEIGHT;
        }
      }
      if(!ok || saved < cost * minFactor) continue;
      const ratio = saved / Math.max(1, cost);
      const worth = ratio >= 10 ? 'over 10' : ratio.toFixed(1);
      if(!best || ratio > best.ratio) best = {e, c, ratio, lampSkill, why:`Quest XP in place of training: ${gains.join(', ')} (about ${worth}x the XP training gets in the same time)`};
    }
    if(!best) break;
    chosen.add(best.e.key);
    picks.push({key:best.e.key, why:best.why, raw: best.lampSkill ? lampRaw(best.e, best.lampSkill) : undefined});
    for(const k of best.c.keys()){
      if(T.done.has(k)) continue;
      T.done.add(k); chosen.add(k);
      for(const [s, x] of Object.entries(DB[k].xp)) T.xp[s] += x;
    }
    if(best.lampSkill) T.xp[best.lampSkill] += lampGain(best.e, best.lampSkill, T);
  }
  return picks;
}

/* Generate from the skill goals */

/* ---------------- Optimize ---------------- */
/* Optimize rebuilds the list from what you added; everything the planner added (prerequisites, quest XP,
   routes, coin quests, farm runs, gathers, training for requirements) is planned again with the current
   settings, so switching a setting on or off and pressing Optimize applies it. Your tasks: no reason
   (imported or typed) or a goal reason ("Goal: ...", "Your goal: ..."). */
const userTask = t => { const w = (t.why || '').trim(); return !w || w.startsWith('Goal') || w.startsWith('Your goal') || w === 'From your list'; };
/* For now (the user, 2026-12-10) Optimize only adds the skill levels your list is missing: your tasks stay
   as they are, in your order, and each task short on levels (its quest's requirements for your account type:
   ironman-only levels on ironmen, recommended levels on hardcore accounts) gets the training planned just
   above it. Nothing is removed or moved; on an ironman with Acquire on, the gathers are made again. */
function buildOptimized(){
  const start = startState(), o = opts(), pos = [opts({variety:0, questXp:false}), opts({variety:0})];
  const iron = gathering();
  const lvlIssues = r => r.issues.filter(m => m.t === 'skill' || m.t === 'cb' || m.t === 'sum');
  /* a task short of a quest it needs first (Bone Voyage for farm runs put ahead of your Dig Site): training
     whose own tasks are short of a quest is not used */
  const preShort = r => r.issues.some(m => m.t === 'pre' || m.t === 'qp');
  const fill = list => {
    const skip = new Set();
    for(let g = 0; g < 300; g++){
      const s = simulate(list, start, o);
      const i = s.rows.findIndex((r, k) => !skip.has(list[k]) && lvlIssues(r).length);
      if(i < 0) break;
      const r = s.rows[i], name = r.p.entry ? r.p.entry.name : titleText(r.p);
      const jobs = lvlIssues(r).map(m =>
        m.t === 'cb' ? {special:'cb', target:m.need, why:`${name} needs combat ${m.need}`}
        : m.t === 'sum' ? {special:'sum', target:m.need, why:`${name} needs Attack + Strength ${m.need}`}
        : m.skill === 'HITPOINTS' ? {special:'hp', target:m.need, why:`${name} needs ${m.need} Hitpoints`}
        : {skill:m.skill, target:m.need, why:`${name} needs ${m.need} ${SKILL_LABEL(m.skill)}`});
      skip.add(list[i]);
      /* training first; where training alone can't get there (an ironman's Herblore before herb runs: The Dig
         Site's 10), the planner's quest XP too (Druidic Ritual, Recruitment Drive) */
      for(const po of pos){
        const P = createPlanner(s.states[i], po);
        P.trainMany(jobs);
        if(!P.out.length) continue;
        /* the training planned here is never filled in again itself (its own unmet steps: farm runs before
           Bone Voyage), and it stays only if the task it was for ends up short of fewer levels: a block that
           doesn't help was added again and again before every later task (its gathers come after, when the
           list's gathers are made again) */
        const add = spread(P.out, s.states[i], []);
        const next = dedupeList(list.slice(0, i).concat(add, list.slice(i))), j = next.indexOf(list[i]);
        const s2 = simulate(next, start, o);
        const added = new Set(add);
        if(j < 0 || lvlIssues(s2.rows[j]).length >= lvlIssues(r).length || next.some((t, k) => added.has(t) && preShort(s2.rows[k]))) continue;
        add.forEach(t => skip.add(t));
        list = next;
        break;
      }
    }
    return list;
  };
  let list = fill(dedupeList(tasks.slice()));
  /* gathers made again for the new list can move a level (molten glass's Crafting), so the levels are checked again */
  /* the gathers move tasks (a quest after the Foundry that melts its gear), which can leave a level short
     again: fill and gather again, a few rounds at most */
  if(iron) for(let r = 0; r < 3; r++){
    list = addAcquires(fill(addAcquires(list, start, o)), start, o);
    if(!simulate(list, start, o).rows.some(x => lvlIssues(x).length)) break;
  }
  list = tidyTraining(dedupeList(list), start, o);
  return iron ? checkGathers(dropRedundant(questLevels(list, start, o), start, o), start, o) : list;
}
/* Turning Autofill on fills in a list built with it off: the skill levels its tasks are missing are planned
   just above them, as Optimize does (the user, 2026-12-10). Undo puts the list back. */
function fillOnAutofill(){
  const next = buildOptimized(), n = next.length - tasks.length;
  if(next.length === tasks.length && next.every((t, i) => t.raw === tasks[i].raw)){ toast('Autofill on: your list isn\'t missing any skill levels'); return; }
  pushUndo();
  tasks = next;
  renderAll();
  toast(`Autofill on: ${n > 0 ? `${n} task${n === 1 ? '' : 's'} of training added` : 'gathers made again'} for the levels your list was missing. Undo (Ctrl+Z) puts the old list back.`);
}
/* Optimize's yardstick: the list's estimated time, quests and training together (a quest that gives more XP
   than training gets in its time makes a list quicker); the same time either way goes to less training XP */
const quicker = (x, y) => x.total < y.total - 1 || (Math.abs(x.total - y.total) <= 1 && trainingXp(null, x) < trainingXp(null, y));
/* Every skill the list trains (your goals and the planner's own training for quest requirements, combat and
   so on), with the level the training takes it to. Not Hitpoints (trained through combat), Slayer (tasks),
   nor an ironman's Sailing (trained for its port-task coins) */
function trainedLevels(s){
  const out = {};
  s.rows.forEach((r, i) => {
    const p = r.p;
    if(!levelTask(p) || !p.skill || r.redundant || p.skill === 'HITPOINTS' || p.skill === 'SLAYER' || (p.skill === 'SAILING' && planMode() === 'iron')) return;
    const b = s.states[i + 1] || s.end;
    if(b.xp[p.skill] > s.states[i].xp[p.skill]) out[p.skill] = Math.max(out[p.skill] || 0, lvl(b, p.skill));
  });
  return out;
}
/* A quest or diary from your list whose lamp skill the plan dropped, because it put the task where the skill
   is still below the lamp's minimum (Ardougne Easy's 30): it keeps your lamp skill and moves to just after the
   skill reaches that minimum (The Tourist Trap's Agility lamps), as long as nothing becomes unmet. The task is
   never dropped. */
function keepLampPicks(list, items, start){
  const o = opts();
  items.forEach(({t, p}) => {
    if(!p.entry || !p.lampSkill || !(p.entry.lamps || []).length) return;
    const j = list.findIndex(x => parseRaw(x.raw).key === p.key);
    if(j < 0 || parseRaw(list[j].raw).lampSkill) return;
    const min = Math.max(...p.entry.lamps.map(l => l.min || 0));
    const rest = list.slice(0, j).concat(list.slice(j + 1)), s = simulate(rest, start, o);
    let k = j;
    while(k < rest.length && lvl(s.states[k], p.lampSkill) < min) k++;
    if(lvl(k < rest.length ? s.states[k] : s.end, p.lampSkill) < min) return;
    const next = rest.slice(0, k).concat([Object.assign({}, list[j], {raw:t.raw, why:`${list[j].why || 'From your list'} | Lamp on ${SKILL_LABEL(p.lampSkill)} (yours): after ${SKILL_LABEL(p.lampSkill)} reaches ${min}`})], rest.slice(k));
    if(simulate(next, start, o).issues <= simulate(list, start, o).issues) list = next;
  });
  return list;
}
/* XP the list gets from training (skill tasks and training minigames), not quests or lamps: what Optimize
   cuts down by doing quests that give the same XP */
function trainingXp(list, s){
  s = s || simulate(list, startState(), opts());
  let x = 0;
  s.rows.forEach((r, i) => { const p = r.p; if(!levelTask(p) || !p.skill) return;
    const b = s.states[i + 1] || s.end; x += Math.max(0, b.xp[p.skill] - s.states[i].xp[p.skill]); });
  return Math.round(x);
}
const questCount = (list, s) => s.rows.filter((r, i) => r.p.kind === 'QUEST' && !r.redundant).length;
function lisIndices(seq){
  const n = seq.length, tails = [], prev = new Array(n), tailIdx = [];
  for(let i = 0; i < n; i++){
    let lo = 0, hi = tails.length;
    while(lo < hi){ const mid = (lo + hi) >> 1; if(tails[mid] < seq[i]) lo = mid + 1; else hi = mid; }
    tails[lo] = seq[i]; tailIdx[lo] = i; prev[i] = lo ? tailIdx[lo - 1] : -1;
  }
  const keep = new Set();
  let k = tailIdx[tails.length - 1];
  while(k !== undefined && k >= 0){ keep.add(k); k = prev[k]; }
  return keep;
}
let pendingOptimized = null;
function openOptimize(){
  if(!tasks.length){ toast('Add some tasks first'); return; }
  withPlanning('Optimizing your task list', openOptimizeNow);
}
function openOptimizeNow(){
  const before = sim;
  const newTasks = buildOptimized();
  const after = simulate(newTasks, startState(), opts());
  /* quests, diaries and milestones match by name, whatever their lamp skill (a lamp the plan changed is
     not a removed task); gathers match by their items, whatever the amounts (gathers are made again for the
     new list, so Feather 1-1277 becoming 1-1282 is the same gather, not one removed and one added) */
  const norm = r => {
    const p = parseRaw(r);
    if(p.entry && (p.kind === 'QUEST' || p.kind === 'DIARY' || p.kind === 'MILESTONE')) return p.key;
    if(p.key === 'ACQUIRE') return 'ACQUIRE:' + r.trim().replace(/^ACQUIRE:/i, '').split('&').map(x => x.split(',')[0].trim().toLowerCase()).sort().join('&');
    return r.trim().toUpperCase();
  };
  const pos = new Map();
  tasks.forEach((t, i) => { const k = norm(t.raw); if(!pos.has(k)) pos.set(k, []); pos.get(k).push(i); });
  const used = new Array(tasks.length).fill(false);
  const matchNew = newTasks.map(t => { const qd = pos.get(norm(t.raw)); if(qd && qd.length){ const i = qd.shift(); used[i] = true; return i; } return -1; });
  const added = [], removed = [], moved = [];
  newTasks.forEach((t, j) => { if(matchNew[j] < 0) added.push({j, t, p:after.rows[j].p}); });
  tasks.forEach((t, i) => {
    if(used[i]) return;
    const r = before.rows[i];
    let why = 'Not needed for your goals';
    if(r.dup) why = 'Duplicate of an earlier task';
    else if(r.redundant) why = r.redundant;
    else if(settings.defPure && (r.p.skill === 'DEFENCE' || (r.p.entry && pureBlocked(r.p.key)))) why = 'Gives Defence XP (pure)';
    else if(r.p.kind === 'SKILL' || (r.p.kind === 'ACTIVITY' && r.p.skill)) why = 'Replaced by goal-based training or quest XP';
    else if(r.p.key === 'ACQUIRE'){
      /* gathers are made again for the new list: one goes when what it was for (its "Gather for X: ..." reason)
         isn't in the new list, or the new list gets the item elsewhere */
      /* the name ends at ": " followed by the details ("1 needed", "food, ..."), so "RFD: Freeing the Goblin
         Generals" stays whole */
      const m = (t.why || '').match(/^Gather for (.+?)(?=: [^A-Z]|$)/), what = m ? m[1].trim() : '';
      const gone = what && !after.rows.some(nr => titleText(nr.p) === what || (nr.p.entry || {}).name === what);
      why = gone ? `Was for ${what}, which the new list doesn't have` : 'Not needed: the gathers are made again for the new list';
    }
    removed.push({i, t, p:r.p, why});
  });
  const common = []; newTasks.forEach((t, j) => { if(matchNew[j] >= 0) common.push({j, i:matchNew[j]}); });
  const keep = lisIndices(common.map(c => c.i));
  common.forEach((c, ci) => { if(!keep.has(ci)) moved.push({from:c.i, to:c.j, t:newTasks[c.j], p:after.rows[c.j].p}); });
  pendingOptimized = newTasks;
  optCtx = {before, newTasks, matchNew, moved, removed};

  const metric = (label, a, b, fmt, lowerBetter = true, oldPartial = false) => {
    const fa = fmt(a) + (oldPartial ? '+' : ''), fb = fmt(b);
    if(oldPartial && b > a) lowerBetter = null;
    const better = lowerBetter === null ? false : lowerBetter ? b < a : b > a;
    const worse = lowerBetter === null ? false : lowerBetter ? b > a : b < a;
    return `<div class="metric"><div class="m-label">${label}</div><div class="m-vals"><span class="m-old">${fa}</span><span class="m-arrow">${ICON.down}</span><span class="m-new ${better ? 'good' : worse ? 'bad' : ''}">${fb}</span></div></div>`;
  };
  const id = x => String(x);
  /* every change has its own checkbox (on): turning one off leaves that part of your list as it was */
  const rowHtml = (key, tag, cls, name, why, pos) => `<label class="chg" data-key="${key}"><input type="checkbox" class="chg-tog" checked title="Untick to keep your list as it is here"><span class="chg-tag ${cls}">${tag}</span><span class="chg-name">${name}</span>${pos ? `<span class="chg-pos">${pos}</span>` : ''}<span class="chg-why">${esc(why)}</span></label>`;
  const nameOf = (p) => esc(titleText(p));
  const groupHtml = (title, cls, list, render) => list.length ? `<details class="chg-group" open><summary><input type="checkbox" class="chg-all" checked title="All of these on or off"><span class="dot ${cls}"></span>${title}<span class="cnt">${list.length}</span></summary><div class="chg-list">${list.map(render).join('')}</div></details>` : '';
  const quests = list => list.filter(x => x.p.kind !== 'SKILL' && !(x.p.kind === 'ACTIVITY' && x.p.skill));
  const skillsL = list => list.filter(x => x.p.kind === 'SKILL' || (x.p.kind === 'ACTIVITY' && x.p.skill));
  /* never more training: when the rebuild trains more XP than the list as it is (with no more of it met), the
     list stays (your order can train less: The Tourist Trap's Agility lamps before The Grand Tree's 25 Agility) */
  const txB = trainingXp(tasks, before), txA = trainingXp(newTasks, after);
  const nothing = !added.length && !removed.length && !moved.length;
  const body = nothing ? `<div class="opt-empty">Your list isn't missing any skill levels. No changes suggested.</div>` : `
    <div class="metrics" id="optMetrics"></div>
    <div class="opt-groups">
      ${groupHtml('Added quests and tasks', 'add', quests(added), x => rowHtml('a' + x.j, 'ADD', 'add', nameOf(x.p), x.t.why || 'Prerequisite', '#' + (x.j + 1)))}
      ${groupHtml('Added training', 'add', skillsL(added), x => rowHtml('a' + x.j, 'ADD', 'add', nameOf(x.p), (x.t.why || '').split(' | ')[0], '#' + (x.j + 1)))}
      ${groupHtml('Reordered', 'move', moved, x => rowHtml('m' + x.to, 'MOVE', 'move', nameOf(x.p), x.t.why ? x.t.why.split(' | ')[0] : 'Optimal quest order', `#${x.from + 1} to #${x.to + 1}`))}
      ${groupHtml('Removed', 'rem', removed, x => rowHtml('r' + x.i, 'DROP', 'rem', nameOf(x.p), x.why, '#' + (x.i + 1)))}
    </div>
    <details class="chg-group preview"><summary><span class="dot"></span>Resulting list<span class="cnt" id="optCount">${newTasks.length}</span></summary>
      <ol class="preview-list" id="optPreview"></ol>
    </details>`;
  optCtx.metric = metric; optCtx.txB = txB;
  $('#optBody').innerHTML = body;
  $('#optSub').textContent = `Adds the skill levels your tasks are missing (for your account type), just above each task. Nothing is removed or moved.`;
  $('#optQuests').checked = settings.includeQuests;
  $('#optApply').style.display = nothing ? 'none' : '';
  if(!nothing) optRefresh();
  openModal('#optModal');
}
/* The list Optimize applies, with the changes you turned off left out: an added task isn't added, a moved
   task stays where it was in your list, and a removed one stays (in its old place: after the task that was
   before it in your list) */
let optCtx = null;
function optFinal(off){
  const {newTasks, matchNew, moved, removed} = optCtx;
  const list = [];
  newTasks.forEach((t, j) => { if(!off.has('a' + j) && !off.has('m' + j)) list.push({t, o:matchNew[j], add:matchNew[j] < 0, move:moved.some(m => m.to === j)}); });
  const back = moved.filter(m => off.has('m' + m.to)).map(m => ({i:m.from, t:tasks[m.from]}))
    .concat(removed.filter(r => off.has('r' + r.i)).map(r => ({i:r.i, t:r.t}))).sort((a, b) => a.i - b.i);
  back.forEach(b => {
    let k = -1, best = -1;
    list.forEach((x, idx) => { if(x.o >= 0 && x.o < b.i && x.o > best){ best = x.o; k = idx; } });
    list.splice(k + 1, 0, {t:b.t, o:b.i});
  });
  return list;
}
const optOff = () => new Set([...$$('#optBody .chg')].filter(r => !r.querySelector('.chg-tog').checked).map(r => r.dataset.key));
/* the numbers, the resulting list and the Apply button follow your checkboxes */
function optRefresh(){
  if(!optCtx) return;
  const off = optOff(), fin = optFinal(off), list = fin.map(x => x.t), {before, metric, txB} = optCtx;
  const after = simulate(list, startState(), opts()), all = $$('#optBody .chg').length, on = all - off.size;
  $('#optMetrics').innerHTML = metric('Tasks', before.rows.length, after.rows.length, String, null) +
    metric('Quests', questCount(tasks, before), questCount(list, after), String, false) +
    metric('Training XP', txB, trainingXp(list, after), x => x.toLocaleString()) +
    metric('Unmet requirements', before.issues, after.issues, String);
  $('#optPreview').innerHTML = fin.map(x => `<li class="${x.add ? 'p-add' : x.move ? 'p-move' : ''}"><span class="p-raw">${esc(x.t.raw)}</span></li>`).join('');
  $('#optCount').textContent = list.length;
  $$('#optBody .chg').forEach(r => r.classList.toggle('off', !r.querySelector('.chg-tog').checked));
  $$('#optBody .chg-group').forEach(g => { const b = g.querySelectorAll('.chg-tog'), c = [...b].filter(x => x.checked).length, a = g.querySelector('.chg-all');
    if(a){ a.checked = c === b.length; a.indeterminate = c > 0 && c < b.length; } });
  $('#optApply').disabled = !on;
  $('#optApply').textContent = on === all ? 'Apply changes' : `Apply ${on} of ${all} changes`;
  pendingOptimized = list;
}
function applyOptimize(){
  if(!pendingOptimized) return;
  pushUndo();
  tasks = pendingOptimized;
  pendingOptimized = null; optCtx = null;
  closeModal('#optModal');
  renderAll();
  toast('Optimized list applied. Undo (Ctrl+Z) puts the old list back.');
}

/* The minigame card window (every Minigames entry, and the hunter farm): OSRS stone cards with a sprite and a
   name, switched on and off, each card that's on adding its own task, all planned together:
   - levels: a card per skill with its level box (MINIGAME:MLM:60; the Arceuus Library's Runecraft card adds :RC)
   - counts: a number card (Pest Control's target points, Hunter Rumours' COUNT:50); fixed ones are always on
   - rewards: one card each (MINIGAME:MLM:COALBAG); setOf: a set and its own pieces turn each other off
   - styles: one picked (Pest Control's combat style), put after every task the window adds
   - creatures: hunter farm cards (HUNTER_CREATURES), HUNTER_FARM:RED_CHINCHOMPA, with an optional Hunter level
     to stop at; each shows its level, method and quests, red while the account can't do it yet */
let rwCb = null;
function openRewards(e){
  const S = sim.end, key = e.key, builders = {};
  const levels = e.levels || (e.skill && e.param === 'level' ? [{skill:e.skill, suffix:'', desc:e.levelDesc}] : []);
  const counts = e.counts || [], rewards = e.rewards ? e.options.filter(o => e.rewards[o]) : [];
  const creatures = e.creatures ? HUNTER_CREATURES : [];
  const sp = n => n.startsWith('http') ? n : spriteUrl(n);
  const card = ({id, name, d, sprites, on, fixed, grp, box, cls = '', title = ''}) => `<div role="button" tabindex="0" class="rw-card${on ? ' on' : ''}${fixed ? ' rw-fixed' : ''} ${cls}" data-id="${esc(id)}"${grp ? ` data-grp="${grp}"` : ''}${title ? ` title="${esc(title)}"` : ''}>
    ${fixed ? '' : '<span class="rw-sw"></span>'}<span class="rw-ic${sprites.length > 2 ? ' rw-many' : ''}">${sprites.map(n => `<img src="${sp(n)}" alt="" onerror="this.style.visibility='hidden'">`).join('')}</span>
    <b>${esc(name)}</b>${d ? `<span class="rw-d">${d}</span>` : ''}${box || ''}<code></code></div>`;
  const numBox = (id, v, max) => `<input type="number" class="rw-lvlbox${max > 99 ? ' rw-wide' : ''}" id="${id}" min="1" max="${max}" value="${esc(v)}">`;
  const val = (id, def, max) => { const n = parseInt(($('#' + id) || {}).value, 10); return Math.max(1, Math.min(max, isNaN(n) ? def : n)); };
  const head = (t, cls = '') => `<div class="rw-head ${cls}">${t}</div>`;
  const kinds = [levels, counts, rewards, creatures].filter(x => x.length).length + (e.styles ? 1 : 0);
  let html = '';
  /* levels and counts: two cards a row */
  if(levels.length || counts.length){
    if(kinds > 1) html += head('Goals');
    levels.forEach((l, i) => {
      const id = 'L' + i, sk = SKILL_LABEL(l.skill);
      builders[id] = () => `${key}:${val('rwL' + i, +e.defaultParam || 50, 99)}${l.suffix || ''}`;
      html += card({id, name:`${sk} Level`, d:esc(l.desc || ''), sprites:[iconUrl(l.skill)], on:!l.off, box:numBox('rwL' + i, e.defaultParam || 50, 99), cls:'rw-2'});
    });
    counts.forEach((c, i) => {
      const id = 'C' + i;
      builders[id] = () => `${key}:${c.prefix}${val('rwC' + i, c.def, c.max)}`;
      html += card({id, name:c.name, d:esc(c.desc || ''), sprites:c.sprites, on:!c.off, fixed:c.fixed, box:numBox('rwC' + i, c.def, c.max), cls:'rw-2'});
    });
  }
  if(e.styles){
    html += head(esc(e.styles.name) + ' <span>used for every task here</span>');
    html += `<div class="rw-styles">${e.styles.opts.map(([v, n]) => card({id:'S' + v, name:n, sprites:[iconUrl(v)], on:v === e.styles.def, grp:'style', cls:'rw-style'})).join('')}</div>`;
  }
  if(rewards.length){
    if(kinds > 1) html += head('Rewards');
    rewards.forEach(o => {
      const [n, d, sprites] = e.rewards[o], id = 'R' + o;
      builders[id] = () => `${key}:${o}`;
      html += card({id, name:n, d:esc(d), sprites, on:o === e.firstOn || (!levels.length && !e.firstOn && o === rewards[0])});
    });
  }
  if(creatures.length){
    html += head(`Hunter Farm <span>one creature for its loot, no rumours</span><label class="rw-stop">Stop at Hunter ${numBox('rwStop', '', 99)}</label>`, 'rw-headbox');
    creatures.forEach(c => {
      const id = 'H' + c.id, ok = lvl(S, 'HUNTER') >= c.lvl && (!c.pre || S.done.has('QUEST:' + c.pre));
      builders[id] = () => { const st = parseInt($('#rwStop').value, 10); return `HUNTER_FARM:${c.id}${st > 0 ? ':' + Math.min(99, st) : ''}`; };
      const need = [c.pre && (DB['QUEST:' + c.pre] || {}).name, c.req && Object.entries(c.req).map(([k, v]) => `${v} ${SKILL_LABEL(k)}`).join(', ')].filter(Boolean);
      html += card({id, name:c.name, sprites:[c.sprite], cls:'rw-crit' + (ok ? '' : ' rw-locked'),
        d:`<em class="${lvl(S, 'HUNTER') >= c.lvl ? 'rw-ok' : 'rw-bad'}">${c.lvl} Hunter</em> &middot; ${esc(c.how)}${c.wild ? ' &middot; <em class="rw-bad">Wilderness</em>' : ''}${need.length ? `<br>${esc(need.join(', '))}` : ''}`,
        title:ok ? '' : 'Not yet at the end of your list: the planner adds what it needs first'});
    });
  }
  $('#rwTitle').textContent = e.name;
  $('#rwModal .osw').classList.remove('osw-skw', 'osw-acq', 'acq-wide');
  $('#rwHint').textContent = 'Click a card to switch it on or off. Each card that\'s on adds its own task.';
  $('#rwTicon').src = e.creatures && !e.group.startsWith('Mini') ? iconUrl('HUNTER') : spriteUrl('Minigame_icon');
  $('#rwBody').innerHTML = html;
  const cards = () => $$('#rwBody .rw-card'), tasksOn = () => cards().filter(c => c.classList.contains('on') && builders[c.dataset.id]);
  const style = () => { const c = $('#rwBody .rw-style.on'); return c ? ':' + c.dataset.id.slice(1) : ''; };
  /* each card shows the task it writes, kept up to date as boxes and the style change */
  const refresh = () => {
    cards().forEach(c => { const b = builders[c.dataset.id], code = c.querySelector('code'); if(!code) return;
      code.textContent = b ? b() + (c.dataset.id[0] === 'H' ? '' : style()) : '';
      /* hunter farm cards keep their task on hover (the code line is hidden to fit) */
      if(c.dataset.id[0] === 'H' && !c.classList.contains('rw-locked')) c.title = code.textContent; });
    const n = tasksOn().length;
    $('#rwGo').disabled = !n;
    $('#rwGo').textContent = !n ? 'Pick A Card' : n > 1 ? `Add ${n} Tasks` : 'Add Task';
  };
  const sets = e.setOf || {};
  $('#rwBody').onclick = ev => {
    if(ev.target.closest('input, label')) return;
    const c = ev.target.closest('.rw-card'); if(!c || c.classList.contains('rw-fixed')) return;
    if(c.dataset.grp){ $$(`#rwBody .rw-card[data-grp="${c.dataset.grp}"]`).forEach(x => x.classList.toggle('on', x === c)); refresh(); return; }
    const on = c.classList.toggle('on'), o = c.dataset.id.slice(1);
    if(on && c.dataset.id[0] === 'R'){
      /* a set and its own pieces turn each other off (the green log covers every other reward) */
      Object.entries(sets).forEach(([set, parts]) => {
        if(o === set) cards().forEach(x => { if(parts.includes(x.dataset.id.slice(1)) && x.dataset.id[0] === 'R') x.classList.remove('on'); });
        if(parts.includes(o)) cards().forEach(x => { if(x.dataset.id === 'R' + set) x.classList.remove('on'); });
      });
    }
    refresh();
  };
  $('#rwBody').onkeydown = ev => { if((ev.key === 'Enter' || ev.key === ' ') && ev.target.classList.contains('rw-card')){ ev.preventDefault(); ev.target.click(); } };
  /* typing in a card's box switches that card on */
  $('#rwBody').oninput = ev => {
    const c = ev.target.closest('.rw-card');
    if(c && !c.classList.contains('on')) c.classList.add('on');
    refresh();
  };
  refresh();
  rwCb = () => {
    const on = tasksOn();
    if(!on.length) return;
    const st = style();
    const acts = on.map(c => {
      const hunt = c.dataset.id[0] === 'H', raw = builders[c.dataset.id]() + (hunt ? '' : st);
      const nm = c.querySelector('b').textContent;
      return {key:hunt ? 'HUNTER_FARM' : key, raw, why:`Goal: ${hunt ? 'Hunter farm' : e.name} (${nm})`};
    });
    closeModal('#rwModal');
    planAndInsert({acts, label:`${e.name} (${on.map(c => c.querySelector('b').textContent).join(', ')})`});
  };
  /* a window of 1 to 3 cards and no sections (Wintertodt, Vale Totems, the Library) is as wide as its cards,
     which sit centered: no empty half window */
  const nCards = $$('#rwBody .rw-card').length, few = nCards <= 3 && !$('#rwBody .rw-head');
  $('#rwModal .osw').classList.toggle('rw-few', few);
  $('#rwModal .osw').style.setProperty('--rwc', few ? nCards : 4);
  openModal('#rwModal');
}

/* The skill window: OSRS cards like the minigame window. The goal level card, then one method picked: Default
   (the bot picks by level), each of the bot's subtasks (SUBTASKS), and for Hunter, Hunter Rumours and a hunter
   farm on one creature to the level (HF_ methods). A method above the account's level or quests shows what it
   needs; the plan adds those first */
function skillMethods(s){
  const S = sim.end, o = opts(), now = s === 'HITPOINTS' ? null : bestMethod(s, lvl(S, s), S, o);
  const out = [{id:'', label:'Default', desc:SKILL_DEFAULT_DESC[s] || (now ? `The planner's pick by level: ${methLabel(now, o)} now` : s === 'HITPOINTS' ? 'Trained with combat' : 'The bot picks the method by level'),
    sprites:SKILL_DEFAULT_SPRITES[s] || [iconUrl(s)], from:1}];
  (SUBTASKS[s] || []).forEach(x => out.push({id:x.id, label:x.label, desc:x.desc, sprites:[x.sprite || iconUrl(s)], from:x.from, pre:x.pre || '', code:`:${x.suffix}`, sub:x}));
  if(s === 'HUNTER'){
    out.push({id:'RUMOURS', label:'Hunter Rumours', desc:'Hunters\' Guild rumours, for pouches and the quetzal whistle', sprites:['Guild_hunter_headwear'], from:46, code:'MINIGAME:RUMOURS'});
    HUNTER_CREATURES.forEach(c => out.push({id:'HF_' + c.id, label:c.name, desc:`${c.how}${c.wild ? ' (Wilderness)' : ''}`, sprites:[c.sprite], from:c.lvl, pre:c.pre || '', req:c.req, wild:c.wild, code:`HUNTER_FARM:${c.id}`, farm:1}));
  }
  return out;
}
let skCb = null;
function openSkill(s){
  const S = sim.end, sk = SKILL_LABEL(s), ms = skillMethods(s), cur = lvl(S, s);
  const card = (m, i) => {
    const qs = (m.pre ? m.pre.split(',') : []).filter(k => !S.done.has('QUEST:' + k)).map(k => (DB['QUEST:' + k] || {}).name || k);
    const rq = Object.entries(m.req || {}).filter(([k, v]) => lvl(S, k) < v).map(([k, v]) => `${v} ${SKILL_LABEL(k)}`);
    const need = [m.from > 1 ? `<em class="${cur >= m.from ? 'rw-ok' : 'rw-bad'}">${m.from} ${esc(sk)}</em>` : '', ...qs.concat(rq).map(x => `<em class="rw-bad">${esc(x)}</em>`)].filter(Boolean).join(' &middot; ');
    return `<div role="button" tabindex="0" class="rw-card${i === 0 ? ' on' : ''}${m.farm ? ' rw-crit' : ''}${cur >= m.from && !qs.length && !rq.length ? '' : ' rw-locked'}" data-i="${i}" data-grp="m"${m.code ? ` title="${esc(m.code)}"` : ''}>
      <span class="rw-sw"></span><span class="rw-ic${m.sprites.length > 2 ? ' rw-many' : ''}">${m.sprites.map(n => `<img src="${n.startsWith('http') ? n : spriteUrl(n)}" alt="" onerror="this.style.visibility='hidden'">`).join('')}</span>
      <b>${esc(m.label)}</b><span class="rw-d">${esc(m.desc)}${need ? `<br>${need}` : ''}</span></div>`;
  };
  const main = ms.filter(m => !m.farm), farms = ms.filter(m => m.farm);
  $('#rwTitle').textContent = `Train ${sk}`;
  $('#rwModal .osw').classList.add('osw-skw');
  $('#rwModal .osw').classList.remove('osw-acq', 'acq-wide');
  $('#rwModal .osw').classList.remove('rw-few');
  /* the cards' column is as wide as its cards (2 to 4 across): the rest goes to the route and methods */
  /* only the default method: no method to pick, so the goal card is the whole choice (it says what trains it) */
  const solo = ms.length === 1;
  const nowM = s === 'HITPOINTS' ? null : bestMethod(s, cur, S, opts()), soloM = nowM ? methLabel(nowM, opts()) : 'Trained with combat';
  $('#rwModal .osw').style.setProperty('--skc', farms.length ? 4 : solo ? 1 : Math.max(2, Math.min(4, main.length + 1)));
  $('#rwTicon').src = iconUrl(s);
  const what = ms.length === 1 ? 'Pick a goal' : 'Pick a goal and a method';
  $('#rwHint').textContent = settings.autofill || pickTo ? `${what}. Training is split at milestones; quests are added when they save time.` : `${what}: adds a single task.`;
  /* the goal card starts the methods' row: Goal over it, Method over the rest */
  $('#rwBody').innerHTML = `<div class="rw-grid sk-cards"><div class="rw-head rw-h1">Goal</div>${solo ? '' : '<div class="rw-head rw-h3">Method <span>one picked</span></div>'}
    <div class="rw-card rw-fixed on rw-goal"><span class="rw-ic"><img src="${iconUrl(s)}" alt=""></span><b>${esc(sk)} Level</b><span class="rw-d">${solo ? `<em class="rw-ok">${esc(soloM)}</em>` : `Now ${cur} at the end of your list`}</span>
      <input type="number" class="rw-lvlbox" id="skLvl" min="2" max="99" value="${Math.min(99, cur + 10)}"></div>
    ${solo ? '' : main.map(m => card(m, ms.indexOf(m))).join('')}
    ${farms.length ? `<div class="rw-head">Hunter Farm <span>trains on one creature until the goal, for its loot</span></div>${farms.map(m => card(m, ms.indexOf(m))).join('')}` : ''}</div>`;
  $('#rwBody').onclick = ev => {
    if(ev.target.closest('input')) return;
    const c = ev.target.closest('.rw-card[data-grp]'); if(!c) return;
    $$('#rwBody .rw-card[data-grp]').forEach(x => x.classList.toggle('on', x === c));
    $('#rwGo').textContent = 'Add Task';
  };
  $('#rwBody').onkeydown = ev => { if((ev.key === 'Enter' || ev.key === ' ') && ev.target.classList.contains('rw-card')){ ev.preventDefault(); ev.target.click(); } };
  $('#rwBody').oninput = null;
  $('#rwGo').disabled = false; $('#rwGo').textContent = 'Add Task';
  rwCb = () => {
    const v = Math.max(2, Math.min(99, parseInt($('#skLvl').value, 10) || cur + 1));
    const m = ms[+(($('#rwBody .rw-card[data-grp].on') || {}).dataset || {}).i || 0];
    closeModal('#rwModal');
    addSkillGoal(s, v, m);
  };
  openModal('#rwModal');
}
/* The Acquire window: one row per item (sprite, name with every gatherable item suggested, Min and Max),
   how the bot gets it and whether this account can yet. The bot gathers when the item drops below Min and
   stops at Max; rows are joined with & into one task (items from the same source, such as one shop) */
const ACQ_HOW = [['HERBLORE', 'Cleaned or mixed'], ['FLETCHING', 'Fletched'], ['CRAFTING', 'Crafted'], ['SMITHING', 'Smelted or smithed'],
  ['COOKING', 'Cooked'], ['WOODCUTTING', 'Chopped'], ['MINING', 'Mined']];
/* the gatherable item a typed name means: case, apostrophes and extra spaces ignored (chef's hat = Chefs hat) */
const acqKey = name => { const n = cleanName(name).toLowerCase(); return n ? Object.keys(ACQUIRE_ITEMS).find(k => acquireName(k).toLowerCase() === n) || null : null; };
/* what can be typed in an item name: letters, digits, spaces and brackets (Guam potion (unf)); an apostrophe,
   comma, & or - would break the task or name no item, so they never get in */
const acqTidy = v => v.replace(/[^A-Za-z0-9 ()]/g, '').replace(/^\s+/, '').replace(/\s{2,}/g, ' ').toLowerCase().replace(/^[a-z]/, c => c.toUpperCase());
/* (a capital first letter and the rest lowercase, as every bot item name and wiki sprite file is: iron ORE -> Iron ore) */
/* items the bot doesn't buy or make with a skill */
const ACQ_HOW_ITEM = {'Dragon bones':'Blue dragons, Taverley Dungeon', 'Soda ash':'Giant seaweed cooked first, then bought',
  'Raw chicken':"Bought from Wydin's Food Store, Port Sarim", 'Raw beef':"Bought from Wydin's Food Store, Port Sarim",
  'Raw rat meat':'Killing a giant rat', 'Raw bear meat':'Killing a bear'};
function acqInfo(name, S){
  const n = name.trim().toLowerCase();
  if(!n) return {cls:'', txt:'Type an item, or pick one from the list'};
  if(NOT_BUYABLE[n]) return {cls:'rw-bad', txt:`Can't be gathered: ${NOT_BUYABLE[n]}`};
  const key = acqKey(n);
  if(!key) return {cls:'acq-unk', txt:'Not an item the bot can gather: pick one from the list'};
  const d = ACQUIRE_ITEMS[key], how = ACQ_HOW_ITEM[key] || (ACQ_HOW.find(([sk]) => d.req[sk]) || [null, 'Bought from a shop'])[1];
  const from = (MADE_FROM[key] || []).map(m => m[0].toLowerCase()), made = from.length ? ` from ${from.length > 1 ? `${from.slice(0, -1).join(', ')} and ` : ''}${from[from.length - 1]}` : '';
  const need = Object.entries(d.req).filter(([sk, v]) => v > 1).map(([sk, v]) => `<em class="${lvl(S, sk) >= v ? 'rw-ok' : 'rw-bad'}">${skillImg(sk)}${v}</em>`)
    .concat(d.pre.map(k => `<em class="${S.done.has(k) ? 'rw-ok' : 'rw-bad'}">${esc(DB[k] ? DB[k].name : k)}</em>`));
  return {cls:canAcquire(key, S) ? 'acq-ok' : 'acq-no', txt:`${how}${made}${need.length ? ': ' + need.join(' ') : ''}`, key};
}
/* Every item the supported quests need that the bot's ACQUIRE can gather: its total over every quest (the
   quest cape's worth) and the quests that use it. Items it can't gather (milk, eggs, coins) are left out */
let QI_CACHE = null;
function questItemList(){
  if(QI_CACHE) return QI_CACHE;
  const m = new Map();
  for(const [id, its] of Object.entries(IRON_QUEST_ITEMS)){
    const q = DB['QUEST:' + id];
    if(!q) continue;
    for(const it of its){
      if(!ACQUIRE_ITEMS[it.name] || NOT_BUYABLE[acquireName(it.name).toLowerCase()]) continue;
      const nm = acquireName(it.name), tool = TOOL_ITEMS.has(it.name);
      const x = m.get(nm) || {key:it.name, name:nm, total:0, quests:[], tool};
      /* a tool is kept, so one does for every quest; anything else is used up and adds up */
      x.total = tool ? Math.max(x.total, it.qty) : x.total + it.qty;
      x.quests.push(`${q.name}${it.qty > 1 ? ' ×' + it.qty : ''}`);
      m.set(nm, x);
    }
  }
  QI_CACHE = [...m.values()].sort((a, b) => a.name.localeCompare(b.name));
  QI_CACHE.left = new Set(Object.values(IRON_QUEST_ITEMS).flat().map(x => acquireName(x.name))).size - QI_CACHE.length;
  return QI_CACHE;
}
/* Skilling materials: what the bot gathers by skill (logs, ores, bars, jewellery, bows, herbs and potions,
   fish) and the supplies it buys for training (runes, seeds, glass, feathers, vials), by group */
const SM_GROUPS = [['WOODCUTTING', 'Logs'], ['MINING', 'Ores'], ['SMITHING', 'Bars'], ['CRAFTING', 'Crafting'], ['FLETCHING', 'Bows'],
  ['HERBLORE', 'Herbs and potions'], ['COOKING', 'Food']];
const SM_EXTRA = {Runes:/ rune$/, Meat:/^Raw (chicken|beef|rat meat|bear meat)$/, Fish:/^Raw |^(Swordfish|Lobster)$/, Bones:/^Dragon bones$/, Seeds:/ seed$/,
  Supplies:/^(Molten glass|Soda ash|Feather|Fishing bait|Vial of water|Eye of newt|Steel nails|Compost|Bucket of water|Jug of water|Bow string|Oak longbow|Willow longbow)$/};
let SM_CACHE = null;
function skillMatList(){
  if(SM_CACHE) return SM_CACHE;
  const out = [], seen = new Set();
  for(const [key, d] of Object.entries(ACQUIRE_ITEMS)){
    const name = acquireName(key);
    if(seen.has(name) || NOT_BUYABLE[name.toLowerCase()]) continue;
    let grp = (ACQ_HOW.find(([sk]) => d.req[sk]) || [])[0];
    grp = grp ? SM_GROUPS.find(([sk]) => sk === grp)[1] : (Object.entries(SM_EXTRA).find(([, re]) => re.test(key)) || [])[0];
    if(!grp) continue;
    const sk = (ACQ_HOW.find(([k]) => d.req[k]) || [])[0];
    seen.add(name);
    out.push({key, name, grp, lvl:sk ? d.req[sk] : 0, sk, total:/ rune$/.test(key) ? 1000 : 100});
  }
  const order = SM_GROUPS.map(g => g[1]).concat(Object.keys(SM_EXTRA));
  SM_CACHE = out.sort((a, b) => order.indexOf(a.grp) - order.indexOf(b.grp) || a.lvl - b.lvl || a.name.localeCompare(b.name));
  return SM_CACHE;
}
function openAcquire(seed){
  const S = sim.end, o = $('#rwModal .osw');
  o.classList.remove('osw-skw', 'rw-few', 'acq-wide'); o.classList.add('osw-acq');
  $('#rwTitle').textContent = 'Acquire Items';
  $('#rwTicon').src = spriteUrl(TASK_SPRITES.ACQUIRE);
  $('#rwHint').textContent = 'Mostly for ironmen and HC Worlds: the bot gathers an item when you have fewer than Min, until you have Max.';
  const names = [...new Set(Object.keys(ACQUIRE_ITEMS).map(acquireName))].sort();
  let qiOpen = null, qiFind = '', untouched = !seed;
  const rows = (seed || 'Oak logs,50-800').split('&').map(part => {
    const m = part.match(/^(.*?),\s*(\d+)\s*-\s*(\d+)\s*$/);
    return m ? {name:m[1].trim(), min:+m[2], max:+m[3]} : {name:part.trim(), min:1, max:1};
  });
  const rowHtml = (r, i) => `<div class="acq-row" data-i="${i}">
      <span class="acq-ic"><img alt="" src="${spriteSrc('ACQUIRE', 'ACQUIRE:' + (acqKey(r.name) || r.name))}" onerror="this.style.visibility='hidden'" onload="this.style.visibility=''"></span>
      <div class="acq-name"><input class="modal-input acq-in" list="acqItems" value="${esc(r.name)}" placeholder="Item name" spellcheck="false"><span class="acq-how"></span></div>
      <label class="acq-num"><span>Min</span><input type="number" class="rw-lvlbox rw-wide acq-min" min="1" max="99999" value="${r.min}"></label>
      <span class="acq-arrow">&#9654;</span>
      <label class="acq-num"><span>Max</span><input type="number" class="rw-lvlbox rw-wide acq-max" min="1" max="99999" value="${r.max}"></label>
      <button class="acq-x" title="Remove this item"${rows.length > 1 ? '' : ' disabled'}>&#10005;</button></div>`;
  const draw = () => {
    $('#rwBody').innerHTML = `<datalist id="acqItems">${names.map(n => `<option value="${esc(n)}">`).join('')}</datalist>
      <div class="acq-cards">${[['quest', 'Quest Items', ['Quest_List_tab_icon', 'Quest_point_cape'], `Every item the ${Object.keys(QUEST_ITEMS).length} supported quests need that the bot can gather`],
        ['skill', 'Skilling Materials', ['Magic_logs'], 'Logs, ores, bars, herbs, potions, bows, fish, runes and other supplies the bot can gather']].map(([id, nm, sp, d]) =>
        `<div role="button" tabindex="0" class="rw-card acq-qcard${qiOpen === id ? ' on' : ''}" data-src="${id}"><span class="rw-sw"></span>
        <span class="rw-ic">${sp.map(x => `<img src="${spriteUrl(x)}" alt="">`).join('')}</span>
        <span class="acq-qtxt"><b>${nm}</b><span class="rw-d">${d}</span></span><span class="acq-qarrow">${qiOpen === id ? '&#9650;' : '&#9660;'}</span></div>`).join('')}</div>
      ${qiOpen ? `<div class="acq-qpanel"><div class="acq-qbar"><input class="modal-input acq-qfind" id="qiFind" placeholder="${qiOpen === 'quest' ? 'Search items or quests (e.g. rope, dragon slayer)' : 'Search materials or skills (e.g. yew, herblore)'}" value="${esc(qiFind)}" spellcheck="false">
        <span class="acq-qcount" id="qiCount"></span></div><div class="acq-qgrid" id="qiGrid"></div>
        <div class="acq-qnote">${qiOpen === 'quest' ? `Adds the item as 1 to its total for every quest (the quest cape's worth; a tool just once). ${questItemList().left} quest items the bot can't gather (milk, eggs, coins) aren't listed.`
          : 'Adds the material as 1 to 100 (runes 1 to 1,000): change Max to how many you want. A red dot: this account can\'t gather it yet at the end of the list.'}</div></div>` : ''}
      <div class="acq-how-to"><span><b>Below Min</b> the task starts</span><span class="acq-arrow">&#9654;</span><span><b>Up to Max</b> it gathers</span><span class="acq-sep"></span><span>e.g. Min 20, Max 100: under 20 oak logs, it gathers back to 100</span></div>
      <div class="acq-list">${rows.map(rowHtml).join('')}</div>
      <button class="osw-btn acq-add">+ Add An Item <small>from the same source, such as one shop</small></button>
      <div class="acq-code"><span>Task</span><code id="acqCode"></code></div><div class="acq-msg" id="acqMsg"></div>`;
    refresh();
    if(qiOpen) grid();
  };
  const grid = () => {
    const f = qiFind.trim().toLowerCase(), quest = qiOpen === 'quest', all = quest ? questItemList() : skillMatList();
    const list = !f ? all : all.filter(x => x.name.toLowerCase().includes(f)
      || (quest ? x.quests.some(q => q.toLowerCase().includes(f)) : x.grp.toLowerCase().includes(f) || (x.sk && SKILL_LABEL(x.sk).toLowerCase().includes(f))));
    const have = new Set(rows.map(r => acqKey(r.name)).filter(Boolean).map(acquireName));
    let last = '';
    $('#qiGrid').innerHTML = list.map(x => {
      const ok = canAcquire(x.key, sim.end), d = ACQUIRE_ITEMS[x.key];
      const need = ok || !d ? '' : Object.entries(d.req).filter(([k, v]) => v > 1 && lvl(sim.end, k) < v).map(([k, v]) => `${v} ${SKILL_LABEL(k)}`)
        .concat(d.pre.filter(k => !sim.end.done.has(k)).map(k => DB[k] ? DB[k].name : k)).join(', ');
      const head = !quest && x.grp !== last ? `<div class="acq-qhead">${esc(last = x.grp)}</div>` : '';
      const tip = quest ? `${x.name}: ${x.total} for every quest${x.tool ? ' (a tool, kept)' : ''}\n${x.quests.join(', ')}` : `${x.name}${x.sk ? `: ${x.lvl} ${SKILL_LABEL(x.sk)}` : ''}`;
      return `${head}<div role="button" tabindex="0" class="acq-qi${have.has(x.name) ? ' on' : ''}${ok ? '' : ' acq-qlock'}" data-k="${esc(x.name)}" title="${esc(tip + (need ? '\nNeeds ' + need : ''))}">
        <span class="acq-qimg"><img loading="lazy" src="${spriteSrc('ACQUIRE', 'ACQUIRE:' + x.key)}" alt="" onerror="this.style.visibility='hidden'"></span>
        <span class="acq-qn">${esc(x.name)}</span><span class="acq-qq">${quest ? '&times;' + x.total : x.sk && x.lvl > 1 ? `${skillImg(x.sk)}${x.lvl}` : '&nbsp;'}</span></div>`;
    }).join('') || '<div class="acq-qnone">Nothing matches</div>';
    $('#qiCount').textContent = `${list.length} of ${all.length}`;
  };
  const read = () => $$('#rwBody .acq-row').forEach((el, i) => {
    const r = rows[i];
    const inp = el.querySelector('.acq-in'), t = acqTidy(inp.value);
    if(t !== inp.value){ const c = Math.max(0, (inp.selectionStart || 0) - (inp.value.length - t.length)); inp.value = t; try{ inp.setSelectionRange(c, c); }catch(_){} }
    r.name = t.trim();
    r.min = Math.max(1, parseInt(el.querySelector('.acq-min').value, 10) || 1);
    r.max = Math.max(r.min, parseInt(el.querySelector('.acq-max').value, 10) || r.min);
  });
  /* an item a quest unlocks (dragon bones: Dragon Slayer I) can't be added until the list gets there */
  const locked = k => { const d = ACQUIRE_ITEMS[k]; return !!(d && d.pre.length && !canAcquire(k, S)); };
  const good = r => { const k = acqKey(r.name); return k && !NOT_BUYABLE[acquireName(k).toLowerCase()] && !locked(k) ? k : null; };
  const raw = () => 'ACQUIRE:' + rows.filter(r => r.name).map(r => `${acquireName(good(r) || r.name)},${r.min}-${r.max}`).join('&');
  const refresh = () => {
    read();
    $$('#rwBody .acq-row').forEach((el, i) => {
      const r = rows[i], inf = acqInfo(r.name, S), img = el.querySelector('.acq-ic img');
      const src = spriteSrc('ACQUIRE', 'ACQUIRE:' + (acqKey(r.name) || r.name || 'x'));
      if(r.name && img.getAttribute('src') !== src) img.src = src;
      img.style.visibility = r.name ? '' : 'hidden';
      el.className = `acq-row ${inf.cls}`;
      el.querySelector('.acq-how').innerHTML = inf.txt;
      const mx = el.querySelector('.acq-max');
      mx.classList.toggle('acq-warn', (parseInt(mx.value, 10) || 0) < r.min);
    });
    const named = rows.filter(r => r.name), bad = named.filter(r => !good(r)).length, lockedN = named.filter(r => acqKey(r.name) && locked(acqKey(r.name))).length;
    const ok = named.length && !bad;
    $('#acqCode').textContent = named.length ? raw() : 'ACQUIRE:';
    $('#acqCode').classList.toggle('acq-badcode', !!bad);
    $('#acqMsg').textContent = !named.length ? 'Name an item to gather' : lockedN === bad && bad ? `Your list doesn't meet ${bad === 1 ? 'this item\'s' : 'these items\''} requirements yet: add those first` : bad ? `${bad === 1 ? 'One item isn\'t' : bad + ' items aren\'t'} one the bot can gather: pick from the list` : '';
    $('#rwGo').disabled = !ok;
    $('#rwGo').textContent = rows.filter(r => r.name).length > 1 ? `Add Task (${rows.filter(r => r.name).length} Items)` : 'Add Task';
  };
  $('#rwBody').oninput = ev => {
    if(ev.target.id === 'qiFind'){ qiFind = ev.target.value; grid(); return; }
    untouched = false; refresh(); if(qiOpen) grid();
  };
  $('#rwBody').onkeydown = ev => { if((ev.key === 'Enter' || ev.key === ' ') && ev.target.matches('.acq-qcard,.acq-qi')){ ev.preventDefault(); ev.target.click(); } };
  $('#rwBody').onchange = ev => {
    if(!ev.target.classList.contains('acq-in')) return;
    const k = acqKey(ev.target.value);
    if(k && ev.target.value !== acquireName(k)){ ev.target.value = acquireName(k); refresh(); }
  };
  $('#rwBody').onclick = ev => {
    const qc = ev.target.closest('.acq-qcard');
    if(qc){ read(); qiOpen = qiOpen === qc.dataset.src ? null : qc.dataset.src; qiFind = ''; o.classList.toggle('acq-wide', !!qiOpen); draw(); if(qiOpen) setTimeout(() => $('#qiFind') && $('#qiFind').focus(), 20); return; }
    const qi = ev.target.closest('.acq-qi');
    if(qi){
      read();
      if(qi.classList.contains('acq-qlock') && locked(acqKey(qi.dataset.k)) && !rows.some(r => acqKey(r.name) === acqKey(qi.dataset.k))) return;
      const it = (qiOpen === 'quest' ? questItemList() : skillMatList()).find(x => x.name === qi.dataset.k), at = rows.findIndex(r => { const k = acqKey(r.name); return k && acquireName(k) === it.name; });
      if(at >= 0){ rows.splice(at, 1); if(!rows.length) rows.push({name:'', min:1, max:1}); }
      else {
        /* the example row (Oak logs) or an empty one is used first */
        if(untouched){ rows.length = 0; untouched = false; }
        const blank = rows.findIndex(r => !r.name);
        const row = {name:it.name, min:1, max:it.total};
        if(blank >= 0) rows[blank] = row; else rows.push(row);
      }
      const y = $('#qiGrid').scrollTop;
      draw();
      $('#qiGrid').scrollTop = y;
      return;
    }
    if(ev.target.closest('.acq-add')){ read(); rows.push({name:'', min:1, max:100}); draw(); const ins = $$('#rwBody .acq-in'); ins[ins.length - 1].focus(); return; }
    const x = ev.target.closest('.acq-x');
    if(x && rows.length > 1){ read(); rows.splice(+x.closest('.acq-row').dataset.i, 1); draw(); }
  };
  rwCb = () => {
    read();
    const named = rows.filter(r => r.name);
    if(!named.length || named.some(r => !good(r))) return;
    const v = raw();
    closeModal('#rwModal');
    planAndInsert({acts:[{key:'ACQUIRE', raw:v, why:`Goal: ${rows.filter(r => r.name).map(r => r.name).join(', ')}`}], label:'Acquire items'});
  };
  draw();
  openModal('#rwModal');
  setTimeout(() => { const i = $('#rwBody .acq-in'); if(i){ i.focus(); i.select(); } }, 30);
}
/* a skill goal with the picked method: Default plans it as usual; any other forces that method alone, after its
   quests (The Feud for blackjacking, Eagles' Peak for box traps; below its level the default method gets there
   first) */
function addSkillGoal(s, v, m){
  const auto = settings.autofill || !!pickTo;
  if(s === 'HITPOINTS' && !auto){ toast('Hitpoints has no backend task; turn Autofill on to train it through combat'); return; }
  if(!m || !m.id){ planAndInsert({skills:[{skill:s, level:v, why:`Goal: ${v} ${SKILL_LABEL(s)}`}], label:`${SKILL_LABEL(s)} ${v}`}); return; }
  if(v <= m.from){ toast(`${m.label} needs ${m.from} ${SKILL_LABEL(s)}: pick a goal above ${m.from}`, 'warn'); return; }
  const why = `Goal: ${v} ${SKILL_LABEL(s)} (${m.label})`;
  const targets = (m.pre ? m.pre.split(',') : []).map(k => 'QUEST:' + k).filter(k => DB[k] && !sim.end.done.has(k)).map(key => ({key, why:`${m.label} needs ${DB[key].name}`}));
  if(!auto){
    const fm = METHOD_BY_ID[m.id];
    pushUndo(); tasks.push({raw:fm.raw.replace('{L}', v), why}); highlightIdx = tasks.length - 1; renderAll();
    toast(`Added ${SKILL_LABEL(s)} ${v} (${m.label})`); return;
  }
  planAndInsert({targets, skills:[{skill:s, level:v, why, forced:m.id}], label:`${SKILL_LABEL(s)} ${v} (${m.label})`});
}

/* ---------------- Modals ---------------- */
function openModal(sel){ $(sel).classList.remove('modal-hidden'); }
function closeModal(sel){ $(sel).classList.add('modal-hidden'); }
let paramCb = null;
function openParam({title, desc, kind, value, options, subs, onOk}){
  $('#paramTitle').textContent = title;
  $('#paramDesc').textContent = desc || '';
  const wrap = $('#paramField');
  if(kind === 'level' || kind === 'number'){
    const extra = options ? `<select id="paramOpt" class="modal-input"><option value="">Use level</option>${options.map(x => `<option>${x}</option>`).join('')}</select>` : '';
    wrap.innerHTML = `<label class="modal-label">${kind === 'level' ? 'Target level' : 'Target'}</label><input id="paramInput" class="modal-input" type="number" min="1" max="${kind === 'level' ? 99 : 99999}" value="${esc(value)}">${extra}`;
    /* a skill's subtasks (the backend's suffix after the level): the default lets the bot pick by level */
    if(subs && subs.length){
      const S = sim.end;
      wrap.innerHTML += `<label class="modal-label sub-label">Subtask</label><div class="sub-opts" id="paramSubs">
        <button type="button" class="sub-opt on" data-sub=""><b>Default</b><span>The bot picks the method by level</span></button>
        ${subs.map(x => {
          const need = [x.from > 1 ? `${x.from}+` : '', ...(x.pre ? x.pre.split(',').filter(k => !S.done.has('QUEST:' + k)).map(k => (DB['QUEST:' + k] || {}).name || k) : [])].filter(Boolean);
          return `<button type="button" class="sub-opt" data-sub="${x.id}"><b>${esc(x.label)} <code>:${x.suffix}</code></b><span>${esc(x.desc)}${need.length ? ` <em>(${esc(need.join(', '))})</em>` : ''}</span></button>`;
        }).join('')}</div>`;
      $('#paramSubs').addEventListener('click', e => {
        const b = e.target.closest('.sub-opt'); if(!b) return;
        $$('#paramSubs .sub-opt').forEach(x => x.classList.toggle('on', x === b));
      });
    }
  } else if(kind === 'option'){
    wrap.innerHTML = `<label class="modal-label">Option</label><select id="paramInput" class="modal-input">${options.map(x => `<option ${x === value ? 'selected' : ''}>${x}</option>`).join('')}</select>`;
  } else {
    wrap.innerHTML = `<label class="modal-label">Value</label><input id="paramInput" class="modal-input" type="text" value="${esc(value)}">`;
  }
  paramCb = () => {
    const opt = $('#paramOpt') && $('#paramOpt').value;
    let v = opt || $('#paramInput').value.trim();
    if(!v) return;
    if(kind === 'level' && !opt){ v = Math.max(1, Math.min(99, parseInt(v, 10) || 1)); }
    const subBtn = $('#paramSubs .sub-opt.on');
    closeModal('#paramModal');
    onOk(v, subBtn ? subBtn.dataset.sub : '');
  };
  openModal('#paramModal');
  setTimeout(() => { const i = $('#paramInput'); i.focus(); if(i.select) i.select(); }, 20);
}

let editIdx = -1;
function reqPreview(raw, S){
  const p = parseRaw(raw);
  if(p.entry && p.kind !== 'STARTER'){
    /* the account's own requirements (main account rules), then a line of the ironman ones */
    const chips = reqChips(p.entry, S, 0, {mode:'main'});
    const pres = p.entry.pre.map(k => `<span class="chip ${S.done.has(k) ? 'ok' : 'bad'}">${esc(DB[k].name)}</span>`).join('');
    const iron = ironReqs(p.entry, S).map(x => x.html).join('');
    return `<div class="req-line">${(chips + pres) || 'No requirements.'}</div>${iron ? `<div class="req-line req-iron" title="Ironman requirements">${ironHelm()}${iron}</div>` : ''}`;
  }
  if(p.kind === 'SKILL' && p.skill && p.level){
    return `Currently ${lvl(S, p.skill)} ${SKILL_LABEL(p.skill)}, training to ${p.level}.`;
  }
  return 'No requirements known for this task.';
}
/* What only an ironman needs for a task: the quest's ironman levels and quests, quests that unlock its
   items, and the levels to gather its items itself (15 Mining for Doric's iron ore, the item in the title) */
function ironReqs(e, S){
  const chip = (ok, label, title) => ({ok, html:`<span class="chip ${ok ? 'ok' : 'bad'}"${title ? ` title="${esc(title)}"` : ''}>${ok ? '&#10003; ' : ''}${label}</span>`});
  const out = [];
  for(const [k, v] of Object.entries(e.ireq || {})) if(SKILLS.includes(k)) out.push(chip(lvl(S, k) >= v, `${skillImg(k)}${v}`, 'Ironman requirement'));
  const qs = [...new Set((e.ipre || []).concat(typeof gatherPre === 'function' ? gatherPre(e) : []))];
  for(const k of qs) out.push(chip(S.done.has(k), esc(DB[k] ? DB[k].name : k), 'Ironman: needed for its items'));
  if(typeof gatherNeeds === 'function') for(const g of gatherNeeds(e, S, opts({mode:'iron', gatherReqs:true})))
    if(!(e.ireq || {})[g.skill]) out.push(chip(false, `${skillImg(g.skill)}${g.need}`, `To gather ${g.gather}`));
  return out;
}
/* The quest's items the bot has no way to acquire, in red: on Ironman and Hardcore (the Total Level Goal window lends
   the settings of its own account type, so its list goes by that) */
const noAcqText = e => noAcquire(e).map(x => `<span${x.why ? ` title="${esc(x.why)}"` : ''}>${esc(x.name)}${x.qty > 1 ? ` &times;${x.qty}` : ''}</span>`).join(', ');
const ironHelm = () => `<img class="req-helm" src="${spriteUrl('Ironman_helm')}" alt="Ironman" onerror="this.style.visibility='hidden'">`;
function openEdit(i, L = MAIN_LIST){
  onList = L;
  const tasks = L.tasks, sim = L.sim;
  editIdx = i;
  $('#editInput').value = tasks[i].raw;
  $('#editWhy').value = tasks[i].why || '';
  $('#editReqs').innerHTML = reqPreview(tasks[i].raw, sim.states[i]);
  openModal('#editModal');
  setTimeout(() => { $('#editInput').focus(); $('#editInput').select(); }, 20);
}
function saveEdit(){
  const v = $('#editInput').value.trim();
  if(!v || editIdx < 0) return;
  const L = onList, tasks = L.tasks, sim = L.sim;
  const bad = settings.defPure && pureReason(v, sim.states[editIdx] || sim.end);
  if(bad){ pureToast(titleText(parseRaw(v)), bad); return; }
  L.undo();
  tasks[editIdx] = {raw:v, why:$('#editWhy').value.trim(), uid:tasks[editIdx].uid};
  L.highlight = editIdx;
  closeModal('#editModal');
  L.render();
}
let insertAt = 0;
function openInsert(i, dir, L = MAIN_LIST){
  if(needLamps()) return;
  onList = L;
  insertAt = dir === 'above' ? i : i + 1;
  $('#insertTitle').textContent = `Insert task ${dir === 'above' ? 'above' : 'below'} #${i + 1}`;
  $('#insertInput').value = '';
  $('#insertNote').textContent = !L.main ? 'Only this task is inserted. If it is missing something, its card has a Fix here button.' : settings.autofill ? 'Autofill is on: missing prerequisites and training are inserted with it.' : 'Autofill is off: only this task is inserted.';
  $('#insertReqs').innerHTML = 'Type a task to see its requirements.';
  openModal('#insertModal');
  setTimeout(() => $('#insertInput').focus(), 20);
}
function confirmInsert(wild = false){
  const raw = $('#insertInput').value.trim();
  if(!raw) return;
  const L = onList, p = parseRaw(raw);
  const bad = settings.defPure && pureReason(raw, L.sim.states[insertAt] || L.sim.end);
  if(bad){ pureToast(titleText(p), bad); return; }
  closeModal('#insertModal');
  if(!wild && p.entry && dangerCard([p.key], p.entry.name, () => confirmInsert(true))) return;
  if(L.main && settings.autofill){
    if(p.entry && (p.kind === 'QUEST' || p.kind === 'DIARY' || p.kind === 'MILESTONE')){ planAndInsert({targets:[{key:p.key, raw, why:''}], label:p.entry.name, at:insertAt, allowWild:wild}); return; }
    if(p.kind === 'SKILL' && p.skill && p.level){ planAndInsert({skills:[{skill:p.skill, level:p.level, why:`Goal: ${p.level} ${SKILL_LABEL(p.skill)}`}], label:titleText(p), at:insertAt}); return; }
    if(p.kind === 'ACTIVITY'){ planAndInsert({acts:[{key:p.key, raw, why:''}], label:p.entry.name, at:insertAt}); return; }
  }
  /* no second copy: one already earlier in the list stays; one later is replaced by this earlier one */
  const k = taskSig(raw), at = k === null ? -1 : L.tasks.findIndex(t => taskSig(t.raw) === k);
  if(at >= 0 && at < insertAt){ toast(`${titleText(p)} is already in the list (task ${at + 1})`); return; }
  L.undo();
  L.tasks.splice(insertAt, 0, {raw, why:''});
  L.tasks = dedupeList(L.tasks);
  L.highlight = insertAt;
  L.render();
}

/* Import / export */
function parseLines(text){
  return text.split(/\r?\n/).map(l => l.trim()).filter(l => l && !l.startsWith('#') && !l.startsWith('//'))
    .map(l => l.replace(/^[-*]\s+/, '').replace(/^:\w+:\s*/, '').replace(/\s+-\s+(QUEST|DIARY|SKILL)/, ' $1').trim())
    .map(l => { const a = l.match(/(ACQUIRE:.+)$/i); if(a) return fixAcquireRaw(a[1].trim());   /* item names have spaces */
      const m = l.match(/((?:QUEST|DIARY|SKILL|MINIGAME|REPEATING|MILESTONE|HUNTER_FARM|SLAYER_FARM):[^\s]+)/i); return m ? m[1] : l; });
}
function doImport(mode){
  if(needLamps()){ closeModal('#importModal'); return; }
  const lines = parseLines($('#importText').value);
  if(!lines.length){ toast('Paste a task list first'); return; }
  pushUndo();
  let list = lines.map(raw => ({raw, why:''}));
  let left = 0;
  if(settings.defPure){
    /* a pure list takes no Defence tasks */
    const S0 = mode === 'replace' ? startState() : sim.end, n = list.length;
    list = list.filter(t => !pureReason(t.raw, S0));
    left = n - list.length;
  }
  /* duplicates are removed, the earliest copy kept (appended tasks already in the list are left out) */
  const all = mode === 'replace' ? list : tasks.concat(list), deduped = dedupeList(all), dups = all.length - deduped.length;
  let loaded = list.filter(t => deduped.includes(t)).length;
  /* appended: one gather per item over both lists (joinGathers) */
  let joined = 0;
  if(mode !== 'replace' && tasks.length){
    const own = new Set(tasks), kept = new Set(deduped);
    const r = joinGathers(deduped, startState(), opts(), {at:deduped.filter(t => own.has(t)).length, left:list.filter(t => !kept.has(t)), wet:sailThenGather(tasks) + sailThenGather(list)});
    tasks = r.list; joined = r.joined; loaded = Math.max(0, loaded - joined);
  } else tasks = deduped;
  if(mode === 'replace') resetViews();
  closeModal('#importModal');
  renderAll();
  toast(`Loaded ${loaded} task${loaded === 1 ? '' : 's'}${dups ? `; ${dups} duplicate${dups === 1 ? '' : 's'} removed (the earliest copy kept)` : ''}${joined ? `; ${joined} repeat gather${joined === 1 ? '' : 's'} joined into the first one of ${joined === 1 ? 'its' : 'their'} item` : ''}${left ? `; ${left} left out (they give or need Defence XP, and Pure is on)` : ''}`, left ? 'warn' : '');
}
/* a list's tasks as text (the main list's, or the one given) */
function openExport(list){
  $('#exportText').value = (Array.isArray(list) ? list : tasks).map(t => t.raw).join('\n');
  openModal('#exportModal');
}

/* Context menu */
let ctxIdx = -1;
function openCtx(e, i, L = MAIN_LIST){
  onList = L;
  ctxIdx = i;
  const m = $('#ctxMenu');
  m.style.display = 'block';
  const w = 210, h = 170;
  let x = e.clientX, y = e.clientY;
  if(x + w > innerWidth) x = innerWidth - w - 8;
  if(y + h > innerHeight) y = innerHeight - h - 8;
  m.style.left = x + 'px'; m.style.top = y + 'px';
}
function closeCtx(){ $('#ctxMenu').style.display = 'none'; }

/* A skill's training methods for the account type: level range, method and XP per hour, one row per
   method (its level brackets joined), the one the plan uses now marked; locked ones show what they need.
   Then the skill's subtasks (the backend suffixes picked when the skill is added). */
const kXp = n => n >= 1000 ? (n % 1000 ? (n / 1000).toFixed(1) : n / 1000) + 'k' : String(n);
function methodCard(s){
  const S = sim.end, o = opts(), l = lvl(S, s), cur = bestMethod(s, l, S, o);
  if(s === 'HITPOINTS') return '<div class="mc-none">Trained with combat (a third of the combat XP)</div>';
  const rows = [];
  for(const m of METHODS[s] || []){
    /* every method shows on every account type: one only the other type uses is tagged with it */
    const own = methRate(m, o), r = own || (o.mode === 'iron' ? m.rate : m.irate);
    if(!r) continue;
    const other = own ? '' : o.mode === 'iron' ? 'Main' : 'Ironman';
    const alt = isAlt(m, o), lbl = methLabel(m, o), last = rows[rows.length - 1];
    if(last && last.lbl === lbl && last.alt === alt && last.other === other && last.to === m.from){ last.to = m.to; last.lo = Math.min(last.lo, r); last.hi = Math.max(last.hi, r); last.ms.push(m); continue; }
    rows.push({lbl, alt, other, from:m.from, to:m.to, lo:r, hi:r, ms:[m]});
  }
  /* a subtask that is one of the methods above (Blackjacking :BJ) shows its suffix there instead */
  const subs = (SUBTASKS[s] || []).filter(x => {
    const r = rows.find(y => y.lbl === x.label);
    if(r) r.code = x.suffix;
    return !r;
  });
  if(!rows.length && !subs.length) return '<div class="mc-none">No supported training method</div>';
  const row = (x, extra) => {
    const now = cur && x.ms && x.ms.includes(cur);
    const need = [...new Set(x.ms.flatMap(m => m.pre))].filter(k => !S.done.has(k)).map(k => (DB[k] || {}).name || k);
    const gp = x.ms.some(m => m.gp);
    const tags = [now ? '<i class="mc-tag now">Now</i>' : '', x.alt ? '<i class="mc-tag">Option</i>' : '', x.other ? `<i class="mc-tag">${x.other}</i>` : '', gp ? '<i class="mc-tag gp">gp</i>' : ''].join('');
    return `<div class="mc-row${now ? ' now' : ''}${need.length ? ' locked' : ''}"><span class="mc-lv">${x.from}-${x.to}</span>
      <span class="mc-name">${esc(x.lbl)}${x.code ? ` <code>:${x.code}</code>` : ''}${tags}${extra || ''}${need.length ? `<small>Needs ${esc(need.join(', '))}</small>` : ''}</span>
      <span class="mc-xp">${x.lo === x.hi ? kXp(x.lo) : kXp(x.lo) + '-' + kXp(x.hi)}</span></div>`;
  };
  return `<div class="mc"><div class="mc-head"><span>Levels</span><span>Method</span><span>XP/h</span></div>${rows.map(x => row(x)).join('')}
    ${subs.length ? `<div class="mc-sub">Subtasks</div>${subs.map(x => row({lbl:x.label, from:x.from, to:99, lo:x.rate, hi:x.rate, ms:[METHOD_BY_ID[x.id]]}, ` <code>:${x.suffix}</code>`)).join('')}` : ''}</div>`;
}

/* the hover card's Reward row: the yellow XP lamp sprite (outlined, see .tip-lamp), or the Combat icon for a
   reward that is combat XP, not a lamp */
const rewardIcon = txt => /lamp/i.test(txt) ? `<img class="tip-lamp" src="${LAMP_ICON}" alt="">`
  : /combat/i.test(txt) ? `<img class="tip-lamp tip-cb" src="${CB_ICON}" alt="">` : '';
/* Tooltip: the OSRS hover card. It's redrawn on every mouse move, so it only animates when something changes:
   tip-in when it opens (pop, title sheen, rows sliding in), tip-swap when the cursor moves to another item,
   tip-out as it closes. Sizes come from offsetWidth/Height, which the pop's scale doesn't shrink. */
let tipHtml = null, tipOff = 0;
function tipAnim(t, cls){
  t.classList.remove('tip-in', 'tip-swap', 'tip-out');
  void t.offsetWidth;
  t.classList.add(cls);
}
function showTip(html, x, y){
  const t = $('#tip');
  clearTimeout(tipOff);
  if(t.style.display !== 'block' || t.classList.contains('tip-out')){
    t.innerHTML = html; tipHtml = html; t.style.display = 'block'; tipAnim(t, 'tip-in');
  } else if(html !== tipHtml){
    t.innerHTML = html; tipHtml = html; tipAnim(t, 'tip-swap');
  }
  t.style.left = Math.max(8, Math.min(x + 16, innerWidth - t.offsetWidth - 8)) + 'px';
  t.style.top = Math.max(8, Math.min(y + 16, innerHeight - t.offsetHeight - 8)) + 'px';
}
function hideTip(){
  const t = $('#tip');
  if(t.style.display !== 'block' || t.classList.contains('tip-out')) return;
  tipAnim(t, 'tip-out');
  clearTimeout(tipOff);
  tipOff = setTimeout(() => { t.style.display = 'none'; t.classList.remove('tip-out'); tipHtml = null; }, 120);
}

/* Small OSRS tooltips in place of the browser's: hovering anything with a title moves the text to data-otip
   (a title set again later is picked up next time) and shows the game's pale yellow box after a short wait.
   Elements with no text of their own get the title as their aria-label, so screen readers keep it. Library
   items with a hover card are skipped. */
const OTIP_WAIT = 380;
let otipEl = null, otipTimer = 0, otipX = 0, otipY = 0;
function otipPlace(){
  const o = $('#otip');
  o.style.left = Math.max(6, Math.min(otipX + 12, innerWidth - o.offsetWidth - 6)) + 'px';
  o.style.top = otipY + 20 + o.offsetHeight > innerHeight - 6 ? (otipY - o.offsetHeight - 8) + 'px' : (otipY + 20) + 'px';
}
function otipHide(){ clearTimeout(otipTimer); otipEl = null; $('#otip').classList.remove('on'); }
document.addEventListener('mouseover', e => {
  const el = e.target.closest && e.target.closest('[title],[data-otip]');
  if(el === otipEl) return;
  otipHide();
  if(!el || el.closest('#libList .lib-item:not(.st-card)') || el.closest('svg')) return;
  if(el.hasAttribute('title')){
    const t = el.getAttribute('title');
    el.removeAttribute('title');
    if(!t.trim()){ el.removeAttribute('data-otip'); return; }
    el.dataset.otip = t;
    if(!el.hasAttribute('aria-label') && !el.textContent.trim()) el.setAttribute('aria-label', t);
  }
  if(!el.dataset.otip) return;
  otipEl = el; otipX = e.clientX; otipY = e.clientY;
  otipTimer = setTimeout(() => {
    if(otipEl !== el || !el.isConnected) return;
    const o = $('#otip');
    o.textContent = el.dataset.otip;
    o.classList.remove('on'); void o.offsetWidth; o.classList.add('on');
    otipPlace();
  }, el.closest('.osw-acq') ? 0 : OTIP_WAIT);   /* the Acquire window's item tiles: at once (the user, 2026-12-18) */
});
document.addEventListener('mousemove', e => {
  if(!otipEl) return;
  otipX = e.clientX; otipY = e.clientY;
  if($('#otip').classList.contains('on')) otipPlace();
}, {passive:true});
document.addEventListener('mouseout', e => { if(otipEl && !(e.relatedTarget && otipEl.contains(e.relatedTarget))) otipHide(); });
['mousedown', 'keydown', 'wheel'].forEach(ev => document.addEventListener(ev, otipHide, {passive:true, capture:true}));
window.addEventListener('blur', otipHide);

/* ---------------- Events ---------------- */
function moveTask(from, to, L = MAIN_LIST){
  to = Math.max(0, Math.min(L.tasks.length - 1, to));
  if(from === to){ L.render(); return; }
  L.undo();
  const [t] = L.tasks.splice(from, 1);
  L.tasks.splice(to, 0, t);
  L.highlight = to;
  L.render();
}
function deleteTask(i, L = MAIN_LIST){ L.undo(); L.tasks.splice(i, 1); L.render(); }

/* a list's cards: click to edit, the position box, delete, Fix here, lamps, the right-click menu and dragging */
function bindBoard(L){
  const board = $(L.board);
  board.addEventListener('click', e => {
    const card = e.target.closest('.card'); if(!card) return;
    const i = +card.dataset.i;
    if(e.target.closest('.delete-btn')){ deleteTask(i, L); return; }
    if(e.target.closest('.fix-btn')){ fixRow(i, L); return; }
    if(e.target.closest('.slay-line')){ $('#settingsBtn').click(); setTimeout(() => { const el = $('#slayLims'); if(el) el.scrollIntoView({block:'center'}); }, 30); return; }
    if(e.target.closest('.lamp-btn')){ openLamp(i, L); return; }
    if(e.target.closest('.order-box, .drag-handle')) return;
    openEdit(i, L);
  });
  board.addEventListener('change', e => {
    if(!e.target.classList.contains('order-box')) return;
    const i = +e.target.closest('.card').dataset.i;
    const v = parseInt(e.target.value, 10);
    if(isNaN(v)) { L.render(); return; }
    moveTask(i, v - 1, L);
  });
  board.addEventListener('keydown', e => { if(e.target.classList.contains('order-box') && e.key === 'Enter') e.target.blur(); });
  board.addEventListener('mousedown', e => {
    const card = e.target.closest('.card'); if(!card) return;
    card.draggable = !e.target.closest('input, button');
  });
  board.addEventListener('contextmenu', e => {
    const card = e.target.closest('.card'); if(!card) return;
    e.preventDefault(); openCtx(e, +card.dataset.i, L);
  });
  /* Drag to reorder. Long lists (500+ tasks) stay smooth: the drop marker only changes when it moves to
     another card or side, and the list scrolls itself (#boardScroll, the element that scrolls) while the
     pointer is near its top or bottom edge, faster the closer it gets. */
  let dragFrom = null, dropT = null, marked = null, dragY = 0, scrollRaf = 0;
  const scroller = $(L.scroller);
  const clearDrop = () => { if(marked){ marked.classList.remove('drop-before', 'drop-after'); marked = null; } };
  const autoScroll = () => {
    scrollRaf = 0;
    if(dragFrom === null) return;
    const br = scroller.getBoundingClientRect(), edge = 70;
    let v = 0;
    if(dragY < br.top + edge) v = -Math.ceil((br.top + edge - dragY) / 3);
    else if(dragY > br.bottom - edge) v = Math.ceil((dragY - (br.bottom - edge)) / 3);
    if(v){ scroller.scrollTop += v; scrollRaf = requestAnimationFrame(autoScroll); }
  };
  const endDrag = () => {
    dragFrom = null; dropT = null; clearDrop();
    if(scrollRaf){ cancelAnimationFrame(scrollRaf); scrollRaf = 0; }
    board.querySelectorAll('.dragging').forEach(x => x.classList.remove('dragging'));
  };
  board.addEventListener('dragstart', e => {
    const c = e.target.closest('.card'); if(!c) return;
    dragFrom = +c.dataset.i; c.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'move';
    try{ e.dataTransfer.setData('text/plain', String(dragFrom)); }catch(err){}
  });
  board.addEventListener('dragover', e => {
    if(dragFrom === null) return;
    e.preventDefault();
    dragY = e.clientY;
    if(!scrollRaf) scrollRaf = requestAnimationFrame(autoScroll);
    const c = e.target.closest('.card');
    if(!c) return;   /* (in a gap between cards: the marker stays where it was) */
    const r = c.getBoundingClientRect();
    const after = e.clientY > r.top + r.height / 2;
    if(c !== marked || !dropT || dropT.after !== after){
      clearDrop();
      c.classList.add(after ? 'drop-after' : 'drop-before');
      marked = c;
    }
    dropT = {i:+c.dataset.i, after};
  });
  board.addEventListener('drop', e => {
    e.preventDefault();
    if(dragFrom === null || !dropT) return endDrag();
    let to = dropT.i + (dropT.after ? 1 : 0);
    if(to > dragFrom) to--;
    const f = dragFrom;
    endDrag();
    moveTask(f, to, L);
  });
  board.addEventListener('dragend', endDrag);
}

function bind(){
  bindBoard(MAIN_LIST);

  $('#boardSearch').addEventListener('input', renderBoard);
  $('#boardClear').addEventListener('click', () => { $('#boardSearch').value = ''; renderBoard(); });

  /* Library */
  $('#libTabs').addEventListener('click', e => { const b = e.target.closest('button'); if(!b) return; settings.libTab = b.dataset.tab; renderLibrary(); save(); });
  $('#libSort').addEventListener('change', e => { settings.libSort = e.target.value; if(!QUEST_SORTS_COMBAT.includes(settings.libSort)) settings.libSortPrev = settings.libSort; renderLibrary(); save(); });
  /* Combat XP: opens a menu of all combat skills or one skill; picking one filters the list */
  $('#libCombat').addEventListener('click', openXpFilter);
  $('#xpfModal').addEventListener('click', e => {
    if(e.target.id === 'xpfModal'){ if(!xpfBusy) closeModal('#xpfModal'); return; }
    const t = e.target.closest('[data-s]'); if(!t || t.disabled || xpfBusy || t.closest('#xpfConfirm')) return;
    xpfSel = t.dataset.s;
    $$('#xpfModal [data-s]').forEach(x => x.classList.toggle('sel', x === t));
    xpfPreview();
  });
  /* Confirm: the filter applies with the lamp window's green glow and fade; the Order dropdown keeps
     its choice (the filtered list is sorted by it too) */
  $('#xpfConfirm').addEventListener('click', () => {
    if(xpfBusy || xpfSel === null) return;
    xpfBusy = true;
    settings.libCombat = xpfSel || false;
    renderLibrary(); save();
    const m = $('#xpfModal');
    m.classList.add('lamp-done');
    void m.offsetWidth;
    m.classList.add('lamp-fade');
    setTimeout(() => { closeModal('#xpfModal'); m.classList.remove('lamp-fade', 'lamp-done'); xpfBusy = false; }, 1300);
  });
  $('#libSearch').addEventListener('input', renderLibrary);
  $('#libList').addEventListener('click', e => { const it = e.target.closest('.lib-item'); if(it) onLibClick(it.dataset.id); });
  /* the hover card for the library item at an element (none: the card closes), next to the mouse */
  let libTipEl = null;
  const tipFoot = (it, alone) => it.classList.contains('picked') ? 'Click to take it out'
    : `Click to ${pickTo ? 'include' : 'add'}${settings.autofill || pickTo ? ' with prerequisites and training' : ` as ${alone}`}`;
  const libTip = (el, x, y) => {
    const it = libTipEl = el && el.closest('#libList .lib-item, #tlPickList .lib-item');
    if(!it){ hideTip(); return; }
    if(it.dataset.id.startsWith('skill:')){
      const sk = it.dataset.id.split(':')[1], l = lvl(sim.end, sk);
      showTip(`<div class="tip-title">${skillImg(sk)} ${SKILL_LABEL(sk)} <span class="mc-at">level ${l} at the end of the list</span></div>
        ${methodCard(sk)}<div class="tip-foot">Click to ${pickTo ? 'include' : 'add'} a training goal</div>`, x, y);
      return;
    }
    if(it.dataset.id.startsWith('preset:')){
      const pp = it.dataset.id === 'preset:rfd' ? PRESETS[0] : PRESETS[+it.dataset.id.split(':')[1]];
      if(!pp){ hideTip(); return; }
      showTip(`<div class="tip-title">${esc(it.querySelector('.lib-name') ? it.querySelector('.lib-name').textContent : pp.name)}</div>${presetCard(pp)}
        <div class="tip-foot">${tipFoot(it, 'single tasks')}</div>`, x, y);
      return;
    }
    const e2 = DB[it.dataset.id];
    if(!e2){ hideTip(); return; }
    const S = sim.end;
    /* Repeating tasks and minigames: their requirements, the skill they train and the note, like a quest */
    if(e2.type === 'ACTIVITY'){
      const cards = e2.group === 'Minigames' || e2.creatures;
      showTip(`<div class="tip-title">${esc(e2.name)}</div>
        ${reqCard(e2, S)}
        <div class="rq-gap"></div>
        ${e2.skill ? `<div class="tip-row"><span>Trains</span><div>${skillImg(e2.skill)}${SKILL_LABEL(e2.skill)} <span class="mc-at">${lvl(S, e2.skill)} at the end of the list</span></div></div>` : ''}
        ${e2.note ? `<div class="tip-row"><span>Note</span><div>${esc(e2.note)}</div></div>` : ''}
        <div class="tip-foot">${cards ? 'Click to pick its options' : tipFoot(it, 'a single task')}</div>`, x, y);
      return;
    }
    const xp = Object.entries(e2.xp).map(([s, x]) => `${skillImg(s)}${x.toLocaleString()}`).join(' ');
    showTip(`<div class="tip-title">${esc(e2.name)}</div>
      ${reqCard(e2, S)}
      <div class="rq-gap"></div>
      ${xp ? `<div class="tip-row"><span>XP reward</span><div>${xp}</div></div>` : ''}
      ${e2.lamp ? `<div class="tip-row"><span>Reward</span><div>${rewardIcon(e2.lamp)}${esc(e2.lamp)}</div></div>` : ''}
      ${e2.note ? `<div class="tip-row"><span>Note</span><div>${esc(e2.note)}</div></div>` : ''}
      <div class="tip-foot">${tipFoot(it, 'a single task')}</div>`, x, y);
  };
  ['#libList', '#tlPickList'].forEach(id => {
    $(id).addEventListener('mousemove', e => libTip(e.target, e.clientX, e.clientY));
    $(id).addEventListener('mouseleave', () => libTip(null));
  });
  /* Scrolling moves the library under a still mouse, which fires no mousemove: the card follows whatever is
     under the mouse now. A finger isn't hovering, so a touch scroll just closes it */
  let mouseX = -1, mouseY = -1, touching = false, tipFrame = 0;
  ['pointermove', 'pointerdown'].forEach(ev => document.addEventListener(ev, e => {
    mouseX = e.clientX; mouseY = e.clientY; touching = e.pointerType === 'touch';
  }, {passive:true, capture:true}));
  document.documentElement.addEventListener('mouseleave', () => { mouseX = -1; });
  document.addEventListener('scroll', () => {
    if(!tipFrame) tipFrame = requestAnimationFrame(() => {
      tipFrame = 0;
      const el = touching || mouseX < 0 ? null : document.elementFromPoint(mouseX, mouseY);
      if(libTipEl && el && el.closest('.lib-item') === libTipEl) return;   /* still on the same item */
      libTip(el, mouseX, mouseY);
    });
  }, {passive:true, capture:true});

  /* Toolbar */
  $('#autofillToggle').addEventListener('change', e => { settings.autofill = e.target.checked; renderAll();
    if(settings.autofill && tasks.length){ closeModal('#settingsModal'); withPlanning('Adding missing training', fillOnAutofill); return; }
    toast(settings.autofill ? 'Autofill on: goals load full optimized task lists' : 'Autofill off: clicks add single tasks, requirements are up to you (cards show what each task gives)'); });
  $('#modeSeg').addEventListener('click', e => { const b = e.target.closest('button[data-mode]'); if(!b) return;
    const key = b.dataset.mode;
    /* the undo step is taken before the ironman settings change with the account type */
    if(key !== viewKey()) pushUndo();
    ironDefaults(key);
    const res = goView(key, true);
    if(!res) return;
    const name = VIEW_NAME[modeName()];
    const what = [res.in ? `${res.in} task${res.in === 1 ? '' : 's'} ${res.restored ? 'back' : 'added'}` : '', res.out ? `${res.out} set aside` : ''].filter(Boolean).join(', ');
    if(what) toast(`${name} view: ${what}. ${res.restored ? 'Restored as you left it.' : 'Switching back restores the list.'}`);
    else if(modeName() === 'hcim' && !tasks.length) toast('Hardcore: new plans start with 9 Magic and Witch\'s House');
    else if(modeName() === 'hcw' && !tasks.length) toast('Hardcore Worlds: a Main with one life. Recommended levels are trained, no deep Wilderness'); });
  /* on Enter, leaving the field or the arrows (not every keystroke): each change splits the training again */
  $('#capSel').addEventListener('change', e => {
    /* a blank or non-number goes back to what it was; past the ends, 15 or 320 */
    const raw = e.target.value.trim(), v = raw === '' || !Number.isFinite(+raw) ? settings.capMin : capClamp(raw); e.target.value = v;
    if(v === settings.capMin) return;
    settings.capMin = v; save(); applyCap();
  });
  $('#capSel').addEventListener('keydown', e => { if(e.key === 'Enter') e.target.blur(); });
  $('#undoBtn').addEventListener('click', undo);
  $('#redoBtn').addEventListener('click', redo);
  /* an empty list just imports (no Append, and the button says Import); with tasks it is Append or Replace list */
  $('#importBtn').addEventListener('click', () => { if(needLamps()) return; $('#importText').value = '';
    $('#importReplace').textContent = tasks.length ? 'Replace list' : 'Import';
    $('#importAppend').style.display = tasks.length ? '' : 'none';
    openModal('#importModal'); setTimeout(() => $('#importText').focus(), 20); });
  $('#exportBtn').addEventListener('click', openExport);
  $('#clearBtn').addEventListener('click', () => { if(!tasks.length) return; pushUndo(); tasks = []; resetViews(); hcwGathers(); renderAll(); toast('List cleared. Undo (Ctrl+Z) brings it back.'); });
  $('#optimizeBtn').addEventListener('click', openOptimize);
  $('#shuffleBtn').addEventListener('click', shuffleList);
  $('#settingsBtn').addEventListener('click', () => {
    ['questXp','partner','spread','acquire','farmRuns'].forEach(k => $('#set_' + k).checked = !!settings[k]);
    openModal('#settingsModal');
  });
  ['questXp','partner','spread','farmRuns'].forEach(k => $('#set_' + k).addEventListener('change', e => { settings[k] = e.target.checked; renderAll(); }));
  /* Slayer combat XP: on/off, main style, and the plugin's skill limits */
  const slayUi = () => {
    const lim = Object.assign({}, DEFAULTS.slayerLim, settings.slayerLim);
    $('#set_slayerCombat').checked = !!settings.slayerCombat;
    $('#set_slayerStyle').value = settings.slayerStyle || 'MELEE';
    $$('#slayLims input').forEach(i => { i.value = lim[i.dataset.skill]; i.disabled = !settings.slayerCombat || (i.dataset.skill === 'DEFENCE' && settings.defPure); });
    $('#set_slayerStyle').disabled = !settings.slayerCombat;
  };
  $('#settingsBtn').addEventListener('click', slayUi);
  $('#set_slayerCombat').addEventListener('change', e => { settings.slayerCombat = e.target.checked; slayUi(); renderAll(); });
  $('#set_slayerStyle').addEventListener('change', e => { settings.slayerStyle = e.target.value; renderAll(); });
  $('#slayLims').addEventListener('change', e => { const i = e.target.closest('input[data-skill]'); if(!i) return;
    let v = parseInt(i.value, 10);
    v = isNaN(v) ? DEFAULTS.slayerLim[i.dataset.skill] : v < 1 ? -1 : Math.min(v, 120);
    settings.slayerLim = Object.assign({}, DEFAULTS.slayerLim, settings.slayerLim, {[i.dataset.skill]:v});
    i.value = v; renderAll(); });
  $('#set_acquire').addEventListener('change', e => {
    const was = Object.fromEntries(IRON_SETTINGS.map(k => [k, settings[k]]));
    settings.acquire = e.target.checked; save();
    /* HC Worlds: the farm runs its herbs come from go with it, and the account is planned as a Main again without it */
    if(isHcw()){ settings.hcwAcq = true; settings.farmRuns = $('#set_farmRuns').checked = settings.acquire; }
    const d = refreshAcquires(gathering(), was);
    if(isHcw() && !d) renderAll();
    toast(settings.acquire ? (gathering() ? `Quest item gathering on: ${d > 0 ? 'added ' + d + ' ACQUIRE tasks' : 'no gatherable items in this list'}` : 'Quest item gathering on (applies to ironman and HC Worlds lists)')
      : `Quest item gathering off${d < 0 ? ': removed ' + (-d) + ' ACQUIRE tasks' : ''}`); });
  /* Pure: an account type like Main (a main account with no Defence), picked like the others, not toggled */
  $('#pureBtn').addEventListener('click', () => {
    const key = 'main+pure';
    if(key !== viewKey()) pushUndo();
    ironDefaults(key);
    const res = goView(key, true);
    if(!res){ renderToolbar(); return; }
    toast(`Pure: no Defence training, no Defence XP from quests or lamps${res.out ? `. ${res.out} task${res.out === 1 ? '' : 's'} set aside; switching back puts them back` : ''}`); });

  /* Skill window */
  /* typing your levels: Enter or Tab sets the level and moves to the next skill (the grid re-renders, so
     the box that should have the cursor gets it back) */
  const focusSkill = s => { const b = s && $(`#skillGrid .sk-input[data-skill="${s}"]`); if(b){ b.focus(); b.select(); } };
  const commitSkill = (box, next) => {
    const s = box.dataset.skill, v = parseInt(box.value, 10);
    const changed = setStartLevel(s, v);
    if(!changed) box.value = lvl(startState(), s);
    if(next !== undefined) focusSkill(next);
  };
  $('#skillGrid').addEventListener('keydown', e => {
    if(!e.target.classList.contains('sk-input')) return;
    if(e.key === 'Escape'){ e.target.value = lvl(startState(), e.target.dataset.skill); e.target.blur(); return; }
    if(e.key !== 'Enter' && e.key !== 'Tab') return;
    e.preventDefault();
    const i = SKILLS.indexOf(e.target.dataset.skill), step = e.shiftKey ? -1 : 1;
    commitSkill(e.target, SKILLS[(i + step + SKILLS.length) % SKILLS.length]);
  });
  $('#skillGrid').addEventListener('focusout', e => {
    if(!e.target.classList.contains('sk-input')) return;
    const box = e.target, to = e.relatedTarget && e.relatedTarget.classList && e.relatedTarget.classList.contains('sk-input') ? e.relatedTarget.dataset.skill : null;
    setTimeout(() => { if(box.isConnected && String(lvl(startState(), box.dataset.skill)) !== box.value) commitSkill(box, to || undefined); }, 0);
  });
  $('#skillGrid').addEventListener('focusin', e => { if(e.target.classList.contains('sk-input')) e.target.select(); });
  /* clicking anywhere on a skill puts the cursor in its level box */
  $('#skillGrid').addEventListener('click', e => {
    const t = e.target.closest('.sk'); if(!t || e.target.classList.contains('sk-input')) return;
    t.querySelector('.sk-input').focus();
  });
  /* Base levels and Max cape: planning a long list takes a moment, so the button shows it first */
  $('#baseGoals').addEventListener('click', e => { const b = e.target.closest('button[data-base]'); if(!b || b.classList.contains('busy')) return;
    const g = BASE_GOALS[+b.dataset.base];
    b.classList.add('busy'); b.querySelector('small').textContent = 'Planning...';
    setTimeout(() => { try{ planBase(g); } finally { renderBaseGoals(); } }, 30); });
  /* Hiscores lookup: Enter or Look up searches; a type click picks the type, and searches when a name is typed */
  /* the box starts empty on every visit (the last name looked up isn't filled in) */
  $('#hsName').value = '';
  renderHs();
  $('#hsForm').addEventListener('submit', e => { e.preventDefault(); hsLookup(); });
  $('#hsWikiGo').addEventListener('click', wikiSyncLookup);
  $('#hsTypes').addEventListener('click', e => { const b = e.target.closest('button[data-hs]'); if(!b) return;
    settings.hsType = b.dataset.hs; renderHs(); save();
    if($('#hsName').value.trim()) hsLookup(); else $('#hsName').focus(); });
  $('#startResetBtn').addEventListener('click', () => { settings.startMode = 'fresh'; settings.startLevels = {}; settings.startDone = []; renderAll(); toast('Stats reset to a fresh account'); });

  /* Modals */
  $$('[data-close]').forEach(b => b.addEventListener('click', () => closeModal('#' + b.dataset.close)));
  bindLamp();
  bindLampPrio();
  bindBackground();
  $$('.modal-backdrop').forEach(m => m.addEventListener('mousedown', e => { if(e.target === m) m.classList.add('modal-hidden'); }));
  $('#paramOk').addEventListener('click', () => paramCb && paramCb());
  $('#dangerOk').addEventListener('click', () => dangerCb && dangerCb());
  $('#mfGo').addEventListener('click', () => mfCb && mfCb());
  $('#rwGo').addEventListener('click', () => rwCb && rwCb());
  $('#mfReset').addEventListener('click', () => { settings.mfCfg = null; save(); if(mfOnGo) mfOptions(mfOnGo); });
  $('#paramModal').addEventListener('keydown', e => { if(e.key === 'Enter') paramCb && paramCb(); });
  $('#editSave').addEventListener('click', saveEdit);
  $('#editInput').addEventListener('input', () => { $('#editReqs').innerHTML = reqPreview($('#editInput').value, onList.sim.states[editIdx] || onList.sim.end); });
  $('#editModal').addEventListener('keydown', e => { if(e.key === 'Enter') saveEdit(); });
  $('#insertOk').addEventListener('click', () => confirmInsert());
  $('#insertInput').addEventListener('input', () => { $('#insertReqs').innerHTML = reqPreview($('#insertInput').value, onList.sim.states[insertAt] || onList.sim.end); });
  $('#insertInput').addEventListener('keydown', e => { if(e.key === 'Enter') confirmInsert(); });
  $('#importReplace').addEventListener('click', () => doImport('replace'));
  $('#importAppend').addEventListener('click', () => doImport('append'));
  $('#exportCopy').addEventListener('click', () => {
    const v = $('#exportText').value;
    (navigator.clipboard ? navigator.clipboard.writeText(v) : Promise.reject()).then(() => toast('Copied to clipboard'))
      .catch(() => { $('#exportText').select(); document.execCommand('copy'); toast('Copied to clipboard'); });
  });
  $('#exportDownload').addEventListener('click', () => {
    const blob = new Blob([$('#exportText').value], {type:'text/plain'});
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'tasklist.txt'; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });
  $('#optApply').addEventListener('click', applyOptimize);
  /* a change's checkbox, or a group's (all its changes); the group's box doesn't open or close the group */
  $('#optBody').addEventListener('click', e => { if(e.target.closest('.chg-all')) e.stopPropagation(); });
  $('#optBody').addEventListener('change', e => {
    const all = e.target.closest('.chg-all');
    if(all) all.closest('.chg-group').querySelectorAll('.chg-tog').forEach(x => x.checked = all.checked);
    if(all || e.target.closest('.chg-tog')) optRefresh();
  });
  $('#optQuests').addEventListener('change', e => { settings.includeQuests = e.target.checked; renderToolbar(); save(); openOptimize(); });

  /* Context menu */
  $('#ctxAbove').addEventListener('click', () => openInsert(ctxIdx, 'above', onList));
  $('#ctxBelow').addEventListener('click', () => openInsert(ctxIdx, 'below', onList));
  $('#ctxEdit').addEventListener('click', () => openEdit(ctxIdx, onList));
  $('#ctxDelete').addEventListener('click', () => deleteTask(ctxIdx, onList));
  $('#ctxTop').addEventListener('click', () => moveTask(ctxIdx, 0, onList));
  document.addEventListener('click', closeCtx);
  window.addEventListener('resize', closeCtx);
  document.addEventListener('scroll', closeCtx, true);
  document.addEventListener('keydown', e => {
    if(e.key === 'Escape'){
      const menu = $('#ctxMenu').style.display === 'block';
      closeCtx(); hideTip();
      if(menu) return;   /* the task menu closes first, not the window under it */
      /* a window over the Total Level Goal window (edit, insert, Add Tasks and its options) closes on its own */
      const open = $$('.modal-backdrop:not(.modal-hidden)'), over = open.length > 1 && open[0].id === 'tlModal';
      open.slice(over ? -1 : 0).forEach(m => m.classList.add('modal-hidden')); }
    /* Ctrl+Z undo; Ctrl+Y or Ctrl+Shift+Z redo (not while typing in a field) */
    if((e.ctrlKey || e.metaKey) && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){
      const k = e.key.toLowerCase();
      /* the Total Level Goal window open: its own list's steps */
      if(tlOpen()){ if(k === 'z' && !e.shiftKey){ e.preventDefault(); tlUndo(); } }
      else if(k === 'z' && !e.shiftKey){ e.preventDefault(); undo(); }
      else if(k === 'y' || (k === 'z' && e.shiftKey)){ e.preventDefault(); redo(); }
    }
  });

  /* Autocomplete */
  const opts2 = Object.values(DB).map(e => `<option value="${esc(e.raw)}">${esc(e.name)}</option>`).join('')
    + SKILLS.filter(s => s !== 'HITPOINTS').map(s => `<option value="SKILL:${RAW_SKILL(s)}:">${SKILL_LABEL(s)} training</option>`).join('');
  $('#taskList').innerHTML = opts2;
}

/* Any error while planning shows as a message instead of the click silently doing nothing */
window.addEventListener('error', e => {
  try {
    /* the functions it happened in (Firefox: name@file, Chrome: at name (file)), repeats folded, so a
       screenshot shows where to look */
    const names = ((e.error && e.error.stack) || '').split(/\r?\n/).filter(l => l.trim().startsWith('at ') || l.includes('@')).map(l => { const f = l.trim(); return f.startsWith('at ') ? f.slice(3).split(' ')[0] : f.split('@')[0]; }).filter(Boolean);
    const chain = [];
    names.forEach(n => { if(chain[chain.length - 1] !== n && !chain.includes(n)) chain.push(n); });
    toast(`Something went wrong: ${e.message}${chain.length ? ` (in ${chain.slice(0, 8).join(' < ')})` : ''}. Reload the page; if it keeps happening, share this message.`, 'warn', 20000);
    console.error(e.error || e.message);
  } catch(x){}
});
load();
loadUndo();
bind();
renderAll();
planningOverlay();   /* built now so its sprites are loaded before the first plan */

/* ---------------- Shopping list ---------------- */
function buildShoppingList(){
  const o = opts();
  const questItems = new Map(), questRows = [], gear = [];
  const supplies = new Map(), tools = new Map(), reach = {};
  const addSup = (name, qty, src) => {
    const a = supplies.get(name) || {name, qty:0, src:new Set()};
    a.qty += qty; a.src.add(src); supplies.set(name, a);
  };
  tasks.forEach((t, i) => {
    const r = sim.rows[i], p = r.p;
    if(r.redundant) return;
    if(p.kind === 'QUEST' && p.entry){
      const items = (planMode() === 'iron' ? IRON_QUEST_ITEMS : QUEST_ITEMS)[p.entry.id] || [];
      questRows.push({name:p.entry.name, items, gear:QUEST_GEAR[p.entry.id] || ''});
      items.forEach(it => {
        const tool = TOOL_ITEMS.has(it.name);
        const a = questItems.get(it.name) || {name:it.name, qty:0, tool, quests:[]};
        a.qty = tool ? Math.max(a.qty, it.qty) : a.qty + it.qty;
        a.quests.push(p.entry.name);
        questItems.set(it.name, a);
      });
      if(QUEST_GEAR[p.entry.id]) gear.push({quest:p.entry.name, text:QUEST_GEAR[p.entry.id]});
      return;
    }
    if(!(p.skill && p.level) || (p.kind !== 'SKILL' && p.kind !== 'ACTIVITY')) return;
    const S = sim.states[i];
    const startXp = S.xp[p.skill];
    if(xpFor(p.level) <= startXp) return;
    const rr = reach[p.skill] || (reach[p.skill] = {from:lvl(S, p.skill), to:0});
    rr.from = Math.min(rr.from, lvl(S, p.skill)); rr.to = Math.max(rr.to, p.level);
    for(let l = lvlOf(startXp); l < p.level; l++){
      const lo = Math.max(startXp, XP[l]), hi = XP[l + 1];
      if(hi <= lo) continue;
      const m = p.methodId ? methodById(p.methodId, l) : bestMethod(p.skill, l, S, o, false, p.kind === 'SKILL');
      if(!m) continue;
      const def = SUPPLIES[p.skill + '|' + m.label];
      if(!def) continue;
      const gain = hi - lo, src = `${SKILL_LABEL(p.skill)}: ${methLabel(m, o)}`;
      (def.items || []).forEach(([n, per, a, b]) => { if(a !== undefined && !(l >= a && l < (b || 99))) return; addSup(n, gain / per, src); });
      const rate = methRate(m, o);
      if(rate) (def.hourly || []).forEach(([n, ph]) => addSup(n, gain / rate * ph, src));
      (def.tools || []).forEach(n => { if(!tools.has(n)) tools.set(n, src); });
    }
  });
  const upgrades = [];
  Object.entries(TOOL_UPGRADES).forEach(([s, full]) => {
    const rr = reach[s];
    if(!rr) return;
    /* ironmen stop at steel (bought with ACQUIRE); better tools are not worth the coins */
    const list = planMode() === 'iron' ? full.filter(([lv]) => lv <= 6) : full;
    let current = null;
    list.forEach(([lv, n]) => { if(lv <= rr.from) current = [lv, n]; else if(lv <= rr.to) upgrades.push({name:n, lvl:lv, skill:s}); });
    if(current) upgrades.unshift({name:current[1], lvl:current[0], skill:s, now:true});
  });
  upgrades.sort((x, y) => x.skill.localeCompare(y.skill) || (y.now ? 1 : 0) - (x.now ? 1 : 0) || x.lvl - y.lvl);
  return {questItems:[...questItems.values()], questRows, gear, supplies:[...supplies.values()], tools:[...tools.entries()], upgrades};
}
/* The shopping list: every item the task list needs as one ACQUIRE task (each item as 1-amount), and the
   coins it needs. Tools are a
   list of their own: they are gathered once and kept, so copying them is optional. */
const COIN_STACKS = [[10000, 'Coins_10000'], [1000, 'Coins_1000'], [250, 'Coins_250'], [100, 'Coins_100'], [25, 'Coins_25'],
  [5, 'Coins_5'], [4, 'Coins_4'], [3, 'Coins_3'], [2, 'Coins_2'], [1, 'Coins_1']];
/* coins the way the game shows a stack: the stack sprite for the amount, yellow up to 99,999, white K from
   100K, green M from 10M */
function gpHtml(n){
  n = Math.max(0, Math.round(n));
  const [cls, txt] = n >= 1e7 ? ['m', Math.floor(n / 1e6) + 'M'] : n >= 1e5 ? ['k', Math.floor(n / 1e3) + 'K'] : ['', String(n)];
  const img = (COIN_STACKS.find(([v]) => n >= v) || COIN_STACKS[COIN_STACKS.length - 1])[1];
  return `<span class="gp" title="${n.toLocaleString()} coins"><img src="${spriteUrl(img)}" alt="Coins"><span class="gp-amt ${cls}">${txt}</span></span>`;
}
const wikiName = n => ACQUIRE_AS[n] || n;
const itemIc = n => `<img class="sl-ic" src="${spriteUrl(wikiName(n).replace(/ /g, '_'))}" alt="" loading="lazy" onerror="this.style.visibility='hidden'">`;
const forList = q => q.length > 2 ? `${q.slice(0, 2).join(', ')} +${q.length - 2} more` : q.join(', ');
const slRow = (n, note, qty, cls) => `<div class="sl-row${cls ? ' ' + cls : ''}">${itemIc(n)}<div class="sl-txt"><div class="sl-name">${esc(n)}</div>${note ? `<div class="sl-for" title="${esc(note)}">${esc(note)}</div>` : ''}</div>${qty ? `<div class="sl-qty">${qty}</div>` : ''}</div>`;
/* each item as 1-amount: the backend runs it when the bank has none and gathers up to the amount (amount-amount doesn't run) */
const acqString = list => list.length ? 'ACQUIRE:' + list.map(x => `${acquireName(x.name)},1-${x.qty}`).join('&') : '';
/* Tools in blocks by where they're bought, so one trip to a shop gets everything it sells: the farming
   tools together, then the skilling tools (general store items, crafting, fishing, axes, pickaxes), the
   desert clothing (Shantay Pass), then the rest. The tools' ACQUIRE task lists them in the same order. */
const TOOL_GROUPS = [
  {name:'Farming tools', sub:'Farming shop', items:['Rake', 'Seed dibber', 'Secateurs', 'Watering can', 'Gardening trowel', 'Spade']},
  {name:'Skilling tools', sub:'General store and skill shops', items:['Hammer', 'Chisel', 'Knife', 'Saw', 'Tinderbox', 'Shears', 'Pestle and mortar',
    'Cake tin', 'Iron spit', 'Needle', 'Ring mould', 'Necklace mould', 'Amulet mould', 'Holy mould', 'Glassblowing pipe', 'Fishing rod', 'Fly fishing rod', 'Small fishing net',
    'Lobster pot', 'Barbarian rod', 'Bird snare', 'Butterfly net'], match:/(^|\s)(axe|pickaxe)$/i},
  {name:'Desert clothing', sub:'Shantay Pass shop', items:['Desert shirt', 'Desert robe', 'Desert boots']},
  {name:'Quest equipment', sub:'Everything else', items:[]}];
function toolGroup(n){
  for(let g = 0; g < TOOL_GROUPS.length - 1; g++){
    const G = TOOL_GROUPS[g], i = G.items.indexOf(n);
    if(i >= 0) return [g, i];
    if(G.match && G.match.test(n)) return [g, G.items.length + (/pickaxe$/i.test(n) ? 50 : 0)];
  }
  return [TOOL_GROUPS.length - 1, 0];
}
let shopData = null;
function openShopping(){
  if(!tasks.length){ toast('Add some tasks first'); return; }
  const L = buildShoppingList();
  const items = new Map();
  let coins = 0;
  const add = (name, qty, why) => {
    if(name === 'Coins'){ coins += qty; return; }
    const it = items.get(name) || {name, qty:0, why:[]};
    it.qty += qty;
    why.forEach(w => { if(!it.why.includes(w)) it.why.push(w); });
    items.set(name, it);
  };
  L.questItems.filter(x => !x.tool).forEach(x => add(x.name, x.qty, x.quests));
  L.supplies.filter(x => x.qty >= 0.5).forEach(x => add(x.name, x.qty, [...x.src]));
  /* ironmen: what an item is made from is on the list too, ahead of it (the bot stops on a silver bar with no silver
     ore banked): made items first here, so an amulet's gold bar brings its ore */
  const stage = n => MADE_FROM[n] ? 1 + Math.max(...MADE_FROM[n].map(m => stage(m[0]))) : 0;
  if(planMode() === 'iron') for(let k = Math.max(0, ...[...items.keys()].map(stage)); k > 0; k--)
    for(const x of [...items.values()].filter(y => stage(y.name) === k))
      for(const m of materialsFor(acquireName(x.name).toLowerCase(), Math.ceil(x.qty))) if(!m.tool || !items.has(m.name)) add(m.name, m.get, [x.name]);
  const first = planMode() === 'iron' ? stage : () => 0;
  const all = [...items.values()].map(x => Object.assign(x, {qty:Math.ceil(x.qty)})).sort((p, q) => first(p.name) - first(q.name) || p.name.localeCompare(q.name));
  const can = all.filter(x => ACQUIRE_ITEMS[x.name]), cant = all.filter(x => !ACQUIRE_ITEMS[x.name]);
  coins += all.reduce((t, x) => t + (SHOP_PRICE[x.name] || 0) * x.qty, 0);
  /* tools: quest tools, skilling tools and the tool upgrades the levels in the list reach */
  const tools = new Map();
  L.questItems.filter(x => x.tool).forEach(x => tools.set(x.name, {name:x.name, qty:1, note:`For ${forList(x.quests)}`}));
  L.upgrades.forEach(u => { if(!tools.has(u.name)) tools.set(u.name, {name:u.name, qty:1, note:`${SKILL_LABEL(u.skill)} ${u.now ? '(your level now)' : `at ${u.lvl}`}`}); });
  L.tools.forEach(([n, src]) => { if(!tools.has(n) && !L.upgrades.some(u => u.name.endsWith(' ' + n.toLowerCase()))) tools.set(n, {name:n, qty:1, note:src}); });
  const toolList = [...tools.values()].map(x => Object.assign(x, {grp:toolGroup(x.name)}))
    .sort((a, b) => a.grp[0] - b.grp[0] || a.grp[1] - b.grp[1] || a.name.localeCompare(b.name));
  const toolCoins = toolList.reduce((t, x) => t + (SHOP_PRICE[x.name] || 0), 0);
  shopData = {acq:acqString(can), n:can.length, tools:toolList, toolAcq:acqString(toolList.filter(x => ACQUIRE_ITEMS[x.name] || ACQUIRE_ITEMS[GENERIC_TOOL[x.name]] || ACQUIRE_AS[x.name])), toolCoins};
  let html = `<div class="sl-top"><div class="sl-count"><b>${can.length}</b> item${can.length === 1 ? '' : 's'} to gather${cant.length ? `, <b>${cant.length}</b> to get yourself` : ''}</div>`
    + (coins ? `<div class="sl-gp-box"><span class="sl-gp-l">Coins needed</span>${gpHtml(coins)}</div>` : '') + '</div>';
  if(!all.length) html += '<div class="sl-empty">Nothing to gather: the tasks in this list need no items.</div>';
  if(shopData.acq) html += `<div class="sl-code"><code>${esc(shopData.acq)}</code></div>`;
  if(can.length) html += `<div class="sl-list">${can.map(x => slRow(x.name, forList(x.why), '\u00d7 ' + x.qty.toLocaleString())).join('')}</div>`;
  if(cant.length) html += `<div class="sl-h">Get these yourself<span>ACQUIRE can't gather them, so they're not in the copy</span></div>`
    + `<div class="sl-list">${cant.map(x => slRow(x.name, forList(x.why), '\u00d7 ' + x.qty.toLocaleString(), 'cant')).join('')}</div>`;
  $('#shopBody').innerHTML = html;
  $('#shopToolsBtn').innerHTML = `<img src="${spriteUrl('Hammer')}" alt="">Tools <span class="sl-n">${toolList.length}</span>`;
  $('#shopToolsBtn').disabled = !toolList.length;
  $('#shopCopy').disabled = !shopData.acq;
  openModal('#shopModal');
}
function openShopTools(){
  if(!shopData) return;
  const T = shopData.tools;
  let html = `<div class="sl-top"><div class="sl-count"><b>${T.length}</b> tool${T.length === 1 ? '' : 's'}: gathered once and kept</div>`
    + (shopData.toolCoins ? `<div class="sl-gp-box"><span class="sl-gp-l">Coins needed</span>${gpHtml(shopData.toolCoins)}</div>` : '') + '</div>';
  if(shopData.toolAcq) html += `<div class="sl-code"><code>${esc(shopData.toolAcq)}</code></div>`;
  TOOL_GROUPS.forEach((G, g) => {
    const rows = T.filter(x => x.grp[0] === g);
    if(rows.length) html += `<div class="sl-h">${G.name}<span>${G.sub}</span></div><div class="sl-list">${rows.map(x => slRow(x.name, x.note, '')).join('')}</div>`;
  });
  $('#toolsBody').innerHTML = html;
  $('#toolsCopy').disabled = !shopData.toolAcq;
  closeModal('#shopModal');
  openModal('#toolsModal');
}
function copyText(v, msg){
  const done = () => toast(msg, 'ok');
  (navigator.clipboard ? navigator.clipboard.writeText(v) : Promise.reject()).then(done)
    .catch(() => { const ta = document.createElement('textarea'); ta.value = v; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); done(); });
}
$('#shopBtn').addEventListener('click', openShopping);
$('#shopCopy').addEventListener('click', () => { if(shopData && shopData.acq) copyText(shopData.acq, `Copied: ACQUIRE task for ${shopData.n} item${shopData.n === 1 ? '' : 's'}`); });
$('#shopToolsBtn').addEventListener('click', openShopTools);
$('#toolsBack').addEventListener('click', () => { closeModal('#toolsModal'); openModal('#shopModal'); });
$('#toolsCopy').addEventListener('click', () => { if(shopData && shopData.toolAcq) copyText(shopData.toolAcq, 'Copied: ACQUIRE task for the tools'); });


/* ---------------- Shuffle ----------------
   Moves tasks a few places at a time and keeps a move only if the list stays valid and efficient:
   no new unmet requirements or redundant tasks, total time within 1% of the current list, and no new
   back-to-back training of one skill. Gather / coin tasks stay attached to the task they are for,
   and the ironman starter stays first. */
/* Random safe moves inside list[from..to): returns {list, moved, m0, measure}. frac: share of the
   blocks to move; ms: time budget. */
/* Big shop buys: an ironman's ACQUIRE of SHOP_BIG or more of an item an NPC shop sells (feathers, raw fish,
   molten glass; bronze bars are mined and smelted). Shop stock is shared by everyone on a world, so accounts running copies of one
   list should reach the shop at different times. */
const SHOP_BIG = 50;
function isShopItem(name){
  const base = Object.keys(ACQUIRE_AS).find(k => ACQUIRE_AS[k] === name);
  const e = ACQUIRE_ITEMS[name] || (base && ACQUIRE_ITEMS[base]);
  return !!e && !Object.keys(e.req).length && !e.pre.length;
}
function bigShopBuys(t){
  if(!/^ACQUIRE:/i.test(t.raw)) return [];
  return t.raw.slice(8).split('&').map(x => { const m = x.match(/^(.*),(\d+)-(\d+)$/); return m ? {name:m[1].trim(), n:+m[3]} : null; })
    .filter(x => x && x.n >= SHOP_BIG && isShopItem(x.name)).map(x => x.name);
}
/* fixAcquire (the Shuffle button): ACQUIRE tasks stay exactly where they are, nothing moves across them,
   and they aren't made again afterwards */
function reorderRandomly(list, {from = 0, to = list.length, frac = 0.1, ms = 2500, fixAcquire = false} = {}){
  const start = startState(), o = opts();
  const isAcq = t => /^ACQUIRE:/i.test(t.raw.trim());
  const isGather = t => { if(fixAcquire && isAcq(t)) return false; const w = t.why || ''; return w.startsWith(ACQUIRE_WHY) || isCoinWhy(w) || w.startsWith(GP_WHY); };
  const b2b = s => s.rows.filter((r, i) => i && r.p.skill && r.p.level && s.rows[i - 1].p.skill === r.p.skill && s.rows[i - 1].p.level).length;
  /* quests giving Agility XP placed after Canifis rooftop training (40-49 Agility): they go before it */
  const canLate = s => {
    let seen = false, n = 0;
    s.rows.forEach((r, i) => {
      const p = r.p, a = lvl(s.states[i], 'AGILITY');
      if(p.kind === 'SKILL' && p.skill === 'AGILITY' && a >= 40 && a < 50) seen = true;
      else if(seen && p.kind === 'QUEST' && p.entry && p.entry.xp.AGILITY) n++;
    });
    return n;
  };
  /* ...an ironman's melee training stays after the quest that unlocks its adamant scimitar, what eats stays after the
     Thieving that steals its cakes, and training never moves
     ahead of a quest that gives XP in its skill */
  const measure = l => { const s = simulate(l, start, o); return {issues:s.issues, red:s.rows.filter(r => r.redundant).length, total:s.total, b2b:b2b(s), late:canLate(s) + weaponLate(s, o) + foodLate(s, o) + trainBeforeQuestXp(s),
    /* (the Shuffle button never makes the gathers again: a task between a Sailing and a gather stays there) */
    wet:fixAcquire ? sailThenGather(l) : 0}; };
  const m0 = measure(list);
  /* blocks: each task with the gather tasks right before it; only the from..to range can move */
  const head = list.slice(0, from), tail = list.slice(to), mid = list.slice(from, to);
  const blocks = [];
  let cur = [];
  mid.forEach(t => { cur.push(t); if(!isGather(t)){ blocks.push(cur); cur = []; } });
  if(cur.length) blocks.push(cur);
  const locked = b => b === endGoal || b.some(t => parseRaw(t.raw).kind === 'STARTER' || fixAcquire && isAcq(t));
  /* a move from i to j shifts every block between them: with fixed ACQUIRE tasks it may not pass one */
  const crosses = (ord, i, j) => fixAcquire && ord.slice(Math.min(i, j), Math.max(i, j) + 1).some(locked);
  /* the opener keeps its order (memoirs, then Hitpoints, then The Forsaken Tower) */
  const hEnd = openerEnd(list);
  let seen = from;
  blocks.forEach(b => { b.inOpener = seen <= hEnd; seen += b.length; });
  /* a list that ends on the goal you clicked keeps it last: the Shuffle button moves the tasks ahead of it */
  const end = list[list.length - 1], endGoal = to === list.length && end && /^Goal: /.test(end.why || '') && /^(MILESTONE|QUEST|DIARY):/i.test(end.raw.trim()) ? blocks[blocks.length - 1] : null;
  let order = blocks.slice();
  const want = Math.max(3, Math.round(blocks.length * frac));
  let moved = 0;
  const t0 = performance.now();
  const better = m => !(m.issues > m0.issues || m.red > m0.red || m.total > m0.total * 1.01 + 5 || (settings.spread && m.b2b > m0.b2b) || m.late > m0.late || m.wet > m0.wet);
  /* big shop buys first, each moved to a random place 3 to 20 tasks away (either way) that keeps the list
     valid and about as quick, so shuffled copies of one list reach the shop at different times. Random rather
     than the farthest: copies would all pick the same farthest place. */
  const shopMoved = new Set();
  const shopBlocks = shuffle(order.filter(b => !locked(b) && b.some(t => bigShopBuys(t).length)), Math.random);
  for(const b of shopBlocks){
    if(performance.now() - t0 > ms * 0.6) break;
    const ds = [];
    for(let k = 3; k <= 20; k++) ds.push(k, -k);
    shuffle(ds, Math.random);
    let tries = 0;
    for(const d of ds.concat([2, -2, 1, -1])){
      if(tries >= 14) break;
      const i = order.indexOf(b), j = i + d;
      if(j < 0 || j >= order.length || locked(order[j]) || order[i].inOpener || order[j].inOpener || crosses(order, i, j)) continue;
      tries++;
      const cand = order.slice();
      cand.splice(i, 1);
      cand.splice(j, 0, b);
      if(!better(measure(head.concat(cand.flat(), tail)))) continue;
      order = cand;
      moved++;
      b.forEach(t => bigShopBuys(t).forEach(n => shopMoved.add(n)));
      break;
    }
  }
  for(let tries = 0; tries < want * 30 && moved < want + shopMoved.size && performance.now() - t0 < ms; tries++){
    const i = Math.floor(Math.random() * order.length);
    if(locked(order[i])) continue;
    const d = (Math.random() < 0.5 ? -1 : 1) * (1 + Math.floor(Math.random() * 4));
    const j = i + d;
    if(j < 0 || j >= order.length || locked(order[j]) || order[i].inOpener || order[j].inOpener || crosses(order, i, j)) continue;
    const cand = order.slice();
    const [b] = cand.splice(i, 1);
    cand.splice(j, 0, b);
    if(!better(measure(head.concat(cand.flat(), tail)))) continue;
    order = cand;
    moved++;
  }
  let next = head.concat(order.flat(), tail);
  if(moved && !fixAcquire && gathering()){
    /* the gathers made again for the new order: kept only if that leaves the list as valid and quick */
    next = checkGathers(dropRedundant(addAcquires(next, start, o), start, o), start, o);
    const m1 = measure(next);
    if(m1.issues > m0.issues || m1.red > m0.red || m1.total > m0.total * 1.01 + 5) return {list, moved:0, m0, measure, shops:[]};
  }
  return {list:next, moved, m0, measure, shops:[...shopMoved]};
}
function shuffleList(){
  if(tasks.length < 3){ toast('Add some tasks first'); return; }
  const {list:next, moved, m0, measure, shops} = reorderRandomly(tasks, {fixAcquire:true});
  if(!moved){ toast('No safe reorder found: this list is already tightly ordered'); return; }
  const changed = next.filter((t, i) => t !== tasks[i]).length;
  pushUndo();
  tasks = next;
  renderAll();
  const m1 = measure(tasks);
  const dt = m1.total - m0.total;
  const shopTxt = shops.length ? ` Big shop buys moved: ${shops.slice(0, 3).join(', ')}${shops.length > 3 ? ` and ${shops.length - 3} more` : ''}.` : '';
  toast(`Shuffled: ${changed} task${changed === 1 ? '' : 's'} changed position.${shopTxt} Undo (Ctrl+Z) puts the old order back.`, '', shops.length ? 5000 : 0);
}


/* Switching an existing list to Ironman or Hardcore: put the opener in front and drop what it replaces
   (recorded by viewStep, so switching back puts them back) */
function openerInto(){
  if(!tasks.length || tasks.some(t => t.hc)) return false;
  const start = startState();
  const P = createPlanner(start, opts({variety:0}));
  emitOpener(P, hasStarterTask(), !!settings.questXp);
  const keys = new Set(P.out.map(t => parseRaw(t.raw).key).filter(Boolean));
  const rest = tasks.filter(t => { const p = parseRaw(t.raw); return !(p.kind === 'QUEST' && keys.has(p.key)); });
  let list = P.out.concat(rest);   /* ACQUIRE tasks: normalizeView, after this */
  const s2 = simulate(list, start, opts());
  list = list.filter((t, i) => !(levelTask(s2.rows[i].p) && s2.rows[i].redundant && !t.hc));
  tasks = list;
  highlightIdx = 0;
  return true;
}
