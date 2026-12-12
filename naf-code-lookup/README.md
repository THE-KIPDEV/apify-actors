# NAF / APE Code Lookup — France

Decode **French NAF / APE activity codes** in bulk, or find the right code from keywords.

Every French company and establishment carries an APE code from the INSEE **NAF rev. 2** nomenclature (732 sub-classes). This actor turns raw codes from your CRM, SIRENE exports or invoices into readable labels with the full hierarchy, so you can segment, score and route French companies by industry.

## Input
```json
{ "codes": ["62.02A", "5610A"], "searchTerms": ["boulangerie"], "maxResultsPerSearch": 20 }
```
Codes with or without the dot. Up to 10,000 codes per run.

## Output (one result per code, or per match of a keyword)
```json
{
  "input": "62.02A", "found": true, "code": "62.02A", "label": "Conseil en systèmes et logiciels informatiques",
  "class": { "code": "62.02", "label": "Conseil informatique" },
  "division": { "code": "62", "label": "Programmation, conseil et autres activités informatiques" },
  "section": { "code": "J", "label": "Information et communication" }
}
```
Labels are the official French INSEE labels. Source: INSEE, NAF rev. 2, Licence Ouverte.

## Pricing
Pay per result: **$2 per 1,000 results**, plus Apify platform usage.

Same data as the [France & EU Business Data API on RapidAPI](https://rapidapi.com/Kipdev-Zo4hP4__K/api/france-eu-business-data-api). Publisher: KIPDEV SAS (France) — contact@kipdev.io
