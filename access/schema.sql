/* Microsoft Access DDL. Run statements individually if the Access UI rejects a batch. */

CREATE TABLE tblSourceData (
    RecordID TEXT(20) NOT NULL,
    RecordDate DATETIME NOT NULL,
    Category TEXT(50) NOT NULL,
    Region TEXT(30) NOT NULL,
    Units INTEGER NOT NULL,
    UnitValue CURRENCY NOT NULL,
    Status TEXT(20) NOT NULL,
    SourceReference TEXT(50),
    CONSTRAINT pk_tblSourceData PRIMARY KEY (RecordID)
);

CREATE TABLE tblCategory (
    Category TEXT(50) NOT NULL,
    CategoryDescription TEXT(255),
    CONSTRAINT pk_tblCategory PRIMARY KEY (Category)
);

CREATE INDEX ix_tblSourceData_RecordDate ON tblSourceData (RecordDate);
CREATE INDEX ix_tblSourceData_Category ON tblSourceData (Category);
CREATE INDEX ix_tblSourceData_Region ON tblSourceData (Region);

/* Optional lookup relationship after tblCategory has been populated. */
ALTER TABLE tblSourceData
ADD CONSTRAINT fk_tblSourceData_Category
FOREIGN KEY (Category) REFERENCES tblCategory (Category);

/* Import note: if the CSV is imported before the schema is created, map
   RecordDate as Date/Time, Units as Integer, and UnitValue as Currency. */

