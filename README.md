# 🍕 MyDeen Pizza — Setup Guide

## Files
- `index.html` — Main HTML structure (all pages/sections)
- `style.css`  — All styling, animations, responsive design
- `app.js`     — Firebase auth, cart, orders, payments

---

## 🔥 Firebase Setup (Required)

1. Go to https://console.firebase.google.com
2. Create a new project (e.g. `mydeen-pizza`)
3. Click **"Add App"** → Web App icon `</>`
4. Copy the `firebaseConfig` values shown
5. Open `app.js` and replace these placeholder values at the TOP of the file:

```js
const firebaseConfig = {
  apiKey:            "YOUR_API_KEY",
  authDomain:        "YOUR_PROJECT.firebaseapp.com",
  projectId:         "YOUR_PROJECT_ID",
  storageBucket:     "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId:             "YOUR_APP_ID"
};
```

### Enable Authentication
- Firebase Console → Authentication → Sign-in method → Email/Password → Enable

### Enable Firestore
- Firebase Console → Firestore Database → Create Database → Start in test mode

### Firestore Rules (Production)
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /orders/{orderId} {
      allow create: if request.auth != null;
      allow read:   if request.auth != null && request.auth.uid == resource.data.userId;
    }
  }
}
```

---

## 💳 UPI Payment Setup

In `app.js`, find the `generateQR()` function and replace:
```js
const upiId = method === 'gpay' ? 'yourname@okicici' : 'yourname@ybl';
```
With your actual UPI IDs:
- GPay:    `yourupi@okicici` or `yourupi@okhdfcbank`
- PhonePe: `yourupi@ybl`

---

## 🚀 Run Locally

Just open `index.html` in any modern browser — no build step needed!

Or use VS Code Live Server extension for best results.

---

## 📱 Features
- ✅ Real-time menu with images & prices
- ✅ Filter by Pizza / Burger / Drinks
- ✅ Add to cart with quantity controls
- ✅ Login & Sign Up (Firebase Auth)
- ✅ Order form: Name, Phone, City, Town
- ✅ Payment: GPay / PhonePe (QR Code) + Cash on Delivery
- ✅ Orders saved to Firestore
- ✅ Responsive for mobile & desktop
