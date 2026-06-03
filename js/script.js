// =============================================
//   VELOUR — Western Dress Collection
//   script.js — All interactive functionality
// =============================================

// ---- Dress Data ----
const dresses = [
  {
    id: 1,
    name: "Floral Maxi Dress",
    category: "summer",
    price: 1499,
    originalPrice: 1999,
    rating: 4.5,
    reviews: 128,
    badge: "sale",
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600&q=80",
    description: "A breezy floral maxi dress perfect for summer outings and beach getaways. Features a relaxed silhouette with flutter sleeves and an elastic waist.",
    features: ["100% Cotton fabric", "Machine washable", "Adjustable straps", "Available in 3 colors"],
    sizes: ["XS", "S", "M", "L", "XL"]
  },
  {
    id: 2,
    name: "Velvet Wrap Dress",
    category: "party",
    price: 2899,
    originalPrice: null,
    rating: 5,
    reviews: 94,
    badge: "new",
    image: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=600&q=80",
    description: "Luxurious velvet wrap dress that drapes beautifully, offering a timeless silhouette for evening events and cocktail parties.",
    features: ["Premium velvet fabric", "Wrap-around tie belt", "Deep V-neckline", "Dry clean only"],
    sizes: ["XS", "S", "M", "L"]
  },
  {
    id: 3,
    name: "Linen Shirt Dress",
    category: "casual",
    price: 1199,
    originalPrice: null,
    rating: 4,
    reviews: 76,
    badge: null,
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&q=80",
    description: "Effortlessly chic linen shirt dress ideal for brunch dates or casual city walks. Lightweight and breathable with a classic button-down front.",
    features: ["Pure linen blend", "Relaxed fit", "Two front pockets", "Unlined"],
    sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 4,
    name: "Power Blazer Dress",
    category: "formal",
    price: 3499,
    originalPrice: 4199,
    rating: 4.5,
    reviews: 52,
    badge: "sale",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80",
    description: "A structured blazer dress that commands attention in any boardroom or formal setting. Clean tailoring with sharp lapels and a sleek silhouette.",
    features: ["Structured crepe fabric", "Single-button closure", "Notched lapels", "Fully lined"],
    sizes: ["XS", "S", "M", "L", "XL"]
  },
  {
    id: 5,
    name: "Boho Sundress",
    category: "summer",
    price: 999,
    originalPrice: null,
    rating: 4,
    reviews: 203,
    badge: "hot",
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&q=80",
    description: "Free-spirited boho sundress with delicate embroidery and tiered hemline. Perfect for festivals, beach days, or afternoon strolls.",
    features: ["Soft rayon fabric", "Embroidered bodice", "Tiered hem", "Smocked back panel"],
    sizes: ["XS", "S", "M", "L"]
  },
  {
    id: 6,
    name: "Sequin Mini Dress",
    category: "party",
    price: 2199,
    originalPrice: 2799,
    rating: 5,
    reviews: 167,
    badge: "hot",
    image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&q=80",
    description: "Dazzling sequin mini dress designed to turn heads on the dance floor. All-over shimmer with a flattering fitted cut and comfortable stretch lining.",
    features: ["All-over sequin embellishment", "Stretch lining for comfort", "Round neckline", "Short length"],
    sizes: ["XS", "S", "M", "L"]
  },
  {
    id: 7,
    name: "Classic Shirt Dress",
    category: "formal",
    price: 1799,
    originalPrice: null,
    rating: 4,
    reviews: 89,
    badge: "new",
    image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600&q=80",
    description: "A professional shirt dress with an elegant tailored fit. Versatile enough for office wear or smart casual events.",
    features: ["Premium poplin fabric", "Collar and button front", "Belted waist", "Knee-length hemline"],
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: 8,
    name: "Denim A-Line Dress",
    category: "casual",
    price: 1349,
    originalPrice: null,
    rating: 4.5,
    reviews: 311,
    badge: null,
    image: "https://images.unsplash.com/photo-1566479179817-02e3d77d7f87?w=600&q=80",
    description: "A casual denim A-line dress with a flattering flared skirt. Day-to-night versatility — pair with sneakers or heels effortlessly.",
    features: ["Stretch denim fabric", "A-line silhouette", "Side zip closure", "Slight stretch for comfort"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"]
  },
  {
    id: 9,
    name: "Ruffle Midi Dress",
    category: "party",
    price: 2499,
    originalPrice: 2999,
    rating: 4.5,
    reviews: 74,
    badge: "sale",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&q=80",
    description: "Romantic ruffle midi dress with cascading layers that create movement and drama. Ideal for garden parties and evening events.",
    features: ["Chiffon overlay", "Tiered ruffle hem", "V-neck cut", "Hidden back zipper"],
    sizes: ["XS", "S", "M", "L"]
  }
];

// ---- State ----
let cart = JSON.parse(localStorage.getItem('velour_cart') || '[]');
let wishlist = JSON.parse(localStorage.getItem('velour_wishlist') || '[]');
let activeCategory = 'all';
let searchQuery = '';
let sortBy = 'default';

// ---- Init ----
document.addEventListener('DOMContentLoaded', () => {
  detectPage();
  initTheme();
  updateCartUI();

  // Intersection Observer for animations
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.page-section').forEach(el => observer.observe(el));
});

function detectPage() {
  const path = window.location.pathname;
  if (path.includes('dresses')) renderDresses();
  if (path.includes('contact')) initContactForm();
  if (path.includes('index') || path.endsWith('/')) renderHomeCards();
}

// =============================================
//   THEME (Dark / Light)
// =============================================
function initTheme() {
  const saved = localStorage.getItem('velour_theme');
  if (saved === 'dark') document.body.classList.add('dark-mode');
  updateToggleLabel();
}

function toggleTheme() {
  document.body.classList.toggle('dark-mode');
  const isDark = document.body.classList.contains('dark-mode');
  localStorage.setItem('velour_theme', isDark ? 'dark' : 'light');
  updateToggleLabel();
}

function updateToggleLabel() {
  const btn = document.getElementById('themeToggle');
  if (!btn) return;
  const isDark = document.body.classList.contains('dark-mode');
  btn.innerHTML = isDark
    ? '<i class="bi bi-sun"></i> Light'
    : '<i class="bi bi-moon"></i> Dark';
}

// =============================================
//   RENDER CARDS
// =============================================
function renderHomeCards() {
  const grid = document.getElementById('homeGrid');
  if (!grid) return;
  const featured = dresses.slice(0, 3);
  grid.innerHTML = featured.map(d => cardHTML(d)).join('');
  attachCardEvents();
}

function renderDresses() {
  applyFilters();

  // Attach filter & search listeners
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.dataset.cat;
      applyFilters();
    });
  });

  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', e => {
      searchQuery = e.target.value.trim().toLowerCase();
      applyFilters();
    });
  }

  const sortSelect = document.getElementById('sortSelect');
  if (sortSelect) {
    sortSelect.addEventListener('change', e => {
      sortBy = e.target.value;
      applyFilters();
    });
  }
}

function applyFilters() {
  let filtered = dresses.filter(d => {
    const matchCat = activeCategory === 'all' || d.category === activeCategory;
    const matchSearch = d.name.toLowerCase().includes(searchQuery) ||
                        d.category.toLowerCase().includes(searchQuery);
    return matchCat && matchSearch;
  });

  // Sort
  if (sortBy === 'price-asc') filtered.sort((a, b) => a.price - b.price);
  else if (sortBy === 'price-desc') filtered.sort((a, b) => b.price - a.price);
  else if (sortBy === 'rating') filtered.sort((a, b) => b.rating - a.rating);

  const grid = document.getElementById('dressGrid');
  const noRes = document.getElementById('noResults');

  if (!grid) return;

  if (filtered.length === 0) {
    grid.innerHTML = '';
    noRes?.classList.add('show');
  } else {
    noRes?.classList.remove('show');
    grid.innerHTML = filtered.map((d, i) => `
      <div class="col-12 col-sm-6 col-lg-4" style="animation-delay:${i * 0.08}s">
        ${cardHTML(d)}
      </div>
    `).join('');
    attachCardEvents();
  }
}

function cardHTML(d) {
  const stars = starsHTML(d.rating);
  const isWished = wishlist.includes(d.id);
  const badge = d.badge
    ? `<span class="card-badge badge-${d.badge}">${d.badge}</span>`
    : '';
  const origPrice = d.originalPrice
    ? `<span class="price-original">₹${d.originalPrice.toLocaleString()}</span>`
    : '';

  return `
    <div class="dress-card h-100" data-id="${d.id}">
      <div class="card-img-wrapper">
        ${badge}
        <button class="wishlist-btn ${isWished ? 'wishlisted' : ''}" data-id="${d.id}" onclick="toggleWishlist(event,${d.id})">
          <svg viewBox="0 0 24 24" fill="${isWished ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>
        <img src="${d.image}" alt="${d.name}" loading="lazy">
        <div class="card-overlay">
          <button class="quick-view-btn" onclick="openModal(event,${d.id})">Quick View</button>
        </div>
      </div>
      <div class="card-body">
        <div class="card-category">${d.category}</div>
        <h5 class="card-title">${d.name}</h5>
        <div class="card-rating">${stars}<span>(${d.reviews})</span></div>
        <div class="price-row">
          <div>
            <div class="price-current">₹${d.price.toLocaleString()}</div>
            ${origPrice}
          </div>
          <button class="add-cart-btn" data-id="${d.id}" onclick="addToCart(event,${d.id})">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  `;
}

function starsHTML(rating) {
  let html = '';
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) html += '<i class="bi bi-star-fill"></i>';
    else if (i - 0.5 <= rating) html += '<i class="bi bi-star-half"></i>';
    else html += '<i class="bi bi-star"></i>';
  }
  return html;
}

function attachCardEvents() {
  document.querySelectorAll('.dress-card').forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('.add-cart-btn') || e.target.closest('.wishlist-btn') || e.target.closest('.quick-view-btn')) return;
      openModal(e, parseInt(card.dataset.id));
    });
  });
}

// =============================================
//   CART
// =============================================
function addToCart(e, id) {
  e.stopPropagation();
  const dress = dresses.find(d => d.id === id);
  if (!dress) return;

  const existing = cart.find(i => i.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ id, name: dress.name, price: dress.price, image: dress.image, qty: 1, category: dress.category });
  }

  saveCart();
  updateCartUI();
  showCartFeedback(e.target);
  openCartDrawer();
}

function showCartFeedback(btn) {
  btn.textContent = '✓ Added';
  btn.classList.add('added');
  setTimeout(() => {
    btn.textContent = 'Add to Cart';
    btn.classList.remove('added');
  }, 1800);
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
  updateCartUI();
  renderCartDrawer();
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) return removeFromCart(id);
  saveCart();
  updateCartUI();
  renderCartDrawer();
}

function saveCart() {
  localStorage.setItem('velour_cart', JSON.stringify(cart));
}

function updateCartUI() {
  const total = cart.reduce((s, i) => s + i.qty, 0);
  document.querySelectorAll('#cartCount').forEach(el => {
    el.textContent = total;
    el.style.display = total > 0 ? 'inline-flex' : 'none';
  });
}

function openCartDrawer() {
  document.getElementById('cartOverlay')?.classList.add('open');
  document.getElementById('cartDrawer')?.classList.add('open');
  renderCartDrawer();
}

function closeCartDrawer() {
  document.getElementById('cartOverlay')?.classList.remove('open');
  document.getElementById('cartDrawer')?.classList.remove('open');
}

function renderCartDrawer() {
  const container = document.getElementById('cartItemsList');
  const totalEl = document.getElementById('cartTotalPrice');
  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="margin:0 auto; color: var(--mist)">
          <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
        </svg>
        <p>Your bag is empty</p>
      </div>
    `;
    if (totalEl) totalEl.textContent = '₹0';
    return;
  }

  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img class="cart-item-img" src="${item.image}" alt="${item.name}">
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-sub">${item.category}</div>
        <div class="cart-qty-row">
          <button class="qty-btn" onclick="changeQty(${item.id},-1)">−</button>
          <span class="qty-val">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id},1)">+</button>
          <button class="remove-item-btn" onclick="removeFromCart(${item.id})" title="Remove">
            <i class="bi bi-x-lg"></i>
          </button>
        </div>
      </div>
      <div class="cart-item-price">₹${(item.price * item.qty).toLocaleString()}</div>
    </div>
  `).join('');

  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  if (totalEl) totalEl.textContent = `₹${total.toLocaleString()}`;
}

// =============================================
//   WISHLIST
// =============================================
function toggleWishlist(e, id) {
  e.stopPropagation();
  const btn = e.currentTarget;
  const idx = wishlist.indexOf(id);
  if (idx === -1) {
    wishlist.push(id);
    btn.classList.add('wishlisted');
    btn.style.color = '#c0392b';
  } else {
    wishlist.splice(idx, 1);
    btn.classList.remove('wishlisted');
    btn.style.color = '';
  }
  localStorage.setItem('velour_wishlist', JSON.stringify(wishlist));
}

// =============================================
//   MODAL
// =============================================
function openModal(e, id) {
  e?.stopPropagation();
  const dress = dresses.find(d => d.id === id);
  if (!dress) return;

  const modalEl = document.getElementById('dressModal');
  if (!modalEl) return;

  // Populate modal
  document.getElementById('modalImg').src = dress.image;
  document.getElementById('modalImg').alt = dress.name;
  document.getElementById('modalCategory').textContent = dress.category;
  document.getElementById('modalTitle').textContent = dress.name;
  document.getElementById('modalRating').innerHTML = starsHTML(dress.rating) + ` <small>(${dress.reviews} reviews)</small>`;
  document.getElementById('modalPrice').textContent = `₹${dress.price.toLocaleString()}`;
  document.getElementById('modalDesc').textContent = dress.description;
  document.getElementById('modalFeatures').innerHTML = dress.features.map(f => `<li>${f}</li>`).join('');
  document.getElementById('modalSizes').innerHTML = dress.sizes.map(s =>
    `<button class="size-btn" onclick="selectSize(this)">${s}</button>`
  ).join('');

  document.getElementById('modalAddCart').onclick = () => {
    cart.push({ id: dress.id, name: dress.name, price: dress.price, image: dress.image, qty: 1, category: dress.category });
    saveCart();
    updateCartUI();
    bootstrap.Modal.getInstance(modalEl)?.hide();
    openCartDrawer();
  };

  const modal = new bootstrap.Modal(modalEl);
  modal.show();
}

function selectSize(btn) {
  document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
}

// =============================================
//   CONTACT FORM
// =============================================
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    const name = document.getElementById('nameInput');
    const email = document.getElementById('emailInput');
    const message = document.getElementById('messageInput');

    // Validate name
    if (!name.value.trim() || name.value.trim().length < 2) {
      name.classList.add('is-invalid');
      valid = false;
    } else {
      name.classList.remove('is-invalid');
      name.classList.add('is-valid');
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value.trim())) {
      email.classList.add('is-invalid');
      valid = false;
    } else {
      email.classList.remove('is-invalid');
      email.classList.add('is-valid');
    }

    // Validate message
    if (!message.value.trim() || message.value.trim().length < 10) {
      message.classList.add('is-invalid');
      valid = false;
    } else {
      message.classList.remove('is-invalid');
      message.classList.add('is-valid');
    }

    if (valid) {
      document.getElementById('successMsg').classList.add('show');
      form.reset();
      form.querySelectorAll('.is-valid').forEach(el => el.classList.remove('is-valid'));
      setTimeout(() => document.getElementById('successMsg').classList.remove('show'), 5000);
    }
  });

  // Real-time validation
  ['nameInput', 'emailInput', 'messageInput'].forEach(id => {
    const el = document.getElementById(id);
    el?.addEventListener('input', () => {
      if (el.classList.contains('is-invalid')) el.classList.remove('is-invalid');
    });
  });
}
