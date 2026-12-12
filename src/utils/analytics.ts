const ANALYTICS_KEY = 'reo_site_analytics_v1';

export interface SiteAnalytics {
  totalViews: number;
  pageViews: Record<string, number>;
  pdfDownloads: Record<string, number>;
  lastUpdated: string;
}

const DEFAULT_ANALYTICS: SiteAnalytics = {
  totalViews: 0,
  pageViews: {},
  pdfDownloads: {},
  lastUpdated: new Date().toISOString(),
};

export function readAnalytics(): SiteAnalytics {
  try {
    const raw = localStorage.getItem(ANALYTICS_KEY);
    if (!raw) return { ...DEFAULT_ANALYTICS };
    const parsed = JSON.parse(raw) as Partial<SiteAnalytics>;
    return {
      totalViews: parsed.totalViews ?? 0,
      pageViews: parsed.pageViews ?? {},
      pdfDownloads: parsed.pdfDownloads ?? {},
      lastUpdated: parsed.lastUpdated ?? new Date().toISOString(),
    };
  } catch {
    return { ...DEFAULT_ANALYTICS };
  }
}

export function trackPageView(pathname: string): void {
  if (typeof navigator !== 'undefined' && navigator.doNotTrack === '1') return;
  const cleanPath = pathname || '/';
  const data = readAnalytics();
  data.totalViews += 1;
  data.pageViews[cleanPath] = (data.pageViews[cleanPath] ?? 0) + 1;
  data.lastUpdated = new Date().toISOString();
  try {
    localStorage.setItem(ANALYTICS_KEY, JSON.stringify(data));
  } catch {
    // Storage unavailable
  }
}

export function trackPdfDownload(resourceTitle: string): void {
  if (typeof navigator !== 'undefined' && navigator.doNotTrack === '1') return;
  const data = readAnalytics();
  data.pdfDownloads[resourceTitle] = (data.pdfDownloads[resourceTitle] ?? 0) + 1;
  data.lastUpdated = new Date().toISOString();
  try {
    localStorage.setItem(ANALYTICS_KEY, JSON.stringify(data));
  } catch {
    // Storage unavailable
  }
}

export function downloadCsv(filename: string, headers: string[], rows: string[][]): void {
  const escapeCell = (value: string) => {
    const str = String(value ?? '');
    if (/[",\n\r]/.test(str)) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  const csvContent = [
    headers.map(escapeCell).join(','),
    ...rows.map((row) => row.map(escapeCell).join(',')),
  ].join('\r\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
