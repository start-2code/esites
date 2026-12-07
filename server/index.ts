import 'dotenv/config';
import cors from 'cors';
import express, { type NextFunction, type Request, type Response } from 'express';
import { clerkClient, clerkMiddleware, getAuth } from '@clerk/express';
import { publishableKeyFromHost } from '@clerk/shared/keys';
import { createServer as createHttpServer } from 'node:http';
import path from 'node:path';
import { Pool } from 'pg';
import { DEFAULT_SITE_CONTENT } from '../src/data/defaultSiteContent.ts';
import { sendSiteEmail } from './email.ts';
import {
  CLERK_PROXY_PATH,
  clerkProxyMiddleware,
  getClerkProxyHost,
} from './middlewares/clerkProxyMiddleware.ts';

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  throw new Error('DATABASE_URL is required to run the shared site editor.');
}

if (!process.env.CLERK_SECRET_KEY) {
  throw new Error('Clerk authentication is not configured.');
}

const pool = new Pool({ connectionString: databaseUrl });
const app = express();
const port = Number(process.env.PORT ?? 5000);
const distDirectory = path.resolve(process.cwd(), 'dist');

app.set('trust proxy', 1);

// Clerk's proxy must run before parsers so OAuth and Frontend API requests stream untouched.
app.use(CLERK_PROXY_PATH, clerkProxyMiddleware());
app.use(cors({ credentials: true, origin: true }));
app.use(express.json({ limit: '18mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(
  clerkMiddleware((req) => ({
    publishableKey: publishableKeyFromHost(
      getClerkProxyHost(req) ?? '',
      process.env.CLERK_PUBLISHABLE_KEY,
    ),
  })),
);

interface VerifiedIdentity {
  userId: string;
  email: string | null;
  isOwner: boolean;
}

function ownerEmails() {
  return (process.env.SITE_ADMIN_EMAILS ?? '')
    .split(',')
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
}

const contactSubmissionWindows = new Map<string, { startedAt: number; count: number }>();
const CONTACT_RATE_LIMIT = 5;
const CONTACT_RATE_WINDOW_MS = 15 * 60 * 1000;

function canSubmitContact(ip: string) {
  const now = Date.now();
  const existing = contactSubmissionWindows.get(ip);
  if (!existing || now - existing.startedAt >= CONTACT_RATE_WINDOW_MS) {
    contactSubmissionWindows.set(ip, { startedAt: now, count: 1 });
    return true;
  }
  if (existing.count >= CONTACT_RATE_LIMIT) return false;
  existing.count += 1;

  if (contactSubmissionWindows.size > 1000) {
    for (const [key, window] of contactSubmissionWindows) {
      if (now - window.startedAt >= CONTACT_RATE_WINDOW_MS) {
        contactSubmissionWindows.delete(key);
      }
    }
  }
  return true;
}

async function getIdentity(req: Request): Promise<VerifiedIdentity | null> {
  const { userId } = getAuth(req);
  if (!userId) return null;

  const user = await clerkClient.users.getUser(userId);
  const primaryEmail = user.emailAddresses.find(
    (email) => email.id === user.primaryEmailAddressId,
  );
  const email =
    primaryEmail?.verification?.status === 'verified'
      ? primaryEmail.emailAddress.toLowerCase()
      : null;

  return {
    userId,
    email,
    isOwner: email !== null && ownerEmails().includes(email),
  };
}

async function hasAdminAccess(identity: VerifiedIdentity) {
  if (identity.isOwner) return true;
  const result = await pool.query(
    `SELECT 1
     FROM site_admin_requests
     WHERE clerk_user_id = $1 AND status = 'approved'`,
    [identity.userId],
  );
  return result.rows.length > 0;
}

const requireAdmin: express.RequestHandler = (req, res, next) => {
  void (async () => {
    const identity = await getIdentity(req);
    if (!identity) {
      res.status(401).json({ error: 'Sign in is required.' });
      return;
    }
    if (!identity.email || !(await hasAdminAccess(identity))) {
      res.status(403).json({ error: 'You are not authorised to edit this site.' });
      return;
    }
    res.locals.identity = identity;
    next();
  })().catch(() => {
    if (!res.headersSent) {
      res.status(502).json({ error: 'Could not verify editor access.' });
    }
  });
};

const requireOwner: express.RequestHandler = (req, res, next) => {
  void getIdentity(req)
    .then((identity) => {
      if (!identity) {
        res.status(401).json({ error: 'Sign in is required.' });
        return;
      }
      if (!identity.email || !identity.isOwner) {
        res.status(403).json({ error: 'Only the original admin can review access requests.' });
        return;
      }
      res.locals.identity = identity;
      next();
    })
    .catch(() => {
      if (!res.headersSent) {
        res.status(502).json({ error: 'Could not verify administrator access.' });
      }
    });
};

app.get('/api/site-content', async (_req, res) => {
  try {
    const result = await pool.query<{ content: unknown }>(
      'SELECT content FROM site_content WHERE id = 1',
    );
    res.setHeader('Cache-Control', 'no-store');
    res.json({
      content: result.rows[0]?.content ?? DEFAULT_SITE_CONTENT,
      hasSavedContent: result.rows.length > 0,
    });
  } catch {
    res.status(503).json({ error: 'Shared site content is temporarily unavailable.' });
  }
});

app.post('/api/contact', async (req, res) => {
  const honeypot = typeof req.body?.honeypot === 'string' ? req.body.honeypot.trim() : '';
  if (honeypot) {
    res.status(202).json({ sent: true });
    return;
  }

  if (!canSubmitContact(req.ip || req.socket.remoteAddress || 'unknown')) {
    res.status(429).json({ error: 'Too many messages. Please try again later.' });
    return;
  }

  const name = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
  const email = typeof req.body?.email === 'string' ? req.body.email.trim() : '';
  const phone = typeof req.body?.phone === 'string' ? req.body.phone.trim() : '';
  const projectType =
    typeof req.body?.projectType === 'string' ? req.body.projectType.trim() : '';
  const websiteUrl = typeof req.body?.websiteUrl === 'string' ? req.body.websiteUrl.trim() : '';
  const message = typeof req.body?.message === 'string' ? req.body.message.trim() : '';

  if (
    !name ||
    name.length > 120 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    email.length > 254 ||
    phone.length > 30 ||
    !projectType ||
    projectType.length > 100 ||
    websiteUrl.length > 500 ||
    !message ||
    message.length > 5000
  ) {
    res.status(400).json({ error: 'Please check the enquiry details and try again.' });
    return;
  }

  if (websiteUrl) {
    try {
      const parsedUrl = new URL(websiteUrl);
      if (!['http:', 'https:'].includes(parsedUrl.protocol)) throw new Error('Invalid scheme.');
    } catch {
      res.status(400).json({ error: 'Enter a valid website URL or leave it blank.' });
      return;
    }
  }

  const text = [
    'New website enquiry',
    '',
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone || 'Not provided'}`,
    `Project type: ${projectType}`,
    `Current website: ${websiteUrl || 'Not provided'}`,
    '',
    'Message:',
    message,
  ].join('\n');

  try {
    await sendSiteEmail({
      subject: `Website enquiry: ${projectType} — ${name}`,
      text,
      replyTo: email,
    });
  } catch (error) {
    const code =
      typeof error === 'object' && error !== null && 'code' in error
        ? String(error.code)
        : 'unknown';
    console.error('Contact email delivery failed:', code);
    res.status(503).json({ error: 'Your message could not be sent. Please try again shortly.' });
    return;
  }

  let confirmationSent = true;
  try {
    await sendSiteEmail({
      to: email,
      subject: 'Thanks for your enquiry',
      text: [
        `Hi ${name},`,
        '',
        `Thank you for getting in touch with eSites about ${projectType}. We’ve received your enquiry and will be in touch shortly.`,
        '',
        'Best,',
        'eSites',
      ].join('\n'),
    });
  } catch (error) {
    confirmationSent = false;
    const code =
      typeof error === 'object' && error !== null && 'code' in error
        ? String(error.code)
        : 'unknown';
    console.error('Visitor confirmation email delivery failed:', code);
  }

  res.status(201).json({ sent: true, confirmationSent });
});

app.get('/api/admin/status', (req, res) => {
  void (async () => {
    const identity = await getIdentity(req);
    if (!identity) {
      res.status(401).json({ error: 'Sign in is required.' });
      return;
    }

    let role: 'owner' | 'admin' | 'pending' | 'rejected' | 'none' = 'none';
    if (identity.email) {
      if (identity.isOwner) {
        role = 'owner';
      } else {
        const result = await pool.query<{ status: 'approved' | 'pending' | 'rejected' }>(
          'SELECT status FROM site_admin_requests WHERE clerk_user_id = $1',
          [identity.userId],
        );
        const status = result.rows[0]?.status;
        role =
          status === 'approved'
            ? 'admin'
            : status === 'pending' || status === 'rejected'
              ? status
              : 'none';
      }
    }

    res.setHeader('Cache-Control', 'no-store');
    res.json({ role, verifiedEmailRequired: !identity.email });
  })().catch(() => {
    if (!res.headersSent) {
      res.status(503).json({ error: 'Could not check editor access.' });
    }
  });
});

app.post('/api/admin-requests', (req, res) => {
  void (async () => {
    const identity = await getIdentity(req);
    if (!identity) {
      res.status(401).json({ error: 'Sign in is required.' });
      return;
    }
    if (!identity.email) {
      res.status(403).json({ error: 'A verified email address is required to request access.' });
      return;
    }
    if (await hasAdminAccess(identity)) {
      res.status(409).json({ role: identity.isOwner ? 'owner' : 'admin' });
      return;
    }

    const inserted = await pool.query(
      `INSERT INTO site_admin_requests
         (clerk_user_id, email, status, requested_at, reviewed_at, reviewed_by)
       VALUES ($1, $2, 'pending', now(), NULL, NULL)
       ON CONFLICT (clerk_user_id)
       DO UPDATE SET
         email = EXCLUDED.email,
         status = 'pending',
         requested_at = now(),
         reviewed_at = NULL,
         reviewed_by = NULL
       WHERE site_admin_requests.status = 'rejected'
       RETURNING status`,
      [identity.userId, identity.email],
    );

    if (inserted.rows.length > 0) {
      let notificationSent = true;
      try {
        await sendSiteEmail({
          subject: 'New site editor access request',
          text: [
            'A new editor access request is waiting for review.',
            '',
            `Requester: ${identity.email}`,
            '',
            'Sign in as the original administrator and open the Admin requests tab in the Content & Image Studio.',
          ].join('\n'),
          replyTo: identity.email,
        });
      } catch (error) {
        notificationSent = false;
        const code =
          typeof error === 'object' && error !== null && 'code' in error
            ? String(error.code)
            : 'unknown';
        console.error('Admin access notification delivery failed:', code);
      }
      res.status(201).json({ role: 'pending', notificationSent });
      return;
    }

    const existing = await pool.query<{ status: 'approved' | 'pending' | 'rejected' }>(
      'SELECT status FROM site_admin_requests WHERE clerk_user_id = $1',
      [identity.userId],
    );
    const status = existing.rows[0]?.status;
    if (status === 'pending') {
      res.json({ role: 'pending' });
      return;
    }
    res.status(409).json({ role: status === 'approved' ? 'admin' : 'none' });
  })().catch(() => {
    if (!res.headersSent) {
      res.status(503).json({ error: 'Could not submit the access request.' });
    }
  });
});

app.get('/api/admin/requests', requireOwner, async (_req, res) => {
  try {
    const result = await pool.query<{
      clerk_user_id: string;
      email: string;
      requested_at: Date;
    }>(
      `SELECT clerk_user_id, email, requested_at
       FROM site_admin_requests
       WHERE status = 'pending'
       ORDER BY requested_at ASC`,
    );
    res.setHeader('Cache-Control', 'no-store');
    res.json({
      requests: result.rows.map((row) => ({
        userId: row.clerk_user_id,
        email: row.email,
        requestedAt: row.requested_at,
      })),
    });
  } catch {
    res.status(503).json({ error: 'Could not load access requests.' });
  }
});

app.post('/api/admin/requests/:userId/review', requireOwner, async (req, res) => {
  const decision = req.body?.decision;
  if (decision !== 'approve' && decision !== 'reject') {
    res.status(400).json({ error: 'Choose approve or reject.' });
    return;
  }

  const identity = res.locals.identity as VerifiedIdentity;
  try {
    const result = await pool.query<{ status: string }>(
      `UPDATE site_admin_requests
       SET status = $1, reviewed_at = now(), reviewed_by = $2
       WHERE clerk_user_id = $3 AND status = 'pending'
       RETURNING status`,
      [decision === 'approve' ? 'approved' : 'rejected', identity.userId, req.params.userId],
    );
    if (result.rows.length === 0) {
      res.status(404).json({ error: 'This pending request was not found.' });
      return;
    }
    res.json({ status: result.rows[0].status });
  } catch {
    res.status(503).json({ error: 'Could not update the access request.' });
  }
});

app.put('/api/site-content', requireAdmin, async (req, res) => {
  const content = req.body?.content;
  if (
    !content ||
    typeof content !== 'object' ||
    Array.isArray(content) ||
    !content.brand ||
    !Array.isArray(content.heroSlides)
  ) {
    res.status(400).json({ error: 'The site content payload is invalid.' });
    return;
  }

  const serializedContent = JSON.stringify(content);
  if (Buffer.byteLength(serializedContent, 'utf8') > 16 * 1024 * 1024) {
    res.status(413).json({ error: 'The site content is too large to save.' });
    return;
  }

  try {
    await pool.query(
      `INSERT INTO site_content (id, content, updated_at)
       VALUES (1, $1::jsonb, now())
       ON CONFLICT (id)
       DO UPDATE SET content = EXCLUDED.content, updated_at = now()`,
      [serializedContent],
    );
    res.json({ saved: true });
  } catch {
    res.status(503).json({ error: 'Could not save shared site content.' });
  }
});

app.use('/api', (_req, res) => {
  res.status(404).json({ error: 'API route not found.' });
});

const httpServer = createHttpServer(app);
let closeViteServer: (() => Promise<void>) | undefined;

if (process.env.NODE_ENV === 'production') {
  app.use(express.static(distDirectory));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(distDirectory, 'index.html'));
  });
} else {
  const { createServer: createViteServer } = await import('vite');
  const vite = await createViteServer({
    server: {
      middlewareMode: true,
      hmr: { server: httpServer },
    },
    appType: 'spa',
  });
  closeViteServer = () => vite.close();
  app.use(vite.middlewares);
}

httpServer.listen(port, '0.0.0.0', () => {
  console.log(`Web app listening on port ${port}`);
});

process.on('SIGTERM', () => {
  void (async () => {
    await closeViteServer?.();
    await pool.end();
    httpServer.close(() => process.exit(0));
  })();
});
