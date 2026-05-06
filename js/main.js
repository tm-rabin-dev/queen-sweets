/* ============================================================
   QUEEN SWEETS — Main JavaScript v2
   ============================================================ */

/* ---- Cart State ---- */
const CART_KEY = 'qs_cart_v2';

function getCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
  catch { return []; }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  renderCart();
  updateCartCount();
}

function addToCart(id, name, price, symbol, variant = 'Box of 6') {
  const cart = getCart();
  const existing = cart.find(i => i.id === id && i.variant === variant);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id, name, price, symbol, variant, qty: 1 });
  }
  saveCart(cart);
  showToast(name + ' added to your cart.');
}

function removeFromCart(id, variant) {
  saveCart(getCart().filter(i => !(i.id === id && i.variant === variant)));
}

function changeQty(id, variant, delta) {
  const cart = getCart();
  const item = cart.find(i => i.id === id && i.variant === variant);
  if (item) {
    item.qty = Math.max(1, item.qty + delta);
    saveCart(cart);
  }
}

function cartTotal() {
  return getCart().reduce((s, i) => s + i.price * i.qty, 0);
}

function cartCount() {
  return getCart().reduce((s, i) => s + i.qty, 0);
}

/* ---- Cart Count Badge ---- */
function updateCartCount() {
  const count = cartCount();
  document.querySelectorAll('.cart-count').forEach(el => {
    el.textContent = count;
    el.classList.toggle('visible', count > 0);
  });
}

/* ---- Cart Render ---- */
function renderCart() {
  const cart = getCart();
  const itemsEl  = document.getElementById('cart-items');
  const emptyEl  = document.getElementById('cart-empty');
  const footerEl = document.getElementById('cart-footer');

  if (!itemsEl) return;

  if (cart.length === 0) {
    itemsEl.innerHTML = '';
    if (emptyEl)  emptyEl.style.display  = 'flex';
    if (footerEl) footerEl.style.display = 'none';
    return;
  }

  if (emptyEl)  emptyEl.style.display  = 'none';
  if (footerEl) footerEl.style.display = 'block';

  // Build item HTML using new placeholder system
  const phMap = {
    'rosogolla':           'ph-warm',
    'chomchom':            'ph-cool',
    'sandesh':             'ph-blush',
    'mishti-doi':          'ph-sand',
    'saffron-rasgulla':    'ph-gold',
    'rose-sandesh':        'ph-dusk',
    'pistachio-chomchom':  'ph-sage',
    'heritage-box':        'ph-warm-alt',
    'classic-box':         'ph-cool',
    'royal-box':           'ph-sand',
    'nolen-gur':           'ph-warm-alt',
  };

  itemsEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-img">
        <div class="img-wrap" style="aspect-ratio:1;border-radius:var(--r-sm)">
          <div class="img-ph ${phMap[item.id] || 'ph-warm'}"></div>
        </div>
      </div>
      <div class="cart-item-details">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-variant">${item.variant}</div>
        <div class="cart-item-row">
          <div class="cart-item-qty">
            <button class="cart-qty-btn" onclick="changeQty('${item.id}','${item.variant}',-1)">−</button>
            <span class="cart-qty-num">${item.qty}</span>
            <button class="cart-qty-btn" onclick="changeQty('${item.id}','${item.variant}',1)">+</button>
          </div>
          <span class="cart-item-price">AU$${(item.price * item.qty).toFixed(2)}</span>
        </div>
        <button class="cart-remove" onclick="removeFromCart('${item.id}','${item.variant}')">Remove</button>
      </div>
    </div>
  `).join('');

  const total    = cartTotal();
  const shipping = total >= 80 ? 0 : 8.50;

  const subtotalEl = document.getElementById('cart-subtotal');
  const totalEl    = document.getElementById('cart-total');
  const noteEl     = document.getElementById('shipping-note');

  if (subtotalEl) subtotalEl.textContent = 'AU$' + total.toFixed(2);
  if (totalEl)    totalEl.textContent    = 'AU$' + (total + shipping).toFixed(2);
  if (noteEl) {
    noteEl.textContent = shipping === 0
      ? 'Complimentary delivery applied.'
      : 'Add AU$' + (80 - total).toFixed(2) + ' more for free delivery.';
  }
}

/* ---- Cart Drawer ---- */
function openCart() {
  document.getElementById('cart-drawer')?.classList.add('open');
  document.getElementById('cart-overlay')?.classList.add('open');
  document.body.style.overflow = 'hidden';
  renderCart();
}

function closeCart() {
  document.getElementById('cart-drawer')?.classList.remove('open');
  document.getElementById('cart-overlay')?.classList.remove('open');
  document.body.style.overflow = '';
}

/* ---- Mobile Nav ---- */
function openMobileNav() {
  document.getElementById('mobile-nav')?.classList.add('open');
  document.getElementById('mobile-nav-overlay')?.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeMobileNav() {
  document.getElementById('mobile-nav')?.classList.remove('open');
  document.getElementById('mobile-nav-overlay')?.classList.remove('open');
  document.body.style.overflow = '';
}

/* ---- Toast ---- */
let toastTimer;
function showToast(msg) {
  let el = document.getElementById('toast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'toast';
    el.className = 'toast';
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 3000);
}

/* ---- Scroll Effects ---- */
function initScrollEffects() {
  const header = document.querySelector('.site-header');
  const onScroll = () => {
    if (header) header.classList.toggle('scrolled', window.scrollY > 10);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ---- Intersection Animations ---- */
function initAnimations() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -32px 0px' });

  document.querySelectorAll('.fade-up, .fade-in').forEach(el => obs.observe(el));
}

/* ---- Active Nav Link ---- */
function initActiveNav() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = (link.getAttribute('href') || '').split('/').pop();
    if (href === path) link.classList.add('active');
  });
}

/* ---- Size Option Toggles ---- */
function initSizeOptions() {
  document.querySelectorAll('.size-options').forEach(group => {
    group.querySelectorAll('.size-opt').forEach(btn => {
      btn.addEventListener('click', () => {
        group.querySelectorAll('.size-opt').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });
  });
}

/* ---- FAQ Accordion (homepage/shared) ---- */
function initFAQAccordion() {
  document.querySelectorAll('.faq-item').forEach(item => {
    const btn = item.querySelector('.faq-q');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });
}

/* ---- Filter Options (collection sidebar) ---- */
function initFilters() {
  document.querySelectorAll('.filter-opt').forEach(opt => {
    opt.addEventListener('click', () => {
      opt.classList.toggle('active');
    });
  });
}

/* ---- Contact Form ---- */
function initContactForm() {
  document.querySelectorAll('.contact-form').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      showToast('Message sent — we\'ll reply within one business day.');
      form.reset();
    });
  });
}

/* ---- Marquee Pause on Hover ---- */
function initMarquee() {
  const track = document.querySelector('.marquee-track');
  if (!track) return;
  track.addEventListener('mouseenter', () => track.style.animationPlayState = 'paused');
  track.addEventListener('mouseleave', () => track.style.animationPlayState = 'running');
}

/* ---- Init ---- */
document.addEventListener('DOMContentLoaded', () => {
  initScrollEffects();
  initAnimations();
  initActiveNav();
  initSizeOptions();
  initFAQAccordion();
  initFilters();
  initContactForm();
  initMarquee();
  updateCartCount();
});
