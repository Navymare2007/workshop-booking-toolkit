# Campus Workshop Booking Toolkit — Presentation Outline

## Slide 1 — Title

CS181L P1 Campus Workshop Booking Toolkit. Team: Faizan Naveed 2630050, Taha Bin Qaiser 2630090, Muhammad Haroon 2630070.

## Slide 2 — Problem and solution

Demonstrate one consistent set of fictional workshop records across CSV, Excel, Access definitions, and a responsive browser booking interface. The browser is a demonstration, not a real registration service.

## Slide 3 — Data and findings

Six workshops W1–W6. Total booked value: PKR27,450. Mean fee: PKR608.33. Total available seats: 33. W2 is sold out; W1, W3, W4, W5, and W6 have capacity remaining.

## Slide 4 — Faizan’s contribution

Prepared the exact source dataset, formula-based workbook analysis, and Access table/query design. Demonstration: show Available and BookedValue formulas and the summary values.

## Slide 5 — Taha’s contribution

Built the page structure, responsive styling, Bootstrap layout, accessible labels, table, filters, and responsive navigation. Demonstration: use search/category filters and show the sold-out W2 state.

## Slide 6 — Haroon’s contribution and verification

Implemented JavaScript rendering, validation, quantity boundaries, fee calculation, and confirmation. Demonstration: W1 quantity 2 → PKR1000; W3 quantity 6 → PKR4800; W3 quantity 7 → rejected. Limitation: no persistence, authentication, payment, or live database.

## Source note

The workshop records are fictional and come from the assignment brief. Technical guidance checked: Bootstrap navbar documentation and MDN HTML input documentation, recorded in `evidence/research-verification.md`.

