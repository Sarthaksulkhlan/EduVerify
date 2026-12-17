# Workflow: ingestion and validation

## Purpose

An institution operator submits a synthetic CSV batch through the Import UI. The ingestion endpoint parses rows, checks required headers and values, and records row-level findings before eligible records can be committed.

## Processing path

1. The operator selects an institution context and uploads a CSV batch.
2. The ingestion service parses the CSV and normalizes supported fields.
3. Deterministic rules report errors, warnings and review leads.
4. Approved-intake capacity is checked again before a commit writes enrolment records.

## Boundaries

- Raw student identifiers must be protected and displayed only as permitted masked values.
- A validation result is not a production identity-verification result.
- The Express demo resets its synthetic state on restart; the FastAPI target uses PostgreSQL persistence.
