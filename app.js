/* Milo — core: state, storage, routing, palette, themes */
'use strict';

var KEY = 'life-app-v1';

var ICONS = {
  overview: '<rect x="3" y="3" width="7" height="7" rx="1.6"/><rect x="14" y="3" width="7" height="7" rx="1.6"/><rect x="3" y="14" width="7" height="7" rx="1.6"/><rect x="14" y="14" width="7" height="7" rx="1.6"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2.4"/><path d="M8 3v4M16 3v4M3 10h18"/>',
  tasks: '<path d="M4 7l2.2 2.2L10.5 5"/><path d="M4 17l2.2 2.2L10.5 15"/><path d="M13.5 8h6.5M13.5 18h6.5"/>',
  projects: '<path d="M3 7.5A2 2 0 015 5.5h3.6l2 2H19a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>',
  habits: '<path d="M20 12a8 8 0 11-2.7-6"/><path d="M20 3.5V9h-5.5"/>',
  duties: '<circle cx="12" cy="13" r="7.5"/><path d="M12 9.5V13l2.8 1.8"/>',
  plans: '<path d="M6 3v18"/><path d="M6 4.5h11l-2.2 3.2L17 11H6z"/>',
  intl: '<path d="M12 2.6c.95 0 1.6 1.2 1.6 2.7V9.4l7.4 4.3v2.1l-7.4-2.2v3.7l2.6 1.7v1.6L12 19.6l-4.2 1v-1.6l2.6-1.7v-3.7l-7.4 2.2v-2.1l7.4-4.3V5.3c0-1.5.65-2.7 1.6-2.7z"/>',
  finances: '<path d="M4 19.5V5"/><path d="M4 19.5h16"/><path d="M8.5 16v-4M13 16V8M17.5 16v-6"/>',
  settings: '<circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 00.34 1.87l.06.06a2 2 0 11-2.83 2.83l-.06-.06a1.7 1.7 0 00-1.87-.34 1.7 1.7 0 00-1 1.55V21a2 2 0 11-4 0v-.09a1.7 1.7 0 00-1.1-1.55 1.7 1.7 0 00-1.87.34l-.06.06a2 2 0 11-2.83-2.83l.06-.06A1.7 1.7 0 004.6 15a1.7 1.7 0 00-1.55-1H3a2 2 0 110-4h.09A1.7 1.7 0 004.6 9a1.7 1.7 0 00-.34-1.87l-.06-.06a2 2 0 112.83-2.83l.06.06A1.7 1.7 0 009 4.6h.09A1.7 1.7 0 0010.1 3V3a2 2 0 114 0v.09a1.7 1.7 0 001 1.55 1.7 1.7 0 001.87-.34l.06-.06a2 2 0 112.83 2.83l-.06.06A1.7 1.7 0 0019.4 9v.09a1.7 1.7 0 001.55 1H21a2 2 0 110 4h-.09a1.7 1.7 0 00-1.51 1z"/>',
  inbox: '<path d="M21 11.5a8.4 8.4 0 01-9 8.4 9.3 9.3 0 01-3.3-.6L4 21l1.7-4.3A8.3 8.3 0 013.6 11.5a8.4 8.4 0 019-8.4 8.4 8.4 0 018.4 8.4z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  filterOpen: '<circle cx="12" cy="12" r="8"/>',
  filterAll: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  filterDone: '<path d="M4.5 12.5l4.5 4.5L19.5 6.5"/>',
  filterParked: '<path d="M8.5 5.5v13M15.5 5.5v13"/>',
  uni: '<path d="M3 9.2l9-4.7 9 4.7-9 4.7-9-4.7z"/><path d="M7.2 11.4v4.6c0 1.4 2.1 2.5 4.8 2.5s4.8-1.1 4.8-2.5v-4.6"/>',
  work: '<rect x="3" y="7.5" width="18" height="12" rx="2"/><path d="M9 7.5V6a2 2 0 012-2h2a2 2 0 012 2v1.5"/>',
  personal: '<circle cx="12" cy="8.5" r="3.6"/><path d="M5.2 20c1.2-3.3 3.8-4.9 6.8-4.9s5.6 1.6 6.8 4.9"/>',
  pomodoro: '<circle cx="12" cy="13.4" r="7.2"/><path d="M12 10v3.4l2.6 1.7"/><path d="M9.2 2.8h5.6"/>',
  flag: '<path d="M6 3.2v17.6"/><path d="M6 4.6h11l-2.2 3.2L17 11H6z"/>',
  folder: '<path d="M3 7.5A2 2 0 015 5.5h3.6l2 2H19a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>',
  repeat: '<path d="M4 9.5A5.5 5.5 0 019.5 4H18"/><path d="M15.2 1.8L18.4 4l-3.2 2.2"/><path d="M20 14.5A5.5 5.5 0 0114.5 20H6"/><path d="M8.8 17.8L5.6 20l3.2 2.2"/>',
  loop: '<path d="M20 12a8 8 0 11-2.7-6"/><path d="M20 3.5V9h-5.5"/>',
  media: '<rect x="3" y="5" width="18" height="14" rx="2.2"/><path d="M10 9.4l5 2.6-5 2.6z"/>',
  focus: '<circle cx="12" cy="13" r="8"/><path d="M12 9.2v4l2.8 1.8"/><path d="M9.2 2.6h5.6"/>',
  wheel: '<circle cx="12" cy="12" r="8.8"/><circle cx="12" cy="12" r="2.3"/><path d="M12 3.2v3.1M12 17.7v3.1M3.2 12h3.1M17.7 12h3.1"/>',
  palette: '<path d="M4 7h16M4 12h16M4 17h10"/>',
  export: '<path d="M12 3.2v11.4"/><path d="M8.2 10.8L12 14.6l3.8-3.8"/><path d="M4.5 16.5v2.6A1.9 1.9 0 006.4 21h11.2a1.9 1.9 0 001.9-1.9v-2.6"/>',
  upload: '<path d="M12 20.8V9.4"/><path d="M8.2 13.2L12 9.4l3.8 3.8"/><path d="M4.5 7.5V4.9A1.9 1.9 0 016.4 3h11.2a1.9 1.9 0 011.9 1.9v2.6"/>'
};

var VIEWS = [
  { id: 'overview', label: 'Overview', sub: 'Everything at a glance' },
  { id: 'focus', label: 'Focus', sub: 'One timer, one task, nothing else' },
  { id: 'inbox', label: 'Inbox', sub: 'Lines you send me' },
  { id: 'calendar', label: 'Calendar', sub: 'Month grid and day plan' },
  { id: 'tasks', label: 'Tasks', sub: 'What is left to do' },
  { id: 'projects', label: 'Projects', sub: 'Bigger things, broken into steps' },
  { id: 'habits', label: 'Habits', sub: 'Daily streaks' },
  { id: 'duties', label: 'Duties', sub: 'Repeating obligations' },
  { id: 'plans', label: 'Plans', sub: 'Goals and milestones' },
  { id: 'intl', label: 'INTL', sub: 'Store launch board' },
  { id: 'finances', label: 'Finances', sub: 'Budget and spending' },
  { id: 'finals', label: 'Finals', sub: 'Papers, rooms, topics and the mark still needed' },
  { id: 'review', label: 'Review', sub: 'Sunday: do, push or kill' },
  { id: 'settings', label: 'Settings', sub: 'Name, money, script and theme' },
  { id: 'task', label: 'Task', sub: 'First step, steps and estimate', hidden: true }
];

/* ---------- date helpers ---------- */

function pad2(n) { return String(n).padStart(2, '0'); }
function iso(d) { return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
function parseISO(s) { var p = String(s).split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
function todayISO() { return iso(new Date()); }
function addDays(isoStr, n) { var d = parseISO(isoStr); d.setDate(d.getDate() + n); return iso(d); }
function diffDays(a, b) { return Math.round((parseISO(a) - parseISO(b)) / 86400000); }
function weekStart(isoStr) {
  /* the week runs Saturday to Friday, the way his budget week does */
  var d = parseISO(isoStr);
  var dow = (d.getDay() + 1) % 7;
  d.setDate(d.getDate() - dow);
  return iso(d);
}
function fmtDay(isoStr) {
  var d = parseISO(isoStr);
  return d.toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' });
}
function fmtShort(isoStr) {
  var d = parseISO(isoStr);
  return d.toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
}
function money(n, cur) {
  var v = Math.round((Number(n) || 0) * 100) / 100;
  return v.toLocaleString(undefined, { minimumFractionDigits: v % 1 ? 2 : 0, maximumFractionDigits: 2 }) + ' ' + (cur || state.currency || 'EGP');
}
function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}
function uid(p) { return (p || 'id') + '-' + Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-3); }
function icon(name) {
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + (ICONS[name] || '') + '</svg>';
}

/* ---------- sample data ---------- */

function seedData() {
  var t = todayISO();
  return {
    meta: { version: 1, updated: t, note: 'Sample rows. Delete them from inside the app and add your own.' },
    name: 'there',
    currency: 'EGP',
    weeklyBudget: 1500,
    events: [
      { id: 'e1', date: t, start: '09:30', end: '12:30', title: 'Final exam (sample)', area: 'uni' },
      { id: 'e2', date: t, start: '14:00', end: '15:30', title: 'Study block: weakest subject', area: 'uni' },
      { id: 'e3', date: addDays(t, 1), start: '11:00', end: '12:00', title: 'Call with supplier', area: 'work' },
      { id: 'e4', date: addDays(t, 3), start: '18:00', end: '19:00', title: 'Gym', area: 'personal' }
    ],
    tasks: [
      { id: 't1', title: 'Revise chapter 4', area: 'uni', due: t, priority: 'high', done: false, project: '' },
      { id: 't2', title: 'Send drop 001 sample photos', area: 'work', due: addDays(t, 2), priority: 'med', done: false, project: 'p1' },
      { id: 't3', title: 'Top up scooter charge', area: 'personal', due: t, priority: 'low', done: false, project: '' },
      { id: 't4', title: 'Back up laptop', area: 'personal', due: '', priority: 'low', done: true, project: '' }
    ],
    projects: [
      {
        id: 'p1', name: 'Store launch', area: 'work', status: 'active', due: addDays(t, 30),
        steps: [
          { t: 'Order samples', done: true },
          { t: 'Lock the print-ready artwork', done: false },
          { t: 'Build the product pages', done: false },
          { t: 'Soft launch to 10 people', done: false }
        ]
      },
      {
        id: 'p2', name: 'Portfolio site', area: 'personal', status: 'active', due: addDays(t, 45),
        steps: [
          { t: 'Pick three projects to show', done: true },
          { t: 'Write the about section', done: false },
          { t: 'Deploy', done: false }
        ]
      }
    ],
    habits: [
      { id: 'h1', name: 'Read 20 pages', target: 7, log: {} },
      { id: 'h2', name: 'Japanese 15 min', target: 6, log: {} },
      { id: 'h3', name: 'Walk', target: 5, log: {} }
    ],
    duties: [
      { id: 'd1', name: 'Change bedsheets', every: 7, last: addDays(t, -4) },
      { id: 'd2', name: 'Laundry', every: 5, last: addDays(t, -2) },
      { id: 'd3', name: 'Back up phone photos', every: 14, last: addDays(t, -9) }
    ],
    plans: [
      {
        id: 'g3', title: 'Clear this week', horizon: 'week',
        items: [
          { t: 'Plan the weekend', done: false },
          { t: 'Budget check', done: true },
          { t: 'One deep work block a day', done: false }
        ]
      },
      {
        id: 'g1', title: 'Get through finals with a real study system', horizon: 'month',
        items: [
          { t: 'One topic per study block', done: true },
          { t: 'Practice paper at the end of each subject', done: false },
          { t: 'Sleep before midnight on exam nights', done: false }
        ]
      },
      {
        id: 'g2', title: 'Launch the store', horizon: 'year',
        items: [
          { t: 'Samples in hand', done: false },
          { t: 'First ten orders shipped', done: false }
        ]
      }
    ],
    intl: [
      { id: 'i1', title: 'Finalise 8 Italy designs', stage: 'doing', owner: 'me', note: 'Artwork is the bottleneck' },
      { id: 'i2', title: 'Order 3 samples', stage: 'todo', owner: 'me', note: '' },
      { id: 'i3', title: 'Price check: 1,600 EGP per piece', stage: 'done', owner: 'me', note: '' },
      { id: 'i4', title: 'Pick a print supplier', stage: 'todo', owner: 'me', note: 'Ask for a woven label quote' }
    ],
    finances: {
      weeklyBudget: 1500,
      entries: [
        { id: 'f1', date: addDays(t, -1), label: 'Groceries', amount: 240, category: 'food', kind: 'spend' },
        { id: 'f2', date: addDays(t, -2), label: 'Scooter charge', amount: 60, category: 'transport', kind: 'spend' },
        { id: 'f3', date: addDays(t, -3), label: 'Coffee', amount: 85, category: 'food', kind: 'spend' },
        { id: 'f4', date: addDays(t, -9), label: 'Printing', amount: 120, category: 'uni', kind: 'spend' }
      ]
    }
  };
}

/* the Sheet is the source, so a fresh device starts empty rather than with the
   sample rows the app was built around */
function emptyData() {
  var d = seedData();
  d.tasks = []; d.events = []; d.projects = []; d.habits = [];
  d.duties = []; d.plans = []; d.intl = [];
  d.finances.entries = [];
  return d;
}

/* ---------- state ---------- */

var state = null;
var ui = {
  view: 'overview',
  cal: null,
  day: null,
  taskFilter: 'open',
  planHorizon: 'week',
  paletteIndex: 0
};

function readStore() {
  try {
    var raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) { return null; }
}
function writeStore() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* private mode */ }
}
function normalize(d) {
  var s = d || {};
  s.meta = s.meta || { version: 1 };
  s.events = Array.isArray(s.events) ? s.events : [];
  s.tasks = Array.isArray(s.tasks) ? s.tasks : [];
  s.projects = Array.isArray(s.projects) ? s.projects : [];
  s.habits = Array.isArray(s.habits) ? s.habits : [];
  s.duties = Array.isArray(s.duties) ? s.duties : [];
  s.plans = Array.isArray(s.plans) ? s.plans : [];
  s.intl = Array.isArray(s.intl) ? s.intl : [];
  s.inbox = Array.isArray(s.inbox) ? s.inbox : [];
  s.finances = s.finances && typeof s.finances === 'object' ? s.finances : { weeklyBudget: 0, entries: [] };
  s.finances.entries = Array.isArray(s.finances.entries) ? s.finances.entries : [];
  s.weeklyBudget = Number(s.weeklyBudget || s.finances.weeklyBudget || 0);
  s.currency = s.currency || 'EGP';
  s.name = s.name || 'there';
  s.sheetSeen = s.sheetSeen && typeof s.sheetSeen === 'object' ? s.sheetSeen : {};
  s.pushed = s.pushed && typeof s.pushed === 'object' ? s.pushed : {};
  s.outbox = Array.isArray(s.outbox) ? s.outbox : [];
  s.scriptUrl = typeof s.scriptUrl === 'string' ? s.scriptUrl : '';
  s.scriptV = Number(s.scriptV || 0);
  s.sessions = Array.isArray(s.sessions) ? s.sessions : [];
  s.finals = Array.isArray(s.finals) ? s.finals : [];
  s.media = Array.isArray(s.media) ? s.media : [];
  s.media.forEach(function (m) {
    ['views', 'likes', 'comments', 'saves', 'watch'].forEach(function (k) { m[k] = Number(m[k] || 0); });
    m.posted = typeof m.posted === 'string' ? m.posted : '';
    m.platform = typeof m.platform === 'string' ? m.platform : '';
  });
  s.session = s.session && typeof s.session === 'object' ? s.session : null;
  s.pomo = s.pomo && typeof s.pomo === 'object' ? s.pomo : null;
  s.pomoDone = s.pomoDone && typeof s.pomoDone === 'object' ? s.pomoDone : {};
  s.pomoMins = s.pomoMins && typeof s.pomoMins === 'object' ? s.pomoMins : {};
  s.pomoPrefs = s.pomoPrefs && typeof s.pomoPrefs === 'object' ? s.pomoPrefs : {};
  s.reward = typeof s.reward === 'string' ? s.reward : '';
  s.lastReview = typeof s.lastReview === 'string' ? s.lastReview : '';
  s.habits.forEach(function (h) { h.allow = Math.max(0, Math.min(7, Number(h.allow || 0))); });
  s.tasks.forEach(function (t) {
    t.next = typeof t.next === 'string' ? t.next : '';
    t.steps = Array.isArray(t.steps) ? t.steps : (t.steps ? splitSteps(t.steps) : []);
    t.est = Number(t.est || 0);
    t.commit = typeof t.commit === 'string' ? t.commit : '';
    t.focus = Number(t.focus || 0);
    t.moved = Number(t.moved || 0);
    t.touched = typeof t.touched === 'string' ? t.touched : '';
    t.waiting = typeof t.waiting === 'string' ? t.waiting : '';
    t.since = typeof t.since === 'string' ? t.since : '';
    t.someday = t.someday === true;
  });
  s.pushedReady = s.pushedReady === true;
  return s;
}

function save() {
  queueChanges();
  writeStore();
  scheduleFlush();
  /* the strip must never say "all saved" while something is still queued */
  updateSheetStatus();
}

/* ---------- rendering ---------- */

function render(animate) {
  var v = VIEWS.filter(function (x) { return x.id === ui.view; })[0] || VIEWS[0];
  document.getElementById('viewTitle').textContent = v.label;
  document.getElementById('viewSub').textContent = v.sub;
  buildNav();
  if (typeof renderHud === 'function') renderHud();
  var host = document.getElementById('views');
  var fn = window['render_' + v.id];
  host.innerHTML = (isReadOnly() ? roNotice() : nowBar()) +
    '<section class="view' + (animate ? ' fade' : '') + '">' + (fn ? fn() : '<p class="muted">Missing view</p>') + '</section>';
  document.body.classList.toggle('readonly', isReadOnly());
  document.body.classList.remove('menu-open');
  var af = host.querySelector('[data-autofocus]');
  if (af) af.focus();
}

function buildNav() {
  var today = todayISO();
  var open = state.tasks.filter(function (t) { return !t.done && !t.someday; }).length;
  var todayCount = state.events.filter(function (e) { return e.date === today; }).length;
  var waiting = state.inbox.filter(function (m) { return String(m.status || '').toLowerCase() !== 'done'; }).length;
  var counts = { tasks: open, calendar: todayCount, inbox: waiting };
  navCounts = counts;
  var bar = document.getElementById('tabbar');
  if (bar) {
    var primary = ['overview', 'focus', 'tasks', 'calendar'];
    bar.innerHTML = primary.map(function (id) {
      var v = VIEWS.filter(function (x) { return x.id === id; })[0];
      if (!v) return '';
      var c = counts[id];
      return '<button data-action="nav" data-view="' + id + '" class="' + (id === ui.view ? 'active' : '') + '">' +
        icon(id) + '<span>' + esc(v.label) + '</span>' +
        (c ? '<i class="dot">' + c + '</i>' : '') + '</button>';
    }).join('') +
    '<button data-action="wheel-open" class="more">' + icon('wheel') + '<span>All</span></button>';
  }
}

function toast(msg, ms) {
  var el = document.getElementById('toast');
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toast._t);
  toast._t = setTimeout(function () { el.hidden = true; }, ms || 2200);
}

/* ---------- action dispatch ---------- */

var ACTIONS = {};

function setView(id) {
  ui.view = id;
  if (location.hash.slice(1) !== id) {
    try { history.replaceState(null, '', '#' + id); } catch (e) { location.hash = id; }
  }
  render(true);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

ACTIONS.nav = function (el) { setView(el.dataset.view); };
ACTIONS['toggle-menu'] = function () { if (ACTIONS['wheel-open']) ACTIONS['wheel-open'](); };
ACTIONS['close-menu'] = function () { document.body.classList.remove('menu-open'); };
ACTIONS.export = function () {
  var blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  var a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'milo-data-' + todayISO() + '.json';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
  toast('Exported your data as a file');
};
ACTIONS['quick-add'] = function () { openPalette(true); };
ACTIONS['open-palette'] = function () { openPalette(false); };

/* read-only: nothing may change while offline or while the Sheet cannot be read.
   A session already running is the one exception: finishing or stopping it only
   appends a log line, and losing a session he actually did would be worse. */
var MUTATING = {
  'toggle-task': 1, 'toggle-habit': 1, 'duty-done': 1, 'toggle-topic': 1,
  'del-task': 1, 'del-event': 1, 'del-habit': 1, 'del-duty': 1, 'del-plan': 1, 'del-project': 1, 'del-expense': 1,
  'commit': 1, 'uncommit': 1, 'start-session': 1,
  'rev-do': 1, 'rev-push': 1, 'rev-kill': 1, 'review-done': 1, 'clear-waiting': 1, 'flush-now': 1
};

function isReadOnly() {
  return !navigator.onLine || (sheetState.attempted && !sheetState.ok);
}
function roBlock(msg) {
  toast(msg || 'Read-only right now, so nothing changed. It comes back when the Sheet answers.', 5200);
}
function dirtyForm() {
  var forms = document.querySelectorAll('form[data-form]');
  for (var i = 0; i < forms.length; i++) {
    var els = forms[i].querySelectorAll('input, textarea, select');
    for (var j = 0; j < els.length; j++) {
      var el = els[j];
      if (el.type === 'hidden' || el.type === 'checkbox' || el.type === 'file') continue;
      if (String(el.value || '').trim() && el.value !== el.defaultValue) return true;
    }
  }
  return false;
}

document.addEventListener('click', function (e) {
  var el = e.target.closest('[data-action]');
  if (!el) return;
  var a = el.dataset.action;
  if (MUTATING[a] && isReadOnly()) { e.preventDefault(); roBlock(); return; }
  if (ACTIONS[a]) { e.preventDefault(); ACTIONS[a](el, e); }
});

document.addEventListener('submit', function (e) {
  var f = e.target.closest('form[data-form]');
  if (!f) return;
  e.preventDefault();
  if (isReadOnly()) { roBlock('Not saved: read-only right now. What you typed is still in the form.'); return; }
  var fn = FORMS[f.dataset.form];
  if (fn) fn(f);
});

document.addEventListener('change', function (e) {
  var el = e.target.closest('[data-change]');
  if (!el) return;
  if (isReadOnly()) { roBlock(); render(); return; }
  var fn = CHANGES[el.dataset.change];
  if (fn) fn(el);
});

var FORMS = {};
var CHANGES = {};

/* ---------- command palette ---------- */

function paletteItems(q) {
  var items = VIEWS.filter(function (v) { return !v.hidden; }).map(function (v) {
    return { label: v.label, kind: 'Go to', run: function () { setView(v.id); } };
  });
  items.push({ label: 'Add a task', kind: 'New', run: function () { ui.view = 'tasks'; render(); var i = document.getElementById('taskTitle'); if (i) i.focus(); } });
  items.push({ label: 'Add a calendar event', kind: 'New', run: function () { ui.view = 'calendar'; ui.day = todayISO(); render(); var i = document.getElementById('evTitle'); if (i) i.focus(); } });
  items.push({ label: 'Add an expense', kind: 'New', run: function () { ui.view = 'finances'; render(); var i = document.getElementById('expLabel'); if (i) i.focus(); } });
  items.push({ label: 'Export my data', kind: 'Data', run: function () { ACTIONS.export(); } });
  var query = (q || '').trim();
  if (query) {
    items.unshift({
      label: 'Add task: ' + query, kind: 'Enter', run: function () {
        state.tasks.unshift({ id: uid('t'), title: query, area: 'personal', due: todayISO(), priority: 'med', done: false, project: '' });
        save(); ui.view = 'tasks'; render(); toast('Task added');
      }
    });
    var lower = query.toLowerCase();
    items = items.filter(function (it, i) {
      return i === 0 || it.label.toLowerCase().indexOf(lower) !== -1;
    });
  }
  return items;
}

function openPalette(prefill) {
  var ov = document.getElementById('palette');
  var input = document.getElementById('paletteInput');
  ov.hidden = false;
  input.value = prefill ? '' : '';
  ui.paletteIndex = 0;
  drawPalette('');
  input.focus();
}

function closePalette() {
  document.getElementById('palette').hidden = true;
}

function drawPalette(q) {
  var items = paletteItems(q);
  ui.paletteIndex = Math.min(ui.paletteIndex, items.length - 1);
  if (ui.paletteIndex < 0) ui.paletteIndex = 0;
  document.getElementById('paletteList').innerHTML = items.map(function (it, i) {
    return '<button data-pal="' + i + '" class="' + (i === ui.paletteIndex ? 'active' : '') + '">' +
      '<span>' + esc(it.label) + '</span><span class="kind">' + esc(it.kind) + '</span></button>';
  }).join('') || '<p class="pad muted small">Nothing matches.</p>';
  ui.paletteItems = items;
}

document.getElementById('paletteInput').addEventListener('input', function (e) {
  ui.paletteIndex = 0;
  drawPalette(e.target.value);
});

document.getElementById('paletteInput').addEventListener('keydown', function (e) {
  var items = ui.paletteItems || [];
  if (e.key === 'ArrowDown') { e.preventDefault(); ui.paletteIndex = Math.min(ui.paletteIndex + 1, items.length - 1); drawPalette(e.target.value); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); ui.paletteIndex = Math.max(ui.paletteIndex - 1, 0); drawPalette(e.target.value); }
  else if (e.key === 'Enter') {
    e.preventDefault();
    var it = items[ui.paletteIndex];
    if (it) { closePalette(); it.run(); }
  } else if (e.key === 'Escape') { closePalette(); }
});

document.getElementById('paletteList').addEventListener('click', function (e) {
  var b = e.target.closest('[data-pal]');
  if (!b) return;
  var it = (ui.paletteItems || [])[Number(b.dataset.pal)];
  if (it) { closePalette(); it.run(); }
});

document.getElementById('palette').addEventListener('click', function (e) {
  if (e.target.id === 'palette') closePalette();
});

document.addEventListener('keydown', function (e) {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openPalette(false); }
  if (e.key === 'Escape') { closePalette(); document.body.classList.remove('menu-open'); }
});

document.getElementById('dataFile').addEventListener('change', function (e) {
  var file = e.target.files && e.target.files[0];
  if (!file) return;
  var reader = new FileReader();
  reader.onload = function () {
    try {
      var parsed = JSON.parse(String(reader.result));
      if (!parsed || typeof parsed !== 'object') throw new Error('not an object');
      var added = mergeData(parsed);
      save();
      render();
      toast('Loaded ' + file.name + ' · ' + added + ' new row' + (added === 1 ? '' : 's'));
    } catch (err) {
      toast('That file is not valid JSON');
    }
  };
  reader.readAsText(file);
  e.target.value = '';
});

/* ---------- merge a data file into what is already saved ---------- */

function mergeList(mine, theirs, mergeFn) {
  var out = mine.slice();
  var added = 0;
  (theirs || []).forEach(function (item) {
    if (!item || !item.id) return;
    var i = -1;
    out.forEach(function (m, idx) { if (m.id === item.id) i = idx; });
    if (i === -1) {
      out.push(item);
      added++;
    } else {
      out[i] = mergeFn ? mergeFn(out[i], item) : item;
    }
  });
  return { list: out, added: added };
}

function mergeData(fileData) {
  var f = normalize(JSON.parse(JSON.stringify(fileData)));
  var added = 0;
  var r;
  ['events', 'tasks', 'projects', 'duties', 'plans', 'intl'].forEach(function (k) {
    r = mergeList(state[k], f[k]);
    state[k] = r.list;
    added += r.added;
  });
  r = mergeList(state.habits, f.habits, function (mine, theirs) {
    return {
      id: mine.id,
      name: theirs.name || mine.name,
      target: theirs.target || mine.target,
      log: Object.assign({}, theirs.log || {}, mine.log || {})
    };
  });
  state.habits = r.list;
  added += r.added;
  r = mergeList(state.finances.entries, f.finances.entries);
  state.finances.entries = r.list;
  added += r.added;
  if (f.finances.weeklyBudget && !state.finances.weeklyBudget) {
    state.finances.weeklyBudget = f.finances.weeklyBudget;
    state.weeklyBudget = f.finances.weeklyBudget;
  }
  if (f.meta) state.meta = f.meta;
  return added;
}

/* ---------- Google Sheet layer ----------
   The Sheet is the source of what is on each list. This page can only read it
   (Google serves a tab as CSV to anyone holding the link), so anything you tick
   or add inside the app is kept on the device and wins over the Sheet until the
   matching cell in the Sheet changes. */

var SHEET_ID = '1QctS0Ylc5DcIawqDSaWdwfl0P8-udIZ7-2XnkgZsaHQ';

/* name, the area it feeds, and the tab's gid. The gid is fixed for a tab: it
   only changes if a tab is deleted and made again. */
var SHEET_TABS = [
  ['Settings', 'settings', 54632786],
  ['Tasks', 'tasks', 526345580],
  ['Habits', 'habits', 331793808],
  ['Projects', 'projects', 361384912],
  ['Duties', 'duties', 1602701577],
  ['Plans', 'plans', 1496497696],
  ['INTL', 'intl', 1573894507],
  ['Inbox', 'inbox', 2057398450],
  ['Calendar', 'events', 1595874584],
  ['Finances', 'finances', 1277802313],
  ['Sessions', 'sessions', 891220088],
  ['Finals', 'finals', 1233029171],
  ['Media', 'media', 397205716]
];

var sheetState = { ok: false, at: null, tabs: 0, partial: false, missing: '', attempted: false };

function sheetClock() {
  var d = new Date();
  return pad2(d.getHours()) + ':' + pad2(d.getMinutes());
}

function sheetStatus(text) {
  var el = document.getElementById('sheetStatus');
  if (!el) {
    var foot = document.querySelector('.side-foot');
    if (!foot) return;
    el = document.createElement('p');
    el.id = 'sheetStatus';
    el.className = 'tiny muted';
    el.setAttribute('data-action', 'sheet-refresh');
    el.style.cursor = 'pointer';
    el.style.marginTop = '6px';
    foot.appendChild(el);
  }
  el.textContent = text;
}

/* Google's gviz CSV: fields wrapped in quotes, a quote inside doubled. */
function parseCSV(text) {
  var rows = [], row = [], cell = '', q = false, i, c;
  for (i = 0; i < text.length; i++) {
    c = text.charAt(i);
    if (q) {
      if (c === '"') {
        if (text.charAt(i + 1) === '"') { cell += '"'; i++; } else { q = false; }
      } else { cell += c; }
    } else if (c === '"') { q = true; }
    else if (c === ',') { row.push(cell); cell = ''; }
    else if (c === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
    else if (c !== '\r') { cell += c; }
  }
  if (cell !== '' || row.length) { row.push(cell); rows.push(row); }
  return rows;
}

/* First row is the header. Columns are found by name, so their order is free. */
function sheetObjects(rows) {
  if (!rows || rows.length < 2) return [];
  var head = rows[0].map(function (h) { return String(h).trim().toLowerCase(); });
  var out = [];
  rows.slice(1).forEach(function (cells) {
    var o = {}, filled = false;
    head.forEach(function (h, j) {
      if (!h) return;
      var v = cells[j] == null ? '' : String(cells[j]).trim();
      o[h] = v;
      if (v) filled = true;
    });
    if (filled) out.push(o);
  });
  return out;
}

function yes(v) {
  v = String(v == null ? '' : v).trim().toLowerCase();
  return v === 'yes' || v === 'y' || v === 'x' || v === 'true' || v === '1' || v === 'done';
}

function normDate(v) {
  v = String(v == null ? '' : v).trim();
  if (!v) return '';
  var m = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(v);
  if (m) return m[1] + '-' + pad2(m[2]) + '-' + pad2(m[3]);
  m = /^(\d{1,2})[\/.\-](\d{1,2})[\/.\-](\d{4})$/.exec(v);
  if (m) {
    var a = Number(m[1]), b = Number(m[2]);
    if (b > 12 && a <= 12) return m[3] + '-' + pad2(a) + '-' + pad2(b);
    return m[3] + '-' + pad2(b) + '-' + pad2(a);
  }
  var d = new Date(v);
  return isNaN(d.getTime()) ? v : iso(d);
}

function normTime(v) {
  v = String(v == null ? '' : v).trim();
  if (!v) return '';
  var m = /^(\d{1,2}):(\d{2})/.exec(v);
  if (!m) return v;
  var h = Number(m[1]);
  if (/pm/i.test(v) && h < 12) h += 12;
  if (/am/i.test(v) && h === 12) h = 0;
  return pad2(h) + ':' + m[2];
}

/* "x Order samples; Lock artwork" -> steps with the first one done. */
function splitSteps(v) {
  return String(v == null ? '' : v).split(';').map(function (s) { return s.trim(); }).filter(Boolean).map(function (s) {
    var done = false;
    if (/^x\s+/i.test(s)) { done = true; s = s.replace(/^x\s+/i, ''); }
    else if (/^\[x\]\s*/i.test(s)) { done = true; s = s.replace(/^\[x\]\s*/i, ''); }
    else if (s.charAt(0) === '\u2713') { done = true; s = s.slice(1).trim(); }
    return { t: s.trim(), done: done };
  });
}

function sheetHash(s) {
  var h = 0, i;
  s = String(s);
  for (i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h).toString(36);
}

function sheetId(area, row, seed) {
  var given = String(row.id || '').trim();
  return given || ('s-' + area + '-' + sheetHash(seed));
}

function pickOne(v, allowed, fallback) {
  var x = String(v == null ? '' : v).trim().toLowerCase();
  return allowed.indexOf(x) === -1 ? fallback : x;
}

function sortKeys(o) {
  var out = {};
  Object.keys(o).sort().forEach(function (k) { out[k] = o[k]; });
  return out;
}

/* Three-way merge per row: a field the Sheet changed wins; a field only this
   device changed is kept. Rows added on the device survive; rows the Sheet no
   longer has (which came from the Sheet) go. */
function mergeSheetList(area, incoming) {
  var seen = state.sheetSeen || (state.sheetSeen = {});
  var current = area === 'finances' ? state.finances.entries : state[area];
  var oldById = {};
  current.forEach(function (o) { if (o && o.id) oldById[o.id] = o; });

  var out = incoming.map(function (row) {
    var old = oldById[row.id];
    (row.sync || []).forEach(function (f) {
      var key = area + ':' + row.id + '.' + f;
      var sig = JSON.stringify(row[f] === undefined ? null : row[f]);
      if (old && seen[key] === sig) row[f] = old[f];
      seen[key] = sig;
    });
    return row;
  });

  var ids = {};
  out.forEach(function (r) { ids[r.id] = true; });
  current.forEach(function (o) {
    if (!o || !o.id || ids[o.id]) return;
    if (o.src === 'sheet') return;
    if (SAMPLE_IDS[o.id]) return;
    out.push(o);
  });

  if (area === 'finances') state.finances.entries = out; else state[area] = out;
}

function applySheetArea(area, rows) {
  var incoming = [];

  if (area === 'settings') {
    state.pushed = state.pushed || {};
    rows.forEach(function (r) {
      var k = String(r.key || '').trim().toLowerCase();
      var v = String(r.value || '').trim();
      if (!k || !v) return;
      if (k === 'name') state.name = v;
      else if (k === 'currency') state.currency = v.toUpperCase();
      else if (k === 'weeklybudget' || k === 'weekly budget' || k === 'budget') {
        var n = Number(v.replace(/[^0-9.]/g, ''));
        if (!isNaN(n)) { state.weeklyBudget = n; state.finances.weeklyBudget = n; }
      }
      else if (k === 'scripturl' || k === 'script url') {
        if (/^https:\/\/script\.google\.com\//.test(v)) state.scriptUrl = v;
      }
      else if (k === 'reward') state.reward = v;
      else if (k === 'lastreview' || k === 'last review') state.lastReview = v;
      else if (k === 'theme') {
        if (/^(diamond|graphite|sage|jarvis|ultron|tardis|snicket)$/.test(v.toLowerCase())) applyTheme(v.toLowerCase());
      }
    });
    state.pushed.weeklyBudget = Number(state.weeklyBudget);
    state.pushed.settings = {
      name: String(state.name || ''),
      currency: String(state.currency || ''),
      weeklyBudget: String(state.weeklyBudget || 0),
      scriptUrl: String(state.scriptUrl || ''),
      theme: String(state.theme || 'diamond'),
      reward: String(state.reward || '')
    };
    return;
  }

  if (area === 'tasks') {
    rows.forEach(function (r) {
      var title = String(r.title || r.task || '').trim();
      if (!title) return;
      var pr = pickOne(r.priority, ['high', 'med', 'medium', 'low'], 'med');
      incoming.push({
        id: sheetId('tasks', r, title),
        title: title,
        area: pickOne(r.area, ['uni', 'work', 'personal'], 'personal'),
        due: normDate(r.due),
        priority: pr === 'medium' ? 'med' : pr,
        done: yes(r.done),
        project: String(r.project || '').trim(),
        next: String(r.next || '').trim(),
        steps: splitSteps(r.steps),
        est: Number(String(r.est || '').replace(/[^0-9.]/g, '')) || 0,
        commit: normDate(r.commit),
        focus: Number(r.focus || 0),
        moved: Number(r.moved || 0),
        touched: normDate(r.touched),
        waiting: String(r.waiting || '').trim(),
        since: normDate(r.since),
        someday: yes(r.someday),
        src: 'sheet',
        sync: ['done', 'next', 'steps', 'est', 'commit', 'focus', 'moved', 'touched', 'waiting', 'since', 'someday']
      });
    });
  } else if (area === 'habits') {
    rows.forEach(function (r) {
      var name = String(r.name || r.habit || '').trim();
      if (!name) return;
      var log = {};
      String(r.days || '').split(/[,;]/).forEach(function (d) {
        d = normDate(d);
        if (d) log[d] = true;
      });
      incoming.push({
        id: sheetId('habits', r, name),
        name: name,
        target: Math.max(1, Math.min(7, Number(String(r.target || '').replace(/[^0-9]/g, '')) || 7)),
        allow: Math.max(0, Math.min(7, Number(String(r.allow || '').replace(/[^0-9]/g, '')) || 0)),
        log: sortKeys(log),
        src: 'sheet',
        sync: ['log']
      });
    });
  } else if (area === 'projects') {
    rows.forEach(function (r) {
      var name = String(r.name || r.project || '').trim();
      if (!name) return;
      incoming.push({
        id: sheetId('projects', r, name),
        name: name,
        area: pickOne(r.area, ['uni', 'work', 'personal'], 'personal'),
        status: pickOne(r.status, ['active', 'paused', 'done'], 'active'),
        due: normDate(r.due),
        steps: splitSteps(r.steps),
        src: 'sheet',
        sync: ['steps']
      });
    });
  } else if (area === 'duties') {
    rows.forEach(function (r) {
      var name = String(r.name || r.duty || '').trim();
      if (!name) return;
      incoming.push({
        id: sheetId('duties', r, name),
        name: name,
        every: Math.max(1, Number(String(r.every || '').replace(/[^0-9]/g, '')) || 7),
        last: normDate(r.last),
        src: 'sheet',
        sync: ['last']
      });
    });
  } else if (area === 'plans') {
    rows.forEach(function (r) {
      var title = String(r.title || r.goal || '').trim();
      if (!title) return;
      incoming.push({
        id: sheetId('plans', r, title),
        title: title,
        horizon: pickOne(r.horizon, ['week', 'month', 'year'], 'week'),
        items: splitSteps(r.items),
        src: 'sheet',
        sync: ['items']
      });
    });
  } else if (area === 'intl') {
    rows.forEach(function (r) {
      var title = String(r.title || r.card || '').trim();
      if (!title) return;
      incoming.push({
        id: sheetId('intl', r, title),
        title: title,
        stage: pickOne(r.stage, ['todo', 'doing', 'done'], 'todo'),
        owner: String(r.owner || 'me').trim() || 'me',
        note: String(r.note || '').trim(),
        src: 'sheet',
        sync: []
      });
    });
  } else if (area === 'inbox') {
    rows.forEach(function (r) {
      var message = String(r.message || '').trim();
      if (!message) return;
      incoming.push({
        id: sheetId('inbox', r, String(r.when || '') + '|' + message),
        when: String(r.when || '').trim(),
        message: message,
        status: String(r.status || '').trim().toLowerCase(),
        reply: String(r.reply || '').trim(),
        src: 'sheet',
        sync: []
      });
    });
  } else if (area === 'media') {
    rows.forEach(function (r) {
      var title = String(r.title || '').trim();
      if (!title) return;
      incoming.push({
        id: sheetId('media', r, title + normDate(r.posted)),
        title: title,
        platform: String(r.platform || '').trim().toLowerCase(),
        posted: normDate(r.posted),
        views: Number(r.views || 0),
        likes: Number(r.likes || 0),
        comments: Number(r.comments || 0),
        saves: Number(r.saves || 0),
        watch: Number(r.watch || 0),
        link: String(r.link || '').trim(),
        note: String(r.note || '').trim(),
        src: 'sheet',
        sync: []
      });
    });
  } else if (area === 'events') {
    rows.forEach(function (r) {
      var title = String(r.title || r.event || '').trim();
      if (!title) return;
      incoming.push({
        id: sheetId('events', r, title + normDate(r.date)),
        date: normDate(r.date),
        start: normTime(r.start),
        end: normTime(r.end),
        title: title,
        area: pickOne(r.area, ['uni', 'work', 'personal'], 'personal'),
        src: 'sheet',
        sync: []
      });
    });
  } else if (area === 'sessions') {
    rows.forEach(function (r) {
      var started = String(r.started || '').trim();
      if (!started) return;
      incoming.push({
        id: sheetId('sessions', r, started + '|' + (r.task || r.title || '')),
        task: String(r.task || '').trim(),
        title: String(r.title || '').trim(),
        planned: Number(r.planned || 0),
        reward: String(r.reward || '').trim(),
        started: started,
        ended: String(r.ended || '').trim(),
        outcome: String(r.outcome || 'done').trim(),
        note: String(r.note || '').trim(),
        src: 'sheet',
        sync: []
      });
    });
  } else if (area === 'finals') {
    rows.forEach(function (r) {
      var subject = String(r.subject || r.paper || '').trim();
      if (!subject) return;
      incoming.push({
        id: sheetId('finals', r, subject),
        subject: subject,
        paper: String(r.paper || '').trim(),
        date: normDate(r.date),
        start: normTime(r.start),
        end: normTime(r.end),
        room: String(r.room || '').trim(),
        topics: splitSteps(r.topics),
        mark: String(r.mark || '').trim(),
        note: String(r.note || '').trim(),
        src: 'sheet',
        sync: ['topics']
      });
    });
  } else if (area === 'finances') {
    rows.forEach(function (r) {
      var label = String(r.label || r.title || '').trim();
      var amount = Number(String(r.amount || '').replace(/[^0-9.\-]/g, ''));
      if (!label && !r.amount) return;
      incoming.push({
        id: sheetId('finances', r, label + '|' + normDate(r.date)),
        date: normDate(r.date),
        label: label,
        amount: isNaN(amount) ? 0 : amount,
        category: String(r.category || 'other').trim().toLowerCase() || 'other',
        kind: String(r.kind || 'spend').trim().toLowerCase() === 'income' ? 'income' : 'spend',
        src: 'sheet',
        sync: []
      });
    });
  } else {
    return;
  }

  var pushedNow = {};
  incoming.forEach(function (r) { pushedNow[r.id] = rowToValues(area, r); });
  mergeSheetList(area, incoming);
  state.pushed = state.pushed || {};
  state.pushed[area] = pushedNow;
}

function sheetURL(gid) {
  /* the export endpoint hands back the tab exactly as it looks: row 1 is the
     header, and a date column stays a date instead of being retyped by gviz. */
  return 'https://docs.google.com/spreadsheets/d/' + SHEET_ID + '/export?format=csv&gid=' + gid;
}

function loadSheet() {
  sheetStatus('Sheet: reading\u2026');
  var jobs = SHEET_TABS.map(function (t) {
    return fetch(sheetURL(t[2]), { cache: 'no-store' })
      .then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.text();
      })
      .then(function (txt) { return { area: t[1], rows: sheetObjects(parseCSV(txt)) }; })
      .catch(function () { return { area: t[1], rows: null }; });
  });

  return Promise.all(jobs).then(function (res) {
    var got = 0, missing = [];
    res.forEach(function (r) {
      if (!r.rows) { missing.push(r.area); return; }
      applySheetArea(r.area, r.rows);
      got++;
    });
    if (!got) {
      sheetState = { ok: false, at: null, tabs: 0, partial: false, missing: '', attempted: true };
      updateSheetStatus();
      return;
    }
    sheetState = { ok: true, at: new Date(), tabs: got, partial: missing.length > 0, missing: missing.join(','), attempted: true };
    state.pushedReady = true;
    save();
    render();
    updateSheetStatus();
  });
}

ACTIONS['sheet-refresh'] = function () { loadSheet(); };

/* ---------- themes ---------- */

var THEMES = [
  ['diamond', 'Diamond', '#191A1C', '#2B2D31', '#FFFFFF', '#8C9298'],
  ['graphite', 'Graphite', '#26251f', '#efe7d8', '#b0744a', '#86a866'],
  ['sage', 'Sage', '#24262a', '#e7ebe4', '#8fae74', '#24262a'],
  ['jarvis', 'Jarvis', '#04080b', '#04080b', '#35d6ff', '#4ce0c0'],
  ['ultron', 'Ultron', '#0a0507', '#0a0507', '#ff2d47', '#ff8a3d'],
  ['tardis', 'TARDIS', '#061020', '#061020', '#3fa9f5', '#7ee0ff'],
  ['snicket', 'Snicket', '#e7dcc3', '#e7dcc3', '#9e2b25', '#2b2118']
];

/* one small icon per theme, so the tab matches what the app looks like.
   drawn here rather than shipped as files: it follows the theme colours. */
/* the VFD eye, traced from the picture he sent, so the mark and the tab icon are one drawing */
var VFD_EYE_D = 'M270 593.4C30.7 567.7 -79.7 283.7 79.8 104C149.5 25.4 266.2 -12.5 363 12C364.9 12.5 370.3 13.9 375 15C484.5 42.6 571.4 137.5 590.5 250.4C622.9 442.1 462.2 614.1 270 593.4ZM307.2 529.5C307.3 528.9 304.6 526.9 301.3 525C243.3 491.1 249.1 406.3 312 369.4C362.3 339.8 429.7 361.6 448.7 413.4C454.7 429.7 456 456.4 451.9 475.6C448.6 490.9 448.6 491 450.2 491C456.7 491 488.6 456 505.8 430C541 377 546.8 322.5 520.4 294.1C501.6 273.9 450 265 404 274.1C302.7 294 259.5 346.6 233.1 481.7C228.5 505.7 228 509.1 229 511.1C231.4 515.6 281.8 529.1 300.5 530.3C306.8 530.7 307.1 530.7 307.2 529.5ZM151.5 484.6C149.7 464.6 143.6 421.5 139.6 400C138.8 395.9 137 386.2 135.5 378.5C133 365 130.9 354.9 129 346.5C128.4 344.3 127.1 338.4 125.9 333.5C115 286.5 82.9 200.6 75.3 198.2C72.2 197.3 62.7 224.8 58.1 248C53.6 270.2 53.5 271.2 53.6 299C53.6 326.4 54.1 331.7 58.1 349C71.2 405.3 102.9 457.4 143.4 489.3C151.2 495.3 152.4 494.6 151.5 484.6ZM372.7 479.9C385.2 475.2 390.7 465.3 389.8 448.8C387.7 412.3 333.5 414.9 333.6 451.5C333.7 474.3 351.9 487.6 372.7 479.9ZM170.4 338.2C170.7 336.7 171.6 330.6 172.4 324.5C174.9 306 179.3 286.2 188.6 251C194.3 229.5 207.6 188 214 172C230.8 130 253.5 94.9 285.5 61.4C303.1 42.9 303.2 43.5 281.4 45.5C201.2 52.7 130.4 97.8 89 168C85 174.7 85.1 175.3 91.2 181.9C115.5 208.3 138.9 254.3 160.4 318C164.6 330.3 168 340.5 168 340.7C168 342.4 170 340.3 170.4 338.2ZM279 277.9C359.6 220.1 494.9 206.7 542.2 251.8C550.5 259.7 550.8 258 545 235C536.3 200.5 520.2 166.4 498.6 137.2C491.2 127.1 490.6 126.9 477.6 130.5C394 153.5 316.9 207.4 275.1 272C266 286 266.6 286.8 279 277.9ZM233.5 266.2C293 176.2 377.7 122.1 467.4 117.1C481.1 116.3 481.1 116.2 470.1 105.8C433.9 71.3 383.7 50 328.4 45.5C318.9 44.7 319.2 44.5 310 58.6C277.1 109.2 246 180.8 235 231C234.6 232.9 233.4 237.9 232.5 242C231.5 246.1 230.6 250.6 230.3 252C230.1 253.4 229.2 258 228.4 262.2C226.1 273.8 227.7 275.1 233.5 266.2Z';

function themeIcon(t) {
  var glyph;
  if (t[0] === 'snicket') glyph = '<g transform="translate(9 9) scale(0.0767)"><path d="' + VFD_EYE_D + '" fill="' + t[5] + '"/></g>';
  else if (t[0] === 'diamond') glyph = '<path d="M32 5.5L58.5 32L32 58.5L5.5 32Z" fill="#FFFFFF"/>';
  else glyph = '<path d="M32 15l17 17-17 17-17-17z" fill="' + t[4] + '"/>';
  return 'data:image/svg+xml,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="13" fill="' + t[2] + '"/>' + glyph + '</svg>');
}

function applyTheme(name) {
  var pick = THEMES[0][0];
  THEMES.forEach(function (t) { if (t[0] === name) pick = t[0]; });
  document.documentElement.setAttribute('data-theme', pick);
  if (state) state.theme = pick;
  var meta = document.querySelector('meta[name=theme-color]');
  THEMES.forEach(function (t) {
    if (t[0] !== pick) return;
    if (meta) meta.setAttribute('content', t[2]);
    var fav = document.getElementById('favicon');
    if (fav) { fav.setAttribute('type', 'image/svg+xml'); fav.setAttribute('href', themeIcon(t)); }
  });
  var btns = document.querySelectorAll('.theme-tile, .swatch');
  for (var i = 0; i < btns.length; i++) {
    var on = btns[i].getAttribute('data-theme') === pick;
    btns[i].classList.toggle('on', on);
    btns[i].setAttribute('aria-pressed', on ? 'true' : 'false');
  }
  return pick;
}

ACTIONS.theme = function (el) {
  applyTheme(el.getAttribute('data-theme'));
  save();
  var picked = THEMES.filter(function (t) { return t[0] === el.getAttribute('data-theme'); })[0];
  toast('Theme: ' + (picked ? picked[1] : 'Graphite'));
};

/* ---------- write back to the Sheet ----------
   The page can read the Sheet by itself, but only the little Apps Script in the
   Sheet can write to it. Every change made here is compared with what we last
   knew the Sheet held; the differences go into a queue that is saved with the
   rest of the data and sent when the script is reachable. Nothing is lost if it
   is not: the queue survives a reload and is retried. */

var WRITE_TABS = {
  tasks: 'Tasks', events: 'Calendar', projects: 'Projects', habits: 'Habits',
  duties: 'Duties', plans: 'Plans', intl: 'INTL', finances: 'Finances', inbox: 'Inbox',
  sessions: 'Sessions', finals: 'Finals', media: 'Media'
};

function stepsToString(list) {
  return (list || []).map(function (s) { return (s.done ? 'x ' : '') + s.t; }).join('; ');
}

function rowToValues(area, row) {
  if (!row) return {};
  if (area === 'media') return {
    title: row.title, platform: row.platform || '', posted: row.posted || '',
    views: Number(row.views || 0), likes: Number(row.likes || 0),
    comments: Number(row.comments || 0), saves: Number(row.saves || 0),
    watch: Number(row.watch || 0), link: row.link || '', note: row.note || ''
  };
  if (area === 'tasks') return {
    title: row.title, area: row.area, due: row.due || '', priority: row.priority,
    done: row.done ? 'yes' : 'no', project: row.project || '',
    next: row.next || '', steps: stepsToString(row.steps), est: Number(row.est || 0),
    commit: row.commit || '', focus: Number(row.focus || 0), moved: Number(row.moved || 0),
    touched: row.touched || '', waiting: row.waiting || '', since: row.since || '',
    someday: row.someday ? 'yes' : 'no'
  };
  if (area === 'sessions') return {
    task: row.task || '', title: row.title || '', planned: Number(row.planned || 0),
    reward: row.reward || '', started: row.started || '', ended: row.ended || '',
    outcome: row.outcome || 'done', note: row.note || ''
  };
  if (area === 'finals') return {
    subject: row.subject, paper: row.paper || '', date: row.date || '', start: row.start || '',
    end: row.end || '', room: row.room || '', topics: stepsToString(row.topics),
    mark: row.mark || '', note: row.note || ''
  };
  if (area === 'events') return {
    date: row.date, start: row.start, end: row.end, title: row.title, area: row.area
  };
  if (area === 'projects') return {
    name: row.name, area: row.area, status: row.status, due: row.due || '', steps: stepsToString(row.steps)
  };
  if (area === 'habits') return {
    name: row.name, target: row.target, allow: Number(row.allow || 0),
    days: Object.keys(row.log || {}).sort().join(', ')
  };
  if (area === 'duties') return { name: row.name, every: row.every, last: row.last || '' };
  if (area === 'plans') return { title: row.title, horizon: row.horizon, items: stepsToString(row.items) };
  if (area === 'intl') return { title: row.title, stage: row.stage, owner: row.owner, note: row.note || '' };
  if (area === 'inbox') return {
    when: row.when || '', message: row.message, status: row.status || '', reply: row.reply || ''
  };
  if (area === 'finances') return {
    date: row.date, label: row.label, amount: row.amount, category: row.category, kind: row.kind
  };
  return {};
}

function areaList(area) {
  return area === 'finances' ? state.finances.entries : state[area];
}

/* the rows the app shipped with; they must never be written into the Sheet */
var SAMPLE_IDS = {
  t1: 1, t2: 1, t3: 1, t4: 1, e1: 1, e2: 1, e3: 1, e4: 1, p1: 1, p2: 1,
  h1: 1, h2: 1, h3: 1, d1: 1, d2: 1, d3: 1, g1: 1, g2: 1, g3: 1,
  i1: 1, i2: 1, i3: 1, i4: 1, f1: 1, f2: 1, f3: 1, f4: 1
};

function pendingChanges() {
  var out = [];
  Object.keys(WRITE_TABS).forEach(function (area) {
    var list = areaList(area) || [];
    var pushed = (state.pushed && state.pushed[area]) || {};
    var live = {};
    list.forEach(function (row) {
      if (!row || !row.id) return;
      live[row.id] = 1;
      if (SAMPLE_IDS[row.id]) return;
      var vals = rowToValues(area, row);
      var old = pushed[row.id];
      if (!old || JSON.stringify(old) !== JSON.stringify(vals)) {
        out.push({ op: 'upsert', area: area, tab: WRITE_TABS[area], id: row.id, values: vals });
      }
    });
    /* a row is only ever deleted on purpose, from queueDelete. Guessing from
       absence here would wipe Sheet rows whenever a tab came back short. */
  });
  var settingsNow = {
    name: String(state.name || ''),
    currency: String(state.currency || ''),
    weeklyBudget: String(state.weeklyBudget || 0),
    scriptUrl: String(state.scriptUrl || ''),
    theme: String(state.theme || 'diamond'),
    reward: String(state.reward || '')
  };
  var settingsOld = (state.pushed && state.pushed.settings) || null;
  if (settingsOld) {
    Object.keys(settingsNow).forEach(function (k) {
      if (k === 'scriptUrl' && !settingsNow[k]) return; /* clearing the link means stop syncing, not a row to write */
      var was = settingsOld[k] === undefined ? '' : String(settingsOld[k]);
      if (was !== settingsNow[k]) {
        out.push({ op: 'setting', tab: 'Settings', key: k, value: settingsNow[k] });
      }
    });
  }
  return out;
}

/* deleting is explicit: the id goes into the queue at the moment he deletes it */
function queueDelete(area, id) {
  if (!area || !id || !WRITE_TABS[area]) return;
  state.outbox = (state.outbox || []).filter(function (o) {
    return !(o.op === 'delete' && o.area === area && o.id === id);
  });
  state.outbox.push({ op: 'delete', area: area, tab: WRITE_TABS[area], id: id });
  if (state.pushed && state.pushed[area]) delete state.pushed[area][id];
  scheduleFlush();
}

function queueChanges() {
  if (!state.scriptUrl || !state.pushedReady) return;
  pendingChanges().forEach(function (c) {
    state.outbox = (state.outbox || []).filter(function (o) {
      if (o.tab !== c.tab) return true;
      return c.id ? o.id !== c.id : o.key !== c.key;
    });
    state.outbox.push(c);
  });
  if (state.outbox.length > 400) state.outbox = state.outbox.slice(-400);
}

var flushing = false;

function flushOutbox() {
  if (flushing || !state.scriptUrl || !state.outbox || !state.outbox.length) return;
  var batch = state.outbox.slice(0, 25);
  flushing = true;
  fetch(state.scriptUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ changes: batch })
  })
    .then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    })
    .then(function (res) {
      if (!res || typeof res.ok !== 'boolean') throw new Error('bad answer');
      if (typeof res.v === 'number') { state.scriptV = res.v; writeStore(); }
      var rejected = res.rejected || [];
      if (res.ok !== true && !rejected.length) throw new Error('not accepted');
      /* an older script answers ok:true while applying nothing, so trust the count */
      if (!rejected.length && typeof res.applied === 'number' && res.applied < batch.length) {
        throw new Error('only ' + res.applied + ' of ' + batch.length + ' applied');
      }
      var accepted = [];
      batch.forEach(function (c, i) { if (rejected.indexOf(i) === -1) accepted.push(c); });
      state.outbox = state.outbox.slice(batch.length);
      if (rejected.length && window.console) {
        console.warn('milo: the Sheet refused ' + rejected.length + ' change(s)', res.errors || []);
      }
      accepted.forEach(function (c) {
        if (c.op === 'delete') {
          if (state.pushed[c.area]) delete state.pushed[c.area][c.id];
        } else if (c.op === 'setting') {
          state.pushed.settings = state.pushed.settings || {};
          state.pushed.settings[c.key] = String(c.value);
          if (c.key === 'weeklyBudget') state.pushed.weeklyBudget = Number(c.value);
        } else {
          state.pushed[c.area] = state.pushed[c.area] || {};
          state.pushed[c.area][c.id] = c.values;
        }
      });
      state.flushTries = 0;
      writeStore();
      flushing = false;
      updateSheetStatus();
      if (state.outbox.length) flushOutbox();
    })
    .catch(function () {
      flushing = false;
      /* a write that did not land keeps trying by itself: the script can be
         busy holding its lock, or the phone can be half online. */
      state.flushTries = Number(state.flushTries || 0) + 1;
      var wait = Math.min(60000, 2000 * Math.pow(2, Math.min(state.flushTries - 1, 5)));
      clearTimeout(flushRetryTimer);
      flushRetryTimer = setTimeout(flushOutbox, wait);
      writeStore();
      updateSheetStatus();
    });
}

window.addEventListener('offline', function () {
  render();
  if (dirtyForm()) {
    toast('Connection dropped. What you typed is still here, but it cannot be saved until you are back online.', 8000);
  } else {
    toast('Offline. Reading only until it reconnects.', 5000);
  }
});
window.addEventListener('online', function () {
  toast('Back online. Reading the Sheet again.', 3000);
  loadSheet();
});

var flushTimer = null;
var flushRetryTimer = null;

function scheduleFlush() {
  if (!state.scriptUrl) return;
  clearTimeout(flushTimer);
  flushTimer = setTimeout(flushOutbox, 900);
}

function updateSheetStatus() {
  var base = (sheetState && sheetState.ok)
    ? 'Sheet: ' + sheetState.tabs + ' tabs \u00b7 ' + sheetClock() +
      (sheetState.missing ? ' \u00b7 ' + sheetState.missing.split(',').length + ' missing' : '')
    : 'Sheet: not reachable \u00b7 this device only';
  var queued = (state && state.outbox) ? state.outbox.length : 0;
  if (queued) base += ' \u00b7 ' + queued + ' to send';
  else if (state && state.scriptUrl) base += ' \u00b7 all saved';
  else base += ' \u00b7 tap to refresh';
  sheetStatus(base);
}

/* ---------- boot ---------- */

function boot() {
  var saved = readStore();
  var hashView = (location.hash || '').replace('#', '');
  if (hashView && VIEWS.some(function (v) { return v.id === hashView; })) ui.view = hashView;
  state = normalize(saved || (SHEET_ID ? emptyData() : seedData()));
  applyTheme(state.theme || 'diamond');
  if (!saved) save();
  ui.cal = { y: new Date().getFullYear(), m: new Date().getMonth() };
  ui.day = todayISO();
  render();
  applyTheme(state.theme || 'diamond');
  loadSheet();

  fetch('data.json', { cache: 'no-store' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (fileData) {
      if (!fileData || !fileData.meta || saved || sheetState.ok || SHEET_ID) return;
      state = normalize(fileData);
      save();
      ui.cal = { y: new Date().getFullYear(), m: new Date().getMonth() };
      ui.day = todayISO();
      render();
    })
    .catch(function () { /* opened straight from a file: the built-in sample data is used */ });
}

window.addEventListener('DOMContentLoaded', boot);

window.addEventListener('hashchange', function () {
  var id = (location.hash || '').replace('#', '');
  if (!id || id === ui.view) return;
  if (!VIEWS.some(function (v) { return v.id === id; })) return;
  ui.view = id;
  render(true);
});

/* ================= overview ================= */

function openTasks() {
  return state.tasks.filter(function (t) { return !t.done; });
}
/* parked items are not on the table, and waiting items are not his to move */
function activeTasks() {
  return state.tasks.filter(function (t) { return !t.done && !t.someday; });
}
function waitingTasks() {
  return activeTasks().filter(function (t) { return t.waiting; });
}
function readyTasks() {
  return activeTasks().filter(function (t) { return !t.waiting; });
}
/* duties and habits that belong to today, so one screen holds the whole day */
function dueDuties(day) {
  var t = day || todayISO();
  return state.duties.filter(function (d) { return dutyNext(d) <= t; })
    .sort(function (a, b) { return dutyNext(a) < dutyNext(b) ? -1 : 1; });
}
function habitsToday(day) {
  return state.habits.slice();
}
function dayExtras(day, compact) {
  var t = day || todayISO();
  var duties = dueDuties(t).map(function (x) {
    var late = diffDays(t, dutyNext(x));
    return '<div class="task-line">' +
      '<button class="check" data-action="duty-done" data-id="' + esc(x.id) + '" aria-label="Mark done"></button>' +
      '<div style="min-width:0;flex:1"><span class="title">' + esc(x.name) + '</span>' +
        (late > 0 ? ' <span class="tiny warn">' + late + 'd late</span>' : '') + '</div>' +
      '<span class="tag">duty</span></div>';
  }).join('');
  var habits = habitsToday(t).map(function (h) {
    var on = habitDone(h, t);
    return '<div class="task-line ' + (on ? 'done' : '') + '">' +
      '<button class="check ' + (on ? 'on' : '') + '" data-action="toggle-habit" data-id="' + esc(h.id) + '" data-day="' + t + '" aria-label="Tick habit"></button>' +
      '<div style="min-width:0;flex:1"><span class="title">' + esc(h.name) + '</span></div>' +
      '<span class="tag">habit</span></div>';
  }).join('');
  if (!duties && !habits) return '';
  if (compact) return duties + habits;
  return '<div class="card card-pad" style="margin-top:14px">' +
    '<div class="spread" style="margin-bottom:8px"><h3 style="font-size:15px">Also today</h3>' +
      '<span class="tiny muted">duties and habits, not tasks</span></div>' +
    duties + habits + '</div>';
}
function spendIn(entries, from, to) {
  return entries.filter(function (x) {
    return x.kind !== 'income' && x.date >= from && x.date <= to;
  }).reduce(function (s, x) { return s + Number(x.amount || 0); }, 0);
}
function weekSpendNow() {
  var ws = weekStart(todayISO());
  return spendIn(state.finances.entries, ws, addDays(ws, 6));
}
function habitDone(habit, day) {
  return !!(habit.log && habit.log[day]);
}
function habitStreak(habit) {
  var n = 0;
  var d = todayISO();
  if (!habitDone(habit, d)) d = addDays(d, -1);
  while (habitDone(habit, d)) { n++; d = addDays(d, -1); }
  return n;
}
function dutyNext(duty) {
  return addDays(duty.last || todayISO(), Number(duty.every || 1));
}

function render_overview() {
  var t = todayISO();
  var events = eventsOn(t);
  var committed = committedToday();
  var open = activeTasks();
  var ready = readyTasks();
  var waiting = waitingTasks();
  var parked = state.tasks.filter(function (x) { return !x.done && x.someday; });
  var overdue = ready.filter(function (x) { return x.due && x.due < t; });
  var soon = ready.filter(function (x) { return x.due && x.due > t && diffDays(x.due, t) <= 7; });
  var planned = committed.reduce(function (sum, x) { return sum + Number(x.est || 0); }, 0);
  var free = freeMinutesToday();
  var over = planned > 0 && planned > free;
  var safe = safeToSpend();
  var spent = weekSpendNow();
  var budget = Number(state.finances.weeklyBudget || state.weeklyBudget || 0);
  var hour = new Date().getHours();
  var hi = hour < 5 ? 'Still up' : hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  var f = nextFinal();
  var reviewDue = new Date().getDay() === 0 || !state.lastReview || diffDays(t, state.lastReview) >= 7;

  var rows = committed.map(function (x, i) {
    var running = state.session && state.session.task === x.id;
    return '<div class="commit-row">' +
      '<span class="commit-num">' + (i + 1) + '</span>' +
      '<div style="min-width:0;flex:1">' +
        '<button class="linklike" data-action="open-task" data-id="' + esc(x.id) + '">' + esc(x.title) + '</button>' +
        '<div class="tiny ' + (x.next ? 'muted' : 'warn') + '">' + (x.next ? esc(x.next) : 'no first step yet') + '</div>' +
      '</div>' +
      '<span class="tag">' + (x.est ? fmtMin(x.est) : 'no est') + '</span>' +
      (running
        ? '<span class="tag basil">running</span>'
        : '<button class="pill small primary" data-action="start-session" data-id="' + esc(x.id) + '">Start</button>') +
      '<button class="icon-btn mini" data-action="uncommit" data-id="' + esc(x.id) + '" title="Not today">×</button>' +
      '</div>';
  }).join('') || '<div class="empty">Nothing committed. Pick up to three below.</div>';

  var picked = {};
  committed.forEach(function (x) { picked[x.id] = 1; });
  var rank = { high: 0, med: 1, low: 2 };
  var candidates = ready.filter(function (x) { return !picked[x.id]; })
    .sort(function (a, b) {
      var ad = a.due || '9999-12-31', bd = b.due || '9999-12-31';
      if (ad !== bd) return ad < bd ? -1 : 1;
      return (rank[a.priority] === undefined ? 1 : rank[a.priority]) - (rank[b.priority] === undefined ? 1 : rank[b.priority]);
    }).slice(0, 4);
  var slots = 3 - committed.length;
  var picker = slots <= 0 ? '' : (candidates.length
    ? '<div class="row" style="flex-wrap:wrap;gap:6px;margin-top:12px">' + candidates.map(function (x) {
        return '<button class="pill small" data-action="commit" data-id="' + esc(x.id) + '">+ ' + esc(x.title) +
          (x.due ? ' · ' + esc(fmtShort(x.due)) : '') + '</button>';
      }).join('') + '</div>'
    : '<p class="tiny muted" style="margin-top:12px">No open tasks left to pick.</p>');

  var fitPct = free ? Math.min(100, Math.round(planned / free * 100)) : (planned ? 100 : 0);
  var fit = committed.length
    ? '<div class="spread" style="margin-top:14px"><span class="small ' + (over ? 'warn' : 'muted') + '">' +
        (planned ? fmtMin(planned) + ' planned of ' + fmtMin(free) + ' free today' : 'No estimates yet') + '</span>' +
        '<span class="small ' + (over ? 'warn' : 'muted') + '">' + (over ? 'does not fit' : '') + '</span></div>' +
      '<div class="bar ' + (over ? '' : 'basil') + '" style="margin-top:6px"><span style="width:' + fitPct + '%"></span></div>' +
      (over ? '<p class="tiny warn" style="margin-top:6px">' + fmtMin(planned - free) + ' more than the day holds. Push one or drop it.</p>' : '')
    : '';

  var agenda = events.length ? events.map(function (e) {
    return '<div class="agenda-item">' +
      '<div class="agenda-time">' + esc(e.start || '--:--') + (e.end ? '\u2013' + esc(e.end) : '') + '</div>' +
      '<div><div class="title">' + esc(e.title) + '</div>' +
      (e.area ? '<span class="tag ' + esc(e.area) + '">' + esc(e.area) + '</span>' : '') + '</div>' +
      '</div>';
  }).join('') : '<div class="empty">Nothing in the calendar today.</div>';

  var waitingCard = waiting.length ? '<div class="card card-pad" style="margin-top:14px">' +
    '<div class="spread" style="margin-bottom:8px"><h3 style="font-size:15px">Waiting on</h3>' +
      '<span class="tiny muted">' + waiting.length + '</span></div>' +
    waiting.slice(0, 5).map(function (x) {
      var days = x.since ? diffDays(t, x.since) : null;
      return '<div class="task-line"><div style="min-width:0;flex:1">' +
        '<button class="linklike" data-action="open-task" data-id="' + esc(x.id) + '">' + esc(x.title) + '</button>' +
        '<div class="tiny muted">' + esc(x.waiting) + (days !== null ? ' \u00b7 ' + days + 'd' : '') + '</div></div>' +
        '<button class="pill small" data-action="clear-waiting" data-id="' + esc(x.id) + '">Got it</button></div>';
    }).join('') +
    '</div>' : '';

  var finalLine = f ? (function () {
    var days = diffDays(f.date, t);
    var topics = f.topics || [];
    var done = topics.filter(function (x) { return x.done; }).length;
    return '<div class="card card-pad" style="margin-top:14px">' +
      '<div class="spread"><div><div class="tiny muted">Next paper</div>' +
      '<div class="title" style="font-weight:600">' + esc(f.subject) + '</div>' +
      '<div class="tiny muted">' + (days === 0 ? 'today' : days === 1 ? 'tomorrow' : days + ' days') +
      (f.start ? ' · ' + esc(f.start) : '') + (f.room ? ' · ' + esc(f.room) : '') + '</div></div>' +
      '<button class="pill small" data-action="nav" data-view="finals">Finals</button></div>' +
      '<div class="spread" style="margin-top:10px"><span class="tiny muted">' + done + ' of ' + topics.length + ' topics</span>' +
      (f.mark ? '<span class="tiny muted">' + esc(f.mark) + '</span>' : '') + '</div>' +
      '<div class="bar basil" style="margin-top:6px"><span style="width:' + (topics.length ? Math.round(done / topics.length * 100) : 0) + '%"></span></div>' +
      '</div>';
  })() : '';

  var stats = '<div class="stats-row">' +
    '<div class="stat-line"><span class="stat-label">Safe to spend</span><span class="stat-value">' +
      (safe === null ? '\u2014' : safe + ' <small>' + esc(state.currency) + '</small>') + '</span></div>' +
    '<div class="stat-line"><span class="stat-label">Open</span><span class="stat-value">' + open.length + '</span></div>' +
    '<div class="stat-line"><span class="stat-label">Waiting</span><span class="stat-value">' + waiting.length + '</span></div>' +
    '<div class="stat-line"><span class="stat-label">Parked</span><span class="stat-value">' + parked.length + '</span></div>' +
    '</div>';

  return '' +
    '<div class="hero">' +
      '<div><h2>' + hi + ', ' + esc(state.name) + '.</h2>' +
      '<p class="sub">' + esc(fmtDay(t)) + ' \u00b7 ' + committed.length + ' of 3 committed \u00b7 ' + events.length +
      ' event' + (events.length === 1 ? '' : 's') + (overdue.length ? ' \u00b7 ' + overdue.length + ' overdue' : '') + '</p></div>' +
      '<div class="daynum">' + new Date().getDate() + '</div>' +
    '</div>' +
    '<section class="block">' +
      '<div class="block-head"><h3>Today</h3><span class="tiny muted">' + committed.length + ' of 3</span></div>' +
      rows + picker + fit +
    '</section>' +
    '<section class="block">' +
      '<div class="block-head"><h3>The day</h3>' +
        '<button class="pill small" data-action="nav" data-view="calendar">Calendar</button></div>' +
      '<div class="agenda">' + agenda + '</div>' +
    '</section>' +
    (dayExtras(t, true)
      ? '<section class="block"><div class="block-head"><h3>Also today</h3>' +
        '<span class="tiny muted">duties and habits, not tasks</span></div>' + dayExtras(t, true) + '</section>'
      : '') +
    '<details class="fold"' + (reviewDue ? ' open' : '') + '>' +
      '<summary>Everything else' + (reviewDue ? ' \u00b7 review due' : '') + '</summary>' +
      '<div class="fold-body">' +
        stats +
        waitingCard +
        finalLine +
        '<div class="row" style="gap:8px;margin-top:18px;flex-wrap:wrap">' +
          '<button class="pill small" data-action="nav" data-view="tasks">All tasks</button>' +
          '<button class="pill small" data-action="nav" data-view="finals">Finals</button>' +
          '<button class="pill small ' + (reviewDue ? 'primary' : '') + '" data-action="nav" data-view="review">Review</button>' +
        '</div>' +
      '</div>' +
    '</details>';
}

/* ================= calendar ================= */

function eventsOn(day) {
  return state.events.filter(function (e) { return e.date === day; })
    .sort(function (a, b) { return (a.start || '') < (b.start || '') ? -1 : 1; });
}

function render_calendar() {
  var cur = ui.cal || { y: new Date().getFullYear(), m: new Date().getMonth() };
  var first = new Date(cur.y, cur.m, 1);
  var startDow = (first.getDay() + 6) % 7;
  var daysIn = new Date(cur.y, cur.m + 1, 0).getDate();
  var cells = [];
  var i;
  for (i = 0; i < startDow; i++) cells.push(null);
  for (i = 1; i <= daysIn; i++) cells.push(new Date(cur.y, cur.m, i));
  while (cells.length % 7) cells.push(null);
  var t = todayISO();
  var dows = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  var monthName = first.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });

  var head = dows.map(function (d) { return '<div class="cal-dow">' + d + '</div>'; }).join('');
  var body = cells.map(function (c) {
    if (!c) return '<div class="cal-cell out"></div>';
    var ds = iso(c);
    var evs = eventsOn(ds);
    var chips = evs.slice(0, 2).map(function (e) {
      return '<span class="cal-chip ' + esc(e.area || '') + '">' + esc(e.start ? e.start + ' ' : '') + esc(e.title) + '</span>';
    }).join('');
    var more = evs.length > 2 ? '<span class="cal-more">+' + (evs.length - 2) + ' more</span>' : '';
    return '<button class="cal-cell ' + (ds === t ? 'today ' : '') + (ds === ui.day ? 'sel' : '') + '" data-action="pick-day" data-date="' + ds + '">' +
      '<span class="num">' + c.getDate() + '</span>' + chips + more + '</button>';
  }).join('');

  var day = ui.day || t;
  var dayEvs = eventsOn(day);
  var dayList = dayEvs.map(function (e) {
    return '<div class="agenda-item">' +
      '<div class="agenda-time">' + esc(e.start || '--:--') + (e.end ? '–' + esc(e.end) : '') + '</div>' +
      '<div><div class="title">' + esc(e.title) + '</div>' +
      (e.area ? '<span class="tag ' + esc(e.area) + '">' + esc(e.area) + '</span>' : '') + '</div>' +
      '<button class="icon-btn mini" data-action="del-event" data-id="' + esc(e.id) + '">×</button>' +
      '</div>';
  }).join('') || '<div class="empty">Nothing on this day yet.</div>';

  return '' +
    '<div class="cal-head">' +
      '<h3>' + esc(monthName) + '</h3>' +
      '<button class="pill small" data-action="cal-today">Today</button>' +
      '<button class="icon-btn" data-action="cal-prev">‹</button>' +
      '<button class="icon-btn" data-action="cal-next">›</button>' +
    '</div>' +
    '<div class="grid" style="grid-template-columns:minmax(0,1.6fr) minmax(260px,0.9fr);margin-top:12px;align-items:start">' +
      '<div class="cal-grid">' + head + body + '</div>' +
      '<div class="card card-pad day-panel">' +
        '<div class="day-head"><h4 style="font-size:15px">' + esc(fmtDay(day)) + '</h4>' +
        '<span class="tag">' + dayEvs.length + '</span></div>' +
        '<div class="agenda">' + dayList + '</div>' +
        '<form data-form="event" class="stack" style="margin-top:6px">' +
          '<input type="hidden" name="date" value="' + esc(day) + '">' +
          '<input class="field" id="evTitle" name="title" placeholder="Add something on this day" required>' +
          '<div class="form-row">' +
            '<input class="field compact" type="time" name="start" style="flex:0 0 96px">' +
            '<input class="field compact" type="time" name="end" style="flex:0 0 96px">' +
            '<select class="field compact" name="area" style="flex:1">' +
              '<option value="uni">uni</option><option value="work">work</option><option value="personal">personal</option>' +
            '</select>' +
            '<button class="pill primary small" type="submit">Add</button>' +
          '</div>' +
        '</form>' +
      '</div>' +
    '</div>';
}

ACTIONS['pick-day'] = function (el) { ui.day = el.dataset.date; render(); };
ACTIONS['cal-prev'] = function () {
  var c = ui.cal;
  c.m--; if (c.m < 0) { c.m = 11; c.y--; }
  render();
};
ACTIONS['cal-next'] = function () {
  var c = ui.cal;
  c.m++; if (c.m > 11) { c.m = 0; c.y++; }
  render();
};
ACTIONS['cal-today'] = function () {
  var d = new Date();
  ui.cal = { y: d.getFullYear(), m: d.getMonth() };
  ui.day = todayISO();
  render();
};
ACTIONS['del-event'] = function (el) {
  queueDelete('events', el.dataset.id);
  state.events = state.events.filter(function (e) { return e.id !== el.dataset.id; });
  save(); render(); toast('Event removed');
};

FORMS.event = function (f) {
  var d = new FormData(f);
  var title = String(d.get('title') || '').trim();
  if (!title) return;
  state.events.push({
    id: uid('e'), date: d.get('date') || todayISO(),
    start: d.get('start') || '', end: d.get('end') || '',
    title: title, area: d.get('area') || 'personal'
  });
  save(); render(); toast('Added to the calendar');
};

/* ================= tasks ================= */

function render_tasks() {
  var t = todayISO();
  var filter = ui.taskFilter;
  var list = state.tasks.slice();
  if (filter === 'open') list = list.filter(function (x) { return !x.done && !x.someday; });
  else if (filter === 'parked') list = list.filter(function (x) { return !x.done && x.someday; });
  else if (filter === 'done') list = list.filter(function (x) { return x.done; });
  else if (filter !== 'all') list = list.filter(function (x) { return x.area === filter; });

  function line(x) {
    var overdue = x.due && x.due < t && !x.done;
    var proj = state.projects.filter(function (p) { return p.id === x.project; })[0];
    var running = state.session && state.session.task === x.id;
    return '<div class="task-line two ' + (x.done ? 'done' : '') + '">' +
      '<button class="check ' + (x.done ? 'on' : '') + '" data-action="toggle-task" data-id="' + esc(x.id) + '"></button>' +
      '<div class="tl-main">' +
        '<button class="linklike" data-action="open-task" data-id="' + esc(x.id) + '">' + esc(x.title) + '</button>' +
        (proj ? ' <span class="tiny muted">· ' + esc(proj.name) + '</span>' : '') +
        (x.next ? '<div class="tiny muted">' + esc(x.next) + '</div>' : '') +
        (x.waiting ? '<div class="tiny muted">waiting on ' + esc(x.waiting) + (x.since ? ' since ' + esc(fmtShort(x.since)) : '') + '</div>' : '') +
      '</div>' +
      '<div class="tl-side">' +
        (x.someday ? '<span class="tag">parked</span>' : '') +
        (x.est ? '<span class="tag">' + fmtMin(x.est) + '</span>' : '') +
        (x.area ? '<span class="tag ' + esc(x.area) + '">' + esc(x.area) + '</span>' : '') +
        (x.priority && x.priority !== 'med' ? '<span class="tag ' + esc(x.priority) + '">' + esc(x.priority) + '</span>' : '') +
        (x.due ? '<span class="tag ' + (overdue ? 'high' : '') + '">' + esc(fmtShort(x.due)) + '</span>' : '') +
        (x.done ? '' : (running ? '<span class="tag basil">running</span>'
          : '<button class="pill small" data-action="start-session" data-id="' + esc(x.id) + '">Start</button>')) +
        '<button class="icon-btn mini" data-action="del-task" data-id="' + esc(x.id) + '">×</button>' +
      '</div>' +
      '</div>';
  }

  var total = state.tasks.length;
  var done = state.tasks.filter(function (x) { return x.done; }).length;
  var pct = total ? Math.round(done / total * 100) : 0;

  var chipIcons = { open: 'filterOpen', all: 'filterAll', done: 'filterDone', parked: 'filterParked', uni: 'uni', work: 'work', personal: 'personal' };
  var chips = [['open', 'Open'], ['all', 'All'], ['done', 'Done'], ['parked', 'Parked'], ['uni', 'Uni'], ['work', 'Work'], ['personal', 'Personal']]
    .map(function (c) {
      return '<button class="pill small chip ' + (filter === c[0] ? 'primary' : '') + '" data-action="filter-tasks" data-filter="' + c[0] + '">' +
        '<span class="chip-ic">' + icon(chipIcons[c[0]]) + '</span>' + c[1] + '</button>';
    }).join(' ');

  var body = list.length ? list.map(line).join('') : '<div class="empty">Nothing here. Add a task above or switch the filter.</div>';
  var extras = (filter === 'open' || filter === 'all') ? dayExtras(t, false) : '';
  var extraCount = dueDuties(t).length + habitsToday(t).length;

  return '' +
    '<div class="card card-pad">' +
      '<form data-form="task" class="form-row">' +
        '<input class="field grow" id="taskTitle" name="title" placeholder="What needs doing?" required>' +
        '<input class="field compact" type="date" name="due" style="flex:0 0 150px">' +
        '<select class="field compact" name="area" style="flex:0 0 118px">' +
          '<option value="personal">personal</option><option value="uni">uni</option><option value="work">work</option>' +
        '</select>' +
        '<select class="field compact" name="priority" style="flex:0 0 108px">' +
          '<option value="med">medium</option><option value="high">high</option><option value="low">low</option>' +
        '</select>' +
        '<button class="pill primary" type="submit">Add task</button>' +
      '</form>' +
      '<div class="row" style="margin-top:14px;flex-wrap:wrap;gap:6px">' + chips + '</div>' +
    '</div>' +
    '<div class="card card-pad" style="margin-top:14px">' +
      '<div class="spread" style="margin-bottom:6px"><span class="small muted">' + done + ' of ' + total + ' done</span><span class="small muted">' + pct + '%</span></div>' +
      '<div class="bar basil"><span style="width:' + pct + '%"></span></div>' +
      '<div style="margin-top:12px">' + body + '</div>' +
    '</div>' +
    (extras && extraCount ? extras : '');
}

ACTIONS['filter-tasks'] = function (el) { ui.taskFilter = el.dataset.filter; render(); };
ACTIONS['toggle-task'] = function (el) {
  state.tasks.forEach(function (x) { if (x.id === el.dataset.id) x.done = !x.done; });
  save(); render();
};
ACTIONS['del-task'] = function (el) {
  queueDelete('tasks', el.dataset.id);
  state.tasks = state.tasks.filter(function (x) { return x.id !== el.dataset.id; });
  save(); render(); toast('Task deleted');
};

FORMS.task = function (f) {
  var d = new FormData(f);
  var title = String(d.get('title') || '').trim();
  if (!title) return;
  state.tasks.unshift({
    id: uid('t'), title: title, area: d.get('area') || 'personal',
    due: d.get('due') || '', priority: d.get('priority') || 'med', done: false, project: ''
  });
  save(); render(); toast('Task added');
};

/* ================= projects ================= */

function projectProgress(p) {
  var steps = p.steps || [];
  var done = steps.filter(function (s) { return s.done; }).length;
  return { done: done, total: steps.length, pct: steps.length ? Math.round(done / steps.length * 100) : 0 };
}

function render_projects() {
  var cards = state.projects.map(function (p) {
    var pr = projectProgress(p);
    var steps = (p.steps || []).map(function (s, i) {
      return '<div class="step ' + (s.done ? 'done' : '') + '">' +
        '<button class="check ' + (s.done ? 'on' : '') + '" data-action="toggle-step" data-id="' + esc(p.id) + '" data-idx="' + i + '"></button>' +
        '<span class="t">' + esc(s.t) + '</span></div>';
    }).join('') || '<p class="tiny muted">No steps yet.</p>';
    var openTasksHere = state.tasks.filter(function (t) { return t.project === p.id && !t.done; }).length;
    return '<div class="card card-pad">' +
      '<div class="proj-head">' +
        '<div style="flex:1;min-width:0"><h4><span class="row-ic">' + icon('folder') + '</span>' + esc(p.name) + '</h4>' +
          '<div class="row" style="gap:6px;margin-top:6px;flex-wrap:wrap">' +
            (p.area ? '<span class="tag ' + esc(p.area) + '">' + esc(p.area) + '</span>' : '') +
            '<span class="tag">' + esc(p.status || 'active') + '</span>' +
            (p.due ? '<span class="tag">due ' + esc(fmtShort(p.due)) + '</span>' : '') +
            (openTasksHere ? '<span class="tag">' + openTasksHere + ' linked task' + (openTasksHere === 1 ? '' : 's') + '</span>' : '') +
          '</div>' +
        '</div>' +
        '<button class="icon-btn mini" data-action="del-project" data-id="' + esc(p.id) + '">×</button>' +
      '</div>' +
      '<div class="spread" style="margin-top:12px"><span class="tiny muted">' + pr.done + '/' + pr.total + ' steps</span><span class="tiny muted">' + pr.pct + '%</span></div>' +
      '<div class="bar basil" style="margin-top:6px"><span style="width:' + pr.pct + '%"></span></div>' +
      '<div class="steps">' + steps + '</div>' +
      '<form data-form="step" class="row" style="margin-top:10px">' +
        '<input type="hidden" name="project" value="' + esc(p.id) + '">' +
        '<input class="field compact" name="t" placeholder="Add a step">' +
        '<button class="pill small" type="submit">+</button>' +
      '</form>' +
    '</div>';
  }).join('');

  return '' +
    '<div class="card card-pad">' +
      '<form data-form="project" class="form-row">' +
        '<input class="field grow" id="projName" name="name" placeholder="New project" required>' +
        '<select class="field compact" name="area" style="flex:0 0 118px">' +
          '<option value="personal">personal</option><option value="uni">uni</option><option value="work">work</option>' +
        '</select>' +
        '<input class="field compact" type="date" name="due" style="flex:0 0 150px">' +
        '<button class="pill primary" type="submit">Add project</button>' +
      '</form>' +
    '</div>' +
    (cards ? '<div class="grid cols-2" style="margin-top:14px">' + cards + '</div>' : '<div class="empty" style="margin-top:14px">No projects yet.</div>');
}

ACTIONS['toggle-step'] = function (el) {
  var p = state.projects.filter(function (x) { return x.id === el.dataset.id; })[0];
  if (!p || !p.steps) return;
  var s = p.steps[Number(el.dataset.idx)];
  if (!s) return;
  s.done = !s.done;
  save(); render();
};
ACTIONS['del-project'] = function (el) {
  queueDelete('projects', el.dataset.id);
  state.projects = state.projects.filter(function (x) { return x.id !== el.dataset.id; });
  save(); render(); toast('Project deleted');
};

FORMS.project = function (f) {
  var d = new FormData(f);
  var name = String(d.get('name') || '').trim();
  if (!name) return;
  state.projects.unshift({ id: uid('p'), name: name, area: d.get('area') || 'personal', status: 'active', due: d.get('due') || '', steps: [] });
  save(); render(); toast('Project added');
};

FORMS.step = function (f) {
  var d = new FormData(f);
  var t = String(d.get('t') || '').trim();
  if (!t) return;
  var p = state.projects.filter(function (x) { return x.id === d.get('project'); })[0];
  if (!p) return;
  p.steps = p.steps || [];
  p.steps.push({ t: t, done: false });
  save(); render();
};

/* ================= habits ================= */

function habitWeek(h) {
  var t = todayISO();
  var ws = weekStart(t);
  var days = [];
  for (var i = 0; i < 7; i++) {
    var d = addDays(ws, i);
    if (d > t) break;
    days.push([d, habitDone(h, d)]);
  }
  var done = days.filter(function (x) { return x[1]; }).length;
  var misses = days.filter(function (x) { return x[0] < t && !x[1]; }).length;
  var allow = Math.max(0, Math.min(7, Number(h.allow || 0)));
  return { done: done, target: Number(h.target || 7), misses: misses, allow: allow, spare: allow - misses, kept: misses <= allow };
}
/* weeks in a row where the misses stayed inside the allowance. Today is neutral. */
function habitWeeksKept(h) {
  var t = todayISO();
  var ws = weekStart(t);
  var n = 0;
  for (var w = 0; w < 26; w++) {
    var start = addDays(ws, -7 * w);
    var seen = 0, misses = 0;
    for (var i = 0; i < 7; i++) {
      var d = addDays(start, i);
      if (d >= t) break;
      seen++;
      if (!habitDone(h, d)) misses++;
    }
    if (!seen) continue;
    if (misses <= Number(h.allow || 0)) n++;
    else break;
  }
  return n;
}

function render_habits() {
  var days = [];
  var i;
  for (i = 6; i >= 0; i--) days.push(addDays(todayISO(), -i));
  var head = '<tr><th style="text-align:left">Habit</th>' +
    days.map(function (d) { return '<th>' + esc(parseISO(d).toLocaleDateString(undefined, { weekday: 'short' })) + '</th>'; }).join('') +
    '<th>This week</th><th>Spare</th><th>Weeks kept</th><th title="Misses allowed per week">Misses ok</th><th></th></tr>';

  var rows = state.habits.map(function (h) {
    var cells = days.map(function (d) {
      var on = habitDone(h, d);
      return '<td><button class="cell-btn ' + (on ? 'on' : '') + '" data-action="toggle-habit" data-id="' + esc(h.id) + '" data-day="' + d + '" aria-label="' + esc(h.name + ' ' + d) + '">' + (on ? '✓' : '') + '</button></td>';
    }).join('');
    var wk = habitWeek(h);
    var tracked = Object.keys(h.log || {}).length > 0;
    var spare = wk.allow - wk.misses;
    var spareText = !tracked ? 'not tracked yet' : spare > 0 ? spare + ' left' : spare === 0 ? 'none left' : (0 - spare) + ' over';
    var streak = habitStreak(h);
    return '<tr>' +
      '<td class="name"><span class="row-ic">' + icon('loop') + '</span>' + esc(h.name) +
        (streak > 1 ? '<div class="tiny muted">' + streak + ' days in a row</div>' : '') + '</td>' + cells +
      '<td><span class="streak ' + (wk.done >= wk.target ? 'tag done' : '') + '">' + wk.done + '/' + wk.target + '</span></td>' +
      '<td><span class="tiny ' + (!tracked || wk.kept ? 'muted' : 'warn') + '">' + spareText + '</span></td>' +
      '<td><span class="streak">' + (tracked ? habitWeeksKept(h) + ' <small>w</small>' : '&mdash;') + '</span></td>' +
      '<td><input class="field" type="number" min="0" max="7" value="' + wk.allow + '" data-change="habit-allow" data-id="' + esc(h.id) + '" style="width:58px;padding:4px 6px"></td>' +
      '<td><button class="icon-btn mini" data-action="del-habit" data-id="' + esc(h.id) + '">×</button></td>' +
      '</tr>';
  }).join('') || '<tr><td colspan="13" class="muted small" style="padding:18px 0">No habits yet. Add one below.</td></tr>';

  return '' +
    '<div class="card card-pad">' +
      '<div class="spread" style="margin-bottom:10px"><h3 style="font-size:15px">This week first, the chain second</h3>' +
      '<span class="tiny muted">Tap a square to tick it</span></div>' +
      '<p class="tiny muted" style="margin-bottom:10px">The week runs Saturday to Friday. A day you miss is only a miss once it is over, and a week still counts if the misses stay inside the allowance.</p>' +
      '<div style="overflow-x:auto"><table class="habit-table">' + head + rows + '</table></div>' +
      '<form data-form="habit" class="form-row" style="margin-top:16px">' +
        '<input class="field grow" id="habitName" name="name" placeholder="New habit" required>' +
        '<input class="field compact" type="number" name="target" min="1" max="7" value="7" style="flex:0 0 90px" title="Days per week">' +
        '<input class="field compact" type="number" name="allow" min="0" max="7" value="1" style="flex:0 0 90px" title="Misses allowed per week">' +
        '<button class="pill primary" type="submit">Add habit</button>' +
      '</form>' +
    '</div>';
}

CHANGES['habit-allow'] = function (el) {
  var h = state.habits.filter(function (x) { return x.id === el.dataset.id; })[0];
  if (!h) return;
  h.allow = Math.max(0, Math.min(7, Number(el.value) || 0));
  save(); render();
};

ACTIONS['toggle-habit'] = function (el) {
  var h = state.habits.filter(function (x) { return x.id === el.dataset.id; })[0];
  if (!h) return;
  h.log = h.log || {};
  var d = el.dataset.day;
  if (h.log[d]) delete h.log[d]; else h.log[d] = true;
  save(); render();
};
ACTIONS['del-habit'] = function (el) {
  queueDelete('habits', el.dataset.id);
  state.habits = state.habits.filter(function (x) { return x.id !== el.dataset.id; });
  save(); render(); toast('Habit removed');
};

FORMS.habit = function (f) {
  var d = new FormData(f);
  var name = String(d.get('name') || '').trim();
  if (!name) return;
  state.habits.push({ id: uid('h'), name: name, target: Math.max(1, Math.min(7, Number(d.get('target')) || 7)),
    allow: Math.max(0, Math.min(7, Number(d.get('allow')) || 0)), log: {} });
  save(); render(); toast('Habit added');
};

/* ================= duties ================= */

function render_duties() {
  var t = todayISO();
  var rows = state.duties.map(function (x) {
    var next = dutyNext(x);
    var overdue = next <= t;
    var days = diffDays(next, t);
    var when = overdue ? (days === 0 ? 'due today' : Math.abs(days) + ' day' + (Math.abs(days) === 1 ? '' : 's') + ' overdue') : 'in ' + days + ' day' + (days === 1 ? '' : 's');
    return '<div class="duty ' + (overdue ? 'overdue' : '') + '">' +
      '<div style="flex:1;min-width:0"><div class="title"><span class="row-ic">' + icon('repeat') + '</span>' + esc(x.name) + '</div>' +
      '<div class="due">every ' + esc(x.every) + ' day' + (Number(x.every) === 1 ? '' : 's') + ' · ' + esc(when) + '</div></div>' +
      '<span class="tag ' + (overdue ? 'high' : '') + '">' + esc(fmtShort(next)) + '</span>' +
      '<button class="pill small ' + (overdue ? 'primary' : '') + '" data-action="duty-done" data-id="' + esc(x.id) + '">Done</button>' +
      '<button class="icon-btn mini" data-action="del-duty" data-id="' + esc(x.id) + '">×</button>' +
      '</div>';
  }).join('') || '<div class="empty">No duties yet. Add the things that come back around.</div>';

  return '' +
    '<div class="card">' + rows + '</div>' +
    '<div class="card card-pad" style="margin-top:14px">' +
      '<form data-form="duty" class="form-row">' +
        '<input class="field grow" id="dutyName" name="name" placeholder="New duty (laundry, bedsheets…)" required>' +
        '<input class="field compact" type="number" name="every" min="1" value="7" style="flex:0 0 110px" title="Every how many days">' +
        '<button class="pill primary" type="submit">Add duty</button>' +
      '</form>' +
      '<p class="tiny muted" style="margin-top:10px">Next due = last done + the number of days.</p>' +
    '</div>';
}

ACTIONS['duty-done'] = function (el) {
  state.duties.forEach(function (x) { if (x.id === el.dataset.id) x.last = todayISO(); });
  save(); render(); toast('Marked done');
};
ACTIONS['del-duty'] = function (el) {
  queueDelete('duties', el.dataset.id);
  state.duties = state.duties.filter(function (x) { return x.id !== el.dataset.id; });
  save(); render(); toast('Duty removed');
};

FORMS.duty = function (f) {
  var d = new FormData(f);
  var name = String(d.get('name') || '').trim();
  if (!name) return;
  state.duties.push({ id: uid('d'), name: name, every: Math.max(1, Number(d.get('every')) || 7), last: todayISO() });
  save(); render(); toast('Duty added');
};


/* ---- INTL / Media: the post log ----
   Numbers are typed in or come from the Sheet until a real feed is wired up.
   The layout already has the columns a feed would fill. */

var MEDIA_FIELDS = [
  ['views', 'views'], ['likes', 'likes'], ['comments', 'comments'],
  ['saves', 'saves'], ['watch', 'watch %']
];

function mediaPosts() {
  return (state.media || []).slice().sort(function (a, b) {
    var x = String(a.posted || ''), y = String(b.posted || '');
    if (x === y) return String(b.title || '').localeCompare(String(a.title || ''));
    return y.localeCompare(x);
  });
}

function mediaTotal(field) {
  return (state.media || []).reduce(function (n, p) { return n + Number(p[field] || 0); }, 0);
}

function mediaNum(n) {
  var v = Number(n || 0);
  if (v >= 1000000) return (Math.round(v / 100000) / 10) + 'm';
  if (v >= 1000) return (Math.round(v / 100) / 10) + 'k';
  return String(v);
}

function render_media() {
  var posts = mediaPosts();
  var views = mediaTotal('views');
  var best = posts.slice().sort(function (a, b) { return Number(b.views || 0) - Number(a.views || 0); })[0];
  var avg = posts.length ? Math.round(views / posts.length) : 0;

  var stats = '<div class="stats-row">' +
    '<div class="stat-line"><span class="stat-label">Views</span><span class="stat-value">' + mediaNum(views) + '</span></div>' +
    '<div class="stat-line"><span class="stat-label">Posts</span><span class="stat-value">' + posts.length + '</span></div>' +
    '<div class="stat-line"><span class="stat-label">Average</span><span class="stat-value">' + mediaNum(avg) + '<small>per post</small></span></div>' +
    '<div class="stat-line"><span class="stat-label">Best post</span><span class="stat-value">' + (best ? mediaNum(best.views) : '&mdash;') + '</span></div>' +
    '</div>';

  var rows = posts.map(function (p) {
    var cells = MEDIA_FIELDS.map(function (f) {
      return '<label class="media-cell">' +
        '<input class="field" type="number" min="0" step="1" value="' + Number(p[f[0]] || 0) + '"' +
        ' data-change="media-metric" data-id="' + esc(p.id) + '" data-field="' + f[0] + '" aria-label="' + f[1] + '">' +
        '<span class="tiny muted">' + f[1] + '</span></label>';
    }).join('');
    return '<div class="media-row">' +
      '<div class="media-main">' +
        '<div class="media-title">' + esc(p.title) +
          (p.link ? ' <a class="tiny" href="' + esc(p.link) + '" target="_blank" rel="noopener">open</a>' : '') + '</div>' +
        '<div class="tiny muted">' + (p.platform ? esc(p.platform) : 'no platform') +
          (p.posted ? ' \u00b7 ' + esc(fmtShort(p.posted)) : '') +
          (p.note ? ' \u00b7 ' + esc(p.note) : '') + '</div>' +
      '</div>' +
      '<div class="media-nums">' + cells + '</div>' +
      '<button class="icon-btn mini" data-action="del-media" data-id="' + esc(p.id) + '" aria-label="Remove post">\u00d7</button>' +
      '</div>';
  }).join('') || '<div class="empty">No posts yet. Add the first one below. Views, likes, saves and watch-through get a column each, so a feed can drop straight in when it is ready.</div>';

  var platforms = ['instagram', 'tiktok', 'youtube', 'shorts', 'other'];
  var options = platforms.map(function (p) { return '<option value="' + p + '">' + p + '</option>'; }).join('');

  return '' +
    '<div class="block" style="border-top:0;padding-top:0">' + stats + '</div>' +
    '<div class="block"><div class="block-head"><h3>Posts</h3>' +
      '<span class="tiny muted">' + posts.length + ' tracked</span></div>' +
      '<div class="media-list">' + rows + '</div></div>' +
    '<div class="block"><div class="block-head"><h3>Add a post</h3></div>' +
      '<form data-form="media" class="form-row">' +
        '<input class="field grow" name="title" placeholder="Post title" required>' +
        '<select class="field compact" name="platform" style="flex:0 0 130px">' + options + '</select>' +
        '<input class="field compact" type="date" name="posted" style="flex:0 0 150px">' +
        '<input class="field compact" type="number" min="0" name="views" placeholder="views" style="flex:0 0 100px">' +
        '<input class="field compact" type="number" min="0" name="likes" placeholder="likes" style="flex:0 0 100px">' +
        '<input class="field compact" type="number" min="0" name="saves" placeholder="saves" style="flex:0 0 100px">' +
        '<input class="field compact" name="link" placeholder="link" style="flex:0 0 190px">' +
        '<button class="pill primary" type="submit">Add post</button>' +
      '</form>' +
      '<p class="tiny muted" style="margin-top:10px">Saved to the Media tab of the Sheet. The numbers here are what you type; the live feed is a separate job.</p>' +
    '</div>';
}

ACTIONS['intl-tab'] = function (el) {
  ui.intlTab = el.dataset.tab === 'media' ? 'media' : 'board';
  render();
};

ACTIONS['del-media'] = function (el) {
  if (el.dataset.sure !== '1') { el.dataset.sure = '1'; el.textContent = 'Sure?'; return; }
  queueDelete('media', el.dataset.id);
  state.media = (state.media || []).filter(function (p) { return p.id !== el.dataset.id; });
  save(); render(); toast('Post removed');
};

CHANGES['media-metric'] = function (el) {
  var p = (state.media || []).filter(function (x) { return x.id === el.dataset.id; })[0];
  if (!p) return;
  p[el.dataset.field] = Math.max(0, Number(el.value || 0));
  save(); render();
};

FORMS.media = function (f) {
  var d = new FormData(f);
  var title = String(d.get('title') || '').trim();
  if (!title) { toast('Give the post a title'); return; }
  state.media = state.media || [];
  state.media.push({
    id: uid('md'),
    title: title,
    platform: String(d.get('platform') || 'other').trim().toLowerCase(),
    posted: String(d.get('posted') || todayISO()),
    views: Number(d.get('views') || 0),
    likes: Number(d.get('likes') || 0),
    comments: 0,
    saves: Number(d.get('saves') || 0),
    watch: 0,
    link: String(d.get('link') || '').trim(),
    note: ''
  });
  save(); render(); toast('Post added');
};

/* ================= plans ================= */

function render_plans() {
  var horizons = [['week', 'This week'], ['month', 'This month'], ['year', 'This year']];
  var tabs = '<div class="tabs">' + horizons.map(function (h) {
    return '<button data-action="plan-horizon" data-h="' + h[0] + '" class="' + (ui.planHorizon === h[0] ? 'active' : '') + '">' +
      '<span class="chip-ic">' + icon('flag') + '</span>' + h[1] + '</button>';
  }).join('') + '</div>';

  var goals = state.plans.filter(function (g) { return (g.horizon || 'week') === ui.planHorizon; });
  var cards = goals.map(function (g) {
    var items = (g.items || []).map(function (it, i) {
      return '<div class="step ' + (it.done ? 'done' : '') + '">' +
        '<button class="check ' + (it.done ? 'on' : '') + '" data-action="toggle-plan-item" data-id="' + esc(g.id) + '" data-idx="' + i + '"></button>' +
        '<span class="t">' + esc(it.t) + '</span></div>';
    }).join('') || '<p class="tiny muted">No milestones yet.</p>';
    var pr = (g.items || []).length ? Math.round((g.items || []).filter(function (i) { return i.done; }).length / g.items.length * 100) : 0;
    return '<div class="card goal">' +
      '<div class="spread"><h4>' + esc(g.title) + '</h4>' +
      '<button class="icon-btn mini" data-action="del-plan" data-id="' + esc(g.id) + '">×</button></div>' +
      '<div class="bar basil" style="margin-top:10px"><span style="width:' + pr + '%"></span></div>' +
      '<div class="items">' + items + '</div>' +
      '<form data-form="goal-item" class="row" style="margin-top:10px">' +
        '<input type="hidden" name="goal" value="' + esc(g.id) + '">' +
        '<input class="field compact" name="t" placeholder="Add a milestone">' +
        '<button class="pill small" type="submit">+</button>' +
      '</form>' +
    '</div>';
  }).join('');

  return '' +
    '<div class="spread" style="flex-wrap:wrap;gap:10px">' + tabs +
      '<span class="tiny muted">Goals live in a horizon so they stay honest.</span></div>' +
    '<div class="card card-pad" style="margin-top:14px">' +
      '<form data-form="goal" class="form-row">' +
        '<input class="field grow" id="goalTitle" name="title" placeholder="New goal for ' + esc(ui.planHorizon) + '" required>' +
        '<button class="pill primary" type="submit">Add goal</button>' +
      '</form>' +
    '</div>' +
    (cards ? '<div class="grid cols-2" style="margin-top:14px">' + cards + '</div>' : '<div class="empty" style="margin-top:14px">Nothing planned in this horizon yet.</div>');
}

ACTIONS['plan-horizon'] = function (el) { ui.planHorizon = el.dataset.h; render(); };
ACTIONS['toggle-plan-item'] = function (el) {
  var g = state.plans.filter(function (x) { return x.id === el.dataset.id; })[0];
  if (!g || !g.items) return;
  var it = g.items[Number(el.dataset.idx)];
  if (!it) return;
  it.done = !it.done;
  save(); render();
};
ACTIONS['del-plan'] = function (el) {
  queueDelete('plans', el.dataset.id);
  state.plans = state.plans.filter(function (x) { return x.id !== el.dataset.id; });
  save(); render(); toast('Goal removed');
};

FORMS.goal = function (f) {
  var d = new FormData(f);
  var title = String(d.get('title') || '').trim();
  if (!title) return;
  state.plans.unshift({ id: uid('g'), title: title, horizon: ui.planHorizon, items: [] });
  save(); render(); toast('Goal added');
};

FORMS['goal-item'] = function (f) {
  var d = new FormData(f);
  var t = String(d.get('t') || '').trim();
  if (!t) return;
  var g = state.plans.filter(function (x) { return x.id === d.get('goal'); })[0];
  if (!g) return;
  g.items = g.items || [];
  g.items.push({ t: t, done: false });
  save(); render();
};

/* ================= INTL ================= */

var STAGES = [['todo', 'To do'], ['doing', 'Doing'], ['done', 'Done']];

function intlCalc() {
  var c = state.intlCalc || { price: 1600, cost: 700, qty: 10 };
  return { price: Number(c.price) || 0, cost: Number(c.cost) || 0, qty: Number(c.qty) || 0 };
}

function calcNumbers() {
  var c = intlCalc();
  var margin = c.price - c.cost;
  var pct = c.price ? Math.round(margin / c.price * 100) : 0;
  var total = margin * c.qty;
  return { margin: margin, pct: pct, total: total };
}

function calcHTML() {
  var c = intlCalc();
  var n = calcNumbers();
  return '<div class="calc">' +
      '<div><label class="tiny muted">Price per piece</label>' +
        '<input class="field compact" type="number" min="0" step="10" name="price" value="' + c.price + '" data-change="calc"></div>' +
      '<div><label class="tiny muted">Cost per piece</label>' +
        '<input class="field compact" type="number" min="0" step="10" name="cost" value="' + c.cost + '" data-change="calc"></div>' +
      '<div><label class="tiny muted">Pieces</label>' +
        '<input class="field compact" type="number" min="0" step="1" name="qty" value="' + c.qty + '" data-change="calc"></div>' +
    '</div>' +
    '<div class="grid cols-3" style="margin-top:14px">' +
      '<div class="calc-out"><span class="tiny muted">Margin per piece</span><b id="calcMargin">' + money(n.margin) + '</b></div>' +
      '<div class="calc-out"><span class="tiny muted">Margin %</span><b id="calcPct">' + n.pct + '%</b></div>' +
      '<div class="calc-out"><span class="tiny muted">Profit for the batch</span><b id="calcTotal">' + money(n.total) + '</b></div>' +
    '</div>';
}

function render_intl() {
  if (!ui.intlTab) ui.intlTab = 'board';
  var subTabs = '<div class="tabs" style="margin-bottom:14px">' +
    '<button data-action="intl-tab" data-tab="board" class="' + (ui.intlTab !== 'media' ? 'active' : '') + '">' +
      '<span class="chip-ic">' + icon('intl') + '</span>Board</button>' +
    '<button data-action="intl-tab" data-tab="media" class="' + (ui.intlTab === 'media' ? 'active' : '') + '">' +
      '<span class="chip-ic">' + icon('media') + '</span>Media</button>' +
    '</div>';
  if (ui.intlTab === 'media') return subTabs + render_media();
  var cols = STAGES.map(function (s) {
    var items = state.intl.filter(function (x) { return (x.stage || 'todo') === s[0]; });
    var cards = items.map(function (x) {
      var idx = STAGES.map(function (z) { return z[0]; }).indexOf(x.stage || 'todo');
      return '<div class="mini-card">' +
        '<div>' + esc(x.title) + '</div>' +
        (x.note ? '<div class="tiny muted">' + esc(x.note) + '</div>' : '') +
        '<div class="meta"><span class="tag">' + esc(x.owner || 'me') + '</span>' +
        '<span class="arrows">' +
          '<button data-action="intl-move" data-id="' + esc(x.id) + '" data-dir="-1" ' + (idx === 0 ? 'disabled' : '') + '>←</button>' +
          '<button data-action="intl-move" data-id="' + esc(x.id) + '" data-dir="1" ' + (idx === STAGES.length - 1 ? 'disabled' : '') + '>→</button>' +
          '<button data-action="intl-del" data-id="' + esc(x.id) + '">×</button>' +
        '</span></div>' +
      '</div>';
    }).join('') || '<p class="tiny muted" style="padding:6px 4px">Empty</p>';
    return '<div class="col"><h5>' + s[1] + '<span>' + items.length + '</span></h5>' + cards + '</div>';
  }).join('');

  return subTabs +
    '<div class="board">' + cols + '</div>' +
    '<div class="card card-pad" style="margin-top:14px">' +
      '<form data-form="intl" class="form-row">' +
        '<input class="field grow" id="intlTitle" name="title" placeholder="Add a card to the launch board" required>' +
        '<input class="field compact" name="note" placeholder="Note (optional)" style="flex:0 0 220px">' +
        '<select class="field compact" name="stage" style="flex:0 0 110px">' +
          '<option value="todo">to do</option><option value="doing">doing</option><option value="done">done</option>' +
        '</select>' +
        '<button class="pill primary" type="submit">Add</button>' +
      '</form>' +
    '</div>' +
    '<div class="card card-pad" style="margin-top:14px">' +
      '<h3 style="font-size:15px">Unit economics</h3>' +
      '<p class="tiny muted" style="margin:4px 0 14px">Quick what-if for a drop. Nothing here is committed.</p>' +
      '<div id="calcBox">' + calcHTML() + '</div>' +
    '</div>';
}

ACTIONS['intl-move'] = function (el) {
  var stages = STAGES.map(function (s) { return s[0]; });
  state.intl.forEach(function (x) {
    if (x.id !== el.dataset.id) return;
    var i = stages.indexOf(x.stage || 'todo') + Number(el.dataset.dir);
    if (i >= 0 && i < stages.length) x.stage = stages[i];
  });
  save(); render();
};
ACTIONS['intl-del'] = function (el) {
  state.intl = state.intl.filter(function (x) { return x.id !== el.dataset.id; });
  save(); render(); toast('Card removed');
};

FORMS.intl = function (f) {
  var d = new FormData(f);
  var title = String(d.get('title') || '').trim();
  if (!title) return;
  state.intl.push({ id: uid('i'), title: title, note: String(d.get('note') || '').trim(), stage: d.get('stage') || 'todo', owner: 'me' });
  save(); render(); toast('Card added');
};

CHANGES.calc = function (el) {
  state.intlCalc = state.intlCalc || { price: 1600, cost: 700, qty: 10 };
  var f = el.closest('#calcBox');
  ['price', 'cost', 'qty'].forEach(function (k) {
    var input = f.querySelector('[name="' + k + '"]');
    state.intlCalc[k] = input ? Number(input.value) || 0 : state.intlCalc[k];
  });
  var n = calcNumbers();
  var m = document.getElementById('calcMargin');
  var p = document.getElementById('calcPct');
  var t = document.getElementById('calcTotal');
  if (m) m.textContent = money(n.margin);
  if (p) p.textContent = n.pct + '%';
  if (t) t.textContent = money(n.total);
  save();
};

/* ================= inbox ================= */

function inboxStatus(m) {
  var s = String(m.status || '').toLowerCase();
  if (s === 'done') return 'answered';
  if (s === 'open' || s === 'acting') return 'on it';
  if (s === 'parked') return 'parked';
  return 'waiting';
}

function render_inbox() {
  var list = (state.inbox || []).slice().reverse();
  var rows = list.map(function (m) {
    var tag = inboxStatus(m);
    var tagClass = tag === 'answered' ? 'done' : (tag === 'waiting' ? '' : 'med');
    var reply = String(m.reply || '').trim();
    return '<div class="duty" style="flex-direction:column;align-items:stretch;gap:8px">' +
      '<div class="spread"><span class="tiny muted">' + esc(m.when || '') + '</span>' +
        '<span class="tag ' + tagClass + '">' + esc(tag) + '</span></div>' +
      '<div class="title" style="white-space:pre-wrap">' + esc(m.message) + '</div>' +
      (reply ? '<div class="small" style="border-left:2px solid var(--basil);padding-left:10px;color:var(--birch);white-space:pre-wrap">' + esc(reply) + '</div>' : '') +
      '</div>';
  }).join('') || '<div class="empty" style="margin:12px">Nothing yet. Type a line above and it lands in the Sheet; the answer shows up here.</div>';

  return '' +
    '<div class="card card-pad">' +
      '<form data-form="inbox" class="form-row">' +
        '<input class="field grow" id="inboxText" name="message" placeholder="Remind me to call the dentist, or move a study block" required>' +
        '<button class="pill primary" type="submit">Send</button>' +
      '</form>' +
      '<p class="tiny muted" style="margin-top:10px">It goes into the Inbox tab of your Sheet. The reply shows up here the next time the app loads.</p>' +
    '</div>' +
    '<div class="card" style="margin-top:14px">' + rows + '</div>';
}

FORMS.inbox = function (f) {
  var d = new FormData(f);
  var text = String(d.get('message') || '').trim();
  if (!text) return;
  var now = new Date();
  state.inbox.push({
    id: uid('msg'),
    when: todayISO() + ' ' + pad2(now.getHours()) + ':' + pad2(now.getMinutes()),
    message: text,
    status: '',
    reply: '',
    src: 'local'
  });
  save();
  render();
  toast('Sent to the Sheet');
};

/* ================= finances ================= */

function render_finances() {
  var fin = state.finances;
  var budget = Number(fin.weeklyBudget || state.weeklyBudget || 0);
  var ws = weekStart(todayISO());
  var spent = spendIn(fin.entries, ws, addDays(ws, 6));
  var pct = budget ? Math.min(100, Math.round(spent / budget * 100)) : 0;

  var weeks = [];
  var i;
  for (i = 7; i >= 0; i--) {
    var s = addDays(ws, -7 * i);
    weeks.push({ start: s, total: spendIn(fin.entries, s, addDays(s, 6)) });
  }
  var peak = weeks.reduce(function (m, w) { return Math.max(m, w.total); }, 0) || 1;
  var chart = weeks.map(function (w) {
    var h = Math.round(w.total / peak * 100);
    return '<div class="col-bar ' + (budget && w.total > budget ? 'over' : '') + '">' +
      '<i style="height:' + h + '%"></i><span>' + parseISO(w.start).getDate() + '</span></div>';
  }).join('');

  var cats = {};
  fin.entries.forEach(function (x) {
    if (x.kind === 'income') return;
    if (x.date < addDays(ws, -56)) return;
    cats[x.category || 'other'] = (cats[x.category || 'other'] || 0) + Number(x.amount || 0);
  });
  var catTotal = Object.keys(cats).reduce(function (s, k) { return s + cats[k]; }, 0) || 1;
  var catRows = Object.keys(cats).sort(function (a, b) { return cats[b] - cats[a]; }).map(function (k) {
    var pc = Math.round(cats[k] / catTotal * 100);
    return '<div style="margin-top:10px"><div class="spread small"><span>' + esc(k) + '</span><span class="muted">' + money(cats[k]) + ' · ' + pc + '%</span></div>' +
      '<div class="bar" style="margin-top:5px"><span style="width:' + pc + '%"></span></div></div>';
  }).join('') || '<p class="tiny muted" style="margin-top:10px">No spending in the last 8 weeks.</p>';

  var recent = fin.entries.slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; }).slice(0, 12).map(function (x) {
    var income = x.kind === 'income';
    return '<div class="spend-row">' +
      '<span class="tiny muted" style="flex:0 0 52px">' + esc(fmtShort(x.date)) + '</span>' +
      '<span class="label">' + esc(x.label) + (x.category ? ' <span class="tag">' + esc(x.category) + '</span>' : '') + '</span>' +
      '<span class="amt" style="color:' + (income ? 'var(--basil)' : 'var(--birch)') + '">' + (income ? '+' : '−') + esc(money(x.amount).replace(' ' + state.currency, '')) + '</span>' +
      '<button class="icon-btn mini" data-action="del-expense" data-id="' + esc(x.id) + '">×</button>' +
      '</div>';
  }).join('') || '<div class="empty">Nothing recorded yet.</div>';

  return '' +
    '<div class="grid cols-3">' +
      '<div class="card stat"><div class="label">This week</div><div class="value">' + Math.round(spent) + ' <small>' + esc(state.currency) + '</small></div>' +
        '<div class="bar ' + (pct > 90 ? '' : 'basil') + '" style="margin-top:12px"><span style="width:' + pct + '%"></span></div></div>' +
      '<div class="card stat"><div class="label">Weekly budget</div><div class="value">' + Math.round(budget) + ' <small>' + esc(state.currency) + '</small></div>' +
        '<p class="tiny muted" style="margin-top:12px">' + (budget ? (budget - spent >= 0 ? Math.round(budget - spent) + ' left' : Math.round(spent - budget) + ' over') : 'Not set') + '</p></div>' +
      '<div class="card stat"><div class="label">Last 8 weeks</div><div class="value">' + Math.round(weeks.reduce(function (s, w) { return s + w.total; }, 0)) + ' <small>' + esc(state.currency) + '</small></div>' +
        '<p class="tiny muted" style="margin-top:12px">Average ' + Math.round(weeks.reduce(function (s, w) { return s + w.total; }, 0) / 8) + ' a week</p></div>' +
    '</div>' +
    '<div class="grid cols-2" style="margin-top:14px;align-items:start">' +
      '<div class="card card-pad"><h3 style="font-size:15px;margin-bottom:4px">Weekly spend</h3>' +
        '<div class="chart">' + chart + '</div>' +
        '<form data-form="budget" class="row" style="margin-top:14px">' +
          '<input class="field compact" type="number" min="0" step="50" name="budget" value="' + Math.round(budget) + '" style="flex:1">' +
          '<button class="pill small" type="submit">Set weekly budget</button>' +
        '</form></div>' +
      '<div class="card card-pad"><h3 style="font-size:15px">Where it goes</h3>' + catRows + '</div>' +
    '</div>' +
    '<div class="card card-pad" style="margin-top:14px">' +
      '<form data-form="expense" class="form-row">' +
        '<input class="field grow" id="expLabel" name="label" placeholder="What did you spend on?" required>' +
        '<input class="field compact" type="number" min="0" step="5" name="amount" placeholder="Amount" style="flex:0 0 110px" required>' +
        '<input class="field compact" type="date" name="date" value="' + todayISO() + '" style="flex:0 0 150px">' +
        '<input class="field compact" name="category" placeholder="category" list="catList" style="flex:0 0 130px">' +
        '<datalist id="catList"><option value="food"><option value="transport"><option value="uni"><option value="shop"><option value="fun"><option value="bills"></datalist>' +
        '<select class="field compact" name="kind" style="flex:0 0 100px"><option value="spend">spend</option><option value="income">income</option></select>' +
        '<button class="pill primary" type="submit">Add</button>' +
      '</form>' +
      '<div style="margin-top:12px">' + recent + '</div>' +
    '</div>';
}

ACTIONS['del-expense'] = function (el) {
  queueDelete('finances', el.dataset.id);
  state.finances.entries = state.finances.entries.filter(function (x) { return x.id !== el.dataset.id; });
  save(); render(); toast('Entry removed');
};

FORMS.expense = function (f) {
  var d = new FormData(f);
  var label = String(d.get('label') || '').trim();
  var amount = Number(d.get('amount'));
  if (!label || !amount) return;
  state.finances.entries.push({
    id: uid('f'), label: label, amount: amount,
    date: d.get('date') || todayISO(),
    category: String(d.get('category') || 'other').trim() || 'other',
    kind: d.get('kind') || 'spend'
  });
  save(); render(); toast('Logged');
};

FORMS.budget = function (f) {
  var d = new FormData(f);
  var v = Number(d.get('budget')) || 0;
  state.finances.weeklyBudget = v;
  state.weeklyBudget = v;
  save(); render(); toast('Budget set to ' + v + ' ' + state.currency);
};



/* ---------- settings ----------
   Name, currency, weekly budget, script link and theme, edited here instead of
   in the Sheet. They land in the Settings tab (key / value rows) through the
   same queue as everything else. */

var CURRENCIES = ['EGP', 'USD', 'EUR', 'GBP', 'AED', 'SAR'];

function render_settings() {
  var cur = String(state.currency || 'EGP');
  var list = CURRENCIES.indexOf(cur) === -1 ? CURRENCIES.concat([cur]) : CURRENCIES;
  var options = list.map(function (c) {
    return '<option value="' + esc(c) + '"' + (c === cur ? ' selected' : '') + '>' + esc(c) + '</option>';
  }).join('');

  var tiles = THEMES.map(function (t) {
    var on = (state.theme || 'diamond') === t[0];
    var strip = 'linear-gradient(135deg,' + t[3] + ' 0 34%,' + t[4] + ' 34% 67%,' + t[5] + ' 67%)';
    return '<button type="button" class="theme-tile' + (on ? ' on' : '') + '" data-action="theme" data-theme="' + t[0] +
      '" aria-pressed="' + (on ? 'true' : 'false') + '" title="' + esc(t[1]) + '">' +
      '<span class="theme-strip" style="background-image:' + strip + '"></span>' +
      '<span class="theme-name">' + esc(t[1]) + '</span></button>';
  }).join('');

  var queued = (state.outbox || []).length;
  var where = sheetState.ok
    ? sheetState.tabs + ' tabs read at ' + sheetClock() + (sheetState.missing ? ', ' + sheetState.missing.split(',').length + ' missing' : '')
    : 'not reachable from here';
  var sync = state.scriptUrl
    ? (queued ? queued + ' change' + (queued === 1 ? '' : 's') + ' waiting to send' : 'everything saved')
    : 'no script link yet, so changes stay on this device';

  return '' +
    '<div class="grid cols-2" style="align-items:start">' +
      '<div class="card card-pad">' +
        '<h3 style="font-size:15px;margin-bottom:2px">Your details</h3>' +
        '<p class="tiny muted" style="margin-bottom:14px">Saved to the Settings tab of the Sheet.</p>' +
        '<form data-form="settings">' +
          '<label class="tiny muted" for="setName">Name</label>' +
          '<input class="field" id="setName" name="name" value="' + esc(state.name || '') + '" placeholder="Your name">' +
          '<label class="tiny muted" for="setCur" style="display:block;margin-top:12px">Currency</label>' +
          '<select class="field" id="setCur" name="currency">' + options + '</select>' +
          '<label class="tiny muted" for="setBudget" style="display:block;margin-top:12px">Weekly budget</label>' +
          '<input class="field" id="setBudget" name="weeklyBudget" type="number" min="0" step="50" value="' + Math.round(Number(state.weeklyBudget || 0)) + '">' +
          '<p class="tiny muted" style="margin-top:6px">The week runs Saturday to Friday.</p>' +
          '<label class="tiny muted" for="setReward" style="display:block;margin-top:12px">Reward after a session</label>' +
          '<input class="field" id="setReward" name="reward" value="' + esc(state.reward || '') + '" placeholder="coffee, a walk, two songs">' +
          '<label class="tiny muted" for="setUrl" style="display:block;margin-top:12px">Apps Script link</label>' +
          '<input class="field" id="setUrl" name="scriptUrl" value="' + esc(state.scriptUrl || '') + '" placeholder="https://script.google.com/macros/s/.../exec">' +
          '<p class="tiny muted" style="margin-top:6px">This is what lets the page write back to the Sheet. Leave it empty to keep everything on this device.</p>' +
          '<button class="pill primary" type="submit" style="margin-top:14px">Save settings</button>' +
        '</form>' +
      '</div>' +
      '<div class="card card-pad">' +
        '<h3 style="font-size:15px;margin-bottom:10px">Sheet</h3>' +
        '<p class="tiny muted">Reading: ' + esc(where) + '</p>' +
        '<p class="tiny muted" style="margin-top:4px">Writing: ' + esc(sync) + '</p>' +
        '<p class="tiny muted" style="margin-top:4px">Sheet script: ' + esc(scriptVersionLine()) + '</p>' +
        '<div class="row" style="margin-top:12px">' +
          '<button class="pill small" data-action="flush-now">Send now</button>' +
          '<button class="pill small" data-action="sheet-refresh">Re-read the Sheet</button>' +
          '<a class="pill small" href="https://docs.google.com/spreadsheets/d/' + SHEET_ID + '/edit" target="_blank" rel="noopener">Open the Sheet</a>' +
        '</div>' +
        '<p class="tiny muted" style="margin-top:14px">The Sheet is the store. This page is a window on it, and anything you change here is queued and sent when the script answers.</p>' +
      '</div>' +
    '</div>' +
    '<div class="block theme-block">' +
      '<div class="block-head"><h3>Theme</h3>' +
        '<span class="tiny muted">' + esc(THEMES.length) + ' themes. Tap one to switch.</span></div>' +
      '<div class="theme-grid">' + tiles + '</div>' +
    '</div>';
}

FORMS.settings = function (f) {
  var d = new FormData(f);
  var name = String(d.get('name') || '').trim();
  var currency = String(d.get('currency') || '').trim().toUpperCase();
  var budget = Number(d.get('weeklyBudget'));
  var url = String(d.get('scriptUrl') || '').trim();
  if (url && !/^https:\/\/script\.google\.com\//.test(url)) {
    toast('That does not look like an Apps Script link');
    return;
  }
  var changed = [];
  if (name && name !== state.name) { state.name = name; changed.push('name'); }
  if (currency && currency !== state.currency) { state.currency = currency; changed.push('currency'); }
  if (!isNaN(budget) && budget !== Number(state.weeklyBudget || 0)) {
    state.weeklyBudget = budget;
    state.finances.weeklyBudget = budget;
    changed.push('budget');
  }
  var reward = String(d.get('reward') || '').trim();
  if (reward !== state.reward) { state.reward = reward; changed.push('reward'); }
  if (url !== state.scriptUrl) { state.scriptUrl = url; changed.push('script link'); }
  save();
  render();
  toast(changed.length ? 'Saved: ' + changed.join(', ') : 'Nothing changed');
};

ACTIONS['flush-now'] = function () {
  if (!state.scriptUrl) { toast('Add the Apps Script link first'); return; }
  if (!state.outbox || !state.outbox.length) { toast('Nothing waiting to send'); return; }
  flushOutbox();
  toast('Sending\u2026');
};


/* ================= today, commitment, sessions, finals, review ================= */

var CHECK_MIN = 10;

function taskById(id) {
  return state.tasks.filter(function (x) { return x.id === id; })[0] || null;
}
function committedToday() {
  var t = todayISO();
  return state.tasks.filter(function (x) { return !x.done && x.commit === t; })
    .sort(function (a, b) { return (a.focus || 9) - (b.focus || 9); });
}
function commitTask(x) {
  var t = todayISO();
  var used = committedToday().map(function (c) { return c.focus || 0; });
  var slot = 1;
  while (used.indexOf(slot) > -1) slot++;
  x.commit = t; x.focus = slot; x.touched = t;
}
function minutesOf(hhmm) {
  var m = /^(\d{1,2}):(\d{2})$/.exec(String(hhmm || ''));
  return m ? Number(m[1]) * 60 + Number(m[2]) : null;
}
function freeMinutesToday() {
  var t = todayISO();
  var now = new Date();
  var start = Math.max(8 * 60, now.getHours() * 60 + now.getMinutes());
  var end = 23 * 60;
  if (start >= end) return 0;
  var busy = [];
  state.events.filter(function (e) { return e.date === t; }).forEach(function (e) {
    var s = minutesOf(e.start);
    if (s === null) return;
    var f = minutesOf(e.end);
    if (f === null) f = s + 60;
    s = Math.max(s, start); f = Math.min(f, end);
    if (f > s) busy.push([s, f]);
  });
  busy.sort(function (a, b) { return a[0] - b[0]; });
  var union = 0, curS = null, curE = null;
  busy.forEach(function (b) {
    if (curS === null) { curS = b[0]; curE = b[1]; return; }
    if (b[0] <= curE) curE = Math.max(curE, b[1]);
    else { union += curE - curS; curS = b[0]; curE = b[1]; }
  });
  if (curS !== null) union += curE - curS;
  return Math.max(0, (end - start) - union);
}
function fmtMin(m) {
  m = Math.round(Number(m) || 0);
  if (m < 60) return m + 'm';
  var h = Math.floor(m / 60), r = m % 60;
  return h + 'h' + (r ? ' ' + r + 'm' : '');
}
function daysLeftInWeek() {
  return Math.max(1, 7 - diffDays(todayISO(), weekStart(todayISO())));
}
function safeToSpend() {
  var budget = Number(state.finances.weeklyBudget || state.weeklyBudget || 0);
  if (!budget) return null;
  return Math.max(0, Math.round((budget - weekSpendNow()) / daysLeftInWeek()));
}
function nextFinal() {
  var t = todayISO();
  return state.finals.slice().sort(function (a, b) { return (a.date || '') < (b.date || '') ? -1 : 1; })
    .filter(function (f) { return f.date && f.date >= t; })[0] || null;
}
function stamp(d) {
  d = d || new Date();
  return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()) + ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes());
}
function fmtClock(ms) {
  var s = Math.max(0, Math.round(ms / 1000));
  return Math.floor(s / 60) + ':' + pad2(s % 60);
}


/* ---- pomodoro ----
   separate from the session runner on purpose: a session is "work until the
   checkpoint", a pomodoro is a fixed 25 on, 5 off. it keeps its own count for
   the day and never writes to the Sheet, so nothing he did not ask for lands
   in Sessions. */

var POMO_WORK = 25;
var POMO_BREAK = 5;

/* his own lengths, kept in the browser with the rest of the state */
function pomoPrefs() {
  var p = state.pomoPrefs || {};
  return {
    work: Math.min(90, Math.max(5, Number(p.work || POMO_WORK))),
    brk: Math.min(30, Math.max(1, Number(p.brk || POMO_BREAK))),
    long: Math.min(60, Math.max(5, Number(p.long || 15)))
  };
}

function pomoDoneToday() {
  var k = todayISO();
  return Number((state.pomoDone || {})[k] || 0);
}

function startPomo(taskId) {
  var x = taskId ? taskById(taskId) : null;
  var prefs = pomoPrefs();
  state.pomo = {
    task: x ? x.id : '',
    title: x ? x.title : 'Focus',
    phase: 'work',
    started: Date.now(),
    work: prefs.work,
    break: prefs.brk,
    paused: false,
    remain: 0
  };
  save(); render();
  toast('Focus started. ' + prefs.work + ' minutes.');
}

function pomoLeftMs() {
  var p = state.pomo;
  if (!p) return null;
  if (p.paused) return Number(p.remain || 0);
  var mins = p.phase === 'work' ? Number(p.work || POMO_WORK) : Number(p.break || POMO_BREAK);
  return p.started + mins * 60000 - Date.now();
}

function pomoNext() {
  var p = state.pomo;
  if (!p) return;
  if (p.phase === 'work') {
    var k = todayISO();
    var prefs = pomoPrefs();
    state.pomoDone = state.pomoDone || {};
    state.pomoDone[k] = Number(state.pomoDone[k] || 0) + 1;
    state.pomoMins = state.pomoMins || {};
    state.pomoMins[k] = Number(state.pomoMins[k] || 0) + Number(p.work || prefs.work);
    var long = state.pomoDone[k] % 4 === 0;
    p.phase = 'break';
    p.started = Date.now();
    p.paused = false;
    p.remain = 0;
    p.break = long ? prefs.long : prefs.brk;
    save(); render();
    if (typeof pomoBeep === 'function') pomoBeep();
    toast('Session ' + state.pomoDone[k] + ' done. ' + (long ? 'Long break' : 'Break') + ' for ' + p.break + ' minutes.');
    return;
  }
  state.pomo = null;
  save(); render();
  if (typeof pomoBeep === 'function') pomoBeep();
  toast('Break over. Back to it.');
}

function pomoBar() {
  var p = state.pomo;
  if (!p) return '';
  var left = pomoLeftMs();
  var work = p.phase === 'work';
  return '<div class="nowbar running pomo">' +
    '<span class="now-tag">' + (work ? 'Focus' : 'Break') + '</span>' +
    '<div class="now-body"><div class="now-title">' + esc(p.title) + '</div>' +
      '<div class="now-sub">' + (p.paused ? 'paused' : (work ? p.work + ' min focus' : p.break + ' min break')) +
      ' \u00b7 ' + pomoDoneToday() + ' done today</div></div>' +
    '<span class="pill small" id="pomoClock">' + (left > 0 ? fmtClock(left) : '0:00') + '</span>' +
    '<button class="pill small" data-action="' + (p.paused ? 'pomo-resume' : 'pomo-pause') + '">' + (p.paused ? 'Resume' : 'Pause') + '</button>' +
    '<button class="pill small" data-action="pomo-skip">' + (work ? 'Break' : 'Done') + '</button>' +
    '<button class="pill small primary" data-action="focus-open">Open</button>' +
    '</div>';
}

/* ---- session runner ---- */

function startSession(id) {
  var x = taskById(id);
  if (!x) return;
  state.session = {
    task: x.id, title: x.title, next: x.next || '',
    planned: Number(x.est || 0),
    reward: state.reward || 'coffee or a short walk',
    started: Date.now(), round: 1
  };
  x.touched = todayISO();
  save(); render();
  toast('Started. First checkpoint in ' + CHECK_MIN + ' minutes.');
}
function sessionLeftMs() {
  var s = state.session;
  if (!s) return null;
  return s.started + (s.round || 1) * CHECK_MIN * 60000 - Date.now();
}
function roNotice() {
  return '<div class="nowbar ro">' +
    '<span class="now-tag">Read only</span>' +
    '<div class="now-body"><div class="now-title">' +
      (navigator.onLine ? 'The Sheet is not answering' : 'You are offline') + '</div>' +
      '<div class="now-sub">Everything is still here to read. Adding, ticking and deleting come back when it reconnects.</div></div>' +
    '<button class="pill small" data-action="retry-read">Try again</button>' +
    '</div>';
}
ACTIONS['retry-read'] = function () { loadSheet(); };

/* the one thing he is meant to be doing now, pinned above every view */
function nowBar() {
  if (ui.view === 'focus' && !state.session) return '';
  if (state.pomo) return pomoBar();
  if (state.session) return sessionBar();
  if (ui.view === 'overview') return ''; /* Today is the anchor there, no need to say it twice */
  var t = todayISO();
  var committed = committedToday();
  if (committed.length) {
    var x = committed[0];
    return '<div class="nowbar">' +
      '<span class="now-tag">Now</span>' +
      '<div class="now-body"><div class="now-title">' + esc(x.title) + '</div>' +
        '<div class="now-sub">' + (x.next ? esc(x.next) : 'no first step yet, open it') +
        (x.est ? ' \u00b7 ' + fmtMin(x.est) : '') + '</div></div>' +
      '<button class="pill small" data-action="start-pomo" data-id="' + esc(x.id) + '" title="25 minute pomodoro">' + icon('pomodoro') + '25</button>' +
      '<button class="pill primary" data-action="start-session" data-id="' + esc(x.id) + '">Start</button>' +
      '</div>';
  }
  var soon = eventsOn(t).filter(function (e) {
    var s = minutesOf(e.start);
    if (s === null) return false;
    var now = new Date().getHours() * 60 + new Date().getMinutes();
    return s >= now - 30;
  })[0];
  if (soon) {
    return '<div class="nowbar">' +
      '<span class="now-tag">Next</span>' +
      '<div class="now-body"><div class="now-title">' + esc(soon.title) + '</div>' +
        '<div class="now-sub">' + esc(soon.start || '') + (soon.end ? '\u2013' + esc(soon.end) : '') + ' today</div></div>' +
      '<button class="pill small" data-action="start-pomo" title="25 minute pomodoro">' + icon('pomodoro') + '25</button>' +
      '<button class="pill" data-action="nav" data-view="calendar">Day</button>' +
      '</div>';
  }
  return '<div class="nowbar">' +
    '<span class="now-tag">Today</span>' +
    '<div class="now-body"><div class="now-title">Nothing committed yet</div>' +
      '<div class="now-sub">Three things, decided. Everything else waits.</div></div>' +
    '<button class="pill small" data-action="start-pomo" title="25 minute pomodoro">' + icon('pomodoro') + '25</button>' +
    '<button class="pill primary" data-action="nav" data-view="overview">Pick three</button>' +
    '</div>';
}

function sessionBar() {
  var s = state.session;
  if (!s) return '';
  var left = sessionLeftMs();
  var late = left <= 0;
  return '<div class="nowbar running">' +
    '<div class="spread" style="align-items:center;gap:10px;flex-wrap:wrap">' +
      '<div style="min-width:0">' +
        '<div class="tiny muted">Session \u00b7 ' + (late ? 'checkpoint reached' : 'first checkpoint') + '</div>' +
        '<div style="font-weight:600;font-size:14px">' + esc(s.title) + '</div>' +
        (s.next ? '<div class="tiny muted">' + esc(s.next) + '</div>' : '') +
      '</div>' +
      '<div class="row" style="gap:6px;align-items:center">' +
        '<span class="pill small" id="sessClock">' + (late ? 'checkpoint' : fmtClock(left)) + '</span>' +
        (late ? '<button class="pill small primary" data-action="sess-more">Another ' + CHECK_MIN + ' min</button>' : '') +
        '<button class="pill small primary" data-action="sess-done">Finish</button>' +
        '<button class="pill small" data-action="sess-stop">Stop</button>' +
      '</div>' +
    '</div></div>';
}
function endSession(outcome) {
  var s = state.session;
  if (!s) return;
  var mins = Math.max(1, Math.round((Date.now() - s.started) / 60000));
  state.sessions.push({
    id: uid('se'), task: s.task, title: s.title, planned: Number(s.planned || mins),
    reward: s.reward, started: stamp(new Date(s.started)), ended: stamp(new Date()),
    outcome: outcome, note: (s.round || 1) > 1 ? s.round + ' rounds' : ''
  });
  if (state.sessions.length > 500) state.sessions = state.sessions.slice(-500);
  state.session = null;
  save(); render();
  toast(outcome === 'done' ? mins + ' min logged. Reward: ' + (s.reward || 'coffee') : 'Stopped after ' + mins + ' min');
}
setInterval(function () {
  if (!state) return;
  if (state.pomo) {
    var pl = pomoLeftMs();
    var pEl = document.getElementById('pomoClock');
    if (pl > 0) { if (pEl) pEl.textContent = fmtClock(pl); }
    else pomoNext();
  }
  if (!state.session) return;
  var el = document.getElementById('sessClock');
  if (!el) return;
  var left = sessionLeftMs();
  if (left > 0) el.textContent = fmtClock(left);
  else if (el.textContent !== 'checkpoint') render();
}, 1000);

ACTIONS['start-session'] = function (el) { startSession(el.dataset.id); };
ACTIONS['start-pomo'] = function (el) { startPomo(el.dataset.id); };
ACTIONS['pomo-skip'] = function () { pomoNext(); };
ACTIONS['pomo-stop'] = function () {
  var p = state.pomo;
  state.pomo = null; save(); render();
  toast(p && p.phase === 'work' ? 'Pomodoro stopped' : 'Break skipped');
};
ACTIONS['sess-done'] = function () { endSession('done'); };
ACTIONS['sess-stop'] = function () { endSession('stopped'); };
ACTIONS['sess-more'] = function () { state.session.round = (state.session.round || 1) + 1; save(); render(); };
ACTIONS['commit'] = function (el) {
  if (committedToday().length >= 3) { toast('Today already has three.'); return; }
  var x = taskById(el.dataset.id);
  if (!x) return;
  commitTask(x); save(); render(); toast('Committed for today');
};
ACTIONS['uncommit'] = function (el) {
  var x = taskById(el.dataset.id);
  if (!x) return;
  x.commit = ''; x.focus = 0; save(); render();
};
ACTIONS['open-task'] = function (el) { ui.task = el.dataset.id; setView('task'); };
ACTIONS['clear-waiting'] = function (el) {
  var x = taskById(el.dataset.id);
  if (!x) return;
  x.waiting = ''; x.since = ''; x.touched = todayISO();
  save(); render(); toast('Off the waiting list');
};

/* ---- task detail ---- */

function render_task() {
  var x = taskById(ui.task);
  if (!x) {
    return '<div class="card card-pad"><div class="empty">That task is gone.</div>' +
      '<button class="pill small" data-action="nav" data-view="tasks">Back to tasks</button></div>';
  }
  var running = state.session && state.session.task === x.id;
  var mine = state.sessions.filter(function (s) { return s.task === x.id; }).slice(-6).reverse();
  var log = mine.map(function (s) {
    return '<div class="task-line"><span class="tiny muted" style="flex:0 0 118px">' + esc(String(s.started).slice(5, 16)) + '</span>' +
      '<span class="title">' + esc(s.outcome || 'done') + '</span>' +
      '<span class="tag">' + esc(String(s.planned || '')) + ' min</span></div>';
  }).join('') || '<p class="tiny muted">No sessions yet.</p>';
  return '<div class="grid cols-2" style="align-items:start">' +
    '<div class="card card-pad">' +
      '<div class="spread" style="margin-bottom:12px"><h3 style="font-size:15px">' + esc(x.title) + '</h3>' +
        '<button class="pill small" data-action="nav" data-view="tasks">Back</button></div>' +
      '<form data-form="task-edit">' +
        '<input type="hidden" name="id" value="' + esc(x.id) + '">' +
        '<label class="tiny muted" for="edTitle">Title</label>' +
        '<input class="field" id="edTitle" name="title" value="' + esc(x.title) + '">' +
        '<label class="tiny muted" for="edNext" style="display:block;margin-top:12px">First physical step</label>' +
        '<input class="field" id="edNext" name="next" value="' + esc(x.next || '') + '" placeholder="open the notebook to page 42">' +
        '<p class="tiny muted" style="margin-top:6px">Small enough that starting is not a decision. Ten minutes or less.</p>' +
        '<div class="row" style="gap:8px;margin-top:12px">' +
          '<div style="flex:1"><label class="tiny muted" for="edEst">Estimate, minutes</label>' +
            '<input class="field" id="edEst" name="est" type="number" min="0" step="5" value="' + Number(x.est || 0) + '"></div>' +
          '<div style="flex:1"><label class="tiny muted" for="edDue">Due</label>' +
            '<input class="field" id="edDue" name="due" type="date" value="' + esc(x.due || '') + '"></div>' +
        '</div>' +
        '<div class="row" style="gap:8px;margin-top:12px">' +
          '<div style="flex:1"><label class="tiny muted" for="edArea">Area</label>' +
            '<select class="field" id="edArea" name="area">' +
            ['uni','work','personal'].map(function (a) { return '<option value="' + a + '"' + (x.area === a ? ' selected' : '') + '>' + a + '</option>'; }).join('') +
            '</select></div>' +
          '<div style="flex:1"><label class="tiny muted" for="edPri">Priority</label>' +
            '<select class="field" id="edPri" name="priority">' +
            ['high','med','low'].map(function (a) { return '<option value="' + a + '"' + (x.priority === a ? ' selected' : '') + '>' + a + '</option>'; }).join('') +
            '</select></div>' +
        '</div>' +
        '<div class="row" style="gap:8px;margin-top:12px">' +
          '<div style="flex:1"><label class="tiny muted" for="edWaiting">Waiting on someone</label>' +
            '<input class="field" id="edWaiting" name="waiting" value="' + esc(x.waiting || '') + '" placeholder="who, if this is not on you"></div>' +
          '<div style="flex:0 0 150px"><label class="tiny muted" for="edSince">Since</label>' +
            '<input class="field" id="edSince" name="since" type="date" value="' + esc(x.since || '') + '"></div>' +
        '</div>' +
        '<label class="row tiny muted" style="gap:8px;margin-top:12px;align-items:center">' +
          '<input type="checkbox" name="someday"' + (x.someday ? ' checked' : '') + '> Parked, not now' +
        '</label>' +
        '<label class="tiny muted" for="edSteps" style="display:block;margin-top:12px">Break it down, one step per line</label>' +
        '<textarea class="field" id="edSteps" name="steps" rows="5" placeholder="one step per line">' +
          esc((x.steps || []).map(function (s) { return (s.done ? 'x ' : '') + s.t; }).join('\n')) + '</textarea>' +
        '<div class="row" style="gap:6px;margin-top:14px;flex-wrap:wrap">' +
          '<button class="pill primary" type="submit">Save</button>' +
          (running ? '<span class="tag basil">running</span>'
            : '<button class="pill" type="button" data-action="start-session" data-id="' + esc(x.id) + '">Start a session</button>') +
          '<button class="pill" type="button" data-action="del-task" data-id="' + esc(x.id) + '">Delete</button>' +
        '</div>' +
      '</form>' +
    '</div>' +
    '<div class="stack">' +
      '<div class="card card-pad"><h3 style="font-size:15px;margin-bottom:10px">Sessions</h3>' + log + '</div>' +
      '<div class="card card-pad"><h3 style="font-size:15px;margin-bottom:6px">Where it sits</h3>' +
        '<p class="tiny muted">' + (x.commit === todayISO() ? 'Committed for today.' : 'Not committed for today.') +
        ' Estimate ' + (x.est ? fmtMin(x.est) : 'not set') + '. Due ' + (x.due ? esc(fmtShort(x.due)) : 'no date') + '.</p>' +
        '<p class="tiny muted" style="margin-top:8px">Moved ' + Number(x.moved || 0) + ' time' + (Number(x.moved || 0) === 1 ? '' : 's') + '.</p>' +
        (x.waiting ? '<p class="tiny muted" style="margin-top:8px">Waiting on ' + esc(x.waiting) + (x.since ? ' since ' + esc(fmtShort(x.since)) : '') + '.</p>' : '') +
        (x.someday ? '<p class="tiny muted" style="margin-top:8px">Parked. It does not show in Today or the review.</p>' : '') +
      '</div>' +
    '</div>' +
  '</div>';
}

FORMS['task-edit'] = function (f) {
  var d = new FormData(f);
  var x = taskById(String(d.get('id') || ''));
  if (!x) return;
  var steps = String(d.get('steps') || '').split('\n').map(function (line) {
    line = line.trim();
    if (!line) return null;
    var done = /^x\s+/i.test(line);
    return { t: done ? line.replace(/^x\s+/i, '').trim() : line, done: done };
  }).filter(Boolean);
  x.title = String(d.get('title') || x.title).trim() || x.title;
  x.next = String(d.get('next') || '').trim();
  x.est = Number(d.get('est') || 0);
  x.due = String(d.get('due') || '');
  x.area = String(d.get('area') || x.area);
  x.priority = String(d.get('priority') || x.priority);
  x.steps = steps;
  var waiting = String(d.get('waiting') || '').trim();
  x.waiting = waiting;
  if (waiting) {
    var since = String(d.get('since') || '');
    x.since = since || x.since || todayISO();
  } else {
    x.since = '';
  }
  x.someday = d.get('someday') === 'on';
  x.touched = todayISO();
  save(); render(); toast('Saved');
};

/* ---- finals ---- */

function render_finals() {
  var t = todayISO();
  var list = state.finals.slice().sort(function (a, b) { return (a.date || '') < (b.date || '') ? -1 : 1; });
  if (!list.length) return '<div class="card card-pad"><div class="empty">No papers in the Finals tab yet.</div></div>';
  var cards = list.map(function (f) {
    var days = f.date ? diffDays(f.date, t) : null;
    var topics = f.topics || [];
    var done = topics.filter(function (x) { return x.done; }).length;
    var pct = topics.length ? Math.round(done / topics.length * 100) : 0;
    var label = days === null ? 'no date' : days < 0 ? 'done' : days === 0 ? 'today' : days === 1 ? 'tomorrow' : days + ' days';
    var chips = topics.map(function (tp, i) {
      return '<button class="pill small ' + (tp.done ? 'primary' : '') + '" data-action="toggle-topic" data-id="' + esc(f.id) + '" data-i="' + i + '">' +
        (tp.done ? '\u2713 ' : '') + esc(tp.t) + '</button>';
    }).join(' ');
    return '<div class="card card-pad">' +
      '<div class="spread" style="align-items:flex-start">' +
        '<div><h3 style="font-size:15px">' + esc(f.subject) + '</h3>' +
          '<p class="tiny muted">' + (f.date ? esc(fmtDay(f.date)) : 'no date') +
          (f.start ? ' \u00b7 ' + esc(f.start) + (f.end ? '\u2013' + esc(f.end) : '') : '') +
          (f.room ? ' \u00b7 ' + esc(f.room) : '') + '</p></div>' +
        '<div style="text-align:right"><div style="font-size:20px;font-weight:600">' + esc(label) + '</div></div>' +
      '</div>' +
      (f.mark ? '<p style="margin-top:10px"><span class="tag">' + esc(f.mark) + '</span></p>' : '') +
      (f.note ? '<p class="tiny muted" style="margin-top:6px">' + esc(f.note) + '</p>' : '') +
      '<div class="spread" style="margin-top:12px"><span class="tiny muted">' + done + ' of ' + topics.length + ' topics</span>' +
        '<span class="tiny muted">' + pct + '%</span></div>' +
      '<div class="bar basil" style="margin-top:6px"><span style="width:' + pct + '%"></span></div>' +
      '<div class="row" style="flex-wrap:wrap;gap:6px;margin-top:12px">' + chips + '</div>' +
      '</div>';
  }).join('');
  return '<div class="grid cols-2" style="align-items:start">' + cards + '</div>';
}

ACTIONS['toggle-topic'] = function (el) {
  var f = state.finals.filter(function (x) { return x.id === el.dataset.id; })[0];
  if (!f || !f.topics) return;
  var i = Number(el.dataset.i);
  if (!f.topics[i]) return;
  f.topics[i].done = !f.topics[i].done;
  save(); render();
};

/* ---- sunday review ---- */

function render_review() {
  var t = todayISO();
  var open = activeTasks();
  var waiting = waitingTasks();
  var parked = state.tasks.filter(function (x) { return !x.done && x.someday; });
  var stale = open.filter(function (x) { return x.touched && diffDays(t, x.touched) >= 14; });
  var overdue = open.filter(function (x) { return x.due && x.due < t; });
  var week = open.filter(function (x) { return x.due && x.due >= t && diffDays(x.due, t) <= 7; });
  var need = [], seen = {};
  [overdue, stale, week].forEach(function (list) {
    list.forEach(function (x) {
      if (x.waiting) return;
      if (!seen[x.id]) { seen[x.id] = 1; need.push(x); }
    });
  });
  var spent = weekSpendNow();
  var budget = Number(state.finances.weeklyBudget || state.weeklyBudget || 0);
  var intl = state.intl.filter(function (p) { return String(p.stage || '').toLowerCase() !== 'done'; })[0];
  var committed = committedToday();

  var rows = need.map(function (x) {
    var why = [];
    if (x.due && x.due < t) why.push('overdue ' + Math.abs(diffDays(t, x.due)) + 'd');
    if (x.touched && diffDays(t, x.touched) >= 14) why.push('quiet ' + diffDays(t, x.touched) + 'd');
    if (x.due && x.due >= t) why.push('due ' + fmtShort(x.due));
    return '<div class="task-line two">' +
      '<div class="tl-main">' +
        '<button class="linklike" data-action="open-task" data-id="' + esc(x.id) + '">' + esc(x.title) + '</button>' +
        '<div class="tiny muted">' + esc(why.join(' \u00b7 ')) + (x.next ? ' \u00b7 ' + esc(x.next) : '') + '</div>' +
      '</div>' +
      '<div class="tl-side">' +
        '<button class="pill small" data-action="rev-do" data-id="' + esc(x.id) + '">Do</button>' +
        '<button class="pill small" data-action="rev-push" data-id="' + esc(x.id) + '">Push a week</button>' +
        '<button class="pill small" data-action="rev-kill" data-id="' + esc(x.id) + '">Kill</button>' +
      '</div>' +
      '</div>';
  }).join('') || '<div class="empty">Nothing needs a decision. Rare and good.</div>';

  var checks = [
    [overdue.length + ' overdue', overdue.length === 0],
    [stale.length + ' quiet for two weeks', stale.length === 0],
    [week.length + ' due in the next seven days', week.length === 0],
    ['Today has ' + committed.length + ' of 3 committed', committed.length === 3],
    [budget ? Math.round(spent) + ' of ' + budget + ' ' + state.currency + ' spent this week' : 'No weekly budget set', budget ? spent <= budget : false],
    [intl ? 'INTL next step: ' + (intl.title || '') : 'INTL has nothing open', !!intl],
    [waiting.length + ' waiting on someone else', waiting.length === 0],
    [parked.length + ' parked', true]
  ].map(function (c) {
    return '<div class="task-line"><span class="check ' + (c[1] ? 'on' : '') + '" style="pointer-events:none"></span>' +
      '<span class="title">' + esc(c[0]) + '</span></div>';
  }).join('');

  return '<div class="grid cols-2" style="align-items:start">' +
    '<div class="card card-pad">' +
      '<div class="spread" style="margin-bottom:4px"><h3 style="font-size:15px">Decide, do not browse</h3>' +
        '<span class="tiny muted">' + (state.lastReview ? 'last ' + esc(fmtShort(state.lastReview)) : 'never') + '</span></div>' +
      '<p class="tiny muted" style="margin-bottom:12px">Every open item that needs a call: commit it to today, push it a week, or kill it.</p>' +
      rows +
    '</div>' +
    '<div class="stack">' +
      '<div class="card card-pad"><h3 style="font-size:15px;margin-bottom:10px">The week, checked</h3>' + checks + '</div>' +
      (waiting.length ? '<div class="card card-pad"><h3 style="font-size:15px;margin-bottom:10px">Waiting on someone</h3>' +
        waiting.map(function (x) {
          var days = x.since ? diffDays(t, x.since) : null;
          return '<div class="task-line"><div style="min-width:0;flex:1">' +
            '<button class="linklike" data-action="open-task" data-id="' + esc(x.id) + '">' + esc(x.title) + '</button>' +
            '<div class="tiny muted">' + esc(x.waiting) + (days !== null ? ' \u00b7 ' + days + 'd' : '') + '</div></div>' +
            '<button class="pill small" data-action="clear-waiting" data-id="' + esc(x.id) + '">Got it</button></div>';
        }).join('') + '</div>' : '') +
      '<div class="card card-pad"><div class="spread"><div><div class="small">Finished?</div>' +
        '<div class="tiny muted">' + open.length + ' open left after this</div></div>' +
        '<button class="pill primary" data-action="review-done">Mark reviewed</button></div></div>' +
    '</div>' +
  '</div>';
}

ACTIONS['rev-do'] = function (el) {
  var x = taskById(el.dataset.id);
  if (!x) return;
  if (committedToday().length >= 3) { toast('Today already has three. Push or finish one first.'); return; }
  commitTask(x); save(); render(); toast('Committed for today');
};
ACTIONS['rev-push'] = function (el) {
  var x = taskById(el.dataset.id);
  if (!x) return;
  var t = todayISO();
  x.due = addDays(x.due && x.due >= t ? x.due : t, 7);
  x.moved = Number(x.moved || 0) + 1;
  x.touched = t;
  save(); render(); toast('Pushed to ' + fmtShort(x.due));
};
ACTIONS['rev-kill'] = function (el) {
  if (el.dataset.sure !== '1') { el.dataset.sure = '1'; el.textContent = 'Sure?'; return; }
  state.tasks = state.tasks.filter(function (x) { return x.id !== el.dataset.id; });
  save(); render(); toast('Dropped');
};
ACTIONS['review-done'] = function () {
  state.lastReview = todayISO();
  save(); render(); toast('Review logged');
};


/* The page and the Sheet script have to agree. The script answers with its
   version; when it does not, it is older than the tabs this page writes to and
   the paste is worth doing. */
var SCRIPT_WANTED = 2;
function scriptVersionLine() {
  if (!state.scriptUrl) return 'no link yet';
  if (!state.scriptV) return 'not answering with a version, so it is the old one: paste the new script once';
  if (state.scriptV < SCRIPT_WANTED) return 'v' + state.scriptV + ', this page wants v' + SCRIPT_WANTED + ': paste the new script once';
  return 'v' + state.scriptV + ' \u00b7 up to date';
}

/* ============================================================
   the overhaul: the wheel, the HUD strip, the focus page.
   nothing in here touches the Sheet wiring: it reads state and
   calls the same save()/render() the rest of the app uses.
   ============================================================ */

var navCounts = {};

/* ---------- small helpers ---------- */

function hudMin(hhmm) {
  var s = String(hhmm || '').trim();
  var m = s.match(/^(\d{1,2}):(\d{2})/);
  if (!m) return null;
  return Number(m[1]) * 60 + Number(m[2]);
}

function hudNextEvent() {
  var now = new Date();
  var mins = now.getHours() * 60 + now.getMinutes();
  var list = (state.events || []).filter(function (e) { return e.date === todayISO(); });
  list.sort(function (a, b) { return String(a.start || '').localeCompare(String(b.start || '')); });
  for (var i = 0; i < list.length; i++) {
    var m = hudMin(list[i].start);
    if (m != null && m >= mins) return list[i];
  }
  return null;
}

function pomoBeep() {
  try {
    var C = window.AudioContext || window.webkitAudioContext;
    if (!C) return;
    var ctx = pomoBeep._c || (pomoBeep._c = new C());
    if (ctx.state === 'suspended' && ctx.resume) ctx.resume();
    var t0 = ctx.currentTime + 0.02;
    [784, 1046].forEach(function (f, i) {
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'sine';
      o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t0 + i * 0.17);
      g.gain.exponentialRampToValueAtTime(0.13, t0 + i * 0.17 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + i * 0.17 + 0.15);
      o.connect(g);
      g.connect(ctx.destination);
      o.start(t0 + i * 0.17);
      o.stop(t0 + i * 0.17 + 0.16);
    });
  } catch (e) {}
}

/* ---------- the HUD strip in the topbar ---------- */

function renderHud() {
  var clock = document.getElementById('hudClock');
  var next = document.getElementById('hudNext');
  var focus = document.getElementById('hudFocus');
  if (clock) {
    var d = new Date();
    clock.innerHTML = pad2(d.getHours()) + ':' + pad2(d.getMinutes()) + '<i>:' + pad2(d.getSeconds()) + '</i>';
  }
  if (next) {
    var e = hudNextEvent();
    next.textContent = e ? (e.start || '') + '  ' + (e.title || '') : 'nothing left on today';
    next.classList.toggle('quiet', !e);
  }
  if (focus) {
    var p = state.pomo;
    if (p) {
      focus.hidden = false;
      focus.setAttribute('data-action', 'focus-open');
      focus.innerHTML = '<b>' + (p.phase === 'work' ? 'Focus' : 'Break') + '</b> ' +
        (p.paused ? 'paused' : fmtClock(Math.max(0, pomoLeftMs())));
    } else {
      focus.hidden = true;
    }
  }
}

function hudTick() {
  var clock = document.getElementById('hudClock');
  if (clock) {
    var d = new Date();
    clock.innerHTML = pad2(d.getHours()) + ':' + pad2(d.getMinutes()) + '<i>:' + pad2(d.getSeconds()) + '</i>';
  }
  var focus = document.getElementById('hudFocus');
  if (focus && !focus.hidden && state && state.pomo) {
    var p = state.pomo;
    focus.innerHTML = '<b>' + (p.phase === 'work' ? 'Focus' : 'Break') + '</b> ' +
      (p.paused ? 'paused' : fmtClock(Math.max(0, pomoLeftMs())));
  }
  var arc = document.getElementById('focusArc');
  if (arc && state && state.pomo) {
    var q = state.pomo;
    var totalMs = (q.phase === 'work' ? q.work : q.break) * 60000;
    var left = Math.max(0, pomoLeftMs());
    var C = 2 * Math.PI * 104;
    arc.setAttribute('stroke-dashoffset', (C * (left / totalMs)).toFixed(1));
    var txt = document.getElementById('focusClock');
    if (txt) txt.textContent = fmtClock(left);
  }
}
setInterval(hudTick, 1000);

/* ---------- the wheel ---------- */

var wheel = { open: false, spin: 0, items: [], n: 0, cx: 0, cy: 0, r: 0, drag: null, moved: false };

function wheelItems() {
  var items = VIEWS.filter(function (v) { return !v.hidden; }).map(function (v) {
    return { view: v.id, label: v.label, ico: icon(v.id), count: navCounts[v.id] };
  });
  items.push({ action: 'open-palette', label: 'Quick jump', ico: icon('palette') });
  items.push({ action: 'export', label: 'Export', ico: icon('export') });
  items.push({ action: 'load-file', label: 'Load file', ico: icon('upload') });
  return items;
}

function openWheel(x, y) {
  var el = document.getElementById('wheel');
  if (!el) return;
  if (wheel.open) { closeWheel(); return; }
  var items = wheelItems();
  var n = items.length;
  var w = window.innerWidth, h = window.innerHeight;
  var r = Math.round(Math.min(Math.max(Math.min(w, h) * 0.33, 116), 208));
  var pad = r + 62;
  var cx = Math.round(Math.min(Math.max(x, pad), w - pad));
  var cy = Math.round(Math.min(Math.max(y, pad), h - pad));
  if (w < 520) { cx = Math.round(w / 2); cy = Math.round(h / 2 - 24); r = Math.round(Math.min(w, h) * 0.40); }
  /* never let a spoke hang off the screen, whatever the viewport claims to be */
  r = Math.max(96, Math.min(r, Math.min(cx, w - cx, cy, h - cy) - 40));

  wheel.items = items;
  wheel.n = n;
  wheel.cx = cx;
  wheel.cy = cy;
  wheel.r = r;

  var ticks = '';
  for (var i = 0; i < n; i++) {
    var a = (360 / n) * i;
    ticks += '<line x1="0" y1="-100" x2="0" y2="-106" transform="rotate(' + a + ')" />';
  }
  var html = '<div class="wheel-stage" id="wheelStage" style="left:' + cx + 'px;top:' + cy + 'px;--r:' + r + 'px;--spin:' + wheel.spin + 'deg">' +
    '<svg class="wheel-ticks" viewBox="-110 -110 220 220" aria-hidden="true">' +
      '<circle cx="0" cy="0" r="100" class="wt-track"/>' +
      '<circle cx="0" cy="0" r="106" class="wt-outer"/>' +
      ticks +
    '</svg>' +
    '<div class="wheel-hub"><span class="wh-view">' + esc(wheelCurrentLabel()) + '</span>' +
      '<span class="wh-hint">drag to spin · click to jump</span></div>' +
    items.map(function (it, k) {
      var a2 = (360 / n) * k;
      return '<button type="button" class="wheel-item" style="--a:' + a2.toFixed(2) + 'deg;--i:' + k + '"' +
        (it.view ? ' data-action="wheel-go" data-view="' + it.view + '"' : ' data-action="' + it.action + '"') +
        ' data-idx="' + k + '">' +
        '<span class="wi-ico">' + it.ico + '</span>' +
        '<span class="wi-label">' + esc(it.label) + '</span>' +
        (it.count ? '<span class="wi-count">' + it.count + '</span>' : '') +
        '</button>';
    }).join('') +
    '</div>';
  el.innerHTML = html;
  el.hidden = false;
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-modal', 'true');
  el.setAttribute('aria-label', 'Everything in Milo');
  el.classList.add('open');
  document.body.classList.add('wheel-open');
  wheel.open = true;
  wheelMarkNearest();
  var first = el.querySelector('.wheel-item');
  if (first && window.matchMedia('(hover: hover)').matches) first.focus({ preventScroll: true });
}

function wheelCurrentLabel() {
  var v = VIEWS.filter(function (x) { return x.id === ui.view; })[0];
  return v ? v.label : 'Milo';
}

function closeWheel() {
  var el = document.getElementById('wheel');
  if (!el || !wheel.open) return;
  wheel.open = false;
  el.classList.remove('open');
  el.classList.add('closing');
  document.body.classList.remove('wheel-open');
  setTimeout(function () {
    if (wheel.open) return;
    el.hidden = true;
    el.innerHTML = '';
    el.classList.remove('closing');
  }, 190);
}

function wheelSector() { return wheel.n ? 360 / wheel.n : 0; }

function wheelSetSpin(deg) {
  wheel.spin = deg;
  var stage = document.getElementById('wheelStage');
  if (stage) stage.style.setProperty('--spin', deg + 'deg');
  wheelMarkNearest();
}

function wheelMarkNearest() {
  var el = document.getElementById('wheel');
  if (!el || !wheel.n) return;
  var best = 0, bestD = 1e9;
  for (var i = 0; i < wheel.n; i++) {
    var a = ((360 / wheel.n) * i + wheel.spin) % 360;
    if (a > 180) a -= 360;
    if (a < -180) a += 360;
    var d = Math.abs(a);
    if (d < bestD) { bestD = d; best = i; }
  }
  var items = el.querySelectorAll('.wheel-item');
  for (var j = 0; j < items.length; j++) items[j].classList.toggle('near', j === best);
}

ACTIONS['wheel-open'] = function () {
  var el = document.querySelector('.core');
  if (el) {
    var r = el.getBoundingClientRect();
    openWheel(r.left + r.width / 2, r.top + r.height / 2);
  } else {
    openWheel(window.innerWidth / 2, window.innerHeight / 2);
  }
};
ACTIONS['wheel-close'] = function () { closeWheel(); };
ACTIONS['wheel-go'] = function (el) {
  var v = el.getAttribute('data-view');
  closeWheel();
  if (v) setTimeout(function () { setView(v); }, 90);
};
ACTIONS['load-file'] = function () {
  closeWheel();
  var f = document.getElementById('dataFile');
  if (f) f.click();
};

/* drag to spin, tap to jump. one pointer path serves mouse and touch. */
document.addEventListener('pointerdown', function (e) {
  if (!wheel.open) return;
  var stage = document.getElementById('wheelStage');
  if (!stage) return;
  var inStage = stage.contains(e.target);
  wheel.moved = false;
  if (!inStage) { closeWheel(); return; }
  wheel.drag = {
    a0: Math.atan2(e.clientY - wheel.cy, e.clientX - wheel.cx),
    s0: wheel.spin,
    id: e.pointerId
  };
  stage.classList.add('dragging');
}, true);

document.addEventListener('pointermove', function (e) {
  if (!wheel.open || !wheel.drag) return;
  var a = Math.atan2(e.clientY - wheel.cy, e.clientX - wheel.cx);
  var delta = (a - wheel.drag.a0) * 180 / Math.PI;
  if (Math.abs(delta) > 6) wheel.moved = true;
  wheelSetSpin(wheel.drag.s0 + delta);
}, true);

document.addEventListener('pointerup', function () {
  if (!wheel.drag) return;
  wheel.drag = null;
  var stage = document.getElementById('wheelStage');
  if (stage) stage.classList.remove('dragging');
  if (wheel.moved) {
    var sec = wheelSector();
    wheelSetSpin(Math.round(wheel.spin / sec) * sec);
  }
}, true);

/* a drag that ends on a button must not fire that button */
document.addEventListener('click', function (e) {
  if (!wheel.moved) return;
  if (!e.target.closest('.wheel')) return;
  e.preventDefault();
  e.stopPropagation();
  wheel.moved = false;
}, true);

document.addEventListener('keydown', function (e) {
  if (!wheel.open) return;
  if (e.key === 'Escape') { e.preventDefault(); closeWheel(); return; }
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
    e.preventDefault();
    var sec = wheelSector() * (e.key === 'ArrowRight' ? -1 : 1);
    wheelSetSpin(Math.round(wheel.spin / sec) * sec + sec);
    return;
  }
  if (e.key === 'Enter') {
    var near = document.querySelector('.wheel-item.near');
    if (near) { e.preventDefault(); near.click(); }
  }
});

/* right-click anywhere on the page opens it at the pointer */
document.addEventListener('contextmenu', function (e) {
  if (e.target.closest('input, textarea, select, [contenteditable="true"]')) return;
  /* right-click on a selection is a copy, not a menu */
  var sel = window.getSelection && window.getSelection();
  if (sel && String(sel).trim()) return;
  e.preventDefault();
  openWheel(e.clientX, e.clientY);
});

/* the phone: press and hold anywhere, or use the All button in the tab bar */
(function () {
  var timer = null, sx = 0, sy = 0, fired = false;
  document.addEventListener('pointerdown', function (e) {
    if (e.pointerType !== 'touch') return;
    if (wheel.open) return;
    if (e.target.closest('input, textarea, select, .overlay, .wheel')) return;
    fired = false;
    sx = e.clientX;
    sy = e.clientY;
    timer = setTimeout(function () {
      fired = true;
      if (navigator.vibrate) { try { navigator.vibrate(14); } catch (err) {} }
      openWheel(sx, sy);
    }, 420);
  }, { passive: true });
  document.addEventListener('pointermove', function (e) {
    if (!timer) return;
    if (Math.abs(e.clientX - sx) > 10 || Math.abs(e.clientY - sy) > 10) { clearTimeout(timer); timer = null; }
  }, { passive: true });
  ['pointerup', 'pointercancel'].forEach(function (k) {
    document.addEventListener(k, function () {
      if (timer) { clearTimeout(timer); timer = null; }
    }, { passive: true });
  });
  document.addEventListener('click', function (e) {
    if (!fired) return;
    fired = false;
    e.preventDefault();
    e.stopPropagation();
  }, true);
})();

/* ---------- the focus page (a real pomodoro) ---------- */

function focusRing(pct) {
  var C = 2 * Math.PI * 104;
  return '<svg class="focus-ring" viewBox="0 0 240 240" aria-hidden="true">' +
    '<circle class="fr-track" cx="120" cy="120" r="104"/>' +
    '<circle class="fr-tick" cx="120" cy="120" r="118"/>' +
    '<circle class="fr-arc" id="focusArc" cx="120" cy="120" r="104" ' +
      'stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="' + (C * (1 - pct)).toFixed(1) + '" ' +
      'transform="rotate(-90 120 120)"/>' +
    '</svg>';
}

function focusWeek() {
  var out = [], i, d = new Date();
  for (i = 6; i >= 0; i--) {
    var day = new Date(d.getFullYear(), d.getMonth(), d.getDate() - i);
    var k = iso(day);
    out.push({ k: k, n: Number((state.pomoDone || {})[k] || 0), label: ['S', 'M', 'T', 'W', 'T', 'F', 'S'][day.getDay()] });
  }
  return out;
}

function render_focus() {
  var p = state.pomo;
  var prefs = pomoPrefs();
  var done = pomoDoneToday();
  var mins = Number((state.pomoMins || {})[todayISO()] || 0);
  var phase = p ? p.phase : 'work';
  var totalMs = (p ? (phase === 'work' ? p.work : p.break) : prefs.work) * 60000;
  var left = p ? Math.max(0, pomoLeftMs()) : totalMs;
  var pct = Math.max(0, Math.min(1, 1 - left / totalMs));
  var week = focusWeek();
  var weekMax = Math.max.apply(null, week.map(function (x) { return x.n; }).concat([1]));

  var tasks = committedToday().slice(0, 6);
  if (!tasks.length) {
    tasks = state.tasks.filter(function (t) { return !t.done && !t.someday; })
      .sort(function (a, b) { return String(a.due || '9999').localeCompare(String(b.due || '9999')); })
      .slice(0, 6);
  }
  var pick = tasks.map(function (t) {
    var on = p && p.task === t.id;
    return '<button type="button" class="focus-task' + (on ? ' on' : '') + '" data-action="focus-pick" data-id="' + esc(t.id) + '">' +
      '<span class="ft-title">' + esc(t.title) + '</span>' +
      '<span class="ft-meta">' + (t.area ? esc(t.area) : 'task') + (t.est ? ' · ' + t.est + 'm' : '') + '</span>' +
      '</button>';
  }).join('');

  var primary;
  if (!p) primary = '<button class="pill primary big" data-action="focus-start">Start ' + prefs.work + ' min</button>';
  else if (p.paused) primary = '<button class="pill primary big" data-action="pomo-resume">Resume</button>';
  else primary = '<button class="pill primary big" data-action="pomo-pause">Pause</button>';

  return '' +
  '<div class="focus-wrap">' +
    '<section class="focus-hero">' +
      '<div class="focus-dial">' +
        focusRing(pct) +
        '<div class="focus-centre">' +
          '<span class="fc-phase">' + (p ? (phase === 'work' ? 'focus' : 'break') : 'ready') + '</span>' +
          '<span class="fc-clock" id="focusClock">' + fmtClock(left) + '</span>' +
          '<span class="fc-task">' + esc(p ? p.title : (tasks[0] ? tasks[0].title : 'nothing picked')) + '</span>' +
        '</div>' +
      '</div>' +
      '<div class="focus-side">' +
        '<div class="focus-controls">' + primary +
          '<button class="pill big" data-action="pomo-reset"' + (p ? '' : ' disabled') + '>Reset</button>' +
          '<button class="pill big" data-action="pomo-skip"' + (p ? '' : ' disabled') + '>' + (p && phase === 'work' ? 'Take break' : 'Skip break') + '</button>' +
          (p ? '<button class="pill big ghosty" data-action="pomo-stop">Stop</button>' : '') +
        '</div>' +
        '<div class="focus-lens">' +
          '<span class="tiny muted">focus length</span>' +
          '<div class="stepper"><button data-action="pomo-pref" data-k="work" data-d="-5">−</button><b>' + prefs.work + '</b><button data-action="pomo-pref" data-k="work" data-d="5">+</button></div>' +
          '<span class="tiny muted">break</span>' +
          '<div class="stepper"><button data-action="pomo-pref" data-k="brk" data-d="-1">−</button><b>' + prefs.brk + '</b><button data-action="pomo-pref" data-k="brk" data-d="1">+</button></div>' +
          '<span class="tiny muted">long break</span>' +
          '<div class="stepper"><button data-action="pomo-pref" data-k="long" data-d="-5">−</button><b>' + prefs.long + '</b><button data-action="pomo-pref" data-k="long" data-d="5">+</button></div>' +
        '</div>' +
      '</div>' +
    '</section>' +
    '<div class="focus-grid">' +
      '<section class="focus-panel">' +
        '<h3 class="section-title">Today</h3>' +
        '<div class="focus-stats">' +
          '<div class="stat"><b>' + done + '</b><span>sessions</span></div>' +
          '<div class="stat"><b>' + mins + '</b><span>minutes</span></div>' +
          '<div class="stat"><b>' + (prefs.work - 0) + 'm</b><span>each</span></div>' +
        '</div>' +
        '<div class="focus-week">' + week.map(function (x) {
          return '<div class="fw-col' + (x.k === todayISO() ? ' today' : '') + '">' +
            '<i style="height:' + Math.max(3, Math.round((x.n / weekMax) * 54)) + 'px"></i>' +
            '<span>' + x.label + '</span></div>';
        }).join('') + '</div>' +
      '</section>' +
      '<section class="focus-panel">' +
        '<h3 class="section-title">Pick what you are focusing on</h3>' +
        '<div class="focus-tasks">' + (pick || '<p class="muted small">Nothing open. Add a task and it shows up here.</p>') + '</div>' +
      '</section>' +
    '</div>' +
  '</div>';
}

ACTIONS['focus-open'] = function () { setView('focus'); };
ACTIONS['focus-start'] = function () {
  var first = committedToday()[0];
  startPomo(first ? first.id : '');
  pomoBeep();
};
ACTIONS['focus-pick'] = function (el) {
  var id = el.getAttribute('data-id');
  var x = taskById(id);
  if (!x) return;
  if (state.pomo) {
    state.pomo.task = x.id;
    state.pomo.title = x.title;
    save(); render();
    toast('Focusing on ' + x.title);
    return;
  }
  startPomo(id);
};
ACTIONS['pomo-pause'] = function () {
  var p = state.pomo;
  if (!p || p.paused) return;
  p.remain = Math.max(0, pomoLeftMs());
  p.paused = true;
  save(); render();
};
ACTIONS['pomo-resume'] = function () {
  var p = state.pomo;
  if (!p || !p.paused) return;
  var mins = p.phase === 'work' ? Number(p.work || POMO_WORK) : Number(p.break || POMO_BREAK);
  p.started = Date.now() - (mins * 60000 - Number(p.remain || 0));
  p.paused = false;
  p.remain = 0;
  save(); render();
};
ACTIONS['pomo-reset'] = function () {
  var p = state.pomo;
  if (!p) return;
  p.started = Date.now();
  p.paused = false;
  p.remain = 0;
  save(); render();
};
ACTIONS['pomo-pref'] = function (el) {
  var k = el.getAttribute('data-k');
  var d = Number(el.getAttribute('data-d') || 0);
  if (!k || !d) return;
  var prefs = pomoPrefs();
  prefs[k] = Math.max(k === 'work' ? 5 : 1, Math.min(k === 'work' ? 90 : 30, prefs[k] + d));
  state.pomoPrefs = { work: prefs.work, brk: prefs.brk, long: prefs.long };
  save(); render();
};

/* two keys for the deck: w opens the wheel, f goes to the timer */
document.addEventListener('keydown', function (e) {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  var t = e.target;
  if (t && t.closest && t.closest('input, textarea, select, [contenteditable="true"]')) return;
  if (e.key === 'w' || e.key === 'W' || e.key === '\\') { e.preventDefault(); ACTIONS['wheel-open'](); }
  else if (e.key === 'f' || e.key === 'F') { e.preventDefault(); setView('focus'); }
});

/* ---------- read the Sheet every 15 minutes ---------- */

var SHEET_EVERY_MS = 15 * 60 * 1000;

function sheetPoll() {
  if (!state || !SHEET_ID) return;
  if (document.hidden) return;
  if (!navigator.onLine) return;
  if (document.querySelector('input:focus, textarea:focus')) return;
  if (typeof dirtyForm === 'function' && dirtyForm()) return;
  loadSheet();
}
setInterval(sheetPoll, SHEET_EVERY_MS);

/* coming back to the page is the moment he looks at it, so it is the moment to
   re-read. A phone that was asleep has been showing him whatever it last read. */
var SHEET_STALE_MS = 2 * 60 * 1000;

function sheetMaybeRefresh() {
  if (!state || !SHEET_ID || document.hidden) return;
  var at = sheetState && sheetState.at ? new Date(sheetState.at).getTime() : 0;
  if (Date.now() - at > SHEET_STALE_MS) loadSheet();
}

document.addEventListener('visibilitychange', function () {
  if (!document.hidden) sheetMaybeRefresh();
});
window.addEventListener('focus', sheetMaybeRefresh);
window.addEventListener('pageshow', sheetMaybeRefresh);
