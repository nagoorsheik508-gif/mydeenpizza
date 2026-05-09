# 🔧 OTP Sending Troubleshooting Guide

## ❌ Common Failures & Solutions

### 1. **"Phone authentication is not enabled"**
**Fix:**
- Go to [Firebase Console](https://console.firebase.google.com)
- Select your project `mydeen-pizza`
- Go to **Authentication** → **Sign-in method**
- Click **Phone**
- Click **Enable**
- Save

---

### 2. **"reCAPTCHA enterprise is not enabled"**
**Fix:**
- Firebase Console → **Authentication** → **Sign-in method** → **Phone**
- Scroll down to "reCAPTCHA"
- Select **reCAPTCHA v3** (recommended for web)
- If it says "Configure reCAPTCHA", click it to set up
- Save

---

### 3. **"Unauthorized domain"**
**Fix:**
- Firebase Console → **Authentication** → **Sign-in method** → **Phone**
- Scroll to "Authorized domains"
- Add your domain:
  - **For localhost testing:** `localhost`
  - **For production:** `yourdomain.com`

---

### 4. **"Too many requests" or "Quota exceeded"**
**Fix:**
- Wait 1-2 hours (Firebase has rate limits)
- Or use emulator for testing: `firebase emulators:start`

---

### 5. **Phone number validation fails**
**Requirements:**
- Must be 10 digits (Indian format)
- Must start with 6-9
- Example: `9876543210` ✅ or `+91 98765 43210` ✅

---

### 6. **"RecaptchaVerifier is not initialized"**
**Fix:**
- Ensure `recaptcha-container` div exists in HTML (already added ✅)
- Check browser console for errors (F12 → Console)
- Clear browser cache and reload

---

### 7. **Works on production but fails on localhost**
**Fix:**
- Test with Firebase Emulator Suite:
  ```bash
  npm install -g firebase-tools
  firebase init emulators
  firebase emulators:start
  ```
- Or deploy to Firebase Hosting for testing

---

## 🧪 Quick Test Steps

1. **Open your app**: `file:///c:/Users/SANJU/OneDrive/Desktop/pizza/index.html`
2. **Click Login** → Create account or sign in
3. **Add items to cart**
4. **Click Checkout**
5. **Fill delivery details**
6. **Select payment method**
7. **Click "Send OTP & Verify"**
8. **Check browser console** (F12 → Console) for error messages

---

## 📱 Testing with Test Numbers

Firebase allows these test phone numbers (no actual SMS sent):
- `+16505550100` to `+16505550199`
- Verification code: `123456` (always works for test numbers)

---

## 🐛 Enable Debug Logging

Add this to `app.js` after Firebase initialization:

```javascript
firebase.auth().languageCode = 'en';
firebase.auth().useDeviceLanguage();
firebase.auth().onAuthStateChanged(user => {
  console.log('Auth state changed:', user);
});
```

---

## 📞 Firebase Support

If you've done all above steps and it still fails:
1. Check [Firebase Status Page](https://status.firebase.google.com/)
2. Check project quotas: Firebase Console → Quotas
3. Contact Firebase Support with your project ID: `mydeen-pizza`

---

## ✅ Verification Checklist

- [ ] Phone auth enabled in Firebase
- [ ] reCAPTCHA v3 configured
- [ ] Domain whitelisted
- [ ] Valid phone number format
- [ ] Firebase config is correct
- [ ] `recaptcha-container` div exists in HTML
- [ ] `app.js` loaded properly
- [ ] No browser console errors
