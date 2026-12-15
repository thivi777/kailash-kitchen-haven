# Kailash Kitchen — Complete E-Commerce Platform

A production-ready spice & masala online store with payment gateway, email notifications, WhatsApp alerts, and full admin dashboard.

---

## ✅ What's Included

### 🛒 Customer Features
- Product catalog with 8 spice products & real photos
- Add to cart with size selection (100g, 250g, 500g)
- Free delivery progress indicator (Rs. 3500 threshold)
- Multiple payment methods:
  - 💳 **Online payment** via Razorpay (cards, UPI, wallets)
  - 💵 Cash on Delivery
  - 📲 WhatsApp / Bank Transfer
- Email order confirmations (auto-sent to customers)
- WhatsApp order notifications (opt-in)
- Order tracking by reference number
- Newsletter signup
- Recipe collection (5 spice-based recipes)
- Mobile responsive design

### 🎛️ Admin Features
- Full dashboard with live stats
- Order management (view all, update status)
- Product CRUD (create, edit, delete products)
- Inventory control (mark in/out of stock)
- Real-time new order alerts (audio beep + notification)
- Subscriber list (newsletter signups)
- Settings editor (WhatsApp number, free delivery threshold)
- Team management (add/remove staff users)
- System diagnostics & health logs
- MongoDB or JSON file storage

### 🔒 Security & Infrastructure
- Scrypt password hashing
- Custom HMAC JWT-style tokens (24h expiry)
- Rate limiting (300 req/15min global, 10 req/15min on login)
- CORS whitelist
- Production config validation
- Dual-storage: MongoDB Atlas primary, JSON file fallback
- Atomic file writes with queue
- Ready for Vercel (UI + Admin) + Railway (Backend)

---

## 🚀 Quick Start (Local Development)

### Prerequisites
- Node.js 20+
- MongoDB Atlas account (or use local JSON storage)

### 1. Install Dependencies

```bash
# Backend
cd kailash-kitchen-backend
npm install

# Storefront UI
cd ../kailash-kitchen-ui
npm install

# Admin Portal
cd ../kailash-kitchen-admin
npm install
```

### 2. Configure Environment Variables

**Backend** (`.env` already configured):
```bash
cd kailash-kitchen-backend
# Edit .env — add your MongoDB URI, Razorpay keys, Gmail App Password
```

**Storefront** (`.env.local` already configured):
```bash
cd kailash-kitchen-ui
# .env.local points to http://localhost:4001 by default
```

**Admin** (`.env.local` already configured):
```bash
cd kailash-kitchen-admin
# .env.local points to http://localhost:4001 by default
```

### 3. Start All Services

Open **3 terminals**:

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

### 4. Admin Login

- URL: http://localhost:3006
- Username: `owner`
- Password: `KKHaven@2026!`

---

## 📧 Email Setup (Gmail)

1. Enable 2-Step Verification on your Google account
2. Go to [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords)
3. Create app password for "Mail"
4. Add to backend `.env`:
   ```
   EMAIL_USER=youremail@gmail.com
   EMAIL_PASS=your-16-char-app-password
   ```

---

## 💳 Payment Setup (Razorpay)

For Indian businesses (Razorpay charges in INR):

1. Sign up at [razorpay.com](https://razorpay.com)
2. Settings → API Keys → Generate Test Key
3. Add to backend `.env`:
   ```
   RAZORPAY_KEY_ID=rzp_test_xxxx
   RAZORPAY_KEY_SECRET=your-secret
   ```

**For Sri Lanka:** Use [PayHere](https://www.payhere.lk/) for native LKR support. Contact us for integration.

---

## 📱 WhatsApp Setup (Optional)

See **[WHATSAPP_SETUP.md](./WHATSAPP_SETUP.md)** for full Meta Business Cloud API guide.

---

## 🌐 Deploy to Production

See **[DEPLOY.md](./DEPLOY.md)** for complete deployment guide:
- Backend → Railway (Dockerfile)
- UI + Admin → Vercel (Next.js)
- Custom domains, env vars, CORS config

---

## 📂 Project Structure

```
kailash-kitchen-haven/
├── kailash-kitchen-backend/     # Node.js + Express API
│   ├── src/
│   │   ├── routes/             # API routes (orders, products, admin, payment)
│   │   ├── middleware/         # Auth, logging
│   │   ├── utils/              # Email, auth, selfCheck
│   │   ├── store/              # MongoDB + JSON storage
│   │   └── data/               # Seed data (products, delivery zones)
│   ├── .env                    # Environment variables
│   ├── Dockerfile              # Railway deployment
│   └── package.json
│
├── kailash-kitchen-ui/          # Next.js 14 Customer Storefront
│   ├── app/                    # Pages (home, shop, cart, orders, recipes)
│   ├── components/             # Cart, Header, ProductCard, etc.
│   ├── lib/                    # API calls, data
│   ├── public/images/          # 7 spice photos
│   ├── .env.local              # API URL
│   └── vercel.json             # Vercel deployment
│
├── kailash-kitchen-admin/       # Next.js 14 Admin Dashboard
│   ├── app/                    # Single-page admin dashboard
│   ├── lib/                    # Admin API calls
│   ├── .env.local              # API URL + Storefront URL
│   └── vercel.json             # Vercel deployment
│
├── DEPLOY.md                   # Production deployment guide
├── WHATSAPP_SETUP.md           # WhatsApp Business API guide
└── README.md                   # This file
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Backend** | Node.js 22, Express, Nodemailer, Razorpay SDK |
| **Frontend** | Next.js 14 (App Router), React 18 |
| **Database** | MongoDB Atlas (primary), JSON file (fallback) |
| **Auth** | Scrypt + Custom HMAC tokens |
| **Payment** | Razorpay (online), COD, WhatsApp/Transfer |
| **Email** | Nodemailer (Gmail/SMTP) |
| **WhatsApp** | Meta Business Cloud API |
| **Hosting** | Railway (backend), Vercel (UI + Admin) |
| **Styling** | Custom CSS (no framework) |

---

## 🔐 Default Credentials

**Admin Portal:**
- Username: `owner`
- Password: `KKHaven@2026!`

**MongoDB (`.env`):**
- Set `MONGODB_URI` in your local `.env` or hosting-provider secret settings; never commit or share the URI.
- DB: `kailash_Homade_Product_app` (migrate existing data using the backend migration instructions before switching).

⚠️ **Change these before deploying to production!**

---

## 🧪 Testing the Full Flow

1. **Place an order:**
   - Open http://localhost:3005
   - Add spices to cart
   - Go to checkout
   - Fill details + choose payment method
   - If "Pay Online" chosen → Razorpay popup opens (test with card `4111 1111 1111 1111`)

2. **Check emails:**
   - Customer receives confirmation email
   - You receive admin alert email

3. **Admin dashboard:**
   - Open http://localhost:3006
   - Login as `owner`
   - See the new order in "pending" status
   - Change status to "packing" → "dispatched" → "delivered"

4. **Track order:**
   - Customer goes to http://localhost:3005/orders
   - Enters order ref (e.g. `KKH-ABC123`)
   - Sees order status + items

---

## 📊 Key Features

✅ Real spice product images (Unsplash)  
✅ Razorpay online payment integration  
✅ Email confirmations (customer + admin)  
✅ WhatsApp Business Cloud API ready  
✅ Order tracking (public, no auth required)  
✅ Admin dashboard with live stats  
✅ Product inventory management  
✅ Newsletter signups  
✅ Free delivery threshold (Rs. 3500)  
✅ 3 delivery zones (Colombo, Western, Islandwide)  
✅ Mobile responsive  
✅ Production-ready deployment configs  

---

## 🤝 Support

Questions? Found a bug? Open an issue or email us at [support@kailashkitchenhaven.com](mailto:support@kailashkitchenhaven.com).

---

## 📄 License

MIT License — Free to use and modify for your own spice shop.

---

**Built with ❤️ by Kiro AI**
