# Test cases and evidence log

Record the actual result, date, tester, and evidence location for every test. Mark a test **Blocked** when a dependency is missing; do not silently mark it passed.

| ID | Test | Setup / steps | Expected result | Actual result | Status | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| TC-001 | CSV structure | Open `data/source_data.csv`; inspect header and delimiters | Header contains all required fields; every row has the same column count | [Record] | [Not run] | [Path] |
| TC-002 | Date and numeric types | Import CSV into Access with the documented field mappings | Dates are valid; Units is integer; UnitValue is currency; no import errors | [Record] | [Not run] | [Path] |
| TC-003 | Primary-key uniqueness | Run `qryDataQuality_DuplicateIDs` | Query returns zero rows | [Record] | [Not run] | [Path] |
| TC-004 | Required fields | Run `qryDataQuality_RequiredFields` | Query returns zero rows, or each exception is documented | [Record] | [Not run] | [Path] |
| TC-005 | Referential integrity | Populate `tblCategory`; apply the category relationship | All source categories exist in the lookup; invalid values are rejected | [Record] | [Not run] | [Path] |
| TC-006 | Overall KPI reconciliation | Run `qryKPI_Overall`; independently sum the CSV | Record count, units, and value agree within the documented rounding rule | [Record] | [Not run] | [Path] |
| TC-007 | Category totals | Run `qrySummary_ByCategory`; sum grouped totals | Grouped totals reconcile to overall totals | [Record] | [Not run] | [Path] |
| TC-008 | Region totals | Run `qrySummary_ByRegion`; sum grouped totals | Grouped totals reconcile to overall totals | [Record] | [Not run] | [Path] |
| TC-009 | Non-complete filter | Run `qryExceptions_NonComplete` | Only records whose Status is not `Complete` are returned | [Record] | [Not run] | [Path] |
| TC-010 | Report traceability | Compare report tables/charts with saved query outputs | Every reported figure has a matching query result and source note | [Record] | [Not run] | [Path] |
| TC-011 | Presentation traceability | Compare each data slide with the report | Slide values, labels, period, and units match the report | [Record] | [Not run] | [Path] |
| TC-012 | Placeholder clearance | Search report, outline, and README for `[`, `TODO`, and `TBC` | No unresolved placeholders remain in the final submission version | [Record] | [Not run] | [Path] |

## Test evidence summary

- Tester: [Name]
- Test date: [YYYY-MM-DD]
- Database/file version: [Version]
- Overall result: [Pass / Pass with exceptions / Fail]
- Open issues and owners: [List]

