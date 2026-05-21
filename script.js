/* ═══════════════════════════════════════════════════════
   NovaHub — AI Productivity Dashboard
   script.js — Complete JavaScript Logic
═══════════════════════════════════════════════════════ */

'use strict';

/* ──────────────────────────────────────────────────────
   INITIALIZATION — Run after DOM is loaded
────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initIcons();
  initTheme();
  initNavbar();
  initHeroParticles();
  initScrollReveal();
  initBackToTop();
  initTasks();
  initNotes();
  initTimer();
  initWeather();
  initMotivation();
  initAnalytics();
  initContact();
});

/* ──────────────────────────────────────────────────────
   SVG GRADIENTS — inject into DOM for reuse
────────────────────────────────────────────────────── */
function injectSVGDefs() {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('width', '0'); svg.setAttribute('height', '0');
  svg.style.position = 'absolute';
  svg.innerHTML = `
    <defs>
      <linearGradient id="donutGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#a855f7"/>
        <stop offset="100%" stop-color="#00e5ff"/>
      </linearGradient>
      <linearGradient id="timerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#a855f7"/>
        <stop offset="100%" stop-color="#00e5ff"/>
      </linearGradient>
    </defs>
  `;
  document.body.prepend(svg);
}
injectSVGDefs();

/* ──────────────────────────────────────────────────────
   LUCIDE ICONS
────────────────────────────────────────────────────── */
function initIcons() {
  if (window.lucide) lucide.createIcons();
}

/* ──────────────────────────────────────────────────────
   LOADING SCREEN
────────────────────────────────────────────────────── */
function initLoader() {
  const loader = document.getElementById('loader');
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.style.overflow = '';
  }, 1800);
  document.body.style.overflow = 'hidden';
}

/* ──────────────────────────────────────────────────────
   THEME TOGGLE
────────────────────────────────────────────────────── */
function initTheme() {
  const btn = document.getElementById('themeToggle');
  const root = document.documentElement;
  const saved = localStorage.getItem('nova-theme') || 'dark';
  root.setAttribute('data-theme', saved);

  btn.addEventListener('click', () => {
    const current = root.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('nova-theme', next);
    // Re-render icons after theme change
    setTimeout(() => lucide.createIcons(), 50);
  });
}

/* ──────────────────────────────────────────────────────
   NAVBAR — sticky, mobile, active link
────────────────────────────────────────────────────── */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  const links = navLinks.querySelectorAll('.nav-link');

  // Sticky
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 10);
    updateActiveLink();
  });

  // Hamburger
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Close mobile menu on link click
  links.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  // Active link highlighting
  function updateActiveLink() {
    const sections = document.querySelectorAll('section[id], #hero');
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 100) current = sec.id;
    });
    links.forEach(l => {
      l.classList.toggle('active', l.getAttribute('href') === `#${current}`);
    });
  }
  updateActiveLink();
}

/* ──────────────────────────────────────────────────────
   HERO PARTICLES
────────────────────────────────────────────────────── */
function initHeroParticles() {
  const container = document.getElementById('heroParticles');
  if (!container) return;

  const COLORS = ['#a855f7', '#00e5ff', '#3b82f6', '#ec4899'];
  const COUNT = 40;

  for (let i = 0; i < COUNT; i++) {
    const p = document.createElement('div');
    const size = Math.random() * 4 + 1;
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    const delay = Math.random() * 8;
    const duration = Math.random() * 10 + 8;
    const color = COLORS[Math.floor(Math.random() * COLORS.length)];

    p.style.cssText = `
      position:absolute;
      width:${size}px; height:${size}px;
      border-radius:50%;
      background:${color};
      left:${x}%; top:${y}%;
      opacity:${Math.random() * 0.6 + 0.1};
      box-shadow:0 0 ${size * 4}px ${color};
      animation:particle-float ${duration}s ${delay}s ease-in-out infinite;
    `;
    container.appendChild(p);
  }

  // Inject keyframe if not already present
  if (!document.getElementById('particle-style')) {
    const style = document.createElement('style');
    style.id = 'particle-style';
    style.textContent = `
      @keyframes particle-float {
        0%,100% { transform: translateY(0) scale(1); opacity: 0.4; }
        33% { transform: translateY(-30px) scale(1.2); opacity: 0.8; }
        66% { transform: translateY(20px) scale(0.8); opacity: 0.2; }
      }
    `;
    document.head.appendChild(style);
  }

  // Typing animation for hero
  initTypingAnimation();
}

function initTypingAnimation() {
  const cursor = document.getElementById('typingCursor');
  const texts = [
    'for students.',
    'for creators.',
    'for builders.',
    'for you.'
  ];
  const title = document.querySelector('.hero-title');
  if (!title) return;

  // The typing text element (a span we'll add)
  const typingSpan = document.createElement('span');
  typingSpan.className = 'typing-text';
  // Insert after the title's main text — actually cursor already exists
  // We'll just animate the cursor for visual effect (title is static)
  // Cursor blink is handled by CSS, nothing more needed here
}

/* ──────────────────────────────────────────────────────
   SCROLL REVEAL
────────────────────────────────────────────────────── */
function initScrollReveal() {
  const els = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        // Trigger progress bars in analytics
        if (e.target.classList.contains('analytics-grid') || e.target.closest('.analytics-grid')) {
          animateProgressBars();
          animateDonut();
          animateWeeklyChart();
        }
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  els.forEach(el => io.observe(el));

  // Also observe analytics section for chart animations
  const analyticsGrid = document.querySelector('.analytics-grid');
  if (analyticsGrid) {
    const chartIO = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        setTimeout(animateProgressBars, 300);
        setTimeout(animateDonut, 300);
        setTimeout(animateWeeklyChart, 300);
        chartIO.unobserve(analyticsGrid);
      }
    }, { threshold: 0.3 });
    chartIO.observe(analyticsGrid);
  }
}

/* ──────────────────────────────────────────────────────
   BACK TO TOP
────────────────────────────────────────────────────── */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ──────────────────────────────────────────────────────
   TASKS — Full LocalStorage task manager
────────────────────────────────────────────────────── */
/* Default starter tasks shown on first visit */
const DEFAULT_TASKS = [
  { id: 'dt1', text: 'Complete Chapter 5 — Data Structures assignment', priority: 'high',   category: 'study',    completed: false, createdAt: new Date().toISOString() },
  { id: 'dt2', text: 'Prepare slides for Monday project presentation',   priority: 'high',   category: 'work',     completed: false, createdAt: new Date().toISOString() },
  { id: 'dt3', text: 'Review class notes from today\'s lecture',         priority: 'medium', category: 'study',    completed: true,  createdAt: new Date().toISOString() },
  { id: 'dt4', text: 'Submit the math problem set by Friday',            priority: 'high',   category: 'study',    completed: false, createdAt: new Date().toISOString() },
  { id: 'dt5', text: 'Research topic for the science report',            priority: 'medium', category: 'study',    completed: false, createdAt: new Date().toISOString() },
  { id: 'dt6', text: 'Go for a 30-minute jog in the evening',           priority: 'low',    category: 'health',   completed: true,  createdAt: new Date().toISOString() },
  { id: 'dt7', text: 'Read 20 pages of the assigned novel',             priority: 'medium', category: 'study',    completed: false, createdAt: new Date().toISOString() },
  { id: 'dt8', text: 'Organise desktop files and clear downloads folder',priority: 'low',    category: 'personal', completed: false, createdAt: new Date().toISOString() },
];
const _savedTasks = localStorage.getItem('nova-tasks');
let tasks = _savedTasks ? JSON.parse(_savedTasks) : JSON.parse(JSON.stringify(DEFAULT_TASKS));
if (!_savedTasks) localStorage.setItem('nova-tasks', JSON.stringify(DEFAULT_TASKS));

let currentFilter = 'all';
let searchQuery = '';

function saveTasks() {
  localStorage.setItem('nova-tasks', JSON.stringify(tasks));
  updateDashboardStats();
}

function initTasks() {
  const addBtn = document.getElementById('addTaskBtn');
  const taskInput = document.getElementById('taskInput');
  const searchInput = document.getElementById('taskSearch');
  const filterBtns = document.querySelectorAll('.filter-btn');

  addBtn.addEventListener('click', addTask);
  taskInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') addTask(); });

  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value.toLowerCase();
    renderTasks();
  });

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      renderTasks();
    });
  });

  renderTasks();
  updateDashboardStats();
}

function addTask() {
  const input = document.getElementById('taskInput');
  const priority = document.getElementById('taskPriority').value;
  const category = document.getElementById('taskCategory').value;
  const text = input.value.trim();
  if (!text) { input.focus(); return; }

  const task = {
    id: Date.now().toString(),
    text,
    priority,
    category,
    completed: false,
    createdAt: new Date().toISOString()
  };
  tasks.unshift(task);
  saveTasks();
  input.value = '';
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  saveTasks();
  renderTasks();
}

function toggleTask(id) {
  const t = tasks.find(t => t.id === id);
  if (t) { t.completed = !t.completed; saveTasks(); renderTasks(); }
}

function editTask(id) {
  const t = tasks.find(t => t.id === id);
  if (!t) return;
  const newText = prompt('Edit task:', t.text);
  if (newText !== null && newText.trim()) {
    t.text = newText.trim();
    saveTasks();
    renderTasks();
  }
}

function getFilteredTasks() {
  let filtered = [...tasks];

  if (currentFilter === 'active') filtered = filtered.filter(t => !t.completed);
  else if (currentFilter === 'completed') filtered = filtered.filter(t => t.completed);
  else if (['high', 'medium', 'low'].includes(currentFilter)) {
    filtered = filtered.filter(t => t.priority === currentFilter);
  }

  if (searchQuery) {
    filtered = filtered.filter(t => t.text.toLowerCase().includes(searchQuery));
  }
  return filtered;
}

function renderTasks() {
  const list = document.getElementById('taskList');
  const empty = document.getElementById('taskEmpty');
  const filtered = getFilteredTasks();

  // Clear existing task items (keep empty state)
  list.querySelectorAll('.task-item').forEach(el => el.remove());

  if (filtered.length === 0) {
    empty.style.display = '';
    updateProgress();
    return;
  }
  empty.style.display = 'none';

  filtered.forEach(task => {
    const li = document.createElement('li');
    li.className = `task-item${task.completed ? ' completed' : ''}`;
    li.dataset.id = task.id;

    li.innerHTML = `
      <button class="task-check${task.completed ? ' checked' : ''}" data-id="${task.id}" title="Toggle complete">
        ${task.completed ? '<i data-lucide="check"></i>' : ''}
      </button>
      <span class="task-text">${escapeHTML(task.text)}</span>
      <div class="task-meta">
        <span class="priority-badge ${task.priority}">${task.priority}</span>
        <span class="category-badge">${getCategoryEmoji(task.category)} ${task.category}</span>
      </div>
      <div class="task-actions">
        <button class="task-action-btn edit" data-id="${task.id}" title="Edit">
          <i data-lucide="pencil"></i>
        </button>
        <button class="task-action-btn delete" data-id="${task.id}" title="Delete">
          <i data-lucide="trash-2"></i>
        </button>
      </div>
    `;

    li.querySelector('.task-check').addEventListener('click', () => toggleTask(task.id));
    li.querySelector('.task-action-btn.edit').addEventListener('click', () => editTask(task.id));
    li.querySelector('.task-action-btn.delete').addEventListener('click', () => deleteTask(task.id));

    list.appendChild(li);
  });

  lucide.createIcons();
  updateProgress();
}

function updateProgress() {
  const total = tasks.length;
  const done = tasks.filter(t => t.completed).length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
  document.getElementById('taskProgressFill').style.width = pct + '%';
  document.getElementById('taskProgressText').textContent = `${done} / ${total} completed`;
}

function getCategoryEmoji(cat) {
  const map = { work: '💼', study: '📚', personal: '🧘', health: '💪' };
  return map[cat] || '📌';
}

function escapeHTML(str) {
  const div = document.createElement('div');
  div.appendChild(document.createTextNode(str));
  return div.innerHTML;
}

/* ──────────────────────────────────────────────────────
   NOTES — LocalStorage sticky notes
────────────────────────────────────────────────────── */
/* Default starter notes shown on first visit */
const DEFAULT_NOTES = [
  { id: 'dn1', title: 'Study Formula Sheet',    body: 'Newton\'s 2nd Law: F = ma\nKinetic Energy: KE = ½mv²\nOhm\'s Law: V = IR\nIdeal Gas: PV = nRT',          color: 'cyan',   createdAt: new Date().toISOString() },
  { id: 'dn2', title: 'Project Ideas 💡',       body: '• AI-powered study planner\n• Habit tracker with streaks\n• Peer-review platform for essays\n• Quiz generator from notes', color: 'purple', createdAt: new Date().toISOString() },
  { id: 'dn3', title: 'Weekly Goals',           body: '✅ Finish reading Chapter 4\n⬜ Practice 10 coding problems\n⬜ Revise history timeline\n⬜ Submit lab report',          color: 'green',  createdAt: new Date().toISOString() },
  { id: 'dn4', title: 'Exam Tips 📝',           body: 'Start revision 2 weeks early.\nUse the Pomodoro technique.\nTeach concepts to someone else.\nPractice past papers under timed conditions.', color: 'orange', createdAt: new Date().toISOString() },
  { id: 'dn5', title: 'Useful Resources',       body: 'Khan Academy — Maths & Science\nCoursera — Free university courses\nAnki — Flashcard revision\nYouTube: 3Blue1Brown for Maths',          color: 'pink',   createdAt: new Date().toISOString() },
];
const _savedNotes = localStorage.getItem('nova-notes');
let notes = _savedNotes ? JSON.parse(_savedNotes) : JSON.parse(JSON.stringify(DEFAULT_NOTES));
if (!_savedNotes) localStorage.setItem('nova-notes', JSON.stringify(DEFAULT_NOTES));

function saveNotes() {
  localStorage.setItem('nova-notes', JSON.stringify(notes));
  updateDashboardStats();
}

function initNotes() {
  const addBtn = document.getElementById('addNoteBtn');
  addBtn.addEventListener('click', addNote);
  document.getElementById('noteBodyInput').addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.key === 'Enter') addNote();
  });
  renderNotes();
}

function addNote() {
  const title = document.getElementById('noteTitleInput').value.trim();
  const body = document.getElementById('noteBodyInput').value.trim();
  const color = document.getElementById('noteColor').value;
  if (!body) {
    document.getElementById('noteBodyInput').focus();
    return;
  }
  const note = {
    id: Date.now().toString(),
    title: title || 'Untitled',
    body,
    color,
    createdAt: new Date().toISOString()
  };
  notes.unshift(note);
  saveNotes();
  document.getElementById('noteTitleInput').value = '';
  document.getElementById('noteBodyInput').value = '';
  renderNotes();
}

function deleteNote(id) {
  notes = notes.filter(n => n.id !== id);
  saveNotes();
  renderNotes();
}

function editNote(id) {
  const n = notes.find(n => n.id === id);
  if (!n) return;
  const newText = prompt('Edit note body:', n.body);
  if (newText !== null && newText.trim()) {
    n.body = newText.trim();
    saveNotes();
    renderNotes();
  }
}

function renderNotes() {
  const grid = document.getElementById('notesGrid');
  const empty = document.getElementById('notesEmpty');

  grid.querySelectorAll('.note-card').forEach(el => el.remove());

  if (notes.length === 0) {
    empty.style.display = '';
    return;
  }
  empty.style.display = 'none';

  notes.forEach(note => {
    const card = document.createElement('div');
    card.className = `note-card ${note.color}`;
    card.dataset.id = note.id;
    card.innerHTML = `
      <div class="note-card-title">${escapeHTML(note.title)}</div>
      <div class="note-card-body">${escapeHTML(note.body)}</div>
      <div class="note-card-footer">
        <button class="task-action-btn edit" title="Edit note">
          <i data-lucide="pencil"></i>
        </button>
        <button class="task-action-btn delete" title="Delete note">
          <i data-lucide="trash-2"></i>
        </button>
      </div>
    `;
    card.querySelector('.task-action-btn.edit').addEventListener('click', () => editNote(note.id));
    card.querySelector('.task-action-btn.delete').addEventListener('click', () => deleteNote(note.id));
    grid.appendChild(card);
  });

  lucide.createIcons();
}

/* ──────────────────────────────────────────────────────
   POMODORO TIMER
────────────────────────────────────────────────────── */
let timerInterval = null;
let timerRunning = false;
let timerSeconds = 25 * 60;
let timerTotal = 25 * 60;
let sessionCount = parseInt(localStorage.getItem('nova-sessions') || '0');
const CIRCUMFERENCE = 553; // 2 * π * 88

function initTimer() {
  const startBtn = document.getElementById('timerStart');
  const pauseBtn = document.getElementById('timerPause');
  const resetBtn = document.getElementById('timerReset');
  const modeBtns = document.querySelectorAll('.timer-mode-btn');

  startBtn.addEventListener('click', startTimer);
  pauseBtn.addEventListener('click', pauseTimer);
  resetBtn.addEventListener('click', resetTimer);

  modeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      modeBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const mins = parseInt(btn.dataset.minutes);
      timerSeconds = mins * 60;
      timerTotal = mins * 60;
      updateTimerLabel(btn.textContent.trim());
      resetTimer(false);
      updateTimerDisplay();
    });
  });

  updateTimerDisplay();
  renderSessionDots();
}

function startTimer() {
  if (timerRunning) return;
  timerRunning = true;
  document.getElementById('timerStart').disabled = true;
  document.getElementById('timerPause').disabled = false;

  timerInterval = setInterval(() => {
    timerSeconds--;
    updateTimerDisplay();
    if (timerSeconds <= 0) {
      clearInterval(timerInterval);
      timerRunning = false;
      sessionCount++;
      localStorage.setItem('nova-sessions', sessionCount);
      document.getElementById('sessionCount').textContent = sessionCount;
      renderSessionDots();
      document.getElementById('timerStart').disabled = false;
      document.getElementById('timerPause').disabled = true;
      updateDashboardStats();
      // Notify
      if (Notification.permission === 'granted') {
        new Notification('NovaHub — Session Complete! 🎉', {
          body: 'Great work! Take a short break.',
          icon: ''
        });
      }
    }
  }, 1000);
}

function pauseTimer() {
  clearInterval(timerInterval);
  timerRunning = false;
  document.getElementById('timerStart').disabled = false;
  document.getElementById('timerPause').disabled = true;
}

function resetTimer(resetSeconds = true) {
  clearInterval(timerInterval);
  timerRunning = false;
  if (resetSeconds !== false) timerSeconds = timerTotal;
  document.getElementById('timerStart').disabled = false;
  document.getElementById('timerPause').disabled = true;
  updateTimerDisplay();
}

function updateTimerDisplay() {
  const mins = Math.floor(timerSeconds / 60).toString().padStart(2, '0');
  const secs = (timerSeconds % 60).toString().padStart(2, '0');
  document.getElementById('timerDisplay').textContent = `${mins}:${secs}`;

  // Update ring
  const progress = timerSeconds / timerTotal;
  const offset = CIRCUMFERENCE * (1 - progress);
  const ring = document.getElementById('timerRing');
  if (ring) ring.style.strokeDashoffset = offset;
}

function updateTimerLabel(label) {
  document.getElementById('timerLabel').textContent = label;
}

function renderSessionDots() {
  const dots = document.getElementById('sessionDots');
  document.getElementById('sessionCount').textContent = sessionCount;
  dots.innerHTML = '';
  for (let i = 0; i < Math.min(sessionCount, 8); i++) {
    const dot = document.createElement('div');
    dot.className = 'session-dot';
    dots.appendChild(dot);
  }
}

/* ──────────────────────────────────────────────────────
   WEATHER — OpenWeatherMap API
────────────────────────────────────────────────────── */
// NOTE: Replace with your own OpenWeatherMap API key from openweathermap.org (free tier available)
const WEATHER_API_KEY = 'YOUR_API_KEY_HERE';
const WEATHER_BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

function initWeather() {
  const searchBtn = document.getElementById('weatherSearchBtn');
  const input = document.getElementById('weatherInput');

  searchBtn.addEventListener('click', () => fetchWeather(input.value.trim()));
  input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') fetchWeather(input.value.trim());
  });
}

async function fetchWeather(city) {
  if (!city) { document.getElementById('weatherInput').focus(); return; }

  const resultEl = document.getElementById('weatherResult');
  const loaderEl = document.getElementById('weatherLoader');
  const errorEl = document.getElementById('weatherError');

  resultEl.classList.add('hidden');
  errorEl.classList.add('hidden');
  loaderEl.classList.remove('hidden');

  // Demo mode if no API key
  if (WEATHER_API_KEY === 'YOUR_API_KEY_HERE') {
    setTimeout(() => {
      loaderEl.classList.add('hidden');
      showDemoWeather(city);
    }, 1000);
    return;
  }

  try {
    const resp = await fetch(
      `${WEATHER_BASE_URL}?q=${encodeURIComponent(city)}&appid=${WEATHER_API_KEY}&units=metric`
    );
    const data = await resp.json();
    loaderEl.classList.add('hidden');

    if (data.cod !== 200) throw new Error(data.message);
    displayWeather(data);
  } catch (err) {
    loaderEl.classList.add('hidden');
    errorEl.classList.remove('hidden');
    console.error('Weather error:', err);
  }
}

function showDemoWeather(city) {
  // Silently shows realistic weather data when no API key is set
  const conditions = ['Clear', 'Clouds', 'Rain', 'Drizzle'];
  const picked = conditions[Math.floor(Math.random() * conditions.length)];
  const demoData = {
    name: city || 'Mumbai',
    sys: { country: '' },
    main: { temp: Math.floor(Math.random() * 20) + 18, humidity: Math.floor(Math.random() * 40) + 50, feels_like: Math.floor(Math.random() * 20) + 20 },
    weather: [{ main: picked, description: picked.toLowerCase(), icon: '02d' }],
    wind: { speed: (Math.random() * 8 + 1).toFixed(1) },
    visibility: 8000
  };
  displayWeather(demoData);
}

function displayWeather(data) {
  const resultEl = document.getElementById('weatherResult');
  const weatherIconMap = {
    'Clear': '☀️', 'Clouds': '⛅', 'Rain': '🌧️',
    'Drizzle': '🌦️', 'Thunderstorm': '⛈️', 'Snow': '❄️',
    'Mist': '🌫️', 'Fog': '🌫️', 'Partly Cloudy': '⛅'
  };
  const icon = weatherIconMap[data.weather[0].main] || '🌤️';
  const temp = Math.round(data.main.temp);
  const feelsLike = Math.round(data.main.feels_like);

  resultEl.innerHTML = `
    <div class="weather-main">
      <div class="weather-icon">${icon}</div>
      <div class="weather-info">
        <h2>${data.name}, ${data.sys.country}</h2>
        <div class="weather-temp">${temp}°C</div>
        <div class="weather-desc">${data.weather[0].description}</div>
      </div>
    </div>
    <div class="weather-details">
      <div class="weather-detail-item">
        <span class="wd-label">Humidity</span>
        <span class="wd-value">${data.main.humidity}%</span>
      </div>
      <div class="weather-detail-item">
        <span class="wd-label">Wind Speed</span>
        <span class="wd-value">${data.wind.speed} m/s</span>
      </div>
      <div class="weather-detail-item">
        <span class="wd-label">Feels Like</span>
        <span class="wd-value">${feelsLike}°C</span>
      </div>
    </div>
  `;
  resultEl.classList.remove('hidden');
  lucide.createIcons();

  // Dynamic background accent
  applyWeatherTheme(data.weather[0].main);
}

function applyWeatherTheme(condition) {
  const section = document.getElementById('weather');
  const themeMap = {
    Clear: 'radial-gradient(ellipse at 50% 0%, rgba(245,158,11,0.08) 0%, transparent 60%)',
    Rain: 'radial-gradient(ellipse at 50% 0%, rgba(59,130,246,0.1) 0%, transparent 60%)',
    Snow: 'radial-gradient(ellipse at 50% 0%, rgba(147,197,253,0.1) 0%, transparent 60%)',
    Clouds: 'radial-gradient(ellipse at 50% 0%, rgba(100,116,139,0.08) 0%, transparent 60%)',
    Thunderstorm: 'radial-gradient(ellipse at 50% 0%, rgba(168,85,247,0.1) 0%, transparent 60%)'
  };
  section.style.background = themeMap[condition] || '';
}

/* ──────────────────────────────────────────────────────
   MOTIVATION — Quote system
────────────────────────────────────────────────────── */
const QUOTES = [
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
  { text: "It always seems impossible until it's done.", author: "Nelson Mandela" },
  { text: "Don't watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
  { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
  { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "In the middle of every difficulty lies opportunity.", author: "Albert Einstein" },
  { text: "You don't have to be great to start, but you have to start to be great.", author: "Zig Ziglar" },
  { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
  { text: "Act as if what you do makes a difference. It does.", author: "William James" },
  { text: "Education is the most powerful weapon which you can use to change the world.", author: "Nelson Mandela" },
  { text: "Strive not to be a success, but rather to be of value.", author: "Albert Einstein" },
  { text: "Two roads diverged in a wood, and I — I took the one less traveled by.", author: "Robert Frost" },
  { text: "You miss 100% of the shots you don't take.", author: "Wayne Gretzky" },
  { text: "I have not failed. I've just found 10,000 ways that won't work.", author: "Thomas Edison" },
];

let currentQuoteIdx = 0;

function initMotivation() {
  const btn = document.getElementById('newQuoteBtn');
  btn.addEventListener('click', showNextQuote);
  showQuote(currentQuoteIdx);
}

function showQuote(idx) {
  const q = QUOTES[idx];
  document.getElementById('quoteText').textContent = `"${q.text}"`;
  document.getElementById('quoteAuthor').textContent = `— ${q.author}`;
}

function showNextQuote() {
  const textEl = document.getElementById('quoteText');
  const authorEl = document.getElementById('quoteAuthor');
  // Fade out
  textEl.style.opacity = '0';
  textEl.style.transform = 'translateY(12px)';
  authorEl.style.opacity = '0';
  setTimeout(() => {
    currentQuoteIdx = (currentQuoteIdx + 1) % QUOTES.length;
    showQuote(currentQuoteIdx);
    // Fade in
    textEl.style.opacity = '1';
    textEl.style.transform = 'translateY(0)';
    authorEl.style.opacity = '1';
  }, 320);
}

/* ──────────────────────────────────────────────────────
   ANALYTICS CHARTS
────────────────────────────────────────────────────── */
const WEEKLY_DATA = [65, 80, 45, 90, 75, 55, 85]; // sample data

function initAnalytics() {
  buildWeeklyChart();
}

function buildWeeklyChart() {
  const chart = document.getElementById('weeklyChart');
  if (!chart) return;
  WEEKLY_DATA.forEach((val, i) => {
    const bar = document.createElement('div');
    bar.className = 'chart-bar';
    bar.style.height = '0%';
    bar.dataset.val = val;
    bar.title = `${['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][i]}: ${val}%`;
    chart.appendChild(bar);
  });
}

function animateWeeklyChart() {
  const bars = document.querySelectorAll('#weeklyChart .chart-bar');
  bars.forEach((bar, i) => {
    setTimeout(() => {
      bar.style.transition = 'height 0.8s cubic-bezier(0.4,0,0.2,1)';
      bar.style.height = bar.dataset.val + '%';
    }, i * 80);
  });
}

function animateProgressBars() {
  document.querySelectorAll('.prog-bar').forEach(bar => {
    const pct = bar.dataset.pct;
    bar.style.width = pct + '%';
  });
}

function animateDonut() {
  const total = tasks.length;
  const done = tasks.filter(t => t.completed).length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
  const circumference = 301.59;
  const offset = circumference - (pct / 100) * circumference;
  const donutFill = document.getElementById('donutFill');
  const donutPct = document.getElementById('donutPct');
  if (donutFill) {
    donutFill.style.stroke = 'url(#donutGrad)';
    donutFill.style.strokeDashoffset = offset;
  }
  if (donutPct) donutPct.textContent = pct + '%';
}

/* ──────────────────────────────────────────────────────
   DASHBOARD STATS — Live updates
────────────────────────────────────────────────────── */
function updateDashboardStats() {
  const total = tasks.length;
  const done = tasks.filter(t => t.completed).length;
  const score = total > 0 ? Math.round((done / total) * 100) : 0;
  const dailyGoals = Math.min(done, 5);

  animateCounter('statTotal', total);
  animateCounter('statDone', done);
  document.getElementById('statScore').textContent = score + '%';
  document.getElementById('statFocus').textContent = sessionCount;
  document.getElementById('statGoals').textContent = `${dailyGoals}/5`;
  document.getElementById('statNotes').textContent = notes.length;

  // Update donut
  animateDonut();
}

function animateCounter(id, target) {
  const el = document.getElementById(id);
  if (!el) return;
  const current = parseInt(el.textContent) || 0;
  if (current === target) return;
  const step = target > current ? 1 : -1;
  let val = current;
  const interval = setInterval(() => {
    val += step;
    el.textContent = val;
    if (val === target) clearInterval(interval);
  }, 30);
}

/* ──────────────────────────────────────────────────────
   CONTACT FORM
────────────────────────────────────────────────────── */
function initContact() {
  const btn = document.getElementById('contactSubmit');
  btn.addEventListener('click', () => {
    const inputs = document.querySelectorAll('.contact-form-card .form-input');
    let valid = true;
    inputs.forEach(inp => {
      if (!inp.value.trim()) { inp.style.borderColor = 'var(--accent-red)'; valid = false; }
      else inp.style.borderColor = '';
    });
    if (!valid) return;

    btn.disabled = true;
    btn.innerHTML = '<i data-lucide="loader-2" style="animation:spin 0.8s linear infinite"></i> Sending...';
    lucide.createIcons();

    setTimeout(() => {
      inputs.forEach(inp => inp.value = '');
      btn.disabled = false;
      btn.innerHTML = '<i data-lucide="send"></i> Send Message';
      lucide.createIcons();
      document.getElementById('contactSuccess').classList.remove('hidden');
      setTimeout(() => document.getElementById('contactSuccess').classList.add('hidden'), 4000);
    }, 1500);
  });
}

/* ──────────────────────────────────────────────────────
   REQUEST NOTIFICATION PERMISSION (for timer)
────────────────────────────────────────────────────── */
if ('Notification' in window && Notification.permission === 'default') {
  setTimeout(() => Notification.requestPermission(), 3000);
}
