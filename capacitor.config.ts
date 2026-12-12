import type { CapacitorConfig } from '@capacitor/cli';

// In local dev, run with CAP_LIVE_URL=http://<YOUR_PC_IP>:5173 npx cap sync android
// for instant live reload from VS Code / Antigravity IDE directly onto your Android phone.
// In production, the Android app always loads your live Vercel deployment automatically.
const liveUrl = process.env.CAP_LIVE_URL || 'https://reo-liberia.vercel.app';
const isLocalHttp = liveUrl.startsWith('http://');

const config: CapacitorConfig = {
  appId: 'org.reoliberia.app',
  appName: 'REO-LIBERIA',
  webDir: 'dist',
  server: {
    url: liveUrl,
    cleartext: isLocalHttp,
    androidScheme: 'https',
  },
  android: {
    allowMixedContent: isLocalHttp,
    captureInput: true,
    webContentsDebuggingEnabled: isLocalHttp,
  },
};

export default config;
