/* ================================================================
   SIMS – Sainath Institute of Medical Sciences
   JavaScript – All Interactive Features
================================================================ */
document.addEventListener('DOMContentLoaded', () => {
  initTopBar();
  initNavbar();
  initMobileMenu();
  initCOETabs();
  initCounters();
  initTestimonialSlider();
  initAppointmentForm();
  initScrollTop();
  initCallbackBubble();
  initModal();
  setMinDate();
  initSmoothScroll();
});

// ===== TOP BAR – hide on scroll =====
function initTopBar() {
  const topBar = document.getElementById('topBar');
  let lastY = 0;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y > 60 && y > lastY) {
      topBar.style.display = 'none';
    } else if (y < lastY && y < 60) {
      topBar.style.display = 'block';
    }
    lastY = y;
  }, { passive: true });
}

// ===== NAVBAR SCROLL SHADOW =====
function initNavbar() {
  const nav = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    nav.style.boxShadow = window.scrollY > 10 ? '0 2px 16px rgba(0,0,0,0.14)' : '';
  }, { passive: true });
}

// ===== MOBILE HAMBURGER =====
function initMobileMenu() {
  const btn = document.getElementById('hamburger');
  const links = document.getElementById('navLinks');
  if (!btn || !links) return;

  btn.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    const ss = btn.querySelectorAll('span');
    if (open) {
      ss[0].style.transform = 'rotate(45deg) translate(5px,5px)';
      ss[1].style.opacity = '0';
      ss[2].style.transform = 'rotate(-45deg) translate(5px,-5px)';
    } else {
      ss[0].style.transform = ss[2].style.transform = '';
      ss[1].style.opacity = '';
    }
  });

  // Close on outside
  document.addEventListener('click', e => {
    if (!btn.contains(e.target) && !links.contains(e.target)) {
      links.classList.remove('open');
    }
  });
}

// ===== COE TABS – Women & Child | Fertility =====
function initCOETabs() {
  const tabs = document.querySelectorAll('.coe-tab');
  const contents = document.querySelectorAll('.coe-tab-content');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-tab');
      tabs.forEach(t => t.classList.remove('active'));
      contents.forEach(c => c.classList.remove('active'));
      tab.classList.add('active');
      const content = document.getElementById('content-' + target);
      if (content) content.classList.add('active');
    });
  });
}

// ===== COUNTER ANIMATIONS (Stats Bar) =====
function initCounters() {
  const els = document.querySelectorAll('.stat-num[data-target]');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.done) {
        entry.target.dataset.done = '1';
        animateNum(entry.target);
      }
    });
  }, { threshold: 0.5 });
  els.forEach(el => io.observe(el));
}

function animateNum(el) {
  const target = +el.dataset.target;
  const dur = 2000;
  const step = target / (dur / 16);
  let cur = 0;
  const t = setInterval(() => {
    cur += step;
    if (cur >= target) {
      el.textContent = target >= 1000 ? target.toLocaleString('en-IN') : target;
      clearInterval(t);
    } else {
      el.textContent = Math.floor(cur) >= 1000
        ? Math.floor(cur).toLocaleString('en-IN')
        : Math.floor(cur);
    }
  }, 16);
}

// ===== TESTIMONIAL SLIDER =====
function initTestimonialSlider() {
  const track = document.getElementById('tTrack');
  const wrap = document.getElementById('testimonialsWrap');
  const dots = document.querySelectorAll('.t-dot');
  const prev = document.getElementById('tPrev');
  const next = document.getElementById('tNext');
  if (!track || !wrap) return;

  const cards = track.querySelectorAll('.t-card');
  const total = cards.length;
  let cur = 0, auto;

  const visible = () => (window.innerWidth <= 768 ? 1 : window.innerWidth <= 1100 ? 2 : 3);

  function goTo(i) {
    const v = visible();
    const max = total - v;
    cur = Math.max(0, Math.min(i, max));
    const ww = wrap.offsetWidth;
    const gap = 20;
    const cardW = (ww - gap * (v - 1)) / v;
    track.style.transform = `translateX(-${cur * (cardW + gap)}px)`;
    dots.forEach((d, idx) => d.classList.toggle('active', idx === cur));
  }

  prev?.addEventListener('click', () => { goTo(cur - 1); reset(); });
  next?.addEventListener('click', () => { goTo(cur + 1); reset(); });
  dots.forEach((d, i) => d.addEventListener('click', () => { goTo(i); reset(); }));

  function start() {
    auto = setInterval(() => {
      const v = visible();
      goTo(cur >= total - v ? 0 : cur + 1);
    }, 4500);
  }
  function reset() { clearInterval(auto); start(); }

  start();
  window.addEventListener('resize', () => goTo(cur));
}

// ===== APPOINTMENT FORM =====
function initAppointmentForm() {
  const form = document.getElementById('appointmentForm');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('appName').value.trim();
    const phone = document.getElementById('appPhone').value.trim().replace(/\s/g, '');
    const spec = document.getElementById('appSpecialty').value;
    const date = document.getElementById('appDate').value;

    if (!name || !phone || !spec || !date) {
      toast('Please fill all required fields.', true); return;
    }
    if (!/^[\+]?[0-9]{10,13}$/.test(phone)) {
      toast('Enter a valid phone number.', true); return;
    }

    const btn = document.getElementById('submitBtn');
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting…';
    btn.disabled = true;

    setTimeout(() => {
      btn.innerHTML = '<i class="fas fa-calendar-check"></i> Confirm Appointment';
      btn.disabled = false;
      form.reset();
      const modal = document.getElementById('successModal');
      if (modal) modal.classList.add('show');
    }, 1500);
  });
}

// ===== SCROLL TO TOP =====
function initScrollTop() {
  const btn = document.getElementById('scrollTopBtn');
  if (!btn) return;
  window.addEventListener('scroll', () => btn.classList.toggle('visible', window.scrollY > 500), { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// ===== CALLBACK BUBBLE =====
function initCallbackBubble() {
  const bubble = document.getElementById('callbackBubble');
  const close = document.getElementById('cbClose');
  if (!bubble) return;

  bubble.style.display = 'none';
  setTimeout(() => { bubble.style.display = 'flex'; }, 6000);

  close?.addEventListener('click', e => { e.stopPropagation(); bubble.style.display = 'none'; });
  bubble.addEventListener('click', () => {
    document.getElementById('appointment')?.scrollIntoView({ behavior: 'smooth' });
    bubble.style.display = 'none';
  });
}

// ===== MODAL =====
function initModal() {
  const modal = document.getElementById('successModal');
  const ok = document.getElementById('modalOk');
  ok?.addEventListener('click', () => modal?.classList.remove('show'));
  modal?.addEventListener('click', e => { if (e.target === modal) modal.classList.remove('show'); });
}

// ===== TOAST NOTIFICATION =====
function toast(msg, isError = false) {
  const old = document.querySelector('.sims-toast');
  if (old) old.remove();
  const el = document.createElement('div');
  el.className = 'sims-toast';
  el.style.cssText = `position:fixed;bottom:80px;left:50%;transform:translateX(-50%);
    background:${isError ? '#e53e3e' : '#1fab89'};color:#fff;padding:12px 22px;
    border-radius:50px;font-size:14px;font-weight:600;z-index:3000;
    box-shadow:0 4px 20px rgba(0,0,0,.2);animation:fadeIn .3s ease;white-space:nowrap;`;
  el.textContent = msg;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 3200);
}

// ===== SET MIN DATE =====
function setMinDate() {
  const d = document.getElementById('appDate');
  if (d) d.min = new Date().toISOString().split('T')[0];
}

// ===== SMOOTH SCROLL =====
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const href = a.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const offset = (document.getElementById('navbar')?.offsetHeight || 70) + 8;
        window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' });
        // Close mobile menu if open
        document.getElementById('navLinks')?.classList.remove('open');
      }
    });
  });
}
