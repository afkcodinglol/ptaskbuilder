/* ============================================================
   Total Level Goal: type a total level and a random list of quests and training that gets there is planned
   from the end of your list. The window shows the end stats and the new tasks (moved, edited and deleted like
   the main list), Randomize plans another one, and Add To List puts the tasks after the ones you have.
   Its Account Type, Training Style and Questing, Skilling and Acquire Items switches are its own (settings.tl): the
   Planner's settings stay as they are. Globals from ui.js and engine.js.
   ============================================================ */

/* ---------------- Planning ---------------- */
const tlTotal = S => SKILLS.reduce((n, s) => n + lvl(S, s), 0);
/* the highest total level there is for this account type (a pure's Defence stays at 1) */
const tlMax = () => SKILLS.length * 99 - (settings.defPure ? 99 - lvl(sim.end, 'DEFENCE') : 0);
const tlWhy = goal => `Goal: ${goal.toLocaleString()} total level`;
/* one random entry of [[weight, value]] */
function tlPick(list, rng){
  let roll = rng() * list.reduce((a, [w]) => a + w, 0);
  for(const [w, v] of list){ roll -= w; if(roll <= 0) return v; }
  return list.length ? list[list.length - 1][1] : null;
}
/* A quest with everything it needs from here: minutes, and the total level after it (an estimate, only to
   choose by). null when the account can't do it (excluded, or short of quest points or combat). */
function tlQuestCost(P, k, o, st){
  const S = P.S, need = {}, gain = {}, ends = {}, cb = combatLevel(S), x0 = st.x || {}, x1 = {cook:x0.cook, eat:x0.eat, mage:x0.mage};
  let mins = 0, qp = S.qp, qpNeed = 0, more = 0;
  for(const x of P.closure(k, '', new Map()).keys()){
    if(S.done.has(x)) continue;
    const e = DB[x];
    if(!e || P.excluded(x)) return null;
    mins += entryMinutes(e, o); qp += e.qp || 0;
    if(fightsIn(e)) x1.eat = true;
    if(usesStaff(e)) x1.mage = true;
    for(const [s, {v, rec}] of Object.entries(mergedReqs(e, o))){
      if(rec && !o.enforceRec) continue;
      if(s === 'QP') qpNeed = Math.max(qpNeed, v);
      else if(s === 'CB'){
        /* a quest point goal takes quests that need more combat too, at the training's cost */
        if(v > cb + 10 && !tlShortQp(S, st) || v > tlCbMost(S, st)) return null;
        more = Math.max(more, v - cb);
      }
      else if(s === 'ATTSTR'){ if(v > lvl(S, 'ATTACK') + lvl(S, 'STRENGTH') + 10) return null; }
      else need[s] = Math.max(need[s] || 0, v);
    }
    for(const [s, xp] of Object.entries(e.xp || {})) gain[s] = (gain[s] || 0) + xp;
  }
  if(qpNeed > qp) return null;
  let total = 0, raised = 0;
  if((need.COOKING || 0) > lvl(S, 'COOKING')) x1.cook = true;
  if(more > 0 || x1.cook || Object.keys(need).some(s => eatsFood(s) && need[s] > lvl(S, s))) x1.eat = true;
  const extra = tlExtraLevels(st, x1);
  SKILLS.forEach(s => {
    const l = need[s] || 1;
    /* a slow skill's training counts three times, an ironman's four eight times: quests that need a lot of it
       are picked last */
    if(l > lvl(S, s)){ const t = trainMinutes(S, s, l, o); mins += (isFinite(t) ? t : 120) * (st.hard.has(s) ? 8 : st.slow.has(s) ? 3 : 1); }
    const end = ends[s] = lvlOf(Math.max(S.xp[s], xpFor(l)) + (gain[s] || 0));
    total += Math.max(end, st.floor[s] || 0, extra[s] || 0);
    if(end > st.from[s]) raised++;
  });
  /* past a combat stat's goal */
  if(Object.keys(st.lv).some(s => ends[s] > Math.max(st.lv[s], lvl(S, s)))) return null;
  if(st.qp && more > 0){ mins += more * 20; total += more * 3; }
  return {mins, total, raised, qp:qp - S.qp};
}
/* ---------------- Quest point and combat stat goals ----------------
   st.qp: quest points the list has to get to (0: none, or Questing off: then they are only a limit), st.lv: the
   level each combat stat with a goal ends at ({ATTACK: 60}). st.floor: the levels those take from here, kept
   free while quests are picked. The most quest points it may end with is o.qpMax (createPlanner leaves out quests
   that go past it) */
const TL_QP_OVER = 5;
/* an ironman's coins can need these, whatever the list is made of: their points are kept free */
const TL_QP_KEEP = ['PANDEMONIUM', 'CHILDREN_OF_THE_SUN', 'X_MARKS_THE_SPOT', 'CLIENT_OF_KOUREND'].map(id => 'QUEST:' + id);
const tlShortQp = (S, st) => Math.max(0, (st.qp || 0) - S.qp);
/* What an ironman's gathers add to a list (tlExtra: which of the three it needs): any Cooking training is all of it to
   35 on bought fish, with the Sailing that pays for them, the first task that eats needs the cakes (Thieving 25), and
   the first quest fight the staff of air and its runes, paid for with Sailing too (st.boat). {skill: level} */
const tlExtra = list => {
  const ps = list.map(t => parseRaw(t.raw));
  return {cook:ps.some(p => p.kind === 'SKILL' && p.skill === 'COOKING' && p.level), eat:ps.some(p => p.kind === 'QUEST' ? p.entry && fightsIn(p.entry) : p.kind === 'SKILL' && p.level && eatsFood(p.skill)),
    mage:ps.some(p => usesStaff(p.entry))};
};
const tlExtraLevels = (st, x) => !st.gathers || !x ? {} : {COOKING:x.cook ? COOK_TOP : 0, SAILING:x.cook ? x.mage ? st.boat.both : st.boat.cook : x.mage ? st.boat.mage : 0, THIEVING:x.eat ? CAKE_TOP : 0};
/* the total level with the goals' levels in, and an ironman's gathers (x: tlExtra) */
const tlTotalWith = (S, st, x = st.x) => { const f = tlExtraLevels(st, x); return SKILLS.reduce((n, s) => n + Math.max(lvl(S, s), st.floor[s] || 0, f[s] || 0), 0); };
/* the highest combat level the stat goals leave room for */
function tlCbMost(S, st){
  if(!Object.keys(st.lv).length) return 126;
  const top = s => st.lv[s] ? Math.max(st.lv[s], lvl(S, s)) : s === 'DEFENCE' && settings.defPure ? lvl(S, s) : 99;
  const hp = lvlOf([...COMBAT_TRAIN].reduce((n, s) => n + Math.max(0, xpFor(top(s)) - S.xp[s]) / 3, S.xp.HITPOINTS));
  return combatOf(s => s === 'HITPOINTS' ? hp : top(s));
}
/* whether getting from S to T takes a stat past its goal */
const tlPast = (S, T, st) => Object.keys(st.lv).some(s => lvl(T, s) > Math.max(st.lv[s], lvl(S, s)));
/* training to the stat goals: a planner with its tasks and end. When they can't be reached that way, with a quest
   that unlocks the training while Questing is off, or with quests that take another stat past its goal */
function tlGoalTrain(S, o, st){
  const jobs = Object.keys(st.lv).filter(s => st.lv[s] > lvl(S, s));
  if(!jobs.length) return createPlanner(S, o);
  let best = null;
  for(const x of [{}].concat(o.noQuests ? [{noQuests:false}] : [], [{noQuests:false, lvOpen:true}])){
    const P = createPlanner(S, Object.assign({}, o, x));
    P.trainMany(jobs.map(s => ({skill:s, target:st.lv[s], why:`Your goal: ${st.lv[s]} ${SKILL_LABEL(s)}`})));
    const bad = simulate(P.out, S, o).issues * 1000 + jobs.reduce((n, s) => n + Math.max(0, st.lv[s] - lvl(P.S, s)), 0);
    if(!best || bad < best.bad) best = {P, bad};
    if(!bad) break;
  }
  return best.P;
}
/* how far an end is from the goals: {short, over} in levels and points, over: levels past the stat goals, and
   qpOver: quest points past the limit */
function tlGoalGap(end, st, o){
  const off = Object.keys(st.lv).map(s => lvl(end, s) - st.lv[s]), sum = l => l.reduce((a, b) => a + b, 0);
  return {short:tlShortQp(end, st) + sum(off.map(x => Math.max(0, -x))), qpOver:o.qpMax ? Math.max(0, end.qp - o.qpMax) : 0, over:sum(off.map(x => Math.max(0, x)))};
}
/* the account after training Slayer to l (Slayer tasks train combat too) */
function tlSlayed(S, l){ const T = cloneState(S); applyTask(T, parseRaw(`SKILL:SLAYER:${l}`)); return T; }
/* whether a requirement can be trained without going past the stat goals */
function tlFitsGoals(S, x, st){
  const top = s => st.lv[s] ? Math.max(st.lv[s], lvl(S, s)) : 99;
  if(x.t === 'cb') return x.need <= tlCbMost(S, st);
  if(x.t === 'sum') return x.need <= top('ATTACK') + top('STRENGTH');
  return x.need <= top(x.skill) && (x.skill !== 'SLAYER' || !Object.keys(st.lv).length || !tlPast(S, tlSlayed(S, x.need), st));
}
/* training may not take a stat past its goal, and Slayer no further than that allows */
function tlGoalCaps(caps, S, st){
  const has = Object.keys(st.lv);
  has.forEach(s => { caps[s] = Math.max(lvl(S, s), Math.min(caps[s], st.lv[s])); });
  if(has.length){
    let l = lvl(S, 'SLAYER');
    while(l < caps.SLAYER && !tlPast(S, tlSlayed(S, l + 1), st)) l++;
    caps.SLAYER = l;
  }
  return caps;
}
/* Skills that take long for their XP from here (Slayer, Agility and Thieving; Prayer and early Magic on an
   ironman): under 18k XP an hour over the next levels, to 50 at least. Slayer always counts */
function tlSlow(S, o){
  const slow = new Set(['SLAYER']);
  SKILLS.forEach(s => {
    if(s === 'HITPOINTS') return;
    let xp = 0, hours = 0;
    for(let a = lvl(S, s), l = a; l < Math.min(99, Math.max(a + 10, 50)); l++){
      const m = bestMethod(s, l, S, o) || bestMethod(s, l, S, o, true), rate = m ? methRate(m, o) : 0;
      if(rate){ xp += xpFor(l + 1) - xpFor(l); hours += (xpFor(l + 1) - xpFor(l)) / rate; }
    }
    if(hours && xp / hours < 18000) slow.add(s);
  });
  return slow;
}
/* The skills a list only trains when something needs them: the slow ones while Questing and Skilling are both
   on, and on an ironman's Fast Track, whatever the switches say, the ones that take a lot of gathering first */
const TL_IRON_SKIP = ['RANGED', 'FARMING', 'SMITHING', 'CRAFTING'];
function tlSkip(S, o, {quests, skills, style}){
  const skip = quests && skills ? tlSlow(S, o) : new Set();
  if(style === 'fast' && o.mode === 'iron') TL_IRON_SKIP.forEach(s => skip.add(s));
  return skip;
}
/* How far each skill can be trained from here. Without quests, only as far as a method needs none. Farming past
   bagged plants and an ironman's Herblore need the farm runs (runs: the plan has them) */
function tlCaps(S, o, runs){
  const caps = {}, quests = !o.noQuests, P = createPlanner(S, o);
  SKILLS.forEach(s => {
    const cur = lvl(S, s);
    caps[s] = cur;
    if(s === 'HITPOINTS' || (o.defPure && s === 'DEFENCE')) return;
    if(!runs && o.mode === 'iron' && s === 'HERBLORE') return;
    if(runs && s === 'FARMING'){ caps[s] = 99; return; }
    const top = !runs && s === 'FARMING' ? 36 : 99;
    let l = cur;
    for(; l < top; l++){
      if(bestMethod(s, l, S, o)) continue;
      if(!quests) break;
      const zero = (METHODS[s] || []).find(m => m.from <= l && l < m.to && m.unlock.length), any = bestMethod(s, l, S, o, true);
      const keys = zero ? unlockKeys(zero, o) : any ? any.pre : [];
      if(!keys.length || keys.every(k => P.excluded(k))) break;
    }
    caps[s] = l;
  });
  return caps;
}
/* minutes the next level of a skill takes at level l (with the quests its method needs done) */
function tlLevelMins(S, s, l, o){
  const m = bestMethod(s, l, S, o) || bestMethod(s, l, S, o, true), r = m ? methRate(m, o) : 0;
  return (xpFor(l + 1) - xpFor(l)) / (r || 5000) * 60;
}
/* Random training to a total level: each skill gets a random liking, and level after level goes to a skill
   picked by that liking, so the list is different every time. Fast Track mostly takes the quickest next
   level; All-Rounder first gives every skill that hasn't gone up a level, then keeps them close together.
   Hitpoints follows the combat training. Returns {skill: level} */
function tlTargets(S, goal, o, rng, caps, st){
  const lv = {}, like = {};
  SKILLS.forEach(s => { lv[s] = lvl(S, s); like[s] = 0.15 + rng() * rng() * 2; });
  const cache = {};
  const mins = s => {
    const k = s + lv[s];
    return k in cache ? cache[k] : cache[k] = tlLevelMins(S, s, lv[s], o);
  };
  /* with few levels to give, a skill that needs a quest first (whose XP alone can be several levels) waits */
  const shut = s => (METHODS[s] || []).length && !bestMethod(s, lv[s], S, o);
  const hp = () => {
    let xp = S.xp.HITPOINTS;
    ['ATTACK', 'STRENGTH', 'DEFENCE', 'RANGED'].forEach(s => { xp += Math.max(0, xpFor(lv[s]) - S.xp[s]) / 3; });
    return lvlOf(xp);
  };
  const total = () => { const f = extra(); return SKILLS.reduce((n, s) => n + Math.max(s === 'HITPOINTS' ? hp() : lv[s], f[s] || 0), 0); };
  /* what an ironman's gathers add for the quests before and the skills that go up so far */
  const base = tlExtraLevels(st, st.x), up = s => lv[s] > lvl(S, s);
  const extra = () => {
    if(!st.gathers) return base;
    const f = Object.assign({}, base);
    SKILLS.forEach(s => { if(s !== 'HITPOINTS' && up(s)) for(const [k, l] of Object.entries(st.brings(s))) f[k] = Math.max(f[k] || 0, l); });
    return f;
  };
  /* the total level with one more level of a skill */
  const after = s => { lv[s]++; const n = total(); lv[s]--; return n; };
  for(let g = 0, t = total(); t < goal && g < 6000; g++){
    /* the last levels stay off combat, which would lift Hitpoints too */
    let pool = SKILLS.filter(s => lv[s] < caps[s]);
    if(goal - t <= 3 && pool.some(s => !COMBAT_TRAIN.has(s))) pool = pool.filter(s => !COMBAT_TRAIN.has(s));
    /* an ironman: a new skill only while there is room for what its first level brings along */
    if(st.gathers){ const fit = pool.filter(s => up(s) || after(s) <= goal); if(fit.length) pool = fit; }
    if(!pool.length) break;
    const fresh = st.style === 'wide' ? pool.filter(s => lv[s] <= st.from[s]) : [];
    if(fresh.length) pool = fresh;
    const want = x => st.style === 'fast' ? Math.sqrt(like[x]) / Math.pow(mins(x) + 0.5, 3)
      : fresh.length ? like[x] : like[x] / Math.pow(1 + lv[x] - st.from[x], 1.5) / Math.pow(mins(x) + 2, 0.4);
    /* Agility 40 to 50 trains at Canifis rooftop, a closely watched course: rarely picked */
    const tight = goal - t < pool.length * 2;
    const s = tlPick(pool.map(x => [want(x) * (tight && shut(x) ? 0.05 : 1) * (x === 'AGILITY' && lv[x] >= 40 && lv[x] < 50 ? 0.15 : 1), x]), rng);
    lv[s] = Math.min(caps[s], lv[s] + (fresh.length ? 1 : Math.min(1 + Math.floor(rng() * 3), goal - t)));
    if(st.gathers && s === 'COOKING') lv[s] = Math.max(lv[s], Math.min(caps[s], COOK_TOP));
    t = total();
  }
  const out = {};
  SKILLS.forEach(s => { if(s !== 'HITPOINTS' && lv[s] > lvl(S, s)) out[s] = lv[s]; });
  return out;
}
/* The list up to the task that reaches the total level; training that would go past it stops at the level
   that gets there */
function tlCut(list, start, o, goal){
  const s = simulate(list, start, o);
  for(let i = 0; i < list.length; i++){
    if(tlTotal(s.states[i + 1] || s.end) < goal) continue;
    const out = list.slice(0, i + 1), p = s.rows[i].p;
    if(levelTask(p)) for(let l = lvl(s.states[i], p.skill) + 1; l < p.level; l++){
      const raw = withLevel(list[i].raw, p, l), T = cloneState(s.states[i]);
      applyTask(T, parseRaw(raw));
      if(tlTotal(T) >= goal){ out[i] = Object.assign({}, list[i], {raw}); break; }
    }
    return out;
  }
  return list;
}
/* training only, from state S to the total level. The skills the list leaves out stay out while the others can
   get there; when they can't, the slow ones come in first, then an ironman's four (info.needed: which) */
function tlTrain(S, goal, o, rng, st){
  let runs = false, caps = tlGoalCaps(tlCaps(S, o, false), S, st), oo = o;
  /* the total level these caps come to; Hitpoints follows the combat training */
  const reach = c => SKILLS.reduce((n, s) => n + (s === 'HITPOINTS'
    ? lvlOf(S.xp[s] + [...COMBAT_TRAIN].reduce((x, k) => x + Math.max(0, xpFor(c[k]) - S.xp[k]) / 3, 0)) : c[s]), 0);
  const without = skip => { const c = Object.assign({}, caps); skip.forEach(s => { c[s] = lvl(S, s); }); return c; };
  const skips = [...st.slow], hard = skips.filter(s => st.hard.has(s)), quick = without(skips);
  if(reach(quick) >= goal) caps = quick;
  else if(skips.length){
    if(st.info.slowTop === undefined) st.info.slowTop = reach(quick);
    const most = without(hard), all = reach(most) < goal;
    if(!all) caps = most;
    skips.forEach(s => { if(all || !st.hard.has(s)) st.info.needed.add(s); });
  }
  /* a goal past what the usual methods reach: the farm runs join in (Farming to 99, an ironman's herbs) */
  if(reach(caps) < goal && !o.noQuests){ runs = true; oo = Object.assign({}, o, {farmRuns:true}); caps = tlGoalCaps(tlCaps(S, oo, true), S, st); }
  for(let g = 0;; g++){
    const want = tlTargets(S, goal, oo, rng, caps, st), P = createPlanner(S, oo);
    P.trainMany(Object.entries(want).map(([skill, target]) => ({skill, target, why:tlWhy(goal), bgOk:!runs})));
    /* two skills that each need a quest can go past the quest point limit together: the one left without its
       quest stays where it is */
    const shut = o.qpMax && g < 5 ? simulate(P.out, S, oo).rows.filter(r => r.issues.length && levelTask(r.p) && caps[r.p.skill] > lvl(S, r.p.skill)) : [];
    if(!shut.length) return tlCut(P.out, S, oo, goal);
    shut.forEach(r => { caps[r.p.skill] = lvl(S, r.p.skill); });
  }
}
/* Quests picked at random, each planned with what it needs; one at least (an opener's count). All-Rounder: until they gave about
   `share` of the levels, not counting the ones the skills still at their first level need. Fast Track: as long
   as a quest gives its levels about as fast as training would. With a quest point goal: until it is reached,
   whatever the style, quests that give a lot of points for their time and levels first */
function tlQuests(S, goal, share, o, rng, out, st){
  const banned = new Set(), keys = Object.values(DB).filter(e => e.type === 'QUEST').map(e => e.key), fast = st.style === 'fast';
  const train = st.train, ups = st.ups, mins = {};
  /* minutes the last of the quickest levels to the goal takes */
  const last = () => {
    const all = [];
    train.forEach(s => { for(let l = lvl(S, s); l < 99; l++) all.push(mins[s + l] || (mins[s + l] = tlLevelMins(S, s, l, o))); });
    return all.sort((a, b) => a - b)[Math.min(all.length, goal - tlTotalWith(S, st)) - 1] || Infinity;
  };
  const from = tlTotalWith(S, st), upTo = from + Math.max(0, goal - from - Math.max(0, train.length - ups(S))) * share;
  const go = n => st.qp ? tlShortQp(S, st) && tlTotalWith(S, st) <= goal : tlTotalWith(S, st) < (fast ? goal : Math.max(upTo, n ? 0 : goal));
  for(let g = 0, n = out.length; g < (st.qp ? 500 : 300) && go(n); g++){
    const P = createPlanner(S, o), cands = [], now = tlTotalWith(S, st), short = tlShortQp(S, st), worth = fast ? last() * (0.6 + rng() * 0.6) : 0;
    /* the skills that can still go up a level with `left` levels to give */
    const could = (up, left) => Math.max(up, Math.min(train.length, up + left)), best = could(ups(S), goal - now);
    for(const k of shuffle(keys.slice(), rng)){
      if(S.done.has(k) || banned.has(k) || P.excluded(k)) continue;
      const c = tlQuestCost(P, k, o, st), gain = c && c.total - now;
      if(!c || c.total > goal) continue;
      if(short){
        if(!c.qp) continue;
        /* more levels a point than there are left to give: rarely */
        const most = (goal - now + 1) / short, use = Math.max(0, gain) / c.qp;
        cands.push([Math.pow(c.qp / (c.mins + 10), 1.5) * (use > most ? Math.pow(most / use, 2) : 1), k]);
        if(cands.length >= 40) break;
        continue;
      }
      if(fast && n && c.mins > gain * worth) continue;
      const lost = fast ? 0 : best - could(c.raised, goal - c.total);
      if(lost > 0 && n) continue;
      /* Fast Track: the most levels for the time. All-Rounder: not one that uses up the levels other skills need */
      cands.push([fast ? Math.pow((0.2 + gain) / (c.mins + 5), 2) : Math.pow(0.2, lost) * (gain ? 1 : 0.05) / (c.mins + 20), k]);
      if(cands.length >= (fast ? 40 : 20)) break;
    }
    if(!cands.length) break;
    const k = tlPick(cands, rng);
    P.achieve([{key:k, why:tlWhy(goal)}]);
    /* past the goal after all, or a requirement that couldn't be planned: another quest */
    const x = tlExtra(out.concat(P.out));
    if(!P.S.done.has(k) || tlTotalWith(P.S, st, x) > goal || o.qpMax && P.S.qp > o.qpMax || P.out.some(t => /could not be planned/.test(t.why))){ banned.add(k); continue; }
    out.push(...P.out);
    S = P.S; st.x = x; n++;
  }
  return S;
}
/* Skilling off: only quests the account can do as it stands, so their XP and lamps make the levels. When no
   quest is left it can start, it has to train: the levels one of the closest quests is missing, then questing
   goes on. info.questTop: the total level questing alone got to. */
function tlQuestsOnly(S0, goal, o, rng, info, st){
  const P = createPlanner(S0, o), S = P.S, stuck = new Set(), keys = Object.values(DB).filter(e => e.type === 'QUEST').map(e => e.key);
  /* a quest point goal ends the questing when it is reached */
  const qpDone = () => st.qp && !tlShortQp(S, st);
  /* what the tasks before these need stays needed */
  const had = st.x, extra = () => { const x = tlExtra(P.out); return {cook:had.cook || x.cook, eat:had.eat || x.eat, mage:had.mage || x.mage}; };
  for(let g = 0; g < 600 && (st.x = extra(), tlTotalWith(S, st)) < goal && !qpDone(); g++){
    const now = tlTotalWith(S, st), open = keys.filter(k => !S.done.has(k) && !P.excluded(k));
    const ready = open.filter(k => P.isReady(k)).map(k => {
      const raw = P.questRaw(k), T = cloneState(S);
      applyTask(T, parseRaw(raw));
      return {k, raw, total:tlTotalWith(T, st, {cook:st.x.cook, eat:st.x.eat || fightsIn(DB[k]), mage:st.x.mage || usesStaff(DB[k])}), up:SKILLS.filter(s => lvl(T, s) > st.from[s]).length, qp:T.qp - S.qp, gap:tlGoalGap(T, st, o).over};
    }).filter(x => !x.gap || x.gap <= tlGoalGap(S, st, o).over);
    if(ready.length){
      const fit = ready.filter(x => x.total <= goal);
      const up = SKILLS.filter(s => lvl(S, s) > st.from[s]).length, short = tlShortQp(S, st), most = short && (goal - now + 1) / short;
      const x = fit.length ? tlPick(fit.map(x => { const m = entryMinutes(DB[x.k], o);
        if(short) return [x.qp ? Math.pow(x.qp / (m + 10), 1.5) * Math.min(1, Math.pow(most * x.qp / Math.max(0.1, x.total - now), 2)) : 0.001, x];
        return [st.style === 'fast' ? Math.pow((0.2 + x.total - now) / (m + 5), 2) : (1 + (x.up - up) * 6) / (m + 20), x]; }), rng)
        : ready.sort((a, b) => a.total - b.total)[0];
      P.emit(x.raw, tlWhy(goal));
      continue;
    }
    if(info.questTop === undefined) info.questTop = now;
    const near = open.filter(k => P.preDone(k) && !stuck.has(k)).map(k => {
      const m = P.miss(k);
      if(!m.length || m.some(x => x.t !== 'skill' && x.t !== 'cb' && x.t !== 'sum' || !tlFitsGoals(S, x, st))) return null;
      const mins = m.reduce((a, x) => a + (x.t === 'skill' ? reqTrainMinutes(S, x.skill, x.need, o) * (st.hard.has(x.skill) ? 8 : st.slow.has(x.skill) ? 3 : 1) : (x.need - x.have) * 20), 0);
      return isFinite(mins) ? {k, m, mins} : null;
    }).filter(Boolean).sort((a, b) => a.mins - b.mins);
    if(!near.length) break;
    const {k, m} = near[Math.floor(rng() * Math.min(3, near.length))], was = P.out.length, why = `${DB[k].name} needs `;
    P.trainMany(m.map(x => x.t === 'cb' ? {special:'cb', target:x.need, why:`${why}combat ${x.need}`}
      : x.t === 'sum' ? {special:'sum', target:x.need, why:`${why}Attack + Strength ${x.need}`}
      : x.skill === 'HITPOINTS' ? {special:'hp', target:x.need, why:`${why}${x.need} Hitpoints`}
      : {skill:x.skill, target:x.need, why:`${why}${x.need} ${SKILL_LABEL(x.skill)}`}));
    if(P.out.length === was || !P.isReady(k)) stuck.add(k);
  }
  if(qpDone() && tlTotalWith(S, st) < goal) info.qpStop = true;
  let out = tlCut(P.out, S0, o, goal);
  /* the combat and Prayer goals, and every quest done and still short: training does the rest */
  const G = tlGoalTrain(simulate(out, S0, o).end, o, st);
  out = out.concat(G.out);
  if(tlTotal(G.S) < goal) out = out.concat(tlTrain(G.S, goal, o, rng, st));
  return out;
}
/* tasks no longer needed for the total level go, from the end: training stops lower, quests nothing else
   needs come out. All-Rounder first takes only what leaves as many skills raised. */
function tlTrim(list, start, o, goal, st, missing){
  const t0 = performance.now();
  let s = simulate(list, start, o);
  for(const keep of st.style === 'wide' ? [true, false] : [false]) for(let i = list.length - 1; i >= 0 && tlTotal(s.end) > goal && performance.now() - t0 < 1500; i--){
    for(const next of tlLess(list, s, i, goal)){
      const n = simulate(next, start, o);
      if(n.issues > s.issues || tlTotal(n.end) < goal || missing(n.end, next) > missing(s.end, list) || keep && st.ups(n.end) < st.ups(s.end)) continue;
      list = next; s = n;
      break;
    }
  }
  return list;
}
/* the lists with less of task i, the least left first: training at lower levels, a quest gone. An ironman's Cooking
   on bought fish goes with its fish, all of it (they always go to 35) */
function tlLess(list, s, i, goal){
  const t = list[i], p = s.rows[i].p, over = tlTotal(s.end) - goal, without = () => list.filter((x, j) => j !== i && !(t.glass && x.glass && x.glass.id === t.glass.id));
  if(t.hc) return [];
  if(p.kind === 'QUEST') return /^Goal: /.test(t.why || '') ? [without()] : [];
  if(!levelTask(p) || s.rows[i].redundant) return [];
  if(t.glass) return [without()];
  const cur = lvl(s.states[i], p.skill), out = [];
  for(let l = Math.max(cur, p.level - over); l < p.level; l++) out.push(l <= cur ? without() : list.map((x, j) => j === i ? Object.assign({}, x, {raw:withLevel(x.raw, p, l)}) : x));
  return out;
}
/* the tasks addAcquires makes from the rest of the list: gathers, coin tasks, cakes, the fish Cooking cooks */
const tlMade = t => t.own === undefined && [ACQUIRE_WHY, GP_WHY, UNSTRUNG_WHY, HC_WHY, FOOD_WHY, LEVEL_WHY].some(w => (t.why || '').startsWith(w)) || !!t.glass && /^ACQUIRE:/i.test(t.raw);
/* The same for an ironman: the list without its gathers, coin tasks and cakes is trimmed and they are made again
   (make), so none stays behind for a task that went. They give levels too, so it takes a few tries, then
   one task at a time. Returns the lists to pick from: the trimmed one, and the closest one that ends short (training
   makes up the rest) */
function tlTrimMade(list, start, o, goal, st, missing, make){
  const t0 = performance.now(), left = () => performance.now() - t0 < 900, was = list;
  let s = simulate(list, start, o), under = null, more = 0;
  /* one try: taken when it is lower and still valid */
  const take = next => {
    next = make(next);
    let n = simulate(next, start, o);
    /* a level that came from a gather that went with it */
    if(n.issues > s.issues && left()){ next = repairLevels(next, start, o, s.issues) || next; n = simulate(next, start, o); }
    const t = tlTotal(n.end);
    if(n.issues > s.issues || foodLate(n, o) > foodLate(s, o) || missing(n.end, next) > missing(s.end, list) || t >= tlTotal(s.end)) return 0;
    if(t < goal){ if(!under || t > tlTotal(under.end)) under = {list:next, end:n.end}; return t - goal; }
    list = next; s = n;
    return 1;
  };
  for(let g = 0; g < 6 && tlTotal(s.end) > goal && left(); g++){
    const bare = list.filter(t => !tlMade(t)), b = tlTotal(simulate(bare, start, o).end), to = goal - (tlTotal(s.end) - b) + more;
    const next = to < b ? tlTrim(bare, start, o, to, st, missing) : bare;
    if(next === bare) break;
    const r = take(next);
    if(!r) break;
    /* too much off: the gathers went with it */
    if(r < 0) more += Math.max(1, Math.ceil(-r / 2));
  }
  for(const keep of st.style === 'wide' ? [true, false] : [false]) for(let i = list.length - 1, g = 0; i >= 0 && g < 15 && tlTotal(s.end) > goal && left(); i--){
    if(i >= list.length || tlMade(list[i])) continue;
    for(const next of tlLess(list, s, i, goal)){
      const n = simulate(next, start, o);
      if(n.issues > s.issues || tlTotal(n.end) < goal && !list[i].glass || keep && st.ups(n.end) < st.ups(s.end)) continue;
      g++;
      if(take(next) > 0) break;
    }
  }
  return [list, under && under.list].filter(l => l && l !== was);
}
/* What still goes past the goals comes off: quests nothing else needs while there are too many quest points
   (an ironman's memoirs pages last: the bot runs out of teleports without them), and levels of training for a
   combat stat that ends past its goal (a quest's XP or a lamp came on top) */
function tlEase(list, start, o, st, include){
  const t0 = performance.now(), left = () => performance.now() - t0 < 1500;
  let s = simulate(list, start, o), g = tlGoalGap(s.end, st, o), miss = tlMissing(include, s.end, list).length;
  const take = (next, better) => {
    const n = simulate(next, start, o), h = tlGoalGap(n.end, st, o), m = tlMissing(include, n.end, next).length;
    if(n.issues > s.issues || m > miss || h.short > g.short || !better(h)) return false;
    list = next; s = n; g = h; miss = m;
    return true;
  };
  const without = i => list.slice(0, i).concat(list.slice(i + 1));
  const kinds = [w => /^Goal: /.test(w), w => !/^(Goal|Your goal): /.test(w) && w !== MEMOIR_WHY, w => w === MEMOIR_WHY];
  for(let again = true; again && g.qpOver && left();){
    again = false;
    for(const kind of kinds) for(let i = list.length - 1; i >= 0 && !again && left(); i--)
      if(s.rows[i].p.kind === 'QUEST' && s.rows[i].p.entry.qp && !list[i].hc && kind(list[i].why || '')) again = take(without(i), h => h.qpOver < g.qpOver);
  }
  for(let again = true; again && g.over && left();){
    again = false;
    for(let i = list.length - 1; i >= 0 && !again && left(); i--){
      const p = s.rows[i].p;
      if(!levelTask(p) || !(st.lv[p.skill] && lvl(s.end, p.skill) > st.lv[p.skill]) || s.rows[i].redundant || !/^(Goal|Your goal): /.test(list[i].why || '')) continue;
      const cur = lvl(s.states[i], p.skill);
      for(let l = p.level - 1; l >= Math.max(cur, p.level - 8) && !again; l--)
        again = take(l <= cur ? without(i) : list.slice(0, i).concat([Object.assign({}, list[i], {raw:withLevel(list[i].raw, p, l)})], list.slice(i + 1)), h => h.over < g.over);
    }
  }
  return list;
}
/* a note that names a quest the list doesn't have (its last quests were cut) says what the task is for instead */
function tlNotes(list, goal, s){
  /* (an ironman's cakes left with nothing to eat them only count for the total) */
  if(!s.rows.some((r, i) => foodFor(r.p, s.states[i]))) list = list.map(t => (t.why || '').startsWith(FOOD_WHY) ? Object.assign({}, t, {why:tlWhy(goal)}) : t);
  const has = new Set(list.map(t => { const e = parseRaw(t.raw).entry; return e && e.name; }));
  const named = new Set(Object.values(DB).map(e => e.name));
  return list.map(t => {
    const [head, ...rest] = (t.why || '').split(' | ');
    const m = head.match(/^(?:Required for|Kudos for|Quest points (?:toward \d+ )?for) (.+?)(?: \(\d+\/\d+\))?$/) || head.match(/^(.+?) needs (?:combat |Attack \+ Strength )?\d/);
    return m && named.has(m[1]) && !has.has(m[1]) ? Object.assign({}, t, {why:[tlWhy(goal)].concat(rest).join(' | ')}) : t;
  });
}
/* The included tasks (picked in the window) a list doesn't have: a quest not done, a level not reached, a
   minigame or other task not in it */
function tlMissing(include, end, list){
  if(!include.length) return [];
  const raws = new Set(list.map(t => t.raw)), keys = new Set(list.map(t => parseRaw(t.raw).key));
  /* an ironman's gathers of one item are joined: one that brings at least as many counts
     (its min and max count from what is banked: 50-800 brings 751) */
  const items = raw => /^ACQUIRE:/i.test(raw) ? raw.slice(8).split('&').map(x => { const m = x.match(/^(.*),(\d+)-(\d+)$/); return [(m ? m[1] : x).trim().toLowerCase(), m ? +m[3] - +m[2] + 1 : 1]; }) : [];
  const most = {};
  list.forEach(t => items(t.raw).forEach(([k, n]) => { most[k] = Math.max(most[k] || 0, n); }));
  const gathered = raw => { const l = items(raw); return l.length > 0 && l.every(([k, n]) => most[k] >= n); };
  return include.filter(x => !(x.targets.every(t => end.done.has(t.key)) && x.skills.every(s => lvl(end, s.skill) >= s.level)
    /* repeating runs count when the planner set them up itself, with its own goal */
    && x.acts.every(a => raws.has(a.raw) || gathered(a.raw) || (DB[a.key] || {}).group === 'Repeating' && keys.has(a.key))));
}
/* The included tasks with everything they need, planned as the library would (Questing and Skilling off too:
   they were asked for by name). "Your goal: ..." keeps them out of what trimming to the total level may take.
   Quests done for their XP on the way (Questing on), or not; the other way when that leaves something unmet (an
   ironman's early Herblore only comes from quests) or goes past the goal */
function tlInclude(S, include, rng, goal, quests, {qpMax, qpKeep, lvMax, lampCfg} = {}){
  if(!include.length) return {S, out:[]};
  let best = null;
  const lv = lvMax ? {lvMax, lampCfg} : {}, open = Object.assign({}, lv, lvMax ? {lvOpen:true} : {}), qp = Object.assign({qpMax, qpKeep}, lv);
  /* within the quest point limit and the stat goals first; past them when they can't be done otherwise */
  for(const [xp, lim] of (qpMax ? [[quests, qp], [!quests, qp]] : []).concat(lvMax ? [[quests, lv]] : [], [[quests, open], [!quests, open]])){
    const P = tlIncludeOnce(S, include, rng, xp, lim), bad = (simulate(P.out, S, opts()).issues + tlMissing(include, P.S, P.out).length) * 1000
      + Math.max(0, tlTotal(P.S) - goal) + (qpMax ? Math.max(0, P.S.qp - qpMax) * 20 : 0)
      + Object.keys(lvMax || {}).reduce((n, s) => n + Math.max(0, lvl(P.S, s) - Math.max(lvMax[s], lvl(S, s))), 0) * 5;
    if(!best || bad < best.bad) best = {P, bad};
    if(!bad) break;
  }
  return best.P;
}
function tlIncludeOnce(S, include, rng, questXp, lim){
  const P = createPlanner(S, opts(Object.assign({rng, questXp, combatRoute:false, allowWild:include.some(x => x.wild)}, lim)));
  const mine = t => Object.assign({}, t, {why:(t.why || '').replace(/^Goal: /, 'Your goal: ')});
  const all = k => shuffle(include.slice(), rng).flatMap(x => x[k].map(mine));
  const targets = all('targets').filter(t => !S.done.has(t.key));
  if(targets.length) P.achieve(targets);
  all('skills').forEach(s => s.forced ? P.trainMany([{skill:s.skill, target:s.level, why:s.why, forced:s.forced}]) : P.addSkill(s.skill, s.level, s.why));
  all('acts').forEach(a => { P.S.done.delete(a.key); P.addActivity(a.key, a.raw, a.why); });
  return P;
}
/* One random list from `start` to the total level: {list, sim, total, info} */
function tlBuild({start, goal, goals = {}, quests, skills, style, include = [], fresh, recent, seed, unlockOnly}){
  const rng = mulberry32(seed), info = {};
  /* an ironman whose Planner settings leave Farming to the quests and farm runs gets no bagged plants here
     either (the main list would mark them as having no method) */
  const now = opts(), farm = now.mode === 'iron' && !!now.farmRoute && !!now.farmRuns;
  const over = {rng, questXp:false, skipCanifis:false, combatRoute:false, farmRoute:farm, farmRuns:farm, noQuests:!quests, ownQuests:true};
  if(goals.qp){ over.qpMax = goals.qp + TL_QP_OVER; if(now.mode === 'iron' && settings.acquire) over.qpKeep = TL_QP_KEEP; }
  /* the combat stats with a goal; lamps stop at it (a quest whose lamp is set to that stat follows the lamp order) */
  const lv = Object.fromEntries(Object.entries(goals.lv || {}).filter(([s, l]) => l && !(s === 'DEFENCE' && now.defPure)));
  if(Object.keys(lv).length){
    const c = JSON.parse(JSON.stringify(lampCfg(now)));
    c.order.concat(c.combat).forEach(x => { if(lv[x.s]) x.until = Math.min(x.until || 99, lv[x.s]); });
    for(const id of Object.keys(c.quests)) if(lv[c.quests[id]] && !(now.mode === 'iron' && id === 'CLIENT_OF_KOUREND')) delete c.quests[id];
    Object.assign(over, {lvMax:lv, lampCfg:c});
  }
  const o = opts(over), iron = o.mode === 'iron' && settings.acquire;
  /* an ironman's gathers, coin tasks and cakes, made again for the tasks a list has now */
  const make = iron ? l => dropRedundant(breakRuns(addAcquires(l, start, o), start, o), start, o) : null;
  /* what the list is made for: the style, the levels it starts from, and the skills training leaves out */
  const st = {style, info, floor:{}, qp:quests && !unlockOnly ? goals.qp || 0 : 0, lv, from:Object.fromEntries(SKILLS.map(s => [s, lvl(start, s)])), slow:tlSkip(start, o, {quests:quests && !unlockOnly, skills, style})};
  st.gathers = iron;
  st.x = {};
  /* {skill: level}: the levels an ironman's first training of a skill brings along: coins (Sailing) for its tools and
     supplies, cakes (Thieving) for what eats, all of Cooking to 35 */
  const brought = {};
  st.brings = s => {
    if(brought[s]) return brought[s];
    const e = simulate(addAcquires([{raw:`SKILL:${s}:${Math.min(99, lvl(start, s) + 3)}`, why:''}], start, o), start, o).end, r = brought[s] = {};
    SKILLS.forEach(k => { if(k !== 'HITPOINTS' && (k !== s || s === 'COOKING') && lvl(e, k) > lvl(start, k)) r[k] = lvl(e, k); });
    return r;
  };
  /* the Sailing that pays for the fish, for a first quest fight's staff and runes, and for both */
  st.boat = {cook:0, mage:0, both:0};
  if(iron){
    const fight = ['WITCHS_HOUSE', ...Object.keys(STRIKE_HP)].map(id => 'QUEST:' + id).find(k => usesStaff(DB[k]) && !start.done.has(k)), cook = `SKILL:COOKING:${COOK_TOP}`;
    const boat = l => { const e = simulate(addAcquires(l.filter(Boolean).map(raw => ({raw, why:''})), start, o), start, o).end; return lvl(e, 'SAILING') > lvl(start, 'SAILING') ? lvl(e, 'SAILING') : 0; };
    st.boat = {cook:st.brings('COOKING').SAILING || 0, mage:fight ? boat([fight]) : 0, both:boat([fight, cook])};
  }
  st.hard = new Set(style === 'fast' && o.mode === 'iron' ? TL_IRON_SKIP : []);
  info.needed = new Set();
  /* the skills training raises, and how many went up a level so far */
  st.train = SKILLS.filter(s => s !== 'HITPOINTS' && !st.slow.has(s) && !(o.defPure && s === 'DEFENCE'));
  st.ups = S => SKILLS.filter(s => lvl(S, s) > st.from[s]).length;
  const gap = end => { const g = tlGoalGap(end, st, o); return g.short + g.qpOver + g.over; };
  const missing = (end, list) => tlMissing(include, end, list).length * 100 + gap(end);
  const grow = (S, first) => {
    const out = [], begin = first && quests && skills && !unlockOnly;
    if(first){
      let inc = null;
      /* a new ironman starts like every ironman plan (the opener), when the goal leaves room for it */
      if(begin && fresh && openerOn()) for(const route of [true, false]){
        const P = createPlanner(S, o);
        emitOpener(P, false, route);
        const next = tlInclude(P.S, include, rng, goal, quests, over);
        if(over.qpMax && P.S.qp > over.qpMax || tlPast(S, P.S, st)) continue;
        /* All-Rounder: room for a level in each of the other skills too; an ironman: and for the Thieving that steals
           the opener's food */
        /* (and the Sailing for Witch's House's staff of air) */
        const cakes = iron ? Math.max(0, CAKE_TOP - lvl(next.S, 'THIEVING')) + Math.max(0, st.boat.mage - lvl(next.S, 'SAILING')) : 0;
        const room = cakes + (style === 'wide' ? Math.max(10, st.train.filter(s => lvl(next.S, s) <= st.from[s]).length + 5) : include.length ? 0 : 10);
        if(tlTotal(tlGoalTrain(next.S, o, st).S) <= goal - room){ out.push(...P.out); inc = next; break; }
      }
      /* the included tasks come next, and the rest of the list makes up the levels that are left */
      if(!inc) inc = tlInclude(S, include, rng, goal, quests && !unlockOnly, over);
      out.push(...inc.out);
      S = inc.S;
      info.incTotal = include.length ? tlTotalWith(S, st, tlExtra(inc.out)) : 0;   /* with what an ironman's gathers for them add */
      /* included tasks can need more quest points than the limit: then theirs is the limit */
      if(over.qpMax && S.qp > over.qpMax){ over.qpMax = o.qpMax = S.qp; info.incQp = S.qp; }
      if(Object.keys(lv).length){
        const G = tlGoalTrain(S, o, st);
        SKILLS.forEach(s => { st.floor[s] = lvl(G.S, s); });
        info.goalTotal = tlTotal(G.S);
        info.goalTrain = G.out.length > 0;
      }
      info.incQuests = new Set(inc.out.map(t => parseRaw(t.raw)).filter(p => p.kind === 'QUEST').map(p => p.key));
      info.incTrain = inc.out.some(t => levelTask(parseRaw(t.raw)));
    }
    st.x = tlExtra(out);
    if(!skills) return out.concat(tlQuestsOnly(S, goal, o, rng, info, st));
    if(begin) S = tlQuests(S, goal, 0.3 + rng() * 0.55, o, rng, out, st);
    const G = tlGoalTrain(S, o, st);
    if(G.out.length) st.x = tlExtra(out.concat(G.out));
    return out.concat(G.out, tlTrain(G.S, goal, o, rng, st));
  };
  let list = spread(dedupeList(grow(start, true)), start, recent, over);
  /* ordering, an ironman's gathers and lamps change the levels a little: top up or trim until it's right */
  let s = simulate(list, start, o);
  let top = null;
  const far = (n, l) => n.issues * 1000 + missing(n.end, l) * 10 + (tlTotal(n.end) < goal ? 100 + (goal - tlTotal(n.end)) * 5 : tlTotal(n.end) - goal);
  for(let g = 0, dips = 0; g < (iron ? 10 : 6); g++){
    const cut = gap(s.end) ? tlEase(list, start, o, st, include) : list;
    if(cut !== list){
      const again = iron ? addAcquires(cut, start, o) : cut, n = simulate(again, start, o), c = simulate(cut, start, o);
      const keep = again !== cut && n.issues <= c.issues && missing(n.end, again) <= missing(c.end, cut);
      list = keep ? again : cut; s = keep ? n : c;
    }
    const t = tlTotal(s.end), was = missing(s.end, list), short = tlGoalGap(s.end, st, o).short - tlShortQp(s.end, st);
    if(iron && (!top || far(s, list) < far(top.s, top.list))) top = {list, s};
    if(t === goal && !short) break;
    const next = [];
    /* short of the total level, or of the combat or Prayer goal (what goes past the total comes off next time) */
    if(t < goal || short){
      const add = grow(s.end, false);
      if(add.length) next.push(finishPlan(dedupeList(list.concat(assignLamps(add, s.end, o))), start, o, settings.acquire));
    } else if(iron) next.push(...tlTrimMade(list, start, o, goal, st, missing, make));
    else { const cut = tlTrim(list, start, o, goal, st, missing); if(cut !== list) next.push(cut); }
    let best = null;
    for(const l of next){
      const list = dropRedundant(breakRuns(l, start, o), start, o), n = simulate(list, start, o), nt = tlTotal(n.end);
      const m = missing(n.end, list);
      /* an ironman list may dip below the goal twice (all of its Cooking gone): training makes up the rest */
      const dip = iron && t > goal && nt < goal && dips < 2 && !best;
      if(n.issues > s.issues || m > was || (short ? m === was && t >= goal : t > goal && (nt >= t || nt < goal && !dip))) continue;
      if(!best || m < best.m || m === best.m && Math.abs(nt - goal) < Math.abs(tlTotal(best.s.end) - goal)) best = {list, s:n, m, dip};
      if(nt === goal) break;
    }
    if(!best) break;
    if(best.dip) dips++;
    list = best.list; s = best.s;
  }
  if(top && far(top.s, top.list) < far(s, list)){ list = top.list; s = top.s; }
  /* nothing that is already done */
  const live = list.filter((x, i) => !s.rows[i].redundant);
  if(live.length < list.length){ const n = simulate(live, start, o); if(n.issues <= s.issues && missing(n.end, live) <= missing(s.end, list) && tlTotal(n.end) >= Math.min(goal, tlTotal(s.end))){ list = live; s = n; } }
  /* what was trimmed or broken up can leave a gather straight after a Sailing, or a task short of coins: made again,
     kept when it ends on the same total with nothing more unmet */
  if(iron){
    const full = materialsFirst(list, start, o);
    if(full !== list){ const n = simulate(full, start, o); if(n.issues <= s.issues){ list = full; s = n; } }
    const poor = l => sailThenGather(l) + l.filter(t => GP_SHORT_RE.test(t.why || '')).length;
    for(const fix of [l => bankAfterSailing(l, start, o), make, l => repairLevels(make(l), start, o, s.issues) || l]) if(poor(list)){
      const l = fix(list), n = simulate(l, start, o);
      if(poor(l) < poor(list) && n.issues <= s.issues && foodLate(n, o) <= foodLate(s, o) && tlTotal(n.end) === tlTotal(s.end) && missing(n.end, l) <= missing(s.end, list)){ list = l; s = n; }
    }
  }
  list = tlNotes(list, goal, s);
  /* slow training still there for a quest that was cut again */
  const left = list.filter((t, i) => /^Goal: /.test(t.why || '') && levelTask(s.rows[i].p) && st.slow.has(s.rows[i].p.skill) && !info.needed.has(s.rows[i].p.skill)).length;
  info.missing = tlMissing(include, s.end, list).map(x => x.label);
  info.gap = tlGoalGap(s.end, st, o);
  return {list, sim:s, total:tlTotal(s.end), left, raised:SKILLS.filter(k => lvl(s.end, k) > st.from[k]).length, info};
}
const tlSig = list => list.map(t => t.raw).join('\n');
/* A few tries, the best one kept: nothing unmet, as close to the goal as it gets (never short of it when a try
   got there), then the quickest (Fast Track) or the one that raises the most skills (All-Rounder) */
function tlPlan(args){
  const t0 = performance.now(), off = r => (r.sim.issues + r.info.missing.length) * 1000
    + (r.info.gap.short ? 100 + r.info.gap.short * 5 : 0) + (r.info.gap.qpOver ? 100 + r.info.gap.qpOver * 20 : 0) + r.info.gap.over * 3 + (r.total < args.goal ? 100 + (args.goal - r.total) * 5 : Math.max(0, r.total - Math.max(args.goal, r.info.incTotal || 0, r.info.goalTotal || 0)));
  /* never the list that is there already, when another try made a different one */
  const like = r => tlSig(r.list) === args.last ? Infinity : r.left * 1e6 + Math.max(0, r.total - args.goal) * 100 + (args.style === 'fast' ? r.sim.total : -r.raised), close = args.skills ? 0 : 2;
  const run = a => {
    let best = null;
    for(let k = 0; k < 6; k++){
      const r = tlBuild(Object.assign({}, a, {seed:(Math.random() * 4294967296) >>> 0}));
      if(!best || Math.max(off(r), close) < Math.max(off(best), close) || Math.max(off(r), close) === Math.max(off(best), close) && like(r) < like(best)) best = r;
      const ms = performance.now() - t0;
      /* longer when something is still unmet: that list would need fixing by hand */
      if(off(best) <= close ? like(best) < 1e6 && (k >= 3 || ms > 1000) || ms > 2500 : ms > (best.sim.issues ? 9000 : 2500)) break;
    }
    return best;
  };
  let r = run(args);
  /* Questing off and training alone can't get there: the quests that unlock training come in (with a warning) */
  if(!args.quests && r.total < args.goal){ const top = r.total; r = run(Object.assign({}, args, {quests:true, unlockOnly:true})); r.info.skillTop = top; }
  return r;
}

/* ---------------- The window ---------------- */
const TL_DEFAULTS = {quests:true, skills:true, style:'fast', goal:0, qp:0, lv:{}, include:[]};
/* Training Style: what a list is made for */
const TL_STYLES = {wide:'Levels up as many different skills as it can.', fast:'Reaches the goal in the least time.'};
const tlCfg = () => Object.assign({}, TL_DEFAULTS, settings.tl || {});
const tlSet = x => { settings.tl = Object.assign(tlCfg(), x); save(); };
const tl = {tasks:[], sim:null, undo:[], sig:'', info:{}, goal:0, goals:{}, made:false, busy:false, home:''};
/* ---------------- Account Type and Acquire Items ----------------
   Both start on what the Planner is set to. Picking one here plans this window's list that way and leaves the
   Planner alone: while the window is open the settings it plans by are swapped (settingsAside keeps the Planner's,
   and save() writes those), and closing it puts them back. A picked account type holds until the Planner's changes */
const TL_ASIDE = ['mode', 'hardcore', 'hcw', 'defPure', 'acquire', 'farmRuns', 'lampCfg', 'lampCfgOther'];
const tlHome = () => settingsAside ? tl.home : viewKey();
const tlAcct = () => { const a = tlCfg().acct; return a && a.at === tlHome() && VIEW_NAME[a.is] ? a.is : tlHome(); };
const tlIron = k => k === 'iron' || k === 'hcim' || k === 'hcw';   /* the types that gather their items */
const tlAcquires = () => { const c = tlCfg(); return c.acquire !== undefined ? !!c.acquire : tlIron(tlHome()) ? !!(settingsAside || settings).acquire || tlHome() === 'hcw' && !settings.hcwAcq : true; };
function tlLend(){
  tlGiveBack();
  const key = tlAcct(), home = viewKey(), iron = tlIron(key), acquire = iron ? tlAcquires() : settings.acquire;
  if(key === home && acquire === settings.acquire) return;
  tl.home = home;
  settingsAside = Object.fromEntries(TL_ASIDE.map(k => [k, settings[k]]));
  if(key !== home){
    const pure = key.endsWith('+pure');
    settings.farmRuns = iron;
    /* pures have a Lamp priority of their own; one that was never set up plans with the default */
    if(pure !== !!settings.defPure){
      settings.lampCfg = JSON.parse(JSON.stringify(settings.lampCfgOther || (pure ? PURE_LAMP_CFG : DEFAULT_LAMP_CFG)));
      if(!lampReady()) settings.lampCfg.order = JSON.parse(JSON.stringify((pure ? PURE_LAMP_CFG : DEFAULT_LAMP_CFG).order));
    }
    setView(key);
  }
  settings.acquire = acquire;
  if(key === 'hcw') settings.farmRuns = acquire;   /* (without gathers it's planned as a Main) */
  sim = simulate(tasks, startState(), opts());
}
function tlGiveBack(){
  if(!settingsAside) return;
  Object.assign(settings, settingsAside);
  settingsAside = null;
  sim = simulate(tasks, startState(), opts());
}
/* the tiles as they are set; only ironmen and HC Worlds gather their items */
function tlAcctRender(){
  const key = tlAcct(), iron = tlIron(key), box = $('#tlAcquire'), tile = box.closest('.set-tile');
  $$('#tlAcct input').forEach(r => { r.checked = r.value === key; });
  box.disabled = !iron;
  box.checked = iron && tlAcquires();
  tile.classList.toggle('tl-off', !iron);
  tile.title = iron ? "Gathers quest and training items before they're needed (ACQUIRE tasks), with the coins and food for them. For this window only"
    : 'Only ironmen and HC Worlds gather their items: this account buys them';
}
/* one of the two changed: the limits and notes follow, and a list that is there is made again */
function tlAcctChange(x){
  tlSet(x);
  tlLend();
  tlAcctRender();
  tlLimits();
  tlStyleNote();
  tlMsg('');
  const c = tlCfg();
  if(tl.made && (c.quests || c.skills)) tlGenerate();
  else tlRender();
}
const tlListSig = () => [tlHome(), tlAcct(), tlAcquires(), listSig(tasks), tlTotal(sim.end), sim.end.qp].join('|');
const TL_LIST = {
  main:false, board:'#tlBoard', scroller:'#tlScroll', highlight:-1,
  get tasks(){ return tl.tasks; }, set tasks(v){ tl.tasks = v; },
  get sim(){ return tl.sim; },
  start:() => sim.end,
  undo:() => { tl.undo.push(JSON.stringify(tl.tasks)); if(tl.undo.length > 100) tl.undo.shift(); },
  render:() => tlRender()
};
const tlOpen = () => !$('#tlModal').classList.contains('modal-hidden');
function tlUndo(){
  if(!tl.undo.length){ toast('Nothing to undo in this list'); return; }
  tl.tasks = JSON.parse(tl.undo.pop());
  tlRender();
}
/* the button under Every Skill To */
function tlButton(){
  const now = tlTotal(sim.end), done = now >= tlMax();
  return `<button type="button" class="bg-btn tl-btn${done ? ' done' : ''}" id="tlBtn" title="Type a total level and get a random list of quests and training that reaches it, from the end of the list">
    <img src="${spriteUrl('Stats_icon')}" alt="" onerror="this.style.visibility='hidden'"><span><b>Total Level Goal</b><small>${done ? 'Done' : `Now ${now.toLocaleString()} of ${tlMax().toLocaleString()}`}</small></span></button>`;
}
function openTotalGoal(){
  if(needLamps()) return;
  tlLend();
  const now = tlTotal(sim.end);
  if(now >= tlMax()){ tlGiveBack(); toast(`Your list already ends at ${now.toLocaleString()} total level, the highest there is`); return; }
  /* the last list made is still there, unless the main list, account type or stats changed since */
  const sig = tlListSig();
  if(sig !== tl.sig){ Object.assign(tl, {tasks:[], undo:[], info:{}, made:false, sig}); tl.sim = simulate([], sim.end, opts()); }
  const c = tlCfg();
  $('#tlQuests').checked = c.quests; $('#tlSkills').checked = c.skills;
  $$('#tlStyle input').forEach(r => { r.checked = r.value === c.style; });
  tlAcctRender();
  /* included quests and levels your list has by now are left out */
  const open = c.include.filter(x => x.acts.length || tlMissing([x], sim.end, []).length);
  if(open.length < c.include.length) tlSet({include:open});
  tlIncRender();
  tlStyleNote();
  /* the goal typed last, or the next round hundred at least 50 levels up */
  $('#tlGoal').value = tl.made ? tl.goal : c.goal > now && c.goal <= tlMax() ? c.goal : Math.min(tlMax(), Math.ceil((now + 50) / 100) * 100);
  /* the goals typed last, when your list isn't there yet */
  TL_GOALS.forEach(x => {
    const was = x.get(c), v = tl.made ? x.get(tl.goals) : was > x.at(sim.end) ? was : 0, el = $(x.id);
    el.dataset.was = '';
    el.disabled = false;
    el.value = v || '';
  });
  tlLimits();
  tlGoalNote();
  tlMsg('');
  tlRender();
  openModal('#tlModal');
  setTimeout(() => { $('#tlGoal').focus(); $('#tlGoal').select(); }, 20);
}
/* where your list ends and the highest there is for the account type; a goal typed past it comes down to it */
function tlLimits(){
  const max = tlMax(), goal = $('#tlGoal');
  goal.dataset.max = max;
  if(+goal.value > max) goal.value = max;
  $('#tlNow').textContent = tlTotal(sim.end).toLocaleString();
  $('#tlMax').textContent = max.toLocaleString();
  TL_GOALS.forEach(x => {
    const now = x.at(sim.end), max = x.max(), el = $(x.id);
    el.dataset.max = max;
    /* nothing left to train (a pure's Defence, a 99): what was typed waits for an account type that can */
    const off = !!x.s && now >= max;
    if(off && !el.disabled) el.dataset.was = el.value;
    if(!off && el.disabled) el.value = el.dataset.was || '';
    el.disabled = off;
    if(off) el.value = ''; else if(+el.value > max) el.value = max;
    el.title = off ? (x.s === 'DEFENCE' && settings.defPure ? 'A pure stays at 1 Defence' : `Already ${now}`) : `Highest for this account: ${max}`;
  });
}
/* the optional goals under the total level: where an end stands, and the highest there is for this account */
/* the combat stats with a goal of their own (Hitpoints comes from training the others) */
const TL_STATS = ['ATTACK', 'STRENGTH', 'DEFENCE', 'RANGED', 'MAGIC', 'PRAYER'];
const TL_GOALS = [
  {id:'#tlQp', at:S => S.qp, get:g => g.qp || 0, max:() => { const P = createPlanner(sim.end, opts()); return Object.values(DB).reduce((n, e) => n + (e.type === 'QUEST' && !sim.end.done.has(e.key) && !P.excluded(e.key) ? e.qp || 0 : 0), sim.end.qp); }}
].concat(TL_STATS.map(s => ({s, id:'#tl' + s, at:S => lvl(S, s), get:g => (g.lv || {})[s] || 0, max:() => s === 'DEFENCE' && settings.defPure ? lvl(sim.end, s) : 99})));
/* digits only, and never past the highest there is: a bigger number becomes it (typed or pasted) */
function tlDigits(el){
  const was = el.value, max = +el.dataset.max || 0;
  let v = was.replace(/\D/g, '').replace(/^0+(?=\d)/, '');
  if(max && +v > max) v = String(max);
  if(v === was) return;
  /* the cursor stays where it was between the digits */
  const at = was.slice(0, el.selectionStart).replace(/\D/g, '').length;
  el.value = v;
  el.setSelectionRange(Math.min(at, v.length), Math.min(at, v.length));
}
/* up and down arrows: one more or less, from where your list ends when the box is empty */
function tlStep(el, by, from){
  const v = el.value ? +el.value + by : from + Math.max(0, by);
  el.value = Math.max(1, Math.min(+el.dataset.max || v, v));
}
/* what is typed in them: {goals: {qp, lv: {ATTACK: 60}}} (left out: any), or {err, id} */
function tlReadGoals(){
  const goals = {qp:0, lv:{}};
  for(const x of TL_GOALS){
    const n = Math.min(+$(x.id).value || 0, x.max()), now = x.at(sim.end);
    if(!n || $(x.id).disabled) continue;
    if(n < now) return {id:x.id, err:`Your list already ends at ${x.s ? `${now} ${SKILL_LABEL(x.s)}` : `${now} quest points`}. Type ${now} or more, or leave it empty.`};
    if(x.s) goals.lv[x.s] = n; else goals.qp = n;
  }
  return {goals};
}
function tlGoalNote(){
  $('#tlGoalNote').hidden = tlCfg().quests;
}
/* what the chosen style does, and the slow skills it leaves out */
function tlStyleNote(){
  const c = tlCfg(), skip = tlSkip(sim.end, opts(), c), slow = SKILLS.filter(s => skip.has(s)).map(SKILL_LABEL);
  $('#tlStyleNote').textContent = TL_STYLES[c.style] + (slow.length ? ` Only trained when needed: ${slow.join(', ')}.` : '');
}
/* ---------------- Included tasks: what every list has to have ---------------- */
/* a row of the Included Tasks lists (the window's and Add Tasks') */
function tlIncRender(){
  const inc = tlCfg().include;
  const rows = inc.map((x, i) => `<div class="tl-incrow"><img src="${esc(x.icon || '')}" alt="" onerror="this.style.visibility='hidden'"><span title="${esc(x.label)}">${esc(x.label)}</span><button type="button" class="osw-x" data-i="${i}" title="Take ${esc(x.label)} out" aria-label="Take ${esc(x.label)} out"></button></div>`).join('');
  $('#tlInc').innerHTML = rows || '<div class="tl-incnone">Quests, levels or anything else every list must have.</div>';
  $('#tlPickInc').innerHTML = rows || '<div class="tl-incnone">Nothing yet. Click a task to include it.</div>';
  $('#tlPickCount').textContent = inc.length ? `${inc.length} included. What they need is planned for you.` : '';
}
/* what the library's click (or its options window) would add to the list, kept as an included task */
function tlIncAdd(a){
  const keep = l => (l || []).map(({key, raw, skill, level, forced, why}) => ({key, raw, skill, level, forced, why}));
  const x = {id:tl.pickId, targets:keep(a.targets), skills:keep(a.skills), acts:keep(a.acts), wild:!!a.allowWild};
  x.label = x.acts.length === 1 && !x.targets.length && !x.skills.length ? (x.acts[0].why || a.label).replace(/^Goal: /, '') : a.label;
  const img = $$('#tlPickList .lib-item').filter(r => r.dataset.id === tl.pickId).map(r => r.querySelector('.lib-skill-icon'))[0];
  x.icon = a.acts && a.acts.length && a.acts[0].key === 'ACQUIRE' ? spriteSrc('ACQUIRE', a.acts[0].raw) : img ? img.src : '';
  const sig = x => JSON.stringify([x.targets.map(t => t.key), x.skills.map(s => [s.skill, s.level, s.forced]), x.acts.map(t => t.raw)]);
  let inc = tlCfg().include;
  if(inc.some(y => sig(y) === sig(x))){ toast(`${x.label} is already included`); return; }
  /* one goal per skill: a new level or method takes the place of the old one */
  if(/^skill:/.test(x.id)) inc = inc.filter(y => y.id !== x.id);
  tlIncSet(inc.concat([x]));
}
function tlIncSet(include){
  tlSet({include});
  tl.stale = true;
  tlIncRender();
  if(pickTo) tlPickRender();
}
function tlIncRemove(i){
  tlIncSet(tlCfg().include.filter((x, k) => k !== i));
  if(!pickTo) tlRefresh();
}
/* a list that is there already is made again with the included tasks as they are now */
function tlRefresh(){
  const c = tlCfg();
  if(tl.stale && tl.made && (c.quests || c.skills)) tlGenerate();
  tl.stale = false;
}
/* Add Tasks: the library's tabs (whole profiles and Every Quest aside), searched all at once */
const TL_PICK_TABS = {quests:'Quests', skills:'Skills', diaries:'Diaries', milestones:'Milestones', repeating:'Repeating', minigames:'Minigames'};
function tlPickItems(tab){
  return withSettings({libTab:tab, libCombat:''}, libItems).filter(it => !it.starter && !(it.preset && (it.preset.all || it.preset.profile)) && !(it.entry && it.entry.key === 'IRON_STARTER_PART1'))
    .filter(it => !(it.skill === 'DEFENCE' && settings.defPure));
}
function tlPickRender(){
  const q = $('#tlPickSearch').value.trim().toLowerCase(), picked = new Set(tlCfg().include.map(x => x.id)), tab = tl.pickTab;
  $$('#tlPickTabs button').forEach(b => { b.classList.toggle('on', !q && b.dataset.tab === tab); b.setAttribute('aria-selected', !q && b.dataset.tab === tab); });
  const html = q ? Object.keys(TL_PICK_TABS).map(k => { const r = libRows(tlPickItems(k).filter(it => !it.header), q, picked); return r && `<div class="lib-head">${TL_PICK_TABS[k]}</div>${r}`; }).join('')
    : libRows(tlPickItems(tab), '', picked);
  $('#tlPickList').innerHTML = html || '<div class="lib-empty">Nothing matches that search.</div>';
  $$('#tlPickList [title]').forEach(el => el.removeAttribute('title'));
}
function openTlPick(){
  tl.pickTab = tl.pickTab || 'quests';
  $('#tlPickSearch').value = '';
  pickTo = tlIncAdd;
  tlIncRender();
  tlPickRender();
  openModal('#tlPickModal');
  $('#tlPickList').scrollTop = 0;
  setTimeout(() => $('#tlPickSearch').focus(), 20);
}
function tlMsg(html){ const el = $('#tlErr'); el.innerHTML = html; el.hidden = !html; }
function tlGenerate(){
  if(tl.busy) return;
  const goal = Math.round(+$('#tlGoal').value), now = tlTotal(sim.end), {quests, skills, style, include} = tlCfg();
  if(!Number.isFinite(goal) || goal <= now){ tlMsg(`Type a total level above ${now.toLocaleString()}, where your list ends now.`); $('#tlGoal').focus(); return; }
  if(goal > tlMax()){ tlMsg(`${tlMax().toLocaleString()} is the highest total level${settings.defPure ? ' for a pure (1 Defence)' : ''}.`); $('#tlGoal').focus(); return; }
  if(!quests && !skills){ tlMsg('Turn on Questing or Skilling to make a list.'); return; }
  const read = tlReadGoals();
  if(read.err){ tlMsg(read.err); $(read.id).focus(); return; }
  const goals = read.goals;
  tlMsg('');
  tlSet(Object.assign({goal}, goals));
  tl.busy = true;
  $('#tlModal').classList.add('tl-busy');
  tlFoot();
  const go = () => {
    /* closed before it began: the settings are the Planner's again */
    if(!tlOpen()){ tl.busy = false; $('#tlModal').classList.remove('tl-busy'); return; }
    try {
      /* planned like any Autofill list, whatever Autofill is set to */
      const r = withSettings({autofill:true}, () => tlPlan({start:sim.end, goal, goals, quests, skills, style, include, last:tl.made ? tlSig(tl.tasks) : '', fresh:!tasks.length, recent:recentSkills(tasks.length)}));
      Object.assign(tl, {tasks:r.list, undo:[], info:Object.assign({quests, skills}, r.info), goal, goals, made:true, stale:false, sig:tlListSig()});
      TL_LIST.highlight = -1;
    } finally {
      tl.busy = false;
      $('#tlModal').classList.remove('tl-busy');
      tlRender();
      $('#tlScroll').scrollTop = 0;
    }
  };
  /* after the loading bar is painted (or after 150 ms in a hidden tab, which paints nothing) */
  let ran = false;
  const once = () => { if(!ran){ ran = true; go(); } };
  requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(once, 0)));
  setTimeout(once, 150);
}
/* what the list had to do that its switches say no to, and anything else to know before adding it */
function tlWarnings(){
  if(!tl.made || !tl.tasks.length) return [];
  const include = tlCfg().include.length > 0, out = [], rows = tl.sim.rows, total = tlTotal(tl.sim.end), n = x => x.toLocaleString();
  const train = rows.filter(r => levelTask(r.p) && !r.redundant).length;
  /* quests for the included tasks were asked for */
  const quests = rows.filter(r => r.p.kind === 'QUEST' && !r.redundant && !(tl.info.incQuests && tl.info.incQuests.has(r.p.key))).length;
  const stats = TL_STATS.filter(s => (tl.goals.lv || {})[s]), many = tl.info.incTrain || stats.length > 1;
  const fors = [tl.info.incTrain && 'your included tasks', tl.info.goalTrain && (stats.length > 2 ? 'your combat stat goals' : `your ${stats.map(SKILL_LABEL).join(' and ')} goal${stats.length > 1 ? 's' : ''}`)].filter(Boolean).join(' and ');
  const tasksOf = k => `${k} training task${k === 1 ? '' : 's'}`;
  if(!tl.info.skills && train) out.push(tl.info.questTop !== undefined
    ? `<b>Skilling was needed.</b> With the levels you have, quests alone only reach ${n(tl.info.questTop)} total level, so ${tasksOf(train)} had to be added to get to ${n(tl.goal)}${fors ? ` and for ${fors}` : ''}.`
    : tl.info.qpStop ? `<b>Skilling was needed.</b> The quests stop at your quest point goal, so ${tasksOf(train)} had to be added to get to ${n(tl.goal)}${fors ? ` and for ${fors}` : ''}.`
    : fors ? `<b>Skilling was needed.</b> ${train === 1 ? '1 training task is' : `${tasksOf(train)} are`} in the list for ${fors} and what ${many ? 'they need' : 'it needs'}.`
    : `<b>Skilling was needed.</b> ${train === 1 ? '1 training task is' : `${tasksOf(train)} are`} in the list for levels these quests' items take to gather.`);
  if(!tl.info.quests && quests) out.push(tl.info.skillTop !== undefined
    ? `<b>Questing was needed.</b> Training that needs no quest only reaches ${n(tl.info.skillTop)} total level, so ${quests} quest${quests === 1 ? '' : 's'} that unlock more training had to be added.`
    : `<b>Questing was needed.</b> ${quests} quest${quests === 1 ? ' is' : 's are'} in the list to pay for or unlock the items this training uses.`);
  if(tl.info.slowTop !== undefined){
    const names = SKILLS.filter(s => tl.info.needed.has(s) && rows.some(r => levelTask(r.p) && r.p.skill === s && !r.redundant)).map(SKILL_LABEL);
    if(names.length) out.push(`<b>More skills were needed.</b> The ones this list would keep to only reach about ${n(tl.info.slowTop)} total level, so ${names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]} are` : `${names[0]} is`} trained as well.`);
  }
  if(total > tl.goal) out.push(`This list ends at ${n(total)} total level, ${n(total - tl.goal)} past your goal of ${n(tl.goal)}${tl.undo.length ? '' : tl.info.incTotal > tl.goal ? ': your included tasks and what they need take it there' : tl.info.goalTotal > tl.goal ? `: ${fors} need${many ? '' : 's'} that many levels` : `: a quest's XP goes over it`}.`);
  if(total < tl.goal) out.push(`This list ends at ${n(total)} total level, ${n(tl.goal - total)} short of your goal of ${n(tl.goal)}.`);
  /* the goals under the total level */
  const end = tl.sim.end, G = tl.goals, by = !tl.undo.length;
  if(G.qp && end.qp > G.qp + TL_QP_OVER) out.push(`This list ends at ${end.qp} quest points, ${end.qp - G.qp} past your goal of ${G.qp}${by ? tl.info.incQp ? ': your included tasks need that many' : ': the quests this list needs give that many' : ''}.`);
  if(G.qp && tl.info.quests && end.qp < G.qp) out.push(`This list ends at ${end.qp} quest points, ${G.qp - end.qp} short of your goal of ${G.qp}${by ? `. The quests left need more levels than ${n(tl.goal)} total level leaves room for` : ''}.`);
  const miss = (l, word, why) => { if(l.length) out.push(`<b>${word} your goal${l.length > 1 ? 's' : ''}:</b> ${l.map(s => `${SKILL_LABEL(s)} ends at ${lvl(end, s)} (goal ${G.lv[s]})`).join(', ')}.${by ? ` ${why}` : ''}`); };
  miss(stats.filter(s => lvl(end, s) > G.lv[s]), 'Past', `${include ? 'Your included tasks or other quests' : 'Quests in this list'} give that XP or need those levels.`);
  miss(stats.filter(s => lvl(end, s) < G.lv[s]), 'Short of', tl.info.quests ? 'No training this list can use gets there.' : 'Training further takes a quest, and Questing is off.');
  if((tl.info.missing || []).length) out.push(`<b>Not included:</b> ${tl.info.missing.map(esc).join(', ')}. This account can't do ${tl.info.missing.length === 1 ? 'it' : 'them'}, or something needed for ${tl.info.missing.length === 1 ? 'it' : 'them'} couldn't be planned.`);
  if(tl.sim.issues) out.push(`${tl.sim.issues} task${tl.sim.issues === 1 ? ' is' : 's are'} missing something where ${tl.sim.issues === 1 ? 'it is' : 'they are'} (marked in red below). Fix here on the card plans it.`);
  return out;
}
function tlRender(){
  const start = sim.end, n = x => x.toLocaleString();
  tl.sim = simulate(tl.tasks, start, opts());
  const end = tl.sim.end, rows = tl.sim.rows, total = tlTotal(end), has = tl.tasks.length > 0;
  /* end stats: top, where your list ends now; bottom, after these tasks (green when they raise it, red when they miss its goal) */
  $('#tlStats').innerHTML = SKILLS.map(s => {
    const a = lvl(start, s), b = lvl(end, s), goal = has && (tl.goals.lv || {})[s];
    return `<div class="sk${b > a ? ' up' : ''}${goal && b !== goal ? ' tl-miss' : ''}" title="${SKILL_LABEL(s)}: ${a}${b > a ? ` to ${b}` : ''}${goal ? ` (goal ${goal})` : ''}"><img src="${iconUrl(s)}" alt="${SKILL_LABEL(s)}" onerror="this.style.visibility='hidden'"><div class="sk-nums"><span class="sk-top">${a}</span><span class="sk-slash"></span><span class="sk-bot">${b}</span></div></div>`;
  }).join('');
  /* green on its goal, red when not */
  const mark = (goal, v, over = 0) => !has || !goal ? '' : v >= goal && v <= goal + over ? 'tl-good' : 'tl-bad';
  $('#tlStatFoot').innerHTML = `<span class="${has ? total >= tl.goal ? 'tl-good' : 'tl-bad' : ''}">Total level: ${n(total)}</span><span>Combat ${combatLevel(end)}</span><span class="${tl.info.quests === false && end.qp <= tl.goals.qp + TL_QP_OVER ? '' : mark(tl.goals.qp, end.qp, TL_QP_OVER)}">QP ${end.qp}</span>`;
  const quests = rows.filter(r => r.p.kind === 'QUEST' && !r.redundant).length, train = rows.filter(r => levelTask(r.p) && !r.redundant).length;
  const up = SKILLS.filter(s => lvl(end, s) > lvl(start, s)).length;
  $('#tlSum').innerHTML = has ? `<span><b>${tl.tasks.length}</b> tasks</span><span><b>${quests}</b> quest${quests === 1 ? '' : 's'}</span><span><b>${train}</b> training</span><span title="Skills that go up at least a level"><b>${up}</b> skill${up === 1 ? '' : 's'} raised</span><span><b>${fmtTime(tl.sim.total)}</b></span>` : '';
  const warn = tlWarnings();
  $('#tlWarn').innerHTML = warn.map(w => `<div>${ICON.warn}<span>${w}</span></div>`).join('');
  $('#tlWarn').hidden = !warn.length;
  if(has) drawCards(TL_LIST);
  else $('#tlBoard').innerHTML = `<div class="empty-state"><div class="es-title">${tl.made ? 'No tasks left' : 'No list yet'}</div><div>${tl.made ? 'Randomize makes a new list.' : 'Type the total level you want and press Randomize.'}</div></div>`;
  tlFoot();
}
function tlFoot(){
  const has = tl.tasks.length > 0, k = tasks.length;
  ['#tlAdd', '#tlCopy', '#tlExport'].forEach(id => { $(id).disabled = !has || tl.busy; });
  $('#tlRandom').disabled = tl.busy;
  $('#tlUndo').disabled = !tl.undo.length || tl.busy;
  $('#tlAdd').textContent = has ? `Add ${tl.tasks.length} Task${tl.tasks.length === 1 ? '' : 's'}` : 'Add To List';
  const acct = tlAcct(), home = tlHome(), after = `after the ${k.toLocaleString()} task${k === 1 ? '' : 's'} already in your list`;
  $('#tlNote').textContent = acct !== home
    ? `Made for ${VIEW_NAME[acct]}. ${k ? `Your planner is on ${VIEW_NAME[home] || home} and stays there: these go ${after}.` : `Adding it switches your planner from ${VIEW_NAME[home] || home} to ${VIEW_NAME[acct]}.`}`
    : k ? `Goes ${after}.` : 'Your list is empty: these become its first tasks.';
}
/* The goal list goes on the end of your list with one gather per item over both. An ironman's gathers and coin tasks
   are made again over the whole list, as when anything else is added (planAndInsertNow): more rope is more of your
   first rope gather, never a second one. If that doesn't hold what the window showed (nothing more unmet or short of
   coins, every quest, the total level and its other goals), and in a planner that doesn't gather, the tasks stay as
   they are and only the doubled gathers are joined (tlFold). The doubled gathers' own XP goes with them: the levels
   that leaves short are trained at the end. */
function tlJoin(all, at, {goal:asked, goals}){
  const S0 = startState(), o = opts(), was = simulate(all, S0, o), goal = tlTotal(was.end), G = goals || {};
  const poor = l => l.filter(t => GP_SHORT_RE.test(t.why || '')).length, stats = TL_STATS.filter(s => (G.lv || {})[s]);
  const holds = l => { const n = simulate(l, S0, o);
    return n.issues <= was.issues && tlTotal(n.end) >= goal && poor(l) <= poor(all) && [...was.end.done].every(k => n.end.done.has(k))
      && (!gathering() || questShort(l, S0, o) <= questShort(all, S0, o))
      && stats.every(s => lvl(n.end, s) === lvl(was.end, s)) && (!G.qp || n.end.qp <= Math.max(was.end.qp, G.qp + TL_QP_OVER)); };
  const again = l => {
    l = repairLevels(dropRedundant(addAcquires(l, S0, o), S0, o), S0, o, was.issues);
    return l && checkGathers(tlFold(dropRedundant(questLevels(l, S0, o), S0, o), S0, o), S0, o);
  };
  const joined = l => {
    l = tlFold(l, S0, o, at);
    l = repairLevels(l, S0, o, was.issues, x => x) || l;
    return gathering() ? checkGathers(l, S0, o) : l;
  };
  for(const make of gathering() ? [again, joined] : [joined]){
    let l = make(all);
    for(let g = 0; l && g < 4; g++){
      const end = simulate(l, S0, o).end, miss = goal - tlTotal(end), mins = s => reqTrainMinutes(end, s, lvl(was.end, s), o);
      if(miss <= 0) break;
      let n = 0;
      const add = SKILLS.filter(s => s !== 'HITPOINTS' && lvl(end, s) < lvl(was.end, s)).sort((a, b) => mins(a) - mins(b)).filter(s => n < miss && (n += lvl(was.end, s) - lvl(end, s)))
        .map(s => ({raw:`SKILL:${s}:${lvl(was.end, s)}${s === 'SAILING' && lvl(was.end, s) > SAIL_GP_TO ? ':CARGO' : ''}`, why:tlWhy(asked || goal)}));
      if(!add.length) break;
      l = make(l.concat(add));
    }
    if(l && holds(l)) return l;
  }
  return gathering() && sailThenGather(all) > sailThenGather(all.slice(0, at)) + sailThenGather(all.slice(at)) ? bankAfterSailing(all, S0, o) : all;
}
/* One gather per item: each single-item gather the planner made (and any from `at` on) goes into the first one of that
   item above it, by what it would add to the bank where it stands. Tools are gathered once; mind runes, and raw food a
   bank cook in between would use up, keep their own (addAcquires) */
function tlFold(all, S0, o, at = Infinity){
  const list = all.slice(), one = t => { const p = acqParts(t.raw); return p.length === 1 ? p[0] : {}; }, tools = new Set([...TOOL_ITEMS].map(k => acquireName(k).toLowerCase()));
  for(let i = 1; i < list.length; i++){
    const x = one(list[i]), made = (list[i].why || '').startsWith(ACQUIRE_WHY);
    if(!x.id || !made && i < at || x.id === STRIKE_RUNE.toLowerCase()) continue;
    const j = list.findIndex((t, k) => k < i && one(t).id === x.id);
    if(j < 0 || /^raw /.test(x.id) && list.slice(j, i).some(t => /^SKILL:COOKING:\d+:BANK/i.test(t.raw))) continue;
    const have = (simulate(list.slice(0, i), S0, o).end.items || {})[x.id] || 0;
    if(!(tools.has(x.id) && x.max <= 1) && have < x.min) list[j] = acqMore(list[j], x.id, x.max - have, made ? list[i].why.slice(ACQUIRE_WHY.length).split(':')[0] : 'a later task');
    list.splice(i--, 1);
    if(i + 1 < at) at--;
  }
  return list;
}
function tlAdd(){
  if(!tl.tasks.length || tl.busy) return;
  const at = tasks.length, all = dedupeList(tasks.concat(tl.tasks)), added = all.length - at, dup = tl.tasks.length - added;
  if(added <= 0){ toast('Those tasks are already in your list'); return; }
  /* the Planner's own settings from here on. A list made for another account type, put in an empty planner, takes
     the planner to that type (it would be planned as the wrong account from then on); Undo goes back */
  const acct = tlAcct(), home = tlHome(), acquire = tlAcquires(), moved = !at && acct !== home;
  tlGiveBack();
  pushUndo();
  if(moved){ ironDefaults(acct); setView(acct); resetViews(); }
  /* so does Acquire Items: with that type, and on HC Worlds, where it decides the rules the list is planned by
     (an empty planner, or one that never chose) */
  const follow = moved ? tlIron(acct) : acct === home && acct === 'hcw' && (!at || !settings.hcwAcq), flip = follow && settings.acquire !== acquire;
  if(flip) settings.acquire = acquire;
  if(follow && acct === 'hcw'){ settings.farmRuns = acquire; settings.hcwAcq = true; }
  const mine = new Set(tl.tasks), raws = tl.tasks.map(t => t.raw), wants = {goal:tl.goal, goals:tl.goals};
  closeModal('#tlModal');
  Object.assign(tl, {tasks:[], undo:[], made:false, sig:''});
  /* they are in your list now */
  tlSet({include:[]});
  const put = () => {
    tasks = at ? tlJoin(all, at, wants) : all;
    if(added > 3) pushHistory(raws);
    highlightIdx = Math.max(0, tasks.findIndex(t => mine.has(t)));
    renderAll();
    /* (nothing in either list could go in between) */
    const wet = gathering() ? tasks.findIndex((t, i) => i && sailThenGather([tasks[i - 1], t])) : -1;
    toast(`Total Level Goal: added ${added} task${added === 1 ? '' : 's'}${dup > 0 ? `; ${dup} already in the list` : ''}.${moved ? ` Your planner is now on ${VIEW_NAME[acct]}.` : ''}${flip ? ` Gather Quest Items is now ${acquire ? 'on' : 'off'} there.` : ''} Your list ends at ${tlTotal(sim.end).toLocaleString()} total level.${wet > 0 ? ` Task #${wet + 1} gathers right after Sailing, which can crash the bot: put a quest or skill task in between.` : ''} Undo (Ctrl+Z) takes them out.`, wet > 0 ? 'warn' : 'ok', wet > 0 ? 9000 : 5000);
  };
  /* making the gathers again takes a second or two on a long list */
  if(at && gathering()) withPlanning('Adding your goal list', put); else put();
}
function bindTotalGoal(){
  bindBoard(TL_LIST);
  $('#baseGoals').addEventListener('click', e => { if(e.target.closest('#tlBtn')) openTotalGoal(); });
  $('#tlRandom').addEventListener('click', tlGenerate);
  ['#tlGoal'].concat(TL_GOALS.map(x => x.id)).forEach(id => {
    const at = (TL_GOALS.find(x => x.id === id) || {at:tlTotal}).at;
    $(id).addEventListener('keydown', e => {
      if(e.key === 'Enter'){ e.preventDefault(); tlGenerate(); }
      else if(e.key === 'ArrowUp' || e.key === 'ArrowDown'){ e.preventDefault(); tlStep(e.target, e.key === 'ArrowUp' ? 1 : -1, at(sim.end)); tlMsg(''); }
    });
    $(id).addEventListener('input', e => { tlDigits(e.target); tlMsg(''); });
  });
  /* a switch makes a new list at once when there is one to replace */
  [['#tlQuests', 'quests'], ['#tlSkills', 'skills']].forEach(([id, k]) => $(id).addEventListener('change', e => {
    tlSet({[k]:e.target.checked});
    const c = tlCfg();
    tlMsg(c.quests || c.skills ? '' : 'Turn on Questing or Skilling to make a list.');
    tlStyleNote();
    tlGoalNote();
    if(tl.made && (c.quests || c.skills)) tlGenerate();
  }));
  $('#tlStyle').addEventListener('change', e => {
    tlSet({style:e.target.value});
    tlStyleNote();
    if(tl.made) tlGenerate();
  });
  $('#tlAcct').addEventListener('change', e => tlAcctChange({acct:e.target.value === tlHome() ? undefined : {is:e.target.value, at:tlHome()}}));
  $('#tlAcquire').addEventListener('change', e => tlAcctChange({acquire:e.target.checked}));
  /* closed in any way: the Planner's own settings come back */
  new MutationObserver(() => { if(!tlOpen()) tlGiveBack(); }).observe($('#tlModal'), {attributes:true, attributeFilter:['class']});
  $('#tlUndo').addEventListener('click', tlUndo);
  $('#tlIncAdd').addEventListener('click', openTlPick);
  ['#tlInc', '#tlPickInc'].forEach(id => $(id).addEventListener('click', e => { const b = e.target.closest('.osw-x'); if(b) tlIncRemove(+b.dataset.i); }));
  $('#tlPickTabs').innerHTML = Object.entries(TL_PICK_TABS).map(([k, n]) => `<button type="button" class="osw-tab" role="tab" data-tab="${k}">${n}</button>`).join('');
  $('#tlPickTabs').addEventListener('click', e => { const b = e.target.closest('button'); if(!b) return; tl.pickTab = b.dataset.tab; $('#tlPickSearch').value = ''; tlPickRender(); $('#tlPickList').scrollTop = 0; });
  $('#tlPickSearch').addEventListener('input', () => { tlPickRender(); $('#tlPickList').scrollTop = 0; });
  /* a click includes it; on one that is included already it takes it out (a skill, minigame or gather opens its
     options again) */
  $('#tlPickList').addEventListener('click', e => {
    const it = e.target.closest('.lib-item'); if(!it) return;
    const id = it.dataset.id, at = tlCfg().include.findIndex(x => x.id === id);
    if(at >= 0 && !/^skill:/.test(id) && !((DB[id] || {}).type === 'ACTIVITY' && DB[id].param)){ tlIncRemove(at); return; }
    tl.pickId = id;
    onLibClick(id);
  });
  /* closed in any way (Done, the X, Escape, a click beside it): picks go to the main list again */
  new MutationObserver(() => { if(pickTo && $('#tlPickModal').classList.contains('modal-hidden')){ pickTo = null; tlRefresh(); } })
    .observe($('#tlPickModal'), {attributes:true, attributeFilter:['class']});
  $('#tlAdd').addEventListener('click', tlAdd);
  /* the list here as text, without adding it to yours */
  $('#tlCopy').addEventListener('click', () => copyText(tlSig(tl.tasks), `Copied ${tl.tasks.length} task${tl.tasks.length === 1 ? '' : 's'}`));
  $('#tlExport').addEventListener('click', () => openExport(tl.tasks));
}
bindTotalGoal();
renderBaseGoals();
