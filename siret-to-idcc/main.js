import { Actor } from 'apify';
import { api, mapLimit } from './client.js';

await Actor.init();
const input = (await Actor.getInput()) ?? {};
const sirets = [...new Set((input.sirets ?? []).map((s) => String(s).replace(/\D/g, '')).filter(Boolean))];
if (!sirets.length) throw new Error('Provide at least one SIRET in "sirets".');
if (sirets.length > 10000) throw new Error('Maximum 10,000 SIRETs per run.');
const now = new Date().toISOString();

await mapLimit(sirets, 5, async (siret) => {
    if (!/^\d{14}$/.test(siret)) { await Actor.pushData({ siret, valid: false, found: false, error: 'A SIRET has 14 digits', checkedAt: now }); return; }
    try {
        const { body } = await api(`/v1/siret/${siret}/idcc`);
        const conv = body.conventions ?? [];
        await Actor.pushData({
            siret,
            siren: siret.slice(0, 9),
            valid: body.valide !== false,
            found: body.trouve ?? false,
            error: body.erreur ?? null,
            idcc: conv.map((c) => c.idcc),
            mainAgreement: conv[0] ? { idcc: conv[0].idcc, shortTitle: conv[0].titre_court, title: conv[0].titre, legifrance: conv[0].legifrance, declaredMonth: conv[0].mois } : null,
            agreements: conv.map((c) => ({ idcc: c.idcc, shortTitle: c.titre_court, title: c.titre, legifrance: c.legifrance, declaredMonth: c.mois })),
            dataVintage: body.millesime ?? null,
            source: body.source ?? 'DSN, French Ministry of Labour (data.gouv.fr, Licence Ouverte)',
            checkedAt: now,
        });
    } catch (e) {
        await Actor.pushData({ siret, valid: null, found: null, error: `API unavailable: ${e.message}`, checkedAt: now });
    }
});
await Actor.exit();
