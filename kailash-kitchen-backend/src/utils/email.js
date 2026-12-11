/**
 * Email notifications via Nodemailer.
 * Supports Gmail (App Password), SMTP relay, or any SMTP provider.
 * All env vars are optional — if not configured, emails are skipped silently.
 */
import nodemailer from 'nodemailer';

function getTransport() {
  const user = (process.env.EMAIL_USER || '').trim();
  const pass = (process.env.EMAIL_PASS || '').trim();
  const host = (process.env.EMAIL_HOST || '').trim();
  const port = Number(process.env.EMAIL_PORT) || 587;

  if (!user || !pass) return null;

  // If a custom SMTP host is given, use it; otherwise default to Gmail
  if (host) {
    return nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
    });
  }

  return nodemailer.createTransport({
    service: 'gmail',
    auth: { user, pass },
  });
}

function getFromAddress() {
  const name = (process.env.EMAIL_FROM_NAME || 'KAILASH').trim();
  const addr = (process.env.EMAIL_USER || '').trim();
  return addr ? `"${name}" <${addr}>` : null;
}

function getAdminEmail() {
  return (process.env.EMAIL_ADMIN || process.env.EMAIL_USER || '').trim() || null;
}

/**
 * Send a customer order confirmation email.
 * @param {object} order  The full order object from orders.js
 * @returns {{ status: 'sent'|'skipped'|'failed', message: string }}
 */
export async function sendOrderConfirmationEmail(order) {
  const transport = getTransport();
  const from = getFromAddress();

  if (!transport || !from) {
    return { status: 'skipped', message: 'Email not configured.' };
  }

  const customerEmail = order.customer?.email;
  if (!customerEmail) {
    return { status: 'skipped', message: 'Customer did not provide an email address.' };
  }

  const itemRows = order.items
    .map(
      (it) =>
        `<tr>
          <td style="padding:8px 12px;border-bottom:1px solid #f0e6d8;">${it.name}</td>
          <td style="padding:8px 12px;border-bottom:1px solid #f0e6d8;text-align:center;">${it.size}</td>
          <td style="padding:8px 12px;border-bottom:1px solid #f0e6d8;text-align:center;">${it.qty}</td>
          <td style="padding:8px 12px;border-bottom:1px solid #f0e6d8;text-align:right;">Rs. ${it.lineTotal.toLocaleString('en-LK')}</td>
        </tr>`
    )
    .join('');

  const html = `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"/><title>Order Confirmed – ${order.ref}</title></head>
<body style="margin:0;padding:0;background:#F5EFE6;font-family:system-ui,sans-serif;color:#241612;">
  <div style="max-width:600px;margin:32px auto;background:#FCF9F4;border-radius:14px;overflow:hidden;border:1px solid #E5DBD0;">
    <!-- Header -->
    <div style="background:#2D0C0A;padding:28px 32px;">
      <h1 style="margin:0;color:#F5EFE6;font-size:22px;">KAILASH</h1>
      <p style="margin:4px 0 0;color:#C8A882;font-size:13px;">HOMEMADE PRODUCTS – Pure Taste... Healthy Life!<br/>Sweets • Pickles • Powders • Coffee • Spices</p>
    </div>
    <!-- Body -->
    <div style="padding:32px;">
      <h2 style="color:#781A18;margin-top:0;">Order Confirmed ✓</h2>
      <p>Hi <strong>${order.customer.name}</strong>,</p>
      <p>Thank you for your order! We're preparing your fresh spices in small batches. Here are your order details:</p>

      <div style="background:#F5EFE6;border-radius:10px;padding:16px 20px;margin:20px 0;">
        <div style="display:flex;justify-content:space-between;margin-bottom:6px;">
          <span style="font-weight:600;color:#781A18;">Order Reference</span>
          <span style="font-family:monospace;font-weight:700;">${order.ref}</span>
        </div>
        <div style="display:flex;justify-content:space-between;margin-bottom:6px;">
          <span style="color:#5a3d2b;">Payment</span>
          <span>${order.paymentMethod}</span>
        </div>
        <div style="display:flex;justify-content:space-between;">
          <span style="color:#5a3d2b;">Delivery Zone</span>
          <span>${order.zone}</span>
        </div>
      </div>

      <!-- Items table -->
      <table style="width:100%;border-collapse:collapse;margin:20px 0;">
        <thead>
          <tr style="background:#2D0C0A;color:#F5EFE6;">
            <th style="padding:10px 12px;text-align:left;">Product</th>
            <th style="padding:10px 12px;text-align:center;">Size</th>
            <th style="padding:10px 12px;text-align:center;">Qty</th>
            <th style="padding:10px 12px;text-align:right;">Total</th>
          </tr>
        </thead>
        <tbody>${itemRows}</tbody>
        <tfoot>
          <tr>
            <td colspan="3" style="padding:10px 12px;text-align:right;color:#5a3d2b;">Delivery</td>
            <td style="padding:10px 12px;text-align:right;">${order.deliveryFee === 0 ? 'FREE' : 'Rs. ' + order.deliveryFee.toLocaleString('en-LK')}</td>
          </tr>
          <tr style="background:#F5EFE6;">
            <td colspan="3" style="padding:12px;text-align:right;font-weight:700;">Grand Total</td>
            <td style="padding:12px;text-align:right;font-weight:700;font-size:17px;">Rs. ${order.total.toLocaleString('en-LK')}</td>
          </tr>
        </tfoot>
      </table>

      <!-- Delivery details -->
      <div style="background:#F5EFE6;border-radius:10px;padding:16px 20px;margin:20px 0;">
        <h3 style="margin:0 0 10px;color:#781A18;font-size:14px;">DELIVERY ADDRESS</h3>
        <p style="margin:0;line-height:1.6;">${order.customer.address}</p>
        <p style="margin:4px 0 0;color:#5a3d2b;">${order.customer.phone}</p>
      </div>

      ${order.paymentStatus === 'paid'
        ? `<div style="background:#E6F4EB;border-radius:10px;padding:14px 20px;margin:20px 0;border:1px solid #A8D5B5;">
            <strong style="color:#1F6E43;">✓ Payment Received</strong>
            <p style="margin:4px 0 0;color:#2D7A4F;">Payment ID: ${order.paymentId || 'N/A'}</p>
           </div>`
        : order.paymentMethod === 'Cash on Delivery'
        ? `<div style="background:#FFF8E6;border-radius:10px;padding:14px 20px;margin:20px 0;border:1px solid #F5D87A;">
            <strong style="color:#8A6200;">💵 Cash on Delivery</strong>
            <p style="margin:4px 0 0;color:#6B4D00;">Please keep Rs. ${order.total.toLocaleString('en-LK')} ready when your order arrives.</p>
           </div>`
        : ''}

      <a href="${order.trackingUrl}" style="display:inline-block;background:#781A18;color:#FCF9F4;text-decoration:none;padding:13px 28px;border-radius:9px;font-weight:700;margin-top:8px;">
        Track Your Order →
      </a>

      <p style="margin-top:28px;color:#5a3d2b;font-size:13px;line-height:1.6;">
        Have questions? Reply to this email or message us on WhatsApp at +${order.storeWhatsapp || '94771234567'}.
      </p>
    </div>
    <!-- Footer -->
    <div style="background:#F5EFE6;padding:20px 32px;border-top:1px solid #E5DBD0;font-size:12px;color:#8a6a50;text-align:center;">
      KAILASH · Homemade foods and powders, ground &amp; packed in small batches<br/>
      © ${new Date().getFullYear()} KAILASH
    </div>
  </div>
</body>
</html>`;

  try {
    await transport.sendMail({
      from,
      to: customerEmail,
      subject: `Order Confirmed – ${order.ref} | KAILASH`,
      html,
      text: `Hi ${order.customer.name},\n\nYour order ${order.ref} for Rs. ${order.total} has been confirmed.\nPayment: ${order.paymentMethod}\nDelivery: ${order.zone}\n\nTrack your order: ${order.trackingUrl}\n\nThank you for shopping with KAILASH!`,
    });
    return { status: 'sent', message: 'Order confirmation email sent.' };
  } catch (err) {
    console.error(`[EMAIL] Failed to send confirmation to ${customerEmail}: ${err.message}`);
    return { status: 'failed', message: 'Email could not be sent. Your order is saved.' };
  }
}

/**
 * Send a new-order alert email to the store admin.
 * @param {object} order  The full order object
 */
export async function sendAdminOrderAlert(order) {
  const transport = getTransport();
  const from = getFromAddress();
  const adminEmail = getAdminEmail();

  if (!transport || !from || !adminEmail) return;

  const itemLines = order.items
    .map((it) => `• ${it.name} (${it.size}) × ${it.qty} = Rs. ${it.lineTotal.toLocaleString('en-LK')}`)
    .join('\n');

  try {
    await transport.sendMail({
      from,
      to: adminEmail,
      subject: `🆕 New Order ${order.ref} – Rs. ${order.total} | KKH`,
      text:
        `New order received!\n\n` +
        `Ref: ${order.ref}\n` +
        `Customer: ${order.customer.name} (${order.customer.phone})\n` +
        `Address: ${order.customer.address}\n` +
        `Payment: ${order.paymentMethod}\n` +
        `Zone: ${order.zone}\n\n` +
        `Items:\n${itemLines}\n\n` +
        `Delivery: ${order.deliveryFee === 0 ? 'FREE' : 'Rs. ' + order.deliveryFee}\n` +
        `Total: Rs. ${order.total}\n\n` +
        `Manage order: ${(process.env.ADMIN_URL || 'http://localhost:3006')}`,
    });
  } catch (err) {
    console.error(`[EMAIL] Failed to send admin alert for ${order.ref}: ${err.message}`);
  }
}
