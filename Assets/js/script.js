/* ============================================================
   script.js — Alisha Sen Portfolio
   Shared across all 4 pages: home.html, about.html,
   projects.html, contact.html
   ============================================================ */


/* ── THEME TOGGLE ──────────────────────────────────────────── */
(function applyTheme() {
  const saved = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
  const icon = document.getElementById('themeIcon');
  if (icon) icon.className = saved === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
})();

function toggleTheme() {
  const html   = document.documentElement;
  const isDark = html.getAttribute('data-theme') === 'dark';
  const next   = isDark ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
  const icon = document.getElementById('themeIcon');
  if (icon) icon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
}


/* ── MOBILE MENU ───────────────────────────────────────────── */
function toggleMobile() {
  const menu = document.getElementById('mobileMenu');
  if (menu) menu.classList.toggle('open');
}

document.addEventListener('click', function (e) {
  const menu      = document.getElementById('mobileMenu');
  const hamburger = document.getElementById('hamburger');
  if (menu && hamburger &&
      !menu.contains(e.target) && !hamburger.contains(e.target)) {
    menu.classList.remove('open');
  }
});


/* ── NAV SCROLL SHADOW ─────────────────────────────────────── */
window.addEventListener('scroll', function () {
  const nav = document.getElementById('mainNav');
  if (nav) {
    nav.style.boxShadow = window.scrollY > 20
      ? '0 4px 30px rgba(0,0,0,.2)'
      : 'none';
  }
});


/* ── SCROLL REVEAL ─────────────────────────────────────────── */
function initReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  elements.forEach(function (el) { observer.observe(el); });
}

document.addEventListener('DOMContentLoaded', initReveal);


/* ── CONTACT FORM ──────────────────────────────────────────── */
function submitForm() {
  const name    = document.getElementById('fname');
  const email   = document.getElementById('femail');
  const subject = document.getElementById('fsubject');
  const message = document.getElementById('fmessage');
  if (!name || !email || !subject || !message) return;
  if (!name.value.trim() || !email.value.trim() ||
      !subject.value.trim() || !message.value.trim()) {
    alert('Please fill in all fields before sending.');
    return;
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.value.trim())) {
    alert('Please enter a valid email address.');
    return;
  }
  const form    = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  if (form && success) {
    form.style.display    = 'none';
    success.style.display = 'block';
  }
  /*
    TO SEND REAL EMAILS — replace above with:

    const formData = new FormData();
    formData.append('name', name.value);
    formData.append('email', email.value);
    formData.append('subject', subject.value);
    formData.append('message', message.value);

    fetch('https://formspree.io/f/YOUR_FORM_ID', {
      method: 'POST', body: formData,
      headers: { 'Accept': 'application/json' }
    }).then(res => { if (res.ok) { show success state } });
  */
}


/* ── CV DOWNLOAD ───────────────────────────────────────────── */
function downloadCV() {
  /*
    To enable:
    1. Save your CV as "Alisha_Sen_CV.pdf" in the same folder
    2. Replace alert() with:

    const link = document.createElement('a');
    link.href = 'Alisha_Sen_CV.pdf';
    link.download = 'Alisha_Sen_CV.pdf';
    link.click();
  */
  alert('CV download coming soon!\nContact me at alishasen0307@gmail.com to request my CV.');
}
