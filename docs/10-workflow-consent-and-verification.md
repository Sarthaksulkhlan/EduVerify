# Workflow: consent and verification

## Purpose

Record checks are limited to the claims an authorized verifier may receive for a student who has granted the required consent. The platform is not an official APAAR, DigiLocker or government-verification integration.

## Verification path

1. A verifier is provisioned with an allowed audience and claim scope.
2. A student grants or manages consent for the permitted request.
3. Authorization policy checks the verifier, audience, scope and consent state.
4. The service returns a signed, minimal-disclosure verification result when permitted.

## Boundaries

- Demo-mode signatures and access controls are not production assurance.
- A verification response should not expose unnecessary student identifiers.
- Expiry, revocation and key management must be enforced by the persistent backend before production use.
