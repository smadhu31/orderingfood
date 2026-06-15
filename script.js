/* ═══════════════ DATA ═══════════════ */
const restaurants = [
  { id: 1, name: "Napoli House", emoji: "🍕", cuisine: "Italian", rating: 4.9, time: "22–32 min", minOrder: 12, badge: "Top Rated", tags: ["Pizza", "Pasta"], category: "Pizza" },
  { id: 2, name: "Umami Ramen", emoji: "🍜", cuisine: "Japanese", rating: 4.8, time: "18–28 min", minOrder: 10, badge: "New", tags: ["Ramen", "Gyoza"], category: "Ramen" },
  { id: 3, name: "Burgerhaus", emoji: "🍔", cuisine: "American", rating: 4.7, time: "15–25 min", minOrder: 8, badge: "Popular", tags: ["Burgers", "Fries"], category: "Burgers" },
  { id: 4, name: "Sakura Sushi", emoji: "🍱", cuisine: "Japanese", rating: 4.9, time: "25–40 min", minOrder: 15, badge: "Premium", tags: ["Sushi", "Sashimi"], category: "Sushi" },
  { id: 5, name: "El Bandido", emoji: "🌮", cuisine: "Mexican", rating: 4.6, time: "20–30 min", minOrder: 9, badge: null, tags: ["Tacos", "Burritos"], category: "Tacos" },
  { id: 6, name: "The Green Bowl", emoji: "🥗", cuisine: "Healthy", rating: 4.7, time: "18–26 min", minOrder: 10, badge: "Healthy", tags: ["Salads", "Bowls"], category: "Salads" },
  { id: 7, name: "Sugar Studio", emoji: "🍰", cuisine: "Desserts", rating: 4.8, time: "20–35 min", minOrder: 12, badge: "Fan Fave", tags: ["Cakes", "Waffles"], category: "Desserts" },
  { id: 8, name: "Boba Bazaar", emoji: "🧋", cuisine: "Drinks", rating: 4.5, time: "12–20 min", minOrder: 6, badge: null, tags: ["Bubble Tea", "Juice"], category: "Drinks" }
];

const dishes = [
  { id: 101, name: "Margherita Classica", restaurant: "Napoli House", emoji: "🍕", price: 14.99, category: "Pizza" },
  { id: 102, name: "Tonkotsu Ramen", restaurant: "Umami Ramen", emoji: "🍜", price: 12.99, category: "Ramen" },
  { id: 103, name: "Smash Burger", restaurant: "Burgerhaus", emoji: "🍔", price: 13.49, category: "Burgers" },
  { id: 104, name: "Dragon Roll", restaurant: "Sakura Sushi", emoji: "🍣", price: 17.99, category: "Sushi" },
  { id: 105, name: "Street Tacos x3", restaurant: "El Bandido", emoji: "🌮", price: 10.99, category: "Tacos" },
  { id: 106, name: "Quinoa Power Bowl", restaurant: "The Green Bowl", emoji: "🥗", price: 11.99, category: "Salads" },
  { id: 107, name: "Matcha Lava Cake", restaurant: "Sugar Studio", emoji: "🍰", price: 8.99, category: "Desserts" },
  { id: 108, name: "Brown Sugar Boba", restaurant: "Boba Bazaar", emoji: "🧋", price: 6.99, category: "Drinks" },
  { id: 109, name: "Truffle Pepperoni", restaurant: "Napoli House", emoji: "🍕", price: 16.99, category: "Pizza" },
  { id: 110, name: "Spicy Tuna Bowl", restaurant: "Sakura Sushi", emoji: "🍱", price: 15.49, category: "Sushi" },
  { id: 111, name: "BBQ Bacon Burger", restaurant: "Burgerhaus", emoji: "🍔", price: 14.99, category: "Burgers" },
  { id: 112, name: "Mango Tango Shake", restaurant: "Boba Bazaar", emoji: "🥤", price: 5.99, category: "Drinks" }
];

/* ═══════════════ STATE ═══════════════ */
let cart = {};
let currentSlide = 0;
let slideInterval;
let activeCategory = 'All';
let userEmail = '';

/* ═══════════════ LOGIN ═══════════════ */
function handleLogin() {
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value.trim();
  const errEl = document.getElementById('loginError');

  if (!email || !password) {
    errEl.classList.remove('hidden');
    errEl.textContent = 'Please enter your email and password.';
    shake(document.querySelector('.login-card'));
    return;
  }

  errEl.classList.add('hidden');
  const btn = document.querySelector('.btn-login');
  btn.textContent = 'Signing in…';
  btn.disabled = true;

  userEmail = email;

  setTimeout(() => {
    document.getElementById('loginPage').style.display = 'none';
    document.getElementById('homePage').style.display = 'block';
    initHome();
  }, 700);
}

function handleSocialLogin(provider) {
  const btn = document.querySelector('.btn-login');
  userEmail = `user@${provider.toLowerCase()}.com`;
  showToast(`Connecting with ${provider}…`);
  setTimeout(() => {
    document.getElementById('loginPage').style.display = 'none';
    document.getElementById('homePage').style.display = 'block';
    initHome();
  }, 900);
}

function logout() {
  document.getElementById('profilePanel').style.display = 'none';
  document.getElementById('homePage').style.display = 'none';
  document.getElementById('loginPage').style.display = 'block';
  document.getElementById('email').value = '';
  document.getElementById('password').value = '';
  cart = {};
  renderCart();
  stopSlideshow();
}

function shake(el) {
  el.style.animation = 'none';
  el.offsetHeight;
  el.style.animation = 'shake 0.4s ease';
}

function togglePassword() {
  const input = document.getElementById('password');
  input.type = input.type === 'password' ? 'text' : 'password';
}

/* ═══════════════ HOME INIT ═══════════════ */
function initHome() {
  const initial = userEmail.charAt(0).toUpperCase() || 'U';
  document.getElementById('userInitial').textContent = initial;
  document.getElementById('profileInitial').textContent = initial;
  document.getElementById('profileName').textContent = userEmail.split('@')[0];
  document.getElementById('profileEmail').textContent = userEmail;

  renderRestaurants(restaurants);
  renderDishes(dishes);
  startSlideshow();
  initScrollAnimations();
  updateCartCount();

  window.scrollTo({ top: 0 });
}

/* ═══════════════ RENDER RESTAURANTS ═══════════════ */
function renderRestaurants(data) {
  const grid = document.getElementById('restaurantGrid');
  if (!data.length) {
    grid.innerHTML = '<p style="color:rgba(240,237,232,0.4);grid-column:1/-1">No restaurants found.</p>';
    return;
  }
  grid.innerHTML = data.map(r => `
    <div class="restaurant-card fade-up" onclick="showToast('Opening ${r.name}…')">
      <div class="rest-img">
        ${r.emoji}
        ${r.badge ? `<span class="rest-badge">${r.badge}</span>` : ''}
      </div>
      <div class="rest-body">
        <div class="rest-name">${r.name}</div>
        <div class="rest-meta">
          <span class="rest-rating">★ ${r.rating}</span>
          <span>· ${r.time}</span>
          <span>· $${r.minOrder} min</span>
        </div>
        <div class="rest-tags">
          ${r.tags.map(t => `<span class="rest-tag">${t}</span>`).join('')}
        </div>
      </div>
    </div>
  `).join('');
  observeElements();
}

/* ═══════════════ RENDER DISHES ═══════════════ */
function renderDishes(data) {
  const grid = document.getElementById('dishesGrid');
  if (!data.length) {
    grid.innerHTML = '<p style="color:rgba(240,237,232,0.4);grid-column:1/-1">No dishes found.</p>';
    return;
  }
  grid.innerHTML = data.map(d => `
    <div class="dish-card fade-up">
      <div class="dish-emoji">${d.emoji}</div>
      <div class="dish-name">${d.name}</div>
      <div class="dish-rest">${d.restaurant}</div>
      <div class="dish-footer">
        <span class="dish-price">$${d.price.toFixed(2)}</span>
        <button class="btn-add" onclick="addToCart(${d.id})">+ Add</button>
      </div>
    </div>
  `).join('');
  observeElements();
}

/* ═══════════════ CATEGORY FILTER ═══════════════ */
function filterByCategory(cat) {
  activeCategory = cat;
  document.querySelectorAll('.cat-chip').forEach(c => {
    c.classList.toggle('active', c.textContent.trim().includes(cat === 'All' ? 'All' : cat));
  });

  const filteredRests = cat === 'All' ? restaurants : restaurants.filter(r => r.category === cat);
  const filteredDishes = cat === 'All' ? dishes : dishes.filter(d => d.category === cat);

  renderRestaurants(filteredRests);
  renderDishes(filteredDishes);
}

/* ═══════════════ SEARCH ═══════════════ */
function searchItems() {
  const q = document.getElementById('navSearch').value.toLowerCase().trim();

  let existing = document.getElementById('searchResults');
  if (existing) existing.remove();

  if (!q) return;

  const matchRests = restaurants.filter(r =>
    r.name.toLowerCase().includes(q) || r.cuisine.toLowerCase().includes(q) || r.tags.some(t => t.toLowerCase().includes(q))
  );
  const matchDishes = dishes.filter(d =>
    d.name.toLowerCase().includes(q) || d.restaurant.toLowerCase().includes(q) || d.category.toLowerCase().includes(q)
  );

  const all = [
    ...matchRests.slice(0, 3).map(r => ({ emoji: r.emoji, label: r.name, sub: r.cuisine, type: 'restaurant', id: r.id })),
    ...matchDishes.slice(0, 4).map(d => ({ emoji: d.emoji, label: d.name, sub: d.restaurant, type: 'dish', id: d.id }))
  ];

  if (!all.length) return;

  const wrap = document.querySelector('.nav-search-wrap');
  wrap.style.position = 'relative';
  const resultsEl = document.createElement('div');
  resultsEl.id = 'searchResults';
  resultsEl.className = 'search-results';
  resultsEl.innerHTML = all.map(item => `
    <div class="search-result-item" onclick="handleSearchClick('${item.type}', ${item.id})">
      <span>${item.emoji}</span>
      <div>
        <div style="font-weight:500">${item.label}</div>
        <div style="font-size:0.75rem;color:rgba(240,237,232,0.45)">${item.sub}</div>
      </div>
    </div>
  `).join('');
  wrap.appendChild(resultsEl);
}

function handleSearchClick(type, id) {
  document.getElementById('navSearch').value = '';
  const existing = document.getElementById('searchResults');
  if (existing) existing.remove();

  if (type === 'dish') {
    addToCart(id);
  } else {
    const rest = restaurants.find(r => r.id === id);
    if (rest) showToast(`Opening ${rest.name}…`);
  }
}

document.addEventListener('click', e => {
  if (!e.target.closest('.nav-search-wrap')) {
    const el = document.getElementById('searchResults');
    if (el) el.remove();
  }
});

/* ═══════════════ CART ═══════════════ */
function addToCart(dishId) {
  const dish = dishes.find(d => d.id === dishId);
  if (!dish) return;

  if (!cart[dishId]) {
    cart[dishId] = { ...dish, qty: 0 };
  }
  cart[dishId].qty++;
  renderCart();
  showToast(`${dish.emoji} ${dish.name} added!`);
  updateCartCount();
}

function updateQty(dishId, delta) {
  if (!cart[dishId]) return;
  cart[dishId].qty += delta;
  if (cart[dishId].qty <= 0) delete cart[dishId];
  renderCart();
  updateCartCount();
}

function renderCart() {
  const container = document.getElementById('cartItems');
  const footer = document.getElementById('cartFooter');
  const items = Object.values(cart);

  if (!items.length) {
    container.innerHTML = `
      <div class="cart-empty">
        <div class="empty-icon">🛒</div>
        <p>Your cart is empty</p>
        <span>Add some delicious items!</span>
      </div>`;
    footer.style.display = 'none';
    return;
  }

  container.innerHTML = items.map(item => `
    <div class="cart-item">
      <div style="font-size:1.8rem">${item.emoji}</div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</div>
      </div>
      <div class="cart-item-qty">
        <button class="qty-btn" onclick="updateQty(${item.id}, -1)">−</button>
        <span class="qty-num">${item.qty}</span>
        <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
      </div>
    </div>
  `).join('');

  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  document.getElementById('cartSubtotal').textContent = '$' + subtotal.toFixed(2);
  document.getElementById('cartTotal').textContent = '$' + (subtotal + 2.99).toFixed(2);
  footer.style.display = 'block';
}

function updateCartCount() {
  const total = Object.values(cart).reduce((s, i) => s + i.qty, 0);
  const badge = document.getElementById('cartCount');
  badge.textContent = total;
  badge.classList.toggle('visible', total > 0);
}

function toggleCart() {
  const sidebar = document.getElementById('cartSidebar');
  const overlay = document.getElementById('cartOverlay');
  const open = sidebar.classList.toggle('open');
  overlay.classList.toggle('active', open);
  if (open) document.body.style.overflow = 'hidden';
  else document.body.style.overflow = '';
}

/* ═══════════════ PROFILE ═══════════════ */
function toggleProfile() {
  const panel = document.getElementById('profilePanel');
  panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
}

document.addEventListener('click', e => {
  if (!e.target.closest('.user-avatar') && !e.target.closest('.profile-panel')) {
    const panel = document.getElementById('profilePanel');
    if (panel) panel.style.display = 'none';
  }
});

/* ═══════════════ SLIDESHOW ═══════════════ */
function goToSlide(n) {
  const slides = document.getElementById('heroSlides');
  const dots = document.querySelectorAll('.dot');
  slides.querySelectorAll('.hero-slide').forEach((s, i) => {
    s.classList.toggle('active', i === n);
  });
  dots.forEach((d, i) => d.classList.toggle('active', i === n));
  slides.style.transform = `translateX(-${n * 100}%)`;
  currentSlide = n;
}

function startSlideshow() {
  goToSlide(0);
  slideInterval = setInterval(() => {
    const total = document.querySelectorAll('.hero-slide').length;
    goToSlide((currentSlide + 1) % total);
  }, 4500);
}

function stopSlideshow() {
  clearInterval(slideInterval);
}

/* ═══════════════ ORDER ═══════════════ */
function placeOrder() {
  toggleCart();
  setTimeout(() => {
    document.getElementById('orderModal').style.display = 'flex';
    cart = {};
    renderCart();
    updateCartCount();
  }, 300);
}

function closeOrderModal() {
  document.getElementById('orderModal').style.display = 'none';
}

/* ═══════════════ PROMO ═══════════════ */
function applyPromo(code) {
  showToast(`🎉 Code ${code} applied — 40% OFF!`);
}

/* ═══════════════ CONTACT ═══════════════ */
function submitContact(e) {
  e.preventDefault();
  showToast('✉️ Message sent! We\'ll reply soon.');
  e.target.reset();
}

/* ═══════════════ TOAST ═══════════════ */
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), 2800);
}

/* ═══════════════ SCROLL ANIMATIONS ═══════════════ */
function initScrollAnimations() {
  observeElements();
}

function observeElements() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.08 });

  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
}

/* ═══════════════ NAVBAR SCROLL ═══════════════ */
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  if (!nav) return;
  nav.style.borderBottomColor = window.scrollY > 10 ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.05)';
});

/* ═══════════════ SHAKE KEYFRAME ═══════════════ */
const style = document.createElement('style');
style.textContent = `
@keyframes shake {
  0%,100% { transform: translateX(0); }
  20% { transform: translateX(-8px); }
  40% { transform: translateX(8px); }
  60% { transform: translateX(-5px); }
  80% { transform: translateX(5px); }
}`;
document.head.appendChild(style);

/* ═══════════════ KEYBOARD ═══════════════ */
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && document.getElementById('loginPage').style.display !== 'none') {
    handleLogin();
  }
  if (e.key === 'Escape') {
    const cart = document.getElementById('cartSidebar');
    if (cart && cart.classList.contains('open')) toggleCart();
    const modal = document.getElementById('orderModal');
    if (modal && modal.style.display !== 'none') closeOrderModal();
    const panel = document.getElementById('profilePanel');
    if (panel) panel.style.display = 'none';
  }
});
