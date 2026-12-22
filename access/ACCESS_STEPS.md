# Access database steps

The included `workshop-booking.accdb` contains the fictional W1–W6 records. If it needs to be recreated, use these steps:

1. Open Microsoft Access and create a blank database named `workshop-booking.accdb`.
2. Create a table named `Workshops` with ID, Title, Category, FeePKR, Capacity, and Booked. Make ID the primary key.
3. Import `Workshops_import.csv` into the table, using the first row as field names. It contains six records.
4. Save the queries from `queries.sql` as `qryAllWorkshops`, `qryWebAvailableByFee`, `qrySummary`, and `qryDataQuality`.
5. Use Form Wizard on `Workshops` to create `frmWorkshopEntry`.
6. Use Report Wizard on `qryWebAvailableByFee` or `qryAllWorkshops` to create `rptWorkshopSummary`.

Expected available Web query result: W1 (4 seats) and W3 (6 seats). W2 is excluded because it is sold out.

