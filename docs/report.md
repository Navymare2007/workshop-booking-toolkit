# [Project title]

**Author:** [Name]  
**Version:** [v1.0]  
**Date:** [YYYY-MM-DD]  
**Data period:** [Start date] to [End date]

> Word conversion note: apply the submission's required heading styles, insert the approved figures/tables, and remove all square-bracket placeholders before export.

## Executive summary

This report analyses **[subject/process]** over **[period]** using **[source/system]**. The analysis covers **[population and scope]** and measures **[key measures]**. The main finding is **[one-sentence finding]**. The recommended action is **[recommendation]**, owned by **[role/team]**, by **[date]**.

## 1. Purpose and questions

The purpose of this work is to **[decision or assessment purpose]**. It answers:

1. [Question one]
2. [Question two]
3. [Question three]

Out of scope: [explicit exclusions].

## 2. Data and method

### 2.1 Sources and provenance

| Source | Owner | Extract date | Coverage | Evidence |
| --- | --- | --- | --- | --- |
| `data/source_data.csv` | [Owner] | [Date] | [Coverage] | [File/link/reference] |

The supplied CSV is a synthetic template until replaced by the approved extract. The Access database uses `tblSourceData` as the fact table. The saved queries in `access/queries.sql` provide the validation and summary calculations.

### 2.2 Definitions and assumptions

| Term/measure | Definition | Assumption or limitation |
| --- | --- | --- |
| Total units | Sum of `Units` | [Assumption] |
| Total value | Sum of `Units Ã— UnitValue` | [Currency and rounding] |
| Complete record | `Status = "Complete"` | [Business rule] |

### 2.3 Data preparation

Describe import settings, date handling, duplicate handling, missing-value treatment, currency/units, and any exclusions. Reference completed test cases in `tests/test_cases.md`.

## 3. Results

### 3.1 Overall position

| KPI | Result | Interpretation |
| --- | ---: | --- |
| Records | [n] | [Interpretation] |
| Total units | [n] | [Interpretation] |
| Total value | [currency] | [Interpretation] |
| Average unit value | [currency] | [Interpretation] |

**Figure 1 â€” [Title].** [Insert approved chart and source note.]

### 3.2 Category and regional comparison

Summarise the category and region outputs from `qrySummary_ByCategory` and `qrySummary_ByRegion`. Explain the largest differences and any pattern that affects the decision.

**Table 1 â€” Category summary.** [Insert output or a formatted extract.]  
**Figure 2 â€” Regional comparison.** [Insert chart with units, value, and period labels.]

### 3.3 Exceptions and quality findings

Report non-complete records from `qryExceptions_NonComplete`, plus the outcomes of required-field and duplicate-ID checks. Distinguish data-quality issues from genuine business exceptions.

## 4. Discussion

Interpret the results against the project questions. Explain plausible drivers, alternative interpretations, and what the data cannot establish. Do not claim causation unless the method supports it.

## 5. Recommendations and implementation

| Priority | Recommendation | Owner | Timing | Success measure |
| --- | --- | --- | --- | --- |
| 1 | [Action] | [Owner] | [Date] | [Measure] |
| 2 | [Action] | [Owner] | [Date] | [Measure] |

## 6. Limitations and risks

Document coverage gaps, sample bias, missing values, measurement uncertainty, data freshness, and any privacy/security considerations. State which conclusions should be revisited when better data becomes available.

## 7. Conclusion

The analysis shows **[conclusion]**. The immediate next step is **[action]**, followed by **[review point]**.

## Appendix A â€” Reproducibility

1. Import `data/source_data.csv` into Access as `tblSourceData`.
2. Apply `access/schema.sql` and populate the category lookup if used.
3. Save and run the queries in `access/queries.sql`.
4. Record outputs and evidence against `tests/test_cases.md`.

## Appendix B â€” References

List source documents, URLs, access dates, policy versions, and any calculation guidance used.

