import 'dotenv/config';
import crypto from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import fs from 'node:fs';
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import rateLimit from 'express-rate-limit';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import nodemailer from 'nodemailer';
import { z } from 'zod';
import { readStore, writeStore } from './store.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(__dirname, '../dist');

const PORT = Number(process.env.PORT) || 3001;
const IS_PROD = process.env.NODE_ENV === 'production';
const AUTH_COOKIE = 'viktron_admin_session';

// Never ship a weak hardcoded secret in production.
const JWT_SECRET =
  process.env.JWT_SECRET && process.env.JWT_SECRET.length >= 24
    ? process.env.JWT_SECRET
    : IS_PROD
      ? ''
      : crypto.randomBytes(32).toString('hex');

const ADMIN_EMAIL = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || '';
const ADMIN_PASSWORD_HASH = process.env.ADMIN_PASSWORD_HASH || '';

if (IS_PROD && !JWT_SECRET) {
  console.error('[security] JWT_SECRET must be set (min 24 chars) in production.');
}

const allowedOrigins = (
  process.env.ALLOWED_ORIGINS || 'http://localhost:5173,http://127.0.0.1:5173'
)
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1);

// Security HTTP headers
app.use(
  helmet({
    crossOriginEmbedderPolicy: false,
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
        fontSrc: ["'self'", 'https://fonts.gstatic.com', 'data:'],
        imgSrc: ["'self'", 'data:', 'https:'],
        connectSrc: ["'self'"],
        frameAncestors: ["'none'"],
        objectSrc: ["'none'"],
      },
    },
  }),
);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error('Origin not allowed by CORS policy.'));
    },
    credentials: true,
  }),
);

app.use(cookieParser());
app.use(express.json({ limit: '100kb' }));

// Global API rate limit
app.use(
  '/api',
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 180,
    standardHeaders: true,
    legacyHeaders: false,
  }),
);

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 8,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    ok: false,
    error: 'Too many enquiries submitted recently. Please wait a few minutes and try again.',
  },
});

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    ok: false,
    error: 'Too many login attempts. Please wait 15 minutes before trying again.',
  },
});

function sanitizeText(value) {
  return String(value ?? '')
    .replaceAll('\0', '')
    .replace(/[<>]/g, '')
    .trim();
}

const enquirySchema = z.object({
  fullName: z.string().trim().min(2, 'Enter your full name (at least 2 characters).').max(120),
  email: z.string().trim().email('Enter a valid business email address.').max(160),
  phone: z.string().trim().max(40).optional().default(''),
  companyName: z.string().trim().max(140).optional().default(''),
  serviceRequired: z.string().trim().min(2).max(80),
  projectBudget: z.string().trim().max(60).optional().default('To be discussed'),
  description: z
    .string()
    .trim()
    .min(15, 'Share a short project summary (at least 15 characters).')
    .max(4000),
  website: z.string().optional().default(''), // honeypot
  renderedAt: z.number().optional(),
});

const projectSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(100)
    .regex(/^[a-z0-9-]+$/, 'Slug may only contain lowercase letters, numbers, and hyphens.'),
  title: z.string().trim().min(3).max(160),
  category: z.enum([
    'Web Development',
    'Software Development',
    'Automation',
    'E-commerce',
    'AI Solutions',
  ]),
  industry: z.string().trim().min(2).max(80),
  isDemo: z.boolean().default(true),
  summary: z.string().trim().min(10).max(400),
  description: z.string().trim().min(10).max(2000),
  challenge: z.string().trim().max(1200).optional().default(''),
  solution: z.string().trim().max(1200).optional().default(''),
  technologies: z.array(z.string().trim().min(1).max(40)).max(15).default([]),
  highlights: z.array(z.string().trim().min(1).max(220)).max(10).default([]),
  visualVariant: z.enum([
    'erp',
    'commerce',
    'ai-workflow',
    'analytics-web',
    'security-portal',
    'whatsapp-ops',
  ]),
  liveUrl: z.string().trim().url().optional().or(z.literal('')),
});

const settingsSchema = z.object({
  contact: z.object({
    email: z.string().trim().email().max(160),
    phone: z.string().trim().max(40),
    whatsappNumber: z.string().trim().max(30),
    whatsappDisplay: z.string().trim().max(40).optional(),
    location: z.string().trim().max(240).optional().default(''),
    businessHours: z.string().trim().max(160).optional(),
  }),
  social: z.object({
    linkedin: z.string().trim().max(240).optional().default(''),
    instagram: z.string().trim().max(240).optional().default(''),
    x: z.string().trim().max(240).optional().default(''),
    github: z.string().trim().max(240).optional().default(''),
  }),
  placeholdersActive: z.boolean().optional(),
});

function requireAdmin(req, res, next) {
  const token = req.cookies?.[AUTH_COOKIE];
  if (!token || !JWT_SECRET) {
    return res.status(401).json({ ok: false, error: 'Authentication required.' });
  }
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    if (decoded.role !== 'admin') {
      return res.status(403).json({ ok: false, error: 'Forbidden.' });
    }
    req.admin = decoded;
    return next();
  } catch {
    return res.status(401).json({ ok: false, error: 'Session expired or invalid.' });
  }
}

function getMailer() {
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
    return null;
  }
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'viktron-api', timestamp: new Date().toISOString() });
});

// Public site data (settings + portfolio projects)
app.get('/api/site-data', async (_req, res) => {
  try {
    const store = await readStore();
    res.json({
      settings: store.settings,
      projects: store.projects,
    });
  } catch (err) {
    console.error('[site-data] read error:', err.message);
    res.status(500).json({ ok: false, error: 'Could not load site data.' });
  }
});

// Public contact enquiry submission
app.post('/api/contact', contactLimiter, async (req, res) => {
  const parsed = enquirySchema.safeParse(req.body);
  if (!parsed.success) {
    const fieldErrors = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] || '');
      if (key && !fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return res.status(400).json({
      ok: false,
      error: 'Please review the highlighted fields.',
      fieldErrors,
    });
  }

  const data = parsed.data;

  // Honeypot spam trap: respond quietly with ok=true without storing
  if (data.website && data.website.trim().length > 0) {
    return res.status(200).json({ ok: true, message: 'Thank you for your enquiry.' });
  }

  // Timing check: reject instant bot posts (< 1.5s after page render)
  if (typeof data.renderedAt === 'number' && Date.now() - data.renderedAt < 1500) {
    return res.status(400).json({
      ok: false,
      error: 'Please take a moment to review your message before submitting.',
    });
  }

  const record = {
    id: `ENQ-${crypto.randomBytes(4).toString('hex').toUpperCase()}`,
    fullName: sanitizeText(data.fullName),
    email: sanitizeText(data.email),
    phone: sanitizeText(data.phone),
    companyName: sanitizeText(data.companyName),
    serviceRequired: sanitizeText(data.serviceRequired),
    projectBudget: sanitizeText(data.projectBudget),
    description: sanitizeText(data.description),
    status: 'new',
    createdAt: new Date().toISOString(),
  };

  try {
    const store = await readStore();
    store.enquiries.unshift(record);
    await writeStore(store);

    // Optional SMTP email dispatch
    const mailer = getMailer();
    if (mailer && process.env.MAIL_TO) {
      try {
        await mailer.sendMail({
          from: process.env.MAIL_FROM || process.env.SMTP_USER,
          to: process.env.MAIL_TO,
          replyTo: record.email,
          subject: `New VIKTRON Enquiry [${record.id}] — ${record.serviceRequired}`,
          text: [
            `Reference: ${record.id}`,
            `Name: ${record.fullName}`,
            `Email: ${record.email}`,
            `Phone: ${record.phone || 'Not provided'}`,
            `Company: ${record.companyName || 'Not provided'}`,
            `Service: ${record.serviceRequired}`,
            `Budget: ${record.projectBudget}`,
            '',
            'Description:',
            record.description,
          ].join('\n'),
        });
      } catch (mailErr) {
        console.error('[contact] SMTP dispatch failed (saved to store):', mailErr.message);
      }
    }

    return res.status(201).json({
      ok: true,
      id: record.id,
      message:
        'Thank you for reaching out. Your enquiry has been logged securely and our team will respond shortly.',
    });
  } catch (err) {
    console.error('[contact] storage error:', err.message);
    return res.status(500).json({
      ok: false,
      error: 'Unable to store your enquiry right now. Please try emailing us directly.',
    });
  }
});

// Admin authentication routes
app.post('/api/auth/login', loginLimiter, async (req, res) => {
  if (!ADMIN_EMAIL || (!ADMIN_PASSWORD && !ADMIN_PASSWORD_HASH) || !JWT_SECRET) {
    return res.status(503).json({
      ok: false,
      error:
        'Admin login is not configured. Set ADMIN_EMAIL, ADMIN_PASSWORD (or ADMIN_PASSWORD_HASH), and JWT_SECRET in .env.',
    });
  }

  const email = String(req.body?.email || '').trim().toLowerCase();
  const password = String(req.body?.password || '');

  if (!email || !password) {
    return res.status(400).json({ ok: false, error: 'Email and password are required.' });
  }

  const emailMatch =
    email.length === ADMIN_EMAIL.length &&
    crypto.timingSafeEqual(Buffer.from(email), Buffer.from(ADMIN_EMAIL));

  let passwordMatch = false;
  if (ADMIN_PASSWORD_HASH) {
    passwordMatch = await bcrypt.compare(password, ADMIN_PASSWORD_HASH);
  } else if (ADMIN_PASSWORD) {
    const a = Buffer.from(password);
    const b = Buffer.from(ADMIN_PASSWORD);
    passwordMatch = a.length === b.length && crypto.timingSafeEqual(a, b);
  }

  if (!emailMatch || !passwordMatch) {
    return res.status(401).json({ ok: false, error: 'Invalid credentials.' });
  }

  const token = jwt.sign({ role: 'admin', email: ADMIN_EMAIL }, JWT_SECRET, {
    expiresIn: '8h',
  });

  res.cookie(AUTH_COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: IS_PROD,
    maxAge: 8 * 60 * 60 * 1000,
  });

  return res.json({ ok: true, email: ADMIN_EMAIL });
});

app.post('/api/auth/logout', (_req, res) => {
  res.clearCookie(AUTH_COOKIE, {
    httpOnly: true,
    sameSite: 'lax',
    secure: IS_PROD,
  });
  res.json({ ok: true });
});

app.get('/api/auth/me', (req, res) => {
  const token = req.cookies?.[AUTH_COOKIE];
  if (!token || !JWT_SECRET) {
    return res.json({ authenticated: false });
  }
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    return res.json({
      authenticated: decoded.role === 'admin',
      email: decoded.email,
    });
  } catch {
    return res.json({ authenticated: false });
  }
});

// Admin Enquiry routes
app.get('/api/admin/enquiries', requireAdmin, async (_req, res) => {
  const store = await readStore();
  res.json({ enquiries: store.enquiries });
});

app.patch('/api/admin/enquiries/:id', requireAdmin, async (req, res) => {
  const status = String(req.body?.status || '');
  if (!['new', 'reviewed', 'replied', 'archived'].includes(status)) {
    return res.status(400).json({ ok: false, error: 'Invalid status value.' });
  }
  const store = await readStore();
  const item = store.enquiries.find((e) => e.id === req.params.id);
  if (!item) return res.status(404).json({ ok: false, error: 'Enquiry not found.' });
  item.status = status;
  await writeStore(store);
  res.json({ ok: true, enquiry: item });
});

app.delete('/api/admin/enquiries/:id', requireAdmin, async (req, res) => {
  const store = await readStore();
  store.enquiries = store.enquiries.filter((e) => e.id !== req.params.id);
  await writeStore(store);
  res.json({ ok: true });
});

// Admin Portfolio CRUD routes
app.post('/api/admin/projects', requireAdmin, async (req, res) => {
  const parsed = projectSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      ok: false,
      error: parsed.error.issues[0]?.message || 'Invalid project data.',
    });
  }
  const store = await readStore();
  const project = {
    id: `proj-${crypto.randomBytes(4).toString('hex')}`,
    ...parsed.data,
    liveUrl: parsed.data.liveUrl || undefined,
  };
  store.projects.unshift(project);
  await writeStore(store);
  res.status(201).json({ ok: true, project });
});

app.put('/api/admin/projects/:id', requireAdmin, async (req, res) => {
  const parsed = projectSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      ok: false,
      error: parsed.error.issues[0]?.message || 'Invalid project data.',
    });
  }
  const store = await readStore();
  const idx = store.projects.findIndex((p) => p.id === req.params.id);
  if (idx === -1) return res.status(404).json({ ok: false, error: 'Project not found.' });
  store.projects[idx] = {
    ...store.projects[idx],
    ...parsed.data,
    id: req.params.id,
    liveUrl: parsed.data.liveUrl || undefined,
  };
  await writeStore(store);
  res.json({ ok: true, project: store.projects[idx] });
});

app.delete('/api/admin/projects/:id', requireAdmin, async (req, res) => {
  const store = await readStore();
  store.projects = store.projects.filter((p) => p.id !== req.params.id);
  await writeStore(store);
  res.json({ ok: true });
});

// Admin Settings update
app.put('/api/admin/settings', requireAdmin, async (req, res) => {
  const parsed = settingsSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      ok: false,
      error: parsed.error.issues[0]?.message || 'Invalid settings payload.',
    });
  }
  const store = await readStore();
  store.settings = {
    ...store.settings,
    contact: { ...store.settings.contact, ...parsed.data.contact },
    social: { ...store.settings.social, ...parsed.data.social },
    placeholdersActive:
      parsed.data.placeholdersActive ?? store.settings.placeholdersActive,
  };
  await writeStore(store);
  res.json({ ok: true, settings: store.settings });
});

// Production static asset serving (SPA fallback)
if (fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    res.sendFile(path.join(DIST_DIR, 'index.html'));
  });
}

app.use((err, _req, res, _next) => {
  console.error('[server] unhandled error:', err.message);
  res.status(500).json({ ok: false, error: 'Internal server error.' });
});

app.listen(PORT, () => {
  console.log(`[viktron-api] listening on http://localhost:${PORT} (${process.env.NODE_ENV || 'development'})`);
});

