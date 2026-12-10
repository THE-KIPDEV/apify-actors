# French SIREN/SIRET & EU VAT Number Validator

Validate supplier and customer identifiers in bulk before you onboard them, invoice them or pay them.

## What it checks
- **SIREN (9 digits) and SIRET (14 digits)**: Luhn checksum (La Poste exception included) and the French VAT number derived from the SIREN.
- **Official company record** (optional): name, status (active / closed), creation and closing dates, NAF activity code, legal form, company size category, head office address, collective agreements — from the French government company register (API Recherche d'entreprises, DINUM).
- **EU VAT numbers** for the 27 member states + Northern Ireland (XI): format, checksum where one exists, and optional **live VIES check** with the European Commission.

## Input
```json
{ "identifiers": ["884120890", "88412089000022", "FR17884120890", "DE811569869"], "companyLookup": true, "viesCheck": true }
```
Spaces and dots are ignored. Up to 10,000 identifiers per run.

## Output (one result per identifier)
```json
{
  "input": "884120890", "type": "SIREN", "valid": true, "error": null,
  "siren": "884120890", "vatNumber": "FR17884120890", "country": "FR",
  "company": { "name": "KIPDEV", "status": "active", "naf": "18.12Z", "legalForm": "SAS",
               "headOffice": { "siret": "88412089000022", "adresse": "4 RUE DES FRENES 33700 MERIGNAC" } }
}
```
Export as JSON, CSV, Excel, or plug into Make, Zapier, n8n through the Apify integrations.

## Pricing
Pay per result: **$2 per 1,000 results** (one result = one identifier checked), plus Apify platform usage.

## Notes
- A valid checksum does not prove a company exists: use `companyLookup` (France) or `viesCheck` (EU).
- VIES is sometimes overloaded by member states; the `vies` field then says so and you can re-run later.
- Deterministic checks and official open data, no AI. Same data as the [France & EU Business Data API on RapidAPI](https://rapidapi.com/Kipdev-Zo4hP4__K/api/france-eu-business-data-api).

Publisher: KIPDEV SAS (France) — contact@kipdev.io
