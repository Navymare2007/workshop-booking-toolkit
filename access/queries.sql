/* Save each SELECT as a separate Access query using the name in the comment. */

/* qryDataQuality_RequiredFields */
SELECT RecordID, RecordDate, Category, Region, Units, UnitValue, Status
FROM tblSourceData
WHERE RecordID Is Null
   OR RecordDate Is Null
   OR Category Is Null
   OR Region Is Null
   OR Units Is Null
   OR UnitValue Is Null
   OR Status Is Null;

/* qryDataQuality_DuplicateIDs */
SELECT RecordID, Count(*) AS DuplicateCount
FROM tblSourceData
GROUP BY RecordID
HAVING Count(*) > 1;

/* qrySummary_ByCategory */
SELECT Category,
       Count(*) AS RecordCount,
       Sum(Units) AS TotalUnits,
       Sum(Units * UnitValue) AS TotalValue,
       Avg(UnitValue) AS AverageUnitValue
FROM tblSourceData
GROUP BY Category
ORDER BY Sum(Units * UnitValue) DESC;

/* qrySummary_ByRegion */
SELECT Region,
       Count(*) AS RecordCount,
       Sum(Units) AS TotalUnits,
       Sum(Units * UnitValue) AS TotalValue
FROM tblSourceData
GROUP BY Region
ORDER BY Region;

/* qrySummary_ByMonth */
SELECT Format(RecordDate, "yyyy-mm") AS RecordMonth,
       Count(*) AS RecordCount,
       Sum(Units) AS TotalUnits,
       Sum(Units * UnitValue) AS TotalValue
FROM tblSourceData
GROUP BY Format(RecordDate, "yyyy-mm")
ORDER BY Format(RecordDate, "yyyy-mm");

/* qryExceptions_NonComplete */
SELECT *
FROM tblSourceData
WHERE Status <> "Complete"
ORDER BY RecordDate, RecordID;

/* qryKPI_Overall */
SELECT Count(*) AS RecordCount,
       Sum(Units) AS TotalUnits,
       Sum(Units * UnitValue) AS TotalValue,
       Avg(UnitValue) AS AverageUnitValue
FROM tblSourceData;

