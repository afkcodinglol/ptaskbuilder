/* ============================================================
   Total Level Goal: type a total level and a random list of quests and training that gets there is planned
   from the end of your list. The window shows the end stats and the new tasks (moved, edited and deleted like
   the main list), Randomize plans another one, and Add To List puts the tasks after the ones you have.
   Its Training Style and Questing and Skilling switches are its own (settings.tl): Planner settings are neither read for them nor
   changed. Globals from ui.js and engine.js.
   ============================================================ */

/* ---------------- Planning ---------------- */
const tlTotal = S => SKILLS.reduce((n, s) => n + lvl(S, s), 0);
/* the highest total level there is for this account type (a pure's Defence stays at 1) */
const tlMax = () => SKILLS.length * 99 - (settings.defPure ? 98 : 0);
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
  const S = P.S, need = {}, gain = {};
  let mins = 0, qp = S.qp, qpNeed = 0;
  for(const x of P.closure(k, '', new Map()).keys()){
    if(S.done.has(x)) continue;
    const e = DB[x];
    if(!e || P.excluded(x)) return null;
    mins += entryMinutes(e, o); qp += e.qp || 0;
    for(const [s, {v, rec}] of Object.entries(mergedReqs(e, o))){
      if(rec && !o.enforceRec) continue;
      if(s === 'QP') qpNeed = Math.max(qpNeed, v);
      else if(s === 'CB'){ if(v > combatLevel(S) + 10) return null; }
      else if(s === 'ATTSTR'){ if(v > lvl(S, 'ATTACK') + lvl(S, 'STRENGTH') + 10) return null; }
      else need[s] = Math.max(need[s] || 0, v);
    }
    for(const [s, xp] of Object.entries(e.xp || {})) gain[s] = (gain[s] || 0) + xp;
  }
  if(qpNeed > qp) return null;
  let total = 0, raised = 0;
  SKILLS.forEach(s => {
    const l = need[s] || 1;
    /* a slow skill's training counts three times, an ironman's four eight times: quests that need a lot of it
       are picked last */
    if(l > lvl(S, s)){ const t = trainMinutes(S, s, l, o); mins += (isFinite(t) ? t : 120) * (st.hard.has(s) ? 8 : st.slow.has(s) ? 3 : 1); }
    const end = lvlOf(Math.max(S.xp[s], xpFor(l)) + (gain[s] || 0));
    total += end;
    if(end > st.from[s]) raised++;
  });
  return {mins, total, raised};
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
  const total = () => SKILLS.reduce((n, s) => n + (s === 'HITPOINTS' ? hp() : lv[s]), 0);
  for(let g = 0, t = total(); t < goal && g < 6000; g++){
    /* the last levels stay off combat, which would lift Hitpoints too */
    let pool = SKILLS.filter(s => lv[s] < caps[s]);
    if(goal - t <= 3 && pool.some(s => !COMBAT_TRAIN.has(s))) pool = pool.filter(s => !COMBAT_TRAIN.has(s));
    if(!pool.length) break;
    const fresh = st.style === 'wide' ? pool.filter(s => lv[s] <= st.from[s]) : [];
    if(fresh.length) pool = fresh;
    const want = x => st.style === 'fast' ? Math.sqrt(like[x]) / Math.pow(mins(x) + 0.5, 3)
      : fresh.length ? like[x] : like[x] / Math.pow(1 + lv[x] - st.from[x], 1.5) / Math.pow(mins(x) + 2, 0.4);
    /* Agility 40 to 50 trains at Canifis rooftop, a closely watched course: rarely picked */
    const tight = goal - t < pool.length * 2;
    const s = tlPick(pool.map(x => [want(x) * (tight && shut(x) ? 0.05 : 1) * (x === 'AGILITY' && lv[x] >= 40 && lv[x] < 50 ? 0.15 : 1), x]), rng);
    lv[s] = Math.min(caps[s], lv[s] + (fresh.length ? 1 : Math.min(1 + Math.floor(rng() * 3), goal - t)));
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
  let runs = false, caps = tlCaps(S, o, false), oo = o;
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
  if(reach(caps) < goal && !o.noQuests){ runs = true; oo = Object.assign({}, o, {farmRuns:true}); caps = tlCaps(S, oo, true); }
  const want = tlTargets(S, goal, oo, rng, caps, st), P = createPlanner(S, oo);
  P.trainMany(Object.entries(want).map(([skill, target]) => ({skill, target, why:tlWhy(goal), bgOk:!runs})));
  return tlCut(P.out, S, oo, goal);
}
/* Quests picked at random, each planned with what it needs; one at least (an opener's count). All-Rounder: until they gave about
   `share` of the levels, not counting the ones the skills still at their first level need. Fast Track: as long
   as a quest gives its levels about as fast as training would */
function tlQuests(S, goal, share, o, rng, out, st){
  const banned = new Set(), keys = Object.values(DB).filter(e => e.type === 'QUEST').map(e => e.key), fast = st.style === 'fast';
  const train = st.train, ups = st.ups, mins = {};
  /* minutes the last of the quickest levels to the goal takes */
  const last = () => {
    const all = [];
    train.forEach(s => { for(let l = lvl(S, s); l < 99; l++) all.push(mins[s + l] || (mins[s + l] = tlLevelMins(S, s, l, o))); });
    return all.sort((a, b) => a - b)[Math.min(all.length, goal - tlTotal(S)) - 1] || Infinity;
  };
  const from = tlTotal(S), upTo = from + Math.max(0, goal - from - Math.max(0, train.length - ups(S))) * share;
  for(let g = 0, n = out.length; g < 300 && tlTotal(S) < (fast ? goal : Math.max(upTo, n ? 0 : goal)); g++){
    const P = createPlanner(S, o), cands = [], now = tlTotal(S), worth = fast ? last() * (0.6 + rng() * 0.6) : 0;
    /* the skills that can still go up a level with `left` levels to give */
    const could = (up, left) => Math.max(up, Math.min(train.length, up + left)), best = could(ups(S), goal - now);
    for(const k of shuffle(keys.slice(), rng)){
      if(S.done.has(k) || banned.has(k) || P.excluded(k)) continue;
      const c = tlQuestCost(P, k, o, st), gain = c && c.total - now;
      if(!c || c.total > goal || fast && n && c.mins > gain * worth) continue;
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
    if(!P.S.done.has(k) || tlTotal(P.S) > goal || P.out.some(t => /could not be planned/.test(t.why))){ banned.add(k); continue; }
    out.push(...P.out);
    S = P.S; n++;
  }
  return S;
}
/* Skilling off: only quests the account can do as it stands, so their XP and lamps make the levels. When no
   quest is left it can start, it has to train: the levels one of the closest quests is missing, then questing
   goes on. info.questTop: the total level questing alone got to. */
function tlQuestsOnly(S0, goal, o, rng, info, st){
  const P = createPlanner(S0, o), S = P.S, stuck = new Set(), keys = Object.values(DB).filter(e => e.type === 'QUEST').map(e => e.key);
  for(let g = 0; g < 600 && tlTotal(S) < goal; g++){
    const now = tlTotal(S), open = keys.filter(k => !S.done.has(k) && !P.excluded(k));
    const ready = open.filter(k => P.isReady(k)).map(k => {
      const raw = P.questRaw(k), T = cloneState(S);
      applyTask(T, parseRaw(raw));
      return {k, raw, total:tlTotal(T), up:SKILLS.filter(s => lvl(T, s) > st.from[s]).length};
    });
    if(ready.length){
      const fit = ready.filter(x => x.total <= goal);
      const up = SKILLS.filter(s => lvl(S, s) > st.from[s]).length;
      const x = fit.length ? tlPick(fit.map(x => { const m = entryMinutes(DB[x.k], o);
        return [st.style === 'fast' ? Math.pow((0.2 + x.total - now) / (m + 5), 2) : (1 + (x.up - up) * 6) / (m + 20), x]; }), rng)
        : ready.sort((a, b) => a.total - b.total)[0];
      P.emit(x.raw, tlWhy(goal));
      continue;
    }
    if(info.questTop === undefined) info.questTop = now;
    const near = open.filter(k => P.preDone(k) && !stuck.has(k)).map(k => {
      const m = P.miss(k);
      if(!m.length || m.some(x => x.t !== 'skill' && x.t !== 'cb' && x.t !== 'sum')) return null;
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
  let out = tlCut(P.out, S0, o, goal);
  /* every quest done and still short: training does the rest */
  const end = simulate(out, S0, o).end;
  if(tlTotal(end) < goal) out = out.concat(tlTrain(end, goal, o, rng, st));
  return out;
}
/* tasks no longer needed for the total level go, from the end: training stops lower, quests nothing else
   needs come out. A task an ironman gather was made for only goes when the rest isn't enough. All-Rounder
   first takes only what leaves as many skills raised */
function tlTrim(list, start, o, goal, st, missing){
  const t0 = performance.now(), isGather = t => (t.why || '').startsWith(ACQUIRE_WHY);
  let s = simulate(list, start, o);
  for(const [all, keep] of st.style === 'wide' ? [[false, true], [true, true], [false], [true]] : [[false], [true]]) for(let i = list.length - 1; i >= 0 && tlTotal(s.end) > goal && performance.now() - t0 < 1500; i--){
    const p = s.rows[i].p, over = tlTotal(s.end) - goal, cands = [];
    if(list[i].hc || isGather(list[i])) continue;
    if(!all && (i && isGather(list[i - 1]) || p.entry && list.some(t => isGather(t) && t.why.startsWith(ACQUIRE_WHY + p.entry.name)))) continue;
    if(levelTask(p) && !s.rows[i].redundant){
      const cur = lvl(s.states[i], p.skill);
      for(let l = Math.max(cur, p.level - over); l < p.level; l++) cands.push(l <= cur ? null : Object.assign({}, list[i], {raw:withLevel(list[i].raw, p, l)}));
    } else if(p.kind === 'QUEST' && /^Goal: /.test(list[i].why || '')) cands.push(null);
    for(const c of cands){
      const next = c ? list.slice(0, i).concat([c], list.slice(i + 1)) : list.slice(0, i).concat(list.slice(i + 1));
      const n = simulate(next, start, o);
      if(n.issues > s.issues || tlTotal(n.end) < goal || missing(n.end, next) > missing(s.end, list) || keep && st.ups(n.end) < st.ups(s.end)) continue;
      list = next; s = n;
      break;
    }
  }
  return list;
}
/* a note that names a quest the list doesn't have (its last quests were cut) says what the task is for instead */
function tlNotes(list, goal){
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
function tlInclude(S, include, rng, goal, quests){
  if(!include.length) return {S, out:[]};
  let best = null;
  for(const xp of [quests, !quests]){
    const P = tlIncludeOnce(S, include, rng, xp), bad = simulate(P.out, S, opts()).issues * 1000 + Math.max(0, tlTotal(P.S) - goal);
    if(!best || bad < best.bad) best = {P, bad};
    if(!bad) break;
  }
  return best.P;
}
function tlIncludeOnce(S, include, rng, questXp){
  const P = createPlanner(S, opts({rng, questXp, combatRoute:false, allowWild:include.some(x => x.wild)}));
  const mine = t => Object.assign({}, t, {why:(t.why || '').replace(/^Goal: /, 'Your goal: ')});
  const all = k => shuffle(include.slice(), rng).flatMap(x => x[k].map(mine));
  const targets = all('targets').filter(t => !S.done.has(t.key));
  if(targets.length) P.achieve(targets);
  all('skills').forEach(s => s.forced ? P.trainMany([{skill:s.skill, target:s.level, why:s.why, forced:s.forced}]) : P.addSkill(s.skill, s.level, s.why));
  all('acts').forEach(a => { P.S.done.delete(a.key); P.addActivity(a.key, a.raw, a.why); });
  return P;
}
/* One random list from `start` to the total level: {list, sim, total, info} */
function tlBuild({start, goal, quests, skills, style, include = [], fresh, recent, seed, unlockOnly}){
  const rng = mulberry32(seed), info = {};
  /* an ironman whose Planner settings leave Farming to the quests and farm runs gets no bagged plants here
     either (the main list would mark them as having no method) */
  const now = opts(), farm = now.mode === 'iron' && !!now.farmRoute && !!now.farmRuns;
  const over = {rng, questXp:false, skipCanifis:false, combatRoute:false, farmRoute:farm, farmRuns:farm, noQuests:!quests};
  const o = opts(over), iron = o.mode === 'iron' && settings.acquire;
  /* what the list is made for: the style, the levels it starts from, and the skills training leaves out */
  const st = {style, info, from:Object.fromEntries(SKILLS.map(s => [s, lvl(start, s)])), slow:tlSkip(start, o, {quests:quests && !unlockOnly, skills, style})};
  st.hard = new Set(style === 'fast' && o.mode === 'iron' ? TL_IRON_SKIP : []);
  info.needed = new Set();
  /* the skills training raises, and how many went up a level so far */
  st.train = SKILLS.filter(s => s !== 'HITPOINTS' && !st.slow.has(s) && !(o.defPure && s === 'DEFENCE'));
  st.ups = S => SKILLS.filter(s => lvl(S, s) > st.from[s]).length;
  const missing = (end, list) => tlMissing(include, end, list).length;
  const grow = (S, first) => {
    const out = [], begin = first && quests && skills && !unlockOnly;
    if(first){
      let inc = null;
      /* a new ironman starts like every ironman plan (the opener), when the goal leaves room for it */
      if(begin && fresh && openerOn()) for(const route of [true, false]){
        const P = createPlanner(S, o);
        emitOpener(P, false, route);
        const next = tlInclude(P.S, include, rng, goal, quests);
        /* All-Rounder: room for a level in each of the other skills too */
        const room = style === 'wide' ? Math.max(10, st.train.filter(s => lvl(next.S, s) <= st.from[s]).length + 5) : include.length ? 0 : 10;
        if(tlTotal(next.S) <= goal - room){ out.push(...P.out); inc = next; break; }
      }
      /* the included tasks come next, and the rest of the list makes up the levels that are left */
      if(!inc) inc = tlInclude(S, include, rng, goal, quests && !unlockOnly);
      out.push(...inc.out);
      S = inc.S;
      info.incTotal = include.length ? tlTotal(S) : 0;
      info.incQuests = new Set(inc.out.map(t => parseRaw(t.raw)).filter(p => p.kind === 'QUEST').map(p => p.key));
      info.incTrain = inc.out.some(t => levelTask(parseRaw(t.raw)));
    }
    if(!skills) return out.concat(tlQuestsOnly(S, goal, o, rng, info, st));
    if(begin) S = tlQuests(S, goal, 0.3 + rng() * 0.55, o, rng, out, st);
    return out.concat(tlTrain(S, goal, o, rng, st));
  };
  let list = spread(dedupeList(grow(start, true)), start, recent, over);
  /* ordering, an ironman's gathers and lamps change the levels a little: top up or trim until it's right */
  let s = simulate(list, start, o);
  for(let g = 0; g < 6; g++){
    const t = tlTotal(s.end), was = missing(s.end, list);
    if(t === goal) break;
    const next = [];
    if(t < goal){
      const add = grow(s.end, false);
      if(add.length) next.push(finishPlan(dedupeList(list.concat(assignLamps(add, s.end, o))), start, o, settings.acquire));
    } else {
      const cut = tlTrim(list, start, o, goal, st, missing);
      /* an ironman's gathers and coin tasks are made again for what is left, unless that changes the levels */
      if(cut !== list){ if(iron) next.push(addAcquires(cut, start, o)); next.push(cut); }
    }
    let best = null;
    for(const l of next){
      const list = dropRedundant(breakRuns(l, start, o), start, o), n = simulate(list, start, o), nt = tlTotal(n.end);
      if(n.issues > s.issues || missing(n.end, list) > was || (t > goal && (nt >= t || nt < goal))) continue;
      if(!best || Math.abs(nt - goal) < Math.abs(tlTotal(best.s.end) - goal)) best = {list, s:n};
      if(nt === goal) break;
    }
    if(!best) break;
    list = best.list; s = best.s;
  }
  /* nothing that is already done */
  const live = list.filter((x, i) => !s.rows[i].redundant);
  if(live.length < list.length){ const n = simulate(live, start, o); if(n.issues <= s.issues && missing(n.end, live) <= missing(s.end, list) && tlTotal(n.end) >= Math.min(goal, tlTotal(s.end))){ list = live; s = n; } }
  list = tlNotes(list, goal);
  /* slow training still there for a quest that was cut again */
  const left = list.filter((t, i) => /^Goal: /.test(t.why || '') && levelTask(s.rows[i].p) && st.slow.has(s.rows[i].p.skill) && !info.needed.has(s.rows[i].p.skill)).length;
  info.missing = tlMissing(include, s.end, list).map(x => x.label);
  return {list, sim:s, total:tlTotal(s.end), left, raised:SKILLS.filter(k => lvl(s.end, k) > st.from[k]).length, info};
}
const tlSig = list => list.map(t => t.raw).join('\n');
/* A few tries, the best one kept: nothing unmet, as close to the goal as it gets (never short of it when a try
   got there), then the quickest (Fast Track) or the one that raises the most skills (All-Rounder) */
function tlPlan(args){
  const t0 = performance.now(), off = r => (r.sim.issues + r.info.missing.length) * 1000 + (r.total < args.goal ? 100 + (args.goal - r.total) * 5 : Math.max(0, r.total - Math.max(args.goal, r.info.incTotal || 0)));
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
const TL_DEFAULTS = {quests:true, skills:true, style:'fast', goal:0, include:[]};
/* Training Style: what a list is made for */
const TL_STYLES = {wide:'Levels up as many different skills as it can.', fast:'Reaches the goal in the least time.'};
const tlCfg = () => Object.assign({}, TL_DEFAULTS, settings.tl || {});
const tlSet = x => { settings.tl = Object.assign(tlCfg(), x); save(); };
const tl = {tasks:[], sim:null, undo:[], sig:'', info:{}, goal:0, made:false, busy:false};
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
  const now = tlTotal(sim.end);
  if(now >= tlMax()){ toast(`Your list already ends at ${now.toLocaleString()} total level, the highest there is`); return; }
  /* the last list made is still there, unless the main list, account type or stats changed since */
  const sig = [viewKey(), listSig(tasks), now, sim.end.qp].join('|');
  if(sig !== tl.sig){ Object.assign(tl, {tasks:[], undo:[], info:{}, made:false, sig}); tl.sim = simulate([], sim.end, opts()); }
  const c = tlCfg();
  $('#tlQuests').checked = c.quests; $('#tlSkills').checked = c.skills;
  $$('#tlStyle input').forEach(r => { r.checked = r.value === c.style; });
  /* included quests and levels your list has by now are left out */
  const open = c.include.filter(x => x.acts.length || tlMissing([x], sim.end, []).length);
  if(open.length < c.include.length) tlSet({include:open});
  tlIncRender();
  tlStyleNote();
  /* the goal typed last, or the next round hundred at least 50 levels up */
  $('#tlGoal').max = tlMax();
  $('#tlGoal').value = tl.made ? tl.goal : c.goal > now && c.goal <= tlMax() ? c.goal : Math.min(tlMax(), Math.ceil((now + 50) / 100) * 100);
  $('#tlNow').textContent = now.toLocaleString();
  $('#tlMax').textContent = tlMax().toLocaleString();
  tlMsg('');
  tlRender();
  openModal('#tlModal');
  setTimeout(() => { $('#tlGoal').focus(); $('#tlGoal').select(); }, 20);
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
  tlMsg('');
  tlSet({goal});
  tl.busy = true;
  $('#tlModal').classList.add('tl-busy');
  tlFoot();
  const go = () => {
    try {
      /* planned like any Autofill list, whatever Autofill is set to */
      const r = withSettings({autofill:true}, () => tlPlan({start:sim.end, goal, quests, skills, style, include, last:tl.made ? tlSig(tl.tasks) : '', fresh:!tasks.length, recent:recentSkills(tasks.length)}));
      Object.assign(tl, {tasks:r.list, undo:[], info:Object.assign({quests, skills}, r.info), goal, made:true, stale:false});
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
  const out = [], rows = tl.sim.rows, total = tlTotal(tl.sim.end), n = x => x.toLocaleString();
  const train = rows.filter(r => levelTask(r.p) && !r.redundant).length;
  /* quests for the included tasks were asked for */
  const quests = rows.filter(r => r.p.kind === 'QUEST' && !r.redundant && !(tl.info.incQuests && tl.info.incQuests.has(r.p.key))).length;
  const tasksOf = k => `${k} training task${k === 1 ? '' : 's'}`;
  if(!tl.info.skills && train) out.push(tl.info.questTop !== undefined
    ? `<b>Skilling was needed.</b> With the levels you have, quests alone only reach ${n(tl.info.questTop)} total level, so ${tasksOf(train)} had to be added to get to ${n(tl.goal)}${tl.info.incTrain ? ' and for your included tasks' : ''}.`
    : tl.info.incTrain ? `<b>Skilling was needed.</b> ${train === 1 ? '1 training task is' : `${tasksOf(train)} are`} in the list for your included tasks and what they need.`
    : `<b>Skilling was needed.</b> ${train === 1 ? '1 training task is' : `${tasksOf(train)} are`} in the list for levels these quests' items take to gather.`);
  if(!tl.info.quests && quests) out.push(tl.info.skillTop !== undefined
    ? `<b>Questing was needed.</b> Training that needs no quest only reaches ${n(tl.info.skillTop)} total level, so ${quests} quest${quests === 1 ? '' : 's'} that unlock more training had to be added.`
    : `<b>Questing was needed.</b> ${quests} quest${quests === 1 ? ' is' : 's are'} in the list to pay for or unlock the items this training uses.`);
  if(tl.info.slowTop !== undefined){
    const names = SKILLS.filter(s => tl.info.needed.has(s) && rows.some(r => levelTask(r.p) && r.p.skill === s && !r.redundant)).map(SKILL_LABEL);
    if(names.length) out.push(`<b>More skills were needed.</b> The ones this list would keep to only reach about ${n(tl.info.slowTop)} total level, so ${names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]} are` : `${names[0]} is`} trained as well.`);
  }
  if(total > tl.goal) out.push(`This list ends at ${n(total)} total level, ${n(total - tl.goal)} past your goal of ${n(tl.goal)}${tl.undo.length ? '' : tl.info.incTotal > tl.goal ? ': your included tasks and what they need take it there' : `: a quest's XP goes over it`}.`);
  if(total < tl.goal) out.push(`This list ends at ${n(total)} total level, ${n(tl.goal - total)} short of your goal of ${n(tl.goal)}.`);
  if((tl.info.missing || []).length) out.push(`<b>Not included:</b> ${tl.info.missing.map(esc).join(', ')}. This account can't do ${tl.info.missing.length === 1 ? 'it' : 'them'}, or something needed for ${tl.info.missing.length === 1 ? 'it' : 'them'} couldn't be planned.`);
  if(tl.sim.issues) out.push(`${tl.sim.issues} task${tl.sim.issues === 1 ? ' is' : 's are'} missing something where ${tl.sim.issues === 1 ? 'it is' : 'they are'} (marked in red below). Fix here on the card plans it.`);
  return out;
}
function tlRender(){
  const start = sim.end, n = x => x.toLocaleString();
  tl.sim = simulate(tl.tasks, start, opts());
  const end = tl.sim.end, rows = tl.sim.rows, total = tlTotal(end), has = tl.tasks.length > 0;
  /* end stats: top, where your list ends now; bottom, after these tasks (green when they raise it) */
  $('#tlStats').innerHTML = SKILLS.map(s => {
    const a = lvl(start, s), b = lvl(end, s);
    return `<div class="sk${b > a ? ' up' : ''}" title="${SKILL_LABEL(s)}: ${a}${b > a ? ` to ${b}` : ''}"><img src="${iconUrl(s)}" alt="${SKILL_LABEL(s)}" onerror="this.style.visibility='hidden'"><div class="sk-nums"><span class="sk-top">${a}</span><span class="sk-slash"></span><span class="sk-bot">${b}</span></div></div>`;
  }).join('');
  $('#tlStatFoot').innerHTML = `<span class="${has ? total >= tl.goal ? 'tl-good' : 'tl-bad' : ''}">Total level: ${n(total)}</span><span>Combat ${combatLevel(end)}</span><span>QP ${end.qp}</span>`;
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
  $('#tlAdd').disabled = !has || tl.busy;
  $('#tlRandom').disabled = tl.busy;
  $('#tlUndo').disabled = !tl.undo.length || tl.busy;
  $('#tlAdd').textContent = has ? `Add ${tl.tasks.length} Task${tl.tasks.length === 1 ? '' : 's'}` : 'Add To List';
  $('#tlNote').textContent = k ? `Goes after the ${k.toLocaleString()} task${k === 1 ? '' : 's'} already in your list.` : 'Your list is empty: these become its first tasks.';
}
function tlAdd(){
  if(!tl.tasks.length || tl.busy) return;
  const at = tasks.length, all = dedupeList(tasks.concat(tl.tasks)), added = all.length - at, dup = tl.tasks.length - added;
  if(added <= 0){ toast('Those tasks are already in your list'); return; }
  pushUndo();
  tasks = all;
  if(added > 3) pushHistory(tl.tasks.map(t => t.raw));
  highlightIdx = at;
  closeModal('#tlModal');
  Object.assign(tl, {tasks:[], undo:[], made:false, sig:''});
  /* they are in your list now */
  tlSet({include:[]});
  renderAll();
  toast(`Total Level Goal: added ${added} task${added === 1 ? '' : 's'}${dup > 0 ? `; ${dup} already in the list` : ''}. Your list ends at ${tlTotal(sim.end).toLocaleString()} total level. Undo (Ctrl+Z) takes them out.`, 'ok', 5000);
}
function bindTotalGoal(){
  bindBoard(TL_LIST);
  $('#baseGoals').addEventListener('click', e => { if(e.target.closest('#tlBtn')) openTotalGoal(); });
  $('#tlRandom').addEventListener('click', tlGenerate);
  $('#tlGoal').addEventListener('keydown', e => { if(e.key === 'Enter'){ e.preventDefault(); tlGenerate(); } });
  $('#tlGoal').addEventListener('input', () => tlMsg(''));
  /* a switch makes a new list at once when there is one to replace */
  [['#tlQuests', 'quests'], ['#tlSkills', 'skills']].forEach(([id, k]) => $(id).addEventListener('change', e => {
    tlSet({[k]:e.target.checked});
    const c = tlCfg();
    tlMsg(c.quests || c.skills ? '' : 'Turn on Questing or Skilling to make a list.');
    tlStyleNote();
    if(tl.made && (c.quests || c.skills)) tlGenerate();
  }));
  $('#tlStyle').addEventListener('change', e => {
    tlSet({style:e.target.value});
    tlStyleNote();
    if(tl.made) tlGenerate();
  });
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
}
bindTotalGoal();
renderBaseGoals();
