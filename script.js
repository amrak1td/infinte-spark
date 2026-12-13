function updateBuilder() {
  const parts = ['cpu','gpu','motherboard','ram','storage','case','psu'];
  let total = 0;
  let anySelected = false;
  const summaryItems = [];

  parts.forEach(p => {
    const sel = document.getElementById(p+'-select');
    const priceEl = document.getElementById(p+'-price');
    const brandEl = document.getElementById(p+'-brand');
    const val = parseInt(sel.value);
    const selectedOpt = sel.options[sel.selectedIndex];
    const name = selectedOpt.getAttribute('data-name') || '—';
    const isSelected = name !== '—';

    if (isSelected) {
      if (!isNaN(val) && val > 0) {
        total += val;
      }
      anySelected = true;
      priceEl.textContent = (isNaN(val) ? 0 : val).toLocaleString('ar-EG') + ' جنيه';
      priceEl.style.color = '#3b82f6';
      brandEl.textContent = name;
      summaryItems.push({ cat: p, name, price: isNaN(val) ? 0 : val });
    } else {
      priceEl.textContent = '—';
      priceEl.style.color = 'var(--text-muted)';
      brandEl.textContent = 'لم يُختر بعد';
    }
  });

  document.getElementById('builder-total-price').textContent =
    total > 0 ? total.toLocaleString('ar-EG') + ' جنيه' : '0 جنيه';

  const summaryBox = document.getElementById('builder-summary');
  const summaryList = document.getElementById('builder-summary-list');
  if (anySelected) {
    summaryBox.style.display = 'block';
    summaryList.innerHTML = summaryItems.map(i =>
      `<span class="summary-tag">${i.name.split('—')[0].trim()}: ${i.price.toLocaleString('ar-EG')} جنيه</span>`
    ).join('');
  } else {
    summaryBox.style.display = 'none';
  }
}

function orderBuild() {
  const parts = [
    { id: 'cpu', label: 'CPU' },
    { id: 'gpu', label: 'GPU' },
    { id: 'motherboard', label: 'Motherboard' },
    { id: 'ram', label: 'RAM' },
    { id: 'storage', label: 'Storage' },
    { id: 'case', label: 'Case' },
    { id: 'psu', label: 'PSU' },
  ];
  let lines = [];
  let total = 0;
  parts.forEach(p => {
    const sel = document.getElementById(p.id+'-select');
    const selectedOpt = sel.options[sel.selectedIndex];
    const name = selectedOpt.getAttribute('data-name') || '—';
    const val = parseInt(sel.value);
    const isSelected = name !== '—';
    if (isSelected) {
      lines.push(`${p.label}: ${name} — ${isNaN(val) ? 0 : val.toLocaleString()} EGP`);
      if (!isNaN(val) && val > 0) {
        total += val;
      }
    }
  });
  if (lines.length === 0) {
    showToast('❌ اختار قطعة واحدة على الأقل أولاً!');
    return;
  }
  const msg = encodeURIComponent(
    `مرحبا، عايز أطلب تجميعة PC:\n\n${lines.join('\n')}\n\nالإجمالي: ${total.toLocaleString()} جنيه`
  );
  window.open(`https://wa.me/201061864303?text=${msg}`, '_blank');
}

const products = [
  { id:1, name:'Dell Pro Tower QCT1250', category:'pc', badge:'استيراد', specs:['Intel Core i3-14100','512GB SSD','8GB RAM'], price:34800, oldPrice:null, img:'DELL QCT1250.jpg' },
  { id:2, name:'Dell Pro Tower QCT1250', category:'pc', badge:'استيراد', specs:['Intel Core i5-14500','512GB SSD','8GB RAM'], price:42600, oldPrice:null, img:'DELL QCT1250.jpg' },
  { id:3, name:'Dell Pro Tower QCT1250', category:'pc', badge:'استيراد', specs:['Intel Core i7-14700','512GB SSD','8GB RAM'], price:52200, oldPrice:null, img:'DELL QCT1250.jpg' },
  { id:4, name:'Lenovo IdeaPad Slim 3', category:'notebook', badge:'استيراد', specs:['Intel i3-1315U','8GB RAM','256GB SSD','Intel UHD','15.6-inch — Arctic Grey'], price:30600, oldPrice:null, img:'Lenovo IdeaPad Slim 3.jpg' },
  { id:5, name:'Lenovo IdeaPad 3530', category:'notebook', badge:'استيراد', specs:['Intel i7-1355U','8GB RAM','256GB SSD','15.6-inch FHD — Carbon Black'], price:40200, oldPrice:null, img:'Lenovo IdeaPad Slim 3.jpg' },
  { id:6, name:'Lenovo IdeaPad Slim 3', category:'notebook', badge:'استيراد', specs:['Intel i5-13420H','16GB RAM','512GB SSD','15.3-inch — Grey'], price:47640, oldPrice:null, img:'Lenovo IdeaPad Slim 3.jpg' },
  { id:7, name:'Lenovo IdeaPad Slim 3', category:'notebook', badge:'استيراد', specs:['Intel i7-13620H','16GB DDR5','512GB SSD','15.3-inch'], price:49200, oldPrice:null, img:'Lenovo IdeaPad Slim 3.jpg' },
  { id:8, name:'HP Victus 15-fa2013dx', category:'notebook', badge:'استيراد', specs:['Intel i5-13420H','RTX 3050 6GB','8GB RAM','512GB SSD','15.6-inch FHD'], price:54000, oldPrice:null, img:'HP Victus 15-fa2013dx.jpg' },
  { id:9, name:'Lenovo LOQ 15IRX9', category:'notebook', badge:'استيراد', specs:['Intel i5-13450HX','RTX 3050 6GB','16GB RAM','512GB SSD','15.6-inch'], price:68400, oldPrice:null, img:'Lenovo LOQ 15IRX9.jpg' },
  { id:10, name:'Lenovo LOQ 15IRX9', category:'notebook', badge:'استيراد', specs:['Intel i7-13650HX','RTX 3050 6GB','16GB RAM','512GB SSD','15.6-inch'], price:75000, oldPrice:null, img:'Lenovo LOQ 15IRX9.jpg' },
  { id:11, name:'Lenovo LOQ 15IRX9', category:'notebook', badge:'استيراد', specs:['Intel i7-13650HX','RTX 4050 6GB','16GB RAM','512GB SSD','15.6-inch'], price:79200, oldPrice:null, img:'Lenovo LOQ 15IRX9.jpg' },
  { id:12, name:'Lenovo LOQ 15IRX11', category:'notebook', badge:'استيراد', specs:['Intel i7-13650HX','RTX 5060 8GB','16GB RAM','512GB SSD','15.6-inch'], price:81600, oldPrice:null, img:'Lenovo LOQ 15IRX9.jpg' }
];

let cart = [];
let currentFilter = 'all';

const catMeta = {
  gaming:  { icon:'🎮', label:'جيمنج' },
  editing: { icon:'🎬', label:'مونتاج & إبداع' },
  office:  { icon:'💼', label:'أوفيس & شغل' },
  ai:      { icon:'🤖', label:'AI & برمجة' },
};
function buildCategoryCards() {
  const grid = document.getElementById('categoriesGrid');
  if (!grid) return;
  grid.innerHTML = Object.entries(catMeta).map(([key, meta]) => {
    const count = products.filter(p => p.category === key).length;
    return `<a href="#" class="cat-card" onclick="filterProducts('${key}');return false;">
      <span class="cat-icon">${meta.icon}</span>
      <h3>${meta.label}</h3>
      <span>${count} تجميعات</span>
    </a>`;
  }).join('');
}
buildCategoryCards();
renderProducts('all');

function renderProducts(filter) {
  const grid = document.getElementById('productsGrid');
  const filtered = filter === 'all' ? products : products.filter(p => p.category === filter);
  if (filtered.length === 0) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:60px;color:var(--text-muted);">
      <div style="font-size:48px;margin-bottom:16px;">🔍</div>
      <p>مفيش تجميعات في هذا القسم حالياً</p>
    </div>`;
    return;
  }
  grid.innerHTML = filtered.map(p => `
    <div class="product-card">
      <div class="product-img">
        ${p.img ? `<img src="${p.img}" alt="${p.name}" class="product-image">` : `
          <div class="product-image-placeholder"></div>
        `}
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
      </div>
      <div class="product-info">
        <h3>${p.name}</h3>
        <div class="product-specs">
          ${p.specs.map(s => `<span class="spec-tag">${s}</span>`).join('')}
        </div>
        <div class="product-footer">
          <div class="product-price">
            ${p.price.toLocaleString('ar-EG')} <small>جنيه</small>
          </div>
          <button class="add-cart-btn" onclick="addToCart(${p.id})">+ أضف للسلة</button>
        </div>
      </div>
    </div>
  `).join('');
}

function setFilter(btn, filter) {
  document.querySelectorAll('#products .filter-tab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  currentFilter = filter;
  renderProducts(filter);
}

function filterProducts(cat) {
  currentFilter = cat;
  document.getElementById('products').scrollIntoView({behavior:'smooth'});
  setTimeout(() => {
    document.querySelectorAll('#products .filter-tab').forEach(b => b.classList.remove('active'));
    renderProducts(cat);
  }, 400);
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(i => i.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({...product, qty: 1});
  }
  updateCart();
  showToast(`✅ تم إضافة "${product.name}" للسلة`);
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  updateCart();
}

function updateCart() {
  const count = cart.reduce((s,i) => s + i.qty, 0);
  const total = cart.reduce((s,i) => s + i.price * i.qty, 0);
  document.getElementById('cartCount').textContent = count;
  document.getElementById('cartTotal').textContent = total.toLocaleString('ar-EG') + ' جنيه';
  const cartItems = document.getElementById('cartItems');
  if (cart.length === 0) {
    cartItems.innerHTML = '<div class="empty-cart"><div>🛒</div><p>السلة فاضية<br><small>اضف تجميعات من المتجر</small></p></div>';
  } else {
    cartItems.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <div class="cart-item-price">${(item.price * item.qty).toLocaleString('ar-EG')} جنيه</div>
          <small style="color:var(--text-muted)">الكمية: ${item.qty}</small>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart(${item.id})">✕</button>
      </div>
    `).join('');
  }
}

function openCart() {
  document.getElementById('cartSidebar').classList.add('open');
  document.getElementById('cartOverlay').classList.add('open');
}

function closeCart() {
  document.getElementById('cartSidebar').classList.remove('open');
  document.getElementById('cartOverlay').classList.remove('open');
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}

function checkout() {
  if (cart.length === 0) { showToast('❌ السلة فاضية!'); return; }
  const total = cart.reduce((s,i) => s + i.price * i.qty, 0);
  const items = cart.map(i => `${i.name} x${i.qty}`).join(', ');
  const msg = encodeURIComponent(`مرحبا، عايز أطلب:\n${items}\nالإجمالي: ${total.toLocaleString('ar-EG')} جنيه`);
  window.open(`https://wa.me/201061864303?text=${msg}`, '_blank');
}

const pageBackgroundVideo = document.getElementById('pageBackgroundVideo');
if (pageBackgroundVideo) {
  pageBackgroundVideo.muted = true;
  pageBackgroundVideo.play().catch(() => {});
  pageBackgroundVideo.addEventListener('loadeddata', () => {
    pageBackgroundVideo.classList.remove('is-hidden');
  });
}

