/* =========================================================
   WOKRUSH — Menu, Live Cart, Filters & Outlet Finder
   ========================================================= */

const MENU_ITEMS = [
  { id: 'solo-combo', name: 'Solo Wok Box', category: 'combos', price: 299, veg: true, spice: 2, desc: 'Burnt Garlic Noodles or Fried Rice + Crispy Manchurian + Lime Soda.', hiddenFromGrid: true },
  { id: 'duo-combo', name: 'Duo Street Feast', category: 'combos', price: 599, veg: true, spice: 2, desc: '2 Mains + 6-pc Dim Sum Basket + Chili Garlic Dip + 2 Drinks.', hiddenFromGrid: true },
  { id: 'squad-combo', name: 'Squad Wok Bucket', category: 'combos', price: 1099, veg: false, spice: 3, desc: '3 Wok Bowls + Honey Chili Potato + 8 Spring Rolls + 4 Drinks.', hiddenFromGrid: true },

  { id: 'schezwan-chicken', name: 'Fiery Schezwan Chicken Bowl', category: 'bowls', price: 269, veg: false, spice: 3, desc: 'Crispy chicken tossed in house Sichuan chili sauce over steamed jasmine rice.' },
  { id: 'kungpao-paneer', name: 'Kung Pao Paneer Bowl', category: 'bowls', price: 249, veg: true, spice: 2, desc: 'Charred paneer cubes, roasted peanuts, bell peppers & wok-fried rice.' },
  { id: 'teriyaki-tofu', name: 'Smoky Garlic Tofu Bowl', category: 'bowls', price: 239, veg: true, spice: 1, desc: 'Golden silken tofu, broccoli, bok choy & glossy ginger-soy glaze.' },

  { id: 'hakka-veg', name: 'Street Hakka Noodles', category: 'noodles', price: 199, veg: true, spice: 1, desc: 'High-flame tossed noodles with cabbage, scallions & smoky soy.' },
  { id: 'burnt-garlic-rice', name: 'Burnt Garlic Fried Rice', category: 'noodles', price: 209, veg: true, spice: 1, desc: 'Fragrant wok rice loaded with golden fried garlic chips and spring onion.' },
  { id: 'chili-garlic-noodles', name: 'Chili Garlic Chicken Noodles', category: 'noodles', price: 259, veg: false, spice: 3, desc: 'Spicy Guntur chili oil noodles crowned with shredded wok-seared chicken.' },

  { id: 'veg-dimsum', name: 'Crystal Veg Dim Sum (6 pcs)', category: 'starters', price: 219, veg: true, spice: 1, desc: 'Translucent steamed dumplings stuffed with shiitake, carrot & water chestnut.' },
  { id: 'honey-chili-potato', name: 'Crispy Honey Chili Potato', category: 'starters', price: 189, veg: true, spice: 2, desc: 'Double-fried potato batons glazed in sweet-heat sesame chili sauce.' },
  { id: 'chicken-momos', name: 'Pan-Seared Chicken Dumplings', category: 'starters', price: 249, veg: false, spice: 2, desc: 'Golden crispy-bottom dumplings served with roasted tomato chili oil.' },
];

const OUTLETS = {
  mumbai: [
    { name: 'Bandra West', addr: 'Shop 4, Pali Hill Junction, Linking Rd, Mumbai 400050', hours: '11:30 AM – 1:00 AM', phone: '+91 98111 22334' },
    { name: 'Andheri Lokhandwala', addr: 'Ground Floor, Cross Road 2, Andheri West, Mumbai 400053', hours: '12:00 PM – 1:00 AM', phone: '+91 98111 22335' },
    { name: 'Lower Parel', addr: 'Unit 12, Kamala Mills Compound, Mumbai 400013', hours: '11:30 AM – 12:30 AM', phone: '+91 98111 22336' },
  ],
  bengaluru: [
    { name: 'Indiranagar 100ft Rd', addr: '712, 100 Feet Road, HAL 2nd Stage, Bengaluru 560038', hours: '11:30 AM – 1:00 AM', phone: '+91 98450 11221' },
    { name: 'Koramangala 5th Block', addr: '42, Jyoti Nivas College Rd, Bengaluru 560095', hours: '12:00 PM – 1:00 AM', phone: '+91 98450 11222' },
    { name: 'HSR Layout', addr: '27th Main, Sector 1, Bengaluru 560102', hours: '11:30 AM – 12:30 AM', phone: '+91 98450 11223' },
  ],
  delhi: [
    { name: 'Hauz Khas', addr: 'A-14, Main Market, Hauz Khas, New Delhi 110016', hours: '12:00 PM – 1:00 AM', phone: '+91 98100 55441' },
    { name: 'CyberHub Gurugram', addr: 'Ground Level, DLF Cyber City, Gurugram 122002', hours: '11:30 AM – 12:30 AM', phone: '+91 98100 55442' },
    { name: 'Connaught Place', addr: 'M-28, Outer Circle, CP, New Delhi 110001', hours: '11:30 AM – 12:00 AM', phone: '+91 98100 55443' },
  ],
  pune: [
    { name: 'Koregaon Park', addr: 'Lane 7, North Main Road, Pune 411001', hours: '12:00 PM – 1:00 AM', phone: '+91 98220 77881' },
    { name: 'Viman Nagar', addr: 'Symbiosis Road, Clover Park, Pune 411014', hours: '11:30 AM – 12:30 AM', phone: '+91 98220 77882' },
    { name: 'Baner High Street', addr: 'Unit 6, Balewadi High Street, Pune 411045', hours: '12:00 PM – 12:30 AM', phone: '+91 98220 77883' },
  ],
};

function formatINR(num) {
  return `₹${Math.round(num).toLocaleString('en-IN')}`;
}

let activeFilter = 'all';
let vegOnly = false;
const cart = new Map(); // id -> qty

/* --- Render Menu Grid --- */
const menuGrid = document.getElementById('menuGrid');

function renderMenu() {
  if (!menuGrid) return;
  const visible = MENU_ITEMS.filter((item) => {
    if (item.hiddenFromGrid) return false;
    if (vegOnly && !item.veg) return false;
    if (activeFilter !== 'all' && item.category !== activeFilter) return false;
    return true;
  });

  if (!visible.length) {
    menuGrid.innerHTML = '<p style="color:#5C534C;">No dishes match this filter. Try toggling off Veg Only.</p>';
    return;
  }

  menuGrid.innerHTML = visible
    .map(
      (item) => `
      <article class="dish-card">
        <div class="dish-top">
          <span class="diet-dot ${item.veg ? '' : 'nonveg'}" title="${item.veg ? 'Vegetarian' : 'Non-Vegetarian'}"></span>
          <span class="spice-level" aria-label="Spice level ${item.spice} out of 3">${'🌶️'.repeat(item.spice)}</span>
        </div>
        <h3>${item.name}</h3>
        <p>${item.desc}</p>
        <div class="dish-footer">
          <span class="dish-price">${formatINR(item.price)}</span>
          <button class="add-btn" data-add-item="${item.id}">+ Add</button>
        </div>
      </article>
    `
    )
    .join('');
}

document.querySelectorAll('.chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    activeFilter = chip.dataset.filter;
    document.querySelectorAll('.chip').forEach((c) => {
      const active = c === chip;
      c.classList.toggle('active', active);
      c.setAttribute('aria-selected', String(active));
    });
    renderMenu();
  });
});

document.getElementById('vegOnlyToggle')?.addEventListener('change', (e) => {
  vegOnly = e.target.checked;
  renderMenu();
});

renderMenu();

/* --- Render Outlets --- */
const outletsGrid = document.getElementById('outletsGrid');

function renderOutlets(city) {
  if (!outletsGrid || !OUTLETS[city]) return;
  outletsGrid.innerHTML = OUTLETS[city]
    .map(
      (o) => `
      <article class="outlet-card">
        <h3>${o.name}</h3>
        <p>${o.addr}</p>
        <div class="outlet-meta">
          <span>${o.hours}</span>
          <a href="tel:${o.phone.replace(/\s+/g, '')}">${o.phone}</a>
        </div>
      </article>
    `
    )
    .join('');
}

document.querySelectorAll('.city-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.city-tab').forEach((t) => {
      const active = t === tab;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', String(active));
    });
    renderOutlets(tab.dataset.city);
  });
});

renderOutlets('mumbai');

/* --- Toast --- */
const toast = document.getElementById('toast');
let toastTimer;

function showToast(msg) {
  if (!toast) return;
  toast.textContent = msg;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 1900);
}

/* --- Cart Logic --- */
const cartCountEl = document.getElementById('cartCount');
const mobileCartCountEl = document.getElementById('mobileCartCount');
const mobileCartBar = document.getElementById('mobileCartBar');
const barItemCount = document.getElementById('barItemCount');
const barSubtotal = document.getElementById('barSubtotal');
const cartList = document.getElementById('cartList');
const cartEmpty = document.getElementById('cartEmpty');
const cartSummary = document.getElementById('cartSummary');
const cartFreeDeliveryHint = document.getElementById('cartFreeDeliveryHint');
const sumSubtotal = document.getElementById('sumSubtotal');
const sumDelivery = document.getElementById('sumDelivery');
const sumTax = document.getElementById('sumTax');
const sumTotal = document.getElementById('sumTotal');
const orderSuccess = document.getElementById('orderSuccess');
const cartItemsWrap = document.getElementById('cartItemsWrap');

function updateCartUI() {
  let totalQty = 0;
  let subtotal = 0;
  const rows = [];

  cart.forEach((qty, id) => {
    const item = MENU_ITEMS.find((i) => i.id === id);
    if (!item || qty <= 0) return;
    totalQty += qty;
    subtotal += item.price * qty;
    rows.push(`
      <li class="cart-item">
        <div>
          <h4>${item.name}</h4>
          <span class="cart-item-price">${formatINR(item.price)} × ${qty} = ${formatINR(item.price * qty)}</span>
        </div>
        <div class="qty-controls">
          <button class="qty-btn" data-qty-id="${item.id}" data-delta="-1" aria-label="Decrease quantity">−</button>
          <span>${qty}</span>
          <button class="qty-btn" data-qty-id="${item.id}" data-delta="1" aria-label="Increase quantity">+</button>
        </div>
      </li>
    `);
  });

  cartCountEl.textContent = String(totalQty);
  mobileCartCountEl.textContent = String(totalQty);
  cartList.innerHTML = rows.join('');

  const hasItems = totalQty > 0;
  cartEmpty.hidden = hasItems;
  cartSummary.hidden = !hasItems;
  orderSuccess.hidden = true;
  cartItemsWrap.hidden = false;

  if (mobileCartBar) {
    mobileCartBar.hidden = !(hasItems && window.innerWidth <= 1024);
    barItemCount.textContent = `${totalQty} item${totalQty === 1 ? '' : 's'}`;
    barSubtotal.textContent = formatINR(subtotal);
  }

  const delivery = subtotal >= 499 ? 0 : 40;
  const tax = subtotal * 0.05;
  const total = subtotal + delivery + tax;

  sumSubtotal.textContent = formatINR(subtotal);
  sumDelivery.textContent = delivery === 0 ? 'FREE' : formatINR(delivery);
  sumTax.textContent = formatINR(tax);
  sumTotal.textContent = formatINR(total);

  cartFreeDeliveryHint.textContent =
    subtotal >= 499
      ? 'Free delivery unlocked!'
      : `Add ${formatINR(499 - subtotal)} more for free delivery`;
}

document.addEventListener('click', (e) => {
  const addBtn = e.target.closest('[data-add-item]');
  if (addBtn) {
    const id = addBtn.dataset.addItem;
    const item = MENU_ITEMS.find((i) => i.id === id);
    if (!item) return;
    cart.set(id, (cart.get(id) || 0) + 1);
    updateCartUI();
    showToast(`Added ${item.name} to bag`);
    return;
  }

  const qtyBtn = e.target.closest('[data-qty-id]');
  if (qtyBtn) {
    const id = qtyBtn.dataset.qtyId;
    const delta = Number(qtyBtn.dataset.delta);
    const next = (cart.get(id) || 0) + delta;
    if (next <= 0) cart.delete(id);
    else cart.set(id, next);
    updateCartUI();
  }
});

window.addEventListener('resize', () => {
  if (!mobileCartBar) return;
  const hasItems = Array.from(cart.values()).some((q) => q > 0);
  mobileCartBar.hidden = !(hasItems && window.innerWidth <= 1024);
});

/* --- Drawers --- */
const mobileNav = document.getElementById('mobileNav');
const mobileNavBackdrop = document.getElementById('mobileNavBackdrop');
const menuToggle = document.getElementById('menuToggle');
const cartDrawer = document.getElementById('cartDrawer');
const cartBackdrop = document.getElementById('cartBackdrop');

function openMobileNav() {
  mobileNav.hidden = false;
  mobileNavBackdrop.hidden = false;
  menuToggle.setAttribute('aria-expanded', 'true');
  document.body.classList.add('no-scroll');
}

function closeMobileNav() {
  mobileNav.hidden = true;
  mobileNavBackdrop.hidden = true;
  menuToggle.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('no-scroll');
}

function openCart() {
  closeMobileNav();
  cartDrawer.hidden = false;
  cartBackdrop.hidden = false;
  document.body.classList.add('no-scroll');
}

function closeCart() {
  cartDrawer.hidden = true;
  cartBackdrop.hidden = true;
  document.body.classList.remove('no-scroll');
}

menuToggle?.addEventListener('click', openMobileNav);
document.getElementById('menuClose')?.addEventListener('click', closeMobileNav);
mobileNavBackdrop?.addEventListener('click', closeMobileNav);
mobileNav?.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMobileNav));

document.getElementById('openCartBtn')?.addEventListener('click', openCart);
document.getElementById('mobileOpenCartBtn')?.addEventListener('click', openCart);
document.getElementById('barOpenCartBtn')?.addEventListener('click', openCart);
document.getElementById('closeCartBtn')?.addEventListener('click', closeCart);
cartBackdrop?.addEventListener('click', closeCart);

document.getElementById('placeOrderBtn')?.addEventListener('click', () => {
  const orderId = `WR-${Math.floor(1000 + Math.random() * 9000)}`;
  const totalText = sumTotal.textContent;
  document.getElementById('orderSuccessMsg').textContent =
    `Demo order #${orderId} (${totalText}) is in the wok! In a live chain site, this would dispatch to the nearest outlet with ~22 min delivery.`;
  cartItemsWrap.hidden = true;
  cartSummary.hidden = true;
  orderSuccess.hidden = false;
  cart.clear();
  cartCountEl.textContent = '0';
  mobileCartCountEl.textContent = '0';
  if (mobileCartBar) mobileCartBar.hidden = true;
});

document.getElementById('orderDoneBtn')?.addEventListener('click', () => {
  updateCartUI();
  closeCart();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (!cartDrawer.hidden) closeCart();
    if (!mobileNav.hidden) closeMobileNav();
  }
});

/* --- Scroll Reveal --- */
const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  reveals.forEach((el) => observer.observe(el));
} else {
  reveals.forEach((el) => el.classList.add('visible'));
}

const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());
