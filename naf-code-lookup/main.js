import { Actor } from 'apify';
import { api, mapLimit } from './client.js';

await Actor.init();
const input = (await Actor.getInput()) ?? {};
const codes = [...new Set((input.codes ?? []).map((s) => String(s).replace(/\s/g, '').toUpperCase()).filter(Boolean))];
const terms = [...new Set((input.searchTerms ?? []).map((s) => String(s).trim()).filter(Boolean))];
const limit = Math.min(Math.max(Number(input.maxResultsPerSearch) || 20, 1), 100);
if (!codes.length && !terms.length) throw new Error('Provide "codes" and/or "searchTerms".');
if (codes.length > 10000) throw new Error('Maximum 10,000 codes per run.');
const now = new Date().toISOString();
const shape = (n, extra) => ({
    ...extra,
    code: n.code, label: n.libelle,
    class: n.classe ? { code: n.classe.code, label: n.classe.libelle } : null,
    group: n.groupe ? { code: n.groupe.code, label: n.groupe.libelle } : null,
    division: n.division ? { code: n.division.code, label: n.division.libelle } : null,
    section: n.section ? { code: n.section.code, label: n.section.libelle } : null,
    nomenclature: 'NAF rev. 2 (INSEE)', checkedAt: now,
});

await mapLimit(codes, 5, async (code) => {
    try {
        const { status, body } = await api(`/v1/naf/${encodeURIComponent(code)}`);
        if (status !== 200 || !body.code) { await Actor.pushData({ input: code, found: false, error: body.erreur ?? body.message ?? `HTTP ${status}`, checkedAt: now }); return; }
        await Actor.pushData(shape(body, { input: code, found: true, error: null }));
    } catch (e) {
        await Actor.pushData({ input: code, found: null, error: `API unavailable: ${e.message}`, checkedAt: now });
    }
});
for (const term of terms) {
    try {
        const { body } = await api(`/v1/naf?q=${encodeURIComponent(term)}&limite=${limit}`);
        for (const n of body.resultats ?? []) await Actor.pushData(shape(n, { searchTerm: term, found: true, error: null }));
    } catch (e) {
        await Actor.pushData({ searchTerm: term, found: null, error: `API unavailable: ${e.message}`, checkedAt: now });
    }
}
await Actor.exit();
