# Kailash Kitchen — Deployment Guide

Deploy all three services to make your site live on the internet.

---

## Architecture

| Service | Host | URL |
|---|---|---|
| **Backend API** | Railway | `https://kailash-homade-product-app-api.railway.app` (example) |
| **Storefront UI** | Vercel | `https://kailash-homade-product-app.vercel.app` |
| **Admin Portal** | Vercel | `https://kailash-homade-product-app-admin.vercel.app` |

---

## 1. Deploy Backend to Railway

Railway runs your Node.js API using the Dockerfile.

### Steps:

1. Go to [railway.app](https://railway.app) and sign in with GitHub.
2. Click **New Project → Deploy from GitHub repo**.
3. Select the `kailash-kitchen-haven` repo and choose the `kailash-kitchen-backend` **root directory**.
4. Railway auto-detects the Dockerfile and builds it.
5. Click **Variables** tab and add all these environment variables:

```
PORT=4001
CORS_ORIGINS=https://your-storefront.vercel.app,https://your-admin.vercel.app
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net
MONGODB_DB=kailash_Homade_Product_app
ADMIN_OWNER_USER=choose-a-username
ADMIN_OWNER_PASS=replace-with-a-unique-password-of-at-least-12-characters
ADMIN_TOKEN_SECRET=your-random-secret-at-least-32-characters-long
STOREFRONT_URL=https://your-storefront.vercel.app
ADMIN_URL=https://your-admin.vercel.app

# Email (Gmail App Password)
EMAIL_USER=youremail@gmail.com
EMAIL_PASS=your-gmail-app-password
EMAIL_FROM_NAME=Kailash Kitchen
EMAIL_ADMIN=youremail@gmail.com

# Razorpay
RAZORPAY_KEY_ID=rzp_live_xxxx
RAZORPAY_KEY_SECRET=your-razorpay-secret

# WhatsApp Business (optional)
WHATSAPP_ACCESS_TOKEN=
WHATSAPP_PHONE_NUMBER_ID=
WHATSAPP_TEMPLATE_NAME=order_confirmation
WHATSAPP_GRAPH_API_VERSION=v23.0
```

Before switching production to the new database name, run the documented MongoDB migration from `kailash-kitchen-backend` with credentials that can read the source and write the target. Keep the existing database unchanged until the migration reports successful verification.

6. Click **Deploy**. Once done, Railway gives you a URL like `https://kailash-homade-product-app-api-production.up.railway.app`.
7. Test it: open `https://your-railway-url.railway.app/api/health` — it should return `{"ok":true}`.

---

## 2. Deploy Storefront UI to Vercel

1. Go to [vercel.com](https://vercel.com) → **New Project**.
2. Import `kailash-kitchen-haven` repo. Set **Root Directory** to `kailash-kitchen-ui`.
3. Framework: **Next.js** (auto-detected).
4. Add Environment Variables:
   - `NEXT_PUBLIC_API_URL` = `https://your-railway-url.railway.app`
   - If using the Vercel secret references in `vercel.json`, create `kailash_homade_product_app_api_url` with the same API URL.
5. Click **Deploy**.
6. Your storefront will be live at `https://your-project.vercel.app`.

---

## 3. Deploy Admin Portal to Vercel

1. Same as above but set **Root Directory** to `kailash-kitchen-admin`.
2. Add Environment Variables:
   - `NEXT_PUBLIC_API_URL` = `https://your-railway-url.railway.app`
   - `NEXT_PUBLIC_STOREFRONT_URL` = `https://your-storefront.vercel.app`
   - If using the Vercel secret references in `vercel.json`, create `kailash_homade_product_app_api_url` and `kailash_homade_product_app_storefront_url` with those URLs.
3. Click **Deploy**.

---

## 4. After Deploying — Update CORS

After you have all three URLs, go back to Railway and update:
```
CORS_ORIGINS=https://your-storefront.vercel.app,https://your-admin.vercel.app
```

---

## 5. Set Up Email (Gmail App Password)

1. Enable 2-Step Verification on your Google account.
2. Go to [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords).
3. Create an app password for "Mail".
4. Copy the 16-character password.
5. Set in Railway:
   - `EMAIL_USER=youremail@gmail.com`
   - `EMAIL_PASS=the-16-char-app-password`

That's it — customers will receive confirmation emails and you'll get admin alerts.

---

## 6. Set Up Razorpay Online Payment

1. Sign up at [razorpay.com](https://razorpay.com) (free for Indian businesses; LKR support via PayHere for Sri Lanka).
2. Go to **Settings → API Keys** → Generate Test Key.
3. Add to Railway:
   - `RAZORPAY_KEY_ID=rzp_test_xxxx`
   - `RAZORPAY_KEY_SECRET=your-secret`
4. Test a payment on your live site. When ready, switch to live keys.

> **For Sri Lanka:** Razorpay works with INR. For native LKR payments, consider [PayHere](https://www.payhere.lk/) instead — it's the leading Sri Lankan payment gateway. Contact us if you need PayHere integration.

---

## 7. Set Up WhatsApp Business Cloud API

This sends automatic order confirmation messages to customers on WhatsApp.

1. Go to [developers.facebook.com](https://developers.facebook.com) → Create App → Business.
2. Add **WhatsApp** product.
3. Get a test phone number or add your business number.
4. Create a **message template** named `order_confirmation` with this body:
   ```
   Hi {{1}}, your order {{2}} for {{3}} is confirmed! Track it here: {{4}}
   ```
5. Submit template for Meta approval (takes 1–24 hours).
6. Once approved, copy your **Access Token** and **Phone Number ID**.
7. Add to Railway:
   ```
   WHATSAPP_ACCESS_TOKEN=your-access-token
   WHATSAPP_PHONE_NUMBER_ID=your-phone-number-id
   WHATSAPP_TEMPLATE_NAME=order_confirmation
   WHATSAPP_GRAPH_API_VERSION=v23.0
   ```

---

## 8. Custom Domain (Optional)

In Vercel: **Project Settings → Domains → Add** your domain (e.g. `kailashkitchenhaven.com`).
Add the DNS records it shows in your domain registrar.

---

## Local Development

```bash
# Terminal 1 — Backend
cd kailash-kitchen-backend
node src/server.js
# → http://localhost:4001

# Terminal 2 — Storefront
cd kailash-kitchen-ui
npx next dev -p 3005
# → http://localhost:3005

# Terminal 3 — Admin
cd kailash-kitchen-admin
npx next dev -p 3006
# → http://localhost:3006
```

Admin login: use the `ADMIN_OWNER_USER` and `ADMIN_OWNER_PASS` values configured in the backend environment. Set a unique password before production deployment.
I understand the issues:

1. ❌ Logo NOT showing in hero section
2. ❌ Logo NOT showing in navbar
3. ❌ Scroll dots (numbers) still showing at bottom right
4. ❌ Changes not appearing on live site

This means your commits **didn't push to GitHub**, so Vercel isn't updating.

---

## ✅ Let's Fix This Properly

### **Step 1: Check if changes are saved locally**
Open VS Code → `kailash-kitchen-ui/app/page.js`

**Do you see the logo code you added?** (the `<img>` tag)
- **YES** → Go to Step 2
- **NO** → The changes didn't save

---

### **Step 2: Commit & Push to GitHub**

1. **Open Source Control** (`Ctrl + Shift + G`)
2. **Look at "Changes" section** — do you see files listed?
3. If YES, click **"+"** to stage them
4. Type message: `Add logo and hide scroll indicators`
5. Click **"Commit"**
6. Click **"Sync Changes"** ← **This is important!**

---

### **Step 3: Verify on GitHub**

Go to: `https://github.com/thivi777/kailash-kitchen-haven`

Do you see your new commit listed? 
- **YES** → Vercel will update in 1-2 min
- **NO** → Push didn't work

---

**Tell me:**
1. Do you see logo code in `app/page.js`?
2. Did you click "Sync Changes"?
3. Can you see the commit on GitHub?

Then I'll know what went wrong! 👇