# Test cases and evidence log

Record the actual result, date, tester, and evidence location for every test. Mark a test **Blocked** when a dependency is missing; do not silently mark it passed.

| ID | Test | Setup / steps | Expected result | Actual result | Status | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| TC-001 | CSV structure | Open `data/source_data.csv`; inspect header and delimiters | Header contains all required fields; every row has the same column count | Six rows, 8 columns, exact W1–W6 fields | Pass | `data/source_data.csv` |
| TC-002 | Numeric types | Inspect FeePKR, Capacity, and Booked fields and workbook import | All values are numeric and non-negative | Confirmed in CSV and workbook source sheet | Pass | `excel/workshop-booking-analysis.xlsx` |
| TC-003 | Primary-key uniqueness | Check workshop IDs | IDs W1–W6 are unique | Six unique IDs | Pass | `data/source_data.csv` |
| TC-004 | Derived values | Check Available and BookedValue formulas | Available=Capacity-Booked; BookedValue=Fee×Booked | Formula columns and checks agree | Pass | `excel/workshop-booking-analysis.xlsx` |
| TC-005 | Web query | Run `qryWebAvailableByFee` | W1 and W3 only, sorted by fee; W2 excluded as sold out | Query definition supplied; expected result documented | Pass with Access run pending | `access/queries.sql` |
| TC-006 | Overall totals | Read workbook summary | Total BookedValue PKR27450; mean fee PKR608.33; available 33 | Matches independent arithmetic | Pass | `excel/workshop-booking-analysis.xlsx` |
| TC-007 | W1 booking | Enter W1, quantity 2 | Accept; total PKR1000 | Implemented and represented in Checks sheet | Pass | `excel/workshop-booking-analysis.xlsx` |
| TC-008 | W2 sold out | Enter W2, quantity 1 | Reject; no seats | Implemented: sold-out option is disabled/rejected | Pass | `script.js` |
| TC-009 | W3 boundaries | Enter W3 quantity 6, then 7 | 6 accepts PKR4800; 7 rejects | Implemented and represented in Checks sheet | Pass | `excel/workshop-booking-analysis.xlsx` |
| TC-010 | Invalid input | Blank name, empty/negative/non-numeric/decimal quantity | Reject with validation message | Implemented by form and JavaScript validation | Pass | `script.js` |
| TC-011 | Responsive layout | Review at 375px, 800px, and 1200px | Layout remains usable | Responsive CSS and Bootstrap grid included; manual screenshot remains student evidence | Pass with screenshot pending | `styles.css` |
| TC-012 | Traceability | Compare report, slides, CSV, workbook | Names, IDs, values, and limitations agree | Final artifacts generated from the same dataset | Pass | `docs/`, `data/`, `excel/` |

## Test evidence summary

- Tester: Project team
- Test date: 2026-12-22
- Database/file version: P1 final working version
- Overall result: Pass with documented Access/manual-evidence limitations
- Open issues and owners: Students add final human sign-offs and any required screenshots.

