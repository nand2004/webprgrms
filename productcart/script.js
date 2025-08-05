const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    description: "High quality wireless headphones with noise cancellation.",
    price: 59.99,
    image: "https://images.unsplash.com/photo-1518444021190-41c1dd0ff0a5?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 2,
    name: "Smart Watch",
    description: "Keep track of your health and notifications.",
    price: 120.00,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 3,
    name: "Portable Speaker",
    description: "Loud and clear sound for your outdoor adventures.",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1509395062183-67c5ad6faff9?auto=format&fit=crop&w=400&q=80"
  }
];

const productsContainer = document.getElementById('products');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalContainer = document.getElementById('cart-total');

let cart = [];

// Render products on page load
function renderProducts() {
  productsContainer.innerHTML = '';
  products.forEach(product => {
    const productDiv = document.createElement('div');
    productDiv.className = 'product';
    productDiv.innerHTML = `
      <img src="${product.image}" alt="${product.name}" />
      <h2>${product.name}</h2>
      <p>${product.description}</p>
      <div class="price">$${product.price.toFixed(2)}</div>
      <button data-id="${product.id}">Add to Cart</button>
    `;
    productsContainer.appendChild(productDiv);
  });
}

// Render cart
function renderCart() {
  if (cart.length === 0) {
    cartItemsContainer.innerHTML = '<li>Your cart is empty.</li>';
    cartTotalContainer.textContent = '';
    return;
  }

  cartItemsContainer.innerHTML = '';
  let total = 0;

  cart.forEach(item => {
    total += item.price * item.quantity;

    const li = document.createElement('li');
    li.textContent = `${item.name} x ${item.quantity}`;

    const priceSpan = document.createElement('span');
    priceSpan.textContent = `$${(item.price * item.quantity).toFixed(2)}`;

    li.appendChild(priceSpan);
    cartItemsContainer.appendChild(li);
  });

  cartTotalContainer.textContent = `Total: $${total.toFixed(2)}`;
}

// Add product to cart
function addToCart(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;

  const cartItem = cart.find(item => item.id === id);
  if (cartItem) {
    cartItem.quantity++;
  } else {
    cart.push({...product, quantity: 1});
  }

  renderCart();
}

// Listen for add to cart button clicks (event delegation)
productsContainer.addEventListener('click', e => {
  if (e.target.tagName === 'BUTTON') {
    const id = parseInt(e.target.getAttribute('data-id'));
    addToCart(id);
  }
});

// Initial render
renderProducts();
renderCart();

