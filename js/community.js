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
const comm = {list:null, loading:false, err:'', tab:'browse', mode:'all', q:'', pending:null, pendErr:'',
  mine:[], quota:null, editing:null, sending:false};

const commMine = () => { try{ return JSON.parse(localStorage.getItem(COMM_MINE) || '[]'); }catch(e){ return []; } };
const commSaveMine = list => { try{ localStorage.setItem(COMM_MINE, JSON.stringify(list)); }catch(e){} };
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
function commOpts(mode){
  const base = mode.split('+')[0], oneLife = base === 'hcim' || base === 'hcw';
  return opts({mode:base === 'hcim' ? 'iron' : base === 'hcw' ? 'main' : base, defPure:mode.endsWith('+pure'),
    hardcore:oneLife, enforceRec:oneLife, gatherReqs:false, startCoins:25, coinsBanked:true});
}
function commSummary(mode, text){
  const key = mode + '\n' + text;
  if(commCache.has(key)) return commCache.get(key);
  const list = parseLines(text || '').map(raw => ({raw, why:''}));
  let out = {ok:false, tasks:list.length};
  try{
    const r = simulate(list, newState(), commOpts(mode)), S = r.end;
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
  const s = commSummary(p.mode, p.tasks), m = COMM_MODES[p.mode] || COMM_MODES.main;
  const lines = parseLines(p.tasks || '');
  const big = (icon, val, label) => `<div class="cp-stat"><img src="${COMM_IMG(icon)}" alt=""><b>${val}</b><span>${label}</span></div>`;
  const front = s.ok ? `
      <div class="cp-big">${big('Combat_icon', s.cb, 'Combat')}${big('Stats_icon', s.total.toLocaleString(), 'Total level')}${big('Quest_point_icon', s.qp, 'Quest points')}</div>
      <div class="cp-skills">${COMM_COMBAT.map(k => `<div class="cp-sk" title="${SKILL_LABEL(k)} ${s.lv[k]}"><img src="${iconUrl(k)}" alt=""><b>${s.lv[k]}</b></div>`).join('')}</div>
      <div class="cp-dhead"><img src="${COMM_IMG('Achievement_Diaries_icon')}" alt="">Achievement Diaries <b>${s.diaryCount}</b></div>
      <div class="cp-dias">${s.diaries.length ? s.diaries.map(d => `<span class="cp-dia t${d.t}" title="${esc(d.area)} ${COMM_TIERS[d.t].charAt(0) + COMM_TIERS[d.t].slice(1).toLowerCase()}">${esc(d.area)}<i>${'EMHE'[d.t]}${d.t === 3 ? 'l' : ''}</i></span>`).join('') : '<span class="cp-none">None</span>'}</div>`
    : `<div class="cp-none cp-fail">Couldn't read this list's tasks.</div>`;
  const time = s.ok && s.minutes ? ` · ${fmtTime(s.minutes)}` : '';
  const bar = o.pending ? `<div class="cp-bar">${o.update ? '<span class="cp-tag upd">Update</span>' : '<span class="cp-tag new">New list</span>'}<button class="osw-btn osw-save" data-act="approve">Approve</button><button class="osw-btn cp-reject" data-act="reject">Reject</button></div>`
    : o.admin ? `<div class="cp-bar"><button class="osw-btn cp-reject" data-act="remove">Remove</button></div>` : '';
  return `<div class="cp-wrap" data-id="${esc(p.id || '')}">
  <div class="cp-card${o.preview ? ' preview' : ''}" tabindex="0" title="Click to flip">
    <div class="cp-inner">
      <div class="cp-face cp-front">
        <div class="cp-head"><img class="cp-mic" src="${COMM_IMG(m.icon)}" alt=""><div class="cp-names"><div class="cp-name">${esc(p.name || 'Untitled list')}</div><div class="cp-by">by ${esc(p.author || 'Anonymous')}</div></div><span class="cp-mode">${m.label}</span>${o.mine ? '<span class="cp-mine" title="You sent this list">Yours</span>' : ''}</div>
        <div class="cp-desc">${p.desc ? esc(p.desc) : '<span class="cp-none">No description</span>'}</div>
        ${front}
        <div class="cp-foot"><span>${lines.length} task${lines.length === 1 ? '' : 's'}${time}</span><span class="cp-flip">${ICON_FLIP}Click to see the list</span></div>
      </div>
      <div class="cp-face cp-back">
        <div class="cp-bhead"><div class="cp-name">${esc(p.name || 'Untitled list')}</div><span>${lines.length} task${lines.length === 1 ? '' : 's'}</span></div>
        <ol class="cp-tasks">${lines.map(raw => `<li>${spriteTag(spriteSrc(parseRaw(raw).key, raw), 'cp-tic')}<span>${esc(raw)}</span></li>`).join('')}</ol>
        <div class="cp-bfoot"><button class="osw-btn osw-save cp-copy" data-act="copy">Copy task list</button><span class="cp-flip">${ICON_FLIP}Flip back</span></div>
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
  if(comm.loading && !comm.list){ grid.innerHTML = '<div class="cp-empty">Loading community profiles...</div>'; return; }
  if(comm.err && !comm.list){ grid.innerHTML = `<div class="cp-empty">${esc(comm.err)}<button class="osw-btn" id="commRetry">Try again</button></div>`; return; }
  const q = comm.q.trim().toLowerCase();
  const all = comm.list || [];
  const list = all.filter(p => (comm.mode === 'all' || p.mode === comm.mode) &&
    (!q || [p.name, p.author, p.desc].some(v => (v || '').toLowerCase().includes(q))));
  $('#commCount').textContent = all.length ? `(${all.length})` : '';
  if(!all.length){ grid.innerHTML = '<div class="cp-empty">No community profiles yet. Be the first: <button class="osw-btn" data-goto="submit">Submit a list</button></div>'; return; }
  if(!list.length){ grid.innerHTML = '<div class="cp-empty">No profiles match.</div>'; return; }
  const admin = !!commAdminKey();
  grid.innerHTML = list.map(p => commCard(p, {admin, mine:mineIds.has(p.id)})).join('');
}

/* ---- Submit ---- */
function commFields(){
  return {name:$('#commName').value.trim(), author:$('#commAuthor').value.trim(), mode:$('#commMode').value,
    desc:$('#commDesc').value.trim(), tasks:$('#commTasks').value};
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
  $('#commName').value = f.name || ''; $('#commAuthor').value = f.author && f.author !== 'Anonymous' ? f.author : '';
  $('#commMode').value = COMM_MODES[f.mode] ? f.mode : viewKey(); $('#commDesc').value = f.desc || ''; $('#commTasks').value = f.tasks || '';
  commPreview();
}
function commRenderForm(){
  const ed = comm.editing;
  $('#commFormTitle').textContent = ed ? `Updating "${ed.name}"` : 'Send a new list';
  $('#commSend').textContent = comm.sending ? 'Sending...' : ed ? 'Send update' : 'Send for review';
  $('#commSend').disabled = comm.sending || (!ed && !!comm.quota && comm.quota.remaining === 0);
  $('#commCancelEdit').hidden = !ed;
  const q = comm.quota;
  $('#commQuota').innerHTML = ed ? 'Updates are unlimited. The approved version stays up until the update is approved.'
    : !q ? 'Each list is checked before it shows in Community Profiles.'
    : q.remaining ? `You can send <b>${q.remaining}</b> more new list${q.remaining === 1 ? '' : 's'} today (${q.limit} every 24 hours). Updates to your lists are unlimited.`
    : `You've sent ${q.limit} new lists in the last 24 hours${q.resetsAt ? `: you can send another ${commWhen(q.resetsAt)}` : ''}. You can still update your lists.`;
}
const commWhen = t => { const m = Math.max(1, Math.round((t - Date.now()) / 60000)); return m < 60 ? `in ${m}m` : `in ${Math.floor(m / 60)}h ${m % 60}m`; };
function commMsg(text, kind){ const el = $('#commMsg'); el.textContent = text || ''; el.className = 'cp-msg' + (kind ? ' ' + kind : ''); }

async function commSend(){
  const f = commFields();
  if(!f.name){ commMsg('Give the list a name', 'bad'); $('#commName').focus(); return; }
  if(!parseLines(f.tasks).length){ commMsg('The task list is empty', 'bad'); $('#commTasks').focus(); return; }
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
      commSaveMine(commMine().concat({id:d.id, token:d.token, name:f.name}));
      if(comm.quota) comm.quota.remaining = d.remaining;
      commMsg(`Sent! "${f.name}" will show in Community Profiles once it's approved.`, 'ok');
    }
    commFill({mode:viewKey()});
    commLoadMine();
  }catch(e){
    if(e.data && 'remaining' in e.data) comm.quota = Object.assign({limit:3}, comm.quota, {remaining:e.data.remaining, resetsAt:e.data.resetsAt});
    commMsg(e.message, 'bad');
  }
  comm.sending = false; commRenderForm();
}

const COMM_STATUS = {live:['Live', 'live'], pending:['Waiting for review', 'wait'], update:['Live, update waiting', 'wait'],
  rejected:['Not approved', 'bad'], gone:['Removed', 'bad']};
async function commLoadMine(){
  const mine = commMine();
  try{
    const d = await commFetch('/status', {body:{items:mine.map(({id, token}) => ({id, token}))}});
    comm.quota = {remaining:d.remaining, limit:d.limit, resetsAt:d.resetsAt};
    comm.mine = d.items || [];
  }catch(e){ comm.mine = mine.map(x => ({id:x.id, status:'unknown'})); }
  commRenderMine(); commRenderForm();
}
function commRenderMine(){
  const mine = commMine(), info = new Map(comm.mine.map(x => [x.id, x]));
  $('#commMineList').innerHTML = mine.length ? mine.slice().reverse().map(x => {
    const i = info.get(x.id) || {}, st = COMM_STATUS[i.status] || ['Checking...', ''];
    const f = i.waiting || i.live;
    return `<div class="cp-row" data-id="${esc(x.id)}"><div class="cp-rname">${esc((f && f.name) || x.name)}</div><span class="cp-st ${st[1]}">${st[0]}</span>
      ${f ? '<button class="osw-btn" data-act="edit">Edit</button>' : ''}${i.status === 'gone' ? '<button class="osw-btn" data-act="forget" title="Take it off this list">Forget</button>' : ''}</div>`;
  }).join('') : '<div class="cp-none">Lists you send from this browser show here, so you can update them.</div>';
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
  $('#commAdminBtn').textContent = on ? 'Sign out of admin' : 'Admin';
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
  comm.tab = t;
  $$('#commTabs .osw-tab').forEach(b => b.classList.toggle('on', b.dataset.tab === t));
  $$('#commModal .osw-page').forEach(pg => pg.hidden = pg.dataset.page !== t);
  if(t === 'submit'){ commRenderForm(); commRenderMine(); commLoadMine(); commPreview(); }
  if(t === 'pending') commLoadPending();
}
function openCommunity(){
  commRenderAdmin();
  if(!$('#commTasks').value && !comm.editing) $('#commMode').value = viewKey();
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
  if(go){ commTab(go.dataset.goto); return; }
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
  /* a card flips on a click, except on its buttons and its task list (so the tasks can be selected) */
  const card = e.target.closest('.cp-card');
  if(card && !e.target.closest('.cp-tasks, button, a, input')) card.classList.toggle('flipped');
});
$('#commModal').addEventListener('keydown', e => {
  const card = e.target.closest && e.target.closest('.cp-card');
  if(card && e.target === card && (e.key === 'Enter' || e.key === ' ')){ e.preventDefault(); card.classList.toggle('flipped'); }
});
['#commName','#commAuthor','#commMode','#commDesc','#commTasks'].forEach(s => $(s).addEventListener('input', commPreview));
$('#commUsePlan').addEventListener('click', () => {
  if(!tasks.length){ toast('Your plan is empty: add some tasks first', 'warn'); return; }
  $('#commTasks').value = tasks.map(t => t.raw).join('\n'); $('#commMode').value = viewKey(); commPreview();
});
$('#commSend').addEventListener('click', commSend);
$('#commCancelEdit').addEventListener('click', () => { comm.editing = null; commFill({mode:viewKey()}); commMsg(''); commRenderForm(); });
$('#commMineList').addEventListener('click', e => {
  const b = e.target.closest('button[data-act]'), row = e.target.closest('.cp-row'); if(!b || !row) return;
  const id = row.dataset.id, i = comm.mine.find(x => x.id === id) || {};
  if(b.dataset.act === 'forget'){ commSaveMine(commMine().filter(x => x.id !== id)); commRenderMine(); return; }
  const f = i.waiting || i.live; if(!f) return;
  comm.editing = {id, name:f.name}; commFill(f); commMsg(''); commRenderForm();
  $('#commName').focus();
});
$('#commAdminBtn').addEventListener('click', () => {
  if(commAdminKey()){ commSignOut(); toast('Signed out of admin'); return; }
  const w = $('#commKeyWrap'); w.hidden = !w.hidden; if(!w.hidden) $('#commKey').focus();
});
$('#commKeyGo').addEventListener('click', commSignIn);
$('#commKey').addEventListener('keydown', e => { if(e.key === 'Enter') commSignIn(); });
