# Research and source verification

## Current evidence position

No external research sources, source URLs, access dates, licence records, or approved dataset provenance were supplied in the workspace. The repository README states that `data/source_data.csv` is synthetic example data and is not evidence of real-world results. Accordingly, no external source verification is claimed as complete.

## Source inventory

| Source | What it supports | Verification action | Status |
| --- | --- | --- | --- |
| `data/source_data.csv` | Local sample records used by the templates | Confirm whether it has been replaced by an approved extract; record owner, collection date, coverage, and permission | Synthetic sample; not approved evidence |
| `access/schema.sql` | Proposed Access tables, keys, indexes, and category relationship | Human reviewer checks that the schema matches the approved data dictionary and runs it in Access | Not run or independently verified in supplied evidence |
| `access/queries.sql` | Proposed validation, summary, exception, and KPI calculations | Human reviewer runs each saved query and reconciles outputs independently | Not run in supplied evidence |
| External sources | Context, definitions, policy, or calculation guidance if required by the brief | Add title, publisher, URL, access date, relevant passage, and licence/permission | No sources supplied |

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
| Approved dataset provenance | [Name] | [YYYY-MM-DD] | Owner, date, coverage, permission | Pending | [Path] |
| Access schema and field mapping | [Name] | [YYYY-MM-DD] | Compared with data dictionary and import result | Pending | [Path] |
| Query calculations | [Name] | [YYYY-MM-DD] | Independent count and totals | Pending | [Path] |
| Report and presentation source notes | [Name] | [YYYY-MM-DD] | Matched each figure to a source/query output | Pending | [Path] |
| External research sources, if any | [Name] | [YYYY-MM-DD] | Opened and checked authority/version/permission | No sources supplied | [Path] |

## Research limitations

Until the approved extract and any required external sources are supplied, conclusions about the real-world subject, source reliability, licensing, and generalisability cannot be made. The sample data can support testing of file structure and calculation templates only; it cannot support claims about actual performance or trends.

