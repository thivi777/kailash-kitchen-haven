import { verifyAdminToken } from '../utils/auth.js';
import { readStore } from '../store/db.js';

export async function requireAdmin(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7).trim() : '';
  const user = verifyAdminToken(token);
  if (!user) {
    return res.status(401).json({ error: 'Admin sign-in required. Unauthorized access.' });
  }
  try {
    const store = await readStore();
    const currentUser = store.adminUsers.find((candidate) => candidate.username === user.sub);
    if (
      !currentUser ||
      currentUser.role !== user.role ||
      (currentUser.updatedAt || currentUser.createdAt) !== user.userVersion
    ) {
      return res.status(401).json({ error: 'Admin session expired. Please sign in again.' });
    }
    req.adminUser = user;
    next();
  } catch (err) {
    next(err);
  }
}

export function requireOwner(req, res, next) {
  if (!req.adminUser || req.adminUser.role !== 'owner') {
    return res.status(403).json({ error: 'Only the website owner can perform this action.' });
  }
  next();
}
