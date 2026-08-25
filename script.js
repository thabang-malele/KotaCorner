
    /* ==========================================================================
       DATA SOURCE 
       ========================================================================== */
    const MENU_DATA = [
      // KOTA COMBOS
      { id: 1, name: "Chips + Atchar", category: "combos", price: 16, desc: "Classic Base Kota: Toast, Fresh Chips & Atchar" },
      { id: 2, name: "Chips + Atchar + Polony", category: "combos", price: 18, desc: "Base Kota loaded with savory Polony" },
      { id: 3, name: "Chips + Achar + Polony + Special garlic", category: "combos", price: 22, desc: "Base Kota with Polony & Special Garlic relish" },
      { id: 4, name: "Chips + Achar + Polony + Cheese", category: "combos", price: 24, desc: "Base Kota with Polony & Melted Cheese" },
      { id: 5, name: "Chips + Achar + Polony + Egg", category: "combos", price: 24, desc: "Base Kota with Polony & Fried Egg" },
      { id: 6, name: "Chips + Achar + Polony + Vienna", category: "combos", price: 25, desc: "Base Kota with Polony & Juicy Vienna" },
      { id: 7, name: "Chips + Achar + Polony + Burger", category: "combos", price: 27, desc: "Base Kota with Polony & Patty Burger" },
      { id: 8, name: "Chips + Achar + Polony + Cheese + Vienna", category: "combos", price: 28, desc: "Loaded with Cheese & Vienna" },
      { id: 9, name: "Chips + Achar + Polony + Egg + Vienna", category: "combos", price: 28, desc: "Loaded with Fried Egg & Vienna" },
      { id: 10, name: "Chips + Achar + Polony + Russian", category: "combos", price: 30, desc: "Loaded with Large Smoky Russian" },
      { id: 11, name: "Chips + Achar + Polony + Cheese + Burger", category: "combos", price: 32, desc: "Cheesy Burger Kota combo" },
      { id: 12, name: "Chips + Achar + Polony + Burger + Egg", category: "combos", price: 32, desc: "Burger & Egg combo" },
      { id: 13, name: "Chips + Achar + Polony + Burger + Vienna", category: "combos", price: 32, desc: "Burger & Vienna combo" },
      { id: 14, name: "Chips + Achar + Polony + Cheese + Egg + Vienna", category: "combos", price: 34, desc: "Cheesy Egg & Vienna combo" },
      { id: 15, name: "Chips + Achar + Polony + Cheese + Russian", category: "combos", price: 35, desc: "Cheesy Russian Supreme" },
      { id: 16, name: "Chips + Achar + Polony + Russian + Vienna", category: "combos", price: 35, desc: "Double Meat: Russian & Vienna" },
      { id: 17, name: "Chips + Achar + Polony + Russian + Egg", category: "combos", price: 35, desc: "Russian & Fried Egg combo" },
      { id: 18, name: "Chips + Achar + Polony + Burger + Egg + Vienna", category: "combos", price: 40, desc: "Burger, Egg & Vienna combo" },
      { id: 19, name: "Chips + Achar + Polony + Cheese + Egg + Russian", category: "combos", price: 40, desc: "Cheesy Russian & Egg Monster" },
      { id: 20, name: "Chips + Achar + Polony + Burger + Egg + Russian", category: "combos", price: 45, desc: "Burger, Egg & Russian combo" },
      { id: 21, name: "Chips + Achar + Polony + Burger + Cheese + Egg + Russian + Vienna", category: "combos", price: 60, desc: "THE ULTIMATE KING KOTA LOADOUT!" },

      // PLATTERS
      { id: 101, name: "Platter 1: 2x Russian + Chips", category: "platters", price: 55, desc: "2 Large Russians served with crispy chips" },
      { id: 102, name: "Platter 2: 2x Russian + 2x Vienna + 2x Chips", category: "platters", price: 65, desc: "Double Russian & Double Vienna Platter" },
      { id: 103, name: "Platter 3: 2x Russian + 2x Vienna + 2x Chips + 2x Burger", category: "platters", price: 110, desc: "Mega Feast Platter for the group" },
      { id: 104, name: "Platter 4: 1x Russian + Chips + 1x Vienna + 1x Burger + Salad", category: "platters", price: 65, desc: "Balanced Meat & Salad Platter" },

      // FRIES
      { id: 201, name: "Small Chips", category: "fries", price: 25, desc: "Freshly fried golden chips" },
      { id: 202, name: "Medium Chips", category: "fries", price: 35, desc: "Freshly fried golden chips" },
      { id: 203, name: "Large Chips", category: "fries", price: 45, desc: "Freshly fried golden chips" }
    ];

    const RELISHES_ADDONS = [
      { name: "Polony", price: 3, icon: "🥩" },
      { name: "Special Garlic", price: 4, icon: "🧄" },
      { name: "Cheese", price: 4, icon: "🧀" },
      { name: "Egg", price: 4, icon: "🍳" },
      { name: "Vienna", price: 8, icon: "🌭" },
      { name: "Russian", price: 12, icon: "🥓" },
      { name: "Burger", price: 15, icon: "🍔" }
    ];

    /* ==========================================================================
       APP STATE
       ========================================================================== */
    let cart = JSON.parse(localStorage.getItem('kota_corner_cart')) || [];
    let customKotaState = {
      basePrice: 16,
      selectedAddons: []
    };

    /* ==========================================================================
       INITIALIZATION & NAVIGATION
       ========================================================================== */
    window.addEventListener('DOMContentLoaded', () => {
      renderMenu('all');
      renderIngredientSelector();
      updateKotaVisualizer();
      updateCartUI();
    });

    function showPage(pageId) {
      document.querySelectorAll('.page-section').forEach(sec => sec.classList.remove('active'));
      document.querySelectorAll('.nav-links a, .mobile-nav-item').forEach(link => link.classList.remove('active'));

      document.getElementById(`page-${pageId}`).classList.add('active');
      
      const desktopNav = document.getElementById(`nav-${pageId}`);
      if(desktopNav) desktopNav.classList.add('active');

      const mobileNav = document.getElementById(`m-nav-${pageId}`);
      if(mobileNav) mobileNav.classList.add('active');

      window.scrollTo(0, 0);
    }

    /* ==========================================================================
       MENU RENDERING
       ========================================================================== */
    function renderMenu(category) {
      const container = document.getElementById('menu-grid-container');
      container.innerHTML = '';

      const filtered = category === 'all' 
        ? MENU_DATA 
        : MENU_DATA.filter(i => i.category === category);

      filtered.forEach(item => {
        const card = document.createElement('div');
        card.className = 'menu-card';
        card.innerHTML = `
          <div>
            <div class="menu-card-header">
              <span class="item-title">${item.id <= 21 ? `<span class="item-num">${item.id}</span>` : ''}${item.name}</span>
              <span class="item-price">R${item.price}</span>
            </div>
            <p class="item-desc">${item.desc}</p>
          </div>
          <button class="add-to-cart-btn" onclick="addToCart('${item.name}', ${item.price})">
            <span>+ ADD TO CART</span>
          </button>
        `;
        container.appendChild(card);
      });
    }

    function filterMenu(category, btnElem) {
      document.querySelectorAll('.category-tabs .tab-btn').forEach(b => b.classList.remove('active'));
      btnElem.classList.add('active');
      renderMenu(category);
    }

    /* ==========================================================================
       BUILD-A-KOTA GAME LOGIC
       ========================================================================== */
    function renderIngredientSelector() {
      const container = document.getElementById('ingredient-selector');
      container.innerHTML = '';

      RELISHES_ADDONS.forEach(addon => {
        const btn = document.createElement('button');
        btn.className = 'ingredient-btn';
        btn.id = `addon-btn-${addon.name.replace(/\s+/g, '')}`;
        btn.onclick = () => toggleIngredient(addon);
        btn.innerHTML = `
          <span class="icon">${addon.icon}</span>
          <span class="name">+ ${addon.name}</span>
          <span class="price">R${addon.price}</span>
        `;
        container.appendChild(btn);
      });
    }

    function toggleIngredient(addon) {
      const index = customKotaState.selectedAddons.findIndex(a => a.name === addon.name);
      const btnElem = document.getElementById(`addon-btn-${addon.name.replace(/\s+/g, '')}`);

      if (index > -1) {
        customKotaState.selectedAddons.splice(index, 1);
        btnElem.classList.remove('selected');
      } else {
        customKotaState.selectedAddons.push(addon);
        btnElem.classList.add('selected');
      }

      updateKotaVisualizer();
    }

    function updateKotaVisualizer() {
      const visualizer = document.getElementById('kota-visualizer');
      visualizer.innerHTML = '';

      // Base layer
      const baseTag = document.createElement('div');
      baseTag.className = 'layer-tag base-bread';
      baseTag.innerText = '🍞 Toast + Atchar + Chips (Base R16)';
      visualizer.appendChild(baseTag);

      // Selected extra layers
      let currentTotal = customKotaState.basePrice;
      customKotaState.selectedAddons.forEach(addon => {
        currentTotal += addon.price;
        const tag = document.createElement('div');
        tag.className = 'layer-tag';
        tag.innerText = `${addon.icon} ${addon.name} (+R${addon.price})`;
        visualizer.appendChild(tag);
      });

      document.getElementById('builder-total-price').innerText = `R${currentTotal}`;
    }

    function addCustomKotaToCart() {
      let title = "Custom Kota (Bread, Chips, Atchar)";
      if (customKotaState.selectedAddons.length > 0) {
        const extras = customKotaState.selectedAddons.map(a => a.name).join(', ');
        title += ` + ${extras}`;
      }

      let total = customKotaState.basePrice;
      customKotaState.selectedAddons.forEach(a => total += a.price);

      addToCart(title, total);

      // Reset builder
      customKotaState.selectedAddons = [];
      document.querySelectorAll('.ingredient-btn').forEach(b => b.classList.remove('selected'));
      updateKotaVisualizer();

      showPage('cart');
    }

    /* ==========================================================================
       CART & LOCAL STORAGE MANAGEMENT
       ========================================================================== */
    function addToCart(name, price) {
      const existing = cart.find(i => i.name === name);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({ name, price, qty: 1 });
      }
      saveAndUpdateCart();
    }

    function updateQty(index, delta) {
      cart[index].qty += delta;
      if (cart[index].qty <= 0) {
        cart.splice(index, 1);
      }
      saveAndUpdateCart();
    }

    function saveAndUpdateCart() {
      localStorage.setItem('kota_corner_cart', JSON.stringify(cart));
      updateCartUI();
    }

    function updateCartUI() {
      const countElem = document.getElementById('cart-count');
      const container = document.getElementById('cart-items-container');
      const totalElem = document.getElementById('cart-total-price');

      const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
      countElem.innerText = totalItems;

      container.innerHTML = '';
      let grandTotal = 0;

      if (cart.length === 0) {
        container.innerHTML = '<p style="color: var(--text-muted); text-align: center; padding: 20px 0;">Your order cart is currently empty. Go add some Kotas!</p>';
      } else {
        cart.forEach((item, index) => {
          const itemTotal = item.price * item.qty;
          grandTotal += itemTotal;

          const row = document.createElement('div');
          row.className = 'cart-item';
          row.innerHTML = `
            <div style="flex-grow: 1; padding-right: 12px;">
              <div style="font-weight: 800; font-size: 0.95rem;">${item.name}</div>
              <div style="color: var(--brand-yellow); font-weight: 900; font-size: 0.9rem; margin-top: 2px;">R${item.price} each</div>
            </div>
            <div class="qty-controls">
              <button class="qty-btn" onclick="updateQty(${index}, -1)">-</button>
              <span style="font-weight: 800; min-width: 18px; text-align: center;">${item.qty}</span>
              <button class="qty-btn" onclick="updateQty(${index}, 1)">+</button>
            </div>
          `;
          container.appendChild(row);
        });
      }

      totalElem.innerText = `R${grandTotal}`;
    }

    /* ==========================================================================
       WHATSAPP ORDERING INTEGRATION
       ========================================================================== */
    function sendWhatsAppOrder() {
      if (cart.length === 0) {
        alert("Your cart is empty! Add items before placing an order.");
        return;
      }

      let message = "🔥 *NEW ORDER - KOTA CORNER* 🔥\n\n";
      let total = 0;

      cart.forEach(item => {
        const itemTotal = item.price * item.qty;
        total += itemTotal;
        message += `• ${item.qty}x ${item.name} - R${itemTotal}\n`;
      });

      message += `\n*TOTAL: R${total}*\n`;
      message += `\n📍 *Pickup Location:* 19689 ext 10 Soshanguve South`;

      const encodedMessage = encodeURIComponent(message);
      window.open(`https://wa.me/27742084897?text=${encodedMessage}`, '_blank');
    }