import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function buildVersionManifestPlugin(): Plugin {
  const buildId = String(Date.now());
  return {
    name: 'reo-build-version-manifest',
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'version.json',
        source: JSON.stringify(
          {
            buildId,
            builtAt: new Date().toISOString(),
          },
          null,
          2
        ),
      });
    },
  };
}

export default defineConfig({
  base: process.env.GITHUB_PAGES === 'true' ? '/REO-LIBERIA/' : '/',
  plugins: [react(), tailwindcss(), buildVersionManifestPlugin()],
});
