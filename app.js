/* ============================================
   MYDEEN PIZZA — app.js
   Firebase Auth + Firestore + Cart + Order
============================================ */

// ============================================================
// 🔥 FIREBASE CONFIG — Replace with YOUR Firebase project values
// Steps:
//   1. Go to https://console.firebase.google.com
//   2. Create a project → Add Web App
//   3. Copy the firebaseConfig object below and paste yours
//   4. Enable Authentication (Email/Password) in Firebase Console
//   5. Enable Firestore Database in Firebase Console
// ============================================================
const firebaseConfig = {
  apiKey: "AIzaSyCbFDGB5Xlt44PDHvwJTLW73ZksO7uwjGk",

    authDomain: "mydeen-pizza.firebaseapp.com",

    projectId: "mydeen-pizza",

    storageBucket: "mydeen-pizza.firebasestorage.app",

    messagingSenderId: "555104229813",

    appId: "1:555104229813:web:c755cbfa2d9f1cc80be1fc",

    measurementId: "G-NV2B4GSDEJ"

};

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db   = firebase.firestore();

// ============================================================
// FIREBASE VALIDATION & DEBUG
// ============================================================
function validateFirebaseConfig() {
  console.log('🔍 Validating Firebase Configuration...');
  const required = ['apiKey', 'authDomain', 'projectId', 'appId'];
  const config = firebaseConfig;
  
  let isValid = true;
  required.forEach(key => {
    if (!config[key]) {
      console.error(`❌ Missing Firebase config: ${key}`);
      isValid = false;
    } else {
      console.log(`✅ ${key}: ${config[key].substring(0, 20)}...`);
    }
  });
  
  if (isValid) {
    console.log('✅ Firebase config is valid!');
  } else {
    console.error('❌ Firebase config has errors!');
    alert('Firebase config is incomplete. Check console and update app.js');
  }
  return isValid;
}

// Validate on page load
document.addEventListener('DOMContentLoaded', validateFirebaseConfig);

// ============================================================
// MENU DATA
// ============================================================
const menuItems = [
  // PIZZAS
  {
    id: 'p1', category: 'pizza', name: 'Margherita Classic',
    desc: 'Fresh mozzarella, tomato sauce & basil on a crispy thin crust.',
    price: 249,
    img:  'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&q=80',
    badge: '⭐ Best Seller'
  },
  {
    id: 'p2', category: 'pizza', name: 'Spicy Pepperoni',
    desc: 'Loaded with spicy pepperoni slices, jalapeños & double cheese.',
    price: 319,
    img:  'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&q=80',
    badge: '🔥 Hot Pick'
  },
  {
    id: 'p3', category: 'pizza', name: 'Veggie Supreme',
    desc: 'Capsicum, onion, olives, mushrooms & tomatoes on herb sauce.',
    price: 279,
    img:  'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&q=80',
    badge: '🌱 Veg'
  },
  {
    id: 'p4', category: 'pizza', name: 'BBQ Chicken',
    desc: 'Smoky BBQ sauce, grilled chicken chunks & caramelised onions.',
    price: 349,
    img:  'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&q=80',
    badge: '🍗 Special'
  },
  // BURGERS
  {
    id: 'b1', category: 'burger', name: 'Classic Beef Burger',
    desc: 'Juicy beef patty, lettuce, tomato, cheese & secret sauce.',
    price: 199,
    img:  'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80',
    badge: '🍔 Fan Fav'
  },
  {
    id: 'b2', category: 'burger', name: 'Crispy Chicken Burger',
    desc: 'Golden fried chicken, coleslaw & spicy mayo in a brioche bun.',
    price: 219,
    img:  'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=500&q=80',
    badge: '🔥 Trending'
  },
  {
    id: 'b3', category: 'burger', name: 'Veg Aloo Tikki Burger',
    desc: 'Spiced potato patty, mint chutney, onion & fresh veggies.',
    price: 149,
    img:  'https://images.unsplash.com/photo-1550317138-10000687a72b?w=500&q=80',
    badge: '🌱 Veg'
  },
  {
    id: 'b4', category: 'burger', name: 'Double Smash Burger',
    desc: 'Two smashed beef patties, cheddar, pickles & smoky sauce.',
    price: 299,
    img:  'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=500&q=80',
    badge: '💥 Loaded'
  },
  // DRINKS
  {
    id: 'd1', category: 'drink', name: 'Coca-Cola Classic',
    desc: 'Ice-cold original Coke — the perfect companion for your order.',
    price: 60,
    img:  'https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=500&q=80',
    badge: '🥤 Refreshing'
  },
  {
    id: 'd2', category: 'drink', name: 'Coca-Cola Zero',
    desc: 'Full Coke flavour, zero sugar — guilt-free refreshment.',
    price: 65,
    img:  'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=500&q=80',
    badge: '🥤 Zero Sugar'
  },
  {
    id: 'd3', category: 'drink', name: 'Sprite Lemon Lime',
    desc: 'Crisp, clean & sparkling lemon-lime goodness.',
    price: 55,
    img:  'https://images.unsplash.com/photo-1596803244897-8a2be55c8d03?w=500&q=80',
    badge: '🍋 Fresh'
  }
];

// ============================================================
// STATE
// ============================================================
let cart            = [];
let currentUser     = null;
let selectedPayment = null;

// ============================================================
// RENDER MENU
// ============================================================
function renderMenu(filter = 'all') {
  const grid = document.getElementById('menuGrid');
  const items = filter === 'all' ? menuItems : menuItems.filter(i => i.category === filter);
  grid.innerHTML = items.map(item => `
    <div class="menu-card" data-cat="${item.category}">
      <div class="card-img-wrap">
        <img src="${item.img}" alt="${item.name}" loading="lazy"/>
        <span class="card-badge">${item.badge}</span>
      </div>
      <div class="card-body">
        <h3 class="card-name">${item.name}</h3>
        <p class="card-desc">${item.desc}</p>
        <div class="card-footer">
          <span class="card-price">₹${item.price}</span>
          <button class="add-btn" onclick="addToCart('${item.id}')">
            <i class="fas fa-plus"></i> Add
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

function filterMenu(cat) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  event.target.classList.add('active');
  renderMenu(cat);
}

// ============================================================
// CART
// ============================================================
function addToCart(id) {
  const item = menuItems.find(i => i.id === id);
  const existing = cart.find(i => i.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...item, qty: 1 });
  }
  updateCartBadge();
  showToast(`${item.name} added to cart! 🛒`);
}

function updateCartBadge() {
  const total = cart.reduce((s, i) => s + i.qty, 0);
  document.getElementById('cartBadge').textContent = total;
}

function showCart() {
  event.preventDefault();
  const container = document.getElementById('cartItems');
  const footer    = document.getElementById('cartFooter');

  if (cart.length === 0) {
    container.innerHTML = '<p class="empty-msg">🛒 Your cart is empty</p>';
    footer.style.display = 'none';
  } else {
    container.innerHTML = cart.map(item => `
      <div class="cart-item">
        <img src="${item.img}" alt="${item.name}"/>
        <div class="ci-info">
          <div class="ci-name">${item.name}</div>
          <div class="ci-price">₹${item.price * item.qty}</div>
        </div>
        <div class="ci-qty">
          <button class="qty-btn" onclick="changeQty('${item.id}', -1)">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty('${item.id}', 1)">+</button>
        </div>
        <button class="remove-btn" onclick="removeFromCart('${item.id}')">🗑</button>
      </div>
    `).join('');
    const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
    document.getElementById('cartTotal').textContent = `₹${total}`;
    footer.style.display = 'block';
  }
  openModal('cartModal');
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
  updateCartBadge();
  showCart();
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  updateCartBadge();
  showCart();
}

// ============================================================
// MODALS
// ============================================================
function openModal(id) {
  document.getElementById(id).classList.add('open');
}
function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}

// Close on overlay click
document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', function(e) {
    if (e.target === this) this.classList.remove('open');
  });
});

// ============================================================
// AUTH
// ============================================================
function showLogin() {
  event.preventDefault();
  openModal('loginModal');
}

function switchAuthTab(tab) {
  document.getElementById('loginForm').style.display  = tab === 'login'  ? 'block' : 'none';
  document.getElementById('signupForm').style.display = tab === 'signup' ? 'block' : 'none';
  document.getElementById('loginTabBtn').classList.toggle('active',  tab === 'login');
  document.getElementById('signupTabBtn').classList.toggle('active', tab === 'signup');
}

function loginUser() {
  const email = document.getElementById('loginEmail').value.trim();
  const pass  = document.getElementById('loginPassword').value;
  const errEl = document.getElementById('loginError');
  errEl.textContent = '';

  if (!email || !pass) { errEl.textContent = 'Please fill all fields.'; return; }

  auth.signInWithEmailAndPassword(email, pass)
    .then(cred => {
      if (!cred.user.emailVerified) {
        // Block login — email not verified
        auth.signOut();
        errEl.textContent = '📧 Please verify your email first. Check your Gmail inbox.';
        document.getElementById('resendVerifyBtn').style.display = 'block';
        // Store email for resend
        document.getElementById('resendVerifyBtn').dataset.email = email;
        document.getElementById('resendVerifyBtn').dataset.pass  = pass;
        return;
      }
      document.getElementById('resendVerifyBtn').style.display = 'none';
      closeModal('loginModal');
      showToast('Welcome back! 🍕');
    })
    .catch(err => { errEl.textContent = friendlyError(err.code); });
}

function signupUser() {
  const name  = document.getElementById('signupName').value.trim();
  const email = document.getElementById('signupEmail').value.trim();
  const pass  = document.getElementById('signupPassword').value;
  const errEl = document.getElementById('signupError');
  errEl.textContent = '';

  if (!name || !email || !pass) { errEl.textContent = 'Please fill all fields.'; return; }
  if (pass.length < 6) { errEl.textContent = 'Password must be at least 6 characters.'; return; }

  auth.createUserWithEmailAndPassword(email, pass)
    .then(cred => {
      return cred.user.updateProfile({ displayName: name })
        .then(() => cred.user.sendEmailVerification());
    })
    .then(() => {
      auth.signOut(); // Sign out until email is verified
      // Show verification pending message
      document.getElementById('signupForm').style.display = 'none';
      document.getElementById('verifyPendingMsg').style.display = 'block';
      document.getElementById('verifyEmailAddr').textContent = email;
    })
    .catch(err => { errEl.textContent = friendlyError(err.code); });
}

function logoutUser() {
  auth.signOut().then(() => showToast('Logged out. See you soon! 👋'));
}

// Listen to auth state
auth.onAuthStateChanged(user => {
  // Only count as logged in if email is verified
  currentUser = (user && user.emailVerified) ? user : null;
  const authNav    = document.getElementById('authNavItem');
  const userNav    = document.getElementById('userNavItem');
  const userNameEl = document.getElementById('navUserName');

  if (currentUser) {
    authNav.style.display = 'none';
    userNav.style.display = 'flex';
    userNameEl.textContent = `Hi, ${currentUser.displayName || currentUser.email.split('@')[0]} 👋`;
  } else {
    authNav.style.display = 'block';
    userNav.style.display = 'none';
  }
});

function friendlyError(code) {
  const map = {
    'auth/user-not-found':       'No account found with this email.',
    'auth/wrong-password':       'Incorrect password.',
    'auth/invalid-credential':   'Incorrect email or password.',
    'auth/email-already-in-use': 'This email is already registered.',
    'auth/invalid-email':        'Please enter a valid email address.',
    'auth/weak-password':        'Password is too weak.',
    'auth/too-many-requests':    'Too many attempts. Please try later.',
  };
  return map[code] || 'Something went wrong. Please try again.';
}

function resendVerificationEmail() {
  const btn   = document.getElementById('resendVerifyBtn');
  const email = btn.dataset.email;
  const pass  = btn.dataset.pass;
  const errEl = document.getElementById('loginError');

  auth.signInWithEmailAndPassword(email, pass)
    .then(cred => {
      return cred.user.sendEmailVerification()
        .then(() => auth.signOut());
    })
    .then(() => {
      showToast('Verification email resent! Check your Gmail 📧');
      btn.style.display = 'none';
    })
    .catch(err => { errEl.textContent = friendlyError(err.code); });
}

// ============================================================
// MY ORDERS
// ============================================================
function showMyOrders() {
  event.preventDefault();
  if (!currentUser) {
    showToast('Please login to view orders!');
    return;
  }
  const container = document.getElementById('ordersContainer');
  container.innerHTML = '<p class="loading-msg">Loading your orders...</p>';
  openModal('ordersModal');
  
  // Fetch orders from Firestore
  db.collection('orders')
    .where('userId', '==', currentUser.uid)
    .orderBy('createdAt', 'desc')
    .limit(20)
    .get()
    .then(snapshot => {
      if (snapshot.empty) {
        container.innerHTML = '<p class="empty-msg">📭 No orders yet. Start ordering now!</p>';
        return;
      }
      let html = '';
      snapshot.forEach(doc => {
        const order = doc.data();
        const orderId = doc.id.slice(-6).toUpperCase();
        const date = order.createdAt ? new Date(order.createdAt.toDate()).toLocaleDateString() : 'N/A';
        const items = order.items.map(i => `${i.name} ×${i.qty}`).join(', ');
        
        html += `
          <div class="order-card">
            <div class="order-header">
              <span class="order-id">Order #${orderId}</span>
              <span class="order-date">${date}</span>
            </div>
            <div class="order-items">Items: ${items}</div>
            <div class="order-footer">
              <span class="order-total">₹${order.total}</span>
              <span class="order-status status-${order.status.toLowerCase()}">${order.status}</span>
            </div>
          </div>
        `;
      });
      container.innerHTML = html;
    })
    .catch(err => {
      container.innerHTML = `<p class="error-msg">❌ Error loading orders: ${err.message}</p>`;
    });
}

// ============================================================
// ORDER
// ============================================================
function proceedToOrder() {
  if (!currentUser) {
    closeModal('cartModal');
    showToast('Please login to place an order!');
    openModal('loginModal');
    return;
  }
  if (cart.length === 0) return;

  // Fill order summary
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const summary = cart.map(i => `<p>• ${i.name} × ${i.qty} — <strong>₹${i.price * i.qty}</strong></p>`).join('');
  document.getElementById('orderSummary').innerHTML =
    summary + `<p style="margin-top:10px; font-weight:900; color:#e63030;">Grand Total: ₹${total}</p>`;

  // Pre-fill name
  document.getElementById('orderName').value = currentUser.displayName || '';

  // Reset payment
  selectedPayment = null;
  document.querySelectorAll('.payment-card').forEach(c => c.classList.remove('selected'));
  document.getElementById('qrSection').style.display = 'none';
  document.getElementById('orderError').textContent  = '';

  closeModal('cartModal');
  openModal('orderModal');
}

function selectPayment(method) {
  selectedPayment = method;
  document.querySelectorAll('.payment-card').forEach(c => c.classList.remove('selected'));
  document.getElementById(`pay${method.charAt(0).toUpperCase() + method.slice(1)}`).classList.add('selected');

  const qrSection = document.getElementById('qrSection');
  if (method === 'cod') {
    qrSection.style.display = 'none';
  } else {
    const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
    document.getElementById('qrTotal').textContent = `₹${total}`;
    qrSection.style.display = 'block';
    generateQR(method, total);
  }
}

function generateQR(method, total) {
  const qrBox = document.getElementById('qrBox');
  qrBox.innerHTML = '';

  // UPI payment strings — Using your UPI IDs
  const upiId   = method === 'gpay' ? 'sanjubharathi26@okhdfcbank' : 'sanjubharathi26@okhdfcbank';
  const upiName = method === 'gpay' ? 'MyDeen Pizza GPay' : 'MyDeen Pizza PhonePe';
  const upiUrl  = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(upiName)}&am=${total}&cu=INR&tn=MyDeenPizza`;

  // Render QR code (using qrcode.js library)
  try {
    new QRCode(qrBox, {
      text:        upiUrl,
      width:       180,
      height:      180,
      colorDark:   '#1a1a1a',
      colorLight:  '#ffffff',
      correctLevel: QRCode.CorrectLevel.H
    });
  } catch(e) {
    qrBox.innerHTML = `<p style="color:#888; font-size:13px;">QR Code: Scan UPI ID<br><strong>${upiId}</strong></p>`;
  }
}

// ============================================================
// PLACE ORDER — SIMPLIFIED (NO OTP)
// ============================================================
function placeOrder() {
  const name  = document.getElementById('orderName').value.trim();
  const phone = document.getElementById('orderPhone').value.trim();
  const city  = document.getElementById('orderCity').value.trim();
  const town  = document.getElementById('orderTown').value.trim();
  const errEl = document.getElementById('orderError');
  errEl.textContent = '';

  if (!name || !phone || !city || !town) {
    errEl.textContent = 'Please fill in all delivery details.'; return;
  }
  if (!/^[6-9]\d{9}$/.test(phone.replace(/[\s+\-]/g, ''))) {
    errEl.textContent = 'Please enter a valid 10-digit Indian mobile number.'; return;
  }
  if (!selectedPayment) {
    errEl.textContent = 'Please select a payment method.'; return;
  }
  if (selectedPayment === 'gpay' || selectedPayment === 'phonepe') {
    const txnId = document.getElementById('transactionId').value.trim();
    if (!txnId) { errEl.textContent = 'Please enter the transaction ID after payment.'; return; }
  }

  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const txnId = selectedPayment !== 'cod'
    ? document.getElementById('transactionId').value.trim()
    : 'COD';

  // Create order data
  const orderData = {
    userId:        currentUser.uid,
    userName:      name,
    userEmail:     currentUser.email,
    phone:         phone,
    city:          city,
    town:          town,
    items:         cart.map(i => ({ id: i.id, name: i.name, qty: i.qty, price: i.price })),
    total:         total,
    payment:       selectedPayment,
    transactionId: txnId,
    status:        'confirmed',
    createdAt:     firebase.firestore.FieldValue.serverTimestamp()
  };

  // Save order to Firestore
  const btn = document.getElementById('confirmOrderBtn');
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Placing Order...';
  btn.disabled = true;

  db.collection('orders').add(orderData)
    .then(docRef => {
      console.log('✅ Order placed successfully:', docRef.id);
      closeModal('orderModal');
      document.getElementById('successMsg').textContent =
        `Your order #${docRef.id.slice(-6).toUpperCase()} has been placed! 🎉\n` +
        `Payment: ${orderData.payment.toUpperCase()} | Total: ₹${orderData.total}\n` +
        `We'll deliver to ${orderData.town}, ${orderData.city}. Estimated time: 30–45 min.`;
      openModal('successModal');
      cart = [];
      updateCartBadge();
      resetOrderModal();
    })
    .catch(err => {
      console.error('❌ Error placing order:', err);
      errEl.textContent = 'Error placing order: ' + err.message;
      btn.innerHTML = '<i class="fas fa-check-circle"></i> Place Order';
      btn.disabled = false;
    });
}

function resetOrderModal() {
  document.getElementById('orderError').textContent = '';
  const btn = document.getElementById('confirmOrderBtn');
  if (btn) {
    btn.innerHTML = '<i class="fas fa-check-circle"></i> Place Order';
    btn.disabled = false;
  }
}

// ============================================================
// TOAST
// ============================================================
function showToast(msg) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.style.cssText = `
      position:fixed; bottom:24px; left:50%; transform:translateX(-50%);
      background:#1a1a1a; color:#fff; padding:12px 28px;
      border-radius:50px; font-family:Nunito,sans-serif; font-weight:700;
      font-size:14px; z-index:9999; box-shadow:0 8px 24px rgba(0,0,0,.3);
      transition:opacity .3s; pointer-events:none;
      border-left:4px solid #e63030;
    `;
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.opacity = '1';
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => { toast.style.opacity = '0'; }, 2800);
}

// ============================================================
// NAVBAR
// ============================================================
document.getElementById('hamburger').addEventListener('click', function() {
  document.getElementById('navLinks').classList.toggle('open');
});

window.addEventListener('scroll', function() {
  const navbar = document.getElementById('navbar');
  navbar.style.boxShadow = window.scrollY > 40 ? '0 4px 24px rgba(0,0,0,.35)' : '';
});

// ============================================================
// INIT
// ============================================================
document.addEventListener('DOMContentLoaded', function() {
  renderMenu('all');
});
