const menuItems = [
  { id: 1, name: 'Chicken Shawarma', description: 'Juicy chicken, garlic sauce, veggies.', price: 10.99 },
  { id: 2, name: 'Beef Burger', description: 'Smoked beef, cheddar, caramelized onion.', price: 11.99 },
  { id: 3, name: 'Vegan Bowl', description: 'Falafel, quinoa, tahini, fresh salad.', price: 9.49 },
  { id: 4, name: 'Spicy Wings', description: 'Crispy wings with chili-butter glaze.', price: 12.49 },
  { id: 5, name: 'Caesar Salad', description: 'Crisp romaine, parmesan, creamy dressing.', price: 8.99 },
  { id: 6, name: 'Fruit Smoothie', description: 'Mango, banana, and coconut milk.', price: 6.49 }
];

const menuGrid = document.getElementById('menuGrid');
const cartToggle = document.getElementById('cartToggle');
const cartPanel = document.getElementById('cartPanel');
const closeCart = document.getElementById('closeCart');
const cartCount = document.getElementById('cartCount');
const cartItemsContainer = document.getElementById('cartItems');
const subtotal = document.getElementById('subtotal');
const checkoutButton = document.getElementById('checkoutButton');

const cart = new Map();

function formatPrice(value) {
  return `$${value.toFixed(2)}`;
}

function renderMenu() {
  menuGrid.innerHTML = menuItems.map(item => `
    <article class="menu-card">
      <h3>${item.name}</h3>
      <p>${item.description}</p>
      <div class="item-row">
        <span class="price">${formatPrice(item.price)}</span>
        <button data-id="${item.id}">Add to Cart</button>
      </div>
    </article>
  `).join('');

  menuGrid.querySelectorAll('button[data-id]').forEach(button => {
    button.addEventListener('click', () => addToCart(Number(button.dataset.id)));
  });
}

function updateCartDisplay() {
  const items = Array.from(cart.values());
  cartCount.textContent = items.reduce((sum, item) => sum + item.quantity, 0);

  if (items.length === 0) {
    cartItemsContainer.innerHTML = '<p style="color: var(--muted);">Your cart is empty. Add something tasty!</p>';
    subtotal.textContent = formatPrice(0);
    return;
  }

  cartItemsContainer.innerHTML = items.map(item => `
    <div class="cart-item">
      <div class="item-row">
        <h4>${item.name}</h4>
        <span>${formatPrice(item.price * item.quantity)}</span>
      </div>
      <div class="item-row">
        <span class="quantity-controls">
          <button data-action="decrease" data-id="${item.id}">-</button>
          ${item.quantity}
          <button data-action="increase" data-id="${item.id}">+</button>
        </span>
        <button data-action="remove" data-id="${item.id}" style="background: transparent; color: var(--muted); border: none; cursor: pointer;">Remove</button>
      </div>
    </div>
  `).join('');

  cartItemsContainer.querySelectorAll('button[data-action]').forEach(button => {
    const id = Number(button.dataset.id);
    const action = button.dataset.action;
    button.addEventListener('click', () => {
      if (action === 'increase') changeQuantity(id, 1);
      if (action === 'decrease') changeQuantity(id, -1);
      if (action === 'remove') removeFromCart(id);
    });
  });

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  subtotal.textContent = formatPrice(total);
}

function addToCart(id) {
  const item = menuItems.find(menuItem => menuItem.id === id);
  if (!item) return;

  if (cart.has(id)) {
    const cartItem = cart.get(id);
    cartItem.quantity += 1;
  } else {
    cart.set(id, { ...item, quantity: 1 });
  }

  updateCartDisplay();
  cartPanel.classList.add('visible');
}

function changeQuantity(id, delta) {
  if (!cart.has(id)) return;
  const cartItem = cart.get(id);
  cartItem.quantity += delta;
  if (cartItem.quantity < 1) {
    cart.delete(id);
  }
  updateCartDisplay();
}

function removeFromCart(id) {
  cart.delete(id);
  updateCartDisplay();
}

cartToggle.addEventListener('click', () => {
  cartPanel.classList.toggle('visible');
});

closeCart.addEventListener('click', () => {
  cartPanel.classList.remove('visible');
});

checkoutButton.addEventListener('click', () => {
  if (cart.size === 0) {
    alert('Your cart is empty. Add something yummy first!');
    return;
  }
  alert('Order placed! Your food will be delivered soon.');
  cart.clear();
  updateCartDisplay();
});

renderMenu();
updateCartDisplay();
