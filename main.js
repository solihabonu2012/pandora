/* ==========================================================================
   PANDORA — FINE JEWELRY E-COMMERCE ENGINE
   Version: 2.0.0 | Author: Senior Frontend Architect
   Features: Product Catalog, Cart (localStorage), Wishlist, Filters,
             Search, Sort, Quick View Modal, Toast Notifications
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. PRODUCT DATABASE (Uses the exact Pandora URLs provided)
     ------------------------------------------------------------------------ */
  const PRODUCTS = [
    {
      id: 'p-01',
      name: 'Pandora Moments Holiday Bilaguzuk',
      category: 'bracelet',
      categoryLabel: 'Bilaguzuk',
      price: 1250000,
      oldPrice: 1450000,
      rating: 4.9,
      reviews: 128,
      badge: 'hit',
      badgeText: 'Hit',
      featured: true,
      isNew: false,
      image:
        'https://us.pandora.net/dw/image/v2/AAVX_PRD/on/demandware.static/-/Sites-pandora-master-catalog/default/dwd5b14740/productimages/modeldetailshot_rect/2026Q4G_collection_othercollab_go_con_ic_pdp_model_single_08_1x1_RGB_bracelet.jpg?q=70&sfrm=png&bgcolor=F7F7F7&sw=1200',
      description:
        '925 probali kumushdan qo‘lda ishlangan klassik bilaguzuk. Istalgan charmlarni oson birlashtirish uchun ideal asos.'
    },
    {
      id: 'p-02',
      name: 'Aurora Moments Kumush Bilaguzuk',
      category: 'bracelet',
      categoryLabel: 'Bilaguzuk',
      price: 1390000,
      oldPrice: null,
      rating: 4.8,
      reviews: 94,
      badge: 'new',
      badgeText: 'Yangi',
      featured: true,
      isNew: true,
      image:
        'https://us.pandora.net/dw/image/v2/AAVX_PRD/on/demandware.static/-/Sites-pandora-master-catalog/default/dwe513d358/productimages/modeldetailshot_rect/2026Q2D_collection_moments_go_con_ic_pdp_model_single_aurora_01_1x1_bracelet.jpg?q=70&sfrm=png&bgcolor=F7F7F7&sw=1200',
      description:
        'Aurora nurlaridan ilhomlangan nafis bilaguzuk. Yorqin qulfi va yumshoq tuzilishi bilan kundalik va bayramona ko‘rinishga mos.'
    },
    {
      id: 'p-03',
      name: 'Timeless Pavé Bilaguzuk',
      category: 'bracelet',
      categoryLabel: 'Bilaguzuk',
      price: 1580000,
      oldPrice: 1790000,
      rating: 5.0,
      reviews: 76,
      badge: 'sale',
      badgeText: '-12%',
      featured: false,
      isNew: true,
      image:
        'https://us.pandora.net/dw/image/v2/AAVX_PRD/on/demandware.static/-/Sites-pandora-master-catalog/default/dwbe7f8311/productimages/modeldetailshot_rect/2026Q4G_collection_timeless_go_con_ic_pdp_model_single_10_1x1_RGB_bracelet.jpg?q=70&sfrm=png&bgcolor=F7F7F7&sw=1200',
      description:
        'Mayda kubik sirkoniy toshlari bilan bezatilgan nafis Timeless bilaguzugi. Har qanday soat yoki uzuk bilan mukammal uyg‘unlashadi.'
    },
    {
      id: 'p-04',
      name: 'Signature Minimal Bilaguzuk',
      category: 'bracelet',
      categoryLabel: 'Bilaguzuk',
      price: 1120000,
      oldPrice: null,
      rating: 4.7,
      reviews: 61,
      badge: null,
      badgeText: '',
      featured: false,
      isNew: false,
      image:
        'https://us.pandora.net/dw/image/v2/AAVX_PRD/on/demandware.static/-/Sites-pandora-master-catalog/default/dw34836da1/productimages/modeldetailshot_rect/SS24_A_PDP_Model_Single_98_1x1_RGB_bracelet.jpg?q=70&sfrm=png&bgcolor=F7F7F7&sw=1200',
      description:
        'Zamonaviy minimalizm ruhidagi nozik kumush bilaguzuk. Yengil vazni va qulay qulfi tufayli har kuni taqishga juda qulay.'
    },
    {
      id: 'p-05',
      name: 'B802811 Holiday Maxsus Bilaguzuk',
      category: 'bracelet',
      categoryLabel: 'Bilaguzuk',
      price: 1650000,
      oldPrice: 1890000,
      rating: 4.9,
      reviews: 53,
      badge: 'hit',
      badgeText: 'Hit',
      featured: true,
      isNew: true,
      image:
        'https://us.pandora.net/dw/image/v2/AAVX_PRD/on/demandware.static/-/Sites-pandora-master-catalog/default/dw79026dfd/productimages/main_rect_base/B802811_RGB.jpg?q=70&sfrm=png&bgcolor=F7F7F7&sw=1200',
      description:
        'Cheklangan sonli Holiday kolleksiyasi uchun yaratilgan yorqin bilaguzuk. Sovg‘a qutisi bilan birga yetkaziladi.'
    },
    {
      id: 'p-06',
      name: 'Nozik Yulduzli Charm',
      category: 'charm',
      categoryLabel: 'Charm',
      price: 590000,
      oldPrice: null,
      rating: 4.9,
      reviews: 142,
      badge: 'new',
      badgeText: 'Yangi',
      featured: true,
      isNew: true,
      image:
        'https://us.pandora.net/dw/image/v2/AAVX_PRD/on/demandware.static/-/Sites-pandora-master-catalog/default/dw2fc24106/productimages/modeldetailshot_rect/2026Q4G_collection_othercollab_go_con_ic_pdp_model_single_29_1x1_RGB_charm.jpg?q=70&sfrm=png&bgcolor=F7F7F7&sw=1200',
      description:
        'Bilaguzugingizga yorqin aksent qo‘shuvchi nafis charm. Qo‘lda sayqallangan kumush va mayda toshlar bilan bezatilgan.'
    },
    {
      id: 'p-07',
      name: 'Rose Gold Holiday Charm',
      category: 'charm',
      categoryLabel: 'Charm',
      price: 680000,
      oldPrice: 780000,
      rating: 4.8,
      reviews: 88,
      badge: 'sale',
      badgeText: '-13%',
      featured: false,
      isNew: false,
      image:
        'https://us.pandora.net/dw/image/v2/AAVX_PRD/on/demandware.static/-/Sites-pandora-master-catalog/default/dw68442c26/productimages/modeldetailshot_rect/2026Q4G_collection_othercollab_go_con_ic_pdp_model_single_26_1x1_RGB_charm.jpg?q=70&sfrm=png&bgcolor=F7F7F7&sw=1200',
      description:
        'Iliq rose gold tusidagi bayramona charm. Barcha Moments bilaguzuklariga mos tushadi.'
    },
    {
      id: 'p-08',
      name: 'Orzu va Sehr Charmi',
      category: 'charm',
      categoryLabel: 'Charm',
      price: 620000,
      oldPrice: null,
      rating: 4.9,
      reviews: 109,
      badge: 'hit',
      badgeText: 'Hit',
      featured: false,
      isNew: true,
      image:
        'https://us.pandora.net/dw/image/v2/AAVX_PRD/on/demandware.static/-/Sites-pandora-master-catalog/default/dwd041ef66/productimages/modeldetailshot_rect/2026Q4G_collection_othercollab_go_con_ic_pdp_model_single_28_1x1_RGB_charm.jpg?q=70&sfrm=png&bgcolor=F7F7F7&sw=1200',
      description:
        'Nozik detallar va chuqur ma’noga ega eksklyuziv charm. Yaqin insoningiz uchun unutilmas sovg‘a.'
    },
    {
      id: 'p-09',
      name: 'Kristall Nur Charmi',
      category: 'charm',
      categoryLabel: 'Charm',
      price: 540000,
      oldPrice: null,
      rating: 4.7,
      reviews: 64,
      badge: null,
      badgeText: '',
      featured: false,
      isNew: false,
      image:
        'https://us.pandora.net/dw/image/v2/AAVX_PRD/on/demandware.static/-/Sites-pandora-master-catalog/default/dw95840f55/productimages/modeldetailshot_rect/2026Q4G_collection_othercollab_go_con_ic_pdp_model_single_06_1x1_RGB_charm.jpg?q=70&sfrm=png&bgcolor=F7F7F7&sw=1200',
      description:
        'Har qanday yorug‘likda jilolanuvchi nafis kristall charm. Bilaguzukda alohida yoki juftlikda ajoyib ko‘rinadi.'
    },
    {
      id: 'p-10',
      name: 'Yurakcha Classic Charm',
      category: 'charm',
      categoryLabel: 'Charm',
      price: 570000,
      oldPrice: 650000,
      rating: 4.8,
      reviews: 77,
      badge: 'sale',
      badgeText: '-12%',
      featured: false,
      isNew: false,
      image:
        'https://us.pandora.net/dw/image/v2/AAVX_PRD/on/demandware.static/-/Sites-pandora-master-catalog/default/dw0e230b01/productimages/modeldetailshot_rect/2026Q4G_collection_othercollab_go_con_ic_pdp_model_single_04_1x1_RGB_charm.jpg?q=70&sfrm=png&bgcolor=F7F7F7&sw=1200',
      description:
        'Sevgi va samimiyat ramzi bo‘lgan klassik charm. 925 kumushdan tayyorlangan.'
    },
    {
      id: 'p-11',
      name: 'O‘ziga Xos Medalyon Charm',
      category: 'charm',
      categoryLabel: 'Charm',
      price: 710000,
      oldPrice: null,
      rating: 5.0,
      reviews: 45,
      badge: 'new',
      badgeText: 'Yangi',
      featured: false,
      isNew: true,
      image:
        'https://us.pandora.net/dw/image/v2/AAVX_PRD/on/demandware.static/-/Sites-pandora-master-catalog/default/dwc2c7b1ec/productimages/modeldetailshot_rect/2026Q4G_collection_othercollab_go_con_ic_pdp_model_single_30_1x1_RGB_charm.jpg?q=70&sfrm=png&bgcolor=F7F7F7&sw=1200',
      description:
        'Katta o‘lchamli va nafis naqshli medalyon charm. Ham bilaguzuk, ham zanjirga taqish mumkin.'
    },
    {
      id: 'p-12',
      name: 'Shodlik Ramzi Charm',
      category: 'charm',
      categoryLabel: 'Charm',
      price: 530000,
      oldPrice: null,
      rating: 4.8,
      reviews: 59,
      badge: null,
      badgeText: '',
      featured: false,
      isNew: false,
      image:
        'https://us.pandora.net/dw/image/v2/AAVX_PRD/on/demandware.static/-/Sites-pandora-master-catalog/default/dw8acbab8b/productimages/modeldetailshot_rect/2026Q4G_collection_othercollab_go_con_ic_pdp_model_single_05_1x1_RGB_charm.jpg?q=70&sfrm=png&bgcolor=F7F7F7&sw=1200',
      description:
        'Yorqin kayfiyat ulashuvchi ixcham va nafis charm. Har kuni taqishga mos.'
    },
    {
      id: 'p-13',
      name: 'Holiday Sirkoniy Uzuk',
      category: 'ring',
      categoryLabel: 'Uzuk',
      price: 890000,
      oldPrice: 1050000,
      rating: 4.9,
      reviews: 112,
      badge: 'hit',
      badgeText: 'Hit',
      featured: false,
      isNew: true,
      image:
        'https://us.pandora.net/dw/image/v2/AAVX_PRD/on/demandware.static/-/Sites-pandora-master-catalog/default/dw42e1d5f3/productimages/modeldetailshot_rect/2026Q4G_collection_othercollab_go_con_ic_pdp_model_single_18_1x1_RGB_ring.jpg?q=70&sfrm=png&bgcolor=F7F7F7&sw=1200',
      description:
        'Yorqin kubik sirkoniy toshli nafis uzuk. Barmoqlarga noziklik va hashamat bag‘ishlaydi.'
    },
    {
      id: 'p-14',
      name: 'Minimalist Curve Uzuk',
      category: 'ring',
      categoryLabel: 'Uzuk',
      price: 760000,
      oldPrice: null,
      rating: 4.8,
      reviews: 84,
      badge: 'new',
      badgeText: 'Yangi',
      featured: false,
      isNew: true,
      image:
        'https://us.pandora.net/dw/image/v2/AAVX_PRD/on/demandware.static/-/Sites-pandora-master-catalog/default/dwde00b130/productimages/modeldetailshot_rect/2026Q4G_collection_othercollab_go_con_ic_pdp_model_single_17_1x1_RGB_ring.jpg?q=70&sfrm=png&bgcolor=F7F7F7&sw=1200',
      description:
        'Silliq chiziqli zamonaviy uzuk. Bir nechta uzuk bilan birgalikda (stacking) taqish uchun yaratilgan.'
    },
    {
      id: 'p-15',
      name: 'Timeless Crown Uzuk',
      category: 'ring',
      categoryLabel: 'Uzuk',
      price: 940000,
      oldPrice: 1120000,
      rating: 5.0,
      reviews: 67,
      badge: 'sale',
      badgeText: '-16%',
      featured: false,
      isNew: false,
      image:
        'https://us.pandora.net/dw/image/v2/AAVX_PRD/on/demandware.static/-/Sites-pandora-master-catalog/default/dwa964f67f/productimages/modeldetailshot_rect/2026Q4G_collection_othercollab_go_con_ic_pdp_model_single_16_1x1_RGB_ring.jpg?q=70&sfrm=png&bgcolor=F7F7F7&sw=1200',
      description:
        'Toj shaklidan ilhomlangan hashamatli uzuk. Maxsus uchrashuv va bayramlar uchun ajoyib tanlov.'
    },
    {
      id: 'p-16',
      name: 'PSG2651 Eksklyuziv Sovg‘a To‘plami',
      category: 'set',
      categoryLabel: 'To‘plam',
      price: 2150000,
      oldPrice: 2550000,
      rating: 5.0,
      reviews: 103,
      badge: 'sale',
      badgeText: '-15%',
      featured: false,
      isNew: true,
      image:
        'https://us.pandora.net/dw/image/v2/AAVX_PRD/on/demandware.static/-/Sites-pandora-master-catalog/default/dw1109bdff/productimages/main_rect_base/PSG2651_RGB.jpg?q=70&sfrm=png&bgcolor=F7F7F7&sw=1200',
      description:
        'Bilaguzuk va mos charmni o‘z ichiga olgan tayyor sovg‘a to‘plami. Chiroyli firma qutisi bilan taqdim etiladi.'
    },
    {
      id: 'p-17',
      name: 'PSG2645 Holiday Gift Set',
      category: 'set',
      categoryLabel: 'To‘plam',
      price: 1980000,
      oldPrice: 2290000,
      rating: 4.9,
      reviews: 79,
      badge: 'hit',
      badgeText: 'Hit',
      featured: false,
      isNew: false,
      image:
        'https://us.pandora.net/dw/image/v2/AAVX_PRD/on/demandware.static/-/Sites-pandora-master-catalog/default/dw1275ccdf/productimages/main_rect_base/PSG2645_RGB.jpg?q=70&sfrm=png&bgcolor=F7F7F7&sw=1200',
      description:
        'Yaqinlaringizni xursand qilish uchun ideal bayramona to‘plam. Klassik dizayn va yuqori sifat.'
    },
    {
      id: 'p-18',
      name: 'NAMPS0149 Premium To‘plam',
      category: 'set',
      categoryLabel: 'To‘plam',
      price: 2450000,
      oldPrice: null,
      rating: 4.9,
      reviews: 41,
      badge: 'new',
      badgeText: 'Yangi',
      featured: false,
      isNew: true,
      image:
        'https://us.pandora.net/dw/image/v2/AAVX_PRD/on/demandware.static/-/Sites-pandora-master-catalog/default/dw9f3235a1/productimages/main_rect_base/NAMPS0149_2000x2000-min.jpg?q=70&sfrm=png&bgcolor=F7F7F7&sw=1200',
      description:
        'Maxsus kolleksiyadan olingan premium sovg‘a to‘plami. Barcha buyumlar bir-biriga mukammal mos keladi.'
    }
  ];

  /* ------------------------------------------------------------------------
     2. STATE & STORAGE HELPERS
     ------------------------------------------------------------------------ */
  const STORAGE_KEYS = {
    CART: 'pandora_cart_v2',
    WISHLIST: 'pandora_wishlist_v2'
  };

  let cart = loadStorage(STORAGE_KEYS.CART, []);
  let wishlist = loadStorage(STORAGE_KEYS.WISHLIST, []);
  let currentCategory = 'all';
  let currentSearch = '';
  let currentSort = 'featured';
  let modalProductId = null;

  function loadStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage unavailable
    }
  }

  function formatPrice(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' so‘m';
  }

  /* ------------------------------------------------------------------------
     3. DOM REFERENCES
     ------------------------------------------------------------------------ */
  const header = document.getElementById('siteHeader');
  const navMenu = document.getElementById('navMenu');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');

  const cartCountEl = document.getElementById('cartCount');
  const wishlistCountEl = document.getElementById('wishlistCount');
  const openCartBtn = document.getElementById('openCartBtn');
  const closeCartBtn = document.getElementById('closeCartBtn');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const cartDrawer = document.getElementById('cartDrawer');
  const cartItemsContainer = document.getElementById('cartItemsContainer');
  const cartTotalPriceEl = document.getElementById('cartTotalPrice');
  const checkoutBtn = document.getElementById('checkoutBtn');

  const quickViewModal = document.getElementById('quickViewModal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const modalImg = document.getElementById('modalImg');
  const modalCat = document.getElementById('modalCat');
  const modalTitle = document.getElementById('modalTitle');
  const modalPrice = document.getElementById('modalPrice');
  const modalDesc = document.getElementById('modalDesc');
  const modalAddBtn = document.getElementById('modalAddBtn');

  const toastContainer = document.getElementById('toastContainer');
  const newsletterForm = document.getElementById('newsletterForm');

  // Grids
  const featuredGrid = document.getElementById('featuredProductsGrid');
  const newArrivalsGrid = document.getElementById('newArrivalsGrid');
  const allProductsGrid = document.getElementById('allProductsGrid');

  // Catalog controls
  const categoryFilters = document.getElementById('categoryFilters');
  const searchInput = document.getElementById('catalogSearchInput');
  const sortSelect = document.getElementById('catalogSortSelect');
  const resultInfo = document.getElementById('catalogResultInfo');
  const resetFiltersBtn = document.getElementById('resetFiltersBtn');

  /* ------------------------------------------------------------------------
     4. TOAST NOTIFICATIONS
     ------------------------------------------------------------------------ */
  function showToast(message) {
    if (!toastContainer) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(12px)';
      toast.style.transition = 'all 0.25s ease';
      setTimeout(() => toast.remove(), 260);
    }, 2800);
  }

  /* ------------------------------------------------------------------------
     5. PRODUCT CARD TEMPLATE
     ------------------------------------------------------------------------ */
  function createProductCardHTML(product) {
    const isFav = wishlist.includes(product.id);
    const badgeHTML = product.badge
      ? `<span class="badge badge-${product.badge}">${product.badgeText}</span>`
      : '';
    const oldPriceHTML = product.oldPrice
      ? `<span class="price-old">${formatPrice(product.oldPrice)}</span>`
      : '';

    return `
      <article class="product-card" data-id="${product.id}">
        <div class="product-media">
          <div class="product-badges">${badgeHTML}</div>
          <div class="product-actions-float">
            <button class="action-circle btn-wishlist ${isFav ? 'active' : ''}" data-action="wishlist" data-id="${product.id}" title="Sevimlilarga qo‘shish" aria-label="Sevimlilarga qo‘shish">
              ${isFav ? '♥' : '♡'}
            </button>
            <button class="action-circle" data-action="quickview" data-id="${product.id}" title="Tezkor ko‘rish" aria-label="Tezkor ko‘rish">
              👁
            </button>
          </div>
          <img src="${product.image}" alt="${product.name}" loading="lazy" />
        </div>
        <div class="product-body">
          <span class="product-cat">${product.categoryLabel}</span>
          <h3 class="product-title">${product.name}</h3>
          <div class="product-rating">
            ★★★★★ <span>${product.rating} (${product.reviews})</span>
          </div>
          <div class="product-footer">
            <div class="price-group">
              <span class="price-current">${formatPrice(product.price)}</span>
              ${oldPriceHTML}
            </div>
            <button class="btn-add-cart" data-action="add-cart" data-id="${product.id}">
              + Savatcha
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function renderGrid(container, list) {
    if (!container) return;
    if (!list.length) {
      container.innerHTML = `
        <div style="grid-column:1/-1;text-align:center;padding:60px 20px;color:var(--text-muted);">
          <h3 style="font-family:var(--font-display);font-size:1.8rem;color:var(--color-deep-plum);margin-bottom:8px;">
            Hech qanday mahsulot topilmadi
          </h3>
          <p>Qidiruv so‘zini yoki kategoriya filtrini o‘zgartirib ko‘ring.</p>
        </div>
      `;
      return;
    }
    container.innerHTML = list.map(createProductCardHTML).join('');
  }

  /* ------------------------------------------------------------------------
     6. CART LOGIC
     ------------------------------------------------------------------------ */
  function updateCounters() {
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    if (cartCountEl) cartCountEl.textContent = totalQty;
    if (wishlistCountEl) wishlistCountEl.textContent = wishlist.length;
  }

  function addToCart(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    const existing = cart.find((item) => item.id === productId);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ id: productId, qty: 1 });
    }

    saveStorage(STORAGE_KEYS.CART, cart);
    updateCounters();
    renderCart();
    showToast(`"${product.name}" savatchaga qo‘shildi`);
  }

  function changeCartQty(productId, delta) {
    const item = cart.find((i) => i.id === productId);
    if (!item) return;

    item.qty += delta;
    if (item.qty <= 0) {
      cart = cart.filter((i) => i.id !== productId);
    }

    saveStorage(STORAGE_KEYS.CART, cart);
    updateCounters();
    renderCart();
  }

  function renderCart() {
    if (!cartItemsContainer || !cartTotalPriceEl) return;

    if (!cart.length) {
      cartItemsContainer.innerHTML = `
        <div style="text-align:center;padding:60px 10px;color:var(--text-muted);">
          <p style="font-size:2.4rem;margin-bottom:10px;">🛍️</p>
          <p>Savatchangiz hozircha bo‘sh.</p>
        </div>
      `;
      cartTotalPriceEl.textContent = '0 so‘m';
      return;
    }

    let total = 0;
    cartItemsContainer.innerHTML = cart
      .map((item) => {
        const product = PRODUCTS.find((p) => p.id === item.id);
        if (!product) return '';
        total += product.price * item.qty;

        return `
          <div class="cart-item">
            <img src="${product.image}" alt="${product.name}" />
            <div>
              <div class="cart-item-title">${product.name}</div>
              <div class="cart-item-price">${formatPrice(product.price)}</div>
              <div class="qty-controls">
                <button type="button" data-cart-action="dec" data-id="${product.id}">−</button>
                <span>${item.qty}</span>
                <button type="button" data-cart-action="inc" data-id="${product.id}">+</button>
              </div>
            </div>
          </div>
        `;
      })
      .join('');

    cartTotalPriceEl.textContent = formatPrice(total);
  }

  function openCart() {
    if (!cartDrawer || !drawerBackdrop) return;
    renderCart();
    cartDrawer.classList.add('open');
    drawerBackdrop.classList.add('open');
    document.body.classList.add('no-scroll');
  }

  function closeCart() {
    if (!cartDrawer || !drawerBackdrop) return;
    cartDrawer.classList.remove('open');
    drawerBackdrop.classList.remove('open');
    document.body.classList.remove('no-scroll');
  }

  /* ------------------------------------------------------------------------
     7. WISHLIST LOGIC
     ------------------------------------------------------------------------ */
  function toggleWishlist(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    if (wishlist.includes(productId)) {
      wishlist = wishlist.filter((id) => id !== productId);
      showToast(`"${product.name}" sevimlilardan olib tashlandi`);
    } else {
      wishlist.push(productId);
      showToast(`"${product.name}" sevimlilarga saqlandi`);
    }

    saveStorage(STORAGE_KEYS.WISHLIST, wishlist);
    updateCounters();

    document.querySelectorAll(`.btn-wishlist[data-id="${productId}"]`).forEach((btn) => {
      const active = wishlist.includes(productId);
      btn.classList.toggle('active', active);
      btn.textContent = active ? '♥' : '♡';
    });
  }

  /* ------------------------------------------------------------------------
     8. QUICK VIEW MODAL
     ------------------------------------------------------------------------ */
  function openQuickView(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product || !quickViewModal) return;

    modalProductId = productId;
    modalImg.src = product.image;
    modalImg.alt = product.name;
    modalCat.textContent = product.categoryLabel;
    modalTitle.textContent = product.name;
    modalPrice.textContent = formatPrice(product.price);
    modalDesc.textContent = product.description;

    quickViewModal.classList.add('open');
    document.body.classList.add('no-scroll');
  }

  function closeQuickView() {
    if (!quickViewModal) return;
    quickViewModal.classList.remove('open');
    document.body.classList.remove('no-scroll');
    modalProductId = null;
  }

  /* ------------------------------------------------------------------------
     9. CATALOG FILTERING, SEARCH & SORT
     ------------------------------------------------------------------------ */
  function getFilteredProducts() {
    let list = [...PRODUCTS];

    if (currentCategory !== 'all') {
      list = list.filter((p) => p.category === currentCategory);
    }

    if (currentSearch.trim()) {
      const q = currentSearch.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    switch (currentSort) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'name-asc':
        list.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        break;
    }

    return list;
  }

  function updateCatalogView() {
    if (!allProductsGrid) return;
    const list = getFilteredProducts();
    renderGrid(allProductsGrid, list);

    if (resultInfo) {
      resultInfo.textContent = `${list.length} ta mahsulot ko‘rsatilmoqda`;
    }

    if (resetFiltersBtn) {
      const hasFilter = currentCategory !== 'all' || currentSearch.trim() !== '';
      resetFiltersBtn.style.display = hasFilter ? 'inline-flex' : 'none';
    }
  }

  function initCatalogPage() {
    if (!allProductsGrid) return;

    const params = new URLSearchParams(window.location.search);
    const urlCat = params.get('category');
    if (urlCat && ['bracelet', 'charm', 'ring', 'set'].includes(urlCat)) {
      currentCategory = urlCat;
    }

    if (categoryFilters) {
      categoryFilters.querySelectorAll('.filter-pill').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.category === currentCategory);
      });

      categoryFilters.addEventListener('click', (e) => {
        const pill = e.target.closest('.filter-pill');
        if (!pill) return;
        currentCategory = pill.dataset.category;
        categoryFilters.querySelectorAll('.filter-pill').forEach((b) => b.classList.remove('active'));
        pill.classList.add('active');
        updateCatalogView();
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        currentSearch = e.target.value;
        updateCatalogView();
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener('change', (e) => {
        currentSort = e.target.value;
        updateCatalogView();
      });
    }

    if (resetFiltersBtn) {
      resetFiltersBtn.addEventListener('click', () => {
        currentCategory = 'all';
        currentSearch = '';
        currentSort = 'featured';
        if (searchInput) searchInput.value = '';
        if (sortSelect) sortSelect.value = 'featured';
        if (categoryFilters) {
          categoryFilters.querySelectorAll('.filter-pill').forEach((b) => {
            b.classList.toggle('active', b.dataset.category === 'all');
          });
        }
        updateCatalogView();
      });
    }

    updateCatalogView();
  }

  /* ------------------------------------------------------------------------
     10. GLOBAL EVENT DELEGATION & INITIALIZATION
     ------------------------------------------------------------------------ */
  document.addEventListener('click', (e) => {
    const actionBtn = e.target.closest('[data-action]');
    if (actionBtn) {
      const { action, id } = actionBtn.dataset;
      if (action === 'add-cart') addToCart(id);
      if (action === 'wishlist') toggleWishlist(id);
      if (action === 'quickview') openQuickView(id);
    }

    const cartActionBtn = e.target.closest('[data-cart-action]');
    if (cartActionBtn) {
      const { cartAction, id } = cartActionBtn.dataset;
      if (cartAction === 'inc') changeCartQty(id, 1);
      if (cartAction === 'dec') changeCartQty(id, -1);
    }
  });

  if (openCartBtn) openCartBtn.addEventListener('click', openCart);
  if (closeCartBtn) closeCartBtn.addEventListener('click', closeCart);
  if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeCart);

  if (closeModalBtn) closeModalBtn.addEventListener('click', closeQuickView);
  if (quickViewModal) {
    quickViewModal.addEventListener('click', (e) => {
      if (e.target === quickViewModal) closeQuickView();
    });
  }
  if (modalAddBtn) {
    modalAddBtn.addEventListener('click', () => {
      if (modalProductId) {
        addToCart(modalProductId);
        closeQuickView();
      }
    });
  }

  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      if (!cart.length) {
        showToast('Savatchangiz bo‘sh!');
        return;
      }
      showToast('Buyurtmangiz qabul qilindi! Tez orada bog‘lanamiz.');
      cart = [];
      saveStorage(STORAGE_KEYS.CART, cart);
      updateCounters();
      renderCart();
      closeCart();
    });
  }

  if (mobileMenuBtn && navMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      navMenu.classList.toggle('open');
    });
  }

  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      newsletterForm.reset();
      showToast('Pandora Club obunasi muvaffaqiyatli rasmiylashtirildi! ✨');
    });
  }

  window.addEventListener('scroll', () => {
    if (header) header.classList.toggle('scrolled', window.scrollY > 30);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeCart();
      closeQuickView();
    }
  });

  // Initial Renders
  updateCounters();
  renderCart();

  if (featuredGrid) {
    renderGrid(featuredGrid, PRODUCTS.filter((p) => p.featured).slice(0, 4));
  }
  if (newArrivalsGrid) {
    renderGrid(newArrivalsGrid, PRODUCTS.filter((p) => p.isNew).slice(0, 4));
  }
  initCatalogPage();
})();