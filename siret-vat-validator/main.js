import { Actor } from 'apify';
import { api, mapLimit } from './client.js';

await Actor.init();
const input = (await Actor.getInput()) ?? {};
const ids = [...new Set((input.identifiers ?? []).map((s) => String(s).replace(/[\s.\-]/g, '').toUpperCase()).filter(Boolean))];
const lookup = input.companyLookup !== false;
const vies = input.viesCheck !== false;
if (!ids.length) throw new Error('Provide at least one identifier in "identifiers".');
if (ids.length > 10000) throw new Error('Maximum 10,000 identifiers per run.');

function route(id) {
    if (/^\d{9}$/.test(id)) return { type: 'SIREN', path: `/v1/siren/${id}${lookup ? '?entreprise=true' : ''}` };
    if (/^\d{14}$/.test(id)) return { type: 'SIRET', path: `/v1/siret/${id}${lookup ? '?entreprise=true' : ''}` };
    if (/^[A-Z]{2}[0-9A-Z+*]{2,13}$/.test(id)) return { type: 'VAT', path: `/v1/tva/${encodeURIComponent(id)}${vies ? '?vies=true' : ''}` };
    return null;
}

await mapLimit(ids, 5, async (id) => {
    const r = route(id);
    const base = { input: id, checkedAt: new Date().toISOString() };
    if (!r) { await Actor.pushData({ ...base, type: 'UNKNOWN', valid: false, error: 'Not a SIREN (9 digits), SIRET (14 digits) or EU VAT number' }); return; }
    try {
        const { body } = await api(r.path);
        const c = body.entreprise;
        await Actor.pushData({
            ...base,
            type: r.type,
            valid: body.valide === true,
            error: body.erreur ?? null,
            siren: body.siren ?? null,
            siret: body.siret ?? null,
            vatNumber: body.tva_intracom ?? body.numero_tva ?? null,
            country: body.pays ?? (r.type === 'VAT' ? id.slice(0, 2) : 'FR'),
            checksumVerified: body.cle_verifiee ?? (r.type !== 'VAT' ? body.valide === true : null),
            vies: body.vies ?? null,
            company: c && c.trouve ? {
                name: c.nom, status: c.etat, createdOn: c.date_creation, closedOn: c.date_fermeture,
                naf: c.naf, legalForm: c.nature_juridique_libelle, category: c.categorie,
                headOffice: c.siege, collectiveAgreements: c.idcc,
            } : null,
            raw: body,
        });
    } catch (e) {
        await Actor.pushData({ ...base, type: r.type, valid: null, error: `API unavailable: ${e.message}` });
    }
});
await Actor.exit();
