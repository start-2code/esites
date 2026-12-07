import 'dotenv/config';
import cors from 'cors';
import express, { type NextFunction, type Request, type Response } from 'express';
import { clerkClient, clerkMiddleware, getAuth } from '@clerk/express';
import { publishableKeyFromHost } from '@clerk/shared/keys';
import { createServer as createHttpServer } from 'node:http';
import path from 'node:path';
import { Pool } from 'pg';
import { DEFAULT_SITE_CONTENT } from '../src/data/defaultSiteContent.ts';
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

const requireAdmin: express.RequestHandler = (req, res, next) => {
  void (async () => {
    const { userId } = getAuth(req);
    if (!userId) {
      res.status(401).json({ error: 'Sign in is required.' });
      return;
    }

    const allowedEmails = (process.env.SITE_ADMIN_EMAILS ?? '')
      .split(',')
      .map((email) => email.trim().toLowerCase())
      .filter(Boolean);

    if (allowedEmails.length === 0) {
      res.status(503).json({ error: 'Editor access is not configured.' });
      return;
    }

    const user = await clerkClient.users.getUser(userId);
    const primaryEmail = user.emailAddresses.find(
      (email) => email.id === user.primaryEmailAddressId,
    );
    const emailAddress = primaryEmail?.emailAddress.toLowerCase();
    const isVerified = primaryEmail?.verification?.status === 'verified';

    if (!emailAddress || !isVerified || !allowedEmails.includes(emailAddress)) {
      res.status(403).json({ error: 'This account is not authorized to edit this website.' });
      return;
    }

    next();
  })().catch(() => {
    if (!res.headersSent) {
      res.status(502).json({ error: 'Could not verify editor access.' });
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

app.get('/api/admin/status', requireAdmin, (_req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.json({ isAdmin: true });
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
