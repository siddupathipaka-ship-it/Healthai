# HealthAI Firestore Security Specification

## 1. Data Invariants
1. Every document under `/users/{userId}` and its subcollections belongs strictly to a single authenticated, email-verified user (`request.auth.uid == userId && request.auth.token.email_verified == true`).
2. Subcollection documents (`medicines`, `dailyLogs`, `healthRecords`, `chatSessions`, `messages`) cannot exist without a valid parent `/users/{userId}` profile document (`exists(...)` Master Gate).
3. No collection allows unauthenticated access, cross-user reads/writes, or blanket `allow list` queries across users.
4. Passwords and secret API keys are never stored in Firestore.
5. `uid` and `createdAt` fields are immutable after creation; `createdAt` and `updatedAt` must equal server `request.time`.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Unauthenticated read/write**: Reading `/users/u1/healthRecords/r1` without `request.auth` -> `PERMISSION_DENIED`.
2. **Cross-user PII peek**: Authenticated user `u2` reading `/users/u1` or `/users/u1/healthRecords/r1` -> `PERMISSION_DENIED`.
3. **Unverified email write**: User with `email_verified: false` attempting to create `/users/u1` -> `PERMISSION_DENIED`.
4. **Identity spoofing**: User `u1` creating `/users/u1/medicines/m1` with `uid: "u2"` -> `PERMISSION_DENIED`.
5. **Shadow field injection**: Creating `/users/u1` with an extra unallowed key `isAdmin: true` -> `PERMISSION_DENIED`.
6. **Document ID poisoning**: Creating `/users/u1/medicines/invalid$id` or a 200-char ID -> `PERMISSION_DENIED`.
7. **Orphaned subcollection write**: Writing `/users/u1/dailyLogs/2026-12-17` when `/users/u1` does not exist -> `PERMISSION_DENIED`.
8. **Immutable field mutation**: Updating `/users/u1/healthRecords/r1` to change `createdAt` or `uid` -> `PERMISSION_DENIED`.
9. **Client timestamp forgery**: Creating `/users/u1/healthRecords/r1` with a backdated `createdAt` instead of `request.time` -> `PERMISSION_DENIED`.
10. **Array flooding (Denial of Wallet)**: Writing `habitsCompleted` with 25 items or non-string entries -> `PERMISSION_DENIED`.
11. **Value poisoning on update**: Updating `medicine.status` to `"approved_by_ai"` (not in `['pending', 'taken', 'skipped']`) -> `PERMISSION_DENIED`.
12. **Out-of-bounds numeric metric**: Writing `dailyLogs` with `waterGlasses: 500` or `steps: -10` -> `PERMISSION_DENIED`.
