const JGS = {
  name: 'JGS Group of Institutes',
  phone: '+91 22 4890 1100',
  whatsapp: '+91 98200 01100',
  email: 'admissions@jgsinstitutes.edu.in',
  address: 'Andheri East, Mumbai, Maharashtra 400069',
  canonicalBase: 'https://www.jgsinstitutes.edu.in/'
};

const navItems = [
  ['Home', 'index.html'],
  ['About', 'about.html'],
  ['Programs', 'programs.html'],
  ['Placements', 'placements.html'],
  ['Achievements', 'achievements.html'],
  ['Gallery', 'gallery.html'],
  ['Contact', 'contact.html']
];

function currentPage() {
  return location.pathname.split('/').pop() || 'index.html';
}

function whatsappUrl(message) {
  return `https://wa.me/${JGS.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
}

function injectShell() {
  const active = currentPage();
  const header = document.createElement('header');
  header.className = 'site-header';
  header.innerHTML = `
    <a class="skip-link" href="#main">Skip to content</a>
    <div class="announcement">
      <span>Admissions Open for AY 2026-27 - B.Tech, Intermediate & School | Limited seats available</span>
      <strong data-global-countdown>Calculating...</strong>
    </div>
    <nav class="navbar" aria-label="Main navigation">
      <a class="brand" href="index.html" aria-label="JGS Group of Institutes home">
        <span class="brand-mark">JGS</span>
        <span><strong>JGS Group</strong><small>Andheri East, Mumbai</small></span>
      </a>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-menu">Menu</button>
      <div class="site-menu" id="site-menu">
        <div class="nav-links">
          ${navItems.map(([label, href]) => `<a class="${active === href ? 'active' : ''}" href="${href}">${label}</a>`).join('')}
        </div>
        <div class="action-links">
          <a class="apply-mini" href="admissions.html">Apply Now</a>
        </div>
        <div class="mobile-groups">
          <strong>Explore</strong>
          <a href="index.html">Home</a><a href="about.html">About</a><a href="programs.html">Programs</a><a href="campus.html">Campus</a><a href="placements.html">Placements</a><a href="gallery.html">Gallery</a><a href="contact.html">Contact</a>
        </div>
      </div>
    </nav>
    <div class="trustbar">
      <span>AICTE Approved</span><span>Affiliated to University of Mumbai</span><span>DTE Maharashtra Recognised</span><span>Estd. 2005</span>
    </div>`;
  document.body.prepend(header);

  const footer = document.createElement('footer');
  footer.className = 'site-footer';
  footer.innerHTML = `
    <div class="footer-trust">
      <span>AICTE Approved</span><span>University of Mumbai</span><span>NAAC A++</span><span>DTE Maharashtra</span>
    </div>
    <div class="footer-grid">
      <div><h2>About JGS</h2><p>JGS Group of Institutes is a Mumbai-based KG to PG learning community with modern labs, placement support, and clear admission counselling.</p><div class="socials"><a href="#">Instagram</a><a href="#">LinkedIn</a><a href="#">YouTube</a><a href="#">Facebook</a></div></div>
      <div><h2>Quick Links</h2><a href="about.html">About</a><a href="admissions.html">Admissions</a><a href="placements.html">Placements</a><a href="achievements.html">Achievements</a><a href="contact.html">Contact</a></div>
      <div><h2>Programs</h2><a href="programs.html">School</a><a href="programs.html#intermediate">Intermediate</a><a href="programs.html#btech">B.Tech</a><a href="programs.html#fees">Fee Structure</a></div>
      <div><h2>Support</h2><a href="contact.html">Contact Admissions</a><a href="admissions.html">Apply Now</a><a href="privacy.html">Privacy Policy</a><a href="privacy.html#terms">Terms of Use</a></div>
    </div>
    <p class="copyright">Copyright &copy; 2026 JGS Group of Institutes.</p>`;
  document.body.append(footer);

  const bottom = document.createElement('nav');
  bottom.className = 'mobile-bottom';
  bottom.setAttribute('aria-label', 'Mobile quick actions');
  bottom.innerHTML = '<a href="index.html">Home</a><a href="programs.html">Courses</a><a href="contact.html">Contact</a><a href="admissions.html">Apply</a>';
  document.body.append(bottom);

  const whatsapp = document.createElement('a');
  whatsapp.className = 'floating-whatsapp';
  whatsapp.href = whatsappUrl('Hello JGS, I want admission counselling.');
  whatsapp.target = '_blank';
  whatsapp.rel = 'noopener';
  whatsapp.setAttribute('aria-label', 'Chat with JGS on WhatsApp');
  whatsapp.innerHTML = '<span>WhatsApp</span><strong>Chat</strong>';
  document.body.append(whatsapp);
}

function initMenu() {
  const button = document.querySelector('.menu-toggle');
  const menu = document.querySelector('.site-menu');
  if (!button || !menu) return;
  button.addEventListener('click', () => {
    const open = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!open));
    menu.classList.toggle('open', !open);
  });
}

function initCountdowns() {
  const deadline = new Date('2026-06-30T23:59:59+05:30').getTime();
  const render = () => {
    const diff = Math.max(0, deadline - Date.now());
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const minutes = Math.floor((diff % 3600000) / 60000);
    document.querySelectorAll('[data-global-countdown], [data-countdown]').forEach((node) => {
      node.textContent = `${days}d ${hours}h ${minutes}m left`;
    });
  };
  render();
  setInterval(render, 60000);
}

function initCounters() {
  document.querySelectorAll('[data-count]').forEach((node) => {
    const end = Number(node.dataset.count);
    let current = 0;
    const step = Math.max(1, Math.ceil(end / 60));
    const timer = setInterval(() => {
      current += step;
      if (current >= end) {
        current = end;
        clearInterval(timer);
      }
      node.textContent = current.toLocaleString('en-IN');
    }, 24);
  });
}

function toast(message) {
  let node = document.querySelector('.toast');
  if (!node) {
    node = document.createElement('div');
    node.className = 'toast';
    document.body.append(node);
  }
  node.textContent = message;
  node.classList.add('show');
  setTimeout(() => node.classList.remove('show'), 2600);
}

function makeRef(prefix) {
  const stamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `${prefix}-${stamp}-${random}`;
}

async function postIfConfigured(path, payload) {
  if (!window.JGS_API_BASE) return { skipped: true };
  const response = await fetch(`${window.JGS_API_BASE}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!response.ok) throw new Error('Submission failed');
  return response.json();
}

function bindStorageForm(selector, options) {
  const form = document.querySelector(selector);
  const result = document.querySelector(options.resultSelector);
  if (!form || !result) return;
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    const reference = makeRef(options.prefix);
    const payload = { ...data, reference, submittedAt: new Date().toISOString() };
    const stored = JSON.parse(localStorage.getItem(options.storageKey) || '[]');
    stored.push(payload);
    localStorage.setItem(options.storageKey, JSON.stringify(stored));
    try {
      await postIfConfigured(options.apiPath, payload);
    } catch (error) {
      payload.apiWarning = error.message;
    }
    const message = `${options.whatsappLead} Reference: ${reference}. Name: ${data.name || data.fullName || 'Applicant'}`;
    result.hidden = false;
    result.innerHTML = `<h3>Reference generated: ${reference}</h3><p>We have saved your details. Our admissions team will contact you shortly.</p><a class="btn gold" href="${whatsappUrl(message)}" target="_blank" rel="noopener">Continue on WhatsApp</a>`;
    form.reset();
    result.focus();
    toast(`Reference ${reference} generated`);
  });
}

function initTabs() {
  document.querySelectorAll('[data-tabs]').forEach((wrap) => {
    const buttons = wrap.querySelectorAll('[data-tab]');
    const panels = wrap.querySelectorAll('[data-panel]');
    buttons.forEach((button) => button.addEventListener('click', () => {
      buttons.forEach((b) => b.classList.toggle('active', b === button));
      panels.forEach((panel) => panel.hidden = panel.dataset.panel !== button.dataset.tab);
    }));
  });
}

function initCopyAddress() {
  document.querySelectorAll('[data-copy-address]').forEach((button) => {
    button.addEventListener('click', async () => {
      await navigator.clipboard.writeText(JGS.address);
      toast('Address copied');
    });
  });
}

function initRevealMotion() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.body.classList.add('motion-ready');
  const targets = document.querySelectorAll('.section, .hero-content, .card, .image-tile, .stat, .media-card, .split img, .split video, table');
  targets.forEach((target) => target.classList.add('reveal'));
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.12 });
  targets.forEach((target) => observer.observe(target));
}

function initSliders() {
  document.querySelectorAll('[data-slider]').forEach((slider) => {
    const slides = [...slider.querySelectorAll('.slide')];
    const dots = slider.querySelector('.slider-dots');
    const prev = slider.querySelector('[data-slider-prev]');
    const next = slider.querySelector('[data-slider-next]');
    if (!slides.length || !dots) return;
    let index = 0;
    let timer;

    slides.forEach((_, dotIndex) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.setAttribute('aria-label', `Show slide ${dotIndex + 1}`);
      button.addEventListener('click', () => show(dotIndex));
      dots.append(button);
    });

    const dotButtons = [...dots.querySelectorAll('button')];

    function show(nextIndex) {
      index = (nextIndex + slides.length) % slides.length;
      slides.forEach((slide, slideIndex) => slide.classList.toggle('active', slideIndex === index));
      dotButtons.forEach((dot, dotIndex) => dot.classList.toggle('active', dotIndex === index));
      window.clearInterval(timer);
      timer = window.setInterval(() => show(index + 1), 5200);
    }

    prev?.addEventListener('click', () => show(index - 1));
    next?.addEventListener('click', () => show(index + 1));
    show(0);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  injectShell();
  initMenu();
  initCountdowns();
  initCounters();
  initTabs();
  initCopyAddress();
  initRevealMotion();
  initSliders();
});
