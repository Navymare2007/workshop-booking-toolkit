/* Save each SELECT as a separate Access query using the indicated name. */

/* qryAllWorkshops */
SELECT ID, Title, Category, FeePKR, Capacity, Booked,
       Capacity-Booked AS Available,
       FeePKR*Booked AS BookedValue
FROM Workshops ORDER BY ID;

/* qryWebAvailableByFee */
SELECT ID, Title, Category, FeePKR, Capacity, Booked,
       Capacity-Booked AS Available
FROM Workshops
WHERE Category="Web" AND Capacity>Booked
ORDER BY FeePKR ASC;

/* qrySummary */
SELECT Count(*) AS WorkshopCount,
       Sum(FeePKR*Booked) AS TotalBookedValue,
       Avg(FeePKR) AS MeanFee,
       Sum(Capacity-Booked) AS TotalAvailable
FROM Workshops;

/* qryDataQuality */
SELECT ID, Title, Category, FeePKR, Capacity, Booked
FROM Workshops
WHERE ID Is Null OR Title Is Null OR Category Is Null
   OR FeePKR Is Null OR Capacity Is Null OR Booked Is Null
   OR FeePKR<0 OR Capacity<0 OR Booked<0 OR Booked>Capacity;

