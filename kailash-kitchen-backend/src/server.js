import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import { rateLimit } from 'express-rate-limit';

try {
  const __dir = path.dirname(fileURLToPath(import.meta.url));
  process.loadEnvFile(path.resolve(__dir, '../.env'));
} catch {}

import catalogRouter from './routes/catalog.js';
import ordersRouter from './routes/orders.js';
import newsletterRouter from './routes/newsletter.js';
import adminRouter from './routes/admin.js';
import paymentRouter from './routes/payment.js';
import { getLogs, requestLogger } from './middleware/logger.js';
import { requireAdmin } from './middleware/requireAdmin.js';
import { readStore } from './store/db.js';
import { runDiagnosticsCheck } from './utils/selfCheck.js';
import { validateProductionConfig } from './utils/auth.js';

const PORT = Number(process.env.PORT) || 4001;
const ALLOWED_ORIGINS = (
  process.env.CORS_ORIGINS || 'http://localhost:3005,http://localhost:3006,http://localhost:3000'
)
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);

validateProductionConfig();

const app = express();
if (process.env.NODE_ENV === 'production') app.set('trust proxy', 1);

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 300,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests. Please try again later.' },
});
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many sign-in attempts. Please try again later.' },
});

app.use(
  cors({
    origin: ALLOWED_ORIGINS,
  })
);
app.use(express.json({ limit: '16kb' }));
app.use(requestLogger);
app.use('/api', apiLimiter);
app.use('/api/admin/login', loginLimiter);

app.get('/', (req, res) => {
  if (req.accepts('html')) {
    return res.send(`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>KAILASH – API</title>
  <style>
    body { font-family: system-ui, sans-serif; background: #F5EFE6; color: #241612; margin: 0; padding: 40px 20px; }
    .box { max-width: 680px; margin: 0 auto; background: #FCF9F4; border: 1px solid #E5DBD0; border-radius: 14px; padding: 28px; }
    h1 { margin: 0 0 8px; color: #240808; }
    a { color: #781A18; font-weight: 600; }
    code { background: #F4EBDD; padding: 2px 6px; border-radius: 4px; }
    li { margin: 6px 0; }
  </style>
</head>
<body>
  <div class="box">
    <h1>KAILASH – Backend API</h1>
    <p>API server is running on port <code>${PORT}</code>.</p>
    <ul>
      <li><a href="/api/health">/api/health</a> — Service status</li>
      <li><a href="/api/diagnostics">/api/diagnostics</a> — MongoDB &amp; Issue Finder JSON</li>
      <li><a href="/api/products">/api/products</a> — Masala &amp; spice catalog</li>
      <li><a href="/api/recipes">/api/recipes</a> — Recipes list</li>
      <li><a href="/api/orders">/api/orders</a> — Saved orders</li>
      <li><a href="/api/admin/overview">/api/admin/overview</a> — Admin overview &amp; alerts</li>
      <li><a href="/api/payment/config">/api/payment/config</a> — Razorpay config status</li>
    </ul>
    <p>
      <a href="http://localhost:3005">Open Storefront UI (:3005)</a> ·
      <a href="http://localhost:3006">Open Admin Portal (:3006)</a>
    </p>
  </div>
</body>
</html>`);
  }
  res.json({
    ok: true,
    service: 'kailash_Homade_Product_app',
    endpoints: ['/api/health', '/api/diagnostics', '/api/products', '/api/recipes', '/api/orders', '/api/admin/overview'],
  });
});

app.get('/api/health', async (_req, res) => {
  try {
    await readStore();
    res.json({
      ok: true,
      service: 'kailash_Homade_Product_app',
      uptimeSeconds: Math.round(process.uptime()),
    });
  } catch {
    res.status(503).json({ ok: false, error: 'Storage is unavailable.' });
  }
});

app.get('/api/diagnostics', requireAdmin, async (_req, res, next) => {
  try {
    const check = await runDiagnosticsCheck();
    const logs = getLogs();
    res.json({
      status: check.ok ? 'healthy' : 'degraded',
      service: 'kailash_Homade_Product_app',
      port: PORT,
      nodeVersion: process.version,
      uptimeSeconds: Math.round(process.uptime()),
      corsOrigins: ALLOWED_ORIGINS,
      ...check,
      ...logs,
    });
  } catch (err) {
    next(err);
  }
});

app.use('/api', catalogRouter);
app.use('/api/orders', ordersRouter);
app.use('/api/newsletter', newsletterRouter);
app.use('/api/admin', adminRouter);
app.use('/api/payment', paymentRouter);

app.use((_req, res) => {
  res.status(404).json({ error: 'API route not found' });
});

app.use((err, _req, res, _next) => {
  console.error('[UNHANDLED ERROR]', err);
  const status = Number.isInteger(err?.status) ? err.status : 500;
  res
    .status(status)
    .json({ error: status < 500 ? err.message : 'Internal server error' });
});

const server = app.listen(PORT, () => {
  console.log(`KAILASH API listening on http://localhost:${PORT}`);
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(
      `\n[PORT CONFLICT] Port ${PORT} is already in use.\n` +
        `Fix: Stop the process using port ${PORT}, or start with another port:\n` +
        `  $env:PORT=4002; npm start\n`
    );
    process.exit(1);
  }
  throw err;
});
