import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Ensures bilingual PDF resumes in public/cv/ are always served reliably in dev and preview
 * with explicit MIME type, Content-Length, no-store cache headers, and attachment disposition
 * when ?download=1 is present.
 */
const cvStaticDownloadPlugin = () => {
  const cvRoot = path.resolve(__dirname, 'public', 'cv');

  const serveCvMiddleware = (req, res, next) => {
    const rawUrl = req.url || '';
    const [pathname, query = ''] = rawUrl.split('?');
    if (!pathname.startsWith('/cv/') || !pathname.toLowerCase().endsWith('.pdf')) {
      return next();
    }

    const fileName = path.basename(decodeURIComponent(pathname));
    const fullPath = path.resolve(cvRoot, fileName);

    if (!fullPath.startsWith(cvRoot + path.sep) || !fs.existsSync(fullPath)) {
      return next();
    }

    const stat = fs.statSync(fullPath);
    const params = new URLSearchParams(query);
    const isAttachment = params.get('download') === '1';

    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Length', String(stat.size));
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader(
      'Content-Disposition',
      `${isAttachment ? 'attachment' : 'inline'}; filename="${fileName}"`
    );

    if (req.method === 'HEAD') {
      res.end();
      return;
    }

    const stream = fs.createReadStream(fullPath);
    stream.on('error', () => next());
    stream.pipe(res);
  };

  return {
    name: 'cv-static-download',
    configureServer(server) {
      server.middlewares.use(serveCvMiddleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(serveCvMiddleware);
    },
  };
};

export default defineConfig({
  plugins: [react(), cvStaticDownloadPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    host: '0.0.0.0',
    port: 3000,
    open: false,
  },
  preview: {
    host: '0.0.0.0',
    port: 4173,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom', 'react-router-dom'],
          'vendor-i18n': ['i18next', 'react-i18next', 'i18next-browser-languagedetector'],
          'vendor-icons': ['lucide-react'],
        },
      },
    },
  },
});
