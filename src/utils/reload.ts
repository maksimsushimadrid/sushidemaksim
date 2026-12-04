/**
 * Clears stale Workbox precaches and activates any waiting Service Worker
 * so a subsequent reload fetches the fresh index.html and JS chunk hashes.
 */
async function bustStaleServiceWorkerCache(unregisterAll = false): Promise<void> {
    const tasks: Promise<unknown>[] = [];

    if (typeof window !== 'undefined' && 'caches' in window) {
        tasks.push(
            caches
                .keys()
                .then(keys =>
                    Promise.all(
                        keys.filter(k => k.includes('workbox-precache')).map(k => caches.delete(k))
                    )
                )
                .catch(() => {})
        );
    }

    if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
        tasks.push(
            navigator.serviceWorker
                .getRegistrations()
                .then(regs =>
                    Promise.all(
                        regs.map(async reg => {
                            if (unregisterAll) {
                                await reg.unregister().catch(() => {});
                                return;
                            }
                            if (reg.waiting) {
                                reg.waiting.postMessage({ type: 'SKIP_WAITING' });
                            }
                            await reg.update().catch(() => {});
                        })
                    )
                )
                .catch(() => {})
        );
    }

    // Never hang longer than 1.5s waiting on SW/Cache API
    await Promise.race([Promise.all(tasks), new Promise(resolve => setTimeout(resolve, 1500))]);
}

function navigateWithCacheBust(targetPath?: string) {
    try {
        const url = new URL(targetPath || window.location.href, window.location.origin);
        url.searchParams.set('v', Date.now().toString());
        window.location.replace(url.href);
    } catch {
        window.location.reload();
    }
}

/**
 * Centralized utility for page reloads with infinite loop protection.
 * Activates waiting Service Workers & clears stale Workbox precaches so
 * post-deploy chunk mismatches recover on the very first reload.
 */
export const safeReload = (reason: string) => {
    const NOW = Date.now();
    const STORAGE_KEY = 'sushi_reload_tracker';
    const MAX_RETRIES = 3;
    const TIME_WINDOW = 60000; // 1 minute

    try {
        const raw = sessionStorage.getItem(STORAGE_KEY);
        const tracker = raw ? JSON.parse(raw) : { count: 0, lastReload: 0 };

        // If the last reload was a long time ago, reset the counter
        if (NOW - tracker.lastReload > TIME_WINDOW) {
            tracker.count = 0;
        }

        if (tracker.count >= MAX_RETRIES) {
            console.error(
                `[SafeReload] Multiple reload attempts detected (${tracker.count}). Aborting reload to prevent infinite loop.`,
                { reason, lastReload: new Date(tracker.lastReload).toISOString() }
            );
            return false;
        }

        // Update tracker and save
        tracker.count += 1;
        tracker.lastReload = NOW;
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(tracker));

        console.warn(
            `[SafeReload] Reloading page. Reason: ${reason} (Attempt ${tracker.count}/${MAX_RETRIES})`
        );

        // On retry >= 2, unregister SW completely to escape any stuck cache
        const shouldUnregister = tracker.count >= 2;
        void bustStaleServiceWorkerCache(shouldUnregister).finally(() => {
            navigateWithCacheBust();
        });
        return true;
    } catch (e) {
        // Fallback if sessionStorage fails
        console.error('[SafeReload] Failed to access sessionStorage, performing default reload', e);
        void bustStaleServiceWorkerCache(true).finally(() => {
            navigateWithCacheBust();
        });
        return true;
    }
};

/**
 * Manual recovery helper for ErrorBoundary button: clears stale caches and navigates cleanly.
 */
export const forceCleanNavigate = (targetPath = '/') => {
    try {
        sessionStorage.removeItem('sushi_reload_tracker');
    } catch {
        // ignore
    }
    void bustStaleServiceWorkerCache(true).finally(() => {
        navigateWithCacheBust(targetPath);
    });
};
