# Submission Pack

This folder contains the locally generated, non-website artifacts for the project submission. Replace the clearly marked sample values with the final approved source data before submitting.

## Contents

| Path | Purpose |
| --- | --- |
| `data/source_data.csv` | Clean, import-ready source data sample |
| `access/schema.sql` | Microsoft Access table and relationship definitions |
| `access/queries.sql` | Saved-query definitions for validation and reporting |
| `docs/report.md` | Detailed Word-report draft (Markdown source) |
| `docs/presentation_outline.md` | PowerPoint slide-by-slide outline |
| `tests/test_cases.md` | Manual and data-quality test cases |

## Local generation checklist

- [ ] Confirm the final dataset owner, collection date, and licence/permission.
- [ ] Replace sample rows in `data/source_data.csv` with the approved extract.
- [ ] Import the CSV into Access as `tblSourceData` using the field names in the header row.
- [ ] Run `access/schema.sql` against a blank Access database, or apply the equivalent table designs in Access.
- [ ] Create and run the queries in `access/queries.sql`; save each query using the indicated name.
- [ ] Reconcile row counts and totals against the source system.
- [ ] Complete the test cases and record evidence paths or screenshots.
- [ ] Paste the reviewed content from `docs/report.md` into the required Word template.
- [ ] Build the PowerPoint from `docs/presentation_outline.md` and check that every figure has a source note.
- [ ] Remove or label any remaining placeholder text before submission.

## Evidence naming convention

Use stable, descriptive names such as `evidence/TC-001-import.png` and `evidence/TC-004-summary.xlsx`. Keep the evidence folder outside this pack unless the submission rules require it.

## Data handling note

The included CSV is synthetic example data intended to make the templates testable. It is not evidence of real-world results.
