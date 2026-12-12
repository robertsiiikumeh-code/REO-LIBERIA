const BUILD_ID_KEY = 'reo_live_build_id_v1';
const CHECK_INTERVAL_MS = 60_000;

async function clearServiceWorkerCaches(): Promise<void> {
  if (typeof caches !== 'undefined') {
    const keys = await caches.keys();
    await Promise.all(keys.map((k) => caches.delete(k)));
  }
  if ('serviceWorker' in navigator && navigator.serviceWorker.controller) {
    navigator.serviceWorker.controller.postMessage({ type: 'CLEAR_CACHE' });
  }
}

async function checkForLiveUpdate(): Promise<void> {
  if (!import.meta.env.PROD) return;
  try {
    const res = await fetch(`${import.meta.env.BASE_URL}version.json?t=${Date.now()}`, {
      cache: 'no-store',
    });
    if (!res.ok) return;
    const data = (await res.json()) as { buildId?: string };
    if (!data.buildId) return;

    const current = sessionStorage.getItem(BUILD_ID_KEY);
    if (!current) {
      sessionStorage.setItem(BUILD_ID_KEY, data.buildId);
      return;
    }

    if (current !== data.buildId) {
      sessionStorage.setItem(BUILD_ID_KEY, data.buildId);
      await clearServiceWorkerCaches();
      window.location.reload();
    }
  } catch {
    // Offline or network unavailable — keep current version running smoothly
  }
}

export function startLiveAppSync(): () => void {
  if (!import.meta.env.PROD) return () => {};

  checkForLiveUpdate();

  const onVisibilityChange = () => {
    if (document.visibilityState === 'visible') {
      checkForLiveUpdate();
    }
  };

  const onFocus = () => {
    checkForLiveUpdate();
  };

  window.addEventListener('visibilitychange', onVisibilityChange);
  window.addEventListener('focus', onFocus);
  const timer = window.setInterval(checkForLiveUpdate, CHECK_INTERVAL_MS);

  return () => {
    window.removeEventListener('visibilitychange', onVisibilityChange);
    window.removeEventListener('focus', onFocus);
    window.clearInterval(timer);
  };
}
