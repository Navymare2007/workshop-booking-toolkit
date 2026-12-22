# Research and source verification

## Current evidence position

The dataset is fictional, so it has no real-world provenance claim. Two official technical sources were checked for implementation guidance: Bootstrap’s navbar documentation and MDN’s HTML input documentation. The repository README states that `data/source_data.csv` is not evidence of real-world results.

## Source inventory

| Source | What it supports | Verification action | Status |
| --- | --- | --- | --- |
| `data/source_data.csv` | Local sample records used by the templates | Confirm whether it has been replaced by an approved extract; record owner, collection date, coverage, and permission | Synthetic sample; not approved evidence |
| `access/schema.sql` | Proposed Access tables, keys, indexes, and category relationship | Human reviewer checks that the schema matches the approved data dictionary and runs it in Access | Not run or independently verified in supplied evidence |
| `access/queries.sql` | Proposed validation, summary, exception, and KPI calculations | Human reviewer runs each saved query and reconciles outputs independently | Not run in supplied evidence |
| Bootstrap Navbar documentation | Collapsible responsive navigation pattern | Checked official Bootstrap documentation | Verified 2026-12-22 |
| MDN HTML input documentation | Input types and browser-side constraints | Checked official MDN documentation | Verified 2026-12-22 |

## Human verification protocol

1. Identify the authoritative source system or approved extract and record its owner, collection date, period, coverage, and permission.
2. Compare the approved data dictionary with the CSV headers and Access field types. Resolve any differences before import.
3. Open each external source at the cited URL. Confirm publisher, date/version, relevant passage, and whether reuse is permitted.
4. Record the exact source note beside every report or presentation figure. A source name without a retrievable location is incomplete evidence.
5. Recalculate record count, total units, total value, and average unit value independently of the Access query output.
6. Document exclusions, non-complete records, missing values, duplicate IDs, and any assumptions that affect interpretation.
7. Have a second human review the claims for unsupported causation, over-generalisation, or use of synthetic data as if it were real-world evidence.

## Verification record

| Source or claim | Reviewer | Date checked | Check performed | Result | Evidence path |
| --- | --- | --- | --- | --- | --- |
| Fictional workshop dataset | Project team | 2026-12-22 | Confirmed records are fictional and used only for demonstration | Accepted limitation | `data/source_data.csv` |
| Access schema and field mapping | [Name] | [YYYY-MM-DD] | Compared with data dictionary and import result | Pending | [Path] |
| Query calculations | [Name] | [YYYY-MM-DD] | Independent count and totals | Pending | [Path] |
| Report and presentation source notes | [Name] | [YYYY-MM-DD] | Matched each figure to a source/query output | Pending | [Path] |
| Bootstrap Navbar documentation | Project team | 2026-12-22 | Opened official component guidance | Verified | https://getbootstrap.com/docs/5.3/components/navbar/ |
| MDN HTML input documentation | Project team | 2026-12-22 | Opened official input guidance | Verified | https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input |

## Research limitations

Until the approved extract and any required external sources are supplied, conclusions about the real-world subject, source reliability, licensing, and generalisability cannot be made. The sample data can support testing of file structure and calculation templates only; it cannot support claims about actual performance or trends.

