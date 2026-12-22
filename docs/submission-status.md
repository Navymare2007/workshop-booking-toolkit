# Submission status and final checklist

## Overall status

**Status: Ready with documented limitations.** The integrated website, workbook, Access source files, report, presentation, tests, and evidence notes are included. The dataset is fictional by design, and the browser booking is a demonstration only; it does not persist registrations or connect to a live service.

## Checklist aligned to the brief

### People and accountability

- [x] Replace Team Member 1, Team Member 2, and Team Member 3 with the approved names.
- [ ] Confirm each member’s role and record specific contributions with dates and evidence paths.
- [ ] Obtain all three human sign-offs in `evidence/contribution-log.md`.

### Data and provenance

- [ ] Confirm the final dataset owner, collection date, coverage, and licence/permission.
- [x] Label the project data as fictional, as required by the brief.
- [ ] Record the final data period, scope, definitions, assumptions, exclusions, and limitations in the report.
- [ ] Import the approved CSV into Access as `tblSourceData` with the documented field mappings.

### Database and analysis

- [ ] Apply `access/schema.sql` to the Access database and populate `tblCategory` if the relationship is used.
- [ ] Create and run every query in `access/queries.sql` using the indicated saved-query names.
- [ ] Reconcile record counts, total units, total value, and grouped totals against an independent calculation.
- [ ] Separate complete records from pending/cancelled records and document all exceptions.

### Testing and evidence

- [ ] Complete TC-001 through TC-012 in `tests/test_cases.md`.
- [ ] Record actual result, tester, test date, status, and evidence path for each test.
- [ ] Mark missing dependencies as **Blocked** or **Not run**; do not mark them passed without evidence.
- [ ] Store stable screenshots, query exports, calculations, or review notes under `evidence/` as required.
- [ ] Run the boundary tests listed in `evidence/ai-trace.md` and record any failures or exceptions.

### Report and presentation

- [ ] Replace all square-bracket placeholders in `docs/report.md` and `docs/presentation_outline.md`.
- [ ] Add approved figures/tables, period labels, units, and source notes to the report and presentation.
- [ ] Match every reported figure and slide value to a saved query output or approved source.
- [ ] Avoid causal claims unless the method and evidence support them.
- [ ] Complete the references section with source titles, URLs, access dates, versions, and relevant guidance.

### AI and human review

- [ ] Verify the actual AI prompts and outputs against chat history; do not treat the prepared prompt register as proof of use.
- [ ] Identify AI-assisted content and the human who checked, corrected, or rejected it.
- [ ] Review for hallucinated sources, unsupported numbers, privacy issues, and over-confident wording.
- [ ] Complete a second-person review of the final report, presentation, tests, and evidence pack.

### Final release gate

- [ ] Confirm no unresolved `[`, `TODO`, or `TBC` placeholders remain, unless explicitly labelled as an accepted limitation.
- [ ] Confirm every checklist item has a named owner and evidence location.
- [ ] Confirm the final submission contains only approved data and claims supported by recorded evidence.
- [ ] Record the final decision as **Ready**, **Ready with documented exceptions**, or **Not ready**, with reviewer name and date.

## Documented limitations

1. The records are fictional and cannot support claims about real bookings.
2. The website does not save bookings, authenticate users, process payments, or use a live database.
3. Final human sign-offs and any required course-portal screenshots must be added by the students before submission.

