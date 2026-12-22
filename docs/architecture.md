# Architecture

The browser loads the React application from Express in production. During development, Vite forwards API requests to the Express server.

## Request flow

1. A workspace page loads records through the client API helper.
2. Express routes identify the requested resource and operation.
3. The record service selects editable fields, checks relationships and uses Mongoose to read or write MongoDB documents.
4. The client displays results or a message when an operation fails.

## Data relationships

- A student can have many enrollments.
- A course can have many enrollments.
- An enrollment belongs to one student and one course in a semester.
- An enrollment can have one attendance record per calendar date.

A score belongs to an enrollment. Letter grades use thresholds of 90, 80, 70 and 60. Attendance rate counts present and late records as attended.

## Scope

This demonstration is for fictional academic records. It has no account system and is unsuitable for real student data or institutional use without additional work.
