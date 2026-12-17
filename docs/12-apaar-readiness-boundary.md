# APAAR readiness boundary

EduVerify is APAAR-ready only in the limited engineering sense described here. It accepts synthetic APAAR-shaped references, normalizes them, stores only a keyed HMAC linkage and masked display value, and uses those references as duplicate-review leads.

It does not connect to the official APAAR service, establish a student’s official identity, or authorize an institution to process real student identifiers. Production use requires the relevant government authorization, documented data-sharing terms, a privacy impact assessment, secure key management, and independent security review.

## Local controls

- Never commit or log raw identifiers.
- Generate a unique `APAAR_HMAC_KEY` per deployment and retain prior keys only during planned rotation overlap.
- Treat format validation as syntax validation, not proof of identity.
- Route matches to authorized human review; never label a match as fraud automatically.
- Use synthetic data only until an authorized integration is approved.
