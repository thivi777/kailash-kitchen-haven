import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ERROR_LOG_PATH = process.env.ERROR_LOG_PATH
  ? path.resolve(process.env.ERROR_LOG_PATH)
  : path.resolve(__dirname, '../../data/errors.log');

const MAX_REQUESTS = 50;
const MAX_ERRORS = 30;

const recentRequests = [];
const recentErrors = [];

export function getLogs() {
  return {
    recentRequests: [...recentRequests],
    recentErrors: [...recentErrors],
  };
}

export function clearLogs() {
  recentRequests.length = 0;
  recentErrors.length = 0;
}

export function requestLogger(req, res, next) {
  const start = performance.now();
  const requestPath = req.path;
  const originalJson = res.json.bind(res);
  let capturedError = null;

  res.json = (body) => {
    if (res.statusCode >= 400 && body && typeof body === 'object' && body.error) {
      capturedError = String(body.error);
    }
    return originalJson(body);
  };

  res.on('finish', () => {
    const durationMs = Math.round((performance.now() - start) * 10) / 10;
    const entry = {
      time: new Date().toISOString(),
      method: req.method,
      path: requestPath,
      status: res.statusCode,
      durationMs,
      error: capturedError,
    };

    recentRequests.unshift(entry);
    if (recentRequests.length > MAX_REQUESTS) recentRequests.pop();

    if (res.statusCode >= 400) {
      recentErrors.unshift(entry);
      if (recentErrors.length > MAX_ERRORS) recentErrors.pop();
      const line = `[${entry.time}] ${entry.method} ${entry.path} -> ${entry.status} (${entry.durationMs}ms) ${entry.error || ''}\n`;
      fs.appendFile(ERROR_LOG_PATH, line, 'utf8').catch(() => {});
    }

    const tag = res.statusCode >= 500 ? 'ERR' : res.statusCode >= 400 ? 'WARN' : 'OK';
    console.log(`[${tag}] ${req.method} ${requestPath} ${res.statusCode} (${durationMs}ms)`);
  });

  next();
}
