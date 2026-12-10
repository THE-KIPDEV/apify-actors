# Apify Actors — KIPDEV

Three Apify Actors built on the France & EU Business Data API (https://data.kipdev.io):

- `siret-vat-validator/` — French SIREN/SIRET & EU VAT number validator
- `eu-holidays-working-days/` — EU public holidays & working days calculator
- `siret-to-idcc/` — SIRET to collective agreement (IDCC)

The API key is read from the secret environment variable `DATA_KIPDEV_API_KEY` configured on Apify; it is never stored in this repository.
