/* ============================================
   DATA
============================================ */
const CATEGORIES = [
  { name:'Music', icon:'🎵', color:'#ff3d6b', count:48 },
  { name:'Workshop', icon:'🛠️', color:'#ff6b3d', count:32 },
  { name:'Business', icon:'💼', color:'#ffd93d', count:21 },
  { name:'Festival', icon:'🎡', color:'#00e5cc', count:15 },
  { name:'Sports', icon:'⚽', color:'#4ade80', count:27 },
  { name:'Tech', icon:'💻', color:'#60a5fa', count:39 },
  { name:'Art', icon:'🎨', color:'#f472b6', count:18 },
  { name:'Food', icon:'🍽️', color:'#fb923c', count:12 },
];

const EVENTS = [
  { id:1, title:'Neon Pulse Music Festival', category:'Music', date:'2026-06-14', time:'6:00 PM', location:'Mumbai', venue:'NSCI Dome', price:1499, popularity:980, img:'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=600&q=80', gradient:'linear-gradient(135deg,#1a0520,#3d1a54)', description:'Three days of electrifying live performances from India\'s top artists.', slots:200 },
  { id:2, title:'React & TypeScript Masterclass', category:'Tech', date:'2026-06-20', time:'10:00 AM', location:'Bangalore', venue:'WeWork Galaxy', price:2999, popularity:450, img:'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&q=80', gradient:'linear-gradient(135deg,#0a1a2e,#1a3d5c)', description:'Intensive 2-day workshop covering React 19 and advanced TypeScript patterns.', slots:50 },
  { id:3, title:'Mumbai Street Food Carnival', category:'Food', date:'2026-07-04', time:'12:00 PM', location:'Mumbai', venue:'Bandra Fort', price:299, popularity:820, img:'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=80', gradient:'linear-gradient(135deg,#1a0e00,#3d2500)', description:'A delicious journey through Mumbai\'s best street food culture.', slots:500 },
  { id:4, title:'Entrepreneurship Summit 2026', category:'Business', date:'2026-06-28', time:'9:00 AM', location:'Delhi', venue:'Pragati Maidan', price:4999, popularity:390, img:'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80', gradient:'linear-gradient(135deg,#0a0a1e,#1a1a4e)', description:'India\'s biggest startup and entrepreneurship conference.', slots:1000 },
  { id:5, title:'Holi Festival of Colors', category:'Festival', date:'2026-07-15', time:'8:00 AM', location:'Pune', venue:'FC Road Ground', price:599, popularity:1200, img:'https://images.unsplash.com/photo-1615661073580-b5cf4a7e6e8e?w=600&q=80', gradient:'linear-gradient(135deg,#1a0a0a,#3d1010)', description:'The most colorful festival celebration in western India.', slots:2000 },
  { id:6, title:'IPL After-Party Bash', category:'Sports', date:'2026-06-18', time:'8:30 PM', location:'Chennai', venue:'Island Grounds', price:899, popularity:760, img:'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=600&q=80', gradient:'linear-gradient(135deg,#0a1a0a,#1a3d1a)', description:'Official IPL celebrations with players meet-and-greet.', slots:300 },
  { id:7, title:'Abstract Art Exhibition', category:'Art', date:'2026-07-02', time:'11:00 AM', location:'Mumbai', venue:'NGMA Gallery', price:0, popularity:280, img:'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=600&q=80', gradient:'linear-gradient(135deg,#1a1a0a,#3d3d10)', description:'Curated exhibition featuring 60+ contemporary Indian artists.', slots:150 },
  { id:8, title:'UX Design Bootcamp', category:'Workshop', date:'2026-06-25', time:'9:30 AM', location:'Hyderabad', venue:'HICC Convention', price:3499, popularity:310, img:'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&q=80', gradient:'linear-gradient(135deg,#0a0a1a,#1a1a3d)', description:'Hands-on 3-day intensive in modern UX design principles.', slots:40 },
  { id:9, title:'EDM Night — Sunburn Arena', category:'Music', date:'2026-07-19', time:'9:00 PM', location:'Mumbai', venue:'MMRDA Grounds', price:2499, popularity:870, img:'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&q=80', gradient:'linear-gradient(135deg,#1a0a1a,#3d1054)', description:'India\'s premier electronic dance music night with international DJs.', slots:5000 },
  { id:10, title:'Leadership & Management Workshop', category:'Business', date:'2026-06-30', time:'9:00 AM', location:'Bangalore', venue:'IIM Bangalore', price:5999, popularity:180, img:'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&q=80', gradient:'linear-gradient(135deg,#0f0a00,#2e1e00)', description:'Executive-level leadership training with industry veterans.', slots:80 },
  { id:11, title:'Marathon for a Cause', category:'Sports', date:'2026-07-06', time:'5:30 AM', location:'Delhi', venue:'India Gate Lawns', price:799, popularity:640, img:'https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?w=600&q=80', gradient:'linear-gradient(135deg,#001a10,#003d20)', description:'Charity marathon supporting children\'s education. 5K, 10K & 21K options.', slots:3000 },
  { id:12, title:'Indie Craft Beer Festival', category:'Food', date:'2026-07-12', time:'2:00 PM', location:'Pune', venue:'Koregaon Park', price:1199, popularity:490, img:'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=600&q=80', gradient:'linear-gradient(135deg,#0f0a00,#3d1e00)', description:'100+ craft beers, live music, and gourmet food trucks.', slots:800 },
];

const TESTIMONIALS = [
  { name:'Arjun Kapoor', role:'Music Enthusiast', text:'VIBE made booking so seamless. I grabbed tickets for the Sunburn Arena show in under 2 minutes. The experience was absolutely incredible!', stars:5, color:'#ff3d6b', initial:'A' },
  { name:'Priya Singh', role:'Product Manager', text:'The UX Design Bootcamp I booked through VIBE transformed my career. The platform is intuitive and the confirmation was instant.', stars:5, color:'#00e5cc', initial:'P' },
  { name:'Rohan Mehta', role:'Startup Founder', text:'Attended the Entrepreneurship Summit — life-changing connections! VIBE\'s event curation is top-notch and the booking process is flawless.', stars:5, color:'#ffd93d', initial:'R' },
  { name:'Kavya Reddy', role:'Fitness Coach', text:'Registered 12 clients for the Marathon. The group booking was smooth and customer support was amazing when we needed adjustments.', stars:4, color:'#4ade80', initial:'K' },
  { name:'Siddharth Joshi', role:'Tech Lead', text:'Best tech events platform in India. The React Masterclass was perfectly organized and the speaker lineup was world-class.', stars:5, color:'#60a5fa', initial:'S' },
  { name:'Meera Nair', role:'Artist', text:'VIBE\'s art exhibition listings are superb. Found so many incredible shows I wouldn\'t have discovered otherwise. True gem of a platform!', stars:5, color:'#f472b6', initial:'M' },
];

const FAQS = [
  { q:'How do I receive my tickets?', a:'After successful registration, e-tickets are sent immediately to your email address. You can also find them saved in localStorage for offline access.' },
  { q:'Can I cancel or transfer tickets?', a:'Yes! Cancellations are accepted up to 48 hours before the event for a full refund. Ticket transfers can be done through your registration confirmation email.' },
  { q:'Are group discounts available?', a:'Groups of 10 or more qualify for a 15% discount. Contact our team at hello@vibe.events for group booking arrangements.' },
  { q:'What payment methods are accepted?', a:'We accept UPI, Net Banking, all major credit/debit cards, and digital wallets including Paytm, PhonePe, and Google Pay.' },
  { q:'Is there an age restriction for events?', a:'Age restrictions vary by event. Each event card clearly displays any age requirements. Events marked 18+ require valid government ID at entry.' },
  { q:'How early should I arrive at events?', a:'We recommend arriving 30 minutes before the start time. Festival events may require earlier arrival for smooth entry processing.' },
];

const GALLERY_ITEMS = [
  { img:'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800&q=80', label:'Neon Pulse 2025' },
  { img:'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=80', label:'Food Carnival' },
  { img:'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&q=80', label:'Tech Summit' },
  { img:'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=600&q=80', label:'Color Festival' },
  { img:'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=600&q=80', label:'City Marathon' },
];

/* ============================================
   STATE
============================================ */
let favorites = JSON.parse(localStorage.getItem('vibe-favorites') || '[]');
let registrations = JSON.parse(localStorage.getItem('vibe-registrations') || '[]');
let visibleCount = 6;
let currentFilter = { category:'', location:'', price:'', sort:'newest', search:'' };
let currentView = 'grid';
let activeCategory = '';

/* ============================================
   INIT
============================================ */
document.addEventListener('DOMContentLoaded', () => {
  renderCategories();
  renderEvents();
  renderUpcoming();
  renderTestimonials();
  renderFAQ();
  renderGallery();
  populateEventSelect();
  startCountdown();
  animateStats();
  setupNavbar();
  setupBackToTop();
  setupEventListeners();
});

/* ============================================
   RENDER CATEGORIES
============================================ */
function renderCategories() {
  const grid = document.getElementById('categoriesGrid');
  grid.innerHTML = CATEGORIES.map(cat => `
    <div class="category-card${activeCategory===cat.name?' active':''}"
         style="--cat-color:${cat.color}"
         onclick="filterByCategory('${cat.name}')">
      <div class="category-icon">${cat.icon}</div>
      <div class="category-name">${cat.name}</div>
      <div class="category-count">${cat.count} events</div>
    </div>
  `).join('');
}

function filterByCategory(name) {
  activeCategory = activeCategory === name ? '' : name;
  document.getElementById('filterCategory').value = activeCategory;
  currentFilter.category = activeCategory;
  renderCategories();
  renderEvents();
  document.getElementById('events').scrollIntoView({behavior:'smooth'});
}

/* ============================================
   RENDER EVENTS
============================================ */
function getFilteredEvents() {
  let events = [...EVENTS];
  const { category, location, price, sort, search } = currentFilter;

  if (search) {
    const q = search.toLowerCase();
    events = events.filter(e =>
      e.title.toLowerCase().includes(q) ||
      e.category.toLowerCase().includes(q) ||
      e.location.toLowerCase().includes(q)
    );
  }
  if (category) events = events.filter(e => e.category === category);
  if (location) events = events.filter(e => e.location === location);
  if (price === 'free') events = events.filter(e => e.price === 0);
  else if (price === 'under500') events = events.filter(e => e.price > 0 && e.price < 500);
  else if (price === '500to2000') events = events.filter(e => e.price >= 500 && e.price <= 2000);
  else if (price === 'above2000') events = events.filter(e => e.price > 2000);

  if (sort === 'newest') events.sort((a,b) => new Date(b.date)-new Date(a.date));
  else if (sort === 'price-asc') events.sort((a,b) => a.price-b.price);
  else if (sort === 'price-desc') events.sort((a,b) => b.price-a.price);
  else if (sort === 'popular') events.sort((a,b) => b.popularity-a.popularity);

  return events;
}

function renderEvents() {
  const grid = document.getElementById('events-grid');
  const filtered = getFilteredEvents();
  const visible = filtered.slice(0, visibleCount);
  const isList = currentView === 'list';

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="no-events">
      <div class="no-events-icon">🔍</div>
      <h3 style="font-family:var(--font-display);font-size:1.3rem;font-weight:700;margin-bottom:8px;">No Events Found</h3>
      <p>Try adjusting your filters or search terms.</p>
      <button class="btn btn-ghost" style="margin-top:20px;" onclick="resetFilters()">Clear Filters</button>
    </div>`;
    document.getElementById('loadMoreWrapper').style.display = 'none';
    return;
  }

  grid.innerHTML = visible.map(e => renderEventCard(e, isList)).join('');
  document.getElementById('loadMoreWrapper').style.display = visibleCount >= filtered.length ? 'none' : 'block';
}

function renderEventCard(e, isList=false) {
  const isFav = favorites.includes(e.id);
  const priceLabel = e.price === 0 ? '<span style="color:var(--teal);">Free</span>' : `₹${e.price.toLocaleString()}`;
  const catColors = { Music:'accent', Tech:'teal', Food:'gold', Business:'purple', Festival:'accent', Sports:'teal', Art:'purple', Workshop:'gold' };
  const catBadge = catColors[e.category] || 'accent';

  return `
    <div class="event-card${isList?' list-card':''}" id="ecard-${e.id}">
      <div class="event-img">
        <img src="${e.img}" alt="${e.title}" loading="lazy" onerror="this.style.display='none';this.parentElement.style.background='${e.gradient}'">
        <span class="event-cat-badge"><span class="badge badge-${catBadge}">${e.category}</span></span>
        <button class="event-fav${isFav?' active':''}" onclick="toggleFav(${e.id},event)" title="Wishlist">
          ${isFav?'♥':'♡'}
        </button>
      </div>
      <div class="event-body">
        <div class="event-title" onclick="openEventModal(${e.id})">${e.title}</div>
        <div class="event-meta">
          <div class="event-meta-row"><span class="event-meta-icon">📅</span>${formatDate(e.date)} · ${e.time}</div>
          <div class="event-meta-row"><span class="event-meta-icon">📍</span>${e.venue}, ${e.location}</div>
          <div class="event-meta-row"><span class="event-meta-icon">🎟</span>${e.slots} slots available</div>
        </div>
        <div class="event-footer">
          <div class="event-price">${priceLabel} <span>/ person</span></div>
          <button class="btn-register" onclick="openRegisterModal('${e.title.replace(/'/g,"\\'")}')">Register Now</button>
        </div>
      </div>
    </div>
  `;
}

function setView(v) {
  currentView = v;
  const grid = document.getElementById('events-grid');
  grid.classList.toggle('list-view', v==='list');
  document.getElementById('gridViewBtn').classList.toggle('active', v==='grid');
  document.getElementById('listViewBtn').classList.toggle('active', v==='list');
  renderEvents();
}

function resetFilters() {
  currentFilter = { category:'', location:'', price:'', sort:'newest', search:'' };
  activeCategory = '';
  document.getElementById('filterCategory').value = '';
  document.getElementById('filterLocation').value = '';
  document.getElementById('filterPrice').value = '';
  document.getElementById('sortBy').value = 'newest';
  document.getElementById('searchInput').value = '';
  renderCategories();
  renderEvents();
}

/* ============================================
   UPCOMING
============================================ */
function renderUpcoming() {
  const sorted = [...EVENTS].sort((a,b)=>new Date(a.date)-new Date(b.date)).slice(0,5);
  const list = document.getElementById('upcomingList');
  list.innerHTML = sorted.map(e => {
    const d = new Date(e.date);
    return `
      <div class="upcoming-item" onclick="openEventModal(${e.id})">
        <div class="upcoming-date-box">
          <div class="upcoming-day">${d.getDate()}</div>
          <div class="upcoming-month">${d.toLocaleString('en',{month:'short'})}</div>
        </div>
        <div class="upcoming-info">
          <div class="upcoming-title">${e.title}</div>
          <div class="upcoming-meta">
            <span>⏰ ${e.time}</span>
            <span>📍 ${e.venue}, ${e.location}</span>
            <span>🎟️ ${e.slots} left</span>
          </div>
        </div>
        <div class="upcoming-actions">
          <div class="upcoming-price">${e.price===0?'Free':'₹'+e.price.toLocaleString()}</div>
          <button class="btn-register" onclick="event.stopPropagation();openRegisterModal('${e.title.replace(/'/g,"\\'")}')">Book</button>
        </div>
      </div>
    `;
  }).join('');
}

/* ============================================
   MODAL
============================================ */
function openEventModal(id) {
  const e = EVENTS.find(ev=>ev.id===id);
  if (!e) return;
  document.getElementById('modalTitle').textContent = e.title;
  const priceLabel = e.price===0 ? 'Free' : '₹'+e.price.toLocaleString();
  document.getElementById('modalBody').innerHTML = `
    <div class="modal-img">
      <img src="${e.img}" alt="${e.title}" style="width:100%;height:200px;object-fit:cover;border-radius:12px;" onerror="this.style.background='${e.gradient}';this.style.display='block'">
    </div>
    <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:16px;">
      <span class="badge badge-accent">${e.category}</span>
      <span class="badge badge-teal">${e.location}</span>
    </div>
    <p style="color:var(--text2);font-size:0.92rem;line-height:1.7;margin-bottom:20px;">${e.description}</p>
    <div style="background:var(--bg2);border:1px solid var(--border);border-radius:12px;padding:16px;margin-bottom:20px;">
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
        <div><div style="font-family:var(--font-mono);font-size:11px;color:var(--text3);text-transform:uppercase;letter-spacing:0.05em;margin-bottom:4px;">Date & Time</div><div style="font-weight:600;font-size:0.9rem;">${formatDate(e.date)} · ${e.time}</div></div>
        <div><div style="font-family:var(--font-mono);font-size:11px;color:var(--text3);text-transform:uppercase;letter-spacing:0.05em;margin-bottom:4px;">Venue</div><div style="font-weight:600;font-size:0.9rem;">${e.venue}</div></div>
        <div><div style="font-family:var(--font-mono);font-size:11px;color:var(--text3);text-transform:uppercase;letter-spacing:0.05em;margin-bottom:4px;">Price</div><div style="font-weight:800;font-size:1.1rem;color:var(--accent)">${priceLabel}</div></div>
        <div><div style="font-family:var(--font-mono);font-size:11px;color:var(--text3);text-transform:uppercase;letter-spacing:0.05em;margin-bottom:4px;">Availability</div><div style="font-weight:600;font-size:0.9rem;">${e.slots} slots left</div></div>
      </div>
    </div>
    <button class="form-submit" onclick="openRegisterModal('${e.title.replace(/'/g,"\\'")}');closeModal()">Register for this Event →</button>
  `;
  document.getElementById('eventModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('eventModal').classList.remove('open');
  document.body.style.overflow = '';
}

document.getElementById('eventModal').addEventListener('click', function(e) {
  if (e.target === this) closeModal();
});

/* ============================================
   FAVORITES
============================================ */
function toggleFav(id, e) {
  e.stopPropagation();
  const idx = favorites.indexOf(id);
  if (idx > -1) {
    favorites.splice(idx, 1);
    showToast('Removed from wishlist', 'info', '💔');
  } else {
    favorites.push(id);
    showToast('Added to wishlist!', 'success', '❤️');
  }
  localStorage.setItem('vibe-favorites', JSON.stringify(favorites));
  const btn = document.querySelector(`#ecard-${id} .event-fav`);
  if (btn) {
    btn.classList.toggle('active', favorites.includes(id));
    btn.textContent = favorites.includes(id) ? '❤️' : '🤍';
  }
}

/* ============================================
   REGISTER MODAL
============================================ */
function openRegisterModal(title) {
  const sel = document.getElementById('reg-event');
  if (sel && title) {
    for (let i=0; i<sel.options.length; i++) {
      if (sel.options[i].value === title) {
        sel.value = title; break;
      }
    }
  }
  document.getElementById('register').scrollIntoView({behavior:'smooth'});
}

function populateEventSelect() {
  const sel = document.getElementById('reg-event');
  EVENTS.forEach(e => {
    const opt = document.createElement('option');
    opt.value = e.title;
    opt.textContent = `${e.title} — ${e.price===0?'Free':'₹'+e.price.toLocaleString()}`;
    sel.appendChild(opt);
  });
}

/* ============================================
   FORM VALIDATION & SUBMISSION
============================================ */
document.getElementById('registrationForm').addEventListener('submit', function(e) {
  e.preventDefault();
  if (!validateForm()) return;

  const reg = {
    id: Date.now(),
    name: document.getElementById('reg-name').value.trim(),
    email: document.getElementById('reg-email').value.trim(),
    phone: document.getElementById('reg-phone').value.trim(),
    tickets: document.getElementById('reg-tickets').value,
    event: document.getElementById('reg-event').value,
    notes: document.getElementById('reg-notes').value.trim(),
    timestamp: new Date().toISOString()
  };

  registrations.push(reg);
  localStorage.setItem('vibe-registrations', JSON.stringify(registrations));

  const ev = EVENTS.find(e=>e.title===reg.event);
  const total = ev ? (ev.price===0 ? 'Free' : '₹'+(ev.price*parseInt(reg.tickets)).toLocaleString()) : 'N/A';

  document.getElementById('successTicket').innerHTML = `
    <div class="ticket-row"><span>Name</span><span>${reg.name}</span></div>
    <div class="ticket-row"><span>Event</span><span>${reg.event}</span></div>
    <div class="ticket-row"><span>Date</span><span>${ev?formatDate(ev.date):'-'}</span></div>
    <div class="ticket-row"><span>Tickets</span><span>${reg.tickets}</span></div>
    <div class="ticket-row"><span>Total</span><span style="color:var(--accent);font-family:var(--font-display);">${total}</span></div>
  `;

  document.getElementById('registrationForm').style.display = 'none';
  document.getElementById('successMsg').classList.add('show');
  showToast('Registration confirmed! 🎉', 'success', '✅');
});

function validateForm() {
  let valid = true;
  const name = document.getElementById('reg-name').value.trim();
  const email = document.getElementById('reg-email').value.trim();
  const phone = document.getElementById('reg-phone').value.trim();
  const event = document.getElementById('reg-event').value;

  setError('reg-name','err-name', !name || name.length < 2);
  setError('reg-email','err-email', !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email));
  setError('reg-phone','err-phone', !phone || !/^[\+\d\s\-\(\)]{8,15}$/.test(phone));
  setError('reg-event','err-event', !event);

  if (!name||name.length<2||!email||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||!phone||!/^[\+\d\s\-\(\)]{8,15}$/.test(phone)||!event) valid=false;
  return valid;
}

function setError(inputId, errId, show) {
  document.getElementById(inputId).classList.toggle('error', show);
  document.getElementById(errId)?.classList.toggle('show', show);
}

['reg-name','reg-email','reg-phone','reg-event'].forEach(id => {
  document.getElementById(id)?.addEventListener('input', () => {
    setError(id, 'err-'+id.replace('reg-',''), false);
  });
});

function resetForm() {
  document.getElementById('registrationForm').reset();
  document.getElementById('registrationForm').style.display = 'block';
  document.getElementById('successMsg').classList.remove('show');
}

/* ============================================
   CONTACT FORM
============================================ */
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const name = document.getElementById('contact-name').value.trim();
  const email = document.getElementById('contact-email').value.trim();
  const msg = document.getElementById('contact-msg').value.trim();
  if (!name||!email||!msg) { showToast('Please fill all fields', 'error', '⚠️'); return; }
  this.reset();
  showToast('Message sent! We\'ll reply shortly.', 'success', '📬');
});

/* ============================================
   TESTIMONIALS
============================================ */
function renderTestimonials() {
  const grid = document.getElementById('testimonialsGrid');
  grid.innerHTML = TESTIMONIALS.map(t => `
    <div class="testimonial-card">
      <div class="testimonial-quote">"</div>
      <div class="testimonial-stars">${'★'.repeat(t.stars)}${'☆'.repeat(5-t.stars)}</div>
      <div class="testimonial-text">${t.text}</div>
      <div class="testimonial-author">
        <div class="testimonial-avatar" style="background:${t.color}22;border:1px solid ${t.color}44;color:${t.color}">${t.initial}</div>
        <div>
          <div class="testimonial-name">${t.name}</div>
          <div class="testimonial-role">${t.role}</div>
        </div>
      </div>
    </div>
  `).join('');
}

/* ============================================
   FAQ
============================================ */
function renderFAQ() {
  const grid = document.getElementById('faqGrid');
  grid.innerHTML = FAQS.map((f,i) => `
    <div class="faq-item" id="faq-${i}">
      <div class="faq-question" onclick="toggleFAQ(${i})">
        <span>${f.q}</span>
        <span class="faq-icon">+</span>
      </div>
      <div class="faq-answer" id="faq-ans-${i}">${f.a}</div>
    </div>
  `).join('');
}

function toggleFAQ(i) {
  const item = document.getElementById(`faq-${i}`);
  const ans = document.getElementById(`faq-ans-${i}`);
  const wasOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item').forEach(el => {
    el.classList.remove('open');
    el.querySelector('.faq-answer').classList.remove('open');
  });
  if (!wasOpen) {
    item.classList.add('open');
    ans.classList.add('open');
  }
}

/* ============================================
   GALLERY
============================================ */
function renderGallery() {
  const grid = document.getElementById('galleryGrid');
  grid.innerHTML = GALLERY_ITEMS.map((g,i) => `
    <div class="gallery-item">
      <img src="${g.img}" alt="${g.label}" style="width:100%;height:100%;object-fit:cover;" loading="lazy">
      <div style="position:absolute;bottom:0;left:0;right:0;padding:16px 14px 14px;background:linear-gradient(to top,rgba(0,0,0,0.7),transparent);font-family:var(--font-display);font-size:1.1rem;letter-spacing:0.04em;color:#fff;pointer-events:none;">${g.label}</div>
    </div>
  `).join('');
}

/* ============================================
   NEWSLETTER
============================================ */
function subscribeNewsletter() {
  const email = document.getElementById('newsletterEmail').value.trim();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showToast('Enter a valid email address', 'error', '⚠️'); return;
  }
  document.getElementById('newsletterEmail').value = '';
  showToast('Subscribed successfully! 🎉', 'success', '✉️');
}

/* ============================================
   COUNTDOWN
============================================ */
function startCountdown() {
  const target = new Date('2026-06-14T18:00:00');
  function update() {
    const now = new Date();
    const diff = target - now;
    if (diff <= 0) { clearInterval(timer); return; }
    const days = Math.floor(diff/86400000);
    const hours = Math.floor((diff%86400000)/3600000);
    const mins = Math.floor((diff%3600000)/60000);
    const secs = Math.floor((diff%60000)/1000);
    document.getElementById('cd-days').textContent = String(days).padStart(2,'0');
    document.getElementById('cd-hours').textContent = String(hours).padStart(2,'0');
    document.getElementById('cd-mins').textContent = String(mins).padStart(2,'0');
    document.getElementById('cd-secs').textContent = String(secs).padStart(2,'0');
  }
  update();
  const timer = setInterval(update, 1000);
}

/* ============================================
   STAT COUNTER
============================================ */
function animateStats() {
  const els = document.querySelectorAll('[data-target]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.target);
      let start = 0;
      const duration = 1800;
      const step = (timestamp) => {
        if (!start) start = timestamp;
        const progress = Math.min((timestamp-start)/duration, 1);
        const eased = 1-Math.pow(1-progress,3);
        el.textContent = Math.floor(eased*target).toLocaleString() + (el.dataset.target === '98' ? '%' : '+');
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = target.toLocaleString() + (el.dataset.target === '98' ? '%' : '+');
      };
      requestAnimationFrame(step);
      observer.unobserve(el);
    });
  }, {threshold:0.5});
  els.forEach(el => observer.observe(el));
}

/* ============================================
   NAVBAR & SCROLL
============================================ */
function setupNavbar() {
  window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 20);
  });
}

function setupBackToTop() {
  window.addEventListener('scroll', () => {
    document.getElementById('backToTop').classList.toggle('show', window.scrollY > 400);
  });
}

document.getElementById('navHamburger').addEventListener('click', function() {
  this.classList.toggle('open');
  document.getElementById('mobileMenu').classList.toggle('open');
});
function closeMobileMenu() {
  document.getElementById('navHamburger').classList.remove('open');
  document.getElementById('mobileMenu').classList.remove('open');
}

/* ============================================
   THEME TOGGLE
============================================ */
document.getElementById('themeToggle').addEventListener('click', function() {
  const isLight = document.documentElement.getAttribute('data-theme') === 'light';
  document.documentElement.setAttribute('data-theme', isLight ? 'dark' : 'light');
  this.textContent = isLight ? '🌙' : '☀️';
});

/* ============================================
   EVENT LISTENERS
============================================ */
function setupEventListeners() {
  document.getElementById('searchInput').addEventListener('input', debounce(e => {
    currentFilter.search = e.target.value;
    visibleCount = 6;
    renderEvents();
  }, 300));

  ['filterCategory','filterLocation','filterPrice','sortBy'].forEach(id => {
    document.getElementById(id).addEventListener('change', e => {
      const key = id.replace('filter','').toLowerCase().replace('sortby','sort');
      if (id==='filterCategory') { currentFilter.category = e.target.value; activeCategory=e.target.value; renderCategories(); }
      else if (id==='filterLocation') currentFilter.location = e.target.value;
      else if (id==='filterPrice') currentFilter.price = e.target.value;
      else if (id==='sortBy') currentFilter.sort = e.target.value;
      visibleCount = 6;
      renderEvents();
    });
  });

  document.getElementById('loadMoreBtn').addEventListener('click', () => {
    visibleCount += 3;
    renderEvents();
  });
}

/* ============================================
   TOAST
============================================ */
function showToast(msg, type='info', icon='ℹ️') {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span style="font-size:1.1rem">${icon}</span><span>${msg}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.add('hiding');
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

/* ============================================
   UTILS
============================================ */
function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'});
}

function debounce(fn, delay) {
  let t;
  return (...args) => { clearTimeout(t); t = setTimeout(()=>fn(...args), delay); };
}
