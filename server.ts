import dotenv from 'dotenv';
import express, {type Request, type Response} from 'express';
import fs from 'fs';
import path from 'path';
import {createServer as createViteServer} from 'vite';

dotenv.config();

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

// Rate limiter for public POST routes (max 8 requests per 10 mins per IP)
const rateLimitMap = new Map<string, {count: number; resetAt: number}>();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 8;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, {count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS});
    return true;
  }
  if (entry.count >= RATE_LIMIT_MAX) {
    return false;
  }
  entry.count += 1;
  return true;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function stripHeaderControlChars(value: string): string {
  return value.replace(/[\r\n\t]+/g, ' ').trim();
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && email.length <= 150;
}

function getValidatedFormspreeUrl(raw: string | undefined): string | null {
  if (!raw) return null;
  try {
    const parsed = new URL(raw.trim());
    if (
      parsed.protocol === 'https:' &&
      (parsed.hostname === 'formspree.io' || parsed.hostname.endsWith('.formspree.io'))
    ) {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

function isValidResendKey(key: string): boolean {
  return /^re_[A-Za-z0-9_]{16,}$/.test(key);
}

function getSafeFromEmail(rawFrom: string | undefined): string {
  const fallbackFrom = 'Portfolio Contact <onboarding@resend.dev>';
  if (!rawFrom || !rawFrom.trim()) return fallbackFrom;
  const trimmed = rawFrom.trim();
  const emailMatch = trimmed.match(/<([^>]+)>/) || [null, trimmed];
  const addr = (emailMatch[1] || '').trim().toLowerCase();
  if (!isValidEmail(addr)) return fallbackFrom;
  const freeDomains = ['gmail.com', 'yahoo.com', 'outlook.com', 'hotmail.com', 'live.com', 'icloud.com'];
  const domain = addr.split('@')[1] || '';
  if (freeDomains.includes(domain)) return fallbackFrom;
  return trimmed;
}

function getEmailDeliveryConfig() {
  const resendApiKey = process.env.RESEND_API_KEY?.trim() || '';
  const contactToEmail = process.env.CONTACT_TO_EMAIL?.trim() || '';
  const contactFromEmail = getSafeFromEmail(process.env.CONTACT_FROM_EMAIL);
  const formspreeUrl = getValidatedFormspreeUrl(process.env.FORMSPREE_ENDPOINT);

  if (isValidResendKey(resendApiKey) && contactToEmail && isValidEmail(contactToEmail)) {
    return {
      configured: true,
      provider: 'resend' as const,
      resendApiKey,
      contactToEmail,
      contactFromEmail,
    };
  }

  if (formspreeUrl) {
    return {
      configured: true,
      provider: 'formspree' as const,
      formspreeUrl,
    };
  }

  return {
    configured: false,
    provider: null,
  };
}

function readJsonArrayFile<T>(filename: string): T[] {
  const dataDir = path.resolve(process.cwd(), 'data');
  const filePath = path.resolve(dataDir, filename);
  if (!filePath.startsWith(dataDir + path.sep)) {
    throw new Error('Invalid storage path');
  }
  if (!fs.existsSync(filePath)) return [];
  try {
    const raw = fs.readFileSync(filePath, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

function appendJsonArrayFile<T>(filename: string, item: T): boolean {
  try {
    const dataDir = path.resolve(process.cwd(), 'data');
    const filePath = path.resolve(dataDir, filename);
    if (!filePath.startsWith(dataDir + path.sep)) {
      return false;
    }
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, {recursive: true});
    }
    const existing = readJsonArrayFile<T>(filename);
    existing.push(item);
    fs.writeFileSync(filePath, JSON.stringify(existing, null, 2), 'utf-8');
    return true;
  } catch (err) {
    console.warn('Could not persist JSON file:', filename, err);
    return false;
  }
}

interface StoredTestimonial {
  id: string;
  clientName: string;
  clientRole: string;
  clientCompany: string;
  country: string;
  flag: string;
  avatar?: string;
  rating: number;
  quote: string;
  projectType: string;
  createdAt: string;
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({limit: '512kb'}));

  app.get('/api/contact/status', (_req: Request, res: Response) => {
    const config = getEmailDeliveryConfig();
    res.json({
      emailServiceConfigured: config.configured,
      provider: config.provider,
    });
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (!checkRateLimit(clientIp)) {
      res.status(429).json({
        ok: false,
        delivered: false,
        error: 'Too many submissions. Please wait a few minutes before trying again.',
      });
      return;
    }

    const body = req.body as Record<string, unknown> | undefined;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ok: false, delivered: false, error: 'Invalid request payload.'});
      return;
    }

    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      res.status(400).json({ok: false, delivered: false, error: 'Invalid submission.'});
      return;
    }

    const name = typeof body.name === 'string' ? stripHeaderControlChars(body.name) : '';
    const email = typeof body.email === 'string' ? stripHeaderControlChars(body.email) : '';
    const phone =
      typeof body.phone === 'string' ? stripHeaderControlChars(body.phone).slice(0, 40) : '';
    const topic =
      typeof body.topic === 'string' && body.topic.trim().length > 0
        ? stripHeaderControlChars(body.topic).slice(0, 120)
        : 'Website Design';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (name.length < 1 || name.length > 100) {
      res.status(400).json({
        ok: false,
        delivered: false,
        error: 'Please enter your full name.',
      });
      return;
    }

    if (!isValidEmail(email)) {
      res.status(400).json({
        ok: false,
        delivered: false,
        error: 'Please enter a valid email address.',
      });
      return;
    }

    if (message.length < 1 || message.length > 3000) {
      res.status(400).json({
        ok: false,
        delivered: false,
        error: 'Please enter your project details or message.',
      });
      return;
    }

    const config = getEmailDeliveryConfig();
    const submissionId = `inq_${Date.now()}`;
    const createdAt = new Date().toISOString();

    if (config.configured && config.provider === 'resend') {
      try {
        const resendResponse = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${config.resendApiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: config.contactFromEmail,
            to: [config.contactToEmail],
            reply_to: email,
            subject: `[Portfolio Inquiry] ${topic} — ${name}`,
            text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone || 'N/A'}\nProject Type: ${topic}\n\nMessage:\n${message}`,
            html: `
              <div style="font-family: sans-serif; line-height: 1.6; color: #111827;">
                <h2>New Portfolio Inquiry</h2>
                <p><strong>Name:</strong> ${escapeHtml(name)}</p>
                <p><strong>Email:</strong> ${escapeHtml(email)}</p>
                <p><strong>Phone:</strong> ${escapeHtml(phone || 'Not provided')}</p>
                <p><strong>Project Type:</strong> ${escapeHtml(topic)}</p>
                <hr />
                <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
              </div>
            `,
          }),
        });

        if (resendResponse.ok) {
          appendJsonArrayFile('contact-submissions.json', {
            id: submissionId,
            name,
            email,
            phone,
            topic,
            message,
            createdAt,
            deliveryStatus: 'delivered_resend',
          });

          res.json({
            ok: true,
            saved: true,
            delivered: true,
            provider: 'resend',
            message:
              'Thank you for reaching out. Your message has been delivered and I will reply via email or WhatsApp within 24 hours.',
          });
          return;
        }
        console.warn('Resend rejected request with status:', resendResponse.status);
      } catch (err) {
        console.warn('Resend error, falling back to local storage:', err);
      }
    }

    if (config.configured && config.provider === 'formspree') {
      try {
        const formspreeResponse = await fetch(config.formspreeUrl, {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            name,
            email,
            phone,
            topic,
            message,
            _subject: `[Portfolio Inquiry] ${topic} — ${name}`,
          }),
        });

        if (formspreeResponse.ok) {
          appendJsonArrayFile('contact-submissions.json', {
            id: submissionId,
            name,
            email,
            phone,
            topic,
            message,
            createdAt,
            deliveryStatus: 'delivered_formspree',
          });

          res.json({
            ok: true,
            saved: true,
            delivered: true,
            provider: 'formspree',
            message:
              'Thank you for reaching out. Your message has been delivered and I will reply via email or WhatsApp within 24 hours.',
          });
          return;
        }
        console.warn('Formspree rejected request with status:', formspreeResponse.status);
      } catch (err) {
        console.warn('Formspree error, falling back to local storage:', err);
      }
    }

    appendJsonArrayFile('contact-submissions.json', {
      id: submissionId,
      name,
      email,
      phone,
      topic,
      message,
      createdAt,
      deliveryStatus: 'saved_in_database',
    });

    res.json({
      ok: true,
      saved: true,
      delivered: false,
      message:
        'Your inquiry has been saved on the server. Click Open WhatsApp Chat or Email Address below to send directly for the fastest reply.',
    });
  });

  app.get('/api/testimonials', (_req: Request, res: Response) => {
    const items = readJsonArrayFile<StoredTestimonial>('testimonials.json');
    res.json({testimonials: items});
  });

  app.post('/api/testimonials', (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (!checkRateLimit(clientIp)) {
      res.status(429).json({ok: false, error: 'Rate limit exceeded. Please try again later.'});
      return;
    }

    const body = req.body as Record<string, unknown> | undefined;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ok: false, error: 'Invalid payload.'});
      return;
    }

    const clientName =
      typeof body.clientName === 'string' ? stripHeaderControlChars(body.clientName) : '';
    const clientRole =
      typeof body.clientRole === 'string' && body.clientRole.trim().length > 0
        ? stripHeaderControlChars(body.clientRole)
        : 'Founder & CEO';
    const rawCompany =
      typeof body.clientCompany === 'string' ? stripHeaderControlChars(body.clientCompany) : '';
    const clientCompany = rawCompany || 'Independent Reviewer';
    const country =
      typeof body.country === 'string' && body.country.trim().length > 0
        ? stripHeaderControlChars(body.country)
        : 'Pakistan';
    const city = typeof body.city === 'string' ? stripHeaderControlChars(body.city) : '';
    const projectType =
      typeof body.projectType === 'string' && body.projectType.trim().length > 0
        ? stripHeaderControlChars(body.projectType)
        : 'Full-Stack Web App';
    const quote = typeof body.quote === 'string' ? body.quote.trim() : '';
    const rating = Math.min(5, Math.max(1, Number(body.rating) || 5));

    let avatar: string | undefined;
    if (
      typeof body.avatar === 'string' &&
      /^data:image\/(jpeg|jpg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(body.avatar) &&
      body.avatar.length <= 220000
    ) {
      avatar = body.avatar;
    }

    if (clientName.length < 2 || clientName.length > 80) {
      res.status(400).json({ok: false, error: 'Please enter your full name (2-80 chars).'});
      return;
    }
    if (clientCompany.length > 120) {
      res.status(400).json({ok: false, error: 'Company name must be under 120 characters.'});
      return;
    }
    if (quote.length < 3 || quote.length > 800) {
      res.status(400).json({ok: false, error: 'Please write your review comment.'});
      return;
    }

    const flagMap: Record<string, string> = {
      Pakistan: 'PK',
      Malaysia: 'MY',
      UAE: 'AE',
      'United Kingdom': 'UK',
      'United States': 'US',
      Germany: 'DE',
    };
    const flag = flagMap[country] || 'GL';
    const record: StoredTestimonial = {
      id: `test-${Date.now()}`,
      clientName,
      clientRole: clientRole.slice(0, 80),
      clientCompany:
        city && rawCompany && !rawCompany.toLowerCase().includes(city.toLowerCase())
          ? `${clientCompany} (${city})`
          : clientCompany.slice(0, 120),
      country: country.slice(0, 40),
      flag,
      ...(avatar ? {avatar} : {}),
      rating,
      quote,
      projectType: projectType.slice(0, 80),
      createdAt: new Date().toISOString(),
    };

    appendJsonArrayFile('testimonials.json', record);
    res.status(201).json({ok: true, testimonial: record});
  });

  if (!isProduction) {
    // Serve a safe, dependency-free dev Service Worker so any existing browser SW
    // registration immediately clears stale Workbox caches and never intercepts
    // preview iframe navigation with cached/broken responses.
    app.get('/dev-sw.js', (_req: Request, res: Response) => {
      res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
      res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
      res.setHeader('Service-Worker-Allowed', '/');
      res.send(`
self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', () => {
  // Passthrough to network during Vite dev preview.
});
`.trimStart());
    });

    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
        ws: false,
        watch: null,
      },
      plugins: [
        {
          name: 'disable-vite-client-ws-when-hmr-off',
          transform(code, id) {
            if (id.includes('vite/dist/client/client.mjs')) {
              return code.replace(
                /const transport = normalizeModuleRunnerTransport\(\(\(\) => \{[\s\S]*?\}\)\(\)\);(?=\s*let willUnload)/,
                'const transport = normalizeModuleRunnerTransport({ connect() {}, disconnect() {}, send() {} });',
              );
            }
          },
        },
      ],
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(
      express.static(distDir, {
        setHeaders(res, filePath) {
          const baseName = path.basename(filePath);
          if (baseName === 'index.html' || baseName === 'sw.js' || baseName === 'registerSW.js') {
            res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
          } else if (filePath.includes(`${path.sep}assets${path.sep}`) && !filePath.includes(`${path.sep}aistudio${path.sep}`)) {
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          }
        },
      }),
    );
    app.get('*', (_req: Request, res: Response) => {
      res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Server failed to start:', err);
  process.exit(1);
});
