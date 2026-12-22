# Evaluation guide

## Suggested demonstration

1. Open the dashboard and review the sample totals.
2. Add a student and find the record using the directory search.
3. Add a course or select an existing course.
4. Create an enrollment for the student and course.
5. Edit the enrollment to record a score and view its letter grade.
6. Add a dated attendance record and return to the dashboard.
7. Remove the attendance record, enrollment and student in that order.

## Automated checks

Run `npm test` for domain and HTTP health checks. To include the MongoDB lifecycle test, set `MONGODB_TEST_URI` to a dedicated test database before running the same command. The test creates temporary records and removes them afterward.

## Grading rules

Scores of 90 and above receive A, 80–89 receive B, 70–79 receive C, 60–69 receive D and lower scores receive F. An empty score remains ungraded.
