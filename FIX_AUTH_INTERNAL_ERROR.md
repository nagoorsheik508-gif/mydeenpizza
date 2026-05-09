# 🔧 Fix auth/internal-error - Complete Guide

## ❌ What is "auth/internal-error"?

This error usually means **Phone Authentication is not properly configured in Firebase**. It's not actually an error in your code—it's Firebase rejecting the request because:

✗ Phone auth is disabled  
✗ reCAPTCHA v3 is not configured  
✗ Your domain is not whitelisted  
✗ Firebase credentials are wrong  

---

## ✅ Step-by-Step Fix

### **Step 1: Go to Firebase Console**
1. Open https://console.firebase.google.com
2. Click your project **"mydeen-pizza"**

---

### **Step 2: Enable Phone Authentication**
1. Click **Authentication** (in left sidebar)
2. Click **Sign-in method** tab
3. Scroll down and find **Phone** option
4. Click the **Phone** card
5. Click the **Enable** toggle (turns blue)
6. Click **Save** button

✅ You should see: "Phone is now enabled"

---

### **Step 3: Configure reCAPTCHA v3**
Still in the **Phone** settings:

1. Scroll down to **reCAPTCHA config**
2. You'll see: "Configure reCAPTCHA"
3. Click **"Configure reCAPTCHA"** link
4. This opens Google Cloud Console
5. In Google Cloud:
   - Click **Create Key** (if you don't have one)
   - Select **reCAPTCHA v3**
   - Click **Create**
   - Copy the **Site Key**
6. Go back to Firebase Console
7. In the **reCAPTCHA config** section, paste the Site Key
8. Click **Save**

✅ You should see the Site Key populated

---

### **Step 4: Whitelist Your Domain**

Still in Firebase **Phone** settings:

1. Scroll down to **Authorized domains**
2. Click **Add domain**
3. Enter your domain:
   - **For localhost:** `localhost`
   - **For file:// testing:** `localhost` (still works)
   - **For production:** `yourdomain.com`
4. Click **Save**

✅ Your domain should appear in the list

---

### **Step 5: Verify Your Firebase Config in app.js**

Make sure your `firebaseConfig` in [app.js](app.js) has:
- ✅ `apiKey` (not empty)
- ✅ `authDomain` (ends with `.firebaseapp.com`)
- ✅ `projectId` (should be `mydeen-pizza`)
- ✅ `appId` (starts with numbers)

**Your current config:**
```javascript
const firebaseConfig = {
  apiKey: "AIzaSyCbFDGB5Xlt44PDHvwJTLW73ZksO7uwjGk",
  authDomain: "mydeen-pizza.firebaseapp.com",
  projectId: "mydeen-pizza",
  storageBucket: "mydeen-pizza.firebasestorage.app",
  messagingSenderId: "555104229813",
  appId: "1:555104229813:web:c755cbfa2d9f1cc80be1fc",
  measurementId: "G-NV2B4GSDEJ"
};
```

This looks **correct** ✅

---

## 🧪 Test After Configuration

1. **Refresh your browser** (Ctrl+F5 or Cmd+Shift+R)
2. **Open Developer Tools** (F12)
3. Go to **Console** tab
4. You should see: ✅ "Firebase config is valid!"
5. **Try to place an order**
6. **Fill delivery details**
7. **Select a payment method**
8. **Click "Send OTP & Verify"**

---

## 🆘 If It Still Fails

Check the console for the exact error:

1. **Press F12** to open DevTools
2. Click **Console** tab
3. Try sending OTP again
4. Look for message starting with **"❌ OTP Send Error"**
5. Copy the **Error Code** and **Error Message**
6. Share it with me

---

## 📱 Test with Firebase Test Numbers

If you want to test without SMS being sent:

**Use this test number:**
```
+16505550100
```

**Verification code (any time):**
```
123456
```

Firebase will verify it instantly without sending SMS.

---

## 🔍 Troubleshooting Checklist

- [ ] Phone is **Enabled** in Firebase (not "Disabled")
- [ ] reCAPTCHA v3 is configured with a Site Key
- [ ] Your domain is in "Authorized domains" list
- [ ] Firebase config in app.js looks correct
- [ ] Browser cached files cleared (Ctrl+Shift+Delete)
- [ ] Page refreshed after Firebase changes
- [ ] Using valid phone number (10 digits, starts with 6-9)
- [ ] Console shows "Firebase config is valid!" message

---

## 💡 Pro Tips

1. **Changes in Firebase take 1-5 minutes to apply** - If still failing after changes, wait and try again
2. **Clear browser cache** - Sometimes old JavaScript is cached
3. **Use incognito/private window** - To avoid cache issues
4. **Check Firebase Status** - https://status.firebase.google.com/

---

## 📞 Contact Firebase Support

If you've done all steps and it still doesn't work:
- Go to Firebase Console
- Click **Help & Support** (bottom of sidebar)
- Create a support ticket
- Your Project ID: `mydeen-pizza`
- Mention: "auth/internal-error when sending OTP"
