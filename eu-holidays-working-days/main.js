import { Actor } from 'apify';
import { api, mapLimit } from './client.js';

await Actor.init();
const input = (await Actor.getInput()) ?? {};
const mode = input.mode ?? 'holidays';
const countries = [...new Set((input.countries ?? ['FR']).map((c) => String(c).trim().toUpperCase()).filter(Boolean))];
const zone = input.frenchZone ? `zone=${encodeURIComponent(input.frenchZone)}` : '';
const q = (params) => { const s = [...params, zone].filter(Boolean).join('&'); return s ? `?${s}` : ''; };
const now = new Date().toISOString();
const push = (o) => Actor.pushData({ ...o, mode, checkedAt: now });

if (!countries.length) throw new Error('Provide at least one country code.');

if (mode === 'holidays') {
    const years = (input.years?.length ? input.years : [new Date().getFullYear()]).map(Number);
    for (const country of countries) {
        for (const year of years) {
            const { body } = await api(`/v1/feries/${country}/${year}${q([])}`);
            if (!body.jours) { await push({ country, year, error: body.erreur ?? 'unsupported country or year' }); continue; }
            for (const d of body.jours) {
                await push({ country, year, date: d.date, name: d.nom_en, nameLocal: d.nom, weekday: d.jour_semaine, region: d.region ?? null, zone: body.zone ?? null });
            }
        }
    }
} else if (mode === 'workingDays') {
    if (!input.startDate || !input.endDate) throw new Error('startDate and endDate are required for workingDays.');
    await mapLimit(countries, 5, async (country) => {
        const { body } = await api(`/v1/jours-ouvres/${country}${q([`debut=${input.startDate}`, `fin=${input.endDate}`, input.includeSaturdays ? 'ouvrables=true' : ''])}`);
        await push({ country, startDate: input.startDate, endDate: input.endDate, workingDays: body.jours ?? null,
            holidaysOnWeekdays: body.feries_en_semaine ?? null, calendarDays: body.calendaires ?? null,
            basis: input.includeSaturdays ? 'Mon-Sat (jours ouvrables)' : 'Mon-Fri', error: body.erreur ?? null });
    });
} else if (mode === 'addWorkingDays') {
    if (!input.startDate || input.days === undefined) throw new Error('startDate and days are required for addWorkingDays.');
    await mapLimit(countries, 5, async (country) => {
        const { body } = await api(`/v1/jours-ouvres/${country}/ajouter${q([`date=${input.startDate}`, `jours=${Number(input.days)}`])}`);
        await push({ country, startDate: input.startDate, days: Number(input.days), resultDate: body.resultat ?? null, error: body.erreur ?? null });
    });
} else if (mode === 'checkDates') {
    const dates = input.dates ?? [];
    if (!dates.length) throw new Error('Provide dates for checkDates.');
    const jobs = countries.flatMap((country) => dates.map((date) => ({ country, date })));
    await mapLimit(jobs, 5, async ({ country, date }) => {
        const { body } = await api(`/v1/feries/${country}/date/${date}${q([])}`);
        await push({ country, date, isHoliday: body.ferie ?? null, holidayName: body.jours?.[0]?.nom_en ?? null,
            isWeekend: body.week_end ?? null, isWorkingDay: body.jour_ouvre ?? null, error: body.erreur ?? null });
    });
} else {
    throw new Error(`Unknown mode ${mode}`);
}
await Actor.exit();
