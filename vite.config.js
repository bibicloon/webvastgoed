import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import speedCheckHandler from './api/speed-check.js';

function localApiPlugin() {
  return {
    name: 'webvastgoed-local-api',
    configureServer(server) {
      server.middlewares.use('/api/speed-check', (req, res) => {
        speedCheckHandler(req, res).catch((err) => {
          console.error('[api/speed-check]', err);
          if (!res.headersSent) {
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
            res.end(JSON.stringify({ error: 'Er ging iets mis bij het testen van de website.' }));
          }
        });
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), localApiPlugin()],
});
