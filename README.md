# Campus Workshop Booking Toolkit

CS181L P1 demonstration project for a fictional campus workshop catalogue and browser booking form.

## Team

- Faizan Naveed — 2630050
- Taha Bin Qaiser — 2630090
- Muhammad Haroon — 2630070

## Included final deliverables

| Path | Purpose |
| --- | --- |
 - `index.html`, `styles.css`, `script.js` — responsive website
 - `data/source_data.csv` — exact W1–W6 assignment data
 - `excel/workshop-booking-analysis.xlsx` — formulas, analysis, dashboard chart, and checks
 - `access/workshop-booking.accdb` — Access table and saved queries
 - `access/schema.sql`, `access/queries.sql` — reproducible database definitions
 - `docs/workshop-booking-report.docx` — formatted report
 - `docs/workshop-booking-presentation.pptx` — six-slide presentation
 - `tests/test_cases.md` and `evidence/` — verification and contribution records

## Browser behaviour

The page renders all six workshops from a JavaScript array. Search is case-insensitive and category filters work together. W2 is visibly sold out. The form accepts a fictional name, email, workshop, and integer quantity from 1 to Available, calculates `Fee × quantity`, and shows a confirmation without saving a real registration.

Required examples: W1 quantity 2 → PKR1000; W2 quantity 1 → rejected; W3 quantity 6 → PKR4800; W3 quantity 7 → rejected.

## Evidence naming convention

Use stable, descriptive names such as `evidence/TC-001-import.png` and `evidence/TC-004-summary.xlsx`. Keep the evidence folder outside this pack unless the submission rules require it.

## Data note

All workshop records are fictional, as required by the brief. No real credentials, payments, registrations, or personal records are used.

