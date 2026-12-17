# Workflow: audit and persistence

## Purpose

Important workflow actions must remain attributable to the actor, institution context, record and outcome. PostgreSQL is the intended system of record for the persistent backend.

## Recorded actions

- batch ingestion, validation and commit outcomes;
- duplicate-review decisions and reviewer rationale;
- consent and authorization decisions;
- signed verification issuance, expiry and revocation events.

## Runtime modes

The Express fixture API keeps synthetic data in process memory and recreates it when the server restarts. The FastAPI target persists supported workflows in PostgreSQL. Screens that depend on unsupported live endpoints must disclose that gap instead of presenting fixture data as durable evidence.
