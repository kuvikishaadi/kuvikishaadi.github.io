// Edit these values to update the site.
const CONFIG = {
  countdownTo: '2027-01-26T16:30:00+05:30', // Barat Nikasi
  // "Call the family" buttons in the footer; contacts without a phone are hidden.
  contacts: [
    { name: 'Mr. Rajiv Saxena', phone: '+91 85073 82201' },
    { name: 'Mrs. Nutan Saxena', phone: '+91 62661 21460' },
  ],
  // "Add to Google Calendar" saves the wedding day; times are IST (YYYYMMDDTHHMMSS).
  calendar: {
    title: 'Kushagra & Chhavi · Shubh Vivah',
    start: '20270126T163000',
    end: '20270127T060000',
    location: 'Patna, Bihar',
    details: 'Tilakotsav: 23 Jan · Mandapam 10 AM & Sangeet 5 PM: 25 Jan · 26 Jan: Barat Nikasi 4:30 PM, Dwar Pujan 7:30 PM, Dinner 8 PM, Shubh Vivah at night. #KuviKiShaadi',
  },
};

const $ = (sel) => document.querySelector(sel);

/* Marigold toran (garland) across the top of the hero */
function buildToran() {
  const svg = $('#toran');
  const NS = 'http://www.w3.org/2000/svg';
  const add = (tag, attrs, parent = svg) => {
    const el = document.createElementNS(NS, tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    parent.appendChild(el);
    return el;
  };
  add('rect', { x: 0, y: 0, width: 1200, height: 6, fill: '#B8903F' });
  const swags = 8, w = 1200 / swags, sag = 70;
  for (let s = 0; s < swags; s++) {
    const x0 = s * w;
    for (let i = 0; i <= 12; i++) {
      const t = i / 12;
      const x = x0 + w * t;
      const y = 10 + sag * 4 * t * (1 - t);
      const g = add('g', { transform: `translate(${x.toFixed(1)} ${y.toFixed(1)})` });
      add('circle', { r: 7.5, fill: i % 2 ? '#F2A516' : '#E8731A' }, g);
      add('circle', { r: 3, fill: i % 2 ? '#D98A0B' : '#C65A10' }, g);
    }
    // Mango leaves at each joint
    const g = add('g', { transform: `translate(${x0} 8)` });
    add('path', { d: 'M0,0 C-8,14 -6,34 0,46 C6,34 8,14 0,0Z', fill: '#5F8A4E' }, g);
    add('path', { d: 'M0,4 V42', stroke: '#3F6534', 'stroke-width': 1 }, g);
    add('circle', { cy: 52, r: 5, fill: '#B8903F' }, g);
  }
}

/* Header appears after leaving the hero */
function initTopbar() {
  const bar = $('#topbar');
  const onScroll = () => bar.classList.toggle('show', window.scrollY > window.innerHeight * 0.6);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* Fade-in sections on scroll */
function initReveal() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
}

/* Falling rose petals */
function petalShower(count = 40) {
  const colors = ['#E98A96', '#F3B3B8', '#F2A516', '#E8731A', '#D95C6E'];
  for (let i = 0; i < count; i++) {
    const p = document.createElement('span');
    p.className = 'petal';
    p.style.left = `${Math.random() * 100}vw`;
    p.style.setProperty('--c', colors[i % colors.length]);
    p.style.setProperty('--t', `${2.5 + Math.random() * 2.5}s`);
    p.style.setProperty('--x', `${(Math.random() - 0.5) * 200}px`);
    p.style.setProperty('--r', `${360 + Math.random() * 540}deg`);
    p.style.animationDelay = `${Math.random() * 0.8}s`;
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 6000);
  }
}

/* Scratch-to-reveal card */
function initScratch() {
  const wrap = $('#scratch');
  const canvas = $('#scratchCanvas');
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  let drawing = false, done = false, moves = 0;

  function paint() {
    const r = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = r.width * dpr;
    canvas.height = r.height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const g = ctx.createLinearGradient(0, 0, r.width, r.height);
    g.addColorStop(0, '#C9A253');
    g.addColorStop(0.5, '#EBD299');
    g.addColorStop(1, '#B8903F');
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, r.width, r.height);
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    for (let i = 0; i < 70; i++) {
      ctx.beginPath();
      ctx.arc(Math.random() * r.width, Math.random() * r.height, Math.random() * 1.6, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--maroon').trim() || '#5B1A24';
    ctx.textAlign = 'center';
    ctx.font = '600 13px Montserrat, sans-serif';
    ctx.fillText('S C R A T C H   T O   R E V E A L', r.width / 2, r.height / 2 + 5);
    ctx.font = 'italic 22px "Cormorant Garamond", serif';
    ctx.fillText('the big day', r.width / 2, r.height / 2 - 22);
  }

  function reveal() {
    if (done) return;
    done = true;
    wrap.classList.add('revealed');
    $('#scratchHint').textContent = 'We can\u2019t wait to celebrate with you';
    petalShower();
  }

  function clearedRatio() {
    const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let clear = 0, total = 0;
    for (let i = 3; i < data.length; i += 64) {
      total++;
      if (data[i] === 0) clear++;
    }
    return clear / total;
  }

  function scratch(e) {
    if (!drawing || done) return;
    const r = canvas.getBoundingClientRect();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(e.clientX - r.left, e.clientY - r.top, 24, 0, Math.PI * 2);
    ctx.fill();
    if (++moves % 12 === 0 && clearedRatio() > 0.45) reveal();
  }

  canvas.addEventListener('pointerdown', (e) => { drawing = true; canvas.setPointerCapture(e.pointerId); scratch(e); });
  canvas.addEventListener('pointermove', scratch);
  canvas.addEventListener('pointerup', () => { drawing = false; if (!done && clearedRatio() > 0.45) reveal(); });
  canvas.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); reveal(); } });

  document.fonts.ready.then(paint);
  window.addEventListener('resize', () => { if (!done) paint(); });
}

/* Countdown to the wedding */
function initCountdown() {
  const target = new Date(CONFIG.countdownTo).getTime();
  const pad = (n) => String(n).padStart(2, '0');
  const tick = () => {
    const diff = target - Date.now();
    if (diff <= 0) {
      $('#countdownGrid').hidden = true;
      $('#countdownDone').hidden = false;
      clearInterval(timer);
      return;
    }
    $('#cd-days').textContent = Math.floor(diff / 864e5);
    $('#cd-hours').textContent = pad(Math.floor(diff / 36e5) % 24);
    $('#cd-mins').textContent = pad(Math.floor(diff / 6e4) % 60);
    $('#cd-secs').textContent = pad(Math.floor(diff / 1e3) % 60);
  };
  const timer = setInterval(tick, 1000);
  tick();
}

/* Google Calendar link for all events */
function gcalUrl({ title, start, end, location, details = '' }) {
  const q = new URLSearchParams({ action: 'TEMPLATE', text: title, dates: `${start}/${end}`, ctz: 'Asia/Kolkata', location, details });
  return `https://calendar.google.com/calendar/render?${q}`;
}

function initCalendar() {
  $('#gcalAll').href = gcalUrl(CONFIG.calendar);
}

const PHONE_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>';

function initLinks() {
  const withPhone = CONFIG.contacts.filter((c) => c.phone);
  if (!withPhone.length) return;
  const list = $('#callList');
  withPhone.forEach(({ name, phone }) => {
    const a = document.createElement('a');
    a.href = `tel:${phone.replace(/\s/g, '')}`;
    a.innerHTML = PHONE_ICON;
    a.append(`${name} · ${phone}`);
    list.appendChild(a);
  });
  $('#callBlock').hidden = false;
}

/* Background song: tries to start as soon as the page opens. Browsers block sound until the visitor's
   first tap, click or key press, so if blocked it starts on that first interaction instead. It loops, and the
   corner disc pauses or resumes it. The build drops the audio src when there's no music file. */
function initMusic() {
  const audio = $('#music');
  const btn = $('#musicBtn');
  if (!audio.getAttribute('src')) return () => {};
  const sync = () => {
    const on = !audio.paused;
    btn.classList.toggle('playing', on);
    btn.setAttribute('aria-label', on ? 'Pause wedding music' : 'Play wedding music');
  };
  audio.addEventListener('play', sync);
  audio.addEventListener('pause', sync);
  audio.addEventListener('error', () => { btn.hidden = true; });

  // Phones allow sound only on touchend/pointerup, so keep listening until play() actually succeeds.
  const FIRST = ['pointerdown', 'pointerup', 'touchend', 'keydown', 'click'];
  let waiting = true;
  const stopWaiting = () => {
    waiting = false;
    FIRST.forEach((e) => document.removeEventListener(e, onFirst, true));
  };
  const start = () => audio.play().then(stopWaiting).catch(sync);
  function onFirst(e) {
    if (!waiting) return;
    if (btn.contains(e.target)) { stopWaiting(); return; } // the disc handles its own click
    if (audio.paused) start();
  }
  FIRST.forEach((e) => document.addEventListener(e, onFirst, true));

  btn.addEventListener('click', () => {
    stopWaiting();
    if (audio.paused) audio.play().catch(sync);
    else audio.pause();
  });
  btn.hidden = false;
  start();
  return () => { if (waiting || !audio.paused) start(); };
}

/* Fine-line birds and golden petals released when the envelope opens */
function releaseFlyers(container) {
  const NS = 'http://www.w3.org/2000/svg';
  for (let i = 0; i < 26; i++) {
    const bird = i < 8;
    const svg = document.createElementNS(NS, 'svg');
    const use = document.createElementNS(NS, 'use');
    use.setAttribute('href', bird ? '#fbird' : '#fpetal');
    use.setAttribute('width', '100%');
    use.setAttribute('height', '100%');
    svg.appendChild(use);
    svg.classList.add('flyer');
    const dir = i % 2 ? 1 : -1;
    const dist = bird ? 38 + Math.random() * 20 : 15 + Math.random() * 35;
    svg.style.setProperty('--x', `${dir * dist}vw`);
    svg.style.setProperty('--y', `${-(bird ? 25 + Math.random() * 30 : Math.random() * 60 - 20)}vh`);
    svg.style.setProperty('--f', bird ? dir : 1);
    svg.style.setProperty('--r', bird ? `${-dir * 8}deg` : `${Math.random() * 540 - 270}deg`);
    svg.style.setProperty('--s', bird ? `${64 + Math.random() * 30}px` : `${12 + Math.random() * 12}px`);
    svg.style.setProperty('--t', `${2.2 + Math.random() * 1.4}s`);
    svg.style.setProperty('--delay', `${0.25 + Math.random() * 0.6}s`);
    container.appendChild(svg);
  }
}

/* Envelope intro: seal breaks, flap opens, card rises, site appears */
function initIntro(playMusic) {
  const intro = $('#intro');
  if (!intro || intro.hidden) return;
  const env = $('#env');
  // Instant jump (the page uses smooth scrolling) so the fading envelope reveals the top of the site.
  const jumpToTop = () => {
    const root = document.documentElement;
    root.style.scrollBehavior = 'auto';
    window.scrollTo(0, 0);
    root.style.scrollBehavior = '';
  };
  let opened = false;
  const open = () => {
    if (opened) return;
    opened = true;
    jumpToTop();
    intro.classList.add('open-1');
    playMusic();
    releaseFlyers(intro);
    // Full-screen phone layout holds the card on screen a little longer.
    const hold = intro.classList.contains('intro--full') ? 800 : 0;
    setTimeout(() => intro.classList.add('open-2'), 1100);
    setTimeout(() => intro.classList.add('open-3'), 2900 + hold);
    setTimeout(() => {
      intro.remove();
      document.body.classList.remove('intro-active');
      jumpToTop();
    }, 3800 + hold);
  };
  env.addEventListener('click', open);
  env.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
  });
}

buildToran();
initTopbar();
initReveal();
initScratch();
initCountdown();
initCalendar();
initLinks();
initIntro(initMusic());
