# Submission status and final checklist

## Overall status

**Status: Not ready for submission.** The workspace contains draft templates and a synthetic sample dataset. The test log records all listed tests as not run, team-member names and contributions are not recorded, and no external research sources or approved data provenance are present.

## Checklist aligned to the brief

### People and accountability

- [ ] Replace Team Member 1, Team Member 2, and Team Member 3 with the approved names.
- [ ] Confirm each memberâ€™s role and record specific contributions with dates and evidence paths.
- [ ] Obtain all three human sign-offs in `evidence/contribution-log.md`.

### Data and provenance

- [ ] Confirm the final dataset owner, collection date, coverage, and licence/permission.
- [ ] Replace the synthetic sample in `data/source_data.csv` with the approved extract, or label the project as a template-only submission if that is the intended outcome.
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

## Open blockers

1. Approved team-member names and contribution evidence are missing.
2. The only dataset present is explicitly synthetic sample data.
3. The test log has no completed results or evidence paths.
4. No external research sources or source-verification records are present.
5. The report and presentation outline still contain placeholders.

