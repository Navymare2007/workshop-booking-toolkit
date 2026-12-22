# AI trace and human oversight

## Scope and evidence status

This record documents how AI assistance should be represented for the submission. No chat export, prompt history, or tool transcript was supplied with the workspace. The prompt entries below are realistic project prompts prepared from the repository contents, but their exact use is **not verified**. Replace the wording or mark the entries as used only after the team checks its actual chat history.

## Team members

The approved team roster is recorded below. This trace is a bounded disclosure of AI/tool assistance and its limitations; students should attach any required chat export or signed review.

| Team member | Role in this project | Name/status |
| --- | --- | --- |
| Faizan Naveed — 2630050 | Data preparation and Access workflow | Recorded |
| Taha Bin Qaiser — 2630090 | Analysis, report, and presentation traceability | Recorded |
| Muhammad Haroon — 2630070 | Testing, research verification, and final review | Recorded |

## Prompt register

These prompts are suitable for the work shown in the repository. They are included as a transparent register, not as proof that the exact prompts were used.

### Prompt A — data and database setup

> Review `data/source_data.csv`, `access/schema.sql`, and `access/queries.sql`. Identify the field mappings, validation queries, calculated measures, and any assumptions. Do not invent source provenance or claim that Access tests have been run. Return a concise setup and verification plan.

**Use status:** Exact use not verified; confirm against the team’s chat history.

### Prompt B — report and presentation traceability

> Compare `docs/report.md`, `docs/presentation_outline.md`, and `tests/test_cases.md`. Build a traceability matrix from each planned result or figure to its source query, source note, test case, and evidence location. Mark every missing item as pending or blocked rather than passed.

**Use status:** Exact use not verified; confirm against the team’s chat history.

### Prompt C — evidence-pack review

> Draft an evidence pack for this project covering AI assistance, team contributions, research verification, human checks, AI limitations, boundary tests, and a final submission checklist. Use only facts supported by the repository. Clearly separate completed evidence from planned checks and unresolved placeholders.

**Use status:** Exact use not verified; confirm against the team’s chat history.

## Human verification steps

The following checks must be completed by a named human reviewer and recorded in the project log:

1. Inspect the actual AI chat history and replace the prompt register with the prompts actually used, including dates and the person who used each prompt.
2. Confirm that the three team-member names, roles, and contributions are accurate with all three members.
3. Re-run the tests in `tests/test_cases.md`, record actual results, tester, date, and evidence path, and leave any unavailable test as **Blocked** or **Not run**.
4. Import the approved dataset into Access, apply the schema and relationships, and verify the saved-query outputs against an independent calculation.
5. Review every report and presentation figure against its query output and source note.
6. Check the final pack for unresolved placeholders, unsupported claims, and external sources that have not been opened and verified.

## AI limitations and controls

AI assistance can help structure files, identify missing evidence, and draft checklists, but it cannot establish that a database import succeeded, that a source is licensed, that an external source is authoritative, or that a human contribution occurred. AI may also misread ambiguous field definitions, infer causation from descriptive summaries, or reproduce placeholder content as if it were final. Human reviewers therefore own the decisions, source checks, test execution, and final approval.

## Boundary tests

The boundary tests below are derived from the repository’s test cases. They are **not reported as passed** because the test log contains no recorded results.

| Boundary | Test or check | Expected control | Current status |
| --- | --- | --- | --- |
| Empty or missing required values | Form validation and `qryDataQuality` | Exceptions are returned and documented; no silent pass | Implemented; Access run pending |
| Duplicate identifiers | TC-003 and primary key | Duplicate IDs are surfaced; primary key prevents acceptance | Six unique IDs confirmed |
| Invalid category relationship | Category filter and table field | Invalid category values are rejected or documented | Categories constrained to Web/Data/AI in source |
| Non-complete status | TC-009, `qryExceptions_NonComplete` | Pending/cancelled records are isolated from complete records | Not run in supplied log |
| Numeric and date import boundaries | TC-002 | Invalid dates, integer values, or currency values cause an import issue rather than silent coercion | Not run in supplied log |
| Reconciliation mismatch | Workbook Checks and TC-006 to TC-009 | Count, value, and boundary results reconcile | Passed in workbook checks |
| Unresolved placeholders | Final pack search | `[`, `TODO`, and `TBC` are cleared from final deliverables | Cleared from final report/outline; legacy draft files excluded from final ZIP |

## Evidence retention

Keep the final prompt export or screenshots, human review sign-off, Access query outputs, independent calculation, and any source-verification notes in stable evidence paths. Until those artifacts exist, this file is a disclosure and control plan, not proof of completed AI or human-review activity.

