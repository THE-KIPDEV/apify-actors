import { Actor } from 'apify';
import { api, mapLimit } from './client.js';

await Actor.init();
const input = (await Actor.getInput()) ?? {};
const ibans = [...new Set((input.ibans ?? []).map((s) => String(s).replace(/[\s-]/g, '').toUpperCase()).filter(Boolean))];
if (!ibans.length) throw new Error('Provide at least one IBAN in "ibans".');
if (ibans.length > 10000) throw new Error('Maximum 10,000 IBANs per run.');
const now = new Date().toISOString();

await mapLimit(ibans, 5, async (iban) => {
    try {
        const { body } = await api(`/v1/iban/${encodeURIComponent(iban)}`);
        const rib = body.rib ?? null;
        await Actor.pushData({
            input: iban,
            valid: body.valide === true,
            error: body.valide === true ? null : (body.erreur && !/route/i.test(body.erreur) ? body.erreur : 'Invalid IBAN format'),
            iban: body.iban ?? iban,
            ibanFormatted: body.iban_formate ?? null,
            country: body.pays ?? iban.slice(0, 2),
            eu: body.ue ?? null,
            frenchRib: rib ? { bankCode: rib.code_banque, branchCode: rib.code_guichet, accountNumber: rib.numero_compte, ribKey: rib.cle_rib, ribKeyValid: rib.cle_rib_valide } : null,
            checkedAt: now,
        });
    } catch (e) {
        await Actor.pushData({ input: iban, valid: null, error: `API unavailable: ${e.message}`, checkedAt: now });
    }
});
await Actor.exit();
