# EU Public Holidays & Working Days Calculator

Public holidays and business-day calculations for the **27 EU member states**, computed from each country's legal rules (Easter, Orthodox Easter, Midsummer, substitute days...) for **any year from 1900 to 2099**. Cross-checked against Nager.Date for 2024-2030. Includes **Alsace-Moselle** and the **French overseas departments**.

Useful for payroll, invoicing due dates, delivery promises, SLAs, HR leave planning and multi-country scheduling.

## Modes
| mode | result |
|---|---|
| `holidays` | one result per holiday: date, English and local name, weekday |
| `workingDays` | per country: working days between two dates (Mon-Fri, or Mon-Sat with `includeSaturdays`) |
| `addWorkingDays` | per country: date reached after adding (or subtracting) N working days |
| `checkDates` | per country and date: holiday? weekend? working day? |

## Example input
```json
{ "mode": "holidays", "countries": ["FR", "DE", "IT"], "years": [2027] }
```
```json
{ "mode": "addWorkingDays", "countries": ["DE"], "startDate": "2027-12-20", "days": 5 }
```
## Example output
```json
{ "country": "FR", "year": 2027, "date": "2027-07-14", "name": "Bastille Day", "nameLocal": "Fête nationale", "weekday": "mercredi" }
{ "country": "DE", "startDate": "2027-12-20", "days": 5, "resultDate": "2027-12-27" }
```
## Pricing
Pay per result: **$2 per 1,000 results**, plus Apify platform usage.

National holidays only (German and Spanish regional holidays are not included, except French zones listed above). Same engine as the [France & EU Business Data API on RapidAPI](https://rapidapi.com/Kipdev-Zo4hP4__K/api/france-eu-business-data-api).

Publisher: KIPDEV SAS (France) — contact@kipdev.io
