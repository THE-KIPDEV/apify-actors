// Minimal client for https://data.kipdev.io (France & EU Business Data API).
// The access key comes from the secret environment variable DATA_KIPDEV_API_KEY
// (set in the Actor settings on Apify, never committed).
const BASE = 'https://data.kipdev.io';

export async function api(path, { retries = 3 } = {}) {
    const key = process.env.DATA_KIPDEV_API_KEY;
    if (!key) throw new Error('DATA_KIPDEV_API_KEY is not configured');
    let last;
    for (let i = 0; i <= retries; i++) {
        try {
            const r = await fetch(BASE + path, { headers: { 'X-Api-Key': key, Accept: 'application/json' } });
            if (r.status === 429 || r.status >= 500) { last = new Error(`HTTP ${r.status}`); }
            else {
                const body = await r.json().catch(() => ({}));
                return { status: r.status, body };
            }
        } catch (e) { last = e; }
        await new Promise((res) => setTimeout(res, 1000 * 2 ** i));
    }
    throw last;
}

export async function mapLimit(items, limit, fn) {
    const out = new Array(items.length);
    let i = 0;
    const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
        while (i < items.length) { const k = i++; out[k] = await fn(items[k], k); }
    });
    await Promise.all(workers);
    return out;
}
