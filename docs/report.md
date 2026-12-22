# Campus Workshop Booking Toolkit — P1 Report

**Team:** Faizan Naveed (2630050), Taha Bin Qaiser (2630090), Muhammad Haroon (2630070)  
**Course:** CS181L Application of Information and Communication Technologies  
**Dataset:** Fictional workshop records supplied by the assignment brief

## Purpose and scope

This project demonstrates a campus workshop catalogue and booking form. It covers six fictional workshops, formula-based analysis, an Access-ready database design, and a responsive browser interface. It does not create real registrations, authenticate users, process payments, or connect to a live database.

## Data and calculations

| ID | Workshop | Category | Fee PKR | Capacity | Booked | Available | Booked value PKR |
|---|---|---|---:|---:|---:|---:|---:|
| W1 | HTML Basics | Web | 500 | 10 | 6 | 4 | 3,000 |
| W2 | CSS Layout | Web | 700 | 12 | 12 | 0 | 8,400 |
| W3 | Bootstrap Start | Web | 800 | 10 | 4 | 6 | 3,200 |
| W4 | Excel Skills | Data | 600 | 15 | 5 | 10 | 3,000 |
| W5 | Access Basics | Data | 650 | 12 | 9 | 3 | 5,850 |
| W6 | AI Literacy | AI | 400 | 20 | 10 | 10 | 4,000 |

The workbook derives `Available = Capacity - Booked` and `BookedValue = FeePKR × Booked`. Total booked value is PKR27,450, mean fee is PKR608.33, and total available seats are 33.

## Website implementation

The JavaScript array renders all six records. Search is case-insensitive and filters by title, ID, or category. Web/Data/AI category filters work with search. W2 is shown as sold out. The accessible form validates fictional name, email, workshop, consent, and integer quantity from 1 to the selected workshop’s available seats. Successful submissions calculate the fee and display a confirmation without storing the booking.

Required examples are implemented: W1 quantity 2 accepts for PKR1000; W2 quantity 1 rejects because it is sold out; W3 quantity 6 accepts for PKR4800; W3 quantity 7 rejects because it exceeds availability.

## Excel and Access

`excel/workshop-booking-analysis.xlsx` contains SourceData, Analysis, Dashboard, and Checks sheets. The dashboard includes total booked value, mean fee, available seats, and an available-seat chart. `access/schema.sql` defines the Workshops table with ID as the primary key. `access/queries.sql` defines the all-workshops, available Web workshops sorted by fee, summary, and data-quality queries. The Access desktop application could not be automated in the build session, so the SQL definitions are supplied for reproducible creation of the `.accdb` file.

## Verification and limitations

The test log records the CSV structure, unique IDs, formula outputs, browser boundary cases, and responsive layout requirements. Bootstrap navbar guidance and MDN input-validation guidance were checked as official technical references. The records are fictional; conclusions must not be treated as real booking statistics. Final student sign-offs and any course-portal screenshots remain the team’s responsibility.

