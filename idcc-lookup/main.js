import { Actor } from 'apify';
import { api, mapLimit } from './client.js';

await Actor.init();
const input = (await Actor.getInput()) ?? {};
const idccs = [...new Set((input.idccs ?? []).map((s) => String(s).replace(/\D/g, '')).filter(Boolean))];
const terms = [...new Set((input.searchTerms ?? []).map((s) => String(s).trim()).filter(Boolean))];
const limit = Math.min(Math.max(Number(input.maxResultsPerSearch) || 20, 1), 100);
if (!idccs.length && !terms.length) throw new Error('Provide "idccs" and/or "searchTerms".');
if (idccs.length > 10000) throw new Error('Maximum 10,000 IDCC codes per run.');
const now = new Date().toISOString();
const shape = (c, extra) => ({
    ...extra,
    idcc: c.idcc, shortTitle: c.titre_court, title: c.titre,
    employeesCovered: c.effectif ?? null, legifrance: c.legifrance ?? null,
    source: 'Code du travail numérique / Légifrance', checkedAt: now,
});

await mapLimit(idccs, 5, async (idcc) => {
    if (idcc.length > 4) { await Actor.pushData({ input: idcc, found: false, error: 'An IDCC has 1 to 4 digits', checkedAt: now }); return; }
    try {
        const { status, body } = await api(`/v1/idcc/${idcc}`);
        if (status !== 200 || !body.idcc) { await Actor.pushData({ input: idcc, found: false, error: body.erreur ?? body.message ?? `HTTP ${status}`, checkedAt: now }); return; }
        await Actor.pushData(shape(body, { input: idcc, found: true, error: null }));
    } catch (e) {
        await Actor.pushData({ input: idcc, found: null, error: `API unavailable: ${e.message}`, checkedAt: now });
    }
});
for (const term of terms) {
    try {
        const { body } = await api(`/v1/idcc?q=${encodeURIComponent(term)}&limite=${limit}`);
        for (const c of body.resultats ?? []) await Actor.pushData(shape(c, { searchTerm: term, found: true, error: null }));
    } catch (e) {
        await Actor.pushData({ searchTerm: term, found: null, error: `API unavailable: ${e.message}`, checkedAt: now });
    }
}
await Actor.exit();
