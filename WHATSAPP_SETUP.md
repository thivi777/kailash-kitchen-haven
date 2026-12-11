# WhatsApp Business Cloud API Setup Guide

Send automatic order confirmations to your customers via WhatsApp.

---

## What you get

When a customer opts in, they receive a WhatsApp message like this:

> **Kailash Kitchen**  
> Hi Sarah, your order KKH-ABC123 for Rs. 1,250 is confirmed! Track it here: [link]

---

## Requirements

- A Facebook Business account
- A phone number (can be your personal number for testing)
- A verified business profile on Meta

---

## Step 1: Create a Meta Business App

1. Go to [developers.facebook.com](https://developers.facebook.com)
2. Click **My Apps → Create App**
3. Choose **Business** type
4. App name: `Kailash Kitchen`
5. Contact email: your email
6. Business Account: select yours or create one

---

## Step 2: Add WhatsApp Product

1. In your app dashboard, click **Add Product**
2. Find **WhatsApp → Set Up**
3. Meta will give you a **Test Phone Number** (5 phone numbers can receive messages from it)
4. Add your mobile number to the test list

---

## Step 3: Get API Credentials

You'll see these on the WhatsApp → Getting Started page:

| Variable | Where to find it |
|---|---|
| `WHATSAPP_ACCESS_TOKEN` | Temporary Access Token (copy it now) |
| `WHATSAPP_PHONE_NUMBER_ID` | Phone Number ID (below the test number) |

**Important:** The temporary token expires in 24 hours. For production, generate a permanent System User token:
1. Meta Business Suite → Settings → System Users → Add
2. Assign WhatsApp permissions
3. Generate token → never expires

---

## Step 4: Create a Message Template

WhatsApp requires pre-approved templates for business-initiated messages.

1. In your app, go to **WhatsApp → Message Templates**
2. Click **Create Template**
3. Template details:
   - Name: `order_confirmation`
   - Category: **Transactional**
   - Language: **English**
   - Header: (none)
   - Body:
     ```
     Hi {{1}}, your order {{2}} for {{3}} is confirmed! We're preparing your fresh masalas. Track your order: {{4}}
     ```
   - Footer: `Kailash Kitchen`
   - Buttons: (none)

4. Click **Submit**. Meta reviews it (usually approved within 1–24 hours).

---

## Step 5: Add to Your Backend

Once approved, update your backend `.env`:

```bash
WHATSAPP_ACCESS_TOKEN=your-permanent-token-here
WHATSAPP_PHONE_NUMBER_ID=123456789012345
WHATSAPP_TEMPLATE_NAME=order_confirmation
WHATSAPP_TEMPLATE_LANGUAGE=en_US
WHATSAPP_GRAPH_API_VERSION=v23.0
```

Restart the backend. Done!

---

## Step 6: Test It

1. Open your storefront
2. Add items to cart
3. At checkout, check **"Receive order confirmation via WhatsApp"**
4. Enter your mobile number
5. Place the order
6. You should receive the WhatsApp message within seconds

---

## Troubleshooting

**"Template not found"**: Your template isn't approved yet. Check status in Message Templates.

**"Invalid phone number"**: WhatsApp test numbers can only message the 5 numbers you added in Step 2.

**"Access token expired"**: Generate a permanent System User token (see Step 3).

**"Message not sent"**: Check the backend logs for the exact error from Meta's API.

---

## Production Checklist

- [ ] Upgrade to a permanent System User token
- [ ] Add your business phone number (not the test number)
- [ ] Get your Business Account verified by Meta
- [ ] Add a privacy policy URL to your app
- [ ] Request production access (Meta review, ~1–2 days)

---

## Alternative: Manual WhatsApp Links

If you don't want to set up the Cloud API, your site already works with manual WhatsApp links:

- Customers click "Send Your Order via WhatsApp" → opens WhatsApp with a pre-filled message
- You receive the order details directly in your WhatsApp chat
- No API, no approval, works immediately

Both methods can run in parallel!
