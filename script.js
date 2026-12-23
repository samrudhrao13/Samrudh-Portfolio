// Lets CSS hide .reveal elements only when this script runs.
document.documentElement.classList.add('js');

// Mobile menu
const menuBtn = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');
if (menuBtn && navLinks) {
  menuBtn.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  }));
}

// Highlight the nav link for the section in view
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');
const tracked = [...navAnchors].map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
if (tracked.length) {
  const navObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      navAnchors.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  tracked.forEach(sec => navObserver.observe(sec));
}

// Fade sections in once as they enter the viewport
const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); revealObserver.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  reveals.forEach(el => revealObserver.observe(el));
} else {
  reveals.forEach(el => el.classList.add('in'));
}

// ===== GitHub contribution graph (live from GitHub, refreshed on every visit) =====
(function () {
  var grid = document.getElementById('gh-grid');
  var months = document.getElementById('gh-months');
  var totalEl = document.getElementById('gh-total');
  if (!grid || !months || !totalEl) return;

  // 2,230 -> "2k+", 3,480 -> "3k+", 640 -> "600+"
  function roundDown(n) {
    if (n >= 1000) return Math.floor(n / 1000) + 'k+';
    if (n >= 100) return (Math.floor(n / 100) * 100) + '+';
    return String(n);
  }

  function draw(days) {
    grid.textContent = '';
    months.textContent = '';
    var first = new Date(days[0].date + 'T00:00:00');
    for (var p = 0; p < first.getDay(); p++) { var pad = document.createElement('span'); pad.className = 'pad'; grid.appendChild(pad); }
    var lastMonth = -1;
    days.forEach(function (d, i) {
      var cell = document.createElement('span');
      cell.className = 'l' + d.level;
      grid.appendChild(cell);
      var dt = new Date(d.date + 'T00:00:00');
      var col = Math.floor((i + first.getDay()) / 7) + 1;
      if (dt.getMonth() !== lastMonth && dt.getDate() <= 7) {
        lastMonth = dt.getMonth();
        var m = document.createElement('span');
        m.textContent = dt.toLocaleString('en', { month: 'short' });
        m.style.gridColumn = col;
        months.appendChild(m);
      }
    });
    var cols = Math.ceil((days.length + first.getDay()) / 7);
    grid.style.gridTemplateColumns = months.style.gridTemplateColumns = 'repeat(' + cols + ', 1fr)';
  }

  function show(total, days) {
    totalEl.textContent = roundDown(total);
    if (days && days.length) draw(days);
  }

  var cached = null;
  try { cached = JSON.parse(localStorage.getItem('gh-contrib') || 'null'); } catch (e) {}
  if (cached) show(cached.total, cached.days);

  fetch('https://github-contributions-api.jogruber.de/v4/samrudhrao13?y=last')
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (data) {
      var total = data.total && data.total.lastYear;
      if (typeof total !== 'number' || !data.contributions || !data.contributions.length) throw new Error('bad data');
      show(total, data.contributions);
      try { localStorage.setItem('gh-contrib', JSON.stringify({ total: total, days: data.contributions })); } catch (e) {}
    })
    .catch(function () { if (!cached) totalEl.textContent = 'See GitHub'; });
})();
