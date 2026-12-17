/**
 * Security Rules Specification Verification Matrix for HealthAI
 * Maps each of the 12 adversarial payloads in security_spec.md to its rule enforcement gate.
 */
export const DIRTY_DOZEN_SECURITY_TESTS = [
  { id: 1, name: 'Unauthenticated read/write', expected: 'PERMISSION_DENIED', gate: 'isVerifiedOwner(userId)' },
  { id: 2, name: 'Cross-user PII peek', expected: 'PERMISSION_DENIED', gate: 'request.auth.uid == userId' },
  { id: 3, name: 'Unverified email write', expected: 'PERMISSION_DENIED', gate: 'request.auth.token.email_verified == true' },
  { id: 4, name: 'Identity spoofing', expected: 'PERMISSION_DENIED', gate: 'data.uid == userId' },
  { id: 5, name: 'Shadow field injection', expected: 'PERMISSION_DENIED', gate: 'data.keys().hasOnly(...)' },
  { id: 6, name: 'Document ID poisoning', expected: 'PERMISSION_DENIED', gate: 'isValidId(docId)' },
  { id: 7, name: 'Orphaned subcollection write', expected: 'PERMISSION_DENIED', gate: 'hasUserProfile(userId)' },
  { id: 8, name: 'Immutable field mutation', expected: 'PERMISSION_DENIED', gate: 'incoming().createdAt == existing().createdAt' },
  { id: 9, name: 'Client timestamp forgery', expected: 'PERMISSION_DENIED', gate: 'incoming().createdAt == request.time' },
  { id: 10, name: 'Array flooding', expected: 'PERMISSION_DENIED', gate: 'data.habitsCompleted.size() <= 10' },
  { id: 11, name: 'Value poisoning on update', expected: 'PERMISSION_DENIED', gate: "data.status in ['pending', 'taken', 'skipped']" },
  { id: 12, name: 'Out-of-bounds numeric metric', expected: 'PERMISSION_DENIED', gate: 'data.waterGlasses >= 0 && data.waterGlasses <= 30' },
] as const;
