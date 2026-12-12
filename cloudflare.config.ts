export default {
  worker: {
    name: 'reo-liberia-website',
    compatibilityDate: '2026-12-12',
    assets: {
      notFoundHandling: 'single-page-application',
    },
    observability: {
      enabled: true,
      traces: {
        enabled: true,
      },
    },
  },
};
