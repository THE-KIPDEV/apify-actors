# SIRET to Collective Agreement (IDCC) — France

Get the **collective agreement (convention collective) and its IDCC code** declared by any French establishment, from its SIRET, in bulk.

Data: the French Ministry of Labour file of collective agreements declared in DSN (Déclaration sociale nominative), about **2.4 million establishments**, published on data.gouv.fr under the Licence Ouverte and **refreshed monthly**. Each agreement comes with its official title and Légifrance link.

Useful for payroll and HR software, staffing agencies, labour-law firms, sales teams segmenting French companies by industry agreement.

## Input
```json
{ "sirets": ["55203253400646", "88412089000022"] }
```
## Output (one result per SIRET)
```json
{
  "siret": "55203253400646", "siren": "552032534", "valid": true, "found": true,
  "idcc": ["9999"],
  "mainAgreement": { "idcc": "9999", "shortTitle": "Sans convention collective", "declaredMonth": "2026-09" },
  "dataVintage": "2026-09"
}
```
`found: false` means the establishment has not declared an agreement in DSN (no employees, or not in the file). IDCC 9999 = no applicable agreement declared.

## Pricing
Pay per result: **$2 per 1,000 results** (one result = one SIRET), plus Apify platform usage.

Same data as the [France & EU Business Data API on RapidAPI](https://rapidapi.com/Kipdev-Zo4hP4__K/api/france-eu-business-data-api). Publisher: KIPDEV SAS (France) — contact@kipdev.io
