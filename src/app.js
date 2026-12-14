import { getLinks } from './data/links.js';

const ALL = 'הכול';
const THEME_KEY = 'theme';
const COPIED_MS = 2000;

const state = {
  links: [],
  query: '',
  category: ALL,
};

const els = {
  search: document.getElementById('search-input'),
  filters: document.getElementById('filters'),
  links: document.getElementById('links'),
  status: document.getElementById('status'),
  themeToggle: document.getElementById('theme-toggle'),
};

/* ---------- Theme ---------- */

function readSavedTheme() {
  try {
    return localStorage.getItem(THEME_KEY);
  } catch {
    return null;
  }
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const isDark = theme === 'dark';
  els.themeToggle.setAttribute('aria-pressed', String(isDark));
  els.themeToggle.textContent = isDark ? 'מצב בהיר' : 'מצב כהה';
}

function initTheme() {
  const saved = readSavedTheme();
  const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches;
  applyTheme(saved === 'dark' || saved === 'light' ? saved : prefersDark ? 'dark' : 'light');

  els.themeToggle.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      /* storage unavailable – theme still applies for this visit */
    }
  });
}

/* ---------- Copy ---------- */

async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      /* fall through to legacy method */
    }
  }
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  }
  ta.remove();
  return ok;
}

const copyTimers = new WeakMap();

async function handleCopy(button, url) {
  const ok = await copyText(url);
  clearTimeout(copyTimers.get(button));
  button.textContent = ok ? 'הועתק' : 'ההעתקה נכשלה';
  button.classList.toggle('copied', ok);
  copyTimers.set(
    button,
    setTimeout(() => {
      button.textContent = 'העתק';
      button.classList.remove('copied');
    }, COPIED_MS),
  );
}

/* ---------- Rendering ---------- */

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

// Fill `node` with `text`, wrapping every case-insensitive match of `query` in <mark>.
function appendHighlighted(node, text, query) {
  const q = query.toLocaleLowerCase();
  const lower = text.toLocaleLowerCase();
  // Lowercasing can change string length for a few characters; skip highlighting then.
  if (!q || lower.length !== text.length) {
    node.textContent = text;
    return node;
  }
  let start = 0;
  let i = lower.indexOf(q);
  while (i !== -1) {
    if (i > start) node.append(text.slice(start, i));
    node.append(el('mark', null, text.slice(i, i + q.length)));
    start = i + q.length;
    i = lower.indexOf(q, start);
  }
  if (start < text.length) node.append(text.slice(start));
  return node;
}

function createCard(link, query) {
  const card = el('article', 'card');

  card.append(el('span', 'card-category', link.category));

  const title = el('h2', 'card-title');
  const a = appendHighlighted(el('a'), link.title, query);
  a.href = link.url;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  title.append(a);
  card.append(title);

  card.append(appendHighlighted(el('p', 'card-desc'), link.description, query));
  card.append(el('p', 'card-url', link.url));

  const copyBtn = el('button', 'copy-btn', 'העתק');
  copyBtn.type = 'button';
  copyBtn.setAttribute('aria-label', `העתקת הקישור ${link.title}`);
  copyBtn.addEventListener('click', () => handleCopy(copyBtn, link.url));
  card.append(copyBtn);

  return card;
}

function getFiltered() {
  const q = state.query.trim().toLocaleLowerCase();
  return state.links.filter((link) => {
    if (state.category !== ALL && link.category !== state.category) return false;
    if (!q) return true;
    return (
      link.title.toLocaleLowerCase().includes(q) ||
      link.description.toLocaleLowerCase().includes(q)
    );
  });
}

function renderLinks() {
  const filtered = getFiltered();
  const query = state.query.trim();
  els.links.replaceChildren(...filtered.map((link) => createCard(link, query)));
  if (filtered.length === 0) {
    els.links.append(el('p', 'empty', 'לא נמצאו קישורים מתאימים.'));
  }
  els.status.textContent = `מוצגים ${filtered.length} מתוך ${state.links.length} קישורים`;
}

function renderFilters() {
  const categories = [ALL, ...new Set(state.links.map((l) => l.category))];
  els.filters.replaceChildren(
    ...categories.map((cat) => {
      const btn = el('button', 'filter-btn', cat);
      btn.type = 'button';
      btn.setAttribute('aria-pressed', String(cat === state.category));
      btn.addEventListener('click', () => {
        state.category = cat;
        renderFilters();
        renderLinks();
      });
      return btn;
    }),
  );
}

/* ---------- Init ---------- */

async function init() {
  initTheme();

  els.search.addEventListener('input', () => {
    state.query = els.search.value;
    renderLinks();
  });

  els.status.textContent = 'טוען קישורים…';
  try {
    state.links = await getLinks();
  } catch (err) {
    console.error(err);
    els.status.textContent = 'טעינת הקישורים נכשלה. נסו לרענן את העמוד.';
    return;
  }

  renderFilters();
  renderLinks();
}

init();
