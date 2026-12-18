# Non-auth database security rollout
Phase 1 is already applied in production. Phase 2 requires the accompanying application code to be deployed first; do not run phase 2 SQL on the old deployment.
- Verify build, public catalog, guest free test, signed-in practice/test submission and result, admin CRUD, contact/feedback, and payment management using test fixtures (not real charges).
- Record the previous production deployment ID and current table ACL/RLS/policies. Verify service-role environment present, never expose its value.
- Deploy the branch code, check workflows, then apply the phase 2 forward SQL transaction.
- Verify role privileges and active catalog queries, plus repeat the workflow checks.
- If a regression occurs after phase 2 SQL: apply phase 2 rollback SQL FIRST, then revert deployment if needed. The phase 1 rollback restores pre-phase-1 permissions only if separately needed.
- No auth schema, authentication code, users or sessions table DDL is changed. Existing custom auth still has material security weaknesses and is outside the allowed scope; server authorization depends on its integrity.
- The app intentionally still returns answer explanations to authorized learners and the public free test, matching the learning UX. Practice grades are computed from database answer keys, not caller totals. Full exam anti-cheating, rate limiting and atomic payment processing are separate work.
