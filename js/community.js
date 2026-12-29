/* ---------------- Community Profiles ----------------
   Task lists people share. They're stored on the proxy Worker (proxy/community.js): anyone can send one,
   the admin approves it, and then it shows here as a card. The front of a card sums up the account the
   list ends with (simulated from a fresh account of its type), and the back has the list and a Copy button.
   Sending a list returns a private edit key, kept in this browser, which lets you send updates to it. */
const COMM_API = PROXY + '/community';
const COMM_MINE = 'ptb_comm_mine', COMM_ADMIN = 'ptb_comm_admin';
const COMM_IMG = n => `https://oldschool.runescape.wiki/images/${n}.png`;
const COMM_MODES = {
  iron:{label:'Ironman', icon:'Ironman_chat_badge'},
  hcim:{label:'Hardcore ironman', icon:'Hardcore_ironman_chat_badge'},
  main:{label:'Main', icon:'Helm_of_Neitiznot'},
  hcw:{label:'Hardcore Worlds', icon:'Skull'},
  'main+pure':{label:'Pure', icon:'Dragon_scimitar'},
};
const COMM_COMBAT = ['ATTACK','STRENGTH','DEFENCE','HITPOINTS','RANGED','PRAYER','MAGIC'];
const COMM_TIERS = ['EASY','MEDIUM','HARD','ELITE'];
/* Goldfarms are Main or Hardcore Worlds accounts. GP per hour (optional): typed like 850k or 2M, whole
   thousands from 1k up to the cap: 20M on Main (the best methods make about 18M an hour), 100M on Hardcore
   Worlds. Blank: the card shows nothing. */
const COMM_GOLD_MODES = ['main', 'hcw'];
const COMM_GP_MIN = 1e3, commGpMax = mode => mode === 'hcw' ? 100e6 : 20e6;
function commParseGp(v, mode){
  v = String(v || '').trim();
  const max = commGpMax(mode), cap = `${max / 1e6}M`;
  if(!v) return {gp:null};
  const m = v.replace(/,/g, '').match(/^(\d+)\s*([km])$/i);
  if(!m) return {error:`Type it like 850k or 2M (from 1k to ${cap})`};
  const n = +m[1] * (m[2].toLowerCase() === 'k' ? 1e3 : 1e6);
  if(n > max) return {error:`Nice try, that's not even possible (${cap} an hour at most${mode === 'hcw' ? ' on Hardcore Worlds' : ''})`};
  if(n < COMM_GP_MIN) return {error:'It has to be at least 1k'};
  return {gp:n};
}
const commFmtGp = n => n == null ? '' : n % 1e6 === 0 ? `${n / 1e6}M` : `${n / 1e3}k`;
const comm = {list:null, loading:false, err:'', tab:'browse', mode:'all', q:'', pending:null, pendErr:'',
  mine:[], quota:null, editing:null, sending:false};

const commMine = () => { try{ return JSON.parse(localStorage.getItem(COMM_MINE) || '[]'); }catch(e){ return []; } };
const commSaveMine = list => { try{ localStorage.setItem(COMM_MINE, JSON.stringify(list)); }catch(e){} };
/* Star ratings: 1 to 5 in half stars, one per person per list (the Worker keeps who rated what; this browser
   remembers its own ratings to show them) */
const COMM_RATED = 'ptb_comm_rated';
const commRated = () => { try{ return JSON.parse(localStorage.getItem(COMM_RATED) || '{}'); }catch(e){ return {}; } };
const COMM_STAR = '<svg viewBox="0 0 24 24"><path d="M12 1.8l3.1 6.6 7.2.9-5.3 5 1.4 7.1L12 17.9l-6.4 3.5 1.4-7.1-5.3-5 7.2-.9z"/></svg>';
const COMM_STAR_W = 17, COMM_STAR_GAP = 2;   /* px: the stars' size and gap, for the half-star fill */
const commStarPx = v => Math.floor(v) * (COMM_STAR_W + COMM_STAR_GAP) + (v % 1 ? COMM_STAR_W / 2 : 0);
/* the stars on a card: the list's average, its count, and yours. Live lists only; not on your own list */
function commStarsHtml(p, mine){
  const n = p.rN || 0, avg = n ? p.rSum / n : 0, you = commRated()[p.id];
  const shown = Math.round(avg * 2) / 2, label = n ? `${n} rating${n === 1 ? '' : 's'} · ${(Math.round(avg * 10) / 10).toFixed(1)}` : 'No ratings yet';
  const title = mine ? "Your own list: you can't rate it" : you ? `You rated it ${you} star${you === 1 ? '' : 's'}: click to change` : 'Rate this list: 1 to 5 stars, in half stars';
  return `<div class="cp-rate${mine ? ' mine' : ''}" title="${title}" data-avg="${shown}">
    <div class="cp-stars"><div class="cp-st-bg">${COMM_STAR.repeat(5)}</div><div class="cp-st-fg" style="width:${commStarPx(shown)}px">${COMM_STAR.repeat(5)}</div></div>
    <span class="cp-rlab">${label}</span>${you ? `<span class="cp-you">You: ${you}</span>` : ''}</div>`;
}
/* the rating under the mouse: half stars, never below 1 */
function commStarAt(stars, x){
  const r = stars.getBoundingClientRect(), d = x - r.left, step = COMM_STAR_W + COMM_STAR_GAP;
  const k = Math.floor(d / step), within = d - k * step;
  return Math.min(5, Math.max(1, k + (within > COMM_STAR_W / 2 ? 1 : 0.5)));
}
async function commRate(id, stars){
  try{
    const d = await commFetch(`/${encodeURIComponent(id)}/rate`, {body:{stars}});
    const p = (comm.list || []).find(x => x.id === id); if(p){ p.rSum = d.rSum; p.rN = d.rN; }
    const r = commRated(); r[id] = stars; try{ localStorage.setItem(COMM_RATED, JSON.stringify(r)); }catch(e){}
    toast(`Rated ${stars} star${stars === 1 ? '' : 's'}. Thanks!`);
    commRenderBrowse();
  }catch(e){ toast(e.message, 'warn'); }
}
const commAdminKey = () => { try{ return localStorage.getItem(COMM_ADMIN) || ''; }catch(e){ return ''; } };

async function commFetch(path, o){
  o = o || {};
  const headers = {};
  if(o.body) headers['Content-Type'] = 'application/json';
  if(o.admin) headers['X-Admin-Key'] = o.key || commAdminKey();
  let r;
  try{ r = await fetch(COMM_API + path, {method:o.body || o.post ? 'POST' : 'GET', headers, body:o.body ? JSON.stringify(o.body) : undefined}); }
  catch(e){ throw new Error("Couldn't reach the server. Check your connection and try again."); }
  let d = {};
  try{ d = await r.json(); }catch(e){}
  if(!r.ok){ const err = new Error(d.error || `Server error (${r.status})`); err.status = r.status; err.data = d; throw err; }
  return d;
}

/* The account a list ends with, from a fresh account of its type: levels, combat, total, quest points,
   diaries, and the list's time. Cached by type and text. */
const commCache = new Map();
function commOpts(mode, gathers){
  const base = mode.split('+')[0], oneLife = base === 'hcim' || base === 'hcw';
  /* (a Hardcore Worlds list with gathers is planned like an ironman's) */
  return opts({mode:base === 'hcim' || base === 'hcw' && gathers ? 'iron' : base === 'hcw' ? 'main' : base, defPure:mode.endsWith('+pure'),
    hardcore:oneLife, enforceRec:oneLife, gatherReqs:false, startCoins:25, coinsBanked:true});
}
function commSummary(mode, text){
  const key = mode + '\n' + text;
  if(commCache.has(key)) return commCache.get(key);
  const list = parseLines(text || '').map(raw => ({raw, why:''}));
  let out = {ok:false, tasks:list.length};
  try{
    const r = simulate(list, newState(), commOpts(mode, list.some(t => /^ACQUIRE:/i.test(t.raw)))), S = r.end;
    const lv = {};
    SKILLS.forEach(s => lv[s] = lvl(S, s));
    /* diaries: the highest tier done in each area */
    const areas = new Map();
    [...S.done].filter(k => k.startsWith('DIARY:') && DB[k]).forEach(k => {
      const e = DB[k], tier = e.id.split('_').pop(), t = COMM_TIERS.indexOf(tier);
      const area = e.name.replace(/\s+(Easy|Medium|Hard|Elite)$/i, '');
      if(t >= 0 && (!areas.has(area) || areas.get(area) < t)) areas.set(area, t);
    });
    out = {ok:true, tasks:list.length, lv, total:SKILLS.reduce((a, s) => a + lv[s], 0), cb:combatLevel(S), qp:S.qp,
      quests:[...S.done].filter(k => k.startsWith('QUEST:')).length,
      diaries:[...areas].map(([area, t]) => ({area, t})).sort((a, b) => b.t - a.t || a.area.localeCompare(b.area)),
      diaryCount:[...S.done].filter(k => k.startsWith('DIARY:')).length, minutes:r.total};
  }catch(e){ console.warn('Community profile summary failed', e); }
  commCache.set(key, out);
  return out;
}

/* A card. o: {pending, update, admin, mine, preview} */
function commCard(p, o){
  o = o || {};
  const mode = p.kind === 'goldfarm' && !COMM_GOLD_MODES.includes(p.mode) ? 'main' : p.mode;   /* goldfarms: Main or HC Worlds */
  const s = commSummary(mode, p.tasks), m = COMM_MODES[mode] || COMM_MODES.main;
  const lines = parseLines(p.tasks || '');
  const big = (icon, val, label) => `<div class="cp-stat"><img src="${COMM_IMG(icon)}" alt=""><b>${val}</b><span>${label}</span></div>`;
  const front = s.ok ? `
      <div class="cp-big">${big('Combat_icon', s.cb, 'Combat')}${big('Stats_icon', s.total.toLocaleString(), 'Total Level')}${big('Quest_point_icon', s.qp, 'Quest Points')}</div>
      <div class="cp-skills">${COMM_COMBAT.map(k => `<div class="cp-sk" title="${SKILL_LABEL(k)} ${s.lv[k]}"><img src="${iconUrl(k)}" alt=""><b>${s.lv[k]}</b></div>`).join('')}</div>
      <div class="cp-dhead"><img src="${COMM_IMG('Achievement_Diaries_icon')}" alt="">Achievement Diaries <b>${s.diaryCount}</b></div>
      <div class="cp-dias">${s.diaries.length ? s.diaries.map(d => `<span class="cp-dia t${d.t}" title="${esc(d.area)} ${COMM_TIERS[d.t].charAt(0) + COMM_TIERS[d.t].slice(1).toLowerCase()}">${esc(d.area)}<i>${'EMHE'[d.t]}${d.t === 3 ? 'l' : ''}</i></span>`).join('') : '<span class="cp-none">None</span>'}</div>`
    : `<div class="cp-none cp-fail">Couldn't read this list's tasks.</div>`;
  const time = s.ok && s.minutes ? ` · ${fmtTime(s.minutes)}` : '';
  const gold = p.kind === 'goldfarm';
  const bar = o.pending ? `<div class="cp-bar">${o.update ? '<span class="cp-tag upd">Update</span>' : '<span class="cp-tag new">New List</span>'}${gold ? '<span class="cp-tag gold">Goldfarm</span>' : ''}<button class="osw-btn osw-save" data-act="approve">Approve</button><button class="osw-btn cp-reject" data-act="reject">Reject</button></div>`
    : o.admin ? `<div class="cp-bar"><button class="osw-btn cp-reject" data-act="remove">Remove</button></div>` : '';
  return `<div class="cp-wrap" data-id="${esc(p.id || '')}">
  <div class="cp-card${o.preview ? ' preview' : ''}${gold ? ' gold' : ''}" tabindex="0" title="Click to flip">
    <div class="cp-inner">
      <div class="cp-face cp-front">
        <div class="cp-head"><img class="cp-mic" src="${COMM_IMG(m.icon)}" alt=""><div class="cp-names"><div class="cp-name">${esc(p.name || 'Untitled list')}</div><div class="cp-by">by ${esc(p.author || 'Anonymous')}</div></div>${gold ? `<img class="cp-gp" src="${COMM_IMG('Coins_10000')}" alt="Goldfarm" title="Goldfarm profile">` : ''}<span class="cp-mode">${m.label}</span>${o.mine ? '<span class="cp-mine" title="You sent this list">Yours</span>' : ''}</div>
        ${o.pending || o.preview ? '' : commStarsHtml(p, o.mine)}
        <div class="cp-desc">${p.desc ? esc(p.desc) : '<span class="cp-none">No description</span>'}</div>
        ${gold && Number.isFinite(p.gp) && p.gp > 0 ? `<div class="cp-gph" title="${p.gp.toLocaleString()} coins an hour">${gpHtml(p.gp)}<div class="cp-gphl"><b>${p.gp.toLocaleString()} gp</b><span>Per Hour</span></div></div>` : ''}
        ${front}
        <div class="cp-foot"><span>${lines.length} task${lines.length === 1 ? '' : 's'}${time}</span><span class="cp-flip">${ICON_FLIP}Click To See The List</span></div>
      </div>
      <div class="cp-face cp-back">
        <div class="cp-bhead"><div class="cp-name">${esc(p.name || 'Untitled list')}</div><span>${lines.length} task${lines.length === 1 ? '' : 's'}</span></div>
        <ol class="cp-tasks">${lines.map(raw => `<li>${spriteTag(spriteSrc(parseRaw(raw).key, raw), 'cp-tic')}<span>${esc(raw)}</span></li>`).join('')}</ol>
        <div class="cp-bfoot"><button class="osw-btn osw-save cp-copy" data-act="copy">Copy Task List</button><span class="cp-flip">${ICON_FLIP}Flip Back</span></div>
      </div>
    </div>
  </div>${bar}</div>`;
}
const ICON_FLIP = '<svg viewBox="0 0 16 16" width="11" height="11" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M13.5 6.5A5.5 5.5 0 0 0 3.2 4.8M2.5 9.5a5.5 5.5 0 0 0 10.3 1.7"/><path d="M3 2v3h3M13 14v-3h-3"/></svg>';

/* ---- Browse ---- */
async function commLoad(force){
  if(comm.loading || (comm.list && !force)) return commRenderBrowse();
  comm.loading = true; comm.err = ''; commRenderBrowse();
  try{ comm.list = (await commFetch('')).profiles || []; }
  catch(e){ comm.err = e.message; }
  comm.loading = false;
  commRenderBrowse();
}
function commRenderBrowse(){
  const grid = $('#commGrid'), mineIds = new Set(commMine().map(x => x.id));
  $$('#commModes button').forEach(b => b.classList.toggle('on', b.dataset.mode === comm.mode));
  if(comm.loading && !comm.list){ grid.innerHTML = '<div class="cp-empty">Loading Community Profiles...</div>'; return; }
  if(comm.err && !comm.list){ grid.innerHTML = `<div class="cp-empty">${esc(comm.err)}<button class="osw-btn" id="commRetry">Try Again</button></div>`; return; }
  const q = comm.q.trim().toLowerCase();
  /* two sections: Account Profiles (builds) and Goldfarm Profiles */
  const goldTab = comm.tab === 'gold', kindOf = p => p.kind === 'goldfarm' ? 'goldfarm' : 'build';
  const every = comm.list || [], all = every.filter(p => kindOf(p) === (goldTab ? 'goldfarm' : 'build'));
  $('#commModes').style.display = goldTab ? 'none' : '';   /* goldfarms are all Main: no account filter */
  const list = all.filter(p => (goldTab || comm.mode === 'all' || p.mode === comm.mode) &&
    (!q || [p.name, p.author, p.desc].some(v => (v || '').toLowerCase().includes(q))));
  const nGold = every.filter(p => kindOf(p) === 'goldfarm').length, nBuild = every.length - nGold;
  $('#commCount').textContent = nBuild ? `(${nBuild})` : '';
  $('#commGoldCount').textContent = nGold ? `(${nGold})` : '';
  if(!all.length){ grid.innerHTML = goldTab
    ? '<div class="cp-empty">No goldfarm profiles yet. Be the first: <button class="osw-btn" data-goto="submit" data-kind="goldfarm">Submit A Goldfarm List</button></div>'
    : '<div class="cp-empty">No account profiles yet. Be the first: <button class="osw-btn" data-goto="submit" data-kind="build">Submit A List</button></div>'; return; }
  if(!list.length){ grid.innerHTML = '<div class="cp-empty">No profiles match.</div>'; return; }
  const admin = !!commAdminKey();
  grid.innerHTML = list.map(p => commCard(p, {admin, mine:mineIds.has(p.id)})).join('');
}

/* ---- Submit ---- */
function commFields(){
  const kind = $('#commKind').value, g = kind === 'goldfarm' ? commParseGp($('#commGp').value, $('#commMode').value) : {gp:null};
  return {name:$('#commName').value.trim(), author:$('#commAuthor').value.trim(), mode:$('#commMode').value, kind,
    gp:g.error ? null : g.gp, desc:$('#commDesc').value.trim(), tasks:$('#commTasks').value};
}
/* GP Per Hour shows for goldfarm lists only, with its error under it as you type */
/* Goldfarm: Account Type switches to Main and locks; Account Build unlocks it and puts back what it was */
/* Account Type's options: every type, or only Main and Hardcore Worlds for a goldfarm (the others leave the
   list, not just greyed out) */
function commModeOpts(gold){
  const sel = $('#commMode');
  comm.allModeOpts = comm.allModeOpts || [...sel.options];
  const want = comm.allModeOpts.filter(o => !gold || COMM_GOLD_MODES.includes(o.value));
  if(want.length !== sel.options.length) sel.replaceChildren(...want);
}
function commGpUi(){
  /* Goldfarm: Account Type is Main or Hardcore Worlds only; Account Build brings the others back and puts
     back what it was */
  const on = $('#commKind').value === 'goldfarm', sel = $('#commMode');
  let val = sel.value;
  if(on && !comm.goldLock){ comm.goldLock = true; comm.modeBefore = val; }
  if(on && !COMM_GOLD_MODES.includes(val)) val = 'main';
  if(!on && comm.goldLock){ comm.goldLock = false; if(comm.modeBefore && COMM_MODES[comm.modeBefore]) val = comm.modeBefore; }
  commModeOpts(on); sel.value = val;
  sel.title = on ? 'Goldfarm lists are Main or Hardcore Worlds accounts. Switch Profile Type to Account Build for the others.' : '';
  const g = on ? commParseGp($('#commGp').value, sel.value) : {};
  $('#commGpWrap').hidden = !on;
  $('#commGpErr').textContent = g.error || '';
  $('#commGp').classList.toggle('bad', !!g.error);
}
let commPrevT = 0;
function commPreview(){
  clearTimeout(commPrevT);
  commPrevT = setTimeout(() => {
    const f = commFields();
    $('#commDescN').textContent = `${f.desc.length}/500`;
    $('#commPreview').innerHTML = parseLines(f.tasks).length ? commCard(Object.assign({id:''}, f, {name:f.name || 'Your list name'}), {preview:true})
      : '<div class="cp-empty small">Paste a task list (or use your current plan) to see its card.</div>';
  }, 250);
}
function commFill(f){
  comm.goldLock = false; commModeOpts(false);   /* every account type, so the list's own one can be set */
  $('#commName').value = f.name || ''; $('#commAuthor').value = f.author && f.author !== 'Anonymous' ? f.author : '';
  $('#commMode').value = COMM_MODES[f.mode] ? f.mode : viewKey(); $('#commDesc').value = f.desc || ''; $('#commTasks').value = f.tasks || '';
  $('#commKind').value = f.kind === 'goldfarm' ? 'goldfarm' : comm.tab === 'gold' && !f.name ? 'goldfarm' : 'build';
  $('#commGp').value = commFmtGp(f.gp); commGpUi();
  commPreview();
}
function commRenderForm(){
  const ed = comm.editing;
  $('#commFormTitle').textContent = ed ? `Updating "${ed.name}"` : 'Send A New List';
  const q = comm.quota, auto = !ed && q && q.autoLeft > 0;   /* each address's first 3 lists go live without review */
  $('#commSend').textContent = comm.sending ? 'Sending...' : ed ? 'Send Update' : auto ? 'Publish List' : 'Send For Review';
  $('#commSend').disabled = comm.sending || (!ed && !!comm.quota && comm.quota.remaining === 0);
  $('#commCancelEdit').hidden = !ed;
  const autoTxt = auto ? `Your first ${q.autoLimit || 3} lists go live right away: <b>${q.autoLeft}</b> left. After that, new lists are checked first. ` : '';
  $('#commQuota').innerHTML = ed ? 'Updates are unlimited, and are checked before they go live. The live version stays up until then.'
    : !q ? 'Your first 3 lists go live right away. After that, new lists are checked before they show in Community Profiles.'
    : q.remaining ? `${autoTxt}You can send <b>${q.remaining}</b> more new list${q.remaining === 1 ? '' : 's'} today (${q.limit} every 24 hours). Updates to your lists are unlimited.`
    : `You've sent ${q.limit} new lists in the last 24 hours${q.resetsAt ? `: you can send another ${commWhen(q.resetsAt)}` : ''}. You can still update your lists.`;
}
const commWhen = t => { const m = Math.max(1, Math.round((t - Date.now()) / 60000)); return m < 60 ? `in ${m}m` : `in ${Math.floor(m / 60)}h ${m % 60}m`; };
function commMsg(text, kind){ const el = $('#commMsg'); el.textContent = text || ''; el.className = 'cp-msg' + (kind ? ' ' + kind : ''); }

async function commSend(){
  const f = commFields();
  if(!f.name){ commMsg('Give the list a name', 'bad'); $('#commName').focus(); return; }
  if(!parseLines(f.tasks).length){ commMsg('The task list is empty', 'bad'); $('#commTasks').focus(); return; }
  const g = f.kind === 'goldfarm' ? commParseGp($('#commGp').value, f.mode) : {};
  if(g.error){ commMsg(`GP Per Hour: ${g.error}`, 'bad'); $('#commGp').focus(); return; }
  comm.sending = true; commRenderForm(); commMsg('');
  try{
    if(comm.editing){
      const mine = commMine().find(x => x.id === comm.editing.id);
      if(!mine) throw new Error("This browser doesn't have the edit key for that list");
      await commFetch(`/${encodeURIComponent(mine.id)}/update`, {body:Object.assign({token:mine.token}, f)});
      mine.name = f.name; commSaveMine(commMine().map(x => x.id === mine.id ? mine : x));
      commMsg(`Update sent for review. "${f.name}" will change once it's approved.`, 'ok');
      comm.editing = null;
    } else {
      const d = await commFetch('/submit', {body:f});
      commSaveMine(commMine().concat({id:d.id, token:d.token, name:f.name, saved:false}));
      comm.quota = Object.assign({limit:3}, comm.quota, {remaining:d.remaining, autoLeft:d.autoLeft || 0, autoLimit:d.autoLimit});
      if(d.status === 'live'){ commMsg(`"${f.name}" is live in Community Profiles! Save its edit key above.`, 'ok'); commLoad(true); }
      else commMsg(`Sent! "${f.name}" will show in Community Profiles once it's approved. Save its edit key above.`, 'ok');
      commRenderKeyWarn();
      $('#commKeyWarn').scrollIntoView({block:'nearest', behavior:'smooth'});
    }
    commFill({mode:viewKey()});
    commLoadMine();
  }catch(e){
    if(e.data && 'remaining' in e.data) comm.quota = Object.assign({limit:3}, comm.quota, {remaining:e.data.remaining, resetsAt:e.data.resetsAt});
    commMsg(e.message, 'bad');
  }
  comm.sending = false; commRenderForm();
}

const COMM_STATUS = {live:['Live', 'live'], pending:['Waiting For Review', 'wait'], update:['Live, Update Waiting', 'wait'],
  rejected:['Not Approved', 'bad'], gone:['Removed', 'bad']};
/* An edit key: the list's id and its private token in one string, so it can be saved and pasted into another
   browser or computer (Restore A List) */
const commEditKey = x => `PTB-${x.id}-${x.token}`;
function commParseKey(v){
  const m = String(v || '').replace(/\s+/g, '').match(/^PTB-([0-9a-f]{12})-([0-9a-f]{64})$/i);
  return m ? {id:m[1].toLowerCase(), token:m[2].toLowerCase()} : null;
}
/* Lists whose edit key hasn't been copied (or marked saved) yet: the Save Your Edit Key warning shows the
   newest, the Submit A List tab gets a red dot, and closing the window asks first */
const commUnsaved = () => commMine().filter(x => !x.saved);
function commMarkSaved(id){
  commSaveMine(commMine().map(x => x.id === id ? Object.assign({}, x, {saved:true}) : x));
  commRenderKeyWarn(); commRenderMine();
}
function commCopyKey(x, name){
  copyText(commEditKey(x), `Copied the edit key for "${name || x.name}". Keep it somewhere safe: it's the only way to update this list from another browser.`);
  commMarkSaved(x.id);
}
function commRenderKeyWarn(){
  const u = commUnsaved(), el = $('#commKeyWarn');
  $('#commTabs [data-tab="submit"]').classList.toggle('warn', u.length > 0);
  if(!u.length){ el.hidden = true; el.innerHTML = ''; return; }
  const x = u[u.length - 1], more = u.length - 1;
  el.hidden = false; el.dataset.id = x.id;
  el.innerHTML = `<div class="kw-ic">!</div><div class="kw-main">
    <div class="kw-title">Save Your Edit Key</div>
    <div class="kw-text">This key is the only way to update <b>"${esc(x.name)}"</b> from another browser or computer. Nobody else can see it, and it can't be recovered if it's lost.${more ? ` <b>${more}</b> more list${more === 1 ? '' : 's'} also need${more === 1 ? 's' : ''} saving.` : ''}</div>
    <div class="kw-row"><code class="kw-key" title="Hidden so nobody looking at your screen can read it: press Show">${esc(commEditKey(x))}</code>
      <button class="osw-btn" data-kw="show">Show</button><button class="osw-btn osw-save" data-kw="copy">Copy Edit Key</button><button class="osw-btn" data-kw="saved" title="Use this if you wrote the key down instead of copying it">I've Saved It</button></div></div>`;
}
/* Closing the window with a key not saved: an in-window confirm first */
function commAskClose(){
  const u = commUnsaved();
  if(!u.length) return false;
  const x = u[u.length - 1];
  $('#commConfirm').hidden = false;
  $('#commConfirmText').innerHTML = `You haven't copied the edit key for <b>"${esc(x.name)}"</b>${u.length > 1 ? ` (and ${u.length - 1} more)` : ''}. Without it, you can only update ${u.length > 1 ? 'these lists' : 'this list'} from this browser.`;
  $('#commConfirm').dataset.id = x.id;
  $('#commConfirmCopy').focus();
  return true;
}
const commHideConfirm = () => { $('#commConfirm').hidden = true; };
function commCloseNow(){ commHideConfirm(); closeModal('#commModal'); }
async function commLoadMine(){
  const mine = commMine();
  try{
    const d = await commFetch('/status', {body:{items:mine.map(({id, token}) => ({id, token}))}});
    comm.quota = {remaining:d.remaining, limit:d.limit, resetsAt:d.resetsAt, autoLeft:d.autoLeft || 0, autoLimit:d.autoLimit};
    comm.mine = d.items || [];
  }catch(e){ comm.mine = mine.map(x => ({id:x.id, status:'unknown'})); }
  commRenderMine(); commRenderForm();
}
function commRenderMine(){
  const mine = commMine(), info = new Map(comm.mine.map(x => [x.id, x]));
  $('#commMineList').innerHTML = mine.length ? mine.slice().reverse().map(x => {
    /* the edit key isn't offered here: it's shown once, in Save Your Edit Key, right after the list is sent */
    const i = info.get(x.id) || {}, st = COMM_STATUS[i.status] || ['Checking...', ''], done = i.status === 'gone' || i.status === 'rejected';
    const f = i.waiting || i.live;
    return `<div class="cp-row" data-id="${esc(x.id)}"><div class="cp-rname">${esc((f && f.name) || x.name)}</div><span class="cp-st ${st[1]}">${st[0]}</span>
      ${f ? '<button class="osw-btn" data-act="edit">Edit</button>' : ''}${done ? '<button class="osw-btn" data-act="forget" title="Take it off Your Lists">Forget</button>' : ''}</div>`;
  }).join('') : '<div class="cp-none">Lists you send from this browser show here, so you can update them. On another browser or computer, paste the list\'s edit key below.</div>';
}

/* ---- Admin ---- */
async function commLoadPending(){
  comm.pendErr = '';
  try{ comm.pending = (await commFetch('/pending', {admin:true})).items || []; }
  catch(e){ comm.pending = null; comm.pendErr = e.message; if(e.status === 401) commSignOut(); }
  commRenderPending();
}
function commRenderPending(){
  const n = comm.pending ? comm.pending.length : 0;
  $('#commPendCount').textContent = n ? `(${n})` : '';
  $('#commPendGrid').innerHTML = comm.pendErr ? `<div class="cp-empty">${esc(comm.pendErr)}</div>`
    : !comm.pending ? '<div class="cp-empty">Loading...</div>'
    : !n ? '<div class="cp-empty">Nothing waiting for review.</div>'
    : comm.pending.map(q => commCard(Object.assign({id:q.id}, q.fields), {pending:true, update:q.isUpdate})).join('');
}
function commRenderAdmin(){
  const on = !!commAdminKey();
  $('#commPendTab').hidden = !on;
  $('#commAdminBtn').textContent = on ? 'Sign Out Of Admin' : 'Admin';
  if(!on && comm.tab === 'pending') commTab('browse');
}
function commSignOut(){ try{ localStorage.removeItem(COMM_ADMIN); }catch(e){} comm.pending = null; commRenderAdmin(); commRenderBrowse(); }
async function commSignIn(){
  const key = $('#commKey').value;
  if(!key) return;
  try{
    await commFetch('/pending', {admin:true, key});
    try{ localStorage.setItem(COMM_ADMIN, key); }catch(e){}
    $('#commKeyWrap').hidden = true; $('#commKey').value = '';
    commRenderAdmin(); commRenderBrowse(); commTab('pending');
    toast('Signed in as admin', 'ok');
  }catch(e){ toast(e.status === 401 ? 'Wrong admin key' : e.message, 'warn'); }
}
async function commAdminAct(id, act, btn){
  if(act === 'remove' && !confirm('Take this list out of Community Profiles?')) return;
  btn.disabled = true;
  try{
    await commFetch(`/${encodeURIComponent(id)}/${act}`, {admin:true, post:true});
    toast(act === 'approve' ? 'Approved: it shows in Community Profiles now' : act === 'reject' ? 'Rejected' : 'Removed', act === 'approve' ? 'ok' : '');
    if(act === 'remove') comm.list = (comm.list || []).filter(p => p.id !== id);
    else comm.pending = (comm.pending || []).filter(q => q.id !== id);
    commRenderPending(); commRenderBrowse();
    if(act === 'approve') commLoad(true);
  }catch(e){ btn.disabled = false; toast(e.message, 'warn'); if(e.status === 401) commSignOut(); }
}

/* ---- Window ---- */
function commTab(t){
  /* a blank form takes the section it was opened from: Goldfarm Profiles picks Goldfarm */
  if(t === 'submit' && comm.tab !== 'submit' && !comm.editing && !$('#commTasks').value.trim()) $('#commKind').value = comm.tab === 'gold' ? 'goldfarm' : 'build';
  if(t === 'submit') commGpUi();
  comm.tab = t;
  const page = t === 'gold' ? 'browse' : t;
  $$('#commTabs .osw-tab').forEach(b => b.classList.toggle('on', b.dataset.tab === t));
  $$('#commModal .osw-page').forEach(pg => pg.hidden = pg.dataset.page !== page);
  if(page === 'browse') commRenderBrowse();
  if(t === 'submit'){ commRenderForm(); commRenderMine(); commRenderKeyWarn(); commLoadMine(); commPreview(); }
  if(t === 'pending') commLoadPending();
}
function openCommunity(){
  commRenderAdmin(); commHideConfirm(); commRenderKeyWarn();
  if(!$('#commTasks').value && !comm.editing && !comm.goldLock) $('#commMode').value = viewKey();
  openModal('#commModal');
  commTab(comm.tab === 'pending' && !commAdminKey() ? 'browse' : comm.tab);
  commLoad(true);
  if(commAdminKey()) commLoadPending();
}

$('#commBtn').addEventListener('click', openCommunity);
$('#commTabs').addEventListener('click', e => { const b = e.target.closest('.osw-tab'); if(b) commTab(b.dataset.tab); });
$('#commModes').addEventListener('click', e => { const b = e.target.closest('button[data-mode]'); if(!b) return; comm.mode = b.dataset.mode; commRenderBrowse(); });
$('#commSearch').addEventListener('input', e => { comm.q = e.target.value; commRenderBrowse(); });
$('#commRefresh').addEventListener('click', () => commLoad(true));
$('#commModal').addEventListener('click', e => {
  const go = e.target.closest('[data-goto]');
  if(go){ commTab(go.dataset.goto); if(go.dataset.kind){ $('#commKind').value = go.dataset.kind; commGpUi(); commPreview(); } return; }
  if(e.target.closest('#commRetry')){ commLoad(true); return; }
  const btn = e.target.closest('button[data-act]'), wrap = e.target.closest('.cp-wrap');
  if(btn && wrap){
    const id = wrap.dataset.id, act = btn.dataset.act;
    if(act === 'copy'){
      const p = (comm.list || []).concat((comm.pending || []).map(q => Object.assign({id:q.id}, q.fields))).find(x => x.id === id)
        || (wrap.closest('#commPreview') ? commFields() : null);
      if(p) copyText(parseLines(p.tasks).join('\n'), `Copied ${parseLines(p.tasks).length} tasks from "${p.name || 'your list'}"`);
    } else commAdminAct(id, act, btn);
    return;
  }
  /* the stars rate the list (they don't flip the card) */
  const stars = e.target.closest('.cp-rate:not(.mine) .cp-stars');
  if(stars){ commRate(stars.closest('.cp-wrap').dataset.id, commStarAt(stars, e.clientX)); return; }
  /* a card flips on a click, except on its buttons, its stars and its task list (so the tasks can be selected) */
  const card = e.target.closest('.cp-card');
  if(card && !e.target.closest('.cp-tasks, .cp-rate, button, a, input')) card.classList.toggle('flipped');
});
/* hovering the stars shows the rating a click gives */
$('#commModal').addEventListener('mousemove', e => {
  const stars = e.target.closest('.cp-rate:not(.mine) .cp-stars'); if(!stars) return;
  const v = commStarAt(stars, e.clientX), rate = stars.closest('.cp-rate');
  stars.querySelector('.cp-st-fg').style.width = commStarPx(v) + 'px';
  rate.classList.add('picking'); rate.querySelector('.cp-rlab').textContent = `Rate ${v}`;
});
$('#commModal').addEventListener('mouseout', e => {
  const rate = e.target.closest('.cp-rate'); if(!rate || rate.contains(e.relatedTarget)) return;
  const p = (comm.list || []).find(x => x.id === rate.closest('.cp-wrap').dataset.id); if(!p) return;
  rate.outerHTML = commStarsHtml(p, rate.classList.contains('mine'));
});
$('#commModal').addEventListener('keydown', e => {
  const card = e.target.closest && e.target.closest('.cp-card');
  if(card && e.target === card && (e.key === 'Enter' || e.key === ' ')){ e.preventDefault(); card.classList.toggle('flipped'); }
});
['#commName','#commAuthor','#commMode','#commKind','#commGp','#commDesc','#commTasks'].forEach(s => $(s).addEventListener('input', commPreview));
['#commKind','#commGp','#commMode'].forEach(s => $(s).addEventListener('input', commGpUi));
$('#commUsePlan').addEventListener('click', () => {
  if(!tasks.length){ toast('Your plan is empty: add some tasks first', 'warn'); return; }
  $('#commTasks').value = tasks.map(t => t.raw).join('\n'); if(!comm.goldLock) $('#commMode').value = viewKey(); commPreview();
});
$('#commSend').addEventListener('click', commSend);
$('#commCancelEdit').addEventListener('click', () => { comm.editing = null; commFill({mode:viewKey()}); commMsg(''); commRenderForm(); });
$('#commMineList').addEventListener('click', e => {
  const b = e.target.closest('button[data-act]'), row = e.target.closest('.cp-row'); if(!b || !row) return;
  const id = row.dataset.id, i = comm.mine.find(x => x.id === id) || {};
  if(b.dataset.act === 'forget'){ commSaveMine(commMine().filter(x => x.id !== id)); commRenderMine(); commRenderKeyWarn(); return; }
  const f = i.waiting || i.live; if(!f) return;
  comm.editing = {id, name:f.name}; commFill(f); commMsg(''); commRenderForm();
  $('#commName').focus();
});
$('#commAdminBtn').addEventListener('click', () => {
  if(commAdminKey()){ commSignOut(); toast('Signed out of admin'); return; }
  const w = $('#commKeyWrap'); w.hidden = !w.hidden; if(!w.hidden) $('#commKey').focus();
});
$('#commKeyGo').addEventListener('click', commSignIn);
/* Restore A List: an edit key from another browser or computer adds that list to Your Lists here */
async function commRestore(){
  const inp = $('#commRestoreKey'), k = commParseKey(inp.value);
  if(!k){ toast("That isn't an edit key. It starts with PTB- and was shown once, right after the list was sent.", 'warn'); inp.focus(); return; }
  if(commMine().some(x => x.id === k.id)){ toast('That list is already in Your Lists', 'warn'); inp.value = ''; return; }
  const btn = $('#commRestoreGo'); btn.disabled = true;
  try{
    const d = await commFetch('/status', {body:{items:[k]}}), it = (d.items || [])[0];
    if(!it || it.status === 'gone'){ toast("That key doesn't match a list. It may have been removed.", 'warn'); return; }
    const f = it.waiting || it.live;
    commSaveMine(commMine().concat({id:k.id, token:k.token, name:(f && f.name) || 'Your list', saved:true}));
    inp.value = '';
    toast(`Restored "${(f && f.name) || 'your list'}": you can edit it from this browser now`, 'ok');
    commLoadMine();
  }catch(e){ toast(e.message, 'warn'); }
  finally{ btn.disabled = false; }
}
$('#commRestoreGo').addEventListener('click', commRestore);
$('#commRestoreKey').addEventListener('keydown', e => { if(e.key === 'Enter') commRestore(); });
$('#commKey').addEventListener('keydown', e => { if(e.key === 'Enter') commSignIn(); });

/* the warning's buttons */
$('#commKeyWarn').addEventListener('click', e => {
  const b = e.target.closest('button[data-kw]'); if(!b) return;
  const el = $('#commKeyWarn'), x = commMine().find(m => m.id === el.dataset.id); if(!x) return;
  if(b.dataset.kw === 'show'){ const k = el.querySelector('.kw-key'); k.classList.toggle('shown'); b.textContent = k.classList.contains('shown') ? 'Hide' : 'Show'; return; }
  if(b.dataset.kw === 'copy'){ commCopyKey(x); return; }
  commMarkSaved(x.id); toast(`Marked the edit key for "${x.name}" as saved`, 'ok');
});
/* The window's close paths (the X, a click outside it, Escape) ask first while a key isn't saved. These run in
   the capture phase, before the app's own close handlers. */
const commOpen = () => !$('#commModal').classList.contains('modal-hidden');
window.addEventListener('click', e => {
  if(!commOpen() || !e.target.closest('[data-close="commModal"]')) return;
  if(commAskClose()){ e.stopPropagation(); e.preventDefault(); }
}, true);
window.addEventListener('mousedown', e => {
  if(!commOpen() || e.target !== $('#commModal')) return;
  if(!$('#commConfirm').hidden || commAskClose()){ e.stopPropagation(); e.preventDefault(); }
}, true);
window.addEventListener('keydown', e => {
  if(e.key !== 'Escape' || !commOpen()) return;
  if(!$('#commConfirm').hidden){ e.stopPropagation(); e.preventDefault(); commHideConfirm(); return; }
  if(commAskClose()){ e.stopPropagation(); e.preventDefault(); }
}, true);
$('#commConfirmCopy').addEventListener('click', () => {
  const x = commMine().find(m => m.id === $('#commConfirm').dataset.id);
  if(x) commCopyKey(x);
  if(!commUnsaved().length) commCloseNow(); else commAskClose();
});
$('#commConfirmClose').addEventListener('click', commCloseNow);
$('#commConfirmBack').addEventListener('click', commHideConfirm);
