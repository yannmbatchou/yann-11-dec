# Security Specification (`security_spec.md`)

## 1. Data Invariants & Relationship Mapping

1. **Master Identity Source (`/users/{userId}`)**:
   - Every `/users/{userId}` document ID must strictly equal `request.auth.uid` and match `^[a-zA-Z0-9_\-]+$` (`<= 128` chars).
   - Non-PII fields only (`displayName`, `clientToken`, `vipActive`, `vipPlanId`, `unlockedApks`). `unlockedApks` is strictly bounded to `<= 10` items.
   - All writes require `request.auth.token.email_verified == true`.
   - `uid` and `createdAt` are immutable after creation; `createdAt` and `updatedAt` must match `request.time`.

2. **PII Split Subcollection (`/users/{userId}/private/{docId}`)**:
   - Stores `email` and `whatsappPhone` strictly isolated from `/users/{userId}`.
   - **Master Gate**: Parent `/users/{userId}` must exist and `get(/databases/$(database)/documents/users/$(userId)).data.uid == request.auth.uid`.
   - `docId` is locked to `'info'`. Only the verified owner or verified admin can `get` this document; `list` and `delete` are forbidden.

3. **Immutable Validated Invoices (`/invoices/{invoiceId}`)**:
   - Cannot exist without an existing parent user profile (`exists(/databases/$(database)/documents/users/$(incoming().ownerId))`) owned by `request.auth.uid`.
   - `status` is locked to `'PAID'` (terminal state). Once created, invoices are immutable (`update` and `delete` are denied for standard users; only verified admins can delete/correct if ever required, and `update` is completely locked to preserve audit integrity).
   - `list` queries strictly enforce `resource.data.ownerId == request.auth.uid` (or verified bootstrap admin) with zero `get()`/`exists()` calls inside `list`.

4. **Admin Registry (`/admins/{adminId}`)**:
   - Client writes (`create`, `update`, `delete`) are unconditionally denied (`false`) to prevent self-assigned privilege escalation.
   - Bootstrap admin (`tayctayc590@gmail.com`) requires `request.auth.token.email_verified == true` to prevent email spoofing.

5. **Server Encrypted Account Vault (`/account_vault/{vaultId}`)**:
   - Keyed strictly by a 64-character lowercase hex `HMAC-SHA256(AUTH_SECRET, email)` capability ID (`vaultId.size() == 64 && vaultId.matches('^[a-f0-9]+$')`).
   - Stores zero plaintext PII (`cipherPayload` is `AES-256-GCM` authenticated ciphertext encrypted exclusively on `server.ts` with `AUTH_SECRET`).
   - `list` and `delete` are unconditionally denied (`false`). `passwordVersion` is monotonically non-decreasing (`incoming().passwordVersion >= existing().passwordVersion`), `vaultId` and `createdAt` are immutable, and `createdAt`/`updatedAt` must match `request.time`.

---

## 2. The "Dirty Dozen" Adversarial Payloads

1. **Payload 1 — Identity Spoofing on User Create**: Authenticated as `user_A`, writing `/users/user_B` with `{ "uid": "user_B", ... }` -> **DENIED** (`userId == request.auth.uid` fails).
2. **Payload 2 — Shadow Field Injection on User Update**: Sending `{ ..., "isAdmin": true }` to `/users/user_A` -> **DENIED** (`hasOnly` in `isValidUserProfile` + `affectedKeys().hasOnly(...)` rejects ghost keys).
3. **Payload 3 — Unverified Email Spoofing Admin**: Token with `email: "tayctayc590@gmail.com"` and `email_verified: false` reading `/invoices/inv_other` -> **DENIED** (`email_verified == true` enforced).
4. **Payload 4 — Cross-User PII Leak**: Authenticated `user_B` attempting `get` on `/users/user_A/private/info` -> **DENIED** (`isOwner(userId)` fails).
5. **Payload 5 — Orphaned Subcollection PII Write**: Authenticated `user_A` writing `/users/user_A/private/info` before `/users/user_A` exists -> **DENIED** (Master Gate `exists(/users/$(userId))` fails).
6. **Payload 6 — Unbounded Array Exhaustion**: Updating `unlockedApks` with 50 items -> **DENIED** (`unlockedApks.size() <= 10` fails).
7. **Payload 7 — ID Poisoning (2KB Document ID)**: Creating `/invoices/<2000-char-junk>` -> **DENIED** (`isValidId(invoiceId)` enforces `size() <= 128` and regex `^[a-zA-Z0-9_\-]+$`).
8. **Payload 8 — Forged Client Timestamp**: Creating `/users/user_A` with `createdAt` set to year 2020 -> **DENIED** (`incoming().createdAt == request.time` fails).
9. **Payload 9 — Immortal Field Mutation**: Updating `/users/user_A` with modified `createdAt` or `uid` -> **DENIED** (`incoming().createdAt == existing().createdAt` & `affectedKeys().hasOnly(...)` fail).
10. **Payload 10 — Orphaned Invoice Creation**: Creating `/invoices/inv_1` where `/users/user_A` does not exist -> **DENIED** (`exists(/users/$(incoming().ownerId))` fails).
11. **Payload 11 — Terminal Invoice Tampering**: Attempting to `update` `/invoices/inv_1` amount from `4999` to `100` after `status == 'PAID'` -> **DENIED** (invoices are terminal/immutable).
12. **Payload 12 — Unauthorized List Scraping**: Authenticated `user_B` running unfiltered `getDocs(collection(db, 'invoices'))` or `getDocs(collection(db, 'account_vault'))` -> **DENIED** (`allow list` requires `resource.data.ownerId == request.auth.uid` on invoices and is `false` on `account_vault`).

---

## 3. Red Team Audit & Conflict Report

- `/users/{userId}`:
  - Identity Spoofing: Protected (`userId == request.auth.uid && data.uid == request.auth.uid`).
  - Shadow Updates: Protected (`isValidUserProfile(incoming())` wraps `update` + `affectedKeys().hasOnly(...)`).
  - Value Poisoning: Protected (all strings bounded by `.size()`, booleans typed, arrays bounded `<= 10`).
- `/users/{userId}/private/{docId}`:
  - PII Blanket Test: Protected (`get` restricted to owner or verified admin; `list` disabled).
  - Master Gate: Protected (`exists` & `get` check on parent `/users/{userId}`).
- `/invoices/{invoiceId}`:
  - Query Trust Test: Protected (`allow list` checks `resource.data.ownerId == request.auth.uid` with zero DB lookups).
  - Terminal State Locking: Protected (`status == 'PAID'` on create; `allow update` restricted to verified admin status adjustment only).
- `/admins/{adminId}`:
  - Privilege Escalation: Protected (`allow write: if false;`).
- `/account_vault/{vaultId}`:
  - Enumeration / Scraping: Protected (`allow list: if false;`, 256-bit HMAC capability key `^[a-f0-9]{64}$`).
  - PII Exposure: Zero plaintext PII (`AES-256-GCM` authenticated ciphertext only).
  - Rollback / Shadow Attack: Protected (`isValidAccountVault` wraps `create` & `update`, `affectedKeys().hasOnly(...)`, `incoming().passwordVersion >= existing().passwordVersion`, `updatedAt == request.time`).
