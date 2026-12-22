/* Access schema for the fictional CS181L workshop dataset. */

CREATE TABLE Workshops (
    ID TEXT(3) NOT NULL,
    Title TEXT(100) NOT NULL,
    Category TEXT(20) NOT NULL,
    FeePKR CURRENCY NOT NULL,
    Capacity INTEGER NOT NULL,
    Booked INTEGER NOT NULL,
    CONSTRAINT pk_Workshops PRIMARY KEY (ID)
);

CREATE INDEX ix_Workshops_Category ON Workshops (Category);

/* Available and BookedValue are deliberately derived in queries/formulas. */

