# IDCC Collective Agreement Lookup — France

Turn **IDCC codes** into the official **French collective agreement** (convention collective): short title, full title, number of employees covered and **Légifrance link** — in bulk. Or search agreements by keywords.

Useful for payroll and HR software, labour-law firms, staffing agencies and anyone enriching SIRENE / DSN data. Pair it with our *SIRET to Collective Agreement (IDCC)* actor to go from a SIRET to the full agreement.

## Input
```json
{ "idccs": ["1979", "843"], "searchTerms": ["boulangerie"], "maxResultsPerSearch": 20 }
```

## Output (one result per IDCC, or per match of a keyword)
```json
{
  "input": "1979", "found": true, "idcc": "1979", "shortTitle": "Hôtels, cafés, restaurants",
  "title": "Convention collective nationale des hôtels, cafés restaurants (HCR) du 30 avril 1997",
  "employeesCovered": 580085,
  "legifrance": "https://www.legifrance.gouv.fr/affichIDCC.do?idConvention=KALICONT000005635534"
}
```
Source: Code du travail numérique / Légifrance (557 agreements).

## Pricing
Pay per result: **$2 per 1,000 results**, plus Apify platform usage.

Same data as the [France & EU Business Data API on RapidAPI](https://rapidapi.com/Kipdev-Zo4hP4__K/api/france-eu-business-data-api). Publisher: KIPDEV SAS (France) — contact@kipdev.io
