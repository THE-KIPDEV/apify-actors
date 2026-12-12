# IBAN Validator (bulk) + French RIB Breakdown

Validate **IBANs in bulk** before you pay suppliers, set up SEPA direct debits or import customer bank details.

## What it checks
- **All IBAN countries**: country code, expected length, ISO 13616 **mod-97 checksum**.
- **EU flag** (useful for SEPA eligibility screening).
- **French IBANs**: breakdown into **RIB** (code banque, code guichet, numéro de compte, clé RIB) and RIB key check.

Pure computation: no bank is contacted and no IBAN is stored.

## Input
```json
{ "ibans": ["FR76 3000 6000 0112 3456 7890 189", "DE89370400440532013000"] }
```
Spaces and dashes are ignored. Up to 10,000 IBANs per run.

## Output (one result per IBAN)
```json
{
  "input": "FR7630006000011234567890189", "valid": true, "error": null,
  "ibanFormatted": "FR76 3000 6000 0112 3456 7890 189", "country": "FR", "eu": true,
  "frenchRib": { "bankCode": "30006", "branchCode": "00001", "accountNumber": "12345678901", "ribKey": "89", "ribKeyValid": true }
}
```
Export as JSON, CSV or Excel, or plug into Make, Zapier, n8n through the Apify integrations.

## Pricing
Pay per result: **$2 per 1,000 results** (one result = one IBAN), plus Apify platform usage.

Same engine as the [France & EU Business Data API on RapidAPI](https://rapidapi.com/Kipdev-Zo4hP4__K/api/france-eu-business-data-api). Publisher: KIPDEV SAS (France) — contact@kipdev.io
