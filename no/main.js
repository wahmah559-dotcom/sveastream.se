/* ─── SveaStream Main JS ─────────────────────────────────────────────────────── */

// ── Mobile menu ─────────────────────────────────────────────────────────────────
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

if (hamburger && mobileMenu) {
  hamburger.setAttribute('aria-controls', 'mobile-menu');
  hamburger.setAttribute('aria-expanded', 'false');
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', String(mobileMenu.classList.contains('open')));
  });
  document.addEventListener('click', e => {
    if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    }
  });
}

// ── Active nav link ──────────────────────────────────────────────────────────────
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(link => {
  const href = (link.getAttribute('href') || '').split('/').pop() || 'index.html';
  if (!link.href.includes("wa.me") && href === currentPage || (currentPage === '' && href === 'index.html')) {
    link.classList.add('active');
  }
});

// ── Back to top ──────────────────────────────────────────────────────────────────
const btt = document.getElementById('back-to-top');
if (btt) {
  window.addEventListener('scroll', () => {
    btt.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });
  btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// ── Scroll animations (fade-up, fade-left, fade-right, scale-in) with stagger ───
const animEls = document.querySelectorAll('.fade-up, .fade-left, .fade-right, .scale-in');
if (animEls.length && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    const visible = entries.filter(e => e.isIntersecting).map(e => e.target);
    visible.forEach((el, i) => {
      setTimeout(() => el.classList.add('visible'), i * 80);
      io.unobserve(el);
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -20px 0px' });
  animEls.forEach(el => io.observe(el));
}

// ── Channel tabs (homepage) ──────────────────────────────────────────────────────
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.tab;
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    const panel = document.getElementById('tab-' + target);
    if (panel) panel.classList.add('active');
  });
});

// ── FAQ accordion ───────────────────────────────────────────────────────────────
document.querySelectorAll('.faq-question').forEach(q => {
  q.addEventListener('click', () => {
    const item = q.closest('.faq-item');
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});

// ── Pricing billing toggle ───────────────────────────────────────────────────────
const billingToggle = document.getElementById('billing-toggle');
if (billingToggle) {
  billingToggle.addEventListener('change', () => {
    const annual = billingToggle.checked;
    document.querySelectorAll('[data-monthly]').forEach(el => {
      const monthly = parseFloat(el.dataset.monthly);
      const yr      = parseFloat(el.dataset.yearly || monthly * 10);
      el.textContent = annual ? yr.toFixed(0) : monthly.toFixed(0);
    });
    document.querySelectorAll('.per-label').forEach(el => {
      el.textContent = annual ? '/år' : '/md.';
    });
    const saveBadge = document.querySelector('.save-badge');
    if (saveBadge) saveBadge.style.display = annual ? 'inline' : 'none';
  });
}

// ── Contact form ────────────────────────────────────────────────────────────────
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    const btn     = contactForm.querySelector('button[type=submit]');
    const success = document.getElementById('form-success');
    btn.disabled    = true;
    btn.textContent = 'Sender …';
    setTimeout(() => {
      contactForm.style.display = 'none';
      if (success) success.style.display = 'block';
    }, 1200);
  });
}

// ── Channels filter (channels page) ─────────────────────────────────────────────
const filterBtns = document.querySelectorAll('[data-filter]');
if (filterBtns.length) {
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      document.querySelectorAll('.channels-category').forEach(cat => {
        if (filter === 'all' || cat.dataset.cat === filter) {
          cat.style.display = '';
        } else {
          cat.style.display = 'none';
        }
      });
    });
  });
}

// ── Movie Slider ─────────────────────────────────────────────────────────────────
// Poster images are served locally from images/movies/ (converted to WebP).
// TMDB is not used for images; only local assets are loaded here.
const movieData = [
  { title: 'Dune: Part Two',              genre: '4K',    poster: '../images/movies/dune-part-two.webp' },
  { title: 'Oppenheimer',                 genre: '4K',    poster: '../images/movies/oppenheimer.webp' },
  { title: 'The Batman',                  genre: '4K',    poster: '../images/movies/the-batman.webp' },
  { title: 'Avatar: The Way of Water',    genre: '4K',    poster: '../images/movies/avatar-the-way-of-water.webp' },
  { title: 'Top Gun: Maverick',           genre: '4K',    poster: '../images/movies/top-gun-maverick.webp' },
  { title: 'John Wick 4',                 genre: 'HD',    poster: '../images/movies/john-wick-4.webp' },
  { title: 'Barbie',                      genre: 'HD',    poster: '../images/movies/barbie.webp' },
  { title: 'Spider-Man: No Way Home',     genre: '4K',    poster: '../images/movies/spider-man-no-way-home.webp' },
  { title: 'Stranger Things',             genre: 'Series', poster: '../images/movies/stranger-things.webp' },
  { title: 'Wednesday',                   genre: 'Series', poster: '../images/movies/wednesday.webp' },
  { title: 'House of the Dragon',         genre: '4K',    poster: '../images/movies/house-of-the-dragon.webp' },
  { title: 'The Last of Us',              genre: 'Series', poster: '../images/movies/the-last-of-us.webp' },
  { title: 'Breaking Bad',                genre: 'Series', poster: '../images/movies/breaking-bad.webp' },
  { title: 'Peaky Blinders',              genre: 'HD',    poster: '../images/movies/peaky-blinders.webp' },
  { title: 'The Crown',                   genre: 'Series', poster: '../images/movies/the-crown.webp' },
  { title: 'Succession',                  genre: 'Series', poster: '../images/movies/succession.webp' },
  { title: 'The Bear',                    genre: 'Series', poster: '../images/movies/the-bear.webp' },
  { title: 'Mission: Impossible',         genre: '4K',    poster: '../images/movies/mission-impossible.webp' },
  { title: 'Fast X',                      genre: 'HD',    poster: '../images/movies/fast-x.webp' },
  { title: 'Guardians of the Galaxy 3',   genre: '4K',    poster: '../images/movies/guardians-of-the-galaxy-3.webp' },
];

function buildMovieCard(m) {
  const qKey = m.genre === '4K' ? '4k' : m.genre.toLowerCase();
  return `<div class="movie-card">
    <img class="movie-poster" src="${m.poster}" alt="${m.title}" width="200" height="290" loading="lazy" decoding="async">
    <div class="movie-overlay"></div>
    <span class="movie-quality quality-${qKey}">${m.genre === 'Series' ? 'Serier' : m.genre}</span>
    <div class="movie-info">
      <div class="movie-play"><i class="fa-solid fa-play"></i></div>
      <div class="movie-title">${m.title}</div>
    </div>
  </div>`;
}

function populateSlider(trackId, items) {
  const track = document.getElementById(trackId);
  if (!track) return;
  const html = items.map(buildMovieCard).join('');
  track.innerHTML = html + html; // duplicate for seamless loop
}

populateSlider('slider-row-1', movieData.slice(0, 12));
populateSlider('slider-row-2', movieData.slice(8, 20));

// ── Device-Based Pricing ─────────────────────────────────────────────────────────
function configurePrices(lang) {
 const fi=lang==='fi'
 const buttons=[...document.querySelectorAll('.device-btn')]
 function select(n){
   buttons.forEach(b=>{let on=Number(b.dataset.devices)===n;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on))})
   const note=document.querySelector('#device-note-text')
   const pending=fi&&n>1
   const devices=fi?n+(n===1?' laite':' laitetta'):n+(n===1?' enhet':' enheter')
   if(note)note.textContent=pending?'Hinta vahvistetaan erikseen. Pyydä tarjous WhatsAppissa.':fi?'Hinnat yhdelle laitteelle (EUR).':'Priser for '+devices+' (NOK).'
   for(const card of document.querySelectorAll('.duration-card')){
     const m=Number(card.dataset.months)
     const sum=fi?(pending?null:{1:1050,3:2200,6:3950,12:6600}[m]):100*(n===4&&m===12?2000:Math.round(Number(card.dataset.base)*[0,1,1.6,2.1,2.5][n]))
     const amount=c=>(c/100).toFixed(c%100?2:0).replace('.',',')
     const period=fi?m+' kk':m+(m===1?' måned':' måneder')
     const q=s=>card.querySelector(s)
     q('.dur-amount').textContent=pending?'Kysy hinta':amount(sum)
     q('.duration-price').classList.toggle('unconfirmed',pending)
     q('.dur-currency').textContent=pending?'':fi?'€':'NOK'
     q('.dur-per-month').textContent=pending?'Hinta vahvistettava':amount(Math.round(sum/m))+(fi?' € / kk':' NOK / md.')
     const save=q('.dur-save-pill')
     if(save){save.hidden=pending;save.style.display=pending?'none':'';if(!pending)save.textContent=fi?'Säästä '+Math.round(100*(1-sum/(1050*m)))+' %':'Spar '+Math.round(100*(1-sum/(100*Math.round(119*[0,1,1.6,2.1,2.5][n])*m)))+' %'}
     const a=q('.subscribe-btn')
     const msg=fi?(pending?'Hei! Voisinko saada tarjouksen? Tilausjakso: '+period+'. Laitteiden määrä: '+n+'.':'Hei! Haluaisin tilata SveaStreamin yhdelle laitteelle. Tilausjakso: '+period+'. Hinta: '+amount(sum)+' €.'):
     'Hei! Jeg ønsker å bestille SveaStream for '+devices+' i '+period+' til '+amount(sum)+' NOK.'
     a.href='https://wa.me/17867352904?text='+encodeURIComponent(msg)
     a.innerHTML='<i class="fa-brands fa-whatsapp" aria-hidden="true"></i> '+(pending?'Pyydä tarjous':fi?'Tilaa WhatsAppissa':'Bestill via WhatsApp')
   }
 }
 buttons.forEach(b=>b.addEventListener('click',()=>select(Number(b.dataset.devices))))
 if(buttons.length)select(1)
}
configurePrices(document.documentElement.lang)

// ── Loading Screen ───────────────────────────────────────────────────────────────
// Shown only on the first page of a browser-tab session. On repeat navigations,
// the inline head script (see the head of each page) sets [data-no-loader] on
// <html> before first paint, so #loading-screen never renders at all — no flash.
const loadingScreen = document.getElementById('loading-screen');
if (loadingScreen) {
  if (document.documentElement.hasAttribute('data-no-loader')) {
    loadingScreen.remove();
  } else {
    let hidden = false;
    const hideLoader = () => {
      if (hidden) return;
      hidden = true;
      loadingScreen.classList.add('hidden');
      loadingScreen.addEventListener('transitionend', () => loadingScreen.remove(), { once: true });
      setTimeout(() => loadingScreen.remove(), 400); // fallback if transitionend never fires
    };
    if (document.readyState === 'complete') {
      hideLoader();
    } else {
      window.addEventListener('load', hideLoader);
    }
    setTimeout(hideLoader, 300); // hard cap: never show longer than 300ms
  }
}

// ── Theme Toggle ─────────────────────────────────────────────────────────────────
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const label = theme === 'light' ? 'Bytt til mørk modus' : 'Bytt til lys modus';
  document.querySelectorAll('.btn-theme-toggle').forEach(btn => {
    btn.setAttribute('aria-label', label);
  });
}

(function initTheme() {
  const saved = localStorage.getItem('svea_theme') || 'dark';
  applyTheme(saved);
})();

document.querySelectorAll('.btn-theme-toggle').forEach(btn => {
  btn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    localStorage.setItem('svea_theme', next);
    applyTheme(next);
  });
});

/* Floating email and contact spacing; only pages with floating WhatsApp. */
(function () {
  const wa = document.querySelector('a.float-wa');
  if (!wa || document.body.classList.contains('has-floating-contact')) return;
  document.body.classList.add('has-floating-contact');
  if (!document.querySelector('.float-email')) {
    const address = 'support@sveastream.se';
    const email = document.createElement('button');
    email.type = 'button';
    email.className = 'float-email';
    email.setAttribute('aria-label', 'Kontakt oss på e-post');
    email.setAttribute('aria-expanded', 'false');
    email.setAttribute('aria-controls', 'email-contact-panel');
    email.innerHTML = '<i class="fa-solid fa-envelope" aria-hidden="true"></i>';
    const panel = document.createElement('div');
    panel.id = 'email-contact-panel';
    panel.className = 'email-contact-panel';
    panel.hidden = true;
    panel.setAttribute('role', 'region');
    panel.setAttribute('aria-label', 'Kontakt oss på e-post');
    const addressText = document.createElement('p');
    addressText.className = 'email-contact-address';
    addressText.textContent = address;
    const gmail = document.createElement('a');
    gmail.href = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(address);
    gmail.target = '_blank';
    gmail.rel = 'noopener noreferrer';
    gmail.textContent = 'Åpne Gmail';
    const app = document.createElement('a');
    app.href = 'mailto:' + address;
    app.textContent = 'Åpne e-postappen';
    const copy = document.createElement('button');
    copy.type = 'button';
    copy.textContent = 'Kopier e-postadresse';
    const status = document.createElement('p');
    status.setAttribute('role', 'status');
    status.setAttribute('aria-live', 'polite');
    panel.append(addressText, gmail, app, copy, status);
    wa.insertAdjacentElement('afterend', email);
    email.insertAdjacentElement('afterend', panel);
    const close = (restoreFocus) => {
      panel.hidden = true;
      email.setAttribute('aria-expanded', 'false');
      if (restoreFocus) email.focus();
    };
    email.addEventListener('click', () => {
      if (!panel.hidden) { close(false); return; }
      panel.hidden = false;
      email.setAttribute('aria-expanded', 'true');
      gmail.focus();
    });
    document.addEventListener('click', event => {
      if (!panel.hidden && !panel.contains(event.target) && !email.contains(event.target)) close(false);
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && !panel.hidden) { event.preventDefault(); close(true); }
    });
    document.addEventListener('focusin', event => {
      if (!panel.hidden && !panel.contains(event.target) && !email.contains(event.target)) close(false);
    });
    copy.addEventListener('click', async () => {
      copy.disabled = true;
      status.textContent = '';
      try {
        if (!navigator.clipboard || !navigator.clipboard.writeText) throw new Error('Clipboard unavailable');
        await navigator.clipboard.writeText(address);
        status.textContent = 'Kopiert!';
      } catch (_) {
        status.textContent = 'Marker og kopier e-postadressen ovenfor manuelt.';
      } finally {
        copy.disabled = false;
      }
    });
  }

  let banner = null;
  const update = () => {
    document.body.style.setProperty('--contact-cookie-height', banner ? banner.offsetHeight + 'px' : '0px');
  };
  const resize = typeof ResizeObserver === 'function' ? new ResizeObserver(update) : null;
  const watchBanner = () => {
    const next = document.getElementById('cc-banner');
    if (next !== banner) {
      if (resize && banner) resize.unobserve(banner);
      banner = next;
      if (resize && banner) resize.observe(banner);
    }
    update();
  };
  new MutationObserver(watchBanner).observe(document.body, { childList: true });
  window.addEventListener('resize', update, { passive: true });
  watchBanner();
})();
